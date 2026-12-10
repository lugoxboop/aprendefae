/*
 * Precálculo · fracciones algebraicas · R7 «Sumar con distinto denominador» (ejemplo resuelto animado).
 * Formato: EJEMPLO RESUELTO ANIMADO (técnica), con el problema ANTES de la explicación (plan §2 R7):
 *   gancho: sumando mal, dos traductores juntos van más lento que uno solo → Ana tarda x horas, Beto x + 2
 *   → en una hora: 1/x y 1/(x + 2); juntos, la suma → reto «¿arriba con arriba, o denominador común?»
 *   → denominador común, como 1/3 + 1/5 (pantalla partida: a la izquierda x = 3, a la derecha con letras,
 *   mismos colores) → no comparten factores: el común es x(x + 2) (3 · 5 = 15) → amplificar la de Ana por
 *   (x + 2) arriba y abajo (5/15) → la de Beto por x (3/15) → mismo denominador: se suman los numeradores,
 *   2x + 2 (8/15) → factor común 2(x + 1): nada que cancelar → comprobación con x = 3: 8/15, coincide, y
 *   juntos avanzan más que Ana sola → el error de siempre (E-R5): arriba con arriba da 2/(2x + 2); con 3,
 *   1/4, menos que Ana sola (1/3): absurdo → la señal → te toca (Hacer de Gen «Los dos traductores»).
 * Números que no engañan: x = 3 hace que el m. c. m. numérico (15) sea el producto, como en la versión con
 *   letras; con el error, «juntos» da 1/4 < 1/3, absurdo que se ve en las barras de avance.
 * Colores (plan §6 y sistema-visual.md): numerador cian, denominador ámbar, factor que amplifica rosa
 *   (el mismo rosa de los factores); coral solo el error; tinta lo demás. Mascota: el zorro (Ana) en la
 *   cumbre, con Beto (panda) de compañero.
 * Plan: temas/precalculo/expresiones-racionales/plan.md §1 (hilo de los dos traductores) y §2 R7.
 * Fuente: sílabo FIGO201I (prof. Daniel Arbeláez), sesión 22; Stewart, Redlin y Watson, Precálculo 6.ª, §1.4.
 */
import { crearTiempo } from "../../comun/tiempo.js";
import { hazSfx, mover } from "../../comun/Video.jsx";
import { EscenaV3, Rotulo, sfxReto, RETO_S } from "../../comun/v3.jsx";
import { Actor } from "../lg/piezas.jsx";
import { marcoLG, golpe } from "../lg/marco.jsx";
import { Chispas, rampa, pulso, lerp, sale } from "../gpf/piezas.jsx";
import { Tex, Pizarra, Sello, COL } from "../pc/mate.jsx";
import DATOS from "./tiempos.json";

/* reto después de la escena 4 → su pausa va en extra[4] */
const T = crearTiempo(DATOS, { extra: [0.2, 0.3, 0.3, 0.3, RETO_S + 1.6, 0.3, 0.3, 0.35, 0.35, 0.35, 0.35, 0.35, 0.3, 0.3], cola: 1.9 });
const { E, W } = T;
const M = {
  mal1: W(1, "mal,"), juntos1: W(1, "juntos"), lento1: W(1, "lento"), solo1: W(1, "solo."),
  ana2: W(2, "Ana"), horas2: W(2, "horas."), beto2: W(2, "Beto"), mas2: W(2, "más."),
  hora3: W(3, "hora,"), ana3: W(3, "Ana"), beto3: W(3, "Beto,"), juntos3: W(3, "Juntos,"), suma3: W(3, "suma."),
  sumas4: W(4, "¿Sumas"), comun4: W(4, "común?"),
  denom5: W(5, "Denominador"), tercio5: W(5, "tercio"), quinto5: W(5, "quinto."),
  comparten6: W(6, "comparten"), comun6: W(6, "común"), por6: W(6, "por"), dos6: W(6, "dos."),
  ana7: W(7, "Ana"), falta7: W(7, "falta"), arriba7: W(7, "arriba"), abajo7: W(7, "abajo."),
  beto8: W(8, "Beto"), falta8: W(8, "falta"), arriba8: W(8, "arriba"), abajo8: W(8, "abajo."),
  mismo9: W(9, "Mismo"), sumas9: W(9, "sumas"), dos9: W(9, "Dos"),
  factor10: W(10, "Factor"), dos10: W(10, "dos"), nada10: W(10, "Nada"),
  tres11: W(11, "tres:"), tercio11: W(11, "tercio"), ocho11: W(11, "ocho"), coincide11: W(11, "Coincide."),
  error12: W(12, "error:"), arriba12: W(12, "arriba"), dos12: W(12, "dos"), tres12: W(12, "tres,"), cuarto12: W(12, "cuarto:"), lentos12: W(12, "lentos"), sola12: W(12, "sola."),
  senal13: W(13, "señal:"), primero13: W(13, "primero"), despues13: W(13, "después,"),
  ahora14: W(14, "Ahora"), suma14: W(14, "suma"),
};
const RETO = { t0: E(4) + 0.15, a: "Arriba con arriba", b: "Denominador común", gana: "b", y: 470, pregunta: "¿Cómo se suman?" };
const FIN = T.DURACION_S;
const VUELTA = FIN - 1.6;

const GOLPES = [{ t: M.lento1, f: 0.5 }, { t: M.suma3, f: 0.4 }, { t: RETO.t0 + RETO_S, f: 0.6 }, { t: M.quinto5, f: 0.35 }, { t: M.dos6, f: 0.45 },
  { t: M.abajo7, f: 0.4 }, { t: M.abajo8, f: 0.4 }, { t: M.dos9, f: 0.5 }, { t: M.nada10, f: 0.4 }, { t: M.coincide11, f: 0.6 },
  { t: M.cuarto12, f: 0.55 }, { t: M.primero13, f: 0.4 }, { t: VUELTA + 0.9, f: 0.4 }];
const im = golpe(GOLPES);

const LIN = COL.lin, CTE = COL.cte, FAC = COL.fac, TIN = COL.tinta, MAL = COL.error;
const k = (col, s) => `\\textcolor{${col}}{${s}}`;
const fr = (n, d) => `\\dfrac{${k(LIN, n)}}{${k(CTE, d)}}`;

/* ── La pizarra partida ── */
const PIZ = { x: 50, y: 96, w: 980, h: 960 };
const LX = 180, RX = 660, DIVX = 352;          // columna de números (x = 3) | columna con letras
const RA = 215, RB = 390, RC = 560, RD = 760;  // renglones
const TAM = 66, TAML = 60;

/* pieza que aparece en «a» (desde «de», con arco), se voltea en «v» a «tex2», y se va en «z» */
function Pieza({ t, tex, tex2, x, y, a, de, v, z = 1e9, br = [], tam = TAM, fuera = 0, mover: mv }) {
  const p = rampa(t, a, 0.5);
  if (p <= 0) return null;
  const op = (1 - rampa(t, z, 0.3)) * (1 - fuera);
  if (op <= 0) return null;
  let xx = x, yy = y;
  if (mv) { const q = sale(rampa(t, mv.t, 0.6)); xx = lerp(x, mv.x, q); yy = lerp(y, mv.y, q) - 60 * Math.sin(Math.PI * rampa(t, mv.t, 0.6)); }
  if (de && p < 1) { const q = p * p * (3 - 2 * p); xx = lerp(de.x, x, q); yy = lerp(de.y, y, q) - 160 * Math.sin(Math.PI * p); }
  const fv = v != null ? rampa(t, v, 0.32) : 0;
  const salto = -36 * Math.sin(Math.PI * fv);
  const b = br.reduce((s, tt) => s + pulso(t, tt, 0.9), 0);
  const halo = b > 0.1 ? "#FFF4C8" : undefined;
  const entra = de ? 1 : p;
  return (<>
    <Tex x={xx} y={yy + salto} tex={tex} tam={tam} p={entra * op * (1 - fv)} halo={halo} />
    {tex2 && <Tex x={xx} y={yy + salto} tex={tex2} tam={tam} p={op * fv} halo={halo} />}
  </>);
}

/* barra de avance del documento en una hora (1 = documento entero) */
const BW = 640;
function Barra({ x, y, frac, txt, col, p, crece, etiqueta, mal }) {
  if (p <= 0) return null;
  return (
    <div style={{ position: "absolute", left: x, top: y, opacity: Math.min(1, p * 2) }}>
      <div style={{ position: "absolute", left: 0, top: -58, fontFamily: "Sora", fontWeight: 800, fontSize: 40, color: COL.tinta2, whiteSpace: "nowrap" }}>{etiqueta}</div>
      <div style={{ position: "absolute", left: 0, top: 0, width: BW, height: 64, borderRadius: 14, background: "#262A32", border: "4px solid #3A3F49" }} />
      <div style={{ position: "absolute", left: 4, top: 4, width: (BW - 8) * frac * sale(crece), height: 56, borderRadius: 10, background: col }} />
      <div style={{ position: "absolute", left: BW + 26, top: -12 }}>
        <Tex x={50} y={40} tex={k(mal ? MAL : TIN, txt)} tam={66} p={crece} />
      </div>
    </div>
  );
}

function Uno({ t }) {
  const g = im(t);
  const cam = mover(t, { s: 1.04, x: 540, y: 980 }, [
    { a: M.ana2 - 0.4, b: M.ana2 + 0.5, s: 1.0, x: 540, y: 1060 },
    { a: M.hora3 - 0.3, b: M.hora3 + 0.6, s: 1.0, x: 540, y: 980 },
    { a: M.denom5 - 0.3, b: M.denom5 + 0.5, s: 1.08, x: 540, y: 620 },
    { a: M.mismo9 - 0.3, b: M.mismo9 + 0.5, s: 1.06, x: 540, y: 720 },
    { a: M.tres11 - 0.3, b: M.tres11 + 0.5, s: 1.02, x: 540, y: 820 },
    { a: M.error12 - 0.3, b: M.error12 + 0.5, s: 1.0, x: 540, y: 960 },
    { a: M.senal13 - 0.3, b: M.senal13 + 0.5, s: 1.04, x: 540, y: 760 },
    { a: VUELTA - 0.2, b: VUELTA + 0.6, s: 1.04, x: 540, y: 980 },
  ]);
  const vuelve = rampa(t, VUELTA + 0.3, 0.4);
  const enError = t > M.error12 - 0.3 && t < M.senal13 - 0.2;

  /* gancho (y bucle): barras «Ana sola 1/3» y «juntos 1/4» */
  const gancho = Math.min(1, (1 - rampa(t, M.hora3 - 0.4, 0.3)) + vuelve);
  /* la cuenta (renglón A) vive desde la escena 3 hasta el error */
  const cuenta = 1 - rampa(t, M.error12 - 0.35, 0.3);
  const P0 = Math.max(M.denom5 - 0.2, RETO.t0 + RETO_S + 3.0);
  const partida = rampa(t, P0, 0.5) * (1 - rampa(t, M.error12 - 0.35, 0.3));   // pantalla partida
  const pasos = 1 - rampa(t, M.tres11 - 0.4, 0.3);   // renglones B y C se van para la comprobación
  const errOp = rampa(t, M.error12 - 0.2, 0.35) * (1 - rampa(t, M.senal13 - 0.3, 0.3));
  const senalOp = rampa(t, M.senal13 - 0.1, 0.35) * (1 - rampa(t, M.ahora14 - 0.3, 0.3));
  const tocaOp = rampa(t, M.ahora14 - 0.1, 0.35) * (1 - rampa(t, VUELTA, 0.25));
  const aDer = { t: P0, x: RX, y: RA };

  const piz = (
    <Pizarra x={PIZ.x} y={PIZ.y} w={PIZ.w} h={PIZ.h} marco={enError ? MAL : undefined}>
      {/* ── gancho: el absurdo ── */}
      <Barra x={110} y={300} frac={1 / 3} txt="\dfrac{1}{3}" col={COL.bien} p={gancho} crece={Math.min(1, rampa(t, 0.1, 0.6) + vuelve)} etiqueta="Ana sola, en 1 hora" />
      <Barra x={110} y={560} frac={1 / 4} txt="\dfrac{1}{4}" col={MAL} mal p={gancho} crece={Math.min(1, rampa(t, M.juntos1 - 0.1, 0.6) + vuelve)} etiqueta="Ana y Beto juntos (sumando mal)" />
      <Sello x={490} y={800} bien={false} txt="¿juntos, más lentos?" p={Math.min(1, rampa(t, M.lento1 - 0.2, 0.3) + vuelve) * gancho} tam={46} giro={3} />

      {/* ── la cuenta: 1/x + 1/(x + 2), que llega de cada traductor ── */}
      <Pieza t={t} tex={fr("1", "x")} x={300} y={RA} a={M.ana3 + 0.2} de={{ x: 200, y: 1100 }} fuera={1 - cuenta} tam={84} br={[M.comparten6]}
        mover={{ t: aDer.t, x: RX - 175, y: RA }} />
      <Pieza t={t} tex={"+"} x={450} y={RA} a={M.juntos3 - 0.1} fuera={1 - cuenta} tam={84} mover={{ t: aDer.t, x: RX - 80, y: RA }} />
      <Pieza t={t} tex={fr("1", "x+2")} x={630} y={RA} a={M.beto3 + 0.2} de={{ x: 820, y: 1100 }} fuera={1 - cuenta} tam={84} br={[M.comparten6]}
        mover={{ t: aDer.t, x: RX + 95, y: RA }} />

      {/* ── pantalla partida: columna de números (x = 3) ── */}
      <div style={{ position: "absolute", left: DIVX, top: 40, width: 6, height: (PIZ.h - 80) * sale(partida), background: "#3A3F49", borderRadius: 3, opacity: partida }} />
      <Rotulo x={LX} y={52} txt="x = 3" p={partida} tam={40} fondo="#FFF4C8" />
      <Rotulo x={RX} y={52} txt="con letras" p={partida} tam={40} fondo="#FFF4C8" />
      <Tex x={LX} y={RA} tex={`${fr("1", "3")}+${fr("1", "5")}`} tam={TAML} p={rampa(t, M.tercio5 - 0.3, 0.35) * partida} halo={pulso(t, M.tercio11, 1.0) > 0.1 ? "#FFF4C8" : undefined} />
      <Tex x={LX} y={RB} tex={k(CTE, "3\\cdot 5=15")} tam={TAML} p={rampa(t, M.por6 - 0.2, 0.35) * partida * pasos} />
      <Tex x={LX} y={RC} tex={`${fr("5", "15")}+${fr("3", "15")}`} tam={TAML - 4} p={rampa(t, M.abajo7 - 0.2, 0.35) * partida * pasos} />
      <Tex x={LX} y={RD} tex={`=${fr("8", "15")}`} tam={TAML + 8} p={rampa(t, M.sumas9 - 0.1, 0.35) * partida} halo={pulso(t, M.ocho11, 1.4) > 0.1 ? "#FFF4C8" : undefined} />
      <Chispas x={LX} y={RD} t={t} t0={M.coincide11} color="#FFF4C8" r={200} />

      {/* ── columna con letras ── */}
      {/* B: el denominador común */}
      <Tex x={RX} y={RB} tex={`\\text{común: }${k(CTE, "x\\,(x+2)")}`} tam={TAM - 6} p={rampa(t, M.por6 - 0.3, 0.35) * partida * pasos} halo={pulso(t, M.dos6, 1.0) > 0.1 ? "#FFF4C8" : undefined} />
      {/* C: amplificar cada fracción con lo que le falta (rosa) */}
      <Tex x={RX - 155} y={RC} tex={`\\dfrac{${k(LIN, "1")}\\cdot${k(FAC, "(x+2)")}}{${k(CTE, "x")}\\,${k(FAC, "(x+2)")}}`} tam={TAM - 12}
        p={rampa(t, M.falta7 - 0.1, 0.35) * partida * pasos} halo={pulso(t, M.abajo7, 0.9) > 0.1 ? "#FFF4C8" : undefined} />
      <Tex x={RX + 12} y={RC} tex={"+"} tam={TAM - 12} p={rampa(t, M.beto8 - 0.2, 0.35) * partida * pasos} />
      <Tex x={RX + 178} y={RC} tex={`\\dfrac{${k(LIN, "1")}\\cdot${k(FAC, "x")}}{${k(CTE, "(x+2)")}\\,${k(FAC, "x")}}`} tam={TAM - 12}
        p={rampa(t, M.falta8 - 0.1, 0.35) * partida * pasos} halo={pulso(t, M.abajo8, 0.9) > 0.1 ? "#FFF4C8" : undefined} />
      {/* D: sumar numeradores → 2x + 2 → 2(x + 1) */}
      <Pieza t={t} tex={`=\\dfrac{${k(LIN, "(x+2)+x")}}{${k(CTE, "x\\,(x+2)")}}`} tex2={`=\\dfrac{${k(LIN, "2x+2")}}{${k(CTE, "x\\,(x+2)")}}`} v={M.dos9 - 0.1}
        x={RX} y={RD} a={M.sumas9 - 0.2} z={M.factor10 - 0.15} fuera={1 - partida} tam={TAM + 4} br={[M.dos9 + 0.3]} />
      <Pieza t={t} tex={`=\\dfrac{${k(LIN, `${k(FAC, "2")}(x+1)`)}}{${k(CTE, "x\\,(x+2)")}}`} x={RX} y={RD} a={M.factor10 + 0.12} fuera={1 - partida} tam={TAM + 4} br={[M.dos10, M.coincide11]} />
      <Sello x={RX} y={RD + 145} bien txt="nada que cancelar" p={rampa(t, M.nada10 - 0.2, 0.3) * (1 - rampa(t, M.tres11 - 0.4, 0.3))} tam={40} giro={-2} />
      {/* comprobación con x = 3 */}
      <Tex x={RX} y={RB + 70} tex={`\\dfrac{${k(FAC, "2")}(3+1)}{3\\,(3+2)}=${fr("8", "15")}`} tam={TAM} p={rampa(t, M.tres11 - 0.1, 0.35) * partida} />
      <Sello x={490} y={RD + 150} bien txt="coincide" p={rampa(t, M.coincide11 - 0.2, 0.3) * partida} tam={46} giro={-3} />
      <Chispas x={RX} y={RD} t={t} t0={M.coincide11} color="#FFF4C8" r={240} />

      {/* ── el error de siempre: arriba con arriba ── */}
      {errOp > 0 && (<>
        <Tex x={490} y={170} tex={`${fr("1", "x")}+${fr("1", "x+2")}\\;\\ne\\;${k(MAL, "\\dfrac{1+1}{x+(x+2)}")}`} tam={62} p={errOp} />
        <Tex x={490} y={385} tex={`${k(MAL, "\\dfrac{2}{2x+2}")}\\;\\xrightarrow{\\;x=3\\;}\\;${k(MAL, "\\dfrac{2}{8}=\\dfrac{1}{4}")}`} tam={60} p={rampa(t, M.dos12 - 0.2, 0.35) * errOp} />
        <Barra x={110} y={530} frac={1 / 3} txt="\dfrac{1}{3}" col={COL.bien} p={rampa(t, M.cuarto12 - 0.3, 0.3) * errOp} crece={rampa(t, M.cuarto12 - 0.2, 0.5)} etiqueta="Ana sola" />
        <Barra x={110} y={740} frac={1 / 4} txt="\dfrac{1}{4}" col={MAL} mal p={rampa(t, M.cuarto12 - 0.3, 0.3) * errOp} crece={rampa(t, M.lentos12 - 0.3, 0.5)} etiqueta="juntos, sumando mal" />
        <Sello x={450} y={900} bien={false} txt="imposible: menos que Ana sola" p={rampa(t, M.sola12 - 0.3, 0.3) * errOp} tam={42} giro={3} />
      </>)}

      {/* ── la señal ── */}
      <Sello x={490} y={330} bien txt="1.º denominador común" p={rampa(t, M.primero13 - 0.2, 0.3) * senalOp} tam={50} giro={-2} />
      <Sello x={490} y={520} bien txt="2.º sumas los numeradores" p={rampa(t, M.despues13 - 0.2, 0.3) * senalOp} tam={50} giro={2} />

      {/* ── te toca ── */}
      <Tex x={490} y={330} tex={`${fr("1", "x")}+${fr("1", "x+3")}=\\;?`} tam={90} p={tocaOp} />
      <Sello x={490} y={560} bien txt="te toca: si Beto tardara x + 3 horas" p={rampa(t, M.suma14 - 0.3, 0.3) * (1 - rampa(t, VUELTA, 0.3))} tam={44} giro={-2} />
    </Pizarra>
  );

  /* mascotas: Ana (zorro) a la izquierda, Beto (panda) a la derecha */
  const triste = (t > M.lento1 - 0.2 && t < M.ana2 - 0.3) || (t > M.cuarto12 && t < M.senal13) || t > VUELTA + 0.6;
  const feliz = (t > M.coincide11 - 0.2 && t < M.error12 - 0.2) || (t > M.ahora14 && t < VUELTA + 0.6);
  const cara = triste ? "triste" : feliz ? "feliz" : "tranquila";
  const caraAna = t > M.coincide11 - 0.2 && t < M.error12 - 0.2 ? "estrellas" : cara;
  const hora = (cx, txt, a, b) => <Rotulo x={cx} y={1150} txt={txt} p={rampa(t, a, 0.3) * (1 - rampa(t, b, 0.3))} tam={46} fondo="#FFF4C8" />;
  return (
    <EscenaV3 cam={cam} mundo="despacho" t={t} dx={g.dx} dy={g.dy}>
      {piz}
      {hora(220, "x horas", M.horas2 - 0.5, M.denom5 - 0.3)}
      {hora(840, "x + 2 horas", M.mas2 - 0.6, M.denom5 - 0.3)}
      <Actor esp="zorro" x={220} y={1640} t={t} alto={440} semilla={3} cara={caraAna}
        bi={-90 * pulso(t, M.ana2 - 0.2, 1.2) - 70 * pulso(t, M.ana3, 1.0)} bd={-40 * pulso(t, M.ahora14 - 0.2, 1.2) - 60 * pulso(t, M.ana7, 1.2)}
        ladeo={-6 * pulso(t, M.sumas4, 1.4) + 5 * pulso(t, M.solo1, 1.2)}
        salto={60 * pulso(t, M.coincide11 - 0.1, 0.5) + 25 * pulso(t, M.ana3, 0.45)} aplasta={0.12 * pulso(t, M.coincide11 - 0.3, 0.2)} />
      <Actor esp="panda" x={860} y={1640} t={t} alto={440} semilla={7} cara={cara}
        bd={-90 * pulso(t, M.beto2 - 0.2, 1.2) - 70 * pulso(t, M.beto3, 1.0)} bi={-60 * pulso(t, M.beto8, 1.2)}
        ladeo={6 * pulso(t, M.lentos12 - 0.3, 1.6) - 5 * pulso(t, M.sumas4, 1.4)}
        salto={50 * pulso(t, M.coincide11, 0.45) + 25 * pulso(t, M.beto3, 0.45)} espejo />
      <Chispas x={540} y={1300} t={t} t0={M.coincide11} color={COL.bien} r={260} />
    </EscenaV3>
  );
}

const pinta = (p, t) => <Uno t={t} />;

const [SFX, fx] = hazSfx();
fx(0.05, "pop-suave", 0.22); fx(0.15, "sube", 0.16); fx(M.juntos1 - 0.1, "desliza", 0.2); fx(M.lento1 - 0.2, "bocina-grave", 0.2);
fx(M.ana2 - 0.4, "el-whoosh", 0.2); fx(M.horas2 - 0.5, "el-papel", 0.22); fx(M.mas2 - 0.6, "el-papel", 0.22);
fx(M.ana3 + 0.2, "whoosh", 0.18); fx(M.ana3 + 0.7, "el-encaje", 0.24); fx(M.beto3 + 0.2, "whoosh", 0.18); fx(M.beto3 + 0.7, "el-encaje", 0.24); fx(M.juntos3 - 0.1, "pop", 0.18);
sfxReto(fx, RETO.t0);
fx(M.denom5 - 0.3, "el-whoosh", 0.22); fx(M.tercio5 - 0.3, "tiza", 0.2);
fx(M.comparten6, "pop-suave", 0.18); fx(M.por6 - 0.3, "tiza-larga", 0.2);
fx(M.falta7 - 0.1, "el-sube", 0.2); fx(M.abajo7 - 0.2, "tiza", 0.2);
fx(M.falta8 - 0.1, "el-sube", 0.2); fx(M.abajo8 - 0.2, "tiza", 0.2);
fx(M.sumas9 - 0.2, "whoosh", 0.18); fx(M.dos9 - 0.1, "el-encaje", 0.26);
fx(M.factor10 - 0.1, "el-encaje", 0.24); fx(M.nada10 - 0.2, "sello", 0.22);
fx(M.tres11 - 0.1, "tiza", 0.2); fx(M.coincide11 - 0.2, "el-correcto", 0.3); fx(M.coincide11, "ding", 0.22);
fx(M.error12 - 0.2, "desliza", 0.2); fx(M.dos12 - 0.2, "tiza", 0.2); fx(M.cuarto12 - 0.2, "desliza", 0.2); fx(M.sola12 - 0.3, "bocina-grave", 0.22);
fx(M.primero13 - 0.2, "pop-suave", 0.22); fx(M.despues13 - 0.2, "el-sube", 0.22);
fx(M.ahora14 - 0.1, "ding-doble", 0.26); fx(M.suma14 - 0.3, "tiza", 0.22);
fx(VUELTA, "el-whoosh", 0.24); fx(VUELTA + 0.4, "pop-suave", 0.22);

const CLAVE = /^(denominador|común|numeradores|amplificas|factor|coincide|error|señal|cuarto)[.,:;?…!¡»]*$/i;
export const DURACION = FIN;
export const RETO_SILENCIO = [RETO.t0 - 0.2, RETO.t0 + RETO_S];
export const ER07 = marcoLG({ T, planos: [{ tipo: "uno", desde: 0 }], pinta, sfx: SFX, clave: CLAVE, audio: "audio/er07-suma.mp3", golpes: GOLPES, reto: RETO, musica: "musica" });
