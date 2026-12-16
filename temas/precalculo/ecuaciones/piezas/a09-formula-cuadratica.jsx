/*
 * Paquete de tema · Precálculo · T6 · Q9 (Noether). Contrato de paquete-de-tema.md §3:
 * recibe { pieza, terminar, onFallo }. La pieza vive en src/precalculo/ecuaciones/
 * (sobre los componentes del piloto #853 y de T1–T8); aquí solo se conecta.
 * En preparación. La fórmula cuadrática: completar el cuadrado una vez, con letras.
 */
import Q9FormulaCuadratica from "../../../../src/precalculo/ecuaciones/Q9FormulaCuadratica.jsx";

export default function PiezaQ9({ terminar }) {
  return <Q9FormulaCuadratica onFin={() => terminar?.()} />;
}
