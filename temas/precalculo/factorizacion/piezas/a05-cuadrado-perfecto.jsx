/* Aprender F5 de Noether (PR #853), integrado por Erwin en la línea de producción.
 * La pieza vive en src/precalculo/factorizacion/F5CuadradoPerfecto.jsx; aquí solo se conecta
 * al contrato del paquete: al terminar la última pantalla, avisa a la plataforma. */
import F5CuadradoPerfecto from "../../../../src/precalculo/factorizacion/F5CuadradoPerfecto.jsx";

export default function Pieza({ terminar }) {
  return <F5CuadradoPerfecto onFin={() => terminar?.()} />;
}
