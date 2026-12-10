/* Aprender F9 de Noether (PR #853), integrado por Erwin en la línea de producción.
 * La pieza vive en src/precalculo/factorizacion/F9Estrategia.jsx; aquí solo se conecta
 * al contrato del paquete: al terminar la última pantalla, avisa a la plataforma. */
import F9Estrategia from "../../../../src/precalculo/factorizacion/F9Estrategia.jsx";

export default function Pieza({ terminar }) {
  return <F9Estrategia onFin={() => terminar?.()} />;
}
