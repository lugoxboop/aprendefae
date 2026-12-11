/*
 * FUNCIONES, RECTA Y SISTEMAS 2 × 2 · lo común de los Hacer de Gen (Precálculo T9).
 *
 * Hilo de historia (plan.md §1): la MISMA delegación de T7 y T8, ahora con dinero que
 * cambia con la cantidad (imprenta de las memorias, cambio de pesos a dólares, dos
 * proveedores de transporte). El estudiante sigue siendo el COORDINADOR DE LOGÍSTICA.
 * Teo (zorro) trae los problemas; el conejo pasante se equivoca en su libreta; el gato
 * comprueba con un número. Cifras inventadas, y se dice.
 *
 * Lo común NO se copia (paquete-de-tema.md, «Matemáticas reutilizables»):
 *   - personajes, escena, ronda, botones, campo de número y de conjunto: del común de
 *     T6–T8 (`../../../desigualdades/piezas/comun/intervalos.jsx`).
 *   - el plano cartesiano en SVG y el revisor de rectas (acepta punto-pendiente,
 *     pendiente-intersección y general): del común de Cálculo 1
 *     (`temas/calculo-1/comun/graficos.jsx` y `revisar.js`), que ya los resolvió.
 * Lo NUEVO de este tema vive aquí, sin cuento dentro (el contexto entra por props):
 *   <Pizarra>        el plano de Cálculo 1 sobre la pizarra oscura del tema.
 *   <Sumadora>       la máquina de entrada y salida, montada sobre la sumadora ilustrada
 *                    (paso 6): entra x (cian), sale f(x) impresa (violeta); se traba si
 *                    una entrada pide dos salidas.
 *   <PreguntaRecta>  campo + teclas de ecuación + revisor por recta (M1), con errores típicos
 *                    por pendiente y corte (−m, 1/m, b cambiado, vertical).
 *   <PreguntaPar>    campo para el par (x, y) de un sistema; detecta «solo x» (E-L12) y el
 *                    par al revés.
 * Colores (plan §6): entrada x y avance cian; salida y y subida violeta; pendiente m rosa;
 * intersección b y constantes ámbar. En los sistemas, recta 1 cian, recta 2 violeta (a
 * guiones: nunca solo color), punto de corte ámbar.
 */
import { useRef, useState } from "react";
import BarraAccion from "../../../../../src/materias/BarraAccion.jsx";
import Formula from "../../../../../src/mate/Formula.jsx";
import { Plano } from "../../../../calculo-1/comun/graficos.jsx";
import { evaluar, leerNumero, mismaRecta } from "../../../../calculo-1/comun/revisar.js";
import { Ilustrado, RetroOF } from "../../../desigualdades/piezas/comun/intervalos.jsx";

export { BotonSeguir, COLOR, CSS_DG, CSS_EA, CSS_LIB, CSS_OF, CSS_PR, Conejo, Elige, Escena, Gato, Hoja, Ilustrado, Portada, PreguntaConjunto, PreguntaNumero, Progreso, RectaConjunto, RetroOF, T, Teo, barajar, num, texIntervalo, useRonda } from "../../../desigualdades/piezas/comun/intervalos.jsx";
export { PreguntaExpresion } from "../../../ecuaciones/piezas/comun/presupuesto.jsx";
export { Plano, evaluar, mismaRecta };

export const CSS_FL = `
.fl-pizarra { padding: 8px 6px 4px; border-radius: 14px; background: #151a26; border: 1px solid #3A3F49; position: relative; }
.fl-pizarra .c1-svg { display: block; width: 100%; height: auto; touch-action: none; }
.fl-pizarra .c1-svg text { font-family: "Geist Mono", ui-monospace, monospace; }
.fl-ley { margin: 4px 6px 2px; display: flex; gap: 12px; flex-wrap: wrap; font: 600 12.5px/1.3 "Geist Mono", monospace; color: #B6BBC5; }
.fl-ley i { display: inline-block; width: 22px; height: 0; border-top: 4px solid; margin-right: 6px; vertical-align: middle; }
.fl-ley i[data-guion="1"] { border-top-style: dashed; }
.fl-maquina { position: relative; display: grid; grid-template-columns: 1fr auto 1fr; align-items: center; gap: 4px; min-height: 170px; padding: 6px 4px; }
.fl-maquina img { justify-self: center; filter: drop-shadow(0 8px 14px rgba(0,0,0,.45)); }
.fl-maquina[data-fase="trabada"] img { animation: fl-tiembla 120ms linear 6; }
@keyframes fl-tiembla { 0%,100% { transform: translateX(0); } 25% { transform: translateX(-4px) rotate(-1deg); } 75% { transform: translateX(4px) rotate(1deg); } }
.fl-bola { justify-self: center; display: grid; place-items: center; min-width: 54px; height: 54px; padding: 0 8px; border-radius: 27px; font: 800 18px/1 "Geist Mono", monospace; color: #0d1220; transition: transform 520ms cubic-bezier(.3,.9,.4,1), opacity 400ms; }
.fl-bola--x { background: #4FC9E0; }
.fl-bola--y { background: #B9A4FF; border-radius: 6px 6px 14px 14px; box-shadow: 0 0 0 3px #F6F1E7 inset; }
.fl-bola--y[data-mal="1"] { background: repeating-linear-gradient(135deg, #F28B6A 0 6px, #f6b29d 6px 12px); }
.fl-maquina[data-fase="dentro"] .fl-bola--x { transform: translateX(46px) scale(.5); opacity: 0; }
.fl-maquina[data-fase="quieta"] .fl-salidas, .fl-maquina[data-fase="dentro"] .fl-salidas { opacity: 0; transform: translateX(-40px); }
.fl-salidas { display: grid; gap: 6px; justify-items: center; transition: transform 520ms cubic-bezier(.3,.9,.4,1) 200ms, opacity 400ms 200ms; }
.fl-rot { font: 600 11.5px/1.2 "Geist Mono", monospace; letter-spacing: .06em; text-transform: uppercase; text-align: center; }
.fl-regla { position: absolute; left: 50%; top: 4px; transform: translateX(-50%); padding: 3px 10px; border-radius: 8px; background: #F6F1E7; color: #1c2a5c; font-size: 17px; white-space: nowrap; box-shadow: 0 3px 8px rgba(0,0,0,.35); }
.fl-teclas { display: grid; gap: 5px; }
.fl-teclas .of-tecla { font-size: 18px; min-height: 44px; }
.fl-chip { display: inline-flex; align-items: center; gap: 4px; padding: 2px 8px; border-radius: 8px; font: 700 14px/1.3 "Geist Mono", monospace; }
@media (prefers-reduced-motion: reduce) { .fl-bola, .fl-salidas { transition: none; } .fl-maquina[data-fase="trabada"] img { animation: none; } }
`;

/* ─── El plano sobre la pizarra del tema (lo exacto se dibuja a mano: paso 6) ─── */
export function Pizarra({ leyenda = null, children = null, ...plano }) {
  return (
    <div className="fl-pizarra" data-pizarra>
      <div className="c1 dg-lienzo"><Plano {...plano} /></div>
      {leyenda && (
        <p className="fl-ley">
          {leyenda.map((l) => <span key={l.texto}><i style={{ borderColor: l.color }} data-guion={l.guion ? "1" : undefined} />{l.texto}</span>)}
        </p>
      )}
      {children}
    </div>
  );
}

/*
 * <Sumadora regla="2x+1" entrada={3} salidas={[7]} fase="quieta|dentro|fuera|trabada" />
 * La máquina de entrada y salida (plan L1): una entrada da UNA salida; si la tabla obliga
 * a sacar dos, la máquina se traba (las dos salidas salen rayadas en coral).
 */
export function Sumadora({ regla = null, nombre = "f", variable = "x", entrada, salidas = [], fase = "quieta", alto = 120 }) {
  const fmt = (v) => (typeof v === "number" ? String(v).replace(".", ",").replace("-", "−") : String(v ?? ""));
  return (
    <div className="fl-maquina" data-fase={fase} role="img"
      aria-label={`Máquina ${nombre}: entra ${fmt(entrada)}${fase === "fuera" ? `, sale ${salidas.map(fmt).join(" y ")}` : fase === "trabada" ? `, pide dos salidas (${salidas.map(fmt).join(" y ")}) y se traba` : ""}`}>
      {regla && <span className="fl-regla"><Formula tex={regla} /></span>}
      <div style={{ display: "grid", gap: 4, justifyItems: "center", paddingTop: 30 }}>
        <span className="fl-rot" style={{ color: "#4FC9E0" }}>entrada {variable}</span>
        <span className="fl-bola fl-bola--x">{fmt(entrada)}</span>
      </div>
      <Ilustrado id="sumadora" alto={alto} style={{ marginTop: 26 }} />
      <div style={{ display: "grid", gap: 4, justifyItems: "center", paddingTop: 30 }}>
        <span className="fl-rot" style={{ color: "#B9A4FF" }}>salida {nombre}({variable})</span>
        <div className="fl-salidas">
          {salidas.map((s, k) => <span key={k} className="fl-bola fl-bola--y" data-mal={fase === "trabada" ? "1" : undefined}>{fmt(s)}</span>)}
        </div>
      </div>
    </div>
  );
}

/* ─── Campo con teclas (lo comparten la recta y el par) ─── */
export function Campo({ texto, setTexto, hecha, retro, etiqueta, placeholder, teclas, onEnter, refCampo }) {
  function tecla(ins) {
    const el = refCampo.current; if (!el || hecha) return;
    const a = el.selectionStart ?? texto.length, b = el.selectionEnd ?? texto.length;
    let nuevo, cur;
    if (ins === null) { if (a === b && a === 0) return; const desde = a === b ? a - 1 : a; nuevo = texto.slice(0, desde) + texto.slice(b); cur = desde; }
    else { nuevo = texto.slice(0, a) + ins + texto.slice(b); cur = a + ins.length; }
    setTexto(nuevo);
    requestAnimationFrame(() => { el.focus({ preventScroll: true }); el.setSelectionRange(cur, cur); });
  }
  return (
    <>
      <input ref={refCampo} className="of-campo" value={texto} disabled={hecha} data-estado={retro?.estado} aria-label={etiqueta} data-entrada
        inputMode="text" autoComplete="off" autoCorrect="off" autoCapitalize="off" spellCheck={false} enterKeyHint="done" placeholder={placeholder}
        onChange={(e) => setTexto(e.target.value)} onKeyDown={(e) => { if (e.key === "Enter") onEnter(); }} />
      {!hecha && (
        <div className="of-teclas fl-teclas" role="group" aria-label="Teclas" style={{ gridTemplateColumns: `repeat(${Math.ceil(teclas.length / (teclas.length > 7 ? 2 : 1))}, minmax(0,1fr))` }}>
          {teclas.map(([rot, ins, nombre]) => (
            <button key={rot} type="button" className="of-tecla" onPointerDown={(e) => e.preventDefault()} onClick={() => tecla(ins)} aria-label={nombre ?? rot}>{rot}</button>
          ))}
        </div>
      )}
    </>
  );
}

export function Acciones({ hecha, fallos, comprobar, ver }) {
  if (hecha) return null;
  return (
    <BarraAccion>
      {fallos >= 2 ? (
        <div className="of-dos">
          <button type="button" className="of-boton" onClick={ver} data-ver>Ver respuesta</button>
          <button type="button" className="of-boton of-boton--primario" onClick={comprobar} data-comprobar>Comprobar</button>
        </div>
      ) : <button type="button" className="of-boton of-boton--primario" onClick={comprobar} data-comprobar>Comprobar</button>}
    </BarraAccion>
  );
}

const TECLAS_RECTA = [["y", "y"], ["x", "x"], ["=", "="], ["+", "+"], ["−", "-", "Menos"], ["/", "/", "Dividido"], ["(", "(", "Abre paréntesis"], [")", ")", "Cierra paréntesis"], ["⌫", null, "Borrar"]];
const cerca = (a, b) => a != null && b != null && Math.abs(a - b) < 1e-7;
const texEc = (s) => String(s).replace(/\*/g, "").replace(/-/g, "−").replace(/(\d+)\/(\d+)/g, "\\tfrac{$1}{$2}");

/**
 * Una ecuación de recta escrita (M1). Acepta cualquier forma equivalente con un «=».
 *   m, b: la recta pedida y = m x + b · vertical: c para la recta x = c.
 *   tipicos: [{ m?, b?, vertical?, retro }] — se reconoce la recta escrita por su pendiente
 *            y su corte (los que el típico trae); retro propia ≤ 15 palabras.
 * onResuelta({ ok, respuesta, vio }) una sola vez (ok = al primer intento).
 * onIntento({ m, b, ok }) en cada intento que se lee como recta no vertical (para dibujarla).
 */
export function PreguntaRecta({ m = null, b = null, vertical = null, mostrar, tipicos = [], retroBien, onResuelta, onFallo, onIntento, etiqueta = "Tu ecuación" }) {
  const [texto, setTexto] = useState("");
  const [fallos, setFallos] = useState(0);
  const [retro, setRetro] = useState(null);
  const [hecha, setHecha] = useState(false);
  const ref = useRef(null);
  function fallar(t) { setFallos((f) => f + 1); onFallo?.(); setRetro({ estado: "mal", texto: t }); }
  function comprobar() {
    if (hecha) return;
    if (!texto.trim()) { setRetro({ estado: "mal", texto: "Escribe la ecuación, como y = 2x − 3." }); return; }
    if (!texto.includes("=")) { fallar("Falta el «=»: una recta es una ecuación, como y = 2x − 3."); return; }
    const r = mismaRecta(texto, vertical != null ? { m: 0, b: 0, vertical } : { m, b });
    if (!r.leida) { setRetro({ estado: "mal", texto: "No logro leerla. Ejemplos: y = 2x − 3   y − 1 = 2(x − 4)" }); return; }
    if (r.lineal === false) { fallar("Eso no es una recta: x e y van sin potencias ni productos."); return; }
    /* con vertical pedida, el revisor no da el corte: se vuelve a leer como recta cualquiera */
    const lr = vertical != null ? mismaRecta(texto, { m: 0, b: 0 }) : r;
    onIntento?.(lr.pendiente == null ? null : { m: lr.pendiente, b: lr.corte, ok: r.ok });
    if (r.ok) { setHecha(true); setRetro({ estado: "bien", texto: retroBien ?? "Correcto." }); onResuelta?.({ ok: fallos === 0, respuesta: texto, vio: false }); return; }
    const esVertical = lr.pendiente == null;
    for (const t of tipicos) {
      if (t.vertical != null) { if (esVertical && mismaRecta(texto, { m: 0, b: 0, vertical: t.vertical }).ok) { fallar(t.retro); return; } continue; }
      if (esVertical) continue;
      if ((t.m == null || cerca(lr.pendiente, t.m)) && (t.b == null || cerca(lr.corte, t.b))) { fallar(t.retro); return; }
    }
    if (vertical != null) { fallar(esVertical ? "Es vertical, pero en otro x. Mira dónde corta el eje x." : "Esa recta tiene pendiente: aquí la recta es vertical, x = c."); return; }
    if (esVertical) { fallar("Esa es vertical (x = c). Aquí la recta tiene pendiente: falta y."); return; }
    if (cerca(r.pendiente, m)) { fallar("La pendiente está bien; la recta no pasa por el punto: revisa b."); return; }
    if (cerca(r.corte, b)) { fallar("El corte con el eje y está bien; revisa la pendiente."); return; }
    fallar("Ni la pendiente ni el corte coinciden. Empieza por m.");
  }
  function ver() {
    const t = mostrar ?? (vertical != null ? `x = ${vertical}` : `y = ${m}x + ${b}`);
    setHecha(true); setTexto(t);
    setRetro({ estado: "bien", texto: `La respuesta: ${t.replace(/-/g, "−")}. ${retroBien ?? ""}`.trim() });
    onResuelta?.({ ok: false, respuesta: "vio la respuesta", vio: true });
  }
  return (
    <div className="of-entrada">
      <Campo texto={texto} setTexto={setTexto} hecha={hecha} retro={retro} etiqueta={etiqueta} placeholder="y = 2x − 3" teclas={TECLAS_RECTA} onEnter={comprobar} refCampo={ref} />
      <div className="of-previa" aria-hidden="true">{texto.trim() ? <Formula tex={texEc(texto)} /> : <span className="of-texto--2" style={{ fontSize: 14 }}>Aquí ves lo que escribes</span>}</div>
      <RetroOF estado={retro?.estado}>{retro?.texto}</RetroOF>
      <Acciones hecha={hecha} fallos={fallos} comprobar={comprobar} ver={ver} />
    </div>
  );
}

/** Lee «(2, 1)», «(2; 1)», «x = 2, y = 1» o un número suelto. → { x, y } | { solo } | null */
export function leerPar(texto) {
  const s = String(texto ?? "").replace(/[−–]/g, "-").replace(/\s+/g, "");
  if (!s) return null;
  const xy = s.match(/^x=([^,;]+)[,;]y=(.+)$/i) || s.match(/^y=([^,;]+)[,;]x=(.+)$/i);
  if (xy) { const a = leerNumero(xy[1]); const c = leerNumero(xy[2]); if (!Number.isFinite(a) || !Number.isFinite(c)) return null; return /^y/i.test(s) ? { x: c, y: a } : { x: a, y: c }; }
  const solo = s.match(/^(?:[xy]=)?([^,;()]+)$/i);
  if (solo) { const v = leerNumero(solo[1]); return Number.isFinite(v) ? { solo: v, letra: /^y=/i.test(s) ? "y" : "x" } : null; }
  const p = s.replace(/^\(|\)$/g, "").split(/[;,]/);
  if (p.length !== 2) return null;
  const x = leerNumero(p[0]); const y = leerNumero(p[1]);
  return Number.isFinite(x) && Number.isFinite(y) ? { x, y } : null;
}

const TECLAS_PAR = [["(", "(", "Abre paréntesis"], [",", ", ", "Coma que separa x de y"], [")", ")", "Cierra paréntesis"], ["−", "-", "Menos"], ["/", "/", "Fracción"], ["⌫", null, "Borrar"]];
const verN = (v) => (Number.isInteger(v) ? String(v) : String(Math.round(v * 100) / 100).replace(".", ",")).replace("-", "−");

/**
 * El par (x, y) que resuelve un sistema (M1). tipicos: [{ x, y, retro }].
 * Errores de base: solo x (E-L12), el par al revés, x bien y y mal.
 */
export function PreguntaPar({ x, y, tipicos = [], retroBien, onResuelta, onFallo, onIntento, etiqueta = "El par (x, y)" }) {
  const [texto, setTexto] = useState("");
  const [fallos, setFallos] = useState(0);
  const [retro, setRetro] = useState(null);
  const [hecha, setHecha] = useState(false);
  const ref = useRef(null);
  function fallar(t) { setFallos((f) => f + 1); onFallo?.(); setRetro({ estado: "mal", texto: t }); }
  function comprobar() {
    if (hecha) return;
    if (!texto.trim()) { setRetro({ estado: "mal", texto: "Escribe el par con paréntesis: (x, y)." }); return; }
    const r = leerPar(texto);
    if (!r) { setRetro({ estado: "mal", texto: "No logro leerlo. Escríbelo así: (2, −1)." }); return; }
    if (r.solo != null) { fallar(cerca(r.solo, r.letra === "y" ? y : x) ? `Falta ${r.letra === "y" ? "x" : "y"}: la solución es el par (x, y), un punto.` : "La solución es un par (x, y): un punto, dos números."); return; }
    onIntento?.({ x: r.x, y: r.y });
    if (cerca(r.x, x) && cerca(r.y, y)) { setHecha(true); setRetro({ estado: "bien", texto: retroBien ?? "Correcto." }); onResuelta?.({ ok: fallos === 0, respuesta: texto, vio: false }); return; }
    for (const t of tipicos) if (cerca(r.x, t.x) && cerca(r.y, t.y)) { fallar(t.retro); return; }
    if (cerca(r.x, y) && cerca(r.y, x) && x !== y) { fallar("Están al revés: primero va x y después y."); return; }
    if (cerca(r.x, x)) { fallar("x está bien. Reemplázalo en una ecuación para sacar y."); return; }
    if (cerca(r.y, y)) { fallar("y está bien; revisa x."); return; }
    fallar("Ese punto no cumple las dos ecuaciones. Pruébalo en cada una.");
  }
  function ver() {
    const t = `(${verN(x)}, ${verN(y)})`;
    setHecha(true); setTexto(t);
    setRetro({ estado: "bien", texto: `La respuesta: ${t}. ${retroBien ?? ""}`.trim() });
    onResuelta?.({ ok: false, respuesta: "vio la respuesta", vio: true });
  }
  return (
    <div className="of-entrada">
      <Campo texto={texto} setTexto={setTexto} hecha={hecha} retro={retro} etiqueta={etiqueta} placeholder="(x, y)" teclas={TECLAS_PAR} onEnter={comprobar} refCampo={ref} />
      <RetroOF estado={retro?.estado}>{retro?.texto}</RetroOF>
      <Acciones hecha={hecha} fallos={fallos} comprobar={comprobar} ver={ver} />
    </div>
  );
}
