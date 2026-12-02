/*
 * Estética «Cuaderno» de Planck (Nino, 2-dic-2026). La identidad de los Reels de planck.ed.
 *
 * La idea: todo pasa en el cuaderno cuadriculado de un universitario, de noche, bajo la
 * lámpara. Nada de fondos 3D brillantes ni degradados de stock (lo que hoy sale en serie
 * con IA): papel, grafito, resaltador y stickers. Hecho a mano, y se nota.
 *
 * Las siete reglas (lo que hace que un video «sea de Planck»):
 *  1. El mundo es la hoja: cuadrícula azul, margen rosado, espiral, sobre el escritorio
 *     con la lámpara. Profundidad real: mesa desenfocada, hoja, stickers que se levantan,
 *     objetos en primer plano.
 *  2. Las mascotas son stickers troquelados (borde blanco) y se mueven «a dos»: 12
 *     dibujos por segundo, como stop-motion. Lo hecho a mano se reconoce en un segundo.
 *  3. Todo dato se escribe a mano mientras la voz lo dice: un lápiz de verdad lo escribe,
 *     el resaltador lo marca. Los trazos «hierven» (tiemblan) como en la animación a mano.
 *  4. El cuadrito: en cada video una celda de la cuadrícula es azul Planck. Es el cuanto,
 *     la unidad mínima (Planck). Al cierre, el cuadrito vuela y completa el logo.
 *  5. Transiciones de papel: la hoja pasa, el post-it se pega, el sticker se despega.
 *  6. Subtítulos: la palabra que suena se resalta en amarillo, como con resaltador.
 *  7. Sonido: piano solo y papelería (lápiz, resaltador, hoja). Nunca bombos de tráiler.
 *
 * Paleta: papel #FBF7EC · cuadrícula #BFD4EA · margen #EE9BA3 · grafito #2E3038 ·
 * bolígrafo #2747F5 · el cuadrito #6F86FF · resaltador amarillo #FFE14D, rosa #FF8FB4,
 * verde #7EE0A0 · madera #3A2A20. Tipos: Caveat (lo escrito a mano), Sora 800 (subtítulos).
 */
import { AbsoluteFill, Audio, Img, Sequence, staticFile, useCurrentFrame } from "remotion";
import { ESTILO, usePrecarga, Mascota } from "./base.jsx";
import { trozosSub } from "./Reel.jsx";
import { FPS, clamp01, rampa, sale, suave, rebote, lerp } from "./tiempo.js";

export const PAPEL = "#FBF7EC", CUADRICULA = "#BFD4EA", MARGEN = "#EE9BA3", GRAFITO = "#2E3038";
export const BOLI = "#2747F5", CUADRITO = "#6F86FF", AMARILLO = "#FFE14D", ROSA = "#FF8FB4", VERDE_R = "#7EE0A0";
export const ROJO = "#D8453B", MADERA = "#3A2A20";
export const CELDA = 54;
export const azar = (k) => { const x = Math.sin(k * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };
/* «a dos»: el tiempo salta 12 veces por segundo (stop-motion) */
export const aDos = (t) => Math.floor(t * 12) / 12;
/* semilla del hervor: cambia 8 veces por segundo */
const hervor = (t) => `url(#hervor${Math.floor(t * 8) % 4})`;

/* filtros comunes: hervor de línea (4 semillas) y troquel blanco de sticker */
export const Filtros = () => (
  <svg width="0" height="0" style={{ position: "absolute" }}>
    <defs>
      {[0, 1, 2, 3].map((k) => (
        <filter key={k} id={`hervor${k}`} x="-10%" y="-10%" width="120%" height="120%">
          <feTurbulence type="fractalNoise" baseFrequency="0.035" numOctaves="2" seed={k * 13 + 4} />
          <feDisplacementMap in="SourceGraphic" scale="5" xChannelSelector="R" yChannelSelector="G" />
        </filter>
      ))}
      <filter id="troquel" x="-20%" y="-20%" width="140%" height="140%">
        <feMorphology in="SourceAlpha" operator="dilate" radius="11" result="ancho" />
        <feFlood floodColor="#FFFFFF" />
        <feComposite in2="ancho" operator="in" result="borde" />
        <feMerge><feMergeNode in="borde" /><feMergeNode in="SourceGraphic" /></feMerge>
      </filter>
      <filter id="fibra">
        <feTurbulence type="fractalNoise" baseFrequency="0.8" numOctaves="3" seed="7" />
        <feColorMatrix type="matrix" values="0 0 0 0 0.45  0 0 0 0 0.38  0 0 0 0 0.3  0 0 0 0.09 0" />
      </filter>
      <filter id="tintaSello">
        <feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="1" seed="3" result="r" />
        <feColorMatrix in="r" type="matrix" values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 -2.2 1.5" result="m" />
        <feComposite in="SourceGraphic" in2="m" operator="in" />
      </filter>
      <pattern id="rayado" width="14" height="14" patternUnits="userSpaceOnUse" patternTransform="rotate(-35)">
        <line x1="0" y1="7" x2="14" y2="7" stroke={BOLI} strokeWidth="3.2" strokeOpacity=".75" />
      </pattern>
    </defs>
  </svg>
);

/* ───────────── el escenario: escritorio, hoja cuadriculada, lámpara ───────────── */
export function Escritorio({ t }) {
  return (
    <div style={{ position: "absolute", left: -500, top: -500, width: 2080, height: 2920, background: `radial-gradient(1400px 1200px at 700px 700px, #5A4130, ${MADERA} 55%, #1E140E)` }}>
      <div style={{ position: "absolute", inset: 0, opacity: 0.35, background: "repeating-linear-gradient(94deg, rgba(0,0,0,.18) 0 3px, transparent 3px 41px, rgba(255,220,180,.06) 41px 44px, transparent 44px 97px)" }} />
    </div>
  );
}

export function Hoja({ celdaAzul = null, brillo = 0, x = 80, y = 70, w = 1120, h = 1820, giro = -1.2, children }) {
  const cols = Math.ceil(w / CELDA), filas = Math.ceil(h / CELDA);
  return (
    <div style={{ position: "absolute", left: x, top: y, width: w, height: h, transform: `rotate(${giro}deg)`, transformOrigin: "0 0" }}>
      {/* sombra de la hoja sobre la mesa */}
      <div style={{ position: "absolute", left: 18, top: 30, width: w, height: h, background: "rgba(10,5,2,.55)", filter: "blur(26px)", borderRadius: 8 }} />
      <div style={{ position: "absolute", inset: 0, background: PAPEL, borderRadius: "6px 0 0 6px", overflow: "hidden" }}>
        <svg width={w} height={h} style={{ position: "absolute", inset: 0 }}>
          <defs>
            <pattern id="cuad" width={CELDA} height={CELDA} patternUnits="userSpaceOnUse">
              <path d={`M${CELDA} 0 L0 0 0 ${CELDA}`} fill="none" stroke={CUADRICULA} strokeWidth="2" />
            </pattern>
          </defs>
          <rect width={w} height={h} fill="url(#cuad)" />
          <rect width={w} height={h} filter="url(#fibra)" />
          {/* margen */}
          <line x1={CELDA * 2.5} y1="0" x2={CELDA * 2.5} y2={h} stroke={MARGEN} strokeWidth="3" />
          {celdaAzul && (
            <rect x={celdaAzul[0] * CELDA + 2} y={celdaAzul[1] * CELDA + 2} width={CELDA - 3} height={CELDA - 3} fill={CUADRITO}
              style={{ filter: brillo ? `drop-shadow(0 0 ${14 * brillo}px rgba(111,134,255,.9))` : "none" }} />
          )}
        </svg>
        {/* curvatura del papel: la hoja se hunde hacia la espiral */}
        <div style={{ position: "absolute", inset: 0, background: "linear-gradient(90deg, rgba(60,40,20,.22), rgba(60,40,20,0) 9%, rgba(255,255,255,0) 70%, rgba(60,40,20,.08))" }} />
        {children}
      </div>
      {/* espiral */}
      {Array.from({ length: Math.floor(h / 78) }, (_, k) => (
        <div key={k} style={{ position: "absolute", left: -26, top: 40 + k * 78, width: 58, height: 30, borderRadius: 16, border: "7px solid #8E949E", borderLeftColor: "#C9CED6", borderTopColor: "#B4BAC3", boxShadow: "0 6px 6px rgba(0,0,0,.35)" }} />
      ))}
    </div>
  );
}

/* luz de lámpara, viñeta y grano: el acabado de todos los planos */
export function Luz({ t, foco = [330, 420], fuerza = 1, vineta = 0.62 }) {
  const f = Math.floor(t * 12) % 6;
  return (
    <AbsoluteFill style={{ pointerEvents: "none" }}>
      <AbsoluteFill style={{ background: `radial-gradient(1100px 1100px at ${foco[0]}px ${foco[1]}px, rgba(255,214,150,${0.22 * fuerza}), transparent 70%)`, mixBlendMode: "screen" }} />
      <AbsoluteFill style={{ background: `radial-gradient(1500px 1500px at ${foco[0]}px ${foco[1]}px, transparent 45%, rgba(20,10,4,${vineta * 0.7}) 100%)`, mixBlendMode: "multiply" }} />
      <AbsoluteFill style={{ background: `radial-gradient(120% 80% at 50% 45%, transparent 60%, rgba(12,6,2,${vineta}) 100%)` }} />
      <svg width="1080" height="1920" style={{ position: "absolute", inset: 0, opacity: 0.08, mixBlendMode: "overlay" }}>
        <filter id={`gr${f}`}><feTurbulence type="fractalNoise" baseFrequency="0.85" numOctaves="2" seed={f * 5 + 2} /><feColorMatrix type="saturate" values="0" /></filter>
        <rect width="1080" height="1920" filter={`url(#gr${f})`} />
      </svg>
    </AbsoluteFill>
  );
}

/* Cámara cenital con paralaje: la mesa se mueve menos que la hoja, el primer plano más. */
export function Plano({ t, cam = { s: 1, x: 540, y: 960 }, mesa, hoja, frente, luz = {} }) {
  const temblor = { x: 3 * Math.sin(t * 0.9) + 2 * Math.sin(t * 2.3), y: 3 * Math.cos(t * 0.7) };
  const capa = (k) => {
    const s = 1 + (cam.s - 1) * k;
    return `translate(${(540 - cam.x * s) + temblor.x * k}px, ${(960 - cam.y * s) + temblor.y * k}px) scale(${s})`;
  };
  return (
    <AbsoluteFill style={{ background: MADERA, overflow: "hidden" }}>
      <AbsoluteFill style={{ transformOrigin: "0 0", transform: capa(0.85), filter: "blur(1.5px)" }}>{mesa}</AbsoluteFill>
      <AbsoluteFill style={{ transformOrigin: "0 0", transform: capa(1) }}>{hoja}</AbsoluteFill>
      {frente && <AbsoluteFill style={{ transformOrigin: "0 0", transform: capa(1.25) }}>{frente}</AbsoluteFill>}
      <Luz t={t} {...luz} />
    </AbsoluteFill>
  );
}

/* ───────────── lápiz, escritura, resaltador, garabatos ───────────── */
export function Lapiz({ x, y, giro = 0, esc = 1, op = 1 }) {
  /* la punta está en (x, y) */
  return (
    <div style={{ position: "absolute", left: x, top: y, width: 0, height: 0, opacity: op, transform: `rotate(${giro}deg) scale(${esc})`, transformOrigin: "0 0", filter: "drop-shadow(18px 26px 10px rgba(20,10,0,.35))" }}>
      <svg width="140" height="560" viewBox="0 0 140 560" style={{ position: "absolute", left: -6, top: -550, transform: "rotate(32deg)", transformOrigin: "6px 550px", overflow: "visible" }}>
        <path d="M6 550 L-8 505 L20 505 Z" fill="#2A2A2E" />
        <path d="M-8 505 L-26 420 L38 420 L20 505 Z" fill="#E8C79A" />
        <path d="M-8 505 L-26 420 L-4 420 Z" fill="#CFA572" />
        <rect x="-26" y="40" width="64" height="380" fill="#2C3140" />
        <rect x="-26" y="40" width="20" height="380" fill="#3B4255" />
        <rect x="18" y="40" width="20" height="380" fill="#1E222D" />
        <rect x="-28" y="6" width="68" height="40" rx="4" fill="#B9BFCB" />
        <rect x="-28" y="16" width="68" height="6" fill="#8D93A1" /><rect x="-28" y="30" width="68" height="6" fill="#8D93A1" />
        <rect x="-26" y="-34" width="64" height="44" rx="12" fill="#F29BB0" />
      </svg>
    </div>
  );
}

/*
 * Texto escrito a mano mientras suena la voz. (x, y) = esquina superior izquierda.
 * p = cuánto va escrito (0-1). El lápiz sigue el borde de lo escrito.
 */
export function Escrito({ t, p, x, y, tam = 96, color = GRAFITO, giro = -1.5, conLapiz = true, peso = 700, children, centro = false, sombra = false }) {
  if (p <= 0) return null;
  const q = clamp01(p);
  const escribe = q > 0 && q < 1;
  const salta = Math.sin(t * 38) * 6 + Math.sin(t * 23) * 4;
  return (
    <div style={{ position: "absolute", left: x, top: y, transform: `${centro ? "translateX(-50%) " : ""}rotate(${giro}deg)`, transformOrigin: "0 50%" }}>
      <div style={{ position: "relative", display: "inline-block", whiteSpace: "nowrap" }}>
        <div style={{ fontFamily: "Caveat", fontWeight: peso, fontSize: tam, lineHeight: 1.05, color, mixBlendMode: "multiply", clipPath: `inset(-30% ${(1 - q) * 100}% -30% -5%)`, filter: hervor(t), textShadow: sombra ? "0 2px 0 rgba(0,0,0,.08)" : "none" }}>{children}</div>
        {conLapiz && escribe && <Lapiz x={`${q * 100}%`} y={tam * 0.78 + salta} giro={0} />}
      </div>
    </div>
  );
}

/* resaltador: banda irregular que crece de izquierda a derecha */
export function Resalta({ x, y, w, h = 70, p, color = AMARILLO, giro = -1.5, op = 0.78 }) {
  if (p <= 0) return null;
  const q = sale(clamp01(p));
  const ww = w * q;
  return (
    <svg width={w + 40} height={h + 30} style={{ position: "absolute", left: x - 20, top: y - 15, transform: `rotate(${giro}deg)`, mixBlendMode: "multiply", opacity: op, overflow: "visible" }}>
      <path d={`M20 ${18} Q${20 + ww * 0.5} ${10} ${20 + ww} ${16} L${20 + ww + 6} ${h + 10} Q${20 + ww * 0.5} ${h + 18} 22 ${h + 12} Q12 ${h * 0.55} 20 18 Z`} fill={color} />
    </svg>
  );
}

/* garabato: cualquier trazo que se dibuja (path con pathLength=1) y hierve */
export function Garabato({ t, d, p, color = GRAFITO, ancho = 7, x = 0, y = 0, w = 1080, h = 1920, op = 0.9 }) {
  if (p <= 0) return null;
  return (
    <svg width={w} height={h} style={{ position: "absolute", left: x, top: y, overflow: "visible", filter: hervor(t), mixBlendMode: "multiply", opacity: op }}>
      <path d={d} pathLength="1" fill="none" stroke={color} strokeWidth={ancho} strokeLinecap="round" strokeLinejoin="round" strokeDasharray="1 1" strokeDashoffset={1 - clamp01(p)} />
    </svg>
  );
}

/* círculo a mano alrededor de (cx, cy): da una vuelta y un poco más, como se hace con prisa */
export const circuloMano = (cx, cy, rx, ry) => {
  const pts = [];
  for (let k = 0; k <= 46; k++) {
    const a = -2.4 + (k / 40) * Math.PI * 2;
    const r = 1 + 0.06 * Math.sin(k * 0.9) + (k > 40 ? 0.08 : 0);
    pts.push(`${(cx + Math.cos(a) * rx * r).toFixed(1)} ${(cy + Math.sin(a) * ry * r).toFixed(1)}`);
  }
  return "M" + pts.join(" L");
};
/* flecha a mano de (x0,y0) a (x1,y1) con curva */
export const flechaMano = (x0, y0, x1, y1, curva = 60) => {
  const mx = (x0 + x1) / 2 - (y1 - y0) * curva / 300, my = (y0 + y1) / 2 + (x1 - x0) * curva / 300;
  const ang = Math.atan2(y1 - my, x1 - mx), L = 38;
  const a1 = ang + 2.6, a2 = ang - 2.6;
  return `M${x0} ${y0} Q${mx} ${my} ${x1} ${y1} M${x1 + Math.cos(a1) * L} ${y1 + Math.sin(a1) * L} L${x1} ${y1} L${x1 + Math.cos(a2) * L} ${y1 + Math.sin(a2) * L}`;
};

/* ───────────── stickers ───────────── */
/*
 * Mascota-sticker: troquel blanco, sombra que cambia cuando se levanta, se mueve a dos.
 * pega (0-1): el «slap» de entrada (cae grande, rota, se aplasta contra el papel).
 */
export function Sticker({ t, pega = 1, x, y, alto, levanta = 0, giro = -4, ...m }) {
  if (pega <= 0) return null;
  const tq = aDos(t);
  const e = clamp01(pega);
  const esc = e < 0.55 ? lerp(1.35, 0.96, e / 0.55) : 0.96 + 0.04 * sale((e - 0.55) / 0.45);
  const alza = levanta * 26 + (e < 0.55 ? 40 * (1 - e / 0.55) : 0);
  return (
    <div style={{ position: "absolute", left: 0, top: 0, width: 1080, height: 1920, opacity: Math.min(1, e * 5), transform: `translate(${x}px, ${y - alza}px) rotate(${giro + (1 - e) * 9}deg) scale(${esc}) translate(${-x}px, ${-y}px)`, transformOrigin: "0 0",
      filter: `url(#troquel) drop-shadow(${4 + alza * 0.4}px ${8 + alza * 0.9}px ${4 + alza * 0.4}px rgba(30,18,8,${0.32 - alza * 0.003}))` }}>
      <Mascota x={x} y={y} alto={alto} t={tq} {...m} />
    </div>
  );
}

/* sticker de cualquier contenido (globo de chat, recibo…) */
export function Pegado({ pega = 1, x, y, giro = -3, levanta = 0, troquel = true, children, sombra = 0.3 }) {
  if (pega <= 0) return null;
  const e = clamp01(pega);
  const esc = e < 0.55 ? lerp(1.3, 0.97, e / 0.55) : 0.97 + 0.03 * sale((e - 0.55) / 0.45);
  const alza = levanta * 24 + (e < 0.55 ? 36 * (1 - e / 0.55) : 0);
  return (
    <div style={{ position: "absolute", left: x, top: y - alza, transform: `translate(-50%, -50%) rotate(${giro + (1 - e) * 8}deg) scale(${esc})`, opacity: Math.min(1, e * 5),
      filter: `${troquel ? "url(#troquel) " : ""}drop-shadow(${4 + alza * 0.4}px ${8 + alza * 0.9}px ${5 + alza * 0.4}px rgba(30,18,8,${sombra}))` }}>
      {children}
    </div>
  );
}

/* post-it que se pega con un golpe */
export function PostIt({ pega, x, y, w = 600, giro = 3, color = "#FFE873", children }) {
  if (pega <= 0) return null;
  const e = clamp01(pega);
  const esc = e < 0.5 ? lerp(1.4, 0.98, e / 0.5) : 0.98 + 0.02 * sale((e - 0.5) / 0.5);
  return (
    <div style={{ position: "absolute", left: x - w / 2, top: y - w / 2, width: w, height: w, transform: `rotate(${giro + (1 - e) * 10}deg) scale(${esc})`, opacity: Math.min(1, e * 5) }}>
      <div style={{ position: "absolute", left: 14, right: 6, top: 30, bottom: -18, background: "rgba(30,18,8,.35)", filter: "blur(14px)", transform: "skewY(1.5deg)" }} />
      <div style={{ position: "absolute", inset: 0, background: `linear-gradient(175deg, ${color}, #F7D94E 85%, #EBC93C)`, clipPath: "polygon(0 0, 100% 0, 100% 92%, 90% 100%, 0 100%)" }}>
        <div style={{ position: "absolute", left: 0, right: 0, top: 0, height: 70, background: "linear-gradient(rgba(0,0,0,.07), transparent)" }} />
      </div>
      <div style={{ position: "absolute", right: 0, bottom: 0, width: w * 0.1, height: w * 0.08, background: "linear-gradient(135deg, #D9BE3A, #FFF2A8)", clipPath: "polygon(0 0, 100% 0, 0 100%)", boxShadow: "-4px -4px 8px rgba(0,0,0,.15)" }} />
      <div style={{ position: "absolute", inset: 0 }}>{children}</div>
    </div>
  );
}

/* cinta de enmascarar (washi) */
export const Cinta = ({ x, y, w = 200, giro = -8, color = "rgba(255,190,205,.75)" }) => (
  <div style={{ position: "absolute", left: x - w / 2, top: y - 24, width: w, height: 48, background: color, transform: `rotate(${giro}deg)`, clipPath: "polygon(2% 0, 98% 4%, 100% 50%, 97% 100%, 1% 96%, 3% 50%)", boxShadow: "0 2px 3px rgba(0,0,0,.12)", mixBlendMode: "multiply" }} />
);

/* sello de tinta: cae, golpea y deja la tinta irregular */
export function SelloTinta({ p, x, y, texto, color = ROJO, giro = -10, tam = 90 }) {
  if (p <= 0) return null;
  const e = clamp01(p);
  const esc = e < 0.35 ? lerp(1.8, 1, sale(e / 0.35)) : 1;
  return (
    <div style={{ position: "absolute", left: x, top: y, transform: `translate(-50%, -50%) rotate(${giro}deg) scale(${esc})`, opacity: e < 0.35 ? e / 0.35 * 0.4 : 0.88, mixBlendMode: "multiply" }}>
      <div style={{ filter: "url(#tintaSello)", fontFamily: "Sora", fontWeight: 800, fontSize: tam, letterSpacing: 6, color, border: `10px solid ${color}`, borderRadius: 18, padding: "2px 30px 8px", whiteSpace: "nowrap" }}>{texto}</div>
    </div>
  );
}

/* ───────────── subtítulos: la palabra que suena, resaltada ───────────── */
function Subtitulos({ t, subs, y }) {
  const s = subs.find((o) => t >= o.ini - 0.05 && t < o.hasta);
  if (!s) return null;
  const p = sale(rampa(t, s.ini - 0.05, 0.12));
  return (
    <div style={{ position: "absolute", left: 60, width: 880, top: y - 110, height: 220, display: "flex", alignItems: "center", justifyContent: "center" }}>
      <div style={{ textAlign: "center", fontFamily: "Sora", fontWeight: 800, fontSize: 78, lineHeight: 1.12, letterSpacing: "-0.01em", textWrap: "balance", transform: `translateY(${(1 - p) * 14}px)`, opacity: Math.min(1, p * 1.8) }}>
        {s.ws.map((w, i) => {
          const suena = t >= w.ini - 0.03 && t < w.fin + 0.08;
          const ya = t >= w.ini - 0.03;
          const r = clamp01((t - w.ini + 0.03) / 0.12);
          return (
            <span key={i} style={{ position: "relative", display: "inline-block", margin: "0 0.12em" }}>
              {ya && <span style={{ position: "absolute", left: "-0.08em", right: `${-0.08 + (1 - r) * 100}%`, top: "0.18em", bottom: "0.02em", background: AMARILLO, opacity: suena ? 0.95 : 0, borderRadius: "6px 14px 8px 12px", transform: "rotate(-1.5deg)" }} />}
              <span style={{ position: "relative", color: suena ? GRAFITO : "#fff", WebkitTextStroke: suena ? "0px" : `13px ${GRAFITO}`, paintOrder: "stroke fill", textShadow: suena ? "none" : "0 6px 0 rgba(20,14,10,.3)" }}>{w.w}</span>
            </span>
          );
        })}
      </div>
    </div>
  );
}

/* ───────────── transición: la hoja pasa ───────────── */
const T_HOJA = 0.5;
function Planos({ t, planos, pinta }) {
  let k = 0;
  planos.forEach((p, i) => { if (t >= p.desde) k = i; });
  const act = planos[k], ant = planos[k - 1];
  const dur = act.entra === "hoja" ? T_HOJA : act.entra === "desliza" ? 0.4 : 0.001;
  const p = ant ? clamp01((t - act.desde) / dur) : 1;
  if (p >= 1) return pinta(act, t);
  if (act.entra === "hoja") {
    const e = suave(p);
    return (
      <AbsoluteFill style={{ background: MADERA }}>
        {pinta(act, t)}
        <AbsoluteFill style={{ background: `linear-gradient(90deg, rgba(20,10,4,${0.55 * (1 - e)}), rgba(20,10,4,${0.15 * (1 - e)}) ${40 + 60 * e}%, transparent)` }} />
        <AbsoluteFill style={{ perspective: 2200, perspectiveOrigin: "0 50%" }}>
          <AbsoluteFill style={{ transformOrigin: "0 50%", transform: `rotateY(${-178 * e}deg)`, backfaceVisibility: "hidden" }}>
            {pinta(ant, t)}
            <AbsoluteFill style={{ background: `linear-gradient(90deg, rgba(255,255,255,0), rgba(20,10,4,${0.5 * e}))` }} />
          </AbsoluteFill>
        </AbsoluteFill>
      </AbsoluteFill>
    );
  }
  /* desliza: la cámara barre por la mesa hasta la otra parte de la hoja */
  const e = suave(p), d = act.entra === "desliza-arriba" ? 1 : 1;
  return (
    <AbsoluteFill style={{ background: MADERA }}>
      <AbsoluteFill style={{ transform: `translateY(${-e * 1920 * d}px)`, filter: `blur(${Math.sin(p * Math.PI) * 10}px)` }}>{pinta(ant, t)}</AbsoluteFill>
      <AbsoluteFill style={{ transform: `translateY(${(1 - e) * 1920 * d}px)`, filter: `blur(${Math.sin(p * Math.PI) * 10}px)` }}>{pinta(act, t)}</AbsoluteFill>
    </AbsoluteFill>
  );
}

/* Volumen de los efectos (Mateo, 2-dic: «bajarle un poquito a los efectos, que no molesten»).
   La voz y el piano mandan; la papelería acompaña por debajo. */
export const GANANCIA_SFX = { "c-hoja": 0.45, "c-sticker": 0.55, "c-sello": 0.6, "c-tacha": 0.6, "c-resalta": 0.6, "c-lapiz": 0.65, "c-firma": 0.9, "c-nota": 0.8, otros: 0.6 };

/* zonas seguras (solo para revisar) */
const Zonas = () => (
  <AbsoluteFill style={{ pointerEvents: "none" }}>
    <div style={{ position: "absolute", left: 0, right: 0, top: 0, height: 250, background: "rgba(255,0,80,.28)" }} />
    <div style={{ position: "absolute", left: 0, right: 0, top: 1500, bottom: 0, background: "rgba(255,0,80,.28)" }} />
    <div style={{ position: "absolute", left: 940, right: 0, top: 250, bottom: 420, background: "rgba(255,0,80,.18)" }} />
  </AbsoluteFill>
);

/*
 * Armazón de un Reel con la estética Cuaderno. `musica(t)` devuelve el volumen de la base de
 * piano en cada instante (para el ducking y los silencios); `firma` = segundo del sello sonoro.
 */
export function ReelCuaderno({ T, planos, pinta, sfx, arte = [], volMusica, sinSonido = false, zonas = false, sinSubs = false, subY = 1390, encima = null }) {
  usePrecarga(["planck/planck-logo-claro.svg", ...arte]);
  const t = useCurrentFrame() / FPS;
  const subs = trozosSub(T);
  return (
    <AbsoluteFill style={{ background: MADERA, overflow: "hidden" }}>
      <style>{ESTILO}</style>
      <Filtros />
      <Planos t={t} planos={planos} pinta={pinta} />
      {encima && encima(t)}
      {!sinSubs && <Subtitulos t={t} subs={subs} y={subY} />}
      {zonas && <Zonas />}
      {!sinSonido && T.TRAMOS.map((tr, i) => (
        <Sequence key={i} from={Math.round(tr.v * FPS)} durationInFrames={Math.max(1, Math.round(((tr.a1 - tr.a0) / T.RITMO) * FPS))}>
          <Audio src={staticFile(T.AUDIO)} trimBefore={Math.round(tr.a0 * FPS)} playbackRate={T.RITMO} />
        </Sequence>
      ))}
      {!sinSonido && volMusica && <Audio src={staticFile("sfx/c-piano.wav")} volume={(f) => volMusica(f / FPS)} />}
      {!sinSonido && sfx.map((s, i) => (
        <Sequence key={"fx" + i} from={Math.max(0, Math.round(s.t * FPS))}>
          <Audio src={staticFile(`sfx/${s.f}.wav`)} volume={s.vol * (GANANCIA_SFX[s.f] ?? GANANCIA_SFX.otros)} />
        </Sequence>
      ))}
    </AbsoluteFill>
  );
}

/* volumen de la música: baja cuando habla la voz, se calla en los silencios pedidos */
export function volumenPiano(T, { base = 0.55, baja = 0.3, silencios = [] } = {}) {
  return (t) => {
    let habla = 0;
    T.TRAMOS.forEach((tr) => { habla = Math.max(habla, Math.min(clamp01((t - tr.habla + 0.3) / 0.3), clamp01((tr.calla + 0.4 - t) / 0.4))); });
    let calla = 1;
    silencios.forEach(([a, b]) => { calla = Math.min(calla, 1 - Math.min(clamp01((t - a) / 0.2), clamp01((b - t) / 0.25))); });
    return (base - baja * habla) * calla * clamp01(t / 0.3) * clamp01((T.DURACION_S - t) / 1.2);
  };
}

/* El cierre de marca: el cuadrito azul vuela y completa el logo de planck, estampado en la hoja. */
export function FirmaPlanck({ p, desde = [540, 900], x = 540, y = 700, ancho = 560 }) {
  if (p <= 0) return null;
  const alto = (ancho * 94) / 348;
  /* el cuadrito del logo está en x≈321.9+4, y≈-71+75 del viewBox 348×94 */
  const cx = x - ancho / 2 + ((325.9 + 9) / 348) * ancho, cy = y + ((4 + 9) / 94) * alto;
  const vuela = sale(clamp01(p / 0.45));
  const qx = lerp(desde[0], cx, vuela), qy = lerp(desde[1], cy, vuela) - 220 * Math.sin(Math.PI * vuela);
  const lado = lerp(CELDA - 3, (18 / 348) * ancho, vuela);
  const tinta = clamp01((p - 0.42) / 0.12);
  const invita = clamp01((p - 0.6) / 0.25);
  return (
    <>
      <div style={{ position: "absolute", left: x - ancho / 2, top: y, width: ancho, height: alto, opacity: tinta * 0.92, transform: `scale(${1 + 0.08 * (1 - tinta)}) rotate(-2deg)`, mixBlendMode: "multiply",
        WebkitMaskImage: `url(${staticFile("planck/planck-logo-claro.svg")})`, WebkitMaskSize: "100% 100%", background: GRAFITO }} />
      <div style={{ position: "absolute", left: qx - lado / 2, top: qy - lado / 2, width: lado, height: lado, background: vuela >= 1 ? BOLI : CUADRITO, transform: `rotate(${(1 - vuela) * 200 - 2}deg)`, boxShadow: `0 0 ${24 * (1 - tinta)}px rgba(111,134,255,.9)` }} />
      {invita > 0 && (
        <div style={{ position: "absolute", left: x, top: y + alto + 26, transform: "translateX(-50%) rotate(-2deg)", opacity: invita, fontFamily: "Caveat", fontWeight: 700, fontSize: 58, color: GRAFITO, whiteSpace: "nowrap", mixBlendMode: "multiply" }}>
          AprendeFAE es de planck
        </div>
      )}
    </>
  );
}
export { rebote, rampa, sale, suave, clamp01, lerp, Img };
