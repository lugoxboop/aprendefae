/*
 * CÁLCULO 1 · REGLAS DE DERIVACIÓN · lo común de los Hacer de Gen (T9).
 *
 * Hilo (el de T3 a T8): el estudiante sigue siendo el ANALISTA DE DATOS DE LA CAMPAÑA. En T8 Teo
 * pidió un velocímetro para cada curva y la derivada salió con la definición (lento). Ahora el
 * tablero de la campaña tiene muchas fórmulas y hay que derivarlas rápido: con las REGLAS, que
 * son atajos de la definición (plan §1). Teo (zorro) trae los encargos; el conejo es el pasante
 * que aplica reglas que se parecen pero no existen (E-G1 a E-G6); el gato comprueba con su regla
 * de madera (la tangente) y con números. Cifras y fórmulas de ejemplo, y se dice.
 *
 * Lo común NO se copia (paquete-de-tema.md, «Matemáticas reutilizables»): personajes, escena,
 * ronda, pizarra, campos, PreguntaFuncion, Velocimetro y tangenteSeg vienen de T8 y T5
 * (`../../derivada/piezas/comun-hacer.jsx`). Aquí solo vive lo NUEVO, sin cuento dentro:
 *   texMate(texto)          lo que escribe el estudiante (e^(4x), √(x), sen(x)) a KaTeX legible.
 *   teclas([...])           arma un teclado de pantalla con nombres para lector de pantalla.
 *   mismaEnCurva(t, dydx, puntos)  ¿lo escrito (en x e y) vale lo mismo que dydx en los puntos
 *                           de la curva? Acepta formas equivalentes SOBRE la curva (−x/y o
 *                           −x/√(100 − x²)), que es lo que pide la derivación implícita.
 *   <PreguntaImplicita>     campo + teclas + revisor en x e y (M1), con típicos por valor.
 *   derivadaNum(f, a)       pendiente numérica (para que el gato compruebe sin fórmula).
 */
import { useRef, useState } from "react";
import Formula from "../../../../src/mate/Formula.jsx";
import { evaluar } from "../../comun/revisar.js";
import { Acciones, Campo, RetroOF } from "../../funciones/piezas/comun-hacer.jsx";

export * from "../../derivada/piezas/comun-hacer.jsx";

/* Pendiente numérica centrada (el gato comprueba con números). */
export const derivadaNum = (f, a, h = 1e-5) => (f(a + h) - f(a - h)) / (2 * h);

/* ─── Lo escrito a KaTeX: ^(…) → ^{…}, √(…) → \sqrt{…}, sen/cos/ln con su nombre ─── */
function cerrar(s, i) { let k = 0; for (let j = i; j < s.length; j++) { if (s[j] === "(") k++; else if (s[j] === ")") { k--; if (k === 0) return j; } } return -1; }
export function texMate(entrada) {
  let s = String(entrada ?? "").replace(/[−–—]/g, "-").replace(/\s+/g, "").replace(/²/g, "^2").replace(/³/g, "^3");
  let out = "";
  for (let i = 0; i < s.length; i++) {
    const c = s[i];
    if (c === "^" && s[i + 1] === "(") { const j = cerrar(s, i + 1); if (j > 0) { out += `^{${texMate(s.slice(i + 2, j))}}`; i = j; continue; } }
    if (c === "^" && /[-\d.a-z]/i.test(s[i + 1] ?? "")) { let j = i + 1; if (s[j] === "-") j++; while (j < s.length && /[\d.]/.test(s[j])) j++; if (j === i + 1 || (j === i + 2 && s[i + 1] === "-")) j++; out += `^{${s.slice(i + 1, j)}}`; i = j - 1; continue; }
    if (c === "√" && s[i + 1] === "(") { const j = cerrar(s, i + 1); if (j > 0) { out += `\\sqrt{${texMate(s.slice(i + 2, j))}}`; i = j; continue; } }
    if (s.startsWith("sen", i)) { out += "\\operatorname{sen}"; i += 2; continue; }
    if (s.startsWith("cos", i)) { out += "\\cos "; i += 2; continue; }
    if (s.startsWith("ln", i)) { out += "\\ln "; i += 1; continue; }
    if (c === "*") { out += "\\cdot "; continue; }
    if (c === "-") { out += "-"; continue; }
    out += c;
  }
  return out;
}

/* Teclado de pantalla: ["x", "x²:x^2", "eˣ:e^("…] → [rótulo, inserta, nombre]. */
const NOMBRES = { "−": "Menos", "·": "Por", "/": "Dividido", "(": "Abre paréntesis", ")": "Cierra paréntesis", "⌫": "Borrar", "^": "Elevado a", "√": "Raíz de", "eˣ": "e elevado a", "ln": "logaritmo natural de", "sen": "seno de", "cos": "coseno de" };
const INSERTA = { "−": "-", "·": "*", "⌫": null, "√": "√(", "eˣ": "e^(", "ln": "ln(", "sen": "sen(", "cos": "cos(", "x²": "x^2", "y′": "y'" };
export const teclas = (lista) => [...lista, "⌫"].map((r) => [r, r in INSERTA ? INSERTA[r] : r, NOMBRES[r] ?? r]);

/* ─── Derivación implícita: comparar SOBRE la curva ─── */
const normal = (s) => String(s ?? "").replace(/[−–—]/g, "-").replace(/·|×/g, "*").replace(/÷/g, "/").replace(/,/g, ".").replace(/²/g, "^2").replace(/³/g, "^3");
export function leerXY(texto) {
  const lados = normal(texto).split("=");
  const der = lados[lados.length - 1].trim();
  if (!der || /y'|dy/.test(der)) return null;
  try { const v = evaluar(der, { x: 1.37, y: 2.11 }); if (!Number.isFinite(v)) return null; } catch { return null; }
  return (x, y) => evaluar(der, { x, y });
}
export function iguales2(h, g, puntos) {
  let validas = 0;
  for (const [x, y] of puntos) {
    const a = h(x, y); const b = g(x, y);
    if (!Number.isFinite(a) || !Number.isFinite(b)) return false;
    if (Math.abs(a - b) > 1e-6 * (1 + Math.abs(b))) return false;
    validas++;
  }
  return validas >= 3;
}
export const mismaEnCurva = (texto, g, puntos) => { const h = leerXY(texto); return !!h && iguales2(h, g, puntos); };

/**
 * Escribir dy/dx en x e y (M1). g(x, y): la pedida. puntos: [x, y] de la curva.
 * tipicos: [{ g(x, y), retro }]. onResuelta({ ok, respuesta, vio }) una sola vez.
 */
export function PreguntaImplicita({ g, puntos, mostrar, tipicos = [], retroBien, retroOtro, onResuelta, onFallo, etiqueta = "dy/dx", teclado, placeholder = "−x/y" }) {
  const [texto, setTexto] = useState("");
  const [fallos, setFallos] = useState(0);
  const [retro, setRetro] = useState(null);
  const [hecha, setHecha] = useState(false);
  const ref = useRef(null);
  function comprobar() {
    if (hecha) return;
    if (!texto.trim()) { setRetro({ estado: "mal", texto: "Escribe y′ con x e y." }); return; }
    if (/y'|y′|dy/.test(normal(texto).split("=").pop())) { setFallos((f) => f + 1); onFallo?.(); setRetro({ estado: "mal", texto: "Aún queda y′ a la derecha: despéjala del todo." }); return; }
    const h = leerXY(texto);
    if (!h) { setRetro({ estado: "mal", texto: "No la puedo leer. Revisa los paréntesis." }); return; }
    if (iguales2(h, g, puntos)) { setHecha(true); setRetro({ estado: "bien", texto: retroBien }); onResuelta?.({ ok: fallos === 0, respuesta: texto, vio: false }); return; }
    setFallos((f) => f + 1); onFallo?.();
    const t = tipicos.find((tp) => iguales2(h, tp.g, puntos));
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
        <span className="eo-prefijo">y′ =</span>
        <div style={{ flex: 1, minWidth: 0 }}>
          <Campo texto={texto} setTexto={setTexto} hecha={hecha} retro={retro} etiqueta={etiqueta} placeholder={placeholder} teclas={[]} onEnter={comprobar} refCampo={ref} />
        </div>
      </div>
      {!hecha && <Teclado teclas={teclado} texto={texto} setTexto={setTexto} refCampo={ref} />}
      {texto.trim() && <div className="of-previa" aria-hidden="true"><Formula tex={texMate(texto)} /></div>}
      <RetroOF estado={retro?.estado}>{retro?.texto}</RetroOF>
      <Acciones hecha={hecha} fallos={fallos} comprobar={comprobar} ver={ver} />
    </div>
  );
}

export function Teclado({ teclas: ts, texto, setTexto, refCampo }) {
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
    <div className="of-teclas fl-teclas" role="group" aria-label="Teclas" style={{ gridTemplateColumns: `repeat(${Math.ceil(ts.length / (ts.length > 7 ? 2 : 1))}, minmax(0,1fr))` }}>
      {ts.map(([rot, ins, nombre]) => (
        <button key={rot} type="button" className="of-tecla" onPointerDown={(e) => e.preventDefault()} onClick={() => tecla(ins)} aria-label={nombre}>{rot}</button>
      ))}
    </div>
  );
}

/* Estilos comunes de T9 (prefijo rd-). */
export const CSS_RD = `
.rd-modelo { display: grid; gap: 4px; justify-items: center; padding: 10px 12px; border-radius: 16px; background: #FBF7EE; color: #1c2a5c;
  box-shadow: 0 10px 22px rgba(0,0,0,.45); overflow-x: auto; }
.rd-modelo .katex { font-size: clamp(19px, 6vw, 25px); }
.rd-modelo small { font: 600 13px/1.3 Geist, sans-serif; color: #565C66; text-align: center; }
.rd-etq { display: inline-flex; align-items: center; gap: 4px; padding: 2px 8px; border-radius: 999px; font: 700 12px/1.4 Geist, sans-serif; border: 2px solid currentColor; }
`;
