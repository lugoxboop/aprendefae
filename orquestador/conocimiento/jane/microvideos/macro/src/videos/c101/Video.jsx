/*
 * Cálculo 1 (FIGRI) · T1 «Resolver una desigualdad cuadrática con tabla de signos» (técnica: ejemplo resuelto).
 * Fuente: programa del curso, sesiones 2-4 (22-27 jul): «Desigualdades lineales y no lineales»,
 *   Stewart, Cálculo. Trascendentes tempranas, 7.ª ed., Apéndice A (y repaso de factorización).
 * Ejemplo (ilustrativo): recaudo de un peaje R(x) = x(10 − x) millones, x = precio en miles de pesos.
 *   x(10 − x) > 21 ⇔ −x² + 10x − 21 > 0 ⇔ x² − 10x + 21 < 0 (×(−1) voltea) ⇔ (x − 3)(x − 7) < 0 ⇔ 3 < x < 7.
 *   Pruebas: x = 2 → (−)(−) = + ; x = 5 → (+)(−) = − ; x = 8 → (+)(+) = +.  R(5) = 25 > 21.
 * Error típico (no voltear): x² − 10x + 21 > 0 → x < 3 o x > 7: justo donde R < 21.
 */
import { MANGO } from "../../comun/base.jsx";
import { crearTiempo } from "../../comun/tiempo.js";
import { hazSfx, mover } from "../../comun/Video.jsx";
import { EscenaV3, Cifra, Rotulo, sfxReto, RETO_S } from "../../comun/v3.jsx";
import { Actor } from "../lg/piezas.jsx";
import { marcoLG, golpe } from "../lg/marco.jsx";
import { Chispas } from "../gpf/piezas.jsx";
import { Sello } from "../pc/mate.jsx";
import { Grafica, Tex, Panel, Pasos, RectaSignos, ROL, col, COL, rampa, sale, pulso, lerp, suave } from "../c1/kit.jsx";
import DATOS from "./tiempos.json";

const T = crearTiempo(DATOS, { extra: [0.2, 0.3, 0.3, 0.35, RETO_S + 0.5, 0.3, 0.3, 0.3, 0.3, 0.35, 0.35, 0.3], cola: 1.7 });
const { S, E, W } = T;
const M = {
  barato: W(1, "barato:"), poco: W(1, "poco."), caro: W(1, "caro:"), nadie: W(1, "nadie"), zona1: W(1, "zona"),
  sofia: W(2, "Sofía,"), recaudo2: W(2, "recaudo"), precio2: W(2, "precio"),
  veintiun: W(3, "veintiún"), desig: W(3, "desigualdad."),
  lado: W(4, "lado:"), mayor: W(4, "Mayor"),
  menor5: W(5, "Menor:"), voltea: W(5, "voltea"),
  factor: W(6, "Factorizas:"), siete6: W(6, "siete."),
  tres7: W(7, "Tres"), siete7: W(7, "siete"), zonas7: W(7, "zonas."),
  dos8: W(8, "dos:"), positivo8: W(8, "positivo."), nosirve: W(8, "No"),
  cinco9: W(9, "cinco:"), negativo9: W(9, "negativo."), sirve9: W(9, "Sirve."), ocho9: W(9, "ocho:"), positivo9: W(9, "positivo"),
  respuesta: W(10, "respuesta"), entre: W(10, "entre"), pesos: W(10, "pesos."),
  error: W(11, "error"), voltear: W(11, "voltear"), justo: W(11, "justo"), menos11: W(11, "menos."),
  todo12: W(12, "Todo"), ahora: W(12, "Ahora"),
};
const RETO = { t0: E(4) + 0.15, a: "> 0", b: "< 0", gana: "b", y: 960, pregunta: "x² − 10x + 21  ¿ ? 0" };
const tapa = (t) => 1 - rampa(t, RETO.t0 - 0.9, 0.3) * (1 - rampa(t, RETO.t0 + RETO_S + 2.6, 0.3));
const FIN = T.DURACION_S;

const R = (x) => x * (10 - x);
/* el punto que recorre la curva en el gancho: barato → caro → medio */
function xGancho(t) {
  const L = [[0, 1.2], [M.poco, 1.2], [M.nadie + 0.3, 9.2], [M.zona1, 5], [M.sofia, 5]];
  for (let k = 1; k < L.length; k++) if (t < L[k][0]) return lerp(L[k - 1][1], L[k][1], suave((t - L[k - 1][0]) / Math.max(0.01, L[k][0] - L[k - 1][0])));
  return 5;
}
const GOLPES = [{ t: M.voltea, f: 0.55 }, { t: M.siete6, f: 0.4 }, { t: RETO.t0 + RETO_S, f: 0.6 }, { t: M.sirve9, f: 0.4 }, { t: M.respuesta + 0.3, f: 0.8 }, { t: M.justo, f: 0.5 }];
const im = golpe(GOLPES);
const PLANOS = [{ tipo: "uno", desde: 0 }];

function Uno({ t }) {
  const g = im(t);
  const cam = mover(t, { s: 1.0, x: 540, y: 900 }, [
    { a: M.lado - 0.3, b: M.lado + 0.5, s: 1.04, x: 520, y: 980 },
    { a: M.tres7 - 0.3, b: M.tres7 + 0.5, s: 1.06, x: 480, y: 1040 },
    { a: M.respuesta - 0.4, b: M.respuesta + 0.3, s: 1.0, x: 540, y: 900 },
    { a: M.error - 0.3, b: M.error + 0.4, s: 1.03, x: 540, y: 880 },
    { a: FIN - 2.2, b: FIN - 1.2, s: 1.0, x: 540, y: 900 },
  ]);
  const enReto = t > RETO.t0 - 0.9 && t < RETO.t0 + RETO_S + 2.6;
  const finSale = 1 - rampa(t, FIN - 1.5, 0.9);
  const enError = t > M.error - 0.2 && t < M.todo12 - 0.2;
  const xg = xGancho(t);
  const zonaBien = rampa(t, M.respuesta + 0.2, 0.5) * (1 - rampa(t, M.error - 0.3, 0.3) + rampa(t, M.todo12 - 0.2, 0.3)) * finSale;
  const zonaMal = rampa(t, M.justo - 0.4, 0.4) * (1 - rampa(t, M.todo12 - 0.3, 0.3));
  const graf = (
    <Grafica x={40} y={110} w={1000} h={600} dom={[-0.6, 10.6]} ran={[-2, 28]} p={1}
      margen={{ l: 100, r: 40, t: 50, b: 80 }}
      ticks={{ x: [[3, "3"], [5, "5"], [7, "7"], [10, "10"]], y: [[21, "21"]] }} ejes={{ x: "x", y: "R" }}
      curvas={[{ f: R, de: 0, a: 10, p: rampa(t, 0.05, 1.3) * finSale, color: ROL.f, grosor: 11 }]}
      zonas={[{ a: 3, b: 7, p: zonaBien, color: COL.bien }, { a: 0, b: 3, p: zonaMal, color: COL.error }, { a: 7, b: 10, p: zonaMal, color: COL.error }]}
      asint={[{ v: 21, eje: "h", p: rampa(t, M.veintiun - 0.2, 0.6) * finSale, color: MANGO }]}
      puntos={[{ x: xg, y: R(xg), p: rampa(t, 0.4, 0.3) * (1 - rampa(t, M.sofia + 0.4, 0.3)), color: MANGO, r: 22 },
        { x: 3, y: 21, p: rampa(t, M.tres7 - 0.3, 0.3) * finSale, color: COL.cte, r: 15 }, { x: 7, y: 21, p: rampa(t, M.siete7 - 0.3, 0.3) * finSale, color: COL.cte, r: 15 }]}
      marcas={[
        { x: 1.3, y: 4, tex: "\\text{recauda poco}", dy: -40, p: rampa(t, M.barato - 0.1, 0.3) * (1 - rampa(t, M.caro - 0.2, 0.3)), tam: 42, color: COL.tinta2 },
        { x: 8.6, y: 6, tex: "\\text{nadie pasa}", dy: -40, p: rampa(t, M.nadie - 0.2, 0.3) * (1 - rampa(t, M.zona1 - 0.1, 0.3)), tam: 42, color: COL.tinta2 },
        { x: 5, y: 12, tex: `${col("y", "R")} = ${col("x", "x")}\\,(10-${col("x", "x")})`, p: rampa(t, M.recaudo2 - 0.2, 0.4) * (1 - rampa(t, M.lado - 0.3, 0.3)), tam: 54 },
        { x: 5, y: 12, tex: "3 < x < 7", p: zonaBien * rampa(t, M.respuesta, 0.3) * (1 - rampa(t, M.error - 0.3, 0.3)), tam: 70, color: COL.bien },
        { x: 9.2, y: 23.4, tex: `> 21`, p: rampa(t, M.veintiun - 0.1, 0.3) * (1 - rampa(t, M.lado - 0.3, 0.3)), tam: 46, color: MANGO },
      ]}
    />
  );
  const pasos = [
    { t0: M.veintiun - 0.1, tex: `${col("x", "x")}\\,(10-${col("x", "x")}) > 21` },
    { t0: M.lado, tex: `${col("x", "x")}^2-10${col("x", "x")}+21 \\;\\; \\boxed{\\;?\\;} \\;\\; 0` },
    { t0: M.menor5 - 0.1, tex: `${col("x", "x")}^2-10${col("x", "x")}+21 ${col("d", "<")} 0`, nota: "×(−1) voltea" },
    { t0: M.factor, tex: `(${col("x", "x")}-3)(${col("x", "x")}-7) < 0` },
  ];
  const brillo = (i, tt) => (i === 2 ? pulso(tt, M.voltea - 0.3, 1.2) : i === 3 ? pulso(tt, M.siete6 - 0.2, 1) : 0);
  /* recta de signos */
  const zonas = [
    { a: -0.6, b: 3, p: rampa(t, M.dos8 - 0.1, 0.3), color: COL.error, signo: "+", ps: rampa(t, M.positivo8 - 0.3, 0.3) },
    { a: 3, b: 7, p: rampa(t, M.cinco9 - 0.1, 0.3), color: COL.bien, signo: "-", ps: rampa(t, M.negativo9 - 0.2, 0.3) },
    { a: 7, b: 10.6, p: rampa(t, M.ocho9 - 0.1, 0.3), color: COL.error, signo: "+", ps: rampa(t, M.positivo9 - 0.2, 0.3) },
  ].map((z) => ({ ...z, p: z.p * (1 - rampa(t, M.error - 0.3, 0.3)) * finSale, ps: z.ps * (1 - rampa(t, M.error - 0.3, 0.3)) * finSale }));
  const pRecta = rampa(t, M.tres7 - 0.4, 0.4) * finSale;
  /* la sonda: una ficha con el número de prueba que cae en su zona */
  const sonda = (v, t0, t1) => {
    const q = rampa(t, t0 - 0.2, 0.45), fuera = rampa(t, t1 - 0.25, 0.25);
    if (q <= 0 || fuera >= 1) return null;
    const X = 40 + 20 + 30 + ((v + 0.6) / 11.2) * (760 - 60);
    return <Tex key={v} x={X} y={1120 - 140 * (1 - sale(q)) - 50 * Math.sin(Math.PI * q)} tex={`\\boxed{${v}}`} tam={66} p={q * (1 - fuera)} color={MANGO} />;
  };
  const cara = t < M.sofia ? "triste" : enReto ? "tranquila" : t > M.respuesta && t < M.error ? "estrellas" : t > M.justo - 0.2 && t < M.todo12 ? "triste" : t > M.sirve9 ? "feliz" : "tranquila";
  return (
    <EscenaV3 cam={cam} mundo="despacho" t={t} dx={g.dx} dy={g.dy}>
      {graf}
      <Panel x={40} y={740} w={1000} h={300} p={tapa(t) * (rampa(t, M.veintiun - 0.4, 0.3) * (1 - rampa(t, M.respuesta - 0.4, 0.3)))}>
        <Pasos t={t} pasos={pasos} x={0} y={20} w={1000} alto={130} tam={60} maxVis={2} brillo={brillo} />
      </Panel>
      <Panel x={40} y={1060} w={800} h={260} p={pRecta}>
        <RectaSignos x={20} y={40} w={760} a={-0.6} b={10.6} p={1} marcas={[{ v: 3, tex: "3", p: rampa(t, M.tres7 - 0.2, 0.3) }, { v: 7, tex: "7", p: rampa(t, M.siete7 - 0.2, 0.3) }]} zonas={zonas} />
      </Panel>
      {sonda(2, M.dos8, M.positivo8 - 0.3)}{sonda(5, M.cinco9, M.negativo9 - 0.2)}{sonda(8, M.ocho9, M.positivo9 - 0.2)}
      <Sello x={420} y={1000} bien={false} txt="no sirve" p={rampa(t, M.nosirve - 0.2, 0.3) * (1 - rampa(t, M.cinco9 - 0.3, 0.3))} tam={42} />
      <Sello x={420} y={1000} bien txt="sirve" p={rampa(t, M.sirve9 - 0.2, 0.3) * (1 - rampa(t, M.ocho9 - 0.3, 0.3))} tam={42} />
      {/* la respuesta */}
      <Panel x={60} y={760} w={960} h={260} p={rampa(t, M.respuesta - 0.2, 0.35) * (1 - rampa(t, M.error - 0.3, 0.3)) + rampa(t, M.todo12 - 0.1, 0.3) * finSale * (t > M.todo12 ? 1 : 0)}>
        <Tex x={480} y={90} tex={`3 < ${col("x", "x")} < 7`} tam={96} color={COL.bien} />
        <Tex x={480} y={195} tex={"\\text{entre 3 mil y 7 mil pesos}"} tam={50} color={COL.tinta2} p={rampa(t, M.entre - 0.2, 0.3)} />
      </Panel>
      {/* el error */}
      <Panel x={60} y={760} w={960} h={300} p={rampa(t, M.voltear - 0.3, 0.3) * (1 - rampa(t, M.todo12 - 0.3, 0.3))} marco={COL.error}>
        <Tex x={480} y={90} tex={`${col("x", "x")}^2-10${col("x", "x")}+21 \\;${col("mal", ">")}\\; 0`} tam={70} />
        <Tex x={480} y={200} tex={`${col("x", "x")}<3 \\;\\;\\text{o}\\;\\; ${col("x", "x")}>7`} tam={64} color={COL.error} p={rampa(t, M.justo - 0.3, 0.3)} />
      </Panel>
      <Sello x={560} y={1110} bien={false} txt="recaudan menos de 21" p={rampa(t, M.menos11 - 0.5, 0.3) * (1 - rampa(t, M.todo12 - 0.3, 0.3))} tam={42} />
      <Chispas x={540} y={850} t={t} t0={M.respuesta + 0.2} color={COL.bien} r={320} />
      <Actor esp="zorro-corbata" x={920} y={1580} t={t} alto={430} semilla={2} cara={cara}
        bd={-80 * pulso(t, M.sofia - 0.2, 1.2) - 70 * (pulso(t, M.dos8 - 0.3, 0.8) + pulso(t, M.cinco9 - 0.3, 0.8) + pulso(t, M.ocho9 - 0.3, 0.8)) - 60 * pulso(t, M.lado - 0.3, 1)}
        bi={-60 * pulso(t, M.respuesta, 1.3)} ladeo={-7 * pulso(t, M.zona1 - 0.4, 1.2) + 6 * pulso(t, M.mayor - 0.3, 1.4)}
        salto={100 * pulso(t, M.respuesta + 0.1, 0.55) + 30 * pulso(t, M.sirve9, 0.4)} aplasta={0.12 * pulso(t, M.respuesta - 0.1, 0.2)} espejo />
    </EscenaV3>
  );
}

const pinta = (p, t) => <Uno t={t} />;

const [SFX, fx] = hazSfx();
fx(0.05, "tiza-larga", 0.22); fx(M.caro - 0.2, "desliza", 0.22); fx(M.nadie, "bocina-grave", 0.16);
fx(M.veintiun - 0.2, "el-marcador", 0.24);
fx(M.lado, "el-whoosh", 0.22);
sfxReto(fx, RETO.t0);
fx(M.voltea - 0.2, "rebobina", 0.22);
fx(M.factor, "tiza", 0.22); fx(M.siete6 - 0.1, "el-encaje", 0.26);
fx(M.tres7 - 0.2, "pop-suave", 0.24); fx(M.siete7 - 0.2, "pop-suave", 0.24);
[M.dos8, M.cinco9, M.ocho9].forEach((m) => fx(m - 0.1, "el-madera-cae", 0.22));
fx(M.nosirve - 0.2, "toc-grave", 0.2); fx(M.sirve9 - 0.2, "el-correcto", 0.26);
fx(M.respuesta - 0.1, "el-logro", 0.32);
fx(M.voltear - 0.3, "bocina-grave", 0.2);
fx(M.todo12 - 0.1, "el-whoosh", 0.22); fx(M.ahora - 0.1, "ding", 0.22); fx(FIN - 1.5, "el-whoosh", 0.24);

const CLAVE = /^(desigualdad|voltea|factorizas|zonas?|signo|zona)[.,:;?…!¡»]*$/i;
export const DURACION = FIN;
export const RETO_SILENCIO = [RETO.t0 - 0.2, RETO.t0 + RETO_S];
export const C101 = marcoLG({ T, planos: PLANOS, pinta, sfx: SFX, clave: CLAVE, audio: "audio/c101-desigualdad.mp3", golpes: GOLPES, reto: RETO, musica: "musica" });
