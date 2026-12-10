/*
 * FACTORIZACIÓN · EL TALLER DE TEO — lo común de los Hacer de Gen.
 *
 * Hilo de historia del tema (plan.md §1): Teo, zorro con gorra, arma pisos con
 * baldosas; el estudiante es el INSPECTOR del taller. Aquí viven:
 *   - <Expr>     una expresión con color por PAPEL (sistema-visual.md §4):
 *                x² violeta, x cian, constante ámbar, factor común rosa. KaTeX
 *                hereda el color del <span>, así que se pinta por clase y el
 *                color nunca es la única pista (posición y forma también).
 *   - <Piso>     el rectángulo de baldosas de lados (p₁x+q₁)·(p₂x+q₂), con los
 *                lados rotulados. Modelo de área con medidas exactas: es la
 *                excepción del paso 6 (a mano), montado sobre el patio ilustrado.
 *   - <Sueltas>  las mismas baldosas sin armar (una suma).
 *   - <Ilustrado> un objeto de Gemini ya revisado (public/gestion-proyectos/ilustrados).
 *   - <Teo>      la marioneta de la casa (zorro + gorra), ≥ 180 px al protagonizar.
 * Solo términos positivos en el piso: con signos negativos no hay área (regla 10).
 */
import { useEffect, useRef } from "react";
import Formula from "../../../../../src/mate/Formula.jsx";
import Mascota from "../../../../../src/components/Mascota.jsx";
import { ILUSTRADOS_GP, rutaIlustradoGP } from "../../../../../src/gestion-proyectos/comun/ilustrados.js";

export const COLOR = { cuad: "#B9A4FF", lin: "#4FC9E0", cte: "#F2C14E", fac: "#F592CF" };

export const CSS_TALLER = `
.tt { font-family: Geist, Inter, system-ui, sans-serif; color: #F4F5F7; display: grid; gap: 14px; }
.tt * { box-sizing: border-box; }
.tt-t-cuad { color: ${COLOR.cuad}; } .tt-t-lin { color: ${COLOR.lin}; } .tt-t-cte { color: ${COLOR.cte}; } .tt-t-fac { color: ${COLOR.fac}; }
.tt-expr { display: inline-flex; align-items: baseline; flex-wrap: wrap; justify-content: center; gap: 0; }
.tt-expr .fae-formula .katex { font-size: 1.3em; }
.tt-rotulo { margin: 0; font: 600 12px/1.3 "Geist Mono", ui-monospace, monospace; letter-spacing: .1em; text-transform: uppercase; color: #B6BBC5; }
.tt-escena { position: relative; border-radius: 16px; overflow: hidden; background: radial-gradient(120% 90% at 50% 0%, #2a2f3a 0%, #171a20 70%); border: 1px solid #3A3F49; }
.tt-pizarra { position: relative; border-radius: 12px; background-color: #1B1E24;
  background-image: linear-gradient(rgba(244,245,247,.06) 1px, transparent 1px), linear-gradient(90deg, rgba(244,245,247,.06) 1px, transparent 1px);
  background-size: 24px 24px; border: 1px solid #3A3F49; }
.tt-texto { margin: 0; font-size: 16px; line-height: 1.45; color: #F4F5F7; }
.tt-texto--2 { color: #B6BBC5; }
.tt-papel { display: inline-block; margin: 0; padding: 4px 10px; border-radius: 999px; background: rgba(111,134,255,.16); color: #C9D2FF; font: 600 13px/1.4 Geist, Inter, sans-serif; }
.tt-consigna { margin: 0; font: 700 20px/1.3 Geist, Inter, sans-serif; letter-spacing: -.02em; }
.tt-boton { min-height: 48px; padding: 10px 16px; border-radius: 12px; border: 1.5px solid #3A3F49; background: #262A32; color: #F4F5F7;
  font: 600 16px/1.2 Geist, Inter, sans-serif; cursor: pointer; touch-action: manipulation; }
.tt-boton--primario { background: #6F86FF; border-color: #6F86FF; color: #0d1220; }
.tt-boton:disabled { opacity: .55; cursor: default; }
.tt-boton:focus-visible { outline: 3px solid #F2C14E; outline-offset: 2px; }
.tt-retro { scroll-margin-bottom: calc(112px + env(safe-area-inset-bottom, 0px)); margin: 0; padding: 12px 14px; border-radius: 12px; font-size: 15px; line-height: 1.45; border: 1.5px solid; display: flex; gap: 10px; align-items: flex-start; }
.tt-retro[data-estado="bien"] { border-color: #4FC2B2; background: rgba(79,194,178,.12); }
.tt-retro[data-estado="mal"] { border-color: #F28B6A; background: rgba(242,139,106,.12); }
.tt-retro b { flex: none; font-size: 18px; line-height: 1.2; }
.tt-baldosa { position: absolute; border-radius: 3px; border: 1.5px solid rgba(13,18,32,.55); box-shadow: inset 0 -3px 0 rgba(0,0,0,.18), inset 0 2px 0 rgba(255,255,255,.28); }
.tt-baldosa[data-p="cuad"] { background: ${COLOR.cuad}; }
.tt-baldosa[data-p="lin"] { background: ${COLOR.lin}; }
.tt-baldosa[data-p="cte"] { background: ${COLOR.cte}; }
.tt-lado { position: absolute; font: 600 15px/1 Geist, Inter, sans-serif; color: #F4F5F7; white-space: nowrap; }
@keyframes tt-cae { from { opacity: 0; transform: translateY(-14px) scale(.9); } to { opacity: 1; transform: none; } }
.tt-cae { animation: tt-cae 280ms cubic-bezier(.3,.9,.4,1) both; }
@keyframes tt-sacude { 0%,100% { transform: none; } 25% { transform: translateX(-5px); } 75% { transform: translateX(5px); } }
.tt-sacude { animation: tt-sacude 240ms ease-in-out 1; }
@media (prefers-reduced-motion: reduce) {
  .tt-cae { animation: tt-funde 150ms linear both; } .tt-sacude { animation: none; }
}
@keyframes tt-funde { from { opacity: 0; } to { opacity: 1; } }
`;

/* ─── Expresión con color por papel ─── */
/* partes: [["x^2","cuad"], ["+"], ["5x","lin"], ["+"], ["6","cte"]] — sin papel = tinta. */
export function Expr({ partes, etiqueta, tam = 1 }) {
  return (
    <span className="tt-expr" role="math" aria-label={etiqueta} style={tam !== 1 ? { fontSize: `${tam}em` } : null}>
      {partes.map(([tex, papel], i) => (
        <span key={i} className={papel ? `tt-t-${papel}` : undefined} aria-hidden="true"><Formula tex={tex} /></span>
      ))}
    </span>
  );
}

/* ─── Objetos ilustrados (Gemini, ya revisados) ─── */
export function Ilustrado({ id, alto = 80, style = null, ...resto }) {
  const [w, h] = ILUSTRADOS_GP[id] ?? [100, 100];
  return <img src={rutaIlustradoGP(id)} alt="" aria-hidden="true" width={Math.round((w * alto) / h)} height={alto} loading="lazy" decoding="async" style={{ display: "block", ...style }} {...resto} />;
}

export function Teo({ tamano = 180, animo = "tranquila", ...resto }) {
  return <Mascota especie="zorro" puestos={["gorra"]} tamano={tamano} animo={animo} titulo="Teo, el zorro que arma pisos" {...resto} />;
}

/* ─── El piso armado: lados (p1·x + q1) por (p2·x + q2) ─── */
/* X: lado de la baldosa x (en px); U: lado del cuadrito 1. La proporción X/U = 3,25
   (x no es un número fijo: se elige grande para que no se confunda con unidades). */
export function medidasPiso([p1, q1], [p2, q2], anchoMax) {
  const unidadesAncho = p1 * 3.25 + q1;
  const unidadesAlto = p2 * 3.25 + q2;
  const U = Math.max(9, Math.min(17, Math.floor((anchoMax - 40) / Math.max(1, unidadesAncho))));
  return { U, X: Math.round(U * 3.25), ancho: Math.round(unidadesAncho * U), alto: Math.round(unidadesAlto * U), unidadesAlto };
}

export function Piso({ arriba, izquierda, rotuloArriba, rotuloIzq, anchoMax = 280, etiqueta }) {
  const { U, X, ancho, alto } = medidasPiso(arriba, izquierda, anchoMax);
  const cols = [...Array(arriba[0]).fill(X), ...Array(arriba[1]).fill(U)];
  const filas = [...Array(izquierda[0]).fill(X), ...Array(izquierda[1]).fill(U)];
  const celdas = [];
  let y = 0;
  filas.forEach((hF, fi) => {
    let x = 0;
    cols.forEach((wC, ci) => {
      const papel = wC === X && hF === X ? "cuad" : wC === U && hF === U ? "cte" : "lin";
      celdas.push(<span key={`${fi}-${ci}`} className="tt-baldosa tt-cae" data-p={papel} style={{ left: x, top: y, width: wC, height: hF, animationDelay: `${Math.min(600, (fi + ci) * 40)}ms` }} />);
      x += wC;
    });
    y += hF;
  });
  const margenIzq = 40, margenArr = 30;
  return (
    <div role="img" aria-label={etiqueta} style={{ position: "relative", width: ancho + margenIzq, height: alto + margenArr, margin: "0 auto" }}>
      <span className="tt-lado" style={{ left: margenIzq, width: ancho, top: 2, textAlign: "center" }} aria-hidden="true">{rotuloArriba}</span>
      <span className="tt-lado" style={{ left: 0, top: margenArr, height: alto, width: margenIzq - 6, display: "flex", alignItems: "center", justifyContent: "flex-end" }} aria-hidden="true">{rotuloIzq}</span>
      <div style={{ position: "absolute", left: margenIzq, top: margenArr, width: ancho, height: alto, outline: "2px dashed rgba(244,245,247,.55)", outlineOffset: 3, borderRadius: 4 }}>{celdas}</div>
    </div>
  );
}

/* ─── Las baldosas sueltas (una suma): n2 cuadrados x², n1 tiras x, n0 cuadritos ─── */
export function Sueltas({ n2 = 0, n1 = 0, n0 = 0, U = 14, etiqueta }) {
  const X = Math.round(U * 3.25);
  const piezas = [];
  for (let i = 0; i < n2; i++) piezas.push(["cuad", X, X]);
  for (let i = 0; i < n1; i++) piezas.push(["lin", U, X]);
  for (let i = 0; i < n0; i++) piezas.push(["cte", U, U]);
  return (
    <div role="img" aria-label={etiqueta} style={{ display: "flex", flexWrap: "wrap", gap: 8, alignItems: "flex-end", justifyContent: "center", maxWidth: 300, margin: "0 auto", padding: "6px 0" }}>
      {piezas.map(([p, w, h], i) => (
        <span key={i} className="tt-baldosa tt-cae" data-p={p} style={{ position: "relative", width: w, height: h, transform: `rotate(${((i * 37) % 11) - 5}deg)`, animationDelay: `${Math.min(600, i * 40)}ms` }} />
      ))}
    </div>
  );
}

/* La retro sube entera por encima de la barra fija del botón (lección del 9-dic en HacerPreguntas). */
export function RetroTT({ estado, children }) {
  const ref = useRef(null);
  useEffect(() => {
    if (!children || !ref.current) return;
    const quieto = window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
    ref.current.scrollIntoView?.({ block: "nearest", behavior: quieto ? "auto" : "smooth" });
  }, [children]);
  if (!children) return <div role="status" aria-live="polite" />;
  return (
    <p ref={ref} role="status" aria-live="polite" className="tt-retro tt-cae" data-estado={estado} data-retro>
      <b aria-hidden="true">{estado === "bien" ? "✓" : "✗"}</b><span>{children}</span>
    </p>
  );
}

/** Baraja con semilla fija por intento (opciones en orden aleatorio, Kit de Puntajes). */
export function barajar(lista) {
  const a = [...lista];
  for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; }
  return a;
}
