/*
 * Paquete de tema · Precálculo · T1 · N7 (Noether). Contrato de paquete-de-tema.md §3:
 * recibe { pieza, terminar, onFallo }. La pieza vive en src/precalculo/numeros-reales/
 * (sobre los componentes del piloto #853); aquí solo se conecta. En preparación.
 */
import N7McdMcm from "../../../../src/precalculo/numeros-reales/N7McdMcm.jsx";

export default function PiezaN7({ terminar }) {
  return <N7McdMcm onFin={() => terminar?.()} />;
}
