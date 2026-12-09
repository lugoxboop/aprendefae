/*
 * Cálculo 1 (FIGRI) · T13 «Felicidades, has creado el costo marginal» (concepto).
 * Fuente: programa del curso, sesión de razones de cambio en economía (Stewart, Cálculo. Trascendentes tempranas, 7.ª ed.,
 *   3.7 «Razones de cambio en las ciencias naturales y sociales»: costo marginal C'(x)).
 * Modelo ilustrativo (millones de pesos, x = colegios dotados): C(x) = 2000 + 30x + 0,02x².
 *   C(100) = 5200 → promedio 52 por colegio. Costo fijo C(0) = 2000. C'(x) = 30 + 0,04x → C'(100) = 34.
 *   C(101) − C(100) = 5234,02 − 5200 = 34,02 ≈ C'(100).
 * Gráfica: el promedio es la pendiente de la recta desde el origen; el marginal, la de la tangente.
 */
import { MANGO, TINTA } from "../../comun/base.jsx";
import { crearTiempo } from "../../comun/tiempo.js";
import { hazSfx, mover } from "../../comun/Video.jsx";
import { EscenaV3, Rotulo, Cifra, sfxReto, RETO_S } from "../../comun/v3.jsx";
import { Actor } from "../lg/piezas.jsx";
import { marcoLG, golpe } from "../lg/marco.jsx";
import { Chispas, Logro } from "../gpf/piezas.jsx";
import { Sello } from "../pc/mate.jsx";
import { Grafica, Tex, Panel, Pasos, Papel, ROL, col, COL, rampa, sale, pulso, lerp } from "../c1/kit.jsx";
import DATOS from "./tiempos.json";

const T = crearTiempo(DATOS, { extra: [0.2, 0.35, 0.35, 0.35, 0.35, RETO_S + 0.5, 0.35, 0.35, 0.35, 0.3], cola: 1.7 });
const { S, E, W } = T;
const M = {
  cuesta1: W(1, "cuesta"), ciento1: W(1, "ciento"), promedio1: W(1, "promedio."),
  ramiro: W(2, "Ramiro"), cien2: W(2, "Cien"), cinco2: W(2, "cinco"), cincuenta2: W(2, "cincuenta"),
  fijo: W(3, "fijo"), pagado: W(3, "pagado."),
  deriva: W(4, "deriva"), tasa4: W(4, "tasa"), treinta4: W(4, "treinta"),
  colegio5: W(5, "colegio"),
  cerca6: W(6, "Cerca"), resta: W(6, "resta:"), dos6: W(6, "dos."),
  felic: W(7, "Felicidades:"), marginal7: W(7, "marginal."), derivada7: W(7, "derivada"), unidad: W(7, "unidad"),
  atras: W(8, "atrás."), marginal8: W(8, "marginal,"), paso: W(8, "paso."),
  beneficios: W(9, "beneficios,"), vale: W(9, "vale"),
  ahora: W(10, "Ahora"),
};
const RETO = { t0: E(5) + 0.15, a: "52 millones", b: "Cerca de 34", gana: "b", y: 1000, pregunta: "El colegio 101 cuesta…" };
const FIN = T.DURACION_S;

const C = (x) => 2000 + 30 * x + 0.02 * x * x;
const GOLPES = [{ t: M.promedio1, f: 0.4 }, { t: M.pagado, f: 0.5 }, { t: M.treinta4, f: 0.5 }, { t: RETO.t0 + RETO_S, f: 0.6 }, { t: M.felic + 0.2, f: 0.9 }];
const im = golpe(GOLPES);
const PLANOS = [{ tipo: "uno", desde: 0 }];

/* un colegio dibujado: techo, puerta, bandera */
function Colegio({ x, y, p = 1, esc = 1, n, resalta = 0 }) {
  if (p <= 0) return null;
  return (
    <div style={{ position: "absolute", left: x, top: y, transform: `translate(-50%, -100%) scale(${esc * sale(Math.min(1, p))})`, transformOrigin: "50% 100%", opacity: Math.min(1, p * 3) }}>
      <div style={{ position: "absolute", left: 18, top: 70, width: 140, height: 14, background: "rgba(30,18,10,.3)", borderRadius: "50%", filter: "blur(3px)" }} />
      <svg width="170" height="160" viewBox="0 0 170 160" style={{ overflow: "visible" }}>
        <line x1="85" y1="6" x2="85" y2="44" stroke={TINTA} strokeWidth="5" />
        <rect x="87" y="6" width="34" height="20" fill="#F2C14E" stroke={TINTA} strokeWidth="4" />
        <polygon points="10,80 85,38 160,80" fill="#E56B4E" stroke={TINTA} strokeWidth="6" strokeLinejoin="round" />
        <rect x="22" y="78" width="126" height="76" fill={resalta ? "#FFF6D8" : "#F6F1E7"} stroke={TINTA} strokeWidth="6" />
        <rect x="70" y="104" width="30" height="50" fill="#7A5A3A" stroke={TINTA} strokeWidth="5" />
        <rect x="34" y="94" width="24" height="22" fill="#9FD6E8" stroke={TINTA} strokeWidth="4" />
        <rect x="112" y="94" width="24" height="22" fill="#9FD6E8" stroke={TINTA} strokeWidth="4" />
      </svg>
      {n && <div style={{ position: "absolute", left: 0, right: 0, top: -54, textAlign: "center", fontFamily: "Sora", fontWeight: 800, fontSize: 40, color: TINTA, textShadow: "0 2px 0 #fff" }}>{n}</div>}
    </div>
  );
}

function Uno({ t }) {
  const g = im(t);
  const cam = mover(t, { s: 1.0, x: 540, y: 900 }, [
    { a: M.treinta4 - 0.4, b: M.treinta4 + 0.4, s: 1.04, x: 560, y: 800 },
    { a: M.felic - 0.4, b: M.felic + 0.3, s: 1.0, x: 540, y: 900 },
  ]);
  const enReto = t > RETO.t0 - 0.9 && t < RETO.t0 + RETO_S + 2.6;
  const finSale = 1 - rampa(t, FIN - 1.5, 0.9);
  const grafP = rampa(t, M.ramiro - 0.3, 0.4) * finSale;
  const prom = rampa(t, M.cincuenta2 - 0.3, 0.6) * finSale;
  const tang = rampa(t, M.treinta4 - 0.3, 0.6) * finSale;
  const graf = (
    <Grafica x={40} y={110} w={1000} h={720} dom={[-8, 150]} ran={[-300, 8200]} p={grafP} margen={{ l: 120, r: 40, t: 40, b: 80 }}
      ticks={{ x: [[50, "50"], [100, "100"]], y: [[2000, "2000"], [5200, "5200"]] }} ejes={{ x: "\\text{colegios}", y: "C" }}
      curvas={[{ f: C, de: 0, a: 150, p: rampa(t, M.ramiro - 0.1, 1.2) * finSale, color: ROL.f, grosor: 12 }]}
      rectas={[
        { x1: 0, y1: 0, x2: 100, y2: 5200, p: prom, color: COL.cte, guion: true, grosor: 7 },
        { x1: 62, y1: 5200 - 34 * 38, x2: 138, y2: 5200 + 34 * 38, p: tang, color: ROL.d, grosor: 13 },
      ]}
      puntos={[{ x: 100, y: 5200, p: rampa(t, M.cinco2 - 0.2, 0.3) * finSale, color: MANGO, r: 20, pulso: pulso(t, M.colegio5, 1) },
        { x: 0, y: 2000, p: rampa(t, M.fijo - 0.3, 0.3) * (1 - rampa(t, M.deriva - 0.3, 0.3)), color: COL.error, r: 20, pulso: pulso(t, M.pagado - 0.2, 1) }]}
      marcas={[
        { x: 72, y: 2350, tex: col("y", "\\text{promedio: } 52"), p: prom * (1 - rampa(t, M.felic - 0.4, 0.3)) + rampa(t, M.atras - 0.4, 0.3) * (1 - rampa(t, M.beneficios - 0.3, 0.3)), tam: 44 },
        { x: 120, y: 7400, tex: col("d", "\\text{marginal: } 34"), p: tang * (1 - rampa(t, M.felic - 0.4, 0.3)) + rampa(t, M.marginal8 - 0.3, 0.3) * (1 - rampa(t, M.beneficios - 0.3, 0.3)), tam: 44 },
        { x: 16, y: 2950, tex: col("mal", "\\text{fijo: } 2000"), p: rampa(t, M.fijo - 0.3, 0.3) * (1 - rampa(t, M.deriva - 0.3, 0.3)), tam: 42 },
        { x: 20, y: 600, tex: col("y", "\\leftarrow \\text{atrás}"), p: rampa(t, M.atras - 0.3, 0.3) * (1 - rampa(t, M.beneficios - 0.3, 0.3)), tam: 44 },
        { x: 128, y: 5500, tex: col("d", "\\text{siguiente} \\to"), p: rampa(t, M.paso - 0.4, 0.3) * (1 - rampa(t, M.beneficios - 0.3, 0.3)), tam: 44 },
      ]}
    />
  );
  /* gancho: cien colegios y el 101 que cae con un precio en duda */
  const hookP = 1 - rampa(t, M.ramiro - 0.3, 0.4);
  const caida = sale(rampa(t, M.ciento1 - 0.5, 0.5));
  const pasos = [
    { t0: M.cinco2 - 0.1, tex: `${col("f", "C(100)")} = 5200` },
    { t0: M.cincuenta2 - 0.3, tex: `\\dfrac{5200}{100} = ${col("y", "52")}\\ \\text{por colegio}`, tam: 54 },
    { t0: M.deriva, tex: `${col("d", "C'(x)")} = 30 + 0{,}04\\,${col("x", "x")}`, tam: 58 },
    { t0: M.treinta4 - 0.2, tex: `${col("d", "C'(100)")} = ${col("d", "34")}`, tam: 64 },
    { t0: M.resta - 0.2, tex: `C(101) - C(100) = ${col("d", "34{,}02")}`, tam: 54 },
  ];
  const pasosP = (rampa(t, M.cinco2 - 0.3, 0.3) * (1 - rampa(t, RETO.t0 - 0.9, 0.3)) + rampa(t, RETO.t0 + RETO_S + 2.8, 0.35)) * (1 - rampa(t, M.felic - 0.4, 0.3));
  const brillo = (i, tt) => (i === 3 ? pulso(tt, M.treinta4, 1.2) : i === 4 ? pulso(tt, M.dos6 - 0.2, 1.2) : 0);
  const defP = rampa(t, M.derivada7 - 0.4, 0.4) * (1 - rampa(t, M.atras - 0.5, 0.3));
  const cara = t < M.ramiro ? "tranquila" : enReto ? "tranquila" : t > M.felic - 0.2 && t < M.felic + 2.4 ? "estrellas" : t > M.cerca6 - 0.2 ? "feliz" : "tranquila";
  return (
    <EscenaV3 cam={cam} mundo="despacho" t={t} dx={g.dx} dy={g.dy}>
      {graf}
      {hookP > 0 && (
        <div style={{ opacity: hookP }}>
          {[0, 1, 2, 3].map((k) => <Colegio key={k} x={120 + k * 135} y={1150 - (k % 2) * 24} esc={0.95} p={rampa(t, 0.02 + k * 0.08, 0.3)} />)}
          <div style={{ position: "absolute", left: 230, top: 880, fontFamily: "Sora", fontWeight: 800, fontSize: 44, color: TINTA, opacity: rampa(t, 0.4, 0.3) }}>× 100</div>
          <Colegio x={740} y={lerp(560, 1170, caida)} esc={1.35} p={rampa(t, M.ciento1 - 0.6, 0.2)} n="#101" resalta />
          <Rotulo x={600} y={520} txt="¿Cuánto cuesta?" p={rampa(t, M.cuesta1 - 0.3, 0.3)} tam={52} fondo="#FFF0C8" giro={-3} />
          <Sello x={460} y={1180} bien={false} txt="no es el promedio" p={rampa(t, M.promedio1 - 0.2, 0.25)} tam={44} giro={-4} />
        </div>
      )}
      <Panel x={40} y={890} w={790} h={280} p={pasosP}>
        <Pasos t={t} pasos={pasos} x={0} y={10} w={790} alto={130} tam={60} maxVis={2} brillo={brillo} />
      </Panel>
      <Sello x={330} y={1220} bien txt="ya pagado" p={rampa(t, M.pagado - 0.2, 0.25) * (1 - rampa(t, M.deriva - 0.3, 0.3))} tam={40} giro={-5} />
      <Panel x={40} y={890} w={790} h={250} p={defP}>
        <Tex x={395} y={95} tex={`\\text{costo marginal} = ${col("d", "C'(x)")}`} tam={58} />
        <Tex x={395} y={190} tex={"\\text{lo que cuesta una unidad más}"} tam={44} color={COL.tinta2} p={rampa(t, M.unidad - 0.3, 0.3)} />
      </Panel>
      <Papel x={70} y={900} w={760} h={220} p={rampa(t, M.beneficios - 0.3, 0.4) * finSale} giro={-1.5} color="#DDF4F8">
        <div style={{ position: "absolute", left: 30, top: 24, fontFamily: "Sora", fontWeight: 800, fontSize: 44, color: TINTA }}>Beneficio del colegio 101</div>
        <div style={{ position: "absolute", left: 30, top: 100, fontFamily: "Sora", fontWeight: 800, fontSize: 42, color: "#1F7A6E" }}>&gt; 34 millones → vale la pena</div>
      </Papel>
      <Actor esp="panda-traje" x={940} y={1580} t={t} alto={430} semilla={3} cara={cara}
        bd={-70 * (pulso(t, M.ramiro - 0.3, 0.9) + pulso(t, M.deriva - 0.3, 0.9) + pulso(t, M.resta - 0.3, 0.9))}
        bi={-60 * pulso(t, M.felic, 1.3)} ladeo={-7 * pulso(t, M.cuesta1 - 0.3, 1.2) + 7 * pulso(t, M.colegio5 - 0.3, 1.3)}
        salto={100 * pulso(t, M.felic + 0.05, 0.55) + 40 * pulso(t, M.vale, 0.4)} aplasta={0.12 * pulso(t, M.felic - 0.15, 0.2)} />
      <Logro t={t} t0={M.felic - 0.05} hasta={M.derivada7 - 0.4} termino="costo" x={470} y={990} tam={140} />
      <Cifra x={470} y={1150} txt="marginal" p={rampa(t, M.felic + 0.1, 0.4) * (1 - rampa(t, M.derivada7 - 0.7, 0.3))} tam={120} color={MANGO} />
      <Chispas x={500} y={1060} t={t} t0={M.felic} color={MANGO} r={360} />
    </EscenaV3>
  );
}

const pinta = (p, t) => <Uno t={t} />;

const [SFX, fx] = hazSfx();
fx(0.05, "el-madera-cae", 0.18); fx(0.3, "el-madera-cae", 0.16); fx(M.ciento1 - 0.5, "el-whoosh", 0.2); fx(M.ciento1, "el-bloque-cae", 0.24);
fx(M.promedio1 - 0.2, "el-sello", 0.24);
fx(M.ramiro - 0.2, "tiza-larga", 0.22); fx(M.cincuenta2 - 0.3, "el-marcador", 0.22);
fx(M.pagado - 0.2, "el-sello", 0.24); fx(M.deriva, "tiza", 0.22); fx(M.treinta4 - 0.3, "el-marcador", 0.24);
sfxReto(fx, RETO.t0);
fx(M.resta - 0.2, "tiza", 0.22); fx(M.dos6 - 0.2, "ding", 0.2);
fx(M.felic - 0.1, "el-logro", 0.36); fx(M.felic + 0.1, "ding-doble", 0.22);
fx(M.derivada7 - 0.4, "pop", 0.22); fx(M.atras - 0.4, "desliza", 0.2); fx(M.paso - 0.4, "desliza", 0.2);
fx(M.beneficios - 0.3, "el-papel", 0.22); fx(M.vale, "el-correcto", 0.22);
fx(M.ahora - 0.1, "ding", 0.22); fx(FIN - 1.5, "el-whoosh", 0.24);

const CLAVE = /^(marginal|promedio|derivada|fijo)[.,:;?…!¡»]*$/i;
export const DURACION = FIN;
export const RETO_SILENCIO = [RETO.t0 - 0.2, RETO.t0 + RETO_S];
export const C114 = marcoLG({ T, planos: PLANOS, pinta, sfx: SFX, clave: CLAVE, audio: "audio/c114-marginal.mp3", golpes: GOLPES, reto: RETO, musica: "musica" });
