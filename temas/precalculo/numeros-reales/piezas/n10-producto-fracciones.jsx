/*
 * Paquete de tema · Precálculo · T1 · N10 (Noether). Contrato de paquete-de-tema.md §3:
 * recibe { pieza, terminar, onFallo }. La pieza vive en src/precalculo/numeros-reales/
 * (sobre los componentes del piloto #853); aquí solo se conecta. En preparación.
 */
import N10ProductoFracciones from "../../../../src/precalculo/numeros-reales/N10ProductoFracciones.jsx";

export default function PiezaN10({ terminar }) {
  return <N10ProductoFracciones onFin={() => terminar?.()} />;
}
