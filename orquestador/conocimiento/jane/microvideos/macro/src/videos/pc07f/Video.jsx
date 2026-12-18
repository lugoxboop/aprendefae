/*
 * Precálculo · factorización (piloto) · F7 «Trinomio ax² + bx + c: el método ac».
 * Formato: EJEMPLO RESUELTO ANIMADO (técnica). Problema → porqué → cada paso con su porqué →
 *   resultado comprobado en el piso → error típico (E-F7: perder el 2) y la señal para evitarlo.
 * Mismo ejemplo que el Aprender de Noether (src/precalculo/factorizacion/F7TrinomioAC.jsx, EJ1):
 *   2x² + 7x + 3 = 2x² + x + 6x + 3 = x(2x + 1) + 3(2x + 1) = (2x + 1)(x + 3).
 * Fidelidad del modelo de área (plan §1): todos los términos son positivos, así que las baldosas son
 *   exactas: las dos columnas del piso SON los dos grupos (x·(2x+1) a la izquierda, 3·(2x+1) a la derecha).
 * Referencia provisional (plan §0): Stewart, Redlin y Watson, Precálculo 7.ª ed., §1.3.
 * Colores por papel (temas/sistema-visual.md §4): x² violeta, x cian, constantes ámbar, factor común rosa;
 *   coral solo para el error, siempre con ícono y texto.
 */
import { TINTA, MANGO } from "../../comun/base.jsx";
import { crearTiempo } from "../../comun/tiempo.js";
import { hazSfx, mover } from "../../comun/Video.jsx";
import { EscenaV3, Rotulo, Cifra, sfxReto, RETO_S } from "../../comun/v3.jsx";
import { Actor } from "../lg/piezas.jsx";
import { marcoLG, golpe } from "../lg/marco.jsx";
import { Chispas, rampa, sale, pulso, lerp } from "../gpf/piezas.jsx";
import { Linea, Tex, Pizarra, Baldosa, trayecto, Medida, Sello, COL, c, BX, BU } from "../pc/mate.jsx";
import { HACIA_FINAL } from "../pc/fichas.js";
import DATOS from "./tiempos.json";

const T = crearTiempo(DATOS, { extra: [0.2, 0.25, 0.25, 0.25, 0.25, RETO_S + 0.5, 0.3, 0.25, 0.25, 0.25, 0.3, 0.35, 0.25, 0.3], cola: 1.6 });
const { S, E, W } = T;
const M = {
  dos1: W(1, "dos"), siete1: W(1, "siete"), tres1: W(1, "tres"), piso1: W(1, "piso"), ninguna: W(1, "ninguna."),
  simbolos: W(2, "símbolos:"), dos2: W(2, "dos"), siete2: W(2, "siete"), tres2: W(2, "tres."), lados2: W(2, "lados"),
  fact: W(3, "Factorizar"), area: W(3, "área,"), lados3: W(3, "lados."),
  delante: W(4, "delante,"), a4: W(4, "a"), c4: W(4, "c:"), dos4: W(4, "dos", 0.5, 1), tres4: W(4, "tres,"), seis4: W(4, "seis."),
  multip5: W(5, "multipliquen"), sumen5: W(5, "sumen"),
  uno6: W(6, "Uno"), tres6: W(6, "tres"), doce: W(6, "doce."),
  partes: W(7, "partes"), equis7: W(7, "equis", 0.5, 1), seis7: W(7, "seis"), vale: W(7, "Vale"), cuatro7: W(7, "cuatro"),
  primeros: W(8, "primeros"), factor: W(8, "factor"), equis8: W(8, "equis:"), dos8: W(8, "dos", 0.5, 1),
  otros: W(9, "otros,"), tres9: W(9, "tres:"), dos9: W(9, "dos"), mismo: W(9, "mismo"),
  sale: W(10, "Sale"), dos10: W(10, "dos"), por10: W(10, "por,"),
  piso11: W(11, "piso:"), alto: W(11, "alto,"), ancho: W(11, "ancho."), sobra: W(11, "sobra"),
  error: W(12, "error"), escribir: W(12, "escribir"), seis12: W(12, "seis."),
  multiplica: W(13, "Multiplica"), equis13: W(13, "equis"), seis13: W(13, "seis."), perdio: W(13, "perdió"), dos13: W(13, "dos."),
  primero14: W(14, "Primero"), comprueba: W(14, "comprueba."), ahora: W(14, "Ahora"),
};
const RETO = { t0: E(5) + 0.15, a: "3 y 4", b: "1 y 6", gana: "b", y: 620, pregunta: "¿Multiplican 6 y suman 7?" };
const FIN = T.DURACION_S;

/* ── Geometría del piso (coordenadas del cuadro, 1080 × 1935) ── */
const R0 = { x: 300, y: 830 };           // esquina del rectángulo bien armado
const GAP = 46;                          // separación de la columna derecha antes de juntarse
const ER = { x: 150, y: 860 };           // rectángulo del error (x + 1)(x + 6)
const ids = { Q: ["Q1", "Q2"], L: ["L1", "L2", "L3", "L4", "L5", "L6", "L7"], U: ["U1", "U2", "U3"] };
const TIPO = (k) => k[0];
/* el montón inicial (y el final, para el bucle) */
const MONTON = {
  Q1: { x: 80, y: 820, g: -9 }, Q2: { x: 330, y: 1060, g: 7 },
  L1: { x: 560, y: 780, g: 14 }, L2: { x: 640, y: 820, g: -6 }, L3: { x: 120, y: 1140, g: 22 }, L4: { x: 250, y: 880, g: -18 },
  L5: { x: 610, y: 1090, g: 8 }, L6: { x: 700, y: 1150, g: -12 }, L7: { x: 540, y: 1220, g: 30 },
  U1: { x: 300, y: 1320, g: 10 }, U2: { x: 420, y: 820, g: -20 }, U3: { x: 160, y: 1350, g: 4 },
};
/* el piso partido: 1 tira sola y 6 juntas */
const PARTIDO = {
  Q1: { x: 60, y: 760, g: 0 }, Q2: { x: 290, y: 760, g: 0 },
  L1: { x: 90, y: 1190, g: 0 }, ...Object.fromEntries([2, 3, 4, 5, 6, 7].map((n, k) => ["L" + n, { x: 300 + k * 66, y: 1190, g: 0 }])),
  U1: { x: 560, y: 790, g: 0 }, U2: { x: 630, y: 790, g: 0 }, U3: { x: 595, y: 860, g: 0 },
};
/* mientras se arma la columna izquierda, las otras esperan a la derecha */
const ESPERA = {
  ...Object.fromEntries([2, 3, 4, 5, 6, 7].map((n, k) => ["L" + n, { x: 572 + (k % 3) * 62, y: 760 + Math.floor(k / 3) * 214, g: 0 }])),
  ...Object.fromEntries([1, 2, 3].map((n, k) => ["U" + n, { x: 580 + k * 62, y: 1200, g: 0 }])),
};
/* columna izquierda x·(2x + 1): dos cuadrados y la tira acostada */
const IZQ = { Q1: { x: R0.x, y: R0.y, g: 0 }, Q2: { x: R0.x, y: R0.y + BX, g: 0 }, L1: { x: R0.x + (BX - BU) / 2, y: R0.y + 2 * BX + (BU - BX) / 2, g: 90 } };
/* columna derecha 3·(2x + 1): seis tiras paradas y tres cuadritos */
const derecha = (dx) => ({
  ...Object.fromEntries([2, 3, 4, 5, 6, 7].map((n, k) => ["L" + n, { x: R0.x + BX + dx + (k % 3) * BU, y: R0.y + Math.floor(k / 3) * BX, g: 0 }])),
  ...Object.fromEntries([1, 2, 3].map((n, k) => ["U" + n, { x: R0.x + BX + dx + k * BU, y: R0.y + 2 * BX, g: 0 }])),
});
const DER_SUELTA = derecha(GAP), DER = derecha(0);
/* el error: (x + 1)(x + 6) pide 1 cuadrado, 7 tiras y 6 cuadritos: sobra un cuadrado y faltan 3 cuadritos */
const ERROR = {
  Q1: { x: ER.x, y: ER.y, g: 0 }, L1: { x: ER.x + (BX - BU) / 2, y: ER.y + BX + (BU - BX) / 2, g: 90 },
  ...Object.fromEntries([2, 3, 4, 5, 6, 7].map((n, k) => ["L" + n, { x: ER.x + BX + k * BU, y: ER.y, g: 0 }])),
  ...Object.fromEntries([1, 2, 3].map((n, k) => ["U" + n, { x: ER.x + BX + k * BU, y: ER.y + BX, g: 0 }])),
  Q2: { x: 560, y: 1190, g: 12 },
};

/* tiempos de cada mudanza de baldosas */
const MUD = {
  cae: 0.0,                                   // llueven al empezar (gancho)
  parte: M.partes - 0.1,                      // se separan 1 + 6
  izq: M.primeros - 0.2,                      // columna izquierda
  der: M.otros - 0.2,                         // columna derecha (suelta)
  junta: M.sale,                              // se juntan
  error: M.escribir - 0.2,                    // el intento equivocado
  vuelve: M.primero14 - 0.3,                  // vuelve el piso bueno
  sube: FIN - 1.5,                            // se van hacia arriba (bucle con la caída del inicio)
};
function claves(k) {
  const L = [];
  const n = [...ids.Q, ...ids.L, ...ids.U].indexOf(k);
  const esc = n * 0.05;
  const va = (t0, d, dest, extra = {}) => dest && L.push({ a: t0 + esc, b: t0 + esc + d, ...dest, ...extra });
  va(MUD.parte, 0.7, PARTIDO[k]);
  va(MUD.izq, 0.75, IZQ[k] || ESPERA[k]);
  va(MUD.der, 0.75, DER_SUELTA[k]);
  va(MUD.junta, 0.6, DER[k], { arco: 30 });
  va(MUD.error, 0.8, ERROR[k]);
  va(MUD.vuelve, 0.7, IZQ[k] || DER[k]);
  va(MUD.sube, 1.1, { x: MONTON[k].x, y: -420, g: MONTON[k].g }, { arco: 0 });
  return L;
}
const CLAVES = Object.fromEntries([...ids.Q, ...ids.L, ...ids.U].map((k) => [k, claves(k)]));
/* la caída del principio: cada baldosa entra desde arriba con su rebote (el último cuadro empalma con este) */
function caida(t, k) {
  const n = [...ids.Q, ...ids.L, ...ids.U].indexOf(k);
  const t0 = -0.15 + (n % 6) * 0.09 + Math.floor(n / 6) * 0.12, d = 0.42;
  const p = rampa(t, t0, d);
  const m = MONTON[k];
  if (p >= 1) { const r = Math.max(0, 1 - (t - t0 - d) / 0.25); return { ...m, alza: 26 * Math.sin(Math.PI * Math.min(1, (t - t0 - d) / 0.25)) * r }; }
  return { x: m.x, y: m.y, g: m.g, alza: (1 - p * p) * 900 };
}
const LANDS = [...ids.Q, ...ids.L, ...ids.U].map((k, n) => -0.15 + (n % 6) * 0.09 + Math.floor(n / 6) * 0.12 + 0.42);

const GOLPES = [{ t: LANDS[0], f: 0.7 }, { t: LANDS[6], f: 0.5 }, { t: M.seis4, f: 0.5 }, { t: RETO.t0 + RETO_S, f: 0.6 }, { t: M.partes + 0.6, f: 0.35 },
  { t: M.mismo, f: 0.5 }, { t: M.sale + 0.6, f: 0.7 }, { t: M.sobra, f: 0.5 }, { t: M.perdio, f: 0.6 }, { t: M.ahora, f: 0.4 }];
const im = golpe(GOLPES);

const PLANOS = [{ tipo: "uno", desde: 0 }];
const TEO = { esp: "zorro-gorra", semilla: 5 };

/* ── La línea grande de la pizarra ── */
const PIZ = { x: 50, y: 96, w: 980, h: 570 };
const LCX = 490, LCY = 235;   // centro de la línea grande dentro de la pizarra
const PASOS = [
  { t0: M.simbolos - 0.1, est: "orig", dur: 1.4, nace: { a: { x: 120, y: 700 }, o1: { x: 400, y: 600 }, b: { x: 560, y: 700 }, o2: { x: 600, y: 600 }, c: { x: 300, y: 1150 } } },
  { t0: M.partes, est: "parte", dur: 1.0 },
  { t0: M.primeros, est: "grupo1", dur: 1.2 },
  { t0: M.otros, est: "grupo2", dur: 1.2 },
  { t0: M.sale, est: "final", dur: 1.2, hacia: HACIA_FINAL },
];
const brilloLinea = (k, t) => {
  const par = ["p1", "q1", "o4", "r1", "p2", "p3", "q2", "o5", "r2", "p4"];
  let b = 0;
  if (par.includes(k)) b = Math.max(b, pulso(t, M.mismo - 0.3, 1.6));
  if ((k === "F1") && t > M.factor - 0.3 && t < M.otros) b = Math.max(b, 0.6 * pulso(t, M.factor - 0.3, 1.2));
  if ((k === "F2") && t > M.tres9 - 0.3 && t < M.sale) b = Math.max(b, 0.6 * pulso(t, M.tres9 - 0.3, 1.2));
  if ((k === "b1" || k === "b2") && t < M.primeros) b = Math.max(b, 0.5 * pulso(t, M.equis7, 1.4));
  return b;
};
const PASOS_ERR = [{ t0: M.escribir - 0.1, est: "error", dur: 0.9 }];
const PASOS_DES = [{ t0: M.equis13 - 0.2, est: "errorDes", dur: 1.1 }];

function Piso({ t }) {
  /* tablero donde se arma el piso: una plancha clara con sus juntas, apoyada en el suelo */
  return (
    <div style={{ position: "absolute", left: 30, top: 700, width: 760, height: 760, borderRadius: 26, background: "#D8D2C6", border: `7px solid ${TINTA}`,
      boxShadow: "inset 0 0 0 10px #CFC8BA, 14px 18px 0 rgba(30,18,10,.25)", backgroundImage: "linear-gradient(rgba(42,30,23,.07) 2px, transparent 2px), linear-gradient(90deg, rgba(42,30,23,.07) 2px, transparent 2px)", backgroundSize: "56px 56px" }} />
  );
}

function Baldosas({ t }) {
  const lista = [];
  for (const k of [...ids.Q, ...ids.L, ...ids.U]) {
    const en = t < MUD.parte ? caida(t, k) : trayecto(t, MONTON[k], CLAVES[k]);
    const tipo = TIPO(k);
    /* una tira acostada (g = 90) gira sobre su centro: su caja sigue siendo de 56 × 200 */
    let brillo = 0;
    /* al nombrarlas, cada clase de baldosa se ilumina (lo concreto antes que el símbolo) */
    if (t < M.simbolos) brillo = tipo === "Q" ? pulso(t, M.dos1 - 0.2, 1.1) : tipo === "L" ? pulso(t, M.siete1 - 0.2, 1.1) : pulso(t, M.tres1 - 0.2, 1.1);
    if (t > M.simbolos - 0.2 && t < M.fact) brillo = tipo === "Q" ? 0.8 * pulso(t, M.dos2 - 0.2, 1) : tipo === "L" ? 0.8 * pulso(t, M.siete2 - 0.2, 1) : 0.8 * pulso(t, M.tres2 - 0.2, 1);
    if (t > M.equis7 - 0.3 && t < M.primeros) brillo = k === "L1" ? 0.8 * pulso(t, M.equis7 - 0.2, 1.2) : tipo === "L" ? 0.8 * pulso(t, M.seis7 - 0.2, 1.2) : 0;
    if (t > M.sobra - 0.4 && t < M.error) brillo = 0.6 * pulso(t, M.sobra - 0.4, 1.4);
    const borde = t > MUD.error + 0.6 && t < MUD.vuelve && k === "Q2" ? COL.error : undefined;
    const salta = t < M.delante ? 22 * brillo : 0;
    lista.push(<Baldosa key={k} tipo={tipo} x={en.x} y={en.y} giro={en.g} alza={en.alza + salta} op={en.op ?? 1} brillo={brillo} borde={borde} />);
  }
  return <>{lista}</>;
}

function Uno({ t }) {
  const g = im(t);
  const cam = mover(t, { s: 1.0, x: 540, y: 960 }, [
    { a: M.partes - 0.3, b: M.partes + 0.5, s: 1.03, x: 520, y: 900 },
    { a: M.piso11 - 0.3, b: M.piso11 + 0.6, s: 1.05, x: 540, y: 1000 },
    { a: M.error - 0.3, b: M.error + 0.4, s: 1.0, x: 540, y: 950 },
    { a: M.primero14 - 0.3, b: M.primero14 + 0.5, s: 1.0, x: 540, y: 960 },
  ]);
  const enReto = t > RETO.t0 - 0.9 && t < RETO.t0 + RETO_S + 2.6;
  const enError = t > M.escribir - 0.2 && t < M.primero14 - 0.3;
  /* ── la pizarra ── */
  const piz = (
    <Pizarra x={PIZ.x} y={PIZ.y} w={PIZ.w} h={PIZ.h} p={1} marco={enError && t > M.escribir + 0.3 ? COL.error : undefined}>
      {/* referencia: la expresión de partida, chica, arriba (desde que empiezan los pasos) */}
      <Tex x={LCX} y={66} tex={`${c("cuad", "2x^2")}+${c("lin", "7x")}+${c("cte", "3")}\\;=`} tam={62} p={rampa(t, M.partes - 0.2, 0.4) * (t < FIN - 1.6 ? 1 : 1 - rampa(t, FIN - 1.6, 0.4))} color={COL.tinta2} />
      {(!enError || t < M.escribir + 0.1) && <Linea t={t} pasos={PASOS} cx={LCX} cy={LCY} ancho={880} tamMax={96} brillo={brilloLinea} op={(t < FIN - 1.6 ? 1 : 1 - rampa(t, FIN - 1.6, 0.4)) * (t > M.primero14 - 0.5 ? rampa(t, M.primero14 - 0.3, 0.4) : 1 - rampa(t, M.escribir - 0.35, 0.35))} />}
      {/* a, b, c bajo los coeficientes */}
      {[["a", 2, "cuad", -0.22], ["b", 7, "lin", 0.0], ["c", 3, "cte", 0.22]].map(([l, v, r, dx], k) => (
        <Tex key={l} x={LCX + dx * 1000 + (k === 0 ? -40 : k === 2 ? 70 : 0)} y={LCY + 100} tex={c(r, `${l}=${v}`)} tam={62} p={rampa(t, M.delante - 0.3 + k * 0.15, 0.35) * (1 - rampa(t, M.uno6 - 0.3, 0.3))} />
      ))}
      {/* a·c = 2·3 = 6 */}
      <Tex x={LCX - 215} y={440} tex={`${c("cuad", "a")}\\cdot ${c("cte", "c")}`} tam={64} p={rampa(t, M.a4 - 0.2, 0.35) * (1 - rampa(t, M.multip5 - 0.4, 0.3))} />
      <Tex x={LCX + 20} y={440} tex={`=${c("cuad", "2")}\\cdot ${c("cte", "3")}`} tam={64} p={rampa(t, M.dos4 - 0.2, 0.35) * (1 - rampa(t, M.multip5 - 0.4, 0.3))} />
      <Cifra x={LCX + 250} y={438} txt="= 6" p={rampa(t, M.seis4 - 0.2, 0.35) * (1 - rampa(t, M.multip5 - 0.4, 0.3))} tam={90} color={MANGO} />
      {/* dos números: · = 6 y + = 7 */}
      <Tex x={LCX} y={430} tex={t < M.uno6 + 0.2 ? `\\square\\cdot\\square=6 \\qquad \\square+\\square=${c("lin", "7")}` : `${c("lin", "1")}\\cdot ${c("lin", "6")}=6 \\qquad ${c("lin", "1")}+${c("lin", "6")}=${c("lin", "7")}`}
        tam={64} p={rampa(t, M.multip5 - 0.2, 0.35) * (1 - rampa(t, M.partes - 0.3, 0.3)) * (enReto && t < RETO.t0 + RETO_S ? 0 : 1)} />
      <Sello x={LCX - 230} y={345} bien txt="multiplican 6" p={rampa(t, M.uno6 + 0.1, 0.3) * (1 - rampa(t, M.partes - 0.3, 0.3))} tam={44} />
      <Sello x={LCX + 230} y={345} bien={false} txt="3 · 4 = 12" p={rampa(t, M.tres6 - 0.2, 0.3) * (1 - rampa(t, M.partes - 0.3, 0.3))} tam={44} giro={3} />
      {/* 7x = x + 6x: la etiqueta del paso */}
      <Sello x={LCX} y={420} bien txt="vale lo mismo: 4 términos" p={rampa(t, M.vale - 0.2, 0.3) * (1 - rampa(t, M.primeros - 0.3, 0.3))} tam={44} giro={-2} />
      {/* el error */}
      {enError && <Linea t={t} pasos={PASOS_ERR} cx={LCX} cy={LCY - 20} ancho={760} tamMax={92} />}
      {enError && <Linea t={t} pasos={PASOS_DES} cx={LCX} cy={LCY + 130} ancho={760} tamMax={80} />}
      {enError && <Sello x={LCX} y={490} bien={false} txt="se perdió el 2" p={rampa(t, M.perdio - 0.2, 0.3)} tam={44} />}
      {enError && t > M.perdio - 0.3 && <div style={{ position: "absolute", left: LCX - 232, top: 28, width: 78, height: 78, borderRadius: "50%", border: `7px solid ${COL.error}`, transform: `scale(${0.7 + 0.3 * sale(rampa(t, M.perdio - 0.3, 0.4))})`, opacity: rampa(t, M.perdio - 0.3, 0.2) }} />}
      {/* el cierre: la regla en dos chips */}
      <Sello x={LCX - 210} y={470} bien txt="1.º  a · c" p={rampa(t, M.primero14 - 0.1, 0.3) * (1 - rampa(t, FIN - 1.6, 0.4))} tam={44} giro={-2} />
      <Sello x={LCX + 200} y={470} bien txt="al final, comprueba" p={rampa(t, M.comprueba - 0.3, 0.3) * (1 - rampa(t, FIN - 1.6, 0.4))} tam={44} giro={2} />
      {/* comprobado en el piso */}
      <Sello x={LCX} y={450} bien txt="no sobra nada: comprobado" p={rampa(t, M.sobra - 0.2, 0.3) * (1 - rampa(t, M.error - 0.3, 0.3))} tam={44} giro={-1} />
      {/* el problema, antes de los símbolos */}
      <Tex x={LCX} y={LCY} tex={"\\text{¿lados?}"} tam={88} color={COL.tinta2} p={rampa(t, M.piso1 - 0.3, 0.4) * (1 - rampa(t, M.simbolos - 0.3, 0.3))} />
    </Pizarra>
  );
  /* ── medidas en el piso ── */
  const medidas = (<>
    {/* el problema: un rectángulo con lados desconocidos */}
    {t > M.fact - 0.3 && t < M.delante && <div style={{ position: "absolute", left: R0.x - 20, top: R0.y - 20, width: BX + 3 * BU + 40, height: 2 * BX + BU + 40, border: `7px dashed ${TINTA}`, borderRadius: 16,
      opacity: rampa(t, M.fact - 0.3, 0.3) * (1 - rampa(t, M.delante - 0.3, 0.3)), background: "rgba(255,255,255,.18)" }} />}
    <Rotulo x={R0.x + 194} y={R0.y - 70} txt="área → lados" p={rampa(t, M.area - 0.3, 0.3) * (1 - rampa(t, M.delante - 0.3, 0.3))} tam={50} fondo="#FFF0C8" giro={-2} />
    {/* columna izquierda: ancho x */}
    <Medida x={R0.x} y={R0.y - 36} largo={BX} tex={c("fac", "x")} p={rampa(t, M.equis8 - 0.2, 0.4) * (1 - rampa(t, M.por10 - 0.5, 0.3))} />
    <Medida x={R0.x - 40} y={R0.y} largo={2 * BX + BU} vertical tex={`${c("lin", "2x")}+${c("cte", "1")}`} p={rampa(t, M.dos8 - 0.2, 0.4) * (1 - rampa(t, MUD.error - 0.2, 0.3))} tam={62} />
    {/* columna derecha: ancho 3 (y la misma altura) */}
    <Medida x={R0.x + BX + (t < MUD.junta + 0.6 ? GAP : 0)} y={R0.y - 36} largo={3 * BU} tex={c("fac", "3")} p={rampa(t, M.tres9 - 0.2, 0.4) * (1 - rampa(t, M.sale - 0.2, 0.3))} />
    {t > M.mismo - 0.3 && t < M.sale + 0.3 && <div style={{ position: "absolute", left: R0.x - 10, top: R0.y + 2 * BX + BU + 16, width: BX + GAP + 3 * BU + 20, height: 0, borderTop: `7px dashed ${COL.fac}`,
      opacity: rampa(t, M.mismo - 0.3, 0.3) * (1 - rampa(t, M.sale, 0.3)) }} />}
    {/* juntas: ancho x + 3 */}
    <Medida x={R0.x} y={R0.y - 36} largo={BX + 3 * BU} tex={`${c("fac", "x")}+${c("fac", "3")}`} p={rampa(t, M.por10 - 0.2, 0.4) * (1 - rampa(t, MUD.error - 0.2, 0.3)) + rampa(t, MUD.vuelve + 0.6, 0.4) * (1 - rampa(t, FIN - 1.6, 0.3)) * (t > MUD.vuelve ? 1 : 0)} />
    {t > MUD.vuelve && <Medida x={R0.x - 40} y={R0.y} largo={2 * BX + BU} vertical tex={`${c("lin", "2x")}+${c("cte", "1")}`} p={rampa(t, MUD.vuelve + 0.6, 0.4) * (1 - rampa(t, FIN - 1.6, 0.3))} tam={62} />}
    {/* el error: faltan tres cuadritos, sobra un cuadrado */}
    {t > MUD.error + 0.5 && t < MUD.vuelve && [3, 4, 5].map((k) => (
      <div key={k} style={{ position: "absolute", left: ER.x + BX + k * BU, top: ER.y + BX, width: BU, height: BU, border: `5px dashed ${COL.error}`, borderRadius: 8, opacity: rampa(t, M.seis12 - 0.2, 0.3) * (1 - rampa(t, MUD.vuelve - 0.3, 0.3)), background: "rgba(242,139,106,.15)" }} />
    ))}
    <Sello x={560} y={1420} bien={false} txt="sobra un x²" p={rampa(t, M.seis13 - 0.2, 0.3) * (1 - rampa(t, MUD.vuelve - 0.3, 0.3))} tam={44} giro={-3} />
    <Chispas x={R0.x + (BX + 3 * BU) / 2} y={R0.y + BX} t={t} t0={M.sale + 0.6} color={COL.fac} r={260} />
    <Chispas x={R0.x + (BX + 3 * BU) / 2} y={R0.y + BX} t={t} t0={M.sobra} color={COL.bien} r={300} />
  </>);
  const cara = t < M.ninguna ? "tranquila" : t < M.fact ? "triste" : enReto ? "tranquila" : t > M.perdio - 0.2 && t < M.primero14 ? "triste" : t > M.sobra - 0.3 && t < M.error ? "estrellas" : "feliz";
  const empuja = pulso(t, MUD.parte - 0.2, 0.9) + pulso(t, MUD.izq - 0.2, 0.9) + pulso(t, MUD.der - 0.2, 0.9) + pulso(t, MUD.junta - 0.2, 0.8) + pulso(t, MUD.vuelve - 0.2, 0.9);
  return (
    <EscenaV3 cam={cam} mundo="taller" t={t} dx={g.dx} dy={g.dy}>
      {piz}
      <Piso t={t} />
      <Baldosas t={t} />
      {medidas}
      <Actor esp={TEO.esp} x={920} y={1560} t={t} alto={450} semilla={TEO.semilla} cara={cara}
        bd={-85 * empuja - 60 * pulso(t, M.lados2 - 0.3, 1) - 70 * (pulso(t, M.dos1 - 0.3, 0.8) + pulso(t, M.siete1 - 0.3, 0.8) + pulso(t, M.tres1 - 0.3, 0.8))} bi={-50 * pulso(t, M.sobra - 0.3, 1.2)} ladeo={-6 * pulso(t, M.lados2 - 0.4, 1.4) + 5 * pulso(t, M.perdio - 0.3, 1.2)}
        salto={90 * pulso(t, M.sobra - 0.1, 0.55) + 40 * pulso(t, M.sale + 0.6, 0.4)} aplasta={0.12 * pulso(t, M.sobra - 0.3, 0.2)} espejo />
    </EscenaV3>
  );
}

const pinta = (p, t) => <Uno t={t} />;

const [SFX, fx] = hazSfx();
LANDS.forEach((tt, n) => fx(tt, n < 2 ? "el-bloque-cae" : n < 9 ? "el-madera-cae" : "toc", n < 2 ? 0.32 : 0.16));
fx(M.ninguna - 0.2, "el-hueco", 0.22);
fx(M.simbolos - 0.2, "el-whoosh", 0.28); [M.dos2, M.siete2, M.tres2].forEach((m) => fx(m - 0.1, "pop-suave", 0.26));
fx(M.fact - 0.2, "el-marcador", 0.24);
[0, 1, 2].forEach((k) => fx(M.delante - 0.3 + k * 0.15, "pop-suave", 0.22));
fx(M.a4 - 0.2, "tiza", 0.25); fx(M.dos4 - 0.2, "tiza", 0.25); fx(M.seis4 - 0.2, "el-correcto", 0.28);
fx(M.multip5 - 0.2, "el-marcador", 0.24);
sfxReto(fx, RETO.t0);
fx(M.tres6 - 0.2, "el-hueco", 0.22);
fx(MUD.parte, "el-whoosh", 0.28); fx(MUD.parte + 0.75, "el-encaje", 0.26);
fx(MUD.izq + 0.8, "el-bloque-cae", 0.26); fx(MUD.izq + 1.0, "el-encaje", 0.24);
fx(MUD.der + 0.8, "el-madera-cae", 0.24); fx(MUD.der + 1.1, "el-encaje", 0.24);
fx(M.mismo - 0.2, "ding", 0.3);
fx(MUD.junta, "desliza", 0.3); fx(MUD.junta + 0.62, "el-encaje", 0.32);
fx(M.sobra - 0.2, "el-correcto", 0.3); fx(M.sobra, "el-logro", 0.34);
fx(MUD.error, "el-whoosh", 0.26); fx(MUD.error + 0.9, "el-madera-cae", 0.22);
fx(M.perdio - 0.3, "bocina-grave", 0.22);
fx(MUD.vuelve, "el-whoosh", 0.26); fx(MUD.vuelve + 0.8, "el-encaje", 0.26);
fx(M.ahora - 0.1, "ding-doble", 0.26);
fx(MUD.sube, "el-whoosh", 0.3);

const CLAVE = /^(factorizar|área,?|lados\.?|a|c[:;]?|factor|común|paréntesis!?|comprueba\.?|perdió)[.,:;?…!¡»]*$/i;
export const DURACION = FIN;
export const RETO_SILENCIO = [RETO.t0 - 0.2, RETO.t0 + RETO_S];
export const PC07F = marcoLG({ T, planos: PLANOS, pinta, sfx: SFX, clave: CLAVE, audio: "audio/pc07f-metodo-ac.mp3", golpes: GOLPES, reto: RETO, musica: "musica" });
