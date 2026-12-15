/*
 * Paquete de tema · Precálculo · T6 · Q2 (Noether). Contrato de paquete-de-tema.md §3:
 * recibe { pieza, terminar, onFallo }. La pieza vive en src/precalculo/ecuaciones/
 * (sobre los componentes del piloto #853 y de T1–T5); aquí solo se conecta.
 * En preparación. Ecuaciones lineales: deshacer en orden inverso, a todos los términos de los dos lados.
 */
import Q2Lineales from "../../../../src/precalculo/ecuaciones/Q2Lineales.jsx";

export default function PiezaQ2({ terminar }) {
  return <Q2Lineales onFin={() => terminar?.()} />;
}
