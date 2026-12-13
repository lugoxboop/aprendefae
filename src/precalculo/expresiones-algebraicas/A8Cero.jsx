import { useEffect, useRef, useState } from "react";
import Aprender from "../comun/Aprender.jsx";
import Mascota from "../../components/Mascota.jsx";
import { Autoexplicacion, EntradaMate, Enunciado, Ficha, M, Q, Stepper, TECLAS_FRAC } from "../comun/piezas.jsx";
import { AlaVista } from "../numeros-reales/N4Jerarquia.jsx";
import { Cociente, PrediccionTex, pot } from "./A6Exponentes.jsx";
import "../numeros-reales/numeros-reales.css";
import "./expresiones-algebraicas.css";

/*
 * A8 · Exponente cero y exponentes negativos
 *   concepto: precalculo/exponente-cero-negativo   id: pc-ea-a08-exponente-cero-negativo
 * Plan: temas/precalculo/expresiones-algebraicas/plan.md (A8). Subtema: leyes-exponentes (sesión 8).
 * Bases: A6 (cociente de igual base: se restan los exponentes) → precalculo/leyes-exponentes.
 * Idea: bajar un escalón en el exponente es DIVIDIR entre la base. Por eso b⁰ = 1 (b ≠ 0) y
 *   b⁻ⁿ = 1/bⁿ: el exponente negativo da una fracción, no un número negativo.
 * Lo que confunde (plan, E-A9): x⁰ = 0 y 2⁻³ = −8.
 * Formato (plan): PREDICE Y REVELA con el patrón (la escalera de potencias), luego el porqué con la ley de A6.
 *   P1 predice y revela (problema antes): la tabla 3³ = 27, 3² = 9, 3¹ = 3 y 3⁰ = ? (0, 1 o 3). Revela los
 *      escalones «÷ 3» uno a uno y el 3 baja dividido a 1; el porqué con A6: x³ ÷ x³ = x³⁻³ = x⁰ y también 1.
 *   P2 simulador: la escalera con base y último exponente (de 3 a −3); bajo 0 aparecen 1/bⁿ. Tarea: armar 4⁻²;
 *      autoexplicación de E-A9 (Teo: 4⁻² = −16).
 *   P3 ejemplo resuelto: x² ÷ x⁵ hecho de dos formas (resta de exponentes → x⁻³; tachar pares → 1/x³), con
 *      el Cociente de A6; autoexplicación: ¿qué concluye Teo?
 *   P4 tú solo: 5⁻² escrito como fracción (revisor nombra E-A9) + la ficha.
 * Colores (plan §6): base = cian, exponente = rosa, valor = ámbar y el paso «÷ base» = violeta.
 * Mascota: Teo (P1), como en A6–A7. Sin metáfora: la escalera ES la definición de potencia (N3) leída
 *   hacia abajo.
 * Números distintos de los Hacer de Gen (h06 usa 2⁻¹, 2⁻³, 3⁻², 5⁰, 10⁻²) y de A6–A7.
 * Respaldo: problema antes de la explicación (Kapur, 2008); refutación de la intuición (Kowalski y Taylor,
 *   2009); búsqueda de patrones y extensión de una definición por coherencia (NCTM; criterio); ejemplo
 *   resuelto con autoexplicación (Sweller y Cooper, 1985; Aleven y Koedinger, 2002); representaciones
 *   múltiples con el mismo color (Ainsworth, 2006; Mayer, 2009); movimiento continuo (regla 7, criterio).
 * Fidelidad: Stewart, Redlin y Watson, Precálculo 6.ª ed., §1.2, «exponentes cero y negativos»:
 *   a⁰ = 1 y a⁻ⁿ = 1/aⁿ con a ≠ 0; sílabo FIGO201I, sesión 8.
 */

const suave = () => window.matchMedia?.("(prefers-reduced-motion: no-preference)").matches;
const cte = (c) => `\\htmlClass{t-cte}{${c}}`;
const div = (b) => `\\htmlClass{t-cuad}{\\div ${b}}`;
const SUP = { "-": "⁻", 0: "⁰", 1: "¹", 2: "²", 3: "³", 4: "⁴", 5: "⁵" };
const sup = (n) => String(n).split("").map((d) => SUP[d]).join("");
const neg = (n) => (n < 0 ? `-${-n}` : String(n));
/* Valor de bᵏ en KaTeX: entero en ámbar, o 1/b|k| = 1/valor si k < 0. */
const valor = (b, k) => (k >= 0 ? cte(b ** k) : `\\dfrac{${cte(1)}}{${pot(b, -k)}} = \\dfrac{${cte(1)}}{${cte(b ** -k)}}`);
const valorTexto = (b, k) => (k >= 0 ? String(b ** k) : `1/${b ** -k}`);

/*
 * La escalera: una fila por exponente, de `desde` hasta `hasta`. Entre dos filas, el escalón: «− 1» bajo el
 * exponente (rosa) y «÷ b» junto al valor (violeta). Cada fila nueva baja desde la de arriba (regla 7).
 * `escalones`: cuántos escalones se ven (P1 los revela uno a uno). `oculto`: exponente cuyo valor es «?».
 */
function Escalera({ b, desde = 3, hasta, escalones = Infinity, oculto = null, titulo }) {
  const filas = [];
  for (let k = desde; k >= hasta; k--) {
    const i = desde - k;
    if (i > 0) {
      filas.push(
        <div key={`e${k}`} className="ea8-escalon" data-visible={i <= escalones ? "1" : "0"} aria-hidden="true">
          <span className="t-fac">− 1</span><span className="ea8-flecha">↓</span><span className="ea8-div"><M t={div(b)} /></span>
        </div>,
      );
    }
    filas.push(
      <div key={`f${k}`} className="ea8-fila" data-k={k} data-cero={k === 0 ? "1" : "0"} data-neg={k < 0 ? "1" : "0"}>
        <span className="ea8-pot"><M t={pot(b, neg(k))} /></span>
        <span className="ea8-igual">=</span>
        <span className="ea8-valor" key={oculto === k ? "o" : `v${b}`} data-oculto={oculto === k ? "1" : "0"}>
          {oculto === k ? <span className="ea8-hueco">?</span> : <M t={valor(b, k)} />}
        </span>
      </div>,
    );
  }
  return <div className="ea8-escalera" role="img" aria-label={titulo}>{filas}</div>;
}

/* ── P1 · 3⁰ (predice y revela, problema antes) ─────────────────────────── */
function P1Cero({ listo }) {
  const q = Q("ea8-q1");
  const [op, setOp] = useState(null);
  const [escalones, setEscalones] = useState(0);
  const [lleno, setLleno] = useState(false);
  useEffect(() => {
    if (!op || escalones >= 3) return undefined;
    const t = setTimeout(() => setEscalones((e) => e + 1), escalones === 0 ? (suave() ? 700 : 40) : suave() ? 1100 : 40);
    return () => clearTimeout(t);
  }, [op, escalones]);
  useEffect(() => { if (escalones >= 3) { const t = setTimeout(() => setLleno(true), suave() ? 1200 : 40); return () => clearTimeout(t); } return undefined; }, [escalones]);
  const [porque, setPorque] = useState(false);
  /* El «1» baja en 620 ms: el porqué llega después, para que la pizarra no se vaya antes de verlo (verificador). */
  useEffect(() => { if (lleno) { const t = setTimeout(() => setPorque(true), suave() ? 1300 : 40); return () => clearTimeout(t); } return undefined; }, [lleno]);
  useEffect(() => { if (porque) { const t = setTimeout(listo, 1200); return () => clearTimeout(t); } return undefined; }, [porque]); // eslint-disable-line react-hooks/exhaustive-deps
  const pizarra = useRef(null);
  useEffect(() => {
    if (!escalones) return undefined;
    const t = setTimeout(() => pizarra.current?.scrollIntoView({ block: "center", behavior: suave() ? "smooth" : "auto" }), 200);
    return () => clearTimeout(t);
  }, [escalones]);
  const rotulo = !op ? "La tabla de Teo" : escalones < 3 ? "Fila por fila, hacia abajo" : lleno ? "3 ÷ 3 = 1" : "Un escalón más";
  return (
    <>
      <div className="pc-fila-mascota">
        <Mascota especie="zorro" puestos={["gorra"]} tamano={80} animo="tranquila" titulo="Teo, el zorro que lleva las cuentas de la oficina" />
        <p className="pc-globo">Aún no lo vimos: predice.</p>
      </div>
      <div className="pc-pizarra ea6-pizarra ea7-sigue" ref={pizarra} aria-live="polite">
        <span className="pc-rotulo">{rotulo}</span>
        <Escalera b={3} hasta={0} escalones={escalones} oculto={lleno ? null : 0}
          titulo={lleno ? "3³ = 27, 3² = 9, 3¹ = 3, 3⁰ = 1: cada fila divide entre 3" : "3³ = 27, 3² = 9, 3¹ = 3, 3⁰ = ?"} />
      </div>
      <Enunciado q={q} datos={false} />
      <PrediccionTex q={q} tex={[cte(0), cte(1), cte(3)]} onElegir={setOp} />
      {porque && (
        <AlaVista>
          <p className="pc-porque">Bajar una fila resta 1 al exponente y <strong>divide entre la base</strong>. De <M t={pot(3, 1)} /> a <M t={pot(3, 0)} />: <M t={`${cte(3)} ${div(3)} = ${cte(1)}`} />.</p>
          <div className="pc-pizarra ea8-ley">
            <span className="pc-rotulo">Lo mismo con la ley de A6</span>
            <p className="ea-linea ea8-linea"><M t={`${pot("x", 3)} \\div ${pot("x", 3)} = ${pot("x", "3-3")} = ${pot("x", 0)}`} /></p>
            <p className="ea-linea ea8-linea"><M t={`${pot("x", 3)} \\div ${pot("x", 3)} = ${cte(1)}`} /><small>un número entre sí mismo (con x distinto de 0)</small></p>
          </div>
          <p className="pc-porque">Las dos cuentas son la misma división. Por eso <strong>todo número distinto de 0 elevado a la 0 da 1</strong>.</p>
        </AlaVista>
      )}
    </>
  );
}

/* ── P2 · Simulador: la escalera sigue bajo el 0 ───────────────────────── */
function P2Escalera({ listo }) {
  const [b, setB] = useState(3);
  const [k, setK] = useState(0);
  const [armo, setArmo] = useState(false);
  const [respondio, setRespondio] = useState(false);
  useEffect(() => { if (b === 4 && k === -2) setArmo(true); }, [b, k]);
  const [cierre, setCierre] = useState(false);
  /* Mientras la predicción de 4⁻³ está abierta, los botones no avanzan: bajar una fila regalaría la respuesta. */
  const espera = armo && !respondio;
  useEffect(() => { if (respondio) { const t = setTimeout(() => { setCierre(true); listo(); }, suave() ? 2200 : 40); return () => clearTimeout(t); } return undefined; }, [respondio]); // eslint-disable-line react-hooks/exhaustive-deps
  const pizarra = useRef(null);
  const controles = useRef(null);
  /* La fila nueva crece justo encima de los controles: se traen los controles a la vista, así el botón
     recién pulsado no se va bajo la barra fija (verificador, 1.ª ronda). */
  const primera = useRef(true);
  useEffect(() => {
    if (primera.current) { primera.current = false; return undefined; }
    /* Tras la predicción, la fila 4⁻³ aparece sola: se muestra ella, no los controles. */
    const destino = respondio ? pizarra.current?.querySelector(`[data-k="${k}"]`) : controles.current;
    const t = setTimeout(() => destino?.scrollIntoView({ block: respondio ? "center" : "nearest", behavior: suave() ? "smooth" : "auto" }), respondio ? 380 : 60);
    return () => clearTimeout(t);
  }, [b, k]); // eslint-disable-line react-hooks/exhaustive-deps
  return (
    <>
      <p className="pc-texto">Sigue bajando la escalera, también bajo el 0. Cada fila resta 1 al exponente y divide entre la base.</p>
      <div className="pc-pizarra ea6-pizarra ea8-sim" ref={pizarra} aria-live="polite">
        <span className="pc-rotulo">Base <M t={`\\htmlClass{t-lin}{${b}}`} />, hasta <M t={pot(b, neg(k))} /></span>
        <Escalera b={b} hasta={k} titulo={`Escalera de ${b}, de ${b}³ a ${b}${sup(k)} = ${valorTexto(b, k)}`} />
      </div>
      {!armo && <p className="pc-texto-2">Tarea: arma con los botones la escalera de base 4 hasta <M t={pot(4, -2)} />.</p>}
      <div className="ea6-controles ea8-controles" ref={controles}>
        <Stepper nombre="la base" etiqueta={<>Base</>} valor={b} min={espera ? 4 : 2} max={espera ? 4 : 5} onCambio={setB} />
        <Stepper nombre="el último exponente" etiqueta={<>Hasta el exponente</>} valor={k} min={espera ? -2 : -3} max={espera ? -2 : 3} onCambio={setK} formato={(v) => (v < 0 ? `−${-v}` : v)} />
      </div>
      {armo && (
        <AlaVista bloque="end">
          <p className="pc-texto-2">Ya está armada. Ahora predice la fila que sigue.</p>
          <Autoexplicacion pregunta={Q("ea8-q2").pregunta} opciones={Q("ea8-q2").opciones} onBien={() => setTimeout(() => { setRespondio(true); setK(-3); }, 1200)} />
        </AlaVista>
      )}
      {cierre && (
        <AlaVista bloque="end">
          <p className="pc-porque">
            Bajo el 0 se sigue dividiendo. Un <strong>exponente negativo</strong> da una fracción, <strong>no un número negativo</strong>:
          </p>
          <p className="ea-linea ea-junto"><M t={`b^{-n} = \\dfrac{1}{b^n}`} /></p>
        </AlaVista>
      )}
    </>
  );
}

/* ── P3 · x² ÷ x⁵ de dos formas (ejemplo resuelto) ─────────────────────── */
const P3_OPS = [`\\dfrac{${cte(1)}}{${cte(27)}}`, `${cte(-27)}`, `-\\dfrac{${cte(1)}}{${cte(27)}}`];
/* Opciones + devolución que se traen a la vista: la refutación no puede quedar bajo la barra (verificador, 2.ª ronda). */
export function PrediccionAVista({ q, tex, onElegir }) {
  const caja = useRef(null);
  const [n, setN] = useState(0);
  useEffect(() => {
    if (!n) return undefined;
    const t = setTimeout(() => caja.current?.scrollIntoView({ block: "end", behavior: suave() ? "smooth" : "auto" }), 80);
    return () => clearTimeout(t);
  }, [n]);
  return <div ref={caja} className="ea8-avista"><PrediccionTex q={q} tex={tex} onElegir={(o) => { setN((v) => v + 1); onElegir?.(o); }} /></div>;
}
function P3DosFormas({ listo }) {
  const [tachados, setTachados] = useState(0);
  const [corre, setCorre] = useState(false);
  const [entendio, setEntendio] = useState(false);
  useEffect(() => {
    if (!corre || tachados >= 2) return undefined;
    const t = setTimeout(() => setTachados((v) => v + 1), tachados === 0 ? 150 : suave() ? 1100 : 60);
    return () => clearTimeout(t);
  }, [corre, tachados]);
  const listos = tachados >= 2;
  const [pregunta, setPregunta] = useState(false);
  useEffect(() => { if (listos) { const t = setTimeout(() => setPregunta(true), suave() ? 1300 : 40); return () => clearTimeout(t); } return undefined; }, [listos]);
  useEffect(() => { if (entendio) listo(); }, [entendio]); // eslint-disable-line react-hooks/exhaustive-deps
  return (
    <>
      <p className="pc-texto">Con la ley de A6, restando exponentes <span className="nr-sin-corte">(<M t="x \ne 0" />):</span></p>
      <p className="ea-linea ea8-linea"><M t={`${pot("x", 2)} \\div ${pot("x", 5)} = ${pot("x", "2-5")} = ${pot("x", "-3")}`} /></p>
      <p className="pc-texto-2">Ahora la misma división como fracción de factores:</p>
      <div className="pc-pizarra ea6-pizarra ea8-p3" aria-live="polite">
        <span className="pc-rotulo">{listos ? "Arriba no queda ninguna x; abajo quedan 3" : tachados ? "Cada x de arriba se tacha con una de abajo" : "Arriba 2 factores, abajo 5"}</span>
        <Cociente arriba={2} abajo={5} tachados={tachados} unos={listos} titulo={listos ? "Dos pares x sobre x tachados; queda 1 sobre x³" : "x² sobre x⁵ desplegados en factores"} />
        {listos && <p className="ea6-res ea8-res"><M t={`= \\dfrac{${cte(1)}}{${pot("x", 3)}}`} /><small>arriba solo quedan los 1 de los pares</small></p>}
      </div>
      {!corre && <button type="button" className="pc-boton pc-boton-chico" onClick={() => setCorre(true)}>Tachar los pares</button>}
      {pregunta && (
        <AlaVista>
          <Enunciado q={Q("ea8-q3")} datos={false} />
          <PrediccionAVista q={Q("ea8-q3")} tex={P3_OPS} onElegir={(o) => { if (o.bien) setTimeout(() => setEntendio(true), 900); }} />
        </AlaVista>
      )}
      {entendio && (
        <AlaVista>
          <p className="ea-linea ea-junto"><M t={`${pot("x", "-3")} = \\dfrac{${cte(1)}}{${pot("x", 3)}}`} /></p>
          <p className="pc-porque">El exponente negativo <strong>manda la potencia abajo</strong> con exponente positivo. No cambia el signo:</p>
          <p className="ea-linea ea-junto"><M t={`${pot(3, "-3")} = \\dfrac{${cte(1)}}{${pot(3, 3)}} = \\dfrac{${cte(1)}}{${cte(27)}}`} /></p>
        </AlaVista>
      )}
    </>
  );
}

/* ── P4 · Tú solo: 5⁻² + la ficha ─────────────────────────────────────── */
const P4_RES = {
  respuesta: "1/25", pideFactorizada: false,
  sinOperar: "^(?!1\\/25$)",
  mensajeSinOperar: "Es el mismo número, pero escríbelo como una fracción sin exponentes, con la raya: 1/algo.",
  alAcertar: "Eso: 5⁻² = 1/5² = 1/25. Dos filas bajo 5⁰ = 1: 1 ÷ 5 ÷ 5.",
  errores: [
    { expresion: "-25", codigo: "E-A9", mensaje: "El exponente negativo no da un número negativo: da una fracción. Bajo 5⁰ = 1 se divide entre 5 dos veces." },
    { expresion: "-10", codigo: "E-A9b", mensaje: "El exponente no multiplica a la base (5 · (−2)): cuenta cuántas veces se divide entre 5 desde 1." },
    { expresion: "1/10", codigo: "E-A9c", mensaje: "Va abajo, bien, pero 5² es 5 · 5 = 25, no 5 · 2 = 10." },
    { expresion: "-1/25", codigo: "E-A9d", mensaje: "El 25 abajo va bien, pero sin signo menos: todas las filas de la escalera son positivas." },
    { expresion: "25", codigo: "E-A9e", mensaje: "Ese es 5². El exponente negativo manda la potencia abajo: 1/5²." },
  ],
};
function P4Solo({ listo }) {
  const [bien, setBien] = useState(false);
  return (
    <>
      <div className="pc-pizarra ea6-pizarra ea8-p4">
        <span className="pc-rotulo">Tú solo · exponente negativo</span>
        <p className="ea-linea ea-grande"><M t={pot(5, -2)} /></p>
      </div>
      <EntradaMate q={Q("ea8-q4")} datos={false} etiqueta="Una fracción sin exponentes" placeholder="Ej.: 3/4" teclas={TECLAS_FRAC} fraccion ejercicio={P4_RES} onBien={() => { setBien(true); listo(); }} />
      {bien && (
        <AlaVista>
          <Ficha titulo="Exponente cero y exponentes negativos" boton="Ver la ficha: exponente cero y exponentes negativos"
            definicion={<>Para <M t="a \ne 0" /> y <M t="n" /> entero positivo: <span className="nr-sin-corte"><M t="a^0 = 1" /></span> y <span className="nr-sin-corte"><M t="a^{-n} = \dfrac{1}{a^n}" /></span>. Así, las leyes de los exponentes siguen valiendo con cualquier exponente entero.</>}
            ejemplos={[
              { tex: "7^0 = 1", nota: "Una fila bajo 7¹: 7 ÷ 7 = 1." },
              { tex: "10^{-3} = \\dfrac{1}{1000}", nota: "Tres veces ÷10 desde 1." },
              { tex: "x^{-2} = \\dfrac{1}{x^2}", nota: "Con x ≠ 0: la potencia pasa abajo." },
            ]}
            contraejemplos={[
              { tex: "7^0", nota: "No da 0 ni 7: da 1." },
              { tex: "10^{-3}", nota: "No da −1000: es una fracción positiva." },
              { tex: "0^0", nota: "No se define: para llegar a él habría que dividir entre 0." },
            ]} />
        </AlaVista>
      )}
    </>
  );
}

export const A8 = {
  id: "pc-ea-a08-exponente-cero-negativo",
  etiqueta: "precalculo/exponente-cero-negativo",
  titulo: "Exponente cero y exponentes negativos",
  pantallas: [
    { C: P1Cero, titulo: "¿Cuánto vale 3⁰?" },
    { C: P2Escalera, titulo: "Más abajo del cero" },
    { C: P3DosFormas, titulo: "Una división, dos formas" },
    { C: P4Solo, titulo: "Ahora calculas tú" },
  ],
};

export default function A8Cero(props) {
  return <Aprender rotulo="Expresiones algebraicas · A8" titulo={A8.titulo} etiqueta={A8.etiqueta} pantallas={A8.pantallas} {...props} />;
}
