/*
 * Paquete de tema · Precálculo · T2 · A2 (Noether). Contrato de paquete-de-tema.md §3:
 * recibe { pieza, terminar, onFallo }. La pieza vive en src/precalculo/expresiones-algebraicas/
 * (sobre los componentes del piloto #853); aquí solo se conecta. En preparación.
 */
import A2Evaluar from "../../../../src/precalculo/expresiones-algebraicas/A2Evaluar.jsx";

export default function PiezaA2({ terminar }) {
  return <A2Evaluar onFin={() => terminar?.()} />;
}
