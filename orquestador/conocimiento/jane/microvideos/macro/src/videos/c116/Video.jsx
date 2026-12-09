/*
 * Cálculo 1 (FIGRI) · T15 «Regla de L'Hôpital» (técnica: ejemplo resuelto animado).
 * Fuente: programa del curso, sesión 45 (6-nov): «Formas indeterminadas y regla de L'Hôpital»
 *   (Stewart, Cálculo. Trascendentes tempranas, 7.ª ed., 4.4).
 * Ejemplo: lím_{x→0} (e^{2x} − 1)/x. Reemplazar da 0/0 (forma indeterminada).
 *   L'Hôpital: derivas arriba y abajo por separado → 2e^{2x} / 1 → en 0 da 2.
 *   Lectura: cerca de 0, e^{2x} − 1 ≈ 2x (pendiente 2) y x tiene pendiente 1: arriba va a 0 el doble de rápido.
 * Error típico: usar la regla del cociente. Condición: solo con 0/0 o ∞/∞.
 */
import { MANGO, TINTA } from "../../comun/base.jsx";
import { crearTiempo } from "../../comun/tiempo.js";
import { hazSfx, mover } from "../../comun/Video.jsx";
import { EscenaV3, Rotulo, sfxReto, RETO_S } from "../../comun/v3.jsx";
import { Actor } from "../lg/piezas.jsx";
import { marcoLG, golpe } from "../lg/marco.jsx";
import { Chispas } from "../gpf/piezas.jsx";
import { Sello } from "../pc/mate.jsx";
import { Grafica, Tex, Panel, Pasos, Papel, ROL, col, COL, rampa, sale, pulso, lerp, suave } from "../c1/kit.jsx";
import DATOS from "./tiempos.json";

const T = crearTiempo(DATOS, { extra: [0.2, 0.35, 0.35, 0.35, 0.35, 0.35, 0.35, RETO_S + 0.5, 0.35, 0.35, 0.35], cola: 1.7 });
const { S, E, W } = T;
const M = {
  arriba1: W(1, "Arriba"), abajo1: W(1, "Abajo"), cero1: W(1, "cero,", 0.5, 1), uno1: W(1, "uno,"), cualquier: W(1, "cualquier"),
  sofia: W(2, "Sofía"), limite2: W(2, "límite"), tiende: W(2, "tiende"),
  reemplazar: W(3, "Reemplazar"), indeterminada: W(3, "indeterminada."), falta: W(3, "Falta"),
  decide: W(4, "decide"), rapido4: W(4, "rápido"), rapidez: W(4, "rapidez"), derivada4: W(4, "derivada."),
  regla5: W(5, "Regla"), derivas5: W(5, "derivas"), lado5: W(5, "lado."),
  arriba6: W(6, "Arriba:"), abajo6: W(6, "Abajo:"), uno6: W(6, "uno."),
  reemplazas: W(7, "Reemplazas"),
  dos8: W(8, "Dos:"), doble: W(8, "doble"),
  error: W(9, "error"), cociente: W(9, "cociente."), separado9: W(9, "separado."),
  solo: W(10, "solo"), infinito: W(10, "infinito", 0.5, 1),
  revisa: W(11, "Revisa"), deriva11: W(11, "deriva"), reemplaza11: W(11, "reemplaza."), ahora: W(11, "Ahora"),
};
const RETO = { t0: E(7) + 0.15, a: "Da 2", b: "Otra vez 0/0", gana: "a", y: 1000, pregunta: "Reemplazas x = 0…" };
const FIN = T.DURACION_S;

const F = (x) => Math.exp(2 * x) - 1;
const GOLPES = [{ t: M.cualquier, f: 0.4 }, { t: M.indeterminada, f: 0.6 }, { t: RETO.t0 + RETO_S, f: 0.6 }, { t: M.doble, f: 0.6 }, { t: M.cociente, f: 0.5 }];
const im = golpe(GOLPES);
const PLANOS = [{ tipo: "uno", desde: 0 }];

/* gancho: dos columnas que se apagan a la vez */
function Carrera({ t, p }) {
  if (p <= 0) return null;
  const x = lerp(0.5, 0.004, suave(rampa(t, 0.2, M.cualquier - 0.4)));
  const K = 300, base = 600;
  const hN = F(x) * K, hD = x * K;
  return (
    <Panel x={40} y={110} w={1000} h={720} p={p}>
      <div style={{ position: "absolute", left: 120, top: base, width: 760, height: 5, background: COL.tinta2 }} />
      <div style={{ position: "absolute", left: 230, top: base - hN, width: 170, height: hN, background: ROL.f, border: `4px solid ${TINTA}`, borderBottom: "none", borderRadius: "10px 10px 0 0" }} />
      <div style={{ position: "absolute", left: 600, top: base - hD, width: 170, height: hD, background: COL.cuad, border: `4px solid ${TINTA}`, borderBottom: "none", borderRadius: "10px 10px 0 0" }} />
      <Tex x={315} y={base + 50} tex={col("f", "\\text{arriba}")} tam={44} />
      <Tex x={685} y={base + 50} tex={col("x", "\\text{abajo}")} tam={44} />
      <Tex x={315} y={base - hN - 40} tex={col("f", F(x).toFixed(3).replace(".", "{,}"))} tam={42} />
      <Tex x={685} y={base - hD - 40} tex={col("x", x.toFixed(3).replace(".", "{,}"))} tam={42} />
      <Tex x={500} y={120} tex={"\\dfrac{0}{0} = \\;?"} tam={80} p={rampa(t, M.cero1 - 0.4, 0.3)} />
    </Panel>
  );
}

function Uno({ t }) {
  const g = im(t);
  const cam = mover(t, { s: 1.0, x: 540, y: 900 }, [
    { a: M.doble - 0.4, b: M.doble + 0.3, s: 1.03, x: 540, y: 820 },
    { a: M.error - 0.4, b: M.error + 0.3, s: 1.0, x: 540, y: 900 },
  ]);
  const enReto = t > RETO.t0 - 0.9 && t < RETO.t0 + RETO_S + 2.6;
  const finSale = 1 - rampa(t, FIN - 1.5, 0.9);
  const hookP = rampa(t, 0.02, 0.3) * (1 - rampa(t, M.sofia - 0.3, 0.4));
  const grafP = rampa(t, M.decide - 0.4, 0.4) * finSale * (1 - rampa(t, M.revisa - 0.4, 0.3));
  const pend = rampa(t, M.rapidez - 0.3, 0.5);
  const graf = grafP > 0 && (
    <Grafica x={40} y={110} w={1000} h={720} dom={[-0.55, 0.65]} ran={[-0.9, 1.9]} p={grafP} margen={{ l: 80, r: 40, t: 40, b: 70 }}
      ticks={{ x: [], y: [] }} ejes={{ x: "x", y: "" }}
      curvas={[{ f: F, de: -0.55, a: 0.55, p: rampa(t, M.decide - 0.2, 0.8), color: ROL.f, grosor: 12, brillo: pulso(t, M.doble - 0.2, 1.4) },
        { f: (x) => x, de: -0.55, a: 0.65, p: rampa(t, M.decide + 0.1, 0.8), color: COL.cuad, grosor: 12 }]}
      rectas={[{ x1: -0.3, y1: -0.6, x2: 0.3, y2: 0.6, p: pend, color: ROL.d, guion: true, grosor: 7 }]}
      puntos={[{ x: 0, y: 0, p: rampa(t, M.decide, 0.3), color: MANGO, r: 18, pulso: pulso(t, M.rapido4, 1) }]}
      marcas={[
        { x: 0.16, y: 1.6, tex: col("f", "e^{2x}-1"), p: rampa(t, M.decide, 0.3), tam: 50 },
        { x: 0.5, y: 0.25, tex: col("x", "x"), p: rampa(t, M.decide + 0.2, 0.3), tam: 54 },
        { x: -0.32, y: 0.55, tex: col("d", "\\text{pendiente } 2"), p: pend, tam: 42 },
        { x: 0.32, y: -0.45, tex: col("x", "\\text{pendiente } 1"), p: pend, tam: 42 },
        { x: -0.28, y: 1.45, tex: col("y", "\\text{el doble de rápido}"), p: rampa(t, M.doble - 0.3, 0.3) * (1 - rampa(t, M.error - 0.3, 0.3)), tam: 46 },
      ]}
    />
  );
  /* panel del límite: el problema, luego la forma 0/0 */
  const limP = rampa(t, M.limite2 - 0.3, 0.4) * (1 - rampa(t, M.decide - 0.4, 0.3));
  const regP = rampa(t, M.regla5 - 0.3, 0.4) * (1 - rampa(t, M.arriba6 - 0.4, 0.3));
  const pasos = [
    { t0: M.arriba6 - 0.1, tex: `\\text{arriba: } ${col("f", "2e^{2x}")}` , tam: 60 },
    { t0: M.abajo6 - 0.1, tex: `\\text{abajo: } ${col("x", "1")}`, tam: 60 },
    { t0: RETO.t0 + RETO_S + 2.8, tex: `\\dfrac{${col("f", "2e^{0}")}}{${col("x", "1")}} = ${col("y", "2")}`, tam: 70 },
  ];
  const pasosP = rampa(t, M.arriba6 - 0.3, 0.3) * (1 - rampa(t, RETO.t0 - 0.9, 0.3)) + rampa(t, RETO.t0 + RETO_S + 2.8, 0.35) * (1 - rampa(t, M.error - 0.4, 0.3));
  const brillo = (i, tt) => (i === 2 ? pulso(tt, M.dos8 - 0.1, 1.2) : 0);
  const errP = rampa(t, M.error - 0.2, 0.4) * (1 - rampa(t, M.solo - 0.4, 0.3));
  const tacha = rampa(t, M.cociente - 0.1, 0.4);
  const cara = t < M.sofia ? "tranquila" : enReto ? "tranquila" : t > M.dos8 - 0.2 && t < M.dos8 + 1.6 ? "estrellas" : t > M.error && t < M.revisa ? "triste" : t > M.regla5 ? "feliz" : "tranquila";
  const resumen = [["Revisa la forma", M.revisa - 0.2], ["Deriva por separado", M.deriva11 - 0.2], ["Reemplaza", M.reemplaza11 - 0.3]];
  return (
    <EscenaV3 cam={cam} mundo="cancilleria" t={t} dx={g.dx} dy={g.dy}>
      <Carrera t={t} p={hookP} />
      {graf}
      <Rotulo x={200} y={900} txt="¿0?" p={rampa(t, M.cero1, 0.25) * (1 - rampa(t, M.sofia - 0.3, 0.3))} tam={60} fondo="#FFF0C8" giro={-4} />
      <Rotulo x={400} y={970} txt="¿1?" p={rampa(t, M.uno1 - 0.1, 0.25) * (1 - rampa(t, M.sofia - 0.3, 0.3))} tam={60} fondo="#DDF4F8" giro={3} />
      <Rotulo x={620} y={1070} txt="¿cualquier cosa?" p={rampa(t, M.cualquier - 0.2, 0.25) * (1 - rampa(t, M.sofia - 0.3, 0.3))} tam={50} fondo="#FFE3D6" giro={-2} />
      <Panel x={40} y={150} w={1000} h={580} p={limP}>
        <Tex x={500} y={150} tex={`\\displaystyle\\lim_{${col("x", "x")}\\to 0} \\dfrac{${col("f", "e^{2x}-1")}}{${col("x", "x")}}`} tam={86} />
        <Tex x={500} y={440} tex={`\\dfrac{${col("f", "e^{0}-1")}}{${col("x", "0")}} = \\dfrac{0}{0}`} tam={80} p={rampa(t, M.reemplazar - 0.2, 0.35)} />
      </Panel>
      <Sello x={560} y={800} bien={false} txt="forma indeterminada" p={rampa(t, M.indeterminada - 0.3, 0.25) * (1 - rampa(t, M.decide - 0.4, 0.3))} tam={46} giro={-4} />
      <Panel x={40} y={890} w={790} h={250} p={regP}>
        <Tex x={395} y={50} tex={"\\text{regla de L'Hôpital}"} tam={38} color={COL.tinta2} />
        <Tex x={395} y={150} tex={`\\lim \\dfrac{${col("f", "f")}}{${col("x", "g")}} = \\lim \\dfrac{${col("f", "f'")}}{${col("x", "g'")}}`} tam={76} />
      </Panel>
      <Panel x={40} y={890} w={790} h={290} p={pasosP}>
        <Pasos t={t} pasos={pasos} x={0} y={10} w={790} alto={135} tam={60} maxVis={2} brillo={brillo} />
      </Panel>
      <Panel x={40} y={880} w={790} h={320} p={errP}>
        <Tex x={395} y={90} tex={`\\dfrac{f'g - fg'}{g^2}`} tam={66} p={1} />
        <div style={{ position: "absolute", left: 250, top: 90, width: 300 * tacha, height: 10, background: COL.error, borderRadius: 6, transform: "rotate(-8deg)" }} />
        <Tex x={395} y={240} tex={`${col("bien", "\\checkmark")}\\;\\; \\dfrac{${col("f", "f'")}}{${col("x", "g'")}}\\ \\text{por separado}`} tam={58} p={rampa(t, M.separado9 - 0.3, 0.3)} />
      </Panel>
      <Sello x={460} y={1235} bien={false} txt="no es la regla del cociente" p={rampa(t, M.cociente - 0.2, 0.25) * (1 - rampa(t, M.solo - 0.4, 0.3))} tam={36} giro={-4} />
      <Papel x={70} y={900} w={760} h={200} p={rampa(t, M.solo - 0.3, 0.4) * (1 - rampa(t, M.revisa - 0.4, 0.3))} giro={-1.5} color="#FFF0C8">
        <div style={{ position: "absolute", left: 30, top: 22, fontFamily: "Sora", fontWeight: 800, fontSize: 42, color: TINTA }}>Solo vale con</div>
        <div style={{ position: "absolute", left: 30, top: 92, fontFamily: "Sora", fontWeight: 800, fontSize: 64, color: "#5B45C2" }}>0/0 &nbsp;o&nbsp; ∞/∞</div>
      </Papel>
      {resumen.map(([txt, t0], k) => (
        <Papel key={k} x={70 + k * 20} y={240 + k * 190} w={760} h={150} p={rampa(t, t0, 0.4) * finSale} giro={k % 2 ? 1.5 : -1.5} color={k === 2 ? "#DDF4F8" : "#F6F1E7"}>
          <div style={{ position: "absolute", left: 30, top: 0, height: 140, display: "flex", alignItems: "center", fontFamily: "Sora", fontWeight: 800, fontSize: 56, color: TINTA }}>
            <span style={{ color: MANGO, WebkitTextStroke: `3px ${TINTA}`, marginRight: 24 }}>{k + 1}</span>{txt}
          </div>
        </Papel>
      ))}
      <Actor esp="zorro-corbata" x={945} y={1580} t={t} alto={430} semilla={2} cara={cara}
        bd={-70 * (pulso(t, M.sofia - 0.3, 0.9) + pulso(t, M.derivas5 - 0.3, 0.9) + pulso(t, M.reemplazas - 0.3, 0.9))}
        bi={-60 * pulso(t, M.dos8, 1.3)} ladeo={-7 * pulso(t, M.cualquier - 0.3, 1.2) + 7 * pulso(t, M.cociente - 0.4, 1.3)}
        salto={90 * pulso(t, M.dos8 + 0.05, 0.55)} aplasta={0.12 * pulso(t, M.dos8 - 0.15, 0.2)} />
      <Chispas x={420} y={1020} t={t} t0={M.dos8} color={MANGO} r={280} />
    </EscenaV3>
  );
}

const pinta = (p, t) => <Uno t={t} />;

const [SFX, fx] = hazSfx();
fx(0.1, "baja", 0.2); fx(M.cero1 - 0.4, "pop", 0.22); fx(M.uno1 - 0.1, "pop", 0.22); fx(M.cualquier - 0.2, "pop", 0.22);
fx(M.limite2 - 0.3, "tiza-larga", 0.22); fx(M.reemplazar - 0.2, "tiza", 0.22); fx(M.indeterminada - 0.3, "el-sello", 0.26);
fx(M.decide - 0.3, "el-whoosh", 0.22); fx(M.rapidez - 0.3, "el-marcador", 0.22);
fx(M.regla5 - 0.3, "pop", 0.24); fx(M.arriba6 - 0.1, "tiza", 0.22); fx(M.abajo6 - 0.1, "tiza", 0.22);
sfxReto(fx, RETO.t0);
fx(M.dos8 - 0.2, "el-logro", 0.3); fx(M.doble - 0.2, "el-sube", 0.22);
fx(M.error - 0.2, "bocina-grave", 0.16); fx(M.cociente - 0.1, "el-marcador", 0.24); fx(M.cociente - 0.2, "el-sello", 0.24);
fx(M.solo - 0.3, "el-papel", 0.22);
fx(M.revisa - 0.2, "el-papel", 0.22); fx(M.deriva11 - 0.2, "el-papel", 0.22); fx(M.reemplaza11 - 0.3, "el-papel", 0.22);
fx(M.ahora - 0.1, "ding", 0.22); fx(FIN - 1.5, "el-whoosh", 0.24);

const CLAVE = /^(L'Hôpital:?|indeterminada|derivada|derivas|cociente|separado)[.,:;?…!¡»]*$/i;
export const DURACION = FIN;
export const RETO_SILENCIO = [RETO.t0 - 0.2, RETO.t0 + RETO_S];
export const C116 = marcoLG({ T, planos: PLANOS, pinta, sfx: SFX, clave: CLAVE, audio: "audio/c116-lhopital.mp3", golpes: GOLPES, reto: RETO, musica: "musica" });
