/*
 * Plantilla «Explica» (Nino, 29-nov): Reels cortos de 20 a 30 s que enseñan UNA idea.
 * Mateo pidió de 3 a 5 Reels diarios con temas diversos: derecho, economía, contabilidad,
 * finanzas, administración e historias de empresas. Cada pieza nueva es solo datos:
 *   guion.txt   una frase por línea (= una escena)
 *   escenas.json  { serie, host, escenas: [{ tipo, ... }] }, una entrada por frase
 * y esta plantilla la anima. Tipos de escena: gancho, tarjeta, vs, lista, numero, linea,
 * curva, ecuacion, cierre. Los iconos van dibujados aquí (sin emojis: el runner no trae
 * fuente de emoji).
 */
import { AbsoluteFill } from "remotion";
import { Mascota, Sombra, TINTA, CREMA, MANGO, AZUL } from "./base.jsx";
import { Reel } from "./Reel.jsx";
import { crearTiempo, clamp01, sale, rampa, rebote, pulso, suave } from "./tiempo.js";
import { Logo, Invita, CORAL, VERDE, ARTE_MARCA } from "./marca.jsx";

/* Series: nombre en la etiqueta de arriba, color de fondo y de acento. */
export const SERIES = {
  derecho: { nombre: "DERECHO EN 30 SEGUNDOS", fondo: "#2747F5", tinte: "#1B33B8", acento: MANGO },
  economia: { nombre: "ECONOMÍA SIN DRAMA", fondo: "#E76F51", tinte: "#C4553A", acento: "#FFE14D" },
  empresas: { nombre: "ASÍ EMPEZARON", fondo: "#1D3557", tinte: "#12233B", acento: MANGO },
  contabilidad: { nombre: "CONTABILIDAD DE LA VIDA REAL", fondo: "#2FA36B", tinte: "#21804F", acento: "#FFE14D" },
  finanzas: { nombre: "FINANZAS DEL MUNDO", fondo: "#7B4FD6", tinte: "#5E37B0", acento: MANGO },
  heroes: { nombre: "¿Y SI FUERA SUPERHÉROE?", fondo: "#D62839", tinte: "#A81D2C", acento: "#FFE14D" },
  anime: { nombre: "¿Y SI FUERA ANIME?", fondo: "#E8467C", tinte: "#C23262", acento: "#FFE14D" },
  tops: { nombre: "TOP Y TIER LIST", fondo: "#0F8B8D", tinte: "#0A6869", acento: "#FFE14D" },
  administracion: { nombre: "ADMINISTRA COMO PRO", fondo: "#F5B82E", tinte: "#D99A12", acento: "#1D3557", oscuro: true },
};

/* ---------- iconos dibujados (trazo de tinta, rellenos planos) ---------- */
const st = { stroke: TINTA, strokeWidth: 7, strokeLinejoin: "round", strokeLinecap: "round" };
const ICONOS = {
  balanza: (c) => (<g {...st}><path d="M60 18 V100" fill="none" /><path d="M24 34 H96" fill="none" /><path d="M24 34 L8 70 H40 Z" fill={c} /><path d="M96 34 L80 70 H112 Z" fill={c} /><path d="M38 104 H82" fill="none" /><circle cx="60" cy="18" r="7" fill={MANGO} /></g>),
  auto: (c) => (<g {...st}><path d="M10 74 V56 L28 50 L42 30 H80 L96 50 L110 56 V74 Z" fill={c} /><path d="M46 36 H62 V50 H38 Z M68 36 H78 L88 50 H68 Z" fill={CREMA} /><circle cx="34" cy="78" r="12" fill={CREMA} /><circle cx="88" cy="78" r="12" fill={CREMA} /></g>),
  fabrica: (c) => (<g {...st}><path d="M10 100 V52 L36 66 V52 L62 66 V52 L88 66 V26 H104 V100 Z" fill={c} /><path d="M24 80 H38 M52 80 H66 M78 80 H92" fill="none" /><path d="M94 18 Q100 8 110 10" fill="none" /></g>),
  moneda: (c) => (<g {...st}><circle cx="60" cy="60" r="44" fill={c} /><circle cx="60" cy="60" r="32" fill="none" /><path d="M70 46 Q60 40 52 46 Q46 54 58 58 Q72 62 66 72 Q58 80 48 72 M60 36 V84" fill="none" /></g>),
  billete: (c) => (<g {...st}><rect x="8" y="30" width="104" height="60" rx="10" fill={c} /><circle cx="60" cy="60" r="16" fill={CREMA} /><path d="M20 42 V78 M100 42 V78" fill="none" /></g>),
  grafica: (c) => (<g {...st}><path d="M14 14 V104 H108" fill="none" /><rect x="28" y="70" width="16" height="30" fill={c} /><rect x="52" y="52" width="16" height="48" fill={c} /><rect x="76" y="30" width="16" height="70" fill={c} /></g>),
  libro: (c) => (<g {...st}><path d="M60 30 Q36 18 12 24 V96 Q36 90 60 102 Q84 90 108 96 V24 Q84 18 60 30 Z" fill={c} /><path d="M60 30 V102" fill="none" /></g>),
  bombilla: (c) => (<g {...st}><path d="M60 12 Q96 12 96 48 Q96 66 78 80 V92 H42 V80 Q24 66 24 48 Q24 12 60 12 Z" fill={c} /><path d="M44 104 H76 M48 114 H72" fill="none" /></g>),
  globo: (c) => (<g {...st}><circle cx="60" cy="60" r="46" fill={c} /><ellipse cx="60" cy="60" rx="20" ry="46" fill="none" /><path d="M14 60 H106 M22 36 H98 M22 84 H98" fill="none" /></g>),
  edificio: (c) => (<g {...st}><rect x="26" y="14" width="68" height="94" rx="4" fill={c} /><path d="M40 32 H50 M70 32 H80 M40 52 H50 M70 52 H80 M40 72 H50 M70 72 H80" fill="none" /><rect x="52" y="86" width="16" height="22" fill={CREMA} /></g>),
  reloj: (c) => (<g {...st}><circle cx="60" cy="62" r="46" fill={c} /><path d="M60 34 V62 L80 74" fill="none" /></g>),
  alcancia: (c) => (<g {...st}><ellipse cx="58" cy="66" rx="44" ry="34" fill={c} /><path d="M46 34 H70" fill="none" /><path d="M30 96 V108 M82 96 V108" fill="none" /><circle cx="80" cy="58" r="4" fill={TINTA} /><path d="M102 62 h10 v12 h-10" fill={c} /></g>),
  casa: (c) => (<g {...st}><path d="M12 56 L60 16 L108 56" fill="none" /><path d="M22 50 V104 H98 V50" fill={c} /><rect x="48" y="70" width="24" height="34" fill={CREMA} /></g>),
  tarjeta: (c) => (<g {...st}><rect x="8" y="26" width="104" height="68" rx="10" fill={c} /><path d="M8 46 H112" fill="none" /><path d="M22 74 H50" fill="none" /></g>),
  martillo: (c) => (<g {...st}><rect x="20" y="20" width="60" height="30" rx="6" fill={c} transform="rotate(-30 50 35)" /><path d="M58 50 L96 104" fill="none" strokeWidth="12" /><path d="M20 108 H70" fill="none" /></g>),
  personas: (c) => (<g {...st}><circle cx="40" cy="36" r="16" fill={c} /><circle cx="82" cy="40" r="14" fill={CREMA} /><path d="M12 100 Q12 64 40 64 Q68 64 68 100 Z" fill={c} /><path d="M60 100 Q62 70 82 68 Q106 68 108 100 Z" fill={CREMA} /></g>),
  flecha: (c) => (<g {...st}><path d="M14 92 L50 56 L70 72 L104 30" fill="none" strokeWidth="10" /><path d="M80 28 H106 V54" fill="none" strokeWidth="10" /></g>),
  cerebro: (c) => (<g {...st}><path d="M60 22 Q40 10 26 26 Q8 34 16 56 Q6 76 26 88 Q36 106 60 96 Q84 106 94 88 Q114 76 104 56 Q112 34 94 26 Q80 10 60 22 Z" fill={c} /><path d="M60 22 V96 M38 44 Q48 50 40 62 M82 44 Q72 50 80 62" fill="none" /></g>),
  botella: (c) => (<g {...st}><path d="M50 10 H70 V28 Q84 40 80 58 Q76 70 82 84 Q86 106 60 108 Q34 106 38 84 Q44 70 40 58 Q36 40 50 28 Z" fill={c} /><path d="M40 62 H80" fill="none" /></g>),
  candado: (c) => (<g {...st}><path d="M36 54 V38 Q36 16 60 16 Q84 16 84 38 V54" fill="none" /><rect x="24" y="52" width="72" height="54" rx="10" fill={c} /><circle cx="60" cy="76" r="7" fill={TINTA} /></g>),
};
export function Icono({ nombre, tam = 200, color = MANGO }) {
  const f = ICONOS[nombre] || ICONOS.bombilla;
  return <svg width={tam} height={tam} viewBox="0 0 120 120" style={{ display: "block", overflow: "visible" }}>{f(color)}</svg>;
}


/* ---------- disfraces (serie anime/héroes, Mateo 30-nov): la mascota se «disfraza» al
   estilo de la casa; medidas en fracciones del alto (h) desde los pies (x, y). Calibrado
   con el zorro: ojos a 0,61 h, coronilla a 0,8 h. ---------- */
export function Disfraz({ tipo, x, y, h, t, capa = false, color }) {
  const cx = x + h * 0.04;
  const sv = (w, hh, left, top, kids, z) => (
    <svg width={w} height={hh} viewBox={`0 0 ${w} ${hh}`} style={{ position: "absolute", left, top, overflow: "visible" }}>{kids}</svg>
  );
  if (capa) {
    if (tipo !== "capa") return null;
    const w = h * 0.62, top = y - h * 0.46, alto = h * 0.5, ond = Math.sin(t * 5) * h * 0.04;
    return sv(w, alto, cx - w / 2 + h * 0.05, top, <path d={`M${w * 0.32} 0 L${w * 0.68} 0 Q${w + ond} ${alto * 0.6} ${w * 0.98 + ond * 1.5} ${alto} Q${w / 2} ${alto * 0.9 + ond} ${w * 0.02 - ond} ${alto} Q${-ond} ${alto * 0.6} ${w * 0.32} 0 Z`} fill={color || "#E63946"} stroke={TINTA} strokeWidth="6" strokeLinejoin="round" />);
  }
  if (tipo === "puntas") {
    const w = h * 0.62, hh = h * 0.3, top = y - h * 1.0;
    const c = color || "#1D1D1D";
    return sv(w, hh, cx - w / 2, top, <path d={`M${w * 0.06} ${hh} L${w * 0.0} ${hh * 0.45} L${w * 0.2} ${hh * 0.62} L${w * 0.16} ${hh * 0.1} L${w * 0.36} ${hh * 0.48} L${w * 0.46} ${hh * 0.0} L${w * 0.56} ${hh * 0.46} L${w * 0.8} ${hh * 0.08} L${w * 0.78} ${hh * 0.6} L${w * 1.0} ${hh * 0.4} L${w * 0.94} ${hh} Q${w / 2} ${hh * 0.78} ${w * 0.06} ${hh} Z`} fill={c} stroke={TINTA} strokeWidth="6" strokeLinejoin="round" />);
  }
  if (tipo === "venda") {
    const w = h * 0.5, hh = h * 0.1, top = y - h * 0.61 - hh / 2;
    return (<>
      {sv(h * 0.5, h * 0.2, cx - h * 0.25, y - h * 0.98, <path d={`M${h * 0.05} ${h * 0.2} L${h * 0.08} ${h * 0.06} L${h * 0.16} ${h * 0.13} L${h * 0.25} 0 L${h * 0.33} ${h * 0.13} L${h * 0.42} ${h * 0.06} L${h * 0.45} ${h * 0.2} Z`} fill="#F4F6FA" stroke={TINTA} strokeWidth="6" strokeLinejoin="round" />)}
      {sv(w, hh, cx - w / 2, top, <rect x="0" y="0" width={w} height={hh} rx={hh * 0.35} fill="#F4F6FA" stroke={TINTA} strokeWidth="6" />)}
    </>);
  }
  if (tipo === "sombrero") {
    const w = h * 0.66, hh = h * 0.26, top = y - h * 0.98;
    return sv(w, hh, cx - w / 2, top, <g stroke={TINTA} strokeWidth="6" strokeLinejoin="round">
      <ellipse cx={w / 2} cy={hh * 0.78} rx={w / 2} ry={hh * 0.18} fill="#F2C84B" />
      <path d={`M${w * 0.22} ${hh * 0.78} Q${w * 0.22} ${hh * 0.05} ${w / 2} ${hh * 0.05} Q${w * 0.78} ${hh * 0.05} ${w * 0.78} ${hh * 0.78} Z`} fill="#F2C84B" />
      <path d={`M${w * 0.22} ${hh * 0.62} Q${w / 2} ${hh * 0.7} ${w * 0.78} ${hh * 0.62} L${w * 0.78} ${hh * 0.78} Q${w / 2} ${hh * 0.86} ${w * 0.22} ${hh * 0.78} Z`} fill="#D62839" />
    </g>);
  }
  if (tipo === "coleta") {
    const w = h * 0.6, hh = h * 0.32, top = y - h * 0.98;
    const c = color || "#2EC4B6";
    return sv(w, hh, cx - w / 2, top, <g stroke={TINTA} strokeWidth="6" strokeLinejoin="round">
      <path d={`M${w * 0.12} ${hh * 0.95} Q${w * 0.1} ${hh * 0.2} ${w / 2} ${hh * 0.18} Q${w * 0.9} ${hh * 0.2} ${w * 0.88} ${hh * 0.95} Q${w / 2} ${hh * 0.62} ${w * 0.12} ${hh * 0.95} Z`} fill={c} />
      <path d={`M${w * 0.84} ${hh * 0.35} Q${w * 1.08} ${hh * 0.2} ${w * 1.02} ${hh * 0.7} Q${w * 0.98} ${hh * 0.5} ${w * 0.86} ${hh * 0.55} Z`} fill={c} />
      <circle cx={w * 0.86} cy={hh * 0.42} r={hh * 0.07} fill="#E63946" />
    </g>);
  }
  if (tipo === "antifaz") {
    const w = h * 0.5, hh = h * 0.14, top = y - h * 0.61 - hh / 2;
    const c = color || "#D62839";
    return sv(w, hh, cx - w / 2, top, <g stroke={TINTA} strokeWidth="6" strokeLinejoin="round">
      <path d={`M0 ${hh * 0.3} Q${w / 2} ${-hh * 0.1} ${w} ${hh * 0.3} L${w * 0.95} ${hh * 0.8} Q${w / 2} ${hh * 1.05} ${w * 0.05} ${hh * 0.8} Z`} fill={c} />
      <ellipse cx={w * 0.32} cy={hh * 0.48} rx={w * 0.1} ry={hh * 0.26} fill="#FFFFFF" />
      <ellipse cx={w * 0.68} cy={hh * 0.48} rx={w * 0.1} ry={hh * 0.26} fill="#FFFFFF" />
    </g>);
  }
  return null;
}

/* ---------- piezas de texto ---------- */
const sombraTxt = { WebkitTextStroke: `12px ${TINTA}`, paintOrder: "stroke fill", filter: "drop-shadow(0 8px 0 rgba(20,14,10,.35))" };
export function Grande({ children, tam = 120, color = "#fff", p = 1, estilo = {} }) {
  return <div style={{ fontFamily: "Sora", fontWeight: 800, fontSize: tam, lineHeight: 1.02, letterSpacing: "-0.02em", color, textAlign: "center", textWrap: "balance", ...sombraTxt, opacity: Math.min(1, p * 2), transform: `scale(${0.7 + 0.3 * rebote(p)})`, ...estilo }}>{children}</div>;
}
export function Tarjeta({ children, ancho = 880, p = 1, giro = 0, fondo = CREMA, estilo = {} }) {
  const e = sale(p);
  return (
    <div style={{ width: ancho, background: fondo, border: `8px solid ${TINTA}`, borderRadius: 40, boxShadow: "0 16px 0 rgba(0,0,0,.25)", padding: "34px 40px", boxSizing: "border-box", opacity: Math.min(1, p * 2.5), transform: `translateY(${(1 - e) * 80}px) rotate(${giro * (1 - e) + giro * 0.2}deg)`, ...estilo }}>{children}</div>
  );
}
export const txtT = (tam, peso = 800, color = TINTA) => ({ fontFamily: peso >= 800 ? "Sora" : "Inter", fontWeight: peso, fontSize: tam, color, lineHeight: 1.12, textWrap: "balance" });

/* ---------- escenas ---------- */
const CAJA = { left: 70, width: 940, top: 378, height: 545 };   // donde vive el contenido (sobre el host)
function Centro({ children, top = CAJA.top, height = CAJA.height }) {
  return <div style={{ position: "absolute", left: CAJA.left, width: CAJA.width, top, height, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 28 }}>{children}</div>;
}

function Gancho({ e, p, t, d, ser }) {
  const palabras = String(e.grande).split(" ");
  return (
    <Centro>
      <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "center", gap: "0 28px", maxWidth: 940 }}>
        {palabras.map((w, k) => {
          const q = clamp01((p * d - k * 0.16) / 0.35);
          return <Grande key={k} tam={e.tam || 138} p={q} color={k % 2 ? ser.acento : "#fff"}>{w}</Grande>;
        })}
      </div>
      {e.chico && <div style={{ ...txtT(60, 800, ser.oscuro ? TINTA : CREMA), textAlign: "center", opacity: clamp01((p * d - 0.5) / 0.4) }}>{e.chico}</div>}
    </Centro>
  );
}

function EscTarjeta({ e, p, ser }) {
  return (
    <Centro>
      <div style={{ transform: `scale(${rebote(clamp01(p * 2.2))}) rotate(${-6 + 6 * Math.sin(p * 6)}deg)`, background: ser.fondo, border: `8px solid ${TINTA}`, borderRadius: "50%", padding: 34, boxShadow: "0 14px 0 rgba(0,0,0,.25)" }}>
        <Icono nombre={e.icono} tam={200} color={ser.acento} />
      </div>
      <Tarjeta p={clamp01((p - 0.08) * 2)} ancho={860}>
        <div style={{ ...txtT(e.titulo.length > 26 ? 64 : 76), textAlign: "center" }}>{e.titulo}</div>
        {e.nota && <div style={{ ...txtT(44, 600, "#4A4F57"), textAlign: "center", marginTop: 14 }}>{e.nota}</div>}
      </Tarjeta>
    </Centro>
  );
}

function Vs({ e, p, ser }) {
  const gana = e.gana ? clamp01((p - 0.55) / 0.15) : 0;
  const lado = (txt, color, k, letra) => {
    const q = clamp01((p - k * 0.12) * 3);
    const g = (e.gana === letra ? gana : 0), pierde = e.gana && e.gana !== letra ? gana : 0;
    return (
      <Tarjeta p={q} ancho={420} giro={k ? 4 : -4} fondo={color} estilo={{ minHeight: 380, display: "flex", flexDirection: "column", justifyContent: "center", transform: `scale(${1 + 0.08 * g - 0.08 * pierde})`, opacity: 1 - 0.45 * pierde }}>
        <div style={{ ...txtT(34, 800, "#fff"), opacity: 0.9, marginBottom: 12, textAlign: "center" }}>{e.etiquetas?.[k] || letra}</div>
        <div style={{ ...txtT(Math.min(txt.length > 30 ? 52 : 64, Math.floor(330 / (0.6 * Math.max(...txt.split(" ").map((w) => w.length))))), 800, "#fff"), textAlign: "center" }}>{txt}</div>
      </Tarjeta>
    );
  };
  return (
    <Centro>
      <div style={{ display: "flex", gap: 70, alignItems: "stretch" }}>
        {lado(e.a, CORAL, 0, "A")}
        {lado(e.b, AZUL, 1, "B")}
      </div>
      <div style={{ position: "absolute", left: CAJA.width / 2 - 70, top: CAJA.height / 2 - 70, width: 140, height: 140, borderRadius: "50%", background: ser.acento, border: `8px solid ${TINTA}`, display: "flex", alignItems: "center", justifyContent: "center", ...txtT(56, 800, ser.oscuro ? "#fff" : TINTA), transform: `scale(${rebote(clamp01((p - 0.2) * 3))})` }}>{e.medio || "VS"}</div>
    </Centro>
  );
}

function Lista({ e, p, d, ser }) {
  const n = e.items.length;
  return (
    <Centro top={370} height={620}>
      {e.titulo && <Grande tam={76} p={clamp01(p * 4)} color={ser.oscuro ? TINTA : "#fff"} estilo={ser.oscuro ? { WebkitTextStroke: "0" } : {}}>{e.titulo}</Grande>}
      {e.items.map((it, k) => {
        const q = clamp01((p - (k / n) * 0.7 - 0.05) * 4);
        return (
          <Tarjeta key={k} p={q} ancho={880} giro={k % 2 ? 2 : -2} estilo={{ display: "flex", alignItems: "center", gap: 26, padding: "16px 30px" }}>
            <div style={{ flex: "0 0 auto", width: 86, height: 86, borderRadius: "50%", background: [CORAL, AZUL, VERDE, MANGO][k % 4], border: `6px solid ${TINTA}`, ...txtT(50, 800, "#fff"), display: "flex", alignItems: "center", justifyContent: "center" }}>{e.letras ? e.letras[k] : k + 1}</div>
            <div style={{ ...txtT(it.length > 34 ? 44 : 52) }}>{it}</div>
          </Tarjeta>
        );
      })}
    </Centro>
  );
}

function Numero({ e, p, ser }) {
  const m = String(e.valor).match(/^([^\d]*)([\d.,]+)(.*)$/);
  let mostrar = e.valor;
  if (m && !e.fijo) {
    const limpio = Number(m[2].replace(/\./g, "").replace(",", "."));
    const dec = (m[2].split(",")[1] || "").length;
    const v0 = e.anio ? limpio - 40 : 0;
    const v = v0 + (limpio - v0) * sale(clamp01(p * 2.2));
    const txt = dec ? v.toFixed(dec).replace(".", ",") : Math.round(v).toLocaleString("es-CO");
    mostrar = m[1] + (e.anio ? String(Math.round(v)) : txt) + m[3];
  }
  return (
    <Centro>
      {e.antes && <div style={{ ...txtT(58, 800, ser.oscuro ? TINTA : CREMA), textAlign: "center", opacity: clamp01(p * 4) }}>{e.antes}</div>}
      <Grande tam={e.tam || Math.min(230, Math.floor(880 / (0.6 * String(e.valor).length)))} p={clamp01(p * 3)} color={ser.acento}>{mostrar}</Grande>
      {e.nota && <Tarjeta p={clamp01((p - 0.25) * 3)} ancho={840}><div style={{ ...txtT(50), textAlign: "center" }}>{e.nota}</div></Tarjeta>}
      {e.fuente && <div style={{ ...txtT(32, 700, ser.oscuro ? TINTA : CREMA), opacity: 0.85 * clamp01((p - 0.4) * 3) }}>Fuente: {e.fuente}</div>}
    </Centro>
  );
}

function Linea({ e, p, ser }) {
  const n = e.hitos.length;
  const X0 = 110, X1 = 830, Y = 290;
  const avance = clamp01(p * 1.25);
  return (
    <div style={{ position: "absolute", left: CAJA.left, top: CAJA.top, width: CAJA.width, height: CAJA.height }}>
      <div style={{ position: "absolute", left: X0, top: Y - 8, width: (X1 - X0) * avance, height: 16, background: TINTA, borderRadius: 8 }} />
      {e.hitos.map(([anio, txt], k) => {
        const x = X0 + ((X1 - X0) * k) / Math.max(1, n - 1);
        const q = clamp01((avance - k / Math.max(1, n - 1) * 0.95) * 5);
        const arriba = k % 2 === 0;
        return (
          <div key={k}>
            <div style={{ position: "absolute", left: x - 34, top: Y - 34, width: 68, height: 68, borderRadius: "50%", background: [CORAL, MANGO, VERDE, "#fff"][k % 4], border: `8px solid ${TINTA}`, transform: `scale(${rebote(q)})` }} />
            <div style={{ position: "absolute", left: x - 165, width: 330, top: arriba ? Y - 230 : Y + 60, textAlign: "center", opacity: q, transform: `translateY(${(1 - sale(q)) * (arriba ? 30 : -30)}px)` }}>
              <div style={{ ...txtT(84, 800, ser.acento), ...sombraTxt, WebkitTextStroke: `10px ${TINTA}` }}>{anio}</div>
              <div style={{ ...txtT(txt.length > 13 ? 38 : 46, 800, TINTA), background: CREMA, border: `6px solid ${TINTA}`, borderRadius: 20, padding: "8px 12px 12px", marginTop: 8 }}>{txt}</div>
            </div>
          </div>
        );
      })}
    </div>
  );
}

/* curva: «demanda» (baja), «oferta» (sube), «cruce» (las dos), «crece» (exponencial) */
function Curva({ e, p, ser }) {
  const W = 760, H = 420, L = 90, B = 370;
  const dib = clamp01(p * 1.8);
  const lineas = e.forma === "cruce" ? ["demanda", "oferta"] : [e.forma || "demanda"];
  const f = { demanda: (u) => [L + 40 + u * 560, 60 + u * 280], oferta: (u) => [L + 40 + u * 560, 340 - u * 280], crece: (u) => [L + 20 + u * 600, B - 20 - 310 * (Math.pow(2.6, u * 3) - 1) / (Math.pow(2.6, 3) - 1)] };
  const camino = (nombre) => Array.from({ length: 41 }, (_, k) => f[nombre](k / 40 * dib)).map(([x, y], k) => `${k ? "L" : "M"}${x.toFixed(1)} ${y.toFixed(1)}`).join(" ");
  const pt = e.punto ? f[lineas[0]](e.punto[0] + (e.punto[1] - e.punto[0]) * suave(clamp01((p - 0.45) / 0.35))) : null;
  return (
    <div style={{ position: "absolute", left: CAJA.left + (CAJA.width - W) / 2, top: CAJA.top - 10, width: W, height: H + 80 }}>
      <Tarjeta p={clamp01(p * 3)} ancho={W} estilo={{ position: "absolute", inset: 0, height: H + 60, padding: 0 }} />
      <svg width={W} height={H + 60} style={{ position: "absolute", left: 0, top: 0 }}>
        <path d={`M${L} 40 V${B} H${W - 40}`} {...st} fill="none" />
        {lineas.map((nm, k) => <path key={nm} d={camino(nm)} fill="none" stroke={[CORAL, AZUL][k]} strokeWidth="14" strokeLinecap="round" />)}
        {pt && p > 0.45 && <g><path d={`M${L} ${pt[1]} H${pt[0]} V${B}`} stroke={TINTA} strokeWidth="5" strokeDasharray="12 10" fill="none" /><circle cx={pt[0]} cy={pt[1]} r="20" fill={MANGO} stroke={TINTA} strokeWidth="7" /></g>}
        <text x={L - 18} y={60} textAnchor="end" style={{ ...txtT(34, 800) }} transform={`rotate(-90 ${L - 40} 240)`}>{""}</text>
      </svg>
      <div style={{ position: "absolute", left: 18, top: 40, ...txtT(34, 800), writingMode: "vertical-rl", transform: "rotate(180deg)", height: B - 40, textAlign: "center" }}>{e.ejes?.[1] || "Precio"}</div>
      <div style={{ position: "absolute", left: L, width: W - L - 40, top: B + 8, ...txtT(34, 800), textAlign: "center" }}>{e.ejes?.[0] || "Cantidad"}</div>
      {e.etiquetas && lineas.map((nm, k) => {
        const [x, y] = f[nm](0.98 * dib);
        return dib > 0.9 && <div key={nm} style={{ position: "absolute", left: x - (nm === "crece" ? 250 : 120), top: y + (nm === "oferta" ? -70 : nm === "crece" ? 10 : 14), width: 200, textAlign: "right", ...txtT(36, 800, [CORAL, AZUL][k]) }}>{e.etiquetas[k]}</div>;
      })}
      {e.nota && <div style={{ position: "absolute", left: -60, width: W + 120, top: H + 76, display: "flex", justifyContent: "center" }}><Tarjeta p={clamp01((p - 0.5) * 3)} ancho={W + 60} fondo={ser.acento === MANGO ? MANGO : CREMA}><div style={{ ...txtT(46), textAlign: "center" }}>{e.nota}</div></Tarjeta></div>}
    </div>
  );
}

function Ecuacion({ e, p, ser }) {
  const partes = e.partes;   // [["Activo", color], "−", ["Pasivo", color], "=", ["Patrimonio", color]]
  let k = 0;
  return (
    <Centro>
      <div style={{ display: "flex", flexWrap: "wrap", alignItems: "center", justifyContent: "center", gap: 10, maxWidth: 960 }}>
        {partes.map((pz, i) => {
          const q = clamp01((p - i * 0.08) * 4);
          if (typeof pz === "string") return <Grande key={i} tam={92} p={q} color={ser.acento}>{pz}</Grande>;
          const [txt, col] = pz; k++;
          return <Tarjeta key={i} p={q} ancho="auto" fondo={col === "coral" ? CORAL : col === "azul" ? AZUL : col === "verde" ? VERDE : CREMA} estilo={{ padding: "14px 22px 20px" }}><div style={{ ...txtT(partes.length > 3 ? 46 : 64, 800, col ? "#fff" : TINTA), whiteSpace: "nowrap" }}>{txt}</div></Tarjeta>;
        })}
      </div>
      {e.nota && <Tarjeta p={clamp01((p - 0.45) * 3)} ancho={860}><div style={{ ...txtT(48), textAlign: "center" }}>{e.nota}</div></Tarjeta>}
    </Centro>
  );
}

function Cierre({ p, e, ser }) {
  return (
    <>
      <Logo p={clamp01(p * 2.2)} y={420} />
      {e.grande && <Centro top={640} height={240}><Grande tam={80} p={clamp01((p - 0.1) * 3)} color={ser.oscuro ? TINTA : "#fff"} estilo={ser.oscuro ? { WebkitTextStroke: "0", filter: "none" } : {}}>{e.grande}</Grande></Centro>}
    </>
  );
}


/* Tier list (Mateo, 29-nov): filas S, A, B, C… con los elementos que van cayendo en orden.
   { tipo: "tier", filas: [{ nivel: "S", items: ["…"] }, …] } */
const TIER = { S: "#FF5D5D", A: "#FF9F43", B: "#FFD43B", C: "#8CE08A", D: "#7FB3FF" };
function Tier({ e, p, ser }) {
  const todos = e.filas.flatMap((f) => f.items).length;
  let k = 0;
  const alto = Math.min(175, Math.floor(620 / e.filas.length) - 14);
  return (
    <Centro top={360} height={640}>
      {e.filas.map((f, i) => (
        <div key={f.nivel} style={{ display: "flex", alignItems: "stretch", width: 940, height: alto, background: "rgba(20,14,10,.55)", border: `6px solid ${TINTA}`, borderRadius: 26, overflow: "hidden", opacity: clamp01(p * 6 - i * 0.4) }}>
          <div style={{ flex: "0 0 120px", background: TIER[f.nivel] || CREMA, borderRight: `6px solid ${TINTA}`, display: "flex", alignItems: "center", justifyContent: "center", ...txtT(76, 800) }}>{f.nivel}</div>
          <div style={{ flex: 1, display: "flex", flexWrap: "wrap", alignItems: "center", alignContent: "center", gap: 12, padding: "8px 16px" }}>
            {f.items.map((it) => {
              const q = clamp01((p - 0.1 - (k++ / todos) * 0.75) * 6);
              return <div key={it} style={{ background: CREMA, border: `5px solid ${TINTA}`, borderRadius: 16, padding: "6px 16px 9px", ...txtT(f.items.length > 2 ? 40 : 48), opacity: Math.min(1, q * 2), transform: `translateY(${(1 - sale(q)) * -60}px) scale(${0.8 + 0.2 * rebote(q)})` }}>{it}</div>;
            })}
          </div>
        </div>
      ))}
    </Centro>
  );
}

/* Top N: una escena por puesto, con el número enorme. { tipo: "top", puesto: 5, titulo, nota } */
function Top({ e, p, ser }) {
  return (
    <Centro>
      <div style={{ display: "flex", alignItems: "center", gap: 34 }}>
        <Grande tam={250} p={clamp01(p * 3)} color={ser.acento}>#{e.puesto}</Grande>
        <Tarjeta p={clamp01((p - 0.12) * 3)} ancho={560} giro={-2}>
          <div style={{ ...txtT(e.titulo.length > 22 ? 52 : 60), textAlign: "center" }}>{e.titulo}</div>
          {e.nota && <div style={{ ...txtT(38, 600, "#4A4F57"), textAlign: "center", marginTop: 12 }}>{e.nota}</div>}
        </Tarjeta>
      </div>
    </Centro>
  );
}

const ESCENAS = { tier: Tier, top: Top, gancho: Gancho, tarjeta: EscTarjeta, vs: Vs, lista: Lista, numero: Numero, linea: Linea, curva: Curva, ecuacion: Ecuacion, cierre: Cierre };

/* Fondo de la serie: color plano, puntos sutiles y la etiqueta arriba */
function Fondo({ t, ser, titulo }) {
  return (
    <AbsoluteFill style={{ background: ser.fondo }}>
      <AbsoluteFill style={{ backgroundImage: `radial-gradient(${ser.tinte} 7px, transparent 8px)`, backgroundSize: "70px 70px", backgroundPosition: `${(t * 18) % 70}px ${(t * 10) % 70}px`, opacity: 0.55 }} />
      <AbsoluteFill style={{ background: `radial-gradient(ellipse at 50% 40%, rgba(255,255,255,.16), transparent 60%)` }} />
      <div style={{ position: "absolute", top: 262, left: 0, right: 0, display: "flex", justifyContent: "center" }}>
        <div style={{ background: TINTA, color: ser.oscuro ? MANGO : ser.acento, fontFamily: "Sora", fontWeight: 800, fontSize: 38, letterSpacing: "0.06em", padding: "10px 30px 14px", borderRadius: 999, transform: "rotate(-2deg)", boxShadow: "0 8px 0 rgba(0,0,0,.25)" }}>{titulo || ser.nombre}</div>
      </div>
      {/* piso del host */}
      <div style={{ position: "absolute", left: 0, right: 0, top: 1290, bottom: 0, background: ser.tinte }} />
    </AbsoluteFill>
  );
}

/* Construye el Reel de una pieza «Explica» */
/* v2 de retención (30-nov, lectura del primer día: 3 a 6 s de visualización media):
   voz más rápida, pausas cortas, gancho visible desde el cuadro 0, un «corte» de cámara
   cada ~1,4 s dentro de cada escena y un final que empalma con el gancho (bucle). */
export function hazExplica(DATOS, spec, { ritmo = spec.ritmo ?? 1.12 } = {}) {
  const n = spec.escenas.length;
  if (DATOS.escenas.length !== n) console.warn(`escenas.json tiene ${n} escenas y el guion ${DATOS.escenas.length}`);
  const T = crearTiempo(DATOS, { extra: spec.escenas.map((e, i) => (i === 0 ? 0.05 : e.pausa ?? 0.12)), cola: 1.1, recorta: true, ritmo });
  const ser = SERIES[spec.serie] || SERIES.economia;
  const ini = (i) => T.TRAMOS[i].v;
  const fin = (i) => (i + 1 < n ? ini(i + 1) : T.DURACION_S);
  const host = spec.host || "zorro-corbata";
  const sfx = [{ t: 0.05, f: "whoosh", vol: 0.45 }];
  for (let i = 1; i < n; i++) sfx.push({ t: ini(i) - 0.05, f: spec.escenas[i].tipo === "cierre" ? "campana" : i % 2 ? "pop" : "whoosh", vol: 0.32 });

  function pinta(_, t) {
    let i = 0;
    for (let k = 0; k < n; k++) if (t >= ini(k) - 0.05) i = k;
    const e = spec.escenas[i];
    const d = fin(i) - ini(i);
    const lento = ["lista", "linea", "curva", "gancho", "tier"].includes(e.tipo);
    let p = clamp01((t - ini(i)) / (lento ? Math.max(0.5, d) : Math.min(d, 1.8)));
    if (i === 0) p = Math.max(p, 0.62);   // el gancho ya se lee en el primer cuadro
    /* corte de cámara cada 1,4 s: salto de encuadre alterno (simula un corte) */
    const kc = Math.floor(Math.max(0, t - ini(i)) / 1.4);
    const dc = Math.max(0, t - ini(i)) - kc * 1.4;
    const zoom = kc === 0 ? 1 : (kc % 2 ? 1.07 : 1.0) + 0.03 * Math.exp(-dc * 9);
    const dx = kc === 0 ? 0 : (kc % 2 ? -18 : 14);
    /* bucle: los últimos 0,35 s vuelven al gancho */
    const bucle = clamp01((t - (T.DURACION_S - 0.35)) / 0.3);
    const sal = clamp01((fin(i) - t) / 0.18);
    const Comp = ESCENAS[e.tipo] || Gancho;
    const habla = T.TRAMOS.some((tr) => t >= tr.habla && t <= tr.calla);
    const golpe = pulso(t, ini(i), 0.5);
    const esCierre = e.tipo === "cierre";
    return (
      <AbsoluteFill>
        <Fondo t={t} ser={ser} titulo={spec.etiqueta} />
        <AbsoluteFill style={{ opacity: (i === n - 1 ? 1 : sal) * (1 - bucle), transform: `scale(${(1 - 0.04 * (1 - sal)) * zoom}) translateX(${dx}px)` }}>
          <Comp e={e} p={p} t={t} d={d} ser={ser} />
        </AbsoluteFill>
        {bucle > 0 && <AbsoluteFill style={{ opacity: bucle }}>{(() => { const G = ESCENAS[spec.escenas[0].tipo] || Gancho; return <G e={spec.escenas[0]} p={1} t={t} d={10} ser={ser} />; })()}</AbsoluteFill>}
        {/* host: a la derecha, reacciona a cada escena */}
        <Sombra x={spec.hostX ?? 860} y={1300} w={260} />
        {spec.disfraz && <Disfraz tipo={spec.disfraz} color={spec.disfrazColor} x={spec.hostX ?? 860} y={1300 - 14 * golpe} h={esCierre ? 420 : 360} t={t} capa />}
        <Mascota esp={host} x={spec.hostX ?? 860} y={1300} alto={esCierre ? 420 : 360} t={t} semilla={2}
          cara={esCierre ? "feliz" : e.cara || (golpe > 0.3 ? "feliz" : "tranquila")}
          bd={esCierre ? -120 + 20 * Math.sin(t * 10) : habla ? -30 - 30 * Math.abs(Math.sin(t * 5)) : -10}
          bi={habla ? 10 * Math.sin(t * 4) : 0} cab={6 * Math.sin(t * 2.2)} salto={14 * golpe} espejo />
        {spec.disfraz && <Disfraz tipo={spec.disfraz} color={spec.disfrazColor} x={spec.hostX ?? 860} y={1300 - 14 * golpe} h={esCierre ? 420 : 360} t={t} />}
      </AbsoluteFill>
    );
  }
  const planos = [{ desde: 0, nombre: "todo" }];
  const ultimo = ini(n - 1);
  const encima = (t) => <Invita p={rampa(t, T.E(n) + 0.5, 0.25)} y={1330} tam={spec.pide && spec.pide.length > 22 ? 54 : 64}>{spec.pide || "Coméntalo y síguenos"}</Invita>;
  const Video = ({ sinSonido = false, zonas = false }) => (
    <Reel T={T} planos={planos} pinta={pinta} sfx={sfx} arte={ARTE_MARCA} musica={spec.musica ?? "lofi"} musicaBase={0.42} sinSonido={sinSonido} zonas={zonas} encima={encima} subY={1405} />
  );
  return { T, DURACION: T.DURACION_S, Video, ultimo };
}
