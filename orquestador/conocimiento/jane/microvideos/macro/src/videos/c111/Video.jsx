/*
 * Cálculo 1 (FIGRI) · T10 «Felicidades, has creado la derivada» (concepto).
 * Fuente: programa del curso, sesión 25 (14-sep): «Tangentes y derivadas. La derivada como una función»,
 *   Stewart, Cálculo. Trascendentes tempranas, 7.ª ed., §2.7 y §2.8.
 * Modelo (ilustrativo, se dice «la curva de aprobación»): A(d) = 50 + 0,1 d − 0,01 d², d en días, hoy = 30.
 *   A(0) = 50, A(30) = 44 → bajó 6 puntos en un mes (pendiente de la secante −0,2 por día).
 *   Secante entre d0 y 30: pendiente = 0,1 − 0,01 (d0 + 30) → −0,43 (una semana), −0,49 (un día) → −0,5.
 *   A'(30) = 0,1 − 0,02 · 30 = −0,5: «hoy baja medio punto por día». Todo exacto.
 * Fidelidad: la tangente se presenta como el LÍMITE de las secantes (no como «la recta que toca en un punto»).
 */
import { MANGO } from "../../comun/base.jsx";
import { crearTiempo } from "../../comun/tiempo.js";
import { hazSfx, mover } from "../../comun/Video.jsx";
import { EscenaV3, Cifra, Rotulo, sfxReto, RETO_S } from "../../comun/v3.jsx";
import { Actor } from "../lg/piezas.jsx";
import { marcoLG, golpe } from "../lg/marco.jsx";
import { Chispas, Logro } from "../gpf/piezas.jsx";
import { Grafica, Tex, Panel, ROL, col, COL, rampa, sale, pulso, lerp, clamp01, suave } from "../c1/kit.jsx";
import DATOS from "./tiempos.json";

const T = crearTiempo(DATOS, { extra: [0.2, 0.3, 0.3, 0.3, 0.3, 0.3, 0.35, RETO_S + 0.5, 0.35, 0.3, 0.3], cola: 1.7 });
const { S, E, W } = T;
const M = {
  bajo: W(1, "bajó"), seis: W(1, "seis"), hoy: W(1, "hoy,"), rapido: W(1, "rápido"),
  ramiro: W(2, "Ramiro"), curva2: W(2, "curva"), dia2: W(2, "día"),
  toma: W(3, "Toma"), dos3: W(3, "dos"), traza: W(3, "traza"), secante: W(3, "secante."),
  pendiente4: W(4, "pendiente"), promedio: W(4, "promedio:"), puntos4: W(4, "puntos"), dias4: W(4, "días"),
  mes5: W(5, "mes"), acerca: W(5, "Acerca"), semana: W(5, "semana,"), undia: W(5, "día."),
  gira: W(6, "gira"), asentarse: W(6, "asentarse."),
  juntan: W(7, "juntan,"),
  numero8: W(8, "número:"), limite: W(8, "límite"), toca: W(8, "toca"), tangente: W(8, "tangente."),
  felic: W(9, "Felicidades:"), derivada: W(9, "derivada."), instant: W(9, "instantánea."),
  hoy10: W(10, "Hoy,"), medio: W(10, "medio"),
  ahora: W(11, "Ahora"),
};
const RETO = { t0: E(7) + 0.15, a: "0 entre 0", b: "Un número", gana: "b", y: 1060, pregunta: "Si los días se juntan…" };
const FIN = T.DURACION_S;

/* ── el modelo ── */
const A = (d) => 50 + 0.1 * d - 0.01 * d * d;
const HOY = 30;
const pendSec = (d0) => (A(HOY) - A(d0)) / (HOY - d0);
/* d0 del segundo día según la narración: 0 → 15 → 23 (semana) → 29 (un día) → 30 */
function d0De(t) {
  const L = [[M.acerca - 0.2, 0], [M.acerca + 0.5, 15], [M.semana - 0.1, 23], [M.undia - 0.1, 29], [M.gira + 0.8, 29.6], [M.asentarse, 29.92]];
  if (t <= L[0][0]) return 0;
  for (let k = 1; k < L.length; k++) if (t < L[k][0]) return lerp(L[k - 1][1], L[k][1], suave((t - L[k - 1][0]) / (L[k][0] - L[k - 1][0])));
  return 29.92;
}

const GOLPES = [{ t: M.seis, f: 0.5 }, { t: M.secante, f: 0.4 }, { t: RETO.t0 + RETO_S, f: 0.6 }, { t: M.tangente, f: 0.55 }, { t: M.felic + 0.2, f: 0.9 }, { t: M.medio, f: 0.5 }];
const im = golpe(GOLPES);
const PLANOS = [{ tipo: "uno", desde: 0 }];

/* geometría de la gráfica en el cuadro */
const GR = { x: 40, y: 150, w: 1000, h: 860, dom: [-2, 34], ran: [38, 54] };

function Uno({ t }) {
  const g = im(t);
  /* cámara: abre general, se acerca a «hoy» mientras la secante gira, vuelve para el Felicidades */
  const cam = mover(t, { s: 1.0, x: 540, y: 900 }, [
    { a: M.acerca - 0.4, b: M.semana, s: 1.05, x: 560, y: 820 },
    { a: M.gira, b: M.asentarse + 0.4, s: 1.1, x: 590, y: 790 },
    { a: M.numero8 + 0.2, b: M.tangente + 0.3, s: 1.05, x: 560, y: 840 },
    { a: M.felic - 0.4, b: M.felic + 0.3, s: 1.0, x: 540, y: 880 },
    { a: FIN - 2.2, b: FIN - 1.2, s: 1.0, x: 540, y: 900 },
  ]);
  const enReto = t > RETO.t0 - 0.9 && t < RETO.t0 + RETO_S + 2.6;
  const finSale = 1 - rampa(t, FIN - 1.5, 0.9);              // bucle: todo se recoge y queda la gráfica vacía
  const curvaP = Math.min(rampa(t, 0.05, 1.6), 1) * finSale;
  const d0 = d0De(t);
  const enSecante = t > M.traza - 0.2 && t < M.felic + 2.0;
  const pSec = rampa(t, M.traza - 0.1, 0.5) * (1 - rampa(t, M.limite + 0.2, 0.5));
  const pTan = rampa(t, M.limite + 0.1, 0.6) * finSale;
  const m = pendSec(d0);
  /* puntos diarios: aparecen al presentar la curva «día por día» */
  const diarios = Array.from({ length: 31 }, (_, d) => ({ x: d, y: A(d), r: 7, color: COL.tinta2, p: rampa(t, M.dia2 - 0.3 + d * 0.018, 0.2) * (1 - rampa(t, M.traza - 0.3, 0.5)) }));
  const hoyPulso = pulso(t, M.hoy - 0.2, 0.9) + pulso(t, M.toca - 0.2, 0.9);
  const triP = rampa(t, M.puntos4 - 0.3, 0.4) * (1 - rampa(t, M.mes5 - 0.2, 0.4));
  const graf = (
    <Grafica x={GR.x} y={GR.y} w={GR.w} h={GR.h} dom={GR.dom} ran={GR.ran} p={1}
      margen={{ l: 110, r: 40, t: 60, b: 100 }}
      ticks={{ x: [[0, "0"], [15, "15"], [30, "30"]], y: [[40, "40"], [44, "44"], [50, "50"]] }}
      ejes={{ x: "\\text{día}", y: "\\text{aprobación}" }}
      curvas={[{ f: A, de: 0, a: 32, p: curvaP, color: ROL.f, grosor: 12 }]}
      rectas={[
        enSecante && { x1: d0, y1: A(d0), x2: HOY, y2: A(HOY), larga: true, p: pSec, color: ROL.d, grosor: 9 },
        { x1: HOY - 1, y1: A(HOY) + 0.5, x2: HOY + 1, y2: A(HOY) - 0.5, larga: true, p: pTan, color: ROL.d, grosor: 11 },
        /* triángulo del promedio: −6 en 30 días */
        { x1: 0, y1: 50, x2: 30, y2: 50, p: triP, color: COL.cuad, grosor: 6, guion: true },
        { x1: 30, y1: 50, x2: 30, y2: 44, p: triP, color: COL.cte, grosor: 6, guion: true },
      ].filter(Boolean)}
      puntos={[
        ...diarios,
        { x: d0, y: A(d0), p: pSec, color: ROL.d, r: 18 },
        { x: HOY, y: A(HOY), p: rampa(t, M.hoy - 0.3, 0.3) * finSale, color: MANGO, r: 22, pulso: hoyPulso },
      ]}
      marcas={[
        { x: HOY, y: A(HOY), tex: "\\text{hoy}", dy: 62, dx: -10, p: rampa(t, M.hoy - 0.2, 0.3) * finSale, color: MANGO, tam: 52 },
        { x: 14, y: 51.6, tex: col("x", "30\\ \\text{días}"), p: triP, tam: 46 },
        { x: 30, y: 47, tex: col("y", "-6"), dx: 70, p: triP, tam: 52 },
        { x: 20, y: 39.6, tex: col("d", "\\text{secante}"), p: rampa(t, M.secante - 0.2, 0.3) * (1 - rampa(t, M.pendiente4 + 0.3, 0.4)), tam: 50 },
        { x: 24, y: 39.4, tex: col("d", "\\text{tangente}"), p: rampa(t, M.tangente - 0.2, 0.35) * (1 - rampa(t, M.felic - 0.3, 0.3)), tam: 56 },
      ]}
    />
  );
  /* lectura de la pendiente: cifra que se mueve con la secante */
  const lecturaP = rampa(t, M.pendiente4 - 0.2, 0.35) * (1 - rampa(t, M.felic - 0.4, 0.3));
  const valor = t < M.limite + 0.2 ? m : -0.5;
  const txtM = valor.toFixed(2).replace(".", "{,}");
  const lectura = lecturaP > 0 && (
    <Panel x={200} y={1040} w={560} h={150} p={lecturaP}>
      <Tex x={280} y={75} tex={`${col("d", "\\text{pendiente}")} = ${col("y", txtM)}`} tam={60} />
    </Panel>
  );
  /* la definición, que llega con el Felicidades */
  const defP = rampa(t, M.instant - 0.6, 0.5) * (1 - rampa(t, FIN - 1.6, 0.5));
  const def = (
    <Panel x={40} y={1040} w={760} h={190} p={defP}>
      <Tex x={380} y={95} tex={`${col("d", "f'(a)")} = \\lim_{h\\to 0}\\dfrac{${col("y", "f(a+h)-f(a)")}}{${col("x", "h")}}`} tam={58} />
    </Panel>
  );
  const cara = t < M.ramiro ? "triste" : enReto ? "tranquila" : t > M.felic - 0.2 && t < M.felic + 2.4 ? "estrellas" : t > M.medio - 0.2 ? "feliz" : "tranquila";
  return (
    <EscenaV3 cam={cam} mundo="despacho" t={t} dx={g.dx} dy={g.dy}>
      {graf}
      {lectura}
      {def}
      <Rotulo x={GR.x + 640} y={GR.y + 120} txt="−6 puntos en un mes" p={rampa(t, M.seis - 0.15, 0.3) * (1 - rampa(t, M.rapido - 0.6, 0.25))} tam={48} fondo="#FFE3D6" giro={-3} />
      <Rotulo x={GR.x + 640} y={GR.y + 120} txt="¿y hoy?" p={rampa(t, M.rapido - 0.3, 0.3) * (1 - rampa(t, M.ramiro + 0.6, 0.3))} tam={60} fondo="#FFF0C8" giro={3} />
      <Cifra x={420} y={1330} txt="−0,5 por día" p={rampa(t, M.medio - 0.15, 0.35) * (1 - rampa(t, M.ahora + 0.2, 0.4))} tam={92} color={COL.fac} />
      <Actor esp="panda-traje" x={890} y={1570} t={t} alto={460} semilla={3} cara={cara}
        bd={-70 * pulso(t, M.ramiro - 0.3, 1.2) - 90 * pulso(t, M.traza - 0.4, 1.1) - 80 * (pulso(t, M.acerca - 0.3, 0.9) + pulso(t, M.semana - 0.3, 0.7) + pulso(t, M.undia - 0.3, 0.7))}
        bi={-60 * pulso(t, M.felic - 0.1, 1.4)} ladeo={-7 * pulso(t, M.rapido - 0.4, 1.3) + 6 * pulso(t, M.juntan - 0.3, 1.4)}
        salto={110 * pulso(t, M.felic, 0.55) + 40 * pulso(t, M.medio, 0.45)} aplasta={0.12 * pulso(t, M.felic - 0.2, 0.2)} espejo />
      <Logro t={t} t0={M.felic - 0.05} hasta={M.hoy10 - 0.1} termino="la derivada" nombre="tasa de cambio instantánea" y={1130} tam={150} ancho={44} />
      <Chispas x={540} y={1130} t={t} t0={M.felic} color={MANGO} r={360} />
    </EscenaV3>
  );
}

const pinta = (p, t) => <Uno t={t} />;

const [SFX, fx] = hazSfx();
fx(0.05, "tiza-larga", 0.24);
fx(M.seis - 0.15, "bocina-grave", 0.2);
fx(M.hoy - 0.2, "pop-suave", 0.26);
fx(M.dia2 - 0.3, "el-papeles-caen", 0.16);
fx(M.dos3 - 0.1, "pop-suave", 0.22); fx(M.traza - 0.1, "el-marcador", 0.24);
fx(M.puntos4 - 0.3, "tiza", 0.22);
fx(M.acerca - 0.2, "desliza", 0.26); fx(M.semana - 0.15, "toc", 0.22); fx(M.undia - 0.15, "toc", 0.22);
fx(M.gira, "el-tictac", 0.14);
sfxReto(fx, RETO.t0);
fx(M.limite + 0.1, "el-encaje", 0.3);
fx(M.felic - 0.1, "el-logro", 0.36); fx(M.felic + 0.1, "ding-doble", 0.22);
fx(M.medio - 0.15, "el-correcto", 0.26);
fx(M.ahora - 0.1, "ding", 0.22);
fx(FIN - 1.5, "el-whoosh", 0.26);

const CLAVE = /^(secante|promedio|tangente|derivada|límite|instantánea|pendiente)[.,:;?…!¡»]*$/i;
export const DURACION = FIN;
export const RETO_SILENCIO = [RETO.t0 - 0.2, RETO.t0 + RETO_S];
export const C111 = marcoLG({ T, planos: PLANOS, pinta, sfx: SFX, clave: CLAVE, audio: "audio/c111-derivada.mp3", golpes: GOLPES, reto: RETO, musica: "musica" });
