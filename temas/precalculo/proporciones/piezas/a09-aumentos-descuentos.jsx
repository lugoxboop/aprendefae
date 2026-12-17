/*
 * Paquete de tema · Precálculo · T7 · P9 (Noether). Contrato de paquete-de-tema.md §3:
 * recibe { pieza, terminar, onFallo }. La pieza vive en src/precalculo/proporciones/
 * (sobre los componentes del piloto #853); aquí solo se conecta.
 * En preparación. Aumentos y descuentos: subir p % es × (1 + p/100), bajar es × (1 − p/100);
 * los cambios sucesivos multiplican sus multiplicadores (+20 % y −20 % dejan 96, no 100).
 */
import PR9AumentosDescuentos from "../../../../src/precalculo/proporciones/PR9AumentosDescuentos.jsx";

export default function PiezaPR9({ terminar }) {
  return <PR9AumentosDescuentos onFin={() => terminar?.()} />;
}
