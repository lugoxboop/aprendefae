import { useId, useState } from "react";
import { ShieldCheck, BookOpen, Eye, UserCheck } from "lucide-react";
import { FAE } from "../../theme.js";
import { useAuth } from "../../auth/AuthProvider.jsx";
import { BarraCadena } from "./FacultadPaso.jsx";

/*
 * «POLÍTICA DE PRIVACIDAD» — el paso para quien ya tiene sesión y aún no
 * dejó constancia de la versión vigente (Ley 1581, migración 0183).
 *
 * Lo ven, una sola vez:
 *   · los estudiantes que ya tenían cuenta antes del 3-dic-2026;
 *   · quien entró sin pasar por la casilla de IngresoPaso.
 *
 * La aceptación tiene que ser libre: por eso «Salir» está a la vista. Quien
 * no acepta cierra sesión y puede seguir explorando sin cuenta, como antes.
 * No se puede cerrar con la X: sin respuesta no hay cuenta utilizable.
 */
export default function AutorizacionPaso() {
  const { aceptarAutorizacion, cerrarSesion, perfil } = useAuth();
  const id = useId();
  const [acepta, setAcepta] = useState(false);
  const [guardando, setGuardando] = useState(false);
  const [error, setError] = useState(null);

  const continuar = async () => {
    if (!acepta || guardando) return;
    setGuardando(true);
    setError(null);
    const r = await aceptarAutorizacion();
    if (r?.error) { setError(r.error); setGuardando(false); }
  };

  const fila = { display: "flex", gap: "12px", alignItems: "flex-start", fontSize: "14px", lineHeight: 1.45, color: "rgba(248,249,250,0.82)" };

  return (
    <>
      {/* Cuenta nueva: primer tramo de la cadena. Cuenta vieja: un aviso suelto, sin barra. */}
      {!perfil && <div style={{ margin: "0 0 18px" }}><BarraCadena actual={0} /></div>}
      <div style={{ display: "flex", justifyContent: "center", margin: "0 0 14px" }}>
        <span style={{ width: 56, height: 56, borderRadius: "50%", display: "inline-flex", alignItems: "center", justifyContent: "center", background: "rgba(111,134,255,0.16)", border: "1px solid rgba(111,134,255,0.45)" }}>
          <ShieldCheck size={28} color="#8A9CFF" aria-hidden="true" />
        </span>
      </div>
      <h2 style={{ fontFamily: "Geist, Inter, sans-serif", fontWeight: 700, fontSize: "22px", lineHeight: 1.15, letterSpacing: "-0.035em", margin: "0 0 6px", color: FAE.text, textAlign: "center" }}>
        {perfil ? "Actualizamos nuestra política de privacidad" : "Antes de empezar"}
      </h2>
      <p style={{ fontSize: "14.5px", lineHeight: 1.5, color: "rgba(248,249,250,0.68)", margin: "0 0 18px", textAlign: "center" }}>
        Necesitamos tu autorización para cuidar tus datos como manda la ley.
      </p>

      <ul style={{ listStyle: "none", padding: 0, margin: "0 0 18px", display: "grid", gap: "12px" }}>
        <li style={fila}><BookOpen size={18} color="#8A9CFF" aria-hidden="true" style={{ flex: "0 0 auto", marginTop: 2 }} /><span><b style={{ color: FAE.text }}>Qué guardamos:</b> tu nombre, tu correo, tu apodo y tu avance.</span></li>
        <li style={fila}><Eye size={18} color="#B6BBC5" aria-hidden="true" style={{ flex: "0 0 auto", marginTop: 2 }} /><span><b style={{ color: FAE.text }}>Quién lo ve:</b> los demás solo ven tu apodo; tu profesor ve tu avance.</span></li>
        <li style={fila}><UserCheck size={18} color="#B6BBC5" aria-hidden="true" style={{ flex: "0 0 auto", marginTop: 2 }} /><span><b style={{ color: FAE.text }}>Tus derechos:</b> puedes pedir ver, corregir o borrar tus datos cuando quieras.</span></li>
      </ul>

      <div className="fae-ing-acepto" data-marcado={acepta} style={{ display: "flex", gap: 12, alignItems: "flex-start", padding: 14, borderRadius: 14, margin: "0 0 16px", background: acepta ? "rgba(111,134,255,0.10)" : "rgba(248,249,250,0.04)", border: `1.5px solid ${acepta ? "rgba(111,134,255,0.85)" : "rgba(248,249,250,0.16)"}` }}>
        <input
          id={`${id}-acepto`}
          type="checkbox"
          checked={acepta}
          onChange={(e) => setAcepta(e.target.checked)}
          style={{ flex: "0 0 auto", width: 22, height: 22, margin: "1px 0 0", accentColor: "#6F86FF", cursor: "pointer" }}
        />
        <label htmlFor={`${id}-acepto`} style={{ fontSize: "14px", lineHeight: 1.45, color: "rgba(248,249,250,0.9)", cursor: "pointer" }}>
          Acepto la{" "}
          <a href="/privacidad" target="_blank" rel="noopener" style={{ color: "#8A9CFF", fontWeight: 600, whiteSpace: "nowrap" }}>
            política de privacidad
          </a>{" "}
          y autorizo el tratamiento de mis datos personales.
        </label>
      </div>

      {error && (
        <p role="alert" style={{ fontSize: "13px", lineHeight: 1.45, color: FAE.coral, margin: "0 0 12px", textAlign: "center" }}>{error}</p>
      )}

      <button
        type="button"
        onClick={continuar}
        disabled={!acepta || guardando}
        style={{
          width: "100%", minHeight: "52px", borderRadius: "12px", border: "none",
          fontFamily: "Geist, Inter, sans-serif", fontSize: "16px", fontWeight: 600,
          background: acepta ? "#6F86FF" : "#262A32",
          color: acepta ? "#121418" : "#8E94A0",
          cursor: acepta && !guardando ? "pointer" : "not-allowed",
          transition: "background-color .2s ease, color .2s ease",
        }}
      >
        {guardando ? "Guardando…" : "Continuar"}
      </button>

      <p style={{ fontSize: "12.5px", lineHeight: 1.45, color: "rgba(248,249,250,0.5)", margin: "14px 0 0", textAlign: "center" }}>
        ¿Prefieres no aceptar?{" "}
        <button
          type="button"
          onClick={cerrarSesion}
          style={{ all: "unset", cursor: "pointer", color: "rgba(248,249,250,0.8)", textDecoration: "underline", textUnderlineOffset: 2, minHeight: 44, display: "inline-flex", alignItems: "center" }}
        >
          Salir de la cuenta
        </button>
      </p>
    </>
  );
}
