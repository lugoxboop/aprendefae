/*
 * Paquete de tema · Precálculo · T6 · Q8 (Noether). Contrato de paquete-de-tema.md §3:
 * recibe { pieza, terminar, onFallo }. La pieza vive en src/precalculo/ecuaciones/
 * (sobre los componentes del piloto #853 y de T1–T5); aquí solo se conecta.
 * En preparación. Completar el cuadrado: la esquina (b/2)² a los dos lados y raíz con ±.
 */
import Q8CompletarCuadrado from "../../../../src/precalculo/ecuaciones/Q8CompletarCuadrado.jsx";

export default function PiezaQ8({ terminar }) {
  return <Q8CompletarCuadrado onFin={() => terminar?.()} />;
}
