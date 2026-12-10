/*
 * Cálculo 1 (FIGRI) · T3 «Felicidades, has creado una función» (concepto).
 * Fuente: programa del curso, sesión 6 (31-jul): «Funciones, conceptos generales. Cuatro maneras de
 *   representar una función: verbal, tabular, gráfica y algebraica», Stewart, Cálculo. Trascendentes tempranas, 7.ª ed., §1.1.
 * Datos ilustrativos de un municipio (miles de habitantes): 2020 → 120, 2021 → 123, 2022 → 124, 2023 → 123.
 *   Fórmula que los produce exactamente: P(t) = 124 − (t − 2)², t = años desde 2020.
 * La idea fiel: a cada entrada, exactamente una salida; dos entradas pueden compartir salida.
 */
import { MANGO, TINTA } from "../../comun/base.jsx";
import { crearTiempo } from "../../comun/tiempo.js";
import { hazSfx, mover } from "../../comun/Video.jsx";
import { EscenaV3, Rotulo, sfxReto, RETO_S } from "../../comun/v3.jsx";
import { Actor } from "../lg/piezas.jsx";
import { marcoLG, golpe } from "../lg/marco.jsx";
import { Chispas, Logro } from "../gpf/piezas.jsx";
import { Sello } from "../pc/mate.jsx";
import { Grafica, Tabla, Tex, Panel, Papel, ROL, col, COL, rampa, sale, pulso, lerp, rebote } from "../c1/kit.jsx";
import DATOS from "./tiempos.json";

const T = crearTiempo(DATOS, { extra: [0.2, 0.3, 0.3, 0.3, 0.3, 0.35, RETO_S + 0.5, 0.35, 0.35, 0.3, 0.3], cola: 1.7 });
const { S, E, W } = T;
const M = {
  censo: W(1, "censo"), dos1: W(1, "dos"), nadie: W(1, "nadie."),
  ramiro: W(2, "Ramiro"), colegios: W(2, "colegios"), poblacion2: W(2, "población"),
  lado3: W(3, "lado,"), entradas: W(3, "entradas."),
  otro: W(4, "otro,"), salidas: W(4, "salidas."),
  une: W(5, "une"), sola: W(5, "sola"), regla5: W(5, "regla"), duda: W(5, "duda."),
  misma6: W(6, "misma"), rompe: W(6, "rompe"),
  no7: W(7, "No:"), compartir: W(7, "compartir"), prohibido: W(7, "prohibido"), dos7: W(7, "dos."),
  felic: W(8, "Felicidades:"), funcion8: W(8, "función."), exacta: W(8, "exactamente"),
  frase: W(9, "frase,"), tabla: W(9, "tabla,"), grafica: W(9, "gráfica"), formula: W(9, "fórmula."), misma9: W(9, "misma"),
  pupitres: W(10, "pupitres"),
  ahora: W(11, "Ahora"),
};
const RETO = { t0: E(6) + 0.15, a: "Sí, la rompe", b: "No la rompe", gana: "b", y: 1010, pregunta: "Dos años → 123 mil" };
const FIN = T.DURACION_S;

const ANOS = [2020, 2021, 2022, 2023], POB = [120, 123, 124, 123];
const SAL = [120, 123, 124];                     // salidas distintas (columna derecha)
const yFila = (k) => 300 + k * 150;
const ySal = (v) => yFila(SAL.indexOf(v)) + 75;  // las salidas, centradas entre filas
const GOLPES = [{ t: M.dos1, f: 0.5 }, { t: M.duda, f: 0.4 }, { t: RETO.t0 + RETO_S, f: 0.6 }, { t: M.dos7, f: 0.5 }, { t: M.felic + 0.2, f: 0.9 }];
const im = golpe(GOLPES);
const PLANOS = [{ tipo: "uno", desde: 0 }];

function Ficha({ x, y, txt, color, p, brillo = 0, ancho = 230, sub }) {
  if (p <= 0) return null;
  const q = Math.min(1, p);
  const alza = (1 - sale(q)) * 260;
  return (<>
    <div style={{ position: "absolute", left: x - ancho / 2 + 8, top: y - 50 + 14, width: ancho, height: 100, borderRadius: 18, background: `rgba(0,0,0,${0.35 * q})`, filter: "blur(5px)" }} />
    <div style={{ position: "absolute", left: x - ancho / 2, top: y - 50 - alza, width: ancho, height: 100, borderRadius: 18, background: color, border: `6px solid ${TINTA}`,
      boxShadow: `inset 6px 6px 0 rgba(255,255,255,.3)${brillo ? `, 0 0 ${36 * brillo}px ${color}` : ""}`, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center",
      fontFamily: "Sora", fontWeight: 800, fontSize: 50, color: "#121418", transform: `scale(${1 + 0.08 * brillo})`, opacity: Math.min(1, q * 3) }}>
      {txt}{sub && <span style={{ fontSize: 24, marginTop: -6 }}>{sub}</span>}
    </div>
  </>);
}

function Flecha({ x1, y1, x2, y2, p, color = COL.tinta, guion }) {
  if (p <= 0) return null;
  const q = sale(Math.min(1, p));
  const xe = lerp(x1, x2, q), ye = lerp(y1, y2, q);
  const a = Math.atan2(y2 - y1, x2 - x1);
  return (
    <svg width="1080" height="1935" style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}>
      <line x1={x1} y1={y1} x2={xe} y2={ye} stroke={color} strokeWidth={9} strokeLinecap="round" strokeDasharray={guion ? "18 14" : "none"} />
      {q > 0.9 && <polygon points={`${x2},${y2} ${x2 - 30 * Math.cos(a - 0.4)},${y2 - 30 * Math.sin(a - 0.4)} ${x2 - 30 * Math.cos(a + 0.4)},${y2 - 30 * Math.sin(a + 0.4)}`} fill={color} />}
    </svg>
  );
}

function Uno({ t }) {
  const g = im(t);
  const cam = mover(t, { s: 1.0, x: 540, y: 900 }, [
    { a: M.lado3 - 0.3, b: M.lado3 + 0.5, s: 1.05, x: 520, y: 800 },
    { a: M.felic - 0.4, b: M.felic + 0.3, s: 1.0, x: 540, y: 900 },
  ]);
  const enReto = t > RETO.t0 - 0.9 && t < RETO.t0 + RETO_S + 2.6;
  const finSale = 1 - rampa(t, FIN - 1.5, 0.9);
  /* fase de las 4 representaciones */
  const cuatro = rampa(t, M.frase - 0.5, 0.4) * (1 - rampa(t, M.ahora + 0.4, 0.5));
  const mapa = (1 - cuatro) * rampa(t, M.lado3 - 0.5, 0.3) * finSale;
  /* el censo del gancho (y del bucle) */
  const censo = (1 - rampa(t, M.ramiro - 0.2, 0.4)) + rampa(t, FIN - 1.4, 0.6);
  const XE = 260, XS = 800;
  const fichas = ANOS.map((a, k) => <Ficha key={"e" + a} x={XE} y={yFila(k)} txt={a} color={COL.cuad} p={rampa(t, M.lado3 - 0.2 + k * 0.18, 0.45) * mapa} brillo={k === 1 || k === 3 ? pulso(t, M.misma6 - 0.2, 1.4) : 0} />);
  const salidas = SAL.map((v, k) => <Ficha key={"s" + v} x={XS} y={ySal(v)} txt={v} sub="mil hab." color={COL.cte} p={rampa(t, M.otro - 0.2 + k * 0.18, 0.45) * mapa} brillo={v === 123 ? pulso(t, M.misma6 - 0.2, 1.4) + pulso(t, M.compartir - 0.3, 1.2) : 0} ancho={210} />);
  const flechas = ANOS.map((a, k) => <Flecha key={"f" + a} x1={XE + 125} y1={yFila(k)} x2={XS - 115} y2={ySal(POB[k])} p={rampa(t, M.une + k * 0.35, 0.5) * mapa} color={POB[k] === 123 && t > M.misma6 - 0.3 && t < M.prohibido ? MANGO : COL.tinta} />);
  /* lo prohibido: 2021 con dos salidas */
  const prohP = rampa(t, M.prohibido - 0.2, 0.4) * (1 - rampa(t, M.felic - 0.4, 0.3)) * mapa;
  const prohibido = prohP > 0 && (<>
    <Ficha x={XS} y={ySal(124) + 170} txt="131" sub="mil hab." color="#F6C9B9" p={prohP} ancho={210} />
    <Flecha x1={XE + 125} y1={yFila(1)} x2={XS - 115} y2={ySal(124) + 170} p={rampa(t, M.prohibido + 0.1, 0.5) * prohP} color={COL.error} guion />
    <Sello x={560} y={ySal(124) + 240} bien={false} txt="una entrada, dos salidas" p={rampa(t, M.dos7 - 0.3, 0.3) * prohP} tam={40} />
  </>);
  /* las cuatro maneras */
  const P = (x) => 124 - (x - 2) * (x - 2);
  const rep = cuatro > 0 && (<>
    <Panel x={50} y={140} w={480} h={380} p={rampa(t, M.frase - 0.3, 0.35) * cuatro}>
      <div style={{ position: "absolute", left: 30, top: 24, fontFamily: "Sora", fontWeight: 800, fontSize: 30, color: COL.tinta2 }}>FRASE</div>
      <div style={{ position: "absolute", left: 30, right: 30, top: 90, fontFamily: "Sora", fontWeight: 700, fontSize: 40, lineHeight: 1.25, color: COL.tinta }}>La población del municipio en cada año</div>
    </Panel>
    <Tabla x={560} y={140} cols={["\\text{año}", "\\text{mil}"]} filas={ANOS.map((a, k) => [a, POB[k]])} anchos={[220, 210]} alto={70} tam={40} colorCol={[COL.cuad, COL.cte]} p={rampa(t, M.tabla - 0.3, 0.35) * cuatro} pf={(i) => rampa(t, M.tabla + i * 0.1, 0.3)} />
    <Grafica x={50} y={560} w={480} h={420} dom={[-0.5, 3.6]} ran={[117, 126]} p={rampa(t, M.grafica - 0.3, 0.35) * cuatro} cero={false} margen={{ l: 80, r: 24, t: 30, b: 60 }}
      ticks={{ x: [[0, "2020"], [3, "2023"]], y: [[120, "120"], [124, "124"]] }}
      puntos={POB.map((v, k) => ({ x: k, y: v, p: rampa(t, M.grafica + k * 0.12, 0.3), color: COL.cte, r: 16 }))} />
    <Panel x={560} y={560} w={470} h={420} p={rampa(t, M.formula - 0.3, 0.35) * cuatro}>
      <div style={{ position: "absolute", left: 30, top: 24, fontFamily: "Sora", fontWeight: 800, fontSize: 30, color: COL.tinta2 }}>FÓRMULA</div>
      <Tex x={235} y={200} tex={`${col("y", "P")}(${col("x", "t")}) = 124-(${col("x", "t")}-2)^2`} tam={44} />
      <Tex x={235} y={300} tex={`\\scriptsize ${col("x", "t")}\\text{: años desde 2020}`} tam={44} color={COL.tinta2} />
    </Panel>
    <Rotulo x={540} y={1040} txt="la misma función" p={rampa(t, M.misma9 - 0.3, 0.3) * cuatro} tam={50} fondo="#FFF0C8" giro={-2} />
  </>);
  const cara = t < M.ramiro ? "triste" : enReto ? "tranquila" : t > M.prohibido - 0.1 && t < M.felic - 0.3 ? "triste" : t > M.felic - 0.2 && t < M.felic + 2.4 ? "estrellas" : t > M.duda ? "feliz" : "tranquila";
  return (
    <EscenaV3 cam={cam} mundo="despacho" t={t} dx={g.dx} dy={g.dy}>
      {/* el censo con dos resultados (gancho y bucle) */}
      <Papel x={220} y={260} w={640} h={560} p={Math.min(1, censo) * rampa(t, 0, 0.25)} giro={-3} alza={0}>
        <div style={{ position: "absolute", left: 40, top: 30, fontFamily: "Sora", fontWeight: 800, fontSize: 52, color: TINTA }}>CENSO 2021</div>
        <div style={{ position: "absolute", left: 40, top: 130, fontFamily: "Sora", fontWeight: 700, fontSize: 44, color: TINTA }}>Población:</div>
        <div style={{ position: "absolute", left: 40, top: 210, fontFamily: "Sora", fontWeight: 800, fontSize: 84, color: "#2F5D8C" }}>123 mil</div>
        <div style={{ position: "absolute", left: 40, top: 330, fontFamily: "Sora", fontWeight: 800, fontSize: 84, color: "#B5533C", opacity: rampa(t, M.dos1 - 0.2, 0.3) + rampa(t, FIN - 1.0, 0.3) }}>131 mil</div>
      </Papel>
      <Sello x={560} y={760} bien={false} txt="¿cuál de los dos?" p={rampa(t, M.dos1, 0.3) * (1 - rampa(t, M.ramiro - 0.3, 0.3))} tam={48} />
      <Panel x={60} y={150} w={960} h={830} p={mapa * (1 - cuatro)}>{null}</Panel>
      <Tex x={XE} y={190} tex={col("x", "\\text{entradas}")} tam={50} p={rampa(t, M.entradas - 0.3, 0.3) * mapa} />
      <Tex x={XS} y={190} tex={col("y", "\\text{salidas}")} tam={50} p={rampa(t, M.salidas - 0.3, 0.3) * mapa} />
      {flechas}{fichas}{salidas}{prohibido}
      <Sello x={540} y={1040} bien txt="dos entradas, una salida: vale" p={rampa(t, M.compartir - 0.2, 0.3) * (1 - rampa(t, M.prohibido - 0.3, 0.3))} tam={40} />
      {rep}
      <Rotulo x={540} y={1120} txt="2022 → 124 mil habitantes: con eso se planean los pupitres" p={rampa(t, M.pupitres - 0.4, 0.3) * (1 - rampa(t, M.ahora - 0.1, 0.3))} tam={38} fondo="#FFF0C8" giro={1} />
      <Actor esp="panda-traje" x={910} y={1580} t={t} alto={440} semilla={3} cara={cara}
        bd={-80 * pulso(t, M.ramiro - 0.2, 1.2) - 70 * (pulso(t, M.lado3 - 0.3, 0.9) + pulso(t, M.otro - 0.3, 0.9) + pulso(t, M.une - 0.2, 1.2))}
        bi={-60 * pulso(t, M.felic, 1.3)} ladeo={-7 * pulso(t, M.nadie - 0.4, 1.2) + 7 * pulso(t, M.rompe - 0.3, 1.4)}
        salto={100 * pulso(t, M.felic + 0.05, 0.55) + 30 * pulso(t, M.duda, 0.4)} aplasta={0.12 * pulso(t, M.felic - 0.15, 0.2)} espejo />
      <Logro t={t} t0={M.felic - 0.05} hasta={M.frase - 0.5} termino="una función" nombre="una entrada → una sola salida" y={1080} tam={150} ancho={42} />
      <Chispas x={540} y={1080} t={t} t0={M.felic} color={MANGO} r={360} />
    </EscenaV3>
  );
}

const pinta = (p, t) => <Uno t={t} />;

const [SFX, fx] = hazSfx();
fx(0.05, "el-papel", 0.26); fx(M.dos1 - 0.2, "bocina-grave", 0.18);
fx(M.ramiro - 0.2, "el-whoosh", 0.22);
ANOS.forEach((_, k) => fx(M.lado3 - 0.2 + k * 0.18 + 0.4, "el-madera-cae", 0.18));
SAL.forEach((_, k) => fx(M.otro - 0.2 + k * 0.18 + 0.4, "el-madera-cae", 0.18));
ANOS.forEach((_, k) => fx(M.une + k * 0.35, "pop-suave", 0.2));
fx(M.duda - 0.1, "el-correcto", 0.24);
sfxReto(fx, RETO.t0);
fx(M.prohibido - 0.1, "el-marcador", 0.22); fx(M.dos7 - 0.3, "bocina-grave", 0.2);
fx(M.felic - 0.1, "el-logro", 0.36); fx(M.felic + 0.1, "ding-doble", 0.22);
[M.frase, M.tabla, M.grafica, M.formula].forEach((m) => fx(m - 0.3, "pop", 0.22));
fx(M.ahora - 0.1, "ding", 0.22); fx(FIN - 1.5, "el-papel", 0.24);

const CLAVE = /^(entradas|salidas|función|regla|frase|tabla|gráfica|fórmula)[.,:;?…!¡»]*$/i;
export const DURACION = FIN;
export const RETO_SILENCIO = [RETO.t0 - 0.2, RETO.t0 + RETO_S];
export const C103 = marcoLG({ T, planos: PLANOS, pinta, sfx: SFX, clave: CLAVE, audio: "audio/c103-funcion.mp3", golpes: GOLPES, reto: RETO, musica: "musica" });
