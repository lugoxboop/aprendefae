import { createRoot } from "react-dom/client";
import "@fontsource/geist/400.css";
import "@fontsource/geist/500.css";
import "@fontsource/geist/600.css";
import "@fontsource/geist/700.css";
import "@fontsource/geist-mono/500.css";
import { Briefcase, Landmark, Lock, Check, ArrowRight, Flame, Repeat, Sparkles } from "lucide-react";
import Mascota from "../../../src/components/Mascota.jsx";

/*
 * MAQUETAS de la entrada Planck (9-dic-2026, pedido de Mateo: «diferenciador
 * de caminos»). No es código del sitio: solo para que Mateo elija dirección.
 *   ?dir=A|B|C&pantalla=portada|facultad|hub
 */
const q = new URLSearchParams(location.search);
const DIR = q.get("dir") ?? "A";
const PANTALLA = q.get("pantalla") ?? "portada";

const P = {
  grafito: "#121418", grafito1: "#1B1E24", grafito2: "#262A32", borde: "#3A3F49",
  tinta: "#F4F5F7", tinta2: "#B6BBC5", tinta3: "#8E94A0",
  azul: "#2747F5", azulOsc: "#6F86FF", blanco: "#FFFFFF", gris1: "#F1F2F4", gris2: "#E4E6EA",
  fae: "#2A9D8F", gri: "#C4475E",
};
const FACULTADES = [
  { id: "fae", nombre: "Administración de Empresas", corto: "FAE", color: P.fae, Icono: Briefcase,
    nota: "Macroeconomía, Gestión de Proyectos, Logística y más.", mascota: "zorro" },
  { id: "gri", nombre: "Gobierno y Relaciones Internacionales", corto: "Gobierno", color: P.gri, Icono: Landmark,
    nota: "Recién llegada a Planck: su contenido está en camino.", mascota: "panda", nueva: true },
];

const CSS = `
* { box-sizing: border-box; }
body { font-family: Geist, system-ui, sans-serif; -webkit-font-smoothing: antialiased; }
.mono { font-family: "Geist Mono", ui-monospace, monospace; letter-spacing: .08em; text-transform: uppercase; font-weight: 500; }
.h1 { font-weight: 700; letter-spacing: -0.045em; line-height: 1.02; margin: 0; text-wrap: balance; }
.btn { display: inline-flex; align-items: center; justify-content: center; gap: 10px; min-height: 52px; padding: 0 26px;
  border-radius: 12px; font: 600 16px Geist, sans-serif; border: none; cursor: pointer; width: 100%; }
.g { width: 22px; height: 22px; border-radius: 50%; background: #fff; display: inline-flex; align-items: center; justify-content: center; }
`;

function G() {
  return (
    <span className="g" aria-hidden="true">
      <svg width="13" height="13" viewBox="0 0 48 48"><path fill="#EA4335" d="M24 9.5c3.5 0 6.6 1.2 9.1 3.6l6.8-6.8C35.8 2.4 30.3 0 24 0 14.6 0 6.6 5.4 2.6 13.3l7.9 6.1C12.4 13.6 17.7 9.5 24 9.5z"/><path fill="#4285F4" d="M46.5 24.5c0-1.6-.1-3.1-.4-4.5H24v9h12.7c-.6 3-2.3 5.5-4.8 7.2l7.7 6C43.6 38 46.5 31.9 46.5 24.5z"/><path fill="#FBBC05" d="M10.5 28.6c-.5-1.4-.8-3-.8-4.6s.3-3.2.8-4.6l-7.9-6.1C.9 16.6 0 20.2 0 24s.9 7.4 2.6 10.7l7.9-6.1z"/><path fill="#34A853" d="M24 48c6.5 0 11.9-2.1 15.9-5.8l-7.7-6c-2.1 1.4-4.9 2.3-8.2 2.3-6.3 0-11.6-4.2-13.5-9.9l-7.9 6.1C6.6 42.6 14.6 48 24 48z"/></svg>
    </span>
  );
}

const ancho = () => window.innerWidth;
const esMovil = () => ancho() < 720;

/* ═══════════════ A · CUANTO (oscuro, centrado, la cuadrícula del logo) ═══════════════ */
function CuadriculaViva({ tam = 26, gap = 8, resalta = 8 }) {
  return (
    <div style={{ display: "grid", gridTemplateColumns: `repeat(3, ${tam}px)`, gap }}>
      {Array.from({ length: 9 }, (_, i) => (
        <span key={i} style={{ width: tam, height: tam, borderRadius: 3, background: i === resalta ? P.azulOsc : i < 3 ? P.grafito2 : "#F4F5F7" }} />
      ))}
    </div>
  );
}

function PortadaA() {
  const m = esMovil();
  return (
    <div style={{ minHeight: "100vh", background: P.grafito, color: P.tinta, position: "relative", overflow: "hidden", display: "flex", flexDirection: "column" }}>
      {/* trama de cuantos al fondo */}
      <div aria-hidden style={{ position: "absolute", inset: 0, backgroundImage: `linear-gradient(${P.grafito1} 1px, transparent 1px), linear-gradient(90deg, ${P.grafito1} 1px, transparent 1px)`, backgroundSize: "44px 44px", maskImage: "radial-gradient(70% 60% at 50% 40%, #000 20%, transparent 75%)", WebkitMaskImage: "radial-gradient(70% 60% at 50% 40%, #000 20%, transparent 75%)" }} />
      <header style={{ position: "relative", padding: m ? "20px 20px" : "28px 48px", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <img src="/public/planck/planck-logo-oscuro.svg" alt="planck" style={{ height: m ? 26 : 30 }} />
        <span className="mono" style={{ fontSize: 11, color: P.tinta3 }}>Externado · 2026</span>
      </header>
      <main style={{ position: "relative", flex: 1, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", textAlign: "center", padding: m ? "8px 20px 28px" : "0 48px 48px" }}>
        <CuadriculaViva tam={m ? 22 : 30} gap={m ? 7 : 9} />
        <p className="mono" style={{ fontSize: 12, color: P.azulOsc, margin: m ? "26px 0 14px" : "34px 0 18px" }}>Aprende tu carrera</p>
        <h1 className="h1" style={{ fontSize: m ? 40 : 76, maxWidth: 760 }}>Un poco cada día.<br /><span style={{ color: P.tinta3 }}>Todo el semestre.</span></h1>
        <p style={{ fontSize: m ? 16 : 19, lineHeight: 1.5, color: P.tinta2, maxWidth: 520, margin: m ? "18px 0 30px" : "24px 0 40px" }}>
          Clases cortas, repaso diario y una mascota que te acompaña. Hecho para tu facultad.
        </p>
        <div style={{ display: "flex", flexDirection: m ? "column" : "row", gap: 12, width: "100%", maxWidth: m ? 360 : 520 }}>
          <button className="btn" style={{ background: P.azulOsc, color: P.grafito }}>Crear cuenta <ArrowRight size={18} /></button>
          <button className="btn" style={{ background: "transparent", color: P.tinta, border: `1px solid ${P.borde}` }}><G /> Ingresar</button>
        </div>
        <div style={{ marginTop: m ? 30 : 46, display: "flex", gap: 10, flexWrap: "wrap", justifyContent: "center" }}>
          {FACULTADES.map((f) => (
            <span key={f.id} style={{ display: "inline-flex", alignItems: "center", gap: 8, padding: "8px 14px", borderRadius: 999, border: `1px solid ${P.borde}`, fontSize: 13, color: P.tinta2 }}>
              <span style={{ width: 8, height: 8, borderRadius: 2, background: f.color }} /> {f.nombre}
            </span>
          ))}
        </div>
      </main>
    </div>
  );
}

/* ═══════════════ B · CLARO con mascotas (editorial, dividido) ═══════════════ */
function EscenaMascotas({ m }) {
  const t = m ? 92 : 150;
  return (
    <div style={{ position: "relative", width: "100%", aspectRatio: m ? "16/10" : "1/1", maxWidth: 560, borderRadius: 22, background: P.gris1, overflow: "hidden" }}>
      <div aria-hidden style={{ position: "absolute", inset: m ? 14 : 28, display: "grid", gridTemplateColumns: "repeat(3,1fr)", gridTemplateRows: "repeat(3,1fr)", gap: m ? 8 : 14 }}>
        {Array.from({ length: 9 }, (_, i) => <span key={i} style={{ borderRadius: 8, background: i === 8 ? P.azul : i < 3 ? P.gris2 : P.blanco }} />)}
      </div>
      <div style={{ position: "absolute", left: 0, right: 0, bottom: m ? 6 : 18, display: "flex", justifyContent: "center", alignItems: "flex-end", gap: m ? 0 : 6 }}>
        <Mascota especie="gato" tamano={t * 0.85} animo="feliz" />
        <Mascota especie="zorro" tamano={t} animo="feliz" />
        <Mascota especie="panda" tamano={t * 0.85} animo="feliz" />
      </div>
    </div>
  );
}

function PortadaB() {
  const m = esMovil();
  return (
    <div style={{ minHeight: "100vh", background: P.blanco, color: P.grafito, display: "flex", flexDirection: "column" }}>
      <header style={{ padding: m ? "18px 20px" : "26px 56px", display: "flex", justifyContent: "space-between", alignItems: "center", borderBottom: `1px solid ${P.gris2}` }}>
        <img src="/public/planck/planck-logo-claro.svg" alt="planck" style={{ height: m ? 24 : 28 }} />
        <button style={{ background: "none", border: "none", font: "600 15px Geist", color: P.grafito }}>Ingresar</button>
      </header>
      <main style={{ flex: 1, display: "grid", gridTemplateColumns: m ? "1fr" : "1.05fr 1fr", alignItems: "center", gap: m ? 22 : 64, padding: m ? "22px 20px 28px" : "40px 56px 56px", maxWidth: 1240, width: "100%", margin: "0 auto" }}>
        {m && <EscenaMascotas m />}
        <div>
          <p className="mono" style={{ fontSize: 12, color: P.azul, margin: "0 0 14px" }}>Para estudiantes del Externado</p>
          <h1 className="h1" style={{ fontSize: m ? 38 : 68 }}>Tu facultad,<br />en clases de 5 minutos.</h1>
          <p style={{ fontSize: m ? 16 : 19, lineHeight: 1.5, color: "#565C66", maxWidth: 480, margin: m ? "16px 0 24px" : "22px 0 34px" }}>
            Aprende, practica y repasa todos los días. Tu mascota guarda tu racha.
          </p>
          <div style={{ display: "flex", flexDirection: m ? "column" : "row", gap: 12, maxWidth: m ? "none" : 480 }}>
            <button className="btn" style={{ background: P.azul, color: P.blanco }}>Crear cuenta</button>
            <button className="btn" style={{ background: P.blanco, color: P.grafito, border: `1px solid #D3D7DE` }}><G /> Ingresar</button>
          </div>
          <ul style={{ listStyle: "none", padding: 0, margin: m ? "24px 0 0" : "34px 0 0", display: "flex", gap: m ? 14 : 24, flexWrap: "wrap", fontSize: 14, color: "#565C66" }}>
            <li style={{ display: "flex", gap: 7, alignItems: "center" }}><Sparkles size={16} color={P.azul} /> Aprender</li>
            <li style={{ display: "flex", gap: 7, alignItems: "center" }}><Flame size={16} color={P.azul} /> Racha diaria</li>
            <li style={{ display: "flex", gap: 7, alignItems: "center" }}><Repeat size={16} color={P.azul} /> Repaso</li>
          </ul>
        </div>
        {!m && <EscenaMascotas />}
      </main>
    </div>
  );
}

/* ═══════════════ C · DOS CAMINOS (la facultad se elige en la portada) ═══════════════ */
function TarjetaCamino({ f, m, oscuro = true, elegida = false }) {
  const { Icono } = f;
  return (
    <button style={{ textAlign: "left", width: "100%", cursor: "pointer", font: "inherit", color: "inherit", position: "relative", overflow: "hidden",
      borderRadius: 18, padding: m ? "18px 18px 18px" : "26px 26px 24px", minHeight: m ? 0 : 300,
      background: oscuro ? P.grafito1 : P.blanco, border: `1.5px solid ${elegida ? f.color : oscuro ? P.borde : "#D3D7DE"}`,
      boxShadow: elegida ? `0 0 0 4px ${f.color}33` : "none", display: "flex", flexDirection: m ? "row" : "column", gap: m ? 14 : 0, alignItems: m ? "center" : "stretch" }}>
      <div aria-hidden style={{ position: "absolute", right: m ? -6 : 10, bottom: m ? -14 : -8, opacity: m ? 0.9 : 1 }}>
        <Mascota especie={f.mascota} tamano={m ? 70 : 128} animo="feliz" />
      </div>
      <span style={{ flex: "0 0 auto", width: m ? 46 : 52, height: m ? 46 : 52, borderRadius: 12, background: `${f.color}22`, display: "flex", alignItems: "center", justifyContent: "center" }}>
        <Icono size={m ? 22 : 26} color={f.color} />
      </span>
      <div style={{ paddingRight: m ? 64 : 0, marginTop: m ? 0 : 22 }}>
        <span className="mono" style={{ fontSize: 10.5, color: f.color }}>{f.nueva ? "Nueva en Planck" : "Facultad"}</span>
        <h3 style={{ margin: "6px 0 6px", fontSize: m ? 17 : 24, fontWeight: 700, letterSpacing: "-0.03em", lineHeight: 1.15, maxWidth: m ? "none" : 300 }}>{f.nombre}</h3>
        <p style={{ margin: 0, fontSize: m ? 13 : 14.5, lineHeight: 1.45, color: oscuro ? P.tinta3 : "#636973", maxWidth: m ? "none" : 240 }}>{f.nota}</p>
      </div>
    </button>
  );
}

function PortadaC() {
  const m = esMovil();
  return (
    <div style={{ minHeight: "100vh", background: P.grafito, color: P.tinta, display: "flex", flexDirection: "column" }}>
      <header style={{ padding: m ? "18px 20px" : "26px 56px", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <img src="/public/planck/planck-logo-oscuro.svg" alt="planck" style={{ height: m ? 24 : 28 }} />
        <button style={{ display: "inline-flex", alignItems: "center", gap: 8, background: "none", border: `1px solid ${P.borde}`, borderRadius: 999, padding: "8px 14px", font: "600 14px Geist", color: P.tinta }}><G /> Ingresar</button>
      </header>
      <main style={{ flex: 1, padding: m ? "10px 20px 28px" : "30px 56px 56px", maxWidth: 1100, width: "100%", margin: "0 auto", display: "flex", flexDirection: "column", justifyContent: "center" }}>
        <p className="mono" style={{ fontSize: 12, color: P.azulOsc, margin: "0 0 14px" }}>Crear cuenta · Paso 1 de 3</p>
        <h1 className="h1" style={{ fontSize: m ? 36 : 64 }}>¿De qué facultad eres?</h1>
        <p style={{ fontSize: m ? 15.5 : 18, lineHeight: 1.5, color: P.tinta2, margin: m ? "12px 0 22px" : "18px 0 34px", maxWidth: 560 }}>
          Elige tu camino. Ahí vivirán tus materias, tu racha y tus amigos.
        </p>
        <div style={{ display: "grid", gridTemplateColumns: m ? "1fr" : "1fr 1fr", gap: m ? 12 : 20 }}>
          {FACULTADES.map((f, i) => <TarjetaCamino key={f.id} f={f} m={m} elegida={i === 0} />)}
        </div>
        <div style={{ marginTop: m ? 20 : 30, display: "flex", flexDirection: m ? "column" : "row", alignItems: m ? "stretch" : "center", gap: 14 }}>
          <button className="btn" style={{ background: P.azulOsc, color: P.grafito, width: m ? "100%" : 320 }}>Seguir con Google <ArrowRight size={18} /></button>
          <span style={{ fontSize: 13, color: P.tinta3, display: "flex", gap: 8, alignItems: "center" }}><Lock size={14} /> Tu facultad queda fija al crear la cuenta.</span>
        </div>
      </main>
    </div>
  );
}

/* ═══════════════ Paso «elige tu facultad» dentro del primer ingreso (A y B) ═══════════════ */
function PasoFacultad() {
  const m = esMovil();
  const claro = DIR === "B";
  return (
    <div style={{ minHeight: "100vh", background: claro ? "rgba(18,20,24,.55)" : "rgba(10,12,16,.82)", display: "flex", padding: m ? 12 : 24 }}>
      <div style={{ margin: "auto", width: "100%", maxWidth: 460, borderRadius: 22, padding: m ? "22px 18px" : "30px 28px",
        background: claro ? P.blanco : P.grafito1, color: claro ? P.grafito : P.tinta, border: `1px solid ${claro ? P.gris2 : P.borde}` }}>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(4,1fr)", gap: 6, marginBottom: 20 }}>
          {[1, 1, 1, 0].map((on, i) => <span key={i} style={{ height: 4, borderRadius: 2, background: on ? (claro ? P.azul : P.azulOsc) : claro ? P.gris2 : P.grafito2 }} />)}
        </div>
        <p className="mono" style={{ fontSize: 11, color: claro ? P.azul : P.azulOsc, margin: "0 0 8px" }}>Paso 3 de 4</p>
        <h2 className="h1" style={{ fontSize: m ? 26 : 30, letterSpacing: "-0.035em" }}>¿De qué facultad eres?</h2>
        <p style={{ fontSize: 14.5, lineHeight: 1.5, color: claro ? "#565C66" : P.tinta2, margin: "10px 0 18px" }}>Te llevamos directo a tus materias cada vez que entres.</p>
        <div style={{ display: "grid", gap: 10 }}>
          {FACULTADES.map((f, i) => {
            const { Icono } = f; const sel = i === 0;
            return (
              <button key={f.id} style={{ display: "flex", gap: 14, alignItems: "center", textAlign: "left", width: "100%", padding: "14px 14px", borderRadius: 14, cursor: "pointer", font: "inherit", color: "inherit",
                background: sel ? `${f.color}14` : "transparent", border: `1.5px solid ${sel ? f.color : claro ? "#D3D7DE" : P.borde}` }}>
                <span style={{ flex: "0 0 auto", width: 44, height: 44, borderRadius: 11, background: `${f.color}22`, display: "flex", alignItems: "center", justifyContent: "center" }}><Icono size={21} color={f.color} /></span>
                <span style={{ flex: 1 }}>
                  <strong style={{ display: "block", fontSize: 15.5, fontWeight: 600, letterSpacing: "-0.01em", lineHeight: 1.25 }}>{f.nombre}</strong>
                  <span style={{ fontSize: 12.5, color: claro ? "#636973" : P.tinta3 }}>{f.nueva ? "Contenido en camino" : "Macro, Proyectos, Logística…"}</span>
                </span>
                <span style={{ width: 22, height: 22, borderRadius: "50%", border: `1.5px solid ${sel ? f.color : claro ? "#B6BBC5" : P.borde}`, background: sel ? f.color : "transparent", display: "flex", alignItems: "center", justifyContent: "center" }}>{sel && <Check size={14} color="#fff" strokeWidth={3} />}</span>
              </button>
            );
          })}
        </div>
        <p style={{ display: "flex", gap: 8, alignItems: "flex-start", fontSize: 12.5, lineHeight: 1.45, color: claro ? "#636973" : P.tinta3, margin: "16px 0 18px" }}>
          <Lock size={14} style={{ flex: "0 0 auto", marginTop: 2 }} /> Esta elección queda fija. Si te equivocaste, escríbenos y la corregimos.
        </p>
        <button className="btn" style={{ background: claro ? P.azul : P.azulOsc, color: claro ? "#fff" : P.grafito }}>Entrar a mi facultad</button>
      </div>
    </div>
  );
}

/* ═══════════════ Hub inicial de Gobierno y Relaciones Internacionales ═══════════════ */
function HubGRI() {
  const m = esMovil();
  const claro = DIR === "B";
  const fondo = claro ? P.blanco : P.grafito; const tinta = claro ? P.grafito : P.tinta; const t3 = claro ? "#636973" : P.tinta3;
  const f = FACULTADES[1];
  return (
    <div style={{ minHeight: "100vh", background: fondo, color: tinta }}>
      <header style={{ padding: m ? "16px 20px" : "22px 56px", display: "flex", justifyContent: "space-between", alignItems: "center", borderBottom: `1px solid ${claro ? P.gris2 : P.grafito2}` }}>
        <img src={`/public/planck/planck-logo-${claro ? "claro" : "oscuro"}.svg`} alt="planck" style={{ height: m ? 22 : 26 }} />
        <span style={{ display: "flex", alignItems: "center", gap: 10 }}>
          <span style={{ display: "inline-flex", alignItems: "center", gap: 6, fontSize: 14, fontWeight: 600 }}><Flame size={16} color="#F4A261" /> 1</span>
          <span style={{ width: 34, height: 34, borderRadius: "50%", background: claro ? P.gris1 : P.grafito2, overflow: "hidden", display: "flex", alignItems: "flex-end", justifyContent: "center" }}><Mascota especie="panda" tamano={34} /></span>
        </span>
      </header>
      <main style={{ maxWidth: 1080, margin: "0 auto", padding: m ? "22px 20px 40px" : "44px 56px 64px" }}>
        <section style={{ position: "relative", borderRadius: 22, padding: m ? "22px 20px" : "40px 40px", overflow: "hidden", background: `linear-gradient(135deg, ${f.color}, #8E2F44)`, color: "#fff", minHeight: m ? 0 : 260 }}>
          <div aria-hidden style={{ position: "absolute", right: m ? -8 : 36, bottom: m ? -10 : -6 }}><Mascota especie="panda" tamano={m ? 104 : 190} animo="feliz" /></div>
          <p className="mono" style={{ fontSize: 11.5, opacity: 0.85, margin: "0 0 10px" }}>Tu facultad</p>
          <h1 className="h1" style={{ fontSize: m ? 28 : 48, maxWidth: m ? 200 : 560 }}>Gobierno y Relaciones Internacionales</h1>
          <p style={{ fontSize: m ? 14.5 : 17, lineHeight: 1.5, opacity: 0.92, maxWidth: m ? 190 : 470, margin: "12px 0 0" }}>Estamos preparando tus materias. Te avisamos aquí apenas abra la primera.</p>
        </section>
        <h2 style={{ fontSize: m ? 18 : 22, fontWeight: 700, letterSpacing: "-0.03em", margin: m ? "28px 0 12px" : "40px 0 16px" }}>Materias</h2>
        <div style={{ display: "grid", gridTemplateColumns: m ? "1fr" : "repeat(3,1fr)", gap: m ? 10 : 16 }}>
          {[1, 2, 3].map((n) => (
            <div key={n} style={{ borderRadius: 16, padding: m ? "16px" : "22px", border: `1.5px dashed ${claro ? "#D3D7DE" : P.borde}`, display: "flex", gap: 14, alignItems: "center", minHeight: m ? 0 : 140 }}>
              <span style={{ width: 42, height: 42, borderRadius: 11, background: claro ? P.gris1 : P.grafito1, display: "flex", alignItems: "center", justifyContent: "center", flex: "0 0 auto" }}><Lock size={18} color={t3} /></span>
              <span><strong style={{ display: "block", fontSize: 15.5, fontWeight: 600 }}>Materia {n}</strong><span className="mono" style={{ fontSize: 10.5, color: t3 }}>En preparación</span></span>
            </div>
          ))}
        </div>
        <div style={{ marginTop: m ? 20 : 28, borderRadius: 16, padding: m ? 16 : 22, background: claro ? P.gris1 : P.grafito1, display: "flex", gap: 14, alignItems: "center" }}>
          <Mascota especie="panda" tamano={56} animo="feliz" />
          <p style={{ margin: 0, fontSize: 14.5, lineHeight: 1.45, color: claro ? "#565C66" : P.tinta2 }}>Mientras tanto, tu mascota y tu racha ya están guardadas. Vuelve mañana para no perderla.</p>
        </div>
      </main>
    </div>
  );
}

const PORTADAS = { A: PortadaA, B: PortadaB, C: PortadaC };
const Vista = PANTALLA === "facultad" ? PasoFacultad : PANTALLA === "hub" ? HubGRI : PORTADAS[DIR];
createRoot(document.getElementById("raiz")).render(<><style>{CSS}</style><Vista /></>);
