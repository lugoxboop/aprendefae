/*
 * LOGÍSTICA · cómo nombra el panel docente cada ítem de las Hacer.
 * src/docente/etiquetasItem.js las suma a sus REGLAS. Salen del mismo
 * recorrido de los textos que usa la partida (itemsDePieza).
 */
import { itemsDePieza } from "../gestion-proyectos/comun/preparar.js";
import { PIEZAS_TEXTO_LOG } from "./textos.js";

export const ITEMS_LOG = Object.fromEntries(PIEZAS_TEXTO_LOG.map((p) => [p.id, itemsDePieza(p)]));

export const REGLAS_LOG = Object.fromEntries(
  PIEZAS_TEXTO_LOG.map((p) => [p.id, (id) => ITEMS_LOG[p.id][id] ?? null]),
);
