/*
 * Paquete de tema · Precálculo · T6 · Q7 (Noether). Contrato de paquete-de-tema.md §3:
 * recibe { pieza, terminar, onFallo }. La pieza vive en src/precalculo/ecuaciones/
 * (sobre los componentes del piloto #853 y de T1–T5); aquí solo se conecta.
 * En preparación. Dividir entre x pierde soluciones: todo a un lado y factorizar.
 */
import Q7PerderSoluciones from "../../../../src/precalculo/ecuaciones/Q7PerderSoluciones.jsx";

export default function PiezaQ7({ terminar }) {
  return <Q7PerderSoluciones onFin={() => terminar?.()} />;
}
