/*
 * Paquete de tema · Precálculo · T2 · A8 (Noether). Contrato de paquete-de-tema.md §3:
 * recibe { pieza, terminar, onFallo }. La pieza vive en src/precalculo/expresiones-algebraicas/
 * (sobre los componentes del piloto #853 y el Cociente de A6); aquí solo se conecta. En preparación.
 */
import A8Cero from "../../../../src/precalculo/expresiones-algebraicas/A8Cero.jsx";

export default function PiezaA8({ terminar }) {
  return <A8Cero onFin={() => terminar?.()} />;
}
