/*
 * Catálogo del piloto de Precálculo: cada Aprender de Noether con su id y su
 * ETIQUETA de concepto (la que leen el botón «¿Te perdiste?» y el diagnóstico;
 * ver temas/precalculo/factorizacion/plan.md §3). Sin publicar: no está en
 * subjects.js ni en ninguna ruta del sitio.
 */
import B0Igualdad, { B0 } from "./bases/B0Igualdad.jsx";
import F1QueEs, { F1 } from "./factorizacion/F1QueEs.jsx";
import F2FactorComun, { F2 } from "./factorizacion/F2FactorComun.jsx";
import F5CuadradoPerfecto, { F5 } from "./factorizacion/F5CuadradoPerfecto.jsx";

export const PIEZAS = [
  { grupo: "Bases", def: B0, C: B0Igualdad, requiere: [] },
  { grupo: "Factorización", def: F1, C: F1QueEs, requiere: ["fu-equivalencia", "fu-distributiva"] },
  { grupo: "Factorización", def: F2, C: F2FactorComun, requiere: ["fu-distributiva", "fu-potencias", "fu-factores-numero"] },
  { grupo: "Factorización", def: F5, C: F5CuadradoPerfecto, requiere: ["fu-multiplicar-binomios"] },
];
