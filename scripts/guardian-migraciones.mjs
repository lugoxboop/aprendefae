/*
 * ═══════════════════════════════════════════════════════════════════════════
 * EL GUARDIÁN DE LAS MIGRACIONES
 *
 * POR QUÉ EXISTE
 *
 * Hasta el 15 de octubre de 2026 las migraciones se corrían a mano: una
 * persona abría el editor SQL de Supabase, pegaba el archivo y miraba el
 * resultado. Eso puso una fila delante de cinco células. Una mañana había
 * doce migraciones esperando y cuatro células paradas.
 *
 * La tentación era repartir la llave de producción entre los cinco generales.
 * El problema de eso no es la confianza: es que quien escribe la migración
 * sería quien la aplica, y se pierde la única mirada que no es la del autor.
 *
 * Este archivo ES esa mirada, escrita una vez. Comprueba exactamente lo que se
 * comprobaba a mano, pero en cada propuesta de cambio, al instante, y sin
 * dormirse. Lo que no pasa por aquí no llega a la base.
 *
 * QUÉ COMPRUEBA, Y POR QUÉ CADA COSA
 *
 *   1. NADA DESTRUCTIVO. Una migración de una célula solo añade filas al
 *      catálogo. Si trae ALTER, DROP, TRUNCATE, DELETE, UPDATE, GRANT o
 *      REVOKE fuera de un comentario, se rechaza. El rango del coordinador
 *      (0150-0199) es el único que puede cambiar el esquema, y aun así tiene
 *      que decirlo con la marca explícita de la constante MARCA_ESQUEMA.
 *
 *   2. EL NÚMERO, DENTRO DE SU RANGO. Cada célula tiene el suyo. Un número
 *      fuera de rango significa que dos células van a chocar, y el choque se
 *      descubre cuando ya están las dos escritas.
 *
 *      NO se comprueba que el id de la actividad empiece por el prefijo de la
 *      célula, aunque suene razonable: sería falso. Las Células B y C también
 *      construyeron piezas de Macroeconomía, y sus migraciones insertan ids
 *      como «en-que-talla-va» desde sus propios rangos. Esa regla, al
 *      escribirla, rechazaba migraciones que llevan meses aplicadas y
 *      correctas. La comprobación 3 ya caza un id equivocado sin inventarse
 *      una regla que la realidad no cumple.
 *
 *   3. LA FILA DICE LO MISMO QUE LA APLICACIÓN. Esta es la que de verdad
 *      protege a un estudiante. Si la migración declara 25 FP y subjects.js
 *      declara 50, alguien va a cobrar lo que no es. Se comparan materia,
 *      tema, modalidad, dificultad y FP, uno por uno.
 *
 * QUÉ **NO** COMPRUEBA, para que nadie lo suponga:
 *
 *   · Que la actividad esté bien hecha. Eso son las pruebas.
 *   · Que el SQL sea válido. Eso lo hace la tarea de CI que aplica todas las
 *     migraciones sobre un Postgres limpio.
 *   · Que la migración ya esté aplicada en producción. Eso lo lleva la tabla
 *     public.migraciones_aplicadas, no este archivo.
 *
 * QUÉ MIRA, Y ESTO SE APRENDIÓ ESCRIBIÉNDOLO: solo los archivos que la
 * propuesta AÑADE, no la historia entera. La primera versión juzgaba las 80
 * migraciones del repositorio y rechazaba doce que llevaban meses aplicadas y
 * funcionando: filas de actividades que después se renombraron, upserts
 * legítimos, piezas de Macro construidas por células de Contabilidad. Un
 * revisor de propuestas juzga lo que la propuesta trae; la historia ya es
 * realidad y volver a juzgarla solo produce ruido que acaba ignorándose.
 * ═══════════════════════════════════════════════════════════════════════════
 */

import { readdirSync, readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";

const RAIZ = join(dirname(fileURLToPath(import.meta.url)), "..");
const DIR = join(RAIZ, "supabase", "migrations");

/* La marca que el coordinador escribe cuando una migración suya sí cambia el
   esquema a propósito. Se escribe entera, en una línea de comentario. */
export const MARCA_ESQUEMA = "GUARDIAN: cambio de esquema a proposito";

/*
 * La marca que una célula escribe cuando su migración retira actividades.
 *
 * POR QUÉ EXISTE. El guardián rechaza `update` en el rango de una célula, y con
 * razón: un update suelto puede reescribir cualquier cosa. Pero hay UN update
 * que no puede hacer daño y que las células necesitan a diario desde que Mateo
 * les dejó retirar y fusionar actividades de Contabilidad: el retiro blando,
 * `set retirada = true`. No borra filas, no toca tablas de estudiantes
 * —fp_history queda igual—, es idempotente y se deshace con un `false`.
 *
 * Sin esta puerta, dos células se quedaron paradas el mismo día (#281 de B y
 * #269 de C) esperando que el coordinador les escribiera una línea de SQL en su
 * rango. Y la alternativa que me pedían —prestarles la marca de esquema— habría
 * abierto la puerta de verdad: con ella pasa cualquier `delete` o `alter`.
 *
 * LO QUE ESTA PUERTA NO ABRE. Solo pasa el update que coincide EXACTAMENTE con
 * RETIRO_BLANDO: la tabla del catálogo, el único campo `retirada`, a `true`, con
 * `where activity_id in (...)`. Un update que ponga otro campo, que toque otra
 * tabla, o un `delete`, `alter`, `drop`, `truncate`, `grant` o `revoke` siguen
 * siendo del coordinador. Y el archivo tiene que decirlo con la marca, para que
 * un retiro se pueda encontrar con un grep y nadie lo haga sin querer.
 */
export const MARCA_RETIRO = "GUARDIAN: retiro blando de catalogo";

/*
 * La forma del retiro blando, copiada de la 0015 y de la 0115, que es la forma
 * que ya lee catalogo.test.mjs para saber qué está retirado. Un solo campo, un
 * solo valor, y la lista de ids.
 */
const RETIRO_BLANDO = /^\s*update\s+(?:public\.)?actividad_catalogo\s+set\s+retirada\s*=\s*true\s+where\s+activity_id\s+in\s*\([^)]*\)\s*$/i;

/*
 * ¿Todo lo que hace este SQL es retirar actividades? Se parte por `;` y se
 * exige que CADA sentencia con contenido sea un retiro blando. Basta una que no
 * lo sea para que no cuente: así una migración no puede colar un `delete`
 * detrás de un retiro legítimo.
 */
/*
 * Los ids que un SQL retira en blando. Sirve para no exigirle a la aplicación
 * que declare una actividad que la propuesta está retirando: ese es justo el
 * caso de una pieza que se funde en otra o que sale de la lista.
 */
export function idsRetirados(sql) {
  const limpio = sinComentarios(sql);
  const ids = new Set();
  const re = /update\s+(?:public\.)?actividad_catalogo\s+set\s+retirada\s*=\s*true\s+where\s+activity_id\s+in\s*\(([^)]*)\)/gi;
  let m;
  while ((m = re.exec(limpio)) !== null) {
    for (const trozo of m[1].split(",")) {
      const id = trozo.trim().replace(/^'|'$/g, "").trim();
      if (id) ids.add(id);
    }
  }
  return ids;
}

export function soloRetiroBlando(sql) {
  const sentencias = sinComentarios(sql).split(";").map((t) => t.trim()).filter((t) => t.length > 0);
  return sentencias.length > 0 && sentencias.every((t) => RETIRO_BLANDO.test(t) || !DESTRUCTIVOS.test(t));
}

/* Los rangos, copiados del mapa de choques de nocturno.md. Si cambian allí,
   cambian aquí: son la misma decisión escrita dos veces, y la prueba
   guardian-migraciones.test.mjs comprueba que no se separen. */
export const RANGOS = [
  { desde: 1, hasta: 69, duenio: "histórico (antes de las células)" },
  { desde: 70, hasta: 89, duenio: "Célula B" },
  { desde: 90, hasta: 149, duenio: "Célula C" },
  { desde: 150, hasta: 199, duenio: "coordinador" },
  { desde: 200, hasta: 249, duenio: "Célula D" },
  { desde: 250, hasta: 299, duenio: "Célula E" },
  /* La plantilla de materias (9-dic-2026): filas del catálogo que genera scripts/temas/migracion.mjs. */
  { desde: 300, hasta: 499, duenio: "plantilla de materias (Erwin)" },
];

const DESTRUCTIVOS = /\b(alter|drop|truncate|delete|update|grant|revoke)\b/i;

/*
 * `on conflict (x) do update set ...` NO es destructivo: es la forma
 * idempotente de un insert, y la usan varias migraciones del catálogo para
 * poder correrse dos veces sin cambiar nada. Se quita antes de buscar verbos
 * destructivos, porque si no el guardián rechazaría la forma más segura de
 * escribir una migración, que es justo lo contrario de lo que debe hacer.
 */
function sinUpsert(sql) {
  return sql.replace(/on\s+conflict\s*(\([^)]*\))?\s*do\s+update\s+set[\s\S]*?(?=;)/gi, " ");
}

/* Quita comentarios de línea y de bloque. Un ALTER dentro de un comentario que
   explica cómo deshacer la migración es correcto y no debe rechazarse: el
   archivo 0100 lo lleva, y el guardián tiene que dejarlo pasar. */
export function sinComentarios(sql) {
  return sql
    .replace(/\/\*[\s\S]*?\*\//g, " ")
    .split("\n")
    .map((l) => l.replace(/--.*$/, ""))
    .join("\n");
}

export function numeroDe(archivo) {
  const m = /^(\d{4})_/.exec(archivo);
  return m ? Number(m[1]) : null;
}

export function rangoDe(numero) {
  return RANGOS.find((r) => numero >= r.desde && numero <= r.hasta) ?? null;
}

/* Saca las filas de catálogo que inserta una migración. Devuelve [] si no
   inserta ninguna, que es legítimo: una migración de esquema no inserta. */
export function filasDeCatalogo(sql) {
  const limpio = sinComentarios(sql);
  if (!/insert\s+into\s+(public\.)?actividad_catalogo/i.test(limpio)) return [];
  const filas = [];
  const re = /\(\s*'([^']+)'\s*,\s*'([^']+)'\s*,\s*'([^']+)'\s*,\s*'([^']+)'\s*,\s*'([^']+)'\s*,\s*(\d+)\s*,\s*(\d+)\s*\)/g;
  let m;
  while ((m = re.exec(limpio)) !== null) {
    filas.push({
      activity_id: m[1], subject_id: m[2], topic_id: m[3],
      modalidad: m[4], dificultad: m[5], fp_base: Number(m[6]), etapas: Number(m[7]),
    });
  }
  return filas;
}

/* El catálogo tal como lo declara la aplicación. */
export function catalogoDelCliente(SUBJECTS) {
  const por = new Map();
  for (const [materia, m] of Object.entries(SUBJECTS)) {
    for (const t of m.topics ?? []) {
      for (const a of t.actividades ?? []) {
        const c = a.clasificacion;
        if (!c || typeof c.fpBase !== "number") continue;
        por.set(a.id, {
          activity_id: a.id, subject_id: materia, topic_id: t.id,
          modalidad: c.modalidad, dificultad: c.dificultad, fp_base: c.fpBase,
        });
      }
    }
  }
  return por;
}

/*
 * La comprobación, pura: recibe los archivos ya leídos y el catálogo del
 * cliente, y devuelve la lista de reproches. Pura a propósito, para que la
 * prueba pueda darle casos inventados sin tocar el disco.
 */
export function revisar(archivos, catalogoCliente, retiradasPrevias = new Set()) {
  const reproches = [];

  /*
   * LO QUE LA PROPUESTA RETIRA NO SE LE EXIGE A LA APLICACIÓN.
   *
   * La comprobación 3 compara cada fila insertada con `subjects.js`, y está
   * para cazar un id mal escrito. Pero hay un caso legítimo en que el id no
   * está declarado y no hay ningún error: la actividad SE RETIRA. Pasó en el
   * mismo día en dos células —D funde H5 en H4 y H6 en H7, y sus migraciones
   * 0201, 0204 y 0205 entran a main por primera vez insertando piezas que la
   * aplicación ya no declara—.
   *
   * Sin esto, la salida era: «escribe una migración que borre lo que otra
   * migración de la misma propuesta acaba de insertar», o peor, «deja la
   * actividad declarada aunque no exista». Las dos son rodeos.
   *
   * Se juntan los retiros de TODA la propuesta antes de revisar archivo por
   * archivo, porque el retiro suele ir en una migración POSTERIOR a la que
   * inserta, y revisando en orden el guardián se quejaría de algo que tres
   * archivos más abajo queda resuelto. Y se suman los retiros que ya están en
   * el repositorio, que el programa le pasa.
   */
  const retiradas = new Set(retiradasPrevias);
  for (const { sql } of archivos) for (const id of idsRetirados(sql)) retiradas.add(id);
  for (const { nombre, sql } of archivos) {
    const numero = numeroDe(nombre);
    if (numero === null) {
      reproches.push(`${nombre}: el nombre no empieza por cuatro dígitos y un guion bajo.`);
      continue;
    }
    const rango = rangoDe(numero);
    if (!rango) {
      reproches.push(`${nombre}: el número ${numero} no cae en ningún rango reservado. Mira el mapa de choques en nocturno.md.`);
      continue;
    }

    const limpio = sinUpsert(sinComentarios(sql));
    const destructivo = DESTRUCTIVOS.exec(limpio);
    if (destructivo) {
      const deEsquema = rango.duenio === "coordinador" && sql.includes(MARCA_ESQUEMA);
      /* El retiro blando lo puede hacer cualquier rango, y solo él. */
      const deRetiro = sql.includes(MARCA_RETIRO) && soloRetiroBlando(sql);
      if (!deEsquema && !deRetiro) {
        /* Si trae la marca de retiro pero no tiene la forma, el reproche lo dice:
           lo contrario manda a la célula a buscar un permiso que ya tiene. */
        if (sql.includes(MARCA_RETIRO)) {
          reproches.push(
            `${nombre}: trae la marca «${MARCA_RETIRO}» pero no es solo un retiro blando. ` +
            `El retiro blando es «update public.actividad_catalogo set retirada = true where activity_id in (...)», ` +
            `una sentencia por retiro y nada más destructivo en el archivo. Trae «${destructivo[0]}». ` +
            `Si de verdad hace falta, va en el rango del coordinador con la marca «${MARCA_ESQUEMA}».`
          );
        } else {
          reproches.push(
            `${nombre}: trae «${destructivo[0]}» fuera de un comentario, y es del rango de ${rango.duenio}. ` +
            `Una migración de célula solo añade filas, o retira con «${MARCA_RETIRO}». ` +
            `Si de verdad tiene que cambiar el esquema, la escribe el coordinador en su rango y lo dice con la marca «${MARCA_ESQUEMA}».`
          );
        }
      }
    }

  }

  /*
   * LA FILA QUE SE COMPARA ES LA ÚLTIMA, NO CADA UNA.
   *
   * Esto comparaba cada archivo por separado contra subjects.js, y eso deja en
   * rojo una propuesta correcta. El caso, de la Célula D: la 0203 dio de alta
   * «t4-el-arqueo-de-rosa» en medio con 25 FP, y su 0209 la sube a difícil con
   * 50 dentro del MISMO PR, junto al código que la declara así. El guardián
   * leía la 0203, veía medio contra difícil y 25 contra 50, y reprochaba dos
   * veces una migración que la siguiente corrige tres archivos más abajo.
   *
   * La base no funciona así: las migraciones corren en orden y lo que queda es
   * el ÚLTIMO estado de cada id. Así que eso es lo que se compara, y es también
   * lo que ya hacía catalogo.test.mjs —dos comprobaciones del mismo contrato
   * que no se ponían de acuerdo—.
   *
   * Se ordena por número de migración y no por el orden en que llegan los
   * archivos: `git diff --name-only` no promete orden numérico, y con dos
   * escrituras del mismo id el orden ES la respuesta.
   *
   * Lo que NO se afloja: un id que la aplicación no declara sigue reprochado
   * —en el archivo donde quedó su última fila—, salvo que la propuesta lo
   * retire. Se gana un falso rojo menos, no una comprobación menos.
   */
  const porNumero = [...archivos].sort((a, b) => (numeroDe(a.nombre) ?? 0) - (numeroDe(b.nombre) ?? 0));
  const ultimaFila = new Map();
  for (const { nombre, sql } of porNumero) {
    for (const fila of filasDeCatalogo(sql)) ultimaFila.set(fila.activity_id, { nombre, fila });
  }

  for (const { nombre, fila } of ultimaFila.values()) {
    /* Se retira: ni se le exige declaración ni se le comparan los números. */
    if (retiradas.has(fila.activity_id)) continue;
    const esperada = catalogoCliente.get(fila.activity_id);
    if (!esperada) {
      reproches.push(
        `${nombre}: inserta «${fila.activity_id}», que la aplicación no declara en subjects.js. ` +
        `Una fila sin actividad no hace daño, pero casi siempre significa un id mal escrito.`
      );
      continue;
    }
    for (const campo of ["subject_id", "topic_id", "modalidad", "dificultad", "fp_base"]) {
      if (String(fila[campo]) !== String(esperada[campo])) {
        reproches.push(
          `${nombre}: «${fila.activity_id}» queda en ${campo}=${fila[campo]} y la aplicación declara ${esperada[campo]}. ` +
          `Es la última fila del id en esta propuesta, así que es lo que queda en la base. ` +
          `Si entra así, un estudiante cobra lo que no es.`
        );
      }
    }
  }
  return reproches;
}

/*
 * 4. LA NUMERACIÓN (auditoría externa del 25-nov, hallazgo 5).
 *
 * Producción aplica «las que falten» en el orden en que LLEGAN a main; las
 * pruebas, en orden de NOMBRE sobre una base vacía. Mientras cada migración
 * nueva lleve un número mayor que todo lo que ya hay en su rango, los dos
 * órdenes coinciden dentro del rango. Si una llega tarde con un número bajo
 * —o repite uno—, producción la corre DESPUÉS de otras más nuevas y las
 * pruebas ANTES: podría pisar en producción una función más nueva y la prueba
 * saldría verde. Ya pasó cuatro veces sin daño (0160, 0161, 0170 y 0173
 * repetidos); la historia se queda como está, pero no entra un caso nuevo.
 *
 * Pura: recibe los nombres AÑADIDOS por la propuesta y los que ya están en la
 * base de comparación.
 */
export function revisarNumeracion(anadidos, existentes) {
  const reproches = [];
  const usados = new Set(existentes.map(numeroDe).filter((n) => n !== null));
  for (const nombre of anadidos) {
    const numero = numeroDe(nombre);
    if (numero === null) continue; // ya lo reprocha revisar()
    const rango = rangoDe(numero);
    if (!rango) continue; // ídem
    if (usados.has(numero)) {
      reproches.push(`${nombre}: el número ${numero} ya lo usa otra migración. Toma el siguiente libre de tu rango.`);
      continue;
    }
    const tope = Math.max(-1, ...[...usados].filter((n) => n >= rango.desde && n <= rango.hasta));
    if (numero < tope) {
      reproches.push(
        `${nombre}: el número ${numero} queda por debajo de la ${String(tope).padStart(4, "0")}, que ya está en main en el mismo rango. ` +
          `Producción la aplicaría después y las pruebas antes. Renómbrala por encima de ${tope}.`,
      );
    }
  }
  return reproches;
}

export function leerMigraciones() {
  const nombres = readdirSync(DIR).filter((n) => n.endsWith(".sql")).sort();
  return nombres.map((nombre) => ({ nombre, sql: readFileSync(join(DIR, nombre), "utf8") }));
}

/* ─── Como programa ─────────────────────────────────────────────────────── */
/*
 * Uso:
 *   node --import ./scripts/cargador-jsx.mjs scripts/guardian-migraciones.mjs [base]
 *
 * `base` es la referencia contra la que se compara, normalmente `origin/main`.
 * Sin ella, revisa TODAS las migraciones, que sirve para una auditoría a mano
 * pero no para una propuesta: la historia ya es realidad.
 */
if (import.meta.url === `file://${process.argv[1]}`) {
  const { SUBJECTS } = await import("../src/data/subjects.js");
  const base = process.argv[2];
  /* Los retiros que YA están en el repositorio: una pieza retirada hace tres
     semanas sigue retirada hoy, y su migración de alta no tiene que volver a
     justificarse. */
  const retiradasPrevias = new Set();
  for (const { sql } of leerMigraciones()) for (const id of idsRetirados(sql)) retiradasPrevias.add(id);
  let archivos;

  if (base) {
    const { execFileSync } = await import("node:child_process");
    const salida = execFileSync("git", ["diff", "--name-only", "--diff-filter=AM", `${base}...HEAD`, "--", "supabase/migrations"], { cwd: RAIZ, encoding: "utf8" });
    const nombres = salida.split("\n").map((l) => l.trim()).filter(Boolean).map((r) => r.split("/").pop());
    archivos = nombres.map((nombre) => ({ nombre, sql: readFileSync(join(DIR, nombre), "utf8") }));
    if (archivos.length === 0) {
      console.log(`El guardián no encontró migraciones nuevas respecto a ${base}. Nada que revisar.`);
      process.exit(0);
    }
    console.log(`El guardián revisa ${archivos.length} migración(es) nueva(s) respecto a ${base}:`);
    for (const a of archivos) console.log("  · " + a.nombre);
  } else {
    archivos = leerMigraciones();
    /* La guarda del propio guardián, solo en el modo de auditoría completa: si
       no encuentra migraciones, falla en vez de aprobar. Un revisor que no
       revisó nada no aprueba. En el modo de propuesta no aplica, porque ahí
       «ninguna migración nueva» es un resultado legítimo y frecuente. */
    if (archivos.length < 50) {
      console.error(`El guardián solo encontró ${archivos.length} migraciones en ${DIR}. Son demasiadas pocas: algo va mal con la lectura, y no voy a dar por buena una revisión vacía.`);
      process.exit(1);
    }
  }

  const reproches = revisar(archivos, catalogoDelCliente(SUBJECTS), retiradasPrevias);
  if (base) {
    const { execFileSync } = await import("node:child_process");
    const git = (args) => execFileSync("git", args, { cwd: RAIZ, encoding: "utf8" });
    const lineas = (t) => t.split("\n").map((l) => l.trim()).filter(Boolean).map((r) => r.split("/").pop());
    const anadidos = lineas(git(["diff", "--name-only", "--diff-filter=A", `${base}...HEAD`, "--", "supabase/migrations"]));
    const existentes = lineas(git(["ls-tree", "--name-only", base, "supabase/migrations/"]));
    reproches.push(...revisarNumeracion(anadidos, existentes));
  }
  if (reproches.length) {
    console.error(`\nEl guardián rechaza ${reproches.length} cosa(s):\n`);
    for (const r of reproches) console.error("  · " + r);
    console.error("");
    process.exit(1);
  }
  console.log(`Sin reproches.`);
}
