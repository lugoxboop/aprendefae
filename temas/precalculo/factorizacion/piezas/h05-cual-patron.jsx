/*
 * pc-fac-h05 · ¿QUÉ PATRÓN ES? (Gen) — F4 y F5. Medio. La ÚNICA pieza A-B-C del tema.
 *
 * El inspector mira la etiqueta y elige el patrón: diferencia de cuadrados,
 * trinomio cuadrado perfecto o ninguno (no se parte en los reales). El
 * componente animado es el REVELADO, que enseña por qué:
 *   - diferencia de cuadrados: al cuadrado grande le falta una esquina; la
 *     franja de abajo gira y se pega a la derecha → rectángulo (a+b)(a−b).
 *   - trinomio cuadrado perfecto: el piso cuadrado con sus dos franjas iguales.
 *     Con signos negativos se usa la tabla de productos, sin baldosas (regla 10).
 *   - ninguno: las baldosas no cierran en rectángulo.
 * Opciones en orden aleatorio en cada intento (Kit de Puntajes).
 */
import { useEffect, useMemo, useRef, useState } from "react";
import BarraAccion from "../../../../src/materias/BarraAccion.jsx";
import Formula from "../../../../src/mate/Formula.jsx";
import { CSS_TALLER, Expr, Ilustrado, Piso, RetroTT, Sueltas, Teo, barajar } from "./comun/taller.jsx";

const DC = "dc", TCP = "tcp", NO = "no";
const NOMBRE = { [DC]: "Diferencia de cuadrados", [TCP]: "Trinomio cuadrado perfecto", [NO]: "Ninguno: no se parte en los reales" };

export const ITEMS = [
  { id: "q1", es: DC, partes: [["x^2", "cuad"], ["-"], ["9", "cte"]], lee: "x al cuadrado menos 9", final: "(x+3)(x-3)", a: "x", b: "3",
    retro: { [DC]: "x² y 9 son cuadrados y se restan: (x+3)(x−3).", [TCP]: "Un trinomio tiene tres términos; aquí hay dos.", [NO]: "Sí se parte: x² − 3² es diferencia de cuadrados." } },
  { id: "q2", es: TCP, partes: [["x^2", "cuad"], ["+"], ["6x", "lin"], ["+"], ["9", "cte"]], lee: "x al cuadrado más 6 x más 9", final: "(x+3)^2", piso: [1, 3],
    retro: { [TCP]: "x², 3² y el doble producto 2·3·x = 6x: (x+3)².", [DC]: "Tiene tres términos y nada se resta: no es diferencia.", [NO]: "Sí se parte: 6x es justo 2·x·3." } },
  { id: "q3", es: NO, partes: [["x^2", "cuad"], ["+"], ["9", "cte"]], lee: "x al cuadrado más 9", sueltas: [1, 0, 9],
    retro: { [NO]: "Suma de cuadrados: no se parte en los reales.", [DC]: "(x+3)(x−3) da x² − 9, no x² + 9.", [TCP]: "Le faltaría el término del medio, 6x." } },
  { id: "q4", es: TCP, partes: [["x^2", "cuad"], ["-"], ["10x", "lin"], ["+"], ["25", "cte"]], lee: "x al cuadrado menos 10 x más 25", final: "(x-5)^2", tabla: ["x", "-5"],
    retro: { [TCP]: "25 = 5² y 10x = 2·5·x, con menos: (x−5)².", [DC]: "Tres términos y el 25 se suma: no es diferencia.", [NO]: "Sí se parte: (x−5)(x−5) da x² − 10x + 25." } },
  { id: "q5", es: DC, partes: [["4x^2", "cuad"], ["-"], ["25", "cte"]], lee: "4 x al cuadrado menos 25", final: "(2x+5)(2x-5)", a: "2x", b: "5",
    retro: { [DC]: "(2x)² − 5²: queda (2x+5)(2x−5).", [TCP]: "Solo dos términos: falta el del medio.", [NO]: "4x² es (2x)² y 25 es 5²: sí se parte." } },
  { id: "q6", es: NO, partes: [["x^2", "cuad"], ["+"], ["5x", "lin"], ["+"], ["9", "cte"]], lee: "x al cuadrado más 5 x más 9", sueltas: [1, 5, 9],
    retro: { [NO]: "Parece trinomio cuadrado, pero 2·3·x = 6x, no 5x.", [TCP]: "Para (x+3)² el medio sería 6x, no 5x.", [DC]: "Tres términos y todo suma: no es diferencia." } },
];

const CSS = `
.h05-escena { display: grid; justify-items: center; align-content: center; gap: 10px; padding: 14px 10px; min-height: 250px; }
.h05-etiqueta { padding: 10px 16px; border-radius: 10px; background: #F4EBD6; color: #121418; box-shadow: 0 4px 12px rgba(0,0,0,.3); }
.h05-etiqueta .tt-t-cuad { color: #5B3FC4; } .h05-etiqueta .tt-t-lin { color: #0B6E80; } .h05-etiqueta .tt-t-cte { color: #8A5A00; }
.h05-etiqueta .tt-expr .fae-formula .katex { font-size: 1.45em; }
.h05-ops { display: grid; gap: 8px; }
.h05-op { display: flex; gap: 10px; align-items: center; min-height: 52px; padding: 10px 14px; border-radius: 12px; border: 1.5px solid #3A3F49; background: #1B1E24; color: #F4F5F7;
  font: 600 16px/1.3 Geist, Inter, sans-serif; text-align: left; cursor: pointer; touch-action: manipulation; }
.h05-op b { flex: none; width: 26px; height: 26px; display: grid; place-items: center; border-radius: 7px; background: #262A32; font: 700 13px/1 "Geist Mono", monospace; }
.h05-op[data-estado="bien"] { border-color: #4FC2B2; background: rgba(79,194,178,.12); }
.h05-op[data-estado="mal"] { border-color: #F28B6A; background: rgba(242,139,106,.10); }
.h05-op:disabled { cursor: default; }
.h05-op:focus-visible { outline: 3px solid #F2C14E; outline-offset: 2px; }
.h05-dc { position: relative; }
.h05-pieza { position: absolute; left: 0; top: 0; border: 1.5px solid rgba(13,18,32,.55); border-radius: 3px; background: #B9A4FF; box-shadow: inset 0 2px 0 rgba(255,255,255,.28); }
.h05-gira { transform-origin: 0 0; transition: transform 800ms cubic-bezier(.3,.9,.4,1) 450ms; background: #CDBDFF; }
.h05-hueco { position: absolute; border: 2px dashed #F2C14E; border-radius: 3px; transition: opacity 300ms linear 300ms; }
.h05-lado { position: absolute; font: 600 15px/1 Geist, Inter, sans-serif; color: #F4F5F7; white-space: nowrap; transition: opacity 300ms linear; }
@media (prefers-reduced-motion: reduce) { .h05-gira { transition: none; } }
.h05-tabla { display: grid; grid-template-columns: auto 1fr 1fr; gap: 4px; font-size: 15px; }
.h05-tabla > span { display: grid; place-items: center; min-width: 64px; min-height: 48px; border-radius: 8px; background: #262A32; }
.h05-tabla > span[data-cab] { background: transparent; min-height: 32px; }
.h05-barra { display: flex; gap: 5px; } .h05-barra span { flex: 1; height: 6px; border-radius: 999px; background: #262A32; }
.h05-barra span[data-hecho="1"] { background: #4FC2B2; } .h05-barra span[data-hecho="0"] { background: #F28B6A; }
`;

/* El cuadrado sin esquina que se reacomoda en rectángulo: a² − b² = (a + b)(a − b). */
function CuadradoSinEsquina({ a, b }) {
  const A = 150, B = 54, R = A - B;
  const [girado, setGirado] = useState(false);
  useEffect(() => { const t = setTimeout(() => setGirado(true), 60); return () => clearTimeout(t); }, []);
  return (
    <div role="img" aria-label={`Un cuadrado de lado ${a} sin una esquina de lado ${b}: la franja de abajo gira y forma un rectángulo de lados ${a} + ${b} y ${a} − ${b}`}
      className="h05-dc" style={{ width: A + B + 58, height: A + 36 }}>
      <div style={{ position: "absolute", left: 54, top: 30 }}>
        <span className="h05-pieza" style={{ width: A, height: R }} />
        <span className="h05-pieza h05-gira" style={{ width: R, height: B, transform: girado ? `translate(${A + B}px, 0) rotate(90deg)` : `translate(0, ${R}px)` }} />
        <span className="h05-hueco" style={{ left: R, top: R, width: B, height: B, opacity: girado ? 0 : 1 }} />
        <span className="h05-lado" style={{ left: 0, width: A, top: -22, textAlign: "center", opacity: girado ? 0 : 1 }}>{a}</span>
        <span className="h05-lado" style={{ left: R, width: B, top: A + 6, textAlign: "center", opacity: girado ? 0 : 1, color: "#F2C14E" }}>{b}</span>
        <span className="h05-lado" style={{ left: 0, width: A + B, top: -22, textAlign: "center", opacity: girado ? 1 : 0 }}>{a} + {b}</span>
        <span className="h05-lado" style={{ left: -54, width: 50, top: R / 2 - 8, textAlign: "right", opacity: girado ? 1 : 0 }}>{a} − {b}</span>
      </div>
    </div>
  );
}

export default function H05CualPatron({ pieza, terminar, onFallo }) {
  const [empezado, setEmpezado] = useState(false);
  const [i, setI] = useState(0);
  const [elegida, setElegida] = useState(null);
  const [resultados, setResultados] = useState([]);
  const detalle = useRef([]);
  const inicio = useRef(Date.now());
  const it = ITEMS[i];
  const orden = useMemo(() => barajar([DC, TCP, NO]), [i]);
  const id = pieza?.id ?? "pc-fac-h05-cual-patron";

  function elegir(op) {
    if (elegida) return;
    setElegida(op);
    const ok = op === it.es;
    setResultados((r) => [...r, ok]);
    detalle.current.push({ item: it.id, ok, respuesta: op, orden: i + 1 });
    if (!ok) onFallo?.({ item: it.id });
  }

  function seguir() {
    if (i + 1 < ITEMS.length) { setI(i + 1); setElegida(null); return; }
    const aciertos = resultados.filter(Boolean).length;
    terminar?.({ pct: Math.round((aciertos / ITEMS.length) * 100), duracionMs: Date.now() - inicio.current, detalle: detalle.current });
  }

  if (!empezado) {
    return (
      <div className="tt" data-pieza={id} data-inicio-hacer>
        <style>{CSS_TALLER}{CSS}</style>
        <div className="tt-escena" style={{ display: "flex", alignItems: "flex-end", justifyContent: "center", gap: 6, padding: "10px 6px 8px" }}>
          <Teo tamano={180} animo="tranquila" style={{ flex: "none" }} />
          <div style={{ display: "grid", justifyItems: "center", gap: 8, flex: "none", paddingBottom: 6 }}>
            <Ilustrado id="baldosa" alto={66} />
            <Ilustrado id="cinta-metrica" alto={52} />
          </div>
        </div>
        <p className="tt-papel">Tu papel: inspector del taller de Teo</p>
        <p className="tt-texto">Algunos pedidos tienen forma especial. Antes de cortar baldosas, Teo quiere saber qué patrón trae cada etiqueta.</p>
        <h2 className="tt-consigna">¿Qué patrón tiene esta etiqueta?</h2>
        <BarraAccion><button type="button" className="tt-boton tt-boton--primario" onClick={() => setEmpezado(true)} data-empezar>Empezar</button></BarraAccion>
      </div>
    );
  }

  let revelado = null;
  if (elegida) {
    if (it.es === DC) revelado = <CuadradoSinEsquina a={it.a} b={it.b} />;
    else if (it.piso) revelado = <Piso arriba={it.piso} izquierda={it.piso} rotuloArriba="x + 3" rotuloIzq="x + 3" anchoMax={240} etiqueta="Piso cuadrado de lado x + 3: un x², dos franjas de 3x y 9" />;
    else if (it.tabla) revelado = (
      <div className="h05-tabla" role="img" aria-label="Tabla de productos de x menos 5 por x menos 5">
        <span data-cab />{it.tabla.map((t) => <span key={`c${t}`} data-cab><Formula tex={t} /></span>)}
        {it.tabla.map((f) => [<span key={`f${f}`} data-cab><Formula tex={f} /></span>, ...it.tabla.map((c) => (
          <span key={`${f}${c}`} className={f === "x" && c === "x" ? "tt-t-cuad" : f !== "x" && c !== "x" ? "tt-t-cte" : "tt-t-lin"}>
            <Formula tex={f === "x" && c === "x" ? "x^2" : f !== "x" && c !== "x" ? "25" : "-5x"} />
          </span>))])}
      </div>
    );
    else revelado = (<><Sueltas n2={it.sueltas[0]} n1={it.sueltas[1]} n0={it.sueltas[2]} U={12} etiqueta="Las baldosas no cierran en un rectángulo" /><p className="tt-rotulo">No cierran en rectángulo</p></>);
  }

  return (
    <div className="tt" data-pieza={id}>
      <style>{CSS_TALLER}{CSS}</style>
      <div className="h05-barra" aria-label={`Etiqueta ${i + 1} de ${ITEMS.length}`}>
        {ITEMS.map((x, k) => <span key={x.id} data-hecho={k < resultados.length ? (resultados[k] ? "1" : "0") : undefined} />)}
      </div>
      <div className="tt-pizarra h05-escena" data-escena>
        {elegida ? <div className="tt-cae" key={`r${i}`} style={{ display: "grid", justifyItems: "center", gap: 6 }}>{revelado}</div> : <Ilustrado id="baldosa" alto={110} />}
        <div className="h05-etiqueta">
          <Expr partes={elegida && it.final ? [...it.partes, ["="], [it.final.replace(/-/g, "-")]] : it.partes} etiqueta={it.lee} />
        </div>
      </div>
      <h2 className="tt-consigna">¿Qué patrón tiene esta etiqueta?</h2>
      <div className="h05-ops" role="group" aria-label="Opciones">
        {orden.map((op, k) => (
          <button key={op} type="button" className="h05-op" data-op={op} disabled={Boolean(elegida)}
            data-estado={elegida ? (op === it.es ? "bien" : op === elegida ? "mal" : undefined) : undefined} onClick={() => elegir(op)}>
            <b aria-hidden="true">{"ABC"[k]}</b>{NOMBRE[op]}
            {elegida && op === it.es && <span style={{ marginLeft: "auto" }} aria-label="correcta">✓</span>}
            {elegida && op === elegida && op !== it.es && <span style={{ marginLeft: "auto" }} aria-label="tu elección, incorrecta">✗</span>}
          </button>
        ))}
      </div>
      {elegida && <RetroTT estado={elegida === it.es ? "bien" : "mal"}>{it.retro[elegida]}</RetroTT>}
      {elegida && <BarraAccion><button type="button" className="tt-boton tt-boton--primario" onClick={seguir} data-siguiente>{i + 1 < ITEMS.length ? "Siguiente etiqueta" : "Terminar"}</button></BarraAccion>}
    </div>
  );
}
