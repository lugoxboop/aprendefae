/* Aprender F6 de Noether (PR #853), integrado por Erwin en la línea de producción.
 * La pieza vive en src/precalculo/factorizacion/F6TrinomioSimple.jsx; aquí solo se conecta
 * al contrato del paquete: al terminar la última pantalla, avisa a la plataforma. */
import F6TrinomioSimple from "../../../../src/precalculo/factorizacion/F6TrinomioSimple.jsx";

export default function Pieza({ terminar }) {
  return <F6TrinomioSimple onFin={() => terminar?.()} />;
}
