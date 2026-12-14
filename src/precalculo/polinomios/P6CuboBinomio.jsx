import { useEffect, useRef, useState } from "react";
import Aprender from "../comun/Aprender.jsx";
import PasoAPaso from "../comun/PasoAPaso.jsx";
import Expresion from "../comun/Expresion.jsx";
import { texAHtml } from "../comun/Formula.jsx";
import { EntradaMate, Enunciado, Ficha, M, Q } from "../comun/piezas.jsx";
import { AlaVista } from "../numeros-reales/N4Jerarquia.jsx";
import { PrediccionAVista } from "../expresiones-algebraicas/A8Cero.jsx";
import { AlaVistaTras } from "./P2MonomioPolinomio.jsx";
import "../numeros-reales/numeros-reales.css";
import "../expresiones-algebraicas/expresiones-algebraicas.css";
import "./polinomios.css";

/*
 * P6 · Cubo de un binomio   concepto: precalculo/cubo-binomio   id: pc-po-a06-cubo-binomio
 * Plan: temas/precalculo/polinomios/plan.md (P6). Subtema: productos-notables (sesión 12 del sílabo).
 * Formato (plan): el VIDEO es de Jane (#894: el cubo de lado a + b se parte en 8 bloques, a³, b³, tres
 *   losas a²b y tres barras ab²). Aquí va la FICHA de la fórmula y del signo en (a − b)³, armada como un
 *   Aprender corto que NO repite el cubo en 3D del video: da el otro porqué, el algebraico (el cubo es el
 *   cuadrado de P4 por el binomio otra vez), y se queda en lo que el video toca de pasada: los signos.
 *   P1 predice y revela (problema antes): la caja de Teo de arista x + 3 (rejilla 2×2: x³ + 27, x³ + 9,
 *      x³ + 9x² + 27x + 27, x³ + 9x² + 27x + 9). Revelación: (x + 3)³ = (x + 3)²(x + 3) → el cuadrado
 *      que ya saben, x² + 6x + 9 → la tabla de productos 3 × 2 se llena fila a fila (los productos LLEGAN
 *      a su casilla) → los semejantes VIAJAN a juntarse: x³ + 9x² + 27x + 27. Cierre con x = 1: 64 = 64,
 *      y x³ + 27 daría 28.
 *   P2 ejemplo completo: el molde de la SUMA con b = −4 (restar 4 es sumar −4: el signo viaja con el 4) →
 *      x³ − 12x² + 48x − 64. Autoexplicación: el −12x² salió con menos y el +48x con más: ¿qué los diferencia? (el −4 va dos veces). Cierre:
 *      por eso el molde de la resta alterna los signos (la regla llega con su porqué).
 *   P3 tú solo: (2x − 1)³ = 8x³ − 12x² + 6x − 1 escrito (revisor nombra E-P6, E-P1, los signos y el
 *      coeficiente de en medio) + la ficha con las dos fórmulas, ejemplos y contraejemplos.
 * Colores (los del video de Jane, para que se vea igual): grado 3 violeta, grado 2 cian, grado 1 rosa,
 *   número ámbar. Máximo 4 por pantalla. Mascota: ninguna (plan §6).
 * Números distintos de los Hacer de Gen (h06: (x + 2)³ y (x − 1)³) y de la ficha de P5.
 * Respaldo: problema antes de la explicación (Kapur, 2008); mismo color por término en tabla y fórmula
 *   (Ainsworth, 2006; Mayer, 2009, señalización); regla con su porqué conectada a lo ya sabido (P4) y
 *   contraejemplo numérico (x = 1) para el error típico (Durkin y Rittle-Johnson, 2012); ejemplo resuelto
 *   y luego tú solo (Renkl y Atkinson, 2003); autoexplicación con menú (Aleven y Koedinger, 2002);
 *   movimiento continuo de los términos (regla 7, criterio).
 * Fidelidad: Stewart, Redlin y Watson, Precálculo 6.ª ed., §1.3, fórmulas de productos especiales
 *   ((A + B)³ = A³ + 3A²B + 3AB² + B³ y (A − B)³ = A³ − 3A²B + 3AB² − B³); sílabo FIGO201I, sesión 12.
 */

const suave = () => window.matchMedia?.("(prefers-reduced-motion: no-preference)").matches;
const g3 = (s) => `\\htmlClass{t-cuad}{${s}}`;
const g2 = (s) => `\\htmlClass{t-lin}{${s}}`;
const g1 = (s) => `\\htmlClass{t-fac}{${s}}`;
const g0 = (s) => `\\htmlClass{t-cte}{${s}}`;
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
 * Tabla de productos de (x² + 6x + 9)(x + 3): tres filas, dos columnas. `filas` = cuántas filas ya se
 * llenaron (cada producto LLEGA a su casilla con po3-llega). Color por grado, igual en encabezados,
 * casillas y fórmula: así los semejantes (3x² y 6x²; 18x y 9x) se ven del mismo color antes de juntarse.
 * Exportada: sirve para la ficha «¿qué forma tiene?» de P7.
 */
const FILAS = [{ tex: "x^2", rol: "lin" }, { tex: "6x", rol: "fac" }, { tex: "9", rol: "cte" }];
const COLS = [{ tex: "x", rol: "fac" }, { tex: "3", rol: "cte" }];
const PROD = [
  [{ tex: "x^3", rol: "cuad" }, { tex: "3x^2", rol: "lin" }],
  [{ tex: "6x^2", rol: "lin" }, { tex: "18x", rol: "fac" }],
  [{ tex: "9x", rol: "fac" }, { tex: "27", rol: "cte" }],
];
const LEER = ["x al cubo", "3 x al cuadrado", "6 x al cuadrado", "18 x", "9 x", "27"];
export function TablaCubo({ filas = 3, filasT = FILAS, colsT = COLS, prod = PROD }) {
  const h = (t) => <span dangerouslySetInnerHTML={{ __html: texAHtml(t) }} />;
  return (
    <table className="pc-tabla po3-tabla po6-tabla">
      <thead><tr><th aria-hidden="true">×</th>{colsT.map((c, k) => <th key={k} scope="col" className={`t-${c.rol}`}>{h(c.tex)}</th>)}</tr></thead>
      <tbody>
        {filasT.map((f, r) => (
          <tr key={r}>
            <th scope="row" className={`t-${f.rol}`}>{h(f.tex)}</th>
            {colsT.map((c, k) => {
              const p = prod[r][k], llena = r < filas;
              return (
                <td key={k} className={llena ? `t-${p.rol}` : "po3-vacia"} aria-label={llena ? LEER[r * 2 + k] : "vacía"}>
                  {llena && <span className="po3-prod">{h(p.tex)}</span>}
                </td>
              );
            })}
          </tr>
        ))}
      </tbody>
    </table>
  );
}

/* La expresión que acompaña a la revelación de P1, término a término (cada uno con su clave: VIAJA). */
const BIN = `(${g1("x")} + ${g0("3")})`;
function partesP1(fase) {
  if (fase <= 1) return [{ k: "f", tex: `${BIN}^3` }];
  if (fase === 2) return [{ k: "c2", tex: `${BIN}^2`, desde: "f" }, { k: "c1", tex: BIN }];
  if (fase <= 5) return [{ k: "q", tex: `(${g2("x^2")} + ${g1("6x")} + ${g0("9")})`, desde: "c2" }, { k: "c1", tex: BIN }];
  if (fase === 6) return [
    { k: "x3", tex: g3("x^3") }, { k: "o1", op: "+" }, { k: "a", tex: g2("3x^2"), hacia: "s2" }, { k: "o2", op: "+" }, { k: "b", tex: g2("6x^2") }, { k: "br", br: true },
    { k: "o3", op: "+" }, { k: "c", tex: g1("18x"), hacia: "s1" }, { k: "o4", op: "+" }, { k: "d", tex: g1("9x") }, { k: "o5", op: "+" }, { k: "e", tex: g0("27") },
  ];
  return [
    { k: "x3", tex: g3("x^3") }, { k: "o1", op: "+" }, { k: "s2", tex: g2("9x^2"), desde: "b" },
    { k: "o3", op: "+" }, { k: "s1", tex: g1("27x"), desde: "d" }, { k: "o5", op: "+" }, { k: "e", tex: g0("27") },
  ];
}
const ROTULO = ["Arista x + 3", "Arista x + 3", "Tres factores iguales", "El cuadrado ya lo sabes", "Fila por fila", "Fila por fila", "Los seis productos", "Se juntan los semejantes"];
const FRASE = [
  "", "",
  "Al cubo es el binomio tres veces: su cuadrado, por el binomio otra vez.",
  "(x + 3)² = x² + 6x + 9, como en P4. Ahora cada término por x y por 3.",
  "", "",
  "Mismo color, mismo grado: se pueden juntar.",
  "",
];

/* ── P1 · La caja de Teo (predice y revela, problema antes) ─────────── */
function P1Caja({ listo }) {
  const q = Q("po6-q1");
  const [op, setOp] = useState(null);
  const [corre, setCorre] = useState(false);
  const pizarra = useRef(null);
  const fase = useFases(7, corre, 1900);
  useEffect(() => {
    if (!op) return undefined;
    const t1 = setTimeout(() => bajar(pizarra), suave() ? 1500 : 30);
    const t2 = setTimeout(() => setCorre(true), suave() ? 2200 : 60);
    return () => { clearTimeout(t1); clearTimeout(t2); };
  }, [op]);
  /* Cada fase cambia lo de abajo (tabla, frase): se trae a la vista (lecciones de P2–P4). */
  useEffect(() => {
    if (fase < 2) return undefined;
    const t = setTimeout(() => bajar(pizarra), 150);
    return () => clearTimeout(t);
  }, [fase]);
  const fin = fase >= 7;
  useEffect(() => { if (fin) { const tt = setTimeout(listo, 2400); return () => clearTimeout(tt); } return undefined; }, [fin]); // eslint-disable-line react-hooks/exhaustive-deps
  const filas = fase < 3 ? -1 : Math.min(3, fase - 3);
  return (
    <>
      <p className="pc-globo po4-globo">Aún no lo vimos: predice.</p>
      <Enunciado q={q} datos={false} />
      <div className="po6-pred"><PrediccionAVista q={q} tex={["x^3 + 27", "x^3 + 9x^2 + 27x + 27", "x^3 + 9", "x^3 + 9x^2 + 27x + 9"]} onElegir={(o) => setOp((e) => e || o)} /></div>
      <div className="pc-pizarra po2-pizarra po6-pizarra" ref={pizarra} style={{ scrollMarginBottom: 96 }} aria-live="polite">
        <span className="pc-rotulo">{ROTULO[fase]}</span>
        <div className="po2-expr po6-expr" aria-hidden="true"><Expresion partes={partesP1(fase)} lectura="" sinCorte={fase !== 6} /></div>
        {filas >= 0 && <TablaCubo filas={filas} />}
        {FRASE[fase] && <p className="po2-cuenta">{FRASE[fase]}</p>}
      </div>
      {fin && (
        <AlaVistaTras ms={900}>
          <p className="pc-porque">Cuatro términos, no dos. Con x = 1: <span className="nr-sin-corte">(1 + 3)³ = 64</span> y <span className="nr-sin-corte">1 + 9 + 27 + 27 = 64</span>. En cambio, <span className="nr-sin-corte">1 + 27 = 28</span>.</p>
        </AlaVistaTras>
      )}
    </>
  );
}

/* ── P2 · Ejemplo completo con resta: (x − 4)³ ─────────────────────── */
const MOLDE_MAS = `(a + b)^3 = ${g3("a^3")} + ${g2("3a^2b")} + ${g1("3ab^2")} + ${g0("b^3")}`;
const MENOS4 = "(-4)";
const PASOS_P2 = [
  { lectura: "x menos 4, al cubo, es x más menos 4, al cubo",
    partes: [{ k: "a", tex: "(x" }, { k: "o", op: "+" }, { k: "b", tex: `${MENOS4})^3` }],
    porque: "Restar 4 es sumar −4: el signo viaja con el 4. Es el molde con a = x y b = −4." },
  { lectura: "x al cubo, más 3 por x al cuadrado por menos 4, más 3 por x por menos 4 al cuadrado, más menos 4 al cubo",
    partes: [
      { k: "t3", tex: g3("x^3"), desde: "a" }, { k: "o1", op: "+" }, { k: "t2", tex: g2(`3x^2${MENOS4}`) }, { k: "br", br: true }, { k: "o2", op: "+" },
      { k: "t1", tex: g1(`3x${MENOS4}^2`) }, { k: "o3", op: "+" }, { k: "t0", tex: g0(`${MENOS4}^3`), desde: "b" },
    ],
    porque: "Cada término del molde, con −4 en el lugar de b." },
  { lectura: "x al cubo menos 12 x al cuadrado más 48 x menos 64",
    partes: [
      { k: "t3", tex: g3("x^3") }, { k: "o1", op: "-" }, { k: "r2", tex: g2("12x^2"), desde: "t2" }, { k: "o2", op: "+" },
      { k: "r1", tex: g1("48x"), desde: "t1" }, { k: "o3", op: "-" }, { k: "r0", tex: g0("64"), desde: "t0" },
    ],
    pregunta: Q("po6-q2"),
    porque: "Cada producto, ya operado." },
];
function P2Ejemplo({ listo }) {
  const [fin, setFin] = useState(false);
  return (
    <div className="nr-n9-pasos po1-pasos">
      <p className="pc-contexto">Ejemplo resuelto: el molde de la suma sirve para la resta.</p>
      <p className="ea-linea po4-molde po6-molde"><M t={MOLDE_MAS} /></p>
      <PasoAPaso pasos={PASOS_P2} onFin={() => { setFin(true); listo(); }} />
      {fin && (
        <AlaVista>
          <p className="pc-porque">(−4) al cubo da negativo; al cuadrado, positivo. Por eso con resta los signos se alternan:</p>
          <p className="ea-linea po4-molde po6-molde"><M t={`(a - b)^3 = ${g3("a^3")} - ${g2("3a^2b")} + ${g1("3ab^2")} - ${g0("b^3")}`} /></p>
        </AlaVista>
      )}
    </div>
  );
}

/* ── P3 · Tú solo: (2x − 1)³ + la ficha ───────────────────────────── */
const TECLAS_POLI = [
  { v: "x", l: "x" }, { v: "^", l: "^" }, { v: "+", l: "+" }, { v: "−", l: "−" }, { v: "⌫", l: "⌫", a: "Borrar" },
];
const SIN_JUNTAR = "x\\^3.*x\\^3|x\\^2.*x\\^2|x(?!\\^).*x(?!\\^)|\\(|\\*";
const MSJ_SIN_JUNTAR = "Es el mismo polinomio, pero aún queda algo por operar o por juntar. Deja cuatro términos, sin paréntesis.";
const P3_RES = {
  respuesta: "8x^3-12x^2+6x-1", pideFactorizada: false, sinOperar: SIN_JUNTAR, mensajeSinOperar: MSJ_SIN_JUNTAR,
  alAcertar: "Eso: (2x)³ = 8x³, 3 · 4x² · (−1) = −12x², 3 · 2x · 1 = +6x y (−1)³ = −1.",
  errores: [
    { expresion: "8x^3-1", codigo: "E-P6", mensaje: "Faltan los dos términos del medio: al cubo salen cuatro términos, no dos." },
    { expresion: "2x^3-1", codigo: "E-P6", mensaje: "Faltan los del medio, y (2x)³ es 2x · 2x · 2x = 8x³: el 2 también se eleva." },
    { expresion: "2x^3-6x^2+6x-1", codigo: "E-P1", mensaje: "(2x)³ = 8x³ y (2x)² = 4x²: el 2 también se eleva." },
    { expresion: "8x^3-6x^2+6x-1", codigo: "E-P1", mensaje: "El segundo es 3 · (2x)² · (−1), y (2x)² = 4x²: da −12x²." },
    { expresion: "8x^3+12x^2+6x+1", codigo: "E-P6s", mensaje: "Ese es (2x + 1)³. Con resta, los signos se alternan: más, menos, más, menos." },
    { expresion: "8x^3-12x^2-6x-1", codigo: "E-P6s", mensaje: "El tercero lleva (−1)² = 1, positivo: +6x." },
    { expresion: "8x^3-12x^2+6x+1", codigo: "E-P6s", mensaje: "El último es (−1)³ = −1: tres signos menos dan menos." },
  ],
};
function P3Solo({ listo }) {
  const [bien, setBien] = useState(false);
  return (
    <>
      <div className="pc-pizarra ea6-pizarra">
        <span className="pc-rotulo">Tú solo · cubo de un binomio</span>
        <p className="ea-linea ea-grande"><M t={`(2x - 1)^3`} /></p>
      </div>
      <p className="pc-texto">Los números van con el teclado de tu teléfono; las teclas de abajo traen x, ^ y los signos. Los términos, en el orden que quieras.</p>
      <EntradaMate q={Q("po6-q3")} datos={false} etiqueta="Sin paréntesis" placeholder="Ej.: a^3" teclas={TECLAS_POLI} ejercicio={P3_RES} onBien={() => { setBien(true); listo(); }} />
      {bien && (
        <AlaVista>
          <Ficha clase="po6-ficha" titulo="Cubo de un binomio" boton="Ver la ficha: cubo de un binomio"
            definicion={<>Es un producto notable: siempre <strong>cuatro términos</strong>, con 1, 3, 3, 1 adelante.
              <span className="nr-sin-corte po6-def-f"><M t="(a + b)^3 = a^3 + 3a^2b + 3ab^2 + b^3" /></span>
              <span className="nr-sin-corte po6-def-f"><M t="(a - b)^3 = a^3 - 3a^2b + 3ab^2 - b^3" /></span>
              Con resta, los signos se <strong>alternan</strong>.</>}
            ejemplos={[
              { tex: "(x + 1)^3 = x^3 + 3x^2 + 3x + 1", nota: "1, 3, 3, 1 a la vista." },
              { tex: "(x - 5)^3 = x^3 - 15x^2 + 75x - 125", nota: "(−5)² = 25 es positivo: +75x." },
              { tex: "(3x + 1)^3 = 27x^3 + 27x^2 + 9x + 1", nota: "(3x)³ = 27x³." },
            ]}
            contraejemplos={[
              { tex: "(x + 5)^3", nota: "No da x³ + 125: faltan los dos del medio." },
              { tex: "(x - 5)^3", nota: "No da x³ − 15x² − 75x − 125: el tercero es +75x." },
              { tex: "(x + 5)(x - 5)", nota: "No es un cubo: son dos factores, suma por diferencia." },
            ]} />
        </AlaVista>
      )}
    </>
  );
}

export const P6 = {
  id: "pc-po-a06-cubo-binomio",
  etiqueta: "precalculo/cubo-binomio",
  titulo: "Cubo de un binomio",
  pantallas: [
    { C: P1Caja, titulo: "La caja de Teo" },
    { C: P2Ejemplo, titulo: "Con resta, los signos se alternan" },
    { C: P3Solo, titulo: "Ahora lo desarrollas tú" },
  ],
};

export default function P6CuboBinomio(props) {
  return <Aprender rotulo="Operaciones con polinomios · P6" titulo={P6.titulo} etiqueta={P6.etiqueta} pantallas={P6.pantallas} {...props} />;
}
