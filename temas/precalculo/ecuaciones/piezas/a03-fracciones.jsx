/*
 * Paquete de tema · Precálculo · T6 · Q3 (Noether). Contrato de paquete-de-tema.md §3:
 * recibe { pieza, terminar, onFallo }. La pieza vive en src/precalculo/ecuaciones/
 * (sobre los componentes del piloto #853 y de T1–T5); aquí solo se conecta.
 * En preparación. Ecuaciones lineales con fracciones: los dos lados por el mínimo común denominador, a cada término.
 */
import Q3Fracciones from "../../../../src/precalculo/ecuaciones/Q3Fracciones.jsx";

export default function PiezaQ3({ terminar }) {
  return <Q3Fracciones onFin={() => terminar?.()} />;
}
