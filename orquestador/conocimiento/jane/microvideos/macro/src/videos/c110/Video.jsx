/*
 * Cálculo 1 (FIGRI) · T10 «Encontrar asíntotas horizontales y verticales» (técnica: ejemplo resuelto animado).
 * Fuente: programa del curso, sesiones de límites al infinito y límites infinitos (Stewart, Cálculo. Trascendentes
 *   tempranas, 7.ª ed., 2.2 límites infinitos y asíntota vertical; 2.6 límites al infinito y asíntota horizontal).
 * Ejemplo ilustrativo: costo por persona C(x) = 2 + 100/x (miles de pesos), x = miles de vacunados.
 *   100/1000 = 0,1 · 100/1 000 000 = 0,0001 → lím_{x→∞} C = 2 → asíntota horizontal y = 2 (2 mil pesos).
 *   Denominador x = 0 → lím_{x→0⁺} C = +∞ → asíntota vertical x = 0. El numerador (100) nunca se anula.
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

const T = crearTiempo(DATOS, { extra: [0.2, 0.35, 0.35, 0.35, 0.35, RETO_S + 0.5, 0.35, 0.35, 0.35, 0.35], cola: 1.7 });
const { S, E, W } = T;
const M = {
  abarata: W(1, "abarata"), gratis: W(1, "gratis?"),
  costo2: W(2, "costo"), dos2: W(2, "dos"), cien2: W(2, "cien"), equis2: W(2, "equis", 0.5, 1),
  horizontal3: W(3, "horizontal:"), crece: W(3, "crece"), fin3: W(3, "fin."),
  mil4: W(4, "mil:"), millon: W(4, "millón:"), apaga: W(4, "apaga."),
  costo5: W(5, "costo"),
  dosmil6: W(6, "mil:"), nunca: W(6, "nunca"), igual6: W(6, "igual"), horizontal6: W(6, "horizontal."),
  vertical7: W(7, "vertical:"), denominador7: W(7, "denominador."), cero7: W(7, "cero."),
  cerca: W(8, "Cerca"), dispara: W(8, "dispara:"), infinito8: W(8, "infinito."),
  error: W(9, "error"), numerador: W(9, "numerador."),
  horizontal10: W(10, "Horizontal:"), vertical10: W(10, "Vertical:"), ahora: W(10, "Ahora"),
};
const RETO = { t0: E(5) + 0.15, a: "Llega a cero", b: "Se acerca a 2 mil", gana: "b", y: 1000, pregunta: "Con muchísimos vacunados…" };
const FIN = T.DURACION_S;

const C = (x) => 2 + 100 / x;
const GOLPES = [{ t: M.gratis, f: 0.4 }, { t: M.apaga, f: 0.5 }, { t: RETO.t0 + RETO_S, f: 0.6 }, { t: M.horizontal6, f: 0.5 }, { t: M.dispara, f: 0.7 }, { t: M.numerador, f: 0.5 }];
const im = golpe(GOLPES);
const PLANOS = [{ tipo: "uno", desde: 0 }];

function Uno({ t }) {
  const g = im(t);
  const cam = mover(t, { s: 1.0, x: 540, y: 900 }, [
    { a: M.dispara - 0.4, b: M.dispara + 0.3, s: 1.05, x: 470, y: 780 },
    { a: M.error - 0.4, b: M.error + 0.3, s: 1.0, x: 540, y: 900 },
  ]);
  const enReto = t > RETO.t0 - 0.9 && t < RETO.t0 + RETO_S + 2.6;
  const finSale = 1 - rampa(t, FIN - 1.5, 0.9);
  /* el punto viaja: en el gancho baja hacia la derecha; en la horizontal se va lejos; en la vertical se pega al eje */
  const xH = lerp(4, 60, suave(rampa(t, 0.2, M.gratis - 0.2)));
  const xLejos = lerp(60, 98, suave(rampa(t, M.crece - 0.3, 1.6)));
  const xCerca = lerp(30, 3.6, suave(rampa(t, M.cerca - 0.2, M.dispara - M.cerca + 0.4)));
  const enVert = t > M.cerca - 0.3;
  const xp = enVert ? xCerca : t > M.horizontal3 ? xLejos : xH;
  const pPunto = rampa(t, 0.15, 0.3) * (1 - rampa(t, M.costo2 - 0.3, 0.3)) + rampa(t, M.crece - 0.4, 0.3) * (1 - rampa(t, M.millon, 0.3)) + rampa(t, M.cerca - 0.3, 0.3) * (1 - rampa(t, M.error - 0.3, 0.3));
  const asH = rampa(t, M.igual6 - 0.3, 0.6) * finSale, asV = rampa(t, M.cero7 - 0.3, 0.6) * finSale;
  const graf = (
    <Grafica x={40} y={110} w={1000} h={700} dom={[-6, 102]} ran={[-1.5, 32]} p={rampa(t, 0.02, 0.3) * finSale} margen={{ l: 90, r: 40, t: 40, b: 80 }}
      ticks={{ x: [[50, "50"], [100, "100"]], y: [[2, "2"], [10, "10"], [20, "20"], [30, "30"]] }} ejes={{ x: "x", y: "C" }}
      rectas={[{ x1: -6, y1: 2, x2: 102, y2: 2, p: asH, color: MANGO, guion: true, grosor: 7 },
        { x1: 0, y1: -1.5, x2: 0, y2: 32, p: asV, color: COL.error, guion: true, grosor: 7 }]}
      curvas={[{ f: C, de: 3.2, a: 102, p: rampa(t, 0.05, M.gratis - 0.1) * finSale, color: ROL.f, grosor: 12, brillo: pulso(t, M.crece - 0.2, 1.4) + pulso(t, M.dispara - 0.3, 1.2) }]}
      puntos={[{ x: xp, y: C(xp), p: pPunto, color: MANGO, r: 20 }]}
      marcas={[
        { x: xH + 8, y: C(xH) + 3.6, tex: `\\$\\,${col("y", (C(xH)).toFixed(1).replace(".", "{,}"))}\\text{ mil}`, p: rampa(t, 0.2, 0.3) * (1 - rampa(t, M.costo2 - 0.3, 0.3)), tam: 50 },
        { x: 55, y: 22, tex: col("y", "\\text{¿gratis?}"), p: rampa(t, M.gratis - 0.3, 0.3) * (1 - rampa(t, M.costo2 - 0.3, 0.3)), tam: 60 },
        { x: 75, y: 5.6, tex: col("y", "y = 2"), p: asH, tam: 56 },
        { x: 20, y: 26, tex: col("mal", "x = 0"), p: asV, tam: 56 },
        { x: 85, y: 12, tex: "x \\to \\infty", p: rampa(t, M.crece - 0.2, 0.3) * (1 - rampa(t, M.costo5 - 0.4, 0.3)), tam: 54, color: COL.cuad },
      ]}
    />
  );
  /* la fórmula del costo, con el término que se apaga */
  const den = pulso(t, M.denominador7 - 0.2, 1.4) + pulso(t, M.cero7 - 0.2, 1.2);
  const num = t > M.error - 0.2 && t < M.horizontal10 - 0.3 ? 1 : 0;
  const forP = rampa(t, M.costo2 - 0.3, 0.4) * (1 - rampa(t, M.mil4 - 0.4, 0.3)) + rampa(t, M.vertical7 - 0.3, 0.4) * (1 - rampa(t, M.cerca - 0.4, 0.3)) + rampa(t, M.error - 0.3, 0.4) * (1 - rampa(t, M.horizontal10 - 0.4, 0.3));
  const formula = (
    <Panel x={40} y={860} w={790} h={290} p={forP}>
      <Tex x={395} y={105} tex={`C(${col("x", "x")}) = ${col("y", "2")} + \\dfrac{\\textcolor{${num ? COL.error : COL.tinta}}{100}}{\\textcolor{${den > 0.1 ? COL.error : COL.cuad}}{x}}`} tam={84} />
      <Tex x={395} y={250} tex="\text{miles de pesos; } x \text{ en miles de vacunados}" tam={32} color={COL.tinta2} p={rampa(t, M.equis2 - 0.3, 0.3) * (1 - rampa(t, M.horizontal3 - 0.4, 0.3))} />
      <Tex x={395} y={250} tex={col("mal", "\\text{denominador} = 0,\\ \\text{numerador} \\neq 0 \\;\\Rightarrow\\; x = 0")} tam={34} p={rampa(t, M.cero7 - 0.2, 0.3) * (1 - rampa(t, M.cerca - 0.4, 0.3))} />
      <Tex x={395} y={250} tex={col("mal", "100 = 0 \\text{ nunca pasa}")} tam={40} p={rampa(t, M.numerador - 0.3, 0.3)} />
    </Panel>
  );
  const pasos = [
    { t0: M.mil4 - 0.2, tex: `\\dfrac{100}{${col("x", "1000")}} = 0{,}1` },
    { t0: M.millon - 0.2, tex: `\\dfrac{100}{${col("x", "1\\,000\\,000")}} = 0{,}0001` },
    { t0: M.apaga - 0.1, tex: `C \\to ${col("y", "2")} + 0 = ${col("y", "2")}`, tam: 70 },
  ];
  const pasosP = (rampa(t, M.mil4 - 0.4, 0.3) * (1 - rampa(t, RETO.t0 - 0.9, 0.3)) + rampa(t, RETO.t0 + RETO_S + 2.8, 0.35)) * (1 - rampa(t, M.vertical7 - 0.4, 0.3));
  const brillo = (i, tt) => (i === 2 ? pulso(tt, M.apaga, 1.2) : 0);
  const limP = rampa(t, M.dispara - 0.3, 0.4) * (1 - rampa(t, M.error - 0.4, 0.3));
  const cara = enReto ? "tranquila" : t > M.horizontal6 - 0.4 && t < M.horizontal6 + 1.4 ? "estrellas" : t > M.error - 0.2 && t < M.horizontal10 - 0.3 ? "triste" : t > M.apaga - 0.3 ? "feliz" : "tranquila";
  return (
    <EscenaV3 cam={cam} mundo="cancilleria" t={t} dx={g.dx} dy={g.dy}>
      {graf}
      {formula}
      <Panel x={40} y={860} w={790} h={330} p={pasosP}>
        <Pasos t={t} pasos={pasos} x={0} y={10} w={790} alto={155} tam={58} maxVis={2} brillo={brillo} />
      </Panel>
      <Rotulo x={430} y={1225} txt="Ese término se apaga" p={rampa(t, M.apaga - 0.3, 0.3) * (1 - rampa(t, RETO.t0 - 0.9, 0.3))} tam={40} fondo="#FFF0C8" giro={-1.5} />
      <Rotulo x={430} y={1225} txt="y = 2: asíntota horizontal (nunca es gratis)" p={rampa(t, M.horizontal6 - 0.4, 0.3) * (1 - rampa(t, M.vertical7 - 0.4, 0.3))} tam={36} fondo="#FFF0C8" giro={-1} />
      <Panel x={40} y={860} w={790} h={250} p={limP}>
        <Tex x={395} y={125} tex={`\\displaystyle\\lim_{${col("x", "x")}\\to ${col("x", "0")}^{+}} C(${col("x", "x")}) = ${col("mal", "+\\infty")}`} tam={78} />
      </Panel>
      <Sello x={600} y={1170} bien={false} txt="no busques en el numerador" p={rampa(t, M.numerador - 0.2, 0.25) * (1 - rampa(t, M.horizontal10 - 0.4, 0.3))} tam={38} giro={-4} />
      <Papel x={60} y={880} w={740} h={130} p={rampa(t, M.horizontal10 - 0.3, 0.4) * finSale} giro={-1.5} color="#FFF0C8">
        <div style={{ position: "absolute", left: 28, top: 0, height: 120, display: "flex", alignItems: "center", fontFamily: "Sora", fontWeight: 800, fontSize: 44, color: TINTA }}>Horizontal:&nbsp;<span style={{ color: "#5B45C2" }}>x → ∞</span></div>
      </Papel>
      <Papel x={80} y={1040} w={740} h={170} p={rampa(t, M.vertical10 - 0.3, 0.4) * finSale} giro={1.5} color="#FFE3D6">
        <div style={{ position: "absolute", left: 28, top: 8, height: 100, display: "flex", alignItems: "center", fontFamily: "Sora", fontWeight: 800, fontSize: 44, color: TINTA }}>Vertical:&nbsp;<span style={{ color: "#C2452F" }}>denominador = 0</span></div>
        <div style={{ position: "absolute", left: 28, top: 100, fontFamily: "Sora", fontWeight: 700, fontSize: 32, color: TINTA }}>y el numerador ≠ 0 (si no, puede ser un hueco)</div>
      </Papel>
      <Actor esp="gato-gafas" x={950} y={1580} t={t} alto={420} semilla={4} cara={cara}
        bd={-70 * (pulso(t, M.costo2 - 0.3, 0.9) + pulso(t, M.horizontal3 - 0.3, 0.9) + pulso(t, M.vertical7 - 0.3, 0.9))}
        bi={-60 * pulso(t, M.horizontal6, 1.3)} ladeo={-7 * pulso(t, M.gratis - 0.4, 1.2) + 7 * pulso(t, M.numerador - 0.4, 1.3)}
        salto={80 * pulso(t, M.horizontal6 - 0.2, 0.55)} aplasta={0.1 * pulso(t, M.horizontal6 - 0.35, 0.2)} />
      <Chispas x={700} y={300} t={t} t0={M.horizontal6 - 0.2} color={MANGO} r={280} />
    </EscenaV3>
  );
}

const pinta = (p, t) => <Uno t={t} />;

const [SFX, fx] = hazSfx();
fx(0.05, "el-sube", 0.2); fx(M.gratis - 0.3, "pop", 0.22);
fx(M.costo2 - 0.2, "tiza-larga", 0.22); fx(M.crece - 0.3, "desliza", 0.22);
fx(M.mil4 - 0.2, "tiza", 0.22); fx(M.millon - 0.2, "tiza", 0.22); fx(M.apaga - 0.3, "el-luces", 0.22);
sfxReto(fx, RETO.t0);
fx(M.igual6 - 0.3, "el-marcador", 0.24); fx(M.horizontal6 - 0.2, "ding-doble", 0.22);
fx(M.denominador7 - 0.2, "pop", 0.22); fx(M.cero7 - 0.3, "el-marcador", 0.24);
fx(M.cerca - 0.2, "el-sube", 0.24); fx(M.dispara - 0.3, "el-whoosh", 0.24);
fx(M.error - 0.2, "bocina-grave", 0.16); fx(M.numerador - 0.2, "el-sello", 0.26);
fx(M.horizontal10 - 0.3, "el-papel", 0.22); fx(M.vertical10 - 0.3, "el-papel", 0.22);
fx(M.ahora - 0.1, "ding", 0.22); fx(FIN - 1.5, "el-whoosh", 0.24);

const CLAVE = /^(asíntota|horizontal|vertical|denominador|numerador|infinito)[.,:;?…!¡»]*$/i;
export const DURACION = FIN;
export const RETO_SILENCIO = [RETO.t0 - 0.2, RETO.t0 + RETO_S];
export const C110 = marcoLG({ T, planos: PLANOS, pinta, sfx: SFX, clave: CLAVE, audio: "audio/c110-asintotas.mp3", golpes: GOLPES, reto: RETO, musica: "musica" });
