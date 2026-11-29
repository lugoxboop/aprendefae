/*
 * GESTIÓN DE PROYECTOS · EL REPASO DIARIO — EL ALTA, SIN EL POOL.
 *
 * src/repaso/repasos.js da de alta el repaso con esto, que pesa nada. El pool
 * (pool.js) lee los textos de las 141 Hacer —unos 470 KB— y NO entra por
 * aquí: si repasos.js lo importara, cada estudiante de Contabilidad o de
 * Macro lo descargaría al abrir su índice, solo para pintar su banner. El pool
 * se registra solo al importarse pool.js, y lo importan las dos vistas que lo
 * usan (IndiceGP.jsx y RepasoGP.jsx) antes de pintar.
 */
import { MODULOS } from "../estructura.js";

export const ID_REPASO_GP = "repaso-diario-gestion-proyectos";
export const TEMAS_DEL_POOL_GP = MODULOS.map((m) => m.id);
