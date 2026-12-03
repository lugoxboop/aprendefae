/*
 * LOGÍSTICA · EL REPASO DIARIO — EL ALTA, SIN EL POOL (pedido de Mateo, 3-dic-2026).
 *
 * Igual que el de Gestión de Proyectos (src/gestion-proyectos/repaso/alta.js):
 * src/repaso/repasos.js da de alta el repaso con esto, que pesa nada, y el
 * pool (pool.js, que lee los textos de las 36 Hacer) se registra solo cuando
 * lo importan las dos vistas que lo usan: IndiceLogistica.jsx y RepasoLog.jsx.
 */
import { TEMAS } from "../estructura.js";

export const ID_REPASO_LOG = "repaso-diario-logistica";
export const TEMAS_DEL_POOL_LOG = TEMAS.map((t) => t.id);
