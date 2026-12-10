/* Aprender F7 de Noether (PR #853), integrado por Erwin en la línea de producción.
 * La pieza vive en src/precalculo/factorizacion/F7TrinomioAC.jsx; aquí solo se conecta
 * al contrato del paquete: al terminar la última pantalla, avisa a la plataforma. */
import F7TrinomioAC from "../../../../src/precalculo/factorizacion/F7TrinomioAC.jsx";

export default function Pieza({ terminar }) {
  return <F7TrinomioAC onFin={() => terminar?.()} />;
}
