import { useEffect, useState } from "react";
import Aprender from "../comun/Aprender.jsx";
import Mascota from "../../components/Mascota.jsx";
import { Enunciado, Ficha, M, Q, pegar } from "../comun/piezas.jsx";
import { AlaVista } from "../numeros-reales/N4Jerarquia.jsx";
import { AlaVistaTras } from "../polinomios/P2MonomioPolinomio.jsx";
import { EntradaFraccion, PrediccionVista, revisarFraccion } from "./R3Multiplicar.jsx";
import { Pasos } from "./R4Dividir.jsx";
import "../numeros-reales/numeros-reales.css";
import "../expresiones-algebraicas/expresiones-algebraicas.css";
import "../polinomios/polinomios.css";
import "./expresiones-racionales.css";

/*
 * R7 · Sumar y restar con distinto denominador   concepto: precalculo/suma-racional
 *   id: pc-fr-a07-distinto-denominador
 * Plan: temas/precalculo/expresiones-racionales/plan.md (R7). Subtema: suma-resta (sesión 22).
 * Bases: R5 (igual denominador: todo pasa arriba) y R6 (mínimo común denominador); T1 N9 (sumar
 *   fracciones con números).
 * Idea: para sumar con denominadores distintos se lleva cada fracción al mínimo común denominador,
 *   multiplicando arriba Y abajo por lo que le falta (es multiplicar por 1), se suma arriba como en R5 y,
 *   al final, se simplifica.
 * Lo que confunde (plan): sumar arriba con arriba y abajo con abajo (E-R5) y amplificar solo el
 *   denominador.
 * Formato (plan): EJEMPLO RESUELTO que se retira, en PANTALLA PARTIDA con los números de x = 3, y con el
 *   problema de los traductores primero (problema antes de la explicación):
 *   P1 problema antes: Ana traduce en x horas y Beto en x + 4; Teo suma arriba y abajo, 2/(2x + 4).
 *      Con x = 4, ¿cuánto avanzan juntos en una hora? (2/8, 3/8, 2/12, 3/12) → barras de avance: la
 *      fórmula de Teo da menos que Ana sola.
 *   P2 ejemplo completo (7 pasos): 2/(x² + x) + 2/(x² + 3x + 2) junto a 2/12 + 2/20 (x = 3);
 *      autoexplicación fr7-q2 ANTES de amplificar: ¿qué se hace con el numerador?
 *   P3 falta el final: 5/(x² + 3x) − 2/(x + 3) llega amplificada; el estudiante escribe (5 − 2x)/(x(x + 3)).
 *   P4 tú solo: 2/(x + 5) + 10/(x² + 5x) = 2/x (se simplifica al final), + ficha.
 * Colores (plan §6): numerador cian, denominador ámbar, rosa = el factor que se agrega a cada fracción (y,
 *   en el último paso, el que se cancela: el mismo rosa de los factores del tema y del video R7 de Jane).
 *   Coral solo para el error del estudiante. La fórmula de Teo va en tinta punteada (no es un error del
 *   estudiante).
 * Mascota: Teo, el zorro que organiza la cumbre (P1). P2–P4 sin mascota (álgebra pura).
 * Números distintos del video R7 de Jane (#897: 1/x + 1/(x + 2), x = 3 → 8/15; «te toca» con x + 3), del
 *   Hacer h07 de Gen (x y x + 2; x y 2x; x y x²; x − 1 y x + 1) y de R1–R6.
 * Respaldo: problema antes de la explicación (Kapur, 2016; Loibl, Roll y Rummel, 2017); comparación con el
 *   caso numérico en pantalla partida (Richland, Zur y Holyoak, 2007; Rittle-Johnson y Star, 2007);
 *   ejemplos que se retiran (Renkl y Atkinson, 2003); autoexplicación con menú (Aleven y Koedinger, 2002);
 *   refutación con un caso concreto (Durkin y Rittle-Johnson, 2012).
 * Fidelidad: Stewart, Redlin y Watson, Precálculo 6.ª ed., §1.4 (sumar y restar expresiones racionales:
 *   se usa el MCD y se escribe cada fracción con él); sílabo FIGO201I, sesión 22. Cifras inventadas.
 */

const num = (s) => `\\htmlClass{t-lin}{${s}}`;
const den = (s) => `\\htmlClass{t-cte}{${s}}`;
const fac = (s) => `\\htmlClass{t-fac}{${s}}`;
const fr = (a, b) => `\\dfrac{${num(a)}}{${den(b)}}`;
const tac = (s) => `\\htmlClass{t-fac}{\\cancel{${s}}}`;

function FinTras({ ms, listo }) {
  useEffect(() => { const tt = setTimeout(listo, ms); return () => clearTimeout(tt); }, []); // eslint-disable-line react-hooks/exhaustive-deps
  return null;
}

/* Partes de FraccionPasos: término cian (n), operador (o), factor rosa (f), denominador ámbar (d). */
const n = (k, tex, extra = {}) => ({ k, tex, rol: "lin", ...extra });
const o = (k, op, extra = {}) => ({ k, op, ...extra });
const f = (k, tex, extra = {}) => ({ k, tex, rol: "fac", ...extra });
const d = (k, tex, extra = {}) => ({ k, tex, rol: "cte", ...extra });
const sale = (k, tex, hacia) => f(k, tex, { tachar: true, hacia });

/* ── P1 · Los dos traductores (problema antes de la explicación, E-R5) ───── */
/* Barras de avance en una hora: el documento entero mide 288 (de x = 16 a 304). Con x = 4: Ana 1/4,
   Beto 1/8, juntos 3/8 y la fórmula de Teo 2/12 = 1/6. Medidas exactas (fidelidad, regla 10). */
const DOC = 288;
const X0 = 16;
const FILAS_P1 = [
  { k: "ana", rot: "Ana sola", val: "1/4", ancho: DOC / 4 },
  { k: "beto", rot: "Beto solo", val: "1/8", ancho: DOC / 8 },
  { k: "juntos", rot: "Los dos juntos", val: "3/8", ancho: (3 * DOC) / 8 },
  { k: "teo", rot: "Fórmula de Teo", val: "1/6", ancho: DOC / 6 },
];
function Avance() {
  const alto = 52;
  return (
    <svg className="fr7-barras" viewBox={`0 0 320 ${FILAS_P1.length * alto + 8}`} role="img"
      aria-label="Avance en una hora, con x igual a 4: Ana sola un cuarto del documento; Beto solo un octavo; los dos juntos tres octavos; la fórmula de Teo da un sexto, menos que Ana sola.">
      <defs>
        <pattern id="fr7-rayas" width="7" height="7" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
          <rect width="7" height="7" className="fr7-svg-beto-fondo" />
          <line x1="0" y1="0" x2="0" y2="7" className="fr7-svg-raya" />
        </pattern>
      </defs>
      {FILAS_P1.map((fi, i) => {
        const y = i * alto + 24;
        return (
          <g key={fi.k} className="fr7-fila-svg" style={{ animationDelay: `${i * 520}ms` }}>
            <text x={X0} y={y - 6} className="fr7-svg-rot">{fi.rot}</text>
            <text x={X0 + DOC} y={y - 6} textAnchor="end" className="fr7-svg-val">{fi.val}</text>
            <rect x={X0} y={y} width={DOC} height="20" rx="4" className="fr7-svg-doc" />
            {fi.k === "ana" && <rect x={X0} y={y} width={fi.ancho} height="20" rx="4" className="fr7-svg-ana" />}
            {fi.k === "beto" && <rect x={X0} y={y} width={fi.ancho} height="20" rx="4" fill="url(#fr7-rayas)" className="fr7-svg-beto" />}
            {fi.k === "juntos" && (
              <>
                <rect x={X0} y={y} width={DOC / 4} height="20" rx="4" className="fr7-svg-ana" />
                <rect x={X0 + DOC / 4} y={y} width={DOC / 8} height="20" rx="4" fill="url(#fr7-rayas)" className="fr7-svg-beto" />
              </>
            )}
            {fi.k === "teo" && <rect x={X0} y={y} width={fi.ancho} height="20" rx="4" className="fr7-svg-teo" />}
          </g>
        );
      })}
      {/* la marca de Ana sola, para comparar con la de Teo: un tramo a la altura de cada barra (no cruza los rótulos) */}
      {FILAS_P1.slice(1).map((fi, i) => (
        <line key={fi.k} x1={X0 + DOC / 4} x2={X0 + DOC / 4} y1={(i + 1) * alto + 20} y2={(i + 1) * alto + 48} className="fr7-svg-guia" />
      ))}
    </svg>
  );
}

function P1Traductores({ listo }) {
  const q = Q("fr7-q1");
  const [op, setOp] = useState(null);
  return (
    <>
      <div className="pc-fila-mascota">
        <Mascota especie="zorro" puestos={["gorra"]} tamano={80} animo="tranquila" titulo="Teo, el zorro que organiza la cumbre de la oficina" />
        <p className="pc-globo">Dos traductores pasan el documento de la cumbre. ¿Cuánto avanzan juntos en una hora?</p>
      </div>
      <div className="pc-pizarra fr3-teo">
        <span className="pc-rotulo">En una hora</span>
        <p className="fr3-linea fr3-chica"><span className="fr4-quien">Ana</span> <M t={fr("1", "x")} /> <span className="fr7-de">del documento</span></p>
        <p className="fr3-linea fr3-chica"><span className="fr4-quien">Beto</span> <M t={fr("1", "x + 4")} /> <span className="fr7-de">del documento</span></p>
        <span className="pc-rotulo">Lo que suma Teo</span>
        <p className="fr3-linea fr3-chica"><M t={`${fr("1", "x")} + ${fr("1", "x + 4")} = ${fr("2", "2x + 4")}`} /></p>
      </div>
      <Enunciado q={q} datos={false} />
      <PrediccionVista q={q} onElegir={(e) => setOp((v) => v || e)} />
      {op && (
        <AlaVistaTras ms={1500}>
          <div className="pc-pizarra fr4-revela">
            <span className="pc-rotulo">Si Ana tarda 4 horas</span>
            <Avance />
            <p className="fr3-linea fr3-chica"><M t={`\\dfrac{1}{4} + \\dfrac{1}{8} = \\dfrac{2}{8} + \\dfrac{1}{8} = \\dfrac{3}{8}`} /></p>
            <p className="fr3-linea fr3-chica"><span className="fr4-quien">Teo</span> <M t={`\\dfrac{2}{2 \\cdot 4 + 4} = \\dfrac{2}{12} = \\dfrac{1}{6}`} /></p>
          </div>
          <AlaVistaTras ms={2400}>
            <p className="pc-porque">{pegar("Con la fórmula de Teo, los dos juntos avanzan menos que Ana sola: no puede ser. Cuartos y octavos son pedazos de distinto tamaño. Primero se pasa todo a octavos: 1/4 = 2/8. Así se suma con letras también.")}</p>
            <FinTras ms={1600} listo={listo} />
          </AlaVistaTras>
        </AlaVistaTras>
      )}
    </>
  );
}

/* ── P2 · Ejemplo completo en pantalla partida (x = 3) ─────────────────── */
const DEN_P2 = [d("d1", "x"), d("d2", "(x + 1)"), d("d3", "(x + 2)")];
const LD_P2 = "x por x más 1 por x más 2";
const NUM_P2 = [
  `\\dfrac{2}{${den("12")}} + \\dfrac{2}{${den("20")}}`,
  `\\begin{aligned} ${den("12")} &= ${den("2^2 \\cdot 3")} \\\\ ${den("20")} &= ${den("2^2 \\cdot 5")} \\\\ \\text{común} &= ${den("60")} \\end{aligned}`,
  `\\dfrac{2}{${den("12")}} \\text{ le falta } ${fac("5")} \\quad \\dfrac{2}{${den("20")}} \\text{ le falta } ${fac("3")}`,
  `\\dfrac{2 \\cdot ${fac("5")}}{${den("12")} \\cdot ${fac("5")}} + \\dfrac{2 \\cdot ${fac("3")}}{${den("20")} \\cdot ${fac("3")}} = \\dfrac{10}{${den("60")}} + \\dfrac{6}{${den("60")}}`,
  `\\dfrac{${num("10 + 6")}}{${den("60")}}`,
  `\\dfrac{${num("16")}}{${den("60")}}`,
  `\\dfrac{${tac("4")} \\cdot ${num("4")}}{${tac("4")} \\cdot ${den("15")}} = \\dfrac{${num("4")}}{${den("15")}}`,
];
const PASOS_P2 = [
  { titulo: "Lo que piden", tex: `${fr("2", "x^2 + x")} + ${fr("2", "x^2 + 3x + 2")}`,
    porque: "Denominadores distintos: como con 2/12 + 2/20, primero se busca el mínimo común denominador." },
  { titulo: "El mínimo común denominador",
    vista: <p className="fr3-linea fr3-chica fr6-ajusta"><M t={`\\begin{aligned} ${den("x^2 + x")} &= ${den("x(x + 1)")} \\\\ ${den("x^2 + 3x + 2")} &= ${den("(x + 1)(x + 2)")} \\\\ \\text{común} &= ${den("x(x + 1)(x + 2)")} \\end{aligned}`} /></p>,
    porque: "Se factoriza cada denominador y se toma cada factor una vez: x, (x + 1) y (x + 2)." },
  { titulo: "Lo que le falta a cada una",
    vista: (
      <div className="fr7-falta">
        <p className="fr3-linea fr3-chica fr6-ajusta"><M t={`${fr("2", "x(x + 1)")} \\;\\; \\text{le falta } ${fac("(x + 2)")}`} /></p>
        <p className="fr3-linea fr3-chica fr6-ajusta"><M t={`${fr("2", "(x + 1)(x + 2)")} \\;\\; \\text{le falta } ${fac("x")}`} /></p>
      </div>
    ),
    porque: "Cada denominador se compara con el común. A la primera le falta (x + 2); a la segunda, x.",
    pregunta: "fr7-q2" },
  { titulo: "Completar cada fracción",
    vista: (
      <div className="fr7-falta">
        <p className="fr3-linea fr3-chica"><M t={`\\dfrac{${num("2")}${fac("(x + 2)")}}{${den("x(x + 1)")}${fac("(x + 2)")}}`} /></p>
        <p className="fr3-linea fr3-chica"><M t={`+\\; \\dfrac{${num("2")}${fac("x")}}{${fac("x")}${den("(x + 1)(x + 2)")}}`} /></p>
      </div>
    ),
    porque: "Arriba y abajo por lo mismo: (x + 2)/(x + 2) vale 1, así que cada fracción vale lo de antes. Ahora las dos tienen el mismo denominador." },
  { titulo: "Una sola raya", numP: [n("a", "2(x + 2)"), o("o1", "+"), n("b", "2x")], denP: DEN_P2,
    ln: "2 por paréntesis x más 2, más 2 x", ld: LD_P2,
    porque: "Con el mismo denominador, todo pasa arriba, como en igual denominador." },
  { titulo: "Repartir y juntar", numP: [n("r1", "4x", { desde: "a" }), o("o1", "+"), n("r2", "4", { desde: "b" })], denP: DEN_P2,
    ln: "4 x más 4", ld: LD_P2,
    porque: "2(x + 2) = 2x + 4, y 2x + 4 + 2x = 4x + 4. El denominador no se toca." },
  { titulo: "¿Se simplifica?",
    numP: [n("c", "4", { desde: "r1" }), sale("e", "(x + 1)", "c")], denP: [d("d1", "x"), sale("d2", "(x + 1)", "d1"), d("d3", "(x + 2)")],
    resto: `= ${fr("4", "x(x + 2)")}`,
    ln: "4 por x más 1, con x más 1 tachado", ld: "x por x más 1 por x más 2, con x más 1 tachado",
    porque: "4x + 4 = 4(x + 1), y abajo también está (x + 1): se cancela. Con x = 3, (x + 1) vale 4: es el 4 que se va en 16/60. Siguen prohibidos x = 0, −1 y −2." },
];

function P2Ejemplo({ listo }) {
  const [fin, setFin] = useState(false);
  return (
    <>
      <div className="pc-pizarra fr3-ejercicio">
        <span className="pc-rotulo">Ejemplo resuelto · con números y con letras</span>
        <p className="fr3-linea fr3-chica"><M t={`\\dfrac{2}{${den("12")}} + \\dfrac{2}{${den("20")}}`} /> <span className="fr7-de">(es lo de abajo con x = 3)</span></p>
        <p className="fr3-linea"><M t={`${fr("2", "x^2 + x")} + ${fr("2", "x^2 + 3x + 2")}`} /></p>
        <p className="fr-leyenda-in fr3-ley"><span className="t-lin">numerador</span> · <span className="t-cte">denominador</span> · <span className="t-fac nr-sin-corte">el factor que se agrega o se va</span></p>
      </div>
      <Pasos pasos={PASOS_P2} numeros={NUM_P2} onFin={() => { setFin(true); listo(); }} />
      {fin && (
        <AlaVista>
          <p className="pc-porque">Cuatro pasos, como con números: el <strong>mínimo común denominador</strong>, completar cada fracción <strong>arriba y abajo</strong>, sumar arriba y, al final, <strong>simplificar</strong>.</p>
        </AlaVista>
      )}
    </>
  );
}

/* ── P3 · Ejemplo al que le falta el final (una resta) ─────────────────── */
const PASOS_P3 = [
  { titulo: "Lo que piden", tex: `${fr("5", "x^2 + 3x")} - ${fr("2", "x + 3")}`,
    porque: "Denominadores distintos: primero el mínimo común denominador." },
  { titulo: "El mínimo común denominador",
    vista: <p className="fr3-linea fr3-chica fr6-ajusta"><M t={`\\begin{aligned} ${den("x^2 + 3x")} &= ${den("x(x + 3)")} \\\\ \\text{común} &= ${den("x(x + 3)")} \\end{aligned}`} /></p>,
    porque: "x² + 3x = x(x + 3) ya trae el (x + 3) de la segunda: es el común." },
  { titulo: "Completar la segunda",
    vista: <p className="fr3-linea fr3-chica"><M t={`${fr("5", "x(x + 3)")} - \\dfrac{${num("2")}${fac("x")}}{${fac("x")}${den("(x + 3)")}}`} /></p>,
    porque: "A la primera no le falta nada. A la segunda le falta x: arriba y abajo. El final te toca." },
];
const REV_P3 = {
  bien: { num: "5-2x", den: "x(x+3)" },
  tipicos: [
    { num: "3", den: "x(x+3)", texto: "El 2 de arriba también se multiplicó por x: arriba queda 5 − 2x, no 5 − 2." },
    { num: "5+2x", den: "x(x+3)", texto: "Es una resta: el 2x de la segunda se resta. Queda 5 − 2x." },
    { num: "3", den: "x^2+2x-3", texto: "No se resta abajo con abajo: con el denominador común x(x + 3), solo se opera arriba." },
    { num: "3", den: "x^2+4x+3", texto: "No se resta abajo con abajo: con el denominador común x(x + 3), solo se opera arriba." },
  ],
  mensajes: {
    bien: "Eso: con el mismo denominador, arriba queda 5 − 2x. Y 5 − 2x no tiene factor x ni (x + 3): queda así.",
    otro: "No da lo mismo. Las dos ya tienen denominador x(x + 3): ese se queda, y arriba se resta 5 − 2x.",
  },
};
function P3Falta({ listo }) {
  const [pasos, setPasos] = useState(false);
  const [bien, setBien] = useState(false);
  return (
    <>
      <div className="pc-pizarra fr3-ejercicio">
        <span className="pc-rotulo">Ejemplo · te falta el final</span>
        <p className="fr3-linea"><M t={`${fr("5", "x^2 + 3x")} - ${fr("2", "x + 3")}`} /></p>
      </div>
      {!pasos && <Pasos pasos={PASOS_P3} onFin={() => setPasos(true)} />}
      {pasos && (
        <>
          <div className="pc-pizarra fr3-lado">
            <span className="pc-rotulo">Ya con el mismo denominador</span>
            <p className="fr3-linea fr3-chica"><M t={`${fr("5", "x(x + 3)")} - ${fr("2x", "x(x + 3)")}`} /></p>
          </div>
          <AlaVista>
            <EntradaFraccion q={Q("fr7-q3")} idBase="fr7-p3" revisar={(v) => revisarFraccion(v, REV_P3)} onBien={() => setBien(true)} />
          </AlaVista>
        </>
      )}
      {bien && (
        <AlaVistaTras ms={1600}>
          <p className="pc-porque">{pegar("Se restó arriba y el denominador se quedó: x(x + 3). Siguen prohibidos x = 0 y x = −3.")}</p>
          <FinTras ms={1200} listo={listo} />
        </AlaVistaTras>
      )}
    </>
  );
}

/* ── P4 · Tú solo (y al final se simplifica) ─────────────────────────────── */
const REV_P4 = {
  bien: { num: "2", den: "x" },
  tipicos: [
    { num: "12", den: "x^2+6x+5", texto: "Sumaste arriba con arriba y abajo con abajo. Primero el mínimo común denominador: x² + 5x = x(x + 5)." },
    { num: "12", den: "x(x+5)", texto: "Al completar 2/(x + 5) con x, el 2 de arriba también se multiplica: queda 2x, no 2." },
    { num: "2", den: "x+5", texto: "Arriba queda 2x + 10 = 2(x + 5), y abajo x(x + 5): se va (x + 5) y abajo queda x." },
  ],
  mensajes: {
    bien: "Eso: arriba 2x + 10 = 2(x + 5), abajo x(x + 5); se va (x + 5). Queda 2/x.",
    casi: "Da lo mismo, pero se simplifica: factoriza lo de arriba y mira qué factor está arriba y abajo.",
    otro: "No da lo mismo. Busca el común (x² + 5x = x(x + 5)), completa 2/(x + 5) arriba y abajo, suma arriba y simplifica.",
  },
};
function P4Solo({ listo }) {
  const [bien, setBien] = useState(false);
  return (
    <>
      <div className="pc-pizarra fr3-ejercicio">
        <span className="pc-rotulo">Tú solo · suma y simplifica</span>
        <p className="fr3-linea"><M t={`${fr("2", "x + 5")} + ${fr("10", "x^2 + 5x")}`} /></p>
      </div>
      <EntradaFraccion q={Q("fr7-q4")} idBase="fr7-p4" revisar={(v) => revisarFraccion(v, REV_P4)} onBien={() => { setBien(true); listo(); }} />
      {bien && (
        <AlaVista>
          <div className="pc-pizarra fr3-lado">
            <span className="pc-rotulo">Denominador común, y luego se simplifica</span>
            <p className="fr3-linea fr3-chica"><M t={`\\dfrac{${num("2")}${fac("x")}}{${fac("x")}${den("(x + 5)")}} + ${fr("10", "x(x + 5)")}`} /></p>
            <p className="fr3-linea fr3-chica"><M t={`= ${fr("2x + 10", "x(x + 5)")}`} /></p>
            <p className="fr3-linea fr3-chica"><M t={`= \\dfrac{${num("2")}${tac("(x + 5)")}}{${den("x")}${tac("(x + 5)")}} = ${fr("2", "x")}`} /></p>
            <p className="fr-dominio fr3-chica"><M t="x \neq 0,\ -5" /></p>
          </div>
          <Ficha titulo="Sumar y restar con distinto denominador" boton="Ver la ficha: distinto denominador"
            definicion={<>Para sumar o restar expresiones racionales con denominadores distintos:
              <strong> 1.</strong> se busca el <strong>mínimo común denominador</strong>;
              <strong> 2.</strong> cada fracción se multiplica <strong>arriba y abajo</strong> por lo que le falta (es multiplicar por 1);
              <strong> 3.</strong> se suman o restan los numeradores y el denominador se queda;
              <strong> 4.</strong> se simplifica si se puede.
              <span className="nr-sin-corte po6-def-f"><M t={`\\dfrac{A}{B} + \\dfrac{C}{D} = \\dfrac{AD + BC}{BD}`} /></span>
              Esa fórmula usa el producto BD: sirve siempre, pero el mínimo común denominador deja menos por simplificar. Los valores prohibidos son los de los denominadores originales.</>}
            ejemplos={[
              { tex: "\\dfrac{1}{x} + \\dfrac{1}{x^2} = \\dfrac{x + 1}{x^2}", nota: "El común es x²: a 1/x le falta una x, arriba y abajo. x ≠ 0." },
              { tex: "\\dfrac{3}{x-1} - \\dfrac{3}{x} = \\dfrac{3}{x(x-1)}", nota: "Común x(x − 1): arriba 3x − 3(x − 1) = 3. x ≠ 0, 1." },
            ]}
            contraejemplos={[
              { tex: "\\dfrac{1}{x} + \\dfrac{1}{3} \\neq \\dfrac{2}{x+3}", nota: "Arriba y abajo no se suman por separado: es (3 + x)/(3x)." },
              { tex: "\\dfrac{4}{x} + \\dfrac{1}{2x} \\neq \\dfrac{5}{2x}", nota: "A 4/x le falta un 2 arriba también: es (8 + 1)/(2x) = 9/(2x)." },
            ]} />
        </AlaVista>
      )}
    </>
  );
}

export const R7 = {
  id: "pc-fr-a07-distinto-denominador",
  etiqueta: "precalculo/suma-racional",
  titulo: "Sumar y restar con distinto denominador",
  pantallas: [
    { C: P1Traductores, titulo: "Los dos traductores" },
    { C: P2Ejemplo, titulo: "Con números y con polinomios" },
    { C: P3Falta, titulo: "Te falta el final" },
    { C: P4Solo, titulo: "Ahora sumas tú" },
  ],
};

export default function R7DistintoDenominador(props) {
  return <Aprender rotulo="Fracciones algebraicas · R7" titulo={R7.titulo} etiqueta={R7.etiqueta} pantallas={R7.pantallas} {...props} />;
}
