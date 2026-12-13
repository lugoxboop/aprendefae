/*
 * Paquete de tema · Precálculo · T3 · P2 (Noether). Contrato de paquete-de-tema.md §3:
 * recibe { pieza, terminar, onFallo }. La pieza vive en src/precalculo/polinomios/
 * (sobre los componentes del piloto #853 y de T2); aquí solo se conecta. En preparación.
 */
import P2MonomioPolinomio from "../../../../src/precalculo/polinomios/P2MonomioPolinomio.jsx";

export default function PiezaP2({ terminar }) {
  return <P2MonomioPolinomio onFin={() => terminar?.()} />;
}
