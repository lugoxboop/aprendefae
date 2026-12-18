/*
 * Paquete de tema · Precálculo · T7 · P12 (Noether). Contrato de paquete-de-tema.md §3:
 * recibe { pieza, terminar, onFallo }. La pieza vive en src/precalculo/proporciones/
 * (sobre los componentes del piloto #853); aquí solo se conecta.
 * En preparación. Conversión de unidades: multiplicar por un factor unitario (vale 1) que tiene
 * abajo la unidad que se quiere quitar; las unidades se cancelan como factores.
 */
import PR12ConversionUnidades from "../../../../src/precalculo/proporciones/PR12ConversionUnidades.jsx";

export default function PiezaPR12({ terminar }) {
  return <PR12ConversionUnidades onFin={() => terminar?.()} />;
}
