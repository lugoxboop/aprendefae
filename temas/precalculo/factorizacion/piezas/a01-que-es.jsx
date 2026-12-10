/* Aprender F1 de Noether (PR #853), integrado por Erwin en la línea de producción.
 * La pieza vive en src/precalculo/factorizacion/F1QueEs.jsx; aquí solo se conecta
 * al contrato del paquete: al terminar la última pantalla, avisa a la plataforma. */
import F1QueEs from "../../../../src/precalculo/factorizacion/F1QueEs.jsx";

export default function Pieza({ terminar }) {
  return <F1QueEs onFin={() => terminar?.()} />;
}
