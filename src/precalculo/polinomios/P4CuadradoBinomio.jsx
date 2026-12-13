import { useEffect, useRef, useState } from "react";
import Aprender from "../comun/Aprender.jsx";
import PasoAPaso from "../comun/PasoAPaso.jsx";
import Expresion from "../comun/Expresion.jsx";
import { Autoexplicacion, EntradaMate, Enunciado, Ficha, M, Q, Stepper } from "../comun/piezas.jsx";
import { AlaVista } from "../numeros-reales/N4Jerarquia.jsx";
import { PrediccionAVista } from "../expresiones-algebraicas/A8Cero.jsx";
import { AlaVistaTras } from "./P2MonomioPolinomio.jsx";
import { TablaTocar } from "./P3PolinomioPolinomio.jsx";
import "../numeros-reales/numeros-reales.css";
import "../expresiones-algebraicas/expresiones-algebraicas.css";
import "./polinomios.css";

/*
 * P4 · Cuadrado de un binomio   concepto: precalculo/cuadrado-binomio   id: pc-po-a04-cuadrado-binomio
 * Plan: temas/precalculo/polinomios/plan.md (P4). Subtema: productos-notables (sesión 12 del sílabo).
 * Bases: P3 (polinomio por polinomio) y T2 A9 (la potencia no reparte sobre una suma: allí ya se vio
 *   (x + 3)² = x² + 6x + 9 con el cuadrado partido). Aquí NO se repite A9: se da el paso a la RESTA
 *   y al molde con coeficientes.
 * Idea: (a ± b)² = a² ± 2ab + b². El término del medio sale dos veces (los dos productos cruzados) y el
 *   último siempre es positivo.
 * Lo que confunde (plan, E-P4 y E-P5): olvidar 2ab; (x − 4)² = x² − 16; (2x)² = 2x².
 * Formato (plan): PREDICE Y REVELA + FICHA de la fórmula.
 *   P1 predice y revela (problema antes): la tarima cuadrada de lado x se acorta 6 m por lado →
 *      (x − 6)² (rejilla 2×2: x² − 36, x² + 36, x² − 12x + 36, x² − 12x − 36). Revelación a escala
 *      (x = 15, todo positivo, fiel): al cuadrado x² se le van dos franjas de 6x (salen MOVIÉNDOSE) y la
 *      esquina de 6 · 6, que se quitó dos veces, vuelve: + 36.
 *   P2 simulador: la tabla de P3 con (x + b)(x + b), b de −4 a 4. Tocas las casillas: las dos de en
 *      medio dan lo mismo (2bx) y la de abajo es b · b, positiva aunque b sea negativo. Tarea: un b
 *      positivo y uno negativo. Luego predicción fuera del simulador: (x − 7)², término de grado 1
 *      (rejilla 2×2: −14x, −7x, 14x, 7x).
 *   P3 ejemplo completo: (3x − 5)² = 9x² − 30x + 25 con el molde a = 3x, b = 5; autoexplicación del 2.
 *   P4 falta el último paso: (2x + 7)² → el estudiante escribe 4x² + 28x + 49.
 *   P5 tú solo: (4x − 3)² = 16x² − 24x + 9 escrito (revisor nombra E-P5, E-P4, (4x)², el 2, el signo)
 *      + ficha (con «trinomio cuadrado perfecto», puente a factorización F5).
 * Colores (plan §6): a² violeta, los productos cruzados ab cian, b² ámbar (los de A9 y de todo el tema).
 * Mascota: ninguna (plan §6: en productos notables, las áreas y la tabla).
 * Números distintos de los Hacer de Gen (h04–h06 usan (x ± 1…5)², (2x ± 1)², (3x ± 2)) y de A9
 *   ((6 + 2)², (x + 3)², (x + 5)²).
 * Respaldo: problema antes de la explicación (Kapur, 2008); refutación de una concepción errónea con un
 *   contraejemplo visible (Kowalski y Taylor, 2009); modelo de área y mismo color por término (Ainsworth,
 *   2006; Mayer, 2009); ejemplos que se retiran (Renkl y Atkinson, 2003); autoexplicación con menú
 *   (Aleven y Koedinger, 2002); movimiento continuo (regla 7, criterio).
 * Fidelidad: Stewart, Redlin y Watson, Precálculo 6.ª ed., §1.3, fórmulas de productos especiales
 *   ((A + B)² = A² + 2AB + B² y (A − B)² = A² − 2AB + B²); sílabo FIGO201I, sesión 12. El dibujo de la
 *   resta es fiel solo con x > 6 (por eso x = 15 en el dibujo y lo dice el rótulo).
 */

const suave = () => window.matchMedia?.("(prefers-reduced-motion: no-preference)").matches;
const lin = (s) => `\\htmlClass{t-lin}{${s}}`;
const cte = (s) => `\\htmlClass{t-cte}{${s}}`;
const cuad = (s) => `\\htmlClass{t-cuad}{${s}}`;

function useFases(hasta, corre, pausa = 1600) {
  const [f, setF] = useState(0);
  useEffect(() => {
    if (!corre || f >= hasta) return undefined;
    const tt = setTimeout(() => setF(f + 1), f === 0 ? 300 : suave() ? pausa : 60);
    return () => clearTimeout(tt);
  }, [corre, f, hasta, pausa]);
  return f;
}

/*
 * El cuadrado de lado x al que se le quitan dos franjas de ancho b (a escala, u px por unidad).
 * fase 0: contorno · 1: x² entero (violeta) · 2: sale la franja de la derecha (6 por x, cian), hacia la
 * derecha · 3: sale la franja de abajo (x por 6, cian), hacia abajo: su esquina (punteada) ya se había
 * ido con la primera · 4: esa esquina se pinta ámbar: + b², para no quitarla dos veces ·
 * 5: queda el cuadrado (x − b)². El contorno punteado del cuadrado x se queda siempre (de dónde salió).
 * Las franjas se separan sin encimarse: la de la derecha 14 px a la derecha, la de abajo bajo el cuadrado.
 * Exportado: sirve para el trinomio cuadrado perfecto (F5).
 */
export function CuadradoResta({ x, b, ladoX, ladoB, ladoResto, rotulos, fase = 5, ancho = 200, titulo }) {
  const pad = 30, gapD = 14, gapA = 12;
  const u = ancho / x;
  const L = x * u, B = b * u, A = L - B;
  const W = pad + L + gapD + 6, H = pad + L + gapA + B + 6;
  const yAba = L + gapA;
  const zona = (cx, cy, w, h, clase, txt, extra = "") => (
    <g className={`ea9-zona ${clase} ${extra}`}>
      <rect x={cx} y={cy} width={w} height={h} rx="3" />
      {txt && <text x={cx + w / 2} y={cy + h / 2} dominantBaseline="central" textAnchor="middle" style={{ fontSize: 16 }}>{txt}</text>}
    </g>
  );
  return (
    <svg className="ea9-cuadrado po4-svg" viewBox={`0 0 ${W} ${H}`} style={{ maxWidth: W }} role="img" aria-label={titulo}>
      <g transform={`translate(${pad} ${pad})`}>
        {fase < 2 && <rect className="ea9-contorno" x="0" y="0" width={L} height={L} />}
        {fase >= 1 && zona(0, 0, fase >= 2 ? A : L, fase >= 3 ? A : L, "t-cuad", fase >= 5 ? rotulos[4] : fase >= 2 ? "" : rotulos[0], fase === 1 ? "ea9-pinta" : "")}
        {/* Franja de la derecha: alto x completo; sale moviéndose hacia la derecha. */}
        {fase >= 2 && zona(A + gapD, 0, B, L, "t-lin", rotulos[1], "po4-sale-der")}
        {/* Franja de abajo: ancho x completo, bajo el cuadrado; su esquina ya no estaba (punteada). */}
        {fase >= 3 && (
          <g className="po4-sale-aba">
            <g className="ea9-zona t-lin"><rect x="0" y={yAba} width={A} height={B} rx="3" /></g>
            <rect className="po4-fantasma" x={A} y={yAba} width={B} height={B} rx="3" />
            <text className="po4-lado t-cte" x={-14} y={yAba + B / 2} textAnchor="middle" dominantBaseline="central">{ladoB}</text>
            <text className="po4-txt t-lin" x={A / 2} y={yAba + B / 2} dominantBaseline="central" textAnchor="middle">{rotulos[2]}</text>
          </g>
        )}
        {/* La esquina que se quitó dos veces: + b². */}
        {fase >= 4 && zona(A, yAba, B, B, "t-cte", rotulos[3], "ea9-pinta")}
        <g className="ea9-lados" aria-hidden="true">
          {fase < 2 && <text className="t-cuad" x={L / 2} y={-10} textAnchor="middle">{ladoX}</text>}
          {fase >= 2 && <text className="t-cuad" x={A / 2} y={-10} textAnchor="middle">{ladoResto}</text>}
          {fase >= 2 && <text className="t-cte" x={A + gapD + B / 2} y={-10} textAnchor="middle">{ladoB}</text>}
          <text className="t-cuad" x={-14} y={fase >= 3 ? A / 2 : L / 2} textAnchor="middle" dominantBaseline="central">{fase >= 3 ? "" : ladoX}</text>
        </g>
      </g>
    </svg>
  );
}

/* ── P1 · La tarima que se acorta (predice y revela, problema antes) ─── */
function partesP1(fase) {
  if (fase <= 1) return [{ k: "x2", tex: cuad("x^2") }];
  const t = [{ k: "x2", tex: cuad("x^2") }, { k: "o1", op: "-" }, { k: "f1", tex: lin("6x"), hacia: fase >= 5 ? "f" : undefined }];
  if (fase >= 5) return [{ k: "x2", tex: cuad("x^2") }, { k: "o1", op: "-" }, { k: "f", tex: lin("12x"), desde: "f2" }, { k: "o3", op: "+" }, { k: "c", tex: cte("36") }];
  if (fase >= 3) t.push({ k: "o2", op: "-" }, { k: "f2", tex: lin("6x") });
  if (fase >= 4) t.push({ k: "o3", op: "+" }, { k: "c", tex: cte("36") });
  return t;
}
const ROTULO_P1 = ["Lado completo: 15 en el dibujo", "El cuadrado completo", "Se va la franja de la derecha", "Se va la franja de abajo", "La esquina se quitó dos veces", "Lo que queda"];
function P1Tarima({ listo }) {
  const q = Q("po4-q1");
  const [op, setOp] = useState(null);
  const [corre, setCorre] = useState(false);
  const pizarra = useRef(null);
  const fase = useFases(5, corre, 1900);
  useEffect(() => {
    if (!op) return undefined;
    const t1 = setTimeout(() => pizarra.current?.scrollIntoView({ block: "end", behavior: suave() ? "smooth" : "auto" }), suave() ? 1500 : 30);
    const t2 = setTimeout(() => setCorre(true), suave() ? 2200 : 60);
    return () => { clearTimeout(t1); clearTimeout(t2); };
  }, [op]);
  /* La frase de la esquina aparece abajo de la pizarra: se trae a la vista (verificador, 2.ª ronda). */
  useEffect(() => {
    if (fase !== 4) return undefined;
    const t = setTimeout(() => pizarra.current?.scrollIntoView({ block: "end", behavior: suave() ? "smooth" : "auto" }), 150);
    return () => clearTimeout(t);
  }, [fase]);
  const fin = fase >= 5;
  useEffect(() => { if (fin) { const tt = setTimeout(listo, 1800); return () => clearTimeout(tt); } return undefined; }, [fin]); // eslint-disable-line react-hooks/exhaustive-deps
  return (
    <>
      <p className="pc-globo po4-globo">Aún no lo vimos: predice.</p>
      <Enunciado q={q} datos={false} />
      <PrediccionAVista q={q} tex={["x^2 - 36", "x^2 + 36", "x^2 - 12x + 36", "x^2 - 12x - 36"].map((s) => s.replace("x^2", cuad("x^2")))} onElegir={(o) => setOp((e) => e || o)} />
      <div className="pc-pizarra po2-pizarra" ref={pizarra} style={{ scrollMarginBottom: 96 }} aria-live="polite">
        <span className="pc-rotulo">{ROTULO_P1[fase]}</span>
        <div className="po2-reparto">
          <CuadradoResta x={15} b={6} ladoX="x" ladoB="6" ladoResto="x − 6" rotulos={["x²", "6x", "6x", "36", "(x − 6)²"]} fase={fase}
            titulo={fin ? "Del cuadrado de lado x salen dos franjas de 6x y vuelve la esquina de 36: queda el cuadrado de lado x − 6" : "Cuadrado de lado x, dibujado con x = 15"} />
          <div className="po2-expr" aria-hidden="true"><Expresion partes={partesP1(fase)} lectura="" sinCorte /></div>
          {fase >= 4 && <p className="po2-cuenta">La esquina de la franja de abajo ya se había ido con la otra franja: se suma 36 para no quitarla dos veces.</p>}
        </div>
      </div>
      {fin && (
        <AlaVistaTras ms={900}>
          <p className="pc-porque">Acortar el lado no resta solo 36. Se van <strong>dos franjas de 6x</strong> y la esquina, quitada dos veces, vuelve: <span className="nr-sin-corte"><M t={`(x - 6)^2 = ${cuad("x^2")} - ${lin("12x")} + ${cte("36")}`} /></span></p>
        </AlaVistaTras>
      )}
    </>
  );
}

/* ── P2 · Simulador: la tabla de (x + b)(x + b) ──────────────────────── */
const VALORES = [-4, -3, -2, -1, 1, 2, 3, 4];
const conSigno = (n) => (n < 0 ? `- ${-n}` : `+ ${n}`);
const menos = (s) => `${s}`.replace("-", "−");
function partesCuadrado(b, juntas) {
  const s = 2 * b;
  const xs = (n) => (n === 1 ? "x" : `${n}x`);
  const term = (k, c, tex, rol, extra = {}) => [{ k: `o${k}`, op: c < 0 ? "-" : "+" }, { k, tex: tex(Math.abs(c)), rol, ...extra }];
  if (!juntas) return [{ k: "x2", tex: "x^2", rol: "cuad" }, ...term("ax", b, xs, "lin", { hacia: "sx" }), ...term("bx", b, xs, "lin"), ...term("bb", b * b, (n) => `${n}`, "cte")];
  return [{ k: "x2", tex: "x^2", rol: "cuad" }, ...term("sx", s, xs, "lin", { desde: "bx" }), ...term("bb", b * b, (n) => `${n}`, "cte")];
}
function P2Tabla({ listo }) {
  const [ib, setIb] = useState(6); /* b = 3 */
  const b = VALORES[ib];
  const [llenas, setLlenas] = useState([]);
  const [juntas, setJuntas] = useState(false);
  const [signos, setSignos] = useState(() => new Set());
  const [pregunta, setPregunta] = useState(false);
  const [bien, setBien] = useState(false);
  const preg = useRef(null);
  const juntarRef = useRef(null);
  const cuentaRef = useRef(null);
  const todas = llenas.length === 4;
  useEffect(() => { if (juntas) { const t = setTimeout(() => cuentaRef.current?.scrollIntoView({ block: "end", behavior: suave() ? "smooth" : "auto" }), suave() ? 700 : 20); return () => clearTimeout(t); } return undefined; }, [juntas]);
  useEffect(() => { if (todas) { const t = setTimeout(() => juntarRef.current?.scrollIntoView({ block: "end", behavior: suave() ? "smooth" : "auto" }), suave() ? 450 : 20); return () => clearTimeout(t); } return undefined; }, [todas]);
  function cambiar(v) { setIb(v); setLlenas([]); setJuntas(false); }
  function juntar() { setJuntas(true); setSignos((s) => new Set(s).add(b > 0 ? "+" : "-")); }
  const listos = signos.size >= 2;
  useEffect(() => { if (listos && juntas && !pregunta) { const t = setTimeout(() => setPregunta(true), suave() ? 1500 : 40); return () => clearTimeout(t); } return undefined; }, [listos, juntas, pregunta]);
  useEffect(() => { if (pregunta) { const t = setTimeout(() => preg.current?.scrollIntoView({ block: "start", behavior: suave() ? "smooth" : "auto" }), 120); return () => clearTimeout(t); } return undefined; }, [pregunta]);
  useEffect(() => { if (bien) { const t = setTimeout(listo, suave() ? 1400 : 40); return () => clearTimeout(t); } return undefined; }, [bien]); // eslint-disable-line react-hooks/exhaustive-deps
  return (
    <>
      <p className="pc-texto">Un binomio al cuadrado es el binomio por sí mismo. Toca las cuatro casillas y junta los semejantes.</p>
      <div className="pc-pizarra po3-pizarra" aria-live="polite">
        <span className="pc-rotulo">El binomio por sí mismo</span>
        <p className="po3-factores"><M t={`(${lin("x")} ${cte(conSigno(b))})^2 = (${lin("x")} ${cte(conSigno(b))})(${lin("x")} ${cte(conSigno(b))})`} /></p>
        <TablaTocar key={b} a={b} b={b} llenas={llenas} onTocar={(id) => setLlenas((l) => (l.includes(id) ? l : [...l, id]))} />
        <div className="po2-expr po3-linea">
          {todas ? <Expresion partes={partesCuadrado(b, juntas)} lectura="" sinCorte /> : <small className="po3-faltan">{4 - llenas.length} {4 - llenas.length === 1 ? "casilla por llenar" : "casillas por llenar"}</small>}
        </div>
        <button type="button" ref={juntarRef} style={{ scrollMarginBottom: 96 }} className="pc-boton po3-juntar" disabled={!todas || juntas} onClick={juntar}>Juntar semejantes</button>
        {juntas && <p className="po2-cuenta" ref={cuentaRef} style={{ scrollMarginBottom: 96 }}>Las dos casillas de en medio son iguales: {menos(b)}x dos veces. La de abajo: ({menos(b)}) · ({menos(b)}) = {b * b}.</p>}
      </div>
      <div className="po2-controles">
        <Stepper nombre="número del binomio" etiqueta={<>El binomio <M t={`x ${conSigno(b)}`} /></>} valor={ib} min={0} max={7} formato={(i) => menos(VALORES[i])} onCambio={cambiar} />
        <small className="po2-vistos">Prueba uno con número positivo ({signos.has("+") ? "✓" : "falta"}) y uno con negativo ({signos.has("-") ? "✓" : "falta"}).</small>
      </div>
      {pregunta && (
        <div ref={preg} style={{ scrollMarginTop: 12, scrollMarginBottom: 96 }}>
          <Enunciado q={Q("po4-q2")} datos={false} />
          <PrediccionAVista q={Q("po4-q2")} tex={[lin("-14x"), lin("-7x"), lin("14x"), lin("7x")]} onElegir={(o) => { if (o.bien) setBien(true); }} />
        </div>
      )}
    </>
  );
}

/* ── P3 · Ejemplo completo: (3x − 5)² ─────────────────────────────────── */
const PASOS_P3 = [
  { lectura: "3 x menos 5, al cuadrado",
    partes: [{ k: "a", tex: `(${lin("3x")}` }, { k: "o", op: "-" }, { k: "b", tex: `${cte("5")})^2` }],
    porque: "Un binomio al cuadrado: primer término 3x, segundo 5, con una resta." },
  { lectura: "3 x al cuadrado, menos 2 por 3 x por 5, más 5 al cuadrado",
    partes: [{ k: "a2", tex: `(${lin("3x")})^2`, desde: "a" }, { k: "o1", op: "-" }, { k: "ab", tex: lin("2 \\cdot 3x \\cdot 5") }, { k: "o2", op: "+" }, { k: "b2", tex: cte("5^2"), desde: "b" }],
    porque: "El molde de la resta: primero al cuadrado, el término del medio con menos, segundo al cuadrado." },
  { lectura: "9 x al cuadrado menos 30 x más 25",
    partes: [{ k: "r1", tex: cuad("9x^2"), desde: "a2" }, { k: "o1", op: "-" }, { k: "r2", tex: lin("30x"), desde: "ab" }, { k: "o2", op: "+" }, { k: "r3", tex: cte("25"), desde: "b2" }],
    pregunta: Q("po4-q3"),
    porque: "(3x)² = 9x²: el 3 también se eleva. 2 · 3 · 5 = 30. Y 5² = 25." },
];
function P3Ejemplo({ listo }) {
  const [fin, setFin] = useState(false);
  return (
    <div className="nr-n9-pasos po1-pasos">
      <p className="pc-contexto">Ejemplo resuelto con el molde.</p>
      <p className="ea-linea po4-molde"><M t={`(a - b)^2 = ${cuad("a^2")} - ${lin("2ab")} + ${cte("b^2")}`} /></p>
      <PasoAPaso pasos={PASOS_P3} onFin={() => { setFin(true); listo(); }} />
      {fin && (
        <AlaVista>
          <p className="pc-porque">Tres términos, siempre. El del medio lleva el signo del binomio; el último sale positivo, porque es un número por sí mismo.</p>
        </AlaVista>
      )}
    </div>
  );
}

/* ── P4 · Falta el último paso: (2x + 7)² ─────────────────────────────── */
const TECLAS_POLI = [
  { v: "x", l: "x" }, { v: "^", l: "^" }, { v: "+", l: "+" }, { v: "−", l: "−" }, { v: "⌫", l: "⌫", a: "Borrar" },
];
const SIN_JUNTAR = "x\\^2.*x\\^2|x(?!\\^).*x(?!\\^)|\\(|\\*";
const MSJ_SIN_JUNTAR = "Es el mismo polinomio, pero aún queda algo por operar o por juntar. Deja tres términos, sin paréntesis.";
const P4_RES = {
  respuesta: "4x^2+28x+49", pideFactorizada: false, sinOperar: SIN_JUNTAR, mensajeSinOperar: MSJ_SIN_JUNTAR,
  alAcertar: "Eso: (2x)² = 4x², 2 · 2x · 7 = 28x y 7² = 49.",
  errores: [
    { expresion: "4x^2+49", codigo: "E-P4", mensaje: "Ese es el atajo que deja fuera el término del medio: faltan los dos productos cruzados, 2 · 2x · 7 = 28x." },
    { expresion: "2x^2+28x+49", codigo: "E-P1", mensaje: "(2x)² es 2x · 2x: el 2 también se eleva, 4x²." },
    { expresion: "4x^2+14x+49", codigo: "E-P4b", mensaje: "Va un producto cruzado de 14x, pero son dos: 2 · 2x · 7 = 28x." },
    { expresion: "4x^2+28x+14", codigo: "E-P4c", mensaje: "7² es 7 · 7 = 49, no 7 · 2." },
  ],
};
const PASOS_P4 = [
  { lectura: "2 x más 7, al cuadrado",
    partes: [{ k: "a", tex: `(${lin("2x")}` }, { k: "o", op: "+" }, { k: "b", tex: `${cte("7")})^2` }],
    porque: "Primer término 2x, segundo 7, con una suma. El último paso te toca." },
  { lectura: "2 x al cuadrado, más 2 por 2 x por 7, más 7 al cuadrado",
    partes: [{ k: "a2", tex: `(${lin("2x")})^2`, desde: "a" }, { k: "o1", op: "+" }, { k: "ab", tex: lin("2 \\cdot 2x \\cdot 7") }, { k: "o2", op: "+" }, { k: "b2", tex: cte("7^2"), desde: "b" }],
    porque: "El molde de la suma: todos los signos más." },
  { lectura: "4 x al cuadrado más 28 x más 49",
    partes: [{ k: "r1", tex: cuad("4x^2"), desde: "a2" }, { k: "o1", op: "+" }, { k: "r2", tex: lin("28x"), desde: "ab" }, { k: "o2", op: "+" }, { k: "r3", tex: cte("49"), desde: "b2" }],
    hueco: { q: Q("po4-q4"), teclas: TECLAS_POLI, placeholder: "Usa ^ para el exponente", ejercicio: P4_RES },
    porque: "Cada parte del molde, ya calculada." },
];
function P4UnPaso({ listo }) {
  return (
    <div className="nr-n9-pasos po1-pasos">
      <p className="pc-contexto">Ejemplo resuelto con un paso que te toca a ti.</p>
      <p className="ea-linea po4-molde"><M t={`(a + b)^2 = ${cuad("a^2")} + ${lin("2ab")} + ${cte("b^2")}`} /></p>
      <PasoAPaso pasos={PASOS_P4} onFin={listo} />
    </div>
  );
}

/* ── P5 · Tú solo: (4x − 3)² + la ficha ───────────────────────────────── */
const P5_RES = {
  respuesta: "16x^2-24x+9", pideFactorizada: false, sinOperar: SIN_JUNTAR, mensajeSinOperar: MSJ_SIN_JUNTAR,
  alAcertar: "Eso: (4x)² = 16x², 2 · 4x · 3 = 24x con el signo menos, y (−3)² = +9.",
  errores: [
    { expresion: "16x^2-9", codigo: "E-P5", mensaje: "Ese es el atajo de la resta: falta el término del medio (2 · 4x · 3 = 24x) y el último sale positivo, +9." },
    { expresion: "16x^2+9", codigo: "E-P4", mensaje: "Falta el término del medio: dos productos cruzados, 2 · 4x · 3 = 24x, con el signo de la resta." },
    { expresion: "4x^2-24x+9", codigo: "E-P1", mensaje: "(4x)² es 4x · 4x: el 4 también se eleva, 16x²." },
    { expresion: "16x^2-12x+9", codigo: "E-P4b", mensaje: "Va un producto cruzado de 12x, pero son dos: 2 · 4x · 3 = 24x." },
    { expresion: "16x^2-24x-9", codigo: "E-P5s", mensaje: "El último es (−3) · (−3): menos por menos, +9." },
    { expresion: "16x^2+24x+9", codigo: "E-P5m", mensaje: "Ese sería (4x + 3)². Con la resta, el término del medio va con menos: −24x." },
  ],
};
function P5Solo({ listo }) {
  const [bien, setBien] = useState(false);
  return (
    <>
      <div className="pc-pizarra ea6-pizarra">
        <span className="pc-rotulo">Tú solo · cuadrado de un binomio</span>
        <p className="ea-linea ea-grande"><M t={`(${lin("4x")} - ${cte("3")})^2`} /></p>
      </div>
      <EntradaMate q={Q("po4-q5")} datos={false} etiqueta="Sin paréntesis" placeholder="Usa ^ para el exponente" teclas={TECLAS_POLI} ejercicio={P5_RES} onBien={() => { setBien(true); listo(); }} />
      {bien && (
        <AlaVista>
          <Ficha titulo="Cuadrado de un binomio" boton="Ver la ficha: cuadrado de un binomio"
            definicion={<>Es un producto notable: <span className="nr-sin-corte"><M t="(a + b)^2 = a^2 + 2ab + b^2" /></span> y <span className="nr-sin-corte"><M t="(a - b)^2 = a^2 - 2ab + b^2" />.</span> El término del medio son los <strong>dos productos cruzados</strong>; el último siempre es positivo. El resultado se llama <strong>trinomio cuadrado perfecto</strong>.</>}
            ejemplos={[
              { tex: "(x + 8)^2 = x^2 + 16x + 64", nota: "2 · x · 8 = 16x." },
              { tex: "(x - 2)^2 = x^2 - 4x + 4", nota: "(−2)² = +4." },
              { tex: "(5x + 1)^2 = 25x^2 + 10x + 1", nota: "(5x)² = 25x²." },
            ]}
            contraejemplos={[
              { tex: "(x + 8)^2", nota: "No da x² + 64: falta 16x." },
              { tex: "(x - 2)^2", nota: "No da x² − 4: falta −4x y es +4." },
              { tex: "(5x + 1)^2", nota: "No da 5x² + 10x + 1: el 5 también se eleva." },
            ]} />
        </AlaVista>
      )}
    </>
  );
}

export const P4 = {
  id: "pc-po-a04-cuadrado-binomio",
  etiqueta: "precalculo/cuadrado-binomio",
  titulo: "Cuadrado de un binomio",
  pantallas: [
    { C: P1Tarima, titulo: "La tarima más pequeña" },
    { C: P2Tabla, titulo: "El binomio por sí mismo" },
    { C: P3Ejemplo, titulo: "El molde, paso a paso" },
    { C: P4UnPaso, titulo: "El último paso te toca" },
    { C: P5Solo, titulo: "Ahora lo desarrollas tú" },
  ],
};

export default function P4CuadradoBinomio(props) {
  return <Aprender rotulo="Operaciones con polinomios · P4" titulo={P4.titulo} etiqueta={P4.etiqueta} pantallas={P4.pantallas} {...props} />;
}
