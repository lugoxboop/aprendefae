/*
 * Paquete de tema · Precálculo · T1 · N13 (Noether). Contrato de paquete-de-tema.md §3:
 * recibe { pieza, terminar, onFallo }. La pieza vive en src/precalculo/numeros-reales/
 * (sobre los componentes del piloto #853); aquí solo se conecta. En preparación.
 */
import N13Conjuntos from "../../../../src/precalculo/numeros-reales/N13Conjuntos.jsx";

export default function PiezaN13({ terminar }) {
  return <N13Conjuntos onFin={() => terminar?.()} />;
}
