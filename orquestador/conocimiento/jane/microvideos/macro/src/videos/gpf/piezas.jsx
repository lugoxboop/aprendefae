/*
 * Piezas del formato «Felicidades, has creado X» (Gestión de Proyectos, dic-2026).
 * Todo con peso (estándar v3 + catálogo de animaciones de Mateo): caída con aplastamiento,
 * sombra en el piso o en la pared, polvo al tocar, arcos, continuidad del movimiento.
 */
import { AbsoluteFill } from "remotion";
import { TINTA, CREMA, MANGO, Sombra } from "../../comun/base.jsx";
import { clamp01, lerp, sale, rampa, rebote, pulso } from "../../comun/tiempo.js";
import { Cifra, Rotulo, ROJO3, VERDE3, AZUL3 } from "../../comun/v3.jsx";

export { clamp01, lerp, sale, rampa, rebote, pulso };

/* caída con gravedad, aplastamiento al tocar y rebote amortiguado. p 0→1 */
export const caida = (p, alto) => {
  if (p <= 0) return { dy: -alto, sq: 0 };
  if (p < 0.55) { const q = p / 0.55; return { dy: -alto * (1 - q * q), sq: 0 }; }
  const r = (p - 0.55) / 0.45;
  return { dy: -Math.abs(Math.sin(r * Math.PI * 1.5)) * alto * 0.06 * (1 - r), sq: 0.16 * Math.exp(-r * 6) * Math.cos(r * 9) };
};

/* vuelo en arco de (x0,y0) a (x1,y1); devuelve {x, y, giro} */
export const arco = (p, x0, y0, x1, y1, alto = 260, giro = 14) => {
  const e = sale(p);
  return { x: lerp(x0, x1, e), y: lerp(y0, y1, e) - alto * Math.sin(Math.PI * e), giro: giro * (1 - e) * Math.sin(Math.PI * e * 2) };
};

/* polvo que sale por los lados cuando algo pesado toca el piso (acción secundaria) */
export function Polvo({ x, y, w, t, t0 }) {
  const p = rampa(t, t0, 0.9);
  if (p <= 0 || p >= 1) return null;
  return (<>{[-1, 1].map((l) => [0, 1, 2].map((k) => (
    <div key={l + "-" + k} style={{ position: "absolute", left: x + l * (w / 2 + sale(p) * (90 + k * 60)) - 40, top: y - 50 - k * 22 - sale(p) * 40 * (k + 1) * 0.5, width: 80 + k * 20, height: 80 + k * 20,
      borderRadius: "50%", background: "rgba(235,215,185,.85)", opacity: (1 - p) * 0.9, transform: `scale(${0.4 + sale(p)})`, filter: "blur(2px)" }} />
  )))}</>);
}

/* chispas cortas alrededor de un punto (encajar, sellar, acertar) */
export function Chispas({ x, y, t, t0, color = MANGO, r = 120 }) {
  const p = rampa(t, t0, 0.5);
  if (p <= 0 || p >= 1) return null;
  return (<>{Array.from({ length: 8 }, (_, k) => {
    const a = (k / 8) * Math.PI * 2 + 0.3;
    const d = r * sale(p);
    return <div key={k} style={{ position: "absolute", left: x + Math.cos(a) * d - 7, top: y + Math.sin(a) * d - 7, width: 14, height: 30, borderRadius: 7, background: color,
      transform: `rotate(${(a * 180) / Math.PI + 90}deg) scaleY(${1 - p})`, opacity: 1 - p }} />;
  })}</>);
}

/* tarjeta o tablón de madera con peso; piso = y del suelo (sombra elíptica) o null (sombra en la pared) */
export function Tablon({ x, y, w, h, txt, p = 1, alto = 700, tam = 44, color = "#D9A86C", op = 1, giro = 0, marca = null, brillo = 0, piso = null, children, tinta = TINTA, sub }) {
  if (p <= 0 || op <= 0) return null;
  const { dy, sq } = caida(p, alto);
  const enAire = clamp01(-dy / 400);
  return (
    <>
      {piso !== null && <Sombra x={x} y={piso} w={w * (1.05 - 0.45 * enAire)} op={0.3 * (1 - 0.6 * enAire)} />}
      <div style={{ position: "absolute", left: x - w / 2, top: y + dy, width: w, height: h, opacity: op, transformOrigin: "50% 100%", transform: `rotate(${giro}deg) scale(${1 + sq * 0.6}, ${1 - sq})` }}>
        <div style={{ position: "absolute", inset: 0, background: color, border: `8px solid ${TINTA}`, borderRadius: 16,
          boxShadow: `${marca ? `0 0 0 10px ${marca}, ` : ""}${piso === null ? "16px 22px 0 rgba(60,35,15,.22), " : ""}inset 0 -12px 0 rgba(0,0,0,.12)${brillo ? `, 0 0 ${60 * brillo}px ${20 * brillo}px rgba(255,214,120,${0.75 * brillo})` : ""}` }} />
        <div style={{ position: "absolute", inset: 0, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", textAlign: "center", padding: "0 16px",
          fontFamily: "Sora", fontWeight: 800, fontSize: tam, lineHeight: 1.08, color: tinta }}>
          {txt}
          {sub && <div style={{ fontFamily: "Inter", fontWeight: 700, fontSize: tam * 0.6, marginTop: 6, opacity: 0.8 }}>{sub}</div>}
        </div>
        {children}
      </div>
    </>
  );
}

/* hoja de papel grande que cae; filas = [{txt, t0, ic}] se escriben con marcador (aparecen de izquierda a derecha) */
export function Hoja({ x, y, w = 760, h = 900, titulo, filas = [], t, p = 1, sello = 0, selloTxt = "APROBADA", brillo = 0, piso = null, giro = 0 }) {
  if (p <= 0) return null;
  const { dy, sq } = caida(p, 1100);
  return (
    <>
      {piso !== null && <Sombra x={x} y={piso} w={w * 0.9} op={0.25} />}
      <div style={{ position: "absolute", left: x - w / 2, top: y + dy, width: w, height: h, transformOrigin: "50% 100%", transform: `rotate(${giro}deg) scale(${1 + sq * 0.5}, ${1 - sq})` }}>
        <div style={{ position: "absolute", inset: 0, background: "#FFFDF6", border: `9px solid ${TINTA}`, borderRadius: 18,
          boxShadow: `18px 24px 0 rgba(60,35,15,.22)${brillo ? `, 0 0 ${80 * brillo}px ${26 * brillo}px rgba(255,214,120,${0.8 * brillo})` : ""}` }} />
        {Array.from({ length: 12 }, (_, k) => <div key={k} style={{ position: "absolute", left: 30, right: 30, top: 150 + k * 62, height: 3, background: "#E6DCC8" }} />)}
        {titulo && <div style={{ position: "absolute", left: 0, right: 0, top: 26, textAlign: "center", fontFamily: "Sora", fontWeight: 800, fontSize: 54, color: TINTA, lineHeight: 1.05 }}>{titulo}</div>}
        {filas.map((f, k) => {
          const e = rampa(t, f.t0, f.d ?? 0.7);
          if (e <= 0) return null;
          return (
            <div key={k} style={{ position: "absolute", left: 40, right: 30, top: (f.y ?? 150 + k * 110), display: "flex", alignItems: "center", gap: 16, fontFamily: "Caveat", fontWeight: 700, fontSize: f.tam ?? 52, color: f.color ?? "#2B3A8C",
              clipPath: `inset(-20px ${100 - 100 * e}% -20px -20px)`, lineHeight: 1.05 }}>
              {f.ic && <span style={{ fontSize: (f.tam ?? 52) * 0.9 }}>{f.ic}</span>}
              <span>{f.txt}</span>
            </div>
          );
        })}
        {sello > 0 && <div style={{ position: "absolute", right: 30, bottom: 40, padding: "6px 20px 10px", border: `10px solid ${VERDE3}`, borderRadius: 16, color: VERDE3, fontFamily: "Sora", fontWeight: 800, fontSize: 54,
          transform: `rotate(-12deg) scale(${lerp(2.4, 1, sale(sello))})`, opacity: Math.min(1, sello * 3), background: "rgba(255,255,255,.85)" }}>{selloTxt}</div>}
      </div>
    </>
  );
}

/* flecha que se dibuja de (x1,y1) a (x2,y2) con curva; p 0→1 */
export function Flecha({ x1, y1, x2, y2, p, color = TINTA, curva = -60, grosor = 12, discontinua = false }) {
  if (p <= 0) return null;
  const mx = (x1 + x2) / 2, my = (y1 + y2) / 2 + curva;
  const largo = Math.hypot(x2 - x1, y2 - y1) * 1.15;
  const e = sale(p);
  const ang = Math.atan2(y2 - my, x2 - mx);
  return (
    <svg width="1080" height="1935" style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}>
      <path d={`M ${x1} ${y1} Q ${mx} ${my} ${x2} ${y2}`} fill="none" stroke={color} strokeWidth={grosor} strokeLinecap="round"
        strokeDasharray={discontinua ? "26 18" : `${largo} ${largo}`} strokeDashoffset={discontinua ? 0 : largo * (1 - e)} opacity={discontinua ? e : 1} />
      {e > 0.95 && <polygon points="0,-24 44,0 0,24" fill={color} transform={`translate(${x2} ${y2}) rotate(${(ang * 180) / Math.PI})`} />}
    </svg>
  );
}

/* el momento «Felicidades»: resplandor detrás, término grande con volumen y su nombre completo */
export function Logro({ t, t0, hasta, termino, nombre, x = 540, y = 1120, tam = 200, ancho }) {
  const p = rampa(t, t0, 0.4) * (1 - rampa(t, hasta - 0.3, 0.3));
  if (p <= 0) return null;
  return (<>
    <div style={{ position: "absolute", left: -300, top: -200, width: 1680, height: 2300, background: `radial-gradient(ellipse 45% 30% at 50% ${(y / 1935) * 100}%, rgba(255,214,120,${0.6 * p}) 0%, rgba(255,214,120,0) 70%)` }} />
    <Cifra x={x} y={y} txt={termino} p={p} tam={tam} color={MANGO} />
    {nombre && <Rotulo x={x} y={y + tam * 0.75} txt={nombre} p={p} tam={ancho || 40} fondo="#FFF0C8" />}
  </>);
}

/* chip con icono que vuela a su lugar */
export function Chip({ x, y, ic, txt, p = 1, fondo = CREMA, tam = 40, giro = 0, op = 1, marca }) {
  if (p <= 0 || op <= 0) return null;
  return (
    <div style={{ position: "absolute", left: x, top: y, transform: `translate(-50%, -50%) scale(${rebote(Math.min(1, p))}) rotate(${giro}deg)`, opacity: Math.min(1, p * 3) * op, whiteSpace: "nowrap",
      display: "flex", alignItems: "center", gap: 10, fontFamily: "Sora", fontWeight: 800, fontSize: tam, color: TINTA, background: fondo, border: `6px solid ${TINTA}`, borderRadius: 999, padding: "8px 24px 10px 16px",
      boxShadow: `${marca ? `0 0 0 8px ${marca}, ` : ""}0 8px 0 rgba(30,18,10,.28)` }}>
      {ic && <span style={{ fontSize: tam * 1.1 }}>{ic}</span>}{txt}
    </div>
  );
}

/* globo de diálogo simple con cola hacia (cx, cy) */
export function Globo({ x, y, w, txt, p, cx, tam = 44 }) {
  if (p <= 0) return null;
  return (
    <div style={{ position: "absolute", left: x - w / 2, top: y, width: w, transformOrigin: `${cx - (x - w / 2)}px 120%`, transform: `scale(${rebote(Math.min(1, p))})`, opacity: Math.min(1, p * 3) }}>
      <div style={{ position: "relative", background: CREMA, border: `7px solid ${TINTA}`, borderRadius: 30, padding: "18px 24px 22px", textAlign: "center", fontFamily: "Sora", fontWeight: 800, fontSize: tam, color: TINTA, lineHeight: 1.12, boxShadow: "0 10px 0 rgba(30,18,10,.25)" }}>
        {txt}
        <div style={{ position: "absolute", left: cx - (x - w / 2) - 22, bottom: -38, width: 0, height: 0, borderLeft: "22px solid transparent", borderRight: "22px solid transparent", borderTop: `40px solid ${TINTA}` }} />
      </div>
    </div>
  );
}

/* cuadrícula en la pared (matriz poder-interés, probabilidad-impacto, trazabilidad): se dibuja celda a celda.
   color(f, c) da el fondo de cada celda (f = 0 es la fila de arriba); ejeX y ejeY rotulan los ejes con flecha. */
export function Cuadricula({ x, y, w, h, filas, cols, p, t = 0, color = () => "#FFFDF6", ejeX, ejeY, brillo = 0, children }) {
  if (p <= 0) return null;
  const cw = w / cols, ch = h / filas;
  const { dy, sq } = caida(Math.min(1, p * 1.4), 700);
  return (
    <div style={{ position: "absolute", left: x, top: y + dy, width: w, height: h, transformOrigin: "50% 100%", transform: `scale(${1 + sq * 0.5}, ${1 - sq})` }}>
      <div style={{ position: "absolute", inset: -14, background: "#FFFDF6", border: `9px solid ${TINTA}`, borderRadius: 18,
        boxShadow: `18px 24px 0 rgba(60,35,15,.22)${brillo ? `, 0 0 ${80 * brillo}px ${26 * brillo}px rgba(255,214,120,${0.8 * brillo})` : ""}` }} />
      {Array.from({ length: filas * cols }, (_, k) => {
        const f = Math.floor(k / cols), c = k % cols;
        const e = clamp01((p - 0.3 - (k / (filas * cols)) * 0.5) * 6);
        return <div key={k} style={{ position: "absolute", left: c * cw + 4, top: f * ch + 4, width: cw - 8, height: ch - 8, borderRadius: 10, background: color(f, c), border: `4px solid rgba(42,30,23,.35)`, opacity: e, transform: `scale(${0.6 + 0.4 * sale(e)})` }} />;
      })}
      {ejeY && <div style={{ position: "absolute", left: -110, top: h / 2, transform: "translate(-50%, -50%) rotate(-90deg)", whiteSpace: "nowrap", fontFamily: "Sora", fontWeight: 800, fontSize: 40, color: TINTA, opacity: clamp01(p * 2 - 0.4) }}>{ejeY} ➜</div>}
      {ejeX && <div style={{ position: "absolute", left: w / 2, top: h + 34, transform: "translateX(-50%)", whiteSpace: "nowrap", fontFamily: "Sora", fontWeight: 800, fontSize: 40, color: TINTA, opacity: clamp01(p * 2 - 0.4) }}>{ejeX} ➜</div>}
      {children}
    </div>
  );
}

export { ROJO3, VERDE3, AZUL3, TINTA, CREMA, MANGO };

/* huecos entre líneas para crearTiempo: n líneas, reto después de la línea r (1-based) → índice r */
export const huecos = (n, r, retoS) => Array.from({ length: n }, (_, i) => (i === r ? retoS + 0.4 : i === r + 1 || i === 1 || i === n - 1 ? 0.25 : 0.3));

/* semáforo con filas {txt, color, t0}: cada luz se enciende en su t0 */
export function Semaforo({ x, y, t, filas, p = 1, esc = 1 }) {
  if (p <= 0) return null;
  return (
    <div style={{ position: "absolute", left: x - 300 * esc, top: y, width: 600 * esc, transform: `scale(${rebote(Math.min(1, p))})`, transformOrigin: "50% 0%", background: "#3A3550", border: `9px solid ${TINTA}`, borderRadius: 34, padding: `${20 * esc}px ${24 * esc}px` }}>
      {filas.map((f, k) => {
        const on = rampa(t, f.t0, 0.3);
        return (
          <div key={k} style={{ display: "flex", alignItems: "center", gap: 24 * esc, margin: `${12 * esc}px 0` }}>
            <div style={{ width: 110 * esc, height: 110 * esc, borderRadius: "50%", border: `7px solid ${TINTA}`, background: on > 0 ? f.color : "#5A5370",
              boxShadow: on > 0 ? `0 0 ${50 * on}px ${14 * on}px ${f.color}` : "none", transform: `scale(${on > 0 ? rebote(Math.min(1, on)) : 1})` }} />
            <div style={{ fontFamily: "Sora", fontWeight: 800, fontSize: 50 * esc, color: "#FFFDF6" }}>{f.txt}</div>
          </div>
        );
      })}
    </div>
  );
}
