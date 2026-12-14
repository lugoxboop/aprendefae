/*
 * Paquete de tema · Precálculo · T3 · P6 (Noether). Contrato de paquete-de-tema.md §3:
 * recibe { pieza, terminar, onFallo }. La pieza vive en src/precalculo/polinomios/
 * (sobre los componentes del piloto #853 y de T2); aquí solo se conecta. En preparación.
 * El video del cubo en 8 bloques es de Jane (#894); esta es la ficha con su porqué y los signos.
 */
import P6CuboBinomio from "../../../../src/precalculo/polinomios/P6CuboBinomio.jsx";

export default function PiezaP6({ terminar }) {
  return <P6CuboBinomio onFin={() => terminar?.()} />;
}
