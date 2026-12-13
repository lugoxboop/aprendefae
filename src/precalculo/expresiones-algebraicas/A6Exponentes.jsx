import { useEffect, useLayoutEffect, useRef, useState } from "react";
import Aprender from "../comun/Aprender.jsx";
import Mascota from "../../components/Mascota.jsx";
import { Autoexplicacion, EntradaMate, Enunciado, Ficha, M, Q, Stepper } from "../comun/piezas.jsx";
import { AlaVista } from "../numeros-reales/N4Jerarquia.jsx";
import { Banda, pegar } from "../comun/piezas.jsx";
import "../numeros-reales/numeros-reales.css";
import "./expresiones-algebraicas.css";

/*
 * A6 · Producto y cociente de igual base   concepto: precalculo/leyes-exponentes   id: pc-ea-a06-igual-base
 * Plan: temas/precalculo/expresiones-algebraicas/plan.md (A6). Subtema: leyes-exponentes (sesión 8).
 * Bases: T1 N3 (precalculo/potencias-y-raices: el exponente cuenta factores).
 * Idea: al multiplicar potencias de igual base se SUMAN los exponentes y al dividir se RESTAN, porque se
 *   cuentan factores (y cada x ÷ x = 1).
 * Lo que confunde (plan): x² · x³ = x⁶ (E-A6, multiplicar exponentes) y 2³ · 2⁴ = 4⁷ (E-A7, multiplicar bases).
 * Formato (plan): SIMULADOR «cuenta los factores»: la potencia se despliega en x · x · x…, los dos grupos se
 *   juntan, se cuentan y se vuelven a plegar en una sola potencia. Regla con su porqué.
 *   P1 predice y revela (problema antes): x⁴ · x² con la cadena que se despliega, se junta, se cuenta y se
 *      pliega en x⁶; prueba de equivalencia en vivo contra x⁸ y 2x⁶.
 *   P2 simulador: dos contadores de exponente; tarea concreta (armar x⁷) y autoexplicación: ¿por qué x⁷ y no x¹²?
 *   P3 predice y revela de E-A7: 3² · 3³ (3⁵, 9⁵ o 3⁶) con la cadena de 3 y los valores reales.
 *   P4 ejemplo resuelto del cociente: x⁷ ÷ x³ como fracción; cada x de abajo SUBE a su pareja y el par queda
 *      en 1; autoexplicación del porqué; quedan 7 − 3 = 4.
 *   P5 solo: x⁶ · x³ ÷ x⁴ escrito por el estudiante + la ficha.
 * Concreto (Teo simplifica una fórmula de la oficina) → dibujo (la cadena de factores, base cian y conteo rosa)
 *   → símbolos (la potencia con su exponente rosa). Colores del plan §6: base = cian, exponente = rosa.
 * Mascota: el zorro Teo (P1). Sin metáfora: la cadena de factores ES la definición de potencia (N3).
 * Números distintos de los Hacer de Gen (h07: x²·x³, 2³·2⁴, x⁵·x, (x²)³, (2x)³, x⁶ ÷ x²).
 * Respaldo: problema antes de la explicación (Kapur, 2008); predecir y ver refutada la intuición (Kowalski y
 *   Taylor, 2009); autoexplicación con menú (Aleven y Koedinger, 2002); representaciones múltiples con el
 *   mismo color (Ainsworth, 2006; Mayer, 2009); movimiento continuo de los factores (regla 7, criterio).
 * Fidelidad: Stewart, Redlin y Watson, Precálculo 6.ª ed., §1.2, leyes de exponentes: aᵐaⁿ = aᵐ⁺ⁿ y
 *   aᵐ/aⁿ = aᵐ⁻ⁿ (a ≠ 0), «para multiplicar dos potencias del mismo número, se suman los exponentes»;
 *   sílabo FIGO201I, sesión 8. Aquí m > n; el exponente cero y los negativos son A8.
 */

const suave = () => window.matchMedia?.("(prefers-reduced-motion: no-preference)").matches;
const num = (n) => (n < 0 ? `−${-n}` : String(n));
/* Potencia con la base en cian y el exponente en rosa. */
export const pot = (b, n) => `\\htmlClass{t-lin}{${b}}^{\\htmlClass{t-fac}{${n}}}`;
const SUP = "⁰¹²³⁴⁵⁶⁷⁸⁹";
const sup = (n) => String(n).split("").map((d) => SUP[+d]).join("");

/*
 * FLIP por claves: cada elemento con data-k se mide ANTES del cambio de `fase` (en el render, como en A5) y,
 * ya pintado, viaja desde donde estaba. Un elemento nuevo con data-desde sale de la posición del elemento
 * que nombra (la potencia que se despliega). Posiciones relativas a la caja: el scroll no las altera.
 */
export function useViaje(caja, fase) {
  const antes = useRef(null);
  const previo = useRef(fase);
  if (previo.current !== fase && caja.current && !antes.current) {
    const base = caja.current.getBoundingClientRect();
    const pos = {};
    caja.current.querySelectorAll("[data-k]").forEach((el) => {
      const r = el.getBoundingClientRect();
      pos[el.dataset.k] = { x: r.left - base.left + r.width / 2, y: r.top - base.top + r.height / 2 };
    });
    antes.current = pos;
  }
  useLayoutEffect(() => {
    if (previo.current === fase) return;
    previo.current = fase;
    const a = antes.current; antes.current = null;
    if (!a || !suave() || !caja.current) return;
    const base = caja.current.getBoundingClientRect();
    caja.current.querySelectorAll("[data-k]").forEach((el, i) => {
      const r0 = a[el.dataset.k] || a[el.dataset.desde];
      if (!r0) return;
      const r = el.getBoundingClientRect();
      const dx = r0.x - (r.left - base.left + r.width / 2);
      const dy = r0.y - (r.top - base.top + r.height / 2);
      if (Math.abs(dx) < 1 && Math.abs(dy) < 1) return;
      const nuevo = !a[el.dataset.k];
      el.animate([
        { transform: `translate(${dx}px, ${dy}px)${nuevo ? " scale(.6)" : ""}`, opacity: nuevo ? 0 : 1 },
        { transform: "translate(0, -10px)", opacity: 1, offset: 0.6 },
        { transform: "none", opacity: 1 },
      ], { duration: 900, delay: nuevo ? i * 70 : 0, easing: "ease-in-out", fill: "backwards" });
    });
  }, [fase]); // eslint-disable-line react-hooks/exhaustive-deps
}

/*
 * Cadena: el producto de potencias de igual base, en cinco fases.
 *   0 potencias          x⁴ · x²
 *   1 desplegada         (x · x · x · x) · (x · x), cada grupo con su corchete rosa «x⁴»
 *   2 junta              una sola fila de factores (los grupos se acercan)
 *   3 contada            cada factor con su número rosa 1, 2, 3…
 *   4 plegada            debajo baja «= x⁶»
 */
export function Cadena({ base = "x", grupos, fase, titulo, suma = true }) {
  const caja = useRef(null);
  useViaje(caja, Math.min(fase, 2));
  const total = grupos.reduce((s, n) => s + n, 0);
  if (fase === 0) {
    return (
      <div className="ea6-cadena" ref={caja} role="img" aria-label={titulo}>
        <p className="ea6-fila">
          {grupos.map((n, i) => (
            <span key={i} className="ea6-par">
              {i > 0 && <span className="ea6-op" data-k={`o${i}`}>·</span>}
              <span className="ea6-pot" data-k={`g${i}`}><M t={pot(base, n)} /></span>
            </span>
          ))}
        </p>
      </div>
    );
  }
  let cuenta = 0;
  const ficha = (i, j) => {
    cuenta += 1;
    return (
      <span key={`c${i}-${j}`} className="ea6-factor" data-k={`c${i}-${j}`} data-desde={`g${i}`}>
        {(i > 0 || j > 0) && <span className="ea6-punto" aria-hidden="true">·</span>}
        <span className="ea6-base"><M t={`\\htmlClass{t-lin}{${base}}`} /></span>
        {fase >= 3 && <small className="ea6-n t-fac" style={{ animationDelay: `${(cuenta - 1) * 140}ms` }}>{cuenta}</small>}
      </span>
    );
  };
  return (
    <div className="ea6-cadena" ref={caja} role="img" aria-label={titulo}>
      <p className="ea6-fila ea6-factores" data-junta={fase >= 2 ? "1" : "0"} data-largo={grupos.reduce((a, b) => a + b, 0) > 7 ? "1" : "0"}>
        {grupos.map((n, i) => (
          fase === 1 ? (
            <span key={i} className="ea6-grupo">
              <span className="ea6-grupo-fila">{Array.from({ length: n }, (_, j) => ficha(i, j))}</span>
              <span className="ea6-corchete" aria-hidden="true"><M t={pot(base, n)} /></span>
            </span>
          ) : Array.from({ length: n }, (_, j) => ficha(i, j))
        ))}
      </p>
      {fase >= 4 && suma && (
        <p className="ea6-res" aria-live="polite">
          <M t={`= ${pot(base, total)}`} />
          <small>{grupos.map((n) => n).join(" + ")} = {total} factores</small>
        </p>
      )}
    </div>
  );
}

/* Avanza las fases de una cadena con pausas (para que se vea cada paso). */
export function useFases(hasta, { pausa = 1300 } = {}) {
  const [fase, setFase] = useState(0);
  const [corre, setCorre] = useState(false);
  useEffect(() => {
    if (!corre || fase >= hasta) return undefined;
    const t = setTimeout(() => setFase((f) => f + 1), fase === 0 ? 200 : suave() ? pausa : 80);
    return () => clearTimeout(t);
  }, [corre, fase, hasta, pausa]);
  return [fase, () => setCorre(true), fase >= hasta];
}
export const ROTULO_FASE = ["Las dos potencias", "Cada potencia se despliega en sus factores", "Los factores se juntan en una fila", "Se cuentan los factores", "Se vuelven a plegar en una potencia"];

/*
 * Predicción con las opciones en KaTeX (base cian, exponente rosa): con superíndices de texto el
 * exponente mide ~6 px a 320 y es justo lo que separa una opción de otra (verificador, 1.ª ronda).
 */
export function PrediccionTex({ q, tex, onElegir }) {
  const [elegida, setElegida] = useState(null);
  const op = elegida != null ? q.opciones[elegida] : null;
  return (
    <>
      <div className="pc-opciones ea6-opciones" role="group" aria-label={q.pregunta}>
        {q.opciones.map((o, i) => (
          <button key={i} type="button" className="pc-opcion" aria-label={o.texto} aria-pressed={elegida === i} data-bien={o.bien ? "1" : "0"}
            onClick={() => { setElegida(i); onElegir?.(o); }}><M t={tex[i]} /></button>
        ))}
      </div>
      {op && <Banda tipo={op.bien ? "bien" : "error"}>{pegar(op.devolucion)}</Banda>}
    </>
  );
}

/* ── P1 · x⁴ · x² (predice y revela, problema antes) ─────────────────── */
const P1_FILAS = [
  { tex: pot("x", 6), f: (x) => x ** 6 },
  { tex: pot("x", 8), f: (x) => x ** 8 },
  { tex: `2${pot("x", 6)}`, f: (x) => 2 * x ** 6 },
];
function P1Cuenta({ listo }) {
  const q = Q("ea6-q1");
  const [op, setOp] = useState(null);
  const [fase, correr, plegada] = useFases(4);
  const [x, setX] = useState(2);
  const [vistos, setVistos] = useState(() => new Set([2]));
  /* Solo x = 2, 3, 4: con x = 0 o 1 hasta x⁸ «coincide» (frío, 2.ª ronda). */
  const ya = plegada && vistos.size >= 3;
  useEffect(() => { if (op) { const t = setTimeout(correr, suave() ? 700 : 50); return () => clearTimeout(t); } return undefined; }, [op]); // eslint-disable-line react-hooks/exhaustive-deps
  useEffect(() => { if (ya) listo(); }, [ya]); // eslint-disable-line react-hooks/exhaustive-deps
  const baseV = x ** 4 * x ** 2;
  return (
    <>
      <div className="pc-fila-mascota">
        <Mascota especie="zorro" puestos={["gorra"]} tamano={80} animo="tranquila" titulo="Teo, el zorro que lleva las cuentas de la oficina" />
        <p className="pc-globo">Aún no lo vimos: predice.</p>
      </div>
      <Enunciado q={q} datos={false} />
      <PrediccionTex q={q} tex={[pot("x", 6), pot("x", 8), `2${pot("x", 6)}`]} onElegir={setOp} />
      {op && (
        <AlaVista>
          <div className="pc-pizarra ea6-pizarra" aria-live="polite">
            <span className="pc-rotulo">{ROTULO_FASE[fase]}</span>
            <Cadena grupos={[4, 2]} fase={fase} titulo={plegada ? "x⁴ · x² son 6 factores x: x⁶" : "x⁴ · x² desplegado en factores"} />
          </div>
          {plegada && (
            <AlaVista>
              <div className="pc-pizarra ea-prueba ea6-prueba" aria-live="polite">
                <span className="pc-rotulo">Prueba con <span className="ea-simb"><M t={`x = ${num(x)}`} /></span></span>
                <div className="ea-prueba-fila" data-base="1"><span><M t={`${pot("x", 4)} \\cdot ${pot("x", 2)}`} /></span><strong>{num(baseV)}</strong></div>
                {P1_FILAS.map((fl) => {
                  const v = fl.f(x);
                  return (
                    <div key={fl.tex} className="ea-prueba-fila" data-igual={v === baseV ? "1" : "0"}>
                      <span><M t={fl.tex} /></span><strong>{num(v)}</strong>
                      <small>{v === baseV ? "coincide" : "✗ distinto"}</small>
                    </div>
                  );
                })}
              </div>
              <Stepper nombre="x" etiqueta={<>Valor de <M t="x" /></>} valor={x} min={2} max={4} formato={num} onCambio={(v) => { setX(v); setVistos((s) => new Set(s).add(v)); }} />
              {!ya && <p className="pc-texto-2">Cambia <M t="x" /> con los botones: ¿cuál coincide siempre?</p>}
              {ya && <AlaVista><p className="pc-porque">Cada exponente cuenta factores: <M t={pot("x", 4)} /> trae 4 y <M t={pot("x", 2)} /> trae 2. Juntos son 4 + 2 = 6. Por eso, con la <strong>misma base</strong>, al multiplicar <strong>se suman los exponentes</strong>.</p></AlaVista>}
            </AlaVista>
          )}
        </AlaVista>
      )}
    </>
  );
}

/* ── P2 · Simulador «cuenta los factores» ─────────────────────────────── */
function P2Simulador({ listo }) {
  const [m, setM] = useState(2);
  const [n, setN] = useState(2);
  const [armo, setArmo] = useState(null);
  const [respondio, setRespondio] = useState(false);
  useEffect(() => { if (m === 3 && n === 4 && !armo) setArmo([m, n]); }, [m, n]); // eslint-disable-line react-hooks/exhaustive-deps
  return (
    <>
      <p className="pc-texto">Cambia los dos exponentes y mira cómo cambia la fila de factores.</p>
      <div className="pc-pizarra ea6-pizarra" aria-live="polite">
        <span className="pc-rotulo"><span className="ea-simb"><M t={`${pot("x", m)} \\cdot ${pot("x", n)}`} /></span></span>
        <Cadena key={`${m}-${n}`} grupos={[m, n]} fase={4} suma={respondio} titulo={`x${sup(m)} · x${sup(n)} son ${m + n} factores x: x${sup(m + n)}`} />
      </div>
      <div className="ea6-controles">
        <Stepper nombre="el primer exponente" etiqueta={<>Primer exponente</>} valor={m} min={1} max={5} onCambio={setM} />
        <Stepper nombre="el segundo exponente" etiqueta={<>Segundo exponente</>} valor={n} min={1} max={5} onCambio={setN} />
      </div>
      {!armo && <p className="pc-texto-2">Tarea: arma con los botones <M t={`${pot("x", 3)} \\cdot ${pot("x", 4)}`} />.</p>}
      {armo && (
        <AlaVista>
          <p className="pc-texto-2">Ya está armado. Cuenta los factores de la fila.</p>
          <Autoexplicacion q={Q("ea6-q2")} onBien={() => { setRespondio(true); listo(); }} />
        </AlaVista>
      )}
    </>
  );
}

/* ── P3 · 3² · 3³ (predice y revela de E-A7) ──────────────────────────── */
const P3_FILAS = [
  { tex: pot("3", 5), v: 3 ** 5, cuenta: "243" },
  { tex: pot("9", 5), v: 9 ** 5, cuenta: "59\\,049" },
  { tex: pot("3", 6), v: 3 ** 6, cuenta: "729" },
];
function P3Base({ listo }) {
  const q = Q("ea6-q3");
  const [op, setOp] = useState(null);
  const [fase, correr, plegada] = useFases(4);
  useEffect(() => { if (op) { const t = setTimeout(correr, suave() ? 700 : 50); return () => clearTimeout(t); } return undefined; }, [op]); // eslint-disable-line react-hooks/exhaustive-deps
  useEffect(() => { if (plegada) { const t = setTimeout(listo, 1200); return () => clearTimeout(t); } return undefined; }, [plegada]); // eslint-disable-line react-hooks/exhaustive-deps
  return (
    <>
      <Enunciado q={q} datos={false} />
      <PrediccionTex q={q} tex={[pot("3", 5), pot("9", 5), pot("3", 6)]} onElegir={setOp} />
      {op && (
        <AlaVista>
          <div className="pc-pizarra ea6-pizarra" aria-live="polite">
            <span className="pc-rotulo">{ROTULO_FASE[fase]}</span>
            <Cadena base="3" grupos={[2, 3]} fase={fase} titulo={plegada ? "3² · 3³ son 5 factores 3: 3⁵" : "3² · 3³ desplegado en factores"} />
          </div>
          {plegada && (
            <AlaVista>
              <div className="pc-pizarra ea-prueba ea6-prueba">
                <span className="pc-rotulo">Con calculadora</span>
                <div className="ea-prueba-fila" data-base="1"><span><M t={`${pot("3", 2)} \\cdot ${pot("3", 3)}`} /></span><strong><M t={"9 \\cdot 27 = 243"} /></strong></div>
                {P3_FILAS.map((fl) => (
                  <div key={fl.tex} className="ea-prueba-fila" data-igual={fl.v === 243 ? "1" : "0"}>
                    <span><M t={fl.tex} /></span><strong><M t={fl.cuenta} /></strong>
                    <small>{fl.v === 243 ? "coincide" : "✗ distinto"}</small>
                  </div>
                ))}
              </div>
              <p className="pc-porque">La base dice <strong>qué</strong> se multiplica; el exponente, <strong>cuántas veces</strong>. Los cinco factores siguen siendo 3: la base se copia y solo se suman los exponentes.</p>
            </AlaVista>
          )}
        </AlaVista>
      )}
    </>
  );
}

/* ── P4 · Cociente: x⁷ ÷ x³ como fracción (ejemplo resuelto) ──────────── */
/* Fracción de factores: cada x de abajo sube a su pareja de arriba y el par queda en 1. */
export function Cociente({ arriba, abajo, tachados, unos = true, titulo }) {
  const caja = useRef(null);
  const ult = useRef(tachados);
  useLayoutEffect(() => {
    const k = tachados; const a = ult.current; ult.current = k;
    if (k <= a || !suave() || !caja.current) return;
    const de = caja.current.querySelector(`[data-abajo="${k - 1}"] .ea6-base`);
    const a2 = caja.current.querySelector(`[data-arriba="${k - 1}"] .ea6-base`);
    if (!de || !a2) return;
    const r1 = de.getBoundingClientRect(); const r2 = a2.getBoundingClientRect();
    de.animate([{ transform: "none" }, { transform: `translate(${r2.left - r1.left}px, ${r2.top - r1.top + 14}px)`, offset: 0.55 }, { transform: "none" }],
      { duration: 900, easing: "ease-in-out" });
  }, [tachados]);
  const fila = (n, lado) => Array.from({ length: n }, (_, j) => (
    <span key={j} className="ea6-factor" {...{ [`data-${lado}`]: j }} data-tachado={j < tachados ? "1" : "0"} style={{ "--ea6-retardo": suave() ? "520ms" : "0ms" }}>
      {j > 0 && <span className="ea6-punto" aria-hidden="true">·</span>}
      <span className="ea6-base"><M t="\htmlClass{t-lin}{x}" /></span>
      {unos && j < tachados && <small className="ea6-uno t-fac" aria-hidden="true">1</small>}
    </span>
  ));
  return (
    <div className="ea6-cociente" ref={caja} role="img" aria-label={titulo}>
      <p className="ea6-fila ea6-factores ea6-arriba">{fila(arriba, "arriba")}</p>
      <span className="ea6-raya" aria-hidden="true" />
      <p className="ea6-fila ea6-factores ea6-abajo">{fila(abajo, "abajo")}</p>
    </div>
  );
}
function P4Cociente({ listo }) {
  const [tachados, setTachados] = useState(0);
  const [corre, setCorre] = useState(false);
  const [entendio, setEntendio] = useState(false);
  useEffect(() => {
    if (!corre || tachados >= 3) return undefined;
    const t = setTimeout(() => setTachados((v) => v + 1), tachados === 0 ? 150 : suave() ? 1100 : 60);
    return () => clearTimeout(t);
  }, [corre, tachados]);
  const listos = tachados >= 3;
  useEffect(() => { if (entendio) listo(); }, [entendio]); // eslint-disable-line react-hooks/exhaustive-deps
  return (
    <>
      <p className="pc-texto">Ahora una división: <span className="nr-sin-corte"><M t={`${pot("x", 7)} \\div ${pot("x", 3)}`} /></span>. Escrita como fracción, son 7 factores <M t="x" /> arriba y 3 abajo (con <M t="x \ne 0" />).</p>
      <div className="pc-pizarra ea6-pizarra" aria-live="polite">
        <span className="pc-rotulo">{listos ? "Tres pares tachados: quedan 4 factores arriba" : tachados ? "Cada x de abajo sube a su pareja" : "Arriba 7 factores, abajo 3"}</span>
        <Cociente arriba={7} abajo={3} tachados={tachados} unos={entendio} titulo={listos ? "Tres pares x sobre x tachados; quedan x⁴" : "x⁷ sobre x³ desplegados en factores"} />
      </div>
      {!corre && <button type="button" className="pc-boton pc-boton-chico" onClick={() => setCorre(true)}>Tachar los pares</button>}
      {listos && (
        <AlaVista>
          <Autoexplicacion q={Q("ea6-q4")} onBien={() => setTimeout(() => setEntendio(true), 700)} />
        </AlaVista>
      )}
      {entendio && (
        <AlaVista>
          <p className="ea-linea ea-junto"><M t={`${pot("x", 7)} \\div ${pot("x", 3)} = ${pot("x", "7 - 3")} = ${pot("x", 4)}`} /></p>
          <p className="pc-porque">Cada par vale 1 y quedan 7 − 3 = 4 factores. Por eso, con la misma base, al dividir <strong>se restan los exponentes</strong>.</p>
        </AlaVista>
      )}
    </>
  );
}

/* ── P5 · Tú solo: x⁶ · x³ ÷ x⁴ + la ficha ──────────────────────────────── */
const P5_RES = {
  respuesta: "x^5", pideFactorizada: false,
  sinOperar: "\\*|/|x.*x|\\(",
  mensajeSinOperar: "Es equivalente, pero aún quedan operaciones: deja una sola potencia de x.",
  alAcertar: "Eso: x⁶ · x³ = x⁹ (6 + 3 = 9) y x⁹ ÷ x⁴ = x⁵ (9 − 4 = 5).",
  errores: [
    { expresion: "x^14", codigo: "E-A6", mensaje: "Así se multiplicaron los exponentes: 6 · 3 = 18 y 18 − 4 = 14. Al multiplicar se cuentan factores: 6 + 3 = 9." },
    { expresion: "x^13", codigo: "E-A6b", mensaje: "Al dividir, los factores de abajo se tachan con los de arriba: se resta, 9 − 4, no se suma." },
    { expresion: "x^9", codigo: "E-A6c", mensaje: "Ese es x⁶ · x³. Falta dividir entre x⁴: 9 − 4." },
    { expresion: "x^-1", codigo: "E-A6d", mensaje: "Se restó todo: 6 − 3 − 4. Pero x³ multiplica: 6 + 3 = 9, y luego 9 − 4." },
  ],
};
function P5Solo({ listo }) {
  const [bien, setBien] = useState(false);
  return (
    <>
      <div className="pc-pizarra ea6-pizarra">
        <span className="pc-rotulo">Tú solo · producto y cociente</span>
        <p className="ea-linea ea-grande"><M t={`${pot("x", 6)} \\cdot ${pot("x", 3)} \\div ${pot("x", 4)}`} /></p>
      </div>
      <EntradaMate q={Q("ea6-q5")} datos={false} etiqueta="Una sola potencia de x" placeholder="Ej.: x^2" ejercicio={P5_RES} onBien={() => { setBien(true); listo(); }} />
      {bien && (
        <AlaVista>
          <Ficha titulo="Producto y cociente de igual base" boton="Ver la ficha: producto y cociente de igual base"
            definicion={<>Con la <strong>misma base</strong> y exponentes enteros positivos: <span className="nr-sin-corte"><M t="a^m \cdot a^n = a^{m+n}" /></span> y <span className="nr-sin-corte"><M t="a^m \div a^n = a^{m-n}" /></span> (<M t="a \ne 0" />). La base se copia; los exponentes cuentan factores.</>}
            ejemplos={[
              { tex: "x^2 \\cdot x^5 = x^7", nota: "2 factores más 5 factores: 7." },
              { tex: "5^3 \\cdot 5 = 5^4", nota: "5 es 5¹: 3 + 1 = 4." },
              { tex: "x^9 \\div x^6 = x^3", nota: "Seis pares se tachan: 9 − 6 = 3." },
            ]}
            contraejemplos={[
              { tex: "x^2 \\cdot x^5", nota: "No da x¹⁰: los exponentes se suman, no se multiplican." },
              { tex: "5^3 \\cdot 5^4", nota: "No da 25⁷: la base se copia, no se multiplica." },
              { tex: "2^3 \\cdot 5^2", nota: "No se junta en una potencia: las bases son distintas." },
            ]} />
        </AlaVista>
      )}
    </>
  );
}

export const A6 = {
  id: "pc-ea-a06-igual-base",
  etiqueta: "precalculo/leyes-exponentes",
  titulo: "Producto y cociente de igual base",
  pantallas: [
    { C: P1Cuenta, titulo: "¿Cuánto da x⁴ · x²?" },
    { C: P2Simulador, titulo: "Cuenta los factores" },
    { C: P3Base, titulo: "¿Y la base?" },
    { C: P4Cociente, titulo: "Dividir: cada par se va" },
    { C: P5Solo, titulo: "Ahora simplificas tú" },
  ],
};

export default function A6Exponentes(props) {
  return <Aprender rotulo="Expresiones algebraicas · A6" titulo={A6.titulo} etiqueta={A6.etiqueta} pantallas={A6.pantallas} {...props} />;
}
