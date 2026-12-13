/*
 * Paquete de tema · Precálculo · T3 · P4 (Noether). Contrato de paquete-de-tema.md §3:
 * recibe { pieza, terminar, onFallo }. La pieza vive en src/precalculo/polinomios/
 * (sobre los componentes del piloto #853 y de T2); aquí solo se conecta. En preparación.
 */
import P4CuadradoBinomio from "../../../../src/precalculo/polinomios/P4CuadradoBinomio.jsx";

export default function PiezaP4({ terminar }) {
  return <P4CuadradoBinomio onFin={() => terminar?.()} />;
}
