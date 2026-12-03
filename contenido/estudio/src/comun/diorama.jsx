/*
 * Kit «diorama» (3-dic-2026): lo sacado de inventa-banco para reutilizarlo en piezas nuevas.
 * Escenario con piso en perspectiva, monedas con volumen que vuelan en arco con squash & stretch,
 * caja fuerte, etiquetas con anticipación y follow-through, flechas que se dibujan, confeti y el
 * bloque «¡Felicidades!». inventa-banco conserva su copia (ya publicado; no se toca).
 */
import { AbsoluteFill } from "remotion";
import { TINTA, MANGO } from "./base.jsx";
import { clamp01, sale, rebote } from "./tiempo.js";
import { CORAL, VERDE } from "./marca.jsx";
import { Polvo, Texto3D, azar, estira, anticipa, sigue, entraSale, arco } from "./pro.jsx";

export const ORO = "#F7C844", ORO_O = "#B8860B";
export const NOCHE = ["#2B2350", "#16112E"];
export const DIA = ["#8FD3FF", "#DDF3FF"];

/* escenario: cielo, piso en perspectiva con baldosas que se pierden al fondo, luz cálida */
export function Escenario({ t, tono = NOCHE, piso = 1180, suelo = ["#3A2F63", "#241C45"], polvo = "255,225,170", children }) {
  return (
    <AbsoluteFill style={{ overflow: "hidden", background: `linear-gradient(${tono[0]}, ${tono[1]})` }}>
      <div style={{ position: "absolute", left: -300, right: -300, top: piso, height: 1100, transformOrigin: "50% 0", transform: "perspective(900px) rotateX(62deg)", background: `repeating-linear-gradient(90deg, rgba(255,255,255,.06) 0 2px, transparent 2px 120px), repeating-linear-gradient(0deg, rgba(255,255,255,.06) 0 2px, transparent 2px 120px), linear-gradient(${suelo[0]}, ${suelo[1]})` }} />
      <div style={{ position: "absolute", left: 0, right: 0, top: piso - 6, height: 12, background: "linear-gradient(rgba(255,220,160,.35), transparent)", filter: "blur(4px)" }} />
      <Polvo t={t} n={16} color={polvo} zona={[80, 300, 920, 900]} />
      {children}
    </AbsoluteFill>
  );
}

/* moneda con canto (volumen) */
export function Moneda({ x, y, w = 90, giro = 0, sx = 1, sy = 1, op = 1 }) {
  const h = w * 0.34;
  return (
    <div style={{ position: "absolute", left: x - w / 2, top: y - h, width: w, height: h * 2, opacity: op, transform: `rotate(${giro}deg) scale(${sx}, ${sy})`, transformOrigin: "50% 100%" }}>
      <div style={{ position: "absolute", left: 0, top: h * 0.35, width: w, height: h * 1.3, borderRadius: "50%", background: ORO_O, border: `5px solid ${TINTA}` }} />
      <div style={{ position: "absolute", left: 0, top: 0, width: w, height: h * 1.3, borderRadius: "50%", background: `radial-gradient(circle at 35% 35%, #FFF1B8, ${ORO})`, border: `5px solid ${TINTA}`, display: "flex", alignItems: "center", justifyContent: "center", fontFamily: "Sora", fontWeight: 800, fontSize: w * 0.3, color: ORO_O }}>$</div>
    </div>
  );
}

/* moneda que vuela en arco de a → b y se aplasta al llegar (squash & stretch) */
export function MonedaVuela({ t, t0, d = 0.6, a, b, alto = 260, w = 80 }) {
  if (t < t0) return null;
  const p = clamp01((t - t0) / d);
  const [x, y] = arco(p, a, b, alto);
  const [sx, sy] = p >= 1 ? estira(t, t0 + d, 0.35, 0.4) : [1 - 0.12 * Math.sin(Math.PI * p), 1 + 0.18 * Math.sin(Math.PI * p)];
  if (p >= 1 && t > t0 + d + 0.45) return null;
  return <Moneda x={x} y={y} w={w} giro={p * 360 * (p < 1 ? 1 : 0)} sx={sx} sy={sy} />;
}

/* caja fuerte con volumen; la puerta gira (con anticipación) */
export function Caja({ x, y, w = 420, t, puerta = 0, brillo = 0, monedas = 0 }) {
  const h = w * 1.05, lado = w * 0.22;
  return (
    <div style={{ position: "absolute", left: x - w / 2, top: y - h, width: w + lado, height: h + lado }}>
      {/* lado (profundidad) */}
      <div style={{ position: "absolute", left: w - 4, top: lado * 0.5, width: lado, height: h, background: "linear-gradient(90deg, #4A5068, #2E3246)", border: `7px solid ${TINTA}`, transform: "skewY(-30deg)", transformOrigin: "0 0" }} />
      <div style={{ position: "absolute", left: lado * 0.5, top: -lado * 0.5 + 6, width: w, height: lado, background: "#6A7290", border: `7px solid ${TINTA}`, transform: "skewX(-55deg)", transformOrigin: "0 100%" }} />
      {/* interior con monedas */}
      <div style={{ position: "absolute", left: 0, top: 0, width: w, height: h, background: "linear-gradient(#20233A, #12141F)", border: `8px solid ${TINTA}`, borderRadius: 10, overflow: "hidden" }}>
        {Array.from({ length: Math.round(monedas) }, (_, k) => (
          <Moneda key={k} x={60 + (k % 5) * 72 + (Math.floor(k / 5) % 2) * 36} y={h - 30 - Math.floor(k / 5) * 34} w={70} />
        ))}
        <div style={{ position: "absolute", inset: 0, background: `radial-gradient(circle at 50% 70%, rgba(247,200,68,${0.35 * brillo}), transparent 70%)` }} />
      </div>
      {/* puerta */}
      <div style={{ position: "absolute", left: 0, top: 0, width: w, height: h, transformOrigin: "0 50%", transform: `perspective(1400px) rotateY(${-100 * puerta}deg)`, background: "linear-gradient(135deg, #8A93B5, #5B6385)", border: `8px solid ${TINTA}`, borderRadius: 10, boxShadow: "inset 0 0 0 18px rgba(0,0,0,.12)" }}>
        <div style={{ position: "absolute", left: w / 2 - 80, top: h / 2 - 80, width: 160, height: 160, borderRadius: "50%", background: "radial-gradient(circle at 40% 35%, #DDE2F2, #8D95B5)", border: `8px solid ${TINTA}`, transform: `rotate(${t * 40}deg)` }}>
          {[0, 1, 2, 3].map((k) => <div key={k} style={{ position: "absolute", left: 72, top: -10, width: 16, height: 180, background: TINTA, borderRadius: 8, transform: `rotate(${k * 45}deg)` }} />)}
        </div>
        <div style={{ position: "absolute", right: 26, top: h / 2 - 50, width: 26, height: 100, background: "#C9CED8", border: `6px solid ${TINTA}`, borderRadius: 10 }} />
      </div>
    </div>
  );
}

/* etiqueta colgante que entra con anticipación y se mece al llegar */
export function Etiqueta({ x, y, t, t0, texto, color = MANGO, tam = 54, giro = -3 }) {
  if (t < t0 - 0.2) return null;
  const a = anticipa(t, t0, 0.15, 0.3);
  const mece = sigue(t, t0 + 0.3, 6, 12, 5);
  return (
    <div style={{ position: "absolute", left: x, top: y, transform: `translate(-50%, ${(1 - a) * -40}px) scale(${0.6 + 0.4 * Math.max(0, a)}) rotate(${giro + mece}deg)`, opacity: clamp01(a * 3 + 0.6), transformOrigin: "50% 0" }}>
      <div style={{ background: color, border: `7px solid ${TINTA}`, borderRadius: 18, padding: "8px 26px 12px", fontFamily: "Sora", fontWeight: 800, fontSize: tam, color: TINTA, whiteSpace: "nowrap", boxShadow: "0 12px 0 rgba(0,0,0,.3)" }}>{texto}</div>
    </div>
  );
}

/* flecha curva dibujándose */
export function Flecha({ p, d, color = "#fff", ancho = 12 }) {
  if (p <= 0) return null;
  return (
    <svg width="1080" height="1920" style={{ position: "absolute", inset: 0, overflow: "visible" }}>
      <path d={d} fill="none" stroke={TINTA} strokeWidth={ancho + 10} strokeLinecap="round" pathLength="1" strokeDasharray="1 1" strokeDashoffset={1 - entraSale(p)} />
      <path d={d} fill="none" stroke={color} strokeWidth={ancho} strokeLinecap="round" pathLength="1" strokeDasharray="1 1" strokeDashoffset={1 - entraSale(p)} />
    </svg>
  );
}

/* cronómetro del gancho */
export function Cronometro({ x, y, t, w = 230 }) {
  const seg = Math.max(0, 30 - Math.floor(t * 4));
  return (
    <div style={{ position: "absolute", left: x - w / 2, top: y - w / 2, width: w, height: w }}>
      <div style={{ position: "absolute", left: w / 2 - 22, top: -34, width: 44, height: 40, background: "#C9CED8", border: `6px solid ${TINTA}`, borderRadius: 8 }} />
      <div style={{ position: "absolute", inset: 0, borderRadius: "50%", background: "radial-gradient(circle at 40% 35%, #FFFFFF, #DDE2F2)", border: `10px solid ${TINTA}`, display: "flex", alignItems: "center", justifyContent: "center", fontFamily: "Sora", fontWeight: 800, fontSize: w * 0.34, color: CORAL }}>{seg}s</div>
    </div>
  );
}


/* confeti que sale en arcos desde (x0, y0), gira y cae */
export function Confeti({ t, t0, n = 40, x0 = 540, y0 = 600 }) {
  if (t <= t0) return null;
  const g = t - t0;
  return Array.from({ length: n }, (_, k) => {
    const xi = x0 + (azar(k) - 0.5) * 300, vx = (azar(k + 9) - 0.5) * 1400, vy = -900 - azar(k + 3) * 700;
    const x = xi + vx * g * 0.6, y = y0 + vy * g + 1400 * g * g;
    if (y > 1900) return null;
    return <div key={k} style={{ position: "absolute", left: x, top: y, width: 18, height: 30, background: [ORO, CORAL, "#6FD3FF", VERDE, "#fff"][k % 5], border: `3px solid ${TINTA}`, transform: `rotate(${g * 500 * (k % 2 ? 1 : -1) + k * 30}deg) scaleX(${Math.cos(g * 12 + k)})` }} />;
  });
}

/* «¡FELICIDADES!» que entra con impacto (sobre-escala y asienta) y la línea «acabas de crear…» */
export function Felicidades({ t, hit, linea, tLinea, y = 270, color = ORO, lado = ORO_O, tam = 108 }) {
  if (t < hit) return null;
  const g = t - hit;
  const s = g < 0.18 ? 1.8 - 0.8 * sale(g / 0.18) : 1 + 0.03 * Math.sin(g * 5);
  return (
    <div style={{ position: "absolute", left: 0, right: 0, top: y, display: "flex", flexDirection: "column", alignItems: "center", transform: `scale(${s})` }}>
      <Texto3D tam={tam} color={color} lado={lado} prof={12}>¡FELICIDADES!</Texto3D>
      {linea && <div style={{ marginTop: 12, fontFamily: "Sora", fontWeight: 800, fontSize: 54, color: "#fff", textShadow: `0 5px 0 ${TINTA}`, opacity: clamp01((t - (tLinea ?? hit + 0.4)) / 0.3) }}>{linea}</div>}
    </div>
  );
}

/* cartel de definición (rebota al entrar); titulo puede cambiar con un golpe */
export function Cartel({ x = 540, y, p, titulo, sub, color = MANGO, golpe = 0 }) {
  if (p <= 0) return null;
  const r = rebote(p);
  return (
    <div style={{ position: "absolute", left: x, top: y, transform: `translateX(-50%) scale(${Math.max(0, r)})` }}>
      <div style={{ background: color, border: `8px solid ${TINTA}`, borderRadius: 24, padding: "8px 34px 12px", textAlign: "center", boxShadow: "0 14px 0 rgba(0,0,0,.35)" }}>
        <div style={{ fontFamily: "Sora", fontWeight: 800, fontSize: 64, color: TINTA, whiteSpace: "nowrap", transform: `scale(${1 + 0.35 * golpe})` }}>{titulo}</div>
        {sub && <div style={{ fontFamily: "Sora", fontWeight: 800, fontSize: 40, color: TINTA, whiteSpace: "nowrap" }}>{sub}</div>}
      </div>
    </div>
  );
}
