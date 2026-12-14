import { useEffect, useRef, useState } from "react";
import Aprender from "../comun/Aprender.jsx";
import Mascota from "../../components/Mascota.jsx";
import { Enunciado, Ficha, M, Q, pegar } from "../comun/piezas.jsx";
import { AlaVista } from "../numeros-reales/N4Jerarquia.jsx";
import { AlaVistaTras } from "../polinomios/P2MonomioPolinomio.jsx";
import { EntradaFraccion, FraccionPasos, PrediccionVista, revisarFraccion } from "./R3Multiplicar.jsx";
import { Pasos } from "./R4Dividir.jsx";
import "../numeros-reales/numeros-reales.css";
import "../expresiones-algebraicas/expresiones-algebraicas.css";
import "../polinomios/polinomios.css";
import "./expresiones-racionales.css";

/*
 * R5 · Sumar y restar con igual denominador   concepto: precalculo/suma-mismo-denominador
 *   id: pc-fr-a05-mismo-denominador
 * Plan: temas/precalculo/expresiones-racionales/plan.md (R5). Subtema: suma-resta (sesión 22).
 * Bases: T1 N9 (sumar y restar fracciones con igual denominador) y T2 A5 (restar polinomios: el menos
 *   cambia el signo de CADA término del paréntesis).
 * Idea: con el mismo denominador, se opera el numerador COMPLETO, entre paréntesis; el denominador se queda.
 * Lo que confunde (plan, E-R4): no repartir el signo menos en el numerador restado:
 *   (2x + 7)/(x − 1) − (x + 4)/(x − 1) = (2x + 7 − x + 4)/(x − 1).
 * Formato (plan): PREDICE Y REVELA «¿cuánto da?» con x = 5 en las dos versiones; el paréntesis SE MUEVE y
 *   reparte el signo (regla 7). Después, el ejemplo resuelto que se retira (como R3 y R4):
 *   P1 predice y revela (E-R4): Teo y Sofía restan; ¿qué resultado es igual a la resta? → tabla con x = 5
 *      (la resta da 2, Sofía 2, Teo 4) → el numerador de la resta se arma y el menos rosa viaja a cada
 *      término del paréntesis.
 *   P2 ejemplo completo en pantalla partida (9/7 − (6 − 2)/7 junto a (4x + 1)/(x + 3) − (x − 5)/(x + 3));
 *      autoexplicación (fr5-q2) ANTES de quitar el paréntesis: por qué el −5 pasa a +5.
 *   P3 ejemplo al que le faltan los dos últimos pasos: llega con una sola raya y el paréntesis rosa; el
 *      estudiante escribe el resultado (el revisor nombra E-R4).
 *   P4 tú solo, que además se simplifica (R2): (3x + 5)/(x² − 4) − (2x + 3)/(x² − 4) = 1/(x − 2) + ficha.
 * Colores (plan §6): numerador cian, denominador ámbar. En R5 el rosa marca EL MENOS QUE REPARTE y su
 *   paréntesis (como en el Hacer h05 de Gen: «el menos rosa cae sobre él»); aquí no se cancela ningún
 *   factor salvo en P4, donde el rosa vuelve a su papel de factor común (una sola pantalla, sin menos rosa).
 *   Coral solo para el error del estudiante.
 * Mascota: Teo, el zorro que organiza la cumbre (P1). P2–P4 sin mascota (álgebra pura).
 * Números distintos de los Hacer de Gen (h05: 3x/(x+1) + 2x/(x+1), (x+1)/(x−2) − (x−3)/(x−2),
 *   (2x+5)/(x+3) − (x+2)/(x+3), (x²−x)/(x+2) − (x²−3x−4)/(x+2)) y de R1–R4.
 * Respaldo: predice y revela contra una intuición falsa (refutación: Kowalski y Taylor, 2009; Kapur, 2008);
 *   comprobar con un número (x = 5) como prueba de equivalencia; comparación con el caso numérico en
 *   pantalla partida (Richland, Zur y Holyoak, 2007); ejemplos que se retiran (Renkl y Atkinson, 2003);
 *   autoexplicación con menú (Aleven y Koedinger, 2002); señalización con color (Mayer, 2009).
 * Fidelidad: Stewart, Redlin y Watson, Precálculo 6.ª ed., §1.4 («Suma y resta de expresiones racionales»:
 *   A/C + B/C = (A + B)/C) y §1.3 (un menos antes de un paréntesis cambia el signo de cada término);
 *   sílabo FIGO201I, sesión 22. Cifras inventadas.
 */

const suave = () => window.matchMedia?.("(prefers-reduced-motion: no-preference)").matches;
const num = (s) => `\\htmlClass{t-lin}{${s}}`;
const den = (s) => `\\htmlClass{t-cte}{${s}}`;
const fac = (s) => `\\htmlClass{t-fac}{${s}}`;
const fr = (a, b) => `\\dfrac{${num(a)}}{${den(b)}}`;
const tac = (s) => `\\htmlClass{t-fac}{\\cancel{${s}}}`;

function FinTras({ ms, listo }) {
  useEffect(() => { const tt = setTimeout(listo, ms); return () => clearTimeout(tt); }, []); // eslint-disable-line react-hooks/exhaustive-deps
  return null;
}

/* Partes de un numerador: término cian (n), operador (o), operador rosa del menos que reparte (m). */
const n = (k, tex, extra = {}) => ({ k, tex, rol: "lin", ...extra });
const o = (k, op, extra = {}) => ({ k, op, ...extra });
const m = (k, op, extra = {}) => ({ k, op, rol: "fac", ...extra });
const d = (k, tex) => [{ k, tex, rol: "cte" }];

/*
 * MenosQueReparte: el numerador de una resta, fase por fase, con la raya y el denominador fijos.
 *   fases  [{ numP, ln, rotulo }]; con `activo`, avanza sola cada `paso` ms (movimiento reducido: casi de
 *   inmediato). Con `alFin`, avisa cuando llega a la última. Exportado para R7.
 */
export function MenosQueReparte({ fases, denP, ld, paso = 1500, alFin, activo = true }) {
  const [i, setI] = useState(0);
  const caja = useRef(null);
  useEffect(() => {
    if (!activo) return undefined;
    if (i >= fases.length - 1) { alFin?.(); return undefined; }
    const t = setTimeout(() => setI(i + 1), suave() ? paso : 120);
    return () => clearTimeout(t);
  }, [i, activo]); // eslint-disable-line react-hooks/exhaustive-deps
  useEffect(() => {
    if (!i) return undefined;
    const t = setTimeout(() => caja.current?.scrollIntoView({ block: "nearest", behavior: suave() ? "smooth" : "auto" }), 60);
    return () => clearTimeout(t);
  }, [i]);
  const f = fases[i];
  return (
    <div className="fr3-lado" ref={caja} style={{ scrollMarginBottom: 96 }}>
      <span className="pc-rotulo" aria-live="polite">{f.rotulo}</span>
      <FraccionPasos numP={f.numP} denP={denP} resto={f.resto} lecturaNum={f.ln} lecturaDen={ld} />
    </div>
  );
}

/* ── P1 · ¿Qué resultado es igual a la resta? (predice y revela, E-R4) ───── */
const FASES_P1 = [
  { rotulo: "Una sola raya", ln: "paréntesis 2 x más 7, menos paréntesis x más 4",
    numP: [o("pa", "("), n("a", "2x"), o("o1", "+"), n("b", "7"), o("pb", ")"), o("m", "−"), o("pc", "("), n("c", "x"), o("o2", "+"), n("d", "4"), o("pd", ")")] },
  { rotulo: "El menos resta todo el paréntesis", ln: "2 x más 7, menos paréntesis x más 4",
    numP: [n("a", "2x"), o("o1", "+"), n("b", "7"), m("m", "−"), m("pc", "("), n("c", "x"), o("o2", "+"), n("d", "4"), m("pd", ")")] },
  { rotulo: "Le quita la x y le quita el 4", ln: "2 x más 7 menos x menos 4",
    numP: [n("a", "2x"), o("o1", "+"), n("b", "7"), m("m", "−", { hacia: "r1" }), n("c", "x", { hacia: "r1" }), m("m2", "−", { desde: "m", hacia: "r2" }), n("d", "4", { hacia: "r2" })] },
  { rotulo: "Lo que queda", ln: "x más 3",
    numP: [n("r1", "x", { desde: "a" }), o("o3", "+"), n("r2", "3", { desde: "b" })] },
];

function P1Igual({ listo }) {
  const q = Q("fr5-q1");
  const [op, setOp] = useState(null);
  const [fin, setFin] = useState(false);
  return (
    <>
      <div className="pc-fila-mascota">
        <Mascota especie="zorro" puestos={["gorra"]} tamano={80} animo="tranquila" titulo="Teo, el zorro que organiza la cumbre de la oficina" />
        <p className="pc-globo">Las dos tienen el mismo denominador. ¿Quién restó bien?</p>
      </div>
      <div className="pc-pizarra fr3-teo">
        <span className="pc-rotulo">La resta y los dos resultados</span>
        <p className="fr3-linea"><M t={`${fr("2x + 7", "x - 1")} - ${fr("x + 4", "x - 1")}`} /></p>
        <p className="fr3-linea fr3-chica"><span className="fr4-quien">Teo</span> <M t={fr("x + 11", "x - 1")} /> <span className="fr4-quien fr5-sep">Sofía</span> <M t={fr("x + 3", "x - 1")} /></p>
      </div>
      <Enunciado q={q} datos={false} />
      <PrediccionVista q={q} onElegir={(e) => setOp((v) => v || e)} />
      {op && (
        <AlaVistaTras ms={1500}>
          <div className="pc-pizarra fr5-prueba">
            <span className="pc-rotulo">Con x = 5</span>
            <div className="fr5-tabla" role="table" aria-label="Valores con x igual a 5">
              <div className="fr5-fila" role="row"><span role="cell" className="fr5-quien">La resta</span><span role="cell"><M t={`\\dfrac{17}{4} - \\dfrac{9}{4} = \\dfrac{8}{4} = 2`} /></span></div>
              <div className="fr5-fila" role="row"><span role="cell" className="fr5-quien">Sofía</span><span role="cell"><M t={`\\dfrac{5 + 3}{4} = \\dfrac{8}{4} = 2`} /></span></div>
              <div className="fr5-fila" role="row" data-distinto="1"><span role="cell" className="fr5-quien">Teo</span><span role="cell"><M t={`\\dfrac{5 + 11}{4} = \\dfrac{16}{4} = 4`} /></span></div>
            </div>
          </div>
          <div className="pc-pizarra fr5-anim">
            <MenosQueReparte fases={FASES_P1} denP={d("dd", "x - 1")} ld="x menos 1" paso={1700} alFin={() => setFin(true)} />
          </div>
          {fin && (
            <AlaVistaTras ms={900}>
              <p className="pc-porque">{pegar("El menos resta todo el segundo numerador: le quita la x y también el 4. Teo le quitó la x pero sumó el 4: 2x + 7 − x + 4.")}</p>
              <FinTras ms={1200} listo={listo} />
            </AlaVistaTras>
          )}
        </AlaVistaTras>
      )}
    </>
  );
}

/* ── P2 · Ejemplo completo en pantalla partida ──────────────────────────── */
const NUM_P2 = [
  `\\dfrac{9}{7} - \\dfrac{6 - 2}{7}`,
  `\\dfrac{9 - (6 - 2)}{7}`,
  `\\dfrac{9 ${fac("-")} ${fac("(")}6 - 2${fac(")")}}{7}`,
  `\\dfrac{9 ${fac("-")} 6 ${fac("+")} 2}{7}`,
  `\\dfrac{5}{7}`,
  `\\dfrac{5}{7}`,
];
const DEN_P2 = d("dd", "x + 3");
const RAYA_P2 = [o("pa", "("), n("a", "4x"), o("o1", "+"), n("b", "1"), o("pb", ")"), o("m", "−"), o("pc", "("), n("c", "x"), o("o3", "−"), n("dd5", "5"), o("pd", ")")];
const PASOS_P2 = [
  { titulo: "Lo que piden", tex: `${fr("4x + 1", "x + 3")} - ${fr("x - 5", "x + 3")}`,
    porque: "El mismo denominador, (x + 3), como restar séptimos: el denominador se queda y se opera lo de arriba." },
  { titulo: "Una sola raya", numP: RAYA_P2, denP: DEN_P2,
    ln: "paréntesis 4 x más 1, menos paréntesis x menos 5", ld: "x más 3",
    porque: "Cada numerador entra completo, entre paréntesis. El denominador se escribe una sola vez." },
  { titulo: "El menos y su paréntesis",
    numP: [n("a", "4x"), o("o1", "+"), n("b", "1"), m("m", "−"), m("pc", "("), n("c", "x"), o("o3", "−"), n("dd5", "5"), m("pd", ")")], denP: DEN_P2,
    ln: "4 x más 1, menos paréntesis x menos 5", ld: "x más 3",
    porque: "Ahora hay que quitar el paréntesis rosa.",
    pregunta: "fr5-q2" },
  { titulo: "El menos reparte",
    numP: [n("a", "4x", { hacia: "r1" }), o("o1", "+", { hacia: "r2" }), n("b", "1", { hacia: "r2" }), m("m", "−", { hacia: "r1" }), n("c", "x", { hacia: "r1" }), m("o3b", "+", { desde: "m", hacia: "r2" }), n("dd5", "5", { hacia: "r2" })], denP: DEN_P2,
    ln: "4 x más 1 menos x más 5", ld: "x más 3",
    porque: "−(x − 5) = −x + 5: el menos cambia el signo de la x y el del 5." },
  { titulo: "Juntar semejantes",
    numP: [n("r1", "3x", { desde: "a" }), o("o4", "+"), n("r2", "6", { desde: "b" })], denP: DEN_P2,
    ln: "3 x más 6", ld: "x más 3",
    porque: "4x − x = 3x y 1 + 5 = 6. El denominador no se toca." },
  { titulo: "¿Se simplifica?",
    numP: [n("r1", "3"), n("r2", "(x + 2)")], denP: DEN_P2, resto: "\\quad x \\neq -3",
    ln: "3 por paréntesis x más 2", ld: "x más 3",
    porque: "3x + 6 = 3(x + 2) y abajo está (x + 3): no hay factor común. Queda (3x + 6)/(x + 3)." },
];

function P2Ejemplo({ listo }) {
  const [fin, setFin] = useState(false);
  return (
    <>
      <div className="pc-pizarra fr3-ejercicio">
        <span className="pc-rotulo">Ejemplo resuelto · los dos lados a la vez</span>
        <p className="fr3-linea fr3-chica"><M t={`\\dfrac{9}{7} - \\dfrac{6 - 2}{7}`} /></p>
        <p className="fr3-linea"><M t={`${fr("4x + 1", "x + 3")} - ${fr("x - 5", "x + 3")}`} /></p>
        <p className="fr-leyenda-in fr3-ley"><span className="t-lin">numerador</span> · <span className="t-cte">denominador</span> · <span className="t-fac nr-sin-corte">el menos y su paréntesis</span></p>
      </div>
      <Pasos pasos={PASOS_P2} numeros={NUM_P2} onFin={() => { setFin(true); listo(); }} />
      {fin && (
        <AlaVista>
          <p className="pc-porque">Con el mismo denominador, todo pasa <strong>arriba</strong>. Lo único que se cuida: el segundo numerador va entre paréntesis y el menos cambia el signo de <strong>cada</strong> término.</p>
        </AlaVista>
      )}
    </>
  );
}

/* ── P3 · Ejemplo al que le faltan los dos últimos pasos ─────────────────── */
const DEN_P3 = d("dd", "x + 5");
const PASOS_P3 = [
  { titulo: "Lo que piden", tex: `${fr("x^2 + 2x", "x + 5")} - ${fr("x^2 - 3x + 4", "x + 5")}`,
    porque: "El mismo denominador, (x + 5): se opera lo de arriba." },
  { titulo: "Una sola raya",
    numP: [n("a", "x^2"), o("o1", "+"), n("b", "2x"), m("m", "−"), m("pc", "("), n("c", "x^2"), o("o2", "−"), n("e", "3x"), o("o3", "+"), n("f", "4"), m("pd", ")")], denP: DEN_P3,
    ln: "x al cuadrado más 2 x, menos paréntesis x al cuadrado menos 3 x más 4", ld: "x más 5",
    porque: "El segundo numerador va entre paréntesis: el menos rosa lo resta todo." },
];
const FIN_P3 = [
  { rotulo: "Ya con una sola raya", ln: PASOS_P3[1].ln, numP: PASOS_P3[1].numP },
  { rotulo: "El menos reparte", ln: "x al cuadrado más 2 x menos x al cuadrado más 3 x menos 4",
    numP: [n("a", "x^2"), o("o1", "+"), n("b", "2x", { hacia: "r1" }), m("m", "−"), n("c", "x^2"), m("o2b", "+", { desde: "m", hacia: "r1" }), n("e", "3x", { hacia: "r1" }), m("o3b", "−", { desde: "m", hacia: "r2" }), n("f", "4", { hacia: "r2" })] },
  { rotulo: "Juntar semejantes", ln: "5 x menos 4",
    numP: [n("r1", "5x", { desde: "b" }), o("o4", "−"), n("r2", "4", { desde: "f" })] },
];
const REV_P3 = {
  bien: { num: "5x-4", den: "x+5" },
  tipicos: [
    { num: "-x+4", den: "x+5", texto: "El menos cambió solo el x². También cambia los otros: −(x² − 3x + 4) = −x² + 3x − 4." },
    { num: "5x+4", den: "x+5", texto: "El +4 también cambia de signo: el menos lo vuelve −4." },
    { num: "-x-4", den: "x+5", texto: "El −3x cambia de signo: el menos lo vuelve +3x, y 2x + 3x = 5x." },
    { num: "2x^2+5x-4", den: "x+5", texto: "El x² de la segunda también cambia de signo: x² − x² = 0." },
  ],
  mensajes: { bien: "Eso: el menos cambia los tres signos y el x² se va. Queda (5x − 4)/(x + 5)." },
};
function P3Falta({ listo }) {
  const [listoPasos, setListoPasos] = useState(false);
  const [bien, setBien] = useState(false);
  const [fin, setFin] = useState(false);
  const final = useRef(null);
  useEffect(() => {
    if (!bien) return undefined;
    const t = setTimeout(() => final.current?.scrollIntoView({ block: "start", behavior: suave() ? "smooth" : "auto" }), suave() ? 1400 : 30);
    return () => clearTimeout(t);
  }, [bien]);
  return (
    <>
      <div className="pc-pizarra fr3-ejercicio">
        <span className="pc-rotulo">Ejemplo · te faltan dos pasos</span>
        <p className="fr3-linea"><M t={`${fr("x^2 + 2x", "x + 5")} - ${fr("x^2 - 3x + 4", "x + 5")}`} /></p>
      </div>
      {!listoPasos && <div className="fr5-larga"><Pasos pasos={PASOS_P3} onFin={() => setListoPasos(true)} /></div>}
      {listoPasos && (
        <>
          <div className="pc-pizarra fr5-larga" ref={final} style={{ scrollMarginTop: 12 }}>
            <MenosQueReparte fases={FIN_P3} denP={DEN_P3} ld="x más 5" paso={2000} activo={bien} alFin={() => setFin(true)} />
          </div>
          <AlaVista>
            <EntradaFraccion q={Q("fr5-q3")} idBase="fr5-p3" revisar={(v) => revisarFraccion(v, REV_P3)} onBien={() => setBien(true)} />
          </AlaVista>
        </>
      )}
      {fin && (
        <AlaVistaTras ms={1000}>
          <p className="pc-porque">{pegar("5x − 4 y x + 5 no tienen factor común: queda así, con x ≠ −5.")}</p>
          <FinTras ms={1200} listo={listo} />
        </AlaVistaTras>
      )}
    </>
  );
}

/* ── P4 · Tú solo (y al final se simplifica) ─────────────────────────────── */
const REV_P4 = {
  bien: { num: "1", den: "x-2" },
  tipicos: [
    { num: "x+8", den: "x^2-4", texto: "El menos cambió solo el 2x. También cambia el 3: −(2x + 3) = −2x − 3." },
    { num: "5x+8", den: "x^2-4", texto: "Es una resta: el segundo numerador se resta, −(2x + 3) = −2x − 3." },
    { num: "1", den: "x+2", texto: "x² − 4 = (x − 2)(x + 2): se va (x + 2) y abajo queda (x − 2)." },
  ],
  mensajes: {
    bien: "Eso: arriba queda x + 2, abajo (x − 2)(x + 2), y (x + 2) se cancela. Queda 1/(x − 2).",
    casi: "Da lo mismo, pero se puede simplificar: factoriza x² − 4 y mira qué factor está arriba y abajo.",
  },
};
function P4Solo({ listo }) {
  const [bien, setBien] = useState(false);
  return (
    <>
      <div className="pc-pizarra fr3-ejercicio">
        <span className="pc-rotulo">Tú solo · resta y simplifica</span>
        <p className="fr3-linea"><M t={`${fr("3x + 5", "x^2 - 4")} - ${fr("2x + 3", "x^2 - 4")}`} /></p>
      </div>
      <EntradaFraccion q={Q("fr5-q4")} idBase="fr5-p4" revisar={(v) => revisarFraccion(v, REV_P4)} onBien={() => { setBien(true); listo(); }} />
      {bien && (
        <AlaVista>
          <div className="pc-pizarra fr3-lado">
            <span className="pc-rotulo">El menos reparte y luego se factoriza</span>
            <p className="fr3-linea fr3-chica"><M t={`\\dfrac{${num("3x + 5 - 2x - 3")}}{${den("x^2 - 4")}} = ${fr("x + 2", "x^2 - 4")}`} /></p>
            <p className="fr3-linea fr3-chica"><M t={`= \\dfrac{${tac("(x + 2)")}}{${den("(x - 2)")}${tac("(x + 2)")}} = ${fr("1", "x - 2")}`} /></p>
            <p className="fr-dominio fr3-chica"><M t="x \neq 2,\ -2" /></p>
          </div>
          <Ficha titulo="Sumar y restar con igual denominador" boton="Ver la ficha: igual denominador"
            definicion={<>Si dos expresiones racionales tienen el <strong>mismo denominador</strong>, se suman o se restan los numeradores y el denominador se queda:
              <span className="nr-sin-corte po6-def-f"><M t={`\\dfrac{A}{C} + \\dfrac{B}{C} = \\dfrac{A + B}{C}`} /></span>
              <span className="nr-sin-corte po6-def-f"><M t={`\\dfrac{A}{C} - \\dfrac{B}{C} = \\dfrac{A - B}{C}`} /></span>
              Al restar, B va <strong>entre paréntesis</strong>: el menos cambia el signo de cada término. Después se simplifica si se puede.</>}
            ejemplos={[
              { tex: "\\dfrac{x}{x+1} + \\dfrac{3}{x+1} = \\dfrac{x+3}{x+1}", nota: "El denominador no se suma. x ≠ −1." },
              { tex: "\\dfrac{2x}{x-4} - \\dfrac{x+4}{x-4} = 1", nota: "−(x + 4) = −x − 4: arriba queda x − 4, igual que abajo. x ≠ 4." },
            ]}
            contraejemplos={[
              { tex: "\\dfrac{5x}{x+2} - \\dfrac{x-3}{x+2} \\neq \\dfrac{4x-3}{x+2}", nota: "El −3 cambia de signo: es (4x + 3)/(x + 2)." },
              { tex: "\\dfrac{x}{3} + \\dfrac{1}{3} \\neq \\dfrac{x+1}{6}", nota: "El denominador no se suma: es (x + 1)/3." },
            ]} />
        </AlaVista>
      )}
    </>
  );
}

export const R5 = {
  id: "pc-fr-a05-mismo-denominador",
  etiqueta: "precalculo/suma-mismo-denominador",
  titulo: "Sumar y restar con igual denominador",
  pantallas: [
    { C: P1Igual, titulo: "¿Quién restó bien?" },
    { C: P2Ejemplo, titulo: "Con números y con polinomios" },
    { C: P3Falta, titulo: "Te faltan dos pasos" },
    { C: P4Solo, titulo: "Ahora restas tú" },
  ],
};

export default function R5MismoDenominador(props) {
  return <Aprender rotulo="Fracciones algebraicas · R5" titulo={R5.titulo} etiqueta={R5.etiqueta} pantallas={R5.pantallas} {...props} />;
}
