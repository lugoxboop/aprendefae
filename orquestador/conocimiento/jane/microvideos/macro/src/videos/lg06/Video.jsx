/*
 * Logística · LG-06 «Plan 2: subcontratar» (lg06-plan2-subcontratar).
 * Una idea: fuerza de trabajo para el mes más bajo y subcontratar el resto.
 * Render 2014, cap. 13, ejemplo 3 (pp. 529-530): marzo, mes más bajo, 38 unidades/día →
 * 7,6 trabajadores (7 de tiempo completo y 1 de medio tiempo); 38 × 124 = 4.712 unidades en casa;
 * subcontratadas 6.200 − 4.712 = 1.488 × 20 $ = 29.760 $; mano de obra 7,6 × 80 $ × 124 = 75.392 $;
 * costo total 105.152 $ (sin costo de inventario).
 */
import { CREMA, MANGO, TINTA, Pieza } from "../../comun/base.jsx";
import { crearTiempo } from "../../comun/tiempo.js";
import { hazSfx, mover } from "../../comun/Video.jsx";
import { EscenaV3, Cifra, Rotulo, sfxReto, RETO_S, cuenta, miles, TEJA, ROJO3, VERDE3, AZUL3 } from "../../comun/v3.jsx";
import { Actor, Pizarron, Barras, Calculo, Cuadrilla, Bodega, Plan, DIARIA, clamp01, lerp, sale, rampa, rebote, pulso } from "../lg/piezas.jsx";
import { marcoLG, golpe } from "../lg/marco.jsx";
import DATOS from "./tiempos.json";

const T = crearTiempo(DATOS, { extra: [0.3, 0.2, 0.2, 0.2, 0.2, 0.2, 0.2, 0.2, RETO_S + 0.4, 0.2, 0.2] });
const { S, E, W } = T;
const M = {
  menos: W(1, "Menos", 0.05), cero: W(1, "cero", 0.3), barato: W(1, "barato.", 0.6), loes: W(1, "es?", 0.9),
  plan2: W(2, "2,", 0.1), solo: W(2, "solo", 0.3), flojo: W(2, "flojo:", 0.7), marzo: W(2, "marzo.", 0.9),
  m800: W(3, "800", 0.1), m21: W(3, "21", 0.2), m38: W(3, "38", 0.4), m76: W(3, "7,6", 0.8),
  siete: W(4, "7", 0.05), parcial: W(4, "parcial.", 0.8),
  d124: W(5, "124", 0.1), produce: W(5, "produce", 0.4), u4712: W(5, "4.712", 0.6),
  pide: W(6, "pide", 0.2), u6200: W(6, "6.200.", 0.4), faltan: W(6, "Faltan", 0.7), u1488: W(6, "1.488.", 0.8),
  otra: W(7, "otra", 0.3), sub: W(7, "subcontratación,", 0.5), veinte: W(7, "20", 0.8),
  r29: W(9, "29.760", 0.1),
  nomina: W(10, "nómina", 0.1), n76: W(10, "7,6,", 0.2), n80: W(10, "80,", 0.4), n124: W(10, "124", 0.6), n75: W(10, "75.392.", 0.9),
  total: W(11, "Total:", 0.05), t105: W(11, "105.152.", 0.2), plan1: W(11, "1.", 0.6), plan3: W(11, "3?", 0.95),
};
const RETO = { t0: E(8) + 0.2, a: "$29.760", b: "$124.000", gana: "a", y: 440, pregunta: "¿Cuánto paga por subcontratar?" };
const GOLPES = [{ t: 0.1, f: 1 }, { t: M.loes, f: 0.6 }, { t: M.m76, f: 0.5 }, { t: M.u1488, f: 0.7 }, { t: RETO.t0 + RETO_S, f: 0.8 }, { t: M.n75, f: 0.5 }, { t: M.t105 + 0.8, f: 1 }];
const im = golpe(GOLPES);

const PLANOS = [
  { tipo: "gancho", desde: 0 },
  { tipo: "marzo", desde: S(2) - 0.3, entra: "barrido" },
  { tipo: "falta", desde: S(5) - 0.3, entra: "zoom" },
  { tipo: "total", desde: S(10) - 0.3, entra: "barrido-izq" },
  { tipo: "cierre", desde: E(11) - 0.9, entra: "fundido" },
];

/* ═════ 1 · Menos gente, cero bodega ═════ */
function Gancho({ t, cierre = false }) {
  const g = im(t);
  const cam = cierre ? mover(t, { s: 1.0, x: 540, y: 968 }, [{ a: E(11) - 0.9, b: T.DURACION_S, s: 1.06, x: 540, y: 940 }])
    : mover(t, { s: 1.06, x: 540, y: 940 }, [{ a: 0.2, b: E(1), s: 1.0, x: 540, y: 968 }]);
  const salen = cierre ? 1 : sale(rampa(t, 0.1, 0.8));
  const vacia = cierre ? 1 : rampa(t, M.cero - 0.3, 0.3);
  return (
    <EscenaV3 cam={cam} mundo="fabrica" t={t} dx={g.dx} dy={g.dy}>
      <Bodega x={300} y={1020} w={360} h={480} nivel={650 * (1 - sale(rampa(t, M.cero - 0.4, 0.5))) * (cierre ? 0 : 1)} max={700} etiqueta={false} />
      <Cifra x={300} y={420} txt="0" p={vacia} tam={170} color={VERDE3} />
      <Rotulo x={300} y={540} txt="bodega" p={vacia} tam={40} />
      <Cifra x={780} y={420} txt="menos" p={1} tam={120} color={ROJO3} />
      <Rotulo x={780} y={540} txt="personal" p={1} tam={40} />
      <Rotulo x={780} y={720} txt="suena barato…" p={cierre ? 0 : rampa(t, M.barato - 0.3, 0.3)} tam={46} fondo="#DDF5E6" giro={-4} />
      <Rotulo x={780} y={830} txt="¿lo es?" p={cierre ? 0 : rampa(t, M.loes - 0.2, 0.3)} tam={56} fondo={ROJO3} color="#fff" giro={3} />
      <Cuadrilla x={110} y={1400} n={10} t={t} alto={200} sep={120} col={5} entra={1} sale={Math.round(2 * salen)} />
      <Actor esp="zorro-corbata" x={950} t={t} alto={280} cara={cierre ? "guino" : t > M.loes - 0.3 ? "triste" : "feliz"} cab={10 * pulso(t, M.loes - 0.2, 1.2)} semilla={2} />
    </EscenaV3>
  );
}

/* ═════ 2–4 · Gente para el mes más flojo ═════ */
function Marzo({ t }) {
  const g = im(t);
  const cam = mover(t, { s: 1.0, x: 540, y: 968 }, [{ a: S(3), b: E(3), s: 1.03, x: 540, y: 1000 }, { a: S(4), b: E(4), s: 1.05, x: 540, y: 1120 }]);
  const pB = (k) => rampa(t, S(2) - 0.1 + k * 0.08, 0.4);
  const fl = rampa(t, M.flojo - 0.3, 0.3);
  const col = (k) => (fl > 0 && k === 2 ? VERDE3 : fl > 0 ? "#D9C3B3" : TEJA);
  const pL = rampa(t, M.m38 - 0.2, 0.6);
  const llega = rampa(t, M.m76 - 0.4, 1.2);
  return (
    <EscenaV3 cam={cam} mundo="fabrica" t={t} dx={g.dx} dy={g.dy}>
      <Pizarron x={540} y={180} w={1000} h={520} p={rampa(t, S(2) - 0.3, 0.4)} titulo="demanda diaria">
        <Barras w={1000} h={520} vals={DIARIA} max={80} pB={pB} color={col} txt={(v) => v} linea={38} pL={pL} top={110} marca={fl > 0 ? 2 : -1} />
      </Pizarron>
      <Rotulo x={540} y={770} txt="⬇ el mes más flojo" p={fl * (1 - rampa(t, M.m800 - 0.3, 0.3))} tam={42} fondo="#DDF5E6" />
      <Calculo x={540} y={790} partes="800 ÷ 21 =" res="38 al día" p={rampa(t, M.m800 - 0.3, 0.3)} pr={rampa(t, M.m38 - 0.2, 0.3)} tam={54} />
      <Calculo x={540} y={940} partes="38 ÷ 5 =" res="7,6 trabajadores" p={rampa(t, M.m38 + 0.6, 0.3)} pr={rampa(t, M.m76 - 0.2, 0.3)} tam={54} />
      <Rotulo x={290} y={1130} txt="7 tiempo completo" p={rampa(t, M.siete - 0.2, 0.3)} tam={36} fondo="#DDE3FF" />
      <Rotulo x={760} y={1130} txt="+ 1 medio tiempo" p={rampa(t, M.parcial - 0.4, 0.3)} tam={36} fondo="#FFF1C4" />
      <Cuadrilla x={110} y={1400} n={7.6} t={t} alto={200} sep={120} col={5} entra={llega} />
      <Actor esp="zorro-corbata" x={950} t={t} alto={280} cara={t > M.m76 ? "feliz" : "tranquila"} bi={-50 * pulso(t, M.m76 - 0.2, 1)} semilla={2} />
    </EscenaV3>
  );
}

/* ═════ 5–9 · Lo que falta lo hace otra fábrica ═════ */
function Falta({ t }) {
  const g = im(t);
  const cam = mover(t, { s: 1.0, x: 540, y: 968 }, [{ a: S(6), b: E(6), s: 1.04, x: 540, y: 900 }, { a: S(7), b: E(7), s: 1.0, x: 540, y: 968 }]);
  const enReto = t > RETO.t0 - 1.0 && t < RETO.t0 + RETO_S + 2.7;
  const fuera = enReto ? 0 : 1;
  const hH = 900, base = 1300;
  const hEn = (hH * 4712) / 6200;
  const pEn = sale(rampa(t, S(5) - 0.1, 2.2));
  const pDem = rampa(t, M.u6200 - 0.4, 0.4);
  const pHueco = rampa(t, M.faltan - 0.3, 0.4);
  const camion = sale(rampa(t, M.otra - 0.4, 1.3));
  const tras = rampa(t, RETO.t0 + RETO_S + 2.4, 0.3);
  return (
    <EscenaV3 cam={cam} mundo="fabrica" t={t} dx={g.dx} dy={g.dy}>
      <div style={{ opacity: fuera }}>
        {/* columna de 6.200: en casa (teja) + hueco (rayado) */}
        <div style={{ position: "absolute", left: 140, top: base - hH, width: 300, height: hH, border: `7px dashed ${TINTA}`, borderRadius: 18, opacity: pDem, boxSizing: "border-box" }} />
        <div style={{ position: "absolute", left: 140, top: base - hEn * pEn, width: 300, height: hEn * pEn, background: TEJA, border: `7px solid ${TINTA}`, borderRadius: 18, boxSizing: "border-box" }} />
        {pHueco > 0 && <div style={{ position: "absolute", left: 147, top: base - hH + 7, width: 286, height: hH - hEn - 14, opacity: pHueco * (0.75 + 0.25 * Math.sin(t * 7)), background: `repeating-linear-gradient(45deg, ${ROJO3}55 0 18px, transparent 18px 36px)`, borderRadius: 12 }} />}
        <Cifra x={290} y={base - hEn / 2} txt={miles(cuenta(t, S(5) - 0.1, 2.2, 0, 4712))} p={rampa(t, S(5) + 0.3, 0.3)} tam={84} color={CREMA} />
        <Rotulo x={290} y={base + 60} txt="en casa · 38 × 124" p={rampa(t, M.d124 - 0.2, 0.3)} tam={32} />
        <Rotulo x={290} y={base - hH - 50} txt="el semestre pide 6.200" p={pDem} tam={34} />
        <Cifra x={290} y={base - hH + (hH - hEn) / 2} txt="1.488" p={rampa(t, M.u1488 - 0.3, 0.3)} tam={96} color={ROJO3} />
        <Pieza src="art/camion-lleno.png" x={lerp(1400, 760, camion)} y={900} w={520} />
        <Rotulo x={760} y={680} txt="otra fábrica" p={rampa(t, M.otra - 0.2, 0.3)} tam={40} fondo="#FFF1C4" />
        <Rotulo x={760} y={1120} txt="$20 cada una" p={rampa(t, M.veinte - 0.3, 0.3)} tam={44} fondo={MANGO} />
      </div>
      <Calculo x={620} y={1220} partes="1.488 × $20 =" res="$29.760" p={tras} pr={rampa(t, S(9) - 0.1, 0.3)} tam={58} />
      <Actor esp="zorro-corbata" x={950} t={t} alto={280} cara={t > M.faltan - 0.3 && t < M.otra ? "triste" : "tranquila"} cab={10 * pulso(t, M.u1488 - 0.2, 1)} semilla={2} />
    </EscenaV3>
  );
}

/* ═════ 10–11 · Nómina y total ═════ */
function Total({ t }) {
  const g = im(t);
  const cam = mover(t, { s: 1.0, x: 540, y: 968 }, [{ a: S(11), b: M.t105 + 1, s: 1.06, x: 540, y: 880 }, { a: M.plan3 - 1.2, b: E(11), s: 1.0, x: 540, y: 968 }]);
  const v = cuenta(t, M.t105 - 0.8, 1.6, 0, 105152);
  const partes = `${t > M.n76 - 0.2 ? "7,6" : ""}${t > M.n80 - 0.2 ? " × $80" : ""}${t > M.n124 - 0.2 ? " × 124 =" : ""}` || "nómina";
  return (
    <EscenaV3 cam={cam} mundo="fabrica" t={t} dx={g.dx} dy={g.dy}>
      <Calculo x={540} y={250} partes="subcontratar" res="$29.760" p={rampa(t, S(10) - 0.2, 0.3)} pr={1} tam={52} fondo="#FFF1C4" />
      <Calculo x={540} y={430} partes={partes} res="$75.392" p={rampa(t, M.nomina - 0.3, 0.3)} pr={rampa(t, M.n75 - 0.2, 0.3)} tam={52} />
      <Rotulo x={540} y={545} txt="nómina" p={rampa(t, M.nomina, 0.3)} tam={34} />
      <div style={{ position: "absolute", left: 140, top: 620, width: 800, height: 0, borderTop: `8px solid ${TINTA}`, transform: `scaleX(${sale(rampa(t, S(11) - 0.2, 0.4))})` }} />
      <Cifra x={540} y={760} txt={`$${miles(v)}`} p={rampa(t, M.t105 - 0.8, 0.3)} tam={140} color={MANGO} />
      <Rotulo x={540} y={890} txt="plan 2" p={rampa(t, M.total - 0.2, 0.3)} tam={40} fondo="#DDF5E6" />
      <div style={{ position: "absolute", left: 540, top: 1010, transform: "translate(-50%, -50%)", opacity: rampa(t, M.plan1 - 0.5, 0.3) }}>
        <Cifra x={0} y={0} txt="plan 1: $108.450" p={rampa(t, M.plan1 - 0.5, 0.3)} tam={64} color="#D9CFC2" />
        <div style={{ position: "absolute", left: -290, top: -6, width: 580 * sale(rampa(t, M.plan1 - 0.1, 0.35)), height: 12, background: ROJO3, borderRadius: 6, transform: "rotate(-4deg)" }} />
      </div>
      <Rotulo x={760} y={1150} txt="¿y el plan 3?" p={rampa(t, M.plan3 - 0.6, 0.3)} tam={44} fondo={ROJO3} color="#fff" giro={-4} />
      <Cuadrilla x={110} y={1400} n={7.6} t={t} alto={190} sep={115} col={5} entra={1} />
      <Actor esp="zorro-corbata" x={950} t={t} alto={280} cara={t > M.plan1 ? "estrellas" : "tranquila"} cab={-10 * pulso(t, M.t105 + 0.8, 1)} semilla={2} />
    </EscenaV3>
  );
}

const pinta = (p, t) => {
  if (p.tipo === "gancho") return <Gancho t={t} />;
  if (p.tipo === "marzo") return <Marzo t={t} />;
  if (p.tipo === "falta") return <Falta t={t} />;
  if (p.tipo === "total") return <Total t={t} />;
  return <Gancho t={t} cierre />;
};

const [SFX, fx] = hazSfx();
fx(0.05, "golpe", 0.45); fx(0.2, "pasos", 0.3); fx(M.cero - 0.4, "desliza", 0.3); fx(M.barato - 0.3, "monedas", 0.25); fx(M.loes - 0.2, "toc-grave", 0.35);
fx(S(2) - 0.3, "whoosh", 0.35); fx(M.flojo - 0.3, "pop", 0.3); fx(M.m800 - 0.3, "pop", 0.3); fx(M.m38 - 0.2, "tiza-larga", 0.3); fx(M.m38 + 0.6, "pop", 0.3); fx(M.m76 - 0.2, "ding", 0.35); fx(M.m76 - 0.4, "pasos", 0.25);
fx(M.siete - 0.2, "pop-suave", 0.25); fx(M.parcial - 0.4, "pop-suave", 0.25);
fx(S(5) - 0.3, "whoosh", 0.35); fx(S(5) - 0.1, "sube", 0.3); fx(M.u6200 - 0.4, "toc", 0.3); fx(M.faltan - 0.3, "baja", 0.3); fx(M.u1488 - 0.3, "golpe", 0.35);
fx(M.otra - 0.4, "camion", 0.35); fx(M.veinte - 0.3, "monedas", 0.3);
sfxReto(fx, RETO.t0);
fx(S(10) - 0.3, "whoosh", 0.35); fx(M.n76 - 0.2, "toc", 0.25); fx(M.n80 - 0.2, "toc", 0.25); fx(M.n124 - 0.2, "toc", 0.25); fx(M.n75 - 0.2, "ding", 0.3);
fx(S(11) - 0.2, "tiza-larga", 0.3); fx(M.t105 - 0.8, "monedas", 0.35); fx(M.t105 + 0.8, "golpe", 0.4); fx(M.plan1 - 0.1, "tiza-larga", 0.3); fx(M.plan3 - 0.6, "pop", 0.3); fx(E(11) - 0.9, "whoosh", 0.3);

const CLAVE = /^(flojo:?|subcontratación,?|subcontratar\??|nómina|105\.152\.?)[.,:;?…!¡»]*$/i;
export const DURACION = T.DURACION_S;
export const RETO_SILENCIO = [RETO.t0 - 0.2, RETO.t0 + RETO_S];
export const LG06 = marcoLG({ T, planos: PLANOS, pinta, sfx: SFX, clave: CLAVE, audio: "audio/lg06-plan2-subcontratar.mp3", golpes: GOLPES, reto: RETO });
