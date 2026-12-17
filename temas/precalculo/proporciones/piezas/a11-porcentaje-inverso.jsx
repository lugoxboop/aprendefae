/*
 * Paquete de tema · Precálculo · T7 · P11 (Noether). Contrato de paquete-de-tema.md §3:
 * recibe { pieza, terminar, onFallo }. La pieza vive en src/precalculo/proporciones/
 * (sobre los componentes del piloto #853); aquí solo se conecta.
 * En preparación. Porcentaje al revés: un total que ya trae sumado un p % es la base · (1 + p/100);
 * la base sale dividiendo (714 ÷ 1,19 = 600), no restando el 19 % del total.
 */
import PR11PorcentajeInverso from "../../../../src/precalculo/proporciones/PR11PorcentajeInverso.jsx";

export default function PiezaPR11({ terminar }) {
  return <PR11PorcentajeInverso onFin={() => terminar?.()} />;
}
