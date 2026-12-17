/*
 * Paquete de tema · Precálculo · T7 · P3 (Noether). Contrato de paquete-de-tema.md §3:
 * recibe { pieza, terminar, onFallo }. La pieza vive en src/precalculo/proporciones/
 * (sobre los componentes del piloto #853); aquí solo se conecta.
 * En preparación. Proporcionalidad directa: y ÷ x = k constante, y = k · x, recta por el origen;
 * una tarifa con arranque crece con x pero no es proporcional.
 */
import PR3Directa from "../../../../src/precalculo/proporciones/PR3Directa.jsx";

export default function PiezaPR3({ terminar }) {
  return <PR3Directa onFin={() => terminar?.()} />;
}
