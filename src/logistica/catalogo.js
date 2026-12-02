/*
 * ═══════════════════════════════════════════════════════════════════════════
 * LOGÍSTICA — LOS ESPACIOS DE CADA MÓDULO Y EL INTERRUPTOR DE PUBLICACIÓN
 *
 * Aquí anotan Gen (las Hacer) y Jane (los Aprender) cada pieza que construyen,
 * en el módulo que le toca y en el orden del camino. Una pieza anotada NO se ve
 * hasta que su id entra en PUBLICADAS. Es el único sitio donde se anota: la
 * entrada de subjects.js sale de aquí (materiaParaRegistro), sin copias.
 *
 * Forma de una pieza:
 *   { id: "lg26-inv-h01-cuanto-pedir", tipo: "hacer" | "aprender",
 *     nombre: "¿Cuánto pedir?", subtemas: ["lg-inv-eoq"],
 *     clasificacion: hacer("medio", 25) }      // solo las Hacer
 *
 * Reglas (las vigila __tests__/estructura.test.mjs):
 *   · id con el prefijo lg26-, único en el sitio y nunca uno retirado;
 *   · subtemas que existan en estructura.js;
 *   · cada Hacer publicada lleva su fila en supabase/migrations (solo agregar).
 *
 * Mientras no haya nada publicado, la portada muestra la tarjeta «En
 * construcción» y el índice enseña los siete módulos como «Próximamente»
 * (IndiceLogistica.jsx). Con la primera pieza publicada, el índice pasa solo a
 * la plantilla de siempre (TopicIndexView), como Macroeconomía y Proyectos.
 * ═══════════════════════════════════════════════════════════════════════════
 */
import { MATERIA, NOMBRE_MATERIA, MODULOS } from "./estructura.js";

/* La clasificación de una Hacer (la misma de su fila en supabase/migrations). */
export const hacer = (dificultad, fpBase, { etapas = 1, modalidad = "evaluativa" } = {}) => ({
  tipo: "hacer", modalidad, dificultad, fpBase, ...(etapas > 1 ? { etapas } : {}),
});

export const PREFIJO_PIEZA = "lg26-";

/* Las piezas de cada módulo, en el orden del camino. Vacías el 1-dic-2026. */
export const PIEZAS = Object.freeze({
  "lg-fundamentos": [],
  "lg-abastecimiento": [],
  "lg-inventarios": [],
  "lg-almacenamiento": [],
  "lg-transporte": [],
  "lg-servicio-indicadores": [],
  "lg-inversa": [],
});

/* Los ids que ya ven los estudiantes. Mateo pidió publicar cada lote apenas esté construido (como en Proyectos). */
export const PUBLICADAS = Object.freeze([]);
export const estaPublicada = (id) => PUBLICADAS.includes(id);

export const todasLasPiezas = () => MODULOS.flatMap((m) => PIEZAS[m.id] ?? []);

/* Cuántas piezas tiene cada subtema: lo que la vista de construcción marca como hueco. */
export function coberturaDe(subtemaId) {
  return todasLasPiezas().filter((pz) => (pz.subtemas ?? []).includes(subtemaId)).length;
}

/* La entrada de SUBJECTS: los módulos como temas, y en cada uno solo lo publicado. */
export function materiaParaRegistro() {
  return {
    id: MATERIA,
    name: NOMBRE_MATERIA,
    topics: MODULOS.map((m) => ({
      id: m.id,
      title: m.titulo,
      actividades: (PIEZAS[m.id] ?? [])
        .filter((pz) => estaPublicada(pz.id))
        .map((pz) => ({ id: pz.id, nombre: pz.nombre, clasificacion: pz.clasificacion ?? { tipo: "aprender" } })),
    })).filter((t) => t.actividades.length > 0),
  };
}
