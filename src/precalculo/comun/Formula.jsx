import katex from "katex";
import "katex/dist/katex.min.css";

/*
 * <Formula tex="x^2+5x+6" /> — notación con KaTeX.
 *
 * Versión mínima y aislada del piloto: la Célula A monta el motor común con
 * esta misma interfaz; cuando exista, este archivo pasa a reexportarlo.
 * El color por término se pide con \htmlClass{t-cuad}{x^2} (sistema-visual §4):
 * así cambia solo entre oscuro y claro. trust se abre SOLO para \htmlClass.
 */
const cache = new Map();

export function texAHtml(tex, bloque = false) {
  const clave = (bloque ? "B" : "L") + tex;
  if (cache.has(clave)) return cache.get(clave);
  let html;
  try {
    html = katex.renderToString(tex, {
      displayMode: bloque,
      throwOnError: false,
      strict: "ignore",
      output: "htmlAndMathml",
      trust: (ctx) => ctx.command === "\\htmlClass",
    });
  } catch {
    html = tex;
  }
  cache.set(clave, html);
  return html;
}

export default function Formula({ tex, bloque = false, lectura, className = "", style }) {
  return (
    <span
      className={`pc-formula ${className}`}
      style={{ fontSize: bloque ? 22 : undefined, display: bloque ? "block" : "inline", textAlign: bloque ? "center" : undefined, ...style }}
      role={lectura ? "math" : undefined}
      aria-label={lectura}
      dangerouslySetInnerHTML={{ __html: texAHtml(tex, false) }}
    />
  );
}
