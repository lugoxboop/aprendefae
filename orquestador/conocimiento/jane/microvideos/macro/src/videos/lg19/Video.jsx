/*
 * Logística · LG-19 «ABC y conteo cíclico» (lg19-abc-conteo).
 * Una idea: pocos artículos concentran casi todo el dinero; se controlan (y se cuentan) más seguido.
 * Render 2014, cap. 12, ejemplo 1 (Silicon Chips: volumen anual = unidades × costo; total 232.057 $;
 * A = 2 artículos, 72 %; B = 3, 23 %; C = 5, 5 %) y ejemplo 2 (Cole's Trucks: 5.000 artículos; A 500 cada
 * 20 días = 25; B 1.750 cada 60 = 29; C 2.750 cada 120 = 23; 77 al día).
 * Mismos datos que las actividades de Gen log26-inv-h02-abc y log26-inv-h03-conteo.
 */
import { MANGO, TINTA } from "../../comun/base.jsx";
import { crearTiempo } from "../../comun/tiempo.js";
import { hazSfx, mover } from "../../comun/Video.jsx";
import { EscenaV3, Cifra, Rotulo, sfxReto, RETO_S, cuenta, miles, ROJO3, VERDE3, AZUL3, TEJA } from "../../comun/v3.jsx";
import { Actor, Pizarron, Barras, Calculo, Hoja, Tarjeta, rampa, pulso, sale, lerp } from "../lg/piezas.jsx";
import { marcoLG, golpe } from "../lg/marco.jsx";
import DATOS from "./tiempos.json";

const T = crearTiempo(DATOS, { extra: [0.3, 0.2, 0.2, 0.2, 0.2, 0.2, 0.2, 0.2, 0.2, RETO_S + 0.4, 0.2] });
const { S, E, W } = T;
const M = {
  diez: W(1, "10", 0), dos: W(1, "2", 0.25), dinero: W(1, "dinero.", 0.6), vigilarias: W(1, "vigilarías?", 0.95),
  silicon: W(2, "Silicon", 0.05), unidades: W(2, "unidades", 0.5), costo: W(2, "costo.", 0.65), volumen: W(2, "volumen", 0.85),
  ordenados: W(3, "Ordenados", 0.05), sorpresa: W(3, "sorpresa:", 0.35), p72: W(3, "72", 0.6), claseA: W(3, "A.", 0.95),
  p23: W(4, "23", 0.5), claseB: W(4, "B.", 0.95),
  mitad: W(5, "mitad", 0.2), p5: W(5, "5", 0.6), claseC: W(5, "C.", 0.95),
  abc: W(6, "ABC:", 0.2), pocos: W(6, "pocos", 0.4), muchos: W(6, "muchos", 0.75),
  contar: W(7, "contar.", 0.15), cole: W(7, "Cole's", 0.25), cinco: W(7, "5.000", 0.45), cerrar: W(7, "cerrar", 0.7),
  cuenta: W(8, "Cuenta", 0.05), amesq: W(8, "mes,", 0.3), trim: W(8, "trimestre,", 0.5), seis: W(8, "meses.", 0.7), ciclico: W(8, "cíclico.", 0.95),
  q500: W(9, "500", 0.05), q25: W(9, "25", 0.35), q1750: W(9, "1.750", 0.65), q60: W(9, "60", 0.9),
  r29: W(10, "29", 0.05), r23: W(10, "23", 0.45), r77: W(10, "77", 0.8),
  ahora: W(11, "Ahora", 0.05), clasif: W(11, "clasifícalo.", 0.95),
};
const RETO = { t0: E(9) + 0.2, a: "29 al día", b: "88 al día", gana: "a", y: 440, pregunta: "1.750 artículos B en 60 días…" };
const GOLPES = [{ t: 0.1, f: 1 }, { t: M.p72, f: 0.8 }, { t: M.abc, f: 0.5 }, { t: RETO.t0 + RETO_S, f: 0.8 }, { t: M.r77, f: 0.7 }];
const im = golpe(GOLPES);

const VOL = [90000, 77000, 26350, 15001, 12500, 8502, 1200, 850, 504, 150];
const CLASE = ["A", "A", "B", "B", "B", "C", "C", "C", "C", "C"];
const COLC = { A: ROJO3, B: MANGO, C: AZUL3 };

const PLANOS = [
  { tipo: "gancho", desde: 0 },
  { tipo: "abc", desde: S(3) - 0.3, entra: "barrido" },
  { tipo: "conteo", desde: S(7) - 0.3, entra: "barrido-izq" },
  { tipo: "excel", desde: S(11) - 0.3, entra: "zoom" },
  { tipo: "cierre", desde: E(11) - 0.9, entra: "fundido" },
];

/* ═════ 1–2 · Diez artículos, dos que pesan ═════ */
function Gancho({ t, cierre = false }) {
  const g = im(t);
  const cam = cierre ? mover(t, { s: 1.0, x: 540, y: 968 }, [{ a: E(11) - 0.9, b: T.DURACION_S, s: 1.06, x: 540, y: 940 }])
    : mover(t, { s: 1.07, x: 540, y: 900 }, [{ a: 0.2, b: E(1), s: 1.0, x: 540, y: 968 }, { a: S(2), b: E(2), s: 1.04, x: 540, y: 1000 }]);
  /* las cajas: todas iguales hasta que dos crecen */
  const crece = cierre ? 1 : sale(rampa(t, M.dos - 0.2, 0.7));
  return (
    <EscenaV3 cam={cam} mundo="bodega" t={t} dx={g.dx} dy={g.dy} letrero={null} icono="▣">
      {VOL.map((v, k) => {
        const h = lerp(110, k < 2 ? 520 : 110, crece);
        const x = 90 + k * 92;
        return <div key={k} style={{ position: "absolute", left: x, top: 920 - h, width: 78, height: h, background: k < 2 ? lerp(0, 1, crece) > 0.3 ? ROJO3 : "#C9B79C" : "#C9B79C", border: `6px solid ${TINTA}`, borderRadius: 10, transform: `scale(${Math.min(1, rampa(t, -0.05 + k * 0.05, 0.2) + (cierre ? 1 : 0))})`, transformOrigin: "50% 100%" }} />;
      })}
      <Cifra x={540} y={260} txt="≈ 3/4 del dinero" p={cierre ? 1 : rampa(t, M.dinero - 0.4, 0.3)} tam={80} color={ROJO3} />
      <Rotulo x={540} y={1010} txt="¿cuáles vigilarías?" p={cierre ? 0 : rampa(t, M.vigilarias - 0.5, 0.3) * (1 - rampa(t, S(2) - 0.3, 0.3))} tam={48} giro={-3} />
      <Calculo x={540} y={1050} partes="1.000 × $90 =" res="$90.000" p={cierre ? 0 : rampa(t, M.unidades - 0.2, 0.3)} pr={rampa(t, M.volumen - 0.2, 0.3)} tam={52} />
      <Rotulo x={540} y={1170} txt="volumen anual en dinero" p={cierre ? 0 : rampa(t, M.volumen, 0.3)} tam={38} fondo="#FFF1C4" />
      <Actor esp="hamster-gorra" x={cierre ? 900 : lerp(1250, 900, sale(rampa(t, M.silicon - 0.6, 0.8)))} t={t} alto={280} cara={cierre ? "guino" : t > M.dos && t < S(2) ? "risa" : "feliz"} semilla={7} />
    </EscenaV3>
  );
}

/* ═════ 3–6 · Ordenar y clasificar ═════ */
function Abc({ t }) {
  const g = im(t);
  const cam = mover(t, { s: 1.0, x: 540, y: 968 }, [{ a: S(3), b: E(3), s: 1.05, x: 400, y: 880 }, { a: S(5), b: E(5), s: 1.05, x: 700, y: 880 }, { a: S(6), b: E(6), s: 1.0, x: 540, y: 968 }]);
  const tc = { A: M.p72 - 0.3, B: M.p23 - 0.3, C: M.p5 - 0.3 };
  const color = (k) => (t > tc[CLASE[k]] ? COLC[CLASE[k]] : "#C9B79C");
  const pct = [["A", "72 %", M.p72], ["B", "23 %", M.p23], ["C", "5 %", M.p5]];
  return (
    <EscenaV3 cam={cam} mundo="bodega" t={t} dx={g.dx} dy={g.dy} letrero="CHIPS" icono="▣">
      <Pizarron x={540} y={170} w={1000} h={600} p={1} titulo="volumen anual ($), de mayor a menor">
        <Barras w={1000} h={600} vals={VOL} max={95000} pB={(k) => rampa(t, S(3) - 0.3 + k * 0.08, 0.5)} etiq={CLASE.map((c, k) => (t > tc[c] ? c : ""))} txt={(v, k) => (k < 2 ? `${Math.round(v / 1000)}k` : "")} color={color} top={140} />
      </Pizarron>
      {pct.map(([c, txt, tt], i) => (
        <Tarjeta key={c} x={200 + i * 340} y={850} w={300} titulo={`Clase ${c}`} sub={[`2 artículos · ${txt}`, `3 artículos · ${txt}`, `5 artículos · ${txt}`][i]} p={rampa(t, tt - 0.3, 0.3)} fondo={["#FFE1D8", "#FFF1C4", "#DDE3FF"][i]} tam={46} />
      ))}
      <Cifra x={540} y={820} txt="72 %" p={pulso(t, M.p72 - 0.3, 1.6)} tam={170} color={ROJO3} />
      <Rotulo x={540} y={1110} txt="pocos valen mucho · muchos valen poco" p={rampa(t, M.pocos - 0.3, 0.3)} tam={38} fondo={TINTA} color="#fff" />
      <Actor esp="hamster-gorra" x={940} y={1560} t={t} alto={240} cara={t > M.p72 ? "feliz" : "tranquila"} bi={-40 * pulso(t, M.claseA - 0.2, 1)} semilla={7} />
    </EscenaV3>
  );
}

/* ═════ 7–10 · Conteo cíclico en Cole's Trucks ═════ */
function Conteo({ t }) {
  const g = im(t);
  const cam = mover(t, { s: 1.0, x: 540, y: 968 }, [{ a: S(9), b: E(9), s: 1.04, x: 540, y: 920 }, { a: S(10), b: E(10), s: 1.05, x: 540, y: 900 }]);
  const enReto = t > RETO.t0 - 1.0 && t < RETO.t0 + RETO_S + 2.7;
  const FREC = [["A", "cada mes", "20 días", M.amesq], ["B", "cada trimestre", "60 días", M.trim], ["C", "cada 6 meses", "120 días", M.seis]];
  return (
    <EscenaV3 cam={cam} mundo="bodega" t={t} dx={g.dx} dy={g.dy} letrero={null} icono="🚚">
      <Cifra x={360} y={250} txt="5.000" p={rampa(t, M.cinco - 0.3, 0.3)} tam={120} color={TINTA} />
      <Rotulo x={360} y={360} txt="artículos" p={rampa(t, M.cinco, 0.3)} tam={38} />
      <Rotulo x={780} y={260} txt="🔓 bodega abierta" p={rampa(t, M.cerrar - 0.3, 0.3)} tam={40} fondo="#DDF3E6" giro={3} />
<div style={{ opacity: enReto ? 0.12 : 1 }}>
      {FREC.map(([c, f, d, tt], i) => (
        <Tarjeta key={c} x={200 + i * 340} y={470} w={310} titulo={c} sub={`${f} · ${d}`} p={rampa(t, tt - 0.3, 0.3)} fondo={["#FFE1D8", "#FFF1C4", "#DDE3FF"][i]} tam={64} />
      ))}
      <Rotulo x={540} y={760} txt="conteo cíclico" p={rampa(t, M.ciclico - 0.4, 0.3)} tam={50} fondo={VERDE3} color="#fff" giro={-2} />
      </div>
      <Calculo x={540} y={890} partes="500 ÷ 20 =" res="25" p={rampa(t, M.q500 - 0.2, 0.3)} pr={rampa(t, M.q25 - 0.2, 0.3)} tam={52} fondo="#FFE1D8" />
      <div style={{ opacity: enReto ? 0 : 1 }}>
        <Calculo x={540} y={1010} partes={`1.750 ÷ 60 =`} res="29" p={rampa(t, M.q1750 - 0.2, 0.3)} pr={rampa(t, M.r29 - 0.3, 0.3)} tam={52} fondo="#FFF1C4" />
      </div>
      <Calculo x={540} y={1130} partes="2.750 ÷ 120 =" res="23" p={rampa(t, M.r23 - 0.4, 0.3)} pr={rampa(t, M.r23 - 0.1, 0.3)} tam={52} fondo="#DDE3FF" />
      <Calculo x={540} y={1260} partes="25 + 29 + 23 =" res="77 al día" p={rampa(t, M.r77 - 0.5, 0.3)} pr={rampa(t, M.r77 - 0.2, 0.3)} tam={56} />
      <Actor esp="hamster-gorra" x={930} y={1560} t={t} alto={240} cara={t > M.r77 ? "feliz" : "tranquila"} bd={-40 * pulso(t, M.r77 - 0.2, 1)} semilla={7} />
    </EscenaV3>
  );
}

/* ═════ 11 · Ahora tú ═════ */
function Excel({ t }) {
  const g = im(t);
  const cam = mover(t, { s: 1.0, x: 540, y: 968 }, [{ a: S(11), b: E(11), s: 1.04, x: 540, y: 900 }]);
  return (
    <EscenaV3 cam={cam} mundo="bodega" t={t} dx={g.dx} dy={g.dy} letrero="CHIPS" icono="▣">
      <Hoja x={540} y={200} titulo="Excel · Silicon Chips" cols={["Artículo", "Volumen ($)", "Clase"]} anchos={[250, 380, 210]}
        filas={VOL.map((v, k) => [`#${k + 1}`, miles(v), CLASE[k]])} p={rampa(t, S(11) - 0.3, 0.35)} pf={(i) => rampa(t, S(11) + i * 0.12, 0.3)} tam={50} />
      <Actor esp="hamster-gorra" x={900} t={t} alto={280} cara="feliz" bd={-50 * pulso(t, M.ahora - 0.2, 1)} semilla={7} />
    </EscenaV3>
  );
}

const pinta = (p, t) => {
  if (p.tipo === "gancho") return <Gancho t={t} />;
  if (p.tipo === "abc") return <Abc t={t} />;
  if (p.tipo === "conteo") return <Conteo t={t} />;
  if (p.tipo === "excel") return <Excel t={t} />;
  return <Gancho t={t} cierre />;
};

const [SFX, fx] = hazSfx();
fx(0.05, "golpe", 0.45); for (let k = 0; k < 10; k++) fx(k * 0.05, "toc", 0.12); fx(M.dos - 0.2, "sube", 0.35); fx(M.dinero - 0.4, "monedas", 0.3); fx(M.vigilarias - 0.5, "toc-grave", 0.3);
fx(M.silicon - 0.6, "pasos", 0.3); fx(M.unidades - 0.2, "toc", 0.25); fx(M.volumen - 0.2, "ding", 0.3);
fx(S(3) - 0.3, "whoosh", 0.35); fx(M.p72 - 0.3, "golpe", 0.35); fx(M.p23 - 0.3, "pop", 0.3); fx(M.p5 - 0.3, "pop", 0.3); fx(M.abc - 0.3, "ding-doble", 0.3);
fx(S(7) - 0.3, "whoosh", 0.35); fx(M.cinco - 0.3, "caja", 0.3); fx(M.cerrar - 0.3, "candado", 0.3);
[M.amesq, M.trim, M.seis].forEach((tt) => fx(tt - 0.3, "papel", 0.28)); fx(M.ciclico - 0.4, "sello", 0.32);
fx(M.q500 - 0.2, "toc", 0.25); fx(M.q25 - 0.2, "ding", 0.3);
sfxReto(fx, RETO.t0);
fx(M.r23 - 0.1, "ding", 0.28); fx(M.r77 - 0.2, "ding-doble", 0.32);
fx(S(11) - 0.3, "whoosh", 0.35); fx(E(11) - 0.9, "whoosh", 0.3);

const CLAVE = /^(A\.|B\.|C\.|ABC:?|cíclico\.?|72|77)[.,:;?…!¡»]*$/i;
export const DURACION = T.DURACION_S;
export const RETO_SILENCIO = [RETO.t0 - 0.2, RETO.t0 + RETO_S];
export const LG19 = marcoLG({ T, planos: PLANOS, pinta, sfx: SFX, clave: CLAVE, audio: "audio/lg19-abc-conteo.mp3", golpes: GOLPES, reto: RETO });
