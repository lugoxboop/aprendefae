/*
 * Precálculo · expresiones algebraicas · A5 «Restar polinomios» (ejemplo resuelto).
 * Formato: EJEMPLO RESUELTO ANIMADO (técnica). Gancho: el menos delante del paréntesis que solo le
 *   cambia el signo al primer término (E-A5, «a medias») → (5x² + 2x − 4) − (x² − 3x + 2) →
 *   reto «¿solo a x², o a los tres?» → restar es sumar el opuesto de CADA término → el menos VIAJA a
 *   cada término y lo voltea → columnas por grado: 4x², 5x, −6 → comprobación con x = 1 (3 y 3) →
 *   el error de siempre (4x² − x − 2 da 1, no 3) → la señal → te toca (Hacer de Gen «Resta los presupuestos»).
 * Números que no engañan: con el error, el término en x y la constante salen distintos (−x, −2) y la
 *   comprobación con x = 1 los separa (1 ≠ 3).
 * Plan: temas/precalculo/expresiones-algebraicas/plan.md §2 A5 (columnas alineadas por grado; el signo
 *   menos se mueve a cada término) y §6 (x² violeta, x cian, constante ámbar).
 * Fuente: sílabo FIGO201I (prof. Daniel Arbeláez), sesión 8; Stewart, Redlin y Watson, Precálculo 6.ª, §1.3.
 */
import { crearTiempo, clamp01 } from "../../comun/tiempo.js";
import { hazSfx, mover } from "../../comun/Video.jsx";
import { EscenaV3, Rotulo, sfxReto, RETO_S } from "../../comun/v3.jsx";
import { Actor } from "../lg/piezas.jsx";
import { marcoLG, golpe } from "../lg/marco.jsx";
import { Chispas, rampa, pulso, lerp, rebote } from "../gpf/piezas.jsx";
import { Tex, Pizarra, Sello, COL, c } from "../pc/mate.jsx";
import DATOS from "./tiempos.json";

/* reto después de la escena 3 → su pausa va en extra[3] */
const T = crearTiempo(DATOS, { extra: [0.2, 0.3, 0.3, RETO_S + 0.5, 0.3, 0.35, 0.3, 0.3, 0.35, 0.35, 0.3, 0.3], cola: 1.9 });
const { S, E, W } = T;
const M = {
  medias: W(1, "medias."),
  cinco2: W(2, "Cinco"), restas2: W(2, "restas:"),
  ese3: W(3, "¿Ese"), tres3: W(3, "tres"),
  tres4: W(4, "tres."), opuesto4: W(4, "opuesto,"), cada4: W(4, "cada"),
  entra5: W(5, "entra"), m1: W(5, "menos", 0.4, 1), m2: W(5, "más", 0.6), m3: W(5, "menos", 0.85, 2),
  juntas6: W(6, "juntas"), cuatro6: W(6, "cuatro"),
  dos7: W(7, "Dos"), cinco7: W(7, "cinco"), cuatro7: W(7, "Menos", 0.6), seis7: W(7, "seis."),
  resultado8: W(8, "Resultado:"),
  compr9: W(9, "Compruébalo"), uno9: W(9, "uno:"), original9: W(9, "original"), tres9a: W(9, "tres,"), resultado9: W(9, "resultado"), tres9b: W(9, "tres."),
  error10: W(10, "error"), sale10: W(10, "Sale"), uno10: W(10, "uno", 0.75, 1), no10: W(10, "no"),
  senal11: W(11, "señal:"), cada11: W(11, "cada"),
  ahora12: W(12, "Ahora"), resta12: W(12, "resta"),
};
const RETO = { t0: E(3) + 0.15, a: "Solo a x²", b: "A los tres", gana: "b", y: 560, pregunta: "¿A qué términos les cambia el signo?" };
const FIN = T.DURACION_S;
const VUELTA = FIN - 1.6;   // todo vuelve al cuadro del gancho (bucle)
const GANCHO = 1.0;         // el menos sale hacia x² (y solo hacia x²)

const GOLPES = [{ t: 0.15, f: 0.4 }, { t: RETO.t0 + RETO_S, f: 0.6 }, { t: M.m1 + 0.05, f: 0.4 }, { t: M.m2 + 0.05, f: 0.4 }, { t: M.m3 + 0.05, f: 0.4 },
  { t: M.cuatro6, f: 0.45 }, { t: M.cinco7, f: 0.45 }, { t: M.seis7, f: 0.45 }, { t: M.resultado8, f: 0.7 }, { t: M.tres9b, f: 0.5 },
  { t: M.no10, f: 0.6 }, { t: M.cada11, f: 0.45 }, { t: VUELTA + 0.9, f: 0.4 }];
const im = golpe(GOLPES);

/* ── La pizarra: tres filas por columnas de grado ── */
const PIZ = { x: 50, y: 96, w: 980, h: 880 };
const COLX = [330, 570, 800];               // columnas: x², x, constante
const R1 = 170, R2 = 335, RAYA = 425, R3 = 515, TAM = 96;
const ROL = ["cuad", "lin", "cte"];
const F1 = ["5x^2", "+2x", "-4"];
const F2 = ["x^2", "-3x", "+2"];            // dentro del paréntesis
const F2V = ["-x^2", "+3x", "-2"];          // volteado: el opuesto de cada término
const F3 = ["4x^2", "+5x", "-6"];
const F3MAL = ["4x^2", "-x", "-2"];         // E-A5: solo cambió el primero
const MENOS = { x: 110, y: R2 }, PAR1 = 210, PAR2 = 915;

/* volteos de la fila 2: {i, t, a: 1 voltea / 0 vuelve, vuela: el menos viaja hasta el término} */
const VOLTEOS = [
  { i: 0, t: GANCHO, a: 1, vuela: true },                        // el gancho: el menos solo llega al primero («a medias»)
  { i: 0, t: M.cinco2 - 0.5, a: 0 },                             // se deshace para leer la resta
  { i: 0, t: M.m1, a: 1, vuela: true }, { i: 1, t: M.m2, a: 1, vuela: true }, { i: 2, t: M.m3, a: 1, vuela: true },
  { i: 1, t: M.sale10 - 0.3, a: 0 }, { i: 2, t: M.sale10 - 0.2, a: 0 },       // el error de siempre
  { i: 1, t: M.senal11 - 0.1, a: 1, vuela: true }, { i: 2, t: M.senal11 + 0.2, a: 1, vuela: true },
  { i: 0, t: VUELTA + 0.2, a: 0 }, { i: 1, t: VUELTA + 0.25, a: 0 }, { i: 2, t: VUELTA + 0.3, a: 0 },   // bucle: vuelve al cuadro inicial
];
const volteo = (i, t) => {
  let v = 0;
  VOLTEOS.forEach((e) => { if (e.i === i && t >= e.t) v = e.a === 1 ? rampa(t, e.t, 0.3) : 1 - rampa(t, e.t, 0.3); });
  return v;
};
/* «a medias» = momentos en que la fila 2 tiene el error (para el coral) */
const aMedias = (t) => (t > GANCHO && t < M.cinco2 - 0.4) || (t > M.sale10 - 0.3 && t < M.senal11 - 0.1);

/* un término que pasa de un tex a otro con un pequeño salto (no cambia de golpe: el viejo sale y el nuevo entra) */
function Termino({ x, y, de, a, v, rol, tam = TAM, op = 1, mal = false, brillo = 0 }) {
  if (op <= 0) return null;
  const col = mal ? COL.error : COL[rol];
  const salto = -46 * Math.sin(Math.PI * clamp01(v));
  return (<>
    <Tex x={x} y={y + salto} tex={`\\textcolor{${col}}{${de}}`} tam={tam} p={op * (1 - v)} halo={brillo ? col : undefined} />
    <Tex x={x} y={y + salto} tex={`\\textcolor{${col}}{${a}}`} tam={tam} p={op * v} halo={brillo ? col : undefined} />
  </>);
}

/* el menos que viaja desde delante del paréntesis hasta el término (arco) */
function MenosQueViaja({ t }) {
  return VOLTEOS.filter((e) => e.vuela).map((e, n) => {
    const p = rampa(t, e.t - 0.42, 0.42);
    if (p <= 0 || p >= 1) return null;
    const x0 = e.t < M.senal11 - 0.2 ? MENOS.x : COLX[0] - 70;
    const x = lerp(x0, COLX[e.i] - 62, p * p * (3 - 2 * p)), y = R2 - 150 * Math.sin(Math.PI * p);
    return <Tex key={n} x={x} y={y} tex={"-"} tam={TAM + 10} color={COL.tinta} halo="#FFF4C8" />;
  });
}

/* una columna que se suma: los dos términos bajan en arco y se funden en el resultado */
const SUMAS = [{ i: 0, t: () => M.cuatro6 - 0.45 }, { i: 1, t: () => M.cinco7 - 0.45 }, { i: 2, t: () => M.seis7 - 0.45 }];
function Bajan({ t }) {
  return SUMAS.map(({ i, t: f }) => {
    const t0 = f(), p = rampa(t, t0, 0.5);
    if (p <= 0 || p >= 1) return null;
    const q = p * p * (3 - 2 * p);
    return [[F1[i], R1], [F2V[i], R2]].map(([tx, y0], k) => (
      <Tex key={i + "-" + k} x={lerp(COLX[i] + (k ? 30 : -30), COLX[i], q)} y={lerp(y0, R3, q) - 60 * Math.sin(Math.PI * p)} tex={c(ROL[i], tx)} tam={lerp(TAM, TAM * 0.9, q)} p={1 - rampa(t, t0 + 0.35, 0.15)} />
    ));
  });
}

function Uno({ t }) {
  const g = im(t);
  const cam = mover(t, { s: 1.06, x: 540, y: 760 }, [
    { a: M.cinco2 - 0.4, b: M.cinco2 + 0.5, s: 1.0, x: 540, y: 900 },
    { a: M.entra5 - 0.3, b: M.entra5 + 0.5, s: 1.08, x: 540, y: 700 },
    { a: M.juntas6 - 0.3, b: M.juntas6 + 0.5, s: 1.04, x: 540, y: 820 },
    { a: M.compr9 - 0.3, b: M.compr9 + 0.5, s: 1.0, x: 540, y: 960 },
    { a: M.senal11 - 0.3, b: M.senal11 + 0.5, s: 1.04, x: 540, y: 820 },
    { a: VUELTA - 0.2, b: VUELTA + 0.6, s: 1.06, x: 540, y: 760 },
  ]);
  const final = rampa(t, VUELTA, 0.5);
  /* paréntesis y menos delante: hasta que el menos se reparte; vuelven en el bucle */
  /* el menos de fuera y el paréntesis se van cuando el menos sale a repartirse (nunca queda −(−x² …)) */
  const parOp = Math.min(1, (1 - rampa(t, GANCHO - 0.42, 0.3)) + rampa(t, M.cinco2 - 0.5, 0.3) * (1 - rampa(t, M.m1 - 0.42, 0.3)) + rampa(t, VUELTA + 0.4, 0.4));
  const enError = t > M.sale10 - 0.3 && t < M.senal11 - 0.1;
  const r3op = (k) => rampa(t, SUMAS[k].t() + 0.35, 0.2) * (1 - final);
  const tocaOp = rampa(t, M.ahora12 - 0.2, 0.35) * (1 - rampa(t, VUELTA, 0.25));
  const filas = 1 - tocaOp;                                                  // en «te toca» la pizarra se limpia
  const rayaOp = rampa(t, M.juntas6 - 0.2, 0.3) * (1 - final) * filas;
  /* brillo de la columna que se suma */
  const colBrillo = (i) => pulso(t, SUMAS[i].t() - 0.3, 1.1);
  const medias = aMedias(t);

  const piz = (
    <Pizarra x={PIZ.x} y={PIZ.y} w={PIZ.w} h={PIZ.h} marco={enError ? COL.error : undefined}>
      {/* columnas por grado: franjas suaves que se encienden al sumar */}
      {COLX.map((x, i) => (
        <div key={i} style={{ position: "absolute", left: x - 105, top: R1 - 70, width: 210, height: R3 - R1 + 140, borderRadius: 26,
          background: COL[ROL[i]], opacity: (0.05 + 0.16 * colBrillo(i)) * rayaOp, boxShadow: `0 0 ${40 * colBrillo(i)}px ${COL[ROL[i]]}` }} />
      ))}
      {/* fila 1 */}
      {F1.map((tx, i) => <Termino key={"a" + i} x={COLX[i]} y={R1} de={tx} a={tx} v={0} rol={ROL[i]} op={filas} />)}
      {/* fila 2: menos, paréntesis y los tres términos que se voltean */}
      <Tex x={MENOS.x} y={MENOS.y} tex={"-"} tam={TAM + 10} color={COL.tinta} p={parOp * filas} halo={pulso(t, 0.1, 1.2) + pulso(t, M.ese3, 1.5) > 0.1 ? "#FFF4C8" : undefined} />
      <Tex x={PAR1} y={R2} tex={"\\Big("} tam={TAM} color={COL.tinta2} p={parOp * filas} />
      <Tex x={PAR2} y={R2} tex={"\\Big)"} tam={TAM} color={COL.tinta2} p={parOp * filas} />
      {F2.map((tx, i) => (
        <Termino key={"b" + i} x={COLX[i]} y={R2} de={tx} a={F2V[i]} v={volteo(i, t)} rol={ROL[i]} op={filas}
          mal={medias && i > 0} brillo={pulso(t, M.m1 + [0, M.m2 - M.m1, M.m3 - M.m1][i], 0.6)} />
      ))}
      {/* signos de interrogación sobre los que el menos no tocó (gancho y bucle) */}
      {[1, 2].map((i) => <Tex key={"q" + i} x={COLX[i] + 70} y={R2 + 78} tex={"?"} tam={70} color={COL.error}
        p={rampa(t, GANCHO + 0.2, 0.3) * (1 - rampa(t, M.cinco2 - 0.6, 0.3)) * filas} />)}
      <MenosQueViaja t={t} />
      {/* la raya y el resultado */}
      <div style={{ position: "absolute", left: 160, top: RAYA, width: 780 * rampa(t, M.juntas6 - 0.2, 0.5), height: 8, borderRadius: 4, background: COL.tinta, opacity: rayaOp }} />
      <Bajan t={t} />
      {F3.map((tx, i) => (
        <Termino key={"c" + i} x={COLX[i]} y={R3} de={tx} a={F3MAL[i]} v={i > 0 && enError ? rampa(t, M.sale10, 0.3) : 0} rol={ROL[i]}
          op={r3op(i) * filas} mal={enError && i > 0} brillo={pulso(t, M.resultado8, 1.2)} />
      ))}
      {/* comprobación con x = 1 */}
      <Tex x={490} y={640} tex={"x = 1"} tam={64} color={COL.lin} p={rampa(t, M.uno9 - 0.3, 0.3) * (1 - rampa(t, M.senal11 - 0.3, 0.3))} />
      <Tex x={490} y={740} tex={`(5+2-4)-(1-3+2)=3-0=\\textcolor{${COL.bien}}{3}`} tam={44} p={rampa(t, M.original9 - 0.2, 0.35) * (1 - rampa(t, M.senal11 - 0.3, 0.3))} />
      <Tex x={430} y={840} tex={`4+5-6=\\textcolor{${COL.bien}}{3}`} tam={58} p={rampa(t, M.resultado9 - 0.1, 0.35) * (1 - rampa(t, M.error10 - 0.3, 0.25))} />
      <Tex x={430} y={840} tex={`4-1-2=\\textcolor{${COL.error}}{1}`} tam={58} p={rampa(t, M.uno10 - 0.3, 0.35) * (1 - rampa(t, M.senal11 - 0.3, 0.3))} />
      <Sello x={760} y={840} bien txt="igual" p={rampa(t, M.tres9b - 0.1, 0.3) * (1 - rampa(t, M.error10 - 0.3, 0.25))} tam={38} giro={-4} />
      <Sello x={760} y={840} bien={false} txt="1 ≠ 3" p={rampa(t, M.no10 - 0.1, 0.3) * (1 - rampa(t, M.senal11 - 0.3, 0.3))} tam={38} giro={4} />
      {/* la señal */}
      <Tex x={490} y={680} tex={`-\\big(${c("cuad", "a")}+${c("lin", "b")}+${c("cte", "c")}\\big)=-${c("cuad", "a")}-${c("lin", "b")}-${c("cte", "c")}`} tam={66}
        p={rampa(t, M.senal11 + 0.2, 0.35) * (1 - rampa(t, M.ahora12 - 0.3, 0.3))} />
      <Sello x={490} y={810} bien txt="el menos llega a cada término" p={rampa(t, M.cada11 - 0.2, 0.3) * (1 - rampa(t, M.ahora12 - 0.3, 0.3))} tam={40} giro={-2} />
      {/* te toca */}
      <Tex x={490} y={300} tex={`(${c("cuad", "3x^2")}${c("lin", "-x")}${c("cte", "+7")})-(${c("cuad", "2x^2")}${c("lin", "+4x")}${c("cte", "-1")})`} tam={50} p={tocaOp} />
      <Tex x={490} y={420} tex={"=\\;?"} tam={80} p={tocaOp} />
      <Sello x={490} y={580} bien txt="te toca" p={rampa(t, M.ahora12, 0.3) * (1 - final)} tam={50} giro={-2} />
      <Chispas x={COLX[1]} y={R3} t={t} t0={M.resultado8} color="#FFF4C8" r={300} />
    </Pizarra>
  );

  const triste = (t > M.error10 && t < M.senal11) || (t > GANCHO + 0.3 && t < M.cinco2 - 0.6);
  const cara = triste ? "triste" : t > M.resultado8 - 0.2 && t < M.error10 ? "estrellas" : t > M.senal11 ? "feliz" : "tranquila";
  const levanta = Math.min(1, rampa(t, M.uno9 - 0.5, 0.3) * (1 - rampa(t, M.error10 - 0.2, 0.3)));
  return (
    <EscenaV3 cam={cam} mundo="despacho" t={t} dx={g.dx} dy={g.dy}>
      {piz}
      <Rotulo x={250} y={1110 - 40 * levanta} txt="x = 1" p={levanta} tam={60} fondo="#DDF6FA" giro={-5} />
      <Actor esp="zorro-gorra" x={250} y={1560} t={t} alto={440} semilla={3} cara={cara}
        bi={-110 * levanta - 60 * pulso(t, M.entra5, 1.0)} bd={-50 * pulso(t, M.ahora12 - 0.2, 1.2) - 70 * pulso(t, M.resultado8 - 0.1, 0.9)}
        ladeo={-7 * pulso(t, 0.2, 1.6) + 6 * pulso(t, M.ese3, 1.6) - 6 * pulso(t, M.no10 - 0.3, 1.2)}
        salto={70 * pulso(t, M.resultado8 - 0.1, 0.5) + 40 * pulso(t, M.tres9b, 0.45)} aplasta={0.12 * pulso(t, M.resultado8 - 0.3, 0.2)} />
      <Actor esp="conejo" x={840} y={1560} t={t} alto={440} semilla={7} cara={triste ? "triste" : t > M.resultado8 ? "feliz" : "tranquila"}
        bd={-80 * pulso(t, M.cuatro6 - 0.3, 1.0) - 80 * pulso(t, M.seis7 - 0.3, 1.0)} bi={-60 * pulso(t, M.cada11, 1.2)}
        ladeo={6 * pulso(t, M.tres3, 1.6) - 5 * pulso(t, M.opuesto4, 1.4)} salto={40 * pulso(t, M.resultado8, 0.45)} espejo />
    </EscenaV3>
  );
}

const pinta = (p, t) => <Uno t={t} />;

const [SFX, fx] = hazSfx();
fx(0.05, "pop-suave", 0.22); fx(0.25, "bocina-grave", 0.14);
fx(M.cinco2 - 0.5, "el-whoosh", 0.2); fx(M.cinco2 - 0.2, "tiza-larga", 0.22); fx(M.restas2, "tiza", 0.2);
sfxReto(fx, RETO.t0);
fx(M.opuesto4, "pop-suave", 0.2);
[M.m1, M.m2, M.m3].forEach((x) => { fx(x - 0.42, "whoosh", 0.18); fx(x, "el-encaje", 0.28); });
fx(M.m3 + 0.35, "papel", 0.16);
fx(M.juntas6 - 0.2, "tiza-larga", 0.2);
SUMAS.forEach(({ t: f }) => { fx(f(), "el-whoosh", 0.22); fx(f() + 0.4, "el-madera-cae", 0.28); });
fx(M.resultado8, "el-correcto", 0.32);
fx(M.uno9 - 0.4, "el-papel", 0.22); fx(M.original9, "tiza", 0.2); fx(M.tres9b - 0.1, "ding", 0.26);
fx(M.sale10 - 0.3, "desliza", 0.2); fx(M.uno10 - 0.3, "tiza", 0.2); fx(M.no10 - 0.1, "bocina-grave", 0.22);
fx(M.senal11 - 0.4, "whoosh", 0.18); fx(M.senal11 - 0.1, "el-encaje", 0.24); fx(M.senal11 + 0.2, "el-encaje", 0.24); fx(M.cada11 - 0.2, "el-sube", 0.22);
fx(M.ahora12 - 0.1, "ding-doble", 0.26); fx(M.resta12, "tiza", 0.22);
fx(VUELTA, "el-whoosh", 0.24); fx(VUELTA + 0.4, "pop-suave", 0.22);

const CLAVE = /^(opuesto|semejantes|términos?|cada|resultado|tres)[.,:;?…!¡»]*$/i;
export const DURACION = FIN;
export const RETO_SILENCIO = [RETO.t0 - 0.2, RETO.t0 + RETO_S];
export const EA05 = marcoLG({ T, planos: [{ tipo: "uno", desde: 0 }], pinta, sfx: SFX, clave: CLAVE, audio: "audio/ea05-restar.mp3", golpes: GOLPES, reto: RETO, musica: "musica" });
