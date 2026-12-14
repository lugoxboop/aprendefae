/*
 * Paquete de tema · Precálculo · T3 · P7 (Noether). Contrato de paquete-de-tema.md §3:
 * recibe { pieza, terminar, onFallo }. La pieza vive en src/precalculo/polinomios/
 * (sobre los componentes del piloto #853 y de T2); aquí solo se conecta. En preparación.
 * Ficha «¿qué forma tiene?»: reconocer el producto notable antes de multiplicar.
 */
import P7ProductosNotables from "../../../../src/precalculo/polinomios/P7ProductosNotables.jsx";

export default function PiezaP7({ terminar }) {
  return <P7ProductosNotables onFin={() => terminar?.()} />;
}
