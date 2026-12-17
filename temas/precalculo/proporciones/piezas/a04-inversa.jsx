/*
 * Paquete de tema · Precálculo · T7 · P4 (Noether). Contrato de paquete-de-tema.md §3:
 * recibe { pieza, terminar, onFallo }. La pieza vive en src/precalculo/proporciones/
 * (sobre los componentes del piloto #853); aquí solo se conecta.
 * En preparación. Proporcionalidad inversa: x · y = k constante, y = k ÷ x;
 * el rectángulo de área fija: si un lado se multiplica, el otro se divide.
 */
import PR4Inversa from "../../../../src/precalculo/proporciones/PR4Inversa.jsx";

export default function PiezaPR4({ terminar }) {
  return <PR4Inversa onFin={() => terminar?.()} />;
}
