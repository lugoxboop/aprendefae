import { useEffect, useRef, useState } from "react";
import Aprender from "../comun/Aprender.jsx";
import Mascota from "../../components/Mascota.jsx";
import PasoAPaso from "../comun/PasoAPaso.jsx";
import { EntradaMate, Enunciado, Ficha, M, Q, Stepper } from "../comun/piezas.jsx";
import { AlaVista } from "../numeros-reales/N4Jerarquia.jsx";
import { AlaVistaTras } from "../polinomios/P2MonomioPolinomio.jsx";
import { PrediccionVista } from "../expresiones-racionales/R3Multiplicar.jsx";
import { RectaDominio } from "../expresiones-racionales/R1ExpresionRacional.jsx";
import { LIN_P } from "../../../temas/precalculo/ecuaciones/piezas/comun/lineal.js";
import { CTE, FinTras, LIN, ex, suave, verAhora } from "./Q2Lineales.jsx";
import { leerLista } from "./Q7PerderSoluciones.jsx";
import "../numeros-reales/numeros-reales.css";
import "../expresiones-racionales/expresiones-racionales.css";
import "./ecuaciones.css";

/*
 * Q12 · Ecuaciones con fracciones algebraicas y soluciones extrañas
 *   concepto: precalculo/ecuacion-racional   id: pc-ec-a12-ecuacion-racional
 * Plan: temas/precalculo/ecuaciones/plan.md (Q12). Subtema: aplicaciones (sesión 26).
 * Bases: Q3 (multiplicar todos los términos por el mínimo común denominador) y T5 R1 (el dominio: los
 *   valores que anulan un denominador quedan prohibidos) y R7 (común denominador con letras).
 * Idea: con x en un denominador, se multiplican los dos lados por el mínimo común denominador. Ese paso
 *   solo es equivalente si lo que se multiplica NO vale 0; con los valores prohibidos sí vale 0 y puede
 *   AGREGAR candidatos falsos (soluciones extrañas). Por eso se anotan los prohibidos al empezar y cada
 *   candidato se revisa contra ellos. (Es el espejo de Q7: dividir entre x puede quitar soluciones;
 *   multiplicar por una expresión con x puede agregarlas.)
 * Lo que confunde (plan, E-Q8): no comprobar; aceptar un valor que anula un denominador.
 * Formato (plan): ER + PyR «¿sirve x = 2?» con la restricción de T5 R1.
 *   P1 predice y revela (ec12-q1, problema antes): Teo multiplicó (x + 4)/(x − 2) = 6/(x − 2) + 2 por
 *      x − 2 y llegó a x = 2. El gato prueba valores de x en la original y en la multiplicada: con x = 2
 *      la nueva se cumple, la original pide 6/0 (no existe). En la original la izquierda siempre vale 1
 *      menos: no tiene solución. x = 2 es una solución extraña.
 *   P2 ejemplo completo x/(x − 2) − 1/x = 2/(x(x − 2)): prohibidos 0 y 2 → × x(x − 2) a cada término
 *      (ec12-q2, autoexplicación) → x² − x = 0 → x(x − 1) = 0 → candidatos 0 y 1 → 0 cae en un hueco
 *      de la recta (R1) y se descarta → x = 1; el gato lo comprueba.
 *   P3 falta un paso: x²/(x + 1) = (4x + 5)/(x + 1) → candidatos 5 y −1; el estudiante escribe las que
 *      sirven (ec12-q3, abierta): 5.
 *   P4 tú solo: x/(x + 2) − 2/x = 4/(x(x + 2)) → 4 (ec12-q4, abierta) + camino con la recta y ficha.
 * Colores (plan §6): x² violeta, x cian, constante ámbar, lo que se multiplica a los dos lados rosa. Los
 *   huecos de la recta van en tinta, como en R1 (nunca coral).
 * Mascotas (plan §6, fieles): el gato que comprueba con números (P1, P2). Teo es el pasante de la
 *   oficina de cooperación, como en Q1–Q11 y en los Hacer de Gen.
 * Números distintos de h09 de Gen (x/(x − 3) = 3/(x − 3) + 2, 1/x + 1/2 = 3/4, x²/(x − 1) = 1/(x − 1),
 *   2x/(x − 1) − 2/(x − 1) = x, 6/(x + 2) = x − 3).
 * Fidelidad (regla 10): no hay balanza: multiplicar por una expresión con x no es una operación fiel en
 *   los platos (plan §1); se usa la comprobación numérica y se dice por qué. Los valores de P1 son enteros
 *   en todo el tramo −1 a 5 (las fracciones dan exactas).
 * Respaldo: predice y revela para refutar una intuición («si los pasos están bien, la respuesta sirve»;
 *   Tippett, 2010); ejemplo resuelto que se retira con autoexplicación (Renkl y Atkinson, 2003; Chi y
 *   otros, 1994); la recta del dominio de R1 como representación común entre temas (Ainsworth, 2006).
 * Fuente: Stewart, Redlin y Watson, Precálculo 6.ª ed., §1.5 (ecuaciones con expresiones fraccionarias
 *   y soluciones extrañas: «siempre compruebe sus respuestas»); sílabo FIGO201I, sesión 26. Cifras inventadas.
 */

const CUAD = "#B9A4FF", CUAD_P = "#5B3FC4";
/* Pinta x² violeta, «4x» y «x» cian, números ámbar. Los comandos de KaTeX (\dfrac, \neq…) no se tocan. */
const pinta = (t, oscuro = false) => t.replace(/\\[a-zA-Z]+|\d*x\^2|\d*x|\d+/g, (m) => {
  if (m.startsWith("\\")) return m;
  const c = m.includes("x^") ? (oscuro ? CUAD_P : CUAD) : m.includes("x") ? (oscuro ? LIN_P : LIN) : (oscuro ? "#8a5f00" : CTE);
  return `\\textcolor{${c}}{${m}}`;
});
const sinMenos = (v) => String(v).replace(/-/g, "−");
const O = "\\;\\text{o}\\;";
/* Dentro de una ficha-fracción, cada término con su color (si no, la ficha entera sale cian). */
const pf = (partes) => partes.map((p) => (p.tex?.includes("\\dfrac") ? { ...p, tex: pinta(p.tex) } : p));
const rosa = (partes, ks) => partes.map((p) => (ks.includes(p.k) ? { ...p, rol: "fac" } : p));

/* ── P1 · ¿Sirve x = 2? (predice y revela) ─────────────────────────────── */
const ORIGINAL = "\\dfrac{x + 4}{x - 2} = \\dfrac{6}{x - 2} + 2";
const NUEVA = "x + 4 = 6 + 2(x - 2)";
function filaP1(x) {
  if (x === 2) return { oi: "\\dfrac{6}{0}", od: "\\dfrac{6}{0} + 2", ov: "no existe", ni: 6, nd: 6, nv: "se cumple" };
  const oi = (x + 4) / (x - 2), od = 6 / (x - 2) + 2;
  return { oi: String(oi), od: String(od), ov: "no se cumple", ni: x + 4, nd: 2 * x + 2, nv: x + 4 === 2 * x + 2 ? "se cumple" : "no se cumple" };
}
function P1Sirve({ listo }) {
  const q = Q("ec12-q1");
  const [op, setOp] = useState(null);
  const [x, setX] = useState(0);
  const [probados, setProbados] = useState([0]);
  const piz = useRef(null);
  const res = useRef(null);
  const f = filaP1(x);
  const mover = (v) => { setX(v); setProbados((p) => (p.includes(v) ? p : [...p, v])); };
  const listos = probados.includes(2) && probados.length >= 3;
  useEffect(() => { if (op) { const t = verAhora(piz.current, "start", suave() ? 1500 : 30); return () => clearTimeout(t); } return undefined; }, [op]);
  useEffect(() => { if (listos) { const t = verAhora(res.current, "nearest", 200); return () => clearTimeout(t); } return undefined; }, [listos]);
  return (
    <>
      <Enunciado q={q} datos={false} />
      <PrediccionVista q={q} onElegir={(o) => setOp((e) => e || o)} />
      {op && (
        <div className="pc-pizarra ec-sim ec12-prueba" ref={piz} style={{ scrollMarginTop: 100, scrollMarginBottom: 96 }}>
          <div className="pc-fila-mascota ec-gato">
            <Mascota especie="gato" puestos={["gafas"]} tamano={56} animo="tranquila" titulo="El gato, que comprueba con números" />
            <p className="ec-nota">Pruebo cada x en las dos ecuaciones. Prueba varios, y también el <strong>2</strong> de Teo.</p>
          </div>
          <div className="ec12-dos">
            <p><span className="ec-lado">Original</span><span className="ec-sin-corte"><M t={pinta(ORIGINAL)} /></span></p>
            <p><span className="ec-lado">Tras <span className="ec12-rosa">× (x − 2)</span></span><span className="ec-sin-corte"><M t={pinta(NUEVA)} /></span></p>
          </div>
          <div className="ec12-filas" aria-live="polite">
            <p className="ec12-xval">Con <M t={`${pinta("x")} = ${pinta(String(x))}`} />: izquierda y derecha</p>
            <p><span className="ec-lado">Original</span><span className="ec-sin-corte"><M t={x === 2 ? pinta(f.oi) : `${pinta(f.oi)} \\neq ${pinta(f.od)}`} /></span><span className={`ec12-ver${x === 2 ? " ec12-no" : ""}`}>{f.ov}</span></p>
            <p><span className="ec-lado">Tras ×</span><span className="ec-sin-corte"><M t={`${pinta(String(f.ni))} ${f.ni === f.nd ? "=" : "\\neq"} ${pinta(String(f.nd))}`} /></span><span className={`ec12-ver${f.nv === "se cumple" ? " ec12-si" : ""}`}>{f.nv}</span></p>
          </div>
          <Stepper etiqueta="Valor de x" nombre="x" valor={x} min={-1} max={5} onCambio={mover} formato={sinMenos} />
        </div>
      )}
      <div ref={res} style={{ scrollMarginBottom: 96 }}>
        {listos && (
          <div className="pc-pizarra ec-lista">
            <p className="ec-nota">En la original, la izquierda <strong>siempre</strong> vale 1 menos que la derecha. Y con x = 2 ni siquiera existe: <span className="ec-sin-corte"><M t={pinta("\\dfrac{6}{0}")} /></span>.</p>
          </div>
        )}
      </div>
      {listos && (
        <AlaVistaTras ms={1400}>
          <p className="pc-porque">Multiplicar por <strong>x − 2</strong> vale si x − 2 ≠ 0. Con x = 2 vale 0, y ese paso <strong>agregó</strong> x = 2: es una <strong>solución extraña</strong>. La original no tiene solución.</p>
          <FinTras ms={1200} listo={listo} />
        </AlaVistaTras>
      )}
    </>
  );
}

/* ── P2 · Ejemplo completo: prohibidos → × m. c. d. → candidatos → revisar ── */
const P2_PASOS = [
  { partes: pf(ex("\\dfrac{x}{x-2}:lin#a|−#o1|\\dfrac{1}{x}:lin#b|=#eq|\\dfrac{2}{x(x-2)}:lin#c", "s0")),
    lectura: "x sobre x menos 2, menos 1 sobre x, igual a 2 sobre x por x menos 2",
    porque: "Primero, los prohibidos: los x que anulan un denominador. Son x = 0 y x = 2 (mira la recta)." },
  { partes: pf(ex("x(x-2):fac#m1|·#p1|\\dfrac{x}{x-2}:lin#a|BR#br0|−#o1|x(x-2):fac#m2|·#p2|\\dfrac{1}{x}:lin#b|=#eq|BR#br|x(x-2):fac#m3|·#p3|\\dfrac{2}{x(x-2)}:lin#c", "s1",
    { hacia: { a: "a2", m1: "a2", b: "b2", m2: "b2", c: "c2", m3: "c2" } })),
    lectura: "x por x menos 2, por cada término", porque: "Los dos lados por x(x − 2), el mínimo común denominador. Va a cada término.",
    pregunta: Q("ec12-q2") },
  { partes: ex("x\\cdot x:lin#a2|−#o1|(#pa|x:lin#b2|−#o2|2:cte#d|)#pc|=#eq|2:cte#c2", "s2"), lectura: "x por x, menos, x menos 2, igual a 2",
    porque: "En cada término se cancela su denominador: quedan x · x, (x − 2) y 2." },
  { partes: ex("x^2:cuad#a2|−#o1|x:lin#b2|+#o2|2:cte#d|=#eq|2:cte#c2", "s3"), lectura: "x al cuadrado menos x más 2 igual a 2",
    porque: "El menos de −(x − 2) se reparte: queda −x + 2." },
  { partes: rosa(ex("x^2:cuad#a2|−#o1|x:lin#b2|+#o2|2:cte#d|−#o3|2:fac#l2|=#eq|2:cte#c2|−#o4|2:fac#r2", "s4", { desde: { r2: "c2" }, hacia: { d: "z", l2: "z", c2: "z", r2: "z" } }), ["o3", "o4"]),
    lectura: "menos 2 a los dos lados", porque: "Se resta 2 a los dos lados." },
  { partes: ex("x^2:cuad#a2|−#o1|x:lin#b2|=#eq|0:cte#z", "s5"), lectura: "x al cuadrado menos x igual a 0",
    porque: "Un lado vale 0. Se saca x de factor común." },
  { partes: ex("x:lin#f|(#p1|x:lin#b2|−#o1|1:cte#u|)#p2|=#eq|0:cte#z", "s6", { desde: { f: "a2" } }), lectura: "x por, x menos 1, igual a 0",
    porque: "Producto cero: x = 0 o x − 1 = 0." },
  { partes: ex(`x:lin#f|=#e0|0:cte#c0|${O}#o|x:lin#b2|=#eq|1:cte#u`, "s7"), lectura: "x igual a 0, o x igual a 1",
    porque: "Dos candidatos. Falta lo más importante: compararlos con los prohibidos." },
  { partes: ex(`x:lin#f|=#e0|0:cte#c0|${O}#o|x:lin#b2|=#eq|1:cte#u`, "s8").map((p) => (["f", "e0", "c0"].includes(p.k) ? { ...p, tachar: true } : p)),
    lectura: "x igual a 0 se descarta; queda x igual a 1",
    porque: "x = 0 está prohibido: anula x. Es una solución extraña y se descarta. La solución es x = 1." },
];
function P2Completo({ listo }) {
  const [i, setI] = useState(0);
  const [fin, setFin] = useState(false);
  const cierre = useRef(null);
  useEffect(() => { if (fin) { const t = verAhora(cierre.current, "nearest", 200); return () => clearTimeout(t); } return undefined; }, [fin]);
  const candidatos = i >= 7;
  return (
    <>
      <p className="pc-contexto">Un ejemplo completo. Los <strong>prohibidos</strong> se anotan antes de multiplicar.</p>
      <div className="pc-pizarra ec12-recta">
        <span className="pc-rotulo">{candidatos ? "Prohibidos y candidatos" : "Los prohibidos"}</span>
        <RectaDominio min={-3} max={3} probados={candidatos ? [0, 1, 2] : [0, 2]} prohibidos={[0, 2]}
          titulo={candidatos ? "Recta de −3 a 3: huecos en 0 y en 2; el candidato 1 lleno y el candidato 0 cae en el hueco" : "Recta de −3 a 3 con huecos en 0 y en 2"} />
      </div>
      <div className="ec-pasos-largos ec12-pasos"><PasoAPaso pasos={P2_PASOS} onPaso={setI} onFin={() => { setFin(true); listo(); }} /></div>
      <div ref={cierre} style={{ scrollMarginBottom: 96 }}>
        {fin && (
          <div className="pc-pizarra ec-lista">
            <div className="pc-fila-mascota ec-gato">
              <Mascota especie="gato" puestos={["gafas"]} tamano={56} animo="tranquila" titulo="El gato, que comprueba con números" />
              <p className="ec-nota">Con x = 1 en la original:</p>
            </div>
            <div className="ec-cuenta ec-cuenta-larga">
              <p><span className="ec-lado">Izquierda</span><span className="ec-sin-corte"><M t={pinta("\\dfrac{1}{-1} - \\dfrac{1}{1} = -2")} /></span></p>
              <p><span className="ec-lado">Derecha</span><span className="ec-sin-corte"><M t={pinta("\\dfrac{2}{1 \\cdot (-1)} = -2")} /></span></p>
            </div>
            <p className="ec-nota">Los dos lados valen −2: <strong>x = 1 cumple</strong>.</p>
          </div>
        )}
      </div>
    </>
  );
}

/* ── P3 · Falta un paso: ¿cuáles sirven? ───────────────────────────────── */
const cumpleP3 = (v) => v !== -1 && v * v === 4 * v + 5;
const P3_RES = {
  respuesta: "5", pideFactorizada: false,
  alAcertar: "Eso: −1 anula x + 1 y se descarta. Queda x = 5.",
  revisor: (escrito) => {
    const l = leerLista(escrito);
    if (!l || !l.length) return { estado: "ilegible", mensaje: "No alcanzo a leerlo. Escribe los números separados por una coma, por ejemplo 2, 7." };
    if (l.includes(-1)) return { estado: "error", mensaje: "Con x = −1 el denominador x + 1 vale 0: no existe. Es una solución extraña." };
    const malo = l.find((v) => !cumpleP3(v));
    if (malo !== undefined) return { estado: "error", mensaje: `x = ${sinMenos(malo)} no es uno de los candidatos. Salieron de (x − 5)(x + 1) = 0.` };
    return { estado: "bien" };
  },
};
const P3_PASOS = [
  { partes: pf(ex("\\dfrac{x^2}{x+1}:cuad#a|=#eq|\\dfrac{4x+5}{x+1}:lin#b", "t0")), lectura: "x al cuadrado sobre x más 1, igual a 4x más 5 sobre x más 1",
    porque: "Prohibido: x = −1, que anula x + 1. Falta el último paso, y lo escribes tú." },
  { partes: ex("x^2:cuad#a2|=#eq|4x:lin#b2|+#o1|5:cte#c2", "t1", { desde: { a2: "a", b2: "b", c2: "b" } }), lectura: "x al cuadrado igual a 4x más 5",
    porque: "Los dos lados por x + 1, el denominador común." },
  { partes: ex("x^2:cuad#a2|−#o1|4x:lin#b2|−#o2|5:cte#c2|=#eq|0:cte#z", "t2"), lectura: "x al cuadrado menos 4x menos 5 igual a 0",
    porque: "Todo a un lado." },
  { partes: ex("(#p1|x:lin#f|−#o1|5:cte#g|)#p2|(#p3|x:lin#h|+#o2|1:cte#j|)#p4|=#eq|0:cte#z", "t3"), lectura: "x menos 5, por x más 1, igual a 0",
    porque: "−5 · 1 = −5 y −5 + 1 = −4." },
  { partes: ex(`x:lin#f|=#e1|5:cte#g|${O}#o|x:lin#h|=#e2|-1:cte#j`, "t4"), lectura: "candidatos: x igual a 5, o x igual a menos 1",
    porque: "Dos candidatos. Ahora, contra el prohibido." },
  { partes: ex(`x:lin#f|=#e1|5:cte#g|${O}#o|x:lin#h|=#e2|-1:cte#j`, "t5").map((p) => (["h", "e2", "j"].includes(p.k) ? { ...p, tachar: true } : p)),
    lectura: "x igual a 5; x igual a menos 1 se descarta",
    hueco: { q: Q("ec12-q3"), teclas: [{ v: ", ", l: ",", a: "Coma" }, { v: "−", l: "−", a: "Menos" }, { v: "⌫", l: "⌫", a: "Borrar" }], placeholder: "Ej.: 2, 7", ejercicio: P3_RES },
    porque: "−1 es el prohibido: se descarta. La solución es x = 5 (25 = 20 + 5)." },
];
function P3Falta({ listo }) {
  return (
    <>
      <p className="pc-contexto">Ahora falta el último paso: decidir qué candidatos sirven.</p>
      <div className="ec-pasos-largos ec12-pasos"><PasoAPaso pasos={P3_PASOS} onFin={listo} /></div>
    </>
  );
}

/* ── P4 · Tú solo + camino + ficha ─────────────────────────────────────── */
const P4_RES = {
  respuesta: "4", pideFactorizada: false,
  alAcertar: "Eso: x = −2 anula x + 2 y se descarta. Queda x = 4.",
  revisor: (escrito) => {
    const l = leerLista(escrito);
    if (!l || !l.length) return { estado: "ilegible", mensaje: "No alcanzo a leerlo. Escribe los números separados por una coma, por ejemplo 2, 7." };
    if (l.includes(-2)) return { estado: "error", mensaje: "Con x = −2 el denominador x + 2 vale 0: no existe. Es una solución extraña." };
    if (l.includes(0)) return { estado: "error", mensaje: "Con x = 0 el denominador x vale 0: no existe." };
    if (l.length === 1 && l[0] === 4) return { estado: "bien" };
    if (l.includes(4)) return { estado: "error", mensaje: "x = 4 sirve, pero sobra otro número. Multiplica por x(x + 2): queda x² − 2x − 8 = 0." };
    return { estado: "error", mensaje: "Ese no cumple. Multiplica los dos lados por x(x + 2) y revisa los candidatos." };
  },
};
const P4_LINEAS = [
  ["\\dfrac{x}{x + 2} - \\dfrac{2}{x} = \\dfrac{4}{x(x + 2)}", "prohibidos: 0 y −2"],
  ["x^2 - 2(x + 2) = 4", null, "\\times\\, x(x + 2)"],
  ["x^2 - 2x - 8 = 0", "todo a un lado"],
  ["(x - 4)(x + 2) = 0", "factorizar"],
];
function P4Solo({ listo }) {
  const [bien, setBien] = useState(false);
  return (
    <>
      <div className="pc-pizarra ec-sim">
        <span className="pc-rotulo">Tu ecuación</span>
        <p className="ec-centro"><span className="ec-sin-corte"><M t={pinta("\\dfrac{x}{x + 2} - \\dfrac{2}{x} = \\dfrac{4}{x(x + 2)}")} /></span></p>
      </div>
      <EntradaMate q={Q("ec12-q4")} etiqueta="Tus soluciones" teclas={[{ v: ", ", l: ",", a: "Coma" }, { v: "−", l: "−", a: "Menos" }, { v: "⌫", l: "⌫", a: "Borrar" }]} placeholder="Ej.: 2, 7" ejercicio={P4_RES} onBien={() => { setBien(true); listo(); }} />
      {bien && (
        <AlaVista>
          <div className="pc-pizarra ec-lista">
            <span className="pc-rotulo">Un camino</span>
            <ol>
              {P4_LINEAS.map(([t, neutra, op]) => (
                <li key={t}><span className="ec-sin-corte"><M t={pinta(t)} /></span>{op && <span className="ec-op-chica"><M t={op} /> a los dos</span>}{neutra && <span className="ec-op-neutra">{neutra}</span>}</li>
              ))}
              <li><span className="ec-sin-corte"><M t={`${pinta("x = 4")}${O}\\cancel{${pinta("x = -2")}}`} /></span><span className="ec-op-neutra">−2 prohibido</span></li>
            </ol>
            <RectaDominio min={-3} max={4} probados={[-2, 0, 4]} prohibidos={[-2, 0]}
              titulo="Recta de −3 a 4: huecos en −2 y en 0; el candidato 4 lleno y el candidato −2 cae en un hueco" />
          </div>
          <Ficha titulo="Ecuaciones con fracciones algebraicas" boton="Ver la ficha: soluciones extrañas"
            definicion={<>Se multiplican los dos lados por el <strong>mínimo común denominador</strong>. Ese paso puede <strong>agregar</strong> soluciones, porque con algunos x ese denominador vale 0.
              <span className="ec-tres">
                <span>Antes: anota los x prohibidos (anulan un denominador).</span>
                <span>Después: un candidato prohibido es una <strong>solución extraña</strong> y se descarta.</span>
              </span></>}
            ejemplos={[
              { tex: pinta("\\dfrac{x}{x - 2} - \\dfrac{1}{x} = \\dfrac{2}{x(x - 2)}"), nota: "Candidatos 0 y 1; 0 está prohibido: x = 1." },
              { tex: pinta("\\dfrac{x^2}{x + 1} = \\dfrac{4x + 5}{x + 1}"), nota: "Candidatos 5 y −1; −1 está prohibido: x = 5." },
            ]}
            contraejemplos={[
              { tex: pinta("\\dfrac{x + 4}{x - 2} = \\dfrac{6}{x - 2} + 2"), nota: "Mal: dar x = 2. Anula x − 2: no tiene solución." },
              { tex: pinta("\\dfrac{x^2}{x + 1} = \\dfrac{4x + 5}{x + 1}"), nota: "Mal: dar 5 y −1. El −1 anula x + 1: es extraña." },
            ]} />
        </AlaVista>
      )}
    </>
  );
}

export const Q12 = {
  id: "pc-ec-a12-ecuacion-racional",
  etiqueta: "precalculo/ecuacion-racional",
  titulo: "Ecuaciones con fracciones algebraicas",
  pantallas: [
    { C: P1Sirve, titulo: "¿Sirve x = 2?" },
    { C: P2Completo, titulo: "Prohibidos primero" },
    { C: P3Falta, titulo: "¿Cuáles sirven?" },
    { C: P4Solo, titulo: "Tú solo" },
  ],
};

export default function Q12Racionales(props) {
  return <Aprender rotulo="Ecuaciones · Q12" titulo={Q12.titulo} etiqueta={Q12.etiqueta} pantallas={Q12.pantallas} {...props} />;
}
