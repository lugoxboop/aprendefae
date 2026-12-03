/*
 * LOGÍSTICA · LA PÁGINA DEL REPASO DIARIO (#/repaso-diario-logistica).
 *
 * La vista de siempre (RepasoView). Esto solo asegura que el pool de Logística
 * esté registrado antes de pintarla: el import de pool.js lo registra.
 */
import "./pool.js";
import RepasoView from "../../components/repaso/RepasoView.jsx";
import { ID_REPASO_LOG } from "./alta.js";

export default function RepasoLog({ onBack }) {
  return <RepasoView idRepaso={ID_REPASO_LOG} onBack={onBack} />;
}
