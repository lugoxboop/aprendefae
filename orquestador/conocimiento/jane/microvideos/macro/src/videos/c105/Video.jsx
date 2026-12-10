/*
 * Cálculo 1 (FIGRI) · T5 «Felicidades, has creado una función definida por secciones» (concepto).
 * Fuente: programa del curso, sesión 12 (14-ago): «Funciones definidas por secciones, simetría, funciones
 *   crecientes y decrecientes», Stewart, Cálculo. Trascendentes tempranas, 7.ª ed. (funciones definidas por partes).
 * Impuesto ilustrativo (x = ingreso en millones): T(x) = 0 si x ≤ 10; T(x) = 0,2(x − 10) si x > 10.
 *   Con x = 11: T = 0,2 millones = 200 mil; ingreso neto 10,8 > 10. La gráfica es continua y no decrece.
 * Se dice que la renta en Colombia funciona por tramos «con más tramos y otras tarifas» (sin cifras reales).
 */
import { MANGO, TINTA } from "../../comun/base.jsx";
import { crearTiempo } from "../../comun/tiempo.js";
import { hazSfx, mover } from "../../comun/Video.jsx";
import { EscenaV3, Rotulo, Cifra, sfxReto, RETO_S } from "../../comun/v3.jsx";
import { Actor } from "../lg/piezas.jsx";
import { marcoLG, golpe } from "../lg/marco.jsx";
import { Chispas, Logro } from "../gpf/piezas.jsx";
import { Sello } from "../pc/mate.jsx";
import { Grafica, Tex, Panel, Papel, ROL, col, COL, rampa, sale, pulso, lerp, suave } from "../c1/kit.jsx";
import DATOS from "./tiempos.json";

const T = crearTiempo(DATOS, { extra: [0.2, 0.3, 0.3, 0.3, 0.3, 0.35, RETO_S + 0.5, 0.35, 0.35, 0.3, 0.3], cola: 1.7 });
const { S, E, W } = T;
const M = {
  suben: W(1, "suben"), tramo1: W(1, "tramo"), menos1: W(1, "menos?"),
  ramiro: W(2, "Ramiro"), reglas2: W(2, "reglas."),
  hasta: W(3, "Hasta"), cero3: W(3, "cero."),
  cada4: W(4, "cada"), pase: W(4, "pase"), veinte4: W(4, "veinte"),
  manda: W(5, "manda"), frontera: W(5, "frontera:"),
  once6: W(6, "once,"), millon6: W(6, "millón"),
  solo7: W(7, "Solo"), doscientos: W(7, "doscientos"), nunca7: W(7, "nunca"),
  felic: W(8, "Felicidades:"), secciones: W(8, "secciones."), regla8: W(8, "regla"),
  plana: W(9, "plana"), sube9: W(9, "sube."), cae: W(9, "cae."),
  colombia: W(10, "Colombia,"), tramos10: W(10, "tramos"),
  ahora: W(11, "Ahora"),
};
const RETO = { t0: E(6) + 0.15, a: "20 % de los 11", b: "Solo del millón extra", gana: "b", y: 1000, pregunta: "Ganas 11 millones" };
const FIN = T.DURACION_S;

const Tx = (x) => (x <= 10 ? 0 : 0.2 * (x - 10));
function sueldo(t) {
  const L = [[0, 8.6], [M.suben - 0.2, 8.6], [M.tramo1 + 0.3, 11], [M.menos1, 11], [M.ramiro, 11], [M.once6 - 0.3, 11]];
  for (let k = 1; k < L.length; k++) if (t < L[k][0]) return lerp(L[k - 1][1], L[k][1], suave((t - L[k - 1][0]) / Math.max(0.01, L[k][0] - L[k - 1][0])));
  return 11;
}
const GOLPES = [{ t: M.tramo1, f: 0.5 }, { t: M.frontera, f: 0.4 }, { t: RETO.t0 + RETO_S, f: 0.6 }, { t: M.doscientos, f: 0.4 }, { t: M.felic + 0.2, f: 0.9 }];
const im = golpe(GOLPES);
const PLANOS = [{ tipo: "uno", desde: 0 }];

function Uno({ t }) {
  const g = im(t);
  const cam = mover(t, { s: 1.0, x: 540, y: 900 }, [
    { a: M.hasta - 0.3, b: M.hasta + 0.5, s: 1.04, x: 540, y: 860 },
    { a: M.felic - 0.4, b: M.felic + 0.3, s: 1.0, x: 540, y: 900 },
  ]);
  const enReto = t > RETO.t0 - 0.9 && t < RETO.t0 + RETO_S + 2.6;
  const finSale = 1 - rampa(t, FIN - 1.5, 0.9);
  const enGancho = t < M.ramiro;
  const xs = sueldo(t);
  const p1 = (enGancho ? rampa(t, 0.05, 0.9) : rampa(t, M.hasta - 0.1, 0.8)) * finSale;
  const p2 = (enGancho ? rampa(t, 0.4, 0.9) : rampa(t, M.cada4 - 0.1, 0.9)) * finSale;
  const tramoActivo = xs > 10 ? 2 : 1;
  const brillo1 = enGancho ? 0 : pulso(t, M.hasta - 0.2, 1.2) + (t > M.ramiro && t < M.cada4 ? 0.3 : 0);
  const brillo2 = enGancho ? 0 : pulso(t, M.cada4 - 0.2, 1.4) + pulso(t, M.solo7 - 0.2, 1.4);
  const pSueldo = rampa(t, 0.4, 0.3) * (1 - rampa(t, M.felic - 0.4, 0.3)) * finSale;
  const graf = (
    <Grafica x={40} y={110} w={1000} h={700} dom={[-0.6, 16.4]} ran={[-0.4, 1.6]} p={1} margen={{ l: 90, r: 40, t: 40, b: 80 }}
      ticks={{ x: [[10, "10"], [15, "15"]], y: [[1, "1"]] }} ejes={{ x: "\\text{ingreso}", y: "\\text{impuesto}" }}
      curvas={[{ f: Tx, de: 0, a: 10, p: p1, color: ROL.f, grosor: 12, brillo: brillo1 }, { f: Tx, de: 10, a: 16, p: p2, color: COL.cuad, grosor: 12, brillo: brillo2 }]}
      asint={[{ v: 10, eje: "v", p: rampa(t, M.manda - 0.2, 0.5) * (1 - rampa(t, M.felic - 0.3, 0.3)), color: MANGO }]}
      puntos={[{ x: xs, y: Tx(xs), p: pSueldo, color: MANGO, r: 20 }]}
      marcas={[
        { x: 10, y: 1.45, tex: "\\text{frontera}", p: rampa(t, M.frontera - 0.2, 0.3) * (1 - rampa(t, M.felic - 0.3, 0.3)), tam: 46, color: MANGO, dx: 0 },
        { x: 5, y: 0.25, tex: col("f", "\\text{regla 1: } 0"), p: rampa(t, M.cero3 - 0.2, 0.3) * finSale, tam: 46 },
        { x: 13.2, y: 1.05, tex: col("x", "\\text{regla 2}"), p: rampa(t, M.veinte4 - 0.2, 0.3) * finSale, tam: 46 },
        { x: 10.6, y: 0.8, tex: "\\text{nunca cae}", p: rampa(t, M.cae - 0.3, 0.3) * (1 - rampa(t, M.colombia, 0.3)), tam: 46, color: COL.bien },
      ]}
    />
  );
  /* la cuenta del millón que pasa */
  const cuentaP = rampa(t, Math.max(M.solo7 - 0.2, RETO.t0 + RETO_S + 2.8), 0.35) * (1 - rampa(t, M.felic - 0.4, 0.3));
  const formulaP = rampa(t, M.regla8 - 0.4, 0.4) * (1 - rampa(t, M.colombia - 0.3, 0.3));
  const cara = t < M.ramiro ? "triste" : enReto ? "tranquila" : t > M.felic - 0.2 && t < M.felic + 2.4 ? "estrellas" : t > M.nunca7 ? "feliz" : "tranquila";
  return (
    <EscenaV3 cam={cam} mundo="despacho" t={t} dx={g.dx} dy={g.dy}>
      {graf}
      <Rotulo x={540} y={880} txt="¿Ganas menos?" p={rampa(t, M.menos1 - 0.4, 0.3) * (1 - rampa(t, M.ramiro, 0.3))} tam={56} fondo="#FFE3D6" giro={-2} />
      {/* las dos reglas como fichas de papel */}
      <Papel x={70} y={860} w={360} h={170} p={rampa(t, M.reglas2 - 0.4, 0.4) * (1 - rampa(t, RETO.t0 - 1.0, 0.3))} giro={-2} alza={20 * brillo1} color="#DDF4F8">
        <div style={{ position: "absolute", left: 22, top: 16, fontFamily: "Sora", fontWeight: 800, fontSize: 32, color: TINTA }}>REGLA 1</div>
        <div style={{ position: "absolute", left: 22, top: 70, fontFamily: "Sora", fontWeight: 700, fontSize: 30, color: TINTA }}>hasta 10 millones:</div>
        <div style={{ position: "absolute", left: 22, top: 108, fontFamily: "Sora", fontWeight: 800, fontSize: 36, color: "#1F7A6E" }}>pagas 0</div>
      </Papel>
      <Papel x={460} y={860} w={360} h={170} p={rampa(t, M.reglas2 - 0.2, 0.4) * (1 - rampa(t, RETO.t0 - 1.0, 0.3))} giro={2} alza={20 * brillo2} color="#ECE6FF">
        <div style={{ position: "absolute", left: 22, top: 16, fontFamily: "Sora", fontWeight: 800, fontSize: 32, color: TINTA }}>REGLA 2</div>
        <div style={{ position: "absolute", left: 22, top: 70, fontFamily: "Sora", fontWeight: 700, fontSize: 30, color: TINTA }}>lo que pase de 10:</div>
        <div style={{ position: "absolute", left: 22, top: 108, fontFamily: "Sora", fontWeight: 800, fontSize: 36, color: "#5B45C2" }}>pagas 20 %</div>
      </Papel>
      <Panel x={40} y={1050} w={770} h={230} p={cuentaP}>
        <Tex x={385} y={80} tex={`0{,}2\\cdot(${col("x", "11")}-10) = ${col("y", "0{,}2")}`} tam={60} />
        <Tex x={385} y={170} tex={`\\text{= } ${col("y", "200\\text{ mil}")} \\;\\;\\to\\;\\; \\text{te quedan } 10{,}8`} tam={46} p={rampa(t, M.doscientos - 0.1, 0.3)} />
      </Panel>
      <Panel x={50} y={880} w={800} h={260} p={formulaP}>
        <Tex x={400} y={130} tex={`${col("y", "T")}(${col("x", "x")}) = \\begin{cases} ${col("f", "0")} & \\text{si } ${col("x", "x")}\\le 10 \\\\ ${col("x", "0{,}2\\,(x-10)")} & \\text{si } ${col("x", "x")}>10 \\end{cases}`} tam={44} />
      </Panel>
      <Rotulo x={480} y={960} txt="Renta en Colombia: más tramos, otras tarifas" p={rampa(t, M.colombia - 0.2, 0.3) * (1 - rampa(t, M.ahora + 0.4, 0.3))} tam={36} fondo="#FFF0C8" giro={-1} />
      <Actor esp="panda-traje" x={925} y={1580} t={t} alto={440} semilla={3} cara={cara}
        bd={-80 * pulso(t, M.ramiro - 0.2, 1.2) - 70 * (pulso(t, M.hasta - 0.3, 0.9) + pulso(t, M.cada4 - 0.3, 0.9) + pulso(t, M.frontera - 0.3, 0.9))}
        bi={-60 * pulso(t, M.felic, 1.3)} ladeo={-7 * pulso(t, M.menos1 - 0.4, 1.2) + 7 * pulso(t, M.millon6 - 0.3, 1.4)}
        salto={100 * pulso(t, M.felic + 0.05, 0.55) + 30 * pulso(t, M.nunca7, 0.4)} aplasta={0.12 * pulso(t, M.felic - 0.15, 0.2)} espejo />
      <Logro t={t} t0={M.felic - 0.05} hasta={M.regla8 - 0.4} termino="función" x={480} y={990} tam={140} />
      <Cifra x={470} y={1150} txt="por secciones" p={rampa(t, M.felic + 0.1, 0.4) * (1 - rampa(t, M.regla8 - 0.7, 0.3))} tam={96} color={MANGO} />
      <Chispas x={540} y={1060} t={t} t0={M.felic} color={MANGO} r={360} />
    </EscenaV3>
  );
}

const pinta = (p, t) => <Uno t={t} />;

const [SFX, fx] = hazSfx();
fx(0.05, "tiza-larga", 0.2); fx(M.suben - 0.2, "el-sube", 0.24); fx(M.menos1 - 0.4, "bocina-grave", 0.16);
fx(M.reglas2 - 0.4, "el-papel", 0.24); fx(M.reglas2 - 0.2, "el-papel", 0.24);
fx(M.hasta - 0.1, "tiza-larga", 0.22); fx(M.cada4 - 0.1, "tiza-larga", 0.22);
fx(M.frontera - 0.2, "el-marcador", 0.22);
sfxReto(fx, RETO.t0);
fx(M.doscientos - 0.1, "el-monedas", 0.26); fx(M.nunca7 - 0.1, "el-correcto", 0.24);
fx(M.felic - 0.1, "el-logro", 0.36); fx(M.felic + 0.1, "ding-doble", 0.22);
fx(M.regla8 - 0.4, "pop", 0.22); fx(M.cae - 0.3, "pop-suave", 0.22);
fx(M.ahora - 0.1, "ding", 0.22); fx(FIN - 1.5, "el-whoosh", 0.24);

const CLAVE = /^(tramo|reglas?|frontera|secciones|tramos)[.,:;?…!¡»]*$/i;
export const DURACION = FIN;
export const RETO_SILENCIO = [RETO.t0 - 0.2, RETO.t0 + RETO_S];
export const C105 = marcoLG({ T, planos: PLANOS, pinta, sfx: SFX, clave: CLAVE, audio: "audio/c105-por-secciones.mp3", golpes: GOLPES, reto: RETO, musica: "musica" });
