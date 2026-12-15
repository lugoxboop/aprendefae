import { useEffect, useRef, useState } from "react";
import Aprender from "../comun/Aprender.jsx";
import Mascota from "../../components/Mascota.jsx";
import Formula from "../../mate/Formula.jsx";
import { Autoexplicacion, Banda, Enunciado, Ficha, M, Q, Stepper } from "../comun/piezas.jsx";
import { AlaVista } from "../numeros-reales/N4Jerarquia.jsx";
import { AlaVistaTras } from "../polinomios/P2MonomioPolinomio.jsx";
import { PrediccionVista } from "../expresiones-racionales/R3Multiplicar.jsx";
import { CSS_BZ, Panda } from "../../../temas/precalculo/ecuaciones/piezas/comun/balanza.jsx";
import { Q as fr, aplicar, resuelta, texEc, texLado, texOp, textoOp } from "../../../temas/precalculo/ecuaciones/piezas/comun/lineal.js";
import "../numeros-reales/numeros-reales.css";
import "./ecuaciones.css";

/*
 * Q1 · Qué es resolver   concepto: precalculo/resolver-ecuacion   id: pc-ec-a01-resolver
 * Plan: temas/precalculo/ecuaciones/plan.md (Q1). Subtema: lineales (sesión 24).
 * Bases: evaluar una expresión (T2 A2) y la igualdad como balanza (B0 del piloto #853).
 * Idea: una SOLUCIÓN es un número que vuelve verdadera la ecuación; RESOLVER es encontrarlas todas.
 *   Cada paso hace lo mismo a los dos lados y deja una ecuación EQUIVALENTE (mismas soluciones).
 *   Al final se COMPRUEBA metiendo el valor en la ecuación original.
 * Lo que confunde (plan): operar en un solo lado; «pasar al otro lado» como magia; no comprobar.
 * Formato (plan): SIMULADOR de balanza (la misma escena de los Hacer de Gen: el panda sostiene la
 *   balanza, la operación cae como ficha rosa en los platos) + comprobación:
 *   P1 concreto (problema antes): 3x + 5 = 20 en la balanza; se tantea x hasta nivelarla → solución.
 *   P2 predice y revela: Teo quita el 5 solo del plato izquierdo → la balanza se inclina; el panda lo
 *      quita de los dos → sigue nivelada, y con ÷ 3 en los dos queda x = 5.
 *   P3 simulador: 4x + 3 = 2x + 11 con fichas de operación; cada paso queda en la lista y, al llegar a
 *      x = 4, el gato comprueba x = 4 en TODAS las líneas → autoexplicación (ec1-q2) → equivalentes.
 *   P4 tú solo: 6x − 7 = 2x + 13 con las fichas, sin pista, comprobación del gato + «¿es solución?»
 *      (ec1-q3, comprobar el x = 3 de Sofía) + ficha.
 * Colores (plan §6): x cian, constante ámbar, la operación a los dos lados rosa (ficha punteada con
 *   texto: nunca solo color). Sobre los platos, los mismos papeles en tono oscuro (lineal.js).
 * Mascotas (plan §6, fieles): el panda de la balanza (P1, P2) y el gato que comprueba (P3, P4), como
 *   en B0 y en los Hacer de Gen. Teo y Sofía son los pasantes de la oficina.
 * Números distintos de los Hacer de Gen (h01: 2x + 6 = 10, 3x − 4 = 11, 5x + 3 = 2x + 15, x/4 + 1 = 3,
 *   4x − 7 = 2x + 5).
 * Fidelidad (plan §1, regla 10): la balanza es exacta para sumar, restar, multiplicar y dividir los dos
 *   lados por un número distinto de 0; la ficha lo dice (×0 rompe la equivalencia).
 * Respaldo: problema antes de la explicación (Kapur, 2008); la balanza como modelo de la igualdad
 *   (Knuth y otros, 2006); predice y revela contra una intuición falsa (refutación: Tippett, 2010);
 *   simulador con retroalimentación inmediata (de Jong y van Joolingen, 1998); autoexplicación con menú
 *   (Aleven y Koedinger, 2002).
 * Fuente: Stewart, Redlin y Watson, Precálculo 6.ª ed., §1.5 (ecuación, solución o raíz, resolver,
 *   ecuaciones equivalentes, propiedades de la igualdad); sílabo FIGO201I, sesión 24. Cifras inventadas.
 */

const suave = () => window.matchMedia?.("(prefers-reduced-motion: no-preference)").matches;
const verAhora = (el, block = "nearest", ms = 80) => setTimeout(() => el?.scrollIntoView({ block, behavior: suave() ? "smooth" : "auto" }), ms);
const ec = (a, b, c, d) => ({ a: fr(a), b: fr(b), c: fr(c), d: fr(d) });
/* Valor de un lado a·x + b con x entero (fracciones exactas → número). */
const lado = (a, b, x) => (a.n * x) / a.d + b.n / b.d;
const sinMenos = (t) => t.replace(/-/g, "−");
const igualTex = (e) => texEc(e);
const ver = (v) => (Number.isInteger(v) ? sinMenos(String(v)) : sinMenos(v.toFixed(2)));

/*
 * BalanzaLados: la balanza de Gen (mismas imágenes y clases .bz) con una diferencia: la ficha rosa
 * puede caer en UN plato («i» o «d») o en los dos. Gen solo la deja caer en los dos (en sus Hacer toda
 * operación es válida); aquí P2 necesita mostrar el error de hacerla en un solo lado.
 */
export function BalanzaLados({ izq, der, inclina = 0, caida = null, etiqueta, nivel = null, rotulos = ["izquierda", "derecha"] }) {
  const grados = Math.max(-1, Math.min(1, inclina)) * 12;
  const dy = Math.sin((grados * Math.PI) / 180) * 112;
  const ficha = (l) => caida && (caida.lados ?? ["i", "d"]).includes(l) && (
    <span key={`${caida.clave}-${l}`} className="bz-ficha" aria-hidden="true"><Formula tex={caida.tex} /></span>
  );
  return (
    <div className="bz" role="img" aria-label={etiqueta}>
      <style>{CSS_BZ}</style>
      <svg viewBox="0 0 340 200" aria-hidden="true">
        <image href="/macro2026/ilustrados/balanza-columna.webp" x={170 - (143 * 156) / 300 / 2} y={46 - (22 * 156) / 300} width={(143 * 156) / 300} height="156" />
        <g className="bz-viga" style={{ transform: `rotate(${-grados}deg)` }}>
          <image href="/macro2026/ilustrados/balanza-viga.webp" x="30" y={46 - (80 * 280) / 610 / 2} width="280" height={(80 * 280) / 610} />
        </g>
      </svg>
      {nivel !== null && <span className="bz-nivel" data-nivel={nivel ? "1" : "0"}>{nivel ? "= nivelada" : "≠ inclinada"}</span>}
      <div className="bz-plato" style={{ left: 0, transform: `translateY(${dy}px)` }} data-plato="izq">
        {ficha("i")}
        <span><small>{rotulos[0]}</small><Formula tex={izq} /></span>
      </div>
      <div className="bz-plato" style={{ right: 0, transform: `translateY(${-dy}px)` }} data-plato="der">
        {ficha("d")}
        <span><small>{rotulos[1]}</small><Formula tex={der} /></span>
      </div>
    </div>
  );
}
const platoTex = (e, l) => (l === "i" ? texLado(e.a, e.b, true, true) : texLado(e.c, e.d, true, true));
const inclinacion = (iz, de) => (iz === de ? 0 : Math.max(-1, Math.min(1, (iz - de) / 8)));

function FinTras({ ms, listo }) {
  useEffect(() => { const t = setTimeout(listo, ms); return () => clearTimeout(t); }, []); // eslint-disable-line react-hooks/exhaustive-deps
  return null;
}

/* ── P1 · ¿Cuál es la solución? (concreto, problema antes) ─────────────── */
const E_P1 = ec(3, 5, 0, 20);
function P1Solucion({ listo }) {
  const [x, setX] = useState(0);
  const [probados, setProbados] = useState([0]);
  const [hallado, setHallado] = useState(false);
  const iz = lado(E_P1.a, E_P1.b, x), de = 20;
  const mover = (v) => {
    setX(v);
    setProbados((p) => (p.includes(v) ? p : [...p, v]));
    if (lado(E_P1.a, E_P1.b, v) === de) setHallado(true);
  };
  return (
    <>
      <div className="pc-fila-mascota">
        <Panda tamano={80} />
        <p className="pc-globo">En mi balanza, la ecuación es <span className="ec-sin-corte"><M t={igualTex(E_P1)} /></span>. ¿Con qué x se nivela?</p>
      </div>
      <div className="pc-pizarra ec-sim">
        <span className="pc-rotulo">Prueba valores de x</span>
        <BalanzaLados izq={`${texLado(E_P1.a, E_P1.b, true, true)}`} der={texLado(E_P1.c, E_P1.d, true, true)} inclina={inclinacion(iz, de)} nivel={iz === de}
          etiqueta={`Con x = ${x}: la izquierda vale ${iz} y la derecha 20. ${iz === de ? "Nivelada." : "Inclinada."}`} />
        <div className="ec-cuenta" aria-live="polite">
          <p><span className="ec-lado">Izquierda</span><span className="ec-sin-corte"><M t={`3(${x}) + 5 = ${iz}`} /></span></p>
          <p><span className="ec-lado">Derecha</span><span className="ec-sin-corte"><M t="20" /></span></p>
        </div>
        <Stepper etiqueta="Valor de x" nombre="x" valor={x} min={0} max={8} onCambio={mover} />
        <p className="ec-probados">Probados: {probados.slice().sort((a, b) => a - b).join(", ")}</p>
      </div>
      {hallado && (
        <AlaVistaTras ms={900}>
          <p className="pc-porque">Con <strong>x = 5</strong> los dos lados valen 20: la igualdad es verdadera. Ese número es la <strong>solución</strong> (o raíz) de la ecuación. <strong>Resolver</strong> es encontrar todas las soluciones.</p>
          <FinTras ms={1200} listo={listo} />
        </AlaVistaTras>
      )}
    </>
  );
}

/* ── P2 · Lo mismo a los dos lados (predice y revela) ─────────────────── */
/* fases: 0 nivelada · 1 −5 solo a la izquierda (se inclina) · 2 −5 a los dos · 3 ÷ 3 a los dos */
const P2_FASES = [
  { e: ec(3, 5, 0, 20), caida: null },
  { e: ec(3, 0, 0, 20), der: ec(0, 0, 0, 20), caida: { tex: "-\\,5", lados: ["i"], clave: "m5i" } },
  { e: ec(3, 0, 0, 15), caida: { tex: "-\\,5", lados: ["i", "d"], clave: "m5" } },
  { e: ec(1, 0, 0, 5), caida: { tex: "\\div 3", lados: ["i", "d"], clave: "d3" } },
];
const P2_BOTON = ["Quitar 5 solo a la izquierda", "Quitar 5 de los dos platos", "Dividir los dos platos entre 3"];
function P2DosLados({ listo }) {
  const q = Q("ec1-q1");
  const [op, setOp] = useState(null);
  const [fase, setFase] = useState(0);
  const piz = useRef(null);
  const lista = useRef(null);
  useEffect(() => { if (op) { const t = verAhora(piz.current, "start", suave() ? 1500 : 30); return () => clearTimeout(t); } return undefined; }, [op]);
  useEffect(() => {
    if (!fase) return undefined;
    const t = verAhora(fase >= 2 ? lista.current : piz.current, fase >= 2 ? "nearest" : "start", 120);
    return () => clearTimeout(t);
  }, [fase]);
  const f = P2_FASES[fase];
  /* Con x = 5 (la solución de P1): fase 1 → izquierda 15, derecha 20. */
  const iz = lado(f.e.a, f.e.b, 5), de = lado(f.e.c, f.e.d, 5);
  const lineas = [P2_FASES[0], P2_FASES[2], P2_FASES[3]].slice(0, fase >= 3 ? 3 : fase >= 2 ? 2 : 1);
  return (
    <>
      <div className="pc-fila-mascota">
        <Mascota especie="zorro" puestos={["gorra"]} tamano={72} animo="tranquila" titulo="Teo, el pasante de la oficina" />
        <p className="pc-globo">Para dejar sola la x, quito el 5. ¿Del plato izquierdo basta?</p>
      </div>
      <div className="pc-pizarra ec-sim" ref={piz} style={{ scrollMarginTop: 12, scrollMarginBottom: 96 }}>
        <span className="pc-rotulo">{fase === 1 ? "Solo a un lado" : fase >= 2 ? "A los dos lados" : "La ecuación en la balanza"}</span>
        <BalanzaLados izq={platoTex(f.e, "i")} der={platoTex(fase === 1 ? f.der : f.e, "d")} inclina={inclinacion(iz, de)} caida={f.caida} nivel={op ? iz === de : null}
          etiqueta={fase === 1 ? "Se quitó 5 solo del plato izquierdo: queda 3x contra 20 y la balanza se inclina a la derecha." : `Nivelada: ${["3x + 5 = 20", "", "3x = 15", "x = 5"][fase]}.`} />
        {fase === 1 && <p className="ec-nota" aria-live="polite">Si x = 5: la izquierda pesa <strong>15</strong> y la derecha <strong>20</strong>. Ya no es una igualdad.</p>}
        {op && fase < 3 && (
          <button type="button" className="pc-boton pc-boton-2 ec-boton-op" onClick={() => setFase(fase + 1)}>{P2_BOTON[fase]}</button>
        )}
      </div>
      <Enunciado q={q} datos={false} />
      <PrediccionVista q={q} onElegir={(o) => setOp((e) => e || o)} />
      {fase >= 2 && (
        <div className="pc-pizarra ec-lista" ref={lista} style={{ scrollMarginBottom: 96 }}>
          <span className="pc-rotulo">Lo que hizo el panda</span>
          <ol>
            {lineas.map((l, k) => (
              <li key={k}><span className="ec-sin-corte"><M t={igualTex(l.e)} /></span>{k > 0 && <span className="ec-op-chica"><M t={P2_FASES[k + 1].caida.tex} /> a los dos</span>}</li>
            ))}
          </ol>
        </div>
      )}
      {fase >= 3 && (
        <AlaVistaTras ms={1200}>
          <p className="pc-porque">Lo que se hace a un lado <strong>se hace al otro</strong>: así la balanza sigue nivelada y la igualdad sigue verdadera. «Pasar el 5 al otro lado» es eso: <strong>restar 5 a los dos lados</strong>.</p>
          <FinTras ms={1200} listo={listo} />
        </AlaVistaTras>
      )}
    </>
  );
}

/*
 * ── Operar con fichas (P3 y P4) ─────────────────────────────────────────
 * Toda ficha se aplica a los dos platos (aplicar de lineal.js). Los pasos quedan en una lista; al
 * quedar x sola, el gato mete el valor en cada línea (comprobación) y se llama onResuelta(valor).
 */
function OperarConFichas({ inicial, ops, rotulo, onResuelta, maxPasos = 6 }) {
  const [pasos, setPasos] = useState([]);
  const [caida, setCaida] = useState(null);
  const [comprobadas, setComprobadas] = useState(0);
  const fichas = useRef(null);
  const gato = useRef(null);
  const actual = pasos.length ? pasos[pasos.length - 1].e : inicial;
  const sol = resuelta(actual);
  const x = sol ? sol.n / sol.d : null;
  const todas = [{ e: inicial }, ...pasos];
  const largo = !sol && pasos.length >= maxPasos;
  const poner = (op) => {
    if (sol) return;
    const e = aplicar(actual, op);
    setPasos((p) => [...p, { e, op }]);
    setCaida({ tex: texOp(op), clave: `${pasos.length}-${textoOp(op)}` });
  };
  useEffect(() => { const t = verAhora(fichas.current, "nearest", 120); return () => clearTimeout(t); }, [pasos.length]);
  /* La comprobación entra línea por línea, después de leer «x sola». */
  useEffect(() => {
    if (!sol) { setComprobadas(0); return undefined; }
    if (comprobadas > todas.length) return undefined;
    const t = setTimeout(() => setComprobadas((c) => c + 1), comprobadas === 0 ? (suave() ? 900 : 30) : (suave() ? 450 : 30));
    return () => clearTimeout(t);
  }, [sol, comprobadas, todas.length]); // eslint-disable-line react-hooks/exhaustive-deps
  useEffect(() => {
    if (comprobadas === 1) { const t = verAhora(gato.current, "nearest", 60); return () => clearTimeout(t); }
    if (sol && comprobadas === todas.length + 1) { onResuelta?.(x); }
    return undefined;
  }, [comprobadas]); // eslint-disable-line react-hooks/exhaustive-deps
  return (
    <>
      <div className="pc-pizarra ec-sim">
        <span className="pc-rotulo">{sol ? "x quedó sola" : rotulo}</span>
        <BalanzaLados izq={platoTex(actual, "i")} der={platoTex(actual, "d")} caida={caida} nivel
          etiqueta={`Balanza nivelada: ${textoEc(actual)}.`} />
      </div>
      <div className="pc-pizarra ec-lista" ref={gato} style={{ scrollMarginBottom: 96 }}>
        <span className="pc-rotulo">{comprobadas ? "El gato comprueba x = " + ver(x) : "Tus pasos"}</span>
        {comprobadas > 0 && (
          <div className="pc-fila-mascota ec-gato">
            <Mascota especie="gato" puestos={["gafas"]} tamano={56} animo="tranquila" titulo="El gato, que comprueba con números" />
            <p className="ec-nota">Meto x = {ver(x)} en cada línea.</p>
          </div>
        )}
        <ol>
          {todas.map((l, k) => (
            <li key={k}>
              <span className="ec-sin-corte"><M t={igualTex(l.e)} /></span>
              {l.op && <span className="ec-op-chica"><M t={texOp(l.op)} /></span>}
              {sol && k < comprobadas && (
                <span className="ec-check"><M t={`${lado(l.e.a, l.e.b, x)} = ${lado(l.e.c, l.e.d, x)}`} /> ✓</span>
              )}
            </li>
          ))}
        </ol>
      </div>
      <div ref={fichas} style={{ scrollMarginBottom: 96 }}>
        {!sol && (
          <>
            <p className="ec-tarea">Toca una ficha: se aplica a los dos platos. Deja la x sola en un plato.</p>
            <div className="ec-ops" role="group" aria-label="Operaciones para los dos lados">
              {ops.map((op) => (
                <button key={textoOp(op)} type="button" className="ec-op" aria-label={`${textoOp(op)} a los dos lados`} onClick={() => poner(op)} disabled={largo}><M t={texOp(op)} /></button>
              ))}
            </div>
          </>
        )}
        {largo && <Banda tipo="casi">Vas largo. Empieza de nuevo: primero junta las x en un solo plato.</Banda>}
        {pasos.length > 0 && !sol && (
          <button type="button" className="pc-boton pc-boton-2 pc-boton-chico ec-reinicio" onClick={() => { setPasos([]); setCaida(null); }}>Empezar de nuevo</button>
        )}
      </div>
    </>
  );
}
const textoEc = (e) => `${texLado(e.a, e.b, false)} = ${texLado(e.c, e.d, false)}`.replace(/\\tfrac\{(\d+)\}\{(\d+)\}/g, "$1/$2");

/* ── P3 · Ecuaciones equivalentes (simulador) ─────────────────────────── */
const P3_OPS = [{ t: "+x", k: -2 }, { t: "+", k: -3 }, { t: "/", k: 2 }, { t: "+", k: 3 }];
function P3Equivalentes({ listo }) {
  const [x, setX] = useState(null);
  const [bien, setBien] = useState(false);
  const preg = useRef(null);
  useEffect(() => { if (x != null) { const t = verAhora(preg.current, "start", suave() ? 700 : 30); return () => clearTimeout(t); } return undefined; }, [x]);
  return (
    <>
      <p className="pc-contexto">Ahora mueves tú. La ecuación: <span className="ec-sin-corte"><M t={igualTex(ec(4, 3, 2, 11))} /></span></p>
      <OperarConFichas inicial={ec(4, 3, 2, 11)} ops={P3_OPS} rotulo="Tus fichas en la balanza" onResuelta={(v) => setX(v)} />
      {x != null && (
        <div ref={preg} style={{ scrollMarginTop: 12 }}>
          <Autoexplicacion q={Q("ec1-q2")} onBien={() => setBien(true)} />
        </div>
      )}
      {bien && (
        <AlaVistaTras ms={1400}>
          <p className="pc-porque">Dos ecuaciones con las mismas soluciones son <strong>equivalentes</strong>. Cada ficha cambia la ecuación por otra equivalente y más simple, hasta que se lee la solución: <strong>x = 4</strong>.</p>
          <FinTras ms={1200} listo={listo} />
        </AlaVistaTras>
      )}
    </>
  );
}

/* ── P4 · Tú solo + comprobar ─────────────────────────────────────────── */
const P4_OPS = [{ t: "+x", k: -2 }, { t: "+", k: 7 }, { t: "/", k: 4 }, { t: "+x", k: 2 }, { t: "+", k: -7 }, { t: "*", k: 4 }];
function P4Solo({ listo }) {
  const [x, setX] = useState(null);
  const [bien, setBien] = useState(false);
  const preg = useRef(null);
  useEffect(() => { if (x != null) { const t = verAhora(preg.current, "start", suave() ? 900 : 30); return () => clearTimeout(t); } return undefined; }, [x]);
  return (
    <>
      <p className="pc-contexto">Tú solo, sin pista: <span className="ec-sin-corte"><M t={igualTex(ec(6, -7, 2, 13))} /></span></p>
      <OperarConFichas inicial={ec(6, -7, 2, 13)} ops={P4_OPS} rotulo="Tú solo" onResuelta={(v) => setX(v)} />
      {x != null && (
        <div ref={preg} style={{ scrollMarginTop: 12 }}>
          <p className="ec-tarea">La comprobación también sirve para revisar el trabajo de otro.</p>
          <Autoexplicacion q={Q("ec1-q3")} onBien={() => { setBien(true); listo(); }} />
        </div>
      )}
      {bien && (
        <AlaVista>
          <Ficha titulo="Ecuación, solución y ecuaciones equivalentes" boton="Ver la ficha: resolver una ecuación"
            definicion={<>Una <strong>ecuación</strong> dice que dos expresiones son iguales. Los valores de la incógnita que la vuelven verdadera son sus <strong>soluciones</strong> o <strong>raíces</strong>; hallarlas todas es <strong>resolver</strong> la ecuación. Dos ecuaciones con las mismas soluciones son <strong>equivalentes</strong>. Para pasar a una equivalente, lo mismo a los dos lados:
              <span className="ec-sin-corte ec-def-f"><M t="A = B \iff A + C = B + C" /></span>
              <span className="ec-sin-corte ec-def-f"><M t="A = B \iff CA = CB" /></span>
              con <M t="C \neq 0" /> en la segunda.
              Al final se comprueba: el valor se mete en la ecuación original.</>}
            ejemplos={[
              { tex: "2x - 1 = 9", nota: "Su solución es x = 5: 2 · 5 − 1 = 9." },
              { tex: "2x = 10,\\quad x = 5", nota: "Equivalentes: la segunda sale de dividir los dos lados entre 2." },
              { tex: "x + 4 = 4 + x", nota: "Toda x la cumple: tiene infinitas soluciones (más adelante en el tema)." },
            ]}
            contraejemplos={[
              { tex: "x + 3 = 8 \\to x = 8", nota: "Se quitó el 3 solo a la izquierda: x = 8 no cumple x + 3 = 8." },
              { tex: "0 \\cdot (x - 2) = 0 \\cdot 7", nota: "Multiplicar por 0 da 0 = 0, que cumple todo x: ya no es equivalente." },
              { tex: "2x + 1 = 9", nota: "x = 3 no es su solución: 2 · 3 + 1 = 7, no 9." },
            ]} />
        </AlaVista>
      )}
    </>
  );
}

export const Q1 = {
  id: "pc-ec-a01-resolver",
  etiqueta: "precalculo/resolver-ecuacion",
  titulo: "Qué es resolver una ecuación",
  pantallas: [
    { C: P1Solucion, titulo: "¿Con qué x se nivela?" },
    { C: P2DosLados, titulo: "Quitar el 5" },
    { C: P3Equivalentes, titulo: "Paso a paso, en la balanza" },
    { C: P4Solo, titulo: "Ahora tú solo" },
  ],
};

export default function Q1Resolver(props) {
  return <Aprender rotulo="Ecuaciones · Q1" titulo={Q1.titulo} etiqueta={Q1.etiqueta} pantallas={Q1.pantallas} {...props} />;
}
