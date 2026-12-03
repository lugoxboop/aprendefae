/*
 * LOGÍSTICA · todos los textos de las Hacer, por id (los tres temas).
 * La partida (Hacer.jsx), las etiquetas del panel (etiquetas.js) y las
 * pruebas salen de aquí.
 */
import { PIEZAS_TEXTO_PLANEACION } from "./textos-planeacion.js";
import { PIEZAS_TEXTO_PRONOSTICOS } from "./textos-pronosticos.js";
import { PIEZAS_TEXTO_INVENTARIOS } from "./textos-inventarios.js";
import { PIEZAS_TEXTO_REPASO } from "./textos-repaso.js";

export const PIEZAS_TEXTO_LOG = [...PIEZAS_TEXTO_PLANEACION, ...PIEZAS_TEXTO_PRONOSTICOS, ...PIEZAS_TEXTO_INVENTARIOS, ...PIEZAS_TEXTO_REPASO];
export const TEXTOS_LOG = Object.freeze(Object.fromEntries(PIEZAS_TEXTO_LOG.map((p) => [p.id, p])));
