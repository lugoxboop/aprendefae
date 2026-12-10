/*
 * ═══════════ EL PAQUETE DE TEMA Y LA PLANTILLA DE MATERIA ═══════════
 * (Erwin, integrador, 9-dic-2026, encargo de Mateo)
 *
 * Una materia nueva se agrega llenando UN archivo: temas/<materia>/materia.json.
 * Cada tema llega como un PAQUETE en temas/<materia>/<tema>/:
 *   plan.md      lo arma Noether (arquitecto del tema)
 *   piezas.json  la lista de piezas con todo lo que la plataforma necesita
 *   piezas/      el código de cada Aprender o Hacer que lo necesite (.jsx)
 * Los videos NUNCA van al repositorio: van al almacenamiento del proyecto o a
 * YouTube, y el paquete solo trae el enlace.
 *
 * Este archivo es el REVISOR: dice, campo por campo y con la causa, qué le
 * falta a un paquete. Lo corren `node scripts/temas/indexar.mjs` (antes de
 * integrar) y la prueba src/materias/__tests__ (en cada PR). Formato completo
 * y ejemplos: orquestador/conocimiento/paquete-de-tema.md.
 */

export const TIPOS = ["aprender", "video", "hacer"];
/* Cómo se pinta cada pieza. */
export const FORMATOS = {
  aprender: ["ficha", "componente"],   // ficha: la ficha del concepto (mapa de bases); componente: un .jsx propio
  video: ["youtube", "almacenamiento"],
  hacer: ["componente", "preguntas"], // preguntas: la plataforma arma el Hacer con su lista de preguntas, sin código
};
/* La escala de FP de la casa (la misma de todas las materias). */
export const FP_POR_DIFICULTAD = { facil: 10, medio: 25, dificil: 50 };
export const ESTADOS = ["preparacion", "publicado"];
export const TONOS_MATERIA = ["violeta", "cielo", "ambar", "menta", "rosa", "indigo", "lima", "durazno"];
export const ICONOS_MATERIA = ["Sigma", "Calculator", "FunctionSquare", "Shapes", "Ruler", "LineChart", "Atom", "BookOpen", "Blocks", "Scale"];

const ID = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;
const ID_CONCEPTO = /^[a-z0-9]+(?:-[a-z0-9]+)*\/[a-z0-9]+(?:-[a-z0-9]+)*$/;
const ARCHIVO_PIEZA = /^piezas\/[a-z0-9-]+\.jsx$/;
const YOUTUBE = /^[A-Za-z0-9_-]{11}$/;
const MEDIOS = /\.(mp4|webm|mov|m4v|avi|mkv|mp3|wav|m4a)$/i;
const texto = (v, max = 120) => typeof v === "string" && v.trim().length > 0 && v.length <= max;

/*
 * temas/_facultades/<id>.json — una facultad nueva es UNA ficha (9-dic-2026,
 * Mateo: «crea la facultad [nombre]»). Con ella sale en el registro, tiene
 * su hub y queda lista para materias. La base la acepta tras la migración que
 * escribe `node scripts/temas/migracion.mjs` (tabla public.facultades).
 */
const HEX = /^#[0-9A-Fa-f]{6}$/;
export function revisarFacultad(f, { archivo = "?" } = {}) {
  const e = [];
  const dice = (campo, causa) => e.push(`temas/_facultades/${archivo} · ${campo}: ${causa}`);
  if (!f || typeof f !== "object") { dice("(archivo)", "no es un objeto JSON"); return e; }
  if (!/^[a-z]{2,12}$/.test(f.id ?? "")) dice("id", "falta: de 2 a 12 letras minúsculas, sin tildes (p. ej. «gri»)");
  else if (`${f.id}.json` !== archivo) dice("id", `el archivo debe llamarse ${f.id}.json`);
  if (!/^[A-ZÁÉÍÓÚÑ]{2,8}$/.test(f.sigla ?? "")) dice("sigla", "falta: de 2 a 8 mayúsculas (p. ej. «GRI»)");
  if (!texto(f.nombre, 60)) dice("nombre", "falta (máximo 60 caracteres)");
  if (!texto(f.resumen, 60)) dice("resumen", "falta (una línea, máximo 60 caracteres)");
  if (!HEX.test(f.tono ?? "")) dice("tono", "falta: el color de la facultad en hexadecimal, p. ej. «#C4475E»");
  if (f.logo !== null && !/^\/[a-z0-9/_-]+\.(svg|png|webp)$/.test(f.logo ?? "")) dice("logo", "null o la ruta pública del logo, p. ej. «/facultades/gri.svg»");
  if (!ESTADOS.includes(f.estado)) dice("estado", `debe ser ${ESTADOS.join(" o ")} (en preparación solo la ve el equipo en el registro)`);
  if (typeof f.nueva !== "boolean") dice("nueva", "falta: true pone la cinta «Nueva» en el registro");
  return e;
}

/* materia.json */
export function revisarMateria(m, { carpeta = "?", facultades = null } = {}) {
  const e = [];
  const dice = (campo, causa) => e.push(`temas/${carpeta}/materia.json · ${campo}: ${causa}`);
  if (!m || typeof m !== "object") { dice("(archivo)", "no es un objeto JSON"); return e; }
  if (!ID.test(m.id ?? "")) dice("id", "falta o no es minúsculas-con-guiones");
  else if (m.id !== carpeta) dice("id", `debe llamarse igual que su carpeta («${carpeta}»)`);
  if (!texto(m.nombre, 60)) dice("nombre", "falta (máximo 60 caracteres)");
  if (!texto(m.descripcion, 200)) dice("descripcion", "falta (una frase, máximo 200 caracteres)");
  if (!TONOS_MATERIA.includes(m.tono)) dice("tono", `debe ser uno de: ${TONOS_MATERIA.join(", ")}`);
  if (!ICONOS_MATERIA.includes(m.icono)) dice("icono", `debe ser uno de: ${ICONOS_MATERIA.join(", ")}`);
  if (!texto(m.profesor, 80)) dice("profesor", "falta (nombre del profesor, o «Por confirmar»)");
  if (!/^[a-z0-9]+-$/.test(m.prefijo ?? "")) dice("prefijo", "falta: el comienzo de todos los ids de pieza, p. ej. «pc-»");
  if (!ESTADOS.includes(m.estado)) dice("estado", `debe ser ${ESTADOS.join(" o ")}`);
  if (typeof m.transversal !== "boolean") dice("transversal", "falta: true si es como Fundamentos (la usan todas), false si no");
  /* Una materia sirve a una o varias facultades SIN duplicarse (Precálculo en FAE y GRI = un solo materia.json). */
  if (m.transversal === true) {
    if (m.facultades !== undefined) dice("facultades", "una transversal la ven todas las facultades: quita el campo");
  } else if (!Array.isArray(m.facultades) || m.facultades.length === 0) {
    dice("facultades", "falta: la lista de facultades que la tienen, p. ej. [\"gri\"]");
  } else {
    if (new Set(m.facultades).size !== m.facultades.length) dice("facultades", "hay una facultad repetida");
    for (const f of m.facultades) if (facultades && !facultades.has(f)) dice("facultades", `«${f}» no existe: créala primero en temas/_facultades/`);
  }
  if (!Array.isArray(m.temas) || m.temas.length === 0) dice("temas", "falta la lista de temas, en orden");
  else {
    m.temas.forEach((t, i) => {
      if (!ID.test(t?.id ?? "")) dice(`temas[${i}].id`, "falta o no es minúsculas-con-guiones");
      if (!texto(t?.nombre, 60)) dice(`temas[${i}].nombre`, "falta");
      if (!texto(t?.resumen, 160)) dice(`temas[${i}].resumen`, "falta (una frase)");
    });
    const ids = m.temas.map((t) => t?.id);
    if (new Set(ids).size !== ids.length) dice("temas", "hay un tema repetido");
  }
  return e;
}

/*
 * piezas.json. `contexto`:
 *   materia     la materia ya revisada (su prefijo y sus temas)
 *   carpeta     "materia/tema"
 *   archivos    nombres de archivo que hay en la carpeta del paquete (relativos)
 *   conceptos   Set con los ids del mapa de bases
 *   idsAjenos   Set con los ids de pieza de los demás paquetes y de las materias viejas
 */
export function revisarPaquete(p, { materia, carpeta = "?/?", archivos = new Set(), conceptos = new Set(), idsAjenos = new Set() } = {}) {
  const e = [];
  const dice = (campo, causa) => e.push(`temas/${carpeta}/piezas.json · ${campo}: ${causa}`);
  const [mId, tId] = carpeta.split("/");
  if (!archivos.has("plan.md")) e.push(`temas/${carpeta}: falta plan.md (lo arma Noether, el arquitecto del tema)`);
  for (const a of archivos) if (MEDIOS.test(a)) e.push(`temas/${carpeta}/${a}: los videos y audios no van al repositorio; súbelo al almacenamiento del proyecto o a YouTube y pon el enlace en piezas.json`);
  if (!p || typeof p !== "object") { dice("(archivo)", "no es un objeto JSON"); return e; }
  if (p.materia !== mId) dice("materia", `debe ser «${mId}»`);
  if (p.tema !== tId) dice("tema", `debe ser «${tId}»`);
  if (materia && !(materia.temas ?? []).some((t) => t.id === tId)) dice("tema", `«${tId}» no está en la lista de temas de temas/${mId}/materia.json`);
  if (!ESTADOS.includes(p.estado)) dice("estado", `debe ser ${ESTADOS.join(" o ")}`);
  if (!Array.isArray(p.subtemas) || p.subtemas.length === 0) dice("subtemas", "falta la lista de subtemas ({ id, nombre })");
  const subtemas = new Set((p.subtemas ?? []).map((s) => s?.id));
  (p.subtemas ?? []).forEach((s, i) => {
    if (!ID.test(s?.id ?? "")) dice(`subtemas[${i}].id`, "falta o no es minúsculas-con-guiones");
    if (!texto(s?.nombre, 80)) dice(`subtemas[${i}].nombre`, "falta");
  });
  if (!Array.isArray(p.piezas) || p.piezas.length === 0) { dice("piezas", "el paquete no trae piezas"); return e; }

  const vistos = new Set();
  const ordenes = new Map();
  p.piezas.forEach((pz, i) => {
    const nom = `piezas[${i}]${pz?.id ? ` (${pz.id})` : ""}`;
    if (!pz || typeof pz !== "object") { dice(nom, "no es un objeto"); return; }
    if (!ID.test(pz.id ?? "")) dice(`${nom}.id`, "falta o no es minúsculas-con-guiones");
    else {
      if (materia?.prefijo && !pz.id.startsWith(materia.prefijo)) dice(`${nom}.id`, `debe empezar por el prefijo de la materia «${materia.prefijo}»`);
      if (pz.id.length > 60) dice(`${nom}.id`, "máximo 60 caracteres");
      if (vistos.has(pz.id)) dice(`${nom}.id`, "repetido en este paquete");
      if (idsAjenos.has(pz.id)) dice(`${nom}.id`, "ya lo usa otra pieza de la plataforma (los ids no se reutilizan nunca)");
      vistos.add(pz.id);
    }
    if (!TIPOS.includes(pz.tipo)) { dice(`${nom}.tipo`, `debe ser ${TIPOS.join(", ")}`); return; }
    if (!(FORMATOS[pz.tipo] ?? []).includes(pz.formato)) dice(`${nom}.formato`, `para «${pz.tipo}» debe ser ${FORMATOS[pz.tipo].join(" o ")}`);
    if (!texto(pz.nombre, 80)) dice(`${nom}.nombre`, "falta (máximo 80 caracteres)");
    if (!ID_CONCEPTO.test(pz.concepto ?? "")) dice(`${nom}.concepto`, "falta la etiqueta de concepto «materia/concepto»");
    else if (!conceptos.has(pz.concepto)) dice(`${nom}.concepto`, `«${pz.concepto}» no está en el mapa de bases (pídeselo a Erwin con el plan.md)`);
    if (!subtemas.has(pz.subtema)) dice(`${nom}.subtema`, `«${pz.subtema ?? ""}» no está en la lista de subtemas del paquete`);
    if (!Number.isInteger(pz.orden) || pz.orden < 1) dice(`${nom}.orden`, "falta: entero desde 1 (su lugar en el camino)");
    else {
      const k = `${pz.tipo === "hacer" ? "hacer" : "aprender"}:${pz.orden}`;
      if (ordenes.has(k)) dice(`${nom}.orden`, `${pz.orden} ya lo tiene ${ordenes.get(k)} en la misma mitad`);
      ordenes.set(k, pz.id);
    }
    if (!Array.isArray(pz.bases)) dice(`${nom}.bases`, "falta: lista de conceptos que necesita (puede ir vacía)");
    else for (const b of pz.bases) if (!conceptos.has(b)) dice(`${nom}.bases`, `«${b}» no está en el mapa de bases`);
    if (typeof pz.casoDelDia !== "boolean") dice(`${nom}.casoDelDia`, "falta: true o false");
    if (typeof pz.sala !== "boolean") dice(`${nom}.sala`, "falta: true o false");

    if (pz.formato === "componente") {
      if (!ARCHIVO_PIEZA.test(pz.archivo ?? "")) dice(`${nom}.archivo`, "falta: «piezas/<nombre>.jsx»");
      else if (!archivos.has(pz.archivo)) dice(`${nom}.archivo`, `no existe ${pz.archivo} en el paquete`);
    }
    if (pz.formato === "youtube" && !YOUTUBE.test(pz.youtube ?? "")) dice(`${nom}.youtube`, "falta el id de 11 caracteres del video");
    if (pz.formato === "almacenamiento" && !/^https:\/\/[^\s]+$/.test(pz.url ?? "")) dice(`${nom}.url`, "falta el enlace https del almacenamiento del proyecto");

    if (pz.tipo === "hacer") {
      if (!(pz.dificultad in FP_POR_DIFICULTAD)) dice(`${nom}.dificultad`, `debe ser ${Object.keys(FP_POR_DIFICULTAD).join(", ")}`);
      else if (pz.fp !== FP_POR_DIFICULTAD[pz.dificultad]) dice(`${nom}.fp`, `para «${pz.dificultad}» son ${FP_POR_DIFICULTAD[pz.dificultad]} FP`);
      if (pz.formato === "componente" && (!pz.items || typeof pz.items !== "object" || Object.keys(pz.items).length === 0 || !Object.values(pz.items).every((t) => texto(t, 160))))
        dice(`${nom}.items`, "falta: { idDeÍtem: texto } con cada ítem que la pieza manda al panel docente");
      if (pz.etapas !== undefined && !(Number.isInteger(pz.etapas) && pz.etapas >= 1 && pz.etapas <= 5)) dice(`${nom}.etapas`, "entero de 1 a 5");
    } else if (pz.casoDelDia || pz.sala) {
      dice(`${nom}`, "solo un Hacer puede ir al caso del día o a la sala");
    }
    if (pz.casoDelDia || pz.sala || pz.formato === "preguntas") {
      const ps = pz.preguntas;
      if (!Array.isArray(ps) || ps.length < 3) dice(`${nom}.preguntas`, "hacen falta al menos 3 preguntas (formato «preguntas», caso del día o sala)");
      else ps.forEach((q, j) => {
        if (!texto(q?.consigna, 240)) dice(`${nom}.preguntas[${j}].consigna`, "falta");
        if (!Array.isArray(q?.opciones) || q.opciones.length < 2 || q.opciones.length > 4 || !q.opciones.every((o) => texto(o, 120))) dice(`${nom}.preguntas[${j}].opciones`, "de 2 a 4 opciones con texto");
        else if (!Number.isInteger(q.correcta) || q.correcta < 0 || q.correcta >= q.opciones.length) dice(`${nom}.preguntas[${j}].correcta`, "índice de la opción correcta (desde 0)");
        if (!texto(q?.retro, 160)) dice(`${nom}.preguntas[${j}].retro`, "falta la retroalimentación (≤ 160 caracteres)");
      });
    }
  });
  return e;
}
