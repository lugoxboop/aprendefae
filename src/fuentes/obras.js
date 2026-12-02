/*
 * ═══════════════════════════════════════════════════════════════════════════
 * LAS OBRAS QUE CITAMOS (una vez cada una, para todas las materias)
 *
 * Pedido de Mateo (29-nov-2026): cada microvideo y pantalla de Aprender dice
 * de dónde sale lo que enseña, «de tal a tal página, de tal libro». Visible,
 * pero secundario: no entra al video ni compite con él.
 *
 * Una pieza no escribe la referencia a mano: nombra la obra por su clave y da
 * su localizador (páginas o diapositivas). Así el nombre del libro se escribe
 * una sola vez y todas las materias citan igual.
 *
 *   corta     lo que se ve en la línea discreta, bajo el video
 *   completa  la referencia entera, al desplegar
 *   unidad    cómo se llama el localizador: ["pág.", "págs."] o ["diap.", "diap."]
 *
 * Regla: solo entra aquí una obra que alguien abrió y midió. Si la fuente de
 * una pieza no se puede rastrear, la pieza NO lleva cita (no se adivina) y se
 * anota en la lista de pendientes de su materia.
 * Formato y reglas completas: orquestador/conocimiento/fuentes-en-aprender.md
 * ═══════════════════════════════════════════════════════════════════════════
 */

export const OBRAS = {
  pmbok6: {
    corta: "Guía del PMBOK® 6.ª ed.",
    completa:
      "Project Management Institute (2017). La guía de los fundamentos para la dirección de proyectos (Guía del PMBOK®), 6.ª edición. Newtown Square, PA: PMI.",
    unidad: ["pág.", "págs."],
  },
  "pyem-demanda-agregada": {
    corta: "Presentación «Demanda agregada»",
    completa:
      "Presentación del profesor «Demanda agregada», curso Política y Entorno Macroeconómico (2026).",
    unidad: ["diap.", "diap."],
  },
  "pyem-politica-economica": {
    corta: "Presentación «Política económica»",
    completa:
      "Presentación del profesor «Política económica», curso Política y Entorno Macroeconómico (2026).",
    unidad: ["diap.", "diap."],
  },
  /* Logística (prof. Andrés Botero): los capítulos que dejó de lectura. Jane los abrió y citó por página (2-dic-2026). */
  render2014: {
    corta: "Heizer y Render (2014)",
    completa:
      "Heizer, J. y Render, B. (2014). Principios de administración de operaciones. México: Pearson. Caps. 12 (Administración de inventarios) y 13 (Planeación agregada y S&OP).",
    unidad: ["pág.", "págs."],
  },
  jacobs2018: {
    corta: "Jacobs y Chase (2018)",
    completa:
      "Jacobs, F. R. y Chase, R. B. (2018). Administración de operaciones: producción y cadena de suministros. México: McGraw-Hill. Caps. 18 (Pronósticos) y 19 (Planificación de ventas y operaciones).",
    unidad: ["pág.", "págs."],
  },
};

/* ¿El localizador nombra una sola página/diapositiva o varias? «5» → una; «4–5», «4 y 16» → varias. */
export function esPlural(paginas) {
  return /[–\-,y]/.test(String(paginas));
}

/* La línea corta: «Guía del PMBOK® 6.ª ed., págs. 4–5 y 16». */
export function lineaCorta(cita) {
  const o = OBRAS[cita?.obra];
  if (!o) return null;
  const [una, varias] = o.unidad;
  return `${o.corta}, ${esPlural(cita.paginas) ? varias : una} ${cita.paginas}`;
}
