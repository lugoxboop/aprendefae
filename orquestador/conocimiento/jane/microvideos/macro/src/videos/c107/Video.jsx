/*
 * Cálculo 1 (FIGRI) · T7 «Despejar un exponente con logaritmos» (técnica: ejemplo resuelto animado).
 * Fuente: programa del curso, sesión de funciones logarítmicas (Stewart, Cálculo. Trascendentes tempranas, 7.ª ed.,
 *   «Funciones inversas y logaritmos»: definición de log_b x y la ley log(a^r) = r·log a).
 * Ejemplo (sigue al video exponencial): 100 · 1,1^t = 200 → 1,1^t = 2 → log(1,1^t) = log 2 → t·log 1,1 = log 2
 *   → t = log 2 / log 1,1 = 0,30103 / 0,04139 ≈ 7,27 años. Comprobación: 1,1^7,27 ≈ 2,00.
 * Error típico: «tachar» los log: log 2 / log 1,1 ≠ 2 / 1,1 (= 1,82).
 * Definición mostrada con base 10: 10^3 = 1000 ⇔ log 1000 = 3.
 */
import { MANGO, TINTA } from "../../comun/base.jsx";
import { crearTiempo } from "../../comun/tiempo.js";
import { hazSfx, mover } from "../../comun/Video.jsx";
import { EscenaV3, Rotulo, sfxReto, RETO_S } from "../../comun/v3.jsx";
import { Actor } from "../lg/piezas.jsx";
import { marcoLG, golpe } from "../lg/marco.jsx";
import { Chispas } from "../gpf/piezas.jsx";
import { Sello } from "../pc/mate.jsx";
import { Grafica, Tex, Panel, Pasos, Papel, K, ROL, col, COL, rampa, sale, pulso, lerp, suave } from "../c1/kit.jsx";
import DATOS from "./tiempos.json";

const T = crearTiempo(DATOS, { extra: [0.2, 0.35, 0.35, 0.35, 0.35, 0.35, 0.35, 0.35, RETO_S + 0.5, 0.35, 0.35], cola: 1.7 });
const { S, E, W } = T;
const M = {
  cuantos: W(1, "cuántos"), duplica: W(1, "duplica"), incognita: W(1, "incógnita"), exponente1: W(1, "exponente."),
  planteas: W(2, "Planteas:"), doscientos2: W(2, "doscientos."),
  divides: W(3, "Divides"), dos3: W(3, "dos."),
  bajar: W(4, "bajar"), sacas: W(4, "sacas"), lados: W(4, "lados."),
  responde: W(5, "responde:"), potencia5: W(5, "potencia"), base5: W(5, "base"), numero5: W(5, "número?"),
  ley: W(6, "ley"), potencia6: W(6, "potencia"), baja: W(6, "baja"), adelante: W(6, "adelante."),
  te7: W(7, "Te,"), dos7: W(7, "dos."),
  cuantos8: W(8, "Cuántos"),
  siete9: W(9, "Siete"), compruebalo: W(9, "Compruébalo:"), da: W(9, "da"), dos9: W(9, "dos."),
  error: W(10, "error"), tachar: W(10, "tachar"), no10: W(10, "no"), uno10: W(10, "uno", 0.5, 3),
  aisla: W(11, "Aísla"), saca: W(11, "saca"), despeja: W(11, "despeja."), ahora: W(11, "Ahora"),
};
const RETO = { t0: E(8) + 0.15, a: "Siete coma tres", b: "Diez", gana: "a", y: 1000, pregunta: "¿En cuántos años se duplica?" };
const FIN = T.DURACION_S;

const Dx = (t) => 100 * Math.pow(1.1, t);
const GOLPES = [{ t: M.exponente1, f: 0.4 }, { t: M.dos3, f: 0.4 }, { t: M.baja, f: 0.6 }, { t: RETO.t0 + RETO_S, f: 0.6 }, { t: M.dos9, f: 0.7 }, { t: M.tachar, f: 0.5 }];
const im = golpe(GOLPES);
const PLANOS = [{ tipo: "uno", desde: 0 }];

/* La ley en movimiento: una copia de la t salta del exponente al frente (geometría medida con mide-katex) */
const LEY = { tam: 92, ley0: { W: 356.9, H: 141.6 }, ley1: { W: 865.8, H: 141.6 },
  f: { L: [0, 0], P1: [162.4, 7.4], A: [213.3, 8], X: [272.2, 13.7], P2: [305.9, 7.4], EQ: [356.9, 0], T: [505.4, 8], D: [570.3, 0], L2: [626, 0], A2: [769.8, 8] } };
const LEY_TEX = { L: "\\log", P1: "\\big(", A: "a", X: "{}^{t}", P2: "\\big)", EQ: "{}={}", T: "t", D: "\\cdot", L2: "\\log", A2: "\\,a" };
const LEY_COL = { A: ROL.f, A2: ROL.f, X: ROL.x, T: ROL.x };
function Pieza({ k, x, y, tam, op = 1, esc = 1, brillo = 0 }) {
  if (op <= 0.001) return null;
  const c = LEY_COL[k] || COL.tinta;
  return (
    <div style={{ position: "absolute", left: x, top: y, fontSize: tam, lineHeight: 1.2, whiteSpace: "nowrap", color: c, opacity: op, transform: `scale(${esc})`, transformOrigin: "30% 60%",
      textShadow: brillo > 0 ? `0 0 ${18 * brillo}px ${c}, 0 0 ${40 * brillo}px ${c}` : "none" }}>
      <span dangerouslySetInnerHTML={{ __html: K(`\\htmlClass{tk}{${LEY_TEX[k]}}`) }} />
    </div>
  );
}
function LeyQueBaja({ t, p }) {
  if (p <= 0) return null;
  const tam = 80, s = tam / LEY.tam, cx = 500, cy = 140;
  const m = suave(rampa(t, M.baja - 0.25, 1.0));
  const x0 = cx - (LEY.ley0.W * s) / 2, x1 = cx - (LEY.ley1.W * s) / 2, y0 = cy - (LEY.ley0.H * s) / 2;
  const base = lerp(x0, x1, m);
  const pos = (k) => [base + LEY.f[k][0] * s, y0 + LEY.f[k][1] * s];
  const out = [];
  ["L", "P1", "A", "X", "P2"].forEach((k) => { const [x, y] = pos(k); out.push(<Pieza key={k} k={k} x={x} y={y} tam={tam} brillo={k === "X" ? pulso(t, M.potencia6 - 0.2, 1) : 0} />); });
  ["EQ", "D", "L2", "A2"].forEach((k, n) => { const [x, y] = pos(k); const q = rampa(t, M.baja + 0.3 + n * 0.08, 0.35); out.push(<Pieza key={k} k={k} x={x} y={y + 24 * (1 - sale(q))} tam={tam} op={q} />); });
  /* la t viajera: nace en el exponente (pequeña) y cae al frente en arco */
  const [xa, ya] = pos("X"), xb = x1 + LEY.f.T[0] * s, yb = y0 + LEY.f.T[1] * s;
  const xt = lerp(xa + 6, xb, m), yt = lerp(ya - 20, yb, m) - 110 * Math.sin(Math.PI * m);
  out.push(<Pieza key="T" k="T" x={xt} y={yt} tam={tam} esc={lerp(0.68, 1, m)} op={rampa(t, M.baja - 0.25, 0.15)} brillo={pulso(t, M.adelante - 0.1, 1)} />);
  return (
    <Panel x={40} y={770} w={1000} h={250} p={p}>
      <Tex x={500} y={34} tex={"\\text{ley de la potencia}"} tam={34} color={COL.tinta2} />
      {out}
    </Panel>
  );
}

function Uno({ t }) {
  const g = im(t);
  const cam = mover(t, { s: 1.0, x: 540, y: 900 }, [
    { a: M.baja - 0.4, b: M.baja + 0.3, s: 1.06, x: 540, y: 820 },
    { a: M.te7 - 0.3, b: M.te7 + 0.3, s: 1.0, x: 540, y: 900 },
    { a: M.tachar - 0.3, b: M.tachar + 0.4, s: 1.04, x: 540, y: 860 },
    { a: M.aisla - 0.4, b: M.aisla + 0.3, s: 1.0, x: 540, y: 900 },
  ]);
  const enReto = t > RETO.t0 - 0.9 && t < RETO.t0 + RETO_S + 2.6;
  const finSale = 1 - rampa(t, FIN - 1.5, 0.9);
  /* gancho: la curva cruza 200 en un t que no sabemos */
  const fG = rampa(t, 0.05, 0.4) * (1 - rampa(t, M.planteas - 0.3, 0.4));
  const gancho = fG > 0 && (
    <Grafica x={40} y={170} w={1000} h={560} dom={[0, 11]} ran={[60, 300]} p={fG} margen={{ l: 120, r: 50, t: 40, b: 80 }} cero={false}
      ticks={{ x: [[5, "5"], [10, "10"]], y: [[100, "100"], [200, "200"]] }} ejes={{ x: "\\text{años}", y: "\\text{deuda}" }}
      rectas={[{ x1: 0, y1: 200, x2: 11, y2: 200, p: rampa(t, M.duplica - 0.3, 0.4), color: COL.tinta2, guion: true },
        { x1: 7.27, y1: 60, x2: 7.27, y2: 200, p: rampa(t, M.duplica + 0.2, 0.4), color: MANGO, guion: true }]}
      curvas={[{ f: Dx, de: 0, a: 11, p: rampa(t, 0.1, 1.6), color: ROL.f, grosor: 12 }]}
      puntos={[{ x: 7.27, y: 200, p: rampa(t, M.duplica, 0.3), color: MANGO, r: 20, pulso: pulso(t, M.incognita, 1.2) }]}
      marcas={[{ x: 7.27, y: 85, tex: col("x", "t = \\,?"), p: rampa(t, M.duplica + 0.3, 0.3), tam: 60 },
        { x: 3, y: 260, tex: `100\\cdot 1{,}1^{\\,${col("x", "t")}}`, p: rampa(t, M.incognita - 0.3, 0.3), tam: 60, color: ROL.f }]}
    />
  );
  /* los pasos del despeje en la pizarra de arriba */
  const pasos = [
    { t0: M.planteas, tex: `100\\cdot 1{,}1^{\\,${col("x", "t")}} = 200` },
    { t0: M.divides + 0.1, tex: `1{,}1^{\\,${col("x", "t")}} = 2` },
    { t0: M.sacas, tex: `\\log\\big(1{,}1^{\\,${col("x", "t")}}\\big) = \\log 2` },
    { t0: M.te7 - 0.1, tex: `${col("x", "t")}\\cdot\\log 1{,}1 = \\log 2` },
    { t0: M.siete9 - 0.1, tex: `${col("x", "t")} = \\dfrac{\\log 2}{\\log 1{,}1} \\approx ${col("y", "7{,}3")}`, tam: 70 },
  ];
  const pasosP = rampa(t, M.planteas - 0.3, 0.4) * (1 - rampa(t, M.aisla - 0.3, 0.4));
  const brillo = (i, tt) => (i === 1 ? pulso(tt, M.dos3 - 0.1, 1) : i === 4 ? pulso(tt, M.siete9, 1.4) : 0);
  /* qué es un logaritmo: ejemplo con base 10 */
  const defP = rampa(t, M.responde - 0.3, 0.4) * (1 - rampa(t, M.ley - 0.4, 0.3));
  const def = (
    <Panel x={40} y={770} w={1000} h={250} p={defP}>
      <Tex x={500} y={80} tex={`${col("f", "10")}^{\\,${col("x", "?")}} = ${col("y", "1000")}`} tam={72} p={rampa(t, M.potencia5 - 0.3, 0.3)} />
      <Tex x={500} y={185} tex={`\\log_{${col("f", "10")}} ${col("y", "1000")} = ${col("x", "3")}`} tam={66} p={rampa(t, M.numero5 - 0.3, 0.3)} />
    </Panel>
  );
  /* comprobación */
  const compP = rampa(t, M.compruebalo - 0.2, 0.35) * (1 - rampa(t, M.error - 0.4, 0.3));
  /* el error de tachar */
  const errP = rampa(t, M.error - 0.2, 0.35) * (1 - rampa(t, M.aisla - 0.4, 0.3));
  const tacha = rampa(t, M.tachar - 0.1, 0.4);
  const cara = t < M.planteas ? "tranquila" : enReto ? "tranquila" : t > M.dos9 - 0.3 && t < M.error - 0.2 ? "estrellas" : t > M.error && t < M.aisla ? "triste" : t > M.dos3 ? "feliz" : "tranquila";
  const resumen = [["Aísla la potencia", M.aisla - 0.2], ["Saca logaritmo", M.saca - 0.2], ["Despeja", M.despeja - 0.3]];
  return (
    <EscenaV3 cam={cam} mundo="cancilleria" t={t} dx={g.dx} dy={g.dy}>
      {gancho}
      <Panel x={40} y={170} w={1000} h={560} p={pasosP}>
        <Pasos t={t} pasos={pasos} x={0} y={20} w={1000} alto={170} tam={68} maxVis={3} brillo={brillo} />
      </Panel>
      <Rotulo x={540} y={790} txt="La incógnita está en el exponente" p={rampa(t, M.incognita - 0.3, 0.3) * (1 - rampa(t, M.planteas, 0.3))} tam={44} fondo="#FFF0C8" giro={-1.5} />
      {def}
      <LeyQueBaja t={t} p={rampa(t, M.ley - 0.3, 0.4) * (1 - rampa(t, M.dos7 + 0.2, 0.3))} />
      <Panel x={40} y={770} w={800} h={200} p={compP}>
        <Tex x={400} y={100} tex={`1{,}1^{\\,${col("x", "7{,}3")}} \\approx ${col("y", "2{,}0")}`} tam={78} p={rampa(t, M.compruebalo, 0.3)} />
      </Panel>
      <Sello x={600} y={1000} bien txt="se duplica" p={rampa(t, M.dos9 - 0.1, 0.25) * (1 - rampa(t, M.error - 0.4, 0.3))} tam={44} />
      <Panel x={40} y={760} w={800} h={500} p={errP}>
        <Tex x={400} y={105} tex={`\\dfrac{\\log 2}{\\log 1{,}1} \\approx ${col("y", "7{,}27")}`} tam={62} />
        <Tex x={400} y={222} tex={col("mal", "\\neq")} tam={70} p={rampa(t, M.no10 - 0.2, 0.3)} />
        <Tex x={400} y={385} tex={`\\dfrac{\\cancel{\\log}\\, 2}{\\cancel{\\log}\\, 1{,}1} = \\dfrac{2}{1{,}1} \\approx ${col("mal", "1{,}82")}`} tam={58} p={tacha} />
      </Panel>
      <Sello x={660} y={1250} bien={false} txt="no se tachan" p={rampa(t, M.no10 - 0.1, 0.25) * (1 - rampa(t, M.aisla - 0.4, 0.3))} tam={42} giro={-5} />
      {resumen.map(([txt, t0], k) => (
        <Papel key={k} x={70 + k * 20} y={200 + k * 190} w={760} h={150} p={rampa(t, t0, 0.4) * finSale} giro={k % 2 ? 1.5 : -1.5} color={k === 2 ? "#DDF4F8" : "#F6F1E7"}>
          <div style={{ position: "absolute", left: 30, top: 0, height: 140, display: "flex", alignItems: "center", fontFamily: "Sora", fontWeight: 800, fontSize: 60, color: TINTA }}>
            <span style={{ color: MANGO, WebkitTextStroke: `3px ${TINTA}`, marginRight: 24 }}>{k + 1}</span>{txt}
          </div>
        </Papel>
      ))}
      <Actor esp="gato-gafas" x={950} y={1580} t={t} alto={420} semilla={4} cara={cara}
        bd={-70 * (pulso(t, M.planteas - 0.3, 0.9) + pulso(t, M.sacas - 0.3, 0.9) + pulso(t, M.baja - 0.3, 0.9))}
        bi={-60 * pulso(t, M.dos9, 1.3)} ladeo={-7 * pulso(t, M.cuantos - 0.2, 1.2) + 7 * pulso(t, M.tachar - 0.3, 1.3)}
        salto={90 * pulso(t, M.dos9 + 0.05, 0.55)} aplasta={0.12 * pulso(t, M.dos9 - 0.15, 0.2)} />
      <Chispas x={600} y={980} t={t} t0={M.dos9} color={MANGO} r={300} />
    </EscenaV3>
  );
}

const pinta = (p, t) => <Uno t={t} />;

const [SFX, fx] = hazSfx();
fx(0.1, "tiza-larga", 0.2); fx(M.duplica, "pop", 0.22); fx(M.incognita - 0.3, "el-papel", 0.22);
fx(M.planteas - 0.1, "el-marcador", 0.22); fx(M.divides, "tiza", 0.24); fx(M.sacas - 0.1, "el-marcador", 0.22);
fx(M.potencia5 - 0.3, "pop-suave", 0.22); fx(M.numero5 - 0.3, "pop", 0.22);
fx(M.baja - 0.2, "el-whoosh", 0.26); fx(M.adelante - 0.1, "el-encaje", 0.26);
fx(M.te7 - 0.1, "tiza", 0.24);
sfxReto(fx, RETO.t0);
fx(M.siete9 - 0.1, "tiza", 0.22); fx(M.da - 0.2, "pop", 0.22); fx(M.dos9 - 0.1, "el-sello", 0.3); fx(M.dos9, "ding-doble", 0.22);
fx(M.error - 0.2, "bocina-grave", 0.16); fx(M.tachar - 0.1, "el-marcador", 0.24); fx(M.no10 - 0.1, "el-sello", 0.26);
fx(M.aisla - 0.2, "el-papel", 0.22); fx(M.saca - 0.2, "el-papel", 0.22); fx(M.despeja - 0.3, "el-papel", 0.22);
fx(M.ahora - 0.1, "ding", 0.22); fx(FIN - 1.5, "el-whoosh", 0.24);

const CLAVE = /^(logaritmo|logaritmos\.?|exponente[.:]?|potencia|despeja\.?)[.,:;?…!¡»]*$/i;
export const DURACION = FIN;
export const RETO_SILENCIO = [RETO.t0 - 0.2, RETO.t0 + RETO_S];
export const C107 = marcoLG({ T, planos: PLANOS, pinta, sfx: SFX, clave: CLAVE, audio: "audio/c107-logaritmo.mp3", golpes: GOLPES, reto: RETO, musica: "musica" });
