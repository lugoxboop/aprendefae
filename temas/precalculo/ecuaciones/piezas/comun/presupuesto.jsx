/*
 * ECUACIONES · lo común heredado del T2-T5 (Gen, copia propia; teclas de letras de fórmula añadidas).
 *   <PreguntaExpresion>  campo + teclas de álgebra + vista previa KaTeX + revisor por
 *                        equivalencia y forma + «Ver respuesta» tras 2 fallos (M1).
 *   <Hoja>               la hoja de presupuesto sobre papel (fondo ilustrado + texto exacto).
 *   <Comprueba>          el gato pone el mismo número en las dos expresiones (prueba de equivalencia, plan §1).
 * Hasta el teclado y el revisor comunes de Célula A (#849).
 */
import { useRef, useState } from "react";
import BarraAccion from "../../../../../src/materias/BarraAccion.jsx";
import Formula from "../../../../../src/mate/Formula.jsx";
import { COLOR, Gato, RetroOF } from "./oficina.jsx";
import { MOTIVO_EXP, revisarExpresion, texDe } from "./algebra.js";
import { verNumero } from "./numeros.js";

export const CSS_EA = `
.ea-teclas { display: grid; gap: 6px; }
.ea-hoja { position: relative; padding: 14px 14px 12px; border-radius: 12px; background: #F6F1E7; color: #121418;
  box-shadow: 0 10px 24px rgba(0,0,0,.35); border: 1px solid #d9cfbd;
  background-image: repeating-linear-gradient(#F6F1E7 0 31px, #dfe6f2 31px 32px); }
.ea-hoja .of-rotulo { color: #565C66; }
.ea-hoja .katex { color: #121418; }
.ea-hoja .ea-lin { color: #0b7d93; } .ea-hoja .ea-cte { color: #9a6b00; } .ea-hoja .ea-cuad { color: #6b4fd8; } .ea-hoja .ea-fac { color: #b3277f; }
.ea-hueco { display: inline-grid; place-items: center; min-width: 44px; height: 34px; padding: 0 6px; border-radius: 8px; border: 2px dashed #6F86FF; color: #3b4fd0; font: 700 18px/1 "Geist Mono", monospace; vertical-align: middle; background: rgba(111,134,255,.1); }
.ea-hueco[data-lleno="1"] { border-style: solid; animation: ea-entra 420ms cubic-bezier(.3,.9,.4,1) both; }
@keyframes ea-entra { from { transform: translateY(-22px) scale(.8); opacity: 0; } to { transform: none; opacity: 1; } }
.ea-comprueba { display: grid; grid-template-columns: auto 1fr; gap: 10px; align-items: center; padding: 10px 12px; border-radius: 12px; background: #1B1E24; border: 1px solid #3A3F49; }
.ea-comprueba table { border-collapse: collapse; font: 600 15px/1.3 "Geist Mono", monospace; width: 100%; }
.ea-comprueba td { padding: 3px 4px; border-bottom: 1px dashed #3A3F49; }
.ea-comprueba td:last-child { text-align: right; }
@media (prefers-reduced-motion: reduce) { .ea-hueco[data-lleno="1"] { animation: none; } }
`;

const TECLAS_BASE = { x: ["x", "x"], y: ["y", "y"], d: ["d", "d"], p: ["p", "p"], a: ["a", "a"], b: ["b", "b"],
  I: ["I", "I"], P: ["P", "P"], r: ["r", "r"], t: ["t", "t"], l: ["l", "l"], F: ["F", "F"], C: ["C", "C"], "·": ["·", "*"], "=": ["=", "="],
  "²": ["x²", "^2"], "^": ["xⁿ", "^"], "(": ["(", "("], ")": [")", ")"], "−": ["−", "-"], "+": ["+", "+"], "/": ["/", "/"], "⌫": ["⌫", null] };
const NOMBRE = { "²": "Al cuadrado", "^": "Exponente", "−": "Menos", "/": "Dividido", "⌫": "Borrar", "+": "Más", "(": "Abre paréntesis", ")": "Cierra paréntesis" };

/**
 * Respuesta abierta algebraica. onResuelta({ ok, respuesta, vio }) una sola vez
 * (ok = al primer intento). «Ver respuesta» tras 2 fallos.
 */
export function PreguntaExpresion({ pedida, mostrar, teclas = ["x", "²", "^", "+", "−", "(", ")", "⌫"], opciones = {}, tipicos = [], retroBien, onResuelta, onFallo, etiqueta = "Tu respuesta" }) {
  const [texto, setTexto] = useState("");
  const [fallos, setFallos] = useState(0);
  const [retro, setRetro] = useState(null);
  const [hecha, setHecha] = useState(false);
  const ref = useRef(null);
  function tecla(ins) {
    const el = ref.current; if (!el || hecha) return;
    const a = el.selectionStart ?? texto.length, b = el.selectionEnd ?? texto.length;
    let nuevo, cur;
    if (ins === null) { if (a === b && a === 0) return; const desde = a === b ? a - 1 : a; nuevo = texto.slice(0, desde) + texto.slice(b); cur = desde; }
    else { nuevo = texto.slice(0, a) + ins + texto.slice(b); cur = a + ins.length; }
    setTexto(nuevo);
    requestAnimationFrame(() => { el.focus({ preventScroll: true }); el.setSelectionRange(cur, cur); });
  }
  function comprobar() {
    if (hecha) return;
    const r = revisarExpresion(texto, { pedida, tipicos, ...opciones });
    if (r.ok) { setHecha(true); setRetro({ estado: "bien", texto: retroBien ?? "Correcto." }); onResuelta?.({ ok: fallos === 0, respuesta: texto, vio: false }); return; }
    if (["vacio", "ilegible", "exponente"].includes(r.motivo)) { setRetro({ estado: "mal", texto: MOTIVO_EXP[r.motivo] }); return; }
    setFallos((f) => f + 1); onFallo?.();
    setRetro({ estado: "mal", texto: r.retro ?? MOTIVO_EXP[r.motivo] });
  }
  function ver() {
    setHecha(true); setTexto(mostrar ?? pedida);
    setRetro({ estado: "bien", texto: retroBien ?? "Esa es la respuesta." });
    onResuelta?.({ ok: false, respuesta: "vio la respuesta", vio: true });
  }
  const filas = teclas.length > 5 ? Math.ceil(teclas.length / 2) : teclas.length;
  return (
    <div className="of-entrada">
      <input ref={ref} className="of-campo" value={texto} disabled={hecha} data-estado={retro?.estado} aria-label={etiqueta} data-entrada
        inputMode="text" autoComplete="off" autoCorrect="off" autoCapitalize="off" spellCheck={false} enterKeyHint="done"
        onChange={(e) => setTexto(e.target.value)} onKeyDown={(e) => { if (e.key === "Enter") comprobar(); }} />
      {!hecha && (
        <div className="of-teclas ea-teclas" role="group" aria-label="Teclas de álgebra" style={{ gridTemplateColumns: `repeat(${filas}, minmax(0,1fr))` }}>
          {teclas.map((k) => { const [rot, ins] = TECLAS_BASE[k]; return (
            <button key={k} type="button" className="of-tecla" onPointerDown={(e) => e.preventDefault()} onClick={() => tecla(ins)} aria-label={NOMBRE[k] ?? rot}>{rot}</button>
          ); })}
        </div>
      )}
      <div className="of-previa" aria-hidden="true">{texto.trim() ? <Formula tex={hecha && mostrar ? texDe(mostrar) : texDe(texto)} /> : <span className="of-texto--2" style={{ fontSize: 14 }}>Aquí ves lo que escribes</span>}</div>
      <RetroOF estado={retro?.estado}>{retro?.texto}</RetroOF>
      {!hecha && (
        <BarraAccion>
          {fallos >= 2 ? (
            <div className="of-dos">
              <button type="button" className="of-boton" onClick={ver} data-ver>Ver respuesta</button>
              <button type="button" className="of-boton of-boton--primario" onClick={comprobar} data-comprobar>Comprobar</button>
            </div>
          ) : <button type="button" className="of-boton of-boton--primario" onClick={comprobar} data-comprobar>Comprobar</button>}
        </BarraAccion>
      )}
    </div>
  );
}

/** El ciclo de ítems de una pieza: resultados, detalle para el panel y cierre con pct. */
export function useRonda(total, terminar) {
  const [paso, setPaso] = useState(0);
  const [resuelto, setResuelto] = useState(false);
  const [resultados, setResultados] = useState([]);
  const detalle = useRef([]);
  const inicio = useRef(Date.now());
  function anotar(item, ok, respuesta) {
    setResultados((r) => [...r, ok]);
    detalle.current.push({ item, ok, respuesta, orden: detalle.current.length + 1 });
    setResuelto(true);
  }
  function seguir() {
    if (paso + 1 < total) { setPaso(paso + 1); setResuelto(false); return; }
    const aciertos = detalle.current.filter((d) => d.ok).length;
    terminar?.({ pct: Math.round((aciertos / total) * 100), duracionMs: Date.now() - inicio.current, detalle: detalle.current });
  }
  return { paso, resuelto, resultados, anotar, seguir, ultimo: paso + 1 >= total };
}

export function BotonSeguir({ ronda }) {
  if (!ronda.resuelto) return null;
  return <BarraAccion><button type="button" className="of-boton of-boton--primario" onClick={ronda.seguir} data-siguiente>{ronda.ultimo ? "Terminar" : "Siguiente"}</button></BarraAccion>;
}

export function Hoja({ rotulo, children, style }) {
  return <div className="ea-hoja" style={style}>{rotulo && <p className="of-rotulo">{rotulo}</p>}{children}</div>;
}

/** El gato prueba con un número: filas [{ tex, valor }] y si coinciden. */
export function Comprueba({ con, filas, coinciden }) {
  return (
    <div className="ea-comprueba of-cae" data-comprueba>
      <Gato tamano={78} animo={coinciden ? "feliz" : "quieta"} />
      <div>
        <p className="of-rotulo" style={{ marginBottom: 4 }}>El gato prueba con {con}</p>
        <table><tbody>
          {filas.map((f) => <tr key={f.tex}><td><Formula tex={f.tex} /></td><td>{verNumero(f.valor)}</td></tr>)}
        </tbody></table>
        <p className="of-texto" style={{ fontSize: 14, marginTop: 4, color: coinciden ? COLOR.bien : COLOR.mal }}>{coinciden ? "= Dan lo mismo." : "≠ No dan lo mismo."}</p>
      </div>
    </div>
  );
}
