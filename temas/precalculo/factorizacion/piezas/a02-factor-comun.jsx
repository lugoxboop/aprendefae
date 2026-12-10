/* Aprender F2 de Noether (PR #853), integrado por Erwin en la línea de producción.
 * La pieza vive en src/precalculo/factorizacion/F2FactorComun.jsx; aquí solo se conecta
 * al contrato del paquete: al terminar la última pantalla, avisa a la plataforma. */
import F2FactorComun from "../../../../src/precalculo/factorizacion/F2FactorComun.jsx";

export default function Pieza({ terminar }) {
  return <F2FactorComun onFin={() => terminar?.()} />;
}
