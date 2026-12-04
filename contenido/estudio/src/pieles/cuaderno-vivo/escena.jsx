/*
 * Piezas de escena de «Cuaderno vivo» (Nino, 4-dic-2026), sacadas del video patrón
 * (piezas/patron-interes) para que cada Reel nuevo no las copie: hoja en coordenadas de
 * pantalla, rectángulos y óvalos a mano, globo de diálogo, Toby con vida, el frente borroso
 * y el cierre con SOLO el logo planck (R01).
 */
import { AbsoluteFill, Img, staticFile } from "remotion";
import { Lapiz, CELDA } from "../../comun/cuaderno.jsx";
import { FormaViva, Letra, Trazo, GRAFITO } from "./trazo.jsx";
import { Toby, POSES, bocaDe } from "./toby.jsx";
import { poseEn, vida, vigente, aDos, clamp01, lerp, sale, rebote, estira, arco, FPS } from "./puente-motor.js";

export const HX = 40, HY = 40;
export const CELDA_AZUL = [9, 3];

export const Svg = ({ children }) => (
  <svg width="1100" height="1880" style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}>
    <g transform={`translate(${-HX} ${-HY})`}>{children}</g>
  </svg>
);
export const rect = (x, y, w, h, r = 18) => `M${x + r} ${y} L${x + w - r} ${y} Q${x + w} ${y} ${x + w} ${y + r} L${x + w} ${y + h - r} Q${x + w} ${y + h} ${x + w - r} ${y + h} L${x + r} ${y + h} Q${x} ${y + h} ${x} ${y + h - r} L${x} ${y + r} Q${x} ${y} ${x + r} ${y} Z`;
export const ovalo = (cx, cy, rx, ry) => `M${cx - rx} ${cy} Q${cx - rx} ${cy - ry} ${cx} ${cy - ry} Q${cx + rx} ${cy - ry} ${cx + rx} ${cy} Q${cx + rx} ${cy + ry} ${cx} ${cy + ry} Q${cx - rx} ${cy + ry} ${cx - rx} ${cy} Z`;

/* las palabras de la voz en segundos de video */
export const palabrasDe = (T) => T.ESC.flatMap((e, i) => e.palabras.map((p) => ({ w: p.w, ini: T.TRAMOS[i].v + (p.ini - T.TRAMOS[i].a0) / T.RITMO, fin: T.TRAMOS[i].v + (p.fin - T.TRAMOS[i].a0) / T.RITMO })));

export function Globo({ t, x, y, w, h, p, texto, tam = 54, cola = [0, 0], id }) {
  if (p <= 0) return null;
  const d = `${rect(x, y, w, h, 40)} M${x + w * 0.72} ${y + h - 2} L${cola[0]} ${cola[1]} L${x + w * 0.86} ${y + h - 2}`;
  return (
    <g>
      <FormaViva t={t} id={id || `gl-${x}-${y}`} d={d} caja={[x, y, w, h + 60]} color="#FFFFFF" dibuja={clamp01(p * 1.6)} rayado={false} />
      <Letra t={t} x={x + w / 2} y={y + h / 2 + tam * 0.32} tam={tam} p={clamp01(p * 1.6 - 0.6)} ancla="middle" giro={-1}>{texto}</Letra>
    </g>
  );
}

/* Toby con la vida del motor: 12 dibujos por segundo, respira, parpadea, la cola sigue */
export function TobyVivo({ t, claves, caras, x, y, esc, dibuja = 1, habla = [], id, extra = {}, piel, espejo = false, semilla = 0.7 }) {
  const tq = aDos(t);
  const pose = poseEn(tq, claves, POSES);
  const { respira, parpadea } = vida(tq, semilla);
  pose.cola += 9 * Math.sin(tq * 7);
  if (extra.saluda) pose.cD += 22 * Math.sin(tq * 11) * clamp01((tq - extra.saluda) / 0.3);
  const cara = vigente(tq, caras, "picaro");
  const boca = habla.length ? bocaDe(tq, habla, undefined) : undefined;
  const [sx, sy] = extra.impacto ? estira(tq, extra.impacto, 0.2) : [1, 1];
  return (
    <g transform={`translate(${x} ${y}) scale(${sx} ${sy}) translate(${-x} ${-y})`}>
      <Toby t={tq} id={id} x={x} y={y} esc={esc} piel={piel} espejo={espejo} pose={pose} cara={cara} boca={boca && boca !== "cerrada" ? boca : undefined} parpadea={parpadea} respira={respira} dibuja={dibuja} />
    </g>
  );
}

/* marcador a mano: X roja o chulo verde */
export const Chulo = ({ t, x, y, p, color = "#2E9D5B", tam = 1 }) => (
  <Trazo t={t} d={`M${x - 50 * tam} ${y} L${x - 12 * tam} ${y + 40 * tam} L${x + 60 * tam} ${y - 54 * tam}`} p={p} color={color} ancho={14} />
);
export const Equis = ({ t, x, y, p, color = "#D9453B", tam = 1 }) => (
  <Trazo t={t} d={`M${x - 48 * tam} ${y - 48 * tam} L${x + 48 * tam} ${y + 48 * tam} M${x + 48 * tam} ${y - 48 * tam} L${x - 48 * tam} ${y + 48 * tam}`} p={p} color={color} ancho={14} />
);

export const Frente = () => (
  <div style={{ position: "absolute", inset: 0, filter: "blur(9px)" }}>
    <Lapiz x={150} y={1760} giro={-118} esc={1.7} />
    <svg width="1080" height="1920" style={{ position: "absolute", inset: 0 }}>
      <g transform="translate(1010 150) rotate(-28)"><rect x="-120" y="-55" width="240" height="110" rx="16" fill="#F2A7B6" /><rect x="-120" y="-55" width="90" height="110" rx="14" fill="#3F65C9" /></g>
    </svg>
  </div>
);

/* el logo, y nada más (R01): «p» blanca + cuadrito azul sobre grafito; el cuadrito sale de su celda */
const GRAFITO_LOGO = "#121418";
export function Logo({ t, t0 }) {
  const pp = clamp01((t - t0 - 0.1) / 0.35);
  const vuela = sale(clamp01((t - t0 - 0.25) / 0.55));
  const [qx, qy] = arco(vuela, [HX + CELDA_AZUL[0] * CELDA + CELDA / 2, HY + CELDA_AZUL[1] * CELDA + CELDA / 2], [726, 748], 180);
  const lado = lerp(CELDA - 4, 108, vuela);
  const [sx, sy] = estira(t, t0 + 0.8, 0.25);
  return (
    <AbsoluteFill style={{ background: GRAFITO_LOGO }}>
      <AbsoluteFill style={{ transform: `scale(${lerp(0.9, 1, rebote(pp))})`, opacity: clamp01(pp * 2.5) }}>
        <Img src={staticFile("planck/planck-p-perfil-grafito-1080.png")} style={{ position: "absolute", left: 0, top: 420, width: 1080, height: 1080 }} />
        {vuela < 1 && <div style={{ position: "absolute", left: 655, top: 676, width: 145, height: 145, background: GRAFITO_LOGO }} />}
      </AbsoluteFill>
      {vuela < 1 && <div style={{ position: "absolute", left: qx - lado / 2, top: qy - lado / 2, width: lado, height: lado, background: "#6F86FF", transform: `rotate(${(1 - vuela) * 180}deg) scale(${sx}, ${sy})` }} />}
      <AbsoluteFill style={{ background: "radial-gradient(70% 45% at 50% 50%, rgba(111,134,255,.10), transparent 70%)", opacity: clamp01(vuela) }} />
    </AbsoluteFill>
  );
}
export { GRAFITO, FPS };
