/*
 * Precálculo · polinomios · P9 «División larga de polinomios» (ejemplo resuelto animado).
 * Formato: EJEMPLO RESUELTO ANIMADO (técnica). (2x² + 5x − 1) ÷ (x + 3) → es la división larga de la
 *   escuela: divides, multiplicas, restas, bajas (los cuatro verbos quedan abajo y se encienden en cada paso)
 *   → 2x² ÷ x = 2x (se va el término más grande) → 2x(x + 3) = 2x² + 6x → reto «¿el menos cambia solo el
 *   primer signo, o los dos?» → los dos: −2x² − 6x, y 5x − 6x = −x → bajas el −1 y repites: −x ÷ x = −1 →
 *   −1(x + 3) = −x − 3 → restas cambiando los dos signos: queda 2 → 2 no tiene x (grado menor que el del
 *   divisor): paras. Cociente 2x − 1, residuo 2 → comprobación (x + 3)(2x − 1) + 2 = 2x² + 5x − 1 → el error
 *   de siempre (E-P9): cambiar solo el primer signo da 5x + 6x = 11x → la señal → te toca (Hacer de Gen
 *   «Completa la división larga»).
 * Números que no engañan: con el error, el término en x sale 11x en vez de −x (salta a la vista), y el
 *   residuo no es cero, para que se vea que «queda algo» no es un error (E-P10 del plan).
 * Disposición: la «galera» con que se divide en Colombia (dividendo | divisor, cociente debajo del divisor,
 *   cada producto se escribe ya con los signos cambiados). Es el mismo algoritmo de Stewart §3.2; solo cambia
 *   dónde se escribe. Colores del plan §6 para la división: divisor rosa, cociente cian, residuo ámbar,
 *   dividendo en tinta. Sin mascota (plan §6).
 * Plan: temas/precalculo/polinomios/plan.md §2 P9 (VID corto de Jane: cada término BAJA moviéndose).
 * Fuente: sílabo FIGO201I (prof. Daniel Arbeláez), sesiones 12 y 16; Stewart, Redlin y Watson, Precálculo 6.ª,
 *   §3.2 (división larga de polinomios, algoritmo de la división).
 */
import { crearTiempo, clamp01 } from "../../comun/tiempo.js";
import { hazSfx, mover } from "../../comun/Video.jsx";
import { EscenaV3, sfxReto, RETO_S } from "../../comun/v3.jsx";
import { marcoLG, golpe } from "../lg/marco.jsx";
import { Chispas, rampa, pulso, lerp, rebote, sale } from "../gpf/piezas.jsx";
import { Tex, Pizarra, Sello, COL } from "../pc/mate.jsx";
import DATOS from "./tiempos.json";

/* reto después de la escena 5 → su pausa va en extra[5] */
const T = crearTiempo(DATOS, { extra: [0.2, 0.3, 0.3, 0.3, 0.3, RETO_S + 0.5, 0.3, 0.3, 0.35, 0.35, 0.35, 0.3, 0.3], cola: 1.9 });
const { E, W } = T;
const M = {
  entre1: W(1, "entre"), parece1: W(1, "Parece"),
  divides2: W(2, "divides,"), multiplicas2: W(2, "multiplicas,"), restas2: W(2, "restas"), bajas2: W(2, "bajas."),
  divides3: W(3, "Divides"), entre3: W(3, "entre", 0.6, 1), dos3: W(3, "dos", 0.9, 1),
  mult4: W(4, "Multiplicas:"), por4: W(4, "por"), cuad4: W(4, "cuadrado,"), seis4: W(4, "seis"),
  restas5: W(5, "restas."), menos5: W(5, "menos"),
  dos6: W(6, "dos."), restas6: W(6, "Restas"), renglon6: W(6, "renglón:"), cinco6: W(6, "cinco"), menos6: W(6, "menos", 0.9, 1),
  bajas7: W(7, "Bajas"), repites7: W(7, "repites."), menos7: W(7, "Menos"), uno7: W(7, "uno.", 0.9, 1),
  mult8: W(8, "Multiplicas:"), tres8: W(8, "tres."), restas8: W(8, "Restas,"), cambiando8: W(8, "cambiando"), queda8: W(8, "queda"),
  dos9: W(9, "Dos"), grado9: W(9, "grado"), divisor9: W(9, "divisor."), paras9: W(9, "paras."), cociente9: W(9, "Cociente,"), residuo9: W(9, "Residuo,"),
  compr10: W(10, "Compruébalo:"), divisor10: W(10, "divisor"), residuo10: W(10, "residuo,"), dividendo10: W(10, "dividendo."),
  error11: W(11, "error"), cinco11: W(11, "Cinco"), once11: W(11, "once"), mal11: W(11, "mal."),
  senal12: W(12, "señal:"), todo12: W(12, "todo"),
  ahora13: W(13, "Ahora"), completa13: W(13, "completa"),
};
const RETO = { t0: E(5) + 0.15, a: "Solo al primero", b: "A los dos", gana: "b", y: 900, pregunta: "¿A qué términos les cambia el signo?" };
const FIN = T.DURACION_S;
const VUELTA = FIN - 1.6;

const GOLPES = [{ t: 0.2, f: 0.4 }, { t: M.dos3, f: 0.5 }, { t: RETO.t0 + RETO_S, f: 0.6 }, { t: M.menos6, f: 0.45 }, { t: M.uno7, f: 0.45 },
  { t: M.queda8 + 0.2, f: 0.5 }, { t: M.paras9, f: 0.6 }, { t: M.dividendo10, f: 0.5 }, { t: M.once11, f: 0.55 }, { t: M.todo12, f: 0.45 }, { t: VUELTA + 0.9, f: 0.4 }];
const im = golpe(GOLPES);

const DIV = COL.fac, COC = COL.lin, RES = COL.cte, TIN = COL.tinta;
const k = (col, s) => `\\textcolor{${col}}{${s}}`;

/* ── La galera ── */
const PIZ = { x: 50, y: 96, w: 980, h: 1330 };
const CX = [230, 420, 590];            // columnas: x², x, constante
const R0 = 190, R1 = 320, RAYA1 = 385, R2 = 450, R3 = 580, RAYA2 = 645, R4 = 710;
const BARRA_X = 690, DVX = 830, COCY = 320, TAM = 84;

/*
 * Una pieza de la galera: aparece en «a» (desde «de», con arco), se voltea en «v» a «tex2»,
 * se va en «z». Color por papel; «mal» = coral; «br» = momentos de brillo.
 */
function Pieza({ t, tex, tex2, x, y, a, de, v, z = 1e9, col = TIN, col2, br = [], tam = TAM, fuera = 0 }) {
  const p = rampa(t, a, 0.5);
  if (p <= 0) return null;
  const op = (1 - rampa(t, z, 0.3)) * (1 - fuera);
  if (op <= 0) return null;
  let xx = x, yy = y;
  if (de && p < 1) { const q = p * p * (3 - 2 * p); xx = lerp(de.x, x, q); yy = lerp(de.y, y, q) - 130 * Math.sin(Math.PI * p); }
  const fv = v != null ? rampa(t, v, 0.32) : 0;
  const salto = -40 * Math.sin(Math.PI * fv);
  const b = br.reduce((s, tt) => s + pulso(t, tt, 0.9), 0);
  const halo = b > 0.1 ? "#FFF4C8" : undefined;
  const entra = de ? 1 : p;
  return (<>
    <Tex x={xx} y={yy + salto} tex={k(col, tex)} tam={tam} p={entra * op * (1 - fv)} halo={halo} />
    {tex2 && <Tex x={xx} y={yy + salto} tex={k(col2 || col, tex2)} tam={tam} p={op * fv} halo={halo} />}
  </>);
}

/* dos términos de una columna que bajan y se funden en el resultado (o se cancelan) */
function Baja({ t, t0, x, ys, y, texs, cancela }) {
  const p = rampa(t, t0, 0.5);
  if (p <= 0 || p >= 1) return null;
  const q = p * p * (3 - 2 * p);
  return texs.map((tx, i) => (
    <Tex key={i} x={lerp(x + (i ? 26 : -26), x, q)} y={cancela ? ys[i] + (y - ys[i]) * 0.3 * q : lerp(ys[i], y, q) - 50 * Math.sin(Math.PI * p)} tex={k(TIN, tx)} tam={TAM * lerp(1, 0.85, q)}
      p={1 - rampa(t, t0 + 0.32, 0.18)} />
  ));
}

/* tachón de cancelación (x² con −2x², x con +x) */
const Tacha = ({ x, y, p, w = 150 }) => p <= 0 ? null : (
  <div style={{ position: "absolute", left: x - w / 2, top: y - 6, width: w * sale(p), height: 10, borderRadius: 5, background: COL.tinta2, transform: "rotate(-12deg)", opacity: 0.85 }} />
);

/* los cuatro verbos, abajo: se encienden en cada paso */
const VERBOS = [["÷", "divides"], ["×", "multiplicas"], ["−", "restas"], ["↓", "bajas"]];
const VX = [290, 690, 290, 690], VY = [960, 960, 1070, 1070];
function Verbos({ t, ver, activo }) {
  if (ver <= 0) return null;
  return VERBOS.map(([ic, txt], i) => {
    const e = rebote(rampa(t, [M.divides2, M.multiplicas2, M.restas2, M.bajas2][i] - 0.15, 0.35));
    const a = activo(i);
    return (
      <div key={i} style={{ position: "absolute", left: VX[i], top: VY[i] - 20 * a, transform: `translate(-50%, -50%) scale(${e * (1 + 0.12 * a)})`, opacity: ver * (t < M.bajas2 + 0.5 ? 1 : 0.5 + 0.5 * a),
        fontFamily: "Sora", fontWeight: 800, fontSize: 44, color: "#121418", background: a > 0.05 ? "#FFF4C8" : "#C9CED8", border: "5px solid #F4F5F7", borderRadius: 18,
        padding: "4px 16px 8px", whiteSpace: "nowrap", boxShadow: a > 0.05 ? `0 0 ${30 * a}px #FFF4C8, 0 8px 0 rgba(0,0,0,.35)` : "0 8px 0 rgba(0,0,0,.35)" }}>
        <span style={{ fontSize: 46, marginRight: 8 }}>{ic}</span>{txt}
      </div>
    );
  });
}

function Uno({ t }) {
  const g = im(t);
  const cam = mover(t, { s: 1.06, x: 540, y: 560 }, [
    { a: M.divides2 - 0.4, b: M.divides2 + 0.5, s: 1.0, x: 540, y: 820 },
    { a: M.divides3 - 0.4, b: M.divides3 + 0.5, s: 1.06, x: 540, y: 600 },
    { a: M.restas6 - 0.3, b: M.restas6 + 0.5, s: 1.04, x: 540, y: 660 },
    { a: M.mult8 - 0.3, b: M.mult8 + 0.5, s: 1.02, x: 540, y: 760 },
    { a: M.compr10 - 0.3, b: M.compr10 + 0.5, s: 1.0, x: 540, y: 820 },
    { a: M.senal12 - 0.3, b: M.senal12 + 0.5, s: 1.04, x: 540, y: 700 },
    { a: VUELTA - 0.2, b: VUELTA + 0.6, s: 1.06, x: 540, y: 560 },
  ]);
  const vuelve = rampa(t, VUELTA + 0.3, 0.4);
  const limpia = rampa(t, M.compr10 - 0.3, 0.35);          // la galera se va para la comprobación
  const trabajo = limpia;                                     // las filas de trabajo (R1..R4) se van aquí
  const galera = Math.min(1, (1 - rampa(t, M.error11 - 0.3, 0.3)) + vuelve);   // dividendo, divisor y barras

  /* qué verbo está activo */
  const activo = (i) => {
    const tramos = [[[M.divides3, M.mult4 - 0.2], [M.menos7, M.mult8 - 0.2]], [[M.mult4, M.restas5 - 0.2], [M.mult8, M.restas8 - 0.2]],
      [[M.restas5, M.bajas7 - 0.2], [M.restas8, M.dos9 - 0.2]], [[M.bajas7, M.menos7 - 0.2]]][i];
    return Math.max(...tramos.map(([a, b]) => rampa(t, a - 0.1, 0.2) * (1 - rampa(t, b, 0.2))));
  };
  const verbosOp = rampa(t, M.divides2 - 0.2, 0.3) * (1 - rampa(t, M.compr10 - 0.3, 0.3));

  /* el reto: el menos grande delante del renglón 1 */
  const menosOp = rampa(t, M.menos5 - 0.2, 0.3) * (1 - rampa(t, M.restas6 + 0.2, 0.3));
  const flip1 = [M.restas6 + 0.1, M.restas6 + 0.4];        // −2x², −6x
  const flip2 = [M.cambiando8, M.cambiando8 + 0.3];        // +x, +3

  /* resaltados del paso «divides» */
  const brDiv1 = [M.divides3 - 0.1], brDiv2 = [M.menos7 - 0.1];

  const piz = (
    <Pizarra x={PIZ.x} y={PIZ.y} w={PIZ.w} h={PIZ.h} marco={t > M.error11 - 0.3 && t < M.senal12 - 0.2 ? COL.error : undefined}>
      {/* ── la galera: barras ── */}
      <div style={{ position: "absolute", left: BARRA_X, top: R0 - 70, width: 8, height: 150 * sale(rampa(t, 0.2, 0.4)), background: TIN, borderRadius: 4, opacity: galera }} />
      <div style={{ position: "absolute", left: BARRA_X, top: R0 + 72, width: 270 * sale(rampa(t, 0.35, 0.4)), height: 8, background: TIN, borderRadius: 4, opacity: galera }} />
      {/* dividendo (tinta) y divisor (rosa) */}
      <Pieza t={t} tex="2x^2" x={CX[0]} y={R0} a={0.0} br={brDiv1} fuera={1 - galera} />
      <Pieza t={t} tex="+5x" x={CX[1]} y={R0} a={0.12} fuera={1 - galera} />
      <Pieza t={t} tex="-1" x={CX[2]} y={R0} a={0.24} z={M.bajas7 - 0.05} fuera={1 - galera} />
      <Pieza t={t} tex="-1" x={CX[2]} y={R0} a={VUELTA + 0.3} fuera={1 - galera} />
      <Pieza t={t} tex="x+3" x={DVX} y={R0} a={0.4} col={DIV} br={[...brDiv1, ...brDiv2, M.por4 - 0.2, M.mult8 - 0.1, M.divisor9 - 0.3]} fuera={1 - galera} />
      {/* el cociente, debajo del divisor */}
      <Pieza t={t} tex="2x" x={DVX - 50} y={COCY} a={M.dos3 - 0.45} de={{ x: (CX[0] + DVX) / 2, y: R0 - 40 }} col={COC} br={[M.mult4 - 0.1, M.cociente9]} z={VUELTA} fuera={1 - galera} />
      <Pieza t={t} tex="-1" x={DVX + 70} y={COCY} a={M.uno7 - 0.45} de={{ x: (CX[1] + DVX) / 2, y: R2 - 40 }} col={COC} br={[M.mult8 - 0.1, M.cociente9 + 0.3]} z={VUELTA} fuera={1 - galera} />

      {/* ── renglón 1: el producto 2x(x + 3), y luego con los signos cambiados ── */}
      <Pieza t={t} tex="2x^2" tex2="-2x^2" v={flip1[0]} x={CX[0]} y={R1} a={M.cuad4 - 0.35} de={{ x: DVX - 50, y: COCY }} fuera={trabajo} />
      <Pieza t={t} tex="+6x" tex2="-6x" v={flip1[1]} x={CX[1]} y={R1} a={M.seis4 - 0.3} de={{ x: DVX, y: R0 }} fuera={trabajo} />
      <Tex x={95} y={R1} tex={"-"} tam={TAM + 20} color={TIN} p={menosOp} halo={pulso(t, M.menos5, 1.2) > 0.1 ? "#FFF4C8" : undefined} />
      {/* el menos que viaja a cada término */}
      {flip1.map((tv, i) => {
        const p = rampa(t, tv - 0.4, 0.4);
        if (p <= 0 || p >= 1) return null;
        return <Tex key={"m" + i} x={lerp(95, CX[i] - 70, p * p * (3 - 2 * p))} y={R1 - 140 * Math.sin(Math.PI * p)} tex={"-"} tam={TAM + 14} color={TIN} halo="#FFF4C8" />;
      })}
      <div style={{ position: "absolute", left: 140, top: RAYA1, width: 520 * sale(rampa(t, M.renglon6 - 0.2, 0.4)), height: 7, borderRadius: 4, background: TIN, opacity: 1 - trabajo }} />
      <Tacha x={CX[0]} y={R0} p={rampa(t, M.cinco6 - 0.3, 0.3) * (1 - trabajo)} />
      <Tacha x={CX[0]} y={R1} p={rampa(t, M.cinco6 - 0.2, 0.3) * (1 - trabajo)} />
      <Baja t={t} t0={M.menos6 - 0.5} x={CX[1]} ys={[R0, R1]} y={R2} texs={["+5x", "-6x"]} />
      {/* renglón 2: −x, y baja el −1 */}
      <Pieza t={t} tex="-x" x={CX[1]} y={R2} a={M.menos6 - 0.15} br={brDiv2} fuera={trabajo} />
      <Pieza t={t} tex="-1" x={CX[2]} y={R2} a={M.bajas7 - 0.05} de={{ x: CX[2], y: R0 }} fuera={trabajo} />

      {/* ── renglón 3: −1(x + 3) = −x − 3, con los signos cambiados: +x + 3 ── */}
      <Pieza t={t} tex="-x" tex2="+x" v={flip2[0]} x={CX[1]} y={R3} a={M.mult8 + 0.25} de={{ x: DVX + 70, y: COCY }} fuera={trabajo} />
      <Pieza t={t} tex="-3" tex2="+3" v={flip2[1]} x={CX[2]} y={R3} a={M.tres8 - 0.3} de={{ x: DVX + 30, y: R0 }} fuera={trabajo} />
      {flip2.map((tv, i) => {
        const p = rampa(t, tv - 0.4, 0.4);
        if (p <= 0 || p >= 1) return null;
        return <Tex key={"n" + i} x={lerp(95, CX[i + 1] - 60, p * p * (3 - 2 * p))} y={R3 - 120 * Math.sin(Math.PI * p)} tex={"-"} tam={TAM + 14} color={TIN} halo="#FFF4C8" />;
      })}
      <Tex x={95} y={R3} tex={"-"} tam={TAM + 20} color={TIN} p={rampa(t, M.restas8 - 0.3, 0.3) * (1 - rampa(t, M.cambiando8 + 0.4, 0.3))} />
      <div style={{ position: "absolute", left: 330, top: RAYA2, width: 330 * sale(rampa(t, M.queda8 - 0.7, 0.4)), height: 7, borderRadius: 4, background: TIN, opacity: 1 - trabajo }} />
      <Tacha x={CX[1]} y={R2} p={rampa(t, M.queda8 - 0.6, 0.3) * (1 - trabajo)} w={120} />
      <Tacha x={CX[1]} y={R3} p={rampa(t, M.queda8 - 0.5, 0.3) * (1 - trabajo)} w={120} />
      <Baja t={t} t0={M.queda8 - 0.4} x={CX[2]} ys={[R2, R3]} y={R4} texs={["-1", "+3"]} />
      {/* renglón 4: el residuo */}
      <Pieza t={t} tex="2" x={CX[2]} y={R4} a={M.queda8 + 0.05} col={RES} br={[M.dos9, M.residuo9]} fuera={trabajo} tam={TAM + 10} />
      <Chispas x={CX[2]} y={R4} t={t} t0={M.queda8 + 0.2} color={RES} r={180} />

      {/* grado: 2 no tiene x → paras */}
      <Tex x={CX[2]} y={R4 + 110} tex={k(COL.tinta2, "x^0")} tam={58} p={rampa(t, M.grado9 - 0.2, 0.3) * (1 - rampa(t, M.cociente9 - 0.2, 0.3))} />
      <Sello x={490} y={900} bien txt="grado 0 < grado 1: paras" p={rampa(t, M.divisor9 - 0.3, 0.3) * (1 - rampa(t, M.cociente9 - 0.1, 0.3))} tam={42} giro={-2} />
      {/* rótulos cociente y residuo */}
      <Sello x={DVX + 10} y={COCY + 110} bien txt="cociente" p={rampa(t, M.cociente9 - 0.1, 0.3) * (1 - trabajo)} tam={38} giro={-3} />
      <Tex x={CX[2] + 210} y={R4} tex={k(RES, "\\leftarrow \\text{residuo}")} tam={54} p={rampa(t, M.residuo9 - 0.1, 0.3) * (1 - trabajo)} />

      {/* ── comprobación ── */}
      <Tex x={490} y={500} tex={`(${k(DIV, "x+3")})(${k(COC, "2x-1")})+${k(RES, "2")}`} tam={84} p={rampa(t, M.divisor10 - 0.2, 0.35) * (1 - rampa(t, M.error11 - 0.3, 0.3))} />
      <Tex x={490} y={640} tex={`=2x^2+5x-3+${k(RES, "2")}`} tam={84} p={rampa(t, M.residuo10, 0.35) * (1 - rampa(t, M.error11 - 0.3, 0.3))} />
      <Tex x={490} y={780} tex={`=2x^2+5x-1`} tam={92} p={rampa(t, M.dividendo10 - 0.5, 0.35) * (1 - rampa(t, M.error11 - 0.3, 0.3))} halo={pulso(t, M.dividendo10, 1.0) > 0.1 ? "#FFF4C8" : undefined} />
      <Sello x={490} y={920} bien txt="es el dividendo" p={rampa(t, M.dividendo10 - 0.1, 0.3) * (1 - rampa(t, M.error11 - 0.3, 0.3))} tam={46} giro={-3} />
      <Chispas x={490} y={780} t={t} t0={M.dividendo10} color="#FFF4C8" r={320} />

      {/* ── el error de siempre: solo cambia el primer signo ── */}
      {(() => {
        const e = rampa(t, M.error11 - 0.2, 0.35) * (1 - rampa(t, M.senal12 - 0.3, 0.3));
        if (e <= 0) return null;
        return (<>
          <Tex x={300} y={300} tex={"2x^2"} tam={TAM} p={e} />
          <Tex x={520} y={300} tex={"+5x"} tam={TAM} p={e} />
          <Tex x={300} y={430} tex={"-2x^2"} tam={TAM} p={e} />
          <Tex x={520} y={430} tex={k(COL.error, "+6x")} tam={TAM} p={rampa(t, M.error11 + 0.3, 0.3) * e} />
          <div style={{ position: "absolute", left: 180, top: 495, width: 440, height: 7, borderRadius: 4, background: TIN, opacity: e }} />
          <Tex x={520} y={570} tex={k(COL.error, "+11x")} tam={TAM + 6} p={rampa(t, M.once11 - 0.2, 0.3) * e} />
          <Sello x={490} y={740} bien={false} txt="debía dar −x" p={rampa(t, M.mal11 - 0.3, 0.3) * e} tam={46} giro={3} />
        </>);
      })()}

      {/* ── la señal ── */}
      <Tex x={490} y={420} tex={`-\\big(2x^2+6x\\big)=-2x^2-6x`} tam={64} p={rampa(t, M.senal12 - 0.1, 0.35) * (1 - rampa(t, M.ahora13 - 0.3, 0.3))} />
      <Sello x={490} y={600} bien txt="el menos llega a todo el renglón" p={rampa(t, M.todo12 - 0.2, 0.3) * (1 - rampa(t, M.ahora13 - 0.3, 0.3))} tam={42} giro={-2} />

      {/* ── te toca ── */}
      <Tex x={490} y={420} tex={`\\dfrac{3x^2+10x+5}{${k(DIV, "x+2")}}=\\;?`} tam={92} p={rampa(t, M.ahora13 - 0.1, 0.35) * (1 - rampa(t, VUELTA, 0.25))} />
      <Sello x={490} y={640} bien txt="te toca: completa la división" p={rampa(t, M.completa13 - 0.3, 0.3) * (1 - rampa(t, VUELTA, 0.3))} tam={44} giro={-2} />

      <Verbos t={t} ver={verbosOp} activo={activo} />
    </Pizarra>
  );
  return <EscenaV3 cam={cam} mundo="despacho" t={t} dx={g.dx} dy={g.dy}>{piz}</EscenaV3>;
}

const pinta = (p, t) => <Uno t={t} />;

const [SFX, fx] = hazSfx();
fx(0.0, "tiza", 0.2); fx(0.2, "tiza-larga", 0.16); fx(0.4, "pop-suave", 0.2); fx(M.parece1, "bocina-grave", 0.12);
[M.divides2, M.multiplicas2, M.restas2, M.bajas2].forEach((x) => fx(x - 0.15, "pop", 0.16));
fx(M.divides3 - 0.1, "el-sube", 0.2); fx(M.dos3 - 0.45, "whoosh", 0.18); fx(M.dos3, "el-encaje", 0.26);
fx(M.cuad4 - 0.35, "whoosh", 0.16); fx(M.cuad4 + 0.1, "tiza", 0.2); fx(M.seis4 - 0.3, "whoosh", 0.16); fx(M.seis4 + 0.1, "tiza", 0.2);
fx(M.menos5 - 0.2, "pop-suave", 0.2);
sfxReto(fx, RETO.t0);
[M.restas6 + 0.1, M.restas6 + 0.4].forEach((x) => { fx(x - 0.4, "whoosh", 0.16); fx(x, "el-encaje", 0.24); });
fx(M.renglon6 - 0.2, "tiza-larga", 0.18); fx(M.cinco6 - 0.3, "tijera", 0.18); fx(M.menos6 - 0.5, "el-whoosh", 0.2); fx(M.menos6, "el-madera-cae", 0.26);
fx(M.bajas7 - 0.05, "desliza", 0.22); fx(M.bajas7 + 0.45, "el-madera-cae", 0.22); fx(M.menos7 - 0.1, "el-sube", 0.18); fx(M.uno7, "el-encaje", 0.26);
fx(M.mult8 + 0.25, "whoosh", 0.16); fx(M.tres8 - 0.3, "whoosh", 0.16);
[M.cambiando8, M.cambiando8 + 0.3].forEach((x) => fx(x, "el-encaje", 0.22));
fx(M.queda8 - 0.7, "tiza-larga", 0.18); fx(M.queda8 - 0.4, "el-whoosh", 0.2); fx(M.queda8 + 0.1, "el-madera-cae", 0.28);
fx(M.divisor9 - 0.3, "sello", 0.22); fx(M.paras9, "bocina-grave", 0.14); fx(M.cociente9 - 0.1, "pop-suave", 0.2); fx(M.residuo9 - 0.1, "pop-suave", 0.2);
fx(M.compr10 - 0.3, "el-whoosh", 0.22); fx(M.divisor10 - 0.2, "tiza", 0.2); fx(M.residuo10, "tiza", 0.2); fx(M.dividendo10, "el-correcto", 0.3);
fx(M.error11 - 0.2, "desliza", 0.2); fx(M.once11 - 0.2, "tiza", 0.2); fx(M.mal11 - 0.3, "bocina-grave", 0.22);
fx(M.senal12 - 0.1, "whoosh", 0.18); fx(M.todo12 - 0.2, "el-sube", 0.22);
fx(M.ahora13 - 0.1, "ding-doble", 0.26); fx(M.completa13 - 0.3, "tiza", 0.22);
fx(VUELTA, "el-whoosh", 0.24); fx(VUELTA + 0.4, "pop-suave", 0.22);

const CLAVE = /^(divides|multiplicas|restas|bajas|renglón|grado|cociente|residuo|dividendo|divisor|todo)[.,:;?…!¡»]*$/i;
export const DURACION = FIN;
export const RETO_SILENCIO = [RETO.t0 - 0.2, RETO.t0 + RETO_S];
export const PO09 = marcoLG({ T, planos: [{ tipo: "uno", desde: 0 }], pinta, sfx: SFX, clave: CLAVE, audio: "audio/po09-division.mp3", golpes: GOLPES, reto: RETO, musica: "musica" });
