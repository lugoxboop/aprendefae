/*
 * Paquete de tema · Precálculo · T6 · Q4 (Noether). Contrato de paquete-de-tema.md §3:
 * recibe { pieza, terminar, onFallo }. La pieza vive en src/precalculo/ecuaciones/
 * (sobre los componentes del piloto #853 y de T1–T5); aquí solo se conecta.
 * En preparación. Sin solución e infinitas soluciones: lo que queda al juntar las x dice cuántas hay.
 */
import Q4CasosEspeciales from "../../../../src/precalculo/ecuaciones/Q4CasosEspeciales.jsx";

export default function PiezaQ4({ terminar }) {
  return <Q4CasosEspeciales onFin={() => terminar?.()} />;
}
