/*
 * Paquete de tema · Precálculo · T1 · N9 (Noether). Contrato de paquete-de-tema.md §3:
 * recibe { pieza, terminar, onFallo }. La pieza vive en src/precalculo/numeros-reales/
 * (sobre los componentes del piloto #853); aquí solo se conecta. En preparación.
 */
import N9SumaFracciones from "../../../../src/precalculo/numeros-reales/N9SumaFracciones.jsx";

export default function PiezaN9({ terminar }) {
  return <N9SumaFracciones onFin={() => terminar?.()} />;
}
