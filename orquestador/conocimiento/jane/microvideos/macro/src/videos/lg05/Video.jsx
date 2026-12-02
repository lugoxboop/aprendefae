/*
 * Logística · LG-05 «Plan 1: la bodega» (lg05-plan1-bodega).
 * Una idea: plan de fuerza de trabajo constante; el inventario absorbe la diferencia y se paga.
 * Render 2014, cap. 13, ejemplo 2 (pp. 527-529), tabla 13.3 y 13.4: 1,6 h por unidad, 8 h por día
 * → 5 unidades por trabajador; 50 al día → 10 trabajadores. Producción 1.100, 900, 1.050, 1.050,
 * 1.100, 1.000; inventario al cierre 200, 400, 650, 500, 100, 0 = 1.850 unidades × 5 $ = 9.250 $;
 * mano de obra 10 × 80 $ × 124 días = 99.200 $; costo total 108.450 $.
 */
import { CREMA, MANGO, TINTA } from "../../comun/base.jsx";
import { crearTiempo } from "../../comun/tiempo.js";
import { hazSfx, mover } from "../../comun/Video.jsx";
import { EscenaV3, Cifra, Rotulo, sfxReto, RETO_S, cuenta, miles, TEJA, ROJO3, VERDE3, AZUL3 } from "../../comun/v3.jsx";
import { Actor, Calculo, Cuadrilla, Bodega, Plan, Hoja, MESES, DEM, clamp01, lerp, sale, rampa, rebote, pulso } from "../lg/piezas.jsx";
import { marcoLG, golpe } from "../lg/marco.jsx";
import DATOS from "./tiempos.json";

const T = crearTiempo(DATOS, { extra: [0.3, 0.2, 0.2, 0.2, 0.2, 0.2, 0.2, 0.2, RETO_S + 0.4, 0.2, 0.2] });
const { S, E, W } = T;
const M = {
  diez: W(1, "10", 0), cincuenta: W(1, "50", 0.2), todos: W(1, "todos", 0.1), cuesta: W(1, "¿Cuánto", 0.1), nunca: W(1, "nunca?", 0.5),
  plan: W(2, "plan", 0.1), constante: W(2, "constante,", 0.3), extra: W(2, "extra", 0.2), sub: W(2, "subcontratación.", 0.3),
  unidad: W(3, "unidad", 0.1), h16: W(3, "1,6", 0.2), h8: W(3, "8", 0.1), cinco: W(3, "5.", 0.1), para: W(3, "Para", 0.1), diezb: W(3, "10.", 0.1),
  enero: W(4, "enero", 0.1), produce: W(4, "1.100", 0.1), vende: W(4, "900:", 0.1), sobran: W(4, "200.", 0.1),
  feb: W(5, "200", 0.1), mar: W(5, "250.", 0.1), llega: W(5, "650.", 0.1),
  supera: W(6, "supera", 0.1), abr: W(6, "500,", 0.1), may: W(6, "100,", 0.1), jun: W(6, "0.", 0.1),
  suma: W(7, "suma", 0.1), t1850: W(7, "1.850", 0.1),
  cinco$: W(8, "5", 0.1), paga: W(8, "¿Cuánto", 0.1),
  nomina: W(10, "nómina:", 0.1), n10: W(10, "10", 0.1), n80: W(10, "80", 0.1), n124: W(10, "124", 0.1), n99: W(10, "99.200.", 0.1),
  total: W(11, "Total", 0.1), t108: W(11, "108.450", 0.1), barato: W(11, "¿Habrá", 0.1),
};
const RETO = { t0: E(8) + 0.2, a: "$1.850", b: "$9.250", gana: "b", y: 440, pregunta: "¿Cuánto paga por la bodega?" };
const GOLPES = [{ t: 0.1, f: 1 }, { t: M.diezb, f: 0.5 }, { t: M.llega, f: 0.6 }, { t: M.t1850, f: 0.6 }, { t: RETO.t0 + RETO_S, f: 0.8 }, { t: M.n99, f: 0.5 }, { t: M.t108 + 0.9, f: 1 }];
const im = golpe(GOLPES);

/* bodega al cierre de cada mes y cuándo cambia */
const PROD = [1100, 900, 1050, 1050, 1100, 1000];
const INV = [200, 400, 650, 500, 100, 0];
const TMES = [M.sobran, M.feb, M.mar, M.abr, M.may, M.jun];
const nivelEn = (t) => {
  let v = 0;
  for (let k = 0; k < 6; k++) {
    const prev = k ? INV[k - 1] : 0;
    v = t < TMES[k] - 0.4 ? v : lerp(prev, INV[k], sale(rampa(t, TMES[k] - 0.4, 0.6)));
  }
  return v;
};

const PLANOS = [
  { tipo: "gancho", desde: 0 },
  { tipo: "cuenta", desde: S(3) - 0.3, entra: "barrido" },
  { tipo: "bodega", desde: S(4) - 0.3, entra: "zoom" },
  { tipo: "total", desde: S(10) - 0.3, entra: "barrido-izq" },
  { tipo: "cierre", desde: E(11) - 0.9, entra: "fundido" },
];

/* ═════ 0–1 · Diez trabajadores que nunca cambian ═════ */
function Gancho({ t, cierre = false }) {
  const g = im(t);
  const cam = cierre ? mover(t, { s: 1.0, x: 540, y: 968 }, [{ a: E(11) - 0.9, b: T.DURACION_S, s: 1.06, x: 540, y: 940 }])
    : mover(t, { s: 1.06, x: 540, y: 940 }, [{ a: 0.2, b: E(1), s: 1.0, x: 540, y: 968 }, { a: S(2), b: E(2), s: 1.03, x: 540, y: 900 }]);
  const tic = cierre ? 0 : Math.max(0, Math.sin(t * Math.PI * 2)) ** 8;
  const pPlan = cierre ? 0 : rampa(t, M.plan - 0.3, 0.35);
  const ent = cierre ? 1 : rampa(t, -0.05, 0.5);
  return (
    <EscenaV3 cam={cam} mundo="fabrica" t={t} dx={g.dx} dy={g.dy}>
      <Cifra x={540} y={330} txt="50 / día" p={cierre ? 1 : rampa(t, -0.05, 0.3)} tam={150} color={MANGO} />
      <Rotulo x={540} y={460} txt="ene · feb · mar · abr · may · jun" p={cierre ? 1 : rampa(t, M.todos - 0.2, 0.3)} tam={38} />
      <Rotulo x={540} y={570} txt="¿cuánto cuesta no cambiar nunca?" p={cierre ? 0 : rampa(t, M.cuesta - 0.2, 0.3) * (1 - rampa(t, S(2) - 0.3, 0.3))} tam={44} fondo={ROJO3} color="#fff" giro={-3} />
      <Plan x={540} y={520} w={440} p={pPlan} titulo="PLAN 1 · constante" lineas={3} sello={0} />
      <Rotulo x={540} y={830} txt="✗ horas extra" p={rampa(t, M.extra - 0.2, 0.3) * (cierre ? 0 : 1)} tam={40} fondo="#FFE1D8" giro={-3} />
      <Rotulo x={540} y={920} txt="✗ subcontratar" p={rampa(t, M.sub - 0.2, 0.3) * (cierre ? 0 : 1)} tam={40} fondo="#FFE1D8" giro={2} />
      <Cuadrilla x={110} y={1400 - 8 * tic} n={10} t={t} alto={210} sep={125} col={5} entra={ent} />
      <Actor esp="zorro-corbata" x={960} t={t} alto={280} cara={cierre ? "guino" : t > M.cuesta - 0.3 && t < S(2) ? "triste" : "tranquila"} cab={10 * pulso(t, M.cuesta - 0.2, 1.2)} semilla={2} />
    </EscenaV3>
  );
}

/* ═════ 2 · ¿Por qué 10? ═════ */
function Cuenta({ t }) {
  const g = im(t);
  const cam = mover(t, { s: 1.0, x: 540, y: 968 }, [{ a: M.para - 0.3, b: E(3), s: 1.04, x: 540, y: 1010 }]);
  return (
    <EscenaV3 cam={cam} mundo="fabrica" t={t} dx={g.dx} dy={g.dy}>
      <Rotulo x={540} y={250} txt="⏱ 1 unidad = 1,6 horas" p={rampa(t, M.h16 - 0.3, 0.3)} tam={52} />
      <Calculo x={540} y={450} partes="8 h ÷ 1,6 h =" res="5 por trabajador" p={rampa(t, M.h8 - 0.3, 0.3)} pr={rampa(t, M.cinco - 0.2, 0.3)} tam={52} />
      <Calculo x={540} y={640} partes="50 ÷ 5 =" res="10 trabajadores" p={rampa(t, M.para - 0.2, 0.3)} pr={rampa(t, M.diezb - 0.25, 0.3)} tam={56} />
      <Cuadrilla x={110} y={1400} n={10} t={t} alto={210} sep={125} col={5} entra={rampa(t, M.para, 1.6)} />
      <Actor esp="zorro-corbata" x={960} t={t} alto={280} cara={t > M.diezb ? "feliz" : "tranquila"} bi={-50 * pulso(t, M.diezb - 0.2, 1)} semilla={2} />
    </EscenaV3>
  );
}

/* ═════ 3–8 · La bodega que se llena y se vacía ═════ */
function BodegaEsc({ t }) {
  const g = im(t);
  const cam = mover(t, { s: 1.0, x: 540, y: 968 }, [{ a: S(5), b: E(5), s: 1.04, x: 540, y: 1000 }, { a: S(6), b: E(6), s: 1.0, x: 540, y: 968 }, { a: S(7), b: E(7), s: 1.05, x: 700, y: 820 }, { a: S(9), b: E(9), s: 1.0, x: 540, y: 968 }]);
  const nivel = nivelEn(t);
  const mes = TMES.reduce((m, tm, k) => (t > tm - 0.5 ? k : m), -1);
  const enReto = t > RETO.t0 - 1.0 && t < RETO.t0 + RETO_S + 2.7;
  const fuera = enReto ? 0 : 1;
  const flujo = mes >= 0 && mes < 6 ? PROD[mes] - DEM[mes] : 0;
  const pf = (i) => rampa(t, TMES[i] - 0.3, 0.3);
  const marcaSuma = rampa(t, M.suma - 0.3, 0.4);
  return (
    <EscenaV3 cam={cam} mundo="bodega" t={t} dx={g.dx} dy={g.dy} letrero="TEJAS">
      <Bodega x={280} y={1340} w={420} h={600} nivel={nivel} max={700} />
      {mes >= 0 && mes <= 5 && t < S(7) - 0.2 && (
        <Rotulo x={330} y={560} txt={`${MESES[mes]}: hace ${miles(PROD[mes])} · vende ${miles(DEM[mes])}`} p={rampa(t, TMES[mes] - 0.6, 0.25)} tam={32} fondo={flujo >= 0 ? "#DDE3FF" : "#FFE1D8"} />
      )}
      {mes >= 0 && t < S(7) - 0.2 && <Cifra x={280} y={1040} txt={flujo >= 0 ? `+${miles(flujo)}` : `−${miles(-flujo)}`} p={pulso(t, TMES[mes] - 0.5, 1.4)} tam={90} color={flujo >= 0 ? AZUL3 : ROJO3} />}
      <div style={{ opacity: fuera }}>
        <Hoja x={790} y={200} titulo="cierre de mes" cols={["Mes", "En bodega"]} anchos={[130, 220]} filas={MESES.map((m, k) => [m, miles(INV[k])])} p={rampa(t, S(4) - 0.2, 0.35)} pf={pf} resalta={marcaSuma > 0 ? -1 : mes} tam={36} />
        {marcaSuma > 0 && <div style={{ position: "absolute", left: 790 - 175, top: 270, width: 350, height: 470, border: `8px solid ${MANGO}`, borderRadius: 20, opacity: Math.min(1, marcaSuma * 2), boxShadow: `0 0 0 ${6 * pulso(t, M.suma, 0.8)}px rgba(255,200,60,.6)` }} />}
        <Cifra x={790} y={860} txt={miles(cuenta(t, M.t1850 - 0.4, 0.8, 0, 1850))} p={rampa(t, M.t1850 - 0.4, 0.3)} tam={120} color={MANGO} />
        <Rotulo x={790} y={960} txt="unidades guardadas" p={rampa(t, M.t1850 + 0.4, 0.3)} tam={34} />
        <Rotulo x={790} y={1060} txt="$5 por unidad al mes" p={rampa(t, M.cinco$ - 0.3, 0.3) * (1 - rampa(t, RETO.t0 + RETO_S + 2.3, 0.2))} tam={38} fondo="#FFF1C4" />
      </div>
      <Calculo x={640} y={1060} partes="1.850 × $5 =" res="$9.250" p={rampa(t, RETO.t0 + RETO_S + 2.4, 0.3)} pr={rampa(t, S(9) - 0.1, 0.3)} tam={60} />
      <Actor esp="zorro-corbata" x={800} t={t} alto={300} cara={t > M.supera && t < M.jun ? "triste" : t > S(9) ? "tranquila" : "feliz"} bi={-40 * pulso(t, M.llega - 0.2, 1)} semilla={2} />
    </EscenaV3>
  );
}

/* ═════ 9–10 · Nómina y total ═════ */
function Total({ t }) {
  const g = im(t);
  const cam = mover(t, { s: 1.0, x: 540, y: 968 }, [{ a: S(11), b: M.t108 + 1, s: 1.06, x: 540, y: 880 }, { a: M.barato - 0.3, b: E(11), s: 1.0, x: 540, y: 968 }]);
  const v = cuenta(t, M.t108 - 0.8, 1.6, 0, 108450);
  return (
    <EscenaV3 cam={cam} mundo="fabrica" t={t} dx={g.dx} dy={g.dy}>
      <Calculo x={540} y={250} partes="bodega" res="$9.250" p={rampa(t, S(10) - 0.2, 0.3)} pr={1} tam={54} fondo="#FFF1C4" />
      <Calculo x={540} y={440} partes={`${t > M.n10 - 0.2 ? "10" : ""}${t > M.n80 - 0.2 ? " × $80" : ""}${t > M.n124 - 0.2 ? " × 124 =" : ""}` || "nómina"} res="$99.200" p={rampa(t, M.nomina - 0.3, 0.3)} pr={rampa(t, M.n99 - 0.2, 0.3)} tam={54} />
      <Rotulo x={540} y={560} txt="nómina" p={rampa(t, M.nomina, 0.3)} tam={34} />
      <div style={{ position: "absolute", left: 140, top: 640, width: 800, height: 0, borderTop: `8px solid ${TINTA}`, transform: `scaleX(${sale(rampa(t, S(11) - 0.2, 0.4))})` }} />
      <Cifra x={540} y={790} txt={`$${miles(v)}`} p={rampa(t, M.t108 - 0.8, 0.3)} tam={140} color={MANGO} />
      <Plan x={540} y={950} w={300} p={rampa(t, M.total - 0.3, 0.35)} titulo="PLAN 1" lineas={2} />
      <Rotulo x={760} y={1060} txt="¿algo más barato?" p={rampa(t, M.barato - 0.2, 0.3)} tam={42} fondo={ROJO3} color="#fff" giro={-4} />
      <Cuadrilla x={110} y={1400} n={10} t={t} alto={190} sep={115} col={5} entra={1} />
      <Actor esp="zorro-corbata" x={960} t={t} alto={280} cara={t > M.barato - 0.3 ? "guino" : "tranquila"} cab={-10 * pulso(t, M.t108 + 0.8, 1)} semilla={2} />
    </EscenaV3>
  );
}

const pinta = (p, t) => {
  if (p.tipo === "gancho") return <Gancho t={t} />;
  if (p.tipo === "cuenta") return <Cuenta t={t} />;
  if (p.tipo === "bodega") return <BodegaEsc t={t} />;
  if (p.tipo === "total") return <Total t={t} />;
  return <Gancho t={t} cierre />;
};

const [SFX, fx] = hazSfx();
fx(0.05, "golpe", 0.45); fx(0.2, "pasos", 0.3); fx(0.1, "sello", 0.35); fx(M.todos - 0.2, "toc", 0.25); fx(M.cuesta - 0.2, "toc-grave", 0.3);
fx(M.plan - 0.3, "papel", 0.35); fx(M.extra - 0.2, "pop", 0.25); fx(M.sub - 0.2, "pop", 0.25);
fx(S(3) - 0.3, "whoosh", 0.35); fx(M.h16 - 0.3, "pop", 0.3); fx(M.h8 - 0.3, "pop", 0.3); fx(M.cinco - 0.2, "ding", 0.3); fx(M.para - 0.2, "pop", 0.3); fx(M.diezb - 0.25, "ding", 0.35);
fx(S(4) - 0.3, "whoosh", 0.35);
TMES.forEach((tm, k) => fx(tm - 0.4, k < 3 ? "caja" : "desliza", 0.3));
fx(M.llega - 0.2, "golpe", 0.3); fx(M.suma - 0.3, "tiza-larga", 0.3); fx(M.t1850 - 0.4, "monedas", 0.3); fx(M.cinco$ - 0.3, "pop", 0.25);
sfxReto(fx, RETO.t0);
fx(S(10) - 0.3, "whoosh", 0.35); fx(M.n10 - 0.2, "toc", 0.25); fx(M.n80 - 0.2, "toc", 0.25); fx(M.n124 - 0.2, "toc", 0.25); fx(M.n99 - 0.2, "ding", 0.3);
fx(S(11) - 0.2, "tiza-larga", 0.3); fx(M.t108 - 0.8, "monedas", 0.35); fx(M.t108 + 0.8, "golpe", 0.4); fx(M.barato - 0.2, "pop", 0.3); fx(E(11) - 0.9, "whoosh", 0.3);

const CLAVE = /^(constante,?|bodega\.?|bodega\?|nómina:?|1\.850|9\.250|108\.450)[.,:;?…!¡»]*$/i;
export const DURACION = T.DURACION_S;
export const RETO_SILENCIO = [RETO.t0 - 0.2, RETO.t0 + RETO_S];
export const LG05 = marcoLG({ T, planos: PLANOS, pinta, sfx: SFX, clave: CLAVE, audio: "audio/lg05-plan1-bodega.mp3", golpes: GOLPES, reto: RETO });
