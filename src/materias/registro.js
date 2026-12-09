/*
 * LA PLANTILLA DE MATERIA: todo lo que la plataforma sabe de las materias
 * que entraron por temas/<materia>/materia.json, leído del índice generado.
 * Lo usan la portada (tarjeta), el índice y el camino (vistas de esta
 * carpeta), subjects.js (FP, ranking, panel docente), el botón «¿Te
 * perdiste?» (adónde llevar) y, después, el caso del día y las salas.
 *
 * VISIBILIDAD («en preparación»): una materia o un tema con estado
 * "preparacion" solo lo ve el equipo. Se abre a estudiantes con UN cambio:
 * "estado": "publicado" en su materia.json (y en el piezas.json del tema).
 * El equipo lo ve abriendo la plataforma con ?equipo=1 (solo esa pestaña).
 */
import { MATERIAS_PLANTILLA, PAQUETES, COMPONENTES } from "./paquetes.generado.js";

const CLAVE_EQUIPO = "fae-equipo-previa";

export function equipoVe({ ubicacion = typeof window !== "undefined" ? window.location : null } = {}) {
  let ss = null;
  try { ss = typeof window !== "undefined" ? window.sessionStorage : null; } catch { ss = null; }
  if (ubicacion && /[?&]equipo=1(?:&|$)/.test(ubicacion.search ?? "")) {
    try { ss?.setItem(CLAVE_EQUIPO, "1"); } catch { /* privado */ }
    return true;
  }
  try { return ss?.getItem(CLAVE_EQUIPO) === "1"; } catch { return false; }
}

export const materiasPlantilla = () => MATERIAS_PLANTILLA;
export const esMateriaPlantilla = (id) => MATERIAS_PLANTILLA.some((m) => m.id === id);
export const materiaPlantilla = (id) => MATERIAS_PLANTILLA.find((m) => m.id === id) ?? null;
export const paqueteDe = (materiaId, temaId) => PAQUETES[`${materiaId}/${temaId}`] ?? null;

/* ¿Lo ve un estudiante? Solo lo publicado; el equipo lo ve todo. */
export function materiaVisible(m, equipo = equipoVe()) {
  return Boolean(m) && (equipo || m.estado === "publicado");
}
export function temaVisible(m, temaId, equipo = equipoVe()) {
  const p = paqueteDe(m?.id, temaId);
  return materiaVisible(m, equipo) && Boolean(p) && (equipo || p.estado === "publicado");
}

const ordenar = (a, b) => a.orden - b.orden;

/* Las piezas de un tema, con su materia y tema pegados, en el orden del camino. */
export function piezasDeTema(materiaId, temaId) {
  const p = paqueteDe(materiaId, temaId);
  if (!p) return [];
  return p.piezas.map((pz) => ({ ...pz, materiaId, temaId })).sort(ordenar);
}
export const aprenderDeTema = (m, t) => piezasDeTema(m, t).filter((pz) => pz.tipo !== "hacer");
export const hacerDeTema = (m, t) => piezasDeTema(m, t).filter((pz) => pz.tipo === "hacer");

export function todasLasPiezasPlantilla() {
  return MATERIAS_PLANTILLA.flatMap((m) => m.temas.flatMap((t) => piezasDeTema(m.id, t.id)));
}
export const piezaPlantilla = (id) => todasLasPiezasPlantilla().find((pz) => pz.id === id) ?? null;
export const cargadorDe = (id) => COMPONENTES[id] ?? null;

/* ── Rutas: #/materia/<materia>[.<tema>[.<pieza>]] (y la mitad en el modo) ── */
export const extraDe = (...partes) => partes.filter(Boolean).join(".");
export function leerExtra(extra) {
  const [materiaId = null, temaId = null, piezaId = null] = String(extra ?? "").split("?")[0].split(".").map((x) => x || null);
  return { materiaId, temaId, piezaId };
}
export function rutaDePieza(pz) {
  return { vista: "materia", modo: pz.tipo === "hacer" ? "hacer" : "aprender", extra: extraDe(pz.materiaId, pz.temaId, pz.id) };
}

/*
 * «¿Te perdiste?» → adónde llevar: la primera pieza Aprender (o video) que
 * enseña ese concepto, en cualquier materia de la plantilla. Así, en cuanto
 * entra el paquete de Fundamentos, el botón ya sabe llevar a su Aprender.
 */
export function aprenderDeConcepto(concepto, { tipo = "aprender" } = {}) {
  const pz = todasLasPiezasPlantilla().find((p) => p.concepto === concepto && p.tipo === tipo);
  return pz ? rutaDePieza(pz) : null;
}
export function videoDeConcepto(concepto) {
  return todasLasPiezasPlantilla().find((p) => p.concepto === concepto && p.tipo === "video") ?? null;
}

/*
 * La entrada de la materia en SUBJECTS (src/data/subjects.js): de ahí salen
 * los FP, el ranking, las medallas y el panel docente. Entran TODAS las
 * Hacer de los paquetes integrados (también en preparación: el equipo las
 * juega con FP de verdad), y cada una tiene su fila en el catálogo del
 * servidor (scripts/temas/migracion.mjs).
 */
export function materiaParaRegistro(m) {
  return {
    id: m.id,
    name: m.nombre,
    plantilla: true,
    topics: m.temas.map((t) => ({
      id: `${m.id}--${t.id}`,
      title: t.nombre,
      actividades: piezasDeTema(m.id, t.id).map((pz) => ({
        id: pz.id,
        nombre: pz.nombre,
        clasificacion: pz.tipo === "hacer"
          ? { tipo: "hacer", modalidad: "evaluativa", dificultad: pz.dificultad, fpBase: pz.fp, ...(pz.etapas > 1 ? { etapas: pz.etapas } : {}) }
          : { tipo: "aprender" },
      })),
    })).filter((t) => t.actividades.length > 0),
  };
}

/* El id de tema en el servidor y en subjects.js: «materia--tema», único en toda la plataforma. */
export const temaServidor = (materiaId, temaId) => `${materiaId}--${temaId}`;

/*
 * Cómo nombra el panel docente cada ítem de las Hacer de la plantilla
 * (src/docente/etiquetasItem.js las suma a sus REGLAS): las de formato
 * «preguntas» mandan q1, q2…; las de «componente» declaran sus `items`.
 */
export const REGLAS_PLANTILLA = Object.fromEntries(
  todasLasPiezasPlantilla().filter((pz) => pz.tipo === "hacer").map((pz) => {
    const nombres = pz.formato === "preguntas"
      ? Object.fromEntries((pz.preguntas ?? []).map((q, j) => [`q${j + 1}`, q.consigna]))
      : (pz.items ?? {});
    return [pz.id, (id) => nombres[id] ?? null];
  }),
);
