/*
 * EL REPASO CON EL QUE SE PRUEBA EL MOTOR.
 *
 * Hasta el 22-nov-2026 era el de Macro; después, el de Contabilidad. Los dos
 * salieron con su materia (0258 y 0284). El motor (seleccion.js, la partida,
 * el banner) no depende de la materia, así que se prueba con el pool REAL de
 * Gestión de Proyectos —ítems de un toque leídos de sus Hacer— pero en la
 * forma clásica del motor: sin `soloVistos`, que es la regla propia del de GP
 * y tiene sus pruebas aparte. Así cada prueba sigue midiendo lo mismo que
 * medía: el sorteo sobre las actividades hechas.
 *
 * No termina en .test.mjs: npm test no lo corre solo, lo importan las pruebas.
 */
import { POOL_GP, ID_REPASO_GP } from "../../gestion-proyectos/repaso/pool.js";
import { REPASOS } from "../repasos.js";

export const REPASO_DE_PRUEBA = { ...REPASOS[ID_REPASO_GP], soloVistos: false, pool: POOL_GP };
export const ID_REPASO_DE_PRUEBA = ID_REPASO_GP;

/* Seis actividades de tres temas distintos: pool de sobra y tres materias. */
export const HECHAS_DE_PRUEBA = new Set([
  "gp26-fun-h01-bandeja", "gp26-fun-h02-reloj", "gp26-fun-h03-sellos",
  "gp26-ini-c04-h01-acta", "gp26-ini-c04-h02-expositor",
  "gp26-cie-c04-h09-breakers",
]);
