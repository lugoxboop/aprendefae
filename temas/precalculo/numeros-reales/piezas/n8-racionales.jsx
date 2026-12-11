/*
 * Paquete de tema · Precálculo · T1 · N8 (Noether). Contrato de paquete-de-tema.md §3:
 * recibe { pieza, terminar, onFallo }. La pieza vive en src/precalculo/numeros-reales/
 * (sobre los componentes del piloto #853); aquí solo se conecta. En preparación.
 */
import N8Racionales from "../../../../src/precalculo/numeros-reales/N8Racionales.jsx";

export default function PiezaN8({ terminar }) {
  return <N8Racionales onFin={() => terminar?.()} />;
}
