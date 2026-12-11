/*
 * Paquete de tema · Prospectiva · T1 · PF1 (Noether). Contrato de paquete-de-tema.md §3:
 * recibe { pieza, terminar, onFallo }. La pieza vive en src/prospectiva/pensar-el-futuro/;
 * aquí solo se conecta. En preparación.
 */
import PF1Prospectiva from "../../../../src/prospectiva/pensar-el-futuro/PF1Prospectiva.jsx";

export default function PiezaPF1({ terminar }) {
  return <PF1Prospectiva onFin={() => terminar?.()} />;
}
