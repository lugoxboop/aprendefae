import { useEffect, useRef, useState } from "react";
import Aprender from "../comun/Aprender.jsx";
import PasoAPaso from "../comun/PasoAPaso.jsx";
import Expresion from "../comun/Expresion.jsx";
import Mascota from "../../components/Mascota.jsx";
import { Baldosas, LeyendaBaldosas } from "../comun/escenas.jsx";
import { Autoexplicacion, EntradaMate, Enunciado, Ficha, M, Q, Stepper } from "../comun/piezas.jsx";
import { AlaVista } from "../numeros-reales/N4Jerarquia.jsx";
import { PrediccionAVista } from "../expresiones-algebraicas/A8Cero.jsx";
import "../numeros-reales/numeros-reales.css";
import "../expresiones-algebraicas/expresiones-algebraicas.css";
import "./polinomios.css";

/*
 * P2 · Monomio por polinomio   concepto: precalculo/monomio-por-polinomio   id: pc-po-a02-monomio-por-polinomio
 * Plan: temas/precalculo/polinomios/plan.md (P2). Subtema: multiplicacion (sesiones 10 y 11 del sílabo).
 * Bases: P1 (producto de monomios) y T1 N14 (propiedad distributiva; en el piloto, B3).
 * Idea: el monomio multiplica a CADA término del polinomio (distributiva), y cada producto es un producto
 *   de monomios como en P1.
 * Lo que confunde (plan, E-P2): 2x(x + 3) = 2x² + 3 (el monomio solo llega al primer término).
 * Formato (plan): SIMULADOR del rectángulo partido (reutiliza las Baldosas de B3 del piloto, que aquí
 *   tienen de alto un monomio ax en vez de un número).
 *   P1 concreto (problema antes): el escenario mide 2x de fondo por x + 4 de frente; predice el área
 *      (2x² + 4, 2x² + 4x, 2x² + 8x, 2x² + 8: dos números por dos formas, frío 1.ª ronda). El 2x rosa VIAJA a cada término y el rectángulo se llena:
 *      primero los 2 cuadrados x² (2x · x), luego las 8 tiras x (2x · 4).
 *   P2 simulador: alto ax (a = 1…3) y frente x + b (b = 1…4); «Repartir» llena el rectángulo por partes.
 *      Tras dos repartos, autoexplicación con un caso fuera del simulador: 3x · 5 = 15x.
 *   P3 ejemplo completo con signos (sin áreas, y se dice por qué): (−3x²)(2x² − 5x + 1) = −6x⁴ + 15x³ − 3x²,
 *      con autoexplicación del signo de (−3x²)(−5x).
 *   P4 falta el último paso: 4x(x² − 3x + 5) → el estudiante escribe 4x³ − 12x² + 20x.
 *   P5 tú solo: −2x(3x² + x − 4) = −6x³ − 2x² + 8x escrito (revisor nombra E-P2, signos) + ficha.
 * Colores (plan §6): lo que reparte (el monomio) rosa, x² violeta, término con x cian, constante ámbar;
 *   las mismas baldosas que el piloto (x² violeta, x cian, 1 ámbar). Máximo 4 colores por pantalla.
 * Mascota: Teo organiza el evento (P1, la historia común con los Hacer de Gen). En P2–P5, sin mascota.
 * Números distintos de los Hacer de Gen (h01: 2x(x + 3), 3x(x² + 2x + 4), −4x(x² − 2x + 1)).
 * Respaldo: concreto → dibujo → símbolo (Fyfe, McNeil y Borjas, 2014); problema antes de la explicación
 *   (Kapur, 2008); predecir y ver refutada la intuición (Kowalski y Taylor, 2009); ejemplos que se retiran
 *   (Renkl y Atkinson, 2003); autoexplicación con menú (Aleven y Koedinger, 2002); movimiento continuo
 *   (regla 7, criterio).
 * Fidelidad: Stewart, Redlin y Watson, Precálculo 6.ª ed., §1.3 (multiplicación de expresiones algebraicas:
 *   propiedad distributiva); sílabo FIGO201I, sesiones 10 y 11. El área es fiel solo con lados positivos
 *   (plan §1): con signos, la pieza lo dice y pasa a la expresión sola.
 */

const suave = () => window.matchMedia?.("(prefers-reduced-motion: no-preference)").matches;
const fac = (s) => `\\htmlClass{t-fac}{${s}}`;
const lin = (s) => `\\htmlClass{t-lin}{${s}}`;
const cte = (s) => `\\htmlClass{t-cte}{${s}}`;
const cuad = (s) => `\\htmlClass{t-cuad}{${s}}`;
const mx = (a) => (a === 1 ? "x" : `${a}x`);
const unos = (n) => Array.from({ length: n }, () => "1");

/* Avanza fases con pausas; arranca cuando `corre` pasa a true y vuelve a 0 con otra `clave`. */
function useFases(hasta, corre, pausa = 1400, clave = 0) {
  const [estado, setEstado] = useState({ f: 0, clave });
  const fase = estado.clave === clave ? estado.f : 0;
  useEffect(() => {
    if (!corre || fase >= hasta) return undefined;
    const tt = setTimeout(() => setEstado({ f: fase + 1, clave }), fase === 0 ? 300 : suave() ? pausa : 60);
    return () => clearTimeout(tt);
  }, [corre, fase, hasta, pausa, clave]);
  return fase;
}

/*
 * Reparto: el rectángulo de alto ax y frente x + b, junto a su expresión.
 *   0 el rectángulo vacío con sus lados; la expresión ax(x + b)
 *   1 el monomio VIAJA a cada término: ax · x + ax · b
 *   2 ax · x se vuelve ax² y aparecen los a cuadrados x²
 *   3 ax · b se vuelve abx y aparecen las a · b tiras x
 *   4 debajo, la cuenta de piezas
 */
export function Reparto({ a, b, fase, titulo, ancho = 300 }) {
  const partes = fase === 0
    ? [{ k: "m", tex: fac(mx(a)), rol: "fac" }, { k: "p1", op: "(" }, { k: "x", tex: "x", rol: "lin" }, { k: "o", op: "+" }, { k: "b", tex: `${b}`, rol: "cte" }, { k: "p2", op: ")" }]
    : [
      fase >= 2 ? { k: "r1", tex: `${a === 1 ? "" : a}x^2`, rol: "cuad", desde: "x" } : null,
      fase < 2 ? { k: "m1", tex: `${fac(mx(a))}\\cdot`, desde: "m" } : null,
      fase < 2 ? { k: "x", tex: "x", rol: "lin" } : null,
      { k: "o", op: "+" },
      fase >= 3 ? { k: "r2", tex: `${a * b}x`, rol: "lin", desde: "b" } : null,
      fase < 3 ? { k: "m2", tex: `${fac(mx(a))}\\cdot`, desde: "m" } : null,
      fase < 3 ? { k: "b", tex: `${b}`, rol: "cte" } : null,
    ].filter(Boolean);
  const ocultar = fase < 2 ? ["cuad", "lin"] : fase < 3 ? ["lin"] : [];
  return (
    <div className="po2-reparto" role="img" aria-label={titulo}>
      <Baldosas filas={Array.from({ length: a }, () => "x")} cols={["x", ...unos(b)]} rolLadoIzq="fac"
        rotuloArriba={`x + ${b}`} rotuloIzq={mx(a)} ocultar={ocultar} marcar={fase === 2 ? ["cuad"] : fase === 3 ? ["lin"] : []}
        ancho={ancho} titulo={titulo} />
      <div className="po2-expr" aria-hidden="true"><Expresion partes={partes} lectura="" sinCorte /></div>
      {fase >= 4 && (
        <p className="po2-cuenta">
          <span className="t-cuad">{a} {a === 1 ? "cuadrado" : "cuadrados"} x²</span> y <span className="t-lin">{a * b} tiras x</span>
        </p>
      )}
    </div>
  );
}

/* Trae el cierre a la vista cuando la animación ya terminó (lección de P1: el scroll de la pizarra
   cortaba el de AlaVista y el porqué quedaba bajo la barra fija). */
export function AlaVistaTras({ children, ms = 700 }) {
  const ref = useRef(null);
  useEffect(() => {
    const tt = setTimeout(() => ref.current?.scrollIntoView({ block: "end", behavior: suave() ? "smooth" : "auto" }), suave() ? ms : 40);
    return () => clearTimeout(tt);
  }, []); // eslint-disable-line react-hooks/exhaustive-deps
  return <div ref={ref} className="nr-banda nr-cierre" style={{ scrollMarginBottom: 96 }}>{children}</div>;
}

/* ── P1 · El escenario de Teo (concreto, problema antes) ─────────────── */
const ROTULO_P1 = ["El escenario y sus medidas", "El monomio llega a cada término", "Por la x: dos cuadrados", "Por el 4: ocho tiras", "El área del escenario"];
function P1Escenario({ listo }) {
  const q = Q("po2-q1");
  const [op, setOp] = useState(null);
  const [corre, setCorre] = useState(false);
  const pizarra = useRef(null);
  const fase = useFases(4, corre, 1700);
  /* Primero se lee la devolución; luego sube la pizarra y corre el reparto. */
  useEffect(() => {
    if (!op) return undefined;
    const t1 = setTimeout(() => pizarra.current?.scrollIntoView({ block: "end", behavior: suave() ? "smooth" : "auto" }), suave() ? 1500 : 30);
    const t2 = setTimeout(() => setCorre(true), suave() ? 2200 : 60);
    return () => { clearTimeout(t1); clearTimeout(t2); };
  }, [op]);
  const fin = fase >= 4;
  useEffect(() => { if (fin) { const tt = setTimeout(listo, 1800); return () => clearTimeout(tt); } return undefined; }, [fin]); // eslint-disable-line react-hooks/exhaustive-deps
  return (
    <>
      <div className="pc-fila-mascota">
        <Mascota especie="zorro" puestos={["gorra"]} tamano={80} animo="tranquila" titulo="Teo, el zorro que organiza el evento de la oficina" />
        <p className="pc-globo">Aún no lo vimos: predice.</p>
      </div>
      <Enunciado q={q} datos={false} />
      <PrediccionAVista q={q} tex={["2x^2 + 4", "2x^2 + 4x", "2x^2 + 8x", "2x^2 + 8"].map((s) => s.replace("2x^2", cuad("2x^2")))} onElegir={(o) => setOp((e) => e || o)} />
      <div className="pc-pizarra po2-pizarra" ref={pizarra} style={{ scrollMarginBottom: 96 }} aria-live="polite">
        <span className="pc-rotulo">{ROTULO_P1[fase]}</span>
        <Reparto a={2} b={4} fase={fase} ancho={260} titulo={fin ? "El escenario de 2x por x + 4 se llena con 2 cuadrados x² y 8 tiras x: área 2x² + 8x" : "Escenario rectangular de 2x de fondo por x + 4 de frente"} />
      </div>
      {fin && (
        <AlaVistaTras>
          <p className="pc-porque">El 2x multiplica <strong>todo el frente</strong>: a la x y también al 4. Por eso <span className="nr-sin-corte"><M t={`${fac("2x")}(x + 4) = ${cuad("2x^2")} + ${lin("8x")}`} /></span>. Quedarse en 2x² + 4 deja fuera las 8 tiras.</p>
        </AlaVistaTras>
      )}
    </>
  );
}

/* ── P2 · Simulador: el monomio reparte ──────────────────────────────── */
function P2Simulador({ listo }) {
  const [a, setA] = useState(2);
  const [b, setB] = useState(3);
  const [n, setN] = useState(0); /* repartos hechos: cada uno arranca la animación de nuevo */
  const [vistos, setVistos] = useState(() => new Set());
  const [corre, setCorre] = useState(false);
  const fase = useFases(4, corre, 1100, n);
  const pizarra = useRef(null);
  const preg = useRef(null);
  const listos = vistos.size >= 2;
  function cambiar(fn) { setCorre(false); fn(); }
  function repartir() {
    setN((v) => v + 1); setCorre(true);
    setVistos((s) => new Set(s).add(`${a}-${b}`));
    pizarra.current?.scrollIntoView({ block: "nearest", behavior: suave() ? "smooth" : "auto" });
  }
  const fin = corre && fase >= 4;
  const [pregunta, setPregunta] = useState(false);
  useEffect(() => { if (listos && fin && !pregunta) { const t = setTimeout(() => setPregunta(true), suave() ? 1200 : 40); return () => clearTimeout(t); } return undefined; }, [listos, fin, pregunta]);
  useEffect(() => { if (pregunta) { const t = setTimeout(() => preg.current?.scrollIntoView({ block: "start", behavior: suave() ? "smooth" : "auto" }), 120); return () => clearTimeout(t); } return undefined; }, [pregunta]);
  return (
    <>
      <p className="pc-texto">Cambia el alto y el frente. Luego toca <strong>Repartir</strong> y mira adónde llega el monomio rosa. Prueba con dos medidas distintas.</p>
      <div className="pc-pizarra po2-pizarra" ref={pizarra} style={{ scrollMarginBottom: 96 }} aria-live="polite">
        <span className="pc-rotulo">{corre ? ["Rectángulo vacío", "El monomio llega a cada término", "Primero, por la x", "Luego, por el número", "Cada término recibió su parte"][fase] : "Elige las medidas y reparte"}</span>
        <Reparto a={a} b={b} fase={corre ? fase : 0} ancho={240} titulo={`Rectángulo de ${mx(a)} por x más ${b}`} />
        <LeyendaBaldosas />
      </div>
      <div className="po2-controles">
        <Stepper nombre="alto" etiqueta={<>Alto <M t={fac(mx(a))} /></>} valor={a} min={1} max={3} onCambio={(v) => cambiar(() => setA(v))} />
        <Stepper nombre="número del frente" etiqueta={<>Frente <M t={`x + ${b}`} /></>} valor={b} min={1} max={4} onCambio={(v) => cambiar(() => setB(v))} />
        <button type="button" className="pc-boton po2-repartir" disabled={corre && fase < 4} onClick={repartir}>Repartir</button>
        <small className="po2-vistos">{Math.min(vistos.size, 2)} de 2 medidas repartidas</small>
      </div>
      {pregunta && (
        <div ref={preg} style={{ scrollMarginTop: 12, scrollMarginBottom: 96 }}>
          <Autoexplicacion q={Q("po2-q2")} datos={false} onBien={listo} />
        </div>
      )}
    </>
  );
}

/* ── P3 · Ejemplo completo con signos: (−3x²)(2x² − 5x + 1) ─────────── */
const M3 = fac("(-3x^2)");
const PASOS_P3 = [
  { lectura: "menos 3 x al cuadrado, por 2 x al cuadrado menos 5 x más 1",
    partes: [{ k: "m", tex: M3 }, { k: "q", tex: `(${cuad("2x^2")} - ${lin("5x")} + ${cte("1")})` }],
    porque: "Con signos ya no hay áreas: la regla es la misma, pero cada término viaja con su signo." },
  { lectura: "menos 3 x al cuadrado por 2 x al cuadrado, más menos 3 x al cuadrado por menos 5 x, más menos 3 x al cuadrado por 1",
    partes: [
      { k: "p1", tex: `${M3}(${cuad("2x^2")})`, desde: "m" }, { k: "o1", op: "+" },
      { k: "p2", tex: `${M3}(${lin("-5x")})`, desde: "m" }, { k: "o2", op: "+" },
      { k: "p3", tex: `${M3}(${cte("1")})`, desde: "m" },
    ],
    porque: "El monomio llega a los tres términos: tres productos, uno por término." },
  { lectura: "menos 6 x a la 4, más 15 x al cubo, menos 3 x al cuadrado",
    partes: [
      { k: "r1", tex: "-6x^4", desde: "p1" }, { k: "o1", op: "+" },
      { k: "r2", tex: "15x^3", desde: "p2" }, { k: "o2", op: "-" },
      { k: "r3", tex: "3x^2", desde: "p3" },
    ],
    pregunta: Q("po2-q3"),
    porque: "Cada producto, como en P1: coeficientes por coeficientes y exponentes que se suman." },
];
function P3Ejemplo({ listo }) {
  const [fin, setFin] = useState(false);
  return (
    <div className="nr-n9-pasos po1-pasos">
      <p className="pc-contexto">Ejemplo resuelto: un monomio con signo por un trinomio.</p>
      <PasoAPaso pasos={PASOS_P3} onFin={() => { setFin(true); listo(); }} />
      {fin && (
        <AlaVista>
          <p className="pc-porque">Siempre igual: el monomio <strong>multiplica a cada término</strong>, con su signo. Tres términos adentro dan tres términos afuera.</p>
        </AlaVista>
      )}
    </div>
  );
}

/* ── P4 · Falta el último paso: 4x(x² − 3x + 5) ──────────────────────── */
const TECLAS_POLI = [
  { v: "x", l: "x" }, { v: "^", l: "^" }, { v: "+", l: "+" }, { v: "−", l: "−" }, { v: "⌫", l: "⌫", a: "Borrar" },
];
const SIN_OPERAR = "\\(|\\*";
const MSJ_SIN_OPERAR = "Es el mismo producto, pero aún queda algo por operar. Déjalo sin paréntesis, como una suma de términos.";
const P4_RES = {
  respuesta: "4x^3-12x^2+20x", pideFactorizada: false, sinOperar: SIN_OPERAR, mensajeSinOperar: MSJ_SIN_OPERAR,
  alAcertar: "Eso: 4x · x² = 4x³, 4x · (−3x) = −12x² y 4x · 5 = 20x.",
  errores: [
    { expresion: "4x^3-3x+5", codigo: "E-P2", mensaje: "El 4x solo llegó al primer término. También multiplica a −3x y a 5." },
    { expresion: "4x^3-12x+20", codigo: "E-P2x", mensaje: "Cada producto conserva la x del 4x: 4x · (−3x) = −12x² y 4x · 5 = 20x." },
    { expresion: "4x^3+12x^2+20x", codigo: "E-P2s", mensaje: "Revisa el signo: 4x · (−3x) es más por menos, −12x²." },
    { expresion: "4x^2-12x+20", codigo: "E-P1", mensaje: "4x · x² junta 1 + 2 = 3 factores x: 4x³. Cada término gana una x." },
  ],
};
const M4 = fac("4x");
const PASOS_P4 = [
  { lectura: "4 x por x al cuadrado menos 3 x más 5",
    partes: [{ k: "m", tex: M4 }, { k: "q", tex: `(${cuad("x^2")} - ${lin("3x")} + ${cte("5")})` }],
    porque: "El 4x tiene que llegar a los tres términos. El último paso te toca." },
  { lectura: "4 x por x al cuadrado, más 4 x por menos 3 x, más 4 x por 5",
    partes: [
      { k: "p1", tex: `${M4}\\cdot ${cuad("x^2")}`, desde: "m" }, { k: "o1", op: "+" },
      { k: "p2", tex: `${M4}\\cdot(${lin("-3x")})`, desde: "m" }, { k: "o2", op: "+" },
      { k: "p3", tex: `${M4}\\cdot ${cte("5")}`, desde: "m" },
    ],
    porque: "Se reparte: un producto por término, cada uno con su signo." },
  { lectura: "4 x al cubo menos 12 x al cuadrado más 20 x",
    partes: [
      { k: "r1", tex: "4x^3", desde: "p1" }, { k: "o1", op: "-" },
      { k: "r2", tex: "12x^2", desde: "p2" }, { k: "o2", op: "+" },
      { k: "r3", tex: "20x", desde: "p3" },
    ],
    hueco: { q: Q("po2-q4"), teclas: TECLAS_POLI, placeholder: "Escribe aquí", ejercicio: P4_RES },
    porque: "Tres productos de monomios, como en P1." },
];
function P4UnPaso({ listo }) {
  return (
    <div className="nr-n9-pasos po1-pasos">
      <p className="pc-contexto">Ejemplo resuelto con un paso que te toca a ti.</p>
      <PasoAPaso pasos={PASOS_P4} onFin={listo} />
    </div>
  );
}

/* ── P5 · Tú solo: −2x(3x² + x − 4) + la ficha ───────────────────────── */
const P5_RES = {
  respuesta: "-6x^3-2x^2+8x", pideFactorizada: false, sinOperar: SIN_OPERAR, mensajeSinOperar: MSJ_SIN_OPERAR,
  alAcertar: "Eso: −2x · 3x² = −6x³, −2x · x = −2x² y −2x · (−4) = +8x.",
  errores: [
    { expresion: "-6x^3+x-4", codigo: "E-P2", mensaje: "El −2x solo llegó al primer término. También multiplica a x y a −4." },
    { expresion: "-6x^3-2x^2-8x", codigo: "E-P2s", mensaje: "Revisa el último: −2x · (−4) es menos por menos, +8x." },
    { expresion: "6x^3+2x^2-8x", codigo: "E-P2m", mensaje: "El −2x trae su signo menos a cada producto: −2x · 3x² = −6x³." },
    { expresion: "-6x^3-2x+8", codigo: "E-P2x", mensaje: "Cada producto conserva la x del −2x: −2x · x = −2x² y −2x · (−4) = 8x." },
    { expresion: "-6x^2-2x+8x", codigo: "E-P1", mensaje: "−2x · 3x² junta 1 + 2 = 3 factores x: −6x³. Cada término gana una x." },
  ],
};
function P5Solo({ listo }) {
  const [bien, setBien] = useState(false);
  return (
    <>
      <div className="pc-pizarra ea6-pizarra">
        <span className="pc-rotulo">Tú solo · monomio por polinomio</span>
        <p className="ea-linea ea-grande"><M t={`${fac("-2x")}(${cuad("3x^2")} + ${lin("x")} - ${cte("4")})`} /></p>
      </div>
      <EntradaMate q={Q("po2-q5")} datos={false} etiqueta="Sin paréntesis" placeholder="Escribe aquí" teclas={TECLAS_POLI} ejercicio={P5_RES} onBien={() => { setBien(true); listo(); }} />
      {bien && (
        <AlaVista>
          <Ficha titulo="Monomio por polinomio" boton="Ver la ficha: monomio por polinomio"
            definicion={<>Para multiplicar un monomio por un polinomio se usa la <strong>propiedad distributiva</strong>: el monomio <strong>multiplica a cada término</strong>, con su signo, y se suman los productos: <span className="nr-sin-corte"><M t="a(b + c) = ab + ac" /></span>. Cada producto es un producto de monomios.</>}
            ejemplos={[
              { tex: "5x(x + 2) = 5x^2 + 10x", nota: "5x llega a x y a 2." },
              { tex: "x^2(x - 3) = x^3 - 3x^2", nota: "x² · (−3) = −3x²: el signo viaja." },
              { tex: "-x(4x - 1) = -4x^2 + x", nota: "Menos por menos: −x · (−1) = +x." },
            ]}
            contraejemplos={[
              { tex: "3x(x + 5)", nota: "No da 3x² + 5: el 3x también multiplica al 5." },
              { tex: "3x(x + 5)", nota: "No da 3x² + 15: 3x · 5 conserva la x, 15x." },
              { tex: "-x(x - 2)", nota: "No da −x² − 2x: −x · (−2) es +2x." },
            ]} />
        </AlaVista>
      )}
    </>
  );
}

export const P2 = {
  id: "pc-po-a02-monomio-por-polinomio",
  etiqueta: "precalculo/monomio-por-polinomio",
  titulo: "Monomio por polinomio",
  pantallas: [
    { C: P1Escenario, titulo: "¿Cuánta área tiene el escenario?" },
    { C: P2Simulador, titulo: "El monomio llega a todos" },
    { C: P3Ejemplo, titulo: "Un ejemplo con signos" },
    { C: P4UnPaso, titulo: "El último paso te toca" },
    { C: P5Solo, titulo: "Ahora repartes tú" },
  ],
};

export default function P2MonomioPolinomio(props) {
  return <Aprender rotulo="Operaciones con polinomios · P2" titulo={P2.titulo} etiqueta={P2.etiqueta} pantallas={P2.pantallas} {...props} />;
}
