/*
 * ECUACIONES · LA OFICINA DE COOPERACIÓN — lo común de los Hacer de Gen (T6).
 * Copia propia del común de T5 (PR #898), para que el paquete se fusione solo.
 *
 * Hilo de historia del tema (plan.md §1): la cuenta de una oficina de
 * cooperación internacional. Teo (zorro con gorra) es el TESORERO; el estudiante
 * es el ANALISTA FINANCIERO que revisa saldos, repartos y reuniones antes de que
 * salgan los informes. El gato con gafas comprueba con números. Cifras
 * inventadas, y se dice.
 *
 * Aquí viven:
 *   <Teo>, <Gato>       las marionetas de la casa (≥ 140 px al protagonizar).
 *   <Ilustrado>         un objeto de Gemini ya revisado (paso 6).
 *   <Recta>             la recta numérica con marcas (modelo exacto: a mano, paso 6).
 *   <BarraFraccion>     una barra partida en d partes con n pintadas (modelo exacto).
 *   <PreguntaNumero>    campo + teclas (−, /, coma, borrar) + revisor + «Ver respuesta».
 *   <RetroOF>, <Progreso>, barajar().
 * Colores por papel (plan §6): positivo/abono cian, negativo/deuda violeta (nunca
 * coral: coral es solo error), numerador cian, denominador ámbar, factor primo rosa.
 * Ningún color va solo: el signo, la posición o un rótulo dicen lo mismo.
 */
import { useEffect, useRef, useState } from "react";
import BarraAccion from "../../../../../src/materias/BarraAccion.jsx";
import Formula from "../../../../../src/mate/Formula.jsx";
import Mascota from "../../../../../src/components/Mascota.jsx";
import { ILUSTRADOS_GP, rutaIlustradoGP } from "../../../../../src/gestion-proyectos/comun/ilustrados.js";
import { revisarNumero, verNumero } from "./numeros.js";

export const COLOR = { pos: "#4FC9E0", neg: "#B9A4FF", num: "#4FC9E0", den: "#F2C14E", fac: "#F592CF", bien: "#4FC2B2", mal: "#F28B6A", accion: "#6F86FF" };

export const CSS_OF = `
.of { font-family: Geist, Inter, system-ui, sans-serif; color: #F4F5F7; display: grid; gap: 14px; }
.of * { box-sizing: border-box; }
.of-pos { color: ${COLOR.pos}; } .of-neg { color: ${COLOR.neg}; } .of-den { color: ${COLOR.den}; } .of-fac { color: ${COLOR.fac}; }
.of-rotulo { margin: 0; font: 600 12px/1.3 "Geist Mono", ui-monospace, monospace; letter-spacing: .1em; text-transform: uppercase; color: #B6BBC5; }
.of-escena { position: relative; border-radius: 16px; overflow: hidden; border: 1px solid #3A3F49;
  background: radial-gradient(120% 90% at 50% 0%, #26304a 0%, #151a26 72%); }
.of-escena--piso::after { content: ""; position: absolute; left: 0; right: 0; bottom: 0; height: 26px; background: linear-gradient(#3a2f28, #2a221d); border-top: 2px solid #4a3c33; z-index: 0; }
.of-escena > * { position: relative; z-index: 1; }
/* Cierre T6 · a 320 en la plantilla (columna de 288 px): la ecuación de la cabecera no se parte,
   las figuras de la escena se encogen en vez de recortarse y la matemática de un rótulo no va en mayúsculas */
.of-ec-cab .katex { white-space: nowrap; }
.of-rotulo .of-mate { text-transform: none; letter-spacing: .02em; }
@media (max-width: 359px) { .of-ec-cab { font-size: 18px !important; } }
@media (max-width: 400px) {
  .of-escena--piso > img, .of-escena--piso > svg { flex-shrink: 1 !important; min-width: 0; height: auto; object-fit: contain; }
}
.of-texto { margin: 0; font-size: 16px; line-height: 1.45; color: #F4F5F7; }
.of-texto--2 { color: #B6BBC5; font-size: 15px; }
.of-papel { justify-self: start; margin: 0; padding: 4px 10px; border-radius: 999px; background: rgba(111,134,255,.16); color: #C9D2FF; font: 600 13px/1.4 Geist, Inter, sans-serif; }
.of-consigna { margin: 0; font: 700 20px/1.3 Geist, Inter, sans-serif; letter-spacing: -.02em; }
.of-boton { min-height: 48px; padding: 10px 16px; border-radius: 12px; border: 1.5px solid #3A3F49; background: #262A32; color: #F4F5F7;
  font: 600 16px/1.2 Geist, Inter, sans-serif; cursor: pointer; touch-action: manipulation; }
.of-boton--primario { background: #6F86FF; border-color: #6F86FF; color: #0d1220; }
.of-boton:disabled { opacity: .55; cursor: default; }
.of-boton:focus-visible, .of-tecla:focus-visible { outline: 3px solid #F2C14E; outline-offset: 2px; }
.of-dos { display: grid; grid-template-columns: 1fr 1fr; gap: 8px; }
.of-retro { scroll-margin-bottom: calc(112px + env(safe-area-inset-bottom, 0px)); margin: 0; padding: 12px 14px; border-radius: 12px; font-size: 15px; line-height: 1.45; border: 1.5px solid; display: flex; gap: 10px; align-items: flex-start; }
.of-retro[data-estado="bien"] { border-color: ${COLOR.bien}; background: rgba(79,194,178,.12); }
.of-retro[data-estado="mal"] { border-color: ${COLOR.mal}; background: rgba(242,139,106,.12); }
.of-retro b { flex: none; font-size: 18px; line-height: 1.2; }
.of-progreso { display: flex; gap: 5px; } .of-progreso span { flex: 1; height: 6px; border-radius: 999px; background: #262A32; }
.of-progreso span[data-hecho="1"] { background: ${COLOR.bien}; } .of-progreso span[data-hecho="0"] { background: ${COLOR.mal}; }
.of-progreso span[data-actual="1"] { background: #6F86FF; }
.of-caso { margin: 0; padding: 10px 12px; border-left: 3px solid #6F86FF; background: rgba(111,134,255,.08); border-radius: 0 10px 10px 0; font-size: 15.5px; line-height: 1.45; }
.of-entrada { display: grid; gap: 8px; }
.of-campo { width: 100%; height: 54px; padding: 0 14px; border-radius: 10px; border: 1.5px solid #3A3F49; background: #262A32; color: #F4F5F7;
  font: 600 22px/1 "Geist Mono", ui-monospace, monospace; letter-spacing: .03em; text-align: center; }
.of-campo:focus { outline: 3px solid #6F86FF; outline-offset: 1px; }
.of-campo[data-estado="mal"] { border-color: ${COLOR.mal}; } .of-campo[data-estado="bien"] { border-color: ${COLOR.bien}; }
.of-teclas { display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 6px; }
.of-tecla { min-height: 44px; border-radius: 9px; border: 1px solid #3A3F49; background: #1B1E24; color: #F4F5F7; font: 600 18px/1 Geist, Inter, sans-serif; cursor: pointer; touch-action: manipulation; padding: 0; }
.of-previa { min-height: 34px; text-align: center; font-size: 20px; }
.of-recta { position: relative; width: 100%; }
.of-recta svg { display: block; width: 100%; height: auto; overflow: visible; }
.of-chip { position: absolute; transform: translateX(-50%); padding: 4px 7px; border-radius: 8px; font: 700 14px/1 "Geist Mono", monospace; white-space: nowrap; border: 1.5px solid; background: #151a26; transition: left 420ms cubic-bezier(.3,.9,.4,1), top 420ms; }
.of-chip::after { content: ""; position: absolute; left: 50%; bottom: -7px; width: 2px; height: 6px; background: currentColor; transform: translateX(-50%); }
@keyframes of-cae { from { opacity: 0; transform: translateY(-12px) scale(.94); } to { opacity: 1; transform: none; } }
.of-cae { animation: of-cae 280ms cubic-bezier(.3,.9,.4,1) both; }
@keyframes of-sacude { 0%,100% { transform: none; } 25% { transform: translateX(-5px); } 75% { transform: translateX(5px); } }
.of-sacude { animation: of-sacude 240ms ease-in-out 1; }
@keyframes of-funde { from { opacity: 0; } to { opacity: 1; } }
@media (prefers-reduced-motion: reduce) {
  .of-cae { animation: of-funde 150ms linear both; } .of-sacude { animation: none; } .of-chip { transition: none; }
}
`;

/* ─── Personajes y objetos ─── */
export function Teo({ tamano = 150, animo = "tranquila", ...resto }) {
  return <Mascota especie="zorro" puestos={["gorra"]} tamano={tamano} animo={animo} titulo="Teo, el tesorero de la oficina" {...resto} />;
}
export function Gato({ tamano = 110, animo = "quieta", ...resto }) {
  return <Mascota especie="gato" puestos={["gafas"]} tamano={tamano} animo={animo} titulo="El gato con gafas, que comprueba con números" {...resto} />;
}
export function Conejo({ tamano = 110, animo = "quieta", ...resto }) {
  return <Mascota especie="conejo" tamano={tamano} animo={animo} titulo="El pasante de la oficina" {...resto} />;
}
export function Ilustrado({ id, alto = 80, style = null, ...resto }) {
  const [w, h] = ILUSTRADOS_GP[id] ?? [100, 100];
  return <img src={rutaIlustradoGP(id)} alt="" aria-hidden="true" width={Math.round((w * alto) / h)} height={alto} loading="lazy" decoding="async" style={{ display: "block", ...style }} {...resto} />;
}

/* ─── Retro: sube entera por encima de la barra fija (lección del 9-dic) ─── */
/* Una cuenta dentro del texto («3 · 4 = 12») no se parte en el «=» ni en el «·». */
const sinCorteEnCuentas = (c) => (typeof c === "string" ? c.replace(/ ([=·<>≠]) /g, "\u00a0$1\u00a0") : c);

export function RetroOF({ estado, children }) {
  const ref = useRef(null);
  useEffect(() => {
    if (!children || !ref.current) return;
    const quieto = window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
    ref.current.scrollIntoView?.({ block: "nearest", behavior: quieto ? "auto" : "smooth" });
  }, [children]);
  if (!children) return <div role="status" aria-live="polite" />;
  return (
    <p ref={ref} role="status" aria-live="polite" className="of-retro of-cae" data-estado={estado} data-retro>
      <b aria-hidden="true">{estado === "bien" ? "✓" : "✗"}</b><span>{sinCorteEnCuentas(children)}</span>
    </p>
  );
}

export function Progreso({ total, resultados, etiqueta }) {
  return (
    <div className="of-progreso" role="img" aria-label={etiqueta ?? `Paso ${Math.min(resultados.length + 1, total)} de ${total}`}>
      {Array.from({ length: total }, (_, k) => (
        <span key={k} data-hecho={k < resultados.length ? (resultados[k] ? "1" : "0") : undefined} data-actual={k === resultados.length ? "1" : undefined} />
      ))}
    </div>
  );
}

/** Opciones en orden aleatorio en cada intento (Kit de Puntajes). */
export function barajar(lista) {
  const a = [...lista];
  for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; }
  return a;
}

/* ─── La recta numérica ─── */
/* marcas: [{ v, texto, papel: "pos"|"neg"|"neutro", fila }] · cada: cada cuántas unidades se rotula. */
export function Recta({ min, max, cada = 1, marcas = [], punto = null, tramos = [], etiqueta, alto = 92, rotulos = null }) {
  const W = 340, x0 = 14, x1 = W - 14, yL = alto - 34;
  const X = (v) => x0 + ((v - min) / (max - min)) * (x1 - x0);
  const ticks = [];
  for (let v = Math.ceil(min); v <= max; v++) ticks.push(v);
  const pct = (v) => `${(X(v) / W) * 100}%`;
  return (
    <div className="of-recta" role="img" aria-label={etiqueta}>
      <svg viewBox={`0 0 ${W} ${alto}`} aria-hidden="true">
        <rect x={x0} y={yL - 5} width={X(0) - x0 > 0 ? X(0) - x0 : 0} height="10" rx="3" fill={COLOR.neg} opacity=".22" />
        <rect x={X(Math.max(0, min))} y={yL - 5} width={x1 - X(Math.max(0, min))} height="10" rx="3" fill={COLOR.pos} opacity=".18" />
        <line x1={x0 - 6} y1={yL} x2={x1 + 6} y2={yL} stroke="#D7DAE0" strokeWidth="2" />
        <path d={`M${x1 + 8} ${yL} l-7 -5 v10z`} fill="#D7DAE0" /><path d={`M${x0 - 8} ${yL} l7 -5 v10z`} fill="#D7DAE0" />
        {ticks.map((v) => {
          const rot = (rotulos ? rotulos.includes(v) : (v % cada === 0));
          return (
            <g key={v}>
              <line x1={X(v)} y1={yL - (v === 0 ? 9 : rot ? 6 : 3.5)} x2={X(v)} y2={yL + (v === 0 ? 9 : rot ? 6 : 3.5)} stroke="#D7DAE0" strokeWidth={v === 0 ? 2.5 : 1.3} />
              {rot && <text x={X(v)} y={yL + 22} textAnchor="middle" fill={v === 0 ? "#F4F5F7" : v < 0 ? COLOR.neg : COLOR.pos} style={{ font: `${v === 0 ? 700 : 500} 12px Geist Mono, monospace` }}>{v < 0 ? `−${-v}` : v}</text>}
            </g>
          );
        })}
        {tramos.map((t, k) => (
          <rect key={k} className="of-cae" x={Math.min(X(0), X(t.v))} y={yL - 16 - k * 9} width={Math.abs(X(t.v) - X(0))} height="6" rx="3" fill={t.papel === "neg" ? COLOR.neg : COLOR.pos} />
        ))}
        {punto !== null && <circle cx={X(punto)} cy={yL} r="7" fill="#F4F5F7" stroke="#0d1220" strokeWidth="2" style={{ transition: "cx 520ms cubic-bezier(.3,.9,.4,1)" }} />}
      </svg>
      {marcas.map((m) => {
        const c = m.papel === "neg" ? COLOR.neg : m.papel === "pos" ? COLOR.pos : "#F4F5F7";
        return (
          <span key={m.clave ?? m.v} className="of-chip of-cae" style={{ left: pct(m.v), top: `${((yL - 34 - (m.fila ?? 0) * 26) / alto) * 100}%`, color: c, borderColor: c }}>
            {m.texto ?? verNumero(m.v)}
          </span>
        );
      })}
    </div>
  );
}

/* ─── Barra de una fracción: d partes iguales, n pintadas ─── */
export function BarraFraccion({ n, d, ancho = "100%", alto = 34, color = COLOR.num, etiqueta, rotulo = true }) {
  const enteras = Math.max(1, Math.ceil(n / d));
  return (
    <div role="img" aria-label={etiqueta ?? `${n} de ${d} partes`} style={{ display: "grid", gap: 4, width: ancho }}>
      {Array.from({ length: enteras }, (_, b) => (
        <div key={b} style={{ display: "flex", height: alto, borderRadius: 6, overflow: "hidden", border: "2px solid #D7DAE0", background: "#1B1E24" }}>
          {Array.from({ length: d }, (_, k) => {
            const lleno = b * d + k < n;
            return <span key={k} style={{ flex: 1, borderLeft: k ? "1.5px solid rgba(215,218,224,.7)" : "none", background: lleno ? color : "transparent",
              backgroundImage: lleno ? "repeating-linear-gradient(135deg, rgba(13,18,32,.18) 0 4px, transparent 4px 9px)" : "none", transition: "background-color 300ms" }} />;
          })}
        </div>
      ))}
      {rotulo && <span aria-hidden="true" style={{ font: "600 13px Geist Mono, monospace", color: "#B6BBC5", textAlign: "right" }}>{n} de {d} partes</span>}
    </div>
  );
}

/* ─── Escribir un número (entero, decimal o fracción) ─── */
const TECLAS = [["−", "-"], ["/", "/"], [",", ","], ["⌫", null]];
const MOTIVO = {
  vacio: "Escribe tu respuesta en el campo.",
  ilegible: "No logro leerlo. Usa solo números, − y /.",
  cero: "Un denominador no puede ser 0.",
  "sin-simplificar": "Es el valor correcto, pero simplifícala: divide arriba y abajo por el M. C. D.",
};

/**
 * Pregunta de respuesta abierta. Llama onResuelta({ ok, respuesta, vio }) una sola vez:
 * ok = acertó al primer intento. Muestra «Ver respuesta» tras 2 fallos.
 */
export function PreguntaNumero({ pedida, simplificada = false, tipicos = [], retroDistinto, retroBien, onResuelta, onFallo, etiqueta = "Tu respuesta", conFraccion = true, prefijo = null }) {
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
    const r = revisarNumero(texto, { pedida, simplificada, tipicos });
    if (r.ok) { setHecha(true); setRetro({ estado: "bien", texto: retroBien ?? "Correcto." }); onResuelta?.({ ok: fallos === 0, respuesta: texto, vio: false }); return; }
    if (["vacio", "ilegible", "cero"].includes(r.motivo)) { setRetro({ estado: "mal", texto: MOTIVO[r.motivo] }); return; }
    setFallos((f) => f + 1); onFallo?.();
    setRetro({ estado: "mal", texto: r.retro ?? MOTIVO[r.motivo] ?? retroDistinto ?? "Ese no es el valor. Revisa el paso anterior." });
  }
  function ver() {
    setHecha(true); setTexto(verNumero(pedida).replace("−", "-"));
    setRetro({ estado: "bien", texto: `La respuesta: ${verNumero(pedida)}. ${retroBien ?? ""}`.trim() });
    onResuelta?.({ ok: false, respuesta: "vio la respuesta", vio: true });
  }
  const teclas = conFraccion ? TECLAS : TECLAS.filter(([r]) => r !== "/");
  return (
    <div className="of-entrada">
      <div style={{ display: "flex", gap: 8, alignItems: "center" }}>
        {prefijo}
        <input ref={ref} className="of-campo" value={texto} disabled={hecha} data-estado={retro?.estado} aria-label={etiqueta} data-entrada
          inputMode={conFraccion ? "text" : "decimal"} autoComplete="off" autoCorrect="off" autoCapitalize="off" spellCheck={false} enterKeyHint="done"
          onChange={(e) => setTexto(e.target.value)} onKeyDown={(e) => { if (e.key === "Enter") comprobar(); }} />
      </div>
      {!hecha && (
        <div className="of-teclas" role="group" aria-label="Teclas de símbolos" style={{ gridTemplateColumns: `repeat(${teclas.length}, minmax(0,1fr))` }}>
          {teclas.map(([rot, ins]) => (
            <button key={rot} type="button" className="of-tecla" onPointerDown={(e) => e.preventDefault()} onClick={() => tecla(ins)}
              aria-label={ins === null ? "Borrar" : rot === "−" ? "Menos" : rot === "/" ? "Fracción" : "Coma decimal"}>{rot}</button>
          ))}
        </div>
      )}
      {conFraccion && /\//.test(texto) && <div className="of-previa" aria-hidden="true"><Formula tex={texto.replace(/-/g, "−").replace(/^(−?)(\d+)\/(\d+)$/, "$1\\tfrac{$2}{$3}")} /></div>}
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

/* ─── Pantalla de entrada común: escena + papel + contexto + reto + Empezar ─── */
export function Portada({ id, escena, papel, contexto, reto, onEmpezar, css = "" }) {
  return (
    <div className="of" data-pieza={id} data-inicio-hacer>
      <style>{CSS_OF}{css}</style>
      {escena}
      <p className="of-papel">Tu papel: {papel}</p>
      <p className="of-texto">{contexto}</p>
      <h2 className="of-consigna">{reto}</h2>
      <BarraAccion><button type="button" className="of-boton of-boton--primario" onClick={onEmpezar} data-empezar>Empezar</button></BarraAccion>
    </div>
  );
}
