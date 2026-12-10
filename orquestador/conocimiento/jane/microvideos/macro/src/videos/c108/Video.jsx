/*
 * Cálculo 1 (FIGRI) · T8 «Felicidades, has creado el interés compuesto» (concepto).
 * Fuente: programa del curso, sesión de aplicaciones de la exponencial (Stewart, Cálculo. Trascendentes tempranas, 7.ª ed.:
 *   interés compuesto A = P(1 + r/n)^{nt} y capitalización continua A = P·e^{rt}).
 * Ejemplo ilustrativo: P = 1000 millones, r = 12 % anual, t = 1 año.
 *   n = 1: 1120 · n = 2: 1000·1,06² = 1123,6 · n = 12: 1000·1,01¹² = 1126,83 · continuo: 1000·e^0,12 = 1127,50.
 *   Lo que pasa de 1120 es interés sobre interés (3,6 en el semestral: 6 % de los 60 del primer pago).
 */
import { MANGO, TINTA } from "../../comun/base.jsx";
import { crearTiempo } from "../../comun/tiempo.js";
import { hazSfx, mover } from "../../comun/Video.jsx";
import { EscenaV3, Rotulo, Cifra, sfxReto, RETO_S } from "../../comun/v3.jsx";
import { Actor } from "../lg/piezas.jsx";
import { marcoLG, golpe } from "../lg/marco.jsx";
import { Chispas, Logro } from "../gpf/piezas.jsx";
import { Tex, Panel, Pasos, Papel, ROL, col, COL, rampa, sale, pulso, lerp } from "../c1/kit.jsx";
import DATOS from "./tiempos.json";

const T = crearTiempo(DATOS, { extra: [0.2, 0.35, 0.35, 0.35, 0.35, 0.35, 0.35, RETO_S + 0.5, 0.35, 0.35, 0.3], cola: 1.7 });
const { S, E, W } = T;
const M = {
  mismo: W(1, "Mismo"), recibe: W(1, "recibe"), seguido: W(1, "seguido."),
  fondo: W(2, "fondo"), mil2: W(2, "mil"), doce: W(2, "doce"),
  pago3: W(3, "pago"), veinte3: W(3, "veinte."),
  seis4: W(4, "seis"), segundo4: W(4, "segundo"), gana4: W(4, "gana"), veintitres: W(4, "veintitrés"),
  interes5: W(5, "interés"), gana5: W(5, "gana"),
  uno6: W(6, "Uno"), mes: W(6, "mes:"), veintiseis: W(6, "veintiséis"),
  segundo7: W(7, "segundo,"), limite: W(7, "límite?"),
  no8: W(8, "No:"), acerca: W(8, "acerca"), veintisiete: W(8, "veintisiete"), tope: W(8, "tope"), e8: W(8, "e."),
  felic: W(9, "Felicidades:"), capital: W(9, "Capital,"), tasa: W(9, "tasa"), periodos: W(9, "periodos,"), anos: W(9, "años."),
  credito: W(10, "crédito"), capitaliza: W(10, "capitaliza."),
  ahora: W(11, "Ahora"),
};
const RETO = { t0: E(7) + 0.15, a: "Sí, sin límite", b: "No, tiene tope", gana: "b", y: 1000, pregunta: "Pagos cada segundo…" };
const FIN = T.DURACION_S;

const GOLPES = [{ t: M.veinte3, f: 0.4 }, { t: M.veintitres, f: 0.5 }, { t: M.veintiseis, f: 0.4 }, { t: RETO.t0 + RETO_S, f: 0.6 }, { t: M.tope, f: 0.5 }, { t: M.felic + 0.2, f: 0.9 }];
const im = golpe(GOLPES);
const PLANOS = [{ tipo: "uno", desde: 0 }];

/* ── columnas: lo que hay al final del año, medido desde 1000 ── */
const PX = 18, BASE = 650, BW = 150, CERO = 1100;
const COLS = [
  { x: 200, v: 1120, nom: "1 pago", tex: "\\times 1{,}12" },
  { x: 410, v: 1123.6, nom: "2 pagos", tex: "\\times 1{,}06^{2}" },
  { x: 620, v: 1126.8, nom: "12 pagos", tex: "\\times 1{,}01^{12}" },
  { x: 830, v: 1127.5, nom: "cada segundo", tex: "\\times e^{0{,}12}" },
];
const num = (v) => String(v).replace(".", "{,}");
function Columnas({ t, p, hook }) {
  if (p <= 0) return null;
  const ent = hook ? [0.1, 99, 0.5, 99] : [M.pago3 - 0.2, M.seis4 - 0.1, M.uno6 - 0.1, M.acerca - 0.2];
  const xs = hook ? [300, 0, 720, 0] : COLS.map((c) => c.x);
  const brillo = pulso(t, M.interes5 - 0.3, 2.2) + pulso(t, M.gana5 - 0.2, 1.2);
  return (
    <Panel x={40} y={110} w={1000} h={760} p={p}>
      <div style={{ position: "absolute", left: 60, top: BASE, width: 880, height: 5, background: COL.tinta2, borderRadius: 3 }} />
      <Tex x={95} y={BASE + 30} tex="1100" tam={30} color={COL.tinta2} />
      {/* eje cortado: la columna empieza en 1100 para que se vea la diferencia */}
      <svg width="60" height="40" style={{ position: "absolute", left: 66, top: BASE - 20 }}><path d="M4 30 L16 8 L28 30 L40 8 L52 30" stroke={COL.tinta2} strokeWidth="5" fill="none" /></svg>
      {/* el techo: el tope que marca e */}
      {!hook && <div style={{ position: "absolute", left: 80, top: BASE - (1127.5 - CERO) * PX, width: 860 * sale(rampa(t, M.tope - 0.3, 0.6)), height: 0, borderTop: `5px dashed ${MANGO}` }} />}
      {!hook && <Tex x={82} y={BASE - (1127.5 - CERO) * PX - 32} tex={col("y", "\\text{tope}")} tam={36} p={rampa(t, M.tope - 0.1, 0.3)} />}
      {COLS.map((c, k) => {
        const a = rampa(t, ent[k], 0.6);
        if (a <= 0 || xs[k] === 0) return null;
        const h120 = (1120 - CERO) * PX * sale(a), hExtra = (c.v - 1120) * PX * sale(rampa(t, ent[k] + 0.35, 0.5));
        const x = xs[k];
        return (
          <div key={k}>
            <div style={{ position: "absolute", left: x - BW / 2, top: BASE - h120, width: BW, height: h120, background: `linear-gradient(90deg, ${COL.cte}, #D9A532)`, borderRadius: hExtra > 1 ? 0 : "8px 8px 0 0", boxShadow: "inset -12px 0 0 rgba(0,0,0,.16)" }} />
            {hExtra > 0 && <div style={{ position: "absolute", left: x - BW / 2, top: BASE - h120 - hExtra, width: BW, height: hExtra, background: "#FFFFFF", borderRadius: "8px 8px 0 0", boxShadow: `0 0 ${8 + 34 * brillo}px ${MANGO}` }} />}
            <Tex x={x} y={BASE - h120 - hExtra - 40} tex={col("y", num(c.v))} tam={44} p={rampa(t, ent[k] + 0.4, 0.3)} />
            <div style={{ position: "absolute", left: x - 100, top: BASE + 16, width: 200, textAlign: "center", fontFamily: "Sora", fontWeight: 700, fontSize: 30, color: COL.tinta, opacity: a }}>{c.nom}</div>
            {!hook && <Tex x={x} y={BASE + 85} tex={c.tex} tam={34} color={COL.tinta2} p={a} />}
          </div>
        );
      })}
      {hook && <Tex x={510} y={300} tex={col("y", "?")} tam={110} p={rampa(t, M.recibe - 0.2, 0.3)} />}
    </Panel>
  );
}

function Uno({ t }) {
  const g = im(t);
  const cam = mover(t, { s: 1.0, x: 540, y: 900 }, [
    { a: M.interes5 - 0.4, b: M.interes5 + 0.3, s: 1.04, x: 540, y: 800 },
    { a: M.uno6 - 0.4, b: M.uno6 + 0.3, s: 1.0, x: 540, y: 900 },
  ]);
  const enReto = t > RETO.t0 - 0.9 && t < RETO.t0 + RETO_S + 2.6;
  const finSale = 1 - rampa(t, FIN - 1.5, 0.9);
  const fHook = rampa(t, 0.05, 0.3) * (1 - rampa(t, M.fondo - 0.3, 0.35));
  const fCol = rampa(t, M.fondo - 0.1, 0.4) * (1 - rampa(t, M.felic - 0.4, 0.3));
  const pasos = [
    { t0: M.pago3 - 0.1, tex: `1000\\cdot 1{,}12 = ${col("y", "1120")}` },
    { t0: M.seis4 + 0.1, tex: `1000\\cdot 1{,}06^{\\,${col("x", "2")}} = ${col("y", "1123{,}6")}` },
    { t0: M.uno6 - 0.1, tex: `1000\\cdot 1{,}01^{\\,${col("x", "12")}} = ${col("y", "1126{,}8")}` },
    { t0: M.acerca - 0.1, tex: `1000\\cdot e^{\\,0{,}12} \\approx ${col("y", "1127{,}5")}` },
  ];
  const pasosP = (rampa(t, M.pago3 - 0.4, 0.3) * (1 - rampa(t, RETO.t0 - 0.9, 0.3)) + rampa(t, RETO.t0 + RETO_S + 2.8, 0.35)) * (1 - rampa(t, M.felic - 0.4, 0.3));
  const brillo = (i, tt) => (i === 3 ? pulso(tt, M.e8 - 0.2, 1.2) : 0);
  /* la fórmula del interés compuesto, pieza por pieza */
  const forP = rampa(t, M.capital - 0.4, 0.4) * (1 - rampa(t, M.credito - 0.4, 0.3));
  const leyenda = [["P", "capital", M.capital, "y"], ["r", "tasa", M.tasa, "f"], ["n", "periodos por año", M.periodos, "x"], ["t", "años", M.anos, "x"]];
  const cara = t < M.fondo ? "tranquila" : enReto ? "tranquila" : t > M.felic - 0.2 && t < M.felic + 2.4 ? "estrellas" : t > M.veintitres - 0.3 ? "feliz" : "tranquila";
  return (
    <EscenaV3 cam={cam} mundo="despacho" t={t} dx={g.dx} dy={g.dy}>
      <Columnas t={t} p={fHook} hook />
      <Columnas t={t} p={fCol} />
      <Rotulo x={480} y={930} txt="Mismo dinero · misma tasa" p={rampa(t, M.mismo, 0.3) * (1 - rampa(t, M.fondo - 0.3, 0.3))} tam={46} fondo="#FFF0C8" giro={-1.5} />
      <Rotulo x={460} y={930} txt="Fondo del Estado: 1000 millones al 12 % anual" p={rampa(t, M.fondo - 0.1, 0.3) * (1 - rampa(t, M.pago3 - 0.4, 0.3))} tam={34} fondo="#FFF0C8" giro={-1} />
      <Rotulo x={760} y={420} txt="interés que gana interés" p={rampa(t, M.interes5 - 0.3, 0.3) * (1 - rampa(t, M.uno6 - 0.3, 0.3))} tam={36} fondo="#FFFFFF" giro={-2} />
      <Panel x={40} y={910} w={790} h={240} p={pasosP}>
        <Pasos t={t} pasos={pasos} x={0} y={10} w={790} alto={110} tam={58} maxVis={2} brillo={brillo} />
      </Panel>
      <Panel x={40} y={150} w={1000} h={560} p={forP}>
        <Tex x={500} y={150} tex={`A = ${col("y", "P")}\\left(1+\\dfrac{${col("f", "r")}}{${col("x", "n")}}\\right)^{${col("x", "n")}\\,${col("x", "t")}}`} tam={96} />
        {leyenda.map(([s, nom, t0, r], k) => (
          <Tex key={k} x={500} y={330 + k * 58} tex={`${col(r, s)}\\text{: ${nom}}`} tam={44} p={rampa(t, t0 - 0.2, 0.3)} />
        ))}
      </Panel>
      <Papel x={90} y={900} w={720} h={210} p={rampa(t, M.credito - 0.3, 0.4) * finSale} giro={-1.5} color="#FFF0C8">
        <div style={{ position: "absolute", left: 30, top: 26, fontFamily: "Sora", fontWeight: 800, fontSize: 44, color: TINTA }}>Crédito o bono:</div>
        <div style={{ position: "absolute", left: 30, top: 100, fontFamily: "Sora", fontWeight: 700, fontSize: 40, color: "#5B45C2" }}>¿cada cuánto se capitaliza?</div>
      </Papel>
      <Actor esp="panda-traje" x={935} y={1580} t={t} alto={430} semilla={3} cara={cara}
        bd={-70 * (pulso(t, M.pago3 - 0.3, 0.9) + pulso(t, M.seis4 - 0.3, 0.9) + pulso(t, M.uno6 - 0.3, 0.9))}
        bi={-60 * pulso(t, M.felic, 1.3)} ladeo={-7 * pulso(t, M.recibe - 0.3, 1.2) + 7 * pulso(t, M.limite - 0.4, 1.3)}
        salto={100 * pulso(t, M.felic + 0.05, 0.55)} aplasta={0.12 * pulso(t, M.felic - 0.15, 0.2)} />
      <Logro t={t} t0={M.felic - 0.05} hasta={M.capital - 0.4} termino="interés" x={470} y={990} tam={140} />
      <Cifra x={470} y={1150} txt="compuesto" p={rampa(t, M.felic + 0.1, 0.4) * (1 - rampa(t, M.capital - 0.7, 0.3))} tam={110} color={MANGO} />
      <Chispas x={500} y={1060} t={t} t0={M.felic} color={MANGO} r={360} />
    </EscenaV3>
  );
}

const pinta = (p, t) => <Uno t={t} />;

const [SFX, fx] = hazSfx();
fx(0.1, "el-monedas", 0.2); fx(0.5, "el-monedas", 0.2); fx(M.recibe - 0.2, "pop", 0.2);
fx(M.fondo - 0.2, "el-whoosh", 0.22); fx(M.mil2 - 0.2, "el-papel", 0.2);
fx(M.pago3 - 0.2, "el-sube", 0.22); fx(M.seis4 - 0.1, "el-sube", 0.22); fx(M.segundo4, "el-monedas", 0.22);
fx(M.interes5 - 0.3, "el-correcto", 0.22); fx(M.uno6 - 0.1, "el-sube", 0.22);
sfxReto(fx, RETO.t0);
fx(M.acerca - 0.2, "el-sube", 0.22); fx(M.tope - 0.3, "el-marcador", 0.24);
fx(M.felic - 0.1, "el-logro", 0.36); fx(M.felic + 0.1, "ding-doble", 0.22);
fx(M.capital - 0.3, "pop", 0.2); fx(M.tasa - 0.2, "pop", 0.2); fx(M.periodos - 0.2, "pop", 0.2); fx(M.anos - 0.2, "pop", 0.2);
fx(M.credito - 0.3, "el-papel", 0.22); fx(M.ahora - 0.1, "ding", 0.22); fx(FIN - 1.5, "el-whoosh", 0.24);

const CLAVE = /^(interés|compuesto|capitaliza|tope|periodos)[.,:;?…!¡»]*$/i;
export const DURACION = FIN;
export const RETO_SILENCIO = [RETO.t0 - 0.2, RETO.t0 + RETO_S];
export const C108 = marcoLG({ T, planos: PLANOS, pinta, sfx: SFX, clave: CLAVE, audio: "audio/c108-interes-compuesto.mp3", golpes: GOLPES, reto: RETO, musica: "musica" });
