/*
 * Cálculo 1 (FIGRI) · T13 «Felicidades, has creado la regla de la cadena» (concepto).
 * Fuente: programa del curso, sesión de la regla de la cadena (Stewart, Cálculo. Trascendentes tempranas, 7.ª ed.,
 *   3.4 «La regla de la cadena»: dy/dx = dy/du · du/dx; (f∘g)'(x) = f'(g(x))·g'(x)).
 * Ejemplo ilustrativo: u = dólar (pesos), t = semanas, y = recaudo por aranceles (millones).
 *   du/dt = 40 pesos/semana; dy/du = 3 millones por peso → dy/dt = 3 · 40 = 120 millones por semana (no 43 = 40 + 3).
 * Engranajes: cada eslabón multiplica la rapidez (metáfora fiel: las tasas se multiplican, no se suman). Las
 *   velocidades de giro dibujadas son inversamente proporcionales a los radios; las cifras reales van en los rótulos.
 */
import { MANGO, TINTA } from "../../comun/base.jsx";
import { crearTiempo } from "../../comun/tiempo.js";
import { hazSfx, mover } from "../../comun/Video.jsx";
import { EscenaV3, Rotulo, Cifra, sfxReto, RETO_S } from "../../comun/v3.jsx";
import { Actor } from "../lg/piezas.jsx";
import { marcoLG, golpe } from "../lg/marco.jsx";
import { Chispas, Logro } from "../gpf/piezas.jsx";
import { Tex, Panel, Engranaje, ROL, col, COL, rampa, sale, pulso, lerp } from "../c1/kit.jsx";
import DATOS from "./tiempos.json";

const T = crearTiempo(DATOS, { extra: [0.2, 0.35, 0.35, 0.35, 0.35, RETO_S + 0.5, 0.35, 0.35, 0.35, 0.3], cola: 1.7 });
const { S, E, W } = T;
const M = {
  dolar1: W(1, "dólar"), dian: W(1, "DIAN."), cuanto1: W(1, "Cuánto?"),
  engranajes: W(2, "engranajes."), primero: W(2, "Primero:"), cuarenta2: W(2, "cuarenta"), semana2: W(2, "semana."),
  segundo3: W(3, "Segundo:"), peso3: W(3, "peso"), tres3: W(3, "tres"), mas3: W(3, "más."),
  depende: W(4, "depende"), tiempo4: W(4, "tiempo."), dentro: W(4, "dentro"),
  semana5: W(5, "semana,"),
  ciento6: W(6, "Ciento"), arrastra: W(6, "arrastra"), multiplican: W(6, "multiplican."),
  felic: W(7, "Felicidades:"), cadena7: W(7, "cadena."), igual7: W(7, "igual"), por7: W(7, "por"),
  eslabones: W(8, "eslabones,"), multiplicar8: W(8, "multiplicar."),
  derivada9: W(9, "derivada"), afuera: W(9, "afuera,"), adentro: W(9, "adentro."),
  ahora: W(10, "Ahora"),
};
const RETO = { t0: E(5) + 0.15, a: "43 millones", b: "120 millones", gana: "b", y: 1000, pregunta: "Por semana, el recaudo sube…" };
const FIN = T.DURACION_S;

const GOLPES = [{ t: M.dian, f: 0.4 }, { t: M.cuarenta2, f: 0.4 }, { t: M.tres3, f: 0.4 }, { t: RETO.t0 + RETO_S, f: 0.6 }, { t: M.multiplican, f: 0.6 }, { t: M.felic + 0.2, f: 0.9 }];
const im = golpe(GOLPES);
const PLANOS = [{ tipo: "uno", desde: 0 }];

/* engranajes en el mundo: tiempo → dólar → recaudo (→ un eslabón más) */
const G = [
  { x: 245, y: 500, r: 165, d: 16, color: COL.cuad, tex: "t", nom: "tiempo" },
  { x: 0, y: 500, r: 105, d: 10, color: ROL.f, tex: "u", nom: "dólar" },
  { x: 0, y: 500, r: 72, d: 7, color: COL.cte, tex: "y", nom: "recaudo" },
  { x: 0, y: 500, r: 52, d: 5, color: "#F6F1E7", tex: "", nom: "" },
];
for (let k = 1; k < G.length; k++) G[k].x = G[k - 1].x + 1.1 * (G[k - 1].r + G[k].r);

function Uno({ t }) {
  const g = im(t);
  const cam = mover(t, { s: 1.0, x: 540, y: 900 }, [
    { a: M.multiplican - 0.4, b: M.multiplican + 0.3, s: 1.05, x: 520, y: 760 },
    { a: M.felic - 0.4, b: M.felic + 0.3, s: 1.0, x: 540, y: 900 },
  ]);
  const enReto = t > RETO.t0 - 0.9 && t < RETO.t0 + RETO_S + 2.6;
  const finSale = 1 - rampa(t, FIN - 1.5, 0.9);
  /* el giro: arranca en el gancho, se acelera al multiplicar */
  const giro0 = 40 * t + 70 * Math.max(0, t - M.ciento6) - 25 * Math.max(0, Math.min(t, RETO.t0 + RETO_S) - RETO.t0);
  const aparece = [0.05, M.engranajes - 0.6, M.engranajes - 0.3, M.eslabones - 0.2];
  const gearsP = (k) => rampa(t, aparece[k], 0.5) * (k === 3 ? 1 - rampa(t, M.derivada9 - 0.4, 0.3) : 1) * finSale * (1 - 0.75 * rampa(t, M.felic - 0.4, 0.3) * (1 - rampa(t, M.eslabones - 0.5, 0.4)));
  /* en el gancho solo se ven el primero y el último: el dólar se esconde «dentro» */
  const engranes = G.map((e, k) => {
    let ang = giro0;
    for (let j = 1; j <= k; j++) ang = -ang * (G[j - 1].r / G[j].r);
    const desfase = k % 2 ? 180 / G[k].d : 0;
    return <Engranaje key={k} x={e.x} y={e.y} r={e.r} dientes={e.d} giro={ang + desfase} color={e.color} p={gearsP(k)} centro={e.tex ? (k === 0 ? col("x", "t") : e.tex) : undefined} />;
  });
  const etiquetas = G.slice(0, 3).map((e, k) => (
    <Rotulo key={k} x={e.x} y={e.y + e.r * 1.3 + 46} txt={e.nom} p={gearsP(k) * rampa(t, k === 0 ? M.primero - 0.3 : k === 1 ? M.cuarenta2 - 0.3 : M.peso3 - 0.3, 0.3)} tam={36} fondo="#FFF0C8" giro={k % 2 ? 2 : -2} />
  ));
  const tasa1 = rampa(t, M.cuarenta2 - 0.2, 0.3) * finSale * (1 - rampa(t, M.felic - 0.4, 0.3));
  const tasa2 = rampa(t, M.tres3 - 0.2, 0.3) * finSale * (1 - rampa(t, M.felic - 0.4, 0.3));
  const anidaP = rampa(t, M.dentro - 0.4, 0.4) * (1 - rampa(t, RETO.t0 - 0.9, 0.3));
  const cuentaP = rampa(t, RETO.t0 + RETO_S + 2.8, 0.35) * (1 - rampa(t, M.felic - 0.4, 0.3));
  const defP = rampa(t, M.igual7 - 0.6, 0.4) * (1 - rampa(t, M.derivada9 - 0.4, 0.3));
  const compP = rampa(t, M.derivada9 - 0.2, 0.4) * finSale;
  const cara = t < M.engranajes ? "tranquila" : enReto ? "tranquila" : t > M.felic - 0.2 && t < M.felic + 2.4 ? "estrellas" : t > M.multiplican - 0.3 ? "feliz" : "tranquila";
  return (
    <EscenaV3 cam={cam} mundo="despacho" t={t} dx={g.dx} dy={g.dy}>
      <Panel x={30} y={120} w={1020} h={720} p={rampa(t, 0.02, 0.3) * finSale} />
      {engranes}
      {etiquetas}
      <Tex x={(G[0].x + G[1].x) / 2 + 10} y={215} tex={`\\dfrac{d${col("f", "u")}}{d${col("x", "t")}} = 40`} tam={52} p={tasa1} />
      <Tex x={(G[1].x + G[2].x) / 2 + 50} y={290} tex={`\\dfrac{d${col("y", "y")}}{d${col("f", "u")}} = 3`} tam={52} p={tasa2} />
      <Rotulo x={540} y={880} txt="¿Cuánto cambia el recaudo?" p={rampa(t, M.dian - 0.2, 0.3) * (1 - rampa(t, M.engranajes - 0.4, 0.3))} tam={44} fondo="#FFF0C8" giro={-2} />
      <Panel x={40} y={900} w={790} h={220} p={anidaP}>
        <Tex x={395} y={110} tex={`${col("y", "\\text{recaudo}")}\\big(\\,${col("f", "\\text{dólar}")}\\,(${col("x", "t")})\\,\\big)`} tam={64} />
      </Panel>
      <Panel x={40} y={900} w={790} h={220} p={cuentaP}>
        <Tex x={395} y={110} tex={`${col("f", "40")}\\cdot ${col("y", "3")} = ${col("y", "120")}\\ \\text{millones/semana}`} tam={50} p={rampa(t, RETO.t0 + RETO_S + 2.8, 0.3)} />
      </Panel>
      <Panel x={40} y={900} w={790} h={250} p={defP}>
        <Tex x={395} y={125} tex={`\\dfrac{d${col("y", "y")}}{d${col("x", "x")}} = \\dfrac{d${col("y", "y")}}{d${col("f", "u")}}\\cdot\\dfrac{d${col("f", "u")}}{d${col("x", "x")}}`} tam={80} />
      </Panel>
      <Panel x={40} y={900} w={790} h={250} p={compP}>
        <Tex x={395} y={100} tex={`\\big(f(g(${col("x", "x")}))\\big)' = ${col("y", "f'(g(x))")}\\cdot ${col("f", "g'(x)")}`} tam={50} />
        <Tex x={250} y={195} tex={col("y", "\\text{la de afuera}")} tam={40} p={rampa(t, M.afuera - 0.3, 0.3)} />
        <Tex x={560} y={195} tex={col("f", "\\text{por la de adentro}")} tam={40} p={rampa(t, M.adentro - 0.4, 0.3)} />
      </Panel>
      <Actor esp="zorro-corbata" x={935} y={1580} t={t} alto={430} semilla={2} cara={cara}
        bd={-70 * (pulso(t, M.primero - 0.3, 0.9) + pulso(t, M.segundo3 - 0.3, 0.9) + pulso(t, M.eslabones - 0.3, 0.9))}
        bi={-60 * pulso(t, M.felic, 1.3)} ladeo={-7 * pulso(t, M.cuanto1 - 0.3, 1.2) + 7 * pulso(t, M.semana5 - 0.5, 1.3)}
        salto={100 * pulso(t, M.felic + 0.05, 0.55)} aplasta={0.12 * pulso(t, M.felic - 0.15, 0.2)} />
      <Logro t={t} t0={M.felic - 0.05} hasta={M.igual7 - 0.6} termino="la regla" x={470} y={990} tam={140} />
      <Cifra x={470} y={1150} txt="de la cadena" p={rampa(t, M.felic + 0.1, 0.4) * (1 - rampa(t, M.igual7 - 0.9, 0.3))} tam={104} color={MANGO} />
      <Chispas x={500} y={1060} t={t} t0={M.felic} color={MANGO} r={360} />
    </EscenaV3>
  );
}

const pinta = (p, t) => <Uno t={t} />;

const [SFX, fx] = hazSfx();
fx(0.05, "el-maquina-coser", 0.12); fx(M.dian - 0.2, "el-caja-registradora", 0.22);
fx(M.engranajes - 0.6, "el-encaje", 0.24); fx(M.engranajes - 0.3, "el-encaje", 0.24);
fx(M.cuarenta2 - 0.2, "pop", 0.22); fx(M.tres3 - 0.2, "pop", 0.22);
fx(M.dentro - 0.4, "el-papel", 0.22);
sfxReto(fx, RETO.t0);
fx(M.ciento6 - 0.2, "el-maquina-coser", 0.16); fx(M.multiplican - 0.2, "el-monedas", 0.24);
fx(M.felic - 0.1, "el-logro", 0.36); fx(M.felic + 0.1, "ding-doble", 0.22);
fx(M.igual7 - 0.6, "pop", 0.22); fx(M.eslabones - 0.2, "el-encaje", 0.26);
fx(M.derivada9 - 0.2, "el-whoosh", 0.22); fx(M.afuera - 0.3, "pop-suave", 0.2); fx(M.adentro - 0.4, "pop-suave", 0.2);
fx(M.ahora - 0.1, "ding", 0.22); fx(FIN - 1.5, "el-whoosh", 0.24);

const CLAVE = /^(cadena|engranajes|multiplican|eslabones|afuera|adentro)[.,:;?…!¡»]*$/i;
export const DURACION = FIN;
export const RETO_SILENCIO = [RETO.t0 - 0.2, RETO.t0 + RETO_S];
export const C113 = marcoLG({ T, planos: PLANOS, pinta, sfx: SFX, clave: CLAVE, audio: "audio/c113-cadena.mp3", golpes: GOLPES, reto: RETO, musica: "musica" });
