import { SUBJECTS, temasVisibles, actividadesDeTipo, APRENDER, HACER } from "../data/subjects.js";

/*
 * El camino de una materia para la portada nueva (Erwin, 3-dic-2026).
 *
 * Función pura: recibe la materia y el conjunto de actividades hechas (el de
 * actividades_hechas(), el mismo que usa el camino de cada tema) y dice qué
 * temas están hechos, cuál es el actual y cuánto le falta. «Hecho» es la regla
 * de siempre (resumen.js): toda su mitad Hacer completa. Un tema sin retos
 * (aún sin Hacer) cuenta como hecho cuando se vieron todos sus Aprender.
 */
export const MATERIAS_PORTADA = [
  { id: "macroeconomia", corto: "Macro", tono: "durazno" },
  { id: "gestion-proyectos", corto: "Proyectos", tono: "cielo" },
  { id: "logistica", corto: "Logística", tono: "ambar" },
];

export function caminoDe(materiaId, hechas = new Set()) {
  const materia = SUBJECTS[materiaId];
  const temas = temasVisibles(materia).map((t) => {
    const a = actividadesDeTipo(t, APRENDER).map((x) => x.id);
    const h = actividadesDeTipo(t, HACER).map((x) => x.id);
    const aH = a.filter((id) => hechas.has(id)).length;
    const hH = h.filter((id) => hechas.has(id)).length;
    const completo = h.length > 0 ? hH === h.length : a.length > 0 && aH === a.length;
    return {
      id: t.id,
      titulo: t.title,
      aprender: { hechas: aH, total: a.length },
      hacer: { hechas: hH, total: h.length },
      completo,
      empezado: aH + hH > 0,
    };
  });
  const iActual = temas.findIndex((t) => !t.completo);
  const hechos = temas.filter((t) => t.completo).length;
  return {
    materiaId,
    nombre: materia?.name ?? materiaId,
    temas: temas.map((t, i) => ({ ...t, estado: t.completo ? "hecho" : i === iActual ? "actual" : "pendiente" })),
    actual: iActual >= 0 ? iActual : null,
    hechos,
    total: temas.length,
    terminada: temas.length > 0 && iActual < 0,
  };
}

/* La materia con la que abre: la última que tocó en esta portada, o la que más ha trabajado. */
export function materiaInicial(hechasPorMateria = {}, guardada = null) {
  if (guardada && MATERIAS_PORTADA.some((m) => m.id === guardada)) return guardada;
  let mejor = MATERIAS_PORTADA[0].id;
  let max = 0;
  for (const m of MATERIAS_PORTADA) {
    const n = hechasPorMateria[m.id]?.size ?? 0;
    if (n > max) { max = n; mejor = m.id; }
  }
  return mejor;
}

/*
 * La frase de la mascota: el siguiente paso, en una línea, y sin inventar
 * datos (no hay fecha de parcial en la base, así que no se nombra).
 */
export function fraseDeMascota(camino, tema, conSesion) {
  if (!tema) {
    return camino.terminada
      ? { frase: `¡Terminaste ${MATERIAS_PORTADA.find((m) => m.id === camino.materiaId)?.corto ?? camino.nombre}! ¿Repasamos lo que más cuesta?`, boton: "Repasar" }
      : { frase: `${camino.nombre} está en construcción. Mira otra materia.`, boton: null };
  }
  const faltanRetos = tema.hacer.total - tema.hacer.hechas;
  const faltanVideos = tema.aprender.total - tema.aprender.hechas;
  if (!conSesion) return { frase: `¡Hola! Empecemos por ${tema.titulo}. Es cortico.`, boton: "Vamos" };
  if (!tema.empezado) {
    const partes = [];
    if (tema.aprender.total) partes.push(`${tema.aprender.total} para aprender`);
    if (tema.hacer.total) partes.push(`${tema.hacer.total} retos`);
    return { frase: `¿Empezamos ${tema.titulo}? Son ${partes.join(" y ")}.`, boton: "Vamos" };
  }
  if (faltanRetos > 0) return { frase: `¿Terminamos ${tema.titulo}? ${faltanRetos === 1 ? "Te falta 1 reto" : `Te faltan ${faltanRetos} retos`}.`, boton: "Seguir" };
  return { frase: `¿Seguimos con ${tema.titulo}? ${faltanVideos === 1 ? "Te falta 1 para aprender" : `Te faltan ${faltanVideos} para aprender`}.`, boton: "Seguir" };
}
