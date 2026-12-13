import { useEffect, useRef, useState } from "react";
import Aprender from "../comun/Aprender.jsx";
import PasoAPaso from "../comun/PasoAPaso.jsx";
import Expresion from "../comun/Expresion.jsx";
import { EntradaMate, Enunciado, Ficha, M, Q, Stepper } from "../comun/piezas.jsx";
import { AlaVista } from "../numeros-reales/N4Jerarquia.jsx";
import { PrediccionAVista } from "../expresiones-algebraicas/A8Cero.jsx";
import { AlaVistaTras } from "./P2MonomioPolinomio.jsx";
import "../numeros-reales/numeros-reales.css";
import "../expresiones-algebraicas/expresiones-algebraicas.css";
import "./polinomios.css";

/*
 * P5 · Suma por diferencia   concepto: precalculo/suma-por-diferencia   id: pc-po-a05-suma-por-diferencia
 * Plan: temas/precalculo/polinomios/plan.md (P5). Subtema: productos-notables (sesión 12 del sílabo).
 * Bases: P3 (polinomio por polinomio). Puente directo a diferencia de cuadrados (F4 del piloto, que hace
 *   el camino al revés: del cuadrado con esquina al rectángulo).
 * Idea: (a + b)(a − b) = a² − b². Los dos productos cruzados (−ab y +ab) se cancelan: no hay término del
 *   medio, y el último es negativo porque es b por su opuesto.
 * Lo que confunde (plan, E-P5): (a + b)(a − b) = a² + b², o con término en ab (confundirlo con el cuadrado).
 * Formato (plan): SIMULADOR DE RECORTE: el rectángulo (x + b) × (x − b) se corta y se recoloca como x²
 *   menos la esquina b² (fiel: mover un pedazo no cambia el área).
 *   P1 predice y revela (problema antes): la pancarta de Teo de x + 4 por x − 4 (rejilla 2×2: x² − 16,
 *      x² + 16, x² + 8x − 16, x² + 8x + 16). Revelación a escala (x = 12): se corta la tira de 4 de ancho,
 *      GIRA y se coloca abajo: queda el cuadrado x² al que le falta la esquina 4 · 4.
 *   P2 simulador: el mismo recorte con b de 1 a 5 (tarea: dos valores); la expresión muestra −bx + bx que
 *      se cancelan. Luego (x + 9)(x − 9), fuera del simulador: ¿cuánto mide el hueco? (81, 18, 9, 0).
 *   P3 ejemplo completo: (5x + 3)(5x − 3) = 25x² − 9; autoexplicación del signo del último término.
 *   P4 falta el último paso: (x² + 6)(x² − 6) → el estudiante escribe x⁴ − 36 (a = x²: el molde con
 *      cualquier término).
 *   P5 tú solo: (6x − 1)(6x + 1) = 36x² − 1 (la resta primero; revisor nombra E-P5, E-P1, el signo)
 *      + ficha (puente a «diferencia de cuadrados»).
 * Colores (plan §6): x² violeta, los productos cruzados cian, b² ámbar (los de P4 y de todo el tema).
 * Mascota: ninguna (plan §6: en productos notables, las áreas y la tabla).
 * Números distintos de los Hacer de Gen (h04–h06: (x ± 3), (a ± 5), (3x ± 2), (x ± 5)), de F4 del piloto
 *   (x² − 9, 4x² − 25) y de P4.
 * Respaldo: problema antes de la explicación (Kapur, 2008); prueba visual por recorte y recolocación, que
 *   conserva el área (Nelsen, Proofs without words, 1993) con mismo color por término (Ainsworth, 2006;
 *   Mayer, 2009); simulador con tarea concreta (de Jong y van Joolingen, 1998); ejemplos que se retiran
 *   (Renkl y Atkinson, 2003); autoexplicación con menú (Aleven y Koedinger, 2002); movimiento continuo
 *   (regla 7, criterio).
 * Fidelidad: Stewart, Redlin y Watson, Precálculo 6.ª ed., §1.3, fórmulas de productos especiales
 *   ((A + B)(A − B) = A² − B²); sílabo FIGO201I, sesión 12. El dibujo pide x > b (son longitudes): por eso
 *   x = 12 en el dibujo, lo dice el rótulo, y la pantalla aclara que multiplicando vale para todo x.
 */

const suave = () => window.matchMedia?.("(prefers-reduced-motion: no-preference)").matches;
const lin = (s) => `\\htmlClass{t-lin}{${s}}`;
const cte = (s) => `\\htmlClass{t-cte}{${s}}`;
const cuad = (s) => `\\htmlClass{t-cuad}{${s}}`;
const bajar = (ref, bloque = "end") => ref.current?.scrollIntoView({ block: bloque, behavior: suave() ? "smooth" : "auto" });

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
 * El rectángulo de (x + b) por (x − b), a escala (x fijo para el dibujo, u px por unidad; el ancho se
 * calcula con bMax para que cambiar b no cambie la escala).
 * fase 0: contorno · 1: se pinta: la parte de x de ancho (violeta) y la tira de b de ancho (cian) ·
 * 2: la tira se CORTA (se separa a la derecha) · 3: la tira GIRA 90° y baja a ponerse bajo la parte
 * violeta: queda un cuadrado de lado x al que le falta una esquina · 4: la esquina que falta se marca
 * ámbar: b · b. El giro es una transformación CSS sobre la tira (transform-box: fill-box, origen en su
 * esquina de arriba a la izquierda): girar 90° y trasladar (−b, x − b) la deja justo abajo. Mover un
 * pedazo no cambia el área: por eso el dibujo es fiel.
 * Exportado: sirve para «diferencia de cuadrados» (F4, al revés) y para la ficha de P7.
 */
export function RectanguloRecorte({ x, b, bMax = b, fase = 4, ancho = 230, titulo }) {
  const padX = 60, pad = 26;
  const u = ancho / (x + bMax);
  const X = x * u, B = b * u, A = X - B;
  const W = padX + (x + bMax) * u + 18, H = pad + X + 8;
  const gap = 12;
  const tira = fase >= 3 ? `translate(${-B}px, ${A}px) rotate(90deg)` : fase >= 2 ? `translateX(${gap}px)` : "none";
  return (
    <svg className="ea9-cuadrado po5-svg" viewBox={`0 0 ${W} ${H}`} style={{ maxWidth: W }} role="img" aria-label={titulo}>
      <g transform={`translate(${padX} ${pad})`}>
        {fase < 1 && <rect className="ea9-contorno" x="0" y="0" width={X + B} height={A} />}
        {fase >= 1 && <g className={`ea9-zona t-cuad ${fase === 1 ? "ea9-pinta" : ""}`}><rect x="0" y="0" width={X} height={A} rx="3" /></g>}
        {fase >= 1 && (
          <g className={`ea9-zona t-lin po5-tira ${fase === 1 ? "ea9-pinta" : ""}`} style={{ transform: tira }}>
            <rect x={X} y="0" width={B} height={A} rx="3" />
          </g>
        )}
        {/* La esquina que falta: punteada al llegar la tira, ámbar al final. */}
        {fase >= 3 && <rect className={`po5-hueco ${fase >= 4 ? "po5-hueco-lleno" : ""}`} x={A} y={A} width={B} height={B} rx="3" />}
        {/* Si la esquina es muy chica (b = 1), el número va afuera, a su derecha (verificador, 1.ª ronda). */}
        {fase >= 4 && (B < 24
          ? <text className="po5-txt t-cte" x={X + 6} y={A + B / 2} textAnchor="start" dominantBaseline="central">{b * b}</text>
          : <text className="po5-txt t-cte" x={A + B / 2} y={A + B / 2} textAnchor="middle" dominantBaseline="central">{b * b}</text>)}
        <g className="ea9-lados" aria-hidden="true">
          {/* arriba: x sobre la parte violeta y b sobre la tira (mientras la tira está arriba) */}
          <text className="t-cuad" x={X / 2} y={-9} textAnchor="middle">x</text>
          {fase < 3 && <text className="t-lin" x={X + B / 2 + (fase >= 2 ? gap : 0)} y={-9} textAnchor="middle">{b}</text>}
          {/* izquierda: x − b de alto; al bajar la tira, abajo aparece su ancho b */}
          <text className="t-cuad po5-lado" x={-8} y={A / 2} textAnchor="end" dominantBaseline="central">{`x − ${b}`}</text>
          {fase >= 3 && <text className="t-cte po5-lado" x={-8} y={A + B / 2} textAnchor="end" dominantBaseline="central">{b}</text>}
        </g>
      </g>
    </svg>
  );
}

/* La expresión que acompaña al recorte, con el mismo color por término. */
const xb = (b) => (b === 1 ? "x" : `${b}x`);
function partesRecorte(b, fase) {
  const bin = (k, sig) => [{ k: `${k}a`, tex: "(x" }, { k: `${k}o`, op: sig }, { k: `${k}b`, tex: `${cte(b)})` }];
  if (fase <= 1) return [...bin("p", "+"), ...bin("q", "-")];
  if (fase === 2) return [{ k: "v", tex: `${cuad("x")}(x` }, { k: "vo", op: "-" }, { k: "vb", tex: `${b})` }, { k: "o", op: "+" }, { k: "t", tex: `${lin(b)}(x` }, { k: "to", op: "-" }, { k: "tb", tex: `${b})` }];
  if (fase === 3) return [{ k: "x2", tex: cuad("x^2"), desde: "v" }, { k: "o1", op: "-" }, { k: "m1", tex: lin(xb(b)) }, { k: "o2", op: "+" }, { k: "m2", tex: lin(xb(b)), desde: "t" }, { k: "o3", op: "-" }, { k: "bb", tex: cte(b * b), desde: "tb" }];
  return [{ k: "x2", tex: cuad("x^2") }, { k: "o3", op: "-" }, { k: "bb", tex: cte(b * b) }];
}
const ROTULO = ["Dibujado con x = 12", "Dos partes: x de ancho y la tira", "Se corta la tira", "La tira gira y baja", "Lo que falta: la esquina"];
const FRASE = [
  "",
  "",
  "Mover un pedazo no cambia el área.",
  "Queda un cuadrado de lado x, con una esquina vacía.",
  "",
];

/* ── P1 · La pancarta de Teo (predice y revela, problema antes) ─────────── */
function P1Pancarta({ listo }) {
  const q = Q("po5-q1");
  const [op, setOp] = useState(null);
  const [corre, setCorre] = useState(false);
  const pizarra = useRef(null);
  const fase = useFases(4, corre, 2000);
  useEffect(() => {
    if (!op) return undefined;
    const t1 = setTimeout(() => bajar(pizarra), suave() ? 1500 : 30);
    const t2 = setTimeout(() => setCorre(true), suave() ? 2200 : 60);
    return () => { clearTimeout(t1); clearTimeout(t2); };
  }, [op]);
  /* Cada frase nueva aparece bajo el dibujo: se trae a la vista (lección de P4). */
  useEffect(() => {
    if (fase < 2) return undefined;
    const t = setTimeout(() => bajar(pizarra), 150);
    return () => clearTimeout(t);
  }, [fase]);
  const fin = fase >= 4;
  useEffect(() => { if (fin) { const tt = setTimeout(listo, 1800); return () => clearTimeout(tt); } return undefined; }, [fin]); // eslint-disable-line react-hooks/exhaustive-deps
  return (
    <>
      <p className="pc-globo po4-globo">Aún no lo vimos: predice.</p>
      <Enunciado q={q} datos={false} />
      <PrediccionAVista q={q} tex={["x^2 - 16", "x^2 + 16", "x^2 + 8x - 16", "x^2 + 8x + 16"].map((s) => s.replace("x^2", cuad("x^2")))} onElegir={(o) => setOp((e) => e || o)} />
      <div className="pc-pizarra po2-pizarra" ref={pizarra} style={{ scrollMarginBottom: 96 }} aria-live="polite">
        <span className="pc-rotulo">{ROTULO[fase]}</span>
        <div className="po2-reparto">
          <RectanguloRecorte x={12} b={4} fase={fase}
            titulo={fin ? "La tira de 4 de ancho se cortó, giró y bajó: queda un cuadrado de lado x sin la esquina de 4 por 4" : "Rectángulo de x + 4 de ancho y x − 4 de alto, dibujado con x = 12"} />
          <div className="po2-expr" aria-hidden="true"><Expresion partes={partesRecorte(4, fase)} lectura="" sinCorte /></div>
          {FRASE[fase] && <p className="po2-cuenta">{FRASE[fase]}</p>}
        </div>
      </div>
      {fin && (
        <AlaVistaTras ms={900}>
          <p className="pc-porque">La tira <M t={lin("-4x")} /> y la tira <M t={lin("+4x")} /> se compensan. Solo falta la esquina de <strong>4 · 4</strong>: <span className="nr-sin-corte"><M t={`(x + 4)(x - 4) = ${cuad("x^2")} - ${cte("16")}`} /></span></p>
        </AlaVistaTras>
      )}
    </>
  );
}

/* ── P2 · Simulador de recorte con b de 1 a 5 ─────────────────────────── */
function Recorte({ b, corre, onFin }) {
  const fase = useFases(4, corre, 1500);
  useEffect(() => { if (fase === 4) onFin(b); }, [fase]); // eslint-disable-line react-hooks/exhaustive-deps
  return (
    <>
      <span className="pc-rotulo">{ROTULO[fase]}</span>
      <RectanguloRecorte x={12} b={b} bMax={5} fase={fase}
        titulo={`Rectángulo de x + ${b} por x − ${b}${fase >= 4 ? `: tras cortar y girar la tira queda x² sin la esquina de ${b * b}` : ""}`} />
      <div className="po2-expr" aria-hidden="true"><Expresion partes={partesRecorte(b, fase)} lectura="" sinCorte /></div>
      {fase >= 4
        ? <p className="po2-cuenta"><span className="nr-sin-corte">−{xb(b)} y +{xb(b)}</span> se cancelan. La esquina: <span className="nr-sin-corte">{b} · {b} = {b * b}.</span></p>
        : <p className="po2-cuenta po5-reserva" aria-hidden="true">&nbsp;</p>}
    </>
  );
}
function P2Simulador({ listo }) {
  const [b, setB] = useState(2);
  const [corre, setCorre] = useState(false);
  const [vistos, setVistos] = useState(() => new Set());
  const [pregunta, setPregunta] = useState(false);
  const [bien, setBien] = useState(false);
  const preg = useRef(null);
  const controles = useRef(null);
  const listos = vistos.size >= 2;
  /* Al terminar un recorte se baja hasta los controles: la cuenta y «Números probados» quedan a la vista
     sobre la barra fija (verificador, 1.ª ronda, 375 px). */
  function fin(n) { setVistos((s) => new Set(s).add(n)); setTimeout(() => bajar(controles), 200); }
  function cambiar(v) { setB(v); setCorre(false); }
  useEffect(() => { if (listos && !pregunta) { const t = setTimeout(() => setPregunta(true), suave() ? 1800 : 40); return () => clearTimeout(t); } return undefined; }, [listos, pregunta]);
  useEffect(() => { if (pregunta) { const t = setTimeout(() => bajar(preg, "start"), 120); return () => clearTimeout(t); } return undefined; }, [pregunta]);
  useEffect(() => { if (bien) { const t = setTimeout(listo, suave() ? 1400 : 40); return () => clearTimeout(t); } return undefined; }, [bien]); // eslint-disable-line react-hooks/exhaustive-deps
  return (
    <>
      <p className="pc-texto">Elige el número del binomio y toca «Cortar y girar». Mira qué queda.</p>
      <div className="pc-pizarra po2-pizarra po5-pizarra" aria-live="polite">
        <Recorte key={`${b}-${corre}`} b={b} corre={corre} onFin={fin} />
        <button type="button" className="pc-boton po3-juntar" disabled={corre} onClick={() => setCorre(true)}>Cortar y girar</button>
      </div>
      <div className="po2-controles" ref={controles} style={{ scrollMarginBottom: 96 }}>
        <Stepper nombre="número del binomio" etiqueta={<><M t={`(x + ${b})(x - ${b})`} /></>} valor={b} min={1} max={5} onCambio={cambiar} />
        <small className="po2-vistos">Números probados: {vistos.size} de 2.</small>
      </div>
      {pregunta && (
        <div ref={preg} style={{ scrollMarginTop: 12, scrollMarginBottom: 96 }}>
          <Enunciado q={Q("po5-q2")} datos={false} />
          <PrediccionAVista q={Q("po5-q2")} tex={Q("po5-q2").opciones.map((x) => cte(x.texto))} onElegir={(o) => { if (o.bien) setBien(true); }} />
        </div>
      )}
    </>
  );
}

/* ── P3 · Ejemplo completo: (5x + 3)(5x − 3) ──────────────────────────── */
const PASOS_P3 = [
  { lectura: "5 x más 3, por, 5 x menos 3",
    partes: [{ k: "a", tex: `(${lin("5x")}` }, { k: "o", op: "+" }, { k: "b", tex: `${cte("3")})` }, { k: "c", tex: `(${lin("5x")}` }, { k: "o2", op: "-" }, { k: "d", tex: `${cte("3")})` }],
    porque: "Los mismos dos términos, 5x y 3: una vez con suma y otra con resta." },
  { lectura: "5 x al cuadrado, menos 15 x, más 15 x, menos 9",
    partes: [{ k: "a2", tex: `(${lin("5x")})^2`, desde: "a" }, { k: "o1", op: "-" }, { k: "m1", tex: lin("15x") }, { k: "o2", op: "+" }, { k: "m2", tex: lin("15x") }, { k: "o3", op: "-" }, { k: "b2", tex: cte("9"), desde: "d" }],
    porque: "Cada término por cada término, como en la tabla de P3. Las casillas de en medio: 5x · (−3) y 3 · 5x." },
  { lectura: "25 x al cuadrado menos 9",
    partes: [{ k: "r1", tex: cuad("25x^2"), desde: "a2" }, { k: "o3", op: "-" }, { k: "r3", tex: cte("9"), desde: "b2" }],
    pregunta: Q("po5-q3"),
    porque: "Las casillas de en medio suman cero. Quedan dos términos." },
];
function P3Ejemplo({ listo }) {
  const [fin, setFin] = useState(false);
  return (
    <div className="nr-n9-pasos po1-pasos">
      <p className="pc-contexto">Ejemplo resuelto con el molde.</p>
      <p className="ea-linea po4-molde"><M t={`(a + b)(a - b) = ${cuad("a^2")} - ${cte("b^2")}`} /></p>
      <PasoAPaso pasos={PASOS_P3} onFin={() => { setFin(true); listo(); }} />
      {fin && (
        <AlaVista>
          <p className="pc-porque">Dos términos, siempre: el primero al cuadrado, menos el segundo al cuadrado. Sin término del medio.</p>
        </AlaVista>
      )}
    </div>
  );
}

/* ── P4 · Falta el último paso: (x² + 6)(x² − 6) ──────────────────────── */
const TECLAS_POLI = [
  { v: "x", l: "x" }, { v: "^", l: "^" }, { v: "+", l: "+" }, { v: "−", l: "−" }, { v: "⌫", l: "⌫", a: "Borrar" },
];
const SIN_JUNTAR = "x\\^2.*x\\^2|x\\^4.*x\\^4|x(?!\\^).*x(?!\\^)|\\(|\\*";
const MSJ_SIN_JUNTAR = "Es el mismo polinomio, pero aún queda algo por operar o por juntar. Deja dos términos, sin paréntesis.";
const P4_RES = {
  respuesta: "x^4-36", pideFactorizada: false, sinOperar: SIN_JUNTAR, mensajeSinOperar: MSJ_SIN_JUNTAR,
  alAcertar: "Eso: (x²)² = x⁴, los del medio se cancelan y 6 · (−6) = −36.",
  errores: [
    { expresion: "x^4+36", codigo: "E-P5", mensaje: "El último es 6 · (−6): un número por su opuesto da negativo, −36." },
    { expresion: "x^2-36", codigo: "E-P1", mensaje: "(x²)² es x² · x²: los exponentes se suman, x⁴." },
    { expresion: "x^4-12x^2-36", codigo: "E-P5m", mensaje: "−6x² y +6x² no se suman: se cancelan. No queda término del medio." },
    { expresion: "x^4-12", codigo: "E-P5c", mensaje: "6 · 6 es 36, no 6 · 2." },
  ],
};
const PASOS_P4 = [
  { lectura: "x al cuadrado más 6, por, x al cuadrado menos 6",
    partes: [{ k: "a", tex: `(${cuad("x^2")}` }, { k: "o", op: "+" }, { k: "b", tex: `${cte("6")})` }, { k: "c", tex: `(${cuad("x^2")}` }, { k: "o2", op: "-" }, { k: "d", tex: `${cte("6")})` }],
    porque: "Ahora el primer término es x². El molde sirve igual: a = x² y b = 6." },
  { lectura: "x al cuadrado, al cuadrado, menos 6 x al cuadrado, más 6 x al cuadrado, menos 36",
    partes: [{ k: "a2", tex: `(${cuad("x^2")})^2`, desde: "a" }, { k: "o1", op: "-" }, { k: "m1", tex: lin("6x^2") }, { k: "o2", op: "+" }, { k: "m2", tex: lin("6x^2") }, { k: "o3", op: "-" }, { k: "b2", tex: cte("36"), desde: "d" }],
    porque: "Cada término por cada término. El último paso te toca." },
  { lectura: "x a la cuarta menos 36",
    partes: [{ k: "r1", tex: cuad("x^4"), desde: "a2" }, { k: "o3", op: "-" }, { k: "r3", tex: cte("36"), desde: "b2" }],
    hueco: { q: Q("po5-q4"), teclas: TECLAS_POLI, placeholder: "Exponente: ^", ejercicio: P4_RES },
    porque: "Lo que queda tras operar y juntar." },
];
function P4UnPaso({ listo }) {
  return (
    <div className="nr-n9-pasos po1-pasos">
      <p className="pc-contexto">Ejemplo resuelto con un paso que te toca a ti.</p>
      <p className="ea-linea po4-molde"><M t={`(a + b)(a - b) = ${cuad("a^2")} - ${cte("b^2")}`} /></p>
      <PasoAPaso pasos={PASOS_P4} onFin={listo} />
    </div>
  );
}

/* ── P5 · Tú solo: (6x − 1)(6x + 1) + la ficha ────────────────────────── */
const P5_RES = {
  respuesta: "36x^2-1", pideFactorizada: false, sinOperar: SIN_JUNTAR, mensajeSinOperar: MSJ_SIN_JUNTAR,
  alAcertar: "Eso: (6x)² = 36x², −6x y +6x se cancelan, y (−1) · 1 = −1. El orden de los factores no importa.",
  errores: [
    { expresion: "36x^2+1", codigo: "E-P5", mensaje: "El último es (−1) · 1: un número por su opuesto da negativo, −1." },
    { expresion: "6x^2-1", codigo: "E-P1", mensaje: "(6x)² es 6x · 6x: el 6 también se eleva, 36x²." },
    { expresion: "36x^2-12x+1", codigo: "E-P5m", mensaje: "Ese sería (6x − 1)². Aquí un binomio suma y el otro resta: −6x y +6x se cancelan." },
    { expresion: "36x^2-12x-1", codigo: "E-P5m", mensaje: "−6x y +6x no se suman: se cancelan. No queda término del medio." },
    { expresion: "1-36x^2", codigo: "E-P5o", mensaje: "Se resta al revés: el primer término al cuadrado menos el segundo al cuadrado, 36x² − 1." },
  ],
};
function P5Solo({ listo }) {
  const [bien, setBien] = useState(false);
  return (
    <>
      <div className="pc-pizarra ea6-pizarra">
        <span className="pc-rotulo">Tú solo · suma por diferencia</span>
        <p className="ea-linea ea-grande"><M t={`(${lin("6x")} - ${cte("1")})(${lin("6x")} + ${cte("1")})`} /></p>
      </div>
      <EntradaMate q={Q("po5-q5")} datos={false} etiqueta="Sin paréntesis" placeholder="Exponente: ^" teclas={TECLAS_POLI} ejercicio={P5_RES} onBien={() => { setBien(true); listo(); }} />
      {bien && (
        <AlaVista>
          <Ficha titulo="Suma por diferencia" boton="Ver la ficha: suma por diferencia"
            definicion={<>Es un producto notable: <span className="nr-sin-corte"><M t="(a + b)(a - b) = a^2 - b^2" />.</span> Los <strong>dos productos cruzados</strong> se cancelan y queda la <strong>diferencia de cuadrados</strong>. Leído al revés, es la factorización por diferencia de cuadrados.</>}
            ejemplos={[
              { tex: "(x + 8)(x - 8) = x^2 - 64", nota: "8 · 8 = 64." },
              { tex: "(7 - x)(7 + x) = 49 - x^2", nota: "El primero es 7." },
              { tex: "(x^3 + 2)(x^3 - 2) = x^6 - 4", nota: "(x³)² = x⁶." },
            ]}
            contraejemplos={[
              { tex: "(x + 8)(x - 8)", nota: "No da x² + 64: el último es negativo." },
              { tex: "(x + 8)(x + 8)", nota: "Los dos suman: es un cuadrado, x² + 16x + 64." },
              { tex: "(2x + 1)(2x - 1)", nota: "No da 2x² − 1: el 2 también se eleva." },
            ]} />
        </AlaVista>
      )}
    </>
  );
}

export const P5 = {
  id: "pc-po-a05-suma-por-diferencia",
  etiqueta: "precalculo/suma-por-diferencia",
  titulo: "Suma por diferencia",
  pantallas: [
    { C: P1Pancarta, titulo: "La pancarta de Teo" },
    { C: P2Simulador, titulo: "Corta y gira la tira" },
    { C: P3Ejemplo, titulo: "El molde, paso a paso" },
    { C: P4UnPaso, titulo: "El último paso te toca" },
    { C: P5Solo, titulo: "Ahora lo multiplicas tú" },
  ],
};

export default function P5SumaPorDiferencia(props) {
  return <Aprender rotulo="Operaciones con polinomios · P5" titulo={P5.titulo} etiqueta={P5.etiqueta} pantallas={P5.pantallas} {...props} />;
}
