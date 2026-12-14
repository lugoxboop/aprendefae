/*
 * Paquete de tema · Precálculo · T3 · P5 (Noether). Contrato de paquete-de-tema.md §3:
 * recibe { pieza, terminar, onFallo }. La pieza vive en src/precalculo/polinomios/
 * (sobre los componentes del piloto #853 y de T2); aquí solo se conecta. En preparación.
 */
import P5SumaPorDiferencia from "../../../../src/precalculo/polinomios/P5SumaPorDiferencia.jsx";

export default function PiezaP5({ terminar }) {
  return <P5SumaPorDiferencia onFin={() => terminar?.()} />;
}
