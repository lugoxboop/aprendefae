/*
 * Estándar de video v3 (Mateo, 30-nov-2026): luz y profundidad, peso en el movimiento,
 * pausa que reta y final en bucle. Piezas comunes, todas por cuadro (sin estado):
 *   Luz ............ foco de luz cálido, viñeta y grano suave encima de todo
 *   EscenaV3 ....... escenario en capas con parallax (fondo lejano, medio, piso y primer plano)
 *   impactos() ..... temblor de cámara y destello para los golpes
 *   Reto ........... «¿A o B?» con cuenta regresiva de 3 s
 *   Cifra .......... número con volumen (extrusión) que puede contar hacia arriba
 * Los escenarios están dibujados aquí mismo (SVG), así cada capa se mueve por su cuenta.
 */
import { AbsoluteFill, random } from "remotion";
import { MUNDOS_GOB } from "./mundos-gobierno.jsx";
import { TINTA, CREMA, MANGO } from "./base.jsx";
import { clamp01, lerp, sale, rampa, rebote, pulso } from "./tiempo.js";

export const TEJA = "#C8643B", TEJA_OSC = "#9C4628", PISO = "#CDBFA8", MURO = "#EAD9BE", ROJO3 = "#E5484D", VERDE3 = "#2FA36B", AZUL3 = "#3B6FE0";

/* ── Luz, viñeta y grano ── */
export function Luz({ t, fx = 0.5, fy = 0.3, fuerza = 1, tension = 0 }) {
  const semilla = Math.floor(t * 30) % 97;
  const v = 0.55 + 0.25 * tension;
  return (
    <AbsoluteFill style={{ pointerEvents: "none" }}>
      <AbsoluteFill style={{ background: `radial-gradient(ellipse 70% 45% at ${fx * 100}% ${fy * 100}%, rgba(255,226,160,${0.22 * fuerza}) 0%, rgba(255,226,160,0) 70%)`, mixBlendMode: "screen" }} />
      <AbsoluteFill style={{ background: `radial-gradient(ellipse 85% 70% at 50% 45%, rgba(0,0,0,0) 55%, rgba(30,18,10,${v}) 100%)` }} />
      <svg width="1080" height="1920" style={{ position: "absolute", inset: 0, opacity: 0.09, mixBlendMode: "overlay" }}>
        <filter id={`g${semilla}`}><feTurbulence type="fractalNoise" baseFrequency="0.85" numOctaves="2" seed={semilla} stitchTiles="stitch" /><feColorMatrix type="saturate" values="0" /></filter>
        <rect width="1080" height="1920" filter={`url(#g${semilla})`} />
      </svg>
    </AbsoluteFill>
  );
}

/* ── Golpes: lista [{t, f}] → temblor (px) y destello (0..1) ── */
export function impactos(t, lista) {
  let temblor = 0, destello = 0;
  for (const g of lista) {
    const d = t - g.t;
    if (d >= 0 && d < 0.45) { temblor = Math.max(temblor, (g.f ?? 1) * 14 * Math.exp(-d * 9)); }
    if (d >= 0 && d < 0.25) destello = Math.max(destello, (g.f ?? 1) * 0.55 * (1 - d / 0.25));
  }
  return { temblor, destello, dx: temblor * Math.sin(t * 91), dy: temblor * Math.cos(t * 77) };
}
export const Destello = ({ p, color = "255,250,235" }) => p <= 0 ? null : <AbsoluteFill style={{ background: `rgba(${color},${p})`, pointerEvents: "none" }} />;

/* ── Escenarios en capas ── */
function Ventanal({ x, y, w, h }) {
  return (
    <g>
      <rect x={x} y={y} width={w} height={h} rx={10} fill="#BFE3F2" stroke={TINTA} strokeWidth={8} />
      {[1, 2].map((k) => <line key={k} x1={x + (w * k) / 3} y1={y} x2={x + (w * k) / 3} y2={y + h} stroke={TINTA} strokeWidth={6} />)}
      <line x1={x} y1={y + h / 2} x2={x + w} y2={y + h / 2} stroke={TINTA} strokeWidth={6} />
      <rect x={x + 8} y={y + 8} width={w * 0.25} height={h * 0.35} fill="#fff" opacity={0.4} />
    </g>
  );
}
/* teja curva vista de frente (pila) */
export function PilaTejas({ x, y, n = 6, w = 120, color = TEJA }) {
  return (
    <g>
      {Array.from({ length: n }, (_, k) => (
        <path key={k} d={`M ${x - w / 2} ${y - k * 22} q ${w / 2} -46 ${w} 0 l 0 16 q ${-w / 2} -46 ${-w} 0 z`} fill={k % 2 ? color : TEJA_OSC} stroke={TINTA} strokeWidth={5} />
      ))}
    </g>
  );
}
function Caja({ x, y, w, h, color = "#D9A86C", etiqueta }) {
  return (
    <g>
      <rect x={x} y={y} width={w} height={h} rx={6} fill={color} stroke={TINTA} strokeWidth={6} />
      <line x1={x + w / 2} y1={y} x2={x + w / 2} y2={y + h * 0.35} stroke={TINTA} strokeWidth={5} />
      {etiqueta && <text x={x + w / 2} y={y + h * 0.75} textAnchor="middle" fontFamily="Sora" fontWeight={800} fontSize={h * 0.32} fill={TINTA}>{etiqueta}</text>}
    </g>
  );
}

const CAPAS = {
  fabrica: {
    lejos: (t) => (
      <svg width="1300" height="2100" viewBox="0 0 1300 2100">
        <rect width="1300" height="2100" fill={MURO} />
        {Array.from({ length: 30 }, (_, r) => Array.from({ length: 9 }, (_, c) => (
          <rect key={r + "-" + c} x={c * 150 + (r % 2 ? 75 : 0) - 40} y={r * 70} width={142} height={62} fill="none" stroke="#D8C3A2" strokeWidth={4} />
        )))}
        <Ventanal x={120} y={180} w={420} h={360} />
        <Ventanal x={760} y={180} w={420} h={360} />
        {/* haces de luz */}
        <polygon points="160,540 520,540 760,1500 260,1500" fill="#FFF3C8" opacity={0.28 + 0.05 * Math.sin(t * 0.8)} />
        <polygon points="800,540 1160,540 1250,1500 760,1500" fill="#FFF3C8" opacity={0.22 + 0.05 * Math.sin(t * 0.7 + 1)} />
        <rect x="0" y="0" width="1300" height="70" fill="#8C7A66" />
      </svg>
    ),
    medio: (t) => (
      <svg width="1300" height="2100" viewBox="0 0 1300 2100">
        {/* estantería con tejas */}
        <g>
          <rect x="40" y="760" width="420" height="20" fill="#7A5638" stroke={TINTA} strokeWidth={5} />
          <rect x="40" y="980" width="420" height="20" fill="#7A5638" stroke={TINTA} strokeWidth={5} />
          <rect x="40" y="600" width="20" height="720" fill="#7A5638" stroke={TINTA} strokeWidth={5} />
          <rect x="440" y="600" width="20" height="720" fill="#7A5638" stroke={TINTA} strokeWidth={5} />
          <PilaTejas x={150} y={750} n={5} /><PilaTejas x={330} y={750} n={4} />
          <PilaTejas x={150} y={970} n={6} /><PilaTejas x={330} y={970} n={5} />
        </g>
        {/* máquina prensa */}
        <g transform={`translate(860 ${700})`}>
          <rect x="-160" y="0" width="320" height="560" rx="18" fill="#7FA7B8" stroke={TINTA} strokeWidth={8} />
          <rect x="-110" y="70" width="220" height="140" rx="10" fill="#2E3A40" stroke={TINTA} strokeWidth={6} />
          <circle cx={-60} cy={140} r={14} fill={Math.sin(t * 4) > 0 ? "#7CFF9A" : "#3E6B4B"} />
          <circle cx={0} cy={140} r={14} fill={MANGO} />
          <rect x="-130" y={300 + 30 * Math.max(0, Math.sin(t * 2.2))} width="260" height="60" fill="#B9C6CC" stroke={TINTA} strokeWidth={6} />
        </g>
        {/* banda transportadora */}
        <rect x="380" y="1250" width="760" height="40" rx="20" fill="#3A3F44" stroke={TINTA} strokeWidth={6} />
        {Array.from({ length: 6 }, (_, k) => <circle key={k} cx={420 + k * 140} cy={1300} r={22} fill="#6B7177" stroke={TINTA} strokeWidth={5} />)}
        {Array.from({ length: 4 }, (_, k) => {
          const x = 400 + (((t * 90 + k * 200) % 800));
          return <path key={k} d={`M ${x} 1250 q 50 -40 100 0 l 0 10 q -50 -40 -100 0 z`} fill={TEJA} stroke={TINTA} strokeWidth={5} />;
        })}
      </svg>
    ),
    piso: () => (
      <svg width="1300" height="700" viewBox="0 0 1300 700">
        <rect width="1300" height="700" fill={PISO} />
        {Array.from({ length: 9 }, (_, k) => <line key={k} x1={650 + (k - 4) * 120} y1={0} x2={650 + (k - 4) * 420} y2={700} stroke="#BBAA90" strokeWidth={4} />)}
        <rect x="0" y="0" width="1300" height="14" fill="#A89478" />
        <rect x="0" y="120" width="1300" height="26" fill="url(#raya)" />
        <defs><pattern id="raya" width="60" height="26" patternUnits="userSpaceOnUse"><rect width="60" height="26" fill={MANGO} /><polygon points="0,0 26,0 0,26" fill={TINTA} /><polygon points="30,26 56,0 60,0 60,26 56,26" fill={TINTA} /></pattern></defs>
      </svg>
    ),
    cerca: () => (
      <svg width="1300" height="2100" viewBox="0 0 1300 2100">
        <g opacity={0.95}><PilaTejas x={60} y={2010} n={7} w={220} /></g>
        <g><rect x="1150" y="1820" width="260" height="60" fill="#9A6B44" stroke={TINTA} strokeWidth={8} /><rect x="1150" y="1880" width="260" height="30" fill="#7A5638" stroke={TINTA} strokeWidth={6} /></g>
      </svg>
    ),
  },
  /* taller de carpintería: pared de tablas, tablero de herramientas, ventana con luz, lámpara colgante */
  taller: {
    lejos: (t) => (
      <svg width="1300" height="2100" viewBox="0 0 1300 2100">
        <rect width="1300" height="2100" fill="#E9CFA4" />
        {Array.from({ length: 11 }, (_, k) => <rect key={k} x={k * 120} y={0} width={116} height={2100} fill={k % 2 ? "#E3C595" : "#EBD3AA"} stroke="#CDAA78" strokeWidth={4} />)}
        <rect x="0" y="1460" width="1300" height="60" fill="#B98A57" stroke={TINTA} strokeWidth={6} />
        <g transform="translate(860 260)">
          <rect x="0" y="0" width="340" height="420" rx="12" fill="#BFE3F2" stroke={TINTA} strokeWidth={10} />
          <line x1="170" y1="0" x2="170" y2="420" stroke={TINTA} strokeWidth={8} />
          <line x1="0" y1="210" x2="340" y2="210" stroke={TINTA} strokeWidth={8} />
          <rect x="16" y="16" width="70" height="150" fill="#fff" opacity={0.45} />
          <polygon points="0,420 340,420 520,1240 -260,1240" fill="#FFF1C9" opacity={0.18 + 0.03 * Math.sin(t * 0.9)} />
        </g>
      </svg>
    ),
    medio: (t) => (
      <svg width="1300" height="2100" viewBox="0 0 1300 2100">
        <g transform={`translate(650 0) rotate(${2.5 * Math.sin(t * 1.1)} 0 0)`}>
          <line x1="0" y1="0" x2="0" y2="260" stroke={TINTA} strokeWidth={6} />
          <path d="M -90 330 Q 0 230 90 330 Z" fill="#3E4A52" stroke={TINTA} strokeWidth={7} />
          <circle cx="0" cy="330" r="22" fill="#FFF3C4" />
        </g>
        <g transform="translate(40 1330)">
          <rect x="0" y="0" width="420" height="40" rx="8" fill="#A8774A" stroke={TINTA} strokeWidth={7} />
          <rect x="30" y="40" width="28" height="270" fill="#8A5F3A" stroke={TINTA} strokeWidth={6} />
          <rect x="362" y="40" width="28" height="270" fill="#8A5F3A" stroke={TINTA} strokeWidth={6} />
          <rect x="60" y="-70" width="120" height="70" rx="6" fill="#D9A86C" stroke={TINTA} strokeWidth={6} />
          <rect x="200" y="-40" width="150" height="40" rx="6" fill="#CF9A5C" stroke={TINTA} strokeWidth={6} />
        </g>
      </svg>
    ),
    piso: () => (
      <svg width="1300" height="700" viewBox="0 0 1300 700">
        <rect width="1300" height="700" fill="#C79A66" />
        {Array.from({ length: 12 }, (_, k) => <line key={k} x1={0} y1={30 + k * k * 6} x2={1300} y2={30 + k * k * 6} stroke="#A97E4E" strokeWidth={4} />)}
        {Array.from({ length: 9 }, (_, k) => <line key={"v" + k} x1={650 + (k - 4) * 150} y1={0} x2={650 + (k - 4) * 420} y2={700} stroke="#B38755" strokeWidth={3} />)}
        <rect x="0" y="0" width="1300" height="14" fill="#8A5F3A" />
      </svg>
    ),
    cerca: () => (
      <svg width="1300" height="2100" viewBox="0 0 1300 2100">
        <g transform="translate(-40 1830)"><rect x="0" y="0" width="300" height="46" rx="8" fill="#A8774A" stroke={TINTA} strokeWidth={8} /><rect x="30" y="46" width="34" height="240" fill="#8A5F3A" stroke={TINTA} strokeWidth={7} /><rect x="230" y="46" width="34" height="240" fill="#8A5F3A" stroke={TINTA} strokeWidth={7} /></g>
        <g transform="translate(1140 1870)"><rect x="0" y="0" width="240" height="150" rx="12" fill={TEJA} stroke={TINTA} strokeWidth={8} /><rect x="70" y="-36" width="100" height="40" rx="14" fill="none" stroke={TINTA} strokeWidth={10} /></g>
      </svg>
    ),
  },
  bodega: {
    lejos: (t, letrero = "ATL") => (
      <svg width="1300" height="2100" viewBox="0 0 1300 2100">
        <rect width="1300" height="2100" fill="#DCE3E8" />
        {Array.from({ length: 14 }, (_, k) => <rect key={k} x={k * 100} y={0} width={50} height={2100} fill="#D2DADF" />)}
        <rect x="0" y="0" width="1300" height="90" fill="#5D6B75" />
        {[220, 650, 1080].map((x, k) => <g key={k}><rect x={x - 70} y={90} width={140} height={26} fill="#FFFBEA" stroke={TINTA} strokeWidth={5} /><polygon points={`${x - 70},116 ${x + 70},116 ${x + 200},900 ${x - 200},900`} fill="#FFF6D0" opacity={0.25 + 0.04 * Math.sin(t + k)} /></g>)}
        {letrero !== null && <><rect x="540" y="300" width="220" height="90" rx="10" fill={VERDE3} stroke={TINTA} strokeWidth={6} />
        <text x="650" y="362" textAnchor="middle" fontFamily="Sora" fontWeight={800} fontSize={48} fill="#fff">{letrero}</text></>}
      </svg>
    ),
    medio: (t, icono = "☕") => (
      <svg width="1300" height="2100" viewBox="0 0 1300 2100">
        {[0, 1].map((s) => {
          const x0 = s ? 760 : 40;
          return (
            <g key={s}>
              {[620, 900, 1180].map((y) => <rect key={y} x={x0} y={y} width={480} height={22} fill="#E07A2E" stroke={TINTA} strokeWidth={5} />)}
              <rect x={x0} y={520} width={24} height={800} fill="#2F5DA8" stroke={TINTA} strokeWidth={5} />
              <rect x={x0 + 456} y={520} width={24} height={800} fill="#2F5DA8" stroke={TINTA} strokeWidth={5} />
              {[620, 900, 1180].map((y, r) => Array.from({ length: 3 }, (_, c) => <Caja key={y + "-" + c} x={x0 + 40 + c * 140} y={y - 120 - (c + r + s) % 2 * 0} w={124} h={120} etiqueta={icono} color={(c + r + s) % 2 ? "#D9A86C" : "#CF9A5C"} />))}
            </g>
          );
        })}
      </svg>
    ),
    piso: () => (
      <svg width="1300" height="700" viewBox="0 0 1300 700">
        <rect width="1300" height="700" fill="#B9C0C4" />
        {Array.from({ length: 9 }, (_, k) => <line key={k} x1={650 + (k - 4) * 120} y1={0} x2={650 + (k - 4) * 420} y2={700} stroke="#A8B0B5" strokeWidth={4} />)}
        <rect x="0" y="100" width="1300" height="22" fill={MANGO} />
      </svg>
    ),
    cerca: (t, icono = "☕") => (
      <svg width="1300" height="2100" viewBox="0 0 1300 2100">
        <Caja x={-60} y={1800} w={240} h={200} etiqueta={icono} />
        <Caja x={1140} y={1840} w={220} h={180} etiqueta={icono} color="#CF9A5C" />
      </svg>
    ),
  },
  ...MUNDOS_GOB,
};

/*
 * Escena con capas. cam = {s, x, y}; cada capa se corre según su profundidad (f):
 * lejos 0.35, medio 0.7, piso y personajes 1, cerca 1.35. dx, dy = temblor.
 */
export function EscenaV3({ cam, mundo = "fabrica", t, children, dx = 0, dy = 0, sinCerca = false, desenfoque = 0, letrero, icono }) {
  const C = CAPAS[mundo];
  /* cámara que respira: deriva lenta y continua para que ningún plano quede quieto (v3: nada estático > 2 s) */
  cam = { s: cam.s * (1 + 0.012 * Math.sin(t * 0.55)), x: cam.x + 14 * Math.sin(t * 0.8), y: cam.y + 9 * Math.sin(t * 0.63 + 1) };
  const capa = (f, contenido, extra = {}) => {
    const s = 1 + (cam.s - 1) * f;
    const tx = 540 - (540 + (cam.x - 540) * f) * s + dx * f;
    const ty = 960 - (960 + (cam.y - 968) * f) * s + dy * f;
    return <div style={{ position: "absolute", left: -110, top: -90, width: 1300, height: 2100, transformOrigin: "0 0", transform: `translate(${tx}px, ${ty}px) scale(${s})`, ...extra }}>{contenido}</div>;
  };
  return (
    <AbsoluteFill style={{ background: TINTA, overflow: "hidden" }}>
      {capa(0.35, C.lejos(t, letrero), { filter: `blur(${2 + desenfoque}px)` })}
      {capa(0.7, C.medio(t, icono), { filter: `blur(${1 + desenfoque * 0.7}px)` })}
      {capa(1, <div style={{ position: "absolute", left: 0, top: 1490, width: 1300, height: 700 }}>{C.piso(t)}</div>)}
      {capa(1, <div style={{ position: "absolute", left: 110, top: 90, width: 1080, height: 1935 }}>{children}</div>)}
      {!sinCerca && capa(1.35, C.cerca(t, icono), { filter: "blur(5px)" })}
    </AbsoluteFill>
  );
}

/* ── Cifra con volumen: extrusión de 10 capas; cuenta = valor animado ── */
export function Cifra({ x, y, txt, p = 1, tam = 150, color = MANGO, giro = 0, borde = TINTA }) {
  if (p <= 0) return null;
  const capas = Array.from({ length: 9 }, (_, k) => `${k + 1}px ${k + 1}px 0 ${borde}`).join(", ");
  return (
    <div style={{ position: "absolute", left: x, top: y, transform: `translate(-50%, -50%) scale(${rebote(Math.min(1, p))}) rotate(${giro}deg)`, fontFamily: "Sora", fontWeight: 800, fontSize: tam, lineHeight: 1, color, whiteSpace: "nowrap", WebkitTextStroke: `${Math.max(4, Math.round(tam / 26))}px ${borde}`, paintOrder: "stroke fill", textShadow: capas + `, 14px 22px 18px rgba(30,18,10,.35)`, opacity: Math.min(1, p * 3) }}>{txt}</div>
  );
}
export const cuenta = (t, t0, d, desde, hasta) => Math.round(lerp(desde, hasta, sale(rampa(t, t0, d))));
export const miles = (n, dec = 0) => {
  const s = Number(n).toFixed(dec).split(".");
  return s[0].replace(/\B(?=(\d{3})+(?!\d))/g, ".") + (s[1] ? "," + s[1] : "");
};

/*
 * ── Reto «¿A o B?» con cuenta regresiva ──
 * t0 = cuando termina la pregunta; dura 3 s (3, 2, 1) y en t0+3 se revela (gana = "a" | "b").
 */
export const RETO_S = 3;
export function Reto({ t, t0, a, b, gana, y = 520, pregunta }) {
  const pin = rampa(t, t0 - 0.9, 0.35);
  if (pin <= 0) return null;
  const fin = t0 + RETO_S;
  const rev = rampa(t, fin, 0.3);
  const sale_ = rampa(t, fin + 2.6, 0.4);
  if (sale_ >= 1) return null;
  const n = Math.max(1, Math.ceil(fin - t));
  const enCuenta = t >= t0 && t < fin;
  const fr = enCuenta ? (fin - t) % 1 : 0;
  const tarj = (txt, letra, k) => {
    const g = gana === letra;
    const ninguna = gana !== "a" && gana !== "b";
    const e = rebote(rampa(t, t0 - 0.9 + k * 0.12, 0.35));
    const latido = enCuenta ? 1 + 0.03 * Math.sin((t - t0) * 12 + k * 3) : 1;
    const esc = rev > 0 ? (ninguna ? 1 - 0.06 * rev : g ? 1 + 0.12 * rev : 1 - 0.12 * rev) : latido;
    return (
      <div style={{ width: 440, transform: `scale(${e * esc}) rotate(${k ? 2 : -2}deg)`, opacity: rev > 0 && !g && !ninguna ? 1 - 0.55 * rev : 1, filter: rev > 0 && !g && !ninguna ? `grayscale(${rev})` : "none" }}>
        <div style={{ background: rev > 0 && g ? "#DDF5E6" : CREMA, border: `8px solid ${rev > 0 && g ? VERDE3 : TINTA}`, borderRadius: 30, padding: "18px 20px 22px", boxShadow: "0 12px 0 rgba(30,18,10,.3)", textAlign: "center" }}>
          <div style={{ fontFamily: "Sora", fontWeight: 800, fontSize: 64, color: k ? AZUL3 : TEJA, lineHeight: 1 }}>{letra.toUpperCase()}</div>
          <div style={{ fontFamily: "Sora", fontWeight: 800, fontSize: 46, color: TINTA, lineHeight: 1.12, marginTop: 6 }}>{txt}</div>
        </div>
        {rev > 0 && g && <div style={{ position: "absolute", right: -10, top: -30, fontSize: 90, transform: `scale(${rebote(rev)})` }}>✅</div>}
      </div>
    );
  };
  return (
    <div style={{ position: "absolute", left: 0, right: 0, top: y, display: "flex", flexDirection: "column", alignItems: "center", opacity: 1 - sale_, transform: `translateY(${-40 * sale_}px)` }}>
      {pregunta && <div style={{ fontFamily: "Sora", fontWeight: 800, fontSize: 52, color: "#fff", background: "rgba(30,18,10,.85)", borderRadius: 22, padding: "8px 26px 12px", marginBottom: 26, transform: `scale(${rebote(pin)})` }}>{pregunta}</div>}
      <div style={{ display: "flex", gap: 40, alignItems: "stretch", position: "relative" }}>
        {tarj(a, "a", 0)}{tarj(b, "b", 1)}
        {rev > 0 && gana !== "a" && gana !== "b" && gana && (
          <div style={{ position: "absolute", left: "50%", top: "50%", transform: `translate(-50%, -50%) rotate(-6deg) scale(${rebote(rev)})`, whiteSpace: "nowrap", fontFamily: "Sora", fontWeight: 800, fontSize: 58, color: "#fff", background: VERDE3, border: `8px solid ${TINTA}`, borderRadius: 24, padding: "8px 28px 12px", boxShadow: "0 12px 0 rgba(30,18,10,.3)" }}>{gana}</div>
        )}
      </div>
      <div style={{ marginTop: 34, width: 190, height: 190, position: "relative", opacity: t < fin + 0.2 ? Math.min(1, pin) : 1 - rev, transform: `scale(${enCuenta ? 1 + 0.18 * Math.pow(fr, 6) : 1})` }}>
        <svg width="190" height="190" style={{ position: "absolute", inset: 0 }}>
          <circle cx="95" cy="95" r="80" fill={TINTA} stroke="#fff" strokeWidth="8" />
          <circle cx="95" cy="95" r="80" fill="none" stroke={MANGO} strokeWidth="14" strokeDasharray={2 * Math.PI * 80} strokeDashoffset={2 * Math.PI * 80 * clamp01((t - t0) / RETO_S)} transform="rotate(-90 95 95)" strokeLinecap="round" />
        </svg>
        <div style={{ position: "absolute", inset: 0, display: "flex", alignItems: "center", justifyContent: "center", fontFamily: "Sora", fontWeight: 800, fontSize: 110, color: "#fff" }}>{t < t0 ? "?" : n}</div>
      </div>
    </div>
  );
}

/* tic de la cuenta regresiva: tres efectos y el golpe de la revelación */
export function sfxReto(fx, t0) {
  fx(t0 - 0.9, "whoosh", 0.35);
  [0, 1, 2].forEach((k) => fx(t0 + k, "toc", 0.4));
  fx(t0 + RETO_S, "ding-doble", 0.45);
}

/* ── Etiqueta flotante con flecha a un punto (para nombrar algo dentro de la escena) ── */
export function Rotulo({ x, y, txt, p, fondo = CREMA, color = TINTA, tam = 46, giro = 0 }) {
  if (p <= 0) return null;
  return (
    <div style={{ position: "absolute", left: x, top: y, transform: `translate(-50%, -50%) scale(${rebote(Math.min(1, p))}) rotate(${giro}deg)`, opacity: Math.min(1, p * 3), whiteSpace: "nowrap", fontFamily: "Sora", fontWeight: 800, fontSize: tam, color, background: fondo, border: `6px solid ${TINTA}`, borderRadius: 20, padding: "6px 22px 10px", boxShadow: "0 8px 0 rgba(30,18,10,.28)" }}>{txt}</div>
  );
}

export { random, pulso };
