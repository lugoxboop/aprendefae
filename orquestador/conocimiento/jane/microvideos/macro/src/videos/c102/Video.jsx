/*
 * Cálculo 1 (FIGRI) · T2 «Felicidades, has creado la pendiente» (concepto).
 * Fuente: programa del curso, sesión 5 (29-jul): «Geometría de coordenadas y ecuaciones de recta.
 *   Rectas paralelas y perpendiculares», Stewart, Cálculo. Trascendentes tempranas, 7.ª ed., Apéndice B.
 * Datos ilustrativos (se dicen como «el país A»): deuda/PIB 50 % en 2020 → 70 % en 2024.
 *   m = Δy/Δx = 20/4 = 5 puntos por año; al revés (−20)/(−4) = 5. País B: 35 % → 55 %: misma m, paralelas.
 *   Perpendiculares: m₁ = 2 y m₂ = −1/2, m₁·m₂ = −1 (gráfica con escalas iguales para que el ángulo se vea recto).
 */
import { MANGO, TINTA } from "../../comun/base.jsx";
import { crearTiempo } from "../../comun/tiempo.js";
import { hazSfx, mover } from "../../comun/Video.jsx";
import { EscenaV3, Cifra, Rotulo, sfxReto, RETO_S } from "../../comun/v3.jsx";
import { Actor } from "../lg/piezas.jsx";
import { marcoLG, golpe } from "../lg/marco.jsx";
import { Chispas, Logro } from "../gpf/piezas.jsx";
import { Grafica, Tex, Panel, escala, ROL, col, COL, rampa, sale, pulso, lerp } from "../c1/kit.jsx";
import DATOS from "./tiempos.json";

const T = crearTiempo(DATOS, { extra: [0.2, 0.3, 0.3, 0.3, 0.3, 0.35, RETO_S + 0.5, 0.35, 0.35, 0.35, 0.3], cola: 1.7 });
const { S, E, W } = T;
const M = {
  endeudan: W(1, "endeudan."), rapido: W(1, "rápido?"),
  ines: W(2, "Inés,"), cincuenta: W(2, "cincuenta"), setenta: W(2, "setenta."),
  subio: W(3, "subió:"), veinte3: W(3, "veinte"), ye3: W(3, "ye."),
  tiempo4: W(4, "tiempo:"), cuatro4: W(4, "cuatro"), equis4: W(4, "equis."),
  divides: W(5, "Divides:"), cinco5: W(5, "cinco"),
  reves: W(6, "revés,"), cambia: W(6, "Cambia?"),
  no7: W(7, "No:"), menos7: W(7, "menos"), cinco7: W(7, "cinco."),
  felic: W(8, "Felicidades:"), pendiente8: W(8, "pendiente."), sobre: W(8, "sobre"),
  paisb: W(9, "B"), abajo: W(9, "abajo,"), misma: W(9, "Misma"), paralelas: W(9, "paralelas."),
  pendientes10: W(10, "pendientes"), menos10: W(10, "menos"), recto: W(10, "recto:"), perp: W(10, "perpendiculares."),
  ahora: W(11, "Ahora"),
};
const RETO = { t0: E(6) + 0.15, a: "Sí cambia", b: "No cambia", gana: "b", y: 1000, pregunta: "Viejo menos nuevo…" };
const tapa = (t) => 1 - rampa(t, RETO.t0 - 0.9, 0.3) * (1 - rampa(t, RETO.t0 + RETO_S + 2.6, 0.3));
const FIN = T.DURACION_S;

const A = (x) => 50 + 5 * (x - 2020), Bp = (x) => 35 + 5 * (x - 2020);
const GR = { x: 40, y: 120, w: 1000, h: 760, dom: [2019.4, 2025], ran: [25, 80], margen: { l: 110, r: 50, t: 50, b: 90 } };
const { X, Y } = escala(GR.dom, GR.ran, GR.w, GR.h, GR.margen);
const GOLPES = [{ t: M.veinte3, f: 0.4 }, { t: M.cinco5, f: 0.5 }, { t: RETO.t0 + RETO_S, f: 0.6 }, { t: M.felic + 0.2, f: 0.9 }, { t: M.paralelas, f: 0.4 }, { t: M.recto, f: 0.5 }];
const im = golpe(GOLPES);
const PLANOS = [{ tipo: "uno", desde: 0 }];

function Barra({ x1, y1, x2, y2, p, color, tex, lado = 1 }) {
  /* cota con topes: de (x1,y1) a (x2,y2) en el cuadro, crece con p */
  if (p <= 0) return null;
  const q = sale(Math.min(1, p));
  const xe = lerp(x1, x2, q), ye = lerp(y1, y2, q);
  const vert = Math.abs(x2 - x1) < 2;
  return (<>
    <svg width="1080" height="1935" style={{ position: "absolute", left: 0, top: 0, overflow: "visible", pointerEvents: "none" }}>
      <line x1={x1} y1={y1} x2={xe} y2={ye} stroke={color} strokeWidth={12} strokeLinecap="round" />
      <line x1={x1 - (vert ? 18 : 0)} y1={y1 - (vert ? 0 : 18)} x2={x1 + (vert ? 18 : 0)} y2={y1 + (vert ? 0 : 18)} stroke={color} strokeWidth={8} />
      {q > 0.95 && <line x1={x2 - (vert ? 18 : 0)} y1={y2 - (vert ? 0 : 18)} x2={x2 + (vert ? 18 : 0)} y2={y2 + (vert ? 0 : 18)} stroke={color} strokeWidth={8} />}
    </svg>
    {tex && <Tex x={(x1 + x2) / 2 + (vert ? -150 * lado : 0)} y={(y1 + y2) / 2 + (vert ? 0 : 58 * lado)} tex={tex} tam={58} p={rampa(p, 0.6, 0.4)} />}
  </>);
}

function Bandera({ x, y, c1, c2, p, letra }) {
  if (p <= 0) return null;
  return (
    <div style={{ position: "absolute", left: x, top: y, transform: `translate(-10px, -100%) scale(${1.3 * Math.min(1, p)})`, transformOrigin: "0 100%" }}>
      <div style={{ width: 8, height: 90, background: TINTA }} />
      <div style={{ position: "absolute", left: 8, top: 0, width: 76, height: 50, background: `linear-gradient(${c1} 50%, ${c2} 50%)`, border: `5px solid ${TINTA}`, borderRadius: 6,
        display: "flex", alignItems: "center", justifyContent: "center", fontFamily: "Sora", fontWeight: 800, fontSize: 30, color: TINTA }}>{letra}</div>
    </div>
  );
}

function Uno({ t }) {
  const g = im(t);
  const cam = mover(t, { s: 1.0, x: 540, y: 900 }, [
    { a: M.subio - 0.3, b: M.subio + 0.5, s: 1.06, x: 600, y: 760 },
    { a: M.divides - 0.3, b: M.divides + 0.4, s: 1.0, x: 540, y: 900 },
    { a: M.felic - 0.4, b: M.felic + 0.3, s: 1.0, x: 540, y: 900 },
  ]);
  const enReto = t > RETO.t0 - 0.9 && t < RETO.t0 + RETO_S + 2.6;
  const finSale = 1 - rampa(t, FIN - 1.5, 0.9);
  const enPerp = rampa(t, M.pendientes10 - 0.4, 0.5) * (1 - rampa(t, M.ahora + 0.4, 0.5));
  const lineaA = rampa(t, 0.05, 1.1) * finSale;
  const lineaB = (rampa(t, 0.25, 1.1) * (1 - rampa(t, M.ines - 0.3, 0.4)) + rampa(t, M.paisb - 0.2, 0.8)) * finSale;
  const reves = t > M.reves - 0.2 && t < M.felic - 0.3;
  const graf = (
    <Grafica x={GR.x} y={GR.y} w={GR.w} h={GR.h} dom={GR.dom} ran={GR.ran} p={1 - enPerp * 0.85} margen={GR.margen} cero={false}
      ticks={{ x: [[2020, "2020"], [2024, "2024"]], y: [[35, "35"], [50, "50"], [70, "70"]] }} ejes={{ x: "\\text{año}", y: "\\%\\,\\text{PIB}" }}
      curvas={[{ f: A, de: 2019.6, a: 2024.8, p: lineaA, color: "#F28B6A", grosor: 11 }, { f: Bp, de: 2019.6, a: 2024.8, p: Math.min(1, lineaB), color: "#7FB3FF", grosor: 11 }]}
      puntos={[{ x: 2020, y: 50, p: rampa(t, M.cincuenta - 0.2, 0.3) * finSale, color: MANGO, r: 18, pulso: reves ? pulso(t, M.no7, 1) : 0 }, { x: 2024, y: 70, p: rampa(t, M.setenta - 0.2, 0.3) * finSale, color: MANGO, r: 18 }]}
      marcas={[
        { x: 2022.4, y: 42, tex: "\\text{paralelas}", p: rampa(t, M.paralelas - 0.3, 0.3) * (1 - rampa(t, M.pendientes10 - 0.4, 0.3)), tam: 56, color: COL.tinta },
      ]}
    />
  );
  /* cotas Δy (vertical en 2024) y Δx (horizontal a la altura de 50) */
  const pY = rampa(t, M.veinte3 - 0.3, 0.6) * (1 - rampa(t, M.felic + 1.6, 0.4));
  const pX = rampa(t, M.cuatro4 - 0.3, 0.6) * (1 - rampa(t, M.felic + 1.6, 0.4));
  const gx = GR.x, gy = GR.y;
  const cotas = (<>
    <Barra x1={gx + X(2024) + 34} y1={gy + Y(50)} x2={gx + X(2024) + 34} y2={gy + Y(70)} p={pY} color={COL.cte} tex={reves ? col("y", "\\Delta y=-20") : col("y", "\\Delta y=20")} lado={1} />
    <Barra x1={gx + X(2020)} y1={gy + Y(50) + 40} x2={gx + X(2024)} y2={gy + Y(50) + 40} p={pX} color={COL.cuad} tex={reves ? col("x", "\\Delta x=-4") : col("x", "\\Delta x=4")} lado={1} />
  </>);
  /* la división */
  const divP = rampa(t, M.divides - 0.2, 0.35) * (1 - rampa(t, M.felic - 0.35, 0.3));
  const division = (
    <Panel x={60} y={910} w={760} h={230} p={divP * tapa(t)}>
      <Tex x={380} y={115} tex={reves ? `\\dfrac{${col("y", "50-70")}}{${col("x", "2020-2024")}} = \\dfrac{${col("y", "-20")}}{${col("x", "-4")}} = 5` : `\\dfrac{${col("y", "20")}}{${col("x", "4")}} = 5`} tam={reves ? 50 : 72} />
    </Panel>
  );
  /* definición después del Felicidades */
  const defP = rampa(t, M.sobre - 0.4, 0.4) * (1 - rampa(t, M.paisb - 0.2, 0.3));
  /* perpendiculares: gráfica cuadrada con escalas iguales */
  const perp = enPerp > 0 && (
    <Grafica x={140} y={140} w={760} h={760} dom={[-3, 3]} ran={[-3, 3]} p={enPerp} margen={{ l: 40, r: 40, t: 40, b: 40 }}
      curvas={[{ f: (x) => 2 * x, p: rampa(t, M.pendientes10, 0.6), color: "#F28B6A", grosor: 11 }, { f: (x) => -x / 2, p: rampa(t, M.pendientes10 + 0.3, 0.6), color: "#7FB3FF", grosor: 11 }]}
      marcas={[{ x: 1.1, y: 2.6, tex: "m=2", p: rampa(t, M.pendientes10, 0.3), tam: 50, color: "#F28B6A" }, { x: 2.0, y: -1.5, tex: "m=-\\tfrac{1}{2}", p: rampa(t, M.pendientes10 + 0.3, 0.3), tam: 50, color: "#7FB3FF" },
        { x: -1.6, y: -2.3, tex: "2\\cdot\\left(-\\tfrac{1}{2}\\right) = -1", p: rampa(t, M.menos10 - 0.2, 0.3), tam: 52, color: COL.tinta }]}
    />
  );
  /* cuadrito de ángulo recto en el origen (rotado según la recta m = 2) */
  const ang = Math.atan2(2, 1) * 180 / Math.PI;
  const rectoP = rampa(t, M.recto - 0.3, 0.4) * enPerp;
  const cara = t < M.ines ? "tranquila" : enReto ? "tranquila" : t > M.felic - 0.2 && t < M.felic + 2.4 ? "estrellas" : t > M.cinco5 ? "feliz" : "tranquila";
  return (
    <EscenaV3 cam={cam} mundo="cancilleria" t={t} dx={g.dx} dy={g.dy}>
      {graf}
      {cotas}
      <Bandera x={GR.x + X(2024.5)} y={GR.y + Y(A(2024.5)) - 10} c1="#F28B6A" c2="#F6E3A8" letra="A" p={rampa(t, 1.0, 0.4) * finSale * (1 - enPerp)} />
      <Bandera x={GR.x + X(2024.5)} y={GR.y + Y(Bp(2024.5)) - 10} c1="#7FB3FF" c2="#F3EDE2" letra="B" p={Math.min(1, lineaB) * rampa(t, 1.2, 0.4) * (1 - enPerp)} />
      <Rotulo x={540} y={980} txt="¿Cuál sube más rápido?" p={rampa(t, M.rapido - 0.5, 0.3) * (1 - rampa(t, M.ines - 0.1, 0.3))} tam={50} fondo="#FFF0C8" giro={-2} />
      {division}
      <Rotulo x={660} y={1170} txt="5 puntos por año" p={rampa(t, M.cinco5 - 0.1, 0.3) * (1 - rampa(t, RETO.t0 - 1.0, 0.3))} tam={46} fondo="#FFF0C8" giro={2} />
      <Panel x={60} y={930} w={760} h={240} p={defP}>
        <Tex x={380} y={120} tex={`m = \\dfrac{${col("y", "\\Delta y")}}{${col("x", "\\Delta x")}}`} tam={84} />
      </Panel>
      {perp}
      {rectoP > 0 && <div style={{ position: "absolute", left: 140 + 380, top: 140 + 380, width: 50, height: 50, border: `6px solid ${MANGO}`, borderLeft: "none", borderBottom: "none", transformOrigin: "0 0",
        transform: `rotate(${-ang}deg) scale(${rectoP})`, opacity: rectoP }} />}
      <Rotulo x={520} y={960} txt="perpendiculares" p={rampa(t, M.perp - 0.4, 0.3) * enPerp} tam={50} fondo="#FFF0C8" giro={-2} />
      <Actor esp="gato-gafas" x={910} y={1580} t={t} alto={430} semilla={4} cara={cara}
        bd={-80 * pulso(t, M.ines - 0.2, 1.2) - 70 * (pulso(t, M.subio - 0.3, 0.9) + pulso(t, M.tiempo4 - 0.3, 0.9)) - 60 * pulso(t, M.paisb - 0.3, 1)}
        bi={-60 * pulso(t, M.felic, 1.3)} ladeo={-7 * pulso(t, M.rapido - 0.4, 1.2) + 7 * pulso(t, M.cambia - 0.3, 1.4)}
        salto={100 * pulso(t, M.felic + 0.05, 0.55) + 30 * pulso(t, M.cinco5, 0.4)} aplasta={0.12 * pulso(t, M.felic - 0.15, 0.2)} espejo />
      <Logro t={t} t0={M.felic - 0.05} hasta={M.sobre - 0.4} termino="la pendiente" y={1060} tam={150} />
      <Chispas x={540} y={1060} t={t} t0={M.felic} color={MANGO} r={360} />
    </EscenaV3>
  );
}

const pinta = (p, t) => <Uno t={t} />;

const [SFX, fx] = hazSfx();
fx(0.05, "tiza-larga", 0.22); fx(0.3, "tiza-larga", 0.16);
fx(M.cincuenta - 0.2, "pop-suave", 0.24); fx(M.setenta - 0.2, "pop-suave", 0.24);
fx(M.veinte3 - 0.3, "el-sube", 0.22); fx(M.cuatro4 - 0.3, "desliza", 0.22);
fx(M.divides - 0.2, "tiza", 0.22); fx(M.cinco5 - 0.1, "el-correcto", 0.26);
sfxReto(fx, RETO.t0);
fx(M.menos7 - 0.2, "rebobina", 0.2);
fx(M.felic - 0.1, "el-logro", 0.36); fx(M.felic + 0.1, "ding-doble", 0.22);
fx(M.paisb - 0.2, "tiza-larga", 0.2); fx(M.paralelas - 0.2, "pop-suave", 0.24);
fx(M.pendientes10 - 0.3, "el-whoosh", 0.22); fx(M.recto - 0.2, "el-encaje", 0.28);
fx(M.ahora - 0.1, "ding", 0.22); fx(FIN - 1.5, "el-whoosh", 0.24);

const CLAVE = /^(pendiente|paralelas|perpendiculares|ye|equis)[.,:;?…!¡»]*$/i;
export const DURACION = FIN;
export const RETO_SILENCIO = [RETO.t0 - 0.2, RETO.t0 + RETO_S];
export const C102 = marcoLG({ T, planos: PLANOS, pinta, sfx: SFX, clave: CLAVE, audio: "audio/c102-pendiente.mp3", golpes: GOLPES, reto: RETO, musica: "musica" });
