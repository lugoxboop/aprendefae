/*
 * ═══════════════════════════════════════════════════════════════════════════
 * LOGÍSTICA · EL REPASO DIARIO — EL POOL (pedido de Mateo, 3-dic-2026: «que
 * Logística tenga el repaso diario, igual que las otras materias»).
 *
 * El mismo repaso de Gestión de Proyectos, con la misma regla de Mateo
 * (29-nov): solo pregunta lo que el estudiante YA respondió en sus Hacer
 * (src/repaso/repasos.js · soloVistos). Las Hacer de Logística corren en la
 * Partida de GP, así que cada ítem se arma igual (items.js): el enunciado, las
 * opciones, la clave y la retro son los de la Hacer, sin copiar contenido, y
 * la clave `<hacer>:<paso>` es la misma que la Hacer manda en su detalle.
 * ═══════════════════════════════════════════════════════════════════════════
 */
import { PIEZAS_TEXTO_LOG } from "../textos.js";
import { registrarPool } from "../../repaso/repasos.js";
import { poolDePiezas } from "../../gestion-proyectos/repaso/items.js";
import { ID_REPASO_LOG, TEMAS_DEL_POOL_LOG } from "./alta.js";

export { ID_REPASO_LOG, TEMAS_DEL_POOL_LOG };

export const POOL_LOG = poolDePiezas(PIEZAS_TEXTO_LOG, TEMAS_DEL_POOL_LOG);

/* Al importarse, el pool queda en el alta del repaso (src/repaso/repasos.js). */
registrarPool(ID_REPASO_LOG, POOL_LOG);
