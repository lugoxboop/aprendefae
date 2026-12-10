/*
 * Cálculo 1 (FIGRI) · T9 «Felicidades, has creado el límite» (concepto).
 * Fuente: programa del curso, sesiones de límites (Stewart, Cálculo. Trascendentes tempranas, 7.ª ed., 2.2 «El límite
 *   de una función» y 2.3 «Cálculo de límites»; límites laterales).
 * Ejemplo: f(x) = (x² − 9)/(x − 3). En x = 3 da 0/0 (la hoja dice #¡DIV/0!). Para x ≠ 3, f(x) = x + 3.
 *   f(2,9) = 5,9 · f(2,99) = 5,99 · f(3,01) = 6,01 → lím_{x→3} f(x) = 6. Gráfica: recta y = x + 3 con hueco en (3, 6).
 * Contraejemplo (línea 10): g = x + 3 si x < 3 y x + 1 si x > 3: por la izquierda 6, por la derecha 4 → el límite no existe.
 */
import { MANGO, TINTA } from "../../comun/base.jsx";
import { crearTiempo } from "../../comun/tiempo.js";
import { hazSfx, mover } from "../../comun/Video.jsx";
import { EscenaV3, Rotulo, Cifra, sfxReto, RETO_S } from "../../comun/v3.jsx";
import { Actor } from "../lg/piezas.jsx";
import { marcoLG, golpe } from "../lg/marco.jsx";
import { Chispas, Logro } from "../gpf/piezas.jsx";
import { Sello } from "../pc/mate.jsx";
import { Grafica, Tex, Panel, ROL, col, COL, rampa, sale, pulso, lerp, suave, rebote } from "../c1/kit.jsx";
import DATOS from "./tiempos.json";

const T = crearTiempo(DATOS, { extra: [0.2, 0.35, 0.35, 0.3, 0.35, 0.3, RETO_S + 0.5, 0.35, 0.35, 0.35, 0.3], cola: 1.7 });
const { S, E, W } = T;
const M = {
  hoja: W(1, "hoja"), division: W(1, "división"), existe: W(1, "existe."),
  formula: W(2, "fórmula"), sofia: W(2, "Sofía:"), entre2: W(2, "entre"), tres2: W(2, "tres."), cero2: W(2, "cero", 0.5, 1),
  acerca3: W(3, "acerca."), nueve3: W(3, "nueve", 0.5, 1),
  noventa: W(4, "noventa"), nueve4: W(4, "nueve.", 0.5, 1),
  lado: W(5, "lado,"), cero5: W(5, "cero"), seis5: W(5, "seis"),
  valor6: W(6, "valor"),
  seis7: W(7, "seis."), aunque: W(7, "Aunque"), valor7: W(7, "valor."),
  felic: W(8, "Felicidades:"), tiende: W(8, "tiende"), seis8: W(8, "seis."),
  grafica: W(9, "gráfica,"), hueco: W(9, "hueco."), mira: W(9, "mira"), punto: W(9, "punto."),
  lado10: W(10, "lado"), distinto: W(10, "distinto,"), existiria: W(10, "existiría."),
  ahora: W(11, "Ahora"),
};
const RETO = { t0: E(6) + 0.15, a: "A cero", b: "A seis", gana: "b", y: 1000, pregunta: "Cerca de 3, f se acerca…" };
const FIN = T.DURACION_S;

const f = (x) => x + 3, gDer = (x) => x + 1;
const GOLPES = [{ t: M.division, f: 0.6 }, { t: M.cero2, f: 0.4 }, { t: RETO.t0 + RETO_S, f: 0.6 }, { t: M.felic + 0.2, f: 0.9 }, { t: M.distinto, f: 0.5 }];
const im = golpe(GOLPES);
const PLANOS = [{ tipo: "uno", desde: 0 }];

/* ── la hoja de cálculo: x | f(x), con el 3 en el medio ── */
const FILAS = [
  { x: "2,9", y: "5,9", t: () => M.nueve3 - 0.3 },
  { x: "2,99", y: "5,99", t: () => M.nueve4 - 0.4 },
  { x: "3", y: "#¡DIV/0!", t: () => 0.05, mal: true },
  { x: "3,01", y: "6,01", t: () => M.seis5 - 0.2 },
];
function Hoja({ t, p }) {
  if (p <= 0) return null;
  const x0 = 50, y0 = 880, wA = 90, wB = 250, wC = 330, h = 74;
  const celda = (txt, w, extra = {}) => (
    <div style={{ width: w, height: h, borderRight: "2px solid #C9CED6", borderBottom: "2px solid #C9CED6", display: "flex", alignItems: "center", justifyContent: "flex-end", padding: "0 18px", boxSizing: "border-box", fontFamily: "Inter", fontSize: 40, fontWeight: 600, color: "#1E2228", ...extra }}>{txt}</div>
  );
  const cab = { background: "#EEF0F3", justifyContent: "center", color: "#5A6270", fontSize: 32 };
  return (
    <div style={{ position: "absolute", left: x0, top: y0, transform: `scale(${rebote(Math.min(1, p))})`, transformOrigin: "0 0", opacity: Math.min(1, p * 3) }}>
      <div style={{ position: "absolute", left: 14, top: 18, width: wA + wB + wC, height: h * 6, background: "rgba(30,18,10,.3)", borderRadius: 10, filter: "blur(6px)" }} />
      <div style={{ position: "relative", background: "#FFFFFF", border: `5px solid ${TINTA}`, borderRadius: 10, overflow: "hidden" }}>
        <div style={{ display: "flex", background: "#1F7A4D", height: 50, alignItems: "center", paddingLeft: 18, fontFamily: "Inter", fontWeight: 700, fontSize: 28, color: "#fff" }}>
          fx&nbsp;&nbsp;<span style={{ opacity: rampa(t, M.formula - 0.3, 0.3) }}>=(A2^2−9)/(A2−3)</span>
        </div>
        <div style={{ display: "flex" }}>{celda("", wA, cab)}{celda("A", wB, cab)}{celda("B", wC, cab)}</div>
        <div style={{ display: "flex" }}>{celda("1", wA, cab)}{celda("x", wB, { ...cab, color: COL.cuad, fontWeight: 800, background: "#F6F3FF" })}{celda("f(x)", wC, { ...cab, color: "#1C8FA8", fontWeight: 800, background: "#EFFAFD" })}</div>
        {FILAS.map((r, k) => {
          const q = rampa(t, r.t(), 0.35);
          const sel = r.mal ? pulso(t, M.division - 0.2, 1.4) + pulso(t, M.tres2 - 0.2, 1.4) : 0;
          return (
            <div key={k} style={{ display: "flex", opacity: Math.min(1, q * 2) }}>
              {celda(String(k + 2), wA, cab)}
              {celda(r.x, wB, { color: "#6A55D9" })}
              {celda(r.mal && t > M.cero2 - 0.3 && t < M.cero2 + 1.2 ? "0 / 0" : r.y, wC, { color: r.mal ? "#D9483B" : "#1C8FA8", fontWeight: 800, background: r.mal ? `rgba(242,139,106,${0.12 + 0.25 * sel})` : "transparent", outline: sel > 0.05 ? `4px solid rgba(31,122,77,${sel})` : "none", outlineOffset: -4 })}
            </div>
          );
        })}
      </div>
    </div>
  );
}

function Uno({ t }) {
  const g = im(t);
  const cam = mover(t, { s: 1.0, x: 540, y: 900 }, [
    { a: 0.05, b: 0.6, s: 1.08, x: 470, y: 1080 },
    { a: M.formula - 0.4, b: M.formula + 0.4, s: 1.0, x: 540, y: 900 },
    { a: M.aunque - 0.3, b: M.aunque + 0.4, s: 1.04, x: 540, y: 760 },
    { a: M.felic - 0.4, b: M.felic + 0.3, s: 1.0, x: 540, y: 900 },
  ]);
  const enReto = t > RETO.t0 - 0.9 && t < RETO.t0 + RETO_S + 2.6;
  const finSale = 1 - rampa(t, FIN - 1.5, 0.9);
  const salto = rampa(t, M.lado10 - 0.3, 0.5) * (1 - rampa(t, M.ahora - 0.3, 0.4));
  /* los puntos que se acercan al hueco por los dos lados */
  const xi = lerp(1.0, 2.99, suave(rampa(t, M.acerca3 - 0.3, M.nueve4 - M.acerca3 + 0.4)));
  const xd = lerp(5.0, 3.01, suave(rampa(t, M.lado - 0.2, M.seis5 - M.lado + 0.6)));
  const pIzq = rampa(t, M.acerca3 - 0.4, 0.3) * (1 - rampa(t, M.felic - 0.4, 0.3));
  const pDer = rampa(t, M.lado - 0.3, 0.3) * (1 - rampa(t, M.felic - 0.4, 0.3));
  /* en el contraejemplo, los dos lados van a sitios distintos */
  const xi2 = lerp(1.2, 2.95, suave(rampa(t, M.lado10, 1.4))), xd2 = lerp(4.8, 3.05, suave(rampa(t, M.lado10, 1.4)));
  const graf = (
    <Grafica x={40} y={110} w={1000} h={660} dom={[-0.4, 5.6]} ran={[-0.5, 9]} p={rampa(t, M.formula - 0.5, 0.5) * finSale} margen={{ l: 90, r: 40, t: 40, b: 80 }}
      ticks={{ x: [[3, "3"]], y: [[4, "4"], [6, "6"]] }} ejes={{ x: "x", y: "f(x)" }}
      rectas={[{ x1: -0.4, y1: 6, x2: 3, y2: 6, p: rampa(t, M.seis7 - 0.3, 0.5) * (1 - rampa(t, M.lado10 - 0.3, 0.3)), color: MANGO, guion: true },
        { x1: 3, y1: -0.5, x2: 3, y2: 6, p: rampa(t, M.aunque - 0.3, 0.5) * (1 - rampa(t, M.lado10 - 0.3, 0.3)), color: COL.tinta2, guion: true }]}
      curvas={[{ f, de: -0.4, a: 3, p: rampa(t, M.formula - 0.2, 1.0) * finSale, color: ROL.f, grosor: 12, brillo: pulso(t, M.grafica - 0.2, 1.2) },
        { f, de: 3, a: 5.6, p: rampa(t, M.formula + 0.4, 0.8) * (1 - salto) * finSale, color: ROL.f, grosor: 12, brillo: pulso(t, M.grafica - 0.2, 1.2) },
        { f: gDer, de: 3, a: 5.6, p: salto, color: COL.error, grosor: 12 }]}
      puntos={[
        { x: 3, y: 6, hueco: true, p: rampa(t, M.formula + 0.6, 0.3) * finSale, color: ROL.f, r: 22, pulso: pulso(t, M.aunque, 1.2) + pulso(t, M.hueco - 0.2, 1.2) },
        { x: 3, y: 4, hueco: true, p: salto, color: COL.error, r: 22 },
        { x: xi, y: f(xi), p: pIzq, color: COL.cuad, r: 18 },
        { x: xd, y: f(xd), p: pDer, color: COL.cuad, r: 18 },
        { x: xi2, y: f(xi2), p: salto, color: COL.cuad, r: 18 },
        { x: xd2, y: gDer(xd2), p: salto, color: COL.error, r: 18 },
      ]}
      marcas={[
        { x: 4.0, y: 2.2, tex: `${col("f", "f(x)")} = \\dfrac{${col("x", "x")}^2-9}{${col("x", "x")}-3}`, p: rampa(t, M.formula - 0.2, 0.3) * (1 - rampa(t, M.acerca3 - 0.4, 0.3)), tam: 52 },
        { x: 4.3, y: 7.9, tex: col("y", "\\to 6"), p: rampa(t, M.seis7 - 0.3, 0.3) * (1 - rampa(t, M.lado10 - 0.3, 0.3)), tam: 60 },
        { x: 4.4, y: 2.6, tex: col("mal", "\\to 4"), p: rampa(t, M.distinto - 0.2, 0.3) * salto, tam: 54 },
        { x: 1.5, y: 7.4, tex: col("f", "\\to 6"), p: rampa(t, M.distinto - 0.2, 0.3) * salto, tam: 54 },
      ]}
    />
  );
  const hojaP = rampa(t, 0.02, 0.3) * (1 - rampa(t, M.felic - 0.4, 0.3));
  const limP = rampa(t, M.tiende - 0.4, 0.4) * (1 - rampa(t, M.lado10 - 0.4, 0.3));
  const cara = t < M.formula ? "triste" : enReto ? "tranquila" : t > M.felic - 0.2 && t < M.felic + 2.4 ? "estrellas" : t > M.distinto - 0.3 && t < M.ahora ? "triste" : t > M.seis5 ? "feliz" : "tranquila";
  return (
    <EscenaV3 cam={cam} mundo="despacho" t={t} dx={g.dx} dy={g.dy}>
      {graf}
      <Hoja t={t} p={hojaP} />
      <Rotulo x={430} y={820} txt="Pero la respuesta existe" p={rampa(t, M.existe - 0.3, 0.3) * (1 - rampa(t, M.formula - 0.3, 0.3))} tam={46} fondo="#FFF0C8" giro={-2} />
      <Panel x={40} y={860} w={780} h={260} p={limP}>
        <Tex x={390} y={130} tex={`\\displaystyle\\lim_{${col("x", "x")}\\to ${col("x", "3")}} ${col("f", "f(x)")} = ${col("y", "6")}`} tam={84} />
      </Panel>
      <Rotulo x={450} y={1190} txt="mira hacia dónde va, no el punto" p={rampa(t, M.mira - 0.3, 0.3) * (1 - rampa(t, M.lado10 - 0.4, 0.3))} tam={40} fondo="#FFF0C8" giro={1.5} />
      <Sello x={450} y={1000} bien={false} txt="el límite no existe" p={rampa(t, M.existiria - 0.4, 0.25) * (1 - rampa(t, M.ahora - 0.3, 0.3))} tam={50} giro={-4} />
      <Actor esp="zorro-corbata" x={935} y={1580} t={t} alto={430} semilla={2} cara={cara}
        bd={-80 * pulso(t, M.sofia - 0.2, 1.2) - 70 * (pulso(t, M.acerca3 - 0.3, 0.9) + pulso(t, M.lado - 0.3, 0.9))}
        bi={-60 * pulso(t, M.felic, 1.3)} ladeo={-7 * pulso(t, M.division - 0.3, 1.2) + 7 * pulso(t, M.distinto - 0.3, 1.3)}
        salto={100 * pulso(t, M.felic + 0.05, 0.55)} aplasta={0.12 * pulso(t, M.felic - 0.15, 0.2)} />
      <Logro t={t} t0={M.felic - 0.05} hasta={M.tiende - 0.4} termino="el límite" x={480} y={1040} tam={150} />
      <Chispas x={500} y={1040} t={t} t0={M.felic} color={MANGO} r={360} />
    </EscenaV3>
  );
}

const pinta = (p, t) => <Uno t={t} />;

const [SFX, fx] = hazSfx();
fx(0.05, "bocina-grave", 0.18); fx(M.division - 0.2, "el-sello", 0.22); fx(M.existe - 0.3, "pop", 0.22);
fx(M.formula - 0.2, "tiza-larga", 0.22); fx(M.cero2 - 0.3, "toc-grave", 0.24);
fx(M.nueve3 - 0.3, "el-papel", 0.2); fx(M.nueve4 - 0.4, "el-papel", 0.2); fx(M.seis5 - 0.2, "el-papel", 0.2);
fx(M.acerca3 - 0.3, "desliza", 0.2); fx(M.lado - 0.2, "desliza", 0.2);
sfxReto(fx, RETO.t0);
fx(M.seis7 - 0.3, "el-marcador", 0.22);
fx(M.felic - 0.1, "el-logro", 0.36); fx(M.felic + 0.1, "ding-doble", 0.22);
fx(M.tiende - 0.4, "pop", 0.22); fx(M.hueco - 0.2, "pop-suave", 0.22);
fx(M.lado10 - 0.3, "el-whoosh", 0.22); fx(M.existiria - 0.4, "el-sello", 0.28);
fx(M.ahora - 0.1, "ding", 0.22); fx(FIN - 1.5, "el-whoosh", 0.24);

const CLAVE = /^(límite|tiende|acerca\.?|hueco)[.,:;?…!¡»]*$/i;
export const DURACION = FIN;
export const RETO_SILENCIO = [RETO.t0 - 0.2, RETO.t0 + RETO_S];
export const C109 = marcoLG({ T, planos: PLANOS, pinta, sfx: SFX, clave: CLAVE, audio: "audio/c109-limite.mp3", golpes: GOLPES, reto: RETO, musica: "musica" });
