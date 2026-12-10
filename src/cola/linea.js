/*
 * LA LÍNEA DE PRODUCCIÓN DE MATERIAS — el modelo (Erwin, 10-dic-2026).
 *
 * Funciones puras: no leen disco ni red. Las usan los scripts de
 * `scripts/cola/` (turno, marcar, tablero) y sus pruebas. El canon que explica
 * el porqué está en `orquestador/conocimiento/linea-de-produccion.md`; el
 * cómo técnico, en `orquestador/conocimiento/linea-tecnica.md`.
 *
 * Dónde vive el estado: en la rama `cola` del repositorio (huérfana, solo
 * estado, nunca material del profesor):
 *
 *   ordenes/<orden>/orden.json                 la orden (solo la escribe Erwin)
 *   ordenes/<orden>/etapas/<clave>.json        una etapa (solo la escribe su dueño)
 *   TABLERO.md                                 se regenera en cada marca
 *
 * <clave> es `<tema>.<etapa>` para las etapas por tema y `_materia.<etapa>`
 * para las de la materia entera. Un archivo por etapa y un dueño por archivo:
 * dos agentes nunca escriben el mismo archivo, así que no hay choques.
 */

export const AGENTES = ["erwin", "noether", "jane", "gen"];

/* Etapas en el orden en que se muestran y se ofrecen. `requiere(t)` recibe el
 * índice del tema y devuelve las claves que deben estar «hechas» antes. */
export const ETAPAS = [
  { id: "alta", nivel: "materia", dueno: "erwin", nombre: "Alta de la materia y lista de temas" },
  { id: "plan", nivel: "tema", dueno: "noether", nombre: "Plan del tema" },
  { id: "aprender", nivel: "tema", dueno: "noether", nombre: "Aprender interactivos" },
  { id: "videos", nivel: "tema", dueno: "jane", nombre: "Videos" },
  { id: "actividades", nivel: "tema", dueno: "gen", nombre: "Actividades" },
  { id: "alinear", nivel: "tema", dueno: "gen", nombre: "Pasada de alineación con los Aprender" },
  { id: "integrar", nivel: "tema", dueno: "erwin", nombre: "Integración y prueba" },
  { id: "cierre", nivel: "materia", dueno: "erwin", nombre: "Prueba completa y video del recorrido" },
  { id: "aviso", nivel: "materia", dueno: "erwin", nombre: "Mensaje final a Mateo" },
];
export const ETAPA = Object.fromEntries(ETAPAS.map((e) => [e.id, e]));
export const ETAPAS_TEMA = ETAPAS.filter((e) => e.nivel === "tema");

export const ESTADOS_ORDEN = ["nueva", "en-curso", "esperando-visto-bueno", "publicada", "retirada"];
/* Las que todavía ocupan la línea (una a la vez, por orden de llegada). */
const ACTIVA = new Set(["nueva", "en-curso"]);

export const clave = (tema, etapa) => `${tema ?? "_materia"}.${etapa}`;
export const partirClave = (k) => {
  const i = k.lastIndexOf(".");
  const tema = k.slice(0, i);
  return { tema: tema === "_materia" ? null : tema, etapa: k.slice(i + 1) };
};

/* Qué claves deben estar hechas antes de `etapa` en el tema de índice `i`. */
export function requisitos(orden, etapa, i = null) {
  const temas = (orden.temas ?? []).map((t) => t.id);
  const t = i == null ? null : temas[i];
  switch (etapa) {
    case "alta": return [];
    case "plan": return [clave(null, "alta"), ...(i > 0 ? [clave(temas[i - 1], "plan")] : [])];
    /* Trabajo en cadena: Noether arma el plan del tema siguiente antes de
     * sus Aprender, para que Jane y Gen nunca esperen un plan. */
    case "aprender": return [clave(t, "plan"), ...(i + 1 < temas.length ? [clave(temas[i + 1], "plan")] : [])];
    case "videos": return [clave(t, "plan")];
    case "actividades": return [clave(t, "plan")];
    case "alinear": return [clave(t, "actividades"), clave(t, "aprender")];
    case "integrar": return [clave(t, "aprender"), clave(t, "videos"), clave(t, "alinear")];
    case "cierre": return temas.length ? temas.map((x) => clave(x, "integrar")) : [clave(null, "alta")];
    case "aviso": return [clave(null, "cierre")];
    default: throw new Error(`etapa desconocida: ${etapa}`);
  }
}

/* Todas las claves de una orden, en orden de presentación. */
export function claves(orden) {
  const out = [clave(null, "alta")];
  for (const t of orden.temas ?? []) for (const e of ETAPAS_TEMA) out.push(clave(t.id, e.id));
  out.push(clave(null, "cierre"), clave(null, "aviso"));
  return out;
}

export const hecha = (et) => et?.estado === "hecha";
export const piezasHechas = (et) => (et?.piezas ?? []).filter((p) => p.hecha).length;
export const primeraSinMarcar = (et) => (et?.piezas ?? []).find((p) => !p.hecha) ?? null;

/* La orden que ocupa la línea: la activa más antigua (por número). */
export function ordenActiva(ordenes) {
  return [...ordenes].filter((o) => ACTIVA.has(o.estado)).sort((a, b) => a.n - b.n)[0] ?? null;
}

/*
 * Las órdenes en las que se trabaja ahora: la de la línea y, además, las que
 * Erwin marcó `"paralela": true` (Mateo, 10-dic: Cálculo 1 avanza en paralelo
 * a Precálculo en todo lo que no necesita voz). Por número de llegada.
 */
export function ordenesEnTrabajo(ordenes) {
  const linea = ordenActiva(ordenes);
  return [...ordenes]
    .filter((o) => ACTIVA.has(o.estado) && (o === linea || o.id === linea?.id || o.paralela === true))
    .sort((a, b) => a.n - b.n);
}

/* Etapas en pausa en una orden (`"pausa": ["videos"]`): nadie las toma, y
 * las que dependen de ellas (integrar) no las esperan. Se retoman quitando la
 * pausa; lo integrado sin ellas se completa después. */
export const enPausa = (orden, k) => (orden.pausa ?? []).includes(partirClave(k).etapa);

/*
 * Lo que le toca a `agente` en la orden: etapas suyas, no hechas, no
 * bloqueadas, con requisitos cumplidos. Primero lo que ya empezó (para
 * retomar en la primera casilla sin marcar), luego por tema y etapa.
 */
export function pendientesDe(agente, orden, etapas) {
  const temas = (orden.temas ?? []).map((t) => t.id);
  const out = [];
  for (const k of claves(orden)) {
    const { tema, etapa } = partirClave(k);
    if (ETAPA[etapa].dueno !== agente) continue;
    const et = etapas[k];
    if (hecha(et) || et?.estado === "bloqueada" || enPausa(orden, k)) continue;
    const i = tema == null ? null : temas.indexOf(tema);
    if (!requisitos(orden, etapa, i).every((r) => hecha(etapas[r]) || enPausa(orden, r))) continue;
    out.push({ clave: k, tema, etapa, i, etapaDatos: et ?? null });
  }
  const pos = (x) => (x.etapaDatos?.estado === "en-curso" ? 0 : 1);
  return out
    .map((x, n) => ({ ...x, n }))
    .sort((a, b) => pos(a) - pos(b) || (a.i ?? -1) - (b.i ?? -1) || a.n - b.n)
    .map(({ n, ...x }) => x);
}

/* Cambios sobre una etapa (devuelven una etapa nueva; no mutan). */
const ahora = () => new Date().toISOString();
const base = (agente, et) => ({ estado: "pendiente", dueno: agente, piezas: [], decisiones: [], bloqueo: null, ...(et ?? {}) });

export function comprobarDueno(agente, k) {
  const { etapa } = partirClave(k);
  if (!ETAPA[etapa]) throw new Error(`etapa desconocida: ${etapa}`);
  if (ETAPA[etapa].dueno !== agente) throw new Error(`la etapa ${k} es de ${ETAPA[etapa].dueno}, no de ${agente}`);
}

export function empezar(agente, k, et, piezas = []) {
  comprobarDueno(agente, k);
  const e = base(agente, et);
  const ids = new Set(e.piezas.map((p) => p.id));
  const nuevas = piezas.filter((p) => !ids.has(p.id)).map((p) => ({ id: p.id, titulo: p.titulo ?? p.id, hecha: false, ref: null }));
  return { ...e, estado: e.estado === "hecha" ? "hecha" : "en-curso", piezas: [...e.piezas, ...nuevas], actualizado: ahora() };
}

export function marcarPieza(agente, k, et, id, ref = null) {
  comprobarDueno(agente, k);
  const e = base(agente, et);
  if (!e.piezas.some((p) => p.id === id)) throw new Error(`la pieza «${id}» no está en ${k}; agrégala con «empezar … --piezas»`);
  return { ...e, estado: e.estado === "pendiente" ? "en-curso" : e.estado, piezas: e.piezas.map((p) => (p.id === id ? { ...p, hecha: true, ref: ref ?? p.ref } : p)), actualizado: ahora() };
}

export function terminar(agente, k, et, { forzar = false } = {}) {
  comprobarDueno(agente, k);
  const e = base(agente, et);
  const falta = e.piezas.filter((p) => !p.hecha);
  if (falta.length && !forzar) throw new Error(`faltan ${falta.length} pieza(s) en ${k}: ${falta.map((p) => p.id).join(", ")}`);
  return { ...e, estado: "hecha", bloqueo: null, actualizado: ahora() };
}

export function decidir(agente, k, et, texto) {
  comprobarDueno(agente, k);
  const e = base(agente, et);
  return { ...e, decisiones: [...e.decisiones, { fecha: ahora(), texto }], actualizado: ahora() };
}

/* «Bloqueada» es solo para lo crítico: irreversible o material imposible de suplir. */
export function bloquear(agente, k, et, motivo) {
  comprobarDueno(agente, k);
  return { ...base(agente, et), estado: "bloqueada", bloqueo: { fecha: ahora(), motivo }, actualizado: ahora() };
}

export function desbloquear(agente, k, et) {
  comprobarDueno(agente, k);
  const e = base(agente, et);
  return { ...e, estado: e.piezas.some((p) => p.hecha) ? "en-curso" : "pendiente", bloqueo: null, actualizado: ahora() };
}

/* ── El tablero ─────────────────────────────────────────────────────────── */

const ICONO = { hecha: "✅", "en-curso": "🔧", bloqueada: "⛔", pendiente: "—", lista: "▶" };

export function celda(orden, etapas, k) {
  const et = etapas[k];
  const { tema, etapa } = partirClave(k);
  const temas = (orden.temas ?? []).map((t) => t.id);
  if (et?.estado === "hecha") return ICONO.hecha;
  if (et?.estado === "bloqueada") return ICONO.bloqueada;
  const n = et?.piezas?.length ?? 0;
  if (et?.estado === "en-curso") return `${ICONO["en-curso"]} ${piezasHechas(et)}/${n}`;
  const i = tema == null ? null : temas.indexOf(tema);
  return requisitos(orden, etapa, i).every((r) => hecha(etapas[r])) ? ICONO.lista : ICONO.pendiente;
}

const ESTADO_ORDEN_TXT = {
  nueva: "nueva (esperando a Erwin)",
  "en-curso": "en curso",
  "esperando-visto-bueno": "completa: esperando el visto bueno de Mateo",
  publicada: "publicada",
  retirada: "retirada",
};

/* `datos`: [{ orden, etapas }] — devuelve el Markdown del tablero. */
export function tablero(datos, { generado = ahora() } = {}) {
  const ordenes = datos.map((d) => d.orden);
  const activa = ordenActiva(ordenes);
  const L = [];
  L.push("# Tablero de la línea de producción de materias", "");
  L.push(`> Se regenera solo en cada marca (\`node scripts/cola/marcar.mjs\`). No se edita a mano. Última: ${generado}.`);
  L.push("> Cómo funciona: `orquestador/conocimiento/linea-de-produccion.md` (en `main`).", "");
  L.push("Leyenda: ✅ hecha · 🔧 en curso (piezas hechas/total) · ▶ lista para su dueño — esperando la etapa anterior · ⛔ bloqueada", "");
  if (!datos.length) {
    L.push("_La cola está vacía. Para pedir una materia: subcarpeta «[Materia] — [Facultad]» en el buzón «Planck · Entrada» del Drive._");
    return L.join("\n") + "\n";
  }
  L.push("| # | Materia | Facultad | Estado | Llegada |", "|---|---|---|---|---|");
  for (const o of [...ordenes].sort((a, b) => a.n - b.n)) {
    const marca = activa && o.id === activa.id ? " ← en la línea" : (o.paralela && ACTIVA.has(o.estado) ? " ← en paralelo" : "");
    L.push(`| ${o.n} | ${o.nombre} | ${o.facultad} | ${ESTADO_ORDEN_TXT[o.estado] ?? o.estado}${marca} | ${(o.llegada ?? "").slice(0, 10)} |`);
  }
  for (const { orden: o, etapas } of [...datos].sort((a, b) => a.orden.n - b.orden.n)) {
    L.push("", `## ${o.n}. ${o.nombre} — ${o.facultad}`, "");
    const enlaces = [];
    if (o.origen?.url) enlaces.push(`[carpeta del buzón](${o.origen.url}) (privada)`);
    if (o.issue) enlaces.push(`orden #${o.issue}`);
    if (enlaces.length) L.push(enlaces.join(" · "), "");
    const m = (e) => celda(o, etapas, clave(null, e));
    L.push(`Alta: ${m("alta")} · Cierre: ${m("cierre")} · Aviso a Mateo: ${m("aviso")}`, "");
    if ((o.temas ?? []).length) {
      L.push(`| Tema | ${ETAPAS_TEMA.map((e) => e.id[0].toUpperCase() + e.id.slice(1)).join(" | ")} |`);
      L.push(`|---|${ETAPAS_TEMA.map(() => "---").join("|")}|`);
      o.temas.forEach((t, i) => L.push(`| ${i + 1}. ${t.nombre} | ${ETAPAS_TEMA.map((e) => celda(o, etapas, clave(t.id, e.id))).join(" | ")} |`));
    }
    const bloqueos = Object.entries(etapas).filter(([, e]) => e?.estado === "bloqueada");
    if (bloqueos.length) {
      L.push("", "**Bloqueado:**");
      for (const [k, e] of bloqueos) L.push(`- ${k} (${e.dueno}): ${e.bloqueo?.motivo ?? "sin motivo"}`);
    }
    const dec = [...(o.decisiones ?? []).map((d) => ["erwin", "orden", d]), ...Object.entries(etapas).flatMap(([k, e]) => (e?.decisiones ?? []).map((d) => [e.dueno, k, d]))];
    if (dec.length) {
      L.push("", "<details><summary>Decisiones tomadas por los agentes (" + dec.length + ")</summary>", "");
      for (const [quien, k, d] of dec) L.push(`- **${quien}** · ${k}: ${d.texto}`);
      L.push("", "</details>");
    }
  }
  return L.join("\n") + "\n";
}

/* Resumen para el turno de un agente: la orden de la línea y las paralelas. */
export function resumenTurno(agente, datos) {
  const enTrabajo = ordenesEnTrabajo(datos.map((d) => d.orden));
  if (!enTrabajo.length) return { hay: false, lineas: [`NADA ${agente}: no hay orden activa en la cola`] };
  const lineas = [];
  let primera = null;
  for (const activa of enTrabajo) {
    const { etapas } = datos.find((d) => d.orden.id === activa.id);
    const p = pendientesDe(agente, activa, etapas);
    if (!p.length) continue;
    if (!primera) primera = { activa, pendientes: p };
    lineas.push(`TRABAJO ${agente} · orden ${activa.id} (${activa.nombre} — ${activa.facultad})${activa.paralela ? " · en paralelo" : ""}`);
    if (activa.origen?.carpeta) lineas.push(`material: carpeta de Drive ${activa.origen.carpeta} (léela con el conector de Google Drive; NUNCA al repo)`);
    if (activa.pausa?.length) lineas.push(`en pausa en esta orden (no las tomes): ${activa.pausa.join(", ")}`);
    for (const x of p) {
      const et = x.etapaDatos;
      const sig = primeraSinMarcar(et);
      const estado = et?.estado === "en-curso" ? `retoma en «${sig?.id ?? "cerrar la etapa"}» (${piezasHechas(et)}/${et.piezas.length})` : "por empezar";
      lineas.push(`- ${x.clave} · ${ETAPA[x.etapa].nombre} · ${estado}`);
    }
  }
  if (!primera) return { hay: false, lineas: [`NADA ${agente}: nada en tu etapa en ${enTrabajo.map((o) => o.id).join(", ")}`] };
  return { hay: true, lineas, ...primera };
}

/* ── El nombre de una carpeta del buzón ─────────────────────────────────────
 * Mateo escribe como le sale desde el celular: «Precalculo- gobierno y
 * relaciones», «Pensamiento critico 2-Gobierno y relaciones», «Cálculo 2 — FAE».
 * Se parte en el ÚLTIMO guion (-, –, —) y la facultad se busca por id, sigla o
 * nombre sin tildes ni mayúsculas, también por el comienzo del nombre
 * («gobierno y relaciones» → Gobierno y Relaciones Internacionales → gri).
 * La materia se reconoce si ya existe (mismo nombre sin tildes). */
export const normal = (s) => String(s ?? "").normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().replace(/[^a-z0-9]+/g, " ").trim();
export const slugDe = (s) => normal(s).replace(/ /g, "-");

export function leerCarpeta(titulo, { facultades = [], materias = [] } = {}) {
  const m = String(titulo).match(/^(.*\S)\s*[-–—]+\s*(\S.*)$/);
  if (!m) return { ok: false, motivo: `«${titulo}» no tiene la forma «Materia — Facultad»` };
  const [, crudoMateria, crudoFacultad] = m;
  const q = normal(crudoFacultad);
  const fac = facultades.find((f) => [f.id, f.sigla].some((x) => normal(x) === q))
    ?? facultades.find((f) => normal(f.nombre) === q)
    ?? facultades.find((f) => q.length >= 5 && (normal(f.nombre).startsWith(q) || q.startsWith(normal(f.nombre))));
  const nm = normal(crudoMateria);
  const mat = materias.find((x) => normal(x.nombre) === nm || x.id === slugDe(crudoMateria));
  return {
    ok: true,
    materia: mat?.id ?? slugDe(crudoMateria),
    nombre: mat?.nombre ?? crudoMateria.trim(),
    materiaExiste: Boolean(mat),
    facultad: fac?.id ?? null,
    facultadTexto: crudoFacultad.trim(),
  };
}
