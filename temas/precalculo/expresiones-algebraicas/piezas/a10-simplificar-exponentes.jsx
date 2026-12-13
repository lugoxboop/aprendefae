/*
 * Paquete de tema · Precálculo · T2 · A10 (Noether). Contrato de paquete-de-tema.md §3:
 * recibe { pieza, terminar, onFallo }. La pieza vive en src/precalculo/expresiones-algebraicas/
 * (sobre los componentes del piloto #853, la PrediccionAVista de A8 y el PasoAPaso común); aquí solo se conecta. En preparación.
 */
import A10Simplificar from "../../../../src/precalculo/expresiones-algebraicas/A10Simplificar.jsx";

export default function PiezaA10({ terminar }) {
  return <A10Simplificar onFin={() => terminar?.()} />;
}
