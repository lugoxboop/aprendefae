/*
 * ECUACIONES · escribir TODAS las soluciones (Gen, T6) — hasta el teclado común de #849.
 *
 * Una ecuación puede tener una, dos o ninguna solución (plan Q4, Q7, Q10). El
 * estudiante escribe un número, lo AGREGA como ficha (puede quitarla) y repite;
 * o toca «No tiene solución». El revisor compara el CONJUNTO (sin importar el
 * orden) y da retro propia: la que falta (E-Q5, E-Q6), la que sobra (E-Q8, E-Q9)
 * o el error típico del ítem. «Ver respuesta» tras 2 fallos (M1).
 *
 *   revisarSoluciones(lista, { pedida, tipicos, falta, sobra })
 *     lista/pedida: arreglos de números o "a/b" ([] = sin solución).
 *     tipicos: [{ resp: [..], retro }] · falta: { "0": "retro si falta x = 0" }
 *     sobra: { "-8": "retro si escribió −8" }
 *   <PreguntaSoluciones pedida tipicos falta sobra retroBien onResuelta onFallo onIntento />
 */
import { useRef, useState } from "react";
import BarraAccion from "../../../../../src/materias/BarraAccion.jsx";
import Formula from "../../../../../src/mate/Formula.jsx";
import { RetroOF } from "./oficina.jsx";
import { aFraccion, igual, leerNumero, texNumero, verNumero } from "./numeros.js";

export const CSS_SO = `
.so { display: grid; gap: 8px; }
.so-fila { display: grid; grid-template-columns: auto 1fr auto; gap: 8px; align-items: center; }
.so-x { font: 700 20px/1 "Geist Mono", monospace; color: #4FC9E0; }
.so-mas { min-width: 96px; }
.so-fichas { display: flex; flex-wrap: wrap; gap: 8px; min-height: 46px; padding: 6px; border-radius: 12px; border: 1.5px dashed #3A3F49; align-items: center; }
.so-fichas:empty::before { content: attr(data-vacio); color: #8A909B; font-size: 14px; padding-left: 4px; }
.so-ficha { display: inline-flex; align-items: center; gap: 6px; min-height: 40px; padding: 4px 6px 4px 12px; border-radius: 10px; border: 2px solid #4FC9E0; background: rgba(79,201,224,.1); color: #F4F5F7; font: 700 17px/1 "Geist Mono", monospace; }
.so-ficha button { width: 32px; height: 32px; border-radius: 8px; border: 1px solid #3A3F49; background: #1B1E24; color: #F4F5F7; font: 700 16px/1 Geist, sans-serif; cursor: pointer; }
.so-ninguna[aria-pressed="true"] { border-color: #F2C14E; background: rgba(242,193,78,.14); }
.so-ninguna[aria-pressed="true"]::before { content: "✓ "; }
`;

const clave = (v) => { const f = aFraccion(v); return f ? `${f.n}/${f.d}` : String(v); };
const mismoConjunto = (a, b) => a.length === b.length && a.every((x) => b.some((y) => igual(x, y)));

export function revisarSoluciones(lista, { pedida, tipicos = [], falta = {}, sobra = {} } = {}) {
  if (lista === null) return { ok: false, motivo: "vacio" };
  if (mismoConjunto(lista, pedida)) return { ok: true };
  for (const t of tipicos) if (mismoConjunto(lista, t.resp)) return { ok: false, motivo: "tipico", retro: t.retro };
  const extra = lista.find((x) => !pedida.some((y) => igual(x, y)));
  if (extra !== undefined) {
    const r = Object.entries(sobra).find(([k]) => igual(k, extra));
    return { ok: false, motivo: "sobra", retro: r ? r[1] : `x = ${verNumero(extra)} no cumple la ecuación. Pruébalo en la original.` };
  }
  if (pedida.length === 0) return { ok: false, motivo: "sobra", retro: "Esta no tiene solución." };
  if (lista.length === 0) return { ok: false, motivo: "falta", retro: "Sí tiene solución. Búscala." };
  const que = pedida.find((y) => !lista.some((x) => igual(x, y)));
  const r = Object.entries(falta).find(([k]) => igual(k, que));
  return { ok: false, motivo: "falta", retro: r ? r[1] : "Va bien, pero falta una solución." };
}

const MOTIVO = { vacio: "Agrega al menos una solución, o toca «No tiene solución».", ilegible: "No logro leerlo. Usa números, − y /.", repetida: "Ese ya está en tu lista." };

export function PreguntaSoluciones({ pedida, tipicos, falta, sobra, retroBien, onResuelta, onFallo, onIntento, permitirNinguna = true, etiqueta = "Soluciones" }) {
  const [texto, setTexto] = useState("");
  const [lista, setLista] = useState([]);
  const [ninguna, setNinguna] = useState(false);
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
  function agregar() {
    if (hecha || !texto.trim()) return null;
    const t = leerNumero(texto);
    if (!t || t.error) { setRetro({ estado: "mal", texto: MOTIVO.ilegible }); return null; }
    const v = `${t.n}/${t.d}`;
    setTexto(""); setNinguna(false);
    if (lista.some((x) => igual(x, v))) { setRetro({ estado: "mal", texto: MOTIVO.repetida }); return lista; }
    setRetro(null);
    const nueva = [...lista, v]; setLista(nueva); return nueva;
  }
  function comprobar() {
    if (hecha) return;
    const actual = texto.trim() ? agregar() : lista;
    if (actual === null) return;
    const enviada = ninguna ? [] : actual;
    if (!ninguna && enviada.length === 0) { setRetro({ estado: "mal", texto: MOTIVO.vacio }); return; }
    const r = revisarSoluciones(enviada, { pedida, tipicos, falta, sobra });
    onIntento?.(enviada, r);
    const resp = enviada.length ? enviada.map(verNumero).join(" y ") : "sin solución";
    if (r.ok) { setHecha(true); setRetro({ estado: "bien", texto: retroBien ?? "Correcto." }); onResuelta?.({ ok: fallos === 0, respuesta: resp, vio: false }); return; }
    setFallos((f) => f + 1); onFallo?.();
    setRetro({ estado: "mal", texto: r.retro });
  }
  function ver() {
    setHecha(true); setLista(pedida.map(clave)); setNinguna(pedida.length === 0);
    setRetro({ estado: "bien", texto: retroBien ?? "Esa es la respuesta." });
    onResuelta?.({ ok: false, respuesta: "vio la respuesta", vio: true });
  }

  return (
    <div className="of-entrada so" role="group" aria-label={etiqueta}>
      {!hecha && (
        <div className="so-fila">
          <span className="so-x" aria-hidden="true">x =</span>
          <input ref={ref} className="of-campo" value={texto} aria-label="Una solución" data-entrada inputMode="text" autoComplete="off" autoCorrect="off" autoCapitalize="off" spellCheck={false} enterKeyHint="enter"
            onChange={(e) => setTexto(e.target.value)} onKeyDown={(e) => { if (e.key === "Enter") agregar(); }} />
          <button type="button" className="of-boton so-mas" onClick={agregar} data-agregar>Agregar</button>
        </div>
      )}
      {!hecha && (
        <div className="of-teclas" role="group" aria-label="Teclas de símbolos">
          {[["−", "-", "Menos"], ["/", "/", "Fracción"], [",", ",", "Coma decimal"], ["⌫", null, "Borrar"]].map(([r, ins, n]) => (
            <button key={r} type="button" className="of-tecla" onPointerDown={(e) => e.preventDefault()} onClick={() => tecla(ins)} aria-label={n}>{r}</button>
          ))}
        </div>
      )}
      <p className="of-rotulo" style={{ marginTop: 2 }}>Tus soluciones</p>
      <div className="so-fichas" data-vacio={ninguna ? "" : "Aún no hay ninguna"} data-lista aria-live="polite">
        {!ninguna && lista.map((v) => (
          <span key={v} className="so-ficha of-cae"><Formula tex={`x=${texNumero(v)}`} />
            {!hecha && <button type="button" aria-label={`Quitar x = ${verNumero(v)}`} onClick={() => setLista((l) => l.filter((y) => y !== v))}>×</button>}
          </span>
        ))}
        {ninguna && <span className="so-ficha of-cae" style={{ borderColor: "#F2C14E", paddingRight: 12 }}>No tiene solución</span>}
      </div>
      {permitirNinguna && !hecha && (
        <button type="button" className="of-boton so-ninguna" aria-pressed={ninguna} onClick={() => { setNinguna((n) => !n); setLista([]); setTexto(""); }} data-ninguna>No tiene solución</button>
      )}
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
