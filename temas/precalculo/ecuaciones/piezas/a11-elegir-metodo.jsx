/*
 * Paquete de tema · Precálculo · T6 · Q11 (Noether). Contrato de paquete-de-tema.md §3:
 * recibe { pieza, terminar, onFallo }. La pieza vive en src/precalculo/ecuaciones/
 * (sobre los componentes del piloto #853 y de T1–T8); aquí solo se conecta.
 * En preparación. Elegir el método: raíz cuadrada, factorizar, completar el cuadrado o fórmula.
 */
import Q11ElegirMetodo from "../../../../src/precalculo/ecuaciones/Q11ElegirMetodo.jsx";

export default function PiezaQ11({ terminar }) {
  return <Q11ElegirMetodo onFin={() => terminar?.()} />;
}
