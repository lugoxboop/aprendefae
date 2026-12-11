/*
 * DESIGUALDADES · lo común de los Hacer de Gen (Precálculo T8).
 *
 * Hilo de historia (plan.md §1): la MISMA delegación de T7 que prepara la cumbre.
 * El estudiante sigue siendo el COORDINADOR DE LOGÍSTICA. Teo (zorro con gorra) trae
 * los problemas; el conejo es el pasante que se equivoca en su libreta; el gato con
 * gafas comprueba con un número de prueba. Cifras inventadas, y se dice.
 *
 * Lo común NO se copia (paquete-de-tema.md, «Matemáticas reutilizables»):
 *   - personajes, ronda, escena, botones de decisión: del común de T6/T7
 *     (`../../../proporciones/piezas/comun/delegacion.jsx`).
 *   - leer y comparar conjuntos de la recta (intervalos, desigualdades, uniones) y la
 *     recta y el plano en SVG: del común de Cálculo 1 (`temas/calculo-1/comun/`), que
 *     ya resolvió el mismo concepto (calculo-1/intervalos). Así Precálculo y Cálculo 1
 *     corrigen igual.
 * Lo NUEVO de este tema vive aquí, separado del cuento (el contexto entra por props):
 *   <PreguntaConjunto>   campo + teclas de intervalos + vista KaTeX + revisor por conjunto (M1).
 *   <RectaConjunto>      la franja de un conjunto sobre la recta (de solo mirar).
 *   <RectaArmable>       arrastrar dos extremos y elegir lleno / hueco / ∞ en cada uno.
 *   <RectaTocable>       la recta partida en sus puntos de corte: se toca cada tramo y cada punto.
 *   <TablaSignos>        la tabla de signos de un producto, con casillas que se tocan.
 * Colores (plan §6): conjunto solución cian, segundo intervalo / parábola violeta,
 * extremos y puntos de corte ámbar, el factor negativo que voltea rosa. Abierto o
 * cerrado se dice con la FORMA (hueco / lleno), nunca solo con el color.
 */
import { useRef, useState } from "react";
import "../../../../calculo-1/comun/c1.css";
import BarraAccion from "../../../../../src/materias/BarraAccion.jsx";
import Formula from "../../../../../src/mate/Formula.jsx";
import { Recta, Plano } from "../../../../calculo-1/comun/graficos.jsx";
import { leerConjunto, mismoConjunto, conjuntoATex } from "../../../../calculo-1/comun/revisar.js";
import { RetroOF } from "../../../proporciones/piezas/comun/delegacion.jsx";

export { BotonSeguir, COLOR, CSS_EA, CSS_OF, CSS_PR, Conejo, Elige, Escena, Gato, Hoja, Ilustrado, Portada, PreguntaNumero, Progreso, RetroOF, Teo, barajar, useRonda, verNumero } from "../../../proporciones/piezas/comun/delegacion.jsx";
export { CSS_LIB } from "../../../proporciones/piezas/comun/libreta.jsx";
export { Plano, leerConjunto, mismoConjunto, conjuntoATex };

export const T = { sol: "#4FC9E0", dos: "#B9A4FF", cte: "#F2C14E", fac: "#F592CF", bien: "#4FC2B2", mal: "#F28B6A", tinta: "#F4F5F7", tenue: "#8E94A0" };

export const CSS_DG = `
.dg-lienzo.c1 { background: transparent; border-radius: 0; font-size: 15px; }
.dg-pizarra { padding: 10px 8px 4px; border-radius: 14px; background: #151a26; border: 1px solid #3A3F49; }
.dg-pizarra .c1-svg text { font-family: "Geist Mono", ui-monospace, monospace; }
.dg-forma { display: grid; grid-template-columns: auto 1fr; gap: 4px 10px; align-items: center; margin: 6px 4px 2px; font-size: 14px; color: #B6BBC5; }
.dg-forma b { font: 600 12px/1.2 "Geist Mono", monospace; letter-spacing: .08em; text-transform: uppercase; color: #8E94A0; }
.dg-forma span { font-size: 19px; color: #F4F5F7; min-height: 28px; }
.dg-teclas { display: grid; grid-template-columns: repeat(7, minmax(0, 1fr)); gap: 5px; }
.dg-teclas .of-tecla { font-size: 17px; min-height: 44px; }
.dg-ext { display: grid; grid-template-columns: 1fr 1fr; gap: 8px; }
.dg-ext fieldset { margin: 0; padding: 6px; border: 1px solid #3A3F49; border-radius: 12px; display: grid; gap: 6px; min-width: 0; }
.dg-ext legend { padding: 0 4px; font: 600 12px/1.2 "Geist Mono", monospace; color: #B6BBC5; letter-spacing: .06em; text-transform: uppercase; }
.dg-ext .dg-tres { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 4px; }
.dg-ext button { min-height: 44px; padding: 4px 2px; border-radius: 9px; border: 1.5px solid #3A3F49; background: #1B1E24; color: #F4F5F7; font: 700 15px/1 Geist, Inter, sans-serif; cursor: pointer; touch-action: manipulation; }
.dg-ext button[aria-pressed="true"] { border-color: ${"#F2C14E"}; background: rgba(242,193,78,.16); }
.dg-ext button:disabled { opacity: .55; cursor: default; }
.dg-tocable svg { display: block; width: 100%; height: auto; touch-action: manipulation; user-select: none; -webkit-user-select: none; }
.dg-tocable .dg-tramo { cursor: pointer; }
.dg-tocable .dg-tramo:focus-visible rect.dg-foco, .dg-tocable .dg-punto:focus-visible circle.dg-foco { stroke: #6F86FF; stroke-width: 3; }
.dg-tocable .dg-punto { cursor: pointer; }
.dg-signos { width: 100%; border-collapse: separate; border-spacing: 3px; font: 600 15px/1.2 "Geist Mono", monospace; table-layout: fixed; }
.dg-signos th { font-weight: 600; color: #B6BBC5; font-size: 13px; padding: 4px 2px; text-align: center; }
.dg-signos th:first-child { text-align: left; width: 31%; }
.dg-signos th .katex { font-size: 1.05em; }
.dg-signos td { text-align: center; }
.dg-signos button, .dg-signos .dg-s { width: 100%; min-height: 44px; border-radius: 9px; border: 1.5px dashed #3A3F49; background: #1B1E24; color: #F4F5F7; font: 800 20px/1 "Geist Mono", monospace; display: grid; place-items: center; touch-action: manipulation; cursor: pointer; padding: 0; }
.dg-signos [data-signo="+"] { border-style: solid; border-color: ${"#4FC9E0"}; color: ${"#4FC9E0"}; background: rgba(79,201,224,.1); }
.dg-signos [data-signo="-"] { border-style: solid; border-color: ${"#B9A4FF"}; color: ${"#B9A4FF"}; background: repeating-linear-gradient(135deg, rgba(185,164,255,.14) 0 4px, transparent 4px 9px); }
.dg-signos [data-mal="1"] { border-color: ${"#F28B6A"} !important; box-shadow: 0 0 0 2px rgba(242,139,106,.5); }
.dg-signos tr.dg-prod td, .dg-signos tr.dg-prod th { border-top: 2px solid #3A3F49; padding-top: 5px; }
.dg-signos .dg-cab { color: ${"#F2C14E"}; }
`;

/* ─── Formato de números y conjuntos (texto legible y TeX) ─── */
export const num = (v) => (v === Infinity ? "∞" : v === -Infinity ? "−∞" : (Number.isInteger(v) ? String(v) : String(Math.round(v * 100) / 100).replace(".", ",")).replace("-", "−"));
const numTex = (v) => (v === Infinity ? "\\infty" : v === -Infinity ? "-\\infty" : Number.isInteger(v) ? String(v) : String(Math.round(v * 100) / 100).replace(".", "{,}"));
/** Un conjunto (partes) en notación de intervalo, TeX. [] = ∅. */
export const texIntervalo = (partes) => (!partes.length ? "\\varnothing" : partes.map((p) => `${p.ac ? "[" : "("}${numTex(p.a)},\\ ${numTex(p.b)}${p.bc ? "]" : ")"}`).join(" \\cup "));
/** El mismo conjunto como desigualdad, TeX (una parte por trozo, unidas con «o»). */
export function texDesigualdad(partes, v = "x") {
  if (!partes.length) return "\\text{ningún número}";
  if (partes.length === 1 && partes[0].a === -Infinity && partes[0].b === Infinity) return `${v} \\in \\mathbb{R}`;
  return partes.map((p) => {
    if (p.a === -Infinity) return `${v} ${p.bc ? "\\le" : "<"} ${numTex(p.b)}`;
    if (p.b === Infinity) return `${v} ${p.ac ? "\\ge" : ">"} ${numTex(p.a)}`;
    return `${numTex(p.a)} ${p.ac ? "\\le" : "<"} ${v} ${p.bc ? "\\le" : "<"} ${numTex(p.b)}`;
  }).join("\\ \\text{ o }\\ ");
}
/** Lee lo que se escribe; ∅ y ℝ incluidos. Devuelve { partes, aviso } o null. */
export function leer(texto) {
  const s = String(texto ?? "").trim();
  if (/^(∅|\{\s*\})$/.test(s)) return { partes: [], aviso: null };
  if (/^(ℝ|R)$/.test(s)) return { partes: [{ a: -Infinity, b: Infinity, ac: false, bc: false }], aviso: null };
  return leerConjunto(s);
}
export const pedidaDe = (texto) => leer(texto).partes;
const esNumeroSuelto = (s) => /^\s*([a-z]\s*=\s*)?[−-]?\d+([.,]\d+)?(\/\d+)?\s*$/i.test(String(s).replace(/[−–]/g, "-"));

/* ─── La recta: un conjunto pintado (de solo mirar) ─── */
export function RectaConjunto({ min, max, partes = [], extra = [], puntos = [], marcas = 1, rotulos, titulo }) {
  const tramos = [
    ...extra.map((p) => ({ ...p, color: p.color ?? "s" })),
    ...partes.map((p) => ({ ...p, color: p.color ?? "e" })),
  ];
  return (
    <div className="c1 dg-lienzo">
      <Recta min={min} max={max} marcas={marcas} rotulos={rotulos} tramos={tramos} puntos={puntos} titulo={titulo ?? `Recta numérica: ${partes.length ? partes.map((p) => `${p.ac ? "[" : "("}${num(p.a)}, ${num(p.b)}${p.bc ? "]" : ")"}`).join(" unión ") : "conjunto vacío"}`} />
    </div>
  );
}

/* ─── Las tres formas del mismo conjunto, alineadas ─── */
export function TresFormas({ partes, v = "x", ocultar = [] }) {
  return (
    <div className="dg-forma" aria-live="polite">
      <b>Desigualdad</b><span>{ocultar.includes("des") ? "?" : <Formula tex={texDesigualdad(partes, v)} />}</span>
      <b>Intervalo</b><span>{ocultar.includes("int") ? "?" : <Formula tex={texIntervalo(partes)} />}</span>
    </div>
  );
}

/*
 * Recta armable: dos extremos que se arrastran; cada uno es lleno (≤), hueco (<) o
 * se va al infinito. valor = { a, b, ac, bc } con a/b = ±Infinity si van a ∞.
 */
export function RectaArmable({ min, max, valor, onCambio, deshabilitado = false, paso = 1, marcas = 1 }) {
  const { a, b, ac, bc } = valor;
  const fa = a === -Infinity, fb = b === Infinity;
  const ultimoA = useRef(fa ? min + 1 : a), ultimoB = useRef(fb ? max - 1 : b);
  function mover(id, x) {
    if (deshabilitado) return;
    if (id === "a") { const na = Math.min(x, (fb ? max : b) - paso); ultimoA.current = na; onCambio({ ...valor, a: na }); }
    else { const nb = Math.max(x, (fa ? min : a) + paso); ultimoB.current = nb; onCambio({ ...valor, b: nb }); }
  }
  function tipo(lado, t) {
    if (deshabilitado) return;
    if (lado === "a") onCambio({ ...valor, a: t === "inf" ? -Infinity : (fa ? ultimoA.current : a), ac: t === "lleno" });
    else onCambio({ ...valor, b: t === "inf" ? Infinity : (fb ? ultimoB.current : b), bc: t === "lleno" });
  }
  const puntos = [];
  if (!fa) puntos.push({ id: "a", x: a, color: "k", lleno: ac, etiqueta: num(a), nombre: "extremo izquierdo" });
  if (!fb) puntos.push({ id: "b", x: b, color: "k", lleno: bc, etiqueta: num(b), nombre: "extremo derecho" });
  const estado = (lado) => (lado === "a" ? (fa ? "inf" : ac ? "lleno" : "hueco") : (fb ? "inf" : bc ? "lleno" : "hueco"));
  return (
    <div className="c1 dg-lienzo" style={{ display: "grid", gap: 8 }}>
      <Recta min={min} max={max} marcas={marcas} paso={paso} tramos={[{ a, b, ac, bc, color: "e", sigue: fb }].map((t) => ({ ...t, a: fa ? -Infinity : a }))}
        puntos={puntos} arrastrables={deshabilitado ? [] : ["a", "b"]} onMover={mover} alto={84}
        titulo={`Tu franja: de ${fa ? "menos infinito" : num(a)} a ${fb ? "infinito" : num(b)}`} />
      <div className="dg-ext">
        {[["a", "Izquierdo", "−∞"], ["b", "Derecho", "∞"]].map(([lado, nombre, inf]) => (
          <fieldset key={lado}>
            <legend>{nombre}</legend>
            <div className="dg-tres" role="group" aria-label={`Extremo ${nombre.toLowerCase()}`}>
              <button type="button" aria-pressed={estado(lado) === "lleno"} onClick={() => tipo(lado, "lleno")} disabled={deshabilitado} aria-label="Lleno: lo incluye" data-ext={`${lado}-lleno`}>●</button>
              <button type="button" aria-pressed={estado(lado) === "hueco"} onClick={() => tipo(lado, "hueco")} disabled={deshabilitado} aria-label="Hueco: no lo incluye" data-ext={`${lado}-hueco`}>○</button>
              <button type="button" aria-pressed={estado(lado) === "inf"} onClick={() => tipo(lado, "inf")} disabled={deshabilitado} aria-label={`Sigue hasta ${inf}`} data-ext={`${lado}-inf`}>{inf}</button>
            </div>
          </fieldset>
        ))}
      </div>
    </div>
  );
}

/*
 * Recta tocable: la recta partida en sus puntos de corte. Cada tramo y cada punto se
 * toca para meterlo o sacarlo del conjunto. sel = { tramos: [bool…], puntos: [bool…] }
 * (tramos.length = cortes.length + 1). debajo: rótulos opcionales por tramo (p. ej. «+» / «−»).
 */
export function RectaTocable({ cortes, sel, onTocar, min, max, deshabilitado = false, debajo = null, fondo = [], titulo = "Recta: toca los tramos y los puntos del conjunto" }) {
  const W = 340, M = 20, Y = 46, H = debajo ? 104 : 84;
  const lo = min ?? cortes[0] - 2, hi = max ?? cortes[cortes.length - 1] + 2;
  const X = (v) => M + ((v - lo) / (hi - lo)) * (W - 2 * M);
  const bordes = [M - 6, ...cortes.map(X), W - M + 6];
  return (
    <div className="dg-tocable">
      <svg viewBox={`0 0 ${W} ${H}`} role="group" aria-label={titulo}>
        {fondo.map((f, k) => (
          <line key={"f" + k} x1={f.a === -Infinity ? M - 6 : X(f.a)} x2={f.b === Infinity ? W - M + 6 : X(f.b)} y1={Y - 14 - k * 8} y2={Y - 14 - k * 8} stroke={f.color} strokeWidth="5" strokeLinecap="round" strokeDasharray={f.guion ? "6 5" : undefined} opacity=".9" />
        ))}
        <line x1={M - 12} y1={Y} x2={W - M + 12} y2={Y} stroke="#8E94A0" strokeWidth="1.6" />
        <path d={`M${W - M + 14} ${Y} l-8 -5 v10 z`} fill="#8E94A0" /><path d={`M${M - 14} ${Y} l8 -5 v10 z`} fill="#8E94A0" />
        {bordes.slice(0, -1).map((x1, k) => {
          const x2 = bordes[k + 1], on = sel.tramos[k];
          return (
            <g key={"t" + k} className="dg-tramo" role="button" tabIndex={deshabilitado ? -1 : 0} aria-pressed={on} data-tramo={k}
              aria-label={`Tramo ${k === 0 ? `antes de ${num(cortes[0])}` : k === cortes.length ? `después de ${num(cortes[k - 1])}` : `entre ${num(cortes[k - 1])} y ${num(cortes[k])}`}${on ? ", elegido" : ""}`}
              onClick={() => !deshabilitado && onTocar({ tipo: "tramo", k })} onKeyDown={(e) => { if (!deshabilitado && (e.key === "Enter" || e.key === " ")) { e.preventDefault(); onTocar({ tipo: "tramo", k }); } }}>
              <rect className="dg-foco" x={x1 + 3} y={Y - 22} width={Math.max(4, x2 - x1 - 6)} height="44" rx="10" fill={on ? "rgba(79,201,224,.12)" : "rgba(255,255,255,.03)"} stroke={on ? T.sol : "#3A3F49"} strokeDasharray={on ? undefined : "4 4"} />
              {on && <line x1={x1 + (k === 0 ? 0 : 8)} x2={x2 - (k === cortes.length ? 0 : 8)} y1={Y} y2={Y} stroke={T.sol} strokeWidth="7" strokeLinecap="round" />}
              {debajo && <text x={(x1 + x2) / 2} y={Y + 44} textAnchor="middle" fill={debajo[k] === "+" ? T.sol : debajo[k] === "−" ? T.dos : "#B6BBC5"} style={{ font: `800 ${String(debajo[k]).length > 2 ? 13 : 17}px Geist Mono, monospace` }}>{debajo[k]}</text>}
            </g>
          );
        })}
        {cortes.map((c, k) => {
          const on = sel.puntos[k];
          return (
            <g key={"p" + k} className="dg-punto" role="button" tabIndex={deshabilitado ? -1 : 0} aria-pressed={on} data-punto={k} aria-label={`Punto ${num(c)}: ${on ? "incluido (lleno)" : "no incluido (hueco)"}`}
              onClick={() => !deshabilitado && onTocar({ tipo: "punto", k })} onKeyDown={(e) => { if (!deshabilitado && (e.key === "Enter" || e.key === " ")) { e.preventDefault(); onTocar({ tipo: "punto", k }); } }}>
              <circle cx={X(c)} cy={Y} r="20" fill="transparent" />
              <circle className="dg-foco" cx={X(c)} cy={Y} r="9" fill={on ? T.cte : "#151a26"} stroke={T.cte} strokeWidth="3" />
              <text x={X(c)} y={Y + 26} textAnchor="middle" fill={T.cte} style={{ font: "700 14px Geist Mono, monospace" }}>{num(c)}</text>
            </g>
          );
        })}
      </svg>
    </div>
  );
}
/** Lo elegido en la recta tocable, como conjunto (partes normalizadas). */
export function selAConjunto(cortes, sel) {
  const partes = [];
  const n = cortes.length;
  for (let k = 0; k <= n; k++) {
    if (!sel.tramos[k]) continue;
    partes.push({ a: k === 0 ? -Infinity : cortes[k - 1], b: k === n ? Infinity : cortes[k], ac: k > 0 && !!sel.puntos[k - 1], bc: k < n && !!sel.puntos[k] });
  }
  for (let k = 0; k < n; k++) if (sel.puntos[k] && !sel.tramos[k] && !sel.tramos[k + 1]) partes.push({ a: cortes[k], b: cortes[k], ac: true, bc: true });
  return leerConjunto(partes.map((p) => (p.a === p.b ? `[${p.a},${p.b}]` : `${p.ac ? "[" : "("}${p.a === -Infinity ? "-∞" : p.a},${p.b === Infinity ? "∞" : p.b}${p.bc ? "]" : ")"}`)).join("∪") || "∅")?.partes ?? [];
}
export const selVacia = (cortes) => ({ tramos: Array(cortes.length + 1).fill(false), puntos: Array(cortes.length).fill(false) });

/*
 * Tabla de signos. cortes: los ceros en orden. filas: [{ tex, signos: ["−","+",…] }]
 * (una por factor) y la última es el producto. valores[f][k] = lo que tocó el
 * estudiante ("+", "−" o undefined); editable: qué filas se tocan.
 */
export function TablaSignos({ cortes, filas, valores, editable = [], onTocar, malas = {}, deshabilitado = false }) {
  const cols = cortes.length + 1;
  const cabeza = Array.from({ length: cols }, (_, k) => (k === 0 ? `x<${numTex(cortes[0])}` : k === cortes.length ? `x>${numTex(cortes[k - 1])}` : `${numTex(cortes[k - 1])}<x<${numTex(cortes[k])}`));
  return (
    <table className="dg-signos" aria-label="Tabla de signos">
      <thead><tr><th scope="col">Factor</th>{cabeza.map((c, k) => <th key={k} scope="col" className="dg-cab"><Formula tex={c} /></th>)}</tr></thead>
      <tbody>
        {filas.map((f, i) => (
          <tr key={i} className={i === filas.length - 1 ? "dg-prod" : undefined}>
            <th scope="row"><Formula tex={f.tex} /></th>
            {Array.from({ length: cols }, (_, k) => {
              const v = editable.includes(i) ? valores?.[i]?.[k] : f.signos[k];
              const clave = `${i}-${k}`;
              return (
                <td key={k}>
                  {editable.includes(i) && !deshabilitado
                    ? <button type="button" data-signo={v === "−" ? "-" : v} data-mal={malas[clave] ? "1" : undefined} data-celda={clave} onClick={() => onTocar?.(i, k)} aria-label={`${f.tex}, columna ${k + 1}: ${v ?? "sin signo"}`}>{v ?? "?"}</button>
                    : <span className="dg-s" data-signo={v === "−" ? "-" : v}>{v ?? "?"}</span>}
                </td>
              );
            })}
          </tr>
        ))}
      </tbody>
    </table>
  );
}

/* ─── Escribir un conjunto (M1): intervalo, desigualdad o unión; revisor por conjunto ─── */
const TECLAS = [["(", "("], ["[", "["], [")", ")"], ["]", "]"], [",", ","], ["−", "-"], ["∞", "∞"], ["x", "x"], ["<", "<"], ["≤", "≤"], [">", ">"], ["≥", "≥"], ["∪", "∪"], ["⌫", null]];
const EXTRA = [["∅", "∅"], ["ℝ", "ℝ"]];
const NOMBRE = { "(": "Paréntesis que abre", "[": "Corchete que abre", ")": "Paréntesis que cierra", "]": "Corchete que cierra", ",": "Coma", "−": "Menos", "∞": "Infinito", "<": "Menor que", "≤": "Menor o igual", ">": "Mayor que", "≥": "Mayor o igual", "∪": "Unión", "⌫": "Borrar", "∅": "Conjunto vacío", "ℝ": "Todos los reales" };
const aTex = (s) => String(s).replace(/-/g, "−").replace(/∞/g, "\\infty ").replace(/∪|U/g, "\\cup ").replace(/≤|<=/g, "\\le ").replace(/≥|>=/g, "\\ge ").replace(/∅/g, "\\varnothing ").replace(/ℝ/g, "\\mathbb{R}").replace(/\[/g, "\\lbrack ").replace(/\]/g, "\\rbrack ");

/**
 * onResuelta({ ok, respuesta, partes, vio }) una sola vez (ok = al primer intento).
 * tipicos: [{ resp: "(-∞,5)", retro }] — errores típicos con su retro propia (≤15 palabras).
 * conTodo: muestra las teclas ∅ y ℝ.
 */
export function PreguntaConjunto({ pedida, tipicos = [], retroBien, onResuelta, onFallo, onIntento, etiqueta = "Tu conjunto", conTodo = false, variable = "x", soloIntervalo = false }) {
  const meta = pedidaDe(pedida);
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
  function fallar(t, partes) { setFallos((f) => f + 1); onFallo?.(); setRetro({ estado: "mal", texto: t }); onIntento?.(partes ?? null); }
  function comprobar() {
    if (hecha) return;
    if (!texto.trim()) { setRetro({ estado: "mal", texto: "Escribe un intervalo, como (−2, 5], o una desigualdad, como x < 3." }); return; }
    if (soloIntervalo && /[<>≤≥]/.test(texto)) { setRetro({ estado: "mal", texto: "Eso es la desigualdad. Escríbelo con paréntesis o corchetes: (a, b]." }); return; }
    if (esNumeroSuelto(texto)) { fallar("Eso es un solo número. La respuesta es un pedazo de recta: todos los que cumplen."); return; }
    const r = leer(texto);
    if (!r) { setRetro({ estado: "mal", texto: "No logro leerlo. Ejemplos: (−2, 5]   x ≥ 3   (−∞, 1) ∪ [4, ∞)" }); return; }
    if (r.aviso === "infinito-cerrado") { fallar("∞ no es un número que se alcance: junto a ∞ va siempre paréntesis.", r.partes); return; }
    if (mismoConjunto(r.partes, meta)) { setHecha(true); setRetro({ estado: "bien", texto: retroBien ?? "Correcto." }); onIntento?.(r.partes); onResuelta?.({ ok: fallos === 0, respuesta: texto, partes: r.partes, vio: false }); return; }
    for (const t of tipicos) { const p = leer(t.resp); if (p && mismoConjunto(r.partes, p.partes)) { fallar(t.retro, r.partes); return; } }
    fallar(diagnostico(r.partes, meta), r.partes);
  }
  function ver() {
    setHecha(true); setTexto(texIntervaloPlano(meta));
    setRetro({ estado: "bien", texto: `La respuesta: ${texIntervaloPlano(meta)}. ${retroBien ?? ""}`.trim() });
    onIntento?.(meta);
    onResuelta?.({ ok: false, respuesta: "vio la respuesta", partes: meta, vio: true });
  }
  const teclas = (conTodo ? [...TECLAS.slice(0, 13), ...EXTRA, TECLAS[13]] : TECLAS).map(([r, i]) => (r === "x" ? [variable, variable] : [r, i]));
  return (
    <div className="of-entrada">
      <input ref={ref} className="of-campo" value={texto} disabled={hecha} data-estado={retro?.estado} aria-label={etiqueta} data-entrada
        inputMode="text" autoComplete="off" autoCorrect="off" autoCapitalize="off" spellCheck={false} enterKeyHint="done" placeholder="(−2, 5]  o  x < 3"
        onChange={(e) => setTexto(e.target.value)} onKeyDown={(e) => { if (e.key === "Enter") comprobar(); }} />
      {!hecha && (
        <div className="of-teclas dg-teclas" role="group" aria-label="Teclas de intervalos" style={conTodo ? { gridTemplateColumns: "repeat(8, minmax(0,1fr))" } : undefined}>
          {teclas.map(([rot, ins]) => (
            <button key={rot} type="button" className="of-tecla" onPointerDown={(e) => e.preventDefault()} onClick={() => tecla(ins)} aria-label={NOMBRE[rot] ?? rot}>{rot}</button>
          ))}
        </div>
      )}
      <div className="of-previa" aria-hidden="true">{texto.trim() ? <Formula tex={aTex(texto)} /> : <span className="of-texto--2" style={{ fontSize: 14 }}>Aquí ves lo que escribes</span>}</div>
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
/** Texto plano legible de un conjunto: «(−∞, 3] ∪ (5, ∞)». */
export const texIntervaloPlano = (partes) => (!partes.length ? "∅" : partes.map((p) => `${p.ac ? "[" : "("}${num(p.a)}, ${num(p.b)}${p.bc ? "]" : ")"}`).join(" ∪ "));

/* Retro cuando no es un error típico previsto: dice QUÉ parte falla (≤15 palabras). */
function diagnostico(dada, meta) {
  if (dada.length === meta.length) {
    const mismosExtremos = dada.every((p, i) => p.a === meta[i].a && p.b === meta[i].b);
    if (mismosExtremos) return "Los extremos van bien; revisa cuál se incluye: corchete o paréntesis.";
    if (meta.length === 1 && dada.length === 1) {
      const m = meta[0], d = dada[0];
      if ((m.a === -Infinity) !== (d.a === -Infinity) && (m.b === Infinity) !== (d.b === Infinity)) return "Va hacia el lado contrario. ¿Se volteó el signo al final?";
    }
    return "Ese no es el conjunto. Prueba un número tuyo en la desigualdad original.";
  }
  if (dada.length < meta.length) return "Falta un pedazo: la solución tiene más de un tramo.";
  return "Sobra un pedazo: la solución tiene menos tramos.";
}

/*
 * Recta con dos marcas (lado izquierdo ● y lado derecho ■ de una desigualdad) que se
 * mueven con cada operación. espejo: dibuja el espejo en 0 (x ↦ −x refleja la recta,
 * plan §1: exacto). Las marcas viajan con transición CSS (Baseline).
 */
export function RectaEspejo({ izq, der, min = -12, max = 12, espejo = false, rotIzq = "izq.", rotDer = "der." }) {
  const W = 340, M = 18, Y = 58, H = 96;
  const X = (v) => M + ((Math.max(min, Math.min(max, v)) - min) / (max - min)) * (W - 2 * M);
  const ticks = []; for (let v = min; v <= max; v++) ticks.push(v);
  const marca = (v, forma, color, rot, arriba) => (
    <g style={{ transform: `translateX(${X(v)}px)`, transition: "transform 700ms cubic-bezier(.3,.9,.4,1)" }}>
      {forma === "c" ? <circle cx="0" cy={Y} r="9" fill={color} stroke="#0d1220" strokeWidth="2" /> : <rect x="-8.5" y={Y - 8.5} width="17" height="17" rx="2" fill={color} stroke="#0d1220" strokeWidth="2" />}
      <text x="0" y={arriba ? Y - 34 : Y - 18} textAnchor="middle" fill={color} style={{ font: "700 13px Geist Mono, monospace" }}>{rot}</text>
    </g>
  );
  return (
    <svg viewBox={`0 0 ${W} ${H}`} style={{ display: "block", width: "100%", height: "auto" }} role="img" aria-label={`Recta: lado izquierdo en ${num(izq)}, lado derecho en ${num(der)}${espejo ? ", con el espejo en 0" : ""}`}>
      {espejo && <g className="of-cae"><rect x={X(0) - 3} y="6" width="6" height={H - 18} rx="2" fill="#F592CF" opacity=".25" /><line x1={X(0)} x2={X(0)} y1="4" y2={H - 10} stroke="#F592CF" strokeWidth="2.5" strokeDasharray="5 4" /><text x={X(0) + 6} y="14" fill="#F592CF" style={{ font: "700 11px Geist Mono, monospace" }}>espejo</text></g>}
      <line x1={M - 8} x2={W - M + 8} y1={Y} y2={Y} stroke="#8E94A0" strokeWidth="1.6" />
      {ticks.map((v) => <line key={v} x1={X(v)} x2={X(v)} y1={Y - (v === 0 ? 7 : 3.5)} y2={Y + (v === 0 ? 7 : 3.5)} stroke="#8E94A0" strokeWidth={v === 0 ? 2 : 1} />)}
      {ticks.filter((v) => v % 4 === 0).map((v) => <text key={"r" + v} x={X(v)} y={Y + 22} textAnchor="middle" fill="#B6BBC5" style={{ font: "500 12px Geist Mono, monospace" }}>{num(v)}</text>)}
      {marca(izq, "c", T.sol, rotIzq, Math.abs(izq - der) < 2.5 && izq > der)}
      {marca(der, "r", T.dos, rotDer, Math.abs(izq - der) < 2.5 && der >= izq)}
    </svg>
  );
}

/* ─── El gato prueba un número en la desigualdad ORIGINAL (D3: comprobar sustituyendo) ─── */
import { evaluar } from "../../../../calculo-1/comun/revisar.js";
const OPS = { "<": (a, b) => a < b, "≤": (a, b) => a <= b, ">": (a, b) => a > b, "≥": (a, b) => a >= b };
const OPTEX = { "<": "<", "≤": "\\le", ">": ">", "≥": "\\ge" };
/** des = { izq: "3x-4", op: "≤", der: "11" } · ¿k la cumple? */
export function cumple(des, k, v = "x") { return OPS[des.op](evaluar(des.izq, { [v]: k }), evaluar(des.der, { [v]: k })); }
/** Un entero que esté en `dada` y no en `meta` (o al revés): el contraejemplo que muestra el gato. */
export function contraejemplo(dada, meta) {
  const esta = (partes, x) => partes.some((p) => (x > p.a || (x === p.a && p.ac)) && (x < p.b || (x === p.b && p.bc)));
  const orden = []; for (let i = 0; i <= 40; i++) { orden.push(i); if (i) orden.push(-i); }
  for (const x of orden) if (esta(dada, x) !== esta(meta, x)) return { x, enTuya: esta(dada, x) };
  return null;
}
export function PruebaGato({ des, k, v = "x", titulo, nota }) {
  const a = evaluar(des.izq, { [v]: k }), b = evaluar(des.der, { [v]: k }), ok = OPS[des.op](a, b);
  const t = (e) => e.replace(/\*/g, "\\cdot ").replace(new RegExp(`(\\d)${v}`, "g"), `$1\\cdot(${num(k)})`).replace(new RegExp(`(^|[^\\w])${v}`, "g"), `$1(${num(k)})`).replace(/−/g, "-");
  return (
    <div className="ea-comprueba of-cae" data-comprueba>
      <GatoProbador ok={ok} />
      <div>
        <p className="of-rotulo" style={{ marginBottom: 4 }}>{titulo ?? `El gato prueba con ${v} = ${num(k)}${nota ? `, que ${nota}` : ""}`}</p>
        <div style={{ fontSize: 17 }}><Formula tex={`${t(des.izq)} ${OPTEX[des.op]} ${t(des.der)}`} /></div>
        <p className="of-texto" style={{ fontSize: 15, marginTop: 2, color: ok ? T.bien : T.mal }}>{num(a)} {des.op} {num(b)}: {ok ? "sí cumple ✓" : "no cumple ✗"}</p>
      </div>
    </div>
  );
}
import { Gato as GatoBase } from "../../../proporciones/piezas/comun/delegacion.jsx";
function GatoProbador({ ok }) { return <GatoBase tamano={74} animo={ok ? "feliz" : "quieta"} />; }

/*
 * La libreta del pasante, versión conjuntos (h05, h09): tocar la PRIMERA línea mala (o
 * «No hay error»), escribir el conjunto bueno y ver en la recta la respuesta de la
 * libreta (violeta, arriba) contra la buena (cian). Matemática fuera del cuento: todo
 * entra por props. paginas: [{ id, titulo, tex, lineas (TeX), mala (índice o null),
 * libreta ("intervalo" o null si no es un conjunto), pedida, porLinea, bien, tipicos,
 * min, max, rot }] · orden: la primera fija, las del medio al azar, la última fija.
 */
import { Conejo as ConejoBase, CSS_EA as CSS_EA_B, CSS_OF as CSS_OF_B, CSS_PR as CSS_PR_B, Escena as EscenaB, Portada as PortadaB, Progreso as ProgresoB, barajar as barajarB, BotonSeguir as BotonSeguirB, useRonda as useRondaB } from "../../../proporciones/piezas/comun/delegacion.jsx";
import { CSS_LIB as CSS_LIB_B } from "../../../proporciones/piezas/comun/libreta.jsx";

const CSS_LC = `
.lc-enun { font-size: 22px; padding: 2px 0 8px; color: #121418; }
.h05-libreta .katex { color: #1c2a5c; }
.lc-ley { margin: 4px 0 0; display: flex; gap: 14px; font: 600 12.5px/1.2 "Geist Mono", monospace; color: #B6BBC5; padding: 0 6px; flex-wrap: wrap; }
.lc-ley i { display: inline-block; width: 22px; height: 6px; border-radius: 3px; margin-right: 6px; vertical-align: middle; }
`;
export function LibretaConjunto({ id, paginas, portada, papel, pistaNoError, conTodo = false, terminar, onFallo }) {
  const [empezado, setEmpezado] = useState(false);
  const [orden] = useState(() => [paginas[0], ...barajarB(paginas.slice(1, -1)), paginas[paginas.length - 1]]);
  const ronda = useRondaB(orden.length, terminar);
  const [hallada, setHallada] = useState(false);
  const [marcas, setMarcas] = useState({});
  const [fallos, setFallos] = useState(0);
  const [retro, setRetro] = useState(null);
  const css = CSS_OF_B + CSS_EA_B + CSS_PR_B + CSS_DG + CSS_LIB_B + CSS_LC;
  if (!empezado) {
    return (
      <PortadaB id={id} css={CSS_EA_B + CSS_PR_B + CSS_DG + CSS_LIB_B + CSS_LC} onEmpezar={() => setEmpezado(true)}
        escena={<EscenaB izq={{ id: portada.objetos[0], alto: 84 }} mascota={<ConejoBase tamano={160} style={{ flex: "none", margin: "0 -4px" }} />} der={{ id: portada.objetos[1], alto: 88 }} alto={210} />}
        papel={papel} contexto={portada.contexto} reto={portada.reto} />
    );
  }
  const pg = orden[ronda.paso];
  const escribir = hallada && pg.mala !== null && !ronda.resuelto;
  function tocar(k) {
    if (hallada || ronda.resuelto) return;
    if (k === pg.mala) { setMarcas((m) => ({ ...m, [k]: "mala" })); setHallada(true); setRetro({ estado: "bien", texto: pg.porLinea[k] }); return; }
    if (k === "no-error") {
      if (pg.mala === null) { setMarcas(Object.fromEntries(pg.lineas.map((_, i) => [i, "bien"]))); setHallada(true); setRetro({ estado: "bien", texto: pg.bien ?? "Correcto: esta página no tiene error." }); ronda.anotar(pg.id, fallos === 0, "no hay error"); return; }
      setFallos((f) => f + 1); onFallo?.({ item: pg.id }); setRetro({ estado: "mal", texto: pistaNoError }); return;
    }
    setFallos((f) => f + 1); onFallo?.({ item: pg.id });
    setMarcas((m) => ({ ...m, [k]: "bien" }));
    setRetro({ estado: "mal", texto: pg.porLinea[k] });
  }
  function seguir() { setHallada(false); setMarcas({}); setFallos(0); setRetro(null); ronda.seguir(); }
  const lib = pg.libreta ? leer(pg.libreta)?.partes : null;
  return (
    <div className="of" data-pieza={id}>
      <style>{css}</style>
      <ProgresoB total={orden.length} resultados={ronda.resultados} />
      <EscenaB mascota={<ConejoBase tamano={110} animo={hallada && pg.mala !== null ? "triste" : "tranquila"} style={{ flex: "none" }} />} der={{ id: pg.objeto ?? "libreta-anillada", alto: 60, abajo: 24 }} alto={132} style={{ justifyContent: "flex-start" }}>
        <div style={{ paddingBottom: 30, minWidth: 0, flex: 1 }}>
          <p className="of-rotulo">Página {ronda.paso + 1} · {pg.titulo}</p>
          <p className="of-texto" style={{ fontSize: 14.5, marginTop: 4 }}>La libreta del pasante.</p>
        </div>
      </EscenaB>
      <div className="h05-libreta of-cae" key={pg.id} data-escena>
        <div className="lc-enun"><Formula tex={pg.tex} /></div>
        {pg.lineas.map((l, k) => (
          <button key={k} type="button" className="h05-linea" data-linea={k} data-marca={marcas[k]} disabled={hallada || ronda.resuelto} onClick={() => tocar(k)} aria-label={`Línea ${k + 1}`}><Formula tex={l} /></button>
        ))}
      </div>
      {!hallada && <h2 className="of-consigna">Toca la primera línea con error.</h2>}
      <RetroOF estado={retro?.estado}>{retro?.texto}</RetroOF>
      {escribir && (
        <>
          <h2 className="of-consigna">¿Cuál es el conjunto solución correcto?</h2>
          <PreguntaConjunto key={"q" + pg.id} pedida={pg.pedida} tipicos={pg.tipicos} conTodo={conTodo} etiqueta="El conjunto correcto" retroBien={pg.bien}
            onResuelta={({ ok, respuesta }) => ronda.anotar(pg.id, ok && fallos === 0, respuesta)} onFallo={() => onFallo?.({ item: pg.id })} />
        </>
      )}
      {ronda.resuelto && (
        <div className="dg-pizarra of-cae" data-comprueba style={{ display: "grid", gap: 2 }}>
          {pg.mala !== null && (
            <>
              <p className="lc-ley"><span><i style={{ background: T.dos }} />Libreta: {lib ? <Formula tex={texIntervalo(lib)} /> : (pg.libretaTexto ?? "no es un conjunto")}</span></p>
              {lib && <RectaConjunto min={pg.min} max={pg.max} rotulos={pg.rot} partes={lib.map((q) => ({ ...q, color: "s" }))} />}
            </>
          )}
          <p className="lc-ley"><span><i style={{ background: T.sol }} />{pg.mala !== null ? "Buena" : "La de la libreta, que está bien"}: <Formula tex={texIntervalo(leer(pg.pedida).partes)} /></span></p>
          <RectaConjunto min={pg.min} max={pg.max} rotulos={pg.rot} partes={leer(pg.pedida).partes} />
        </div>
      )}
      {!hallada && !ronda.resuelto && (
        <BarraAccion><button type="button" className="of-boton" onClick={() => tocar("no-error")} data-no-error>No hay error en esta página</button></BarraAccion>
      )}
      <BotonSeguirB ronda={{ ...ronda, seguir }} />
    </div>
  );
}
