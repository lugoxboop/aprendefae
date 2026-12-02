/* Piezas de los microvideos de Logística (Tomás, la fábrica de techos; Lía, la bodega de cafeteras). */
import { TINTA, CREMA, MANGO, Mascota, Sombra } from "../../comun/base.jsx";
import { clamp01, lerp, sale, rampa, rebote, pulso } from "../../comun/tiempo.js";
import { TEJA, TEJA_OSC, VERDE3, ROJO3, AZUL3, miles } from "../../comun/v3.jsx";

export const MESES = ["Ene", "Feb", "Mar", "Abr", "May", "Jun"];
export const DEM = [900, 700, 800, 1200, 1500, 1100];
export const DIAS = [22, 18, 21, 21, 22, 20];
export const DIARIA = [41, 39, 38, 57, 68, 55];

/* Personaje con su sombra en el piso */
export function Actor({ esp, x, y = 1515, alto = 380, t, ...r }) {
  const w = alto * 0.62;
  return (<>
    <Sombra x={x} y={y - 4 - (r.salto || 0) * 0} w={w * (1 - 0.0015 * (r.salto || 0))} />
    <Mascota esp={esp} x={x} y={y} alto={alto} t={t} {...r} />
  </>);
}

/* Pizarrón blanco colgado de la pared (las gráficas viven aquí, dentro de la escena) */
export function Pizarron({ x, y, w, h, p = 1, children, titulo }) {
  if (p <= 0) return null;
  return (
    <div style={{ position: "absolute", left: x - w / 2, top: y, width: w, height: h, transform: `scale(${rebote(Math.min(1, p))})`, transformOrigin: "50% 0%" }}>
      <div style={{ position: "absolute", left: w * 0.2, top: -60, width: 8, height: 64, background: TINTA }} />
      <div style={{ position: "absolute", left: w * 0.8, top: -60, width: 8, height: 64, background: TINTA }} />
      <div style={{ position: "absolute", inset: 0, background: "#FBFBF7", border: `10px solid #5A6670`, borderRadius: 18, boxShadow: "0 18px 0 rgba(30,18,10,.25), inset 0 0 0 4px #fff" }} />
      {titulo && <div style={{ position: "absolute", left: 0, right: 0, top: 14, textAlign: "center", fontFamily: "Caveat", fontWeight: 700, fontSize: 56, color: TINTA }}>{titulo}</div>}
      <div style={{ position: "absolute", inset: 0 }}>{children}</div>
    </div>
  );
}

/*
 * Barras por mes dentro del pizarrón. vals: números; max: escala; pB(k): avance de cada barra;
 * linea: valor de una línea punteada (promedio) con su avance pL; etiquetas encima opcionales.
 */
export function Barras({ w, h, vals, max, pB, linea, pL = 0, etiq = MESES, txt = (v) => miles(v), color = (k) => TEJA, top = 90, marca = -1, pie }) {
  const n = vals.length, ancho = (w - 120) / n;
  const base = h - 70;
  const alto = (v) => ((base - top) * v) / max;
  return (
    <div style={{ position: "absolute", inset: 0, fontFamily: "Sora", fontWeight: 800, color: TINTA }}>
      <div style={{ position: "absolute", left: 50, top: base, width: w - 100, height: 6, background: TINTA }} />
      {vals.map((v, k) => {
        const q = sale(clamp01(pB(k)));
        const hh = alto(v) * q;
        const x = 60 + k * ancho + ancho * 0.15;
        const resalta = k === marca;
        return (
          <div key={k}>
            <div style={{ position: "absolute", left: x, top: base - hh, width: ancho * 0.7, height: hh, background: color(k), border: `6px solid ${TINTA}`, borderBottom: "none", borderRadius: "12px 12px 0 0", boxSizing: "border-box", boxShadow: resalta ? `0 0 0 8px ${MANGO}` : "inset -10px 0 0 rgba(0,0,0,.12)" }} />
            {q > 0.6 && <div style={{ position: "absolute", left: x - 20, width: ancho * 0.7 + 40, top: base - hh - 52, textAlign: "center", fontSize: 38, opacity: clamp01((q - 0.6) * 3) }}>{txt(v, k)}</div>}
            <div style={{ position: "absolute", left: x - 20, width: ancho * 0.7 + 40, top: base + 12, textAlign: "center", fontSize: 32 }}>{etiq[k]}</div>
            {pie && <div style={{ position: "absolute", left: x - 20, width: ancho * 0.7 + 40, top: base + 52, textAlign: "center", fontSize: 26, color: "#6B5B4E" }}>{pie(k)}</div>}
          </div>
        );
      })}
      {linea != null && pL > 0 && (
        <div style={{ position: "absolute", left: 50, top: base - alto(linea) - 3, width: (w - 100) * sale(pL), height: 0, borderTop: `7px dashed ${AZUL3}` }}>
          <div style={{ position: "absolute", right: -48, top: -30, background: AZUL3, color: "#fff", borderRadius: 14, padding: "2px 14px 6px", fontSize: 36, opacity: clamp01(pL * 2 - 1) }}>{linea}</div>
        </div>
      )}
    </div>
  );
}

/* Tarjeta de cálculo: «700 ÷ 18 = 39» con resultado que entra con golpe */
export function Calculo({ x, y, partes, res, p, pr, tam = 64, fondo = CREMA, giro = 0 }) {
  if (p <= 0) return null;
  return (
    <div style={{ position: "absolute", left: x, top: y, transform: `translate(-50%, -50%) scale(${rebote(Math.min(1, p))}) rotate(${giro}deg)`, opacity: Math.min(1, p * 3), whiteSpace: "nowrap", fontFamily: "Sora", fontWeight: 800, fontSize: tam, color: TINTA, background: fondo, border: `7px solid ${TINTA}`, borderRadius: 26, padding: "10px 30px 14px", boxShadow: "0 10px 0 rgba(30,18,10,.28)", display: "flex", gap: 18, alignItems: "baseline" }}>
      <span>{partes}</span>
      {pr > 0 && <span style={{ display: "inline-block", color: "#fff", background: VERDE3, borderRadius: 18, padding: "0 18px 4px", border: `5px solid ${TINTA}`, transform: `scale(${rebote(Math.min(1, pr))})` }}>{res}</span>}
    </div>
  );
}

/* Fila de trabajadores (hámsters con casco); n puede ser decimal: el último sale a medias */
export function Cuadrilla({ x, y, n, t, alto = 150, sep = 92, entra = 1, sale: salen = 0, col = 10, cara = "feliz" }) {
  const lista = [];
  const total = Math.ceil(n);
  for (let k = 0; k < total; k++) {
    const fila = Math.floor(k / col), c = k % col;
    const vis = clamp01(entra * total - k);
    if (vis <= 0) continue;
    const parcial = k === total - 1 && n % 1 > 0;
    const fuera = k >= total - salen;
    lista.push(
      <div key={k} style={{ position: "absolute", left: 0, top: 0, opacity: fuera ? 0.25 : parcial ? 0.6 : 1 }}>
        <Sombra x={x + c * sep} y={y + fila * (alto * 0.55) - 2} w={alto * 0.5} />
        <Mascota esp="conejo-casco" x={x + c * sep} y={y + fila * (alto * 0.55)} alto={alto * (parcial ? 0.85 : 1)} t={t} semilla={k * 1.7} cara={fuera ? "triste" : cara} salto={18 * (1 - rebote(vis))} />
      </div>
    );
  }
  return <>{lista}</>;
}

/* Bodega: estante que se llena; nivel = unidades, max = capacidad visual */
export function Bodega({ x, y, w = 360, h = 520, nivel, max = 700, etiqueta = true }) {
  const q = clamp01(nivel / max);
  const filas = 7;
  return (
    <div style={{ position: "absolute", left: x - w / 2, top: y - h, width: w, height: h }}>
      <div style={{ position: "absolute", inset: 0, background: "#F4EBDD", border: `8px solid ${TINTA}`, borderRadius: 16 }} />
      {Array.from({ length: filas }, (_, k) => {
        const lleno = clamp01(q * filas - k);
        return lleno <= 0 ? null : (
          <div key={k} style={{ position: "absolute", left: 16, bottom: 14 + k * ((h - 28) / filas), width: (w - 32) * lleno, height: (h - 28) / filas - 8, background: k % 2 ? TEJA : TEJA_OSC, border: `5px solid ${TINTA}`, borderRadius: 10, boxSizing: "border-box" }} />
        );
      })}
      {etiqueta && <div style={{ position: "absolute", left: 0, right: 0, top: -84, textAlign: "center", fontFamily: "Sora", fontWeight: 800, fontSize: 60, color: TINTA }}>{miles(Math.round(nivel))}</div>}
    </div>
  );
}

/* Documento con sello (plan agregado) */
export function Plan({ x, y, w = 420, p, sello = 0, titulo = "PLAN AGREGADO", lineas = 5 }) {
  if (p <= 0) return null;
  return (
    <div style={{ position: "absolute", left: x - w / 2, top: y, width: w, height: w * 1.25, transform: `scale(${rebote(Math.min(1, p))}) rotate(-3deg)`, transformOrigin: "50% 100%" }}>
      <div style={{ position: "absolute", inset: 0, background: "#fff", border: `8px solid ${TINTA}`, borderRadius: 18, boxShadow: "0 14px 0 rgba(30,18,10,.25)" }} />
      <div style={{ position: "absolute", left: 0, right: 0, top: 30, textAlign: "center", fontFamily: "Sora", fontWeight: 800, fontSize: w * 0.085, color: TINTA }}>{titulo}</div>
      {Array.from({ length: lineas }, (_, k) => <div key={k} style={{ position: "absolute", left: w * 0.12, top: 130 + k * 64, width: w * (0.76 - (k % 2) * 0.18), height: 16, borderRadius: 8, background: "#D9CFC2" }} />)}
      {sello > 0 && <div style={{ position: "absolute", right: -30, bottom: 20, width: 190, height: 190, borderRadius: "50%", border: `12px solid ${VERDE3}`, color: VERDE3, display: "flex", alignItems: "center", justifyContent: "center", fontFamily: "Sora", fontWeight: 800, fontSize: 44, transform: `rotate(-14deg) scale(${lerp(2.2, 1, sale(sello))})`, opacity: Math.min(1, sello * 2), background: "rgba(255,255,255,.7)" }}>LISTO</div>}
    </div>
  );
}

/* Palanca de un tablero: icono, nombre y una palanca que baja cuando se activa */
export function Palanca({ x, y, ic, txt, p, activa = 0, tam = 1 }) {
  if (p <= 0) return null;
  const giro = lerp(-35, 35, sale(clamp01(activa)));
  return (
    <div style={{ position: "absolute", left: x, top: y, transform: `translate(-50%, -50%) scale(${rebote(Math.min(1, p)) * tam})`, opacity: Math.min(1, p * 3), width: 200, height: 260 }}>
      <div style={{ position: "absolute", left: 30, top: 120, width: 140, height: 110, background: "#5C6770", border: `7px solid ${TINTA}`, borderRadius: 18 }} />
      <div style={{ position: "absolute", left: 92, top: 40, width: 16, height: 110, background: "#9AA5AD", border: `5px solid ${TINTA}`, transformOrigin: "50% 100%", transform: `rotate(${giro}deg)`, borderRadius: 8 }}>
        <div style={{ position: "absolute", left: -22, top: -40, width: 50, height: 50, borderRadius: "50%", background: activa > 0.5 ? VERDE3 : ROJO3, border: `5px solid ${TINTA}` }} />
      </div>
      <div style={{ position: "absolute", left: 0, right: 0, top: 128, textAlign: "center", fontSize: 54 }}>{ic}</div>
      <div style={{ position: "absolute", left: -4, right: -4, top: 236, textAlign: "center", fontFamily: "Sora", fontWeight: 800, fontSize: 30, lineHeight: 1.05, color: TINTA, background: CREMA, border: `5px solid ${TINTA}`, borderRadius: 14, padding: "4px 6px 7px", whiteSpace: "normal", overflowWrap: "normal" }}>{txt}</div>
    </div>
  );
}

/* Tabla tipo hoja de cálculo (lo que el estudiante va a armar en Excel) */
export function Hoja({ x, y, cols, filas, anchos, p = 1, pf = () => 1, resalta = -1, tam = 34, titulo }) {
  if (p <= 0) return null;
  const W = anchos.reduce((a, b) => a + b, 0);
  return (
    <div style={{ position: "absolute", left: x - W / 2, top: y, width: W, transform: `scale(${rebote(Math.min(1, p))})`, transformOrigin: "50% 0", fontFamily: "Inter", fontWeight: 700, fontSize: tam, color: TINTA }}>
      {titulo && <div style={{ background: "#1D6F42", color: "#fff", fontFamily: "Sora", fontWeight: 800, padding: "6px 16px 8px", borderRadius: "14px 14px 0 0", border: `6px solid ${TINTA}`, borderBottom: "none", fontSize: tam * 0.95 }}>{titulo}</div>}
      <div style={{ border: `6px solid ${TINTA}`, borderRadius: titulo ? "0 0 14px 14px" : 14, overflow: "hidden", background: "#fff", boxShadow: "0 12px 0 rgba(30,18,10,.25)" }}>
        <div style={{ display: "flex", background: "#E7F2EA" }}>{cols.map((c, j) => <div key={j} style={{ width: anchos[j], padding: "6px 8px", textAlign: "center", borderRight: j < cols.length - 1 ? "3px solid #B7C9BC" : "none", fontWeight: 800, fontSize: tam * 0.8 }}>{c}</div>)}</div>
        {filas.map((f, i) => {
          const q = clamp01(pf(i));
          return (
            <div key={i} style={{ display: "flex", borderTop: "3px solid #D5E2D8", background: i === resalta ? "#FFF1C4" : "#fff" }}>
              {f.map((c, j) => <div key={j} style={{ width: anchos[j], padding: "5px 8px", textAlign: j ? "right" : "left", borderRight: j < f.length - 1 ? "3px solid #E3ECE5" : "none", opacity: j === 0 ? 1 : q, transform: `translateY(${(1 - sale(q)) * 10}px)` }}>{c}</div>)}
            </div>
          );
        })}
      </div>
    </div>
  );
}


/*
 * Gráfica de líneas dentro del pizarrón. series: [{vals (null = sin dato), color, p (avance 0-1),
 * grosor, puntos, guion}]; la línea se dibuja de izquierda a derecha con p.
 */
export function Lineas({ w, h, series, min = 0, max, top = 100, etiq = [], n: nTot }) {
  const n = nTot || Math.max(...series.map((s) => s.vals.length));
  const base = h - 70;
  const X = (i) => 70 + (i * (w - 140)) / (n - 1);
  const Y = (v) => base - ((base - top) * (v - min)) / (max - min);
  return (
    <div style={{ position: "absolute", inset: 0 }}>
      <div style={{ position: "absolute", left: 50, top: base, width: w - 100, height: 6, background: TINTA }} />
      {etiq.map((e, i) => e == null ? null : <div key={i} style={{ position: "absolute", left: X(i) - 40, width: 80, top: base + 12, textAlign: "center", fontFamily: "Sora", fontWeight: 800, fontSize: 26, color: TINTA }}>{e}</div>)}
      <svg width={w} height={h} style={{ position: "absolute", inset: 0, overflow: "visible" }}>
        {series.map((s, k) => {
          const pts = s.vals.map((v, i) => (v == null ? null : [X(i), Y(v)])).filter(Boolean);
          if (!pts.length || (s.p ?? 1) <= 0) return null;
          const d = pts.map((q, i) => `${i ? "L" : "M"}${q[0]},${q[1]}`).join(" ");
          const p = clamp01(s.p ?? 1);
          const vis = Math.max(1, Math.ceil(p * pts.length));
          return (
            <g key={k}>
              <path d={d} pathLength="1" fill="none" stroke={s.color} strokeWidth={s.grosor || 9} strokeLinejoin="round" strokeLinecap="round" strokeDasharray={s.guion ? "0.012 0.012" : "1 1"} strokeDashoffset={s.guion ? 0 : 1 - p} opacity={s.guion ? p : 1} />
              {s.puntos && pts.slice(0, vis).map((q, i) => <circle key={i} cx={q[0]} cy={q[1]} r={s.puntos} fill={s.color} stroke={TINTA} strokeWidth={4} />)}
            </g>
          );
        })}
      </svg>
    </div>
  );
}

export { clamp01, lerp, sale, rampa, rebote, pulso };

/* Tarjeta con icono, título y pie (tipos, técnicas, notas de ventas). marca: borde de color cuando se elige. */
export function Tarjeta({ x, y, w = 420, ic, titulo, sub, p, fondo = CREMA, marca = null, giro = 0, tam = 44 }) {
  if (p <= 0) return null;
  return (
    <div style={{ position: "absolute", left: x - w / 2, top: y, width: w, transform: `scale(${rebote(Math.min(1, p))}) rotate(${giro}deg)`, transformOrigin: "50% 50%", opacity: Math.min(1, p * 3),
      background: fondo, border: `7px solid ${TINTA}`, borderRadius: 24, boxShadow: marca ? `0 0 0 9px ${marca}, 0 12px 0 rgba(30,18,10,.25)` : "0 12px 0 rgba(30,18,10,.25)", padding: "14px 18px 18px", boxSizing: "border-box", textAlign: "center", fontFamily: "Sora", fontWeight: 800, color: TINTA }}>
      {ic && <div style={{ fontSize: tam * 1.5, lineHeight: 1.1 }}>{ic}</div>}
      {titulo && <div style={{ fontSize: tam, lineHeight: 1.1 }}>{titulo}</div>}
      {sub && <div style={{ fontFamily: "Inter", fontWeight: 700, fontSize: tam * 0.62, lineHeight: 1.2, marginTop: 6, color: "#5A4A3E" }}>{sub}</div>}
    </div>
  );
}
