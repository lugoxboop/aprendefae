/*
 * Paquete de tema · Precálculo · T1 · N12 (Noether). Contrato de paquete-de-tema.md §3:
 * recibe { pieza, terminar, onFallo }. La pieza vive en src/precalculo/numeros-reales/
 * (sobre los componentes del piloto #853); aquí solo se conecta. En preparación.
 */
import N12Irracionales from "../../../../src/precalculo/numeros-reales/N12Irracionales.jsx";

export default function PiezaN12({ terminar }) {
  return <N12Irracionales onFin={() => terminar?.()} />;
}
