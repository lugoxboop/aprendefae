/*
 * Paquete de tema · Precálculo · T2 · A11 (Noether). Contrato de paquete-de-tema.md §3:
 * recibe { pieza, terminar, onFallo }. La pieza vive en src/precalculo/expresiones-algebraicas/
 * (sobre los componentes del piloto #853, el TableroLeyes de A10 y el PasoAPaso común); aquí solo se conecta. En preparación.
 */
import A11Fraccionarios from "../../../../src/precalculo/expresiones-algebraicas/A11Fraccionarios.jsx";

export default function PiezaA11({ terminar }) {
  return <A11Fraccionarios onFin={() => terminar?.()} />;
}
