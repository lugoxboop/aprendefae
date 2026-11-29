/*
 * ═══════════════════════════════════════════════════════════════════════════
 * GESTIÓN DE PROYECTOS · EL REPASO DIARIO — EL POOL.
 *
 * Orden de Mateo (29-nov-2026): «el repaso diario es una serie de preguntas
 * que el estudiante ya hizo. No le vas a preguntar algo que todavía no ha
 * hecho». Por eso este repaso lleva `soloVistos` (src/repaso/repasos.js): del
 * pool entra un ítem solo si su actividad está completada Y el estudiante ya
 * respondió ESE ítem —su clave está en repaso_historial—. Las Hacer sortean
 * del banco en cada partida (p. ej. 8 de 10 tarjetas), así que «hice la
 * actividad» no basta: una tarjeta que no le salió no se le pregunta.
 *
 * NI UNA COPIA DE CONTENIDO. Cada ítem se arma leyendo los textos de la Hacer
 * (los textos-c*.js que pinta la partida): el enunciado, los destinos, la
 * clave y la retro son los mismos. Si alguien corrige un texto, el repaso lo
 * enseña corregido.
 *
 * QUÉ ENTRA: los pasos «decidir» —una tarjeta que va a uno de dos o más
 * destinos, con su clave—, que son casi todo el material de las 141 Hacer.
 * Quedan fuera, a propósito: ordenar (no es una elección de un toque),
 * casillas (escribir cifras), emparejar, memorando, dilema y dial (otras
 * mecánicas), y las apuestas (predecir sin puntaje).
 *
 * LA CLAVE: `${actividad}:${idDelPaso}`. Es exactamente lo que la Hacer manda
 * en su detalle (motores/Decidir.jsx: `item: paso.id`), así lo visto en la
 * actividad y lo visto en el repaso son un solo historial.
 * ═══════════════════════════════════════════════════════════════════════════
 */
import { nombreDeActividad, ubicacionDeActividad } from "../../data/subjects.js";
import { despuesDe, retroDe } from "../comun/preparar.js";
import { PIEZAS_TEXTO_GP } from "../etiquetas.js";
import { registrarPool } from "../../repaso/repasos.js";
import { ID_REPASO_GP, TEMAS_DEL_POOL_GP } from "./alta.js";

export { ID_REPASO_GP, TEMAS_DEL_POOL_GP };

const retro = (texto) => (texto ? [{ tipo: "retro", texto }] : []);
const opcionDe = (d) => ({ id: d.id, texto: d.pista ? `${d.nombre} (${d.pista})` : d.nombre });

/* Un paso «decidir» (ya con destinos y consigna heredados) → ítem del repaso, o null si no es de un toque. */
function itemDe(pieza, ubicacion, paso) {
  if (!paso?.id || paso.tipo === "ordenar" || paso.tipo === "casillas" || paso.apuesta) return null;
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

/* Los pasos «decidir» posibles de una pieza, con lo que heredan de su etapa o micro (como preparar.js). */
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

/* Solo las Hacer publicadas (las que el catálogo ubica en un módulo). */
export const POOL_GP = PIEZAS_TEXTO_GP.flatMap((pieza) => {
  const ubicacion = ubicacionDeActividad(pieza.id);
  if (!ubicacion || !TEMAS_DEL_POOL_GP.includes(ubicacion.temaId)) return [];
  const nombre = nombreDeActividad(pieza.id) ?? pieza.nombre;
  return pasosDecidir(pieza).map((p) => itemDe({ ...pieza, nombre }, ubicacion, p)).filter(Boolean);
});

/* Al importarse, el pool queda en el alta del repaso (src/repaso/repasos.js). */
registrarPool(ID_REPASO_GP, POOL_GP);
