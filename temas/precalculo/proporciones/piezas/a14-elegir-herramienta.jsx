/*
 * Paquete de tema · Precálculo · T7 · P14 (Noether). Contrato de paquete-de-tema.md §3:
 * recibe { pieza, terminar, onFallo }. La pieza vive en src/precalculo/proporciones/
 * (sobre los componentes del piloto #853); aquí solo se conecta.
 * En preparación. Elegir la herramienta: diagrama de cuatro preguntas (conversión, porcentaje,
 * razón, directa/inversa) recorrido con ejemplos y práctica mezclada. Cierra el tema 7.
 */
import PR14ElegirHerramienta from "../../../../src/precalculo/proporciones/PR14ElegirHerramienta.jsx";

export default function PiezaPR14({ terminar }) {
  return <PR14ElegirHerramienta onFin={() => terminar?.()} />;
}
