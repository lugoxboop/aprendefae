/*
 * CÁLCULO 1 · LÍMITES · lo común de los Hacer de Gen (T7).
 *
 * Hilo (plan §1 y los Aprender M1–M9 de Noether): la NOCHE DEL ESCÁNDALO. La aprobación de la
 * candidata, medida día a día, cae de golpe el día del escándalo (salto: límites laterales
 * distintos); el costo promedio por votante cuando la campaña crece sin fin (límite al infinito).
 * El estudiante sigue siendo el ANALISTA DE DATOS DE LA CAMPAÑA (T3 a T6). Teo (zorro) trae los
 * encargos; el conejo es el pasante que se equivoca; el gato comprueba acercándose con números.
 * Cifras de ejemplo, y se dice.
 *
 * Lo común NO se copia: personajes, escena, ronda, pizarra, libreta y botones vienen de T5
 * (`../../exponenciales-logaritmos/piezas/comun-hacer.jsx`, que reexporta T3, Precálculo T9 y T7).
 * Aquí solo vive lo NUEVO, sin cuento dentro (el contexto entra por props), reutilizable:
 *   leerLimite(texto)      número (con coma o fracción a/b), «no existe», +∞ o −∞.
 *   <PreguntaLimite>       campo + botones «No existe», «+∞», «−∞» + revisor con típicos por valor.
 *   useAcerca(activo)      0 → 1 en 1,4 s (quieto si se pide menos movimiento).
 *   acercamiento(...)      dibujo para `hijos` del Plano: un punto cian llega por la izquierda y
 *                          uno rosa por la derecha, cada uno con su guía horizontal hasta el eje y.
 *                          Es la definición de Stewart hecha movimiento: x cerca de a, distinto de a.
 * Colores (plan-curso): x y la izquierda cian; la derecha rosa (con trazo a guiones: nunca solo
 * color); salida violeta; el nivel L ámbar; error coral.
 */
import { useEffect, useRef, useState } from "react";
import { Acciones, RetroOF } from "../../exponenciales-logaritmos/piezas/comun-hacer.jsx";

export * from "../../exponenciales-logaritmos/piezas/comun-hacer.jsx";

export const NO = "no";
export const MAS = "+inf";
export const MENOS = "-inf";

/* número a texto: coma decimal y menos tipográfico; ∞ y «no existe» como palabras */
export const vL = (v, k = 2) => (v === NO ? "no existe" : v === MAS ? "+∞" : v === MENOS ? "−∞"
  : (Number.isInteger(v) ? String(v) : String(Math.round(v * 10 ** k) / 10 ** k).replace(".", ",")).replace("-", "−"));

const normal = (s) => String(s ?? "").replace(/[−–—]/g, "-").replace(/,/g, ".").replace(/\s+/g, "").toLowerCase();
/** Lee lo escrito: número, fracción a/b, «no existe», +∞ / −∞ (también «inf»). NaN si no se entiende. */
export function leerLimite(s) {
  const t = normal(s);
  if (!t) return NaN;
  if (/^(noexiste|ne|no)$/.test(t)) return NO;
  if (/^\+?(∞|inf|infinito)$/.test(t)) return MAS;
  if (/^-(∞|inf|infinito)$/.test(t)) return MENOS;
  const f = t.match(/^(-?\d+(?:\.\d+)?)\/(-?\d+(?:\.\d+)?)$/);
  if (f) { const d = Number(f[2]); return d === 0 ? NaN : Number(f[1]) / d; }
  if (/^[+-]?(\d+(\.\d+)?|\.\d+)$/.test(t)) return Number(t);
  return NaN;
}
const igual = (a, b, tol) => (typeof a === "string" || typeof b === "string" ? a === b : Math.abs(a - b) <= tol);

/**
 * El límite pedido. pedida: número | NO | MAS | MENOS. tol: lo que se acepta (redondeos).
 * tipicos: [{ valor, retro, tol? }] — el error de siempre recibe su propia retro.
 * botones: cuáles de NO, MAS, MENOS se ofrecen (siempre todos los que se den, para no delatar).
 * onResuelta({ ok, respuesta, vio }) una vez; onIntento(valor) cada vez que comprueba.
 */
export function PreguntaLimite({ pedida, tol = 0.011, mostrar, tipicos = [], retroBien, retroOtro = "Ese no es. Mira hacia dónde van los valores por los dos lados.",
  onResuelta, onFallo, onIntento, botones = [NO], prefijo = null, etiqueta = "El límite" }) {
  const [texto, setTexto] = useState("");
  const [fallos, setFallos] = useState(0);
  const [retro, setRetro] = useState(null);
  const [hecha, setHecha] = useState(false);
  const ref = useRef(null);
  function revisar(v, crudo) {
    if (hecha) return;
    if (v !== NO && v !== MAS && v !== MENOS && !Number.isFinite(v)) {
      setRetro({ estado: "mal", texto: "Escribe un número (con coma o como fracción) o toca un botón." }); return;
    }
    onIntento?.(v);
    if (igual(v, pedida, tol)) { setHecha(true); setRetro({ estado: "bien", texto: retroBien }); onResuelta?.({ ok: fallos === 0, respuesta: crudo, vio: false }); return; }
    setFallos((f) => f + 1); onFallo?.();
    const tp = tipicos.find((x) => igual(v, x.valor, x.tol ?? tol));
    setRetro({ estado: "mal", texto: tp?.retro ?? retroOtro });
  }
  function comprobar() {
    if (!texto.trim()) { setRetro({ estado: "mal", texto: "Escribe el límite o toca un botón." }); return; }
    revisar(leerLimite(texto), texto);
  }
  function boton(v) { setTexto(vL(v)); revisar(v, vL(v)); }
  function ver() {
    setHecha(true); setTexto(mostrar);
    setRetro({ estado: "bien", texto: `La respuesta: ${mostrar}. ${retroBien}` });
    onResuelta?.({ ok: false, respuesta: "vio la respuesta", vio: true });
  }
  const ROT = { [NO]: "No existe", [MAS]: "+∞", [MENOS]: "−∞" };
  return (
    <div className="of-entrada">
      <div style={{ display: "flex", gap: 8, alignItems: "center" }}>
        {prefijo && <span className="lm-prefijo">{prefijo}</span>}
        <input ref={ref} className="of-campo" value={texto} disabled={hecha} data-estado={retro?.estado} aria-label={etiqueta} data-entrada
          inputMode="decimal" autoComplete="off" autoCorrect="off" spellCheck={false} enterKeyHint="done" style={{ flex: 1, minWidth: 0 }}
          onChange={(e) => setTexto(e.target.value)} onKeyDown={(e) => { if (e.key === "Enter") comprobar(); }} placeholder="número o fracción" />
      </div>
      {!hecha && botones.length > 0 && (
        <div className="lm-botones" role="group" aria-label="Otras respuestas">
          {botones.map((b) => <button key={b} type="button" className="lm-boton" data-valor={b} onClick={() => boton(b)}>{ROT[b]}</button>)}
        </div>
      )}
      <RetroOF estado={retro?.estado}>{retro?.texto}</RetroOF>
      <Acciones hecha={hecha} fallos={fallos} comprobar={comprobar} ver={ver} />
    </div>
  );
}

/* 0 → 1 cuando se activa (el acercamiento); sin animación si se pide menos movimiento. */
export function useAcerca(activo, ms = 1400) {
  const [p, setP] = useState(0);
  const raf = useRef(0);
  useEffect(() => {
    if (!activo) { setP(0); return undefined; }
    const quieto = window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
    if (quieto) { setP(1); return undefined; }
    const ini = performance.now();
    const paso = (t) => { const q = Math.min(1, (t - ini) / ms); setP(1 - (1 - q) ** 3); if (q < 1) raf.current = requestAnimationFrame(paso); };
    raf.current = requestAnimationFrame(paso);
    return () => cancelAnimationFrame(raf.current);
  }, [activo, ms]);
  return p;
}

/*
 * Para `hijos` del Plano. fi / fd: la función a la izquierda y a la derecha de a (iguales si no hay
 * salto). p: 0 → 1 (los puntos parten a `desde` de a y terminan a 0,02 · desde: nunca EN a).
 * lados: "ambos" | "izq" | "der". Guías a guiones hasta el eje y (x0).
 */
export function acercamiento({ X, Y }, { a, fi, fd = fi, p, desde = 1.5, lados = "ambos", x0 }) {
  const h = desde * (1 - 0.98 * p);
  const pts = [];
  if (lados !== "der") pts.push({ k: "i", x: a - h, y: fi(a - h), c: "var(--t-lin)", guion: undefined });
  if (lados !== "izq") pts.push({ k: "d", x: a + h, y: fd(a + h), c: "var(--t-fac)", guion: "5 4" });
  return (
    <g aria-hidden="true">
      {pts.map((q) => (
        <g key={q.k}>
          <line x1={X(x0)} x2={X(q.x)} y1={Y(q.y)} y2={Y(q.y)} stroke={q.c} strokeWidth="1.8" strokeDasharray={q.guion ?? "2 4"} opacity=".9" />
          <line x1={X(q.x)} x2={X(q.x)} y1={Y(q.y)} y2={Y(q.y) + 14} stroke={q.c} strokeWidth="1.5" />
          {q.k === "i" ? <circle cx={X(q.x)} cy={Y(q.y)} r="7" fill={q.c} stroke="var(--c1-s1)" strokeWidth="2" />
            : <rect x={X(q.x) - 6.5} y={Y(q.y) - 6.5} width="13" height="13" rx="2" fill={q.c} stroke="var(--c1-s1)" strokeWidth="2" />}
        </g>
      ))}
    </g>
  );
}

/* Punto lleno (el valor que SÍ toma f) y hueco (donde f no está definida o vale otra cosa). */
export function puntoLleno({ X, Y }, x, y, color = "var(--t-cuad)", etiqueta = null, dx = 10, dy = -10) {
  return (
    <g key={`l${x}-${y}`} aria-hidden="true">
      <circle cx={X(x)} cy={Y(y)} r="6" fill={color} stroke="var(--c1-s1)" strokeWidth="2" />
      {etiqueta && <text x={X(x) + dx} y={Y(y) + dy} fontSize="13.5" fontWeight="700" style={{ fill: color, paintOrder: "stroke", stroke: "var(--c1-s1)", strokeWidth: 4 }}>{etiqueta}</text>}
    </g>
  );
}
export function hueco({ X, Y }, x, y, color = "var(--t-cuad)") {
  return <circle key={`h${x}-${y}`} cx={X(x)} cy={Y(y)} r="6" fill="var(--c1-s1)" stroke={color} strokeWidth="2.5" aria-hidden="true" />;
}

export const CSS_LIM = `
.lm-prefijo { flex: none; font: 700 17px/1.1 "Geist Mono", monospace; color: #F2C14E; max-width: 46%; }
.lm-botones { display: grid; grid-template-columns: repeat(auto-fit, minmax(84px, 1fr)); gap: 8px; }
.lm-boton { min-height: 46px; border-radius: 12px; border: 2px solid #3A3F49; background: linear-gradient(180deg, #2a2f3a, #1d2129);
  color: #F4F5F7; font: 700 16px/1 Geist, sans-serif; cursor: pointer; touch-action: manipulation; }
.lm-boton:focus-visible { outline: 3px solid #F2C14E; outline-offset: 2px; }
.lm-ley { display: flex; flex-wrap: wrap; gap: 6px 14px; margin: 4px 2px 0; font: 600 13px/1.3 Geist, sans-serif; color: #C9CDD4; }
.lm-ley span { display: inline-flex; align-items: center; gap: 6px; }
.lm-ley i { display: inline-block; width: 12px; height: 12px; border-radius: 50%; background: #4FC9E0; }
.lm-ley i[data-forma="cuadro"] { border-radius: 2px; background: #F592CF; }
.lm-ley i[data-forma="hueco"] { background: transparent; border: 2.5px solid #B9A4FF; }
.lm-ley i[data-forma="nivel"] { width: 16px; height: 0; border-radius: 0; border-top: 3px dashed #F2C14E; background: none; }
.lm-tag { display: inline-block; padding: 2px 8px; border-radius: 8px; font: 700 13.5px/1.4 "Geist Mono", monospace; background: #F2C14E22; color: #F2C14E; border: 1.5px solid #F2C14E66; }
.lm-tablero { display: grid; gap: 8px; padding: 10px 12px; border-radius: 16px; background: linear-gradient(180deg, #1c2333, #161b27); border: 1.5px solid #34507a; }
.lm-expr { text-align: center; font-size: 22px; padding: 10px 6px; border-radius: 12px; background: #F6F1E7; color: #1c2a5c; box-shadow: 0 6px 14px rgba(0,0,0,.35); overflow-x: auto; }
.lm-expr small { display: block; font: 600 12.5px/1.3 Geist, sans-serif; color: #565C66; margin-top: 4px; }
`;
