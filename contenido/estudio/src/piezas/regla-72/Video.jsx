/*
 * regla-72 · «La regla del 72» (Cuaderno, 2-dic-2026). Voz: Juan.
 * Gancho: ¿en cuánto se duplica una deuda de tarjeta? Regla: 72 ÷ tasa = años para duplicar
 * (Pacioli, 1494). Pausa con tres opciones. Tarjeta al 28 %: 2,6 → menos de 3 años, $2M → $4M.
 * A favor: ahorro al 8 % → 9 años. Cierre «Mándaselo» y firma de planck. Fuentes en fuentes.md.
 */
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { crearTiempo, clamp01, lerp, suave, sale, rampa, pulso, FPS } from "../../comun/tiempo.js";
import {
  ReelCuaderno, volumenPiano, Plano, Escritorio, Hoja, Escrito, Resalta, Garabato, circuloMano, flechaMano,
  Sticker, Pegado, PostIt, Cinta, SelloTinta, FirmaPlanck, Lapiz, aDos, azar,
  GRAFITO, BOLI, AMARILLO, ROSA, VERDE_R, ROJO, CELDA,
} from "../../comun/cuaderno.jsx";
import DATOS, { VOZ } from "./tiempos.js";

export const T = crearTiempo(DATOS, { extra: [0.0, 0.25, 0.2, 0.25, 1.7, 0.25, 0.3], cola: 2.6, recorta: true, ritmo: 1.06 });
export const DURACION = T.DURACION_S;
const { S, E, W } = T;
const TOBY = "perro-mochila";
const CELDA_AZUL = [16, 2];
const escribe = (t, t0, d) => rampa(t, t0, d);

const PLANOS = [
  { id: "gancho", desde: 0, entra: "corte" },
  { id: "regla", desde: S(2) - 0.4, entra: "hoja" },
  { id: "pausa", desde: S(4) - 0.3, entra: "desliza" },
  { id: "deuda", desde: S(5) - 0.3, entra: "hoja" },
  { id: "ahorro", desde: S(6) - 0.3, entra: "desliza" },
  { id: "cierre", desde: S(7) - 0.35, entra: "hoja" },
];

/* tarjeta de crédito (sticker) */
const Tarjeta = ({ color = "#2E3038" }) => (
  <div style={{ width: 340, height: 214, borderRadius: 24, background: `linear-gradient(135deg, ${color}, #555B6E)`, position: "relative", boxShadow: "inset 0 0 0 6px rgba(255,255,255,.15)" }}>
    <div style={{ position: "absolute", left: 30, top: 60, width: 64, height: 48, borderRadius: 10, background: "linear-gradient(135deg, #F2D27A, #C9A13A)" }} />
    <div style={{ position: "absolute", left: 30, bottom: 30, fontFamily: "Inter", fontWeight: 700, fontSize: 28, letterSpacing: 4, color: "#E8E8EE" }}>•••• 2026</div>
  </div>
);

/* 1 · gancho: la deuda ya está escrita y se pregunta cuándo se duplica */
function Gancho({ t }) {
  const k = suave(clamp01(t / 5));
  const cam = { s: lerp(1.12, 1.02, k), x: 560, y: lerp(700, 790, k) };
  const flecha = rampa(t, W(1, "duplica", 0.3) - 0.2, 0.5);
  const doble = escribe(t, W(1, "duplica", 0.5), 0.7);
  const cuando = escribe(t, W(1, "pagas", 0.3) - 0.2, 0.6);
  return (
    <Plano t={t} cam={cam} mesa={<Escritorio t={t} />}
      hoja={
        <Hoja celdaAzul={CELDA_AZUL} brillo={0.4 + 0.3 * Math.sin(t * 3)}>
          <Escrito t={t} p={1} x={170} y={210} tam={78} conLapiz={false}>deuda de la tarjeta:</Escrito>
          <Escrito t={t} p={0.4 + 0.6 * rampa(t, 0, 0.8)} x={170} y={320} tam={112}>$2.000.000</Escrito>
          <Garabato t={t} p={flecha} d={flechaMano(420, 490, 420, 610, 70)} color={ROJO} ancho={9} />
          <Escrito t={t} p={doble} x={170} y={600} tam={112} color={ROJO}>$4.000.000</Escrito>
          <Escrito t={t} p={cuando} x={380} y={790} tam={80} color={ROJO} giro={-5}>¿en cuánto tiempo?</Escrito>
          <Pegado pega={rampa(t, 0.15, 0.35)} x={760} y={1000} giro={10}><Tarjeta /></Pegado>
          <Sticker t={t} pega={rampa(t, 0.3, 0.35)} esp={TOBY} x={300} y={1100} alto={300} giro={-5} semilla={1} cara="tranquila" cab={3 * Math.sin(aDos(t) * 2)} />
        </Hoja>
      }
      luz={{ foco: [320, 420] }} />
  );
}

/* 2-3 · la regla: el título, Pacioli y la fórmula */
function Regla({ t, t0 }) {
  const cam = { s: 1.03 + 0.01 * (t - t0), x: 560, y: 800 };
  const titulo = escribe(t, t0 + 0.3, 1.1);
  const subraya = rampa(t, W(2, "regla", 0.2), 0.5);
  const nota = rampa(t, W(2, "siglos", 0.2) - 0.3, 0.35);
  const f1 = escribe(t, W(3, "divides", 0.3) - 0.1, 0.9);
  const f2 = escribe(t, W(3, "tasa", 0.3) - 0.2, 0.9);
  const f3 = escribe(t, W(3, "años", 0.3) - 0.2, 0.8);
  const marco = rampa(t, W(3, "duplicarse", 0.3), 0.6);
  return (
    <Plano t={t} cam={cam} mesa={<Escritorio t={t} />}
      hoja={
        <Hoja celdaAzul={CELDA_AZUL} brillo={0.35}>
          <Escrito t={t} p={titulo} x={170} y={210} tam={132} color={BOLI}>la regla del 72</Escrito>
          <Garabato t={t} p={subraya} d="M175 370 C380 356 600 372 860 360" color={BOLI} ancho={9} />
          <PostIt pega={nota} x={830} y={480} w={250} giro={6}>
            <div style={{ position: "absolute", left: 34, top: 40, right: 24, fontFamily: "Caveat", fontWeight: 700, fontSize: 46, lineHeight: 1.0, color: GRAFITO }}>Luca Pacioli, 1494</div>
          </PostIt>
          <Escrito t={t} p={f1} x={170} y={760} tam={110}>72 ÷</Escrito>
          <Escrito t={t} p={f2} x={380} y={780} tam={82} color={ROJO}>tasa anual</Escrito>
          <Resalta x={180} y={950} w={680} h={110} p={marco} color={AMARILLO} />
          <Escrito t={t} p={f3} x={170} y={910} tam={100}>= años para ×2</Escrito>
          <Sticker t={t} pega={rampa(t, t0 + 0.3, 0.3)} esp={TOBY} x={820} y={1300} alto={240} giro={5} semilla={2} cara="tranquila" cab={-5} espejo />
        </Hoja>
      }
      luz={{ foco: [540, 700] }} />
  );
}

/* 4 · pausa: post-it con tres opciones y cuenta regresiva de lápiz */
function Pausa({ t, t0 }) {
  const cam = { s: 1.0, x: 560, y: 860 };
  const postit = rampa(t, t0 + 0.1, 0.3);
  const marca = rampa(t, S(5) - 0.15, 0.3);
  const toc = t > E(4) && t < S(5) ? pulso((t - E(4)) % 0.5, 0, 0.18) : 0;
  const ops = ["menos de 3", "unos 7", "más de 15"];
  return (
    <Plano t={t} cam={cam} mesa={<Escritorio t={t} />}
      hoja={
        <Hoja celdaAzul={CELDA_AZUL} brillo={0.3}>
          <Escrito t={t} p={1} x={170} y={300} tam={110} conLapiz={false}>72 ÷ 28 = ?</Escrito>
          <div style={{ position: "absolute", inset: 0, background: `rgba(40,25,12,${0.5 * postit})` }} />
          <PostIt pega={postit} x={560} y={780} w={700} giro={-2}>
            <div style={{ position: "absolute", left: 50, top: 50, fontFamily: "Caveat", fontWeight: 700, fontSize: 64, color: GRAFITO }}>PAUSA · tarjeta al 28 %</div>
            <div style={{ position: "absolute", left: 50, top: 130, fontFamily: "Caveat", fontWeight: 700, fontSize: 80, color: GRAFITO, lineHeight: 1.0 }}>¿cuántos años para ×2?</div>
            {ops.map((txt, k) => (
              <div key={txt} style={{ position: "absolute", left: 70, top: 280 + k * 120, display: "flex", alignItems: "center", gap: 22 }}>
                <div style={{ width: 66, height: 66, border: `6px solid ${GRAFITO}`, borderRadius: 8, transform: `rotate(${(k - 1) * 3}deg)` }} />
                <span style={{ fontFamily: "Caveat", fontWeight: 700, fontSize: 78, color: GRAFITO }}>{txt} años</span>
              </div>
            ))}
            <Garabato t={t} p={marca} d="M80 320 L104 356 L162 280" color={BOLI} ancho={12} w={740} h={740} />
          </PostIt>
          {postit > 0 && <Lapiz x={940} y={1260 - 30 * toc} giro={-8} op={clamp01(postit * 2)} />}
        </Hoja>
      } />
  );
}

/* 5 · la deuda: 72 ÷ 28 = 2,6 y la línea de tiempo donde $2M se vuelven $4M */
function Deuda({ t, t0 }) {
  const cam = { s: 1.02, x: 560, y: 820 };
  const cuenta = escribe(t, t0 + 0.25, 1.1);
  const res = escribe(t, W(5, "coma", 0.2) - 0.2, 0.7);
  const res2 = rampa(t, W(5, "seis", 0.6), 0.4);
  const linea = rampa(t, W(5, "menos", 0.2) - 0.1, 0.8);
  const crece = sale(rampa(t, W(5, "millones", 0.3), 1.4));
  const X0 = 190, X1 = 900, Y = 1060;
  const anios = ["hoy", "1 año", "2 años", "3 años"];
  return (
    <Plano t={t} cam={cam} mesa={<Escritorio t={t} />}
      hoja={
        <Hoja celdaAzul={CELDA_AZUL} brillo={0.3}>
          <Escrito t={t} p={cuenta} x={170} y={220} tam={130}>72 ÷ 28 =</Escrito>
          <Resalta x={720} y={262} w={300} h={130} p={res2} color={ROSA} />
          <Escrito t={t} p={res} x={720} y={220} tam={150} color={ROJO}>2,6</Escrito>
          <Escrito t={t} p={rampa(t, W(5, "menos", 0.2), 0.7)} x={170} y={420} tam={86} color={ROJO} giro={-3}>menos de 3 años</Escrito>
          {/* barras: la deuda crece */}
          {[0, 1].map((k) => {
            const h = k === 0 ? 160 : lerp(160, 320, crece);
            const x = k === 0 ? 260 : 680;
            return (
              <div key={k} style={{ position: "absolute", left: x, top: Y - 60 - h, width: 190, height: h, opacity: k === 0 ? linea : crece > 0 ? 1 : 0, background: k ? `repeating-linear-gradient(45deg, ${ROJO}, ${ROJO} 10px, #E86A60 10px, #E86A60 20px)` : "repeating-linear-gradient(45deg, #8C8F98, #8C8F98 10px, #A9ACB4 10px, #A9ACB4 20px)", border: `6px solid ${GRAFITO}`, borderRadius: 8 }} />
            );
          })}
          <Escrito t={t} p={linea} x={235} y={Y - 300} tam={64} conLapiz={false}>$2 M</Escrito>
          <Escrito t={t} p={crece} x={655} y={Y - 470} tam={72} color={ROJO} conLapiz={false}>$4 M</Escrito>
          <Garabato t={t} p={linea} d={`M${X0} ${Y} L${X1} ${Y}`} color={GRAFITO} ancho={7} />
          {anios.map((a, k) => (
            <Escrito key={a} t={t} p={linea} x={X0 + (k * (X1 - X0)) / 3 - 30} y={Y + 20} tam={50} color={BOLI} conLapiz={false}>{a}</Escrito>
          ))}
          <Sticker t={t} pega={rampa(t, W(5, "millones", 0.3) + 0.2, 0.3)} esp={TOBY} x={900} y={760} alto={220} giro={6} semilla={3} cara="triste" orejas={7} cab={7} espejo />
        </Hoja>
      } />
  );
}

/* 6 · a favor: el ahorro al 8 % se duplica en 9 años */
function Ahorro({ t, t0 }) {
  const cam = { s: 1.03 - 0.008 * (t - t0), x: 560, y: 820 };
  const f = escribe(t, W(6, "ocho", 0.2) - 0.2, 1.0);
  const r = escribe(t, W(6, "nueve", 0.2) - 0.15, 0.7);
  const marca = rampa(t, W(6, "años", 0.5), 0.4);
  const monedas = clamp01((t - W(6, "duplica", 0.2)) / 1.2);
  return (
    <Plano t={t} cam={cam} mesa={<Escritorio t={t} />}
      hoja={
        <Hoja celdaAzul={CELDA_AZUL} brillo={0.45}>
          <Escrito t={t} p={escribe(t, t0 + 0.2, 0.8)} x={170} y={210} tam={96} color="#2F8F5B">y a tu favor:</Escrito>
          <Escrito t={t} p={f} x={170} y={370} tam={130}>ahorro al 8 %</Escrito>
          <Resalta x={180} y={600} w={640} h={140} p={marca} color={VERDE_R} />
          <Escrito t={t} p={r} x={170} y={560} tam={150} color="#2F8F5B">72 ÷ 8 = 9 años</Escrito>
          {/* dos pilas de monedas: la segunda aparece moneda a moneda */}
          {[0, 1].map((p) => Array.from({ length: 7 }, (_, k) => {
            const vis = p === 0 ? 1 : clamp01(monedas * 7 - k);
            if (vis <= 0) return null;
            return <div key={p + "-" + k} style={{ position: "absolute", left: 300 + p * 260, top: 1020 - k * 46 - (1 - vis) * 40, width: 200, height: 60, borderRadius: "50%", background: AMARILLO, border: `7px solid ${GRAFITO}`, opacity: vis }} />;
          }))}
          <Escrito t={t} p={monedas} x={820} y={760} tam={96} color="#2F8F5B" giro={-6} conLapiz={false}>×2</Escrito>
          <Sticker t={t} pega={rampa(t, W(6, "favor", 0.3), 0.3)} esp={TOBY} x={900} y={1080} alto={240} giro={4} semilla={4} cara="feliz" espejo />
        </Hoja>
      } />
  );
}

/* 7 · cierre: «la tarjeta la pago después», avión de papel y firma */
function Cierre({ t, t0 }) {
  const cam = { s: 1.02, x: 560, y: 840 };
  const linea1 = escribe(t, t0 + 0.35, 0.9);
  const cita = escribe(t, W(7, "tarjeta", 0.3) - 0.2, 1.0);
  const circ = rampa(t, E(7) - 0.25, 0.45);
  const avion = clamp01((t - E(7) + 0.1) / 1.0);
  const firma = clamp01((t - E(7) - 0.35) / 1.7);
  const fuera = clamp01((t - E(7) - 0.25) / 0.4);
  return (
    <Plano t={t} cam={cam} mesa={<Escritorio t={t} />}
      hoja={
        <Hoja celdaAzul={firma > 0 ? null : CELDA_AZUL} brillo={0.6}>
          <div style={{ position: "absolute", inset: 0, opacity: 1 - fuera }}>
            <Escrito t={t} p={linea1} x={170} y={250} tam={84}>mándaselo a quien dice:</Escrito>
            <Escrito t={t} p={cita} x={175} y={380} tam={104} color={BOLI}>«la tarjeta</Escrito>
            <Escrito t={t} p={rampa(t, W(7, "paga", 0.2) - 0.2, 0.8)} x={175} y={500} tam={104} color={BOLI}>la pago después»</Escrito>
            <Garabato t={t} p={circ} d={circuloMano(470, 520, 380, 150)} color={ROJO} ancho={8} />
            {avion > 0 && avion < 1 && (
              <svg width="150" height="150" viewBox="0 0 24 24" style={{ position: "absolute", left: lerp(620, 1150, sale(avion)) - 75, top: lerp(640, 300, avion) - 75 - 120 * Math.sin(Math.PI * avion), transform: `rotate(${-20 - 25 * avion}deg)`, filter: "drop-shadow(0 14px 8px rgba(0,0,0,.3))" }}>
                <path d="M2 11 L22 3 L15 21 L11 13 Z" fill="#fff" stroke={GRAFITO} strokeWidth="1.4" strokeLinejoin="round" />
                <path d="M11 13 L22 3" stroke={GRAFITO} strokeWidth="1.2" />
              </svg>
            )}
            <Pegado pega={rampa(t, t0 + 0.2, 0.3)} x={720} y={1020} giro={8}><Tarjeta /></Pegado>
            <Sticker t={t} pega={rampa(t, t0 + 0.25, 0.3)} esp={TOBY} x={330} y={1120} alto={360} giro={-6} semilla={2} cara="guino" levanta={fuera} />
          </div>
          <FirmaPlanck p={firma} desde={[CELDA_AZUL[0] * CELDA + CELDA / 2, CELDA_AZUL[1] * CELDA + CELDA / 2]} x={560} y={760} ancho={640} />
        </Hoja>
      }
      luz={{ foco: [560, 700], fuerza: 1 + 0.3 * firma }} />
  );
}

function pinta(pl, t) {
  if (pl.id === "gancho") return <Gancho t={t} />;
  if (pl.id === "regla") return <Regla t={t} t0={pl.desde} />;
  if (pl.id === "pausa") return <Pausa t={t} t0={pl.desde} />;
  if (pl.id === "deuda") return <Deuda t={t} t0={pl.desde} />;
  if (pl.id === "ahorro") return <Ahorro t={t} t0={pl.desde} />;
  return <Cierre t={t} t0={pl.desde} />;
}

function Bucle() {
  const t = useCurrentFrame() / FPS;
  const p = clamp01((t - (T.DURACION_S - 0.35)) / 0.3);
  if (p <= 0) return null;
  return <AbsoluteFill style={{ opacity: p }}><Gancho t={0.0} /></AbsoluteFill>;
}

export function Regla72({ sinSonido = false, zonas = false, sinSubs = false }) {
  const sfx = [];
  const fx = (t, f, vol = 0.5) => sfx.push({ t: Math.max(0, t), f, vol });
  const lapiz = (t0, d, vol = 0.3) => { for (let k = 0; k < d; k += 1.0) fx(t0 + k, "c-lapiz", vol); };
  fx(0, "c-clic", 0.5); lapiz(0, 0.8, 0.35); fx(0.15, "c-sticker", 0.4); fx(0.3, "c-sticker", 0.35);
  lapiz(W(1, "duplica", 0.5), 0.7); lapiz(W(1, "pagas", 0.3) - 0.2, 0.6, 0.25);
  fx(PLANOS[1].desde - 0.05, "c-hoja", 0.5); lapiz(W(2, "regla", 0.2) - 0.1, 1.1); fx(W(2, "siglos", 0.2) - 0.3, "c-sticker", 0.4);
  lapiz(W(3, "divides", 0.3) - 0.1, 0.9); lapiz(W(3, "tasa", 0.3) - 0.2, 0.9, 0.25); lapiz(W(3, "años", 0.3) - 0.2, 0.8); fx(W(3, "duplicarse", 0.3), "c-resalta", 0.4);
  fx(PLANOS[2].desde - 0.05, "p-whoosh-corto", 0.25); fx(PLANOS[2].desde + 0.1, "c-sticker", 0.5); fx(E(4) - 0.1, "c-nota", 0.45);
  for (let k = E(4) + 0.15; k < S(5) - 0.1; k += 0.5) fx(k, "p-tac", 0.28);
  fx(S(5) - 0.15, "c-tacha", 0.45);
  fx(PLANOS[3].desde - 0.05, "c-hoja", 0.5); lapiz(PLANOS[3].desde + 0.25, 1.1); lapiz(W(5, "coma", 0.2) - 0.2, 0.7, 0.35); fx(W(5, "seis", 0.6), "c-resalta", 0.4);
  fx(W(5, "millones", 0.3), "c-sticker", 0.35);
  fx(PLANOS[4].desde - 0.05, "p-whoosh-corto", 0.25); lapiz(W(6, "ocho", 0.2) - 0.2, 1.0); lapiz(W(6, "nueve", 0.2) - 0.15, 0.7, 0.35); fx(W(6, "años", 0.5), "c-resalta", 0.4);
  fx(PLANOS[5].desde - 0.05, "c-hoja", 0.5); lapiz(PLANOS[5].desde + 0.35, 0.9); lapiz(W(7, "tarjeta", 0.3) - 0.2, 1.0, 0.3);
  fx(E(7) - 0.25, "c-tacha", 0.4); fx(E(7) - 0.05, "p-whoosh-corto", 0.3);
  fx(E(7) + 0.3, "c-firma", 0.85); fx(E(7) + 0.35 + 0.42 * 1.7 * 0.95, "c-sello", 0.45);
  const vol = volumenPiano(T, { base: 0.5, baja: 0.3, silencios: [[E(4) - 0.15, S(5) - 0.05], [E(7) + 0.15, T.DURACION_S + 2]] });
  return <ReelCuaderno T={T} planos={PLANOS} pinta={pinta} sfx={sfx} volMusica={vol} sinSonido={sinSonido} zonas={zonas} sinSubs={sinSubs} encima={() => <Bucle />} />;
}
export { VOZ };
