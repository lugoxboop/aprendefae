/*
 * Precálculo · números reales · N12 «Números irracionales»: la diagonal del cuadrado de lado 1.
 * Formato: «FELICIDADES, HAS CREADO X» (concepto). Gancho: «todo largo es una fracción… esta diagonal, no» →
 *   Teo pone dos baldosas 1 × 1 (área 2) → las corta por la diagonal → 4 triángulos que se juntan con las
 *   esquinas rectas al centro: cuadrado de lado d y área 2 → d² = 2, d = √2 → 1,4² = 1,96 (corto),
 *   1,414² = 1,999396 (casi) → reto «¿con más cifras llegas?» → nunca: cifras sin fin y sin repetirse →
 *   «Felicidades: has creado un número irracional» → errores del plan (1/3 = 0,333… se repite: racional;
 *   π ≠ 22/7) → te toca (Gen «¿En qué conjunto cae?»).
 * Construcción fiel: dos cuadrados de lado 1, cortados por la diagonal, dan 4 triángulos rectángulos
 *   isósceles de catetos 1 e hipotenusa d; con los ángulos rectos al centro forman un cuadrado de lado d y
 *   área 2. Que ninguna fracción cumpla (a/b)² = 2 se AFIRMA (resultado clásico, Stewart §1.1); el video no
 *   pretende demostrarlo con decimales: los decimales solo muestran que no se alcanza con las cifras probadas.
 * Plan: temas/precalculo/numeros-reales/plan.md §2 N12 (VID de Jane: historia de la diagonal), errores E-N10.
 *   Decisión de Jane: Teo hace los cortes porque el acto físico (cortar y juntar baldosas) es la misma
 *   estructura que la matemática (regla 5); la recta y los decimales van solos en la pizarra.
 * Colores: área violeta (cuad), largos cian (lin), números sueltos en tinta/ámbar; coral solo error.
 * Fuente: sílabo FIGO201I (prof. Daniel Arbeláez), sesión 6; Stewart, Redlin y Watson, Precálculo 6.ª, §1.1.
 */
import { TINTA } from "../../comun/base.jsx";
import { crearTiempo, clamp01 } from "../../comun/tiempo.js";
import { hazSfx, mover } from "../../comun/Video.jsx";
import { EscenaV3, Rotulo, sfxReto, RETO_S } from "../../comun/v3.jsx";
import { Actor } from "../lg/piezas.jsx";
import { marcoLG, golpe } from "../lg/marco.jsx";
import { Chispas, Logro, rampa, pulso, lerp } from "../gpf/piezas.jsx";
import { Tex, Pizarra, Sello, Medida, COL, c } from "../pc/mate.jsx";
import DATOS from "./tiempos.json";

/* reto después de la escena 7 → su pausa va en extra[7] */
const T = crearTiempo(DATOS, { extra: [0.2, 0.3, 0.3, 0.3, 0.3, 0.3, 0.3, RETO_S + 0.5, 0.3, 0.35, 0.3, 0.3], cola: 1.9 });
const { E, W } = T;
const M = {
  fraccion1: W(1, "fracción,"), verdad: W(1, "¿verdad?"), diagonal1: W(1, "diagonal,"), no1: W(1, "no."),
  teo2: W(2, "Teo"), baldosas: W(2, "baldosas"), area2: W(2, "Área"), dos2: W(2, "dos."),
  corta: W(3, "corta"), diagonal3: W(3, "diagonal:"), cuatro3: W(3, "cuatro"),
  junta: W(4, "junta"), centro: W(4, "centro:"), cuadrado4: W(4, "cuadrado"), lado4: W(4, "lado"), area4: W(4, "área,"), dos4: W(4, "dos."),
  entonces: W(5, "Entonces"), raiz: W(5, "raíz"),
  uno6: W(6, "Uno"), noventa: W(6, "noventa"), corto: W(6, "corto."),
  uno7: W(7, "Uno"), nueve7: W(7, "nueve"), casi: W(7, "Casi."), con7: W(7, "¿Con"),
  nunca: W(8, "Nunca."), cifras8: W(8, "cifras"), repetirse: W(8, "repetirse:"), ninguna: W(8, "ninguna"),
  felic: W(9, "Felicidades:"), irracional9: W(9, "irracional."), decimal9: W(9, "decimal"), periodico: W(9, "periódico."),
  ojo: W(10, "Ojo:"), tercio: W(10, "tercio"), cero10: W(10, "cero"), repite: W(10, "repite."), racional10: W(10, "racional."),
  pi: W(11, "pi"), veintidos: W(11, "veintidós"), acerca: W(11, "acerca."),
  ahora: W(12, "Ahora"), irracionales12: W(12, "irracionales."),
};
const RETO = { t0: E(7) + 0.15, a: "Sí, con más cifras", b: "Nunca", gana: "b", y: 620, pregunta: "¿Llegas exacto a 2?" };
const FIN = T.DURACION_S;
const VUELTA = FIN - 1.7;

/* ── Geometría de las baldosas (px del cuadro): lado 1 = 250 px ── */
const U = 250;
const A0 = { x: 140, y: 900 }, B0 = { x: 140 + U + 30, y: 900 };
const C = { x: 410, y: 1090 };                 // centro del cuadrado nuevo (rombo de lado U·√2)
/* cada triángulo: ángulo recto en (x, y), catetos (U,0) y (0,U) girados g grados */
const TRI = [
  { ini: { x: A0.x + U, y: A0.y, g: 90 }, fin: { ...C, g: 90 }, d: 0 },
  { ini: { x: A0.x, y: A0.y + U, g: -90 }, fin: { ...C, g: -90 }, d: 0.12 },
  { ini: { x: B0.x + U, y: B0.y, g: 90 }, fin: { ...C, g: 180 }, d: 0.24 },
  { ini: { x: B0.x, y: B0.y + U, g: -90 }, fin: { ...C, g: 0 }, d: 0.36 },
];
const curva = (p) => { p = clamp01(p); return p < 0.5 ? 4 * p * p * p : 1 - Math.pow(-2 * p + 2, 3) / 2; };

const GOLPES = [{ t: M.no1, f: 0.5 }, { t: M.baldosas + 0.3, f: 0.4 }, { t: M.corta + 0.2, f: 0.45 }, { t: M.centro, f: 0.6 }, { t: M.raiz, f: 0.5 },
  { t: M.corto, f: 0.35 }, { t: RETO.t0 + RETO_S, f: 0.6 }, { t: M.felic, f: 0.8 }, { t: M.repite, f: 0.4 }, { t: M.acerca - 0.3, f: 0.4 }, { t: VUELTA + 1.1, f: 0.4 }];
const im = golpe(GOLPES);

function Piso() {
  return <div style={{ position: "absolute", left: 30, top: 720, width: 760, height: 740, borderRadius: 26, background: "#D8D2C6", border: `7px solid ${TINTA}`,
    boxShadow: "inset 0 0 0 10px #CFC8BA, 14px 18px 0 rgba(30,18,10,.25)", backgroundImage: "linear-gradient(rgba(42,30,23,.07) 2px, transparent 2px), linear-gradient(90deg, rgba(42,30,23,.07) 2px, transparent 2px)", backgroundSize: "50px 50px" }} />;
}

/* triángulo con volumen y sombra en el piso; alza = cuánto sube en el vuelo */
function Triangulo({ x, y, g, alza = 0, brillo = 0 }) {
  const pts = `0,0 ${U},0 0,${U}`;
  return (
    <svg style={{ position: "absolute", left: 0, top: 0, overflow: "visible", pointerEvents: "none" }} width={1} height={1}>
      <polygon points={pts} transform={`translate(${x + 10 + alza * 0.2} ${y + 14 + alza * 0.5}) rotate(${g})`} fill={`rgba(30,18,10,${0.28 * (1 - Math.min(0.6, alza / 300))})`} style={{ filter: `blur(${4 + alza / 25}px)` }} />
      <g transform={`translate(${x} ${y - alza}) rotate(${g})`}>
        <polygon points={pts} fill={COL.cuad} stroke={TINTA} strokeWidth="5" strokeLinejoin="round" style={{ filter: brillo > 0.01 ? `drop-shadow(0 0 ${26 * brillo}px ${COL.cuad})` : "none" }} />
        <polygon points={`8,8 ${U * 0.55},8 8,${U * 0.55}`} fill="rgba(255,255,255,.22)" />
        {/* la marca del ángulo recto */}
        <polyline points="0,34 34,34 34,0" fill="none" stroke={TINTA} strokeWidth="4" opacity=".6" />
      </g>
    </svg>
  );
}
function Baldosa({ x, y, p = 1, alza = 0, brillo = 0, diag = 0, corte = 0 }) {
  if (p <= 0) return null;
  return (<>
    <div style={{ position: "absolute", left: x + 10, top: y + 14, width: U, height: U, borderRadius: 10, background: "rgba(30,18,10,.3)", filter: "blur(5px)", opacity: Math.min(1, p) * (1 - Math.min(0.6, alza / 300)) }} />
    <div style={{ position: "absolute", left: x, top: y - alza, width: U, height: U, borderRadius: 10, background: COL.cuad, border: `5px solid ${TINTA}`, opacity: Math.min(1, p * 2),
      boxShadow: `inset 6px 6px 0 rgba(255,255,255,.35), inset -6px -6px 0 rgba(0,0,0,.18)${brillo ? `, 0 0 ${30 * brillo}px ${COL.cuad}` : ""}` }}>
      <svg style={{ position: "absolute", left: -5, top: -5, overflow: "visible" }} width={U} height={U}>
        {diag > 0 && <line x1="0" y1="0" x2={U * diag} y2={U * diag} stroke={COL.lin} strokeWidth="12" strokeLinecap="round" style={{ filter: `drop-shadow(0 0 10px ${COL.lin})` }} />}
        {corte > 0 && <line x1="0" y1="0" x2={U * corte} y2={U * corte} stroke={TINTA} strokeWidth="6" strokeDasharray="16 10" />}
      </svg>
    </div>
  </>);
}

/* √2 = 1,41421356… cifra por cifra (ninguna se repite en bloque) */
const CIFRAS = "41421356237309504880168872";

function Uno({ t }) {
  const g = im(t);
  const cam = mover(t, { s: 1.04, x: 520, y: 1020 }, [
    { a: M.teo2 - 0.3, b: M.teo2 + 0.6, s: 1.0, x: 540, y: 1000 },
    { a: M.junta - 0.3, b: M.junta + 0.6, s: 1.06, x: 500, y: 1040 },
    { a: M.entonces - 0.3, b: M.entonces + 0.5, s: 1.0, x: 540, y: 930 },
    { a: M.nunca - 0.3, b: M.nunca + 0.5, s: 1.04, x: 540, y: 880 },
    { a: M.ojo - 0.3, b: M.ojo + 0.5, s: 1.0, x: 540, y: 930 },
    { a: VUELTA - 0.2, b: VUELTA + 0.6, s: 1.04, x: 520, y: 1020 },
  ]);
  const final = rampa(t, VUELTA + 0.3, 0.4);
  const sale = (a) => 1 - rampa(t, a, 0.3);
  const enError = t > M.ojo - 0.2 && t < M.ahora - 0.2;
  const enLogro = t > M.felic - 0.1 && t < M.ojo - 0.3;

  /* ── el piso: baldosas → triángulos → cuadrado nuevo ── */
  const cortado = t > M.corta + 0.5 && t < VUELTA + 1.0;
  const pJ = (d) => curva((t - M.junta + 0.2 - d) / 1.1);          // ida al centro
  const pV = (d) => curva((t - VUELTA - d * 0.5) / 0.9);           // vuelta a las baldosas (bucle)
  const tris = TRI.map((k) => {
    const p = t < VUELTA ? pJ(k.d) : 1 - pV(k.d);
    const vuelo = Math.sin(Math.PI * p);
    return { x: lerp(k.ini.x, k.fin.x, p), y: lerp(k.ini.y, k.fin.y, p), g: lerp(k.ini.g, k.fin.g, p), alza: 140 * vuelo };
  });
  const formado = t > M.centro - 0.1 && t < VUELTA;
  const brilloForma = pulso(t, M.area4 - 0.2, 1.1) + 0.6 * pulso(t, M.felic, 1.2);
  const corte = rampa(t, M.corta - 0.1, 0.5) * (1 - rampa(t, VUELTA + 0.9, 0.3));
  const piso = (<>
    {!cortado && (<>
      <Baldosa x={A0.x} y={A0.y} p={1} diag={(1 - rampa(t, M.teo2 - 0.2, 0.3)) + rampa(t, VUELTA + 0.9, 0.4)} corte={corte}
        brillo={0.6 * pulso(t, M.area2 - 0.1, 1.0)} />
      <Baldosa x={B0.x} y={B0.y} p={t > VUELTA ? 1 - rampa(t, VUELTA + 1.0, 0.35) : rampa(t, M.baldosas - 0.3, 0.4)} alza={t > VUELTA ? 200 * rampa(t, VUELTA + 1.0, 0.35) : 160 * (1 - curva(rampa(t, M.baldosas - 0.3, 0.5)))} corte={corte}
        brillo={0.6 * pulso(t, M.area2 - 0.1, 1.0)} />
    </>)}
    {cortado && tris.map((k, i) => <Triangulo key={i} {...k} brillo={formado ? brilloForma : 0} />)}
    {/* cuadrado nuevo: su lado es la diagonal (cian) */}
    {formado && (
      <svg style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }} width={1} height={1}>
        <polygon points={`${C.x + U},${C.y} ${C.x},${C.y + U} ${C.x - U},${C.y} ${C.x},${C.y - U}`} fill="none" stroke={COL.lin} strokeWidth="11" strokeLinejoin="round"
          strokeDasharray={4 * U * 1.415} strokeDashoffset={4 * U * 1.415 * (1 - rampa(t, M.lado4 - 0.3, 0.7))} style={{ filter: `drop-shadow(0 0 10px ${COL.lin})` }} />
      </svg>
    )}
    {/* medidas */}
    <Medida x={A0.x} y={A0.y - 30} largo={U} tex={c("cte", "1")} p={rampa(t, M.baldosas, 0.3) * sale(M.corta - 0.2)} tam={54} />
    <Medida x={A0.x - 30} y={A0.y} largo={U} vertical tex={c("cte", "1")} p={rampa(t, M.baldosas + 0.2, 0.3) * sale(M.corta - 0.2)} tam={54} />
    <Rotulo x={A0.x + U / 2 + 10} y={A0.y + U + 70} txt="¿fracción?" p={sale(M.teo2 - 0.2) + (t > VUELTA + 1.0 ? rampa(t, VUELTA + 1.0, 0.3) : 0)} tam={40} fondo="#D9F3F8" giro={-3} />
    <Rotulo x={A0.x + U + 15} y={A0.y + U + 70} txt="área total: 2" p={rampa(t, M.area2 - 0.2, 0.3) * sale(M.corta - 0.2)} tam={42} fondo="#E9E1FF" giro={2} />
    <Rotulo x={C.x + U * 0.5 + 40} y={C.y - U * 0.5 - 40} txt="d" p={rampa(t, M.lado4 - 0.1, 0.3) * sale(VUELTA - 0.3)} tam={60} fondo="#D9F3F8" giro={-8} />
    <Rotulo x={C.x} y={C.y} txt={t > M.raiz - 0.1 ? "área 2 · lado √2" : "área 2"} p={rampa(t, M.area4 - 0.1, 0.3) * sale(VUELTA - 0.3)} tam={t > M.raiz - 0.1 ? 34 : 46} fondo="#E9E1FF" />
    <Chispas x={C.x} y={C.y} t={t} t0={M.centro} color={COL.cuad} r={300} />
    <Chispas x={A0.x + U} y={A0.y + U / 2} t={t} t0={M.corta + 0.3} color={COL.tinta} r={160} />
  </>);

  /* ── la pizarra ── */
  const nCif = Math.floor(clamp01((t - M.nunca - 0.2) / 4.6) * 18);
  const raiz2 = `\\sqrt{2}=1{,}${CIFRAS.slice(0, Math.max(5, Math.min(18, nCif)))}\\ldots`;
  const piz = (
    <Pizarra x={50} y={96} w={980} h={560} marco={enError ? COL.error : undefined}>
      <Tex x={490} y={210} tex={`${c("lin", "d")}=\\dfrac{?}{?}`} tam={110} p={sale(M.teo2 - 0.2) + (t > VUELTA ? final : 0)} />
      <Tex x={490} y={210} tex={`1\\times 1+1\\times 1=${c("cuad", "2")}`} tam={86} p={rampa(t, M.area2 - 0.2, 0.35) * sale(M.dos4 - 0.4)} />
      <Tex x={490} y={210} tex={`${c("lin", "d")}^2=${c("cuad", "2")}`} tam={110} p={rampa(t, M.dos4 - 0.3, 0.35) * sale(M.raiz - 0.2)} />
      <Tex x={490} y={210} tex={`${c("lin", "d")}=${c("lin", "\\sqrt{2}")}`} tam={120} p={rampa(t, M.raiz - 0.1, 0.35) * sale(M.uno6 - 0.3)} halo={pulso(t, M.raiz, 1.0) > 0.1 ? COL.lin : undefined} />
      {/* los intentos */}
      <Tex x={490} y={170} tex={`1{,}4^2=1{,}96`} tam={88} p={rampa(t, M.uno6 - 0.1, 0.35) * sale(M.nunca - 0.3)} />
      <Sello x={800} y={228} bien={false} txt="corto" p={rampa(t, M.corto - 0.3, 0.3) * sale(M.nunca - 0.3)} tam={38} giro={4} />
      <Tex x={490} y={330} tex={`1{,}414^2=1{,}999396`} tam={88} p={rampa(t, M.uno7 - 0.1, 0.35) * sale(M.nunca - 0.3)} />
      <Sello x={790} y={410} bien={false} txt="casi" p={rampa(t, M.casi - 0.3, 0.3) * sale(M.nunca - 0.3)} tam={38} giro={-4} />
      {/* nunca: cifras sin fin */}
      <Tex x={490} y={190} tex={raiz2} tam={nCif > 12 ? 58 : 66} p={rampa(t, M.nunca - 0.1, 0.3) * sale(M.ojo - 0.3)} />
      <Sello x={490} y={320} bien={false} txt="sin fin y sin repetirse" p={rampa(t, M.repetirse - 0.5, 0.3) * sale(M.felic - 0.3)} tam={40} giro={-2} />
      <Tex x={490} y={440} tex={`${c("lin", "\\sqrt{2}")}\\neq\\dfrac{a}{b}`} tam={84} p={rampa(t, M.ninguna - 0.2, 0.35) * sale(M.felic - 0.3)} />
      <Tex x={490} y={380} tex={`\\text{decimal infinito}\\;\\textbf{no}\\;\\text{periódico}`} tam={54} p={rampa(t, M.decimal9 - 0.1, 0.35) * sale(M.ojo - 0.3)} />
      {/* errores del plan */}
      <Tex x={490} y={150} tex={`\\dfrac{1}{3}=0{,}333\\ldots=0{,}\\overline{3}`} tam={78} p={rampa(t, M.tercio - 0.1, 0.35) * sale(M.ahora - 0.3)} />
      <Sello x={490} y={260} bien txt="se repite: racional" p={rampa(t, M.repite - 0.3, 0.3) * sale(M.ahora - 0.3)} tam={40} giro={-2} />
      <Tex x={490} y={360} tex={`\\pi=3{,}14159\\ldots`} tam={66} p={rampa(t, M.pi - 0.2, 0.35) * sale(M.ahora - 0.3)} />
      <Tex x={490} y={450} tex={`\\tfrac{22}{7}=3{,}\\textcolor{${COL.error}}{\\overline{142857}}`} tam={66} p={rampa(t, M.veintidos - 0.1, 0.35) * sale(M.ahora - 0.3)} />
      <Sello x={830} y={500} bien={false} txt="≠ π" p={rampa(t, M.acerca - 0.6, 0.3) * sale(M.ahora - 0.3)} tam={40} giro={5} />
      {/* te toca */}
      <Tex x={490} y={210} tex={`\\sqrt{4}\\quad \\sqrt{5}\\quad 0{,}25\\quad \\pi`} tam={92} p={rampa(t, M.ahora - 0.1, 0.4) * sale(VUELTA)} />
      <Sello x={490} y={380} bien txt="te toca: ¿cuáles son irracionales?" p={rampa(t, M.ahora, 0.3) * sale(VUELTA)} tam={40} giro={-2} />
    </Pizarra>
  );

  const cara = t < M.no1 - 0.3 || t > VUELTA + 0.8 ? "tranquila" : t < M.teo2 ? "triste" : enLogro ? "estrellas" : t > RETO.t0 - 0.9 && t < M.nunca ? "tranquila"
    : t > M.nunca && t < M.felic ? "triste" : enError ? "tranquila" : "feliz";
  const empuja = pulso(t, M.baldosas - 0.3, 0.9) + pulso(t, M.corta - 0.2, 1.0) + pulso(t, M.junta - 0.2, 1.1) + pulso(t, VUELTA - 0.2, 0.9);
  return (
    <EscenaV3 cam={cam} mundo="taller" t={t} dx={g.dx} dy={g.dy}>
      {piz}
      <Piso />
      {piso}
      <Logro t={t} t0={M.felic - 0.05} hasta={M.decimal9} termino="número irracional" y={430} tam={64} />
      <Actor esp="zorro-gorra" x={920} y={1560} t={t} alto={470} semilla={3} cara={cara}
        bd={-85 * empuja - 60 * pulso(t, M.ahora - 0.2, 1.2)} bi={-60 * pulso(t, M.felic - 0.1, 1.4) - 40 * pulso(t, M.uno6, 1.0)}
        ladeo={-7 * pulso(t, M.verdad - 0.2, 1.3) + 6 * pulso(t, M.casi - 0.3, 1.3) - 5 * pulso(t, M.pi - 0.2, 1.2)}
        salto={80 * pulso(t, M.centro - 0.1, 0.55) + 70 * pulso(t, M.felic, 0.5)} aplasta={0.12 * pulso(t, M.centro - 0.3, 0.2)} espejo />
    </EscenaV3>
  );
}

const pinta = (p, t) => <Uno t={t} />;

const [SFX, fx] = hazSfx();
fx(0.05, "el-bloque-cae", 0.2);
fx(M.diagonal1 - 0.4, "tiza-larga", 0.22); fx(M.no1 - 0.1, "bocina-grave", 0.16);
fx(M.baldosas - 0.3, "el-whoosh", 0.22); fx(M.baldosas + 0.25, "el-madera-cae", 0.3);
fx(M.area2 - 0.2, "pop-suave", 0.22);
fx(M.corta - 0.15, "tijera", 0.32); fx(M.corta + 0.3, "el-serrucho", 0.18);
fx(M.junta - 0.2, "el-whoosh", 0.26); [0, 0.12, 0.24, 0.36].forEach((d) => fx(M.junta + 0.85 + d, "el-encaje", 0.22));
fx(M.centro, "el-correcto", 0.26); fx(M.lado4 - 0.3, "tiza-larga", 0.22); fx(M.area4 - 0.1, "pop-suave", 0.22);
fx(M.dos4 - 0.3, "el-marcador", 0.2); fx(M.raiz - 0.1, "ding", 0.26);
fx(M.uno6 - 0.1, "tiza", 0.22); fx(M.corto - 0.3, "el-hueco", 0.2);
fx(M.uno7 - 0.1, "tiza", 0.22); fx(M.casi - 0.3, "el-hueco", 0.2);
sfxReto(fx, RETO.t0);
fx(M.nunca - 0.1, "rebobina", 0.2); fx(M.cifras8, "el-tictac", 0.16); fx(M.repetirse - 0.5, "bocina-grave", 0.18); fx(M.ninguna - 0.2, "el-marcador", 0.2);
fx(M.felic - 0.1, "el-logro", 0.36); fx(M.decimal9 - 0.1, "pop-suave", 0.22);
fx(M.ojo - 0.1, "bocina-grave", 0.2); fx(M.tercio - 0.1, "tiza", 0.22); fx(M.repite - 0.3, "ding", 0.22);
fx(M.pi - 0.2, "tiza", 0.22); fx(M.veintidos - 0.1, "tiza", 0.22); fx(M.acerca - 0.6, "el-hueco", 0.2);
fx(M.ahora - 0.1, "ding-doble", 0.26);
fx(VUELTA, "el-whoosh", 0.24); fx(VUELTA + 0.9, "el-encaje", 0.22); fx(VUELTA + 1.1, "el-encaje", 0.24);

const CLAVE = /^(diagonal|fracción|raíz|irracional|infinito|periódico|racional|repite|nunca)[.,:;?…!¡»]*$/i;
export const DURACION = FIN;
export const RETO_SILENCIO = [RETO.t0 - 0.2, RETO.t0 + RETO_S];
export const NR12F = marcoLG({ T, planos: [{ tipo: "uno", desde: 0 }], pinta, sfx: SFX, clave: CLAVE, audio: "audio/nr12f-irracionales.mp3", golpes: GOLPES, reto: RETO, musica: "musica" });
