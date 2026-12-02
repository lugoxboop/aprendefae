/*
 * Logística · LG-11 «Medir el error» (lg11-medir-error).
 * Una idea: DMA y EPMA miden cuánto falla un pronóstico; la señal de rastreo, hacia qué lado.
 * Jacobs y Chase 2014, cap. 18, «Errores de pronóstico» (pp. 500-503), ilustración 18.10:
 * pronóstico 1.000 por mes durante 6 meses; real 950, 1.070, 1.100, 960, 1.090, 1.050;
 * desviaciones −50, +70, +100, −40, +90, +50; DMA = 400 / 6 = 66,7; suma corriente de errores de
 * pronóstico (SCEP) = 220; señal de rastreo = 220 / 66,7 = 3,3. EPMA = promedio de |error| / real × 100.
 */
import { CREMA, MANGO, TINTA } from "../../comun/base.jsx";
import { crearTiempo } from "../../comun/tiempo.js";
import { hazSfx, mover } from "../../comun/Video.jsx";
import { EscenaV3, Cifra, Rotulo, sfxReto, RETO_S, miles, TEJA, ROJO3, VERDE3, AZUL3 } from "../../comun/v3.jsx";
import { Actor, Pizarron, Calculo, clamp01, lerp, sale, rampa, rebote, pulso } from "../lg/piezas.jsx";
import { marcoLG, golpe } from "../lg/marco.jsx";
import DATOS from "./tiempos.json";

const T = crearTiempo(DATOS, { extra: [0.3, 0.2, 0.2, 0.2, 0.2, 0.2, 0.2, 0.2, RETO_S + 0.4, 0.2, 0.2] });
const { S, E, W } = T;
const M = {
  fallan: W(1, "fallan", 0.2), diez: W(1, "10.", 0.3), desastre: W(1, "desastre;", 0.5), perfecto: W(1, "perfecto.", 0.8), como: W(1, "¿Cómo", 0.9),
  v20: W(2, "20,", 0.1), c50: W(2, "50", 0.4), v1000: W(2, "1.000,", 0.65), c1: W(2, "1", 0.9),
  mide: W(3, "mide", 0.1), porcentual: W(3, "porcentual", 0.3), epma: W(3, "EPMA:", 0.6), porcentaje: W(3, "porcentaje", 0.85),
  lia: W(4, "Lía", 0.05), p1000: W(4, "1.000", 0.4), meses: W(4, "6", 0.8),
  alejo: W(5, "alejó:", 0.15), e1: W(5, "50,", 0.25), e2: W(5, "70,", 0.4), e3: W(5, "100,", 0.55), e4: W(5, "40,", 0.7), e5: W(5, "90", 0.85), e6: W(5, "50.", 0.95),
  signo: W(6, "signo,", 0.1), promedio: W(6, "promedio", 0.25), dma: W(6, "DMA:", 0.8), r667: W(6, "66,7.", 0.95),
  consigno: W(7, "signo,", 0.05), historia: W(7, "historia:", 0.3), demas: W(7, "más.", 0.95),
  corriente: W(8, "corriente", 0.15), r220: W(8, "220.", 0.4), entre: W(8, "Entre", 0.55),
  r33: W(9, "3,3:", 0.02), senal: W(9, "señal", 0.2), lejos: W(9, "Lejos", 0.5), sesgado: W(9, "sesgado,", 0.75), corto: W(9, "corto.", 0.95),
  cuanto: W(10, "cuánto", 0.3), lado: W(10, "lado.", 0.95), hacia: W(10, "hacia", 0.8),
  ahora: W(11, "Ahora", 0.05), evalua: W(11, "evalúa", 0.3), tres: W(11, "tres", 0.5),
};
const RETO = { t0: E(8) + 0.2, a: "0,3", b: "3,3", gana: "b", y: 470, pregunta: "220 ÷ 66,7 = ?" };
const GOLPES = [{ t: 0.1, f: 1 }, { t: M.desastre, f: 0.6 }, { t: M.c50, f: 0.6 }, { t: M.epma, f: 0.5 }, { t: M.r667, f: 0.6 }, { t: RETO.t0 + RETO_S, f: 0.8 }, { t: M.sesgado, f: 0.6 }];
const im = golpe(GOLPES);

const REAL = [950, 1070, 1100, 960, 1090, 1050];
const ERR = REAL.map((r) => r - 1000);
const SUMA = ERR.reduce((a, e, i) => [...a, (a[i - 1] || 0) + e], []);

const PLANOS = [
  { tipo: "gancho", desde: 0 },
  { tipo: "meses", desde: S(4) - 0.3, entra: "zoom" },
  { tipo: "rastreo", desde: S(9) - 0.3, entra: "destello" },
  { tipo: "tres", desde: S(10) - 0.3, entra: "barrido" },
  { tipo: "cierre", desde: S(11) - 0.3, entra: "barrido-izq" },
];

/* columna de ventas con el error marcado arriba */
function Columna({ x, venta, escala, p, pE, txt, pct, pP, color }) {
  const H = 560, base = 1440;
  const hE = Math.max(5, (10 / venta) * H);
  return (
    <div style={{ opacity: Math.min(1, p * 2) }}>
      <div style={{ position: "absolute", left: x - 130, top: base - H * sale(p), width: 260, height: H * sale(p), background: color, border: `8px solid ${TINTA}`, borderRadius: "18px 18px 0 0", boxSizing: "border-box" }} />
      <div style={{ position: "absolute", left: x - 130, top: base - H - (hE - 8) * sale(pE), width: 260, height: (hE + 8) * sale(pE), background: `repeating-linear-gradient(45deg, ${ROJO3} 0 14px, #ff8f92 14px 28px)`, border: `6px solid ${TINTA}`, boxSizing: "border-box", borderRadius: 10 }} />
      <div style={{ position: "absolute", left: x - 150, width: 300, top: base + 20, textAlign: "center", fontFamily: "Sora", fontWeight: 800, fontSize: 44, color: TINTA }}>{txt}</div>
      <Cifra x={x} y={base - H - Math.max(hE, 10) - 80} txt={pP > 0 ? pct : "−10"} p={pE} tam={96} color={pP > 0 ? MANGO : ROJO3} />
    </div>
  );
}

function Gancho({ t, cierre = false }) {
  const g = im(t);
  const cam = cierre ? mover(t, { s: 1.0, x: 540, y: 968 }, [{ a: S(11), b: T.DURACION_S, s: 1.05, x: 540, y: 950 }])
    : mover(t, { s: 1.06, x: 540, y: 940 }, [{ a: 0.2, b: E(1), s: 1.0, x: 540, y: 968 }, { a: S(2), b: E(2), s: 1.03, x: 540, y: 900 }]);
  const pC = cierre ? 1 : rampa(t, -0.05, 0.35);
  const pE = cierre ? 1 : rampa(t, M.fallan - 0.2, 0.4);
  return (
    <EscenaV3 cam={cam} mundo="bodega" t={t} dx={g.dx} dy={g.dy}>
      <Columna x={290} venta={20} p={pC} pE={pE} txt="vende 20" pct="50 %" pP={cierre ? 1 : rampa(t, M.c50 - 0.3, 0.3)} color="#E2B984" />
      <Columna x={790} venta={1000} p={pC} pE={pE} txt="vende 1.000" pct="1 %" pP={cierre ? 1 : rampa(t, M.c1 - 0.3, 0.3)} color="#E2B984" />
      {!cierre && <Rotulo x={290} y={400} txt="💥 desastre" p={rampa(t, M.desastre - 0.3, 0.3)} tam={44} fondo={ROJO3} color="#fff" giro={-4} />}
      {!cierre && <Rotulo x={790} y={680} txt="👌 casi perfecto" p={rampa(t, M.perfecto - 0.4, 0.3)} tam={44} fondo={VERDE3} color="#fff" giro={3} />}
      <Rotulo x={540} y={240} txt="EPMA: el error como % de lo real" p={cierre ? 0 : rampa(t, M.epma - 0.3, 0.3)} tam={42} fondo={MANGO} giro={-2} />
      {cierre && <Rotulo x={540} y={230} txt="taller: evalúa con DMA, EPMA y señal" p={rampa(t, M.evalua - 0.3, 0.3)} tam={40} fondo="#DDF5E6" giro={-2} />}
      <Actor esp="conejo" x={540} t={t} alto={240} cara={cierre ? "guino" : t > M.como - 0.3 && t < S(2) ? "triste" : "feliz"} cab={10 * pulso(t, M.como - 0.2, 1.2)} semilla={4} />
    </EscenaV3>
  );
}

/* ═════ 4–8 · Seis meses de error ═════ */
const GX = (k) => 150 + k * 140, GY = (v) => 420 - (v - 1000) * 2.2;
function Meses({ t }) {
  const g = im(t);
  const cam = mover(t, { s: 1.0, x: 540, y: 968 }, [{ a: S(5), b: E(5), s: 1.04, x: 540, y: 880 }, { a: S(7), b: E(7), s: 1.02, x: 540, y: 940 }, { a: S(8), b: E(8), s: 1.0, x: 540, y: 968 }]);
  const enReto = t > RETO.t0 - 1.0;
  const tE = [M.e1, M.e2, M.e3, M.e4, M.e5, M.e6];
  const conSigno = rampa(t, M.consigno - 0.3, 0.4);
  const sinSigno = rampa(t, M.signo - 0.3, 0.3) * (1 - conSigno);
  const kS = SUMA.reduce((m, _, k) => (t > M.corriente - 0.3 + k * 0.35 ? k : m), -1);
  return (
    <EscenaV3 cam={cam} mundo="bodega" t={t} dx={g.dx} dy={g.dy}>
      <div style={{ opacity: enReto ? 0.15 : 1 }}>
        <Pizarron x={540} y={170} w={1010} h={760} p={rampa(t, S(4) - 0.4, 0.35)} titulo="pronóstico vs. real">
          <div style={{ position: "absolute", left: 80, top: GY(1000) - 4, width: 860 * sale(rampa(t, M.p1000 - 0.3, 0.6)), borderTop: `8px dashed ${TEJA}` }} />
          <div style={{ position: "absolute", left: 80, top: GY(1000) - 52, fontFamily: "Sora", fontWeight: 800, fontSize: 32, color: TEJA, opacity: rampa(t, M.p1000 - 0.3, 0.3) }}>pronóstico 1.000</div>
          {REAL.map((_, k) => {
            const q = rampa(t, M.meses - 0.4 + k * 0.08, 0.3);
            return q <= 0 ? null : (
              <div key={"m" + k}>
                <div style={{ position: "absolute", left: GX(k) - 15, top: GY(1000) - 15, width: 30, height: 30, borderRadius: "50%", background: TEJA, border: `5px solid ${TINTA}`, transform: `scale(${rebote(q)})` }} />
                <div style={{ position: "absolute", left: GX(k) - 60, width: 120, top: 690, textAlign: "center", fontFamily: "Sora", fontWeight: 800, fontSize: 30, color: TINTA, opacity: q }}>mes {k + 1}</div>
              </div>
            );
          })}
          {REAL.map((r, k) => {
            const p = rampa(t, tE[k] - 0.25, 0.3);
            if (p <= 0) return null;
            const e = ERR[k], up = e > 0;
            const col = conSigno > 0 ? (up ? VERDE3 : ROJO3) : AZUL3;
            const y0 = GY(1000), y1 = GY(r);
            const etiqueta = conSigno > 0 ? (up ? `+${e}` : `−${-e}`) : `${Math.abs(e)}`;
            return (
              <div key={k}>
                <div style={{ position: "absolute", left: GX(k) - 5, top: Math.min(y0, y1), width: 10, height: Math.abs(y1 - y0) * sale(p), background: col, transformOrigin: up ? "50% 100%" : "50% 0%", borderRadius: 5 }} />
                <div style={{ position: "absolute", left: GX(k) - 20, top: y1 - 20, width: 40, height: 40, borderRadius: "50%", background: col, border: `6px solid ${TINTA}`, transform: `scale(${rebote(p)})` }} />
                <div style={{ position: "absolute", left: GX(k) - 60, width: 120, top: up ? y1 - 76 : y1 + 26, textAlign: "center", fontFamily: "Sora", fontWeight: 800, fontSize: 42, color: col, transform: `scale(${rebote(p)})` }}>{etiqueta}</div>
                <div style={{ position: "absolute", left: GX(k) - 60, width: 120,                 {kS >= k && <div style={{ position: "absolute", left: GX(k) - 70, width: 140, top: 622, textAlign: "center", fontFamily: "Sora", fontWeight: 800, fontSize: 32, color: TINTA, background: "#FFF1C4", borderRadius: 12, border: `4px solid ${TINTA}`, transform: `scale(${rebote(rampa(t, M.corriente - 0.3 + k * 0.35, 0.3))})` }}>{SUMA[k] > 0 ? "+" : SUMA[k] < 0 ? "−" : ""}{Math.abs(SUMA[k])}</div>}
              </div>
            );
          })}
        </Pizarron>
        <Rotulo x={540} y={1000} txt="sin signo: solo la distancia" p={sinSigno * (1 - rampa(t, M.promedio - 0.3, 0.3))} tam={40} />
        <Calculo x={540} y={1010} partes="400 ÷ 6 =" res="66,7" p={rampa(t, M.promedio - 0.3, 0.3)} pr={rampa(t, M.r667 - 0.3, 0.3)} tam={54} />
        <Rotulo x={540} y={1120} txt="DMA · desviación media absoluta" p={rampa(t, M.dma - 0.5, 0.3)} tam={38} fondo={MANGO} giro={-2} />
        <Rotulo x={540} y={1230} txt="casi siempre vendió de más ⬆" p={rampa(t, M.historia - 0.2, 0.3) * (1 - rampa(t, M.corriente - 0.4, 0.3))} tam={40} fondo="#DDF5E6" />
        <Rotulo x={540} y={1230} txt={`suma corriente: ${kS >= 0 ? (SUMA[kS] < 0 ? "−" : "") + Math.abs(SUMA[kS]) : ""}`} p={rampa(t, M.corriente - 0.4, 0.3)} tam={44} fondo="#FFF1C4" />
      </div>
      <Actor esp="conejo" x={930} t={t} alto={250} cara={t > M.historia ? "feliz" : "tranquila"} bi={-40 * pulso(t, M.r667 - 0.2, 1)} semilla={4} />
    </EscenaV3>
  );
}

/* ═════ 9 · Señal de rastreo ═════ */
function Rastreo({ t }) {
  const g = im(t);
  const cam = mover(t, { s: 1.0, x: 540, y: 968 }, [{ a: M.lejos - 0.3, b: E(9), s: 1.05, x: 540, y: 880 }]);
  const v = 3.3 * sale(rampa(t, M.r33 - 0.2, 1.0)) + (t > M.lejos ? 0.15 * Math.sin(t * 9) : 0);
  const ang = (clamp01((v + 4) / 8) * 180 - 180);
  const r = 360, cx = 540, cy = 900;
  const marcas = [-4, -2, 0, 2, 4];
  return (
    <EscenaV3 cam={cam} mundo="bodega" t={t} dx={g.dx} dy={g.dy}>
      <svg width="1080" height="1100" style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}>
        <path d={`M ${cx - r} ${cy} A ${r} ${r} 0 0 1 ${cx + r} ${cy}`} fill={CREMA} stroke={TINTA} strokeWidth={12} />
        <path d={`M ${cx - r * 0.25} ${cy - r * 0.97} A ${r} ${r} 0 0 1 ${cx + r * 0.25} ${cy - r * 0.97}`} fill="none" stroke={VERDE3} strokeWidth={36} />
        <path d={`M ${cx + r * 0.71} ${cy - r * 0.71} A ${r} ${r} 0 0 1 ${cx + r} ${cy}`} fill="none" stroke={ROJO3} strokeWidth={36} />
        <path d={`M ${cx - r} ${cy} A ${r} ${r} 0 0 1 ${cx - r * 0.71} ${cy - r * 0.71}`} fill="none" stroke={ROJO3} strokeWidth={36} />
        {marcas.map((m) => { const a = ((m + 4) / 8) * Math.PI - Math.PI; return <text key={m} x={cx + (r - 80) * Math.cos(a)} y={cy + (r - 80) * Math.sin(a) + 14} textAnchor="middle" fontFamily="Sora" fontWeight={800} fontSize={42} fill={TINTA}>{m}</text>; })}
        <line x1={cx} y1={cy} x2={cx + (r - 40) * Math.cos((ang * Math.PI) / 180)} y2={cy + (r - 40) * Math.sin((ang * Math.PI) / 180)} stroke={TINTA} strokeWidth={18} strokeLinecap="round" />
        <circle cx={cx} cy={cy} r={34} fill={MANGO} stroke={TINTA} strokeWidth={9} />
      </svg>
      <Cifra x={540} y={390} txt="3,3" p={rampa(t, M.r33 - 0.2, 0.3)} tam={150} color={MANGO} />
      <Rotulo x={540} y={990} txt="señal de rastreo = suma corriente ÷ DMA" p={rampa(t, M.senal - 0.3, 0.3)} tam={36} fondo="#FFF1C4" />
      <Rotulo x={540} y={1100} txt="sesgado: se queda corto" p={rampa(t, M.sesgado - 0.3, 0.3)} tam={48} fondo={ROJO3} color="#fff" giro={-3} />
      <Actor esp="conejo" x={930} t={t} alto={250} cara={t > M.sesgado - 0.3 ? "triste" : "tranquila"} cab={10 * pulso(t, M.sesgado - 0.2, 1)} semilla={4} />
    </EscenaV3>
  );
}

/* ═════ 10 · Las tres medidas ═════ */
function Tres({ t }) {
  const g = im(t);
  const cam = mover(t, { s: 1.0, x: 540, y: 968 }, [{ a: S(10), b: E(10), s: 1.04, x: 540, y: 900 }]);
  const cartas = [["DMA", "¿cuánto falla?", S(10) - 0.1, AZUL3], ["EPMA", "¿cuánto, en %?", M.cuanto - 0.5, MANGO], ["Señal", "¿hacia qué lado?", M.hacia - 0.4, ROJO3]];
  return (
    <EscenaV3 cam={cam} mundo="bodega" t={t} dx={g.dx} dy={g.dy}>
      {cartas.map(([n, q, tt, col], k) => {
        const p = rampa(t, tt, 0.35);
        if (p <= 0) return null;
        return (
          <div key={k} style={{ position: "absolute", left: 120, top: 300 + k * 230, width: 840, height: 180, transform: `scale(${rebote(Math.min(1, p))}) rotate(${k % 2 ? 1.5 : -1.5}deg)`, background: CREMA, border: `8px solid ${TINTA}`, borderRadius: 26, boxShadow: "0 12px 0 rgba(30,18,10,.28)", display: "flex", alignItems: "center", gap: 30, padding: "0 30px", boxSizing: "border-box" }}>
            <div style={{ minWidth: 230, height: 120, borderRadius: 24, background: col, border: `6px solid ${TINTA}`, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 58, fontFamily: "Sora", fontWeight: 800, color: "#fff" }}>{n}</div>
            <div style={{ fontFamily: "Sora", fontWeight: 800, fontSize: 52, color: TINTA, whiteSpace: "nowrap" }}>{q}</div>
          </div>
        );
      })}
      <Actor esp="conejo" x={540} t={t} alto={260} cara="estrellas" bi={-40 * pulso(t, M.lado - 0.2, 1)} semilla={4} />
    </EscenaV3>
  );
}

const pinta = (p, t) => {
  if (p.tipo === "gancho") return <Gancho t={t} />;
  if (p.tipo === "meses") return <Meses t={t} />;
  if (p.tipo === "rastreo") return <Rastreo t={t} />;
  if (p.tipo === "tres") return <Tres t={t} />;
  return <Gancho t={t} cierre />;
};

const [SFX, fx] = hazSfx();
fx(0.05, "golpe", 0.45); fx(M.fallan - 0.2, "golpe", 0.3); fx(M.desastre - 0.3, "toc-grave", 0.35); fx(M.perfecto - 0.4, "ding", 0.3);
fx(M.c50 - 0.3, "pop", 0.3); fx(M.c1 - 0.3, "pop", 0.3); fx(M.epma - 0.3, "sello", 0.35);
fx(S(4) - 0.3, "whoosh", 0.35); fx(M.p1000 - 0.3, "tiza-larga", 0.3);
[M.e1, M.e2, M.e3, M.e4, M.e5, M.e6].forEach((w) => fx(w - 0.25, "pop-suave", 0.3));
fx(M.promedio - 0.3, "pop", 0.3); fx(M.r667 - 0.3, "ding", 0.35); fx(M.dma - 0.5, "sello", 0.3);
fx(M.consigno - 0.3, "barrido", 0.3); SUMA.forEach((_, k) => fx(M.corriente - 0.3 + k * 0.35, "toc", 0.2)); fx(M.r220 - 0.2, "ding", 0.3);
sfxReto(fx, RETO.t0);
fx(S(9) - 0.3, "whoosh", 0.35); fx(M.r33 - 0.2, "sube", 0.35); fx(M.sesgado - 0.3, "golpe", 0.35);
fx(S(10) - 0.3, "whoosh", 0.35); fx(M.cuanto - 0.5, "pop", 0.3); fx(M.hacia - 0.4, "pop", 0.3);
fx(S(11) - 0.3, "whoosh", 0.3); fx(M.evalua - 0.3, "papel", 0.3);

const CLAVE = /^(EPMA:?|DMA:?|DMA,|señal|rastreo\.?|sesgado,?)[.,:;?…!¡»]*$/i;
export const DURACION = T.DURACION_S;
export const RETO_SILENCIO = [RETO.t0 - 0.2, RETO.t0 + RETO_S];
export const LG11 = marcoLG({ T, planos: PLANOS, pinta, sfx: SFX, clave: CLAVE, audio: "audio/lg11-medir-error.mp3", golpes: GOLPES, reto: RETO });
