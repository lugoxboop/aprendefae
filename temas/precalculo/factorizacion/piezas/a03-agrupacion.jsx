/* Aprender F3 de Noether (PR #853), integrado por Erwin en la línea de producción.
 * La pieza vive en src/precalculo/factorizacion/F3Agrupacion.jsx; aquí solo se conecta
 * al contrato del paquete: al terminar la última pantalla, avisa a la plataforma. */
import F3Agrupacion from "../../../../src/precalculo/factorizacion/F3Agrupacion.jsx";

export default function Pieza({ terminar }) {
  return <F3Agrupacion onFin={() => terminar?.()} />;
}
