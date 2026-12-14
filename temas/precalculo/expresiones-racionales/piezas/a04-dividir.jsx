/*
 * Paquete de tema · Precálculo · T5 · R4 (Noether). Contrato de paquete-de-tema.md §3:
 * recibe { pieza, terminar, onFallo }. La pieza vive en src/precalculo/expresiones-racionales/
 * (sobre los componentes del piloto #853 y de T1–T3); aquí solo se conecta. En preparación.
 * Dividir fracciones algebraicas: multiplicar por el recíproco del divisor y simplificar.
 */
import R4Dividir from "../../../../src/precalculo/expresiones-racionales/R4Dividir.jsx";

export default function PiezaR4({ terminar }) {
  return <R4Dividir onFin={() => terminar?.()} />;
}
