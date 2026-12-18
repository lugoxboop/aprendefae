/*
 * Cálculo 1 (FIGRI) · T12 «Regla del producto» (técnica: ejemplo resuelto animado).
 * Fuente: programa del curso, sesión de reglas de derivación (Stewart, Cálculo. Trascendentes tempranas, 7.ª ed.,
 *   3.2 «Reglas del producto y el cociente»).
 * Ejemplo ilustrativo: ingreso por exportación I = p · q. p = 200 US$/t y sube 10 por mes (p' = 10);
 *   q = 50 000 t y baja 2000 por mes (q' = −2000).
 *   Tentación: p'·q' = 10·(−2000) = −20 000 (falso). Regla: I' = p'q + pq' = 500 000 − 400 000 = +100 000 US$/mes.
 * Visual: el ingreso es el área del rectángulo precio × cantidad; la franja de arriba (+p'q) gana, la de la derecha
 *   (pq') pierde. Las franjas se dibujan ampliadas ×3 para que se vean (se dice en pantalla); la esquina p'q' es de
 *   segundo orden y no entra en la regla.
 * Cociente (se muestra, no se calcula): (p/q)' = (p'q − pq')/q².
 */
import { MANGO, TINTA } from "../../comun/base.jsx";
import { crearTiempo } from "../../comun/tiempo.js";
import { hazSfx, mover } from "../../comun/Video.jsx";
import { EscenaV3, Rotulo, sfxReto, RETO_S } from "../../comun/v3.jsx";
import { Actor } from "../lg/piezas.jsx";
import { marcoLG, golpe } from "../lg/marco.jsx";
import { Chispas } from "../gpf/piezas.jsx";
import { Sello } from "../pc/mate.jsx";
import { Tex, Panel, Pasos, Papel, ROL, col, COL, rampa, sale, pulso, lerp, suave } from "../c1/kit.jsx";
import DATOS from "./tiempos.json";

const T = crearTiempo(DATOS, { extra: [0.2, 0.35, 0.35, 0.35, 0.35, RETO_S + 0.5, 0.35, 0.35, 0.35, 0.35, 0.3], cola: 1.7 });
const { S, E, W } = T;
const M = {
  sube1: W(1, "sube."), bajan: W(1, "bajan."), ingreso1: W(1, "ingreso"),
  ingreso2: W(2, "Ingreso:"), cantidad2: W(2, "cantidad."),
  precio3: W(3, "precio:"), doscientos3: W(3, "doscientos"), diez3: W(3, "diez"),
  cantidad4: W(4, "cantidad:"), cincuenta4: W(4, "cincuenta"), dosmil4: W(4, "dos"),
  tentacion: W(5, "Tentación:"), diez5: W(5, "Diez"), negativo: W(5, "negativo."), baja5: W(5, "Baja?"),
  sube6: W(6, "sube."), derivada6: W(6, "derivada"), derivadas6: W(6, "derivadas."),
  regla: W(7, "Regla"), primero7: W(7, "primero"), segundo7: W(7, "segundo,"), mas7: W(7, "más"), segundo7b: W(7, "segundo.", 0.5, 0),
  diez8: W(8, "Diez"), quinientos: W(8, "quinientos"), doscientos8: W(8, "Doscientos"), cuatrocientos: W(8, "cuatrocientos"),
  sube9: W(9, "sube"), cien9: W(9, "cien"),
  cociente: W(10, "cociente,"), resta: W(10, "resta"), cuadrado: W(10, "cuadrado."),
  deriva: W(11, "Deriva"), reves: W(11, "revés,"), suma11: W(11, "suma."), ahora: W(11, "Ahora"),
};
const RETO = { t0: E(5) + 0.15, a: "Baja", b: "Sube", gana: "b", y: 1000, pregunta: "El ingreso…" };
const FIN = T.DURACION_S;

const GOLPES = [{ t: M.bajan, f: 0.4 }, { t: M.negativo, f: 0.5 }, { t: RETO.t0 + RETO_S, f: 0.6 }, { t: M.quinientos, f: 0.4 }, { t: M.cuatrocientos, f: 0.4 }, { t: M.cien9, f: 0.8 }];
const im = golpe(GOLPES);
const PLANOS = [{ tipo: "uno", desde: 0 }];

/* ── el ingreso como área: precio (alto) × cantidad (ancho) ── */
const OX = 150, OY = 680, SX = 14 / 1000, SY = 2.4, AMP = 3;
function Rectangulo({ t, p }) {
  if (p <= 0) return null;
  const w = 50000 * SX, h = 200 * SY;
  /* en el gancho el rectángulo «respira»: sube el precio, baja la cantidad */
  const gan = Math.sin(Math.PI * Math.min(1, t / 3.2)) * (1 - rampa(t, M.ingreso2 - 0.3, 0.4));
  const pTop = rampa(t, M.diez3 - 0.2, 0.5), pDer = rampa(t, M.dosmil4 - 0.2, 0.5);
  const hTop = 10 * SY * AMP * sale(pTop) + 30 * gan, wDer = 2000 * SX * AMP * sale(pDer) + 40 * gan;
  const bTop = pulso(t, M.primero7 - 0.2, 1.4) + pulso(t, M.quinientos - 0.3, 1.4) + pulso(t, M.sube9 - 0.2, 1.4);
  const bDer = pulso(t, M.mas7 - 0.1, 1.6) + pulso(t, M.cuatrocientos - 0.3, 1.4);
  const esquina = rampa(t, M.diez5 - 0.2, 0.3) * (1 - rampa(t, M.sube6 - 0.2, 0.3));
  return (
    <Panel x={40} y={110} w={1000} h={760} p={p}>
      {/* lo que queda: precio × (cantidad − 2000) */}
      <div style={{ position: "absolute", left: OX, top: OY - h, width: w - wDer, height: h, background: `linear-gradient(135deg, ${COL.cte}, #C99A2E)`, border: `4px solid ${TINTA}`, boxSizing: "border-box" }} />
      {/* franja que se pierde (derecha) */}
      <div style={{ position: "absolute", left: OX + w - wDer, top: OY - h, width: wDer, height: h, opacity: Math.min(1, (pDer + gan) * 2),
        background: `repeating-linear-gradient(45deg, rgba(242,139,106,.85) 0 12px, rgba(242,139,106,.35) 12px 24px)`, border: `4px dashed ${COL.error}`, boxSizing: "border-box",
        boxShadow: bDer ? `0 0 ${30 * bDer}px ${COL.error}` : "none" }} />
      {/* franja que se gana (arriba) */}
      <div style={{ position: "absolute", left: OX, top: OY - h - hTop, width: w - wDer, height: hTop, opacity: Math.min(1, (pTop + gan) * 2),
        background: ROL.f, border: `4px solid ${TINTA}`, boxSizing: "border-box", boxShadow: bTop ? `0 0 ${30 * bTop}px ${ROL.f}` : "none" }} />
      {/* esquina p'q': la tentación */}
      <div style={{ position: "absolute", left: OX + w - wDer, top: OY - h - hTop, width: wDer, height: hTop, opacity: esquina, background: COL.error, outline: `6px solid ${MANGO}` }} />
      {/* rótulos de los lados */}
      <Tex x={OX + (w - wDer) / 2} y={OY + 38} tex={`${col("x", "q")} = ${col("x", "50\\,000")}\\text{ t}`} tam={44} p={rampa(t, M.cincuenta4 - 0.3, 0.3)} />
      <Tex x={OX - 80} y={OY - h / 2} tex={`${col("f", "p")} = ${col("f", "200")}`} tam={44} p={rampa(t, M.doscientos3 - 0.3, 0.3)} giro={-90} />
      <Tex x={OX + (w - wDer) / 2} y={OY - h / 2} tex={"\\text{ingreso} = p\\cdot q"} tam={54} color={TINTA} p={rampa(t, M.ingreso2 - 0.2, 0.3)} />
      <Tex x={OX + (w - wDer) / 2} y={OY - h - hTop - 40} tex={`${col("f", "p'")} = +10`} tam={42} p={pTop} />
      <Tex x={OX + w + 70} y={OY - h / 2 + 140} tex={col("mal", "q' = -2000")} tam={40} p={pDer} giro={-90} />
      <Tex x={840} y={40} tex={"\\text{franjas ampliadas }\\times 3"} tam={28} color={COL.tinta2} p={rampa(t, M.diez3, 0.3)} />
      <Tex x={500} y={300} tex={col("y", "?")} tam={120} p={rampa(t, M.ingreso1 - 0.3, 0.3) * (1 - rampa(t, M.ingreso2 - 0.3, 0.3))} />
    </Panel>
  );
}

function Uno({ t }) {
  const g = im(t);
  const cam = mover(t, { s: 1.0, x: 540, y: 900 }, [
    { a: M.diez8 - 0.4, b: M.diez8 + 0.4, s: 1.04, x: 540, y: 820 },
    { a: M.cociente - 0.4, b: M.cociente + 0.3, s: 1.0, x: 540, y: 900 },
  ]);
  const enReto = t > RETO.t0 - 0.9 && t < RETO.t0 + RETO_S + 2.6;
  const finSale = 1 - rampa(t, FIN - 1.5, 0.9);
  const rectP = rampa(t, 0.02, 0.35) * (1 - rampa(t, M.cociente - 0.4, 0.35));
  const pasos = [
    { t0: M.diez5 - 0.2, tex: `${col("f", "p'")}\\cdot ${col("x", "q'")} = 10\\cdot(-2000) = ${col("mal", "-20\\,000")}`, tam: 44 },
    { t0: M.regla - 0.1, tex: `(${col("f", "p")}${col("x", "q")})' = ${col("f", "p'")}${col("x", "q")} + ${col("f", "p")}${col("x", "q'")}`, tam: 68 },
    { t0: M.diez8 - 0.1, tex: `10\\cdot 50\\,000 + 200\\cdot(-2000)`, tam: 56 },
    { t0: M.doscientos8 + 0.6, tex: `${col("bien", "500\\,000")} - ${col("mal", "400\\,000")}`, tam: 60 },
    { t0: M.sube9 - 0.2, tex: `= ${col("y", "+100\\,000")}\\ \\text{US\\$/mes}`, tam: 64 },
  ];
  const pasosP = (rampa(t, M.diez5 - 0.4, 0.3) * (1 - rampa(t, RETO.t0 - 0.9, 0.3)) + rampa(t, RETO.t0 + RETO_S + 2.8, 0.35)) * (1 - rampa(t, M.cociente - 0.4, 0.3));
  const tachado = (i, tt) => (i === 0 ? rampa(tt, M.sube6 - 0.1, 0.4) : 0);
  const brillo = (i, tt) => (i === 1 ? pulso(tt, M.regla, 1.4) : i === 4 ? pulso(tt, M.cien9 - 0.2, 1.4) : 0);
  const cocP = rampa(t, M.cociente - 0.2, 0.4) * (1 - rampa(t, M.deriva - 0.4, 0.3));
  const cara = t < M.ingreso2 ? "tranquila" : enReto ? "tranquila" : t > M.cien9 - 0.3 && t < M.cociente ? "estrellas" : t > M.negativo - 0.2 && t < M.sube6 ? "triste" : t > M.sube6 ? "feliz" : "tranquila";
  const resumen = [["Deriva uno, deja el otro", M.deriva - 0.2], ["Al revés", M.reves - 0.3], ["Y suma", M.suma11 - 0.3]];
  return (
    <EscenaV3 cam={cam} mundo="despacho" t={t} dx={g.dx} dy={g.dy}>
      <Rectangulo t={t} p={rectP} />
      <Rotulo x={300} y={930} txt="Precio ↑" p={rampa(t, M.sube1 - 0.3, 0.3) * (1 - rampa(t, M.ingreso2 - 0.3, 0.3))} tam={50} fondo="#DDF4F8" giro={-3} />
      <Rotulo x={640} y={930} txt="Toneladas ↓" p={rampa(t, M.bajan - 0.3, 0.3) * (1 - rampa(t, M.ingreso2 - 0.3, 0.3))} tam={50} fondo="#FFE3D6" giro={3} />
      <Panel x={40} y={900} w={800} h={290} p={pasosP}>
        <Pasos t={t} pasos={pasos} x={0} y={10} w={800} alto={130} tam={60} maxVis={2} brillo={brillo} tachado={tachado} />
      </Panel>
      <Sello x={440} y={1200} bien={false} txt="no es el producto de las derivadas" p={rampa(t, M.derivadas6 - 0.4, 0.25) * (1 - rampa(t, M.regla - 0.2, 0.3))} tam={36} giro={-3} />
      <Rotulo x={440} y={1230} txt="El ingreso sube 100 mil US$ por mes" p={rampa(t, M.cien9 - 0.2, 0.3) * (1 - rampa(t, M.cociente - 0.4, 0.3))} tam={40} fondo="#FFF0C8" giro={-1.5} />
      <Panel x={40} y={200} w={1000} h={400} p={cocP}>
        <Tex x={500} y={42} tex={"\\text{para un cociente}"} tam={40} color={COL.tinta2} />
        <Tex x={500} y={235} tex={`\\left(\\dfrac{${col("f", "p")}}{${col("x", "q")}}\\right)' = \\dfrac{${col("f", "p'")}${col("x", "q")} \\,${col("mal", "-")}\\, ${col("f", "p")}${col("x", "q'")}}{${col("x", "q")}^{${col("mal", "2")}}}`} tam={84} />
      </Panel>
      {resumen.map(([txt, t0], k) => (
        <Papel key={k} x={70 + k * 20} y={640 + k * 170} w={760} h={140} p={rampa(t, t0, 0.4) * finSale} giro={k % 2 ? 1.5 : -1.5} color={k === 2 ? "#DDF4F8" : "#F6F1E7"}>
          <div style={{ position: "absolute", left: 30, top: 0, height: 130, display: "flex", alignItems: "center", fontFamily: "Sora", fontWeight: 800, fontSize: 54, color: TINTA }}>
            <span style={{ color: MANGO, WebkitTextStroke: `3px ${TINTA}`, marginRight: 24 }}>{k + 1}</span>{txt}
          </div>
        </Papel>
      ))}
      <Actor esp="panda-traje" x={940} y={1580} t={t} alto={430} semilla={3} cara={cara}
        bd={-70 * (pulso(t, M.precio3 - 0.3, 0.9) + pulso(t, M.cantidad4 - 0.3, 0.9) + pulso(t, M.regla - 0.3, 0.9))}
        bi={-60 * pulso(t, M.cien9, 1.3)} ladeo={-7 * pulso(t, M.ingreso1 - 0.3, 1.2) + 7 * pulso(t, M.baja5 - 0.3, 1.3)}
        salto={90 * pulso(t, M.cien9 + 0.05, 0.55)} aplasta={0.12 * pulso(t, M.cien9 - 0.15, 0.2)} />
      <Chispas x={500} y={600} t={t} t0={M.cien9} color={MANGO} r={320} />
    </EscenaV3>
  );
}

const pinta = (p, t) => <Uno t={t} />;

const [SFX, fx] = hazSfx();
fx(0.05, "el-sube", 0.2); fx(M.bajan - 0.3, "baja", 0.22); fx(M.ingreso1 - 0.3, "pop", 0.2);
fx(M.ingreso2 - 0.2, "tiza-larga", 0.22); fx(M.diez3 - 0.2, "el-bloque-cae", 0.24); fx(M.dosmil4 - 0.2, "el-serrucho", 0.2);
fx(M.diez5 - 0.2, "tiza", 0.22); fx(M.negativo - 0.1, "bocina-grave", 0.16);
sfxReto(fx, RETO.t0);
fx(M.sube6 - 0.1, "el-marcador", 0.24); fx(M.derivadas6 - 0.4, "el-sello", 0.26);
fx(M.regla - 0.1, "pop", 0.24); fx(M.quinientos - 0.3, "el-monedas", 0.22); fx(M.cuatrocientos - 0.3, "baja", 0.2);
fx(M.cien9 - 0.2, "el-logro", 0.3); fx(M.cien9, "ding-doble", 0.2);
fx(M.cociente - 0.2, "el-whoosh", 0.22);
fx(M.deriva - 0.2, "el-papel", 0.22); fx(M.reves - 0.3, "el-papel", 0.22); fx(M.suma11 - 0.3, "el-papel", 0.22);
fx(M.ahora - 0.1, "ding", 0.22); fx(FIN - 1.5, "el-whoosh", 0.24);

const CLAVE = /^(producto|derivada|derivadas|regla|cociente)[.,:;?…!¡»]*$/i;
export const DURACION = FIN;
export const RETO_SILENCIO = [RETO.t0 - 0.2, RETO.t0 + RETO_S];
export const C112 = marcoLG({ T, planos: PLANOS, pinta, sfx: SFX, clave: CLAVE, audio: "audio/c112-producto.mp3", golpes: GOLPES, reto: RETO, musica: "musica" });
