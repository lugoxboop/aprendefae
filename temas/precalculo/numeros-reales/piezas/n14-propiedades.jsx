/*
 * Paquete de tema · Precálculo · T1 · N14 (Noether). Contrato de paquete-de-tema.md §3:
 * recibe { pieza, terminar, onFallo }. La pieza vive en src/precalculo/numeros-reales/
 * (sobre los componentes del piloto #853); aquí solo se conecta. En preparación.
 */
import N14Propiedades from "../../../../src/precalculo/numeros-reales/N14Propiedades.jsx";

export default function PiezaN14({ terminar }) {
  return <N14Propiedades onFin={() => terminar?.()} />;
}
