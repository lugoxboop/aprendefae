/*
 * Paquete de tema · Precálculo · T1 · N11 (Noether). Contrato de paquete-de-tema.md §3:
 * recibe { pieza, terminar, onFallo }. La pieza vive en src/precalculo/numeros-reales/
 * (sobre los componentes del piloto #853); aquí solo se conecta. En preparación.
 */
import N11FraccionesCombinadas from "../../../../src/precalculo/numeros-reales/N11FraccionesCombinadas.jsx";

export default function PiezaN11({ terminar }) {
  return <N11FraccionesCombinadas onFin={() => terminar?.()} />;
}
