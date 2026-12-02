/*
 * Logística · LG-07 «Plan 3: perseguir la demanda» (lg07-plan3-perseguir).
 * Una idea: el plan de persecución paga por contratar y despedir; comparación de los tres planes.
 * Render 2014, cap. 13, ejemplo 4, tabla 13.5: producción = demanda diaria;
 * mano de obra 6.200 × 1,6 h × 10 $ = 99.200 $; contratar 300 $ y despedir 600 $ por unidad de
 * cambio en la tasa diaria: abril +19 (5.700 $), mayo +11 (3.300 $) = 9.000 $; febrero −2, marzo −1,
 * junio −13 = 16 × 600 $ = 9.600 $; total 117.800 $. Comparación: plan 1 108.450 $, plan 2 105.152 $,
 * plan 3 117.800 $. Problema resuelto 13.1: 8 trabajadores con horas extra.
 */
import { CREMA, MANGO, TINTA } from "../../comun/base.jsx";
import { crearTiempo } from "../../comun/tiempo.js";
import { hazSfx, mover } from "../../comun/Video.jsx";
import { EscenaV3, Cifra, Rotulo, sfxReto, RETO_S, cuenta, miles, TEJA, ROJO3, VERDE3, AZUL3 } from "../../comun/v3.jsx";
import { Actor, Pizarron, Barras, Calculo, Cuadrilla, Plan, Hoja, MESES, DEM, DIARIA, clamp01, lerp, sale, rampa, rebote, pulso } from "../lg/piezas.jsx";
import { marcoLG, golpe } from "../lg/marco.jsx";
import DATOS from "./tiempos.json";

const T = crearTiempo(DATOS, { extra: [0.3, 0.2, 0.2, 0.2, 0.2, 0.2, 0.2, 0.2, RETO_S + 0.4, 0.2, 0.2] });
const { S, E, W } = T;
const M = {
  contratar: W(1, "Contratar", 0.05), despedir: W(1, "despedir", 0.3), perseguir: W(1, "Perseguir", 0.6), precio: W(1, "precio.", 0.9),
  plan3: W(2, "3,", 0.1), exacta: W(2, "exactamente", 0.6), diaria: W(2, "diaria.", 0.9),
  c16: W(3, "16", 0.2), h16: W(3, "1,6", 0.5), d10: W(3, "10", 0.6), total: W(3, "total,", 0.85), u99: W(3, "99.200.", 0.95),
  subir: W(4, "Subir", 0.05), c300: W(4, "300", 0.3), bajar: W(4, "Bajarlo,", 0.7), c600: W(4, "600", 0.8),
  abril: W(5, "abril", 0.05), a19: W(5, "19", 0.4), a5700: W(5, "5.700.", 0.9),
  mayo: W(6, "mayo", 0.05), a11: W(6, "11", 0.2), a3300: W(6, "3.300.", 0.4), suma9: W(6, "9.000.", 0.9),
  febmar: W(7, "Febrero", 0.05), b3: W(7, "3.", 0.2), junio: W(7, "Junio", 0.4), b13: W(7, "13.", 0.6), suma96: W(7, "9.600.", 0.95),
  tres: W(8, "Tres", 0.05), cual: W(8, "¿Cuál", 0.8),
  p1: W(9, "108.450.", 0.3), p3: W(9, "117.800.", 0.9),
  gana: W(10, "Gana", 0.05), p2: W(10, "105.152", 0.6),
  ahora: W(11, "Ahora", 0.05), r131: W(11, "13.1", 0.3), ocho: W(11, "8", 0.5), extra: W(11, "extra.", 0.7), excel: W(11, "Excel", 0.85),
};
const RETO = { t0: E(8) + 0.2, a: "Más barato", b: "Más caro", gana: "b", y: 440, pregunta: "El plan 3, frente al plan 2…" };
const GOLPES = [{ t: 0.1, f: 1 }, { t: M.despedir, f: 0.6 }, { t: M.precio, f: 0.6 }, { t: M.u99, f: 0.5 }, { t: M.suma9, f: 0.5 }, { t: M.suma96, f: 0.6 }, { t: RETO.t0 + RETO_S, f: 0.8 }, { t: M.p3, f: 0.5 }, { t: M.p2, f: 1 }];
const im = golpe(GOLPES);

const PLANOS = [
  { tipo: "gancho", desde: 0 },
  { tipo: "costo", desde: S(2) - 0.3, entra: "barrido" },
  { tipo: "cambios", desde: S(5) - 0.3, entra: "zoom" },
  { tipo: "compara", desde: S(9) - 0.3, entra: "destello" },
  { tipo: "cierre", desde: S(11) - 0.3, entra: "barrido-izq" },
];

/* ═════ 1 · Contratar y despedir ═════ */
function Gancho({ t, cierre = false }) {
  const g = im(t);
  const cam = cierre ? mover(t, { s: 1.0, x: 540, y: 968 }, [{ a: S(11), b: T.DURACION_S, s: 1.05, x: 540, y: 950 }])
    : mover(t, { s: 1.06, x: 540, y: 940 }, [{ a: 0.2, b: E(1), s: 1.0, x: 540, y: 968 }]);
  const entran = cierre ? 1 : sale(rampa(t, -0.05, 0.6));
  const n = cierre ? 8 : t < M.despedir - 0.2 ? lerp(6, 10, sale(rampa(t, 0, 0.9))) : 10;
  const salen = cierre ? 0 : Math.round(4 * sale(rampa(t, M.despedir - 0.2, 0.8)));
  return (
    <EscenaV3 cam={cam} mundo="fabrica" t={t} dx={g.dx} dy={g.dy}>
      {!cierre && <>
        <Rotulo x={300} y={380} txt="✚ contratar · abril" p={rampa(t, -0.05, 0.3)} tam={44} fondo="#DDF5E6" giro={-3} />
        <Rotulo x={760} y={500} txt="✖ despedir · junio" p={rampa(t, M.despedir - 0.25, 0.3)} tam={44} fondo="#FFE1D8" giro={3} />
        <Cifra x={540} y={760} txt="$ ?" p={rampa(t, M.precio - 0.3, 0.3)} tam={170} color={MANGO} />
      </>}
      {cierre && <Hoja x={540} y={170} titulo="Excel · problema resuelto 13.1" cols={["Mes", "Demanda", "8 trab.", "Horas extra"]} anchos={[150, 240, 200, 260]} filas={MESES.map((m, k) => [m, miles(DEM[k]), "?", "?"])} p={rampa(t, S(11) - 0.1, 0.35)} pf={(i) => rampa(t, M.r131 - 0.2 + i * 0.1, 0.3)} tam={40} />}
      {cierre && <Rotulo x={540} y={830} txt="¿más barato que $105.152?" p={rampa(t, M.excel - 0.3, 0.3)} tam={42} fondo={MANGO} giro={-2} />}
      <Cuadrilla x={110} y={1400} n={Math.round(n)} t={t} alto={200} sep={120} col={5} entra={entran} sale={salen} />
      <Actor esp="zorro-corbata" x={950} t={t} alto={280} cara={cierre ? "guino" : t > M.precio - 0.3 ? "triste" : "tranquila"} cab={10 * pulso(t, M.precio - 0.2, 1.2)} semilla={2} />
    </EscenaV3>
  );
}

/* ═════ 2–4 · Producir lo que se vende y cuánto cuesta ═════ */
function Costo({ t }) {
  const g = im(t);
  const cam = mover(t, { s: 1.0, x: 540, y: 968 }, [{ a: S(3), b: E(3), s: 1.03, x: 540, y: 990 }, { a: S(4), b: E(4), s: 1.04, x: 540, y: 1060 }]);
  const pB = (k) => rampa(t, S(2) - 0.1 + k * 0.1, 0.4);
  const pS = rampa(t, M.exacta - 0.2, 0.8);
  return (
    <EscenaV3 cam={cam} mundo="fabrica" t={t} dx={g.dx} dy={g.dy}>
      <Pizarron x={540} y={180} w={1000} h={500} p={rampa(t, S(2) - 0.3, 0.4)} titulo="producción = demanda">
        <Barras w={1000} h={500} vals={DIARIA} max={80} pB={pB} color={() => TEJA} txt={(v) => v} top={110} />
        {pS > 0 && <svg width="1000" height="500" style={{ position: "absolute", inset: 0, overflow: "visible" }}>
          <polyline points={DIARIA.map((v, k) => { const x0 = 60 + k * 146.7, y = 430 - ((430 - 110) * v) / 80; return `${x0},${y} ${x0 + 146.7},${y}`; }).join(" ")} fill="none" stroke={AZUL3} strokeWidth={9} strokeDasharray="2000" strokeDashoffset={2000 * (1 - pS)} strokeLinejoin="round" />
        </svg>}
      </Pizarron>
      <Calculo x={540} y={760} partes="1,6 h × $10 =" res="$16 por unidad" p={rampa(t, M.c16 - 0.3, 0.3)} pr={rampa(t, M.d10 + 0.2, 0.3)} tam={52} />
      <Calculo x={540} y={910} partes="6.200 × $16 =" res="$99.200" p={rampa(t, M.total - 0.3, 0.3)} pr={rampa(t, M.u99 - 0.2, 0.3)} tam={52} />
      <Rotulo x={300} y={1080} txt="+1 al día: $300" p={rampa(t, M.c300 - 0.3, 0.3)} tam={42} fondo="#DDF5E6" giro={-3} />
      <Rotulo x={760} y={1080} txt="−1 al día: $600" p={rampa(t, M.c600 - 0.3, 0.3)} tam={42} fondo="#FFE1D8" giro={3} />
      <Cuadrilla x={110} y={1400} n={8} t={t} alto={190} sep={115} col={5} entra={1} sale={0} cara={t > M.c600 ? "triste" : "feliz"} />
      <Actor esp="zorro-corbata" x={950} t={t} alto={280} cara={t > M.c600 ? "triste" : "tranquila"} bi={-40 * pulso(t, M.u99 - 0.2, 1)} semilla={2} />
    </EscenaV3>
  );
}

/* ═════ 5–7 · Cada cambio de ritmo se paga ═════ */
const CAMBIO = [null, -2, -1, 19, 11, -13];
function Cambios({ t }) {
  const g = im(t);
  const cam = mover(t, { s: 1.0, x: 540, y: 968 }, [{ a: S(5), b: E(5), s: 1.04, x: 600, y: 900 }, { a: S(6), b: E(6), s: 1.0, x: 540, y: 968 }, { a: S(7), b: E(7), s: 1.03, x: 540, y: 1000 }]);
  const tC = [0, M.febmar - 0.2, M.febmar, M.a19 - 0.2, M.a11 - 0.2, M.b13 - 0.2];
  const enReto = t > RETO.t0 - 1.0;
  return (
    <EscenaV3 cam={cam} mundo="fabrica" t={t} dx={g.dx} dy={g.dy}>
      <div style={{ opacity: enReto ? 0.15 : 1 }}>
        <Pizarron x={540} y={180} w={1000} h={560} titulo="cambios del ritmo diario">
          <Barras w={1000} h={560} vals={DIARIA} max={90} pB={() => 1} color={(k) => (CAMBIO[k] == null ? TEJA : t > tC[k] ? (CAMBIO[k] > 0 ? VERDE3 : ROJO3) : TEJA)} txt={(v) => v} top={150} />
          {CAMBIO.map((c, k) => c == null ? null : (
            <div key={k} style={{ position: "absolute", left: 60 + k * 146.7, width: 146.7, top: 78, textAlign: "center", fontFamily: "Sora", fontWeight: 800, fontSize: 44, color: c > 0 ? VERDE3 : ROJO3, transform: `scale(${rebote(rampa(t, tC[k], 0.35))})`, opacity: rampa(t, tC[k], 0.2) }}>{c > 0 ? `+${c}` : `−${-c}`}</div>
          ))}
        </Pizarron>
        <Calculo x={540} y={830} partes="19 × $300 =" res="$5.700" p={rampa(t, M.a19 - 0.2, 0.3) * (1 - rampa(t, M.mayo - 0.3, 0.3))} pr={rampa(t, M.a5700 - 0.3, 0.3)} tam={50} />
        <Calculo x={540} y={830} partes="11 × $300 =" res="$3.300" p={rampa(t, M.mayo - 0.2, 0.3) * (1 - rampa(t, M.suma9 - 0.4, 0.3))} pr={rampa(t, M.a3300 - 0.3, 0.3)} tam={50} />
        <Calculo x={540} y={830} partes="contratar: 30 × $300 =" res="$9.000" p={rampa(t, M.suma9 - 0.4, 0.3)} pr={rampa(t, M.suma9 - 0.2, 0.3)} tam={46} fondo="#DDF5E6" />
      </div>
      <div style={{ opacity: rampa(t, S(8) - 0.3, 0.3) * (1 - rampa(t, RETO.t0 + RETO_S + 2.4, 0.3)) }}>
        <Rotulo x={540} y={1110} txt="plan 1: $108.450 · plan 2: $105.152" p={rampa(t, M.tres - 0.3, 0.3)} tam={40} />
        <Rotulo x={540} y={1210} txt="plan 3: 99.200 + 9.000 + 9.600 = ?" p={rampa(t, M.tres + 0.2, 0.3)} tam={40} fondo="#FFF1C4" />
      </div>
      <div style={{ opacity: enReto ? 0.15 : 1 }}>
        <Calculo x={540} y={970} partes="despedir: 16 × $600 =" res="$9.600" p={rampa(t, M.febmar - 0.3, 0.3)} pr={rampa(t, M.suma96 - 0.3, 0.3)} tam={46} fondo="#FFE1D8" />
        <Cuadrilla x={110} y={1400} n={10} t={t} alto={190} sep={115} col={5} entra={1} sale={t > M.b13 - 0.2 ? 3 : 0} />
      </div>
      <Actor esp="zorro-corbata" x={950} t={t} alto={280} cara={t > M.febmar ? "triste" : "tranquila"} bi={-40 * pulso(t, M.suma9 - 0.2, 1)} semilla={2} />
    </EscenaV3>
  );
}

/* ═════ 9–10 · Los tres planes ═════ */
function Compara({ t }) {
  const g = im(t);
  const cam = mover(t, { s: 1.0, x: 540, y: 968 }, [{ a: M.gana - 0.3, b: E(10), s: 1.06, x: 540, y: 880 }]);
  const tP = [M.p1 - 0.4, M.gana, M.p3 - 0.4];
  const val = [108450, 105152, 117800];
  const gana = rampa(t, M.gana - 0.2, 0.3);
  const pB = (k) => rampa(t, tP[k], 0.6);
  return (
    <EscenaV3 cam={cam} mundo="fabrica" t={t} dx={g.dx} dy={g.dy}>
      <Pizarron x={540} y={180} w={1000} h={760} p={rampa(t, S(9) - 0.3, 0.4)} titulo="costo de cada plan">
        <Barras w={1000} h={760} vals={val} max={125000} pB={pB} etiq={["Plan 1", "Plan 2", "Plan 3"]} txt={(v) => `$${miles(v)}`} color={(k) => (k === 1 && gana > 0 ? VERDE3 : k === 2 ? ROJO3 : TEJA)} top={120} marca={gana > 0 ? 1 : -1} pie={(k) => ["constante", "subcontratar", "perseguir"][k]} />
      </Pizarron>
      <Rotulo x={540} y={1050} txt="🏆 gana el plan 2" p={gana} tam={56} fondo={VERDE3} color="#fff" giro={-3} />
      <Cuadrilla x={110} y={1400} n={7.6} t={t} alto={190} sep={115} col={5} entra={1} />
      <Actor esp="zorro-corbata" x={950} t={t} alto={280} cara={gana > 0 ? "estrellas" : "tranquila"} bi={-50 * pulso(t, M.gana, 1)} semilla={2} />
    </EscenaV3>
  );
}

const pinta = (p, t) => {
  if (p.tipo === "gancho") return <Gancho t={t} />;
  if (p.tipo === "costo") return <Costo t={t} />;
  if (p.tipo === "cambios") return <Cambios t={t} />;
  if (p.tipo === "compara") return <Compara t={t} />;
  return <Gancho t={t} cierre />;
};

const [SFX, fx] = hazSfx();
fx(0.05, "golpe", 0.45); fx(0.1, "pasos", 0.3); fx(M.despedir - 0.2, "toc-grave", 0.3); fx(M.precio - 0.3, "monedas", 0.35);
fx(S(2) - 0.3, "whoosh", 0.35); fx(M.exacta - 0.2, "tiza-larga", 0.3); fx(M.c16 - 0.3, "pop", 0.3); fx(M.d10 + 0.2, "ding", 0.3); fx(M.total - 0.3, "pop", 0.3); fx(M.u99 - 0.2, "ding", 0.3);
fx(M.c300 - 0.3, "sube", 0.3); fx(M.c600 - 0.3, "baja", 0.3);
fx(S(5) - 0.3, "whoosh", 0.35); fx(M.a19 - 0.2, "pop", 0.3); fx(M.a5700 - 0.3, "monedas", 0.3); fx(M.a11 - 0.2, "pop", 0.3); fx(M.a3300 - 0.3, "monedas", 0.3); fx(M.suma9 - 0.2, "ding", 0.3);
fx(M.febmar - 0.2, "pop-suave", 0.25); fx(M.b13 - 0.2, "toc-grave", 0.3); fx(M.suma96 - 0.3, "ding", 0.3);
sfxReto(fx, RETO.t0);
fx(S(9) - 0.3, "whoosh", 0.35); fx(M.p1 - 0.4, "sube", 0.3); fx(M.p3 - 0.4, "sube", 0.3); fx(M.gana - 0.2, "campana", 0.4);
fx(S(11) - 0.3, "whoosh", 0.35); fx(M.r131 - 0.4, "papel", 0.3); fx(M.excel - 0.3, "pop", 0.3);

const CLAVE = /^(Perseguir|precio\.?|exactamente|300|600|Excel)[.,:;?…!¡»]*$/i;
export const DURACION = T.DURACION_S;
export const RETO_SILENCIO = [RETO.t0 - 0.2, RETO.t0 + RETO_S];
export const LG07 = marcoLG({ T, planos: PLANOS, pinta, sfx: SFX, clave: CLAVE, audio: "audio/lg07-plan3-perseguir.mp3", golpes: GOLPES, reto: RETO });
