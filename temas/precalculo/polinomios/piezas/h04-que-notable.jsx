/*
 * pc-po-h04 · ¿QUÉ PRODUCTO NOTABLE ES? (Gen) — P4 y P5. Fácil.
 *
 * Ingenio: comparar y emparejar CON MOVIMIENTO. Teo arma stands cuadrados y
 * rectangulares; cada producto (izquierda) se une con su desarrollo (derecha)
 * tocando uno y luego el otro: una línea se dibuja entre los dos. Si es el
 * par, la línea se queda y aparece el nombre del producto notable («cuadrado
 * de un binomio», «suma por diferencia»); si no, la línea tiembla y la retro
 * dice qué término delata el error. Cada ronda trae un desarrollo trampa
 * (x² + 9, E-P4; y² − 16, E-P5) que no es de nadie.
 * Respaldo: contrastar ejemplos y contraejemplos (Rittle-Johnson y Star, 2007);
 * recuperación con retro inmediata.
 */
import { useLayoutEffect, useRef, useState } from "react";
import Formula from "../../../../src/mate/Formula.jsx";
import BarraAccion from "../../../../src/materias/BarraAccion.jsx";
import { COLOR, CSS_OF, Ilustrado, Portada, Progreso, RetroOF, Teo, barajar } from "./comun/oficina.jsx";

export const RONDAS = [
  { id: "r1", titulo: "Los stands de lado x + 3",
    izq: [
      { id: "n1", tex: "(x+3)^2", par: "a", forma: "cuadrado de un binomio" },
      { id: "n2", tex: "(x-3)^2", par: "b", forma: "cuadrado de un binomio" },
      { id: "n3", tex: "(x+3)(x-3)", par: "c", forma: "suma por diferencia" },
    ],
    der: [
      { id: "a", tex: "x^2+6x+9" }, { id: "b", tex: "x^2-6x+9" }, { id: "c", tex: "x^2-9" }, { id: "t", tex: "x^2+9", trampa: true },
    ],
    retro: {
      "n1|b": "En (x + 3)² todo suma: el término del medio es +6x.", "n1|c": "x² − 9 es de (x + 3)(x − 3): el cuadrado sí tiene 6x.", "n1|t": "Falta el término del medio: 2 · x · 3 = 6x.",
      "n2|a": "Con (x − 3)² el término del medio es −6x.", "n2|c": "x² − 9 es de suma por diferencia; (x − 3)² tiene −6x.", "n2|t": "Falta −6x, y (−3)² = +9: no hay resta de cuadrados.",
      "n3|a": "En (x + 3)(x − 3) el 3x y el −3x se cancelan: no queda 6x.", "n3|b": "3x − 3x = 0: suma por diferencia no deja término en x.", "n3|t": "3 · (−3) = −9, no +9.",
    } },
  { id: "r2", titulo: "Los stands del pabellón",
    izq: [
      { id: "n4", tex: "(2x+1)^2", par: "d", forma: "cuadrado de un binomio" },
      { id: "n5", tex: "(a+5)(a-5)", par: "e", forma: "suma por diferencia" },
      { id: "n6", tex: "(y-4)^2", par: "f", forma: "cuadrado de un binomio" },
    ],
    der: [
      { id: "d", tex: "4x^2+4x+1" }, { id: "e", tex: "a^2-25" }, { id: "f", tex: "y^2-8y+16" }, { id: "u", tex: "y^2-16", trampa: true },
    ],
    retro: {
      "n4|e": "(2x + 1)² está en x, y tiene 4x² y 4x.", "n4|f": "Ese está en y; (2x + 1)² está en x.", "n4|u": "Ese está en y; el tuyo es (2x)² + 2·2x·1 + 1.",
      "n5|d": "(a + 5)(a − 5) está en a y no deja término en a.", "n5|f": "Ese está en y; el tuyo deja a² − 25.", "n5|u": "Ese está en y; el tuyo deja a² − 5² = a² − 25.",
      "n6|d": "Ese está en x; el tuyo está en y.", "n6|e": "Ese está en a; el tuyo está en y.", "n6|u": "(y − 4)² no es y² − 16: falta −8y, y (−4)² = +16.",
    } },
];
export const ITEMS = RONDAS.flatMap((r) => r.izq.map((n) => n.id));

const CSS = `
.h04-mesa { position: relative; display: grid; grid-template-columns: minmax(0,1fr) minmax(0,1fr); column-gap: 22px; row-gap: 10px; padding: 12px 6px; border-radius: 14px; background: #1B1E24; border: 1px solid #3A3F49; }
.h04-col { display: grid; gap: 10px; align-content: start; }
.h04-carta { position: relative; z-index: 2; display: grid; place-items: center; min-height: 58px; padding: 6px 4px; border-radius: 12px; border: 2px solid #3A3F49; background: #F6F1E7; color: #121418; font-size: 14px; white-space: nowrap; min-width: 0; cursor: pointer; touch-action: manipulation; box-shadow: 0 4px 10px rgba(0,0,0,.3); }
.h04-carta .katex { color: #121418; }
.h04-carta[data-sel="1"] { border-color: #6F86FF; box-shadow: 0 0 0 3px rgba(111,134,255,.45); }
.h04-carta[data-hecha="1"] { border-color: ${COLOR.bien}; cursor: default; }
.h04-carta:focus-visible { outline: 3px solid #F2C14E; outline-offset: 2px; }
.h04-forma { display: block; margin-top: 3px; white-space: normal; font: 700 9.5px/1.2 "Geist Mono", monospace; letter-spacing: .04em; text-transform: uppercase; color: #0f766e; background: #e6f6f3; border-radius: 6px; padding: 1px 2px; text-align: center; }
.h04-lineas { position: absolute; inset: 0; width: 100%; height: 100%; pointer-events: none; z-index: 1; overflow: visible; }
.h04-lineas line { stroke-linecap: round; stroke-dasharray: 400; animation: h04-traza 420ms ease-out both; }
@keyframes h04-traza { from { stroke-dashoffset: 400; } to { stroke-dashoffset: 0; } }
.h04-lineas line[data-mal="1"] { animation: h04-traza 300ms ease-out both, h04-tiembla 260ms 300ms ease-in-out 2; }
@keyframes h04-tiembla { 0%,100% { transform: none; } 50% { transform: translateX(3px); } }
@media (prefers-reduced-motion: reduce) { .h04-lineas line { animation: none; } }
`;

export default function H04QueNotable({ pieza, terminar, onFallo }) {
  const id = pieza?.id ?? "pc-po-h04-que-notable";
  const [empezado, setEmpezado] = useState(false);
  const [r, setR] = useState(0);
  const [orden] = useState(() => RONDAS.map((ro) => ({ izq: barajar(ro.izq), der: barajar(ro.der) })));
  const [sel, setSel] = useState(null);
  const [hechos, setHechos] = useState({}); // izqId -> derId
  const [mal, setMal] = useState(null); // { a, b }
  const [retro, setRetro] = useState(null);
  const [resultados, setResultados] = useState([]);
  const fallados = useRef(new Set());
  const detalle = useRef([]);
  const inicio = useRef(Date.now());
  const mesa = useRef(null);
  const refs = useRef({});
  const [pos, setPos] = useState({});

  const ronda = RONDAS[r];
  useLayoutEffect(() => {
    function medir() {
      const m = mesa.current?.getBoundingClientRect(); if (!m) return;
      const p = {};
      for (const [k, el] of Object.entries(refs.current)) {
        if (!el) continue; const b = el.getBoundingClientRect();
        p[k] = { l: b.left - m.left, r: b.right - m.left, y: b.top - m.top + b.height / 2 };
      }
      setPos(p);
    }
    medir();
    window.addEventListener("resize", medir);
    return () => window.removeEventListener("resize", medir);
  }, [r, empezado, hechos]);

  if (!empezado) {
    return (
      <Portada id={id} css={CSS} onEmpezar={() => setEmpezado(true)}
        escena={
          <div className="of-escena of-escena--piso" data-escena style={{ display: "flex", alignItems: "flex-end", justifyContent: "center", padding: "12px 6px 0", minHeight: 210 }}>
            <Ilustrado id="carpa-mesa" alto={104} style={{ flex: "none", marginBottom: 20 }} />
            <Teo tamano={160} style={{ flex: "none", margin: "0 -10px" }} />
            <Ilustrado id="cinta-metrica" alto={60} style={{ flex: "none", marginBottom: 24 }} />
          </div>
        }
        papel="analista de presupuestos de la oficina de cooperación"
        contexto="Teo arma los stands del evento. Para no multiplicar todo cada vez, usa productos notables: cuadrado de un binomio y suma por diferencia."
        reto="Une cada producto con su desarrollo." />
    );
  }

  function tocarIzq(n) { if (hechos[n.id]) return; setSel(n.id); setMal(null); setRetro(null); }
  function tocarDer(d) {
    if (!sel || Object.values(hechos).includes(d.id)) return;
    const n = ronda.izq.find((x) => x.id === sel);
    if (n.par === d.id) {
      const ok = !fallados.current.has(n.id);
      setHechos((h) => ({ ...h, [n.id]: d.id }));
      setResultados((x) => [...x, ok]);
      detalle.current.push({ item: n.id, ok, respuesta: d.tex, orden: detalle.current.length + 1 });
      setRetro({ estado: "bien", texto: `${n.forma[0].toUpperCase()}${n.forma.slice(1)}: ${plano(d.tex)}.` });
      setMal(null); setSel(null);
    } else {
      fallados.current.add(n.id); onFallo?.({ item: n.id });
      setMal({ a: n.id, b: d.id, k: Date.now() });
      setRetro({ estado: "mal", texto: ronda.retro[`${n.id}|${d.id}`] ?? "Ese desarrollo no sale de este producto." });
    }
  }
  const completa = ronda.izq.every((n) => hechos[n.id]);
  function seguir() {
    if (r + 1 < RONDAS.length) { setR(r + 1); setSel(null); setMal(null); setRetro(null); refs.current = {}; return; }
    const ok = detalle.current.filter((d) => d.ok).length;
    terminar?.({ pct: Math.round((ok / ITEMS.length) * 100), duracionMs: Date.now() - inicio.current, detalle: detalle.current });
  }
  const plano = (tex) => tex.replace(/\^2/g, "²").replace(/-/g, " − ").replace(/\+/g, " + ");
  const linea = (a, b, color, malo, key) => {
    const A = pos[a], B = pos[b]; if (!A || !B) return null;
    return <line key={key} x1={A.r} y1={A.y} x2={B.l} y2={B.y} stroke={color} strokeWidth="4" data-mal={malo ? "1" : "0"} />;
  };

  return (
    <div className="of" data-pieza={id}>
      <style>{CSS_OF}{CSS}</style>
      <Progreso total={ITEMS.length} resultados={resultados} />
      <div className="of-escena" data-escena style={{ display: "flex", alignItems: "flex-end", gap: 4, padding: "8px 10px 0" }}>
        <Teo tamano={100} animo={completa ? "feliz" : "tranquila"} style={{ flex: "none" }} />
        <div style={{ paddingBottom: 12 }}>
          <p className="of-rotulo">{ronda.titulo}</p>
          <p className="of-texto" style={{ fontSize: 15, marginTop: 4 }}>Un desarrollo no es de ningún producto.</p>
        </div>
      </div>
      <h2 className="of-consigna">{sel ? "Ahora toca su desarrollo." : "Toca un producto y luego su desarrollo."}</h2>
      <div className="h04-mesa" ref={mesa} key={ronda.id} role="group" aria-label="Productos a la izquierda, desarrollos a la derecha">
        <svg className="h04-lineas" aria-hidden="true">
          {Object.entries(hechos).filter(([a]) => ronda.izq.some((n) => n.id === a)).map(([a, b]) => linea(a, b, COLOR.bien, false, a))}
          {mal && linea(mal.a, mal.b, COLOR.mal, true, `m${mal.k}`)}
        </svg>
        <div className="h04-col">
          <p className="of-rotulo" style={{ textAlign: "center" }}>Producto</p>
          {orden[r].izq.map((n) => (
            <button key={n.id} type="button" className="h04-carta" ref={(el) => { refs.current[n.id] = el; }} data-izq={n.id}
              data-sel={sel === n.id ? "1" : "0"} data-hecha={hechos[n.id] ? "1" : "0"} onClick={() => tocarIzq(n)} aria-pressed={sel === n.id}>
              <Formula tex={n.tex} />
              {hechos[n.id] && <span className="h04-forma of-cae">{n.forma}</span>}
            </button>
          ))}
        </div>
        <div className="h04-col">
          <p className="of-rotulo" style={{ textAlign: "center" }}>Desarrollo</p>
          {orden[r].der.map((d) => (
            <button key={d.id} type="button" className="h04-carta" ref={(el) => { refs.current[d.id] = el; }} data-der={d.id}
              data-hecha={Object.values(hechos).includes(d.id) ? "1" : "0"} onClick={() => tocarDer(d)}>
              <Formula tex={d.tex} />
            </button>
          ))}
        </div>
      </div>
      <RetroOF estado={retro?.estado}>{retro?.texto}</RetroOF>
      {completa && (
        <>
          <p className="of-caso">Sobró {plano(ronda.der.find((d) => d.trampa).tex)}: no sale de ningún producto notable.</p>
          <BarraAccion><button type="button" className="of-boton of-boton--primario" onClick={seguir} data-siguiente>{r + 1 < RONDAS.length ? "Siguiente" : "Terminar"}</button></BarraAccion>
        </>
      )}
    </div>
  );
}
