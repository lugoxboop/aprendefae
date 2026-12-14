/*
 * Paquete de tema · Precálculo · T3 · P8 (Noether). Contrato de paquete-de-tema.md §3:
 * recibe { pieza, terminar, onFallo }. La pieza vive en src/precalculo/polinomios/
 * (sobre los componentes del piloto #853 y de T2); aquí solo se conecta. En preparación.
 * Polinomio entre monomio: cada término entre el monomio, y la prueba multiplicando de vuelta.
 */
import P8PolinomioMonomio from "../../../../src/precalculo/polinomios/P8PolinomioMonomio.jsx";

export default function PiezaP8({ terminar }) {
  return <P8PolinomioMonomio onFin={() => terminar?.()} />;
}
