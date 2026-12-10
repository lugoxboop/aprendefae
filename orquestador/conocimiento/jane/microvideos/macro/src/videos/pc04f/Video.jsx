/*
 * Precálculo · factorización · F4 «Diferencia de cuadrados»: x² − 9 = (x + 3)(x − 3).
 * Formato: «FELICIDADES, HAS CREADO X» (concepto, con su prueba geométrica). A un cuadrado x × x se le quita
 *   una esquina 3 × 3 → queda una ele (x² − 9) → se corta la franja de la derecha → ¿tal cual o girada? (reto)
 *   → girada encaja encima → rectángulo (x + 3) × (x − 3) → «Felicidades: has creado la diferencia de
 *   cuadrados» → error E-d: x² + 9 no se parte → actividad (4x² − 25, la misma de Noether).
 * Mismo ejemplo que el Aprender de Noether (src/precalculo/factorizacion/F4DiferenciaCuadrados.jsx).
 * Fidelidad: el dibujo pide x > 3 (son longitudes); la igualdad vale para todo x, y el error se comprueba
 *   multiplicando (sin dibujar áreas negativas, plan §1).
 * Colores por papel (temas/sistema-visual.md §4): x² violeta, x cian, constantes ámbar; coral solo error.
 * Fuente: sílabo FIGO201I (Precálculo, prof. Daniel Arbeláez), factorización; Stewart, Redlin y Watson §1.3.
 */
import { TINTA } from "../../comun/base.jsx";
import { crearTiempo } from "../../comun/tiempo.js";
import { hazSfx, mover } from "../../comun/Video.jsx";
import { EscenaV3, Rotulo, sfxReto, RETO_S } from "../../comun/v3.jsx";
import { Actor } from "../lg/piezas.jsx";
import { marcoLG, golpe } from "../lg/marco.jsx";
import { Chispas, Logro, rampa, pulso, lerp } from "../gpf/piezas.jsx";
import { Linea, Tex, Pizarra, trayecto, Medida, Sello, COL, c } from "../pc/mate.jsx";
import DATOS from "./tiempos.json";

/* reto después de la escena 4 → su pausa va en extra[4] */
const T = crearTiempo(DATOS, { extra: [0.2, 0.3, 0.3, 0.3, RETO_S + 0.5, 0.3, 0.3, 0.3, 0.35, 0.3], cola: 1.8 });
const { E, W } = T;
const M = {
  cuadrado1: W(1, "cuadrado"), arrancan: W(1, "arrancan"), esquina1: W(1, "esquina."), rectangulo1: W(1, "rectángulo?"),
  baldosa2: W(2, "baldosa"), equis2a: W(2, "equis"), equis2b: W(2, "equis", 0.5, 1), quita: W(2, "quita"), tres2: W(2, "tres"),
  queda: W(3, "Queda"), ele: W(3, "ele:"), equis3: W(3, "equis"), menos3: W(3, "menos"), nueve3: W(3, "nueve."),
  corta: W(4, "Corta"), derecha4: W(4, "derecha."), encima4: W(4, "encima"), giras4: W(4, "giras?"),
  giras5: W(5, "giras:"), mismo5: W(5, "mismo"), pedazo: W(5, "pedazo,"), encaja: W(5, "encaja."),
  mides: W(6, "Mides"), alto: W(6, "alto,"), ancho: W(6, "ancho."),
  equis7: W(7, "Equis"), es7: W(7, "es"), por7: W(7, "por"),
  felic: W(8, "Felicidades:"), diferencia8: W(8, "diferencia"), cuadrado8: W(8, "Cuadrado"), suma8: W(8, "suma"), por8: W(8, "por"), lados8: W(8, "lados."),
  ojo: W(9, "Ojo"), mas9: W(9, "más"), da9: W(9, "da"), nueve9: W(9, "nueve,", 0.5, 1), no9: W(9, "no"),
  suma10: W(10, "suma"), parte: W(10, "parte"), ahora10: W(10, "Ahora"), cuatro: W(10, "cuatro"), veinticinco: W(10, "veinticinco."),
};
const RETO = { t0: E(4) + 0.15, a: "Tal cual", b: "La giras", gana: "b", y: 620, pregunta: "¿Cómo va la franja?" };
const FIN = T.DURACION_S;
const VUELTA = FIN - 1.7;   // las piezas vuelven al cuadrado del primer cuadro (bucle)

/* ── Geometría (px del cuadro): x = 420, 3 = 150, x − 3 = 270 ── */
const X = 420, B = 150, XM = X - B;
const S0 = { x: 130, y: 900 };
const P_POS = { x: S0.x, y: S0.y, g: 0 };                          // pedazo izquierdo: (x − 3) × x
const Q_POS = { x: S0.x + XM, y: S0.y + B, g: 0 };                 // franja derecha: 3 × (x − 3)
const Q_SUELTA = { x: S0.x + XM + 40, y: S0.y + B, g: 0 };
/* girada 90° sobre su centro, encima del pedazo izquierdo: su caja girada ocupa (S0.x, S0.y − 150, 270 × 150) */
const Q_ENCIMA = { x: S0.x + (XM - B) / 2, y: S0.y - B - (XM - B) / 2, g: 90 };
const C_POS = { x: S0.x + XM, y: S0.y, g: 0 };                     // la esquina 3 × 3
const C_FUERA = { x: 860, y: -260, g: 40 };

const CLAVES_Q = [
  { a: M.corta + 0.3, b: M.corta + 0.8, ...Q_SUELTA, arco: 30 },
  { a: M.giras5 - 0.1, b: M.giras5 + 0.9, ...Q_ENCIMA, arco: 160 },
  { a: VUELTA, b: VUELTA + 0.8, ...Q_POS, arco: 120 },
];
const CLAVES_C = [
  { a: M.quita - 0.1, b: M.quita + 0.7, ...C_FUERA, arco: 220 },
  { a: VUELTA + 0.4, b: VUELTA + 1.1, ...C_POS, arco: 0 },
];

const GOLPES = [{ t: M.arrancan, f: 0.7 }, { t: M.quita + 0.1, f: 0.4 }, { t: M.corta + 0.4, f: 0.45 }, { t: RETO.t0 + RETO_S, f: 0.6 },
  { t: M.giras5 + 0.9, f: 0.7 }, { t: M.encaja, f: 0.4 }, { t: M.es7 + 0.8, f: 0.45 }, { t: M.felic, f: 0.8 }, { t: M.no9, f: 0.55 }, { t: VUELTA + 1.1, f: 0.4 }];
const im = golpe(GOLPES);
const TEO = { esp: "zorro-gorra", semilla: 3 };

/* pieza de baldosa con volumen, de cualquier medida (mismo estilo que las baldosas de mate.jsx) */
function Pieza({ x, y, w, h, giro = 0, alza = 0, color = COL.cuad, brillo = 0, borde = TINTA, op = 1, tiembla = 0 }) {
  if (op <= 0) return null;
  return (<>
    <div style={{ position: "absolute", left: x + 10 + alza * 0.25, top: y + 14 + alza * 0.5, width: w, height: h, borderRadius: 10, background: `rgba(30,18,10,${0.3 * op * (1 - Math.min(0.6, alza / 300))})`,
      filter: `blur(${4 + alza / 20}px)`, transform: `rotate(${giro}deg)` }} />
    <div style={{ position: "absolute", left: x + tiembla, top: y - alza, width: w, height: h, opacity: op, transform: `rotate(${giro}deg)`, borderRadius: 10,
      background: `linear-gradient(145deg, ${color} 0%, ${color} 62%, rgba(0,0,0,.18) 100%), ${color}`, border: `5px solid ${borde}`,
      boxShadow: `inset 6px 6px 0 rgba(255,255,255,.35), inset -6px -6px 0 rgba(0,0,0,.18)${brillo ? `, 0 0 ${30 * brillo}px ${color}` : ""}` }} />
  </>);
}

/* ── La pizarra ── */
const PIZ = { x: 50, y: 96, w: 980, h: 570 };
const LCX = 490, LCY = 230;
const PASOS = [
  { t0: M.equis3 - 0.2, est: "f4dif", dur: 1.0 },
  { t0: M.es7 - 0.05, est: "f4fac", dur: 1.3 },
];
const brilloLinea = (k, t) => {
  if (k === "A") return pulso(t, M.equis3, 1.0);
  if (k === "B") return pulso(t, M.nueve3 - 0.1, 1.0);
  if (["x1", "o1", "t1"].includes(k)) return pulso(t, M.es7 + 0.4, 1.0) + pulso(t, M.suma8 - 0.2, 1.0);
  if (["x2", "m", "t2"].includes(k)) return pulso(t, M.por7, 1.0) + pulso(t, M.por8 + 0.2, 1.0);
  return 0;
};

function Piso() {
  return (
    <div style={{ position: "absolute", left: 30, top: 700, width: 760, height: 760, borderRadius: 26, background: "#D8D2C6", border: `7px solid ${TINTA}`,
      boxShadow: "inset 0 0 0 10px #CFC8BA, 14px 18px 0 rgba(30,18,10,.25)", backgroundImage: "linear-gradient(rgba(42,30,23,.07) 2px, transparent 2px), linear-gradient(90deg, rgba(42,30,23,.07) 2px, transparent 2px)", backgroundSize: "50px 50px" }} />
  );
}

function Uno({ t }) {
  const g = im(t);
  const cam = mover(t, { s: 1.0, x: 540, y: 960 }, [
    { a: M.baldosa2 - 0.3, b: M.baldosa2 + 0.6, s: 1.04, x: 520, y: 1020 },
    { a: M.equis3 - 0.3, b: M.equis3 + 0.5, s: 1.0, x: 540, y: 950 },
    { a: M.giras5 - 0.3, b: M.giras5 + 0.6, s: 1.05, x: 500, y: 1000 },
    { a: M.equis7 - 0.3, b: M.equis7 + 0.4, s: 1.0, x: 540, y: 950 },
    { a: VUELTA - 0.2, b: VUELTA + 0.6, s: 1.0, x: 540, y: 960 },
  ]);
  const enReto = t > RETO.t0 - 0.9 && t < RETO.t0 + RETO_S + 2.6;
  const enError = t > M.ojo - 0.2 && t < M.ahora10 - 0.2;
  const final = rampa(t, VUELTA, 0.5);
  const enLogro = t > M.felic - 0.1 && t < M.cuadrado8 - 0.2;
  const cortado = t > M.corta + 0.3 && t < VUELTA + 0.8;

  const piz = (
    <Pizarra x={PIZ.x} y={PIZ.y} w={PIZ.w} h={PIZ.h} p={1} marco={enError ? COL.error : undefined}>
      {/* el gancho (y el último cuadro) */}
      <Tex x={LCX} y={LCY} tex={"\\text{¿rectángulo?}"} tam={84} color={COL.tinta2} p={Math.min(1, (1 - rampa(t, M.equis3 - 0.5, 0.3)) + final)} />
      <Linea t={t} pasos={PASOS} cx={LCX} cy={LCY} ancho={860} tamMax={104} brillo={brilloLinea} op={(1 - final) * (enLogro ? 0.2 : 1) * (enError || t > M.ahora10 - 0.2 ? 0 : 1)} />
      <Rotulo x={LCX} y={400} txt="la ele: x² − 9" p={rampa(t, M.ele - 0.2, 0.3) * (1 - rampa(t, M.corta - 0.2, 0.3))} tam={44} fondo="#FFF0C8" giro={-2} />
      {/* la regla general */}
      <Tex x={LCX} y={420} tex={`${c("lin", "a")}^2-${c("cte", "b")}^2=(${c("lin", "a")}+${c("cte", "b")})(${c("lin", "a")}-${c("cte", "b")})`} tam={66}
        p={rampa(t, M.cuadrado8 - 0.2, 0.4) * (1 - rampa(t, M.ojo - 0.3, 0.3))} />
      <Rotulo x={LCX + 50} y={510} txt="suma" p={rampa(t, M.suma8 - 0.2, 0.3) * (1 - rampa(t, M.ojo - 0.3, 0.3))} tam={36} fondo="#FFF0C8" giro={-3} />
      <Rotulo x={LCX + 290} y={510} txt="diferencia" p={rampa(t, M.por8, 0.3) * (1 - rampa(t, M.ojo - 0.3, 0.3))} tam={36} fondo="#FFF0C8" giro={3} />
      {/* el error E-d */}
      <Tex x={LCX} y={150} tex={`${c("cuad", "x^2")}+${c("cte", "9")}\\;\\overset{?}{=}\\;(${c("lin", "x")}+${c("cte", "3")})(${c("lin", "x")}-${c("cte", "3")})`} tam={70}
        p={rampa(t, M.ojo - 0.1, 0.35) * (1 - rampa(t, M.ahora10 - 0.3, 0.3))} />
      <Tex x={LCX} y={290} tex={`(${c("lin", "x")}+${c("cte", "3")})(${c("lin", "x")}-${c("cte", "3")})=${c("cuad", "x^2")}\\,${c("lin", "-3x+3x")}\\,-${c("cte", "9")}`} tam={60}
        p={rampa(t, M.mas9 + 0.6, 0.35) * (1 - rampa(t, M.ahora10 - 0.3, 0.3))} />
      <Sello x={LCX} y={420} bien={false} txt="da − 9, no + 9" p={rampa(t, M.nueve9 - 0.2, 0.3) * (1 - rampa(t, M.ahora10 - 0.3, 0.3))} tam={44} />
      <Sello x={LCX} y={510} bien={false} txt="la suma de cuadrados no se parte" p={rampa(t, M.parte - 0.3, 0.3) * (1 - rampa(t, M.ahora10 - 0.3, 0.3))} tam={36} giro={2} />
      {/* te toca */}
      <Tex x={LCX} y={LCY} tex={`${c("cuad", "4x^2")}-${c("cte", "25")}=(\\;?\\;)(\\;?\\;)`} tam={86} p={rampa(t, M.cuatro - 0.2, 0.4) * (1 - final)} />
      <Sello x={LCX} y={420} bien txt="te toca" p={rampa(t, M.ahora10 - 0.1, 0.3) * (1 - final)} tam={46} giro={-2} />
    </Pizarra>
  );

  /* ── el piso ── */
  const qq = trayecto(t, Q_POS, CLAVES_Q);
  const cc = trayecto(t, C_POS, CLAVES_C);
  const grieta = rampa(t, M.arrancan - 0.15, 0.25);
  const ambar = t > M.arrancan - 0.1 && t < VUELTA + 1.1;
  const tiemblaC = t > M.arrancan - 0.2 && t < M.quita ? 6 * Math.sin(t * 60) * pulso(t, M.arrancan - 0.2, 0.6) : 0;
  const brilloL = 0.8 * pulso(t, M.ele - 0.2, 1.2) + 0.5 * pulso(t, M.menos3, 1.0);
  const brilloQ = pulso(t, M.derecha4 - 0.3, 1.0) + 0.7 * pulso(t, M.mismo5 - 0.2, 1.1);
  const piso = (<>
    {/* antes del corte: la ele es una sola pieza (polígono) */}
    {!cortado && (<>
      <svg style={{ position: "absolute", left: S0.x - 20, top: S0.y - 20, overflow: "visible" }} width={X + 40} height={X + 40}>
        <polygon points={`20,20 ${20 + XM},20 ${20 + XM},${20 + B} ${20 + X},${20 + B} ${20 + X},${20 + X} 20,${20 + X}`} fill="rgba(30,18,10,.3)" transform="translate(10 14)" style={{ filter: "blur(4px)" }} />
        <polygon points={`20,20 ${20 + XM},20 ${20 + XM},${20 + B} ${20 + X},${20 + B} ${20 + X},${20 + X} 20,${20 + X}`} fill={COL.cuad} stroke={TINTA} strokeWidth="5" strokeLinejoin="round"
          style={{ filter: brilloL > 0.01 ? `drop-shadow(0 0 ${30 * brilloL}px ${COL.cuad})` : "none" }} />
      </svg>
      {/* el corte, como tijera: una raya que corre de arriba abajo */}
      {t > M.corta - 0.2 && <div style={{ position: "absolute", left: S0.x + XM - 4, top: S0.y + B, width: 8, height: (X - B) * rampa(t, M.corta - 0.1, 0.4), background: `repeating-linear-gradient(180deg, ${TINTA} 0 14px, transparent 14px 24px)` }} />}
    </>)}
    {cortado && <Pieza x={P_POS.x} y={P_POS.y} w={XM} h={X} brillo={0.7 * pulso(t, M.mismo5 - 0.2, 1.1) + 0.5 * pulso(t, M.encaja, 0.8)} />}
    {cortado && <Pieza x={qq.x} y={qq.y} w={B} h={XM} giro={qq.g} alza={qq.alza} brillo={brilloQ} />}
    {/* la esquina 3 × 3: se agrieta y sale volando */}
    <Pieza x={cc.x} y={cc.y} w={B} h={B} giro={cc.g} alza={cc.alza} color={ambar ? COL.cte : COL.cuad} tiembla={tiemblaC}
      op={t > M.quita + 0.55 && t < VUELTA + 0.3 ? 0 : 1} borde={grieta > 0 && ambar ? TINTA : undefined} brillo={0.7 * pulso(t, M.nueve3 - 0.1, 0.9)} />
    {/* el hueco de la esquina, marcado */}
    {t > M.quita + 0.3 && t < VUELTA + 0.4 && <div style={{ position: "absolute", left: C_POS.x, top: C_POS.y, width: B, height: B, border: `5px dashed ${COL.cte}`, borderRadius: 10,
      opacity: rampa(t, M.quita + 0.3, 0.3) * (1 - rampa(t, M.corta, 0.3)) }} />}
    {/* el gancho: el rectángulo que se busca, en punteado */}
    <div style={{ position: "absolute", left: S0.x - 30, top: S0.y - 180, width: XM + 60, height: X + B + 60, border: `5px dashed ${TINTA}`, borderRadius: 14,
      opacity: 0.55 * (rampa(t, M.rectangulo1 - 0.4, 0.3) * (1 - rampa(t, M.baldosa2 - 0.2, 0.3)) + final) }} />
    {/* medidas */}
    <Medida x={S0.x} y={S0.y - 30} largo={X} tex={c("lin", "x")} p={rampa(t, M.equis2a - 0.2, 0.35) * (1 - rampa(t, M.corta - 0.3, 0.3)) + final} tam={56} />
    <Medida x={S0.x - 30} y={S0.y} largo={X} vertical tex={c("lin", "x")} p={rampa(t, M.equis2b - 0.2, 0.35) * (1 - rampa(t, M.corta - 0.3, 0.3)) + final} tam={56} />
    <Medida x={C_POS.x + B + 34} y={C_POS.y} largo={B} vertical tex={c("cte", "3")} p={rampa(t, M.tres2 - 0.2, 0.3) * (1 - rampa(t, M.quita, 0.2))} tam={50} />
    {/* lo mismo que el otro pedazo: x − 3 en los dos */}
    <Medida x={S0.x} y={S0.y + X + 34} largo={XM} tex={`${c("lin", "x")}-${c("cte", "3")}`} p={rampa(t, M.mismo5 - 0.2, 0.3) * (1 - rampa(t, M.mides - 0.2, 0.3))} tam={50} />
    {/* el rectángulo: x + 3 de alto, x − 3 de ancho */}
    <Medida x={S0.x - 30} y={S0.y - B} largo={X + B} vertical tex={`${c("lin", "x")}+${c("cte", "3")}`} p={rampa(t, M.alto - 0.5, 0.35) * (1 - final)} tam={56} />
    <Medida x={S0.x} y={S0.y - B - 30} largo={XM} tex={`${c("lin", "x")}-${c("cte", "3")}`} p={rampa(t, M.ancho - 0.5, 0.35) * (1 - final)} tam={56} />
    <Chispas x={S0.x + XM / 2} y={S0.y + 60} t={t} t0={M.giras5 + 0.9} color={COL.cuad} r={260} />
    <Chispas x={C_POS.x + B / 2} y={C_POS.y + B / 2} t={t} t0={M.arrancan} color={COL.cte} r={160} />
  </>);

  const cara = t < M.arrancan - 0.2 ? "tranquila" : t < M.quita ? "triste" : enReto ? "tranquila" : enError ? "triste" : enLogro || (t > M.encaja - 0.2 && t < M.mides) ? "estrellas" : "feliz";
  const empuja = pulso(t, M.quita - 0.2, 0.9) + pulso(t, M.corta - 0.2, 0.9) + pulso(t, M.giras5 - 0.2, 1.0);
  return (
    <EscenaV3 cam={cam} mundo="taller" t={t} dx={g.dx} dy={g.dy}>
      {piz}
      <Piso />
      {piso}
      <Logro t={t} t0={M.felic - 0.05} hasta={M.cuadrado8} termino="diferencia de cuadrados" y={420} tam={104} />
      <Actor esp={TEO.esp} x={920} y={1560} t={t} alto={450} semilla={TEO.semilla} cara={cara}
        bd={-85 * empuja - 60 * pulso(t, M.ahora10 - 0.2, 1.2)} bi={-60 * pulso(t, M.felic - 0.1, 1.4) - 50 * pulso(t, M.encaja - 0.2, 1.0)}
        ladeo={-6 * pulso(t, M.rectangulo1 - 0.4, 1.4) + 6 * pulso(t, M.no9 - 0.4, 1.3) + 5 * pulso(t, M.arrancan - 0.2, 0.8)}
        salto={80 * pulso(t, M.encaja - 0.1, 0.55) + 70 * pulso(t, M.felic, 0.5) + 40 * pulso(t, M.arrancan - 0.1, 0.4)} aplasta={0.12 * pulso(t, M.encaja - 0.3, 0.2)} espejo />
    </EscenaV3>
  );
}

const pinta = (p, t) => <Uno t={t} />;

const [SFX, fx] = hazSfx();
fx(0.05, "el-bloque-cae", 0.2);
fx(M.arrancan - 0.15, "crujido", 0.3); fx(M.arrancan, "el-esfuerzo-crujido", 0.22);
fx(M.rectangulo1 - 0.3, "el-hueco", 0.18);
fx(M.equis2a - 0.2, "tiza", 0.22); fx(M.equis2b - 0.2, "tiza", 0.22); fx(M.tres2 - 0.2, "tiza", 0.22);
fx(M.quita - 0.1, "el-whoosh", 0.28);
fx(M.ele - 0.2, "pop-suave", 0.24); fx(M.equis3 - 0.1, "pop-suave", 0.22); fx(M.nueve3 - 0.1, "pop-suave", 0.22);
fx(M.corta - 0.1, "tijera", 0.32); fx(M.corta + 0.6, "desliza", 0.2);
sfxReto(fx, RETO.t0);
fx(M.giras5 - 0.1, "el-whoosh", 0.28); fx(M.giras5 + 0.9, "el-encaje", 0.34); fx(M.mismo5 - 0.2, "ding", 0.24); fx(M.encaja - 0.1, "el-correcto", 0.26);
fx(M.alto - 0.5, "tiza", 0.22); fx(M.ancho - 0.5, "tiza", 0.22);
fx(M.es7, "el-whoosh", 0.22); fx(M.es7 + 1.1, "el-encaje", 0.22);
fx(M.felic - 0.1, "el-logro", 0.36);
fx(M.cuadrado8 - 0.2, "el-marcador", 0.22); fx(M.suma8 - 0.2, "pop-suave", 0.22); fx(M.por8, "pop-suave", 0.22);
fx(M.ojo - 0.1, "bocina-grave", 0.2); fx(M.mas9 + 0.6, "el-marcador", 0.2); fx(M.nueve9 - 0.2, "bocina-grave", 0.22);
fx(M.parte - 0.3, "el-hueco", 0.2);
fx(M.ahora10 - 0.1, "ding-doble", 0.26); fx(M.cuatro - 0.2, "tiza", 0.22);
fx(VUELTA, "el-whoosh", 0.24); fx(VUELTA + 0.8, "el-encaje", 0.22); fx(VUELTA + 1.1, "el-encaje", 0.24);

const CLAVE = /^(ele|gira[s:]*|diferencia|cuadrados|suma|lados|parte|más|menos)[.,:;?…!¡»]*$/i;
export const DURACION = FIN;
export const RETO_SILENCIO = [RETO.t0 - 0.2, RETO.t0 + RETO_S];
export const PC04F = marcoLG({ T, planos: [{ tipo: "uno", desde: 0 }], pinta, sfx: SFX, clave: CLAVE, audio: "audio/pc04f-diferencia.mp3", golpes: GOLPES, reto: RETO, musica: "musica" });
