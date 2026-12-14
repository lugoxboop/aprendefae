/*
 * Paquete de tema · Precálculo · T3 · P10 (Noether). Contrato de paquete-de-tema.md §3:
 * recibe { pieza, terminar, onFallo }. La pieza vive en src/precalculo/polinomios/
 * (sobre los componentes del piloto #853, de T2 y de P9); aquí solo se conecta. En preparación.
 * Algoritmo de la división: dividendo = divisor · cociente + residuo, con el grado del residuo menor.
 */
import P10AlgoritmoDivision from "../../../../src/precalculo/polinomios/P10AlgoritmoDivision.jsx";

export default function PiezaP10({ terminar }) {
  return <P10AlgoritmoDivision onFin={() => terminar?.()} />;
}
