import { useId, useState } from "react";
import { Briefcase, Check, Landmark, Lock } from "lucide-react";
import "@fontsource/geist/400.css";
import "@fontsource/geist/600.css";
import "@fontsource/geist/700.css";
import "@fontsource/geist-mono/500.css";
import { useAuth } from "../../auth/AuthProvider.jsx";
import { facultadesDelRegistro } from "../../facultades/facultades.js";
import { equipoVe } from "../../materias/registro.js";

/*
 * «¿DE QUÉ FACULTAD ERES?» (9-dic-2026, pedido de Mateo: el «diferenciador de
 * caminos»; dirección A · Cuanto, la que eligió).
 *
 * Tercer tramo de la cadena del primer ingreso: autorización → apodo →
 * FACULTAD → mascota. La elección queda fija (la base no deja cambiarla,
 * migración 0182), así que:
 *   - no viene nada marcado: es una decisión, no un valor por defecto;
 *   - el botón se apaga hasta elegir;
 *   - se dice en una línea que queda fija y qué hacer si se equivocó.
 *
 * Es una pantalla ENTERA en Planck (Geist sobre grafito): pinta la tarjeta
 * del diálogo de borde a borde, como hace la mascota con su color. Así no se
 * mezclan las dos familias en una misma pantalla (marca-planck.md).
 */
const RELLENO = "clamp(22px, 4vw, 30px)";
const ICONO = { fae: Briefcase, gri: Landmark };
export const TRAMOS_CADENA = ["Política", "Apodo", "Facultad", "Mascota"];

const ESTILO = `
.pl-fac { font-family: Geist, Inter, system-ui, sans-serif; -webkit-font-smoothing: antialiased; }
.pl-fac-op { display: flex; gap: 14px; align-items: center; width: 100%; padding: 14px; border-radius: 14px; cursor: pointer;
  border: 1.5px solid #3A3F49; background: transparent; color: #F4F5F7; text-align: left; position: relative;
  transition: border-color .2s ease, background-color .2s ease; }
.pl-fac-op:hover { border-color: #6B7280; }
.pl-fac-op[data-sel="true"] { border-color: var(--c); background: color-mix(in srgb, var(--c) 9%, transparent); }
.pl-fac-op input { position: absolute; opacity: 0; width: 1px; height: 1px; pointer-events: none; }
.pl-fac-op:has(input:focus-visible) { outline: 2px solid #6F86FF; outline-offset: 3px; }
.pl-fac-punto { flex: 0 0 auto; width: 22px; height: 22px; border-radius: 50%; border: 1.5px solid #3A3F49; display: flex; align-items: center; justify-content: center; transition: background-color .2s ease, border-color .2s ease; }
.pl-fac-op[data-sel="true"] .pl-fac-punto { background: var(--c); border-color: var(--c); }
.pl-fac-boton { display: flex; align-items: center; justify-content: center; width: 100%; min-height: 52px; border: none; border-radius: 12px;
  font: 600 16px Geist, Inter, sans-serif; cursor: pointer; background: #6F86FF; color: #121418; transition: opacity .2s ease; }
.pl-fac-boton:disabled { background: #262A32; color: #8E94A0; cursor: default; }
.pl-fac-boton:focus-visible { outline: 2px solid #F4F5F7; outline-offset: 3px; }
/* Pantallas bajas (320x568): todo cabe sin bajar, botón incluido. */
@media (max-height: 620px) {
  .pl-fac-sub { display: none; }
  .pl-fac-ceja { margin-top: 14px !important; }
  .pl-fac-op { padding: 10px 12px; }
  .pl-fac-ico { width: 38px !important; height: 38px !important; }
  .pl-fac-fija { margin: 12px 0 12px !important; }
  .pl-fac-titulo { margin-bottom: 14px !important; }
}
@media (prefers-reduced-motion: reduce) { .pl-fac-op, .pl-fac-punto, .pl-fac-boton { transition: none; } }
`;

export function BarraCadena({ actual, avance = 1 }) {
  return (
    <div role="img" aria-label={`Paso ${actual + 1} de ${TRAMOS_CADENA.length}: ${TRAMOS_CADENA[actual]}`} style={{ display: "grid", gridTemplateColumns: `repeat(${TRAMOS_CADENA.length}, minmax(0, 1fr))`, gap: 6 }}>
      {TRAMOS_CADENA.map((t, k) => {
        const lleno = k < actual ? 1 : k === actual ? avance : 0;
        return (
          <span key={t} style={{ height: 4, borderRadius: 2, background: "#262A32", overflow: "hidden" }}>
            <span style={{ display: "block", height: "100%", width: `${lleno * 100}%`, background: "#6F86FF" }} />
          </span>
        );
      })}
    </div>
  );
}

export default function FacultadPaso() {
  const { elegirFacultad } = useAuth();
  const nombreGrupo = useId();
  const [elegida, setElegida] = useState(null);
  const [enviando, setEnviando] = useState(false);
  const [error, setError] = useState(null);

  const entrar = async () => {
    if (!elegida || enviando) return;
    setEnviando(true);
    setError(null);
    const r = await elegirFacultad(elegida);
    if (r?.error) { setError(r.error); setEnviando(false); }
    /* Si salió bien, el perfil ya trae la facultad y el diálogo pasa solo a la mascota. */
  };

  return (
    <div
      className="pl-fac"
      data-paso-facultad
      style={{
        margin: `calc(-1 * ${RELLENO})`,
        padding: RELLENO,
        borderRadius: 19,
        background: "#1B1E24",
        color: "#F4F5F7",
      }}
    >
      <style>{ESTILO}</style>
      <BarraCadena actual={2} />
      <p className="pl-fac-ceja" style={{ font: "500 11px 'Geist Mono', ui-monospace, monospace", letterSpacing: ".08em", textTransform: "uppercase", color: "#6F86FF", margin: "18px 0 8px" }}>
        Paso 3 de 4
      </p>
      <h2 className="pl-fac-titulo" style={{ fontWeight: 700, fontSize: "clamp(24px, 6.4vw, 30px)", letterSpacing: "-0.035em", lineHeight: 1.08, margin: 0 }}>
        ¿De qué facultad eres?
      </h2>
      <p className="pl-fac-sub" style={{ fontSize: 14.5, lineHeight: 1.5, color: "#B6BBC5", margin: "10px 0 18px" }}>
        Te llevamos directo a tus materias cada vez que entres.
      </p>

      <div role="radiogroup" aria-label="Tu facultad" style={{ display: "grid", gap: 10 }}>
        {facultadesDelRegistro(equipoVe()).map((f) => {
          const Icono = ICONO[f.id] ?? Briefcase;
          const sel = elegida === f.id;
          return (
            <label key={f.id} className="pl-fac-op" data-sel={sel} data-facultad={f.id} style={{ "--c": f.tono }}>
              <input type="radio" name={nombreGrupo} value={f.id} checked={sel} onChange={() => { setElegida(f.id); setError(null); }} />
              <span className="pl-fac-ico" style={{ flex: "0 0 auto", width: 44, height: 44, borderRadius: 11, background: `${f.tono}24`, display: "flex", alignItems: "center", justifyContent: "center" }}>
                {f.logo ? <img src={f.logo} alt="" width="26" height="26" style={{ width: 26, height: 26, objectFit: "contain" }} /> : <Icono size={21} color={f.tono} aria-hidden="true" />}
              </span>
              <span style={{ flex: 1, minWidth: 0 }}>
                <strong style={{ display: "block", fontSize: 15.5, fontWeight: 600, letterSpacing: "-0.01em", lineHeight: 1.25 }}>{f.nombre}</strong>
                <span style={{ fontSize: 12.5, color: "#8E94A0" }}>{f.resumen}</span>
              </span>
              <span className="pl-fac-punto" aria-hidden="true">{sel && <Check size={14} color="#fff" strokeWidth={3} />}</span>
            </label>
          );
        })}
      </div>

      <p className="pl-fac-fija" style={{ display: "flex", gap: 8, alignItems: "flex-start", fontSize: 12.5, lineHeight: 1.45, color: "#8E94A0", margin: "16px 0 16px" }}>
        <Lock size={14} aria-hidden="true" style={{ flex: "0 0 auto", marginTop: 2 }} />
        Esta elección queda fija. Si te equivocaste, escríbenos y la corregimos.
      </p>

      {error && (
        <p role="alert" style={{ fontSize: 13.5, lineHeight: 1.45, color: "#FFB4A2", margin: "0 0 12px" }}>{error}</p>
      )}

      <button type="button" className="pl-fac-boton" disabled={!elegida || enviando} onClick={entrar}>
        {enviando ? "Guardando…" : "Entrar a mi facultad"}
      </button>
    </div>
  );
}
