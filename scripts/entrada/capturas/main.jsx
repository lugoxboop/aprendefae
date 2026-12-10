import { useCallback, useMemo, useState } from "react";
import { createRoot } from "react-dom/client";
import App from "../../../src/App.jsx";
import { AuthContext } from "../../../src/auth/AuthProvider.jsx";
import "../../../src/styles/global.css";
import "../../../src/styles/home.css";
import "../../../src/styles/movimiento.css";
import { instalarMovimiento } from "../../../src/estilo/movimiento.js";

/*
 * BANCO DE LA ENTRADA PLANCK (regla p): monta la App REAL con un proveedor de
 * cuenta de mentira que se comporta como el de verdad, paso a paso.
 *   ?estado=nuevo          sin cuenta: portada → Google → apodo → facultad → mascota → hub
 *   ?estado=fae | gri      ya con cuenta completa de esa facultad
 *   ?estado=admin          cuenta de administración: selector de facultad abajo a la izquierda
 * Nada sale a la red (supabase-falso.js, google-falso.jsx).
 */
try { instalarMovimiento(document); } catch { /* sigue sin él */ }
const estado = new URLSearchParams(location.search).get("estado") ?? "nuevo";
const cuentaHecha = (facultad) => ({
  user_id: "u-banco", nickname: "kiko", full_name: "Kiko Prueba", points: 120, streak: 3, best_streak: 3,
  facultad, mascota_especie: "panda", mascota_nombre: "Bambú", mascota_paleta: "natural", mascota_puestos: [], mascota_accesorios: [],
  cristales_balance: 0,
});

function AuthFalso({ children }) {
  const yaDentro = estado === "fae" || estado === "gri" || estado === "admin";
  /* ?estado=admin: una de las cuentas de administración (selector de facultad). */
  const correo = estado === "admin" ? "administrador.planck@gmail.com" : "kiko@prueba.local";
  const [session, setSession] = useState(yaDentro ? { user: { id: "u-banco", email: correo } } : null);
  const [perfil, setPerfil] = useState(yaDentro ? cuentaHecha(estado === "admin" ? "fae" : estado) : null);
  const [motivoLogin, setMotivoLogin] = useState(null);

  window.__entrarConGoogle = () => { setMotivoLogin(null); setSession({ user: { id: "u-banco", email: "kiko@prueba.local" } }); };
  window.__perfil = perfil;

  const aplicar = useCallback((cambio) => setPerfil((p) => ({ ...(p ?? {}), ...cambio })), []);
  const valor = useMemo(() => ({
    disponible: true, cargando: false, leyendoPerfil: false, session, perfil, errorPerfil: null,
    necesitaAutorizacion: false, aceptarAutorizacion: async () => ({ data: true }),
    necesitaApodo: Boolean(session && !perfil),
    necesitaFacultad: Boolean(session && perfil && !perfil.facultad),
    necesitaMascota: Boolean(session && perfil && !perfil.mascota_especie),
    motivoLogin,
    pedirCuenta: (m) => { if (session && perfil) return true; setMotivoLogin(m || "guardar tu progreso"); return false; },
    cerrarDialogo: () => setMotivoLogin(null),
    crearPerfil: async (nickname, full_name) => { setPerfil({ user_id: "u-banco", nickname, full_name, points: 0, streak: 0, best_streak: 0, facultad: null, mascota_especie: null, mascota_puestos: [], mascota_accesorios: [], cristales_balance: 0 }); return { error: null }; },
    apodoDisponible: async () => true,
    elegirFacultad: async (f) => { await new Promise((r) => setTimeout(r, 250)); aplicar({ facultad: f }); return { data: true }; },
    elegirMascota: async (especie, nombre, paleta = "natural") => { aplicar({ mascota_especie: especie, mascota_nombre: nombre, mascota_paleta: paleta }); return { data: true }; },
    personalizarMascota: async () => ({}), cambiarOjos: async () => ({}), cambiarSexo: async () => ({}), ajustarMascota: async () => ({}),
    comprarAccesorio: async () => ({}), equiparAccesorio: async () => ({}), guardarPerfil: async () => ({}),
    aplicarPerfil: aplicar, refrescarPerfil: async () => {},
    cerrarSesion: async () => { setSession(null); setPerfil(null); },
  }), [session, perfil, motivoLogin, aplicar]);
  return <AuthContext.Provider value={valor}>{children}</AuthContext.Provider>;
}

createRoot(document.getElementById("root")).render(<AuthFalso><App /></AuthFalso>);
