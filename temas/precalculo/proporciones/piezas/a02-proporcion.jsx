/*
 * Paquete de tema · Precálculo · T7 · P2 (Noether). Contrato de paquete-de-tema.md §3:
 * recibe { pieza, terminar, onFallo }. La pieza vive en src/precalculo/proporciones/
 * (sobre los componentes del piloto #853 y la tabla de razones de Gen); aquí solo se conecta.
 * En preparación. Proporción: igualdad de dos razones; se conserva multiplicando, no sumando;
 * productos cruzados con su porqué.
 */
import PR2Proporcion from "../../../../src/precalculo/proporciones/PR2Proporcion.jsx";

export default function PiezaPR2({ terminar }) {
  return <PR2Proporcion onFin={() => terminar?.()} />;
}
