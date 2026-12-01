/*
 * cuotas-toby · «Las 12 cuotas de Toby» — prueba de calidad alta para Mateo (1-dic-2026).
 * Voz: Brian. ~34 s. Historia: Toby compra unos audífonos de $600.000 a 12 cuotas y, si su
 * tarjeta cobra la tasa máxima (28,34 % E.A., nov-2026), termina pagando $685.061.
 *
 * Lo nuevo frente a la plantilla de siempre (lo que pidió Mateo: «trabajadísimo»):
 *  · luz: cada plano tiene luz principal, viñeta, brillo (bloom) y grano de película;
 *  · sombras: de contacto y proyectadas bajo cada personaje y objeto, y sombras largas;
 *  · profundidad: capas con paralaje (fondo desenfocado, plano medio, primer plano);
 *  · movimiento: anticipación, rebote, estiramiento, partículas, temblor de impacto,
 *    destello en los golpes y tipografía 3D en movimiento;
 *  · sonido: 19 efectos propios con capas y reverberación (sonido/sfx-pro.py), música con
 *    más energía que baja con la voz, silencio y tensión en la pausa;
 *  · bucle: el último cuadro vuelve al primero.
 * Cifras en fuentes.md.
 */
import { AbsoluteFill, Audio, staticFile, useCurrentFrame } from "remotion";
import { Mascota, TINTA, CREMA, MANGO, AZUL } from "../../comun/base.jsx";
import { Reel } from "../../comun/Reel.jsx";
import { crearTiempo, clamp01, lerp, suave, sale, rampa, rebote, pulso, FPS } from "../../comun/tiempo.js";
import { Logo, CORAL, VERDE, ARTE_MARCA } from "../../comun/marca.jsx";
import DATOS, { VOZ } from "./tiempos.js";

export const T = crearTiempo(DATOS, { extra: [0.0, 0.2, 0.05, 0.25, 0.2, 0.25, 1.75, 0.2], cola: 1.7, recorta: true, ritmo: 1.06 });
export const DURACION = T.DURACION_S;
const { S, E, W } = T;
const TOBY = "perro", RUFO = "huron";
const fmt = (n) => "$" + Math.round(n).toString().replace(/\B(?=(\d{3})+(?!\d))/g, ".");
const azar = (k) => { const x = Math.sin(k * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };

/* ═════════════════ capa de acabado: luz, viñeta, grano ═════════════════ */
function Acabado({ t, luz = [540, 520], tono = "rgba(255,214,140,.22)", vineta = 0.55, grano = 0.07 }) {
  const f = Math.floor(t * 12) % 6;
  return (
    <AbsoluteFill style={{ pointerEvents: "none" }}>
      <AbsoluteFill style={{ background: `radial-gradient(900px 900px at ${luz[0]}px ${luz[1]}px, ${tono}, transparent 70%)`, mixBlendMode: "screen" }} />
      <AbsoluteFill style={{ background: `radial-gradient(120% 85% at 50% 45%, transparent 55%, rgba(10,6,20,${vineta}) 100%)` }} />
      <svg width="1080" height="1920" style={{ position: "absolute", inset: 0, opacity: grano, mixBlendMode: "overlay" }}>
        <filter id={`g${f}`}><feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="2" seed={f * 7 + 1} /><feColorMatrix type="saturate" values="0" /></filter>
        <rect width="1080" height="1920" filter={`url(#g${f})`} />
      </svg>
    </AbsoluteFill>
  );
}

/* sombra de contacto + sombra proyectada (larga, se aleja de la luz) */
function SombraPro({ x, y, w, largo = 0.6, ang = -18, op = 0.32 }) {
  return (
    <>
      <div style={{ position: "absolute", left: x - w * 0.5, top: y - w * 0.06, width: w, height: w * 0.12, borderRadius: "50%", background: `rgba(15,8,25,${op * 1.4})`, filter: "blur(5px)" }} />
      <div style={{ position: "absolute", left: x - w * 0.42, top: y - w * 0.05, width: w * 0.84, height: w * largo * 0.35, borderRadius: "50%", background: `rgba(15,8,25,${op * 0.7})`, filter: "blur(18px)", transformOrigin: "50% 0", transform: `skewX(${ang}deg)` }} />
    </>
  );
}

/* partículas de polvo que flotan en la luz */
function Polvo({ t, n = 26, color = "255,235,200", zona = [140, 240, 800, 1100] }) {
  return (
    <>
      {Array.from({ length: n }, (_, k) => {
        const x = zona[0] + azar(k) * zona[2] + 30 * Math.sin(t * 0.6 + k);
        const y = zona[1] + ((azar(k + 9) * zona[3] - t * (14 + 20 * azar(k + 3))) % zona[3] + zona[3]) % zona[3];
        const r = 3 + 7 * azar(k + 5), op = 0.25 + 0.5 * azar(k + 7);
        return <div key={k} style={{ position: "absolute", left: x, top: y, width: r, height: r, borderRadius: "50%", background: `rgba(${color},${op})`, filter: `blur(${r > 7 ? 3 : 1}px)` }} />;
      })}
    </>
  );
}

/* texto con volumen (extrusión) */
function Texto3D({ children, tam = 140, color = "#fff", lado = "#B8442C", prof = 10, estilo = {} }) {
  const capas = Array.from({ length: prof }, (_, k) => `0 ${(k + 1) * 1.6}px 0 ${lado}`).join(", ");
  return (
    <div style={{ fontFamily: "Sora", fontWeight: 800, fontSize: tam, lineHeight: 1, color, letterSpacing: "-0.03em", textShadow: `${capas}, 0 ${prof * 1.6 + 14}px 30px rgba(0,0,0,.45)`, WebkitTextStroke: `${Math.max(4, tam / 22)}px ${TINTA}`, paintOrder: "stroke fill", whiteSpace: "nowrap", ...estilo }}>
      {children}
    </div>
  );
}

/* destello blanco de impacto */
const Destello = ({ t, t0, d = 0.22, op = 0.85 }) => {
  const p = rampa(t, t0, d);
  if (p <= 0 || p >= 1) return null;
  return <AbsoluteFill style={{ background: "#fff", opacity: op * (1 - p) ** 2, mixBlendMode: "screen" }} />;
};

/* ═════════════════ objetos dibujados ═════════════════ */
function Audifonos({ x, y, w = 520, giro = 0, t = 0 }) {
  const gy = Math.cos(t * 1.6);                         /* giro aparente en Y */
  return (
    <div style={{ position: "absolute", left: x - w / 2, top: y - w * 0.5, width: w, height: w, transform: `rotate(${giro}deg) scaleX(${0.86 + 0.14 * gy})`, filter: "drop-shadow(0 40px 40px rgba(0,0,0,.45))" }}>
      <svg viewBox="0 0 200 200" width={w} height={w}>
        <defs>
          <linearGradient id="arco" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stopColor="#4D5BFF" /><stop offset="1" stopColor="#2231B8" /></linearGradient>
          <radialGradient id="copa" cx="35%" cy="30%" r="80%"><stop offset="0" stopColor="#7C8BFF" /><stop offset=".55" stopColor="#2747F5" /><stop offset="1" stopColor="#14207A" /></radialGradient>
          <radialGradient id="almo" cx="50%" cy="40%" r="70%"><stop offset="0" stopColor="#3A3F55" /><stop offset="1" stopColor="#15172A" /></radialGradient>
        </defs>
        <path d="M38 118 C38 40, 162 40, 162 118" fill="none" stroke={TINTA} strokeWidth="22" strokeLinecap="round" />
        <path d="M38 118 C38 40, 162 40, 162 118" fill="none" stroke="url(#arco)" strokeWidth="13" strokeLinecap="round" />
        <path d="M60 66 C80 48, 120 48, 140 66" fill="none" stroke="rgba(255,255,255,.55)" strokeWidth="4" strokeLinecap="round" />
        {[[22, 1], [146, -1]].map(([cx, s], i) => (
          <g key={i}>
            <rect x={cx} y="96" width="32" height="62" rx="15" fill="url(#almo)" stroke={TINTA} strokeWidth="5" />
            <rect x={cx + (s > 0 ? 14 : -10)} y="92" width="28" height="70" rx="14" fill="url(#copa)" stroke={TINTA} strokeWidth="5" />
            <ellipse cx={cx + (s > 0 ? 23 : 0)} cy="108" rx="6" ry="10" fill="rgba(255,255,255,.55)" />
          </g>
        ))}
      </svg>
    </div>
  );
}

/* etiqueta de precio colgando de un hilo (péndulo) */
function Etiqueta({ x, y, t, viejo = "$600.000", nuevo = null, golpe = 0, w = 470 }) {
  const ang = 6 * Math.sin(t * 2.2) * (1 - 0.6 * clamp01(golpe)) + 14 * pulso(golpe, 0, 0.5) * Math.sin(golpe * 18);
  const tacha = clamp01(golpe * 2.2);
  return (
    <div style={{ position: "absolute", left: x, top: y, transformOrigin: "50% 0", transform: `rotate(${ang}deg)` }}>
      <div style={{ position: "absolute", left: -2, top: -400, width: 4, height: 400, background: "rgba(255,255,255,.55)" }} />
      <div style={{ position: "absolute", left: -w / 2, top: 0, width: w, height: 250, background: `linear-gradient(160deg, #FFFDF5, #F3E5C4)`, border: `8px solid ${TINTA}`, borderRadius: "26px 26px 26px 26px", boxShadow: "0 30px 50px rgba(0,0,0,.45), inset 0 -10px 0 rgba(0,0,0,.08)" }}>
        <div style={{ position: "absolute", left: w / 2 - 22, top: 18, width: 36, height: 36, borderRadius: "50%", background: "#2B1F44", border: `6px solid ${TINTA}` }} />
        <div style={{ position: "absolute", left: 0, right: 0, top: 70, textAlign: "center", fontFamily: "Inter", fontWeight: 800, fontSize: 34, letterSpacing: 4, color: "#8A7F6A" }}>PRECIO</div>
        <div style={{ position: "absolute", left: 0, right: 0, top: 112, textAlign: "center", fontFamily: "Sora", fontWeight: 800, fontSize: 78, color: TINTA, letterSpacing: "-0.03em" }}>
          {viejo}
          <div style={{ position: "absolute", left: 40, top: 46, height: 14, width: (w - 80) * tacha, background: CORAL, borderRadius: 8, transform: "rotate(-6deg)", transformOrigin: "0 50%" }} />
        </div>
      </div>
      {nuevo && golpe > 0 && (() => {
        const e = rampa(golpe, 0, 0.25), cae = e < 1 ? 2.4 - 1.4 * sale(e) : 1 + 0.06 * pulso(golpe, 0.25, 0.35);
        return (
          <div style={{ position: "absolute", left: -w * 0.56, top: 210, width: w * 1.12, transform: `rotate(-7deg) scale(${cae})`, opacity: Math.min(1, e * 3), transformOrigin: "50% 50%" }}>
            <div style={{ background: `linear-gradient(170deg, #FF7A5C, ${CORAL} 60%, #C84B31)`, border: `9px solid ${TINTA}`, borderRadius: 26, padding: "10px 0 18px", textAlign: "center", boxShadow: "0 24px 0 rgba(0,0,0,.28), 0 40px 60px rgba(0,0,0,.4)" }}>
              <div style={{ fontFamily: "Inter", fontWeight: 800, fontSize: 34, letterSpacing: 4, color: "#FFE3D8" }}>LO QUE PAGÓ</div>
              <div style={{ fontFamily: "Sora", fontWeight: 800, fontSize: 116, lineHeight: 1, color: "#fff", letterSpacing: "-0.03em", textShadow: "0 6px 0 #9E3520" }}>{nuevo}</div>
            </div>
          </div>
        );
      })()}
    </div>
  );
}

/* datáfono: pantalla con las cuotas, botón que se oprime y recibo que sale */
function Datafono({ x, y, t, w = 330, pide = 0, toque = 0, listo = 0, recibo = 0 }) {
  const h = w * 1.55;
  const hund = pulso(toque, 0, 0.35) * 10;
  return (
    <div style={{ position: "absolute", left: x - w / 2, top: y - h / 2, width: w, height: h, filter: "drop-shadow(0 30px 30px rgba(0,0,0,.4))" }}>
      {/* recibo que sale por arriba */}
      <div style={{ position: "absolute", left: w * 0.14, width: w * 0.72, bottom: h - 18, height: 360 * recibo, background: "linear-gradient(#FFFFFF, #F1EDE4)", border: recibo > 0 ? `6px solid ${TINTA}` : "none", borderBottom: "none", overflow: "hidden", borderRadius: "6px 6px 0 0" }}>
        <div style={{ position: "absolute", left: 0, right: 0, top: 18, textAlign: "center", fontFamily: "Inter", fontWeight: 800, fontSize: 30, color: TINTA, lineHeight: 1.35 }}>
          AUDÍFONOS<br />$600.000<br /><span style={{ color: CORAL }}>12 CUOTAS</span>
          <div style={{ borderTop: "4px dashed #BDB5A6", margin: "10px 22px" }} />
          <span style={{ fontSize: 26, color: "#6B6356" }}>+ intereses</span>
        </div>
      </div>
      <div style={{ position: "absolute", inset: 0, background: "linear-gradient(165deg, #3C4160, #1E2136 70%)", border: `8px solid ${TINTA}`, borderRadius: 44, boxShadow: "inset 0 10px 0 rgba(255,255,255,.12)" }} />
      {/* pantalla */}
      <div style={{ position: "absolute", left: w * 0.1, top: w * 0.12, width: w * 0.8, height: w * 0.62, borderRadius: 20, border: `6px solid ${TINTA}`, background: listo > 0 ? `linear-gradient(160deg, #3FD08C, ${VERDE})` : "linear-gradient(160deg, #A9F0FF, #5CC8E8)", boxShadow: "0 0 50px rgba(120,230,255,.55)", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", overflow: "hidden" }}>
        <div style={{ position: "absolute", inset: 0, background: "linear-gradient(120deg, rgba(255,255,255,.45) 0%, transparent 40%)" }} />
        {listo > 0 ? (
          <div style={{ fontFamily: "Sora", fontWeight: 800, fontSize: 44, color: "#fff", textAlign: "center", lineHeight: 1.05, transform: `scale(${rebote(Math.min(1, listo))})` }}>12<br />CUOTAS ✓</div>
        ) : (
          <div style={{ fontFamily: "Sora", fontWeight: 800, fontSize: 36, color: "#0E3A4A", opacity: clamp01(pide * 3), textAlign: "center", lineHeight: 1.1 }}>¿CUÁNTAS<br />CUOTAS?</div>
        )}
      </div>
      {/* teclado */}
      {[["1", 0], ["12", 1]].map(([l, k]) => {
        const activo = k === 1 && toque > 0;
        return (
          <div key={l} style={{ position: "absolute", left: w * (0.1 + k * 0.42), top: w * 0.86 + (activo ? hund : 0), width: w * 0.38, height: w * 0.3, borderRadius: 20, border: `6px solid ${TINTA}`, background: activo ? CORAL : "#F4F1EA", boxShadow: activo ? `0 ${8 - hund * 0.8}px 0 #8E3421` : "0 8px 0 #A9A294", display: "flex", alignItems: "center", justifyContent: "center", fontFamily: "Sora", fontWeight: 800, fontSize: 58, color: activo ? "#fff" : TINTA }}>{l}</div>
        );
      })}
      {Array.from({ length: 6 }, (_, k) => (
        <div key={k} style={{ position: "absolute", left: w * (0.12 + (k % 3) * 0.27), top: w * 1.24 + Math.floor(k / 3) * w * 0.14, width: w * 0.22, height: w * 0.1, borderRadius: 12, background: "#585E80", border: `4px solid ${TINTA}` }} />
      ))}
      {/* onda del toque */}
      {toque > 0 && toque < 0.6 && (
        <div style={{ position: "absolute", left: w * 0.73 - 90 * (toque / 0.6) - 20, top: w * 1.01 - 90 * (toque / 0.6) - 20, width: 40 + 180 * (toque / 0.6), height: 40 + 180 * (toque / 0.6), borderRadius: "50%", border: `8px solid rgba(255,255,255,${0.9 - 1.4 * toque})` }} />
      )}
    </div>
  );
}

/* tarjeta de crédito con brillo que la recorre */
function TarjetaCredito({ x, y, w = 560, giro = 0, t = 0, brillo = 0 }) {
  const h = w * 0.63;
  return (
    <div style={{ position: "absolute", left: x - w / 2, top: y - h / 2, width: w, height: h, transform: `rotate(${giro}deg) perspective(1200px) rotateY(${8 * Math.sin(t * 1.3)}deg) rotateX(${5 * Math.cos(t)}deg)`, filter: "drop-shadow(0 40px 40px rgba(0,0,0,.5))" }}>
      <div style={{ position: "absolute", inset: 0, borderRadius: 36, border: `8px solid ${TINTA}`, background: "linear-gradient(135deg, #6E3BEA, #3A1E9A 55%, #1C0F55)", overflow: "hidden" }}>
        <div style={{ position: "absolute", left: -200 + 1100 * brillo, top: -60, width: 120, height: h + 120, background: "linear-gradient(90deg, transparent, rgba(255,255,255,.55), transparent)", transform: "rotate(18deg)" }} />
        <div style={{ position: "absolute", left: 46, top: 90, width: 92, height: 70, borderRadius: 14, background: "linear-gradient(135deg, #FFE08A, #D9A632)", border: `5px solid ${TINTA}` }} />
        <div style={{ position: "absolute", left: 46, bottom: 40, fontFamily: "Inter", fontWeight: 800, fontSize: 40, letterSpacing: 6, color: "rgba(255,255,255,.85)" }}>•••• 2834</div>
        <div style={{ position: "absolute", right: 40, top: 34, display: "flex" }}>
          <div style={{ width: 66, height: 66, borderRadius: "50%", background: "#FF5D5D", opacity: 0.9 }} />
          <div style={{ width: 66, height: 66, borderRadius: "50%", background: MANGO, opacity: 0.9, marginLeft: -26 }} />
        </div>
      </div>
    </div>
  );
}

/* calendario de pared que pasa hojas */
const MESES = ["ENE", "FEB", "MAR", "ABR", "MAY", "JUN", "JUL", "AGO", "SEP", "OCT", "NOV", "DIC"];
function Calendario({ x, y, k, frac, w = 380 }) {
  const h = w * 1.05;
  const hoja = (m, extra = {}) => (
    <div style={{ position: "absolute", inset: 0, background: "linear-gradient(#FFFFFF, #F2EEE6)", border: `8px solid ${TINTA}`, borderRadius: 24, overflow: "hidden", ...extra }}>
      <div style={{ height: h * 0.3, background: `linear-gradient(${CORAL}, #C9573D)`, borderBottom: `8px solid ${TINTA}`, display: "flex", alignItems: "center", justifyContent: "center", fontFamily: "Sora", fontWeight: 800, fontSize: 70, color: "#fff", letterSpacing: 2 }}>{MESES[m]}</div>
      <div style={{ textAlign: "center", fontFamily: "Sora", fontWeight: 800, fontSize: 64, color: TINTA, marginTop: 26 }}>Cuota</div>
      <div style={{ textAlign: "center", fontFamily: "Sora", fontWeight: 800, fontSize: 110, lineHeight: 1, color: CORAL }}>{m + 1}</div>
      <div style={{ textAlign: "center", fontFamily: "Inter", fontWeight: 700, fontSize: 36, color: "#8A7F6A", marginTop: 8 }}>de 12</div>
    </div>
  );
  const cur = Math.min(11, k), sig = Math.min(11, k + 1);
  return (
    <div style={{ position: "absolute", left: x - w / 2, top: y - h / 2, width: w, height: h, perspective: 1400, filter: "drop-shadow(0 30px 30px rgba(0,0,0,.45))" }}>
      {hoja(sig)}
      {k < 11 && hoja(cur, { transformOrigin: "50% 0", transform: `rotateX(${-100 * sale(frac)}deg)`, opacity: 1 - clamp01((frac - 0.75) * 4) })}
      {[0.28, 0.72].map((f) => <div key={f} style={{ position: "absolute", left: w * f - 14, top: -24, width: 28, height: 56, borderRadius: 14, background: "#C9D1E4", border: `6px solid ${TINTA}` }} />)}
    </div>
  );
}

/* ═════════════════ planos ═════════════════ */
const PLANOS = [
  { id: "gancho", desde: 0, entra: "corte" },
  { id: "tienda", desde: S(2) - 0.28, entra: "barrido" },
  { id: "meses", desde: S(4) - 0.25, entra: "zoom" },
  { id: "golpe", desde: S(5) - 0.22, entra: "barrido-izq" },
  { id: "pausa", desde: S(6) - 0.25, entra: "zoom" },
  { id: "cierre", desde: S(8) - 0.25, entra: "barrido" },
];

const H_GOLPE = W(1, "ochenta", 0.45) - 0.05;

function Gancho({ t }) {
  const cam = { s: 1.04 + 0.03 * t, dx: 10 * Math.sin(t * 0.7) };
  const g = Math.max(0, t - H_GOLPE);
  const golpe = t >= H_GOLPE ? g : 0;
  const temblor = t >= H_GOLPE ? 16 * Math.exp(-g * 7) : 0;
  const shock = t >= H_GOLPE + 0.1;
  const entra = sale(rampa(t, 0, 0.35));
  return (
    <AbsoluteFill style={{ background: "linear-gradient(170deg, #2A1F63 0%, #17123B 55%, #0C0A22 100%)", overflow: "hidden" }}>
      <AbsoluteFill style={{ transform: `translate(${cam.dx + temblor * Math.sin(t * 80)}px, ${temblor * Math.cos(t * 67)}px) scale(${cam.s})` }}>
        {/* cono de luz del foco */}
        <div style={{ position: "absolute", left: 140, top: -200, width: 800, height: 1700, background: "linear-gradient(rgba(255,230,170,.32), rgba(255,230,170,0) 85%)", clipPath: "polygon(38% 0, 62% 0, 100% 100%, 0 100%)", filter: "blur(18px)" }} />
        {/* piso */}
        <div style={{ position: "absolute", left: -100, right: -100, top: 1210, height: 900, background: "linear-gradient(#2E2468, #120E30)" }} />
        <div style={{ position: "absolute", left: 140, top: 1180, width: 800, height: 150, borderRadius: "50%", background: "radial-gradient(rgba(255,220,150,.35), transparent 70%)" }} />
        <Polvo t={t} />
        {/* halo del producto */}
        <div style={{ position: "absolute", left: 560 - 360, top: 940 - 360, width: 720, height: 720, borderRadius: "50%", background: "radial-gradient(rgba(111,134,255,.55), transparent 65%)", filter: "blur(10px)", opacity: 0.7 + 0.3 * Math.sin(t * 3) }} />
        <SombraPro x={560} y={1240} w={380} />
        <Audifonos x={560} y={960 - 16 * Math.sin(t * 2)} w={500} t={t} giro={-4 + 3 * Math.sin(t * 1.4)} />
        {/* Toby asoma desde abajo y se asusta */}
        <SombraPro x={220} y={1270} w={260} />
        <Mascota esp={TOBY} x={220} y={1270 + 260 * (1 - entra)} alto={500} t={t} cara={shock ? "triste" : "feliz"} ojos={shock ? 1.35 : 1} orejas={shock ? -7 : 2}
          salto={40 * pulso(t, H_GOLPE + 0.02, 0.4)} cab={shock ? -6 : 4 * Math.sin(t * 3)} bi={shock ? -50 : 0} bd={shock ? -50 : 0} />
      </AbsoluteFill>
      {/* etiqueta (fuera de la cámara, en primer plano) */}
      <div style={{ position: "absolute", left: 0, top: 0, transform: `translate(${-temblor * Math.sin(t * 90)}px, 0)` }}>
        <Etiqueta x={745} y={430} t={t} golpe={golpe} nuevo="$685.061" w={470} />
      </div>
      {/* gancho escrito: visible desde el cuadro 1 */}
      <div style={{ position: "absolute", left: 0, right: 0, top: 268, display: "flex", justifyContent: "flex-start", paddingLeft: 70, transform: `scale(${1.12 - 0.12 * entra})`, transformOrigin: "20% 50%" }}>
        <Texto3D tam={96} lado="#B88A12" color={MANGO}>¿POR QUÉ<br />PAGÓ MÁS?</Texto3D>
      </div>
      <Destello t={t} t0={H_GOLPE + 0.02} />
      <Acabado t={t} luz={[540, 700]} tono="rgba(140,150,255,.18)" vineta={0.6} />
    </AbsoluteFill>
  );
}

function Tienda({ t, t0 }) {
  const pide = rampa(t, W(2, "cuántas", 0.6) - 0.1, 0.3);
  const toque = Math.max(0, t - W(3, "doce", 0.4));
  const listo = rampa(t, W(3, "doce", 0.4) + 0.35, 0.3);
  const recibo = sale(rampa(t, W(3, "siente", 0.7) - 0.2, 0.9));
  const zoom = suave(rampa(t, S(3) - 0.3, 0.7));
  const s = lerp(1.0, 1.45, zoom), fx = lerp(540, 560, zoom), fy = lerp(960, 900, zoom);
  const drift = 14 * Math.sin((t - t0) * 0.8);
  const par = (k) => `translate(${(540 - fx) * s * k + drift * k}px, ${(960 - fy) * s * k}px) scale(${1 + (s - 1) * k})`;
  const globo = rampa(t, W(2, "preguntó", 0.5) - 0.1, 0.3) * (1 - rampa(t, S(3) + 0.2, 0.25));
  const toby = toque > 0 ? { cara: "feliz", bd: -70 + 10 * Math.sin(t * 10), cab: 6 } : { cara: "tranquila", cab: 3 * Math.sin(t * 2.5) };
  return (
    <AbsoluteFill style={{ background: "#F6C98E", overflow: "hidden" }}>
      {/* fondo: estantes desenfocados (paralaje lento) */}
      <AbsoluteFill style={{ transform: par(0.35), filter: "blur(6px)" }}>
        <AbsoluteFill style={{ background: "linear-gradient(#FFE7C2, #F4BE7E)" }} />
        {[0, 1, 2].map((r) => (
          <div key={r}>
            <div style={{ position: "absolute", left: -40, right: -40, top: 360 + r * 230, height: 24, background: "#A8663A", boxShadow: "0 12px 20px rgba(80,40,10,.35)" }} />
            {Array.from({ length: 9 }, (_, k) => (
              <div key={k} style={{ position: "absolute", left: -10 + k * 125, top: 360 + r * 230 - 120 - 40 * azar(k + r * 9), width: 90, height: 120 + 40 * azar(k + r * 9), borderRadius: 10, background: ["#2747F5", "#E76F51", "#2FA36B", "#F5B82E", "#7B4FD6"][(k + r * 2) % 5], border: `5px solid ${TINTA}` }} />
            ))}
          </div>
        ))}
      </AbsoluteFill>
      {/* letrero de neón */}
      <AbsoluteFill style={{ transform: par(0.55) }}>
        <div style={{ position: "absolute", left: 300, top: 250, padding: "10px 40px", borderRadius: 26, border: `6px solid ${TINTA}`, background: "#1D1640", fontFamily: "Sora", fontWeight: 800, fontSize: 70, color: "#FFF", textShadow: `0 0 18px #FF5DA2, 0 0 40px #FF5DA2`, boxShadow: "0 0 60px rgba(255,93,162,.5)", opacity: 0.9 + 0.1 * Math.sin(t * 23) * (azar(Math.floor(t * 8)) > 0.85 ? 1 : 0) }}>TECNO</div>
      </AbsoluteFill>
      {/* plano medio: Rufo detrás del mostrador */}
      <AbsoluteFill style={{ transform: par(0.8) }}>
        <Mascota esp={RUFO} x={800} y={1150} alto={560} t={t} semilla={2} espejo cara={pide > 0 && t < S(3) ? "feliz" : "tranquila"} cab={-4 + 3 * Math.sin(t * 2)} bi={globo > 0 ? -25 : 0} />
        {/* mostrador */}
        <div style={{ position: "absolute", left: -60, right: -60, top: 1050, height: 70, background: "linear-gradient(#D69A62, #B9794A)", borderTop: `8px solid ${TINTA}`, boxShadow: "0 18px 30px rgba(60,30,10,.35)" }} />
        <div style={{ position: "absolute", left: -60, right: -60, top: 1120, height: 900, background: "linear-gradient(#9C5E35, #6A3C20)" }} />
        <div style={{ position: "absolute", left: 0, right: 0, top: 1060, height: 10, background: "rgba(255,255,255,.35)" }} />
        <Datafono x={560} y={850} t={t} w={300} pide={pide} toque={toque} listo={listo} recibo={recibo} />
        {/* globo de Rufo */}
        {globo > 0 && (
          <div style={{ position: "absolute", left: 330, top: 420, transform: `scale(${rebote(Math.min(1, globo))})`, transformOrigin: "80% 100%", opacity: Math.min(1, globo * 3) }}>
            <div style={{ background: CREMA, border: `7px solid ${TINTA}`, borderRadius: 40, padding: "18px 34px", fontFamily: "Sora", fontWeight: 800, fontSize: 54, color: TINTA, whiteSpace: "nowrap", boxShadow: "0 14px 0 rgba(0,0,0,.18)" }}>¿A cuántas cuotas?</div>
            <div style={{ position: "absolute", right: 70, bottom: -34, width: 0, height: 0, borderLeft: "26px solid transparent", borderRight: "26px solid transparent", borderTop: `40px solid ${TINTA}` }} />
          </div>
        )}
      </AbsoluteFill>
      {/* primer plano: Toby, con sombra proyectada */}
      <AbsoluteFill style={{ transform: par(1.1) }}>
        <SombraPro x={250} y={1420} w={300} />
        <Mascota esp={TOBY} x={250} y={1420} alto={560} t={t} {...toby} salto={30 * pulso(t, W(3, "doce", 0.4), 0.35)} />
      </AbsoluteFill>
      <Acabado t={t} luz={[620, 420]} tono="rgba(255,226,170,.28)" vineta={0.45} />
    </AbsoluteFill>
  );
}

function Meses({ t, t0 }) {
  const a = W(4, "mes", 0.55) - 0.05, b = E(4) + 0.15;
  const prog = clamp01((t - a) / (b - a));
  const kf = prog * 11.999;
  const k = Math.floor(kf), frac = kf - k;
  const meses = t < a ? 0 : Math.min(12, k + 1);
  const total = 600000 + (85061 * meses) / 12;
  const lbl = rampa(t, W(4, "intereses", 0.3) - 0.1, 0.3);
  const triste = clamp01(prog * 1.4);
  const s = 1.0 + 0.04 * (t - t0);
  return (
    <AbsoluteFill style={{ background: "linear-gradient(170deg, #1A2550, #0E1433 70%)", overflow: "hidden" }}>
      <AbsoluteFill style={{ transform: `scale(${s})` }}>
        {/* ventana nocturna con luna (fondo desenfocado) */}
        <div style={{ position: "absolute", left: 880, top: 260, width: 120, height: 120, borderRadius: "50%", background: "#FFF3C4", boxShadow: "0 0 90px 20px rgba(255,243,196,.5)", filter: "blur(2px)" }} />
        <Polvo t={t} n={18} color="200,210,255" />
        <Calendario x={300} y={640} k={k} frac={t < a ? 0 : frac} w={380} />
        {/* columna: lo que pagas */}
        <div style={{ position: "absolute", left: 590, top: 420, width: 400 }}>
          <div style={{ fontFamily: "Inter", fontWeight: 800, fontSize: 34, letterSpacing: 3, color: "#AFC0FF", textAlign: "center" }}>LLEVA PAGANDO</div>
          <div style={{ fontFamily: "Sora", fontWeight: 800, fontSize: 74, color: "#fff", textAlign: "center", lineHeight: 1.1, transform: `scale(${1 + 0.08 * pulso(frac, 0, 0.3)})`, textShadow: "0 6px 0 rgba(0,0,0,.35)" }}>{fmt(total)}</div>
        </div>
        {/* barra apilada: precio + intereses */}
        <div style={{ position: "absolute", left: 650, top: 700, width: 280, height: 520, borderRadius: 26, border: `8px solid ${TINTA}`, background: "#26305E", overflow: "hidden", boxShadow: "0 30px 40px rgba(0,0,0,.45)" }}>
          <div style={{ position: "absolute", left: 0, right: 0, bottom: 0, height: 400, background: "linear-gradient(90deg, #4F69FF, #2747F5)" }}>
            <div style={{ position: "absolute", left: 0, right: 0, top: 150, textAlign: "center", fontFamily: "Sora", fontWeight: 800, fontSize: 50, color: "#fff" }}>$600.000</div>
          </div>
          <div style={{ position: "absolute", left: 0, right: 0, bottom: 400, height: 104 * (meses / 12), background: `linear-gradient(90deg, #FF8A6B, ${CORAL})`, borderTop: meses ? `6px solid ${TINTA}` : "none" }} />
        </div>
        <div style={{ position: "absolute", left: 640, top: 590, width: 300, textAlign: "center", opacity: lbl, transform: `translateY(${(1 - lbl) * 20}px)` }}>
          <span style={{ background: CORAL, color: "#fff", fontFamily: "Sora", fontWeight: 800, fontSize: 40, padding: "6px 20px", borderRadius: 14, border: `5px solid ${TINTA}` }}>+ intereses</span>
        </div>
        {/* monedas que saltan del calendario a la barra en cada mes */}
        {Array.from({ length: meses }, (_, m) => {
          const tm = a + (m / 12) * (b - a);
          const p = clamp01((t - tm) / 0.45);
          if (p >= 1) return null;
          const x = lerp(400, 790, p), y = lerp(560, 800, p) - 240 * Math.sin(Math.PI * p);
          return <div key={m} style={{ position: "absolute", left: x - 34, top: y - 34, width: 68, height: 68, borderRadius: "50%", background: "radial-gradient(circle at 35% 30%, #FFE79A, #E0A82A)", border: `6px solid ${TINTA}`, transform: `scaleX(${Math.cos(p * 12)})`, boxShadow: "0 10px 16px rgba(0,0,0,.35)" }} />;
        })}
        <SombraPro x={300} y={1330} w={280} op={0.4} />
        <Mascota esp={TOBY} x={300} y={1330} alto={470} t={t} cara={triste > 0.5 ? "triste" : "tranquila"} orejas={8 * triste} ojos={1 - 0.1 * triste} cab={8 * triste} />
      </AbsoluteFill>
      <Acabado t={t} luz={[300, 640]} tono="rgba(255,240,200,.16)" vineta={0.65} />
    </AbsoluteFill>
  );
}

function Golpe({ t, t0 }) {
  const hit = W(5, "ochenta", 0.6) - 0.06;
  const g = Math.max(0, t - hit);
  const caida = t < hit ? 0 : rampa(t, hit, 0.2);
  const esc = t < hit ? 0 : caida < 1 ? 2.6 - 1.6 * sale(caida) : 1 + 0.05 * Math.sin(g * 5) * Math.exp(-g);
  const temblor = t >= hit ? 22 * Math.exp(-g * 6) : 0;
  const tarjeta = sale(rampa(t, t0 + 0.05, 0.45));
  const chip = rampa(t, W(5, "tasa", 0.4) - 0.05, 0.3);
  const rayos = (t - t0) * 12;
  return (
    <AbsoluteFill style={{ background: t < hit ? "linear-gradient(170deg, #3B1E6E, #1B0F3D)" : "radial-gradient(circle at 50% 46%, #FF8E6E, #C9452B 60%, #6E1E12)", overflow: "hidden" }}>
      <AbsoluteFill style={{ transform: `translate(${temblor * Math.sin(t * 77)}px, ${temblor * Math.cos(t * 61)}px)` }}>
        {t >= hit && (
          <div style={{ position: "absolute", left: 540 - 1400, top: 880 - 1400, width: 2800, height: 2800, transform: `rotate(${rayos}deg)`, opacity: 0.22, background: "repeating-conic-gradient(#fff 0deg 8deg, transparent 8deg 22deg)", borderRadius: "50%" }} />
        )}
        {/* la tarjeta sube y gira; con el golpe, sale despedida hacia arriba */}
        <TarjetaCredito x={540} y={lerp(1300, 720, tarjeta) - 1500 * sale(rampa(t, hit, 0.45))} w={600} t={t} giro={-8 + 6 * (1 - tarjeta) - 30 * rampa(t, hit, 0.4)} brillo={rampa(t, t0 + 0.3, 0.9)} />
        {chip > 0 && t < hit + 0.15 && (
          <div style={{ position: "absolute", left: 540, top: 1030, transform: `translateX(-50%) scale(${rebote(Math.min(1, chip))})`, opacity: 1 - rampa(t, hit, 0.15) }}>
            <div style={{ background: CREMA, border: `7px solid ${TINTA}`, borderRadius: 28, padding: "12px 30px", textAlign: "center", whiteSpace: "nowrap", boxShadow: "0 12px 0 rgba(0,0,0,.3)" }}>
              <div style={{ fontFamily: "Inter", fontWeight: 800, fontSize: 32, color: "#6B6356", letterSpacing: 2 }}>TASA MÁXIMA · NOV. 2026</div>
              <div style={{ fontFamily: "Sora", fontWeight: 800, fontSize: 92, lineHeight: 1, color: CORAL }}>28,34 % <span style={{ fontSize: 46, color: TINTA }}>al año</span></div>
            </div>
          </div>
        )}
        {t >= hit && (
          <div style={{ position: "absolute", left: 0, right: 0, top: 560, display: "flex", flexDirection: "column", alignItems: "center", transform: `scale(${esc})`, transformOrigin: "50% 60%" }}>
            <div style={{ fontFamily: "Inter", fontWeight: 800, fontSize: 44, letterSpacing: 5, color: "#FFE3D8", marginBottom: 14 }}>PAGÓ DE MÁS</div>
            <Texto3D tam={190} lado="#7E2414" prof={14}>+$85.061</Texto3D>
            <div style={{ marginTop: 36, fontFamily: "Sora", fontWeight: 800, fontSize: 52, color: "#fff", opacity: rampa(t, hit + 0.45, 0.3), textShadow: "0 4px 0 rgba(0,0,0,.3)" }}>solo en intereses</div>
          </div>
        )}
        {/* monedas que explotan con el golpe */}
        {t >= hit && Array.from({ length: 16 }, (_, k) => {
          const ang = (k / 16) * Math.PI * 2 + azar(k);
          const v = 900 + 500 * azar(k + 4);
          const x = 540 + Math.cos(ang) * v * g, y = 880 + Math.sin(ang) * v * g + 1400 * g * g;
          if (g > 1.6) return null;
          return <div key={k} style={{ position: "absolute", left: x - 30, top: y - 30, width: 60, height: 60, borderRadius: "50%", background: "radial-gradient(circle at 35% 30%, #FFE79A, #E0A82A)", border: `5px solid ${TINTA}`, transform: `scaleX(${Math.cos(g * 14 + k)})` }} />;
        })}
        {/* Toby se cae de espaldas */}
        {t >= hit && (
          <>
            <SombraPro x={540} y={1300} w={220} op={0.45} />
            <Mascota esp={TOBY} x={540} y={1300} alto={330} t={t} cara="triste" ojos={1.4} orejas={-8} ladeo={-18 * sale(rampa(t, hit + 0.05, 0.3))} aplasta={0.12 * pulso(t, hit, 0.3)} bi={-80} bd={-80} />
          </>
        )}
      </AbsoluteFill>
      <Destello t={t} t0={hit} d={0.3} op={1} />
      <Acabado t={t} luz={[540, 880]} tono={t < hit ? "rgba(180,140,255,.18)" : "rgba(255,220,160,.3)"} vineta={0.6} />
    </AbsoluteFill>
  );
}

function Pausa({ t, t0 }) {
  const t6 = S(7) - 1.75;                                   /* fin de la pregunta */
  const cuenta = clamp01((t - E(6) - 0.05) / (S(7) - E(6) - 0.15));
  const num = t > E(6) && t < S(7) ? 3 - Math.min(2, Math.floor(cuenta * 3)) : null;
  const resp = rampa(t, W(7, "cuota", 0.3) - 0.1, 0.35);
  const ent = (d) => rebote(rampa(t, t0 + d, 0.4));
  const card = (lado, k) => {
    const gana = k === 0;
    const e = ent(0.1 + k * 0.12);
    const foco = gana ? 1 + 0.12 * sale(resp) : 1 - 0.12 * resp;
    const x = k === 0 ? 290 : 790;
    return (
      <div style={{ position: "absolute", left: x - 230, top: 520, width: 460, height: 560, transform: `rotate(${(k ? 5 : -5) * (1 - resp * 0.6)}deg) scale(${e * foco}) translateY(${4 * Math.sin(t * 2.5 + k)}px)`, opacity: gana ? 1 : 1 - 0.55 * resp, filter: !gana && resp > 0 ? `grayscale(${resp})` : "none" }}>
        <div style={{ position: "absolute", inset: 0, borderRadius: 40, border: `9px solid ${TINTA}`, background: gana ? `linear-gradient(160deg, #47C987, ${VERDE})` : `linear-gradient(160deg, #FF8E6E, ${CORAL})`, boxShadow: gana && resp > 0 ? `0 0 ${70 * resp}px rgba(80,255,160,.8), 0 26px 0 rgba(0,0,0,.3)` : "0 26px 0 rgba(0,0,0,.3)" }} />
        <div style={{ position: "absolute", left: 0, right: 0, top: 40, textAlign: "center" }}>
          <span style={{ display: "inline-block", width: 120, height: 120, lineHeight: "110px", borderRadius: "50%", background: CREMA, border: `7px solid ${TINTA}`, fontFamily: "Sora", fontWeight: 800, fontSize: 76, color: TINTA }}>{lado}</span>
        </div>
        <div style={{ position: "absolute", left: 0, right: 0, top: 210, textAlign: "center", fontFamily: "Sora", fontWeight: 800, fontSize: 150, lineHeight: 1, color: "#fff", textShadow: "0 8px 0 rgba(0,0,0,.25)" }}>{gana ? "1" : "12"}</div>
        <div style={{ position: "absolute", left: 0, right: 0, top: 370, textAlign: "center", fontFamily: "Sora", fontWeight: 800, fontSize: 64, color: "#fff" }}>{gana ? "CUOTA" : "CUOTAS"}</div>
        {resp > 0 && (
          <div style={{ position: "absolute", left: 0, right: 0, top: 470, textAlign: "center", opacity: resp, fontFamily: "Inter", fontWeight: 800, fontSize: 34, color: gana ? "#E9FFF2" : "#FFE3D8" }}>{gana ? "casi siempre sin intereses" : "con intereses"}</div>
        )}
        {!gana && resp > 0 && (
          <svg width="460" height="560" style={{ position: "absolute", inset: 0 }}>
            <path d={`M90 140 L${90 + 280 * clamp01(resp * 2)} ${140 + 280 * clamp01(resp * 2)}`} stroke={TINTA} strokeWidth="26" strokeLinecap="round" />
            <path d={`M370 140 L${370 - 280 * clamp01(resp * 2 - 1)} ${140 + 280 * clamp01(resp * 2 - 1)}`} stroke={TINTA} strokeWidth="26" strokeLinecap="round" />
          </svg>
        )}
      </div>
    );
  };
  const vs = ent(0.25) * (1 - resp);
  return (
    <AbsoluteFill style={{ background: "linear-gradient(170deg, #20183F, #0D0A22)", overflow: "hidden" }}>
      <div style={{ position: "absolute", left: 0, right: 0, top: 290, display: "flex", justifyContent: "center", transform: `scale(${ent(0) * (1 + 0.04 * Math.sin(t * 6))})` }}>
        <Texto3D tam={92} color={MANGO} lado="#B88A12">⏸ PAUSA</Texto3D>
      </div>
      <div style={{ position: "absolute", left: 0, right: 0, top: 410, textAlign: "center", fontFamily: "Sora", fontWeight: 800, fontSize: 56, color: "#fff", opacity: rampa(t, W(6, "qué", 0.3) - 0.1, 0.3) }}>¿Qué debió hacer Toby?</div>
      {card("A", 0)}
      {card("B", 1)}
      {vs > 0.02 && <div style={{ position: "absolute", left: 540 - 70, top: 740, width: 140, height: 140, borderRadius: "50%", background: TINTA, border: `7px solid ${CREMA}`, fontFamily: "Sora", fontWeight: 800, fontSize: 60, color: CREMA, display: "flex", alignItems: "center", justifyContent: "center", transform: `scale(${vs})` }}>VS</div>}
      {/* cuenta regresiva circular */}
      {num && (
        <div style={{ position: "absolute", left: 540 - 85, top: 1110, width: 170, height: 170 }}>
          <svg width="170" height="170" style={{ position: "absolute", inset: 0, transform: "rotate(-90deg)" }}>
            <circle cx="85" cy="85" r="70" stroke="rgba(255,255,255,.15)" strokeWidth="16" fill="none" />
            <circle cx="85" cy="85" r="70" stroke={MANGO} strokeWidth="16" fill="none" strokeDasharray={440} strokeDashoffset={440 * cuenta} strokeLinecap="round" />
          </svg>
          <div style={{ position: "absolute", inset: 0, display: "flex", alignItems: "center", justifyContent: "center", fontFamily: "Sora", fontWeight: 800, fontSize: 90, color: "#fff", transform: `scale(${1 + 0.25 * pulso((cuenta * 3) % 1, 0, 0.3)})` }}>{num}</div>
        </div>
      )}
      {/* chispas sobre la respuesta correcta */}
      {resp > 0 && Array.from({ length: 14 }, (_, k) => {
        const g = t - (W(7, "cuota", 0.3) - 0.1);
        const ang = (k / 14) * Math.PI * 2;
        const r = 120 + 520 * sale(clamp01(g / 0.9));
        if (g > 1.1) return null;
        return <div key={k} style={{ position: "absolute", left: 290 + Math.cos(ang) * r - 12, top: 800 + Math.sin(ang) * r - 12, width: 24, height: 24, background: k % 2 ? MANGO : "#fff", transform: `rotate(45deg) scale(${1 - g})`, borderRadius: 4 }} />;
      })}
      <Mascota esp={TOBY} x={870} y={1310} alto={200} espejo t={t} cara={resp > 0 ? "feliz" : "tranquila"} cab={resp > 0 ? 0 : 10 * Math.sin(t * 2)} salto={40 * pulso(t, W(7, "cuota", 0.3), 0.4)} bi={resp > 0 ? -60 : 0} />
      <Acabado t={t} luz={[540, 840]} tono="rgba(255,230,180,.18)" vineta={0.6} />
    </AbsoluteFill>
  );
}

function Cierre({ t, t0 }) {
  const vuela = rampa(t, W(8, "mándaselo", 0.2) + 0.1, 1.1);
  const logo = rampa(t, E(8) + 0.1, 0.45);
  const px = lerp(620, 1250, sale(vuela)), py = lerp(900, 380, vuela) - 160 * Math.sin(Math.PI * vuela);
  return (
    <AbsoluteFill style={{ background: "linear-gradient(170deg, #FFD9A0, #F7A86A 60%, #E98A55)", overflow: "hidden" }}>
      <div style={{ position: "absolute", left: 540 - 700, top: 900 - 700, width: 1400, height: 1400, borderRadius: "50%", background: "repeating-conic-gradient(rgba(255,255,255,.18) 0deg 10deg, transparent 10deg 24deg)", transform: `rotate(${t * 8}deg)` }} />
      <Polvo t={t} n={20} color="255,255,255" />
      <div style={{ position: "absolute", left: 0, right: 0, top: 290, display: "flex", justifyContent: "center", transform: `scale(${rebote(rampa(t, t0 + 0.1, 0.4))}) rotate(-3deg)`, opacity: 1 - logo }}>
        <Texto3D tam={112} color="#fff" lado="#B4542C">MÁNDASELO</Texto3D>
      </div>
      <div style={{ position: "absolute", left: 0, right: 0, top: 430, textAlign: "center", fontFamily: "Sora", fontWeight: 800, fontSize: 54, color: TINTA, opacity: rampa(t, W(8, "todo", 0.4), 0.3) * (1 - logo) }}>al que todo lo paga a 12 cuotas</div>
      <Logo p={logo} y={300} />
      {/* rastro y avión de papel */}
      {vuela > 0 && vuela < 1 && Array.from({ length: 8 }, (_, k) => {
        const q = Math.max(0, vuela - k * 0.03);
        const x = lerp(620, 1250, sale(q)), y = lerp(900, 380, q) - 160 * Math.sin(Math.PI * q);
        return <div key={k} style={{ position: "absolute", left: x - 8, top: y - 8, width: 16, height: 16, borderRadius: "50%", background: "#fff", opacity: 0.6 - k * 0.07 }} />;
      })}
      {vuela > 0 && vuela < 1 && (
        <svg width="140" height="140" viewBox="0 0 24 24" style={{ position: "absolute", left: px - 70, top: py - 70, transform: `rotate(${-20 - 20 * vuela}deg)`, filter: "drop-shadow(0 14px 10px rgba(0,0,0,.3))" }}>
          <path d="M2 11 L22 3 L15 21 L11 13 Z" fill="#fff" stroke={TINTA} strokeWidth="1.6" strokeLinejoin="round" />
          <path d="M11 13 L22 3" stroke={TINTA} strokeWidth="1.4" />
        </svg>
      )}
      {/* celular en la mano de Toby */}
      <SombraPro x={430} y={1290} w={320} op={0.3} />
      <Mascota esp={TOBY} x={430} y={1290} alto={540} t={t} cara="feliz" cab={6 * Math.sin(t * 3)} bd={-55 + 6 * Math.sin(t * 5)} salto={24 * pulso(t, W(8, "mándaselo", 0.2), 0.35)} />
      <div style={{ position: "absolute", left: 555, top: 850, width: 120, height: 210, borderRadius: 24, border: `7px solid ${TINTA}`, background: "linear-gradient(160deg, #3C4160, #1E2136)", transform: "rotate(14deg)", boxShadow: "0 18px 20px rgba(0,0,0,.3)" }}>
        <div style={{ position: "absolute", inset: 10, borderRadius: 14, background: "linear-gradient(160deg, #A9F0FF, #5CC8E8)" }} />
      </div>
      <Acabado t={t} luz={[540, 500]} tono="rgba(255,255,220,.25)" vineta={0.35} />
    </AbsoluteFill>
  );
}

function pinta(pl, t) {
  if (pl.id === "gancho") return <Gancho t={t} />;
  if (pl.id === "tienda") return <Tienda t={t} t0={pl.desde} />;
  if (pl.id === "meses") return <Meses t={t} t0={pl.desde} />;
  if (pl.id === "golpe") return <Golpe t={t} t0={pl.desde} />;
  if (pl.id === "pausa") return <Pausa t={t} t0={pl.desde} />;
  return <Cierre t={t} t0={pl.desde} />;
}

/* bucle: en los últimos 0,4 s vuelve el primer cuadro del gancho */
function Bucle() {
  const t = useCurrentFrame() / FPS;
  const p = clamp01((t - (T.DURACION_S - 0.4)) / 0.3);
  if (p <= 0) return null;
  return <AbsoluteFill style={{ opacity: p }}><Gancho t={0.36} /></AbsoluteFill>;
}

export function CuotasToby({ sinSonido = false, zonas = false, sinSubs = false }) {
  const sfx = [];
  const fx = (t, f, vol = 0.5) => sfx.push({ t: Math.max(0, t), f, vol });
  /* 1 · gancho */
  fx(0, "p-whoosh-corto", 0.35); fx(0.05, "p-golpe-texto", 0.5);
  fx(H_GOLPE - 0.45, "p-riser", 0.35); fx(H_GOLPE, "p-impacto", 0.75); fx(H_GOLPE + 0.05, "p-caja", 0.35);
  /* 2-3 · tienda */
  fx(PLANOS[1].desde - 0.05, "p-whoosh", 0.45);
  fx(W(2, "preguntó", 0.5) - 0.1, "p-pop", 0.45); fx(W(2, "cuántas", 0.6) - 0.1, "p-beep", 0.3);
  fx(W(3, "doce", 0.4), "p-beep", 0.45); fx(W(3, "doce", 0.4) + 0.35, "p-brillo", 0.35);
  fx(W(3, "siente", 0.7) - 0.2, "p-impresora", 0.5);
  /* 4 · meses */
  fx(PLANOS[2].desde - 0.05, "p-whoosh", 0.4); fx(W(4, "intereses", 0.3) - 0.1, "p-golpe-texto", 0.45);
  const a = W(4, "mes", 0.55) - 0.05, b = E(4) + 0.15;
  for (let m = 0; m < 12; m++) { fx(a + (m / 12) * (b - a), "p-pagina", 0.28); fx(a + (m / 12) * (b - a) + 0.38, "p-moneda", 0.22 + m * 0.012); }
  /* 5 · golpe */
  const hit = W(5, "ochenta", 0.6) - 0.06;
  fx(PLANOS[3].desde - 0.05, "p-whoosh-corto", 0.45); fx(W(5, "tasa", 0.4) - 0.05, "p-pop", 0.45);
  fx(hit - 1.3, "p-riser", 0.45); fx(hit, "p-impacto", 0.9); fx(hit + 0.05, "p-error", 0.25);
  /* 6-7 · pausa y respuesta */
  fx(PLANOS[4].desde - 0.05, "p-whoosh", 0.4); fx(E(6) - 0.2, "p-tension", 0.45);
  const c0 = E(6) + 0.05, c1 = S(7) - 0.1;
  for (let k = 0; k < 3; k++) fx(c0 + (k * (c1 - c0)) / 3, k % 2 ? "p-tac" : "p-tic", 0.55);
  fx(W(7, "cuota", 0.3) - 0.1, "p-brillo", 0.5); fx(W(7, "cuota", 0.3) - 0.08, "p-golpe-texto", 0.4);
  /* 8 · cierre */
  fx(PLANOS[5].desde - 0.05, "p-whoosh", 0.4); fx(W(8, "mándaselo", 0.2) + 0.1, "p-whoosh-corto", 0.45);
  fx(E(8) + 0.1, "p-pop", 0.5); fx(E(8) + 0.15, "p-brillo", 0.35);
  /* la música se calla en la pausa: el silencio también engancha */
  const silencio = [E(6) - 0.1, S(7) - 0.05];
  const encima = (t) => <Bucle />;
  return (
    <AbsoluteFill>
      <Reel T={T} planos={PLANOS} pinta={pinta} sfx={sfx} arte={ARTE_MARCA} musica={null} sinSonido={sinSonido} zonas={zonas} sinSubs={sinSubs} subY={1430} encima={encima} />
      {!sinSonido && <MusicaConPausa silencio={silencio} />}
    </AbsoluteFill>
  );
}

/* música propia con ducking bajo la voz y silencio en la pausa */
function MusicaConPausa({ silencio }) {
  const vol = (f) => {
    const t = f / FPS;
    let habla = 0;
    T.TRAMOS.forEach((tr) => { habla = Math.max(habla, Math.min(clamp01((t - tr.habla + 0.25) / 0.25), clamp01((tr.calla + 0.3 - t) / 0.3))); });
    const pausa = 1 - Math.min(clamp01((t - silencio[0]) / 0.15), clamp01((silencio[1] - t) / 0.1));
    return (0.5 - 0.32 * habla) * pausa * clamp01(t / 0.1) * clamp01((T.DURACION_S - t) / 0.8);
  };
  return <Audio src={staticFile("sfx/p-musica.wav")} volume={vol} />;
}
export { VOZ };
