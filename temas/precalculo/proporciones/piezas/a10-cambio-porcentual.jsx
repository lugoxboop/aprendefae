/*
 * Paquete de tema · Precálculo · T7 · P10 (Noether). Contrato de paquete-de-tema.md §3:
 * recibe { pieza, terminar, onFallo }. La pieza vive en src/precalculo/proporciones/
 * (sobre los componentes del piloto #853); aquí solo se conecta.
 * En preparación. Cambio porcentual y puntos porcentuales: la resta entre dos porcentajes se mide en
 * puntos porcentuales; el cambio porcentual divide esa resta entre el valor de antes (8 % → 10 %:
 * +2 puntos, +25 %).
 */
import PR10CambioPorcentual from "../../../../src/precalculo/proporciones/PR10CambioPorcentual.jsx";

export default function PiezaPR10({ terminar }) {
  return <PR10CambioPorcentual onFin={() => terminar?.()} />;
}
