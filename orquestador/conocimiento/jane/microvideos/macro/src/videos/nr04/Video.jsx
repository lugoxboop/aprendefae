/*
 * Precálculo · números reales · N4 «Jerarquía de las operaciones» (ejemplo resuelto corto).
 * Formato: EJEMPLO RESUELTO ANIMADO (técnica). Gancho: la misma cuenta da 21 a Teo y 27 a Lía →
 *   20 − 12 ÷ 3 · 2 + 3² → el orden (paréntesis → potencias → × y ÷ → + y −) → 3² = 9 →
 *   reto «¿primero el por, o de izquierda a derecha?» → 12 ÷ 3 = 4, 4 · 2 = 8 → 20 − 8 = 12, 12 + 9 = 21
 *   → el camino de Lía (3 · 2 primero: 12 ÷ 6 = 2 → 27, en coral) → la señal: mismo rango, gana la izquierda
 *   → te toca (práctica de Gen «Calcula sin calculadora»).
 * Números que no engañan: el atajo falso (× antes que ÷) da 27 y sumar antes que restar da 3; solo el orden
 *   correcto da 21. Errores del plan: E-N5 (12 ÷ 3 · 2 = 2) y «8 − 3 + 2» (de izquierda a derecha).
 * Plan: temas/precalculo/numeros-reales/plan.md §2 N4 y §6: la operación que toca se ENMARCA y se mueve a su
 *   resultado (posición y movimiento, no color). Números en tinta; coral solo el error.
 * Fuente: sílabo FIGO201I (prof. Daniel Arbeláez), sesión 2; Stewart, Redlin y Watson, Precálculo 6.ª, §1.1.
 */
import { TINTA } from "../../comun/base.jsx";
import { crearTiempo } from "../../comun/tiempo.js";
import { hazSfx, mover } from "../../comun/Video.jsx";
import { EscenaV3, Rotulo, sfxReto, RETO_S } from "../../comun/v3.jsx";
import { Actor } from "../lg/piezas.jsx";
import { marcoLG, golpe } from "../lg/marco.jsx";
import { Chispas, rampa, pulso, lerp } from "../gpf/piezas.jsx";
import { Linea, Tex, Pizarra, Sello, COL, tamDe } from "../pc/mate.jsx";
import G from "../pc/geometria.json";
import DATOS from "./tiempos.json";

/* reto después de la escena 5 → su pausa va en extra[5] */
const T = crearTiempo(DATOS, { extra: [0.2, 0.3, 0.3, 0.3, 0.3, RETO_S + 0.5, 0.3, 0.3, 0.35, 0.3], cola: 1.9 });
const { E, W } = T;
const M = {
  cuenta: W(1, "cuenta,"), teo1: W(1, "Teo"), veintiuno1: W(1, "veintiuno"), lia1: W(1, "Lía,"), veintisiete1: W(1, "veintisiete."), solo1: W(1, "Solo"),
  veinte2: W(2, "Veinte,"), cuadrado2: W(2, "cuadrado."),
  orden: W(3, "orden:"), parentesis3: W(3, "paréntesis,"), potencias3: W(3, "potencias,"), multiplicar3: W(3, "multiplicar"), sumar3: W(3, "sumar"),
  parentesis4: W(4, "Paréntesis"), potencia4: W(4, "Potencia"), nueve4: W(4, "nueve."),
  ahora5: W(5, "Ahora,"), primero5: W(5, "¿Primero"), izq5: W(5, "izquierda"),
  izq6: W(6, "izquierda"), rango6: W(6, "rango."), doce6: W(6, "Doce"), cuatro6: W(6, "cuatro."), cuatroB6: W(6, "Cuatro"), ocho6: W(6, "ocho."),
  queda7: W(7, "Queda"), igual7: W(7, "Igual,"), doce7: W(7, "doce,"), veintiuno7: W(7, "veintiuno."),
  teo8: W(8, "Teo"), lia8: W(8, "Lía"), seis8: W(8, "seis"), veintisiete8: W(8, "veintisiete."),
  senal: W(9, "señal:"), rango9: W(9, "rango,"), izq9: W(9, "izquierda."),
  ahora10: W(10, "Ahora"), calcula: W(10, "calcula"),
};
const RETO = { t0: E(5) + 0.15, a: "Primero ×", b: "Izquierda → derecha", gana: "b", y: 640, pregunta: "¿Qué va primero?" };
const FIN = T.DURACION_S;
const VUELTA = FIN - 1.6;   // todo vuelve al cuadro del gancho (bucle)

const GOLPES = [{ t: M.veintisiete1, f: 0.5 }, { t: M.parentesis3, f: 0.35 }, { t: M.potencias3, f: 0.35 }, { t: M.multiplicar3, f: 0.35 }, { t: M.sumar3, f: 0.35 },
  { t: M.nueve4 - 0.1, f: 0.45 }, { t: RETO.t0 + RETO_S, f: 0.6 }, { t: M.cuatro6, f: 0.45 }, { t: M.ocho6, f: 0.45 }, { t: M.veintiuno7, f: 0.8 },
  { t: M.seis8, f: 0.5 }, { t: M.izq9, f: 0.45 }, { t: VUELTA + 0.9, f: 0.4 }];
const im = golpe(GOLPES);

/* ── La pizarra y la línea que se resuelve ── */
const PIZ = { x: 50, y: 96, w: 980, h: 600 };
const LCX = 490, LCY = 200, ANCHO = 880, TAMMAX = 96;
const PASOS = [
  { t0: M.veinte2 - 0.25, est: "nr4a", dur: 1.4 },
  { t0: M.nueve4 - 0.5, est: "nr4b", dur: 1.0 },
  { t0: M.cuatro6 - 0.35, est: "nr4c", dur: 1.0, hacia: { d: "q4", c: "q4" } },
  { t0: M.ocho6 - 0.35, est: "nr4d", dur: 1.0, hacia: { x: "r8", e: "r8" } },
  { t0: M.doce7 - 0.35, est: "nr4e", dur: 1.0, hacia: { m1: "v12", r8: "v12" } },
  { t0: M.veintiuno7 - 0.35, est: "nr4f", dur: 1.1, hacia: { s: "w21", n9: "w21" } },
];
/* el marco de «la operación que toca»: va de la ficha k1 hasta el comienzo de la ficha siguiente a k2 */
function caja(est, k1, k2) {
  const g = G.estados[est], tam = tamDe(est, ANCHO, TAMMAX), s = tam / G.tam;
  const ks = Object.keys(g.f), i2 = ks.indexOf(k2);
  const x0 = g.f[k1].x, x1 = i2 + 1 < ks.length ? g.f[ks[i2 + 1]].x : g.W;
  return { x: LCX - (g.W * s) / 2 + x0 * s - 14, y: LCY - (g.H * s) / 2 - 8, w: (x1 - x0) * s + 28, h: g.H * s + 16 };
}
const MARCOS = [
  { a: M.potencia4 - 0.2, b: M.nueve4 - 0.5, ...caja("nr4a", "p", "p") },
  { a: M.ahora5 - 0.1, b: M.izq6 - 0.2, ...caja("nr4b", "b", "e"), pregunta: true },
  { a: M.doce6 - 0.3, b: M.cuatro6 - 0.35, ...caja("nr4b", "b", "c") },
  { a: M.cuatroB6 - 0.3, b: M.ocho6 - 0.35, ...caja("nr4c", "q4", "e") },
  { a: M.queda7 + 0.2, b: M.doce7 - 0.35, ...caja("nr4d", "a", "r8") },
  { a: M.doce7 + 0.5, b: M.veintiuno7 - 0.35, ...caja("nr4e", "v12", "n9") },
];
function Marco({ t }) {
  const m = MARCOS.find((k) => t > k.a - 0.05 && t < k.b + 0.25);
  if (!m) return null;
  const p = rampa(t, m.a, 0.25) * (1 - rampa(t, m.b, 0.2));
  const late = 1 + 0.03 * Math.sin(t * 9);
  return <div style={{ position: "absolute", left: m.x, top: m.y, width: m.w, height: m.h, border: `7px solid ${m.pregunta ? "#FFF0C8" : COL.tinta}`, borderRadius: 18, opacity: p,
    transform: `scale(${lerp(1.25, 1, Math.min(1, p)) * late})`, boxShadow: `0 0 26px rgba(244,245,247,${0.35 * p})`, borderStyle: m.pregunta ? "dashed" : "solid" }} />;
}

/* ── La escalera del orden (objeto del mundo, no tarjeta): 4 bloques que caen con peso ── */
const ESC = [
  { k: "par", txt: "( )", t: () => M.parentesis3, col: "#E9DCC4" },
  { k: "pot", txt: "x²  √", t: () => M.potencias3, col: "#D9CBF5" },
  { k: "md", txt: "×  ÷", t: () => M.multiplicar3, col: "#BFE6EE" },
  { k: "sr", txt: "+  −", t: () => M.sumar3, col: "#F7E2A8" },
];
const EX = 540, EY = 790, EW = 330, EH = 96;
function Escalera({ t }) {
  const fuera = rampa(t, M.ahora10 - 0.3, 0.4);
  if (t < M.orden - 0.3 || fuera >= 1) return null;
  return (<>
    {ESC.map((b, i) => {
      const t0 = b.t() - 0.25;
      const p = rampa(t, t0, 0.45);
      if (p <= 0) return null;
      const caeY = lerp(-700, 0, Math.min(1, p * p));
      const toque = pulso(t, t0 + 0.4, 0.35);
      const sq = 0.14 * toque;
      const y = EY + i * (EH + 18) + caeY;
      const activo = (b.k === "pot" && t > M.potencia4 - 0.2 && t < M.nueve4 + 0.3) || (b.k === "md" && t > M.ahora5 - 0.2 && t < M.ocho6 + 0.3)
        || (b.k === "sr" && t > M.queda7 && t < M.veintiuno7 + 0.3) || (b.k === "par" && t > M.parentesis4 - 0.2 && t < M.potencia4 - 0.2)
        || ((b.k === "md" || b.k === "sr") && t > M.rango9 - 0.4 && t < M.ahora10);
      const vacio = b.k === "par" && t > M.parentesis4 - 0.2 && t < M.potencia4;
      const x = EX + (activo ? 26 * Math.sin(Math.PI * Math.min(1, rampa(t, t0, 1))) * 0 : 0);
      return (<div key={b.k}>
        <div style={{ position: "absolute", left: x - EW / 2 + 12, top: EY + i * (EH + 18) + EH + 4, width: EW - 24, height: 16, borderRadius: "50%", background: "rgba(30,18,10,.28)",
          filter: "blur(5px)", opacity: Math.min(1, p) * (1 - fuera) * lerp(0.3, 1, Math.min(1, p * p)) }} />
        <div style={{ position: "absolute", left: x - EW / 2, top: y, width: EW, height: EH, borderRadius: 18, background: b.col, border: `6px solid ${TINTA}`,
          transform: `scale(${1 + sq}, ${1 - sq}) translateX(${activo ? 40 : 0}px)`, transformOrigin: "50% 100%", opacity: (1 - fuera) * (vacio ? 0.55 : 1),
          boxShadow: `inset 6px 6px 0 rgba(255,255,255,.45), inset -6px -6px 0 rgba(0,0,0,.12), 0 10px 0 rgba(30,18,10,.3)${activo ? ", 0 0 34px #FFF4C8" : ""}`,
          display: "flex", alignItems: "center", justifyContent: "center", fontFamily: "Sora", fontWeight: 800, fontSize: 56, color: TINTA }}>
          <span style={{ position: "absolute", left: 18, fontSize: 34, opacity: 0.6 }}>{i + 1}</span>{b.txt}
        </div>
      </div>);
    })}
    {/* × y ÷ (y + y −) del mismo rango: una flecha de izquierda a derecha cruza su bloque */}
    {[["md", M.izq6 - 0.2, M.rango6 + 0.8], ["sr", M.igual7 - 0.2, M.igual7 + 1.4], ["md", M.izq9 - 0.6, M.ahora10]].map(([k, a, b2], n) => {
      const i = ESC.findIndex((e) => e.k === k), p = rampa(t, a, 0.5) * (1 - rampa(t, b2, 0.3));
      if (p <= 0) return null;
      return <div key={n} style={{ position: "absolute", left: EX - EW / 2 + 40, top: EY + i * (EH + 18) + EH - 6, height: 10, width: (EW - 40) * Math.min(1, rampa(t, a, 0.5)), background: TINTA, borderRadius: 6, opacity: p }}>
        <div style={{ position: "absolute", right: -18, top: -13, borderLeft: `26px solid ${TINTA}`, borderTop: "18px solid transparent", borderBottom: "18px solid transparent" }} />
      </div>;
    })}
  </>);
}

/* tarjeta de resultado que cada mascota sostiene */
function Tarjeta({ x, y, txt, p, bien, mal, giro = 0 }) {
  if (p <= 0) return null;
  const col = bien ? COL.bien : mal ? COL.error : "#FFF6E0";
  return <Rotulo x={x} y={y} txt={txt} p={p} tam={74} fondo={col} giro={giro} />;
}

function Uno({ t }) {
  const g = im(t);
  const cam = mover(t, { s: 1.05, x: 540, y: 1000 }, [
    { a: M.veinte2 - 0.4, b: M.veinte2 + 0.5, s: 1.0, x: 540, y: 900 },
    { a: M.orden - 0.3, b: M.orden + 0.6, s: 1.0, x: 540, y: 980 },
    { a: M.parentesis4 - 0.3, b: M.parentesis4 + 0.5, s: 1.06, x: 540, y: 820 },
    { a: M.teo8 - 0.3, b: M.teo8 + 0.6, s: 1.0, x: 540, y: 960 },
    { a: M.senal - 0.3, b: M.senal + 0.5, s: 1.04, x: 540, y: 1000 },
    { a: VUELTA - 0.2, b: VUELTA + 0.6, s: 1.05, x: 540, y: 1000 },
  ]);
  const final = rampa(t, VUELTA, 0.5);
  const gancho = (1 - rampa(t, M.veinte2 - 0.5, 0.3)) + rampa(t, VUELTA + 0.3, 0.4);
  const enLia = t > M.lia8 - 0.3 && t < M.senal - 0.2;
  const resuelto = t > M.veintiuno7 - 0.3;
  const verLinea = (1 - final) * (enLia ? 0.3 : 1) * (t > M.senal - 0.3 ? 0 : 1);

  const piz = (
    <Pizarra x={PIZ.x} y={PIZ.y} w={PIZ.w} h={PIZ.h} marco={enLia ? COL.error : undefined}>
      <Tex x={LCX} y={LCY + 20} tex={"\\text{¿21 o 27?}"} tam={110} color={COL.tinta2} p={Math.min(1, gancho)} />
      <Marco t={t} />
      <Linea t={t} pasos={PASOS} cx={LCX} cy={LCY} ancho={ANCHO} tamMax={TAMMAX} op={verLinea}
        brillo={(k, tt) => (k === "w21" ? pulso(tt, M.veintiuno7, 1.4) + 0.5 * pulso(tt, M.teo8, 1.2) : k === "n9" ? pulso(tt, M.nueve4 - 0.2, 0.9) : 0)} />
      {/* la cuenta completa, pequeña, para no perderla cuando la línea ya se resolvió */}
      <Tex x={LCX} y={360} tex={"20-12\\div 3\\cdot 2+3^2"} tam={52} color={COL.tinta2} p={rampa(t, M.doce7, 0.4) * (1 - rampa(t, M.lia8 - 0.4, 0.3))} />
      {/* el camino de Lía */}
      <Tex x={LCX} y={330} tex={`20-12\\div\\textcolor{${COL.error}}{(3\\cdot 2)}+9`} tam={66} p={rampa(t, M.lia8 - 0.1, 0.35) * (1 - rampa(t, M.senal - 0.3, 0.3))} />
      <Tex x={LCX} y={440} tex={`20-\\textcolor{${COL.error}}{2}+9=\\textcolor{${COL.error}}{27}`} tam={66} p={rampa(t, M.seis8, 0.35) * (1 - rampa(t, M.senal - 0.3, 0.3))} />
      <Sello x={LCX} y={540} bien={false} txt="el × no va antes que el ÷" p={rampa(t, M.veintisiete8 - 0.2, 0.3) * (1 - rampa(t, M.senal - 0.3, 0.3))} tam={36} giro={3} />
      {/* la señal */}
      <Tex x={LCX} y={340} tex={"\\overrightarrow{\\;12\\div 3\\cdot 2\\;}"} tam={84} p={rampa(t, M.senal, 0.35) * (1 - rampa(t, M.ahora10 - 0.3, 0.3))} />
      <Sello x={LCX} y={470} bien txt="mismo rango: gana la izquierda" p={rampa(t, M.izq9 - 0.3, 0.3) * (1 - rampa(t, M.ahora10 - 0.3, 0.3))} tam={40} giro={-2} />
      {/* te toca */}
      <Tex x={LCX} y={LCY + 20} tex={"30-6\\div 2\\cdot 3+2^2=\\;?"} tam={64} p={rampa(t, M.calcula - 0.3, 0.4) * (1 - rampa(t, VUELTA, 0.25))} />
      <Sello x={LCX} y={400} bien txt="te toca" p={rampa(t, M.ahora10 - 0.1, 0.3) * (1 - final)} tam={46} giro={-2} />
    </Pizarra>
  );

  /* tarjetas: en el gancho (y en el bucle) y en el desenlace */
  const tarjetas = Math.min(1, rampa(t, M.veintiuno1 - 0.2, 0.3) * (1 - rampa(t, M.orden - 0.2, 0.3)) + rampa(t, M.teo8 - 0.3, 0.3) * (1 - rampa(t, M.senal - 0.2, 0.3)) + final);
  const tarjLia = Math.min(1, rampa(t, M.veintisiete1 - 0.2, 0.3) * (1 - rampa(t, M.orden - 0.2, 0.3)) + rampa(t, M.teo8 - 0.3, 0.3) * (1 - rampa(t, M.senal - 0.2, 0.3)) + final);
  const juzga = t > M.teo8 - 0.3 && t < M.senal;
  const caraTeo = t < M.solo1 ? "tranquila" : juzga ? "estrellas" : resuelto && t < M.teo8 ? "feliz" : t > M.ahora10 ? "feliz" : "tranquila";
  const caraLia = t < M.solo1 ? "tranquila" : juzga ? "triste" : t > M.senal + 0.5 ? "feliz" : "tranquila";
  const levantaTeo = pulso(t, M.veintiuno1 - 0.3, 1.2) + pulso(t, M.teo8 - 0.3, 1.4);
  const levantaLia = pulso(t, M.veintisiete1 - 0.3, 1.2);
  return (
    <EscenaV3 cam={cam} mundo="despacho" t={t} dx={g.dx} dy={g.dy}>
      <Escalera t={t} />
      {piz}
      <Tarjeta x={200} y={1080 - 40 * levantaTeo} txt="21" p={tarjetas} bien={juzga} giro={-4} />
      <Tarjeta x={880} y={1080 - 40 * levantaLia} txt="27" p={tarjLia} mal={juzga} giro={4} />
      <Chispas x={200} y={1080} t={t} t0={M.teo8} color={COL.bien} r={180} />
      <Chispas x={LCX + 50} y={LCY + 100} t={t} t0={M.veintiuno7} color="#FFF4C8" r={240} />
      <Actor esp="zorro-gorra" x={200} y={1560} t={t} alto={460} semilla={3} cara={caraTeo}
        bi={-90 * levantaTeo} bd={-40 * pulso(t, M.ahora10 - 0.2, 1.2)} ladeo={-6 * pulso(t, M.primero5, 1.4) + 5 * pulso(t, M.cuenta, 1.2)}
        salto={70 * pulso(t, M.teo8 - 0.1, 0.5) + 30 * pulso(t, M.veintiuno7, 0.45)} aplasta={0.12 * pulso(t, M.teo8 - 0.3, 0.2)} />
      <Actor esp="conejo" x={880} y={1560} t={t} alto={460} semilla={7} cara={caraLia}
        bd={-90 * levantaLia} bi={-40 * pulso(t, M.izq9 - 0.3, 1.2)} ladeo={6 * pulso(t, M.seis8 - 0.3, 1.6) - 5 * pulso(t, M.primero5, 1.4)}
        salto={40 * pulso(t, M.veintisiete1 - 0.1, 0.45)} espejo />
    </EscenaV3>
  );
}

const pinta = (p, t) => <Uno t={t} />;

const [SFX, fx] = hazSfx();
fx(0.05, "pop-suave", 0.22);
fx(M.veintiuno1 - 0.2, "el-papel", 0.24); fx(M.veintisiete1 - 0.2, "el-papel", 0.24); fx(M.solo1, "bocina-grave", 0.16);
fx(M.veinte2 - 0.2, "tiza-larga", 0.22);
[M.parentesis3, M.potencias3, M.multiplicar3, M.sumar3].forEach((x) => { fx(x - 0.25, "whoosh", 0.18); fx(x + 0.12, "el-madera-cae", 0.3); });
fx(M.parentesis4 - 0.2, "el-hueco", 0.18);
fx(M.potencia4 - 0.2, "pop-suave", 0.22); fx(M.nueve4 - 0.4, "el-whoosh", 0.24); fx(M.nueve4 + 0.3, "el-encaje", 0.26);
sfxReto(fx, RETO.t0);
fx(M.izq6 - 0.2, "desliza", 0.22);
fx(M.cuatro6 - 0.3, "el-whoosh", 0.22); fx(M.cuatro6 + 0.4, "el-encaje", 0.26);
fx(M.ocho6 - 0.3, "el-whoosh", 0.22); fx(M.ocho6 + 0.4, "el-encaje", 0.26);
fx(M.igual7 - 0.2, "desliza", 0.2);
fx(M.doce7 - 0.3, "el-whoosh", 0.22); fx(M.doce7 + 0.4, "el-encaje", 0.26);
fx(M.veintiuno7 - 0.3, "el-whoosh", 0.22); fx(M.veintiuno7 + 0.5, "el-correcto", 0.3);
fx(M.teo8 - 0.1, "ding", 0.26); fx(M.lia8 - 0.1, "el-marcador", 0.2); fx(M.seis8, "bocina-grave", 0.2); fx(M.veintisiete8 - 0.2, "el-hueco", 0.18);
fx(M.senal - 0.1, "pop-suave", 0.22); fx(M.izq9 - 0.3, "el-sube", 0.22);
fx(M.ahora10 - 0.1, "ding-doble", 0.26); fx(M.calcula - 0.3, "tiza", 0.22);
fx(VUELTA, "el-whoosh", 0.24); fx(VUELTA + 0.6, "el-papel", 0.22); fx(VUELTA + 0.9, "pop-suave", 0.22);

const CLAVE = /^(orden|rango|izquierda|derecha|paréntesis|potencias?|veintiuno|veintisiete)[.,:;?…!¡»]*$/i;
export const DURACION = FIN;
export const RETO_SILENCIO = [RETO.t0 - 0.2, RETO.t0 + RETO_S];
export const NR04 = marcoLG({ T, planos: [{ tipo: "uno", desde: 0 }], pinta, sfx: SFX, clave: CLAVE, audio: "audio/nr04-jerarquia.mp3", golpes: GOLPES, reto: RETO, musica: "musica" });
