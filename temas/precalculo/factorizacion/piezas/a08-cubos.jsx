/* Aprender F8 de Noether (PR #853), integrado por Erwin en la línea de producción.
 * La pieza vive en src/precalculo/factorizacion/F8Cubos.jsx; aquí solo se conecta
 * al contrato del paquete: al terminar la última pantalla, avisa a la plataforma. */
import F8Cubos from "../../../../src/precalculo/factorizacion/F8Cubos.jsx";

export default function Pieza({ terminar }) {
  return <F8Cubos onFin={() => terminar?.()} />;
}
