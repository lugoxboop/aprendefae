import { useEffect, useRef, useState } from "react";
import Aprender from "../comun/Aprender.jsx";
import Mascota from "../../components/Mascota.jsx";
import PasoAPaso from "../comun/PasoAPaso.jsx";
import { Autoexplicacion, Banda, EntradaMate, Enunciado, Ficha, M, Q } from "../comun/piezas.jsx";
import { AlaVista } from "../numeros-reales/N4Jerarquia.jsx";
import { AlaVistaTras } from "../polinomios/P2MonomioPolinomio.jsx";
import { PrediccionVista } from "../expresiones-racionales/R3Multiplicar.jsx";
import { FinTras, suave, verAhora } from "./Q2Lineales.jsx";
import { A, B, C, L, texEc } from "./Q10Discriminante.jsx";
import "../numeros-reales/numeros-reales.css";
import "./ecuaciones.css";

/*
 * Q11 · Elegir el método   concepto: precalculo/elegir-metodo-cuadratica   id: pc-ec-a11-elegir-metodo
 * Plan: temas/precalculo/ecuaciones/plan.md (Q11). Subtema: cuadraticas (sesión 25).
 * Bases: Q6 (producto cero, F10), Q7 (perder soluciones), Q8 (completar el cuadrado), Q9 (fórmula).
 * Idea: una cuadrática se puede resolver por cuatro caminos (raíz cuadrada, factorizar, completar el
 *   cuadrado, fórmula cuadrática). La fórmula sirve SIEMPRE; los otros tres sirven rápido cuando la
 *   ecuación tiene su forma. Se mira la forma en orden y se para en el primer «sí».
 * Lo que confunde (plan): usar siempre la fórmula, o el último método visto.
 * Formato (plan): DIAGRAMA de decisión (como F9 del piloto) que se recorre con ecuaciones MEZCLADAS.
 *   P1 predice y revela (problema antes, ec11-q1): Teo usa la fórmula en 3x² = 75 «porque con x² siempre
 *      va la fórmula»; Sofía divide entre 3 y saca raíz. Los dos llegan a ±5; el de Sofía en dos renglones.
 *   P2 ejemplo completo: el diagrama recorrido en x² − 3x − 10 = 0 (para en «¿se factoriza?»).
 *   P3 falta: el estudiante recorre el diagrama en 2x² + 5x − 1 = 0 (Sí/No) con autoexplicación en
 *      «completar» (ec11-q2: a = 2 obliga a dividir) → llega a la fórmula.
 *   P4 mezclados (práctica intercalada): cuatro ecuaciones, una por método, en desorden (ec11-q3 a q6).
 *   P5 tú solo: 2(x − 1)² = 18 → 4 y −2 (ec11-q7) + camino y ficha.
 * Nombres de los métodos y sus «cuándo», iguales a los del Hacer h08 de Gen («un cuadrado = número»,
 *   «a = 1 y b par», «siempre sirve»). Colores (plan §6): x² violeta, término en x cian, constante ámbar;
 *   la operación a los dos lados en rosa. Nunca solo color: cada método lleva su nombre.
 * Fidelidad: los cuatro caminos dan las mismas soluciones (se comprueba); «más corto» es criterio
 *   práctico y se dice así, no una regla. «Se factoriza fácil» = con enteros a la vista (factor común o
 *   dos números): si no aparecen pronto, se sigue al siguiente método, que también sirve.
 * Mascotas: solo el gato que comprueba con números (P1), como en Q1–Q10.
 * Números distintos de h08 de Gen ((x − 3)² = 25, x² − 7x + 12, x² + 8x = 20, 6x² − x − 2, x² = 5x,
 *   4x² = 9) y de Q6–Q10.
 * Respaldo: práctica intercalada para aprender a elegir (Rohrer y Taylor, 2007); comparar soluciones
 *   lado a lado (Rittle-Johnson y Star, 2007); ejemplo que se retira con autoexplicación (Renkl y
 *   Atkinson, 2003); predice y revela contra «siempre la fórmula» (criterio propio sobre el plan).
 * Fuente: Stewart, Redlin y Watson, Precálculo 6.ª ed., §1.5 (cuadráticas por factorización, por raíz
 *   cuadrada, completando el cuadrado y con la fórmula cuadrática); sílabo FIGO201I, sesión 25.
 */

const fr = (n, d) => `\\dfrac{${n}}{${d}}`;
const O = "\\;\\text{o}\\;";
const t = (k, tex) => ({ k, tex });
const TECLAS_LISTA = [{ v: ", ", l: ",", a: "Coma" }, { v: "−", l: "−", a: "Menos" }, { v: "⌫", l: "⌫", a: "Borrar" }];

/* Ecuaciones de la pieza, término a término en su color. */
const EC = {
  p1: `${A("3x^2")} = ${C(75)}`,
  p2: texEc(1, -3, -10),
  p3: texEc(2, 5, -1),
  mx1: texEc(1, -1, -12),
  mx2: `(${B("x")} + ${C(2)})^2 = ${C(9)}`,
  mx3: texEc(3, -2, -4),
  mx4: `${A("x^2")} + ${B("4x")} = ${C(1)}`,
  p5: `${C(2)}(${B("x")} - ${C(1)})^2 = ${C(18)}`,
};

/* ── El diagrama: cuatro preguntas en orden; se para en el primer «sí» ── */
export const METODOS = [
  { id: "raiz", pregunta: "¿Es un cuadrado = número?", cuando: <>como <span className="ec-sin-corte"><M t={`${A("x^2")} = ${C(25)}`} /></span> o <span className="ec-sin-corte"><M t={`(${B("x")} + ${C(5)})^2 = ${C(4)}`} /></span></>, metodo: "Raíz cuadrada" },
  { id: "factorizar", pregunta: "¿Se factoriza fácil?", cuando: "con 0 a un lado: factor común, o dos números", metodo: "Factorizar" },
  { id: "completar", pregunta: "¿a = 1 y b par?", cuando: "la esquina (b/2)² sale entera", metodo: "Completar el cuadrado" },
  { id: "formula", pregunta: "Si no:", cuando: "siempre sirve", metodo: "Fórmula cuadrática" },
];

/* actual: la pregunta que se mira (0–3) · sale: el índice donde se paró (el «sí»), o null. */
export function DiagramaMetodo({ actual = -1, sale = null, titulo = "Para elegir, en orden" }) {
  return (
    <div className="pc-pizarra ec11-diag">
      <span className="pc-rotulo ec11-rotulo">{titulo}</span>
      <ol aria-label="Diagrama para elegir el método: cuatro preguntas en orden; se para en el primer sí">
        {METODOS.map((m, i) => {
          const estado = sale === i ? "sale" : sale != null && i > sale ? "luego" : i < actual || (sale != null && i < sale) ? "no" : i === actual ? "actual" : "luego";
          return (
            <li key={m.id} data-estado={estado} aria-current={estado === "actual" ? "step" : undefined}>
              <span className="ec11-num" aria-hidden="true">{estado === "no" ? "✕" : i + 1}</span>
              <span className="ec11-preg"><strong>{m.pregunta}</strong><small>{m.cuando}</small></span>
              <span className="ec11-met">{i < 3 && <span className="ec11-si">Sí →</span>}{m.metodo}</span>
              {estado === "no" && <span className="ec11-sr">: no</span>}
              {estado === "sale" && <span className="ec11-sr">: sí, este método</span>}
            </li>
          );
        })}
      </ol>
    </div>
  );
}

function useFases(n, disparo, esperas) {
  const [fase, setFase] = useState(0);
  useEffect(() => {
    if (!disparo || fase >= n) return undefined;
    const tt = setTimeout(() => setFase((f) => f + 1), suave() ? esperas[fase] : 40);
    return () => clearTimeout(tt);
  }, [disparo, fase]); // eslint-disable-line react-hooks/exhaustive-deps
  return fase;
}

/* ── P1 · ¿Siempre la fórmula? (predice y revela, problema antes) ───── */
function P1Dos({ listo }) {
  const q = Q("ec11-q1");
  const [elegida, setElegida] = useState(null);
  /* 1: Sofía · 2: Teo · 3: el gato */
  const fase = useFases(3, elegida, [1200, 2200, 2200]);
  const refs = [useRef(null), useRef(null), useRef(null)];
  useEffect(() => { if (fase >= 1) { const tt = verAhora(refs[fase - 1].current, fase === 1 ? "start" : "end", 100); return () => clearTimeout(tt); } return undefined; }, [fase]); // eslint-disable-line react-hooks/exhaustive-deps
  return (
    <>
      <div className="pc-pizarra ec-lista">
        <span className="pc-rotulo">La misma ecuación, dos hojas</span>
        <p className="ec-centro ec-grande"><span className="ec-sin-corte"><M t={EC.p1} /></span></p>
        <p className="ec-nota ec-centro-txt">Teo: «Con x², siempre la fórmula». Sofía: «Yo divido entre 3 y saco raíz».</p>
      </div>
      <Enunciado q={q} datos={false} />
      <PrediccionVista q={q} onElegir={(o) => setElegida((e) => e || o)} />
      <div ref={refs[0]} style={{ scrollMarginTop: 100, scrollMarginBottom: 96 }}>
        {fase >= 1 && (
          <div className="pc-pizarra ec-lista ec-entra">
            <span className="pc-rotulo ec11-rotulo">Sofía · raíz · 2 renglones</span>
            <ol>
              <li><span className="ec-sin-corte"><M t={`${A("x^2")} = ${C(25)}`} /></span><span className="ec-op-chica">÷ 3 a los dos lados</span></li>
              <li><span className="ec-sin-corte"><M t={`${B("x")} = \\pm 5`} /></span><span className="ec-op-neutra">raíz, con ±</span></li>
            </ol>
          </div>
        )}
      </div>
      <div ref={refs[1]} style={{ scrollMarginBottom: 96 }}>
        {fase >= 2 && (
          <div className="pc-pizarra ec-lista ec-entra">
            <span className="pc-rotulo ec11-rotulo">Teo · fórmula · 4 renglones</span>
            <ol>
              <li><span className="ec-sin-corte"><M t={texEc(3, 0, -75)} /></span><span className="ec-op-chica">− 75</span></li>
              <li><span className="ec-sin-corte"><M t={`${L("a")} = ${A(3)},\\ ${L("b")} = ${B(0)},\\ ${L("c")} = ${C("-75")}`} /></span></li>
              <li><span className="ec-sin-corte"><M t={`${L("x")} = ${fr(`${B(0)} \\pm \\sqrt{0 + 900}`, A(6))}`} /></span></li>
              <li><span className="ec-sin-corte"><M t={`${L("x")} = \\pm ${fr(30, 6)} = \\pm 5`} /></span></li>
            </ol>
          </div>
        )}
      </div>
      <div ref={refs[2]} style={{ scrollMarginBottom: 96 }}>
        {fase >= 3 && (
          <div className="pc-pizarra ec-lista ec-entra">
            <div className="pc-fila-mascota ec-gato">
              <Mascota especie="gato" puestos={["gafas"]} tamano={56} animo="tranquila" titulo="El gato, que comprueba con números" />
              <p className="ec-nota">Comprueba las dos en 3x² = 75:</p>
            </div>
            <p className="ec-centro ec10-pruebas"><span className="ec-sin-corte"><M t={`3 \\cdot 5^2 = 75`} /></span><span className="ec-sin-corte"><M t={`3 \\cdot (-5)^2 = 75`} /></span></p>
          </div>
        )}
      </div>
      {fase >= 3 && (
        <AlaVistaTras ms={1800}>
          <p className="pc-porque">La fórmula sirve <strong>siempre</strong>, pero aquí no hay término en x: queda un cuadrado igual a un número, y la raíz llega en dos renglones. La <strong>forma</strong> de la ecuación dice qué camino es corto.</p>
          <FinTras ms={1200} listo={listo} />
        </AlaVistaTras>
      )}
    </>
  );
}

/* ── P2 · Ejemplo completo: el diagrama en x² − 3x − 10 = 0 ─────────── */
const P2_PASOS = [
  { partes: [t("e", EC.p2)], lectura: "x al cuadrado menos 3 x menos 10 igual a 0", sale: null, actual: 0,
    porque: <>Pregunta 1: ¿es un cuadrado = número? <strong>No</strong>: tiene el término <M t={B("-3x")} />. Se pasa a la 2.</> },
  { partes: [t("f", `(${B("x")} - ${C(5)})(${B("x")} + ${C(2)}) = 0`)], lectura: "x menos 5, por x más 2, igual a 0", sale: 1, actual: 1,
    porque: <>Pregunta 2: ¿se factoriza fácil? <strong>Sí</strong>: <span className="ec-sin-corte"><M t={`-5 \\cdot 2 = ${C("-10")}`} /></span> y <span className="ec-sin-corte"><M t={`-5 + 2 = ${B("-3")}`} /></span>. Al primer sí se para: factorizar.</> },
  { partes: [t("s", `${B("x")} = 5 ${O} ${B("x")} = -2`)], lectura: "x igual a 5 o x igual a menos 2", sale: 1, actual: 1,
    porque: "Producto cero: si un producto da 0, uno de los factores es 0. Las preguntas 3 y 4 no hicieron falta." },
];
function P2Completo({ listo }) {
  const [i, setI] = useState(0);
  const p = P2_PASOS[i];
  return (
    <>
      <p className="pc-contexto">Se miran las cuatro preguntas <strong>en orden</strong>, y se para en el primer sí.</p>
      <DiagramaMetodo actual={p.actual} sale={p.sale} />
      <div className="ec-pasos-largos"><PasoAPaso pasos={P2_PASOS} onPaso={setI} onFin={listo} /></div>
    </>
  );
}

/* ── P3 · Recórrelo tú: 2x² + 5x − 1 = 0 ──────────────────────────── */
const P3_NO = [
  { si: "Tiene el término 5x: no queda un cuadrado solo igual a un número.", no: "Bien: tiene el término 5x." },
  { si: "Busca dos enteros que den 2 · (−1) = −2 y sumen 5: 2 y −1 suman 1; −2 y 1 suman −1. Ninguno sirve.", no: "Bien: ningún par de enteros da −2 y suma 5." },
];
function P3Recorre({ listo }) {
  const [nodo, setNodo] = useState(0); /* 0, 1: Sí/No · 2: autoexplicación · 3: fórmula */
  const [aviso, setAviso] = useState(null);
  const refAviso = useRef(null);
  const refFin = useRef(null);
  useEffect(() => { if (aviso) { const tt = verAhora(refAviso.current, "nearest", 80); return () => clearTimeout(tt); } return undefined; }, [aviso]);
  const refAuto = useRef(null);
  useEffect(() => { if (nodo === 2) { const tt = verAhora(refAuto.current, "start", 500); return () => clearTimeout(tt); } return undefined; }, [nodo]);
  useEffect(() => { if (nodo === 3) { const tt = verAhora(refFin.current, "start", 300); return () => clearTimeout(tt); } return undefined; }, [nodo]);
  const responder = (si) => {
    if (si) { setAviso({ tipo: "error", texto: P3_NO[nodo].si }); return; }
    setAviso({ tipo: "bien", texto: P3_NO[nodo].no });
    setNodo((n) => n + 1);
  };
  return (
    <>
      <div className="pc-pizarra ec-sim">
        <span className="pc-rotulo">Recórrelo tú</span>
        <p className="ec-centro ec-grande"><span className="ec-sin-corte"><M t={EC.p3} /></span></p>
      </div>
      {nodo < 2 && (
        <div className="ec11-sino" role="group" aria-label={METODOS[nodo].pregunta}>
          <p className="pc-pregunta">Pregunta {nodo + 1}: {METODOS[nodo].pregunta}</p>
          <div className="ec11-botones">
            <button type="button" className="pc-boton pc-boton-2" onClick={() => responder(true)}>Sí</button>
            <button type="button" className="pc-boton pc-boton-2" onClick={() => responder(false)}>No</button>
          </div>
        </div>
      )}
      <div ref={refAviso} style={{ scrollMarginBottom: 96 }}>
        {aviso && nodo < 3 && <Banda tipo={aviso.tipo}>{aviso.texto}</Banda>}
      </div>
      <DiagramaMetodo actual={nodo} sale={nodo === 3 ? 3 : null} />
      {nodo === 2 && (
        <div ref={refAuto} className="ec-entra" style={{ scrollMarginTop: 100, scrollMarginBottom: 96 }}>
          <Autoexplicacion q={Q("ec11-q2")} onBien={() => setTimeout(() => { setAviso(null); setNodo(3); }, suave() ? 1600 : 40)} />
        </div>
      )}
      <div ref={refFin} style={{ scrollMarginTop: 100, scrollMarginBottom: 96 }}>
        {nodo === 3 && (
          <div className="pc-pizarra ec-lista ec-entra">
            <span className="pc-rotulo ec11-rotulo">Pregunta 4 · fórmula cuadrática</span>
            <ol>
              <li><span className="ec-sin-corte"><M t={`D = ${B(25)} + 8 = 33`} /></span></li>
              <li><span className="ec-sin-corte"><M t={`${L("x")} = ${fr(`${B(-5)} \\pm \\sqrt{33}`, A(4))}`} /></span></li>
            </ol>
            <p className="ec-nota">Los otros tres no servían fácil; la fórmula sí, siempre. Aquí es el camino corto.</p>
            <FinTras ms={1400} listo={listo} />
          </div>
        )}
      </div>
    </>
  );
}

/* ── P4 · Mezclados: una ecuación por método, en desorden ──────────── */
const MEZCLA = [
  { q: "ec11-q3", tex: EC.mx1, sale: 1, paso: `(${B("x")} - ${C(4)})(${B("x")} + ${C(3)}) = 0`, fin: "x = 4 o x = −3" },
  { q: "ec11-q4", tex: EC.mx2, sale: 0, paso: `${B("x")} + ${C(2)} = \\pm ${C(3)}`, fin: "x = 1 o x = −5" },
  { q: "ec11-q5", tex: EC.mx3, sale: 3, paso: `${L("x")} = ${fr(`${B(2)} \\pm \\sqrt{52}`, A(6))}`, fin: "D = 4 + 48 = 52" },
  { q: "ec11-q6", tex: EC.mx4, sale: 2, paso: `(${B("x")} + ${C(2)})^2 = ${C(5)}`, op: "+ 4 a los dos lados", fin: "x + 2 = ±√5" },
];
function P4Mezcla({ listo }) {
  const [k, setK] = useState(0);
  const [bien, setBien] = useState(false);
  const it = MEZCLA[k];
  const refPaso = useRef(null);
  const refArriba = useRef(null);
  useEffect(() => { if (bien) { const tt = verAhora(refPaso.current, "end", 700); return () => clearTimeout(tt); } return undefined; }, [bien]);
  const seguir = () => { setBien(false); setK(k + 1); verAhora(refArriba.current, "start", 60); };
  return (
    <>
      <div ref={refArriba} style={{ scrollMarginTop: 100 }}>
        <p className="pc-contexto">Cuatro ecuaciones, mezcladas. Ecuación {k + 1} de {MEZCLA.length}:</p>
        <div className="pc-pizarra ec-sim">
          <p className="ec-centro ec-grande"><span className="ec-sin-corte"><M t={it.tex} /></span></p>
        </div>
      </div>
      <div key={it.q}><Autoexplicacion q={Q(it.q)} onBien={() => setBien(true)} /></div>
      <div ref={refPaso} style={{ scrollMarginBottom: 96 }}>
        {bien && (
          <div className="ec-entra">
            <DiagramaMetodo sale={it.sale} titulo="Dónde se para" />
            <div className="pc-pizarra ec-lista">
              <span className="pc-rotulo">Primer paso</span>
              <p className="ec-centro"><span className="ec-sin-corte"><M t={it.paso} /></span>{it.op && <> <span className="ec-op-chica">{it.op}</span></>}</p>
              <p className="ec-nota ec-centro-txt">{it.fin}</p>
            </div>
            {k < MEZCLA.length - 1
              ? <div className="ec11-seguir"><button type="button" className="pc-boton" onClick={seguir}>Siguiente ecuación</button></div>
              : <FinTras ms={900} listo={listo} />}
          </div>
        )}
      </div>
    </>
  );
}

/* ── P5 · Tú solo + ficha ─────────────────────────────────────────── */
const leerLista = (s) => {
  const partes = String(s).replace(/−/g, "-").split(/[,;]|\by\b|\bo\b/).map((x) => x.replace(/x\s*=/gi, "").trim()).filter(Boolean);
  const nums = partes.map((x) => (/^-?\d+([.,]\d+)?$/.test(x) ? Number(x.replace(",", ".")) : NaN));
  return nums.some(Number.isNaN) ? null : nums;
};
const sinMenos = (v) => String(v).replace(/-/g, "−");
const izqP5 = (v) => 2 * (v - 1) * (v - 1);
const P5_RES = {
  respuesta: "4, -2", pideFactorizada: false,
  alAcertar: "Eso: (x − 1)² = 9, x − 1 = ±3, así que x = 4 o x = −2.",
  revisor: (escrito) => {
    const l = leerLista(escrito);
    if (!l || !l.length) return { estado: "ilegible", mensaje: "No alcanzo a leerlas. Escribe los números separados por una coma, por ejemplo 3, −8." };
    const malo = l.find((v) => izqP5(v) !== 18);
    if (malo !== undefined) {
      if (malo === 10 || malo === -8) return { estado: "error", mensaje: "Falta la raíz: (x − 1)² = 9 da x − 1 = ±3, no ±9." };
      return { estado: "error", mensaje: `Con x = ${sinMenos(malo)} no cumple: 2(x − 1)² da ${sinMenos(izqP5(malo))}, no 18.` };
    }
    const hay = new Set(l);
    if (hay.has(4) && hay.has(-2)) return { estado: "bien" };
    if (hay.has(4)) return { estado: "error", mensaje: "x = 4 cumple, pero falta una: la raíz lleva ±. x − 1 = −3 también." };
    return { estado: "error", mensaje: "x = −2 cumple, pero falta una: x − 1 = +3 también." };
  },
};
function P5Solo({ listo }) {
  const [bien, setBien] = useState(false);
  return (
    <>
      <div className="pc-pizarra ec-sim">
        <span className="pc-rotulo">Tu ecuación</span>
        <p className="ec-centro ec-grande"><span className="ec-sin-corte"><M t={EC.p5} /></span></p>
      </div>
      <DiagramaMetodo titulo="El diagrama, de apoyo" />
      <EntradaMate q={Q("ec11-q7")} etiqueta="Tus soluciones" teclas={TECLAS_LISTA} placeholder="Por ejemplo 3, −8" ejercicio={P5_RES} onBien={() => { setBien(true); listo(); }} />
      {bien && (
        <AlaVista>
          <div className="pc-pizarra ec-lista">
            <span className="pc-rotulo">Un camino · raíz cuadrada</span>
            <ol>
              <li><span className="ec-sin-corte"><M t={`(${B("x")} - ${C(1)})^2 = ${C(9)}`} /></span><span className="ec-op-chica">÷ 2 a los dos lados</span></li>
              <li><span className="ec-sin-corte"><M t={`${B("x")} - ${C(1)} = \\pm ${C(3)}`} /></span><span className="ec-op-neutra">raíz, con ±</span></li>
              <li><span className="ec-sin-corte"><M t={`${B("x")} = 4 ${O} ${B("x")} = -2`} /></span></li>
            </ol>
            <p className="ec-nota">Es un cuadrado igual a un número: la pregunta 1 ya dice sí.</p>
          </div>
          <Ficha titulo="Elegir el método" boton="Ver la ficha: elegir el método"
            definicion={<>Una ecuación cuadrática se resuelve por cuatro métodos, y todos dan las mismas soluciones. Se mira su forma en orden y se para en el primer sí:
              <span className="ec-tres">
                <span>Un cuadrado = número: raíz cuadrada, con ±.</span>
                <span>Se factoriza fácil: factorizar y producto cero.</span>
                <span>a = 1 y b par: completar el cuadrado.</span>
                <span>Si no: fórmula cuadrática, que siempre sirve.</span>
              </span></>}
            ejemplos={[
              { tex: EC.p1, nota: "Raíz cuadrada: x² = 25, x = ±5." },
              { tex: EC.p2, nota: "Factorizar: (x − 5)(x + 2) = 0." },
              { tex: EC.mx4, nota: "Completar: se suma 4, (x + 2)² = 5." },
              { tex: EC.p3, nota: "Fórmula: ningún atajo sirve fácil." },
            ]}
            contraejemplos={[
              { tex: `${B("x")} + ${C(2)} = ${C(3)}`, nota: "Mal en (x + 2)² = 9: falta el −. La raíz lleva ±: x + 2 = −3 también." },
              { tex: `${B("x")} = ${C(7)}`, nota: "Mal en x² = 7x: dividir entre x pierde x = 0. Mejor factorizar: x(x − 7) = 0." },
              { tex: EC.mx2, nota: "Desarrollarla y usar la fórmula sirve, pero es largo: la raíz es directa." },
            ]} />
        </AlaVista>
      )}
    </>
  );
}

export const Q11 = {
  id: "pc-ec-a11-elegir-metodo",
  etiqueta: "precalculo/elegir-metodo-cuadratica",
  titulo: "Elegir el método",
  pantallas: [
    { C: P1Dos, titulo: "Dos hojas, un resultado" },
    { C: P2Completo, titulo: "El diagrama, en orden" },
    { C: P3Recorre, titulo: "Recórrelo tú" },
    { C: P4Mezcla, titulo: "Mezcladas" },
    { C: P5Solo, titulo: "Tú solo" },
  ],
};

export default function Q11ElegirMetodo(props) {
  return <Aprender rotulo="Ecuaciones · Q11" titulo={Q11.titulo} etiqueta={Q11.etiqueta} pantallas={Q11.pantallas} {...props} />;
}
