/*
 * Paquete de tema · Precálculo · T1 · N6 (Noether). Contrato de paquete-de-tema.md §3:
 * recibe { pieza, terminar, onFallo }. La pieza vive en src/precalculo/numeros-reales/
 * (sobre los componentes del piloto #853); aquí solo se conecta. En preparación.
 */
import N6FactoresPrimos from "../../../../src/precalculo/numeros-reales/N6FactoresPrimos.jsx";

export default function PiezaN6({ terminar }) {
  return <N6FactoresPrimos onFin={() => terminar?.()} />;
}
