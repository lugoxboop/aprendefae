/*
 * Paquete de tema · Precálculo · T5 · R8 (Noether). Contrato de paquete-de-tema.md §3:
 * recibe { pieza, terminar, onFallo }. La pieza vive en src/precalculo/expresiones-racionales/
 * (sobre los componentes del piloto #853 y de T1–T3); aquí solo se conecta. En preparación.
 * Errores de reparto: la suma de arriba se reparte; la de abajo no (1/x + 1/y ≠ 1/(x + y), a/(b + c) ≠ a/b + a/c).
 */
import R8ErroresReparto from "../../../../src/precalculo/expresiones-racionales/R8ErroresReparto.jsx";

export default function PiezaR8({ terminar }) {
  return <R8ErroresReparto onFin={() => terminar?.()} />;
}
