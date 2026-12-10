/*
 * Paquete de tema · Precálculo · T1 · N4 (Noether). Contrato de paquete-de-tema.md §3:
 * recibe { pieza, terminar, onFallo }. La pieza vive en src/precalculo/numeros-reales/
 * (sobre los componentes del piloto #853); aquí solo se conecta. En preparación.
 */
import N4Jerarquia from "../../../../src/precalculo/numeros-reales/N4Jerarquia.jsx";

export default function PiezaN4({ terminar }) {
  return <N4Jerarquia onFin={() => terminar?.()} />;
}
