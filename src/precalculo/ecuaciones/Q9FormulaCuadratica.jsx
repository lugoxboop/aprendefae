import { useEffect, useRef, useState } from "react";
import Aprender from "../comun/Aprender.jsx";
import Mascota from "../../components/Mascota.jsx";
import PasoAPaso from "../comun/PasoAPaso.jsx";
import { EntradaMate, Enunciado, Ficha, M, Q } from "../comun/piezas.jsx";
import { AlaVista } from "../numeros-reales/N4Jerarquia.jsx";
import { AlaVistaTras } from "../polinomios/P2MonomioPolinomio.jsx";
import { PrediccionVista } from "../expresiones-racionales/R3Multiplicar.jsx";
import { CTE, FinTras, LIN, suave, verAhora } from "./Q2Lineales.jsx";
import "../numeros-reales/numeros-reales.css";
import "./ecuaciones.css";

/*
 * Q9 · La fórmula cuadrática   concepto: precalculo/formula-cuadratica   id: pc-ec-a09-formula-cuadratica
 * Plan: temas/precalculo/ecuaciones/plan.md (Q9). Subtema: cuadraticas (sesión 25).
 * Bases: Q8 (completar el cuadrado, precalculo/completar-cuadrado).
 * Idea: la fórmula NO es una regla nueva: es completar el cuadrado en ax² + bx + c = 0 una sola vez, con
 *   letras. Por eso sirve para toda cuadrática con a ≠ 0.
 * Lo que confunde (plan): el signo de −b (con b negativo, −b es positivo); dividir entre 2a solo la raíz
 *   (E-Q7: x = −b ± √(b² − 4ac)/2a).
 * Formato (plan): EJEMPLO RESUELTO de la deducción en pasos que se mueven + FICHA de la fórmula.
 *   P1 la deducción, con su gemelo en números: cada paso con letras (ax² + bx + c = 0) tiene arriba el
 *      mismo paso con 2x² + 7x + 3 = 0 (concreto → símbolos, en la misma pantalla y con los mismos
 *      colores); autoexplicación en el paso clave (ec9-q1: ¿qué se suma? (b/2a)², la esquina de Q8).
 *   P2 predice y revela E-Q7 (ec9-q2): Teo divide solo la raíz entre 2a en x² − 2x − 8 = 0 y saca 5 y
 *      −1; la raya de la fracción crece hasta cubrir −b (se mueve, regla 7) → 4 y −2; el gato comprueba.
 *   P3 ejemplo completo con la fórmula: 2x² + 7x + 3 = 0 (el gemelo de P1) → −1/2 y −3, con
 *      transferencia sobre el signo de −b (ec9-q3: en 3x² − 5x − 2 = 0, −b = 5).
 *   P4 falta un paso: 3x² − 4x − 4 = 0, el estudiante escribe b² − 4ac = 64 (ec9-q4); el resto se muestra.
 *   P5 tú solo: 2x² − x − 6 = 0 → 2 y −3/2 (ec9-q5, lista con fracciones) + camino y ficha.
 * Colores (plan §6): a y el término x² violeta, b y el término con x cian (como la x), c y las constantes
 *   ámbar, lo que se hace a los dos lados rosa. Las letras llevan además su nombre: nunca solo color.
 * Mascotas (plan §6): sin mascota en la deducción; solo el gato que comprueba con números (P2), como en
 *   Q1–Q8. Teo es el pasante de la oficina de cooperación.
 * Números distintos de los Hacer de Gen (h06 c4: 2x² + 3x − 2 = 0; h07: x² − 6x + 5, x² − 4x + 4,
 *   x² + 2x + 5, 2x² + 3x + 4, −x² + 4x − 1; h08: 6x² − x − 2, x² − 7x + 12…) y de Q8.
 * Respaldo: ejemplo resuelto con autoexplicación y que se retira (Renkl y Atkinson, 2003; Chi y otros,
 *   1994); representaciones concreta y simbólica lado a lado con el mismo color (Fyfe y otros, 2014;
 *   Mayer, contigüidad y señalización); predice y revela contra E-Q7 (Tippett, 2010); el porqué antes
 *   que la regla (Rittle-Johnson, Schneider y Star, 2015).
 * Fuente: Stewart, Redlin y Watson, Precálculo 6.ª ed., §1.5 («La fórmula cuadrática»: las raíces de
 *   ax² + bx + c = 0, a ≠ 0, son x = (−b ± √(b² − 4ac)) / 2a; se demuestra completando el cuadrado);
 *   sílabo FIGO201I, sesión 25. Cifras inventadas.
 */

const CUAD = "#B9A4FF", ROSA = "#F592CF";
const COL = { a: CUAD, b: LIN, c: CTE, x: LIN };
/* Letras: a violeta, b y x cian, c ámbar. Salta los comandos de TeX (\dfrac, \sqrt…). */
const L = (t) => t.replace(/\\[a-zA-Z]+|x\^2|[abcx]/g, (m) => (m === "x^2" ? `\\textcolor{${CUAD}}{x^2}` : m.length === 1 ? `\\textcolor{${COL[m]}}{${m}}` : m));
/* Números: término x² violeta, término con x cian, constante ámbar (como en Q8). */
const pinta = (t) => t.replace(/\d*x\^2|\d*x|\d+/g, (m) => `\\textcolor{${m.includes("x^") ? CUAD : m.includes("x") ? LIN : CTE}}{${m}}`);
const A = (n) => `\\textcolor{${CUAD}}{${n}}`;
const B = (n) => `\\textcolor{${LIN}}{${n}}`;
const C = (n) => `\\textcolor{${CTE}}{${n}}`;
const rosa = (t) => `\\textcolor{${ROSA}}{${t}}`;
const O = "\\;\\text{o}\\;";
const fr = (n, d) => `\\dfrac{${n}}{${d}}`;
const t = (k, tex) => ({ k, tex });
const op = (k, o) => ({ k, op: o });
const TECLAS_NUM = [{ v: "−", l: "−", a: "Menos" }, { v: "⌫", l: "⌫", a: "Borrar" }];
const TECLAS_LISTA = [{ v: ", ", l: ",", a: "Coma" }, { v: "/", l: "/", a: "Fracción" }, { v: "−", l: "−", a: "Menos" }, { v: "⌫", l: "⌫", a: "Borrar" }];
const FORMULA = `${L("x")} = ${fr(L("-b \\pm \\sqrt{b^2 - 4ac}"), L("2a"))}`;

/* Los tres coeficientes como chips: nombre + valor + color (nunca solo color). */
function Coefs({ a, b, c }) {
  return (
    <p className="ec9-coefs" aria-label={`a = ${a}, b = ${b}, c = ${c}`}>
      <span className="ec9-coef ec9-a"><M t={`${A("a")} = ${A(a)}`} /></span>
      <span className="ec9-coef ec9-b"><M t={`${B("b")} = ${B(b)}`} /></span>
      <span className="ec9-coef ec9-c"><M t={`${C("c")} = ${C(c)}`} /></span>
    </p>
  );
}

/* ── P1 · La deducción: completar el cuadrado una sola vez, con letras ─── */
const ba = fr(L("b"), L("a")), ca = fr(L("c"), L("a")), b2a = fr(L("b"), L("2a"));
const P1_PASOS = [
  { partes: [t("i", L("ax^2 + bx + c")), op("eq", "="), t("d", C("0"))], lectura: "a x al cuadrado más b x más c igual a 0",
    porque: "La cuadrática general: a, b y c son números y a ≠ 0. Se le completa el cuadrado, como en Q8." },
  { partes: [t("i1", `${L("x^2")} + ${ba}${L("x")} + ${ca}`), op("eq", "="), t("d", C("0"))], lectura: "x al cuadrado más b sobre a por x más c sobre a igual a 0",
    porque: "Se divide entre a a los dos lados, para que x² quede solo, como en Q8. Se puede porque a ≠ 0." },
  { partes: [t("i2", `${L("x^2")} + ${ba}${L("x")}`), op("eq", "="), t("d2", `-${ca}`)], lectura: "x al cuadrado más b sobre a por x igual a menos c sobre a",
    porque: "Se resta c/a a los dos lados: la constante pasa a la derecha.",
    pregunta: Q("ec9-q1") },
  { partes: [t("i2", `${L("x^2")} + ${ba}${L("x")}`), op("o1", "+"), t("e1", rosa(`\\left(${b2a}\\right)^2`)), { k: "br", br: true }, op("eq", "="), t("d2", `-${ca}`), op("o2", "+"), t("e2", rosa(`\\left(${b2a}\\right)^2`))],
    lectura: "x al cuadrado más b sobre a por x, más b sobre 2a al cuadrado, igual a menos c sobre a más b sobre 2a al cuadrado",
    porque: "La esquina: la mitad de b/a, al cuadrado. Se suma a los dos lados (en rosa)." },
  { partes: [t("i3", `\\left(${L("x")} + ${b2a}\\right)^2`), op("eq", "="), t("d3", fr(L("b^2 - 4ac"), L("4a^2")))],
    lectura: "x más b sobre 2a, al cuadrado, igual a b al cuadrado menos 4 a c, sobre 4 a al cuadrado",
    porque: "Izquierda: el cuadrado cerrado. Derecha: las dos fracciones con denominador común 4a²." },
  { partes: [t("i4", `${L("x")} + ${b2a}`), op("eq", "="), t("d4", `\\pm${fr(L("\\sqrt{b^2 - 4ac}"), L("2a"))}`)],
    lectura: "x más b sobre 2a igual a más o menos raíz de b al cuadrado menos 4 a c, sobre 2a",
    porque: "Raíz a los dos lados, con ± (Q8). La raíz de 4a² es 2a; con el ±, su signo no cambia nada." },
  { partes: [t("x", L("x")), op("eq", "="), t("d5", `-${b2a} \\pm ${fr(L("\\sqrt{b^2 - 4ac}"), L("2a"))}`)],
    lectura: "x igual a menos b sobre 2a, más o menos raíz de b al cuadrado menos 4 a c, sobre 2a",
    porque: "Se resta b/2a a los dos lados." },
  { partes: [t("x", L("x")), op("eq", "="), t("f", fr(L("-b \\pm \\sqrt{b^2 - 4ac}"), L("2a")))],
    lectura: "x igual a menos b más o menos raíz de b al cuadrado menos 4 a c, todo sobre 2a",
    porque: "Mismo denominador 2a: una sola fracción. Es la fórmula cuadrática. La raya va debajo de todo: de −b y de la raíz." },
];
/* El mismo paso con 2x² + 7x + 3 = 0 (a = 2, b = 7, c = 3). */
const X2 = A("x^2");
const GEMELO = [
  `${pinta("2x^2 + 7x + 3")} = ${C(0)}`,
  `${X2} + ${fr(B(7), A(2))}${L("x")} + ${fr(C(3), A(2))} = ${C(0)}`,
  `${X2} + ${fr(B(7), A(2))}${L("x")} = -${fr(C(3), A(2))}`,
  `${X2} + ${fr(B(7), A(2))}${L("x")} + ${rosa(`\\left(\\dfrac{7}{4}\\right)^2`)} = -${fr(C(3), A(2))} + ${rosa(`\\left(\\dfrac{7}{4}\\right)^2`)}`,
  `\\left(${L("x")} + ${fr(B(7), `2 \\cdot ${A(2)}`)}\\right)^2 = ${fr(C(25), C(16))}`,
  `${L("x")} + ${fr(B(7), `2 \\cdot ${A(2)}`)} = \\pm${fr(C(5), C(4))}`,
  `${L("x")} = -${fr(B(7), `2 \\cdot ${A(2)}`)} \\pm ${fr(C(5), C(4))}`,
  `${L("x")} = ${fr(`-${B(7)} \\pm ${C(5)}`, C(4))}`,
];
function P1Deduccion({ listo }) {
  const [i, setI] = useState(0);
  return (
    <>
      <p className="pc-contexto">Completar el cuadrado en <span className="ec-sin-corte"><M t={pinta("2x^2 + 7x + 3") + " = " + C(0)} /></span> da fracciones. Mejor hacerlo <strong>una sola vez, con letras</strong>.</p>
      <div className="pc-pizarra ec9-gemelo" aria-live="polite">
        <span className="pc-rotulo">Con números · paso {i + 1}</span>
        <p className="ec-centro"><span className="ec-sin-corte" key={i}><M t={GEMELO[i]} /></span></p>
      </div>
      <div className="ec-pasos-largos ec9-pasos"><PasoAPaso pasos={P1_PASOS} onPaso={setI} onFin={listo} /></div>
    </>
  );
}

/* ── P2 · La raya de Teo (predice y revela E-Q7) ───────────────────────── */
function useFases(n, disparo, esperas) {
  const [fase, setFase] = useState(0);
  useEffect(() => {
    if (!disparo || fase >= n) return undefined;
    const tt = setTimeout(() => setFase((f) => f + 1), suave() ? esperas[fase] : 40);
    return () => clearTimeout(tt);
  }, [disparo, fase]); // eslint-disable-line react-hooks/exhaustive-deps
  return fase;
}
function P2Raya({ listo }) {
  const q = Q("ec9-q2");
  const [elegida, setElegida] = useState(null);
  /* 1: la raya crece bajo −b · 2: la cuenta bien hecha · 3: el gato */
  const fase = useFases(3, elegida, [1400, 2200, 1700]);
  const raya = useRef(null);
  const gato = useRef(null);
  useEffect(() => { if (fase === 1) { const tt = verAhora(raya.current, "start", 60); return () => clearTimeout(tt); } return undefined; }, [fase]);
  const cuenta = useRef(null);
  useEffect(() => { if (fase === 2) { const tt = verAhora(cuenta.current, "end", 120); return () => clearTimeout(tt); } return undefined; }, [fase]);
  useEffect(() => { if (fase === 3) { const tt = verAhora(gato.current, "end", 120); return () => clearTimeout(tt); } return undefined; }, [fase]);
  return (
    <>
      <div className="pc-pizarra ec-lista">
        <span className="pc-rotulo">La hoja de Teo</span>
        <Coefs a="1" b="-2" c="-8" />
        <ol>
          <li><span className="ec-sin-corte"><M t={`${L("x")} = -${L("b")} \\pm ${fr(L("\\sqrt{b^2 - 4ac}"), L("2a"))}`} /></span></li>
          <li><span className="ec-sin-corte"><M t={`${L("x")} = ${B(2)} \\pm ${fr(`\\sqrt{${C(36)}}`, C(2))}`} /></span></li>
          <li><span className="ec-sin-corte"><M t={`${L("x")} = ${B(2)} \\pm ${C(3)}`} /></span></li>
          <li><span className="ec-sin-corte"><M t={`${L("x")} = ${C(5)}${O}${L("x")} = -${C(1)}`} /></span></li>
        </ol>
      </div>
      <Enunciado q={q} datos={false} />
      <PrediccionVista q={q} onElegir={(o) => setElegida((e) => e || o)} />
      <div ref={raya} style={{ scrollMarginTop: 100, scrollMarginBottom: 96 }}>
        {fase >= 1 && (
          <div className="pc-pizarra ec-lista ec-entra">
            <span className="pc-rotulo">Dónde va la raya</span>
            <div className="ec9-frac" role="img" aria-label="La raya de la fracción crece hasta quedar debajo de menos b y de la raíz: todo se divide entre 2a.">
              <span className="ec9-x"><M t={`${L("x")} =`} /></span>
              <span className="ec9-fr">
                <span className="ec9-num"><M t={L("-b \\pm \\sqrt{b^2 - 4ac}")} /></span>
                <span className="ec9-raya" />
                <span className="ec9-den"><M t={L("2a")} /></span>
              </span>
            </div>
            <p className="ec-nota">La fórmula divide entre 2a <strong>todo</strong>: −b y la raíz. Teo dividió solo la raíz.</p>
            {fase >= 2 && (
              <ol className="ec-entra" ref={cuenta} style={{ scrollMarginBottom: 96 }}>
                <li><span className="ec-sin-corte"><M t={`${L("x")} = ${fr(`${B(2)} \\pm ${C(6)}`, C(2))}`} /></span><span className="ec-op-neutra">−b = 2 y √36 = 6</span></li>
                <li><span className="ec-sin-corte"><M t={`${L("x")} = ${fr(C(8), C(2))}${O}${L("x")} = ${fr(`-${C(4)}`, C(2))}`} /></span></li>
                <li><span className="ec-sin-corte"><M t={`${L("x")} = ${C(4)}${O}${L("x")} = -${C(2)}`} /></span></li>
              </ol>
            )}
          </div>
        )}
      </div>
      <div ref={gato} style={{ scrollMarginBottom: 96 }}>
        {fase >= 3 && (
          <div className="pc-pizarra ec-lista ec-entra">
            <div className="pc-fila-mascota ec-gato">
              <Mascota especie="gato" puestos={["gafas"]} tamano={56} animo="tranquila" titulo="El gato, que comprueba con números" />
              <p className="ec-nota">Prueba en x² − 2x − 8:</p>
            </div>
            <p className="ec-centro"><span className="ec-sin-corte"><M t={`${C(5)}^2 - 2 \\cdot ${C(5)} - ${C(8)} = ${C(7)}`} /></span></p>
            <p className="ec-nota">Con x = 5 no da 0: el 5 de Teo no es solución.</p>
            <p className="ec-centro"><span className="ec-sin-corte"><M t={`${C(4)}^2 - 2 \\cdot ${C(4)} - ${C(8)} = ${C(0)}`} /></span></p>
            <p className="ec-nota">Con x = 4 sí da 0 (y con −2 también: 4 + 4 − 8).</p>
          </div>
        )}
      </div>
      {fase >= 3 && (
        <AlaVistaTras ms={1700}>
          <p className="pc-porque">En la deducción, el último paso juntó −b/2a y la raíz sobre 2a: por eso la raya va debajo de las dos. Si cubre solo la raíz, es otra cuenta.</p>
          <FinTras ms={1200} listo={listo} />
        </AlaVistaTras>
      )}
    </>
  );
}

/* ── P3 · Ejemplo completo con la fórmula: 2x² + 7x + 3 = 0 ─────────────── */
const P3_PASOS = [
  { partes: [t("i", pinta("2x^2 + 7x + 3")), op("eq", "="), t("d", C("0"))], lectura: "2 x al cuadrado más 7 x más 3 igual a 0",
    porque: <>La misma de antes. Se leen los coeficientes: <span className="ec-sin-corte"><M t={`${A("a")} = ${A(2)}`} /></span>, <span className="ec-sin-corte"><M t={`${B("b")} = ${B(7)}`} /></span>, <span className="ec-sin-corte"><M t={`${C("c")} = ${C(3)}`} />.</span></> },
  { partes: [t("x", L("x")), op("eq", "="), t("f1", fr(`-${B(7)} \\pm \\sqrt{${B(7)}^2 - 4 \\cdot ${A(2)} \\cdot ${C(3)}}`, `2 \\cdot ${A(2)}`))],
    lectura: "x igual a menos 7 más o menos raíz de 7 al cuadrado menos 4 por 2 por 3, sobre 2 por 2",
    porque: "Cada letra se cambia por su número. −b es el opuesto de b: con b = 7, −b = −7.",
    pregunta: Q("ec9-q3") },
  { partes: [t("x", L("x")), op("eq", "="), t("f2", fr(`-${B(7)} \\pm \\sqrt{${C(25)}}`, C(4)))], lectura: "x igual a menos 7 más o menos raíz de 25, sobre 4",
    porque: "Bajo la raíz: 49 − 24 = 25. Abajo: 2 · 2 = 4." },
  { partes: [t("x", L("x")), op("eq", "="), t("f3", fr(`-${B(7)} \\pm ${C(5)}`, C(4)))], lectura: "x igual a menos 7 más o menos 5, sobre 4",
    porque: "√25 = 5. Es la misma línea a la que llegó el gemelo con números de la deducción." },
  { partes: [t("x", L("x")), op("eq", "="), t("f4", fr(`-${B(7)} + ${C(5)}`, C(4))), { k: "br", br: true }, t("o", O), t("x2", L("x")), op("eq2", "="), t("f5", fr(`-${B(7)} - ${C(5)}`, C(4)))],
    lectura: "x igual a menos 7 más 5 sobre 4, o x igual a menos 7 menos 5 sobre 4",
    porque: "El ± da dos caminos: uno con + y otro con −." },
  { partes: [t("x", L("x")), op("eq", "="), t("f6", `-${fr(C(1), C(2))}`), t("o", O), t("x2", L("x")), op("eq2", "="), t("f7", `-${C(3)}`)],
    lectura: "x igual a menos un medio, o x igual a menos 3",
    porque: "−2/4 = −1/2 y −12/4 = −3. Comprobación con −3: 2 · 9 − 21 + 3 = 0." },
];
function P3Completo({ listo }) {
  return (
    <>
      <p className="pc-contexto">Ahora la fórmula, directa. Mira cómo cada letra se vuelve su número.</p>
      <div className="ec-pasos-largos ec9-pasos"><PasoAPaso pasos={P3_PASOS} onFin={listo} /></div>
    </>
  );
}

/* ── P4 · Falta un paso: b² − 4ac en 3x² − 4x − 4 = 0 ─────────────────── */
const P4_RES = {
  respuesta: "64", pideFactorizada: false,
  alAcertar: "Eso: (−4)² = 16 y −4 · 3 · (−4) = +48; 16 + 48 = 64.",
  errores: [
    { expresion: "-32", codigo: "E-Q9a", mensaje: "16 − 48 olvida un signo: c = −4, así que −4 · 3 · (−4) = +48. Queda 16 + 48." },
    { expresion: "32", codigo: "E-Q9b", mensaje: "(−4)² es 16, positivo, y −4ac = +48. 16 + 48 no da 32." },
    { expresion: "-64", codigo: "E-Q9c", mensaje: "(−4)² es positivo: 16. Y −4 · 3 · (−4) = +48. Las dos partes suman." },
    { expresion: "8", codigo: "E-Q9d", mensaje: "8 es la raíz. Aquí se pide lo de adentro: b² − 4ac, antes de sacar raíz." },
  ],
  mensajes: { error: "Cambia cada letra por su número, con su signo: (−4)² − 4 · 3 · (−4)." },
};
function P4FaltaUno({ listo }) {
  const [bien, setBien] = useState(false);
  return (
    <>
      <div className="pc-pizarra ec-lista">
        <span className="pc-rotulo">Falta un paso</span>
        <p className="ec-centro"><span className="ec-sin-corte"><M t={pinta("3x^2 - 4x - 4") + ` = ${C(0)}`} /></span></p>
        <Coefs a="3" b="-4" c="-4" />
        <ol>
          <li><span className="ec-sin-corte"><M t={`(-${B(4)})^2 - 4 \\cdot ${A(3)} \\cdot (-${C(4)})`} /></span><span className="ec-op-neutra">b² − 4ac con números</span></li>
          <li><span className="ec-sin-corte"><M t={`${L("b^2 - 4ac")} = ${bien ? C(64) : "\\square"}`} /></span></li>
        </ol>
      </div>
      <EntradaMate q={Q("ec9-q4")} etiqueta="Tu respuesta" teclas={TECLAS_NUM} placeholder="Un número" ejercicio={P4_RES} onBien={() => setBien(true)} />
      {bien && (
        <AlaVistaTras ms={1200}>
          <ol className="ec8-resto">
            <li><span className="ec-sin-corte"><M t={`${L("x")} = ${fr(`${B(4)} \\pm ${C(8)}`, C(6))}`} /></span></li>
            <li><span className="ec-sin-corte"><M t={`${L("x")} = ${fr(C(12), C(6))}${O}${L("x")} = ${fr(`-${C(4)}`, C(6))}`} /></span></li>
            <li><span className="ec-sin-corte"><M t={`${L("x")} = ${C(2)}${O}${L("x")} = -${fr(C(2), C(3))}`} /></span></li>
          </ol>
          <p className="pc-porque">√64 = 8 y 2 · 3 = 6. Como b = −4, el −b de arriba es +4.</p>
          <FinTras ms={1200} listo={listo} />
        </AlaVistaTras>
      )}
    </>
  );
}

/* ── P5 · Tú solo + ficha ─────────────────────────────────────────────── */
/* Lee «2, −3/2» (también «x = 2 y x = -1,5»). Devuelve números o null si algo no se entiende. */
const leerLista = (s) => {
  const partes = String(s).replace(/−/g, "-").split(/;|\by\b|,(?!\d)/).map((w) => w.replace(/x\s*=/gi, "").replace(/\s+/g, "")).filter(Boolean);
  const nums = partes.map((w) => {
    const f = w.match(/^(-?\d+)\/(-?\d+)$/);
    if (f) return Number(f[2]) === 0 ? NaN : Number(f[1]) / Number(f[2]);
    return /^-?\d+([.,]\d+)?$/.test(w) ? Number(w.replace(",", ".")) : NaN;
  });
  return nums.some(Number.isNaN) ? null : nums;
};
const cerca = (u, v) => Math.abs(u - v) < 1e-9;
const cumpleP5 = (v) => cerca(2 * v * v - v - 6, 0);
const P5_RES = {
  respuesta: "2, -3/2", pideFactorizada: false,
  alAcertar: "Eso: x = (1 ± 7)/4, así que x = 2 o x = −3/2.",
  revisor: (escrito) => {
    const l = leerLista(escrito);
    if (!l || !l.length) return { estado: "ilegible", mensaje: "No alcanzo a leerlas. Escribe los números separados por una coma, por ejemplo 1/3, −5." };
    const tiene = (v) => l.some((u) => cerca(u, v));
    const malo = l.find((v) => !cumpleP5(v));
    if (malo !== undefined) {
      if (tiene(8) || tiene(-6)) return { estado: "error", mensaje: "1 + 7 = 8 y 1 − 7 = −6, pero falta dividir entre 2a = 4: la raya va debajo de todo." };
      if (tiene(4) || tiene(-3)) return { estado: "error", mensaje: "El denominador es 2a = 2 · 2 = 4, no 2." };
      if (tiene(1.5) || tiene(-2)) return { estado: "error", mensaje: "Ojo con −b: aquí b = −1, así que −b = +1. Arriba va 1 ± 7." };
      return { estado: "error", mensaje: "Ese valor no cumple 2x² − x − 6 = 0. Revisa: a = 2, b = −1, c = −6." };
    }
    if (tiene(2) && tiene(-1.5)) return { estado: "bien" };
    return { estado: "error", mensaje: "Esa cumple, pero el ± da dos caminos: falta la otra solución." };
  },
};
const P5_LINEAS = [
  `${L("x")} = ${fr(`${B(1)} \\pm \\sqrt{${B(1)} + ${C(48)}}`, C(4))}`,
  `${L("x")} = ${fr(`${B(1)} \\pm ${C(7)}`, C(4))}`,
  `${L("x")} = ${C(2)}${O}${L("x")} = -${fr(C(3), C(2))}`,
];
function P5Solo({ listo }) {
  const [bien, setBien] = useState(false);
  return (
    <>
      <div className="pc-pizarra ec-sim">
        <span className="pc-rotulo">Tu ecuación</span>
        <p className="ec-centro ec-grande"><span className="ec-sin-corte"><M t={pinta("2x^2 - x - 6") + ` = ${C(0)}`} /></span></p>
        <p className="ec-centro ec9-recuerda"><span className="ec-sin-corte"><M t={FORMULA} /></span></p>
      </div>
      <EntradaMate q={Q("ec9-q5")} etiqueta="Tus soluciones" teclas={TECLAS_LISTA} placeholder="Ej.: 1/3, −5" ejercicio={P5_RES} onBien={() => { setBien(true); listo(); }} />
      {bien && (
        <AlaVista>
          <div className="pc-pizarra ec-lista">
            <span className="pc-rotulo">Un camino</span>
            <Coefs a="2" b="-1" c="-6" />
            <ol>
              {P5_LINEAS.map((x) => <li key={x}><span className="ec-sin-corte"><M t={x} /></span></li>)}
            </ol>
            <p className="ec-nota">Como b = −1, el −b de arriba es +1; y −4 · 2 · (−6) = +48.</p>
          </div>
          <Ficha titulo="La fórmula cuadrática" boton="Ver la ficha: fórmula cuadrática"
            definicion={<>Las soluciones de <span className="ec-sin-corte"><M t={`${L("ax^2 + bx + c")} = ${C(0)}`} /></span>, con <M t={`${L("a")} \\neq 0`} />, son
              <span className="ec-def-f"><M t={FORMULA} /></span>
              Sale de completar el cuadrado. La raya va debajo de <strong>todo</strong>, y −b es el opuesto de b.</>}
            ejemplos={[
              { tex: `${pinta("2x^2 + 7x + 3")} = ${C(0)}`, nota: "x = (−7 ± 5)/4: −1/2 o −3." },
              { tex: `${pinta("x^2 - 2x - 8")} = ${C(0)}`, nota: "b = −2, así que −b = 2: x = (2 ± 6)/2, 4 o −2." },
              { tex: `${pinta("3x^2 - 4x - 4")} = ${C(0)}`, nota: "b² − 4ac = 16 + 48 = 64: 2 o −2/3." },
            ]}
            contraejemplos={[
              { tex: `${L("x")} = -${L("b")} \\pm ${fr(L("\\sqrt{b^2 - 4ac}"), L("2a"))}`, nota: "Mal: la raya cubre solo la raíz." },
              { tex: `${L("x")} = ${fr(`-${B(2)} \\pm ${C(6)}`, C(2))}`, nota: "Mal en x² − 2x − 8 = 0: b = −2, así que −b = +2." },
              { tex: `${L("x")} = ${fr(L("-b \\pm \\sqrt{b^2 - 4ac}"), L("a"))}`, nota: "Mal: abajo va 2a, no a." },
            ]} />
        </AlaVista>
      )}
    </>
  );
}

export const Q9 = {
  id: "pc-ec-a09-formula-cuadratica",
  etiqueta: "precalculo/formula-cuadratica",
  titulo: "La fórmula cuadrática",
  pantallas: [
    { C: P1Deduccion, titulo: "Completar el cuadrado una vez" },
    { C: P2Raya, titulo: "La raya de Teo" },
    { C: P3Completo, titulo: "La fórmula, directa" },
    { C: P4FaltaUno, titulo: "Te falta un paso" },
    { C: P5Solo, titulo: "Tú solo" },
  ],
};

export default function Q9FormulaCuadratica(props) {
  return <Aprender rotulo="Ecuaciones · Q9" titulo={Q9.titulo} etiqueta={Q9.etiqueta} pantallas={Q9.pantallas} {...props} />;
}
