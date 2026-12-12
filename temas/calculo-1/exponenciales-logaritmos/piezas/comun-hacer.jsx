/*
 * CÁLCULO 1 · EXPONENCIALES Y LOGARITMOS · lo común de los Hacer de Gen (T5).
 *
 * Hilo (plan §1 y los Aprender L1–L9 de Noether): POBLACIÓN Y DIFUSIÓN. Una noticia falsa
 * sobre la candidata se comparte el doble cada hora; el padrón electoral crece un porcentaje
 * fijo cada año. El estudiante sigue siendo el ANALISTA DE DATOS DE LA CAMPAÑA (T3 y T4).
 * Teo (zorro) trae los encargos; el conejo es el pasante que hace cuentas y se equivoca; el
 * gato comprueba con un número. Cifras de ejemplo, y se dice.
 *
 * Lo común NO se copia (paquete-de-tema.md, «Matemáticas reutilizables»): personajes, escena,
 * ronda, campos, botones, plano, pizarra, cajones y máquina vienen de T3 (`../../funciones/
 * piezas/comun-hacer.jsx`, que reexporta Precálculo T9 y T7). El evaluador (con ^, ln, log, e)
 * es el de Cálculo 1 (`../../comun/revisar.js`). Aquí solo vive lo NUEVO, sin cuento dentro
 * (el contexto entra por props), reutilizable por T6 interés compuesto:
 *   mismaFuncion(texto, g)   ¿lo escrito es la misma función que g? (rejilla de x; también
 *                            compara dónde existe).
 *   <PreguntaFuncion>        campo + teclas + revisor por función (M1), con típicos que son
 *                            funciones (E-L1: 1/f).
 *   <PreguntaAprox>          un número con redondeo pedido (tolerancia), con típicos por valor
 *                            (E-L4: 5/e en vez de ln 5).
 *   <Traductor>              las dos formas, aʸ = x y log_a x = y, con tres casillas que se
 *                            llenan tocando fichas (base, número, exponente).
 *   <Renglones>              la libreta del pasante: renglones que se tocan para señalar el malo.
 * Colores (plan-curso): base violeta, exponente cian (como la entrada), resultado ámbar; error
 * coral. Nunca solo color: cada casilla lleva su nombre debajo.
 */
import { useRef, useState } from "react";
import Formula from "../../../../src/mate/Formula.jsx";
import { evaluar } from "../../comun/revisar.js";
import { Acciones, Campo, RetroOF } from "../../funciones/piezas/comun-hacer.jsx";

export * from "../../funciones/piezas/comun-hacer.jsx";

export const C = { base: "#B9A4FF", exp: "#4FC9E0", res: "#F2C14E", bien: "#4FC2B2", mal: "#F28B6A", op: "#F592CF" };
/* número a texto con coma decimal y menos tipográfico */
export const d = (n, k = 2) => (Number.isInteger(n) ? String(n) : String(Math.round(n * 10 ** k) / 10 ** k).replace(".", ",")).replace("-", "−");

/* ─── Funciones escritas ─── */
const XS = Array.from({ length: 97 }, (_, k) => -12.07 + k * 0.25);
export function igualesFn(a, b) {
  let validas = 0;
  for (const x of XS) {
    const ya = a(x); const yb = b(x);
    const fa = Number.isFinite(ya); const fb = Number.isFinite(yb);
    if (!fa && !fb) continue;
    if (fa !== fb) return false;
    if (Math.abs(ya - yb) > 1e-6 * (1 + Math.abs(ya))) return false;
    validas++;
  }
  return validas >= 5;
}
const normal = (s) => String(s ?? "").replace(/[−–—]/g, "-").replace(/·|×/g, "*").replace(/÷/g, "/").replace(/,/g, ".");
export function leerFuncion(texto) {
  const lados = normal(texto).split("=");
  const der = lados[lados.length - 1].trim();
  if (!der) return null;
  const ok = [4.37, -4.37, 0.37, 7.1].some((x) => Number.isFinite(evaluar(der, { x })));
  return ok ? (x) => evaluar(der, { x }) : null;
}
export const mismaFuncion = (texto, g) => { const h = leerFuncion(texto); return !!h && igualesFn(h, g); };
export function texFuncion(s) {
  return normal(s).replace(/\s+/g, "").replace(/\*/g, "\\cdot ").replace(/\(([^()]+)\)\/(\d+)/g, "\\tfrac{$1}{$2}").replace(/-/g, "−");
}

const TECLAS_FN = [["x", "x"], ["+", "+"], ["−", "-", "Menos"], ["·", "*", "Por"], ["/", "/", "Dividido"], ["(", "(", "Abre paréntesis"], [")", ")", "Cierra paréntesis"], ["⌫", null, "Borrar"]];

/**
 * Escribir una función (M1). g: la pedida, como función de x. tipicos: [{ g, retro }].
 * onResuelta({ ok, respuesta, vio }) una sola vez (ok = al primer intento).
 */
export function PreguntaFuncion({ g, mostrar, tipicos = [], retroBien, onResuelta, onFallo, etiqueta = "Tu fórmula", prefijo = "f⁻¹(x) =", teclas = TECLAS_FN,
  variable = "x", retroOtro = "Esa no deshace a f. Prueba: mete f(1) y debe salir 1.", placeholder = "(x − 5)/2", antes = null, aTex = null }) {
  /* aTex: cómo se dibuja lo escrito (T9 lo usa para e^(…), √(…), sen); por defecto texFuncion. */
  /* variable: otra letra (t) se lee como x; ² y ³ se leen como ^2 y ^3 (T8 derivada). */
  const aX = (s) => (variable === "x" ? s : String(s).split(variable).join("x")).replace(/²/g, "^2").replace(/³/g, "^3");
  const [texto, setTexto] = useState("");
  const [fallos, setFallos] = useState(0);
  const [retro, setRetro] = useState(null);
  const [hecha, setHecha] = useState(false);
  const ref = useRef(null);
  function comprobar() {
    if (hecha) return;
    if (!texto.trim()) { setRetro({ estado: "mal", texto: `Escribe la fórmula con ${variable}.` }); return; }
    const previa = antes?.(texto); /* antes(texto): retro propia antes de leer (p. ej. «quedó una h») */
    if (previa) { setFallos((f) => f + 1); onFallo?.(); setRetro({ estado: "mal", texto: previa }); return; }
    const h = leerFuncion(aX(texto));
    if (!h) { setRetro({ estado: "mal", texto: "No la puedo leer. Revisa los paréntesis." }); return; }
    if (igualesFn(h, g)) { setHecha(true); setRetro({ estado: "bien", texto: retroBien }); onResuelta?.({ ok: fallos === 0, respuesta: texto, vio: false }); return; }
    setFallos((f) => f + 1); onFallo?.();
    const t = tipicos.find((tp) => igualesFn(h, tp.g));
    setRetro({ estado: "mal", texto: t?.retro ?? retroOtro });
  }
  function ver() {
    setHecha(true); setTexto(mostrar);
    setRetro({ estado: "bien", texto: `La respuesta: ${mostrar}. ${retroBien}` });
    onResuelta?.({ ok: false, respuesta: "vio la respuesta", vio: true });
  }
  return (
    <div className="of-entrada">
      <div style={{ display: "flex", gap: 8, alignItems: "center" }}>
        <span className="eo-prefijo">{prefijo}</span>
        <div style={{ flex: 1, minWidth: 0 }}>
          <Campo texto={texto} setTexto={setTexto} hecha={hecha} retro={retro} etiqueta={etiqueta} placeholder={placeholder} teclas={[]} onEnter={comprobar} refCampo={ref} />
        </div>
      </div>
      {!hecha && <TeclasSueltas teclas={teclas} texto={texto} setTexto={setTexto} refCampo={ref} />}
      {texto.trim() && <div className="of-previa" aria-hidden="true"><Formula tex={(aTex ?? texFuncion)(texto.replace(/²/g, "^2").replace(/³/g, "^3"))} /></div>}
      <RetroOF estado={retro?.estado}>{retro?.texto}</RetroOF>
      <Acciones hecha={hecha} fallos={fallos} comprobar={comprobar} ver={ver} />
    </div>
  );
}

function TeclasSueltas({ teclas, texto, setTexto, refCampo }) {
  function tecla(ins) {
    const el = refCampo.current; if (!el) return;
    const a = el.selectionStart ?? texto.length, b = el.selectionEnd ?? texto.length;
    let nuevo, cur;
    if (ins === null) { if (a === b && a === 0) return; const desde = a === b ? a - 1 : a; nuevo = texto.slice(0, desde) + texto.slice(b); cur = desde; }
    else { nuevo = texto.slice(0, a) + ins + texto.slice(b); cur = a + ins.length; }
    setTexto(nuevo);
    requestAnimationFrame(() => { el.focus({ preventScroll: true }); el.setSelectionRange(cur, cur); });
  }
  return (
    <div className="of-teclas fl-teclas" role="group" aria-label="Teclas" style={{ gridTemplateColumns: `repeat(${Math.ceil(teclas.length / (teclas.length > 7 ? 2 : 1))}, minmax(0,1fr))` }}>
      {teclas.map(([rot, ins, nombre]) => (
        <button key={rot} type="button" className="of-tecla" onPointerDown={(e) => e.preventDefault()} onClick={() => tecla(ins)} aria-label={nombre ?? rot}>{rot}</button>
      ))}
    </div>
  );
}

/* ─── Un número con redondeo pedido ─── */
export function leerDecimal(s) {
  const t = normal(s).replace(/\s+/g, "").replace(/^\+/, "");
  if (!/^-?\d+(\.\d+)?$/.test(t) && !/^-?\.\d+$/.test(t)) return NaN;
  return Number(t);
}
const TECLAS_NUM = [["0", "0"], ["1", "1"], ["2", "2"], ["3", "3"], ["4", "4"], ["5", "5"], ["6", "6"], ["7", "7"], ["8", "8"], ["9", "9"], [",", ",", "Coma decimal"], ["−", "-", "Menos"], ["⌫", null, "Borrar"]];
/**
 * pedida: el valor exacto; tol: cuánto se acepta (p. ej. 0,06 para «redondea a una cifra decimal»).
 * tipicos: [{ valor, tol?, retro }] — si lo escrito cae cerca de un típico, su retro propia.
 */
export function PreguntaAprox({ pedida, tol = 0.06, mostrar, tipicos = [], retroBien, onResuelta, onFallo, etiqueta = "Tu respuesta", prefijo = null, sufijo = null, conTeclas = false,
  retroOtro = "Ese no es. Aísla la exponencial y aplica ln a los dos lados." }) {
  const [texto, setTexto] = useState("");
  const [fallos, setFallos] = useState(0);
  const [retro, setRetro] = useState(null);
  const [hecha, setHecha] = useState(false);
  const ref = useRef(null);
  function comprobar() {
    if (hecha) return;
    if (!texto.trim()) { setRetro({ estado: "mal", texto: "Escribe un número." }); return; }
    const n = leerDecimal(texto);
    if (!Number.isFinite(n)) { setRetro({ estado: "mal", texto: "Escribe solo el número, con coma decimal." }); return; }
    if (Math.abs(n - pedida) <= tol) { setHecha(true); setRetro({ estado: "bien", texto: retroBien }); onResuelta?.({ ok: fallos === 0, respuesta: texto, vio: false }); return; }
    setFallos((f) => f + 1); onFallo?.();
    const t = tipicos.find((tp) => Math.abs(n - tp.valor) <= (tp.tol ?? tol));
    setRetro({ estado: "mal", texto: t?.retro ?? retroOtro });
  }
  function ver() {
    setHecha(true); setTexto(mostrar);
    setRetro({ estado: "bien", texto: `La respuesta: ${mostrar}. ${retroBien}` });
    onResuelta?.({ ok: false, respuesta: "vio la respuesta", vio: true });
  }
  return (
    <div className="of-entrada">
      <div style={{ display: "flex", gap: 8, alignItems: "center" }}>
        {prefijo && <span className="eo-prefijo">{prefijo}</span>}
        <input ref={ref} className="of-campo" value={texto} disabled={hecha} data-estado={retro?.estado} aria-label={etiqueta} data-entrada
          inputMode="decimal" autoComplete="off" autoCorrect="off" spellCheck={false} enterKeyHint="done" style={{ flex: 1, minWidth: 0 }}
          onChange={(e) => setTexto(e.target.value)} onKeyDown={(e) => { if (e.key === "Enter") comprobar(); }} />
        {sufijo && <span className="eo-prefijo">{sufijo}</span>}
      </div>
      {!hecha && conTeclas && <TeclasSueltas teclas={TECLAS_NUM} texto={texto} setTexto={setTexto} refCampo={ref} />}
      <RetroOF estado={retro?.estado}>{retro?.texto}</RetroOF>
      <Acciones hecha={hecha} fallos={fallos} comprobar={comprobar} ver={ver} />
    </div>
  );
}

/* ─── El traductor: aʸ = x  ⟷  log_a x = y ─── */
/* sobre papel crema: los mismos papeles, en tono oscuro (contraste AA) */
export const CP = { base: "#5b3fc4", num: "#9a6b00", exp: "#0b7d93" };
export const ROL_CASILLA = { base: "base", num: "número", exp: "exponente" };
const texVal = (v) => (v == null ? "\\square" : String(v).replace(/^1\/(\d+)$/, "\\tfrac{1}{$1}").replace("-", "−"));
/* forma: "exp" (aʸ = x) o "log" (log_a x = y). vals: { base, num, exp } (null = casilla vacía). */
export function FormaTex({ forma, vals, activa = null, nat = false, diez = false }) {
  const col = (k, t) => (activa === k ? `\\boxed{\\color{${CP[k]}}{${t}}}` : `\\color{${CP[k]}}{${t}}`);
  const b = col("base", texVal(vals.base)); const n = col("num", texVal(vals.num)); const e = col("exp", texVal(vals.exp));
  if (forma === "exp") return <Formula tex={`${nat && vals.base != null ? col("base", "e") : b}^{${e}} = ${n}`} />;
  const pre = nat && vals.base != null ? "\\ln" : diez && vals.base != null ? "\\log" : `\\log_{${b}}`;
  return <Formula tex={`${pre} ${n} = ${e}`} />;
}

/* ─── La libreta del pasante: renglones tocables ─── */
export function Renglones({ renglones, marcas = {}, onTocar, deshabilitado = false, rotulo = "Libreta del pasante" }) {
  return (
    <div className="eo-libreta" role="group" aria-label={`${rotulo}: toca el renglón con el error`}>
      <p className="of-rotulo eo-libreta-rot">{rotulo}</p>
      {renglones.map((r, k) => (
        <button key={k} type="button" className="eo-renglon" data-linea={k} data-marca={marcas[k]} disabled={deshabilitado} onClick={() => onTocar(k)}
          aria-label={`Renglón ${k + 1}: ${r.dice}`}>
          <span className="eo-num" aria-hidden="true">{k + 1}</span>
          <Formula tex={r.tex} />
          {marcas[k] && <span className="eo-sello" aria-hidden="true">{marcas[k] === "mal" ? "✗" : "✓"}</span>}
        </button>
      ))}
    </div>
  );
}

export const CSS_EO = `
.eo-prefijo { flex: none; font: 700 19px/1 "Geist Mono", monospace; color: #B9A4FF; }
.eo-dato { display: grid; grid-template-columns: auto 1fr; gap: 10px; align-items: center; padding: 9px 12px; border-radius: 14px;
  background: linear-gradient(180deg, #1c2333, #161b27); border: 1.5px solid #34507a; }
.eo-dato p { margin: 0; }
.eo-frase { font-size: 15.5px; line-height: 1.4; color: #F4F5F7; }
.eo-formula { text-align: center; font-size: 21px; padding: 6px 4px; border-radius: 12px; background: #F6F1E7; color: #1c2a5c; box-shadow: 0 6px 14px rgba(0,0,0,.35); }
.eo-formula small { display: block; font: 600 12.5px/1.3 "Geist Mono", monospace; color: #565C66; margin-top: 2px; }
.eo-libreta { position: relative; display: grid; gap: 0; padding: 10px 10px 12px 34px; border-radius: 12px; color: #1c2a5c;
  background: repeating-linear-gradient(180deg, #FBF7EE 0 47px, #c9d6ee 47px 48px); box-shadow: 0 10px 22px rgba(0,0,0,.45); }
.eo-libreta::before { content: ""; position: absolute; left: 24px; top: 0; bottom: 0; width: 2px; background: #F28B6A88; }
.eo-libreta-rot { color: #565C66 !important; margin: 0 0 4px !important; }
.eo-renglon { display: flex; align-items: center; gap: 8px; min-height: 48px; padding: 4px 6px; border: 0; border-radius: 8px; background: transparent;
  color: #1c2a5c; font-size: 18px; text-align: left; cursor: pointer; touch-action: manipulation; overflow-x: auto; }
.eo-renglon:focus-visible { outline: 3px solid #F2C14E; outline-offset: 1px; }
.eo-renglon[data-marca="mal"] { background: repeating-linear-gradient(135deg, #ffd9cc 0 6px, #ffe9e1 6px 12px); box-shadow: inset 0 0 0 2px #c2502c; }
.eo-renglon[data-marca="bien"] { background: #d8f1ec; box-shadow: inset 0 0 0 2px #2f8f80; }
.eo-renglon:disabled { cursor: default; }
.eo-num { flex: none; width: 22px; margin-left: -30px; font: 700 13px/1 "Geist Mono", monospace; color: #8a8170; text-align: right; }
.eo-sello { margin-left: auto; flex: none; font: 800 20px/1 Geist, sans-serif; }
.eo-renglon[data-marca="mal"] .eo-sello { color: #c2502c; } .eo-renglon[data-marca="bien"] .eo-sello { color: #2f8f80; }
.eo-gato { display: grid; grid-template-columns: auto 1fr; gap: 10px; align-items: center; padding: 8px 12px; border-radius: 14px; background: #1b2230; border: 1.5px dashed #4FC2B2; }
.eo-gato p { margin: 0; }
.eo-fichas { display: grid; grid-template-columns: repeat(auto-fit, minmax(62px, 1fr)); gap: 8px; }
.eo-ficha { min-height: 52px; border-radius: 12px; border: 2px solid #3A3F49; background: linear-gradient(180deg, #2a2f3a, #1d2129); color: #F4F5F7;
  font: 800 20px/1 "Geist Mono", monospace; cursor: pointer; touch-action: manipulation; }
.eo-ficha[data-usada="1"] { opacity: .35; }
.eo-ficha:focus-visible { outline: 3px solid #F2C14E; outline-offset: 2px; }
.eo-traductor { display: grid; gap: 6px; padding: 12px 10px; border-radius: 16px; background: #F6F1E7; color: #1c2a5c; box-shadow: 0 10px 22px rgba(0,0,0,.45); text-align: center; }
.eo-traductor .eo-forma { font-size: 27px; min-height: 52px; display: grid; place-items: center; }
.eo-traductor .eo-flecha { font: 700 13px/1.2 "Geist Mono", monospace; color: #8a8170; letter-spacing: .06em; text-transform: uppercase; }
.eo-casillas { display: flex; gap: 6px; justify-content: center; flex-wrap: wrap; }
.eo-casilla { display: grid; justify-items: center; gap: 2px; min-width: 70px; padding: 5px 8px; border-radius: 10px; border: 2px dashed #8a8170; background: #fffdf7; color: #1c2a5c;
  font: 800 20px/1.1 "Geist Mono", monospace; cursor: pointer; }
.eo-casilla small { font: 600 11px/1.2 Geist, sans-serif; letter-spacing: .05em; text-transform: uppercase; color: #565C66; }
.eo-casilla[data-activa="1"] { border-style: solid; border-color: #6F86FF; box-shadow: 0 0 0 3px #6F86FF44; }
.eo-casilla[data-marca="mal"] { border: 2.5px solid #c2502c; background: #ffe9e1; }
.eo-casilla[data-marca="bien"] { border: 2.5px solid #2f8f80; background: #d8f1ec; }
.eo-casilla:focus-visible { outline: 3px solid #F2C14E; outline-offset: 2px; }
@keyframes eo-sube { from { transform: translateY(14px) scale(.6); opacity: 0; } to { transform: none; opacity: 1; } }
.eo-sube { animation: eo-sube 420ms cubic-bezier(.3,.9,.4,1) both; }
@media (prefers-reduced-motion: reduce) { .eo-sube { animation: none; } }
`;
