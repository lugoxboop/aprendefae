/*
 * Paquete de tema · Precálculo · T8 · D1 (Noether). Contrato de paquete-de-tema.md §3:
 * recibe { pieza, terminar, onFallo }. La pieza vive en src/precalculo/desigualdades/
 * (sobre los componentes del piloto #853 y la recta de los Hacer de Gen); aquí solo se conecta.
 * En preparación. Intervalos: desigualdad, recta e intervalo dicen el mismo conjunto.
 */
import D1Intervalos from "../../../../src/precalculo/desigualdades/D1Intervalos.jsx";

export default function PiezaD1({ terminar }) {
  return <D1Intervalos onFin={() => terminar?.()} />;
}
