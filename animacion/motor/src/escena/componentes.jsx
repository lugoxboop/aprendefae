/*
 * Piezas de escena comunes a todos los videos:
 *   <Lienzo>     svg raíz 1080×1920 con la piel y la hora
 *   <Capa p>     capa de fondo a una profundidad (parallax: regla v3, ≥3 capas)
 *   <Luz>        foco de luz, viñeta y grano (piel chibi) o papel de cuaderno (piel cuaderno)
 *   <Cosa>       un objeto que se mueve con trayecto, aplasta al caer y tiene su sombra
 *   <Subtitulos> grandes, palabra activa resaltada, dentro de la zona segura
 *   <Reto>       pausa que reta: «¿A o B?» con cuenta regresiva
 *   Efectos de cómic: <Golpe> <Signo> <Polvo> <Velocidad> <Zz> <Destello> <Emanata> <Confeti>
 */
import React from "react";
import { usePiel, GRAFITO, useUid } from "../pieles/piel.jsx";
import { TINTA } from "../rig/especies.js";
import { transformaCapa } from "./camara.js";
import { CURVAS, clamp01 } from "../nucleo/curvas.js";
import { azar } from "../nucleo/azar.js";

export const ANCHO = 1080, ALTO = 1920;
/* zona segura vertical (TikTok, Reels, Shorts): arriba 8 %, abajo 22 %, lados 6 % y 13 % a la derecha */
export const ZONA_SEGURA = { x0: 64, x1: ANCHO - 140, y0: 150, y1: ALTO - 420 };

export function Capa({ cam, p, children }) {
  const { svg } = transformaCapa(cam, p, ANCHO, ALTO);
  return <g transform={svg} data-capa={p}>{children}</g>;
}

export function Luz({ t, foco = [700, 600], tinte = "#FFD9A0", fuerza = 1 }) {
  const piel = usePiel();
  const uid = useUid("luz");
  if (piel.nombre === "cuaderno") {
    // la hoja: renglones azules, margen rojo y un poco de textura de papel
    return (
      <g pointerEvents="none">
        <defs>
          <filter id={uid + "p"}><feTurbulence type="fractalNoise" baseFrequency="0.8" numOctaves="2" seed="3" /><feColorMatrix values="0 0 0 0 0.3  0 0 0 0 0.28  0 0 0 0 0.25  0 0 0 0.07 0" /></filter>
        </defs>
        <rect width={ANCHO} height={ALTO} filter={`url(#${uid}p)`} />
      </g>
    );
  }
  const grano = Math.floor(t * 24) % 9;
  return (
    <g pointerEvents="none">
      <defs>
        <radialGradient id={uid + "f"} cx={foco[0] / ANCHO} cy={foco[1] / ALTO} r="0.75">
          <stop offset="0" stopColor={tinte} stopOpacity={0.38 * fuerza} />
          <stop offset="0.5" stopColor={tinte} stopOpacity={0.08 * fuerza} />
          <stop offset="1" stopColor={tinte} stopOpacity="0" />
        </radialGradient>
        <radialGradient id={uid + "v"} cx="0.5" cy="0.45" r="0.78">
          <stop offset="0.55" stopColor="#120A04" stopOpacity="0" />
          <stop offset="1" stopColor="#120A04" stopOpacity={0.5} />
        </radialGradient>
        <filter id={uid + "g"}><feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="1" seed={grano} /><feColorMatrix values="0 0 0 0 0.5  0 0 0 0 0.5  0 0 0 0 0.5  0 0 0 0.09 0" /></filter>
      </defs>
      <rect width={ANCHO} height={ALTO} fill={`url(#${uid}f)`} style={{ mixBlendMode: "screen" }} />
      <rect width={ANCHO} height={ALTO} fill={`url(#${uid}v)`} />
      <rect width={ANCHO} height={ALTO} filter={`url(#${uid}g)`} />
    </g>
  );
}

/* Papel de cuaderno como fondo (piel cuaderno): va en la capa más lejana */
export function HojaCuaderno() {
  return (
    <g>
      <rect x={-400} y={-400} width={ANCHO + 800} height={ALTO + 800} fill="#FBF8EF" />
      {Array.from({ length: 50 }, (_, i) => <line key={i} x1={-400} x2={ANCHO + 400} y1={-300 + i * 56} y2={-300 + i * 56} stroke="#9EC3E6" strokeWidth={3} opacity={0.7} />)}
      <line x1={120} x2={120} y1={-400} y2={ALTO + 400} stroke="#E88B8B" strokeWidth={4} />
    </g>
  );
}

/* un objeto con trayecto: sombra automática y aplastar/estirar al caer */
export function Cosa({ t, tr, impactos = [], escala = 1, giro = 0, sombra = 1, anchoSombra = 200, aparece = -Infinity, dibuja = 1, children }) {
  if (t < aparece) return null;
  const p = tr(t);
  let aplasta = 0;
  for (const g of impactos) {
    const d = t - g.t;
    if (d >= 0 && d < 0.6) aplasta += (g.f ?? 1) * 0.2 * Math.exp(-d * 9) * Math.cos(d * 24);
  }
  const sy = 1 - aplasta, sx = 1 / sy;
  const piso = p.piso ?? p.y;
  const alto = Math.max(0, piso - p.y);
  return (
    <g>
      {sombra > 0 && <ellipse cx={p.x} cy={piso + 4} rx={anchoSombra * escala * Math.max(0.35, 1 - alto / 1400)} ry={anchoSombra * 0.17 * escala * Math.max(0.35, 1 - alto / 1400)} fill="#1A1008" opacity={0.22 * sombra * Math.max(0.2, 1 - alto / 1100) * dibuja} />}
      <g transform={`translate(${p.x.toFixed(2)} ${p.y.toFixed(2)}) scale(${(escala * sx).toFixed(4)} ${(escala * sy).toFixed(4)}) rotate(${giro.toFixed(2)})`}>{children}</g>
    </g>
  );
}

/* ── subtítulos ── */
export function Subtitulos({ t, frases, y = 1330, tam = 66, color = "#FFFFFF", resalta = "#FFD23F", hasta = Infinity }) {
  const piel = usePiel();
  // «hasta»: el último subtítulo se va antes del final para que el bucle empalme limpio
  const f = t > hasta ? null : frases.find((fr) => t >= fr.ini - 0.08 && t <= fr.fin + 0.35);
  if (!f) return null;
  const entra = CURVAS.rebote(clamp01((t - f.ini + 0.08) / 0.18));
  const cuaderno = piel.nombre === "cuaderno";
  return (
    <div style={{ position: "absolute", left: ZONA_SEGURA.x0, right: ANCHO - ZONA_SEGURA.x1, top: y, display: "flex", justifyContent: "center", transform: `scale(${0.85 + 0.15 * entra})`, opacity: Math.min(1, entra * 2) }} data-subtitulo="1">
      <div style={{
        fontFamily: cuaderno ? "Caveat" : "Sora", fontWeight: 800, fontSize: cuaderno ? tam * 1.25 : tam, lineHeight: 1.12, textAlign: "center",
        color: cuaderno ? GRAFITO : color, padding: "14px 26px", borderRadius: 26,
        background: cuaderno ? "rgba(255,248,200,0.85)" : "rgba(20,12,6,0.55)",
        WebkitTextStroke: cuaderno ? 0 : "2px rgba(0,0,0,0.25)", maxWidth: ZONA_SEGURA.x1 - ZONA_SEGURA.x0,
        display: "flex", flexWrap: "wrap", justifyContent: "center",
      }}>
        {f.palabras.map((p, i) => {
          const activa = t >= p.ini && t <= p.fin + 0.12;
          return <span key={i} style={{ color: activa ? (cuaderno ? "#C0392B" : resalta) : undefined, display: "inline-block", margin: "0 10px", transform: activa ? "translateY(-4px) scale(1.06)" : "none" }}>{p.w}</span>;
        })}
      </div>
    </div>
  );
}

/* ── pausa que reta: ¿A o B? con cuenta regresiva ── */
export function Reto({ t, ini, fin, a, b, correcta = "B", revela }) {
  const piel = usePiel();
  if (t < ini - 0.3 || (revela !== undefined && t > revela + 2.2)) return null;
  const cuaderno = piel.nombre === "cuaderno";
  const entra = CURVAS.rebote(clamp01((t - ini + 0.3) / 0.35));
  const dur = fin - ini;
  const resta = Math.max(0, Math.ceil(fin - t));
  const p = clamp01((t - ini) / dur);
  const tic = t >= ini && t < fin ? 1 + 0.18 * Math.exp(-((t - ini) % 1) * 7) : 1;
  const revelado = revela !== undefined && t >= revela;
  const sale = revela !== undefined ? clamp01((t - revela - 1.7) / 0.4) : 0;
  const tarjeta = (letra, texto, i) => {
    const gana = revelado && letra === correcta;
    const pierde = revelado && letra !== correcta;
    return (
      <div key={letra} style={{
        width: 440, minHeight: 290, borderRadius: 34, padding: "26px 26px", boxSizing: "border-box",
        background: gana ? "#2EAD6B" : cuaderno ? "#FFFDF5" : "#FFF7E8", color: gana ? "#fff" : "#231A14",
        border: `8px solid ${cuaderno ? GRAFITO : TINTA}`, boxShadow: "0 14px 0 rgba(0,0,0,0.25)",
        transform: `translateY(${(1 - entra) * 500 * (i ? 1.2 : 1)}px) rotate(${(i ? 3 : -3) + (gana ? Math.sin(t * 20) * 2 * Math.exp(-(t - revela) * 3) : 0)}deg) scale(${gana ? 1.08 : pierde ? 0.9 : 1})`,
        opacity: pierde ? 0.45 : 1, fontFamily: cuaderno ? "Caveat" : "Sora", textAlign: "center",
      }}>
        <div style={{ fontSize: 84, fontWeight: 800, lineHeight: 1 }}>{letra}</div>
        <div style={{ fontSize: cuaderno ? 50 : 40, fontWeight: 700, lineHeight: 1.15, marginTop: 10 }}>{texto}</div>
      </div>
    );
  };
  return (
    <div style={{ position: "absolute", left: 0, right: 0, top: 260, display: "flex", flexDirection: "column", alignItems: "center", gap: 28, opacity: 1 - sale }}>
      <div style={{ display: "flex", gap: 36 }}>{tarjeta("A", a, 0)}{tarjeta("B", b, 1)}</div>
      {t >= ini && t < fin && (
        <div style={{ width: 150, height: 150, borderRadius: 75, background: "#E5533D", color: "#fff", display: "flex", alignItems: "center", justifyContent: "center", fontFamily: "Sora", fontWeight: 800, fontSize: 92, transform: `scale(${tic})`, border: `8px solid ${TINTA}`, boxShadow: `0 0 0 ${10 + 30 * (1 - p)}px rgba(229,83,61,0.25)` }}>{resta}</div>
      )}
    </div>
  );
}

/* ── efectos de cómic ── */
const vida = (t, ini, dur) => (t < ini || t > ini + dur ? -1 : (t - ini) / dur);

export function Golpe({ t, ini, x, y, texto = "¡PUM!", tam = 1, color = "#FFD23F", dur = 0.7 }) {
  const piel = usePiel();
  const v = vida(t, ini, dur);
  if (v < 0) return null;
  const s = tam * CURVAS.rebote(clamp01(v * 4)) * (1 - clamp01((v - 0.75) * 4));
  const pts = Array.from({ length: 24 }, (_, i) => {
    const a = (i / 24) * Math.PI * 2, r = i % 2 ? 120 : 210 + (i % 4 === 0 ? 40 : 0);
    return `${(Math.cos(a) * r).toFixed(1)},${(Math.sin(a) * r).toFixed(1)}`;
  }).join(" ");
  return (
    <g transform={`translate(${x} ${y}) scale(${s}) rotate(${-8 + v * 10})`}>
      <polygon points={pts} fill={color} stroke={piel.nombre === "cuaderno" ? GRAFITO : TINTA} strokeWidth={12} strokeLinejoin="round" filter={piel.nombre === "cuaderno" ? "url(#lapiz-tiembla)" : undefined} />
      <text textAnchor="middle" y={26} fontFamily={piel.nombre === "cuaderno" ? "Caveat" : "Sora"} fontWeight={800} fontSize={86} fill="#E5533D" stroke={TINTA} strokeWidth={6} paintOrder="stroke">{texto}</text>
    </g>
  );
}

export function Signo({ t, ini, x, y, signo = "!", dur = 1.1, color = "#E5533D", tam = 1 }) {
  const v = vida(t, ini, dur);
  if (v < 0) return null;
  const s = tam * CURVAS.elastico(clamp01(v * 3)) * (1 - clamp01((v - 0.8) * 5));
  return (
    <g transform={`translate(${x} ${y - 30 * v}) scale(${s}) rotate(${Math.sin(v * 12) * 8})`}>
      <text textAnchor="middle" fontFamily="Sora" fontWeight={800} fontSize={170} fill={color} stroke={TINTA} strokeWidth={12} paintOrder="stroke">{signo}</text>
    </g>
  );
}

export function Polvo({ t, ini, x, y, ancho = 1, dur = 0.8, semilla = 1 }) {
  const v = vida(t, ini, dur);
  if (v < 0) return null;
  const r = azar(semilla);
  const nubes = Array.from({ length: 14 }, (_, i) => {
    const a = Math.PI + (i / 13) * Math.PI + (r() - 0.5) * 0.3; // abanico hacia arriba y a los lados
    return { dx: Math.cos(a) * (120 + r() * 160) * ancho, dy: Math.sin(a) * (60 + r() * 120), rr: 26 + r() * 46, d: r() * 0.15 };
  });
  const sale = CURVAS.sale(v);
  return (
    <g opacity={Math.min(1, (1 - v) * 1.6)} pointerEvents="none">
      {nubes.map((n, i) => {
        const k = CURVAS.sale(clamp01((v - n.d) / (1 - n.d)));
        return <circle key={i} cx={x + n.dx * k} cy={y + n.dy * k - 30 * k} r={n.rr * (0.3 + k * 0.8)} fill="#FBF1DE" stroke={TINTA} strokeWidth={6} strokeOpacity={0.6} />;
      })}
    </g>
  );
}

export function Velocidad({ t, ini, fin, x, y, dir = -1, alto = 300 }) {
  if (t < ini || t > fin) return null;
  const r = azar(Math.floor(t * 15));
  return (
    <g stroke={TINTA} strokeWidth={10} strokeLinecap="round" opacity={0.6}>
      {Array.from({ length: 5 }, (_, i) => {
        const yy = y - alto / 2 + (i + r() * 0.5) * (alto / 5);
        const l = 90 + r() * 120;
        return <line key={i} x1={x + dir * 60} y1={yy} x2={x + dir * (60 + l)} y2={yy} />;
      })}
    </g>
  );
}

export function Zz({ t, x, y }) {
  return (
    <g fontFamily="Sora" fontWeight={800} fill="#6B8BD6" stroke={TINTA} strokeWidth={5} paintOrder="stroke">
      {[0, 1, 2].map((i) => {
        const v = ((t * 0.6 + i / 3) % 1);
        return <text key={i} x={x + v * 80 + i * 10} y={y - v * 200} fontSize={50 + 30 * v} opacity={Math.sin(v * Math.PI)}>z</text>;
      })}
    </g>
  );
}

export function Destello({ t, ini, dur = 0.25, color = "#FFFFFF", fuerza = 0.7 }) {
  const v = vida(t, ini, dur);
  if (v < 0) return null;
  return <rect x={-2000} y={-2000} width={6000} height={6000} fill={color} opacity={fuerza * (1 - v)} pointerEvents="none" />;
}

export function Emanata({ t, ini, dur = 0.8, x, y, r = 260 }) {
  const v = vida(t, ini, dur);
  if (v < 0) return null;
  return (
    <g stroke={TINTA} strokeWidth={11} strokeLinecap="round" opacity={1 - clamp01((v - 0.7) * 3)}>
      {[-60, -30, 0, 30, 60].map((a, i) => {
        const rad = ((a - 90) * Math.PI) / 180, k = CURVAS.sale(clamp01(v * 3));
        return <line key={i} x1={x + Math.cos(rad) * r} y1={y + Math.sin(rad) * r} x2={x + Math.cos(rad) * (r + 70 * k)} y2={y + Math.sin(rad) * (r + 70 * k)} />;
      })}
    </g>
  );
}

export function Confeti({ t, ini, dur = 2.2, x = 540, y = 500, n = 46, semilla = 7 }) {
  const v = vida(t, ini, dur);
  if (v < 0) return null;
  const r = azar(semilla);
  const cols = ["#E5533D", "#FFD23F", "#2EAD6B", "#3E7CC9", "#F28AB2"];
  const d = t - ini;
  return (
    <g opacity={1 - clamp01((v - 0.75) * 4)}>
      {Array.from({ length: n }, (_, i) => {
        const vx = (r() - 0.5) * 1400, vy = -900 - r() * 900, giro = r() * 720;
        const px = x + vx * d, py = y + vy * d + 1500 * d * d;
        return <rect key={i} x={px} y={py} width={22} height={34} fill={cols[i % 5]} stroke={TINTA} strokeWidth={4} transform={`rotate(${giro * d + i * 20} ${px} ${py})`} />;
      })}
    </g>
  );
}
