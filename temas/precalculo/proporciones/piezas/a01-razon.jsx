/*
 * Paquete de tema · Precálculo · T7 · P1 (Noether). Contrato de paquete-de-tema.md §3:
 * recibe { pieza, terminar, onFallo }. La pieza vive en src/precalculo/proporciones/
 * (sobre los componentes del piloto #853 y la barra de cintas de Gen); aquí solo se conecta.
 * En preparación. Razón: comparar dos cantidades por cociente; parte : parte no es la fracción del todo.
 */
import PR1Razon from "../../../../src/precalculo/proporciones/PR1Razon.jsx";

export default function PiezaPR1({ terminar }) {
  return <PR1Razon onFin={() => terminar?.()} />;
}
