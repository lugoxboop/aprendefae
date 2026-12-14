import { useEffect, useRef, useState } from "react";
import Aprender from "../comun/Aprender.jsx";
import PasoAPaso from "../comun/PasoAPaso.jsx";
import { Autoexplicacion, EntradaMate, Enunciado, Ficha, M, Q } from "../comun/piezas.jsx";
import { AlaVista } from "../numeros-reales/N4Jerarquia.jsx";
import { PrediccionAVista } from "../expresiones-algebraicas/A8Cero.jsx";
import { AlaVistaTras } from "./P2MonomioPolinomio.jsx";
import { Galera, dividirLarga, fasesDe } from "./P9DivisionLarga.jsx";
import "../numeros-reales/numeros-reales.css";
import "../expresiones-algebraicas/expresiones-algebraicas.css";
import "./polinomios.css";

/*
 * P10 · Algoritmo de la división   concepto: precalculo/algoritmo-division   id: pc-po-a10-algoritmo-division
 * Plan: temas/precalculo/polinomios/plan.md (P10). Subtema: division (sesiones 12 y 16 del sílabo).
 * Bases: P9 (división larga: de ahí salen cociente y residuo) y P3 (polinomio por polinomio: la comprobación).
 * Idea: dividendo = divisor · cociente + residuo, con grado del residuo MENOR que el del divisor. Las dos
 *   condiciones juntas: la igualdad dice que las cuentas cuadran; el grado dice que ya no cabe otra vuelta.
 * Lo que confunde (plan): creer que la división «salió mal» si queda residuo; no comprobar. Y (h09 de Gen)
 *   parar antes: la igualdad sola también cuadra con una división a medias.
 * Formato (plan): FICHA + COMPROBACIÓN multiplicando como en P3. Decisión: la comprobación va como ejemplo
 *   animado (PasoAPaso: cada producto SALE de su término y el residuo VIAJA a sumarse) y no en la tabla de P3,
 *   porque la tabla pinta por grado y aquí los colores son de la división (divisor rosa, cociente cian,
 *   residuo ámbar, dividendo en tinta; plan §6). La multiplicación es la misma de P3.
 *   P1 predice y revela: Teo dividió x² + 7x + 9 entre x + 4 (cociente x + 3, residuo −3) y comprueba;
 *      rejilla 2×2 (número 9/12 × término 7x/12x). Paralelo con 17 = 5 · 3 + 2.
 *   P2 ¿quién tiene razón?: Sofía para (x³ + 2x² + 5) ÷ (x² + 1) con residuo 2x² − x + 5 (la igualdad cuadra);
 *      Teo dice que falta una vuelta. Al acertar, la galera de P9 sigue: x + 2, residuo −x + 3.
 *   P3 te toca: compruebas (3x² + 4x − 2) ÷ (x + 2) = 3x − 2, residuo 2 (escribes el producto) y, tú solo,
 *      reconstruyes el dividendo: divisor x − 1, cociente x² + 4, residuo 5 → x³ − x² + 4x + 1. Ficha con el
 *      puente a la división sintética y el teorema del residuo (F12): con x = 1, el divisor vale 0 y P(1) = 5.
 * Números distintos de h09 de Gen ((x + 2)(x + 3) + 1, (x − 1)², x³ + x² + 2 entre x², (x + 1)(2x − 1) + 2,
 *   (x + 2)²), del video de Jane ((2x² + 5x − 1) ÷ (x + 3)) y de P9.
 * Respaldo: comparar con el procedimiento de números (Rittle-Johnson y Star, 2007); problema antes de la
 *   explicación (Kapur, 2008); ejemplos contrastados, «¿quién tiene razón?» (Große y Renkl, 2007); la
 *   comprobación como práctica de recuperación de P3 (Roediger y Karpicke, 2006); segmentación (Mayer, 2009).
 * Fidelidad: Stewart, Redlin y Watson, Precálculo 6.ª ed., §3.2 (algoritmo de la división y teorema del
 *   residuo); sílabo FIGO201I, sesiones 12 y 16.
 */

const suave = () => window.matchMedia?.("(prefers-reduced-motion: no-preference)").matches;
const fac = (s) => `\\htmlClass{t-fac}{${s}}`;
const lin = (s) => `\\htmlClass{t-lin}{${s}}`;
const res = (s) => `\\htmlClass{t-cte}{${s}}`;
const t = (k, tex, extra = {}) => ({ k, tex, ...extra });
const op = (k, o) => ({ k, op: o });
const dos = (a, b) => `\\begin{aligned}&${a}\\\\&= ${b}\\end{aligned}`;
const TECLAS_POLI = [
  { v: "x", l: "x" }, { v: "^", l: "^" }, { v: "+", l: "+" }, { v: "−", l: "−" }, { v: "⌫", l: "⌫", a: "Borrar" },
];
const Leyenda = () => (
  <p className="po9-leyenda"><span className="t-fac">divisor</span> · <span className="t-lin">cociente</span> · <span className="t-cte">residuo</span> · dividendo</p>
);

/* ── P1 · ¿Salió mal? Teo comprueba (x² + 7x + 9) ÷ (x + 4) ─────────────── */
const PASOS_P1 = [
  { lectura: "x más 4 por x más 3, más menos 3",
    partes: [t("d", `(${fac("x + 4")})`), t("c", `(${lin("x + 3")})`), op("o", "+"), t("r", `(${res("-3")})`)],
    porque: "Divisor por cociente, más el residuo. Como con números: 17 ÷ 5 da 3 y sobran 2, y 5 · 3 + 2 = 17." },
  { lectura: "x al cuadrado más 3 x más 4 x más 12, más menos 3",
    partes: [t("p1", "x^2", { desde: "d" }), op("o1", "+"), t("p2", "3x", { desde: "c" }), op("o2", "+"), t("p3", "4x", { desde: "d" }), op("o3", "+"), t("p4", "12", { desde: "c" }),
      op("o", "+"), t("r", `(${res("-3")})`)],
    porque: "Cada término del divisor por cada término del cociente, como en P3: cuatro productos." },
  { lectura: "x al cuadrado más 7 x más 12, más menos 3",
    partes: [t("p1", "x^2"), op("o1", "+"), t("s", "7x", { desde: "p3" }), op("o3", "+"), t("p4", "12"), op("o", "+"), t("r", `(${res("-3")})`)],
    porque: "3x + 4x = 7x. Esto es solo divisor · cociente: todavía no es el dividendo." },
  { lectura: "x al cuadrado más 7 x más 9",
    partes: [t("p1", "x^2"), op("o1", "+"), t("s", "7x"), op("o3", "+"), t("n", "9", { desde: "r" }), t("ok", "\\;\\checkmark")],
    porque: "El −3 se suma al 12: queda 9. Es el dividendo, x² + 7x + 9: la división de Teo está bien." },
];
function P1Comprueba({ listo }) {
  const q = Q("po10-q1");
  const [op1, setOp] = useState(null);
  const [fin, setFin] = useState(false);
  return (
    <>
      <Enunciado q={q} datos={false} />
      <PrediccionAVista q={q} tex={q.opciones.map((o) => o.texto.replace(/x²/g, "x^2"))} onElegir={(o) => setOp((e) => e || o)} />
      {op1 && (
        <AlaVistaTras ms={1500}>
          <div className="nr-n9-pasos po1-pasos">
            <p className="pc-contexto">La comprobación de Teo, paso por paso. <span className="po8-leyenda-in"><span className="t-fac">divisor</span> · <span className="t-lin">cociente</span> · <span className="t-cte">residuo</span></span></p>
            <PasoAPaso pasos={PASOS_P1} onFin={() => { setFin(true); listo(); }} />
          </div>
        </AlaVistaTras>
      )}
      {fin && (
        <AlaVista>
          <p className="pc-porque">Un residuo no es un error: es lo que le falta a divisor · cociente para llegar al dividendo. <strong>Dividendo = divisor · cociente + residuo</strong>, como 17 = 5 · 3 + 2.</p>
        </AlaVista>
      )}
    </>
  );
}

/* ── P2 · ¿Quién tiene razón? Sofía para antes en (x³ + 2x² + 5) ÷ (x² + 1) ── */
const D2 = [1, 2, 0, 5], d2 = [1, 0, 1];
const F2 = fasesDe(dividirLarga(D2, d2));
const PARA_SOFIA = F2.findIndex((f) => f.k === 0 && f.tipo === "baja");
function P2Grado({ listo }) {
  const [ok, setOk] = useState(false);
  const [fase, setFase] = useState(PARA_SOFIA);
  const [cierre, setCierre] = useState(false);
  const piz = useRef(null);
  useEffect(() => {
    if (!ok) return undefined;
    if (fase >= F2.length - 1) { const tt = setTimeout(() => setCierre(true), suave() ? 3200 : 20); return () => clearTimeout(tt); }
    const tt = setTimeout(() => setFase(fase + 1), suave() ? 850 : 20);
    return () => clearTimeout(tt);
  }, [ok, fase]);
  /* La devolución verde se ve un momento; luego se sube a la galera y, ya a la vista, sigue la vuelta. */
  function acertar() {
    setTimeout(() => {
      piz.current?.scrollIntoView({ block: "start", behavior: suave() ? "smooth" : "auto" });
      setTimeout(() => setOk(true), suave() ? 700 : 20);
    }, suave() ? 1400 : 20);
  }
  return (
    <>
      <div className="pc-pizarra po9-pizarra" ref={piz} style={{ scrollMarginTop: 8 }} aria-live="polite">
        <span className="pc-rotulo">{ok ? "Una vuelta más" : "La división de Sofía"}</span>
        <Galera D={D2} d={d2} fase={fase} titulo={ok ? "División larga de x³ + 2x² + 5 entre x² + 1: cociente x + 2, residuo −x + 3" : "Sofía para tras una vuelta: cociente x, abajo queda 2x² − x + 5"} />
        <Leyenda />
        {!ok && (
          <p className="ea-linea po10-igualdad"><M t={`(${fac("x^2 + 1")})\\,${lin("x")} + (${res("2x^2 - x + 5")})`} /><br /><M t="= x^3 + 2x^2 + 5\;\checkmark" /></p>
        )}
        {ok && fase >= F2.length - 1 && (
          <p className="ea-linea po10-igualdad po10-aparece"><M t={`x^3 + 2x^2 + 5 = (${fac("x^2 + 1")})(${lin("x + 2")})`} /><br /><M t={`+ (${res("-x + 3")})`} /></p>
        )}
      </div>
      <Autoexplicacion q={Q("po10-q2")} datos={false} onBien={acertar} />
      {cierre && (
        <AlaVistaTras ms={300}>
          <p className="pc-porque">La igualdad sola no basta: también cuadraba a medias. El residuo, −x + 3, tiene grado 1, <strong>menor</strong> que el grado 2 del divisor: ahí sí se para.</p>
          <FinTras ms={1200} listo={listo} />
        </AlaVistaTras>
      )}
    </>
  );
}
function FinTras({ ms, listo }) {
  useEffect(() => { const tt = setTimeout(listo, ms); return () => clearTimeout(tt); }, []); // eslint-disable-line react-hooks/exhaustive-deps
  return null;
}

/* ── P3 · Te toca: compruebas una división y, tú solo, armas el dividendo ── */
const P3_PROD = {
  respuesta: "3x^2+4x-4", pideFactorizada: false,
  sinOperar: "\\(|\\*",
  mensajeSinOperar: "Es el mismo producto, pero aún sin multiplicar. Escríbelo sin paréntesis.",
  alAcertar: "Eso: 3x² − 2x + 6x − 4 = 3x² + 4x − 4. Falta el residuo.",
  errores: [
    { expresion: "3x^2-4", codigo: "E-P3", mensaje: "Solo multiplicaste primero por primero y último por último. Faltan x · (−2) y 2 · 3x." },
    { expresion: "3x^2+4x-2", codigo: "E-P10r", mensaje: "Ese ya trae sumado el residuo. Aquí va solo divisor · cociente: (x + 2)⁠(3x − 2)." },
    { expresion: "3x^2+8x-4", codigo: "E-P3s", mensaje: "Revisa el signo: x · (−2) = −2x, y −2x + 6x = 4x." },
    { expresion: "3x^2+4x+4", codigo: "E-P3c", mensaje: "Revisa el último: 2 · (−2) = −4." },
  ],
};
const P3_DIVIDENDO = {
  respuesta: "x^3-x^2+4x+1", pideFactorizada: false,
  sinOperar: "\\(|\\*",
  mensajeSinOperar: "Es el mismo polinomio, pero aún sin multiplicar. Escríbelo sin paréntesis.",
  alAcertar: "Eso: (x − 1)⁠(x² + 4) = x³ − x² + 4x − 4, y −4 + 5 = 1.",
  errores: [
    { expresion: "x^3-x^2+4x-4", codigo: "E-P10", mensaje: "Ese es solo divisor · cociente. Falta sumar el residuo: −4 + 5." },
    { expresion: "x^3-x^2+4x+9", codigo: "E-P10s", mensaje: "El residuo se suma: −4 + 5 = 1, no 4 + 5." },
    { expresion: "x^3+x^2+4x+1", codigo: "E-P3s", mensaje: "Revisa el signo: −1 · x² = −x²." },
    { expresion: "x^3+1", codigo: "E-P3", mensaje: "Faltan productos: x · 4 = 4x y −1 · x² = −x². Son cuatro productos." },
  ],
};
function P3TeToca({ listo }) {
  const [prod, setProd] = useState(false);
  const [suma, setSuma] = useState(false);
  const [dividendo, setDividendo] = useState(false);
  useEffect(() => {
    if (!prod) return undefined;
    const tt = setTimeout(() => setSuma(true), suave() ? 900 : 20);
    return () => clearTimeout(tt);
  }, [prod]);
  return (
    <>
      <div className="pc-pizarra ea6-pizarra">
        <span className="pc-rotulo">La división de Sofía</span>
        <p className="ea-linea po10-ficha-div"><M t={`(3x^2 + 4x - 2) \\div (${fac("x + 2")})`} /></p>
        <p className="po10-datos"><span>Cociente <M t={lin("3x - 2")} /></span><span>Residuo <M t={res("2")} /></span></p>
      </div>
      <EntradaMate q={Q("po10-q3")} datos={false} etiqueta="Divisor · cociente" placeholder="Escribe aquí" teclas={TECLAS_POLI} ejercicio={P3_PROD} onBien={() => setProd(true)} />
      {suma && (
        <AlaVista>
          <div className="pc-pizarra po10-suma" aria-live="polite">
            <span className="pc-rotulo">Más el residuo</span>
            <p className="ea-linea"><M t="3x^2 + 4x - 4" /> <span className="po10-viaja t-cte"><M t="+\,2" /></span></p>
            <p className="ea-linea po10-llega"><M t="= 3x^2 + 4x - 2\;\checkmark" /></p>
            <p className="po10-nota">Es el dividendo: la división de Sofía está bien. Y 2 tiene grado 0, menor que el de x + 2.</p>
          </div>
        </AlaVista>
      )}
      {suma && (
        <AlaVistaTras ms={2600}>
          <EntradaMate q={Q("po10-q4")} datos={false} etiqueta="El dividendo" placeholder="Escribe aquí" teclas={TECLAS_POLI} ejercicio={P3_DIVIDENDO} onBien={() => { setDividendo(true); listo(); }} />
        </AlaVistaTras>
      )}
      {dividendo && (
        <AlaVistaTras ms={900}>
          <p className="pc-porque">Con el algoritmo no hace falta repetir la división: se multiplica, se suma el residuo y se mira el grado.</p>
          <Ficha titulo="Algoritmo de la división" boton="Ver la ficha: algoritmo de la división"
            definicion={<>Al dividir un polinomio <strong>P(x)</strong> entre <strong>D(x)</strong> se obtienen un cociente <strong>Q(x)</strong> y un residuo <strong>R(x)</strong> con
              <span className="nr-sin-corte"> <M t={`P(x) = ${fac("D(x)")} \\cdot ${lin("Q(x)")} + ${res("R(x)")}`} /></span>,
              donde <strong>R(x)</strong> es 0 o tiene grado <strong>menor</strong> que <strong>D(x)</strong>. Se comprueba multiplicando y sumando el residuo.</>}
            ejemplos={[
              { tex: "17 = 5 \\cdot 3 + 2", nota: "Con números: el residuo 2 es menor que el divisor 5." },
              { tex: dos("x^2 + 7x + 9", "(x + 4)(x + 3) - 3"), nota: "El residuo −3 tiene grado 0, menor que 1." },
              { tex: dos("x^3 - x^2 + 4x + 1", "(x - 1)(x^2 + 4) + 5"), nota: "Con x = 1 el divisor vale 0 y queda P(1) = 5: el residuo. Es el teorema del residuo; se usa en factorización." },
            ]}
            contraejemplos={[
              { tex: dos("x^2 + 7x + 9", "(x + 4)(x + 3)"), nota: "No cuadra: (x + 4)⁠(x + 3) = x² + 7x + 12. Falta el residuo." },
              { tex: dos("x^3 + 2x^2 + 5", "(x^2 + 1)\\,x + (2x^2 - x + 5)"), nota: "La igualdad cuadra, pero el residuo tiene grado 2, igual al divisor: falta una vuelta." },
            ]} />
        </AlaVistaTras>
      )}
    </>
  );
}

export const P10 = {
  id: "pc-po-a10-algoritmo-division",
  etiqueta: "precalculo/algoritmo-division",
  titulo: "Algoritmo de la división",
  pantallas: [
    { C: P1Comprueba, titulo: "¿Salió mal la división?" },
    { C: P2Grado, titulo: "La división de Sofía" },
    { C: P3TeToca, titulo: "Ahora compruebas tú" },
  ],
};

export default function P10AlgoritmoDivision(props) {
  return <Aprender rotulo="Operaciones con polinomios · P10" titulo={P10.titulo} etiqueta={P10.etiqueta} pantallas={P10.pantallas} {...props} />;
}
