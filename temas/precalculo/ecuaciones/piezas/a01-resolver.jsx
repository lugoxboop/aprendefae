/*
 * Paquete de tema · Precálculo · T6 · Q1 (Noether). Contrato de paquete-de-tema.md §3:
 * recibe { pieza, terminar, onFallo }. La pieza vive en src/precalculo/ecuaciones/
 * (sobre los componentes del piloto #853, de T1–T5 y la balanza común del tema); aquí solo se conecta.
 * En preparación. Qué es resolver: solución, lo mismo a los dos lados, ecuaciones equivalentes, comprobar.
 */
import Q1Resolver from "../../../../src/precalculo/ecuaciones/Q1Resolver.jsx";

export default function PiezaQ1({ terminar }) {
  return <Q1Resolver onFin={() => terminar?.()} />;
}
