/*
 * LOGÍSTICA · LA PÁGINA DEL REPASO DIARIO (#/repaso-diario-logistica).
 * La vista de siempre (RepasoView); el import de pool.js registra el pool
 * antes de pintarla (ver alta.js).
 */
import "./pool.js";
import RepasoView from "../../components/repaso/RepasoView.jsx";
import { ID_REPASO_LOG } from "./alta.js";

export default function RepasoLog({ onBack }) {
  return <RepasoView idRepaso={ID_REPASO_LOG} onBack={onBack} />;
}
