import { createRoot } from "react-dom/client";
import { AuthContext } from "../../../src/auth/AuthProvider.jsx";
import AuthDialog from "../../../src/components/auth/AuthDialog.jsx";
import "../../../src/styles/global.css";
import "../../../src/styles/home.css";
import "../../../src/styles/movimiento.css";
import { instalarMovimiento } from "../../../src/estilo/movimiento.js";

/*
 * Banco del DIÁLOGO DE INGRESO real (AuthDialog), sin Supabase.
 *   ?paso=mascota | apodo | login | autorizacion
 * El acceso docente llega «no docente» por el alias de grabar.mjs. Nada escribe:
 * «Crear mi mascota» solo marca window.__creada para que la sonda lo vea.
 */
const paso = new URLSearchParams(location.search).get("paso") ?? "mascota";
try { instalarMovimiento?.(); } catch { /* el banco sigue sin él */ }
const valor = {
  motivoLogin: paso === "login" ? "guardar tus FP" : null,
  necesitaAutorizacion: paso === "autorizacion",
  aceptarAutorizacion: async () => { window.__acepto = true; return { data: true }; },
  perfil: paso === "autorizacion" ? { nickname: "kiko" } : null,
  necesitaApodo: paso === "apodo",
  necesitaMascota: paso === "mascota",
  cerrarDialogo: () => {},
  cerrarSesion: () => { window.__salir = true; },
  elegirMascota: async (...a) => { window.__creada = a; return { error: null }; },
  elegirApodo: async () => ({ error: null }),
  crearPerfil: async () => ({ error: null }),
  apodoDisponible: async () => true,
};
function Fondo() {
  return (
    <div style={{ padding: 16 }}>
      {Array.from({ length: 30 }, (_, i) => <p key={i}>Contenido del sitio detrás del diálogo ({i + 1}).</p>)}
    </div>
  );
}
createRoot(document.getElementById("raiz")).render(
  <AuthContext.Provider value={valor}><Fondo /><AuthDialog /></AuthContext.Provider>,
);
