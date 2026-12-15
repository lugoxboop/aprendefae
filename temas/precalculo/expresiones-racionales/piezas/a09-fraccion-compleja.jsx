/*
 * Paquete de tema · Precálculo · T5 · R9 (Noether). Contrato de paquete-de-tema.md §3:
 * recibe { pieza, terminar, onFallo }. La pieza vive en src/precalculo/expresiones-racionales/
 * (sobre los componentes del piloto #853 y de T1–T3); aquí solo se conecta. En preparación.
 * Fracciones complejas: la raya gruesa divide; se juntan los pisos y se divide, o los dos pisos van por el común.
 */
import R9FraccionCompleja from "../../../../src/precalculo/expresiones-racionales/R9FraccionCompleja.jsx";

export default function PiezaR9({ terminar }) {
  return <R9FraccionCompleja onFin={() => terminar?.()} />;
}
