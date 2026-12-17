/*
 * Paquete de tema · Precálculo · T7 · P6 (Noether). Contrato de paquete-de-tema.md §3:
 * recibe { pieza, terminar, onFallo }. La pieza vive en src/precalculo/proporciones/
 * (sobre los componentes del piloto #853); aquí solo se conecta.
 * En preparación. Regla de tres simple inversa: comprobar el sentido, igualar el producto de
 * cada fila a · b = c · x y despejar; ejemplo resuelto que se retira, lado a lado con P5.
 */
import PR6ReglaDeTresInversa from "../../../../src/precalculo/proporciones/PR6ReglaDeTresInversa.jsx";

export default function PiezaPR6({ terminar }) {
  return <PR6ReglaDeTresInversa onFin={() => terminar?.()} />;
}
