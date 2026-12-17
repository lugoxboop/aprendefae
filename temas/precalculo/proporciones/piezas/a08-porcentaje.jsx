/*
 * Paquete de tema · Precálculo · T7 · P8 (Noether). Contrato de paquete-de-tema.md §3:
 * recibe { pieza, terminar, onFallo }. La pieza vive en src/precalculo/proporciones/
 * (sobre los componentes del piloto #853); aquí solo se conecta.
 * En preparación. Porcentaje: p % = p/100; las tres preguntas son la misma proporción
 * p/100 = B/A en una barra de 100 (el «?» cambia de lugar); el todo es lo que sigue a «de».
 */
import PR8Porcentaje from "../../../../src/precalculo/proporciones/PR8Porcentaje.jsx";

export default function PiezaPR8({ terminar }) {
  return <PR8Porcentaje onFin={() => terminar?.()} />;
}
