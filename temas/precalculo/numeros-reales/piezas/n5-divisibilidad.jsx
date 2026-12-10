/*
 * Paquete de tema · Precálculo · T1 · N5 (Noether). Contrato de paquete-de-tema.md §3:
 * recibe { pieza, terminar, onFallo }. La pieza vive en src/precalculo/numeros-reales/
 * (sobre los componentes del piloto #853); aquí solo se conecta. En preparación.
 */
import N5Divisibilidad from "../../../../src/precalculo/numeros-reales/N5Divisibilidad.jsx";

export default function PiezaN5({ terminar }) {
  return <N5Divisibilidad onFin={() => terminar?.()} />;
}
