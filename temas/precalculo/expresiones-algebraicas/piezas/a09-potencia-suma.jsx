/*
 * Paquete de tema · Precálculo · T2 · A9 (Noether). Contrato de paquete-de-tema.md §3:
 * recibe { pieza, terminar, onFallo }. La pieza vive en src/precalculo/expresiones-algebraicas/
 * (sobre los componentes del piloto #853 y la PrediccionTex de A6); aquí solo se conecta. En preparación.
 */
import A9PotenciaSuma from "../../../../src/precalculo/expresiones-algebraicas/A9PotenciaSuma.jsx";

export default function PiezaA9({ terminar }) {
  return <A9PotenciaSuma onFin={() => terminar?.()} />;
}
