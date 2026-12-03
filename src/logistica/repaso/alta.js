/*
 * LOGÍSTICA · EL REPASO DIARIO — EL ALTA, SIN EL POOL.
 *
 * Igual que el de Gestión de Proyectos (src/gestion-proyectos/repaso/alta.js):
 * src/repaso/repasos.js da de alta el repaso con esto, que pesa nada, y el
 * pool (pool.js, que lee los textos de las Hacer) se registra solo al
 * importarlo el índice de la materia o la página del repaso.
 */
import { TEMAS } from "../estructura.js";

export const ID_REPASO_LOG = "repaso-diario-logistica";
export const TEMAS_DEL_POOL_LOG = TEMAS.map((t) => t.id);
