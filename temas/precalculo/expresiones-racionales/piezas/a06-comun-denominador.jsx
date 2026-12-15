/*
 * Paquete de tema · Precálculo · T5 · R6 (Noether). Contrato de paquete-de-tema.md §3:
 * recibe { pieza, terminar, onFallo }. La pieza vive en src/precalculo/expresiones-racionales/
 * (sobre los componentes del piloto #853 y de T1–T3); aquí solo se conecta. En preparación.
 * Mínimo común denominador: factorizar cada denominador y tomar cada factor una vez, con su exponente mayor.
 */
import R6ComunDenominador from "../../../../src/precalculo/expresiones-racionales/R6ComunDenominador.jsx";

export default function PiezaR6({ terminar }) {
  return <R6ComunDenominador onFin={() => terminar?.()} />;
}
