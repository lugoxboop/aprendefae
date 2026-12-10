/*
 * INTEGRAR PAQUETES DE TEMA (Erwin, integrador, 9-dic-2026).
 *
 *   node --import ./scripts/cargador-jsx.mjs scripts/temas/indexar.mjs           revisa y escribe el índice
 *   node --import ./scripts/cargador-jsx.mjs scripts/temas/indexar.mjs --revisar  solo revisa
 *
 * Lee temas/<materia>/materia.json y temas/<materia>/<tema>/piezas.json, los
 * pasa por el revisor (src/materias/esquema.js) y, si todo está en regla,
 * escribe src/materias/paquetes.generado.js: lo único que la plataforma lee.
 * Si algo falla, NO escribe nada y dice cada causa: el paquete se devuelve a
 * quien lo entregó con esa lista.
 *
 * Un tema de materia.json sin piezas.json todavía no es error: sale «en
 * preparación» en la materia hasta que llegue su paquete.
 */
import { readFileSync, readdirSync, statSync, existsSync, writeFileSync } from "node:fs";
import { join, relative } from "node:path";
import { pathToFileURL, fileURLToPath } from "node:url";
import { revisarFacultad, revisarMateria, revisarPaquete } from "../../src/materias/esquema.js";
import { CONCEPTOS } from "../../src/bases/mapa.js";

const RAIZ = fileURLToPath(new URL("../../", import.meta.url));
const TEMAS = join(RAIZ, "temas");
export const SALIDA = join(RAIZ, "src/materias/paquetes.generado.js");

const leerJSON = (ruta, errores) => {
  try { return JSON.parse(readFileSync(ruta, "utf8")); }
  catch (e) { errores.push(`${relative(RAIZ, ruta)}: no se puede leer como JSON (${e.message.split("\n")[0]})`); return null; }
};
const listar = (dir, base = dir) => readdirSync(dir).flatMap((n) => {
  const r = join(dir, n);
  return statSync(r).isDirectory() ? listar(r, base) : [relative(base, r).split("\\").join("/")];
});

/* Ids de actividad que ya existen en el servidor (todas las migraciones del catálogo). */
function idsDelCatalogo() {
  const dir = join(RAIZ, "supabase/migrations");
  const ids = new Set();
  for (const f of readdirSync(dir)) {
    const sql = readFileSync(join(dir, f), "utf8");
    if (!/insert into public\.actividad_catalogo/i.test(sql)) continue;
    for (const m of sql.matchAll(/^\s*\(\s*'([a-z0-9-]+)'\s*,\s*'[a-z0-9-]+'/gim)) ids.add(m[1]);
  }
  return ids;
}

export function generar() {
  const errores = [];
  const materias = [];
  const paquetes = {};
  if (!existsSync(TEMAS)) return { errores, materias, paquetes, facultades: [], texto: texto([], {}, []) };
  const conceptos = new Set(CONCEPTOS.map((c) => c.id));
  const catalogo = idsDelCatalogo();
  const propios = new Set();
  /* Las facultades primero: las materias dicen a cuáles sirven. */
  const facultades = [];
  const DIR_FAC = join(TEMAS, "_facultades");
  if (existsSync(DIR_FAC)) {
    for (const a of readdirSync(DIR_FAC).filter((n) => n.endsWith(".json")).sort()) {
      const f = leerJSON(join(DIR_FAC, a), errores);
      if (!f) continue;
      const ef = revisarFacultad(f, { archivo: a });
      errores.push(...ef);
      if (!ef.length) facultades.push(f);
    }
  }
  const idsFac = new Set(facultades.map((f) => f.id));
  const carpetas = readdirSync(TEMAS).filter((n) => existsSync(join(TEMAS, n, "materia.json"))).sort();
  /* Primero todos los ids propios, para no confundirlos con ids ajenos del catálogo. */
  const leidos = [];
  for (const c of carpetas) {
    const m = leerJSON(join(TEMAS, c, "materia.json"), errores);
    if (!m) continue;
    const em = revisarMateria(m, { carpeta: c, facultades: idsFac });
    errores.push(...em);
    if (em.length) continue;
    for (const t of m.temas) {
      const ruta = join(TEMAS, c, t.id, "piezas.json");
      if (!existsSync(ruta)) continue;
      const p = leerJSON(ruta, errores);
      if (p) { leidos.push({ m, t, p }); for (const pz of p.piezas ?? []) propios.add(pz?.id); }
    }
    materias.push(m);
  }
  const vistosGlobal = new Set();
  for (const { m, t, p } of leidos) {
    const carpeta = `${m.id}/${t.id}`;
    const ajenos = new Set([...catalogo].filter((id) => !propios.has(id)));
    for (const id of vistosGlobal) ajenos.add(id);
    const ep = revisarPaquete(p, { materia: m, carpeta, archivos: new Set(listar(join(TEMAS, m.id, t.id))), conceptos, idsAjenos: ajenos });
    errores.push(...ep);
    for (const pz of p.piezas ?? []) vistosGlobal.add(pz?.id);
    if (!ep.length) paquetes[carpeta] = p;
  }
  return { errores, materias, paquetes, facultades, texto: texto(materias, paquetes, facultades) };
}

function texto(materias, paquetes, facultades) {
  const comps = [];
  for (const [carpeta, p] of Object.entries(paquetes)) {
    for (const pz of p.piezas) if (pz.formato === "componente") comps.push(`  ${JSON.stringify(pz.id)}: () => import(${JSON.stringify(`../../temas/${carpeta}/${pz.archivo}`)}),`);
  }
  return `/*
 * GENERADO por scripts/temas/indexar.mjs a partir de temas/. NO SE EDITA A MANO:
 * se cambia el paquete y se vuelve a correr el script. La prueba
 * src/materias/__tests__/plantilla.test.mjs falla si este archivo y temas/ no
 * dicen lo mismo.
 */
export const FACULTADES_PLANTILLA = ${JSON.stringify(facultades, null, 2)};

export const MATERIAS_PLANTILLA = ${JSON.stringify(materias, null, 2)};

export const PAQUETES = ${JSON.stringify(paquetes, null, 2)};

/* El código de cada pieza con formato «componente», cargado solo al abrirla. */
export const COMPONENTES = {
${comps.join("\n")}
};
`;
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  const { errores, texto: t, materias, paquetes, facultades } = generar();
  if (errores.length) {
    console.error(`El revisor devuelve ${errores.length} problema(s):\n` + errores.map((x) => `  ✗ ${x}`).join("\n"));
    process.exit(1);
  }
  if (!process.argv.includes("--revisar")) writeFileSync(SALIDA, t);
  console.log(`Revisor: en regla. ${facultades.length} facultad(es), ${materias.length} materia(s), ${Object.keys(paquetes).length} paquete(s)${process.argv.includes("--revisar") ? "" : `; escrito ${relative(RAIZ, SALIDA)}`}.`);
}
