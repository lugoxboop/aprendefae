/*
 * Paquete de tema · Precálculo · T5 · R1 (Noether). Contrato de paquete-de-tema.md §3:
 * recibe { pieza, terminar, onFallo }. La pieza vive en src/precalculo/expresiones-racionales/
 * (sobre los componentes del piloto #853 y de T1–T3); aquí solo se conecta. En preparación.
 * Expresión racional y su dominio: el denominador no puede valer 0; el numerador no prohíbe nada.
 */
import R1ExpresionRacional from "../../../../src/precalculo/expresiones-racionales/R1ExpresionRacional.jsx";

export default function PiezaR1({ terminar }) {
  return <R1ExpresionRacional onFin={() => terminar?.()} />;
}
