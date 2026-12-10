/*
 * ═══════════ QUÉ VE CADA FACULTAD (Erwin, dueño de facultades y materias, 9-dic-2026) ═══════════
 *
 * Una sola fuente para «¿esta materia es de esta facultad?». La usan el
 * inicio, los hubs, la navegación (App.jsx), la vista de materia, las salas
 * y el caso del día. Formato y vocabulario de Mateo:
 * orquestador/conocimiento/materias-y-facultades.md.
 *
 *  - Una materia de la plantilla dice a qué facultades sirve en su
 *    materia.json (`facultades`). Una materia en varias facultades es UNA
 *    sola materia: mismo contenido, mismos datos.
 *  - Una TRANSVERSAL (Fundamentos) la ven todas, y por eso «¿Te perdiste?»
 *    puede llevar a una base desde cualquier facultad.
 *  - Las materias de antes de la plantilla (Macro, Proyectos, Logística…)
 *    son de la FAE.
 *  - La facultad fija del estudiante no se toca nunca aquí: esto solo
 *    decide qué se le muestra.
 */
import { materiasPlantilla, materiaPlantilla, materiaVisible, equipoVe, leerExtra } from "../materias/registro.js";
import { FACULTADES, FACULTAD, VISTAS_DE_CUENTA } from "./facultades.js";

/* La facultad de todo lo que existía antes de la plantilla. */
export const FACULTAD_HISTORICA = "fae";

/* Vistas que no son de una facultad: la cuenta y lo transversal. */
const VISTAS_TRANSVERSALES = new Set([...VISTAS_DE_CUENTA, "fundamentos"]);

export function facultadesDeMateria(id) {
  const m = materiaPlantilla(id);
  if (!m) return [FACULTAD_HISTORICA];
  return m.transversal ? FACULTADES.map((f) => f.id) : [...(m.facultades ?? [])];
}
export const esTransversal = (id) => Boolean(materiaPlantilla(id)?.transversal);
export const materiaEnFacultad = (id, facultad) => facultadesDeMateria(id).includes(facultad);

/*
 * Las tarjetas de la plantilla que salen en el inicio de una facultad.
 * Las TRANSVERSALES (Fundamentos) no salen (Mateo, 10-dic-2026: «Fundamentos
 * es el mapa de bases que se usa por detrás, no una materia del inicio»):
 * siguen abriéndose desde «¿Te perdiste?».
 */
export function materiasDeFacultad(facultad, equipo = equipoVe()) {
  return materiasPlantilla().filter((m) => !m.transversal && materiaVisible(m, equipo) && materiaEnFacultad(m.id, facultad));
}

/*
 * ¿Puede un estudiante de `facultad` abrir esta vista? Si no, App.jsx lo
 * devuelve a SU inicio (el hub de su facultad). La FAE sigue abriendo todo lo
 * de siempre; una materia de la plantilla se abre solo desde sus facultades
 * (o desde todas, si es transversal).
 */
export function vistaPermitida(view, extra, facultad) {
  if (VISTAS_TRANSVERSALES.has(view)) return true;
  if (view === "materia") {
    const { materiaId } = leerExtra(extra);
    return !materiaId || !materiaPlantilla(materiaId) || materiaEnFacultad(materiaId, facultad);
  }
  return facultad === FACULTAD_HISTORICA;
}

/*
 * EL EQUIPO PRUEBA COMO OTRA FACULTAD. Con ?equipo=1&facultad=gri la página
 * se comporta como para un estudiante de Gobierno (solo en esta pestaña).
 * Sin ?equipo=1 no hace nada: un estudiante no puede cambiarse de facultad.
 */
const CLAVE_PREVIA = "fae-facultad-previa";
export function facultadPrevia({ ubicacion = typeof window !== "undefined" ? window.location : null } = {}) {
  if (!equipoVe({ ubicacion })) return null;
  let ss = null;
  try { ss = typeof window !== "undefined" ? window.sessionStorage : null; } catch { ss = null; }
  const m = /[?&]facultad=([a-z]{2,12})(?:&|$)/.exec(ubicacion?.search ?? "");
  if (m && FACULTAD[m[1]]) {
    try { ss?.setItem(CLAVE_PREVIA, m[1]); } catch { /* privado */ }
    return m[1];
  }
  try { const v = ss?.getItem(CLAVE_PREVIA); return FACULTAD[v] ? v : null; } catch { return null; }
}

/*
 * EL SELECTOR CAMBIA LA FACULTAD DE PRUEBA (10-dic-2026, Mateo: «un botón,
 * sin tocar la URL»). Guarda la elegida en la pestaña y quita «facultad=» de
 * la dirección, que si no volvería a mandar sobre el botón al recargar.
 */
export function fijarFacultadPrevia(id) {
  if (!FACULTAD[id] || typeof window === "undefined") return;
  try { window.sessionStorage.setItem(CLAVE_PREVIA, id); } catch { /* privado */ }
  try {
    const u = new URL(window.location.href);
    if (u.searchParams.has("facultad")) {
      u.searchParams.delete("facultad");
      window.history.replaceState(window.history.state, "", u);
    }
  } catch { /* sin history: la pestaña ya guardó la elección */ }
}

/*
 * EL CASO DEL DÍA POR FACULTAD. Construido, pero se enciende SOLO cuando una
 * segunda facultad tiene su primera materia abierta (orden de Mateo). Hasta
 * entonces el caso del día sigue igual para todos.
 */
export function facultadesConMateriaAbierta() {
  const abiertas = new Set([FACULTAD_HISTORICA]);
  for (const m of materiasPlantilla()) {
    if (m.estado !== "publicado" || m.transversal) continue;
    for (const f of m.facultades ?? []) abiertas.add(f);
  }
  return abiertas;
}
export const casoPorFacultadActivo = () => facultadesConMateriaAbierta().size >= 2;
export function materiasDelCaso(lista, facultad, activo = casoPorFacultadActivo()) {
  if (!activo) return lista;
  return lista.filter((m) => materiaEnFacultad(m.id, facultad));
}

/*
 * LAS SALAS. Amigos de facultades distintas pueden jugar juntos, pero solo
 * con materias que TODOS tengan.
 */
export function materiasEnComun(lista, facultades) {
  const fs = [...new Set(facultades.filter(Boolean))];
  if (fs.length === 0) return lista;
  return lista.filter((m) => fs.every((f) => materiaEnFacultad(m.id, f)));
}
