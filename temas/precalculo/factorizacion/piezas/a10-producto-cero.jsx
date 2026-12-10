/* Aprender F10 de Noether (PR #853), integrado por Erwin en la línea de producción.
 * La pieza vive en src/precalculo/factorizacion/F10ProductoCero.jsx; aquí solo se conecta
 * al contrato del paquete: al terminar la última pantalla, avisa a la plataforma. */
import F10ProductoCero from "../../../../src/precalculo/factorizacion/F10ProductoCero.jsx";

export default function Pieza({ terminar }) {
  return <F10ProductoCero onFin={() => terminar?.()} />;
}
