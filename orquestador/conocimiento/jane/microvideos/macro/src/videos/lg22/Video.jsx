/*
 * Logística · LG-22 «Producir de a poco y descuentos» (lg22-producir-descuentos).
 * Dos ideas de la misma actividad: el lote económico de producción y los descuentos por cantidad.
 * Render 2014, cap. 12, ejemplo 8 (Nathan: D 1.000, S 10 $, H 0,50 $, d 4, p 8 → 1 − d/p = 0,5;
 * Q*p = √80.000 = 282,8 ≈ 283; inventario máximo 141,4) y ejemplo 9 (Wohl's: D 5.000, S 49 $, I 20 %;
 * precios 5,00 / 4,80 / 4,75; Q* 700 / 714 / 718 → ajustadas 700 / 1.000 / 2.000; totales 25.700 /
 * 24.725 / 24.822,50 $ → gana 1.000). Mismos datos que las actividades de Gen log26-inv-h07 y h08.
 */
import { MANGO, TINTA } from "../../comun/base.jsx";
import { crearTiempo } from "../../comun/tiempo.js";
import { hazSfx, mover } from "../../comun/Video.jsx";
import { EscenaV3, Cifra, Rotulo, sfxReto, RETO_S, cuenta, miles, ROJO3, VERDE3, AZUL3, TEJA } from "../../comun/v3.jsx";
import { Actor, Pizarron, Barras, Calculo, Tarjeta, Hoja, rampa, pulso, sale, lerp, clamp01 } from "../lg/piezas.jsx";
import { marcoLG, golpe } from "../lg/marco.jsx";
import DATOS from "./tiempos.json";

const T = crearTiempo(DATOS, { extra: [0.3, 0.2, 0.2, 0.2, 0.2, 0.2, 0.2, RETO_S + 0.4, 0.2, 0.2] });
const { S, E, W } = T;
const M = {
  golpe: W(1, "golpe.", 0.2), fabricas: W(1, "fabricas", 0.45), poco: W(1, "poco.", 0.65), lote: W(1, "lote", 0.85),
  nathan: W(2, "Nathan", 0.05), ocho: W(2, "8", 0.15), cuatro: W(2, "4.", 0.3), despacio: W(2, "despacio,", 0.5), vende: W(2, "vende.", 0.95),
  ajusta: W(3, "ajusta:", 0.15), por: W(3, "multiplica", 0.4), dp: W(3, "d", 0.55), r05: W(3, "0,5.", 0.95),
  sube: W(4, "sube", 0.15), r283: W(4, "283.", 0.45), r141: W(4, "141.", 0.95),
  wohls: W(5, "Wohl's", 0.15), carritos: W(5, "carritos", 0.3), baja: W(5, "baja", 0.55), mil: W(5, "1.000,", 0.8), dosmil: W(5, "2.000.", 0.95),
  cada: W(6, "precio", 0.1), alcanza: W(6, "alcanza", 0.55), minimo: W(6, "mínimo", 0.85),
  q700: W(7, "700", 0.05), t25700: W(7, "25.700", 0.3), q1000: W(7, "1.000", 0.55), t24725: W(7, "24.725.", 0.95),
  pedir2000: W(8, "2.000", 0.3), barato: W(8, "barato?", 0.95),
  no: W(9, "No:", 0.05), t24822: W(9, "24.822.", 0.6), gana: W(9, "Gana", 0.75), mil2: W(9, "1.000.", 0.95),
  ahora: W(10, "Ahora", 0.05),
};
const RETO = { t0: E(8) + 0.2, a: "Sí, más barato", b: "No", gana: "b", y: 440, pregunta: "¿2.000 a $4,75 sale más barato?" };
const GOLPES = [{ t: 0.1, f: 1 }, { t: M.r05, f: 0.5 }, { t: M.r283, f: 0.6 }, { t: M.t24725, f: 0.5 }, { t: RETO.t0 + RETO_S, f: 0.8 }, { t: M.mil2, f: 0.6 }];
const im = golpe(GOLPES);

/* dos formas de llenar la bodega: de golpe (pedido) o de a poco (producción) */
const GW = 1000, GH = 520;
function Llenado({ p, pP, tam = 1 }) {
  const X0 = 80, X1 = 940, Y0 = 440, Y1 = 120;
  const gx = (d) => X0 + d * (X1 - X0);
  const gy = (v) => Y0 - (Y0 - Y1) * v;
  const golpe = `M${gx(0)},${gy(0)} L${gx(0)},${gy(1)} L${gx(0.45)},${gy(0)} L${gx(0.45)},${gy(1)} L${gx(0.9)},${gy(0)}`;
  const poco = `M${gx(0)},${gy(0)} L${gx(0.22)},${gy(0.5)} L${gx(0.45)},${gy(0)} L${gx(0.67)},${gy(0.5)} L${gx(0.9)},${gy(0)}`;
  return (
    <svg width={GW} height={GH} style={{ position: "absolute", inset: 0, overflow: "visible" }}>
      <line x1={X0} x2={X1} y1={Y0} y2={Y0} stroke={TINTA} strokeWidth={6} />
      <path d={golpe} fill="none" stroke={AZUL3} strokeWidth={9} strokeLinejoin="round" pathLength="1" strokeDasharray="1 1" strokeDashoffset={1 - clamp01(p)} />
      <path d={poco} fill="none" stroke={VERDE3} strokeWidth={10} strokeLinejoin="round" pathLength="1" strokeDasharray="1 1" strokeDashoffset={1 - clamp01(pP)} />
    </svg>
  );
}

const PLANOS = [
  { tipo: "gancho", desde: 0 },
  { tipo: "nathan", desde: S(2) - 0.3, entra: "barrido" },
  { tipo: "wohls", desde: S(5) - 0.3, entra: "barrido-izq" },
  { tipo: "excel", desde: S(10) - 0.3, entra: "zoom" },
  { tipo: "cierre", desde: E(10) - 0.9, entra: "fundido" },
];

/* ═════ 1 · De golpe o de a poco ═════ */
function Gancho({ t, cierre = false }) {
  const g = im(t);
  const cam = cierre ? mover(t, { s: 1.0, x: 540, y: 968 }, [{ a: E(10) - 0.9, b: T.DURACION_S, s: 1.06, x: 540, y: 940 }])
    : mover(t, { s: 1.07, x: 540, y: 800 }, [{ a: 0.2, b: E(1), s: 1.0, x: 540, y: 968 }]);
  return (
    <EscenaV3 cam={cam} mundo="fabrica" t={t} dx={g.dx} dy={g.dy}>
      <Pizarron x={540} y={180} w={GW} h={GH} p={1} titulo="inventario en el tiempo">
        <Llenado p={cierre ? 1 : rampa(t, -0.05, 1.0)} pP={cierre ? 1 : rampa(t, M.fabricas - 0.2, 1.2)} />
      </Pizarron>
      <Rotulo x={300} y={770} txt="📦 de golpe" p={cierre ? 1 : rampa(t, M.golpe - 0.4, 0.3)} tam={44} fondo="#DDE3FF" giro={-3} />
      <Rotulo x={780} y={770} txt="🏭 de a poco" p={cierre ? 1 : rampa(t, M.poco - 0.4, 0.3)} tam={44} fondo="#DDF3E6" giro={3} />
      <Rotulo x={540} y={900} txt="¿el lote debe cambiar?" p={cierre ? 0 : rampa(t, M.lote - 0.4, 0.3)} tam={48} fondo={MANGO} giro={-2} />
      <Actor esp="hamster-gorra" x={540} t={t} alto={300} cara={cierre ? "guino" : "feliz"} cab={10 * pulso(t, M.lote - 0.2, 1.2)} semilla={7} />
    </EscenaV3>
  );
}

/* ═════ 2–4 · Nathan: produce 8, vende 4 ═════ */
function Nathan({ t }) {
  const g = im(t);
  const cam = mover(t, { s: 1.0, x: 540, y: 968 }, [{ a: S(3), b: E(3), s: 1.04, x: 540, y: 900 }, { a: S(4), b: E(4), s: 1.05, x: 540, y: 880 }]);
  const sube = (t * 1.6) % 1;
  return (
    <EscenaV3 cam={cam} mundo="fabrica" t={t} dx={g.dx} dy={g.dy}>
      <Tarjeta x={270} y={180} w={400} ic="🏭" titulo="produce 8 / día" p={rampa(t, M.ocho - 0.3, 0.3)} tam={44} fondo="#DDF3E6" />
      <Tarjeta x={810} y={180} w={400} ic="🛒" titulo="vende 4 / día" p={rampa(t, M.cuatro - 0.3, 0.3)} tam={44} fondo="#FFE1D8" />
      <Rotulo x={540} y={470} txt="la bodega sube solo 4 al día" p={rampa(t, M.despacio - 0.3, 0.3)} tam={42} fondo="#FFF1C4" />
      <Calculo x={540} y={620} partes="1 − 4/8 =" res="0,5" p={rampa(t, M.dp - 0.3, 0.3)} pr={rampa(t, M.r05 - 0.3, 0.3)} tam={60} />
      <Rotulo x={540} y={740} txt="H × (1 − d/p)" p={rampa(t, M.por - 0.3, 0.3)} tam={44} fondo="#DDE3FF" />
      <Calculo x={540} y={890} partes="lote: 200 →" res="283" p={rampa(t, M.sube - 0.3, 0.3)} pr={rampa(t, M.r283 - 0.3, 0.3)} tam={62} />
      <Calculo x={540} y={1030} partes="bodega máxima:" res="141" p={rampa(t, M.r283 + 0.4, 0.3)} pr={rampa(t, M.r141 - 0.3, 0.3)} tam={52} fondo="#FFF1C4" />
      {t < S(3) && [0, 1, 2].map((k) => <div key={k} style={{ position: "absolute", left: 200 + k * 30, top: 420 - 60 * ((sube + k / 3) % 1), fontSize: 50, opacity: 1 - ((sube + k / 3) % 1) }}>📦</div>)}
      <Actor esp="hamster-gorra" x={900} y={1560} t={t} alto={240} cara={t > M.r283 ? "feliz" : "tranquila"} bi={-40 * pulso(t, M.r283 - 0.2, 1)} semilla={7} />
    </EscenaV3>
  );
}

/* ═════ 5–9 · Wohl's y los descuentos ═════ */
function Wohls({ t }) {
  const g = im(t);
  const cam = mover(t, { s: 1.0, x: 540, y: 968 }, [{ a: S(7), b: E(7), s: 1.03, x: 540, y: 930 }, { a: S(9), b: E(9), s: 1.04, x: 540, y: 900 }]);
  const enReto = t > RETO.t0 - 1.0 && t < RETO.t0 + RETO_S + 2.7;
  const RANG = [["$5,00", "0 – 999", "700 → 700"], ["$4,80", "1.000 – 1.999", "714 → 1.000"], ["$4,75", "2.000 o más", "718 → 2.000"]];
  const tr = [M.carritos, M.mil, M.dosmil];
  const ajuste = rampa(t, M.alcanza - 0.3, 0.3);
  const pB = rampa(t, M.q700 - 0.3, 0.3);
  const tot = [25700, 24725, 24822.5];
  const tb = [M.t25700, M.t24725, M.t24822];
  return (
    <EscenaV3 cam={cam} mundo="fabrica" t={t} dx={g.dx} dy={g.dy}>
      <Rotulo x={540} y={150} txt="🛒 5.000 carritos al año" p={rampa(t, M.carritos - 0.3, 0.3)} tam={44} />
      {RANG.map(([pr, r, aj], i) => (
        <Tarjeta key={i} x={200 + i * 340} y={240} w={310} titulo={pr} sub={ajuste > 0 ? `Q: ${aj}` : r} p={rampa(t, tr[i] - 0.3, 0.3)} fondo={["#FFE1D8", "#DDF3E6", "#DDE3FF"][i]} marca={t > M.mil2 - 0.3 && i === 1 ? VERDE3 : null} tam={54} />
      ))}
      <Rotulo x={540} y={510} txt="si no alcanza: sube al mínimo del rango" p={rampa(t, M.minimo - 0.4, 0.3)} tam={36} fondo="#FFF1C4" />
      <div style={{ opacity: enReto ? 0.2 : 1 }}>
        <Pizarron x={540} y={620} w={900} h={560} p={pB} titulo="costo total al año">
          <Barras w={900} h={560} vals={tot} max={26000} pB={(k) => rampa(t, tb[k] - 0.4, 0.5)} etiq={["700", "1.000", "2.000"]} txt={(v) => `$${miles(Math.round(v))}`} color={(k) => (k === 1 && t > M.mil2 - 0.3 ? VERDE3 : [TEJA, AZUL3, MANGO][k])} top={130} marca={t > M.mil2 - 0.3 ? 1 : -1} />
        </Pizarron>
      </div>
      <Rotulo x={540} y={1250} txt="guardar 2.000 cuesta más" p={rampa(t, M.t24822 - 0.4, 0.3)} tam={40} fondo={ROJO3} color="#fff" giro={-2} />
      <Actor esp="hamster-gorra" x={940} y={1560} t={t} alto={230} cara={t > M.mil2 - 0.3 ? "guino" : "tranquila"} bd={-40 * pulso(t, M.gana - 0.2, 1)} semilla={7} />
    </EscenaV3>
  );
}

/* ═════ 10 · Ahora tú ═════ */
function Excel({ t }) {
  const g = im(t);
  const cam = mover(t, { s: 1.0, x: 540, y: 968 }, [{ a: S(10), b: E(10), s: 1.04, x: 540, y: 900 }]);
  return (
    <EscenaV3 cam={cam} mundo="fabrica" t={t} dx={g.dx} dy={g.dy}>
      <Hoja x={540} y={170} titulo="Excel · Wohl's" cols={["Q", "Producto", "Ordenar", "Mantener", "Total"]} anchos={[150, 230, 200, 220, 240]}
        filas={[["700", "25.000", "350", "350", "25.700"], ["1.000", "24.000", "245", "480", "24.725"], ["2.000", "23.750", "122,5", "950", "24.822,5"]]} p={rampa(t, S(10) - 0.3, 0.35)} pf={(i) => rampa(t, S(10) + i * 0.3, 0.3)} resalta={1} tam={44} />
      <Actor esp="hamster-gorra" x={860} t={t} alto={300} cara="feliz" bd={-50 * pulso(t, M.ahora - 0.2, 1)} semilla={7} />
    </EscenaV3>
  );
}

const pinta = (p, t) => {
  if (p.tipo === "gancho") return <Gancho t={t} />;
  if (p.tipo === "nathan") return <Nathan t={t} />;
  if (p.tipo === "wohls") return <Wohls t={t} />;
  if (p.tipo === "excel") return <Excel t={t} />;
  return <Gancho t={t} cierre />;
};

const [SFX, fx] = hazSfx();
fx(0.05, "golpe", 0.45); fx(0.1, "caja", 0.3); fx(M.fabricas - 0.2, "tiza-larga", 0.3); fx(M.lote - 0.4, "toc-grave", 0.3);
fx(S(2) - 0.3, "whoosh", 0.35); fx(M.ocho - 0.3, "pop", 0.25); fx(M.cuatro - 0.3, "pop", 0.25); fx(M.despacio - 0.3, "sube", 0.25);
fx(M.dp - 0.3, "toc", 0.25); fx(M.r05 - 0.3, "ding", 0.3); fx(M.r283 - 0.3, "ding-doble", 0.32); fx(M.r141 - 0.3, "ding", 0.28);
fx(S(5) - 0.3, "whoosh", 0.35); [M.carritos, M.mil, M.dosmil].forEach((tt) => fx(tt - 0.3, "papel", 0.25)); fx(M.alcanza - 0.3, "sube", 0.28);
fx(M.t25700 - 0.4, "monedas", 0.25); fx(M.t24725 - 0.4, "monedas", 0.25);
sfxReto(fx, RETO.t0);
fx(M.t24822 - 0.4, "monedas", 0.25); fx(M.mil2 - 0.3, "ding-doble", 0.32);
fx(S(10) - 0.3, "whoosh", 0.35); fx(E(10) - 0.9, "whoosh", 0.3);

const CLAVE = /^(283\.?|141\.?|24\.725\.?|1\.000\.)[.,:;?…!¡»]*$/i;
export const DURACION = T.DURACION_S;
export const RETO_SILENCIO = [RETO.t0 - 0.2, RETO.t0 + RETO_S];
export const LG22 = marcoLG({ T, planos: PLANOS, pinta, sfx: SFX, clave: CLAVE, audio: "audio/lg22-producir-descuentos.mp3", golpes: GOLPES, reto: RETO });
