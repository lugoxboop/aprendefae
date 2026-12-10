import { SelectorFacultadEnPagina } from "./SelectorFacultad.jsx";
import { Lock, ArrowRight } from "lucide-react";
import "@fontsource/geist/400.css";
import "@fontsource/geist/600.css";
import "@fontsource/geist/700.css";
import "@fontsource/geist-mono/500.css";
import { useAuthOpcional } from "../../auth/AuthProvider.jsx";
import { FACULTAD } from "../../facultades/facultades.js";
import { materiasDeFacultad } from "../../facultades/estructura.js";
import { ICONOS } from "../../materias/iconos.js";
import Mascota from "../Mascota.jsx";

/*
 * EL HUB DE GOBIERNO Y RELACIONES INTERNACIONALES (9-dic-2026).
 *
 * Provisional: la facultad aún no tiene contenido. Es a donde llega SIEMPRE un
 * estudiante de Gobierno (App.jsx lo devuelve aquí desde cualquier vista de la
 * FAE). Dice qué es, que sus materias vienen en camino y que su mascota y su
 * cuenta ya quedaron guardadas. Cuando llegue la primera materia, sus
 * tarjetas reemplazan a las de «En preparación».
 *
 * DESDE EL 9-DIC (Erwin): es el hub de CUALQUIER facultad que no sea la FAE
 * (prop `facultad`). Sus tarjetas salen solas de las materias de la plantilla
 * que sirven a esa facultad, más las transversales (Fundamentos). Mientras
 * una materia está «en preparación», solo el equipo ve su tarjeta.
 *
 * Geist sobre grafito, como la portada. El color de la facultad solo pinta su
 * franja de bienvenida.
 */
const ESTILO = `
.pl-hub { min-height: 100vh; min-height: 100dvh; background: #121418; color: #F4F5F7; font-family: Geist, Inter, system-ui, sans-serif; -webkit-font-smoothing: antialiased; }
/* El control de cuenta flota arriba a la IZQUIERDA (AccountControl): el logo va a la derecha para no quedar debajo. */
.pl-hub-cab { display: flex; align-items: center; justify-content: flex-end; min-height: 64px; padding: 16px clamp(20px, 5vw, 56px); border-bottom: 1px solid #262A32; }
.pl-hub-main { max-width: 1080px; margin: 0 auto; padding: 22px clamp(20px, 5vw, 56px) 96px; }
.pl-hub-banda { position: relative; border-radius: 22px; padding: 22px 20px; overflow: hidden; color: #fff;
  background: var(--c); background: linear-gradient(135deg, var(--c), color-mix(in srgb, var(--c) 62%, #000)); }
.pl-hub-banda h1 { font-weight: 700; letter-spacing: -0.045em; line-height: 1.02; margin: 0; font-size: clamp(26px, 7.4vw, 48px); max-width: 62%; text-wrap: balance; }
.pl-hub-banda p { font-size: clamp(14px, 3.9vw, 17px); line-height: 1.5; opacity: .94; max-width: 56%; margin: 12px 0 0; }
.pl-hub-masc { position: absolute; right: -6px; bottom: -10px; }
.pl-hub-mats { display: grid; grid-template-columns: 1fr; gap: 10px; }
.pl-hub-mat { border-radius: 16px; padding: 16px; border: 1.5px dashed #3A3F49; display: flex; gap: 14px; align-items: center; }
.pl-hub-real { border: 1.5px solid #2E333C; background: #1B1E24; color: inherit; font: inherit; text-align: left; cursor: pointer; width: 100%; min-height: 76px; touch-action: manipulation; }
.pl-hub-real:hover { border-color: var(--c); }
.pl-hub-real:focus-visible { outline: 3px solid #E9C46A; outline-offset: 2px; }
.pl-mono { font-family: "Geist Mono", ui-monospace, monospace; font-weight: 500; letter-spacing: .08em; text-transform: uppercase; }
@media (min-width: 720px) {
  .pl-hub-main { padding-top: 44px; }
  .pl-hub-banda { padding: 40px; min-height: 260px; }
  .pl-hub-banda h1 { max-width: 560px; }
  .pl-hub-banda p { max-width: 470px; }
  .pl-hub-masc { right: 36px; bottom: -6px; }
  .pl-hub-mats { grid-template-columns: repeat(3, 1fr); gap: 16px; }
  .pl-hub-mat { padding: 22px; min-height: 140px; }
}
`;

export default function HubGobierno({ facultad = "gri", onAbrirMateria }) {
  const auth = useAuthOpcional();
  const perfil = auth?.perfil ?? null;
  const f = FACULTAD[facultad] ?? FACULTAD.gri;
  const materias = materiasDeFacultad(f.id);
  const especie = perfil?.mascota_especie || "panda";
  const ancho = typeof window !== "undefined" ? window.innerWidth : 375;
  const grande = ancho >= 720;

  return (
    <div className="pl-hub" data-hub-facultad={f.id}>
      <style>{ESTILO}</style>
      <header className="pl-hub-cab">
        <img src="/planck/planck-logo-oscuro.svg" alt="planck" width="348" height="94" style={{ height: grande ? 26 : 22, width: "auto" }} />
      </header>

      <main className="pl-hub-main">
        <SelectorFacultadEnPagina style={{ marginBottom: 18 }} />
        <section className="pl-hub-banda" style={{ "--c": f.tono }}>
          <div className="pl-hub-masc" aria-hidden="true">
            <Mascota especie={especie} perfil={perfil?.mascota_especie ? perfil : undefined} tamano={grande ? 190 : 104} animo="feliz" />
          </div>
          <p className="pl-mono" style={{ fontSize: 11.5, opacity: 0.85, margin: "0 0 10px", maxWidth: "none" }}>Tu facultad</p>
          <h1>{f.nombre}</h1>
          <p>{materias.length ? "Elige una materia para seguir donde ibas." : "Estamos preparando tus materias. Te avisamos aquí apenas abra la primera."}</p>
        </section>

        <h2 style={{ fontSize: grande ? 22 : 18, fontWeight: 700, letterSpacing: "-0.03em", margin: grande ? "40px 0 16px" : "28px 0 12px" }}>Materias</h2>
        <div className="pl-hub-mats">
          {materias.map((m) => {
            const Icono = ICONOS[m.icono] ?? ICONOS.BookOpen;
            return (
              <button key={m.id} type="button" className="pl-hub-mat pl-hub-real" style={{ "--c": f.tono }}
                aria-label={`Card ${m.nombre}`} data-materia={m.id} onClick={() => onAbrirMateria?.(m.id)}>
                <span style={{ width: 42, height: 42, borderRadius: 11, background: `${f.tono}24`, display: "flex", alignItems: "center", justifyContent: "center", flex: "0 0 auto" }}>
                  <Icono size={20} color={f.tono} aria-hidden="true" />
                </span>
                <span style={{ flex: 1, minWidth: 0 }}>
                  <strong style={{ display: "block", fontSize: 15.5, fontWeight: 600, overflowWrap: "anywhere" }}>{m.nombre}</strong>
                  <span className="pl-mono" style={{ fontSize: 10.5, color: "#8E94A0" }}>
                    {m.estado === "publicado" ? `${m.temas.length} ${m.temas.length === 1 ? "tema" : "temas"}` : "En preparación"}
                  </span>
                </span>
                <ArrowRight size={18} color="#8E94A0" aria-hidden="true" style={{ flex: "0 0 auto" }} />
              </button>
            );
          })}
          {materias.length === 0 && [1, 2, 3].map((n) => (
            <div key={n} className="pl-hub-mat">
              <span style={{ width: 42, height: 42, borderRadius: 11, background: "#1B1E24", display: "flex", alignItems: "center", justifyContent: "center", flex: "0 0 auto" }}>
                <Lock size={18} color="#8E94A0" aria-hidden="true" />
              </span>
              <span>
                <strong style={{ display: "block", fontSize: 15.5, fontWeight: 600 }}>Materia {n}</strong>
                <span className="pl-mono" style={{ fontSize: 10.5, color: "#8E94A0" }}>En preparación</span>
              </span>
            </div>
          ))}
        </div>

        <div style={{ marginTop: grande ? 28 : 20, borderRadius: 16, padding: grande ? 22 : 16, background: "#1B1E24", display: "flex", gap: 14, alignItems: "center" }}>
          <Mascota especie={especie} perfil={perfil?.mascota_especie ? perfil : undefined} tamano={56} animo="feliz" aria-hidden="true" />
          <p style={{ margin: 0, fontSize: 14.5, lineHeight: 1.45, color: "#B6BBC5" }}>
            {perfil?.mascota_nombre ? `${perfil.mascota_nombre} ya te está esperando.` : "Tu mascota ya te está esperando."} Tu cuenta y tu racha quedan guardadas mientras llegan tus materias.
          </p>
        </div>
      </main>
    </div>
  );
}
