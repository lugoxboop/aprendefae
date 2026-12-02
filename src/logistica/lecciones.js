/* LOGÍSTICA · todas las lecciones de Aprender, por id (los tres temas). */
import { LECCIONES_PLANEACION } from "./lecciones-planeacion.js";
import { LECCIONES_PRONOSTICOS } from "./lecciones-pronosticos.js";
import { LECCIONES_INVENTARIOS } from "./lecciones-inventarios.js";

export const LISTA_LECCIONES = [...LECCIONES_PLANEACION, ...LECCIONES_PRONOSTICOS, ...LECCIONES_INVENTARIOS];
export const LECCIONES = Object.freeze(Object.fromEntries(LISTA_LECCIONES.map((l) => [l.id, l])));
