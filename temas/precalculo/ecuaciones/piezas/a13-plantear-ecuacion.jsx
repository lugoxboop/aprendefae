/*
 * Paquete de tema · Precálculo · T6 · Q13 (Noether). Contrato de paquete-de-tema.md §3:
 * recibe { pieza, terminar, onFallo }. La pieza vive en src/precalculo/ecuaciones/
 * (sobre los componentes del piloto #853 y de T1–T8); aquí solo se conecta.
 * En preparación. Plantear una ecuación desde un problema.
 */
import Q13Plantear from "../../../../src/precalculo/ecuaciones/Q13Plantear.jsx";

export default function PiezaQ13({ terminar }) {
  return <Q13Plantear onFin={() => terminar?.()} />;
}
