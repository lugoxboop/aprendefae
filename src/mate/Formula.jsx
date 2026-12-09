/*
 * FÓRMULA — el motor de notación matemática común (KaTeX), Célula A.
 *
 * <Formula tex="x^2 + 5x + 6 = (x+2)(x+3)" />            en línea
 * <Formula tex="..." bloque />                           centrada, en su renglón
 *
 * Legible a 320 px: nunca empuja la página de lado. Si una expresión no cabe,
 * se desliza dentro de su propia caja (overflow-x), no la ventana entera.
 * Un error de escritura en el LaTeX no rompe la pieza: se pinta en rojo el
 * texto tal cual (throwOnError: false), para que se vea y se corrija.
 *
 * KaTeX pesa: este archivo solo se carga dentro de piezas que lo usan
 * (siempre detrás de un lazy), nunca en la portada.
 */
import { useMemo } from "react";
import katex from "katex";
import "katex/dist/katex.min.css";

const CSS = `
.fae-formula { max-width: 100%; }
.fae-formula--bloque { display: block; overflow-x: auto; overflow-y: hidden; padding: 4px 2px; text-align: center; -webkit-overflow-scrolling: touch; }
.fae-formula--bloque .katex-display { margin: 0; }
.fae-formula .katex { font-size: 1.15em; line-height: 1.3; }
`;

export function aHtml(tex, { bloque = false } = {}) {
  return katex.renderToString(String(tex ?? ""), {
    displayMode: bloque,
    throwOnError: false,
    errorColor: "#E76F51",
    strict: "ignore",
    output: "htmlAndMathml",
    trust: false,
  });
}

export default function Formula({ tex, bloque = false, etiqueta, className = "", style }) {
  const html = useMemo(() => aHtml(tex, { bloque }), [tex, bloque]);
  const Tag = bloque ? "div" : "span";
  return (
    <>
      <style>{CSS}</style>
      <Tag
        className={`fae-formula ${bloque ? "fae-formula--bloque" : ""} ${className}`.trim()}
        style={style}
        aria-label={etiqueta}
        dangerouslySetInnerHTML={{ __html: html }}
      />
    </>
  );
}
