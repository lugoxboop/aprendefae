/*
 * Paquete de tema · Precálculo · T5 · R5 (Noether). Contrato de paquete-de-tema.md §3:
 * recibe { pieza, terminar, onFallo }. La pieza vive en src/precalculo/expresiones-racionales/
 * (sobre los componentes del piloto #853 y de T1–T3); aquí solo se conecta. En preparación.
 * Sumar y restar con igual denominador: se opera el numerador completo; el menos reparte.
 */
import R5MismoDenominador from "../../../../src/precalculo/expresiones-racionales/R5MismoDenominador.jsx";

export default function PiezaR5({ terminar }) {
  return <R5MismoDenominador onFin={() => terminar?.()} />;
}
