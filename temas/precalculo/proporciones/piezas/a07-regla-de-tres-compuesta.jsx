/*
 * Paquete de tema · Precálculo · T7 · P7 (Noether). Contrato de paquete-de-tema.md §3:
 * recibe { pieza, terminar, onFallo }. La pieza vive en src/precalculo/proporciones/
 * (sobre los componentes del piloto #853); aquí solo se conecta.
 * En preparación. Regla de tres compuesta: cada magnitud se compara con la incógnita, con las
 * demás fijas (tabla de flechas); ejemplo resuelto que se retira, una magnitud a la vez.
 */
import PR7ReglaDeTresCompuesta from "../../../../src/precalculo/proporciones/PR7ReglaDeTresCompuesta.jsx";

export default function PiezaPR7({ terminar }) {
  return <PR7ReglaDeTresCompuesta onFin={() => terminar?.()} />;
}
