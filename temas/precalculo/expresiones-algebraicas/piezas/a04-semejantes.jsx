/*
 * Paquete de tema · Precálculo · T2 · A4 (Noether). Contrato de paquete-de-tema.md §3:
 * recibe { pieza, terminar, onFallo }. La pieza vive en src/precalculo/expresiones-algebraicas/
 * (sobre los componentes del piloto #853); aquí solo se conecta. En preparación.
 */
import A4Semejantes from "../../../../src/precalculo/expresiones-algebraicas/A4Semejantes.jsx";

export default function PiezaA4({ terminar }) {
  return <A4Semejantes onFin={() => terminar?.()} />;
}
