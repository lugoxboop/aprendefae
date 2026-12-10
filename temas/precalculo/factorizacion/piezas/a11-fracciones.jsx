/* Aprender F11 de Noether (PR #853), integrado por Erwin en la línea de producción.
 * La pieza vive en src/precalculo/factorizacion/F11Fracciones.jsx; aquí solo se conecta
 * al contrato del paquete: al terminar la última pantalla, avisa a la plataforma. */
import F11Fracciones from "../../../../src/precalculo/factorizacion/F11Fracciones.jsx";

export default function Pieza({ terminar }) {
  return <F11Fracciones onFin={() => terminar?.()} />;
}
