/*
 * Paquete de tema · Precálculo · T1 · N2 (Noether). Contrato de paquete-de-tema.md §3:
 * recibe { pieza, terminar, onFallo }. La pieza vive en src/precalculo/numeros-reales/
 * (sobre los componentes del piloto #853); aquí solo se conecta. En preparación.
 */
import N2Signos from "../../../../src/precalculo/numeros-reales/N2Signos.jsx";

export default function PiezaN2({ terminar }) {
  return <N2Signos onFin={() => terminar?.()} />;
}
