/*
 * Logística · LG-13 «El colchón de CA&J» (lg13-colchon-caj).
 * Una idea: requerimiento de producción = demanda + inventario de seguridad − inventario inicial.
 * Jacobs y Chase 2014, cap. 19, caso CA&J (planeación con inventario de seguridad del 25 % de la demanda):
 * demanda 1.800, 1.500, 1.100, 900, 1.100, 1.600; seguridad 450, 375, 275, 225, 275, 400; inicial 400, 450,
 * 375, 275, 225, 275; requerimiento 1.850, 1.425, 1.000, 850, 1.150, 1.725 = 8.000 (= demanda total).
 * Mismos datos que la actividad de Gen log26-pla-h10-requerimiento.
 */
import { MANGO, TINTA } from "../../comun/base.jsx";
import { crearTiempo } from "../../comun/tiempo.js";
import { hazSfx, mover } from "../../comun/Video.jsx";
import { EscenaV3, Cifra, Rotulo, sfxReto, RETO_S, cuenta, miles, ROJO3, VERDE3, AZUL3 } from "../../comun/v3.jsx";
import { Actor, Calculo, Bodega, Hoja, MESES, rampa, pulso, sale, lerp } from "../lg/piezas.jsx";
import { marcoLG, golpe } from "../lg/marco.jsx";
import DATOS from "./tiempos.json";

const T = crearTiempo(DATOS, { extra: [0.3, 0.2, 0.2, 0.2, 0.2, RETO_S + 0.4, 0.2, 0.2, 0.2, 0.2, 0.2] });
const { S, E, W } = T;
const M = {
  siempre: W(1, "colchón.", 0.3), producir: W(1, "producir", 0.6), vende: W(1, "vende?", 0.95),
  caj: W(2, "CA&J,", 0.05), vacia: W(2, "vacía:", 0.35), seg: W(2, "seguridad", 0.6), p25: W(2, "25", 0.75), mes: W(2, "mes.", 0.95),
  e1800: W(3, "1.800.", 0.35), e450: W(3, "450.", 0.9),
  e400: W(4, "400", 0.6),
  dem: W(5, "demanda,", 0.15), col: W(5, "colchón,", 0.3), menos: W(5, "menos", 0.4), cuanto: W(5, "¿Cuánto", 0.7),
  r1800: W(6, "1.800,", 0.05), r450: W(6, "450,", 0.35), r400: W(6, "400:", 0.6), r1850: W(6, "1.850.", 0.9),
  req: W(7, "requerimiento", 0.5),
  feb: W(8, "Febrero", 0.05), f450: W(8, "450.", 0.5), asi: W(8, "así,", 0.75),
  sumar: W(9, "sumar", 0.1), r8000: W(9, "8.000:", 0.45), igual: W(9, "mismo", 0.7), demanda: W(9, "demanda.", 0.95),
  pierde: W(10, "pierde:", 0.3), pasa: W(10, "pasa", 0.5), sig: W(10, "siguiente.", 0.95),
  ahora: W(11, "Ahora", 0.05), excel: W(11, "Excel.", 0.35), f1: W(11, "Demanda,", 0.55), f2: W(11, "colchón,", 0.75), f3: W(11, "inicial.", 0.95),
};
const RETO = { t0: E(5) + 0.2, a: "1.800", b: "1.850", gana: "b", y: 440, pregunta: "¿Cuánto produce en enero?" };
const GOLPES = [{ t: 0.1, f: 1 }, { t: M.e450, f: 0.5 }, { t: RETO.t0 + RETO_S, f: 0.8 }, { t: M.r1850, f: 0.6 }, { t: M.r8000, f: 0.8 }];
const im = golpe(GOLPES);

const DEMC = [1800, 1500, 1100, 900, 1100, 1600];
const SS = [450, 375, 275, 225, 275, 400];
const INI = [400, 450, 375, 275, 225, 275];
const REQ = [1850, 1425, 1000, 850, 1150, 1725];

const PLANOS = [
  { tipo: "gancho", desde: 0 },
  { tipo: "enero", desde: S(3) - 0.3, entra: "barrido" },
  { tipo: "hoja", desde: S(8) - 0.3, entra: "barrido-izq" },
  { tipo: "excel", desde: S(11) - 0.3, entra: "zoom" },
  { tipo: "cierre", desde: E(11) - 0.9, entra: "fundido" },
];

/* ═════ 1–2 · La bodega que nunca queda vacía ═════ */
function Gancho({ t, cierre = false }) {
  const g = im(t);
  const cam = cierre ? mover(t, { s: 1.0, x: 540, y: 968 }, [{ a: E(11) - 0.9, b: T.DURACION_S, s: 1.06, x: 540, y: 940 }])
    : mover(t, { s: 1.07, x: 400, y: 1000 }, [{ a: 0.2, b: E(1), s: 1.0, x: 540, y: 968 }, { a: S(2), b: E(2), s: 1.04, x: 540, y: 900 }]);
  /* la bodega baja y sube, pero nunca toca el piso */
  const nivel = cierre ? 450 : 330 + 140 * Math.sin(t * 1.6);
  return (
    <EscenaV3 cam={cam} mundo="bodega" t={t} dx={g.dx} dy={g.dy} letrero="CA&J" icono="▲">
      <Bodega x={300} y={1340} w={400} h={560} nivel={nivel} max={700} etiqueta={false} />
      <div style={{ position: "absolute", left: 300 - 184, top: 1340 - 14 - 140, width: 368, height: 0, borderTop: `8px dashed ${ROJO3}`, opacity: cierre ? 1 : rampa(t, M.siempre - 0.3, 0.4) }} />
      <Rotulo x={300} y={1090} txt="colchón" p={cierre ? 1 : rampa(t, M.siempre - 0.2, 0.3)} tam={40} fondo={ROJO3} color="#fff" giro={-3} />
      <Rotulo x={540} y={680} txt="¿producir más de lo que vende?" p={cierre ? 0 : rampa(t, M.producir - 0.3, 0.3) * (1 - rampa(t, S(2) - 0.3, 0.3))} tam={42} giro={-2} />
      <Cifra x={720} y={360} txt="25 %" p={cierre ? 1 : rampa(t, M.p25 - 0.3, 0.3)} tam={150} color={MANGO} />
      <Rotulo x={720} y={480} txt="de la demanda del mes" p={cierre ? 1 : rampa(t, M.mes - 0.4, 0.3)} tam={38} />
      <Rotulo x={720} y={580} txt="inventario de seguridad" p={cierre ? 0 : rampa(t, M.seg - 0.3, 0.3)} tam={40} fondo="#DDE3FF" giro={2} />
      <Actor esp="gato-gafas" x={800} t={t} alto={300} cara={cierre ? "guino" : t > M.vacia - 0.3 ? "feliz" : "tranquila"} bd={-40 * pulso(t, M.vacia - 0.2, 1)} semilla={6} />
    </EscenaV3>
  );
}

/* ═════ 3–7 · Enero: demanda + colchón − inicial ═════ */
function Enero({ t }) {
  const g = im(t);
  const cam = mover(t, { s: 1.0, x: 540, y: 968 }, [{ a: S(5), b: E(5), s: 1.04, x: 540, y: 900 }, { a: S(6), b: E(6), s: 1.06, x: 540, y: 860 }, { a: S(7), b: E(7), s: 1.0, x: 540, y: 968 }]);
  const enReto = t > RETO.t0 - 1.0 && t < RETO.t0 + RETO_S + 2.7;
  const lleno = lerp(0, 400, sale(rampa(t, M.e400 - 0.4, 0.8)));
  return (
    <EscenaV3 cam={cam} mundo="bodega" t={t} dx={g.dx} dy={g.dy} letrero="CA&J" icono="▲">
      <Cifra x={200} y={330} txt="ENE" p={rampa(t, S(3) - 0.3, 0.3)} tam={90} color={TINTA} />
      <Calculo x={720} y={430} partes="pide" res="1.800" p={rampa(t, S(3) - 0.2, 0.3)} pr={rampa(t, M.e1800 - 0.2, 0.3)} tam={52} />
      <Calculo x={720} y={560} partes="1.800 × 25 % =" res="450" p={rampa(t, M.e1800 + 0.2, 0.3)} pr={rampa(t, M.e450 - 0.2, 0.3)} tam={48} fondo="#FFE1D8" />
      <Bodega x={300} y={1340} w={400} h={560} nivel={lleno} max={700} />
      <Rotulo x={300} y={1400} txt="inventario inicial" p={rampa(t, M.e400 - 0.3, 0.3)} tam={34} />
      <div style={{ opacity: enReto ? 0 : 1 - rampa(t, M.r1800 - 0.3, 0.2) }}>
        <Rotulo x={720} y={690} txt="+ demanda" p={rampa(t, M.dem - 0.3, 0.3)} tam={44} fondo="#FFF1C4" />
        <Rotulo x={720} y={780} txt="+ colchón" p={rampa(t, M.col - 0.3, 0.3)} tam={44} fondo="#FFE1D8" />
        <Rotulo x={720} y={870} txt="− lo que ya tiene" p={rampa(t, M.menos - 0.3, 0.3)} tam={44} fondo="#DDE3FF" />
      </div>
      <Calculo x={600} y={720} partes="1.800 + 450 − 400 =" res="1.850" p={rampa(t, M.r1800 - 0.2, 0.3)} pr={rampa(t, M.r1850 - 0.2, 0.3)} tam={52} />
      <Rotulo x={600} y={860} txt="requerimiento de producción" p={rampa(t, M.req - 0.3, 0.3)} tam={42} fondo={VERDE3} color="#fff" giro={-2} />
      <Actor esp="gato-gafas" x={820} t={t} alto={300} cara={t > M.r1850 ? "feliz" : "tranquila"} bi={-40 * pulso(t, M.r1850 - 0.2, 1)} semilla={6} />
    </EscenaV3>
  );
}

/* ═════ 8–10 · Mes a mes: el colchón se traslada ═════ */
function HojaEsc({ t }) {
  const g = im(t);
  const cam = mover(t, { s: 1.0, x: 540, y: 968 }, [{ a: S(9), b: E(9), s: 1.04, x: 540, y: 900 }, { a: S(10), b: E(10), s: 1.0, x: 540, y: 968 }]);
  const tf = (i) => (i === 0 ? S(8) - 0.3 : M.f450 - 0.2 + (i - 1) * 0.35);
  const pf = (i) => rampa(t, tf(i), 0.35);
  /* flecha: el colchón de un mes baja a ser el inicial del siguiente */
  const pFl = rampa(t, M.f450 - 0.5, 0.5) * (1 - rampa(t, S(9) - 0.2, 0.3));
  const pFl2 = rampa(t, M.pasa - 0.3, 0.4);
  const pSum = rampa(t, M.sumar - 0.2, 0.4);
  const X0 = 540 - 420;
  return (
    <EscenaV3 cam={cam} mundo="bodega" t={t} dx={g.dx} dy={g.dy} letrero="CA&J" icono="▲">
      <Hoja x={540} y={160} titulo="CA&J · requerimiento" cols={["Mes", "Inicial", "Demanda", "Colchón", "Producir"]} anchos={[110, 170, 190, 180, 190]}
        filas={MESES.map((m, k) => [m, miles(INI[k]), miles(DEMC[k]), miles(SS[k]), miles(REQ[k])])} p={rampa(t, S(8) - 0.3, 0.35)} pf={pf} resalta={pSum > 0 ? -1 : 1} tam={38} />
      <div style={{ position: "absolute", left: X0 + 650 - 8, top: 160 + 58 + 46, width: 206, height: 6 * 57 + 10, border: `8px solid ${VERDE3}`, borderRadius: 16, opacity: Math.min(1, pSum * 2) }} />
      <Calculo x={540} y={720} partes="producir" res={miles(cuenta(t, M.r8000 - 0.6, 0.7, 0, 8000))} p={pSum} pr={rampa(t, M.r8000 - 0.6, 0.3)} tam={52} />
      <Calculo x={540} y={850} partes="vender" res="8.000" p={rampa(t, M.igual - 0.3, 0.3)} pr={rampa(t, M.demanda - 0.3, 0.3)} tam={52} fondo="#FFF1C4" />
            <Rotulo x={540} y={700} txt="colchón de enero = inicial de febrero" p={pFl} tam={38} fondo="#FFE1D8" />
      <Rotulo x={540} y={990} txt="el colchón pasa al mes siguiente" p={rampa(t, M.pasa - 0.2, 0.3)} tam={42} fondo={ROJO3} color="#fff" giro={-2} />
      <Actor esp="gato-gafas" x={880} t={t} alto={280} cara={t > M.r8000 ? "feliz" : "tranquila"} cab={-10 * pulso(t, M.r8000, 1)} semilla={6} />
    </EscenaV3>
  );
}

/* ═════ 11 · Ahora tú ═════ */
function Excel({ t }) {
  const g = im(t);
  const cam = mover(t, { s: 1.0, x: 540, y: 968 }, [{ a: S(11), b: E(11), s: 1.04, x: 540, y: 900 }]);
  return (
    <EscenaV3 cam={cam} mundo="bodega" t={t} dx={g.dx} dy={g.dy} letrero="CA&J" icono="▲">
      <Hoja x={540} y={260} titulo="Excel · CA&J" cols={["Mes", "Producir"]} anchos={[150, 560]}
        filas={MESES.map((m, k) => [m, k ? `=${miles(DEMC[k])}+${SS[k]}−${INI[k]}` : "=1.800+450−400"])} p={rampa(t, S(11) - 0.3, 0.35)} pf={(i) => rampa(t, S(11) + i * 0.25, 0.3)} tam={40} />
      <Rotulo x={260} y={860} txt="+ demanda" p={rampa(t, M.f1 - 0.2, 0.3)} tam={40} fondo="#FFF1C4" />
      <Rotulo x={540} y={860} txt="+ colchón" p={rampa(t, M.f2 - 0.2, 0.3)} tam={40} fondo="#FFE1D8" />
      <Rotulo x={820} y={860} txt="− inicial" p={rampa(t, M.f3 - 0.2, 0.3)} tam={40} fondo="#DDE3FF" />
      <Actor esp="gato-gafas" x={820} t={t} alto={300} cara="feliz" bd={-50 * pulso(t, M.ahora - 0.2, 1)} semilla={6} />
    </EscenaV3>
  );
}

const pinta = (p, t) => {
  if (p.tipo === "gancho") return <Gancho t={t} />;
  if (p.tipo === "enero") return <Enero t={t} />;
  if (p.tipo === "hoja") return <HojaEsc t={t} />;
  if (p.tipo === "excel") return <Excel t={t} />;
  return <Gancho t={t} cierre />;
};

const [SFX, fx] = hazSfx();
fx(0.05, "golpe", 0.45); fx(0.3, "caja", 0.3); fx(M.siempre - 0.3, "tiza-larga", 0.25); fx(M.producir - 0.3, "toc-grave", 0.3);
fx(M.caj - 0.1, "letrero", 0.3); fx(M.p25 - 0.3, "pop", 0.32); fx(M.seg - 0.3, "pop", 0.28);
fx(S(3) - 0.3, "whoosh", 0.35); fx(M.e1800 - 0.2, "ding", 0.28); fx(M.e450 - 0.2, "ding", 0.3); fx(M.e400 - 0.4, "caja", 0.3);
fx(M.dem - 0.3, "pop", 0.25); fx(M.col - 0.3, "pop", 0.25); fx(M.menos - 0.3, "pop", 0.25);
sfxReto(fx, RETO.t0);
fx(M.r1850 - 0.2, "ding-doble", 0.32); fx(M.req - 0.3, "sello", 0.32);
fx(S(8) - 0.3, "whoosh", 0.35); for (let i = 1; i < 6; i++) fx(M.f450 - 0.2 + (i - 1) * 0.35, "toc", 0.2);
fx(M.sumar - 0.2, "tiza-larga", 0.28); fx(M.r8000 - 0.6, "monedas", 0.3); fx(M.demanda - 0.3, "ding-doble", 0.3); fx(M.pasa - 0.3, "desliza", 0.3);
fx(S(11) - 0.3, "whoosh", 0.35); fx(M.f1 - 0.2, "pop", 0.25); fx(M.f2 - 0.2, "pop", 0.25); fx(M.f3 - 0.2, "pop", 0.25); fx(E(11) - 0.9, "whoosh", 0.3);

const CLAVE = /^(colchón|seguridad|1\.850|requerimiento|8\.000)[.,:;?…!¡»]*$/i;
export const DURACION = T.DURACION_S;
export const RETO_SILENCIO = [RETO.t0 - 0.2, RETO.t0 + RETO_S];
export const LG13 = marcoLG({ T, planos: PLANOS, pinta, sfx: SFX, clave: CLAVE, audio: "audio/lg13-colchon-caj.mp3", golpes: GOLPES, reto: RETO });
