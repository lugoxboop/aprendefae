/*
 * Paquete de tema · Precálculo · T6 · Q12 (Noether). Contrato de paquete-de-tema.md §3:
 * recibe { pieza, terminar, onFallo }. La pieza vive en src/precalculo/ecuaciones/
 * (sobre los componentes del piloto #853 y de T1–T8); aquí solo se conecta.
 * En preparación. Ecuaciones con fracciones algebraicas y soluciones extrañas.
 */
import Q12Racionales from "../../../../src/precalculo/ecuaciones/Q12Racionales.jsx";

export default function PiezaQ12({ terminar }) {
  return <Q12Racionales onFin={() => terminar?.()} />;
}
