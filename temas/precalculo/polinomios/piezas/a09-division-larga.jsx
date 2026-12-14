/*
 * Paquete de tema · Precálculo · T3 · P9 (Noether). Contrato de paquete-de-tema.md §3:
 * recibe { pieza, terminar, onFallo }. La pieza vive en src/precalculo/polinomios/
 * (sobre los componentes del piloto #853 y de T2); aquí solo se conecta. En preparación.
 * División larga de polinomios: la galera de 1 573 ÷ 12 con letras, ejemplo que se retira.
 */
import P9DivisionLarga from "../../../../src/precalculo/polinomios/P9DivisionLarga.jsx";

export default function PiezaP9({ terminar }) {
  return <P9DivisionLarga onFin={() => terminar?.()} />;
}
