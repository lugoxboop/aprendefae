import { useEffect, useRef, useState } from "react";
import Aprender from "../comun/Aprender.jsx";
import PasoAPaso from "../comun/PasoAPaso.jsx";
import Expresion from "../comun/Expresion.jsx";
import Mascota from "../../components/Mascota.jsx";
import { Baldosas } from "../comun/escenas.jsx";
import { EntradaMate, Enunciado, Ficha, M, Q } from "../comun/piezas.jsx";
import { AlaVista } from "../numeros-reales/N4Jerarquia.jsx";
import { PrediccionAVista } from "../expresiones-algebraicas/A8Cero.jsx";
import { AlaVistaTras } from "./P2MonomioPolinomio.jsx";
import "../numeros-reales/numeros-reales.css";
import "../expresiones-algebraicas/expresiones-algebraicas.css";
import "./polinomios.css";

/*
 * P8 · Polinomio entre monomio   concepto: precalculo/polinomio-entre-monomio   id: pc-po-a08-polinomio-entre-monomio
 * Plan: temas/precalculo/polinomios/plan.md (P8). Subtema: division (sesión 12 del sílabo).
 * Bases: P1 (producto de monomios), P2 (monomio por polinomio: aquí, al revés) y T2 A6 (cociente de igual
 *   base: los exponentes se restan).
 * Idea: para dividir un polinomio entre un monomio, CADA término va entre el monomio (la distributiva al
 *   revés), y se comprueba multiplicando de vuelta.
 * Lo que confunde (plan, E-P7): (6x³ + 3x)/3x = 2x² + 3x, dividir solo el primer término; y que 3x ÷ 3x
 *   «desaparezca» en vez de dar 1.
 * Formato (plan): EJEMPLO RESUELTO CORTO + prueba multiplicando de vuelta, y se retira:
 *   P1 concreto (problema antes): la tarima de Teo tiene 4x² + 12x de área y 4x de fondo; ¿cuánto mide de
 *      frente? Rejilla 2×2 (x + 3, x + 12x, x² + 3, x² + 12x: primer término × segundo, ninguna se cruza).
 *      Revelación con las Baldosas de P2 YA LLENAS (es el reparto de P2 al revés): el 4x rosa VIAJA debajo
 *      de cada término, cada fracción se vuelve su pedazo del frente (x, luego 3) y el «?» de arriba se
 *      completa; cierre con la prueba 4x(x + 3) = 4x² + 12x.
 *   P2 ejemplo completo (sin área, con signos): (12x⁴ − 18x³ + 6x²) ÷ 6x² → tres fracciones → 2x² − 3x + 1
 *      → prueba 6x²(2x² − 3x + 1). «¿Quién tiene razón?» sobre 6x² ÷ 6x² (¿0 o 1?), el otro error del plan (frío, 3.ª ronda: la de «solo el primero» ya la regalaba el cierre de la tarima).
 *   P3 falta un paso: (10x³ − 4x² + 6x) ÷ 2x → el estudiante escribe 5x² − 2x + 3; luego la prueba.
 *   P4 tú solo con divisor negativo: (21x⁵ − 14x³) ÷ (−7x²) = −3x³ + 2x (revisor nombra E-P7, el signo,
 *      restar exponentes) + prueba multiplicando + ficha.
 * Colores (plan §6, la división): divisor rosa, cociente cian, dividendo en tinta. En P1 las baldosas
 *   conservan los suyos (x² violeta, tira x cian) porque son las piezas del área. Máximo 4 por pantalla.
 * Mascota: Teo organiza el evento (P1, plan §6: «el zorro organiza el evento en P3 y P8»). P2–P4 sin mascota.
 * Números distintos de los Hacer de Gen (h07: (6x³ + 3x) ÷ 3x, (10x² + 5x) ÷ 5x, divisores 4x² y −3x) y de P2.
 * Respaldo: concreto → dibujo → símbolo (Fyfe, McNeil y Borjas, 2014); problema antes de la explicación
 *   (Kapur, 2008); la operación inversa sobre el mismo dibujo (Rittle-Johnson y Star, 2007, comparar
 *   procedimientos); ejemplos que se retiran (Renkl y Atkinson, 2003); autoexplicación con menú (Aleven y
 *   Koedinger, 2002); comprobar la respuesta con la operación inversa (criterio; Stewart lo hace así).
 * Fidelidad: Stewart, Redlin y Watson, Precálculo 6.ª ed., §1.3 y §1.4 (a/c + b/c = (a + b)/c, leída al
 *   revés) y §1.2 (aᵐ/aⁿ = aᵐ⁻ⁿ); sílabo FIGO201I, sesión 12. El área es fiel solo con lados positivos.
 */

const suave = () => window.matchMedia?.("(prefers-reduced-motion: no-preference)").matches;
const fac = (s) => `\\htmlClass{t-fac}{${s}}`;
const lin = (s) => `\\htmlClass{t-lin}{${s}}`;
const cuad = (s) => `\\htmlClass{t-cuad}{${s}}`;
const fr = (num, den) => `\\dfrac{${num}}{${fac(den)}}`;
const t = (k, tex, extra = {}) => ({ k, tex, ...extra });
const op = (k, o) => ({ k, op: o });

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
 * Reparticion: el reparto de P2 al revés. El rectángulo ya está lleno (a cuadrados x² y a·b tiras x),
 * con alto ax; falta el frente.
 *   0 el rectángulo lleno, frente «?»; la expresión (ax² + abx) / ax
 *   1 el divisor VIAJA debajo de cada término: ax²/ax + abx/ax
 *   2 ax²/ax se vuelve x (se marcan los cuadrados); el frente dice «x + ?»
 *   3 abx/ax se vuelve b (se marcan las tiras); el frente dice «x + b»
 *   4 la prueba: ax(x + b) = ax² + abx
 */
export function Reparticion({ a, b, fase, titulo, ancho = 260, tapado = false }) {
  const ax = a === 1 ? "x" : `${a}x`;
  const dividendo = `${a === 1 ? "" : a}x^2 + ${a * b}x`;
  const partes = fase === 0
    ? [t("F", fr(dividendo, ax))]
    : [
      fase >= 2 ? t("q1", lin("x"), { desde: "f1" }) : t("f1", fr(cuad(`${a === 1 ? "" : a}x^2`), ax), { desde: "F" }),
      op("o", "+"),
      fase >= 3 ? t("q2", lin(`${b}`), { desde: "f2" }) : t("f2", fr(lin(`${a * b}x`), ax), { desde: "F" }),
    ];
  const unos = Array.from({ length: b }, () => "1");
  if (tapado) {
    /* Antes de predecir: solo el rectángulo con su área y su fondo (frío, 1.ª ronda: la cuadrícula
       en cuadrados y tiras dejaba contar «x + 3» sin dividir). */
    return (
      <div className="po2-reparto po8-reparticion" role="img" aria-label={titulo}>
        <div className="po8-tapado" style={{ maxWidth: ancho }}>
          <span className="po8-tapado-frente">?</span>
          <span className="po8-tapado-fondo t-fac">{ax}</span>
          <div className="po8-tapado-rect"><M t={`\\text{área} = ${dividendo}`} /></div>
        </div>
        <div className="po2-expr po8-expr" aria-hidden="true"><Expresion partes={partes} lectura="" sinCorte /></div>
      </div>
    );
  }
  return (
    <div className="po2-reparto po8-reparticion" role="img" aria-label={titulo}>
      <Baldosas filas={Array.from({ length: a }, () => "x")} cols={["x", ...unos]} rolLadoIzq="fac"
        rotuloArriba={fase < 2 ? "?" : fase < 3 ? "x + ?" : `x + ${b}`} rotuloIzq={ax}
        marcar={fase === 2 ? ["cuad"] : fase === 3 ? ["lin"] : []} ancho={ancho} titulo={titulo} />
      <div className="po2-expr po8-expr" aria-hidden="true"><Expresion partes={partes} lectura="" sinCorte /></div>
      {fase >= 4 && (
        <p className="po8-prueba">
          <span className="po8-prueba-tit">Prueba multiplicando de vuelta</span>
          <M t={`${fac(ax)}(${lin("x")} + ${lin(`${b}`)}) = ${dividendo}\\;\\checkmark`} />
        </p>
      )}
    </div>
  );
}

/* ── P1 · La tarima de Teo (concreto, problema antes) ─────────────────── */
const ROTULO_P1 = ["La tarima: área y fondo", "El fondo, 4x, va debajo de cada término", "Los cuadrados: x de frente", "Las tiras: 3 de frente", "El frente de la tarima"];
function P1Tarima({ listo }) {
  const q = Q("po8-q1");
  const [op1, setOp] = useState(null);
  const [corre, setCorre] = useState(false);
  const pizarra = useRef(null);
  const fase = useFases(4, corre, 1800);
  /* Primero se lee la devolución; luego sube la pizarra y corre la repartición. */
  useEffect(() => {
    if (!op1) return undefined;
    const t1 = setTimeout(() => pizarra.current?.scrollIntoView({ block: "end", behavior: suave() ? "smooth" : "auto" }), suave() ? 1500 : 30);
    const t2 = setTimeout(() => setCorre(true), suave() ? 2200 : 60);
    return () => { clearTimeout(t1); clearTimeout(t2); };
  }, [op1]);
  useEffect(() => {
    if (!fase || fase >= 4) return undefined;
    const tt = setTimeout(() => pizarra.current?.scrollIntoView({ block: "nearest", behavior: suave() ? "smooth" : "auto" }), 80);
    return () => clearTimeout(tt);
  }, [fase]);
  const fin = fase >= 4;
  return (
    <>
      <div className="pc-fila-mascota">
        <Mascota especie="zorro" puestos={["gorra"]} tamano={80} animo="tranquila" titulo="Teo, el zorro que organiza el evento de la oficina" />
        <p className="pc-globo">Ya multiplicaste; ahora divide: predice.</p>
      </div>
      <Enunciado q={q} datos={false} />
      <PrediccionAVista q={q} tex={Q("po8-q1").opciones.map((o) => o.texto.replace("x²", "x^2"))} onElegir={(o) => setOp((e) => e || o)} />
      <div className="pc-pizarra po2-pizarra" ref={pizarra} style={{ scrollMarginBottom: 96 }} aria-live="polite">
        <span className="pc-rotulo">{ROTULO_P1[fase]}</span>
        <Reparticion a={4} b={3} fase={op1 ? fase : 0} tapado={!op1} titulo={fin ? "La tarima de 4x de fondo y área 4x² + 12x mide x + 3 de frente" : "Tarima rectangular de 4x de fondo, llena con 4 cuadrados x² y 12 tiras x; el frente no se conoce"} />
        <p className="po8-leyenda"><span className="t-fac">divisor</span> · <span className="t-lin">cociente</span></p>
      </div>
      {fin && (
        <AlaVistaTras ms={900}>
          <p className="pc-porque">El 4x va debajo de <strong>los dos</strong> términos: 4x² ÷ 4x = x y 12x ÷ 4x = 3. Dividir solo el primero dejaría 12x sin repartir. Y se comprueba al revés: fondo por frente vuelve al área.</p>
          <FinTras ms={1600} listo={listo} />
        </AlaVistaTras>
      )}
    </>
  );
}
function FinTras({ ms, listo }) {
  useEffect(() => { const tt = setTimeout(listo, ms); return () => clearTimeout(tt); }, []); // eslint-disable-line react-hooks/exhaustive-deps
  return null;
}

/* ── P2 · Ejemplo completo: (12x⁴ − 18x³ + 6x²) ÷ 6x² ─────────────────── */
const PASOS_P2 = [
  { lectura: "12 x a la 4 menos 18 x al cubo más 6 x al cuadrado, todo entre 6 x al cuadrado",
    partes: [t("F", fr("12x^4 - 18x^3 + 6x^2", "6x^2"))],
    porque: "Sin área esta vez: los términos llevan signo. Queda la expresión." },
  { lectura: "12 x a la 4 entre 6 x al cuadrado, menos 18 x al cubo entre 6 x al cuadrado, más 6 x al cuadrado entre 6 x al cuadrado",
    partes: [t("f1", fr("12x^4", "6x^2"), { desde: "F" }), op("o1", "-"), t("f2", fr("18x^3", "6x^2"), { desde: "F" }), op("o2", "+"), t("f3", fr("6x^2", "6x^2"), { desde: "F" })],
    porque: "Cada término quedó con su propio 6x² debajo.",
    pregunta: Q("po8-q2") },
  { lectura: "2 x al cuadrado menos 3 x más 1",
    partes: [t("q1", lin("2x^2"), { desde: "f1" }), op("o1", "-"), t("q2", lin("3x"), { desde: "f2" }), op("o2", "+"), t("q3", lin("1"), { desde: "f3" })],
    porque: "Números entre números y x entre x: 12 ÷ 6 = 2 y x⁴ ÷ x² = x², los exponentes se restan." },
  { lectura: "Prueba: 6 x al cuadrado por 2 x al cuadrado menos 3 x más 1 da 12 x a la 4 menos 18 x al cubo más 6 x al cuadrado",
    partes: [t("d", fac("6x^2")), t("p", `(${lin("2x^2")} - ${lin("3x")} + ${lin("1")})`), { k: "br", br: true }, t("r", "= 12x^4 - 18x^3 + 6x^2\\;\\checkmark")],
    porque: "La prueba: divisor por cociente (multiplicar como en P2) vuelve al polinomio de arriba." },
];
function P2Ejemplo({ listo }) {
  const [fin, setFin] = useState(false);
  return (
    <div className="nr-n9-pasos po1-pasos po8-pasos">
      <p className="pc-contexto">Ejemplo resuelto: polinomio entre monomio. <span className="po8-leyenda-in"><span className="t-fac">divisor</span> · <span className="t-lin">cociente</span></span></p>
      <PasoAPaso pasos={PASOS_P2} onFin={() => { setFin(true); listo(); }} />
      {fin && (
        <AlaVista>
          <p className="pc-porque">Siempre igual: el monomio va debajo de <strong>cada</strong> término, cada fracción se opera como en A6, y al final se <strong>multiplica de vuelta</strong> para comprobar.</p>
        </AlaVista>
      )}
    </div>
  );
}

/* ── P3 · Falta un paso: (10x³ − 4x² + 6x) ÷ 2x ──────────────────────── */
const TECLAS_POLI = [
  { v: "x", l: "x" }, { v: "^", l: "^" }, { v: "+", l: "+" }, { v: "−", l: "−" }, { v: "⌫", l: "⌫", a: "Borrar" },
];
const P3_RES = {
  respuesta: "5x^2-2x+3", pideFactorizada: false,
  sinOperar: "/|\\(",
  mensajeSinOperar: "Es el mismo cociente, pero aún queda algo por dividir. Déjalo sin rayas ni paréntesis.",
  alAcertar: "Eso: 10x³ ÷ 2x = 5x², −4x² ÷ 2x = −2x y 6x ÷ 2x = 3.",
  errores: [
    { expresion: "5x^2-4x^2+6x", codigo: "E-P7", mensaje: "Solo dividiste el primero. −4x² y 6x también van entre 2x." },
    { expresion: "5x^3-2x^2+3x", codigo: "E-P7e", mensaje: "Dividiste los números, pero las x también: x³ ÷ x = x², porque 3 − 1 = 2." },
    { expresion: "5x^2-2x", codigo: "E-P7u", mensaje: "6x ÷ 2x = 3: las x se van, el 3 se queda." },
    { expresion: "5x^2+2x+3", codigo: "E-P7s", mensaje: "El signo viaja con su término: −4x² ÷ 2x = −2x." },
  ],
};
const PASOS_P3 = [
  { lectura: "10 x al cubo menos 4 x al cuadrado más 6 x, todo entre 2 x",
    partes: [t("F", fr("10x^3 - 4x^2 + 6x", "2x"))],
    porque: "Un polinomio de tres términos entre el monomio 2x." },
  { lectura: "10 x al cubo entre 2 x, menos 4 x al cuadrado entre 2 x, más 6 x entre 2 x",
    partes: [t("f1", fr("10x^3", "2x"), { desde: "F" }), op("o1", "-"), t("f2", fr("4x^2", "2x"), { desde: "F" }), op("o2", "+"), t("f3", fr("6x", "2x"), { desde: "F" })],
    porque: "El 2x va debajo de cada término. Las cuentas te tocan." },
  { lectura: "5 x al cuadrado menos 2 x más 3",
    partes: [t("q1", lin("5x^2"), { desde: "f1" }), op("o1", "-"), t("q2", lin("2x"), { desde: "f2" }), op("o2", "+"), t("q3", lin("3"), { desde: "f3" })],
    hueco: { q: Q("po8-q3"), teclas: TECLAS_POLI, placeholder: "Escribe", ejercicio: P3_RES },
    porque: "10 ÷ 2 = 5 con x³ ÷ x = x²; −4 ÷ 2 = −2 con x² ÷ x = x; 6x ÷ 2x = 3." },
  { lectura: "Prueba: 2 x por 5 x al cuadrado menos 2 x más 3 da 10 x al cubo menos 4 x al cuadrado más 6 x",
    partes: [t("d", fac("2x")), t("p", `(${lin("5x^2")} - ${lin("2x")} + ${lin("3")})`), { k: "br", br: true }, t("r", "= 10x^3 - 4x^2 + 6x\\;\\checkmark")],
    porque: "Divisor por cociente vuelve al polinomio: la división está bien." },
];
function P3UnPaso({ listo }) {
  return (
    <div className="nr-n9-pasos po1-pasos po8-pasos">
      <p className="pc-contexto">Ejemplo resuelto con un paso que te toca a ti.</p>
      <PasoAPaso pasos={PASOS_P3} onFin={listo} />
    </div>
  );
}

/* ── P4 · Tú solo: (21x⁵ − 14x³) ÷ (−7x²) + prueba + ficha ───────────── */
const P4_RES = {
  respuesta: "-3x^3+2x", pideFactorizada: false,
  sinOperar: "/|\\(",
  mensajeSinOperar: "Es el mismo cociente, pero aún queda algo por dividir. Déjalo sin rayas ni paréntesis.",
  alAcertar: "Eso: 21x⁵ ÷ (−7x²) = −3x³ y −14x³ ÷ (−7x²) = +2x.",
  errores: [
    { expresion: "3x^3-2x", codigo: "E-P7s", mensaje: "El divisor es negativo: cada signo cambia. 21 ÷ (−7) = −3 y −14 ÷ (−7) = +2." },
    { expresion: "-3x^3-2x", codigo: "E-P7s2", mensaje: "El primero está bien. En el segundo, menos entre menos da más: −14 ÷ (−7) = +2." },
    { expresion: "-3x^3-14x^3", codigo: "E-P7", mensaje: "Solo dividiste el primero. −14x³ también va entre −7x²." },
    { expresion: "-3x^7+2x^5", codigo: "E-P7e", mensaje: "En la división los exponentes se restan: x⁵ ÷ x² = x³, porque 5 − 2 = 3." },
  ],
};
function P4Solo({ listo }) {
  const [bien, setBien] = useState(false);
  return (
    <>
      <div className="pc-pizarra ea6-pizarra">
        <span className="pc-rotulo">Tú solo · polinomio entre monomio</span>
        <p className="ea-linea ea-grande"><M t={fr("21x^5 - 14x^3", "-7x^2")} /></p>
      </div>
      <EntradaMate q={Q("po8-q4")} datos={false} etiqueta="El cociente" placeholder="Escribe" teclas={TECLAS_POLI} ejercicio={P4_RES} onBien={() => { setBien(true); listo(); }} />
      {bien && (
        <AlaVista>
          <div className="pc-pizarra po8-prueba-caja">
            <span className="pc-rotulo">Prueba multiplicando de vuelta</span>
            <p className="ea-linea"><M t={`${fac("(-7x^2)")}(${lin("-3x^3")} + ${lin("2x")})`} /></p>
            <p className="ea-linea"><M t="= 21x^5 - 14x^3\;\checkmark" /></p>
          </div>
          <Ficha titulo="Polinomio entre monomio" boton="Ver la ficha: polinomio entre monomio"
            definicion={<>Para dividir un polinomio entre un monomio se divide <strong>cada término</strong> entre el monomio:
              <span className="nr-sin-corte po6-def-f"><M t="\dfrac{a + b}{m} = \dfrac{a}{m} + \dfrac{b}{m}, \quad m \neq 0" /></span>
              En cada término, los coeficientes se dividen y los exponentes de x se restan. Se comprueba multiplicando: monomio por cociente da el polinomio.</>}
            ejemplos={[
              { tex: "\\dfrac{8x^3 + 2x}{2x} = 4x^2 + 1", nota: "2x ÷ 2x = 1, no 0." },
              { tex: "\\dfrac{15x^4 - 5x^2}{5x^2} = 3x^2 - 1", nota: "Cada término entre 5x²." },
              { tex: "\\dfrac{-6x^3 + 9x^2}{-3x} = 2x^2 - 3x", nota: "Entre un negativo, todos cambian de signo." },
            ]}
            contraejemplos={[
              { tex: "\\dfrac{8x^3 + 4x}{4x}", nota: "No da 2x² + 4x: el 4x también se divide; da 2x² + 1." },
              { tex: "\\dfrac{10x^6}{2x^2}", nota: "No da 5x³: los exponentes se restan, 6 − 2 = 4; da 5x⁴." },
              { tex: "\\dfrac{x^2 + 5}{x}", nota: "No da un polinomio: 5 ÷ x deja 5/x." },
            ]} />
        </AlaVista>
      )}
    </>
  );
}

export const P8 = {
  id: "pc-po-a08-polinomio-entre-monomio",
  etiqueta: "precalculo/polinomio-entre-monomio",
  titulo: "Polinomio entre monomio",
  pantallas: [
    { C: P1Tarima, titulo: "¿Cuánto mide de frente?" },
    { C: P2Ejemplo, titulo: "Un ejemplo con signos" },
    { C: P3UnPaso, titulo: "Las cuentas te tocan" },
    { C: P4Solo, titulo: "Ahora divides tú" },
  ],
};

export default function P8PolinomioMonomio(props) {
  return <Aprender rotulo="Operaciones con polinomios · P8" titulo={P8.titulo} etiqueta={P8.etiqueta} pantallas={P8.pantallas} {...props} />;
}
