/*
 * Logística · LG-02 «Ocho palancas» (lg02-ocho-palancas).
 * Una idea: las 8 alternativas de la planeación agregada. Render 2014, cap. 13, pp. 523-525 y
 * tabla 13.1: 5 alternativas de capacidad (cambiar inventario; contratar/despedir; tiempo extra
 * u ocio; subcontratar; tiempo parcial), que no cambian la demanda sino que absorben sus
 * fluctuaciones, y 3 de demanda (influir en la demanda con publicidad, promociones, ventas
 * personales y descuentos; órdenes pendientes; mezcla de productos con estacionalidad opuesta).
 */
import { CREMA, MANGO, TINTA, Pieza } from "../../comun/base.jsx";
import { crearTiempo } from "../../comun/tiempo.js";
import { hazSfx, mover } from "../../comun/Video.jsx";
import { EscenaV3, Cifra, Rotulo, sfxReto, RETO_S, TEJA, ROJO3, VERDE3, AZUL3 } from "../../comun/v3.jsx";
import { Actor, Palanca, Bodega, Cuadrilla, clamp01, lerp, sale, rampa, rebote, pulso } from "../lg/piezas.jsx";
import { marcoLG, golpe } from "../lg/marco.jsx";
import DATOS from "./tiempos.json";

const T = crearTiempo(DATOS, { extra: [0.3, 0.2, 0.2, 0.2, 0.2, 0.2, 0.2, 0.2, RETO_S + 0.4, 0.2, 0.2] });
const { S, E, W } = T;
const M = {
  ocho: W(1, "ocho", 0.1), tres: W(1, "Tres", 0.7), fabrica: W(1, "fábrica.", 0.95),
  cinco: W(2, "cinco", 0.2), capacidad: W(2, "capacidad:", 0.5),
  uno: W(3, "Uno:", 0.05), flojos: W(3, "flojos", 0.5), pico: W(3, "pico.", 0.95),
  dos: W(4, "Dos:", 0.05), contratar: W(4, "contratar", 0.4), despedir: W(4, "despedir", 0.75),
  tresb: W(5, "Tres:", 0.05), extra: W(5, "extra", 0.6), ocioso: W(5, "ocioso.", 0.95),
  cuatro: W(6, "Cuatro:", 0.05), subcontratar: W(6, "subcontratar", 0.15), cincob: W(6, "Cinco:", 0.6), parcial: W(6, "parcial.", 0.95),
  otras: W(7, "otras", 0.2), demanda7: W(7, "demanda.", 0.9),
  febrero: W(8, "Febrero", 0.05), descuentos: W(8, "descuentos.", 0.45),
  influir: W(9, "influir", 0.4), precios: W(9, "precios,", 0.6), publicidad: W(9, "publicidad", 0.8),
  ordenes: W(10, "órdenes", 0.25), despues: W(10, "después,", 0.5), mezclar: W(10, "mezclar", 0.7), opuesta: W(10, "opuesta.", 0.95),
  gratis: W(11, "gratis:", 0.2), costo: W(11, "costo.", 0.5), primero: W(11, "números.", 0.95),
};
const RETO = { t0: E(8) + 0.2, a: "Capacidad", b: "Demanda", gana: "b", y: 470 };
const GOLPES = [{ t: 0.1, f: 1 }, { t: M.tres - 0.1, f: 0.5 }, { t: M.subcontratar, f: 0.5 }, { t: RETO.t0 + RETO_S, f: 0.6 }, { t: M.gratis, f: 0.7 }];
const im = golpe(GOLPES);

/* las ocho palancas en el tablero: 5 de capacidad (arriba) y 3 de demanda (abajo) */
const PAL = [
  ["📦", "inven\u00ADtario", () => M.uno], ["👥", "contratar", () => M.dos], ["⏰", "horas extra", () => M.tresb], ["🚚", "subcon\u00ADtratar", () => M.cuatro], ["🕓", "tiempo parcial", () => M.cincob],
  ["📣", "influir", () => M.influir], ["📝", "pendientes", () => M.ordenes], ["❄️☀️", "mezcla", () => M.mezclar],
];
const posPal = (k) => (k < 5 ? [130 + k * 205, 360] : [335 + (k - 5) * 205, 700]);

const PLANOS = [
  { tipo: "tablero", desde: 0 },
  { tipo: "capacidad", desde: S(3) - 0.3, entra: "barrido" },
  { tipo: "demanda", desde: S(7) - 0.3, entra: "barrido-izq" },
  { tipo: "cierre", desde: S(11) - 0.3, entra: "zoom" },
];

function Tablero({ t, cierre = false, mini = 0 }) {
  return (
    <>
      <div style={{ position: "absolute", left: 30, top: 200, width: 1020, height: 330, background: "rgba(59,111,224,.14)", border: `6px dashed ${AZUL3}`, borderRadius: 26, opacity: rampa(t, M.cinco - 0.3, 0.3) || (cierre ? 1 : 0) }} />
      <Rotulo x={540} y={200} txt="CAPACIDAD: lo que puedes producir" p={cierre ? 1 : rampa(t, M.capacidad - 0.4, 0.3)} tam={36} fondo="#DDE3FF" />
      <div style={{ position: "absolute", left: 230, top: 560, width: 620, height: 330, background: "rgba(229,72,77,.12)", border: `6px dashed ${ROJO3}`, borderRadius: 26, opacity: cierre ? 1 : rampa(t, M.tres - 0.2, 0.3) }} />
      <Rotulo x={540} y={890} txt="DEMANDA: lo que te piden" p={cierre ? 1 : rampa(t, M.tres - 0.1, 0.3)} tam={36} fondo="#FFE1D8" />
      {PAL.map(([ic, txt], k) => {
        const [x, y] = posPal(k);
        return <Palanca key={k} x={x} y={y} ic={ic} txt={txt} p={cierre ? 1 : rampa(t, M.ocho - 0.1 + k * 0.1, 0.3)} activa={cierre ? rampa(t, M.gratis - 0.2 + k * 0.08, 0.3) : 0} tam={0.92} />;
      })}
      {cierre && PAL.map((_, k) => { const [x, y] = posPal(k); return <div key={"c" + k} style={{ position: "absolute", left: x + 40, top: y - 120, fontSize: 56, transform: `scale(${rebote(rampa(t, M.costo - 0.3 + k * 0.06, 0.3))})` }}>💲</div>; })}
    </>
  );
}

/* ═════ 1–2 · El tablero ═════ */
function Inicio({ t, cierre = false }) {
  const g = im(t);
  const cam = cierre ? mover(t, { s: 1.0, x: 540, y: 968 }, [{ a: S(11), b: T.DURACION_S, s: 1.05, x: 540, y: 940 }])
    : mover(t, { s: 1.05, x: 540, y: 940 }, [{ a: 0.2, b: E(2), s: 1.0, x: 540, y: 968 }]);
  return (
    <EscenaV3 cam={cam} mundo="fabrica" t={t} dx={g.dx} dy={g.dy}>
      {!cierre && <Cifra x={540} y={1060} txt="8" p={rampa(t, -0.05, 0.2) * (1 - rampa(t, M.cinco, 0.3))} tam={260} color={MANGO} />}
      <Tablero t={t} cierre={cierre} />
      <Actor esp="zorro-corbata" x={cierre ? 540 : 540} t={t} alto={380} cara={cierre ? "guino" : "feliz"} bi={-50 * pulso(t, M.capacidad - 0.3, 1.2)} semilla={2} />
    </EscenaV3>
  );
}

/* ═════ 3–6 · Las cinco de capacidad, una por una ═════ */
function Capacidad({ t }) {
  const g = im(t);
  const cam = mover(t, { s: 1.0, x: 540, y: 968 }, [{ a: S(3), b: E(3), s: 1.03, x: 520, y: 960 }, { a: S(4), b: E(4), s: 1.0, x: 560, y: 968 }, { a: S(5), b: E(5), s: 1.04, x: 540, y: 940 }, { a: S(6), b: E(6), s: 1.0, x: 540, y: 968 }]);
  const fase = t < S(4) - 0.2 ? 1 : t < S(5) - 0.2 ? 2 : t < S(6) - 0.2 ? 3 : t < M.cincob - 0.2 ? 4 : 5;
  const [ic, txt] = PAL[fase - 1];
  const nivel = fase === 1 ? (120 + 530 * sale(rampa(t, M.flojos - 0.3, 1.2))) * (1 - 0.85 * sale(rampa(t, M.pico - 0.4, 0.8))) : 0;
  const camion = sale(rampa(t, M.subcontratar - 0.3, 1.2));
  const reloj = fase === 3 ? (t < M.ocioso - 0.3 ? t * 600 : t * 40) : 0;
  return (
    <EscenaV3 cam={cam} mundo="fabrica" t={t} dx={g.dx} dy={g.dy}>
      <Cifra x={190} y={300} txt={String(fase)} p={rebote(rampa(t, [M.uno, M.dos, M.tresb, M.cuatro, M.cincob][fase - 1] - 0.15, 0.3))} tam={200} color={AZUL3} />
      <Rotulo x={620} y={300} txt={`${ic} ${txt}`} p={rampa(t, [M.uno, M.dos, M.tresb, M.cuatro, M.cincob][fase - 1] - 0.1, 0.3)} tam={58} fondo={CREMA} />
      {fase === 1 && <>
        <Bodega x={540} y={1200} w={420} h={560} nivel={nivel} max={700} etiqueta={false} />
        <Rotulo x={540} y={560} txt={t < M.pico - 0.4 ? "meses flojos: guardo ⬆" : "meses pico: vendo ⬇"} p={rampa(t, M.flojos - 0.3, 0.3)} tam={42} fondo={t < M.pico - 0.4 ? "#DDE3FF" : "#FFE1D8"} />
      </>}
      {fase === 2 && <>
        <Cuadrilla x={250} y={1250} n={6} t={t} alto={190} sep={115} entra={rampa(t, M.contratar - 0.3, 0.6)} sale={t > M.despedir - 0.2 ? 2 : 0} />
        <Rotulo x={350} y={700} txt="contratar ➕" p={rampa(t, M.contratar - 0.3, 0.3)} tam={48} fondo="#E3F6EC" />
        <Rotulo x={760} y={830} txt="despedir ➖" p={rampa(t, M.despedir - 0.3, 0.3)} tam={48} fondo="#FFE1D8" />
      </>}
      {fase === 3 && <>
        <div style={{ position: "absolute", left: 340, top: 560, width: 400, height: 400, borderRadius: "50%", background: "#fff", border: `12px solid ${TINTA}`, boxShadow: "0 16px 0 rgba(30,18,10,.25)" }}>
          <div style={{ position: "absolute", left: 186, top: 60, width: 16, height: 150, background: TINTA, borderRadius: 8, transformOrigin: "50% 100%", transform: `rotate(${reloj}deg)` }} />
          <div style={{ position: "absolute", left: 190, top: 110, width: 10, height: 100, background: ROJO3, borderRadius: 5, transformOrigin: "50% 100%", transform: `rotate(${reloj / 12}deg)` }} />
        </div>
        <Rotulo x={540} y={1040} txt={t < M.ocioso - 0.3 ? "⏰ horas extra" : "😴 tiempo ocioso"} p={rampa(t, M.extra - 0.3, 0.3)} tam={52} fondo={t < M.ocioso - 0.3 ? "#FFE9C7" : "#E9E4FF"} />
      </>}
      {fase >= 4 && <>
        <Pieza src="art/camion-lleno.png" x={lerp(-300, 640, camion)} y={1180} w={560} />
        <Rotulo x={640} y={860} txt="🏭 otra fábrica" p={rampa(t, M.subcontratar, 0.3) * (fase === 4 ? 1 : 0.0)} tam={44} />
        {fase === 5 && <Actor esp="conejo-casco" x={760} t={t} alto={300} cara="feliz" salto={30 * pulso(t, M.cincob, 0.5)} semilla={4} />}
        {fase === 5 && <Rotulo x={760} y={1120} txt="🕓 medio tiempo" p={rampa(t, M.cincob, 0.3)} tam={42} fondo="#E3F6EC" />}
      </>}
      <Actor esp="zorro-corbata" x={150} t={t} alto={320} cara={fase === 2 && t > M.despedir ? "triste" : "feliz"} bd={-40 * pulso(t, M.uno, 1)} semilla={2} />
    </EscenaV3>
  );
}

/* ═════ 7–10 · Las tres de demanda ═════ */
function Demanda({ t }) {
  const g = im(t);
  const cam = mover(t, { s: 1.0, x: 540, y: 968 }, [{ a: S(9), b: E(9), s: 1.04, x: 540, y: 950 }, { a: S(10), b: E(10), s: 1.0, x: 540, y: 968 }]);
  const pFeb = rampa(t, M.febrero - 0.3, 0.3);
  const pDesc = rampa(t, M.descuentos - 0.3, 0.3);
  const f10 = t > S(10) - 0.2;
  return (
    <EscenaV3 cam={cam} mundo="fabrica" t={t} dx={g.dx} dy={g.dy}>
      <Rotulo x={540} y={250} txt="DEMANDA: lo que te piden" p={rampa(t, S(7) - 0.1, 0.3)} tam={44} fondo="#FFE1D8" />
      {!f10 && <>
        <Rotulo x={300} y={420} txt="febrero: flojo 💤" p={pFeb} tam={46} fondo="#E9E4FF" giro={-3} />
        <div style={{ position: "absolute", left: 560, top: 360, width: 360, height: 200, transform: `scale(${rebote(pDesc)}) rotate(8deg)`, opacity: Math.min(1, pDesc * 3) }}>
          <div style={{ position: "absolute", inset: 0, background: ROJO3, border: `8px solid ${TINTA}`, borderRadius: "24px 60px 60px 24px", boxShadow: "0 12px 0 rgba(30,18,10,.3)" }} />
          <div style={{ position: "absolute", inset: 0, display: "flex", alignItems: "center", justifyContent: "center", fontFamily: "Sora", fontWeight: 800, fontSize: 96, color: "#fff" }}>−20 %</div>
        </div>
        <Rotulo x={540} y={700} txt="📣 influir en la demanda" p={rampa(t, M.influir - 0.3, 0.3)} tam={52} fondo={MANGO} />
        <Rotulo x={540} y={830} txt="precios · publicidad · promociones" p={rampa(t, M.precios - 0.3, 0.3)} tam={38} />
        {[0, 1, 2, 3].map((k) => <Actor key={k} esp={["perro", "gato", "hamster", "panda"][k]} x={lerp(1300, 560 + k * 120, sale(rampa(t, M.influir + k * 0.15, 0.8)))} t={t} alto={230} cara="feliz" semilla={k * 3} espejo />)}
      </>}
      {f10 && <>
        <Rotulo x={330} y={430} txt="📝 órdenes pendientes" p={rampa(t, M.ordenes - 0.3, 0.3)} tam={44} fondo="#FFF1C4" />
        <Rotulo x={330} y={540} txt="«te lo entrego después»" p={rampa(t, M.despues - 0.4, 0.3)} tam={36} />
        <Rotulo x={760} y={720} txt="temporadas opuestas" p={rampa(t, M.mezclar - 0.3, 0.3)} tam={44} fondo="#DDE3FF" />
        <Cifra x={640} y={880} txt="☀️" p={rampa(t, M.mezclar, 0.3)} tam={130} />
        <Cifra x={880} y={880} txt="❄️" p={rampa(t, M.opuesta - 0.5, 0.3)} tam={130} />
        <Rotulo x={760} y={1000} txt="podadoras + barredoras de nieve" p={rampa(t, M.opuesta - 0.3, 0.3)} tam={32} />
        {[0, 1, 2].map((k) => <Actor key={k} esp={["perro", "gato", "hamster"][k]} x={150 + k * 120} y={1440} t={t} alto={220} cara={k === 0 ? "tranquila" : "feliz"} semilla={k * 3} />)}
      </>}
      <Actor esp="zorro-corbata" x={f10 ? 900 : 220} t={t} alto={340} cara="feliz" bi={-60 * pulso(t, M.descuentos - 0.2, 1)} semilla={2} espejo={f10} />
    </EscenaV3>
  );
}

const pinta = (p, t) => {
  if (p.tipo === "tablero") return <Inicio t={t} />;
  if (p.tipo === "capacidad") return <Capacidad t={t} />;
  if (p.tipo === "demanda") return <Demanda t={t} />;
  return <Inicio t={t} cierre />;
};

const [SFX, fx] = hazSfx();
fx(0.05, "golpe", 0.45); PAL.forEach((_, k) => fx(M.ocho - 0.1 + k * 0.1, "pop-suave", 0.15)); fx(M.tres - 0.15, "toc-grave", 0.3); fx(M.capacidad - 0.4, "pop", 0.3);
fx(S(3) - 0.3, "whoosh", 0.35); fx(M.uno - 0.15, "pop", 0.3); fx(M.flojos - 0.3, "caja", 0.3); fx(M.pico - 0.4, "desliza", 0.3);
fx(M.dos - 0.15, "pop", 0.3); fx(M.contratar - 0.3, "pasos", 0.3); fx(M.despedir - 0.2, "toc-grave", 0.3);
fx(M.tresb - 0.15, "pop", 0.3); fx(M.extra - 0.3, "redoble", 0.2); fx(M.ocioso - 0.3, "suspiro", 0.3);
fx(M.cuatro - 0.15, "pop", 0.3); fx(M.subcontratar - 0.3, "camion", 0.35); fx(M.cincob - 0.15, "pop", 0.3);
fx(S(7) - 0.3, "whoosh", 0.35); fx(M.febrero - 0.3, "pop-suave", 0.25); fx(M.descuentos - 0.3, "sello", 0.35);
sfxReto(fx, RETO.t0);
fx(M.influir - 0.3, "campana", 0.3); fx(M.ordenes - 0.3, "papel", 0.3); fx(M.mezclar, "pop", 0.25); fx(M.opuesta - 0.5, "pop", 0.25);
fx(S(11) - 0.3, "whoosh", 0.35); fx(M.gratis - 0.2, "golpe", 0.35); fx(M.costo - 0.3, "monedas", 0.35);

const CLAVE = /^(capacidad:?|demanda:?|inventario|contratar|despedir|extra|ocioso|subcontratar|parcial|influir|pendientes|opuesta)[.,:;?…!¡»]*$/i;
export const DURACION = T.DURACION_S;
export const RETO_SILENCIO = [RETO.t0 - 0.2, RETO.t0 + RETO_S];
export const LG02 = marcoLG({ T, planos: PLANOS, pinta, sfx: SFX, clave: CLAVE, audio: "audio/lg02-ocho-palancas-v3.mp3", golpes: GOLPES, reto: RETO });
