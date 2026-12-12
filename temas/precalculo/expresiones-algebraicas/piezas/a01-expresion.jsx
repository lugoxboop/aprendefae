/*
 * Paquete de tema · Precálculo · T2 · A1 (Noether). Contrato de paquete-de-tema.md §3:
 * recibe { pieza, terminar, onFallo }. La pieza vive en src/precalculo/expresiones-algebraicas/
 * (sobre los componentes del piloto #853); aquí solo se conecta. En preparación.
 */
import A1Expresion from "../../../../src/precalculo/expresiones-algebraicas/A1Expresion.jsx";

export default function PiezaA1({ terminar }) {
  return <A1Expresion onFin={() => terminar?.()} />;
}
