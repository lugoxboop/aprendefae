/*
 * Paquete de tema · Precálculo · T1 · N3 (Noether). Contrato de paquete-de-tema.md §3:
 * recibe { pieza, terminar, onFallo }. La pieza vive en src/precalculo/numeros-reales/
 * (sobre los componentes del piloto #853); aquí solo se conecta. En preparación.
 */
import N3Potencias from "../../../../src/precalculo/numeros-reales/N3Potencias.jsx";

export default function PiezaN3({ terminar }) {
  return <N3Potencias onFin={() => terminar?.()} />;
}
