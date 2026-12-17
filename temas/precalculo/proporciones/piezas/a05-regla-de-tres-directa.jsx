/*
 * Paquete de tema · Precálculo · T7 · P5 (Noether). Contrato de paquete-de-tema.md §3:
 * recibe { pieza, terminar, onFallo }. La pieza vive en src/precalculo/proporciones/
 * (sobre los componentes del piloto #853); aquí solo se conecta.
 * En preparación. Regla de tres simple directa: comprobar el sentido, armar la proporción
 * a/b = c/x, multiplicar en cruz y despejar; ejemplo resuelto que se retira.
 */
import PR5ReglaDeTres from "../../../../src/precalculo/proporciones/PR5ReglaDeTres.jsx";

export default function PiezaPR5({ terminar }) {
  return <PR5ReglaDeTres onFin={() => terminar?.()} />;
}
