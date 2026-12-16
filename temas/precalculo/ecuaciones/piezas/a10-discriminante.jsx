/*
 * Paquete de tema · Precálculo · T6 · Q10 (Noether). Contrato de paquete-de-tema.md §3:
 * recibe { pieza, terminar, onFallo }. La pieza vive en src/precalculo/ecuaciones/
 * (sobre los componentes del piloto #853 y de T1–T8); aquí solo se conecta.
 * En preparación. El discriminante: b² − 4ac dice cuántas soluciones reales hay.
 */
import Q10Discriminante from "../../../../src/precalculo/ecuaciones/Q10Discriminante.jsx";

export default function PiezaQ10({ terminar }) {
  return <Q10Discriminante onFin={() => terminar?.()} />;
}
