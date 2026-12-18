/*
 * Cálculo 1 (FIGRI) · T14 «Encontrar y clasificar puntos críticos» (técnica: ejemplo resuelto animado).
 * Fuente: programa del curso, sesiones de máximos y mínimos y de cómo afecta la derivada la forma de una gráfica
 *   (Stewart, Cálculo. Trascendentes tempranas, 7.ª ed., 4.1 y 4.3: puntos críticos, prueba de la segunda derivada).
 * Ejemplo ilustrativo (índice de tensión entre dos países, t en meses): I(t) = t³ − 6t² + 9t + 10.
 *   I'(t) = 3t² − 12t + 9 = 3(t − 1)(t − 3) → t = 1 y t = 3. I''(t) = 6t − 12.
 *   I''(1) = −6 < 0 → máximo local I(1) = 14 · I''(3) = 6 > 0 → mínimo local I(3) = 10.
 * Error típico: y = t³ tiene y'(0) = 0 y en 0 no hay máximo ni mínimo.
 */
import { MANGO, TINTA } from "../../comun/base.jsx";
import { crearTiempo } from "../../comun/tiempo.js";
import { hazSfx, mover } from "../../comun/Video.jsx";
import { EscenaV3, Rotulo, sfxReto, RETO_S } from "../../comun/v3.jsx";
import { Actor } from "../lg/piezas.jsx";
import { marcoLG, golpe } from "../lg/marco.jsx";
import { Chispas } from "../gpf/piezas.jsx";
import { Sello } from "../pc/mate.jsx";
import { Grafica, Tex, Panel, Pasos, Papel, ROL, col, COL, rampa, sale, pulso, lerp } from "../c1/kit.jsx";
import DATOS from "./tiempos.json";

const T = crearTiempo(DATOS, { extra: [0.2, 0.35, 0.35, 0.35, 0.35, 0.35, 0.35, RETO_S + 0.5, 0.35, 0.35, 0.35], cola: 1.7 });
const { S, E, W } = T;
const M = {
  subio: W(1, "subió,"), bajo: W(1, "bajó"), volvio: W(1, "volvió"), techo1: W(1, "techo?"),
  indice: W(2, "índice"), diez2: W(2, "diez."),
  techo3: W(3, "techo"), pendiente3: W(3, "pendiente"), cero3: W(3, "cero."),
  derivas: W(4, "Derivas:"), igual4: W(4, "Igual"),
  factorizas: W(5, "Factorizas:"), criticos: W(5, "críticos:"), uno5: W(5, "uno", 0.5, 1), tres5: W(5, "tres.", 0.5, 1),
  segunda: W(6, "segunda"), seis6: W(6, "seis"),
  uno7: W(7, "uno"), menos7: W(7, "menos"),
  techo8: W(8, "Techo:"), abajo: W(8, "abajo."), maximo: W(8, "Máximo"), catorce: W(8, "catorce."),
  tres9: W(9, "tres"), arriba: W(9, "arriba."), minimo: W(9, "Mínimo"), diez9: W(9, "diez."),
  error: W(10, "error"), critico10: W(10, "crítico"), cubo10: W(10, "cubo,"), ninguno: W(10, "ninguno."),
  deriva11: W(11, "Deriva,"), iguala: W(11, "iguala"), clasifica: W(11, "clasifica."), ahora: W(11, "Ahora"),
};
const RETO = { t0: E(7) + 0.15, a: "Techo", b: "Piso", gana: "a", y: 1000, pregunta: "I''(1) = −6: ¿techo o piso?" };
const FIN = T.DURACION_S;

const I = (t) => t * t * t - 6 * t * t + 9 * t + 10;
const GOLPES = [{ t: M.techo1, f: 0.4 }, { t: M.criticos, f: 0.5 }, { t: RETO.t0 + RETO_S, f: 0.6 }, { t: M.catorce, f: 0.6 }, { t: M.diez9, f: 0.5 }, { t: M.ninguno, f: 0.5 }];
const im = golpe(GOLPES);
const PLANOS = [{ tipo: "uno", desde: 0 }];

function Uno({ t }) {
  const g = im(t);
  const cam = mover(t, { s: 1.0, x: 540, y: 900 }, [
    { a: M.maximo - 0.4, b: M.maximo + 0.3, s: 1.03, x: 520, y: 820 },
    { a: M.tres9 - 0.4, b: M.tres9 + 0.4, s: 1.03, x: 560, y: 820 },
    { a: M.error - 0.4, b: M.error + 0.3, s: 1.0, x: 540, y: 900 },
  ]);
  const enReto = t > RETO.t0 - 0.9 && t < RETO.t0 + RETO_S + 2.6;
  const finSale = 1 - rampa(t, FIN - 1.5, 0.9);
  const plano1 = rampa(t, M.pendiente3 - 0.3, 0.5) * (1 - rampa(t, M.deriva11 - 0.4, 0.3));
  const crit = rampa(t, M.criticos - 0.2, 0.4) * (1 - rampa(t, M.deriva11 - 0.4, 0.3));
  const maxP = rampa(t, M.maximo - 0.3, 0.3) * (1 - rampa(t, M.deriva11 - 0.4, 0.3));
  const minP = rampa(t, M.minimo - 0.3, 0.3) * (1 - rampa(t, M.deriva11 - 0.4, 0.3));
  const curvaAbajo = rampa(t, M.abajo - 0.5, 0.5) * (1 - rampa(t, M.tres9 - 0.3, 0.3));
  const curvaArriba = rampa(t, M.arriba - 0.5, 0.5) * (1 - rampa(t, M.error - 0.3, 0.3));
  const graf = (
    <Grafica x={40} y={110} w={1000} h={720} dom={[-0.3, 4.4]} ran={[7.5, 16]} p={rampa(t, 0.02, 0.3) * finSale} margen={{ l: 100, r: 40, t: 40, b: 80 }} cero={false}
      ticks={{ x: [[1, "1"], [3, "3"]], y: [[10, "10"], [14, "14"]] }} ejes={{ x: "t", y: "I" }}
      curvas={[{ f: I, de: -0.25, a: 4.25, p: rampa(t, 0.05, M.techo1 - 0.3) * finSale, color: ROL.f, grosor: 12 }]}
      rectas={[
        { x1: 0.4, y1: 14, x2: 1.6, y2: 14, p: plano1, color: ROL.d, grosor: 9 },
        { x1: 2.4, y1: 10, x2: 3.6, y2: 10, p: plano1, color: ROL.d, grosor: 9 },
        { x1: 1, y1: 7.5, x2: 1, y2: 14, p: crit, color: COL.tinta2, guion: true, grosor: 5 },
        { x1: 3, y1: 7.5, x2: 3, y2: 10, p: crit, color: COL.tinta2, guion: true, grosor: 5 },
      ]}
      puntos={[{ x: 1, y: 14, p: crit, color: MANGO, r: 20, pulso: pulso(t, M.catorce - 0.2, 1) }, { x: 3, y: 10, p: crit, color: MANGO, r: 20, pulso: pulso(t, M.diez9 - 0.2, 1) }]}
      marcas={[
        { x: 1, y: 15.2, tex: col("y", "\\text{máx. local: } 14"), p: maxP, tam: 46 },
        { x: 3, y: 8.6, tex: col("y", "\\text{mín. local: } 10"), p: minP, tam: 46 },
        { x: 1, y: 13.1, tex: "\\frown", p: curvaAbajo, tam: 130, color: COL.error },
        { x: 3, y: 11.0, tex: "\\smile", p: curvaArriba, tam: 130, color: COL.bien },
        { x: 1, y: 15.3, tex: "\\text{pendiente } 0", p: rampa(t, M.cero3 - 0.3, 0.3) * (1 - rampa(t, M.derivas - 0.3, 0.3)), tam: 40, color: ROL.d },
        { x: 2.0, y: 15.5, tex: col("y", "\\text{¿techo?}"), p: rampa(t, M.techo1 - 0.3, 0.3) * (1 - rampa(t, M.indice - 0.3, 0.3)), tam: 56 },
      ]}
    />
  );
  const forP = rampa(t, M.indice - 0.3, 0.4) * (1 - rampa(t, M.derivas - 0.4, 0.3));
  const pasos = [
    { t0: M.derivas - 0.1, tex: `I'(t) = 3t^2 - 12t + 9 = 0`, tam: 58 },
    { t0: M.factorizas - 0.1, tex: `3(t-1)(t-3) = 0`, tam: 62 },
    { t0: M.criticos - 0.1, tex: `t = ${col("y", "1")},\\quad t = ${col("y", "3")}`, tam: 64 },
    { t0: M.segunda - 0.1, tex: `I''(t) = 6t - 12`, tam: 62 },
    { t0: M.uno7 - 0.1, tex: `I''(1) = ${col("mal", "-6")}`, tam: 64 },
    { t0: M.tres9 - 0.2, tex: `I''(3) = ${col("bien", "+6")}`, tam: 64 },
  ];
  const pasosP = (rampa(t, M.derivas - 0.3, 0.3) * (1 - rampa(t, RETO.t0 - 0.9, 0.3)) + rampa(t, RETO.t0 + RETO_S + 2.8, 0.35)) * (1 - rampa(t, M.error - 0.4, 0.3));
  const brillo = (i, tt) => (i === 2 ? pulso(tt, M.criticos, 1.2) : 0);
  /* el error: t³ tiene pendiente 0 en 0 y no es techo ni piso */
  const errP = rampa(t, M.error - 0.2, 0.4) * (1 - rampa(t, M.deriva11 - 0.4, 0.3));
  const cara = enReto ? "tranquila" : t > M.catorce - 0.3 && t < M.catorce + 1.4 ? "estrellas" : t > M.error && t < M.deriva11 ? "triste" : t > M.criticos ? "feliz" : "tranquila";
  const resumen = [["Deriva", M.deriva11 - 0.2], ["Iguala a cero", M.iguala - 0.2], ["Clasifica", M.clasifica - 0.3]];
  return (
    <EscenaV3 cam={cam} mundo="cancilleria" t={t} dx={g.dx} dy={g.dy}>
      {graf}
      <Panel x={40} y={890} w={790} h={200} p={forP}>
        <Tex x={395} y={100} tex={`I(${col("x", "t")}) = ${col("x", "t")}^3 - 6${col("x", "t")}^2 + 9${col("x", "t")} + 10`} tam={60} />
      </Panel>
      <Panel x={40} y={890} w={790} h={290} p={pasosP}>
        <Pasos t={t} pasos={pasos} x={0} y={10} w={790} alto={130} tam={60} maxVis={2} brillo={brillo} />
      </Panel>
      <Panel x={40} y={880} w={790} h={360} p={errP}>
        <Grafica x={0} y={0} w={500} h={360} dom={[-1.5, 1.5]} ran={[-1.6, 1.6]} p={1} margen={{ l: 30, r: 20, t: 20, b: 30 }} fondo={false}
          curvas={[{ f: (x) => x * x * x, de: -1.2, a: 1.2, p: rampa(t, M.error + 0.2, 0.8), color: ROL.f, grosor: 10 }]}
          rectas={[{ x1: -0.6, y1: 0, x2: 0.6, y2: 0, p: rampa(t, M.cubo10, 0.4), color: ROL.d, grosor: 8 }]}
          puntos={[{ x: 0, y: 0, p: rampa(t, M.cubo10, 0.3), color: MANGO, r: 16 }]} />
        <Tex x={640} y={110} tex={`y = ${col("x", "t")}^3`} tam={52} p={rampa(t, M.error + 0.3, 0.3)} />
        <Tex x={640} y={200} tex={"y'(0) = 0"} tam={44} p={rampa(t, M.cubo10, 0.3)} />
      </Panel>
      <Sello x={600} y={1200} bien={false} txt="ni techo ni piso" p={rampa(t, M.ninguno - 0.3, 0.25) * (1 - rampa(t, M.deriva11 - 0.4, 0.3))} tam={44} giro={-4} />
      {resumen.map(([txt, t0], k) => (
        <Papel key={k} x={70 + k * 20} y={880 + k * 120} w={740} h={110} p={rampa(t, t0, 0.4) * finSale} giro={k % 2 ? 1.5 : -1.5} color={k === 2 ? "#DDF4F8" : "#F6F1E7"}>
          <div style={{ position: "absolute", left: 30, top: 0, height: 100, display: "flex", alignItems: "center", fontFamily: "Sora", fontWeight: 800, fontSize: 52, color: TINTA }}>
            <span style={{ color: MANGO, WebkitTextStroke: `3px ${TINTA}`, marginRight: 24 }}>{k + 1}</span>{txt}
          </div>
        </Papel>
      ))}
      <Actor esp="gato-gafas" x={955} y={1580} t={t} alto={420} semilla={4} cara={cara}
        bd={-70 * (pulso(t, M.derivas - 0.3, 0.9) + pulso(t, M.factorizas - 0.3, 0.9) + pulso(t, M.segunda - 0.3, 0.9))}
        bi={-60 * pulso(t, M.catorce, 1.3)} ladeo={-7 * pulso(t, M.techo1 - 0.3, 1.2) + 7 * pulso(t, M.cubo10 - 0.3, 1.3)}
        salto={90 * pulso(t, M.catorce + 0.05, 0.55)} aplasta={0.12 * pulso(t, M.catorce - 0.15, 0.2)} />
      <Chispas x={330} y={330} t={t} t0={M.catorce} color={MANGO} r={260} />
    </EscenaV3>
  );
}

const pinta = (p, t) => <Uno t={t} />;

const [SFX, fx] = hazSfx();
fx(0.05, "el-sube", 0.2); fx(M.bajo - 0.2, "baja", 0.2); fx(M.volvio - 0.1, "el-sube", 0.2); fx(M.techo1 - 0.3, "pop", 0.22);
fx(M.indice - 0.2, "el-papel", 0.22); fx(M.pendiente3 - 0.3, "el-marcador", 0.22);
fx(M.derivas - 0.1, "tiza", 0.22); fx(M.factorizas - 0.1, "tiza", 0.22); fx(M.criticos - 0.2, "ding", 0.22);
fx(M.segunda - 0.1, "tiza", 0.22); fx(M.uno7 - 0.1, "tiza", 0.2);
sfxReto(fx, RETO.t0);
fx(M.abajo - 0.5, "desliza", 0.2); fx(M.catorce - 0.2, "el-logro", 0.3);
fx(M.arriba - 0.5, "desliza", 0.2); fx(M.diez9 - 0.2, "ding-doble", 0.22);
fx(M.error - 0.2, "bocina-grave", 0.16); fx(M.ninguno - 0.3, "el-sello", 0.26);
fx(M.deriva11 - 0.2, "el-papel", 0.22); fx(M.iguala - 0.2, "el-papel", 0.22); fx(M.clasifica - 0.3, "el-papel", 0.22);
fx(M.ahora - 0.1, "ding", 0.22); fx(FIN - 1.5, "el-whoosh", 0.24);

const CLAVE = /^(críticos?|techo[:?]?|piso|máximo|mínimo|derivada|pendiente)[.,:;?…!¡»]*$/i;
export const DURACION = FIN;
export const RETO_SILENCIO = [RETO.t0 - 0.2, RETO.t0 + RETO_S];
export const C115 = marcoLG({ T, planos: PLANOS, pinta, sfx: SFX, clave: CLAVE, audio: "audio/c115-extremos.mp3", golpes: GOLPES, reto: RETO, musica: "musica" });
