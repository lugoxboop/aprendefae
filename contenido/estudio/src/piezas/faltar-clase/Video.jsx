/*
 * faltar-clase · «¿Cuánto cuesta faltar a clase?» — el ejemplo de la estética Cuaderno (2-dic-2026).
 * Voz: David. ~35 s. Toby saca la cuenta: semestre de $6.000.000 entre 160 clases = $37.500
 * por clase. Giro: esa plata no la perdió por faltar (ya estaba pagada: costo hundido); lo que
 * perdió fue la clase. Todo el sistema visual vive en comun/cuaderno.jsx.
 */
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { crearTiempo, clamp01, lerp, suave, sale, rampa, pulso, FPS } from "../../comun/tiempo.js";
import { camara } from "../../comun/base.jsx";
import {
  ReelCuaderno, volumenPiano, Plano, Escritorio, Hoja, Escrito, Resalta, Garabato, circuloMano, flechaMano,
  Sticker, Pegado, PostIt, Cinta, SelloTinta, FirmaPlanck, Lapiz, aDos, azar,
  GRAFITO, BOLI, CUADRITO, AMARILLO, ROSA, VERDE_R, ROJO, CELDA, PAPEL,
} from "../../comun/cuaderno.jsx";
import DATOS, { VOZ } from "./tiempos.js";

export const T = crearTiempo(DATOS, { extra: [0.0, 0.25, 0.15, 0.15, 0.3, 1.7, 0.2, 0.3], cola: 2.6, recorta: true, ritmo: 1.06 });
export const DURACION = T.DURACION_S;
const { S, E, W } = T;
const TOBY = "perro-mochila", RUFO = "huron";
const CELDA_AZUL = [15, 3];

/* ═════════════ planos ═════════════ */
const H_TURN6 = W(6, "matrícula", 0.15) - 0.45;
const PLANOS = [
  { id: "gancho", desde: 0, entra: "corte" },
  { id: "cuenta", desde: S(2) - 0.4, entra: "hoja" },
  { id: "hundido", desde: H_TURN6, entra: "hoja" },
  { id: "apuntes", desde: S(7) - 0.3, entra: "desliza" },
  { id: "cierre", desde: S(8) - 0.35, entra: "hoja" },
];
const escribe = (t, t0, d) => rampa(t, t0, d);

/* 1 · gancho: la cuenta ya se está escribiendo en el primer cuadro */
function Gancho({ t }) {
  const num = 0.32 + 0.68 * rampa(t, 0, 0.95);
  const resalta = rampa(t, W(1, "treinta", 0.5) - 0.1, 0.45);
  const circulo = rampa(t, W(1, "botó", 0.6) - 0.05, 0.5);
  const triste = t > W(1, "botó", 0.6);
  const k = suave(clamp01(t / 5));
  const cam = { s: lerp(1.14, 1.02, k), x: 560, y: lerp(720, 800, k) };
  return (
    <Plano t={t} cam={cam} mesa={<Escritorio t={t} />}
      hoja={
        <Hoja celdaAzul={CELDA_AZUL} brillo={0.4 + 0.3 * Math.sin(t * 3)}>
          <Escrito t={t} p={1} x={170} y={214} tam={80} conLapiz={false}>faltar hoy a clase =</Escrito>
          <Resalta x={180} y={382} w={540} h={130} p={resalta} />
          <Escrito t={t} p={num} x={170} y={350} tam={170} color={GRAFITO}>−$37.500</Escrito>
          <Garabato t={t} p={circulo} d={circuloMano(440, 455, 330, 130)} color={ROJO} ancho={8} />
          <Escrito t={t} p={rampa(t, W(1, "cuaderno", 0.5), 0.6)} x={520} y={600} tam={64} color={ROJO} giro={-6}>¿botó la plata?</Escrito>
          <Sticker t={t} pega={rampa(t, 0.12, 0.35)} esp={TOBY} x={320} y={930} alto={380} giro={-5} semilla={1}
            cara={triste ? "triste" : "tranquila"} orejas={triste ? 7 : 0} cab={triste ? 6 : 3 * Math.sin(aDos(t) * 2)} />
          <Pegado pega={rampa(t, 0.45, 0.35)} x={700} y={800} giro={7}>
            <Reloj t={t} />
          </Pegado>
        </Hoja>
      }
      frente={<Borrador x={930} y={1600} />}
      luz={{ foco: [300, 380] }} />
  );
}

/* reloj de clase (sticker): 7:00 a. m., la hora de la clase a la que no fue */
function Reloj({ t }) {
  const seg = aDos(t) * 6;
  return (
    <div style={{ width: 250, height: 250, borderRadius: "50%", background: "#FFFDF6", border: `10px solid ${GRAFITO}`, position: "relative" }}>
      {Array.from({ length: 12 }, (_, k) => (
        <div key={k} style={{ position: "absolute", left: 120, top: 14, width: 6, height: 22, background: GRAFITO, transformOrigin: "3px 111px", transform: `rotate(${k * 30}deg)` }} />
      ))}
      <div style={{ position: "absolute", left: 119, top: 44, width: 12, height: 82, background: GRAFITO, borderRadius: 6, transformOrigin: "6px 82px", transform: "rotate(210deg)" }} />
      <div style={{ position: "absolute", left: 120, top: 30, width: 9, height: 96, background: GRAFITO, borderRadius: 6, transformOrigin: "4.5px 96px", transform: "rotate(0deg)" }} />
      <div style={{ position: "absolute", left: 123, top: 26, width: 4, height: 100, background: ROJO, transformOrigin: "2px 100px", transform: `rotate(${seg * 6}deg)` }} />
      <div style={{ position: "absolute", left: 113, top: 113, width: 24, height: 24, borderRadius: "50%", background: GRAFITO }} />
      <div style={{ position: "absolute", left: 0, right: 0, top: 262, textAlign: "center", fontFamily: "Caveat", fontWeight: 700, fontSize: 52, color: GRAFITO }}>clase 7 a. m.</div>
    </div>
  );
}

/* borrador en primer plano (desenfocado): profundidad */
const Borrador = ({ x, y }) => (
  <div style={{ position: "absolute", left: x, top: y, width: 230, height: 120, transform: "rotate(-24deg)", filter: "blur(5px)" }}>
    <div style={{ position: "absolute", inset: 0, borderRadius: 18, background: "linear-gradient(160deg, #F7F3EA, #D9D2C3)", boxShadow: "0 30px 30px rgba(0,0,0,.5)" }} />
    <div style={{ position: "absolute", left: 0, top: 0, bottom: 0, width: 120, borderRadius: "18px 0 0 18px", background: "linear-gradient(160deg, #5C7BFF, #2747F5)" }} />
  </div>
);

/* 2-5 · la cuenta en el cuaderno, y la pausa con post-it */
function Cuenta({ t }) {
  /* cámara: arriba (semestre) → se aleja (160 cuadritos) → abajo (la división) → centro (post-it) */
  const cam = camara(t, [
    [S(2) - 0.4, 1.06, 560, 420],
    [S(3) + 0.1, 1.06, 560, 430],
    [W(3, "dos", 0.3), 0.84, 600, 760],
    [E(3), 0.84, 600, 880],
    [S(4) + 0.2, 1.0, 560, 1180],
    [E(4), 1.04, 560, 1210],
    [S(5) - 0.1, 0.9, 560, 860],
    [S(6) + 2, 0.9, 560, 860],
  ]);
  const semestre = escribe(t, S(2) - 0.1, 1.0);
  const resSem = rampa(t, W(2, "millones", 0.6) - 0.1, 0.4);
  const formula = escribe(t, S(3) - 0.05, 1.7);
  /* 160 cuadritos que se rayan uno a uno: cada uno es una clase */
  const c0 = W(3, "dos", 0.3), c1 = W(3, "ciento", 0.85) - 0.1;
  const n = Math.floor(160 * clamp01((aDos(t) - c0) / (c1 - c0)));
  const total = escribe(t, W(3, "ciento", 0.85) - 0.1, 0.8);
  const div = escribe(t, S(4) - 0.05, 1.4);
  const res = escribe(t, W(4, "treinta", 0.6) - 0.15, 1.0);
  const resRes = rampa(t, W(4, "clase", 0.9) - 0.2, 0.4);
  const hoy = rampa(t, W(4, "clase", 0.9), 0.35);
  const postit = rampa(t, S(5) - 0.15, 0.3);
  const marca = rampa(t, S(6) + 0.05, 0.3);
  const atenua = 0.55 * clamp01((t - S(5) + 0.2) / 0.3);
  const X0 = 3 * CELDA, Y0 = 10 * CELDA;
  const toc = t > E(5) && t < S(6) ? pulso((t - E(5)) % 0.5, 0, 0.18) : 0;
  return (
    <Plano t={t} cam={cam} mesa={<Escritorio t={t} />}
      hoja={
        <Hoja celdaAzul={CELDA_AZUL} brillo={0.3}>
          <Resalta x={520} y={262} w={420} h={96} p={resSem} />
          <Escrito t={t} p={semestre} x={170} y={230} tam={104}>semestre: $6.000.000</Escrito>
          <Escrito t={t} p={formula} x={170} y={372} tam={62} color={BOLI}>5 materias × 2 clases × 16 semanas</Escrito>
          {/* rótulos del bloque */}
          <Escrito t={t} p={rampa(t, c0 - 0.2, 0.5)} x={X0} y={Y0 - 74} tam={52} color={BOLI} conLapiz={false}>16 semanas →</Escrito>
          <svg width={16 * CELDA + 10} height={10 * CELDA + 10} style={{ position: "absolute", left: X0 - 2, top: Y0 - 2 }}>
            {Array.from({ length: n }, (_, k) => {
              const col = Math.floor(k / 10), fila = k % 10;
              return <rect key={k} x={col * CELDA + 6} y={fila * CELDA + 6} width={CELDA - 9} height={CELDA - 9} fill="url(#rayado)" />;
            })}
            <rect x="2" y="2" width={16 * CELDA} height={10 * CELDA} fill="none" stroke={BOLI} strokeWidth="4" opacity={clamp01((t - c0 + 0.2) / 0.3)} />
          </svg>
          {/* la clase de hoy: tachada en rojo */}
          <Garabato t={t} p={hoy} d={`M${X0 + 11 * CELDA + 4} ${Y0 + 3 * CELDA + 4} l46 46 M${X0 + 12 * CELDA} ${Y0 + 3 * CELDA + 4} l-46 46`} color={ROJO} ancho={9} />
          <Escrito t={t} p={total} x={X0 + 6 * CELDA} y={Y0 + 10 * CELDA + 14} tam={104}>= 160 clases</Escrito>
          <Escrito t={t} p={div} x={170} y={1230} tam={92}>$6.000.000 ÷ 160</Escrito>
          <Resalta x={250} y={1378} w={560} h={120} p={resRes} color={AMARILLO} />
          <Escrito t={t} p={res} x={170} y={1344} tam={140} color={BOLI}>= $37.500 c/u</Escrito>
          {/* la pausa: todo se atenúa y se pega el post-it */}
          {atenua > 0 && <div style={{ position: "absolute", inset: 0, background: `rgba(40,25,12,${atenua})` }} />}
          <PostIt pega={postit} x={540} y={760} w={640} giro={3}>
            <div style={{ position: "absolute", left: 50, top: 60, fontFamily: "Caveat", fontWeight: 700, fontSize: 64, color: GRAFITO, lineHeight: 1.0 }}>PAUSA</div>
            <div style={{ position: "absolute", left: 50, right: 40, top: 150, fontFamily: "Caveat", fontWeight: 700, fontSize: 84, color: GRAFITO, lineHeight: 1.0 }}>¿De verdad perdió esa plata por faltar?</div>
            {[["Sí", 0], ["No", 1]].map(([txt, k]) => (
              <div key={txt} style={{ position: "absolute", left: 80 + k * 280, top: 470, display: "flex", alignItems: "center", gap: 18 }}>
                <div style={{ width: 70, height: 70, border: `6px solid ${GRAFITO}`, borderRadius: 8, transform: `rotate(${k ? 3 : -4}deg)` }} />
                <span style={{ fontFamily: "Caveat", fontWeight: 700, fontSize: 84, color: GRAFITO }}>{txt}</span>
              </div>
            ))}
            <Garabato t={t} p={marca} d="M368 510 L392 548 L452 470" color={BOLI} ancho={12} w={680} h={680} />
          </PostIt>
          {postit > 0 && t < S(6) + 0.6 && <Lapiz x={900} y={1080 - 30 * toc} giro={-8} op={clamp01(postit * 2)} />}
        </Hoja>
      }
      frente={<Borrador x={940} y={1640} />} />
  );
}

/* 6 · costo hundido: el recibo dice PAGADO y la plata se hunde */
function Hundido({ t, t0 }) {
  const cam = { s: 1.02 + 0.015 * (t - t0), x: 560, y: 820 };
  const recibo = rampa(t, t0 + 0.15, 0.35);
  const pagado = rampa(t, W(6, "pagada", 0.5) - 0.05, 0.4);
  const tacha = rampa(t, W(6, "fuera", 0.4), 0.45);
  const titulo = escribe(t, W(6, "costo", 0.4) - 0.1, 1.0);
  const hunde = clamp01((t - W(6, "hundido", 0.5) + 0.3) / 1.6);
  const olas = rampa(t, W(6, "costo", 0.4) - 0.3, 0.8);
  return (
    <Plano t={t} cam={cam} mesa={<Escritorio t={t} />}
      hoja={
        <Hoja celdaAzul={CELDA_AZUL} brillo={0.3}>
          <Pegado pega={recibo} x={500} y={470} giro={-3} sombra={0.25} troquel={false}>
            <div style={{ width: 600, padding: "34px 40px 40px", background: "linear-gradient(#FFFFFF, #F2EEE5)", fontFamily: "Inter", fontWeight: 700, color: GRAFITO, clipPath: "polygon(0 0, 100% 0, 100% 94%, 95% 100%, 90% 94%, 85% 100%, 80% 94%, 75% 100%, 70% 94%, 65% 100%, 60% 94%, 55% 100%, 50% 94%, 45% 100%, 40% 94%, 35% 100%, 30% 94%, 25% 100%, 20% 94%, 15% 100%, 10% 94%, 5% 100%, 0 94%)" }}>
              <div style={{ fontSize: 30, letterSpacing: 4, color: "#7A7468" }}>RECIBO</div>
              <div style={{ fontSize: 50, fontWeight: 800, marginTop: 6 }}>Matrícula 2026-1</div>
              <div style={{ borderTop: "4px dashed #C8C1B2", margin: "18px 0" }} />
              <div style={{ display: "flex", justifyContent: "space-between", fontSize: 44 }}><span>Total</span><span style={{ fontWeight: 800 }}>$6.000.000</span></div>
            </div>
          </Pegado>
          {recibo > 0 && <Cinta x={500} y={290} w={220} giro={-6} />}
          <SelloTinta p={pagado} x={640} y={650} texto="PAGADO" color={ROJO} giro={-12} tam={96} />
          {/* lo que «botó» se tacha: no lo perdió por faltar */}
          <Escrito t={t} p={1} x={250} y={700} tam={110} conLapiz={false}>−$37.500</Escrito>
          <Garabato t={t} p={tacha} d="M240 780 C380 758 520 790 700 752" color={ROJO} ancho={12} />
          <Escrito t={t} p={rampa(t, W(6, "no", 0.5, 1), 0.5)} x={600} y={790} tam={62} color={ROJO} giro={-6}>fuera o no</Escrito>
          {/* el agua a mano y la moneda que se hunde */}
          <Garabato t={t} p={olas} d="M150 1040 q45 -30 90 0 t90 0 t90 0 t90 0 t90 0 t90 0 t90 0 t90 0 M190 1100 q45 -26 90 0 t90 0 t90 0 t90 0 t90 0 t90 0 t90 0" color={BOLI} ancho={7} />
          {hunde > 0 && (() => {
            const y = lerp(960, 1300, sale(hunde)), x = 560 + 18 * Math.sin(aDos(t) * 5);
            return (
              <>
                <div style={{ position: "absolute", left: 0, top: 1040, width: 1120, height: 600, overflow: "hidden" }}>
                  <div style={{ position: "absolute", left: x - 70, top: y - 70 - 1040, width: 140, height: 140, borderRadius: "50%", background: AMARILLO, border: `8px solid ${GRAFITO}`, display: "flex", alignItems: "center", justifyContent: "center", fontFamily: "Caveat", fontWeight: 700, fontSize: 96, color: GRAFITO, transform: `rotate(${hunde * 40}deg)`, opacity: 1 - 0.5 * hunde }}>$</div>
                  {Array.from({ length: 6 }, (_, k) => {
                    const b = clamp01(hunde * 1.6 - k * 0.12);
                    if (b <= 0 || b >= 1) return null;
                    return <div key={k} style={{ position: "absolute", left: x - 30 + 50 * azar(k), top: y - 1040 - 80 - b * 140, width: 18 + 10 * azar(k + 3), height: 18 + 10 * azar(k + 3), borderRadius: "50%", border: `5px solid ${BOLI}`, opacity: 1 - b }} />;
                  })}
                </div>
                {hunde < 0.15 && <div style={{ position: "absolute", left: x - 70, top: y - 70, width: 140, height: 140, borderRadius: "50%", background: AMARILLO, border: `8px solid ${GRAFITO}` }} />}
              </>
            );
          })()}
          <Escrito t={t} p={titulo} x={170} y={850} tam={110} color={BOLI}>costo hundido</Escrito>
          <Resalta x={180} y={880} w={600} h={100} p={rampa(t, W(6, "hundido", 0.5) + 0.1, 0.4)} color={ROSA} />
          <Sticker t={t} pega={rampa(t, W(6, "no", 0.5, 1) - 0.1, 0.3)} esp={TOBY} x={790} y={1150} alto={280} giro={6} semilla={3} cara="tranquila" cab={-6} espejo />
        </Hoja>
      }
      frente={<Borrador x={-60} y={1580} />} />
  );
}

/* 7 · lo que sí perdió: la clase. La hoja de apuntes de hoy está vacía. */
function Apuntes({ t, t0 }) {
  const cam = { s: 1.04 - 0.01 * (t - t0), x: 560, y: 800 };
  const caja = rampa(t, W(7, "clase", 0.5) - 0.2, 0.8);
  const chat = rampa(t, W(7, "aprender", 0.4) - 0.1, 0.35);
  const visto = rampa(t, W(7, "solo", 0.5) + 0.2, 0.3);
  return (
    <Plano t={t} cam={cam} mesa={<Escritorio t={t} />}
      hoja={
        <Hoja celdaAzul={CELDA_AZUL} brillo={0.5 + 0.4 * Math.sin(t * 4)}>
          <Escrito t={t} p={1} x={170} y={220} tam={92} conLapiz={false}>Apuntes de hoy:</Escrito>
          <Garabato t={t} p={1} d="M175 330 C320 322 470 334 640 326" color={GRAFITO} ancho={6} />
          {/* el hueco: lo que se dio en clase y no está en el cuaderno */}
          <Garabato t={t} p={caja} d="M190 400 L880 392 L890 770 L196 778 Z" color={GRAFITO} ancho={7} />
          <svg width="1120" height="1000" style={{ position: "absolute", left: 0, top: 0, opacity: caja * 0.9 }}>
            <rect x="200" y="410" width="680" height="360" fill="none" stroke={GRAFITO} strokeWidth="5" strokeDasharray="18 16" opacity=".35" />
          </svg>
          <Escrito t={t} p={rampa(t, W(7, "clase", 0.5) + 0.2, 0.7)} x={360} y={520} tam={110} color="#8C8F98" conLapiz={false}>(vacío)</Escrito>
          <Sticker t={t} pega={rampa(t, t0 + 0.2, 0.3)} esp={TOBY} x={270} y={1050} alto={330} giro={-4} semilla={5} cara="triste" orejas={8} cab={8} />
          <Pegado pega={chat} x={660} y={930} giro={4}>
            <div style={{ position: "relative", width: 430, background: "#FFFFFF", borderRadius: "34px 34px 34px 8px", padding: "22px 30px 18px", border: `6px solid ${GRAFITO}` }}>
              <div style={{ fontFamily: "Inter", fontWeight: 800, fontSize: 26, color: BOLI }}>Toby</div>
              <div style={{ fontFamily: "Inter", fontWeight: 700, fontSize: 40, color: GRAFITO, lineHeight: 1.15 }}>¿alguien tiene los apuntes de hoy?</div>
              <div style={{ textAlign: "right", fontFamily: "Inter", fontWeight: 700, fontSize: 26, color: "#8C8F98", opacity: visto }}>visto · sin respuesta</div>
            </div>
          </Pegado>
        </Hoja>
      }
      frente={<Borrador x={920} y={1620} />} />
  );
}

/* 8 · cierre: «yo mejor no voy», el avión de papel y la firma de Planck */
function Cierre({ t, t0 }) {
  const cam = { s: 1.02, x: 560, y: 840 };
  const linea1 = escribe(t, t0 + 0.35, 0.9);
  const cita = escribe(t, W(8, "yo", 0.5) - 0.1, 0.95);
  const circ = rampa(t, E(8) - 0.25, 0.45);
  const avion = clamp01((t - E(8) + 0.1) / 1.0);
  const firma = clamp01((t - E(8) - 0.35) / 1.7);
  const fuera = clamp01((t - E(8) - 0.25) / 0.4);
  return (
    <Plano t={t} cam={cam} mesa={<Escritorio t={t} />}
      hoja={
        <Hoja celdaAzul={firma > 0 ? null : CELDA_AZUL} brillo={0.6}>
          <div style={{ position: "absolute", inset: 0, opacity: 1 - fuera }}>
            <Escrito t={t} p={linea1} x={170} y={250} tam={84}>mándaselo a quien dijo:</Escrito>
            <Escrito t={t} p={cita} x={175} y={400} tam={118} color={BOLI}>«yo mejor no voy»</Escrito>
            <Garabato t={t} p={circ} d={circuloMano(500, 470, 380, 105)} color={ROJO} ancho={8} />
            <Garabato t={t} p={avion} d="M620 640 C720 760 860 720 900 620" color={GRAFITO} ancho={5} op={0.6} />
            {avion > 0 && avion < 1 && (
              <svg width="150" height="150" viewBox="0 0 24 24" style={{ position: "absolute", left: lerp(620, 1150, sale(avion)) - 75, top: lerp(640, 300, avion) - 75 - 120 * Math.sin(Math.PI * avion), transform: `rotate(${-20 - 25 * avion}deg)`, filter: "drop-shadow(0 14px 8px rgba(0,0,0,.3))" }}>
                <path d="M2 11 L22 3 L15 21 L11 13 Z" fill="#fff" stroke={GRAFITO} strokeWidth="1.4" strokeLinejoin="round" />
                <path d="M11 13 L22 3" stroke={GRAFITO} strokeWidth="1.2" />
              </svg>
            )}
            <Sticker t={t} pega={rampa(t, t0 + 0.25, 0.3)} esp={TOBY} x={300} y={1080} alto={360} giro={-6} semilla={2} cara="guino" bd={-50 + 8 * Math.sin(aDos(t) * 6)} levanta={fuera} />
            <Sticker t={t} pega={rampa(t, W(8, "yo", 0.5) + 0.1, 0.3)} esp={RUFO} x={700} y={1080} alto={360} giro={5} semilla={4} cara="risa" espejo levanta={fuera} />
          </div>
          <FirmaPlanck p={firma} desde={[CELDA_AZUL[0] * CELDA + CELDA / 2, CELDA_AZUL[1] * CELDA + CELDA / 2]} x={560} y={760} ancho={640} />
        </Hoja>
      }
      luz={{ foco: [560, 700], fuerza: 1 + 0.3 * firma }} />
  );
}

function pinta(pl, t) {
  if (pl.id === "gancho") return <Gancho t={t} />;
  if (pl.id === "cuenta") return <Cuenta t={t} />;
  if (pl.id === "hundido") return <Hundido t={t} t0={pl.desde} />;
  if (pl.id === "apuntes") return <Apuntes t={t} t0={pl.desde} />;
  return <Cierre t={t} t0={pl.desde} />;
}

/* bucle: el final vuelve al primer cuadro */
function Bucle() {
  const t = useCurrentFrame() / FPS;
  const p = clamp01((t - (T.DURACION_S - 0.35)) / 0.3);
  if (p <= 0) return null;
  return <AbsoluteFill style={{ opacity: p }}><Gancho t={0.0} /></AbsoluteFill>;
}

export function FaltarClase({ sinSonido = false, zonas = false, sinSubs = false }) {
  const sfx = [];
  const fx = (t, f, vol = 0.5) => sfx.push({ t: Math.max(0, t), f, vol });
  const lapiz = (t0, d, vol = 0.32) => { for (let k = 0; k < d; k += 1.0) fx(t0 + k, "c-lapiz", vol); };
  /* 1 */
  fx(0, "c-clic", 0.6); lapiz(0, 0.95, 0.4); fx(0.12, "c-sticker", 0.45); fx(0.45, "c-sticker", 0.35);
  fx(W(1, "treinta", 0.5) - 0.1, "c-resalta", 0.45); fx(W(1, "botó", 0.6) - 0.05, "c-tacha", 0.5); lapiz(W(1, "cuaderno", 0.5), 0.6, 0.25);
  /* 2-4 */
  fx(PLANOS[1].desde - 0.05, "c-hoja", 0.55);
  lapiz(S(2) - 0.1, 1.0); fx(W(2, "millones", 0.6) - 0.1, "c-resalta", 0.4);
  lapiz(S(3) - 0.05, 1.7, 0.28);
  const c0 = W(3, "dos", 0.3), c1 = W(3, "ciento", 0.85) - 0.1;
  for (let k = c0; k < c1; k += 0.42) fx(k, "c-tacha", 0.16);
  lapiz(W(3, "ciento", 0.85) - 0.1, 0.8);
  lapiz(S(4) - 0.05, 1.4); lapiz(W(4, "treinta", 0.6) - 0.15, 1.0, 0.35);
  fx(W(4, "clase", 0.9) - 0.2, "c-resalta", 0.4); fx(W(4, "clase", 0.9), "c-tacha", 0.45);
  /* 5 · pausa: la música se calla, queda una nota y el lápiz que golpea la mesa */
  fx(S(5) - 0.15, "c-sticker", 0.55); fx(E(5) - 0.1, "c-nota", 0.5);
  for (let k = E(5) + 0.15; k < S(6) - 0.1; k += 0.5) fx(k, "p-tac", 0.3);
  fx(S(6) + 0.05, "c-tacha", 0.5);
  /* 6 */
  fx(H_TURN6 - 0.05, "c-hoja", 0.55); fx(H_TURN6 + 0.15, "c-sticker", 0.4);
  fx(W(6, "pagada", 0.5) - 0.05, "c-sello", 0.7); fx(W(6, "fuera", 0.4), "c-tacha", 0.45);
  lapiz(W(6, "costo", 0.4) - 0.1, 1.0, 0.3); fx(W(6, "hundido", 0.5) + 0.1, "c-resalta", 0.4);
  /* 7 */
  fx(PLANOS[3].desde - 0.05, "p-whoosh-corto", 0.25); fx(PLANOS[3].desde + 0.2, "c-sticker", 0.4);
  lapiz(W(7, "clase", 0.5) - 0.2, 0.8, 0.25); fx(W(7, "aprender", 0.4) - 0.1, "c-sticker", 0.45); fx(W(7, "aprender", 0.4) - 0.05, "p-pop", 0.25);
  /* 8 · cierre y firma */
  fx(PLANOS[4].desde - 0.05, "c-hoja", 0.55); fx(PLANOS[4].desde + 0.25, "c-sticker", 0.4);
  lapiz(PLANOS[4].desde + 0.35, 0.9, 0.3); lapiz(W(8, "yo", 0.5) - 0.1, 0.95, 0.35); fx(W(8, "yo", 0.5) + 0.1, "c-sticker", 0.35);
  fx(E(8) - 0.25, "c-tacha", 0.4); fx(E(8) - 0.05, "p-whoosh-corto", 0.3);
  fx(E(8) + 0.3, "c-firma", 0.85); fx(E(8) + 0.35 + 0.42 * 1.7 * 0.95, "c-sello", 0.45);
  const vol = volumenPiano(T, { base: 0.5, baja: 0.3, silencios: [[E(5) - 0.15, S(6) - 0.05], [E(8) + 0.15, T.DURACION_S + 2]] });
  return <ReelCuaderno T={T} planos={PLANOS} pinta={pinta} sfx={sfx} volMusica={vol} sinSonido={sinSonido} zonas={zonas} sinSubs={sinSubs} encima={() => <Bucle />} />;
}
export { VOZ };
