/*
 * Paquete de tema · Precálculo · T7 · P13 (Noether). Contrato de paquete-de-tema.md §3:
 * recibe { pieza, terminar, onFallo }. La pieza vive en src/precalculo/proporciones/
 * (sobre los componentes del piloto #853); aquí solo se conecta.
 * En preparación. Unidades de área y volumen: el factor de la longitud va una vez por cada lado;
 * 1 m² = 100 · 100 cm² = 10 000 cm², 1 m³ = 100³ cm³.
 */
import PR13AreaVolumen from "../../../../src/precalculo/proporciones/PR13AreaVolumen.jsx";

export default function PiezaPR13({ terminar }) {
  return <PR13AreaVolumen onFin={() => terminar?.()} />;
}
