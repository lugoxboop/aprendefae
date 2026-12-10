/*
 * ENTRADA MATEMÁTICA MÍNIMA (Gen, piloto) — hasta el teclado común de Célula A (#849).
 * Un campo de texto + una fila de teclas (x, x², paréntesis, +, −, borrar) que
 * escriben donde está el cursor, y la vista previa en KaTeX de lo escrito, para
 * que el estudiante vea «x²» aunque haya escrito «x^2». Teclas de 44 px.
 */
import { useRef } from "react";
import Formula from "../../../../../src/mate/Formula.jsx";

const CSS = `
.em { display: grid; gap: 8px; }
.em-fila { display: flex; gap: 8px; align-items: center; }
.em-campo { flex: 1 1 0; width: 0; min-width: 0; height: 52px; padding: 0 12px; border-radius: 10px; border: 1.5px solid #3A3F49; background: #262A32; color: #F4F5F7;
  font: 600 20px/1 "Geist Mono", ui-monospace, monospace; letter-spacing: .02em; }
.em-campo:focus { outline: 3px solid #6F86FF; outline-offset: 1px; }
.em-campo[data-estado="mal"] { border-color: #F28B6A; } .em-campo[data-estado="bien"] { border-color: #4FC2B2; }
.em-teclas { display: grid; grid-template-columns: repeat(7, minmax(0, 1fr)); gap: 5px; }
.em-tecla { min-height: 44px; min-width: 0; border-radius: 9px; border: 1px solid #3A3F49; background: #1B1E24; color: #F4F5F7; font: 600 17px/1 Geist, Inter, sans-serif; cursor: pointer; touch-action: manipulation; padding: 0; }
.em-tecla:focus-visible { outline: 3px solid #F2C14E; outline-offset: 1px; }
.em-previa { min-height: 30px; text-align: center; color: #F4F5F7; }
`;

const TECLAS = [["x", "x"], ["x²", "x^2"], ["(", "("], [")", ")"], ["+", "+"], ["−", "-"], ["⌫", null]];

export const aTex = (t) => String(t ?? "").replace(/\*/g, "\\cdot ").replace(/\^(\d+)/g, "^{$1}").replace(/²/g, "^{2}").replace(/-/g, "-");

export default function EntradaMate({ valor, onCambio, onEnviar, estado, disabled = false, etiqueta = "Tu respuesta", prefijo = null, sufijo = null }) {
  const ref = useRef(null);
  function tecla(ins) {
    const el = ref.current;
    if (!el || disabled) return;
    const a = el.selectionStart ?? valor.length, b = el.selectionEnd ?? valor.length;
    let nuevo, cur;
    if (ins === null) {
      if (a === b && a === 0) return;
      const desde = a === b ? a - 1 : a;
      nuevo = valor.slice(0, desde) + valor.slice(b); cur = desde;
    } else { nuevo = valor.slice(0, a) + ins + valor.slice(b); cur = a + ins.length; }
    onCambio(nuevo);
    requestAnimationFrame(() => { el.focus({ preventScroll: true }); el.setSelectionRange(cur, cur); });
  }
  return (
    <div className="em">
      <style>{CSS}</style>
      <div className="em-fila">
        {prefijo}
        <input ref={ref} className="em-campo" value={valor} disabled={disabled} data-estado={estado} aria-label={etiqueta}
          inputMode="text" autoComplete="off" autoCorrect="off" autoCapitalize="off" spellCheck={false} enterKeyHint="done"
          onChange={(e) => onCambio(e.target.value)} onKeyDown={(e) => { if (e.key === "Enter") onEnviar?.(); }} data-entrada />
        {sufijo}
      </div>
      <div className="em-teclas" role="group" aria-label="Teclas de símbolos">
        {TECLAS.map(([rot, ins]) => (
          <button key={rot} type="button" className="em-tecla" disabled={disabled} onPointerDown={(e) => e.preventDefault()} onClick={() => tecla(ins)}
            aria-label={ins === null ? "Borrar" : ins === "x^2" ? "x al cuadrado" : rot}>{rot}</button>
        ))}
      </div>
      <div className="em-previa" aria-hidden="true">{valor.trim() ? <Formula tex={aTex(valor)} /> : null}</div>
    </div>
  );
}
