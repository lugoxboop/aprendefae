/*
 * Precálculo · expresiones algebraicas · A6 «Producto de potencias de igual base» (regla con su porqué).
 * Formato: variante de CONCEPTO para una ley (skill: «pruebas esto → falla → pruebas esto otro → funciona.
 *   Eso es [concepto]», sin «felicidades»). Gancho: x² · x³ = x⁶ (E-A6, lo que dice casi todo el mundo) →
 *   con x = 2 no cuadra (32 ≠ 64) → el exponente cuenta factores → x² y x³ se DESPLIEGAN en fichas x →
 *   reto «¿cinco o seis?» → cinco: se suman porque se cuentan → las fichas se pliegan en x⁵ (32, cuadra)
 *   → «una ley de los exponentes» aᵐ · aⁿ = aᵐ⁺ⁿ → al dividir se cancelan de a pares: x⁶ ÷ x² = x⁴ →
 *   ojo: la base no se toca, 2³ · 2⁴ = 2⁷, no 4⁷ (E-A7) → te toca (Hacer de Gen «Encuentra el error»).
 * Plan: temas/precalculo/expresiones-algebraicas/plan.md §2 A6 (SIM «cuenta los factores»: x² · x³ se
 *   despliega en x·x·x·x·x y se vuelve a plegar en x⁵) y §6: base cian, exponente rosa, SIN mascota
 *   (la escena es el despliegue de factores; las fichas son los actores, con peso y sombra).
 * Fuente: sílabo FIGO201I (prof. Daniel Arbeláez), sesión 8; Stewart, Redlin y Watson, Precálculo 6.ª, §1.2
 *   (leyes de los exponentes).
 */
import { crearTiempo, clamp01 } from "../../comun/tiempo.js";
import { hazSfx, mover } from "../../comun/Video.jsx";
import { EscenaV3, sfxReto, RETO_S } from "../../comun/v3.jsx";
import { marcoLG, golpe } from "../lg/marco.jsx";
import { Chispas, rampa, pulso, lerp, rebote, sale } from "../gpf/piezas.jsx";
import { Tex, Pizarra, Sello, COL, K } from "../pc/mate.jsx";
import { TINTA } from "../../comun/base.jsx";
import DATOS from "./tiempos.json";

/* reto después de la escena 5 → su pausa va en extra[5] */
const T = crearTiempo(DATOS, { extra: [0.2, 0.3, 0.3, 0.3, 0.3, RETO_S + 0.5, 0.35, 0.3, 0.35, 0.35, 0.3], cola: 1.9 });
const { E, W } = T;
const M = {
  sexta1: W(1, "sexta."),
  prueba2: W(2, "Pruébalo"), dos2: W(2, "dos."), treinta2: W(2, "treinta"), sesenta2: W(2, "sesenta"), cuadra2: W(2, "cuadra."),
  exponente3: W(3, "exponente:"), veces3: W(3, "veces"), base3: W(3, "base."),
  cuad4: W(4, "Equis", 0.1, 0), cubo4: W(4, "Equis", 0.55, 2),
  juntas5: W(5, "Juntas"), cuantas5: W(5, "¿Cuántas"),
  cinco6: W(6, "Cinco."), suman6: W(6, "suman"), cuentas6: W(6, "cuentas"),
  quinta7: W(7, "quinta."), treinta7: W(7, "treinta"), cuadra7: W(7, "cuadra."),
  ley8: W(8, "ley"), misma8: W(8, "misma"), sumas8: W(8, "sumas"),
  dividir9: W(9, "dividir,"), cancelan9: W(9, "cancela"), sexta9: W(9, "sexta"), cuarta9: W(9, "cuarta."),
  ojo10: W(10, "Ojo:"), dos10: W(10, "Dos"), septima10: W(10, "séptima,"), cuatro10: W(10, "cuatro", 0.8, 1),
  ahora11: W(11, "Ahora"), error11: W(11, "error."),
};
const RETO = { t0: E(5) + 0.15, a: "5 factores", b: "6 factores", gana: "a", y: 1150, pregunta: "¿Cuántas x se multiplican?" };
const FIN = T.DURACION_S;
const VUELTA = FIN - 1.6;

const GOLPES = [{ t: 0.15, f: 0.4 }, { t: M.sesenta2 + 0.3, f: 0.5 }, { t: RETO.t0 + RETO_S, f: 0.6 }, { t: M.quinta7, f: 0.7 }, { t: M.cuadra7, f: 0.4 },
  { t: M.ley8, f: 0.5 }, { t: M.cuarta9, f: 0.5 }, { t: M.cuatro10 + 0.2, f: 0.5 }, { t: VUELTA + 0.9, f: 0.4 }];
const im = golpe(GOLPES);

const B = COL.lin, X = COL.fac;                       // base cian, exponente rosa
const pw = (base, e) => `\\textcolor{${B}}{${base}}^{\\textcolor{${X}}{${e}}}`;
const PIZ = { x: 50, y: 96, w: 980, h: 1330 }, BAJA = 110;
const CX = 490, ARR = 230, CH = 150;                  // centro, fila de arriba, lado de la ficha

/* ── Una ficha «x»: un factor, con volumen, sombra en la pizarra y aplaste al caer ── */
function Ficha({ x, y, alza = 0, op = 1, esc = 1, sq = 0, tachada = 0, txt = "x", brillo = 0 }) {
  if (op <= 0.001) return null;
  const s = esc;
  return (<>
    <div style={{ position: "absolute", left: x - (CH * s) / 2 + 8 + alza * 0.15, top: y - (CH * s) / 2 + 14 + alza * 0.4, width: CH * s, height: CH * s, borderRadius: 22,
      background: `rgba(0,0,0,${0.45 * op * (1 - Math.min(0.6, alza / 260))})`, filter: `blur(${5 + alza / 18}px)` }} />
    <div style={{ position: "absolute", left: x - (CH * s) / 2, top: y - (CH * s) / 2 - alza, width: CH * s, height: CH * s, borderRadius: 22, opacity: op,
      background: `linear-gradient(150deg, #8FE3F2 0%, ${B} 55%, #2E9DB3 100%)`, border: `6px solid ${TINTA}`,
      transform: `scale(${1 + sq}, ${1 - sq})`, transformOrigin: "50% 100%",
      boxShadow: `inset 6px 6px 0 rgba(255,255,255,.4), inset -6px -6px 0 rgba(0,0,0,.2)${brillo ? `, 0 0 ${36 * brillo}px #FFF4C8` : ""}`,
      display: "flex", alignItems: "center", justifyContent: "center", fontSize: 78 * s, color: "#10242A" }}>
      <span dangerouslySetInnerHTML={{ __html: K(txt) }} />
      {tachada > 0 && <div style={{ position: "absolute", left: -10, top: "48%", height: 12, width: `calc(${100 * tachada}% + 20px)`, background: COL.error, borderRadius: 6, transform: "rotate(-30deg)" }} />}
    </div>
  </>);
}

/* trayecto con arco entre dos puntos (x lineal-suave, y con parábola) */
const vuelo = (p, a, b, alto = 180) => {
  const q = p * p * (3 - 2 * p);
  return { x: lerp(a.x, b.x, q), y: lerp(a.y, b.y, q), alza: alto * Math.sin(Math.PI * clamp01(p)) };
};

/* ── El despliegue: x² → x·x, x³ → x·x·x; luego se juntan, se cuentan y se pliegan en x⁵ ── */
const FILA = 600;
const SEP = [120, 285, 525, 690, 855];      // dos grupos separados
const JUNT = [160, 325, 490, 655, 820];                          // una sola fila
const ORIG = [{ x: 330, y: ARR }, { x: 330, y: ARR }, { x: 610, y: ARR }, { x: 610, y: ARR }, { x: 610, y: ARR }];
function Despliegue({ t }) {
  const sal = [M.cuad4 - 0.1, M.cuad4 + 0.15, M.cubo4 - 0.1, M.cubo4 + 0.15, M.cubo4 + 0.4];
  const junta = M.juntas5 - 0.1, pliega = M.quinta7 - 0.55;
  const fuera = rampa(t, M.ley8 - 0.4, 0.3);
  return SEP.map((sx, i) => {
    const p = rampa(t, sal[i], 0.55);
    if (p <= 0 || fuera >= 1) return null;
    let pos = vuelo(p, ORIG[i], { x: sx, y: FILA }, 200);
    const pj = rampa(t, junta + i * 0.06, 0.5);
    if (pj > 0) pos = { x: lerp(sx, JUNT[i], sale(pj)), y: FILA, alza: 40 * Math.sin(Math.PI * pj) };
    const pp = rampa(t, pliega + i * 0.05, 0.5);
    if (pp > 0) pos = vuelo(pp, { x: JUNT[i], y: FILA }, { x: 470, y: 440 }, 160);
    const toque = pulso(t, sal[i] + 0.5, 0.3);
    const cuenta = pulso(t, M.cinco6 - 0.4 + i * 0.12, 0.5);
    return <Ficha key={i} x={pos.x} y={pos.y} alza={pos.alza + 30 * cuenta} sq={0.14 * toque} op={(1 - rampa(pp, 0.75, 0.25)) * (1 - fuera)} esc={lerp(1, 0.5, pp)} brillo={cuenta} />;
  });
}
/* los «·» entre fichas y la cuenta 1..5 */
function Puntos({ t }) {
  const ver = rampa(t, M.cubo4 + 0.6, 0.3) * (1 - rampa(t, M.quinta7 - 0.6, 0.2));
  if (ver <= 0) return null;
  const pj = sale(rampa(t, M.juntas5 - 0.1, 0.5));
  const xs = [0, 1, 2, 3].map((i) => lerp((SEP[i] + SEP[i + 1]) / 2, (JUNT[i] + JUNT[i + 1]) / 2, pj));
  return (<>
    {xs.map((x, i) => <Tex key={i} x={x} y={FILA} tex={"\\cdot"} tam={i === 1 ? lerp(110, 80, pj) : 80} color={COL.tinta} p={ver} />)}
    {/* llaves: x² y x³ debajo de cada grupo mientras están separados */}
    {[[SEP[0], SEP[1], "2"], [SEP[2], SEP[4], "3"]].map(([a, b, e], k) => (
      <Tex key={"ll" + k} x={(a + b) / 2} y={FILA + 120} tex={pw("x", e)} tam={64} p={ver * rampa(t, k ? M.cubo4 + 0.4 : M.cuad4 + 0.4, 0.3) * (1 - pj)} />
    ))}
    {JUNT.map((x, i) => <Tex key={"n" + i} x={x} y={FILA - 120} tex={`\\textcolor{${X}}{${i + 1}}`} tam={66} p={ver * rampa(t, M.cinco6 - 0.4 + i * 0.12, 0.25)} />)}
  </>);
}

/* ── La división: 6 fichas arriba, 2 abajo; se cancelan de a pares ── */
const DA = [115, 265, 415, 565, 715, 865], DY1 = 420, DY2 = 640;
function Division({ t }) {
  const ent = rampa(t, M.dividir9 - 0.3, 0.4), fuera = rampa(t, M.dos10 - 0.4, 0.3);
  if (ent <= 0 || fuera >= 1) return null;
  const can = [M.cancelan9 - 0.1, M.cancelan9 + 0.35];
  const final = rampa(t, M.cuarta9 - 0.7, 0.5);
  const op = 1 - fuera;
  return (<>
    {DA.map((x, i) => {
      const caeK = rampa(t, M.dividir9 - 0.3 + i * 0.05, 0.4);
      const c = i < 2 ? rampa(t, can[i], 0.7) : 0;
      const xx = i >= 2 ? lerp(x, DA[i] - 150, sale(final)) : x;
      return <Ficha key={"a" + i} x={xx} y={DY1 - 200 * (1 - sale(caeK))} op={caeK * op * (1 - rampa(c, 0.6, 0.4))} tachada={Math.min(1, c * 1.6)} esc={0.85 - 0.3 * rampa(c, 0.6, 0.4)} sq={0.12 * pulso(t, M.dividir9 + 0.1 + i * 0.05, 0.3)} />;
    })}
    <div style={{ position: "absolute", left: 90, top: (DY1 + DY2) / 2 - 5, width: 800 * sale(ent), height: 10, borderRadius: 5, background: COL.tinta, opacity: op }} />
    {DA.slice(0, 2).map((x, i) => {
      const c = rampa(t, can[i], 0.7);
      return <Ficha key={"b" + i} x={x} y={DY2 + 200 * (1 - sale(rampa(t, M.dividir9 - 0.1 + i * 0.05, 0.4)))} op={rampa(t, M.dividir9 - 0.1, 0.3) * op * (1 - rampa(c, 0.6, 0.4))} tachada={Math.min(1, c * 1.6)} esc={0.85 - 0.3 * rampa(c, 0.6, 0.4)} />;
    })}
    <Tex x={CX} y={830} tex={`\\dfrac{${pw("x", "6")}}{${pw("x", "2")}}=${pw("x", "4")}`} tam={96} p={rampa(t, M.sexta9 - 0.2, 0.35) * (1 - fuera)} halo={pulso(t, M.cuarta9, 1.0) > 0.1 ? "#FFF4C8" : undefined} />
    <Tex x={CX} y={1010} tex={`\\textcolor{${X}}{6-2=4}`} tam={70} p={rampa(t, M.cuarta9, 0.35) * (1 - fuera)} />
  </>);
}

function Uno({ t }) {
  const g = im(t);
  const cam = mover(t, { s: 1.06, x: 540, y: 600 }, [
    { a: M.prueba2 - 0.4, b: M.prueba2 + 0.5, s: 1.0, x: 540, y: 820 },
    { a: M.cuad4 - 0.4, b: M.cuad4 + 0.5, s: 1.04, x: 540, y: 760 },
    { a: M.ley8 - 0.4, b: M.ley8 + 0.5, s: 1.08, x: 540, y: 760 },
    { a: M.dividir9 - 0.4, b: M.dividir9 + 0.5, s: 1.0, x: 540, y: 900 },
    { a: M.ojo10 - 0.3, b: M.ojo10 + 0.5, s: 1.06, x: 540, y: 700 },
    { a: VUELTA - 0.2, b: VUELTA + 0.6, s: 1.06, x: 540, y: 600 },
  ]);
  const final = rampa(t, VUELTA, 0.5);
  /* la ecuación de arriba: x² · x³ (con «= x⁶ ?» en el gancho y en el bucle) */
  const arribaOp = Math.min(1, (1 - rampa(t, M.ley8 - 0.4, 0.3)) + rampa(t, VUELTA + 0.3, 0.4));
  const falsoOp = Math.min(1, (1 - rampa(t, M.exponente3 - 0.2, 0.3)) + rampa(t, VUELTA + 0.4, 0.4));
  const tachar = rampa(t, M.cuadra2 - 0.2, 0.3) * (1 - rampa(t, VUELTA + 0.2, 0.1));
  const brilloExp = pulso(t, M.veces3 - 0.3, 1.4);
  const quintaOp = rampa(t, M.quinta7 - 0.15, 0.3) * (1 - rampa(t, M.ley8 - 0.4, 0.3));

  const piz = (
    <Pizarra x={PIZ.x} y={PIZ.y} w={PIZ.w} h={PIZ.h} marco={t < M.exponente3 - 0.2 || t > VUELTA + 0.3 ? COL.error : undefined}>
      <div style={{ position: "absolute", left: 0, top: BAJA, width: PIZ.w, height: PIZ.h }}>
      <Tex x={350} y={ARR} tex={`${pw("x", "2")}\\cdot ${pw("x", "3")}`} tam={110} p={arribaOp} halo={brilloExp > 0.1 ? X : undefined} />
      <Tex x={740} y={ARR} tex={`=\\textcolor{${COL.error}}{x^{6}}\\,?`} tam={110} p={falsoOp} />
      {tachar > 0 && falsoOp > 0 && <div style={{ position: "absolute", left: 640, top: ARR - 6, width: 230 * tachar, height: 12, borderRadius: 6, background: COL.error, transform: "rotate(-10deg)", opacity: falsoOp }} />}
      {/* con x = 2 */}
      <Tex x={CX} y={430} tex={"x = 2"} tam={70} color={B} p={rampa(t, M.dos2 - 0.4, 0.3) * (1 - rampa(t, M.exponente3 - 0.3, 0.3))} />
      <Tex x={CX} y={560} tex={`4\\cdot 8=\\textcolor{${COL.bien}}{32}`} tam={78} p={rampa(t, M.treinta2 - 0.6, 0.35) * (1 - rampa(t, M.exponente3 - 0.3, 0.3))} />
      <Tex x={CX} y={690} tex={`2^{6}=\\textcolor{${COL.error}}{64}`} tam={78} p={rampa(t, M.sesenta2 - 0.6, 0.35) * (1 - rampa(t, M.exponente3 - 0.3, 0.3))} />
      <Sello x={CX} y={830} bien={false} txt="32 ≠ 64: no cuadra" p={rampa(t, M.cuadra2 - 0.3, 0.3) * (1 - rampa(t, M.exponente3 - 0.3, 0.3))} tam={42} giro={3} />
      {/* el exponente cuenta factores */}
      <Tex x={CX} y={500} tex={`${pw("x", "3")}=\\underbrace{x\\cdot x\\cdot x}_{\\textcolor{${X}}{3\\ \\text{veces}}}`} tam={84} p={rampa(t, M.veces3 - 0.3, 0.35) * (1 - rampa(t, M.cuad4 - 0.4, 0.3))} />
      <Despliegue t={t} />
      <Puntos t={t} />
      <Tex x={CX} y={880} tex={`\\textcolor{${X}}{2+3=5}`} tam={80} p={rampa(t, M.suman6 - 0.2, 0.35) * (1 - rampa(t, M.ley8 - 0.4, 0.3))} />
      <Sello x={CX} y={1010} bien txt="se cuentan factores" p={rampa(t, M.cuentas6 - 0.2, 0.3) * (1 - rampa(t, M.quinta7 - 0.6, 0.3))} tam={42} giro={-2} />
      {/* se pliegan en x⁵ */}
      <Tex x={470} y={440} tex={pw("x", "5")} tam={130} p={quintaOp} halo={pulso(t, M.quinta7, 1.0) > 0.1 ? "#FFF4C8" : undefined} />
      <Tex x={CX} y={650} tex={`2^{5}=\\textcolor{${COL.bien}}{32}`} tam={78} p={rampa(t, M.treinta7 - 0.4, 0.35) * (1 - rampa(t, M.ley8 - 0.4, 0.3))} />
      <Sello x={CX} y={760} bien txt="cuadra" p={rampa(t, M.cuadra7 - 0.2, 0.3) * (1 - rampa(t, M.ley8 - 0.4, 0.3))} tam={40} giro={-4} />
      <Chispas x={470} y={440} t={t} t0={M.quinta7} color="#FFF4C8" r={260} />
      {/* la ley */}
      <Tex x={CX} y={420} tex={`${pw("a", "m")}\\cdot ${pw("a", "n")}=${pw("a", "m+n")}`} tam={100} p={rampa(t, M.ley8 - 0.2, 0.35) * (1 - rampa(t, M.dividir9 - 0.4, 0.3))} />
      <Sello x={CX} y={640} bien txt="misma base: sumas los exponentes" p={rampa(t, M.sumas8 - 0.3, 0.3) * (1 - rampa(t, M.dividir9 - 0.4, 0.3))} tam={40} giro={-2} />
      <Chispas x={CX} y={420} t={t} t0={M.ley8} color={X} r={320} />
      <Division t={t} />
      {/* ojo: la base no se toca */}
      <Tex x={CX} y={360} tex={`${pw("2", "3")}\\cdot ${pw("2", "4")}=${pw("2", "7")}`} tam={100} p={rampa(t, M.dos10 - 0.3, 0.35) * (1 - rampa(t, M.ahora11 - 0.3, 0.3))} />
      <Tex x={CX} y={560} tex={`\\textcolor{${COL.error}}{4^{7}}`} tam={100} p={rampa(t, M.cuatro10 - 0.3, 0.35) * (1 - rampa(t, M.ahora11 - 0.3, 0.3))} />
      <Sello x={CX} y={720} bien={false} txt="la base no se toca" p={rampa(t, M.cuatro10 + 0.2, 0.3) * (1 - rampa(t, M.ahora11 - 0.3, 0.3))} tam={42} giro={3} />
      {/* te toca */}
      <Tex x={CX} y={430} tex={`${pw("x", "3")}\\cdot ${pw("x", "4")}=x^{12}\\;?`} tam={100} p={rampa(t, M.ahora11 - 0.1, 0.35) * (1 - rampa(t, VUELTA, 0.25))} />
      <Sello x={CX} y={640} bien txt="te toca: encuentra el error" p={rampa(t, M.error11 - 0.3, 0.3) * (1 - final)} tam={44} giro={-2} />
      </div>
    </Pizarra>
  );
  return <EscenaV3 cam={cam} mundo="despacho" t={t} dx={g.dx} dy={g.dy}>{piz}</EscenaV3>;
}

const pinta = (p, t) => <Uno t={t} />;

const [SFX, fx] = hazSfx();
fx(0.05, "pop-suave", 0.22); fx(0.3, "bocina-grave", 0.14);
fx(M.dos2 - 0.4, "el-papel", 0.22); fx(M.treinta2 - 0.6, "tiza", 0.2); fx(M.sesenta2 - 0.6, "tiza", 0.2); fx(M.cuadra2 - 0.3, "bocina-grave", 0.22);
fx(M.veces3 - 0.3, "tiza-larga", 0.2);
[M.cuad4 - 0.1, M.cuad4 + 0.15, M.cubo4 - 0.1, M.cubo4 + 0.15, M.cubo4 + 0.4].forEach((x) => { fx(x, "whoosh", 0.12); fx(x + 0.5, "el-madera-cae", 0.26); });
fx(M.juntas5 - 0.1, "desliza", 0.22);
sfxReto(fx, RETO.t0);
[0, 1, 2, 3, 4].forEach((i) => fx(M.cinco6 - 0.4 + i * 0.12, "pop", 0.16));
fx(M.cuentas6 - 0.2, "sello", 0.24);
fx(M.quinta7 - 0.55, "el-whoosh", 0.24); fx(M.quinta7, "el-encaje", 0.3); fx(M.cuadra7 - 0.2, "ding", 0.26);
fx(M.ley8 - 0.2, "el-correcto", 0.3); fx(M.sumas8 - 0.3, "sello", 0.22);
fx(M.dividir9 - 0.3, "el-papeles-caen", 0.2); fx(M.cancelan9 - 0.1, "tijera", 0.22); fx(M.cancelan9 + 0.35, "tijera", 0.22); fx(M.cuarta9 - 0.3, "el-encaje", 0.26);
fx(M.ojo10 - 0.2, "whoosh", 0.18); fx(M.septima10, "ding", 0.22); fx(M.cuatro10, "bocina-grave", 0.2);
fx(M.ahora11 - 0.1, "ding-doble", 0.26); fx(M.error11 - 0.3, "tiza", 0.22);
fx(VUELTA, "el-whoosh", 0.24); fx(VUELTA + 0.4, "pop-suave", 0.22);

const CLAVE = /^(exponentes?|base\.?|factores|cinco\.?|ley|sumas|cancela)[.,:;?…!¡»]*$/i;
export const DURACION = FIN;
export const RETO_SILENCIO = [RETO.t0 - 0.2, RETO.t0 + RETO_S];
export const EA06 = marcoLG({ T, planos: [{ tipo: "uno", desde: 0 }], pinta, sfx: SFX, clave: CLAVE, audio: "audio/ea06-producto.mp3", golpes: GOLPES, reto: RETO, musica: "musica" });
