/*
 * Cálculo 1 (FIGRI) · T6 «Felicidades, has creado una función exponencial» (concepto).
 * Fuente: programa del curso, sesión de funciones exponenciales (Stewart, Cálculo. Trascendentes tempranas, 7.ª ed.,
 *   «Funciones exponenciales»; Precálculo 6.ª ed., funciones exponenciales).
 * Deuda ilustrativa: D(t) = 100 · 1,1^t (miles de millones de US$). Lineal de comparación: L(t) = 100 + 10t.
 *   L se duplica en t = 10; D en t = ln 2 / ln 1,1 ≈ 7,27 («poco más de siete»).
 *   Año 1: 110. Año 2: 121 = 100 + 10 + 10 + 1 (el 1 es el 10 % de los 10 que ya había crecido).
 *   Año 3: 133,1; año 4: 146,41. En t = 30: D ≈ 1745, L = 400.
 */
import { MANGO, TINTA } from "../../comun/base.jsx";
import { crearTiempo } from "../../comun/tiempo.js";
import { hazSfx, mover } from "../../comun/Video.jsx";
import { EscenaV3, Rotulo, Cifra, sfxReto, RETO_S } from "../../comun/v3.jsx";
import { Actor } from "../lg/piezas.jsx";
import { marcoLG, golpe } from "../lg/marco.jsx";
import { Chispas, Logro } from "../gpf/piezas.jsx";
import { Grafica, Tabla, Tex, Panel, Pasos, ROL, col, COL, rampa, sale, pulso, lerp, rebote, clamp01 } from "../c1/kit.jsx";
import DATOS from "./tiempos.json";

const T = crearTiempo(DATOS, { extra: [0.2, 0.3, 0.3, 0.35, RETO_S + 0.5, 0.35, 0.35, 0.35, 0.35, 0.3, 0.3], cola: 1.7 });
const { S, E, W } = T;
const M = {
  duplica1: W(1, "duplica"), anos1: W(1, "años."), ciento1: W(1, "ciento,"), siete1: W(1, "siete."),
  ines: W(2, "Inés"), cien2: W(2, "cien"), diez2: W(2, "diez"),
  primer: W(3, "Primer"), por3: W(3, "por"), ciento3: W(3, "Ciento"),
  segundo: W(4, "Segundo"), veinte4: W(4, "veinte,"),
  ciento5: W(5, "Ciento"), ahora5: W(5, "ahora"), diez5: W(5, "diez."), crece: W(5, "Crece"), crecio: W(5, "creció."),
  cada6: W(6, "Cada"), otra: W(6, "otra"), uno6: W(6, "uno"),
  repetir: W(7, "repetirlo,"), exponente7: W(7, "exponente:"), te7: W(7, "te."),
  felic: W(8, "Felicidades:"), variable: W(8, "variable"), exponente8: W(8, "exponente."),
  lenta: W(9, "lenta."), dispara: W(9, "dispara."), despues: W(9, "Después,"),
  lineal10: W(10, "lineal"), suma: W(10, "suma"), exp10: W(10, "exponencial"), multiplica10: W(10, "multiplica"),
  ahora: W(11, "Ahora"),
};
const RETO = { t0: E(4) + 0.15, a: "Ciento veinte", b: "Ciento veintiuno", gana: "b", y: 1000, pregunta: "Año 2: ¿cuánto debe?" };
const FIN = T.DURACION_S;

const Dx = (t) => 100 * Math.pow(1.1, t), Lx = (t) => 100 + 10 * t;
const GR = { x: 40, y: 110, w: 1000, h: 720, margen: { l: 120, r: 50, t: 50, b: 90 } };
const GOLPES = [{ t: M.anos1, f: 0.4 }, { t: M.ciento3, f: 0.5 }, { t: RETO.t0 + RETO_S, f: 0.6 }, { t: M.ahora5, f: 0.4 }, { t: M.felic + 0.2, f: 0.9 }, { t: M.dispara, f: 0.7 }];
const im = golpe(GOLPES);
const PLANOS = [{ tipo: "uno", desde: 0 }];

/* ── barras apiladas de la deuda, año por año ── */
const VAL = [100, 110, 121, 133.1, 146.41];
const BX = [175, 345, 515, 685, 855], BW = 118, BASE = 640, PX = 3.6;
function Barras({ t, p }) {
  if (p <= 0) return null;
  const aparece = [M.cien2 - 0.2, M.ciento3 - 0.5, M.segundo - 0.2, M.otra - 0.2, M.uno6 - 0.1];
  return (
    <Panel x={GR.x} y={GR.y} w={GR.w} h={GR.h} p={p}>
      <div style={{ position: "absolute", left: 60, top: BASE, width: 880, height: 5, background: COL.tinta2, borderRadius: 3 }} />
      {VAL.map((v, k) => {
        const a = rampa(t, aparece[k], 0.45);
        if (a <= 0) return null;
        /* tramos: lo que ya había (se copia) y lo nuevo que cae encima */
        const prev = k === 0 ? 0 : VAL[k - 1];
        const nuevoT = k === 0 ? aparece[0] : k === 1 ? M.ciento3 - 0.3 : k === 2 ? M.ahora5 - 0.3 : aparece[k] + 0.25;
        const caeN = rampa(t, nuevoT, 0.4);
        const hPrev = (k === 0 ? v : prev) * PX * sale(a);
        const hNuevo = k === 0 ? 0 : (v - prev) * PX;
        const yN = BASE - hPrev - hNuevo - (1 - sale(caeN)) * 160;
        const brilla = k === 2 ? pulso(t, M.crece - 0.2, 2.2) : 0;
        const pregunta = k === 2 && t < RETO.t0 + RETO_S;
        const mostrarValor = k === 0 ? a : caeN;
        return (
          <div key={k}>
            <div style={{ position: "absolute", left: BX[k] - BW / 2, top: BASE - hPrev, width: BW, height: hPrev, background: `linear-gradient(90deg, ${ROL.f}, #3FA6C9)`, borderRadius: "8px 8px 0 0", boxShadow: "inset -10px 0 0 rgba(0,0,0,.18)" }} />
            {k > 0 && caeN > 0 && !pregunta && (<>
              <div style={{ position: "absolute", left: BX[k] - BW / 2, top: yN, width: BW, height: hNuevo, background: COL.cte, borderRadius: 8, opacity: Math.min(1, caeN * 3), boxShadow: "inset -10px 0 0 rgba(0,0,0,.18)" }} />
              {k === 2 && <div style={{ position: "absolute", left: BX[k] - BW / 2 - 6, top: yN - 2, width: BW + 12, height: 1 * PX + 8, background: "#FFFFFF", borderRadius: 6, opacity: Math.min(1, caeN * 3), boxShadow: `0 0 ${10 + 30 * brilla}px ${MANGO}` }} />}
            </>)}
            {pregunta && t > M.segundo && <Tex x={BX[k]} y={BASE - hPrev - 70} tex={col("y", "?")} tam={90} p={rampa(t, M.segundo, 0.3)} />}
            {!pregunta && <Tex x={BX[k]} y={BASE - (k === 0 ? hPrev : hPrev + hNuevo) - 42} tex={col("y", String(v).replace(".", "{,}"))} tam={k > 2 ? 36 : 46} p={mostrarValor} />}
            <Tex x={BX[k]} y={BASE + 42} tex={k === 0 ? "\\text{hoy}" : `\\text{año } ${col("x", String(k))}`} tam={34} p={a} />
          </div>
        );
      })}
      {/* el «+1» que crece sobre lo que ya creció */}
      <Tex x={BX[2] + 150} y={BASE - 121 * PX + 4} tex={`${col("y", "+1")}`} tam={48} p={rampa(t, M.crece - 0.3, 0.3) * (1 - rampa(t, M.cada6 - 0.2, 0.3))} />
    </Panel>
  );
}

function Uno({ t }) {
  const g = im(t);
  const cam = mover(t, { s: 1.0, x: 540, y: 900 }, [
    { a: M.ciento5 - 0.3, b: M.ciento5 + 0.5, s: 1.06, x: 520, y: 760 },
    { a: M.cada6 - 0.3, b: M.cada6 + 0.4, s: 1.0, x: 540, y: 900 },
    { a: M.dispara - 0.4, b: M.dispara + 0.2, s: 1.04, x: 540, y: 860 },
    { a: M.lineal10 - 0.4, b: M.lineal10 + 0.3, s: 1.0, x: 540, y: 900 },
  ]);
  const enReto = t > RETO.t0 - 0.9 && t < RETO.t0 + RETO_S + 2.6;
  const finSale = 1 - rampa(t, FIN - 1.5, 0.9);
  /* fases del tablero: carrera (gancho) → barras → curva con zoom */
  const fGancho = 1 - rampa(t, M.ines - 0.3, 0.4);
  const fBarras = rampa(t, M.ines - 0.1, 0.4) * (1 - rampa(t, M.repetir - 0.3, 0.4));
  const fCurva = rampa(t, M.repetir - 0.1, 0.4) * finSale;
  const zoom = sale(rampa(t, M.despues - 0.2, 1.3));
  const dom = [0, lerp(12, 30, zoom)], ran = [0, lerp(330, 1850, zoom)];
  const ticksX = zoom < 0.5 ? [[5, "5"], [10, "10"]] : [[10, "10"], [20, "20"], [30, "30"]];
  const ticksY = zoom < 0.5 ? [[100, "100"], [200, "200"]] : [[500, "500"], [1000, "1000"], [1500, "1500"]];
  const gancho = fGancho > 0 && (
    <Grafica x={GR.x} y={GR.y} w={GR.w} h={GR.h} dom={[0, 12]} ran={[0, 330]} p={fGancho} margen={GR.margen}
      ticks={{ x: [[5, "5"], [10, "10"]], y: [[100, "100"], [200, "200"]] }} ejes={{ x: "\\text{años}", y: "\\text{deuda}" }}
      rectas={[{ x1: 0, y1: 200, x2: 12, y2: 200, p: rampa(t, 0.1, 0.5), color: COL.tinta2, guion: true }]}
      curvas={[{ f: Lx, de: 0, a: 12, p: rampa(t, 0.15, M.anos1 - 0.2), color: "#C9D4E0", grosor: 9 },
        { f: Dx, de: 0, a: 12, p: rampa(t, M.ciento1 - 0.6, M.siete1 - M.ciento1 + 0.4), color: ROL.f, grosor: 12, brillo: pulso(t, M.siete1 - 0.2, 1) }]}
      puntos={[{ x: 10, y: 200, p: rampa(t, M.anos1 - 0.2, 0.3), color: "#C9D4E0", r: 18 }, { x: Math.log(2) / Math.log(1.1), y: 200, p: rampa(t, M.siete1 - 0.3, 0.3), color: MANGO, r: 20, pulso: pulso(t, M.siete1, 1) }]}
      marcas={[
        { x: 10, y: 250, tex: "\\text{+10/año}", p: rampa(t, M.anos1 - 0.2, 0.3), tam: 40, color: "#C9D4E0" },
        { x: 5.6, y: 290, tex: col("f", "\\text{+10\\,\\%/año}"), p: rampa(t, M.siete1 - 0.3, 0.3), tam: 40 },
        { x: 7.27, y: 160, tex: col("y", "7{,}3"), p: rampa(t, M.siete1 - 0.2, 0.3), tam: 46 },
        { x: 1.6, y: 222, tex: "\\times 2", p: rampa(t, M.duplica1 - 0.2, 0.3), tam: 44, color: COL.tinta2 },
      ]}
    />
  );
  const curva = fCurva > 0 && (
    <Grafica x={GR.x} y={GR.y} w={GR.w} h={GR.h} dom={dom} ran={ran} p={fCurva} margen={GR.margen}
      ticks={{ x: ticksX, y: ticksY }} ejes={{ x: "\\text{años}", y: "\\text{deuda}" }}
      curvas={[{ f: Lx, de: 0, a: dom[1], p: rampa(t, M.lineal10 - 0.3, 0.8), color: "#C9D4E0", grosor: 9 },
        { f: Dx, de: 0, a: dom[1], p: rampa(t, M.exponente7 - 0.2, 1.2), color: ROL.f, grosor: 12, brillo: pulso(t, M.dispara - 0.3, 1.4) + pulso(t, M.exp10 - 0.2, 1.2) }]}
      marcas={[
        { x: dom[1] * 0.78, y: Lx(dom[1] * 0.78) + ran[1] * 0.07, tex: "\\text{lineal}", p: rampa(t, M.lineal10 - 0.2, 0.3), tam: 42, color: "#C9D4E0" },
        { x: dom[1] * 0.66, y: Dx(dom[1] * 0.9) * 0.92, tex: col("f", "\\text{exponencial}"), p: rampa(t, M.exp10 - 0.2, 0.3), tam: 42 },
        { x: dom[1] * 0.25, y: ran[1] * 0.55, tex: "\\text{lenta}", p: rampa(t, M.lenta - 0.4, 0.3) * (1 - rampa(t, M.lineal10 - 0.4, 0.3)), tam: 46, color: COL.tinta2 },
        { x: dom[1] * 0.72, y: ran[1] * 0.85, tex: col("y", "\\text{¡se dispara!}"), p: rampa(t, M.dispara - 0.3, 0.3) * (1 - rampa(t, M.lineal10 - 0.4, 0.3)), tam: 50 },
      ]}
    />
  );
  /* las cuentas, paso a paso */
  const pasos = [
    { t0: M.por3 - 0.2, tex: `${col("y", "100")}\\cdot 1{,}1 = ${col("y", "110")}` },
    { t0: M.ahora5 - 0.2, tex: `${col("y", "110")}\\cdot 1{,}1 = ${col("y", "121")}` },
    { t0: M.otra - 0.2, tex: `100\\cdot 1{,}1\\cdot 1{,}1\\cdot 1{,}1\\cdots`, tam: 56 },
    { t0: M.exponente7 + 0.2, tex: `${col("y", "100")}\\cdot 1{,}1^{\\,${col("x", "t")}}`, tam: 84 },
  ];
  const pasosP = (rampa(t, M.por3 - 0.4, 0.3) * (1 - rampa(t, RETO.t0 - 0.9, 0.3)) + rampa(t, RETO.t0 + RETO_S + 2.8, 0.35)) * (1 - rampa(t, M.felic - 0.4, 0.3));
  const brillo = (i, tt) => (i === 3 ? pulso(tt, M.te7 - 0.1, 1.2) : 0);
  /* después del Felicidades: f(t) con la t señalada */
  const defP = rampa(t, M.variable - 0.4, 0.4) * (1 - rampa(t, M.lineal10 - 0.4, 0.3));
  const flecha = rampa(t, M.exponente8 - 0.4, 0.4);
  /* la tabla final: suma vs multiplica */
  const tablaP = rampa(t, M.lineal10 - 0.3, 0.4) * finSale;
  const cara = t < M.ines ? "tranquila" : enReto ? "tranquila" : t > M.felic - 0.2 && t < M.felic + 2.4 ? "estrellas" : t > M.dispara - 0.3 && t < M.dispara + 1 ? "triste" : t > M.ciento5 ? "feliz" : "tranquila";
  return (
    <EscenaV3 cam={cam} mundo="cancilleria" t={t} dx={g.dx} dy={g.dy}>
      {gancho}
      <Barras t={t} p={fBarras} />
      {curva}
      <Rotulo x={460} y={900} txt="Deuda: 100 mil millones US$ · 10 % anual" p={rampa(t, M.cien2 - 0.2, 0.3) * (1 - rampa(t, M.primer - 0.2, 0.3))} tam={36} fondo="#FFF0C8" giro={-1} />
      <Rotulo x={420} y={1180} txt="crece sobre lo que ya creció" p={rampa(t, M.crece - 0.3, 0.3) * (1 - rampa(t, M.cada6 - 0.2, 0.3))} tam={40} fondo="#FFF0C8" giro={1.5} />
      <Panel x={40} y={880} w={780} h={250} p={pasosP}>
        <Pasos t={t} pasos={pasos} x={0} y={10} w={780} alto={115} tam={62} maxVis={2} brillo={brillo} />
      </Panel>
      <Panel x={40} y={880} w={780} h={250} p={defP}>
        <Tex x={390} y={110} tex={`f(${col("x", "t")}) = 100\\cdot 1{,}1^{\\,${col("x", "t")}}`} tam={80} />
        <Tex x={560} y={205} tex={col("x", "\\text{la variable va arriba}")} tam={38} p={flecha} />
      </Panel>
      <Tabla x={30} y={850} cols={["t", "\\text{lineal } (+10)", "\\text{expon. } (\\times 1{,}1)"]} filas={[[0, 100, 100], [1, 110, 110], [2, 120, 121], [3, 130, "133{,}1"]]}
        anchos={[90, 330, 380]} alto={82} tam={48} colorCol={[COL.cuad, "#C9D4E0", ROL.f]} p={tablaP} pf={(i) => rampa(t, M.lineal10 + i * 0.25, 0.3)} resalta={t > M.multiplica10 - 0.3 ? 2 : -1} />
      <Actor esp="gato-gafas" x={965} y={1580} t={t} alto={420} semilla={4} cara={cara}
        bd={-80 * pulso(t, M.ines - 0.2, 1.2) - 70 * (pulso(t, M.ciento3 - 0.3, 0.9) + pulso(t, M.ahora5 - 0.3, 0.9))}
        bi={-60 * pulso(t, M.felic, 1.3)} ladeo={-7 * pulso(t, M.veinte4 - 0.4, 1.2) + 8 * pulso(t, M.dispara - 0.3, 1.2)}
        salto={100 * pulso(t, M.felic + 0.05, 0.55) + 40 * pulso(t, M.dispara, 0.4)} aplasta={0.12 * pulso(t, M.felic - 0.15, 0.2)} />
      <Logro t={t} t0={M.felic - 0.05} hasta={M.variable - 0.4} termino="función" x={470} y={990} tam={140} />
      <Cifra x={460} y={1150} txt="exponencial" p={rampa(t, M.felic + 0.1, 0.4) * (1 - rampa(t, M.variable - 0.7, 0.3))} tam={104} color={MANGO} />
      <Chispas x={500} y={1060} t={t} t0={M.felic} color={MANGO} r={360} />
    </EscenaV3>
  );
}

const pinta = (p, t) => <Uno t={t} />;

const [SFX, fx] = hazSfx();
fx(0.1, "tiza-larga", 0.2); fx(M.anos1 - 0.2, "pop", 0.22); fx(M.ciento1 - 0.5, "el-sube", 0.22); fx(M.siete1 - 0.2, "ding", 0.22);
fx(M.ines - 0.2, "el-whoosh", 0.22); fx(M.cien2 - 0.2, "el-bloque-cae", 0.24);
fx(M.ciento3 - 0.3, "el-bloque-cae", 0.26);
sfxReto(fx, RETO.t0);
fx(M.ahora5 - 0.3, "el-bloque-cae", 0.26); fx(M.crece - 0.2, "el-correcto", 0.22);
fx(M.otra - 0.2, "el-bloque-cae", 0.22); fx(M.uno6 - 0.1, "el-bloque-cae", 0.22);
fx(M.repetir - 0.1, "el-whoosh", 0.22); fx(M.exponente7 + 0.2, "pop", 0.24);
fx(M.felic - 0.1, "el-logro", 0.36); fx(M.felic + 0.1, "ding-doble", 0.22);
fx(M.variable - 0.4, "pop-suave", 0.22); fx(M.dispara - 0.4, "el-sube", 0.28);
fx(M.lineal10 - 0.3, "el-papel", 0.22); fx(M.ahora - 0.1, "ding", 0.22); fx(FIN - 1.5, "el-whoosh", 0.24);

const CLAVE = /^(exponencial|exponente[.:]?|multiplica|suma|lineal)[.,:;?…!¡»]*$/i;
export const DURACION = FIN;
export const RETO_SILENCIO = [RETO.t0 - 0.2, RETO.t0 + RETO_S];
export const C106 = marcoLG({ T, planos: PLANOS, pinta, sfx: SFX, clave: CLAVE, audio: "audio/c106-exponencial.mp3", golpes: GOLPES, reto: RETO, musica: "musica" });
