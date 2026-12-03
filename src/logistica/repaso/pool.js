/*
 * ═══════════════════════════════════════════════════════════════════════════
 * LOGÍSTICA · EL REPASO DIARIO — EL POOL (orden de Mateo, 3-dic-2026).
 *
 * La misma regla que el de Gestión de Proyectos (soloVistos, repasos.js): el
 * repaso solo pregunta lo que el estudiante ya respondió en sus Hacer. Cada
 * ítem se arma con los textos de la Hacer —enunciado, destinos, clave y
 * retro—, así que una corrección del texto llega sola al repaso.
 *
 * QUÉ ENTRA: los pasos «decidir» de un toque (las tarjetas de clasificar y
 * las decisiones con contexto). Las hojas y las casillas piden escribir
 * cifras y no entran, como en GP.
 *
 * LA CLAVE: `${actividad}:${idDelPaso}`, la misma que la Hacer manda en su
 * detalle: lo visto en la actividad y en el repaso es un solo historial.
 * ═══════════════════════════════════════════════════════════════════════════
 */
import { nombreDeActividad, ubicacionDeActividad } from "../../data/subjects.js";
import { despuesDe, retroDe } from "../../gestion-proyectos/comun/preparar.js";
import { PIEZAS_TEXTO_LOG } from "../textos.js";
import { registrarPool } from "../../repaso/repasos.js";
import { ID_REPASO_LOG, TEMAS_DEL_POOL_LOG } from "./alta.js";

export { ID_REPASO_LOG, TEMAS_DEL_POOL_LOG };

const retro = (texto) => (texto ? [{ tipo: "retro", texto }] : []);
const opcionDe = (d) => ({ id: d.id, texto: d.pista ? `${d.nombre} (${d.pista})` : d.nombre });

/*
 * Los pasos «decidir» de una pieza, con lo que heredan de su etapa o micro.
 * Copia de pasosDecidir de src/gestion-proyectos/repaso/pool.js: importarla
 * de ahí cargaría los textos de las 141 Hacer de GP en el índice de Logística.
 */
export function pasosDecidir(pieza) {
  const out = [];
  for (const e of pieza.etapas ?? []) {
    if (e.tipo === "clasificar") {
      for (const x of e.banco ?? []) out.push({ ...x, consigna: x.consigna ?? e.consigna, destinos: x.destinos ?? e.destinos });
      for (const d of despuesDe(e)) out.push({ ...d, consigna: d.consigna ?? e.consigna, destinos: d.destinos ?? e.destinos });
    } else if (e.tipo === "micros") {
      for (const m of e.pasos ?? []) {
        if (m.items) {
          for (const x of m.items) out.push({ ...x, consigna: x.consigna ?? m.consigna ?? e.consigna, destinos: x.destinos ?? m.destinos ?? e.destinos, retro: x.retro ?? m.retro });
        } else out.push({ ...m, consigna: m.consigna ?? e.consigna, destinos: m.destinos ?? e.destinos });
      }
    }
  }
  return out;
}

function itemDe(pieza, ubicacion, paso) {
  if (!paso?.id || paso.tipo === "ordenar" || paso.tipo === "casillas" || paso.tipo === "hoja" || paso.apuesta) return null;
  const destinos = paso.destinos ?? [];
  if (destinos.length < 2 || !destinos.some((d) => d.id === paso.clave)) return null;
  const enunciado = paso.texto ?? paso.contexto;
  if (!enunciado) return null;
  return {
    clave: `${pieza.id}:${paso.id}`,
    actividad: pieza.id,
    itemId: String(paso.id),
    materia: ubicacion.temaId,
    rotulo: pieza.nombre ?? null,
    enunciado,
    ...(paso.texto && paso.contexto ? { detalle: { rotulo: "Contexto", texto: paso.contexto } } : {}),
    pregunta: paso.consigna ?? null,
    opciones: destinos.map(opcionDe),
    correcta: paso.clave,
    devolucion: (elegida) => retro(retroDe(paso, elegida)),
    barajarOpciones: false,
  };
}

/* Solo las Hacer publicadas (las que el catálogo ubica en un tema). */
export const POOL_LOG = PIEZAS_TEXTO_LOG.flatMap((pieza) => {
  const ubicacion = ubicacionDeActividad(pieza.id);
  if (!ubicacion || !TEMAS_DEL_POOL_LOG.includes(ubicacion.temaId)) return [];
  const nombre = nombreDeActividad(pieza.id) ?? pieza.nombre;
  return pasosDecidir(pieza).map((p) => itemDe({ ...pieza, nombre }, ubicacion, p)).filter(Boolean);
});

registrarPool(ID_REPASO_LOG, POOL_LOG);
