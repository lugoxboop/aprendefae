/*
 * Paquete de tema · Precálculo · T2 · A6 (Noether). Contrato de paquete-de-tema.md §3:
 * recibe { pieza, terminar, onFallo }. La pieza vive en src/precalculo/expresiones-algebraicas/
 * (sobre los componentes del piloto #853); aquí solo se conecta. En preparación.
 */
import A6Exponentes from "../../../../src/precalculo/expresiones-algebraicas/A6Exponentes.jsx";

export default function PiezaA6({ terminar }) {
  return <A6Exponentes onFin={() => terminar?.()} />;
}
