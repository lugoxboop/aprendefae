/*
 * Paquete de tema · Precálculo · T3 · P1 (Noether). Contrato de paquete-de-tema.md §3:
 * recibe { pieza, terminar, onFallo }. La pieza vive en src/precalculo/polinomios/
 * (sobre los componentes del piloto #853 y de T2); aquí solo se conecta. En preparación.
 */
import P1Monomios from "../../../../src/precalculo/polinomios/P1Monomios.jsx";

export default function PiezaP1({ terminar }) {
  return <P1Monomios onFin={() => terminar?.()} />;
}
