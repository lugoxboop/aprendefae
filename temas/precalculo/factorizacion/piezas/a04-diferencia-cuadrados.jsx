/* Aprender F4 de Noether (PR #853), integrado por Erwin en la línea de producción.
 * La pieza vive en src/precalculo/factorizacion/F4DiferenciaCuadrados.jsx; aquí solo se conecta
 * al contrato del paquete: al terminar la última pantalla, avisa a la plataforma. */
import F4DiferenciaCuadrados from "../../../../src/precalculo/factorizacion/F4DiferenciaCuadrados.jsx";

export default function Pieza({ terminar }) {
  return <F4DiferenciaCuadrados onFin={() => terminar?.()} />;
}
