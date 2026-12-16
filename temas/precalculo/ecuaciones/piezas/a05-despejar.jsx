/*
 * Paquete de tema · Precálculo · T6 · Q5 (Noether). Contrato de paquete-de-tema.md §3:
 * recibe { pieza, terminar, onFallo }. La pieza vive en src/precalculo/ecuaciones/
 * (sobre los componentes del piloto #853 y de T1–T5); aquí solo se conecta.
 * En preparación. Despejar una variable de una fórmula: cada letra es un número.
 */
import Q5Despejar from "../../../../src/precalculo/ecuaciones/Q5Despejar.jsx";

export default function PiezaQ5({ terminar }) {
  return <Q5Despejar onFin={() => terminar?.()} />;
}
