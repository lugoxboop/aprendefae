/*
 * Paquete de tema · Precálculo · T5 · R3 (Noether). Contrato de paquete-de-tema.md §3:
 * recibe { pieza, terminar, onFallo }. La pieza vive en src/precalculo/expresiones-racionales/
 * (sobre los componentes del piloto #853 y de T1–T3); aquí solo se conecta. En preparación.
 * Multiplicar fracciones algebraicas: factorizar todo, cancelar factores comunes, multiplicar lo que queda.
 */
import R3Multiplicar from "../../../../src/precalculo/expresiones-racionales/R3Multiplicar.jsx";

export default function PiezaR3({ terminar }) {
  return <R3Multiplicar onFin={() => terminar?.()} />;
}
