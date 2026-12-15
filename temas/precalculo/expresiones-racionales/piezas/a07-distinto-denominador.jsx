/*
 * Paquete de tema · Precálculo · T5 · R7 (Noether). Contrato de paquete-de-tema.md §3:
 * recibe { pieza, terminar, onFallo }. La pieza vive en src/precalculo/expresiones-racionales/
 * (sobre los componentes del piloto #853 y de T1–T3); aquí solo se conecta. En preparación.
 * Sumar y restar con distinto denominador: mínimo común denominador, completar arriba y abajo, sumar arriba, simplificar.
 */
import R7DistintoDenominador from "../../../../src/precalculo/expresiones-racionales/R7DistintoDenominador.jsx";

export default function PiezaR7({ terminar }) {
  return <R7DistintoDenominador onFin={() => terminar?.()} />;
}
