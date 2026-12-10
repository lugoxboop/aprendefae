/*
 * FRACCIONES ALGEBRAICAS · lo común de los Hacer de Gen (T5).
 *
 *   revisarRacional({ num, den }, { pedida, tipicos, simplificada })
 *       Equivalencia exacta por producto cruzado (N·De ≡ Ne·D, sin coma
 *       flotante: usa el revisor de polinomios). «Simplificada» = el
 *       denominador tiene el mismo grado que el de la respuesta en mínima
 *       expresión (si es equivalente y de igual grado, ya no queda factor común).
 *   <PreguntaFraccion>  dos campos apilados (numerador cian arriba, denominador
 *       ámbar abajo, con la raya en medio), teclas que escriben en el campo
 *       activo, vista previa KaTeX y «Ver respuesta» tras 2 fallos (M1).
 *   <Recta>-libre: <ValoresProhibidos> tocar en la recta los x prohibidos.
 *   texR(num, den) → TeX de una fracción.
 * Hasta el teclado y el revisor comunes de Célula A (#849).
 */
import { useRef, useState } from "react";
import BarraAccion from "../../../../../src/materias/BarraAccion.jsx";
import Formula from "../../../../../src/mate/Formula.jsx";
import { COLOR, RetroOF } from "./oficina.jsx";
import { LEE, MOTIVO_RA, revisarRacional, texR } from "./racional.js";
export { mismaFraccion, revisarRacional, texR, valorR } from "./racional.js";

export const CSS_RA = `
.ra-frac { display: grid; gap: 4px; padding: 10px; border-radius: 14px; background: #1B1E24; border: 1px solid #3A3F49; }
.ra-piso { display: grid; grid-template-columns: 92px 1fr; align-items: center; gap: 8px; }
.ra-piso label { font: 700 12px/1.15 Geist, Inter, sans-serif; letter-spacing: .02em; text-transform: uppercase; }
.ra-piso label i { display: block; font-style: normal; font-weight: 600; text-transform: none; letter-spacing: 0; opacity: .8; }
.ra-raya { height: 4px; border-radius: 2px; background: #E7E9EE; margin: 2px 0 2px 100px; }
.ra-campo[data-activo="1"] { outline: 3px solid #6F86FF; outline-offset: 1px; }
.ra-hoja { padding: 14px 10px; border-radius: 14px; background: #F6F1E7; color: #121418; text-align: center; font-size: 20px; box-shadow: 0 10px 24px rgba(0,0,0,.35); overflow-x: auto; }
.ra-hoja .katex { color: #121418; }
.ra-hoja .of-rotulo { color: #565C66; }
.ra-ley { display: flex; flex-wrap: wrap; gap: 4px 12px; justify-content: center; font: 600 12px/1.2 Geist, Inter, sans-serif; color: #565C66; }
.ra-ley i { font-style: normal; font-weight: 800; }
`;

const TECLAS = { x: ["x", "x"], "²": ["x²", "^2"], "^": ["xⁿ", "^"], "(": ["(", "("], ")": [")", ")"], "−": ["−", "-"], "+": ["+", "+"], "⌫": ["⌫", null] };
const NOMBRE = { "²": "Al cuadrado", "^": "Exponente", "−": "Menos", "+": "Más", "(": "Abre paréntesis", ")": "Cierra paréntesis", "⌫": "Borrar" };

/**
 * Respuesta abierta con forma de fracción. pedida = { num, den } (den "1" si es entera).
 * onResuelta({ ok, respuesta, vio }) una sola vez; ok = al primer intento.
 */
export function PreguntaFraccion({ pedida, tipicos = [], simplificada = true, retroBien, onResuelta, onFallo, onIntento, etiqueta = "Tu respuesta", nota }) {
  const [txt, setTxt] = useState({ num: "", den: "" });
  const [activo, setActivo] = useState("num");
  const [fallos, setFallos] = useState(0);
  const [retro, setRetro] = useState(null);
  const [hecha, setHecha] = useState(false);
  const refs = { num: useRef(null), den: useRef(null) };
  function tecla(ins) {
    const el = refs[activo].current; if (!el || hecha) return;
    const t = txt[activo];
    const a = el.selectionStart ?? t.length, b = el.selectionEnd ?? t.length;
    let nuevo, cur;
    if (ins === null) { if (a === b && a === 0) return; const desde = a === b ? a - 1 : a; nuevo = t.slice(0, desde) + t.slice(b); cur = desde; }
    else { nuevo = t.slice(0, a) + ins + t.slice(b); cur = a + ins.length; }
    setTxt((s) => ({ ...s, [activo]: nuevo }));
    requestAnimationFrame(() => { el.focus({ preventScroll: true }); el.setSelectionRange(cur, cur); });
  }
  function comprobar() {
    if (hecha) return;
    const r = revisarRacional(txt, { pedida, tipicos, simplificada });
    onIntento?.(txt, r);
    if (r.ok) { setHecha(true); setRetro({ estado: "bien", texto: retroBien ?? "Correcto." }); onResuelta?.({ ok: fallos === 0, respuesta: `(${txt.num})/(${LEE(txt.den)})`, vio: false }); return; }
    if (["vacio", "ilegible", "cero"].includes(r.motivo)) { setRetro({ estado: "mal", texto: MOTIVO_RA[r.motivo] }); return; }
    setFallos((f) => f + 1); onFallo?.();
    setRetro({ estado: "mal", texto: r.retro ?? MOTIVO_RA[r.motivo] });
  }
  function ver() {
    setHecha(true); setTxt({ num: pedida.num, den: pedida.den === "1" ? "" : pedida.den });
    setRetro({ estado: "bien", texto: retroBien ?? "Esa es la respuesta." });
    onResuelta?.({ ok: false, respuesta: "vio la respuesta", vio: true });
  }
  const campo = (lado, color, rot, sub) => (
    <div className="ra-piso">
      <label htmlFor={`ra-${lado}`} style={{ color }}>{rot}<i>{sub}</i></label>
      <input id={`ra-${lado}`} ref={refs[lado]} className="of-campo ra-campo" value={txt[lado]} disabled={hecha} data-activo={activo === lado ? "1" : undefined}
        data-estado={retro?.estado} aria-label={`${etiqueta}: ${rot}`} data-entrada={lado}
        inputMode="text" autoComplete="off" autoCorrect="off" autoCapitalize="off" spellCheck={false} enterKeyHint="done"
        placeholder={lado === "den" ? "vacío = 1" : ""}
        onFocus={() => setActivo(lado)} onChange={(e) => setTxt((s) => ({ ...s, [lado]: e.target.value }))} onKeyDown={(e) => { if (e.key === "Enter") comprobar(); }} />
    </div>
  );
  return (
    <div className="of-entrada">
      <div className="ra-frac" role="group" aria-label={etiqueta}>
        {campo("num", COLOR.num, "Numerador", "arriba")}
        <div className="ra-raya" aria-hidden="true" />
        {campo("den", COLOR.den, "Denominador", "abajo")}
      </div>
      {nota && <p className="of-texto--2" style={{ fontSize: 13, margin: "2px 2px 0" }}>{nota}</p>}
      {!hecha && (
        <div className="of-teclas ea-teclas" role="group" aria-label="Teclas de álgebra" style={{ display: "grid", gap: 6, gridTemplateColumns: "repeat(4, minmax(0,1fr))" }}>
          {Object.keys(TECLAS).map((k) => (
            <button key={k} type="button" className="of-tecla" onPointerDown={(e) => e.preventDefault()} onClick={() => tecla(TECLAS[k][1])} aria-label={NOMBRE[k] ?? TECLAS[k][0]}>{TECLAS[k][0]}</button>
          ))}
        </div>
      )}
      <div className="of-previa" aria-hidden="true">{txt.num.trim() ? <Formula tex={texR(txt.num, txt.den)} /> : <span className="of-texto--2" style={{ fontSize: 14 }}>Aquí ves la fracción que escribes</span>}</div>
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
