/*
 * Paquete de tema · Precálculo · T8 · D2 (Noether). Contrato de paquete-de-tema.md §3:
 * recibe { pieza, terminar, onFallo }. La pieza vive en src/precalculo/desigualdades/
 * (sobre los componentes del piloto #853 y lo común de los Hacer de Gen); aquí solo se conecta.
 * En preparación. Unión (en A o en B) e intersección (en A y en B) de intervalos.
 */
import D2UnionInterseccion from "../../../../src/precalculo/desigualdades/D2UnionInterseccion.jsx";

export default function PiezaD2({ terminar }) {
  return <D2UnionInterseccion onFin={() => terminar?.()} />;
}
