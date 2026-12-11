/*
 * Catálogo de Prospectiva (Noether): cada Aprender con su id y su ETIQUETA de concepto
 * (temas/prospectiva/<tema>/plan.md §2). Sin publicar: no está en subjects.js ni en ninguna ruta.
 */
import PF1Prospectiva, { PF1 } from "./pensar-el-futuro/PF1Prospectiva.jsx";

export const PIEZAS = [
  { grupo: "Pensar el futuro", def: PF1, C: PF1Prospectiva, requiere: [] },
];
