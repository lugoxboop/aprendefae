/*
 * Paquete de tema · Precálculo · T1 · N1 (Noether). Contrato de paquete-de-tema.md §3:
 * recibe { pieza, terminar, onFallo }. La pieza vive en src/precalculo/numeros-reales/
 * (sobre los componentes del piloto #853); aquí solo se conecta. En preparación.
 */
import N1Enteros from "../../../../src/precalculo/numeros-reales/N1Enteros.jsx";

export default function PiezaN1({ terminar }) {
  return <N1Enteros onFin={() => terminar?.()} />;
}
