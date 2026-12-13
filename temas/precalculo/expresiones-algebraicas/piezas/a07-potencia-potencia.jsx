/*
 * Paquete de tema · Precálculo · T2 · A7 (Noether). Contrato de paquete-de-tema.md §3:
 * recibe { pieza, terminar, onFallo }. La pieza vive en src/precalculo/expresiones-algebraicas/
 * (sobre los componentes del piloto #853 y la cadena de A6); aquí solo se conecta. En preparación.
 */
import A7Potencias from "../../../../src/precalculo/expresiones-algebraicas/A7Potencias.jsx";

export default function PiezaA7({ terminar }) {
  return <A7Potencias onFin={() => terminar?.()} />;
}
