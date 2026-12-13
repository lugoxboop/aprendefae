/*
 * Paquete de tema · Precálculo · T3 · P3 (Noether). Contrato de paquete-de-tema.md §3:
 * recibe { pieza, terminar, onFallo }. La pieza vive en src/precalculo/polinomios/
 * (sobre los componentes del piloto #853 y de T2); aquí solo se conecta. En preparación.
 */
import P3PolinomioPolinomio from "../../../../src/precalculo/polinomios/P3PolinomioPolinomio.jsx";

export default function PiezaP3({ terminar }) {
  return <P3PolinomioPolinomio onFin={() => terminar?.()} />;
}
