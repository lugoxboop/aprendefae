/*
 * GESTIÓN DE PROYECTOS · LA PÁGINA DEL REPASO DIARIO (#/repaso-diario-gestion-proyectos).
 *
 * La vista es la de siempre (RepasoView, el motor de Contabilidad). Esto solo
 * se asegura de que el pool de GP esté registrado antes de pintarla: el import
 * de pool.js lo registra (ver alta.js, por qué no va en repasos.js).
 */
import "./pool.js";
import RepasoView from "../../components/repaso/RepasoView.jsx";
import { ID_REPASO_GP } from "./alta.js";

export default function RepasoGP({ onBack }) {
  return <RepasoView idRepaso={ID_REPASO_GP} onBack={onBack} />;
}
