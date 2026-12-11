/*
 * FUNCIÓN CUADRÁTICA · lo común de los Hacer de Gen (Precálculo T10).
 *
 * Hilo de historia (plan.md §1): la MISMA delegación de T7 a T9. La oficina vende las
 * memorias de la cumbre: si sube el precio, vende menos, y el ingreso es cuadrático.
 * El estudiante sigue siendo el COORDINADOR DE LOGÍSTICA. Teo (zorro) trae los problemas;
 * el conejo pasante se equivoca en su libreta; el gato comprueba. Cifras inventadas, y se
 * dice. En las gráficas no hay mascota (plan §6): la parábola dibujada ES la función.
 *
 * Lo común NO se copia (paquete-de-tema.md, «Matemáticas reutilizables»): personajes,
 * escena, ronda, campos y pizarra vienen de T9 (`../../../funciones-lineales/piezas/comun/
 * rectas.jsx`, que a su vez trae lo de T6–T8 y el plano de Cálculo 1). Lo NUEVO de este
 * tema vive aquí, sin cuento dentro:
 *   cuad({a,b,c})       la función x ↦ ax² + bx + c
 *   vertice({a,b,c})    { h, k } con h = −b/(2a)
 *   cortesX({a,b,c})    las raíces reales, ordenadas (0, 1 o 2)
 *   texCuad({a,b,c})    TeX de ax² + bx + c con los colores del plan §6
 *   <PreguntaPunto>     un punto (h, k) escrito (M1): detecta «solo un número», h bien y k
 *                       mal, k bien y h mal, el signo de h cambiado y los típicos propios.
 * Colores (plan §6): a y ax² violeta; b y bx cian; c, k y el vértice ámbar; h y el eje de
 * simetría rosa. Nunca solo color: el eje va a guiones y cada punto lleva su rótulo.
 * Cálculo 1 (orden 0004) puede importar esto para su tema de funciones.
 */
import { useRef, useState } from "react";
import { Acciones, Campo, RetroOF, leerPar } from "../../../funciones-lineales/piezas/comun/rectas.jsx";

export { Acciones, BotonSeguir, Campo, CSS_DG, CSS_EA, CSS_FL, CSS_LIB, CSS_OF, CSS_PR, Conejo, Elige, Escena, Gato, Hoja, Ilustrado, Pizarra, Portada, PreguntaConjunto, PreguntaNumero, Progreso, RetroOF, Teo, barajar, num, useRonda } from "../../../funciones-lineales/piezas/comun/rectas.jsx";

export const CF = { a: "#B9A4FF", b: "#4FC9E0", c: "#F2C14E", h: "#F592CF", bien: "#4FC2B2", mal: "#F28B6A" };

export const cuad = ({ a, b = 0, c = 0 }) => (x) => a * x * x + b * x + c;
export function vertice(q) { const h = -q.b / (2 * q.a); return { h, k: cuad(q)(h) }; }
export function cortesX({ a, b = 0, c = 0 }) {
  const d = b * b - 4 * a * c;
  if (d < -1e-12) return [];
  if (Math.abs(d) < 1e-12) return [-b / (2 * a)];
  const r = Math.sqrt(d);
  return [(-b - r) / (2 * a), (-b + r) / (2 * a)].sort((u, v) => u - v);
}

const coef = (v, primero, letra) => {
  const s = v < 0 ? "-" : primero ? "" : "+";
  const m = Math.abs(v);
  const d = [1, 2, 3, 4, 5, 6, 8, 10, 12].find((q) => Math.abs(m * q - Math.round(m * q)) < 1e-9) ?? 1;
  const n = letra && m === 1 ? "" : d === 1 ? String(Math.round(m)) : `\\tfrac{${Math.round(m * d)}}{${d}}`;
  return { s, n };
};
/** TeX de ax² + bx + c, cada término con su color del plan. */
export function texCuad({ a, b = 0, c = 0 }, nombre = "f(x)") {
  const t = [];
  const A = coef(a, true, true); t.push(`${A.s}\\textcolor{${CF.a}}{${A.n}x^2}`);
  if (b) { const B = coef(b, false, true); t.push(`${B.s}\\textcolor{${CF.b}}{${B.n}x}`); }
  if (c) { const C = coef(c, false, false); t.push(`${C.s}\\textcolor{${CF.c}}{${C.n}}`); }
  return `${nombre ? nombre + " = " : ""}${t.join(" ")}`;
}

export const CSS_FC = `
.fc-ec { text-align: center; font-size: 21px; padding: 4px 4px 2px; color: #F4F5F7; }
.fc-ec--chica { font-size: 18px; }
.fc-tarjeta { display: grid; grid-template-columns: auto 1fr; gap: 10px; align-items: center; padding: 10px 12px; border-radius: 12px; background: #F6F1E7; color: #1c2a5c; box-shadow: 0 8px 20px rgba(0,0,0,.35); }
.fc-tarjeta p { margin: 0; font: 600 15px/1.4 Geist, Inter, sans-serif; }
.fc-tarjeta .katex { color: #1c2a5c; }
.fc-traza { stroke-dasharray: 1400; stroke-dashoffset: 1400; animation: fc-traza 1100ms cubic-bezier(.3,.8,.4,1) forwards; }
@keyframes fc-traza { to { stroke-dashoffset: 0; } }
@media (prefers-reduced-motion: reduce) { .fc-traza { animation: none; stroke-dashoffset: 0; } }
`;

const TECLAS_PUNTO = [["(", "(", "Abre paréntesis"], [",", ", ", "Coma que separa h de k"], [")", ")", "Cierra paréntesis"], ["−", "-", "Menos"], ["/", "/", "Fracción"], ["⌫", null, "Borrar"]];
const cerca = (a, b) => a != null && b != null && Math.abs(a - b) < 1e-7;
const verN = (v) => {
  if (Number.isInteger(v)) return String(v).replace("-", "−");
  const d = Math.round(v * 2); if (Math.abs(d / 2 - v) < 1e-9) return `${d < 0 ? "−" : ""}${Math.abs(d)}/2`;
  return String(Math.round(v * 100) / 100).replace(".", ",").replace("-", "−");
};

/**
 * Un punto (h, k) escrito, como el vértice (M1). Acepta «(3, −2)», «(3; −2)», fracciones.
 *   tipicos: [{ x, y, retro }] — los errores del plan con su retro propia (≤ 15 palabras).
 *   pistas: { soloUno, xBien, yBien, nada } — retros del tema para los casos de base.
 * onIntento({ x, y }) en cada intento legible (para dibujarlo en la pizarra).
 */
export function PreguntaPunto({ x, y, tipicos = [], pistas = {}, retroBien, onResuelta, onFallo, onIntento, etiqueta = "El vértice (h, k)", placeholder = "(h, k)" }) {
  const [texto, setTexto] = useState("");
  const [fallos, setFallos] = useState(0);
  const [retro, setRetro] = useState(null);
  const [hecha, setHecha] = useState(false);
  const ref = useRef(null);
  function fallar(t) { setFallos((f) => f + 1); onFallo?.(); setRetro({ estado: "mal", texto: t }); }
  function comprobar() {
    if (hecha) return;
    if (!texto.trim()) { setRetro({ estado: "mal", texto: "Escribe el punto con paréntesis: (h, k)." }); return; }
    const r = leerPar(texto);
    if (!r) { setRetro({ estado: "mal", texto: "No logro leerlo. Escríbelo así: (3, −2)." }); return; }
    if (r.solo != null) { fallar(pistas.soloUno ?? "Falta la otra coordenada: es un punto, (h, k)."); return; }
    onIntento?.({ x: r.x, y: r.y });
    if (cerca(r.x, x) && cerca(r.y, y)) { setHecha(true); setRetro({ estado: "bien", texto: retroBien ?? "Correcto." }); onResuelta?.({ ok: fallos === 0, respuesta: texto, vio: false }); return; }
    for (const t of tipicos) if (cerca(r.x, t.x) && cerca(r.y, t.y)) { fallar(t.retro); return; }
    if (cerca(r.x, y) && cerca(r.y, x) && x !== y) { fallar("Están al revés: primero h (la x), después k."); return; }
    if (x !== 0 && cerca(r.x, -x)) { fallar(pistas.signo ?? "Revisa el signo de h."); return; }
    if (cerca(r.x, x)) { fallar(pistas.xBien ?? "h está bien. k = f(h): reemplaza h en la función."); return; }
    if (cerca(r.y, y)) { fallar(pistas.yBien ?? "k está bien; revisa h."); return; }
    fallar(pistas.nada ?? "Ni h ni k. Empieza por h = −b/(2a).");
  }
  function ver() {
    const t = `(${verN(x)}, ${verN(y)})`;
    setHecha(true); setTexto(t);
    setRetro({ estado: "bien", texto: `La respuesta: ${t}. ${retroBien ?? ""}`.trim() });
    onResuelta?.({ ok: false, respuesta: "vio la respuesta", vio: true });
  }
  return (
    <div className="of-entrada">
      <Campo texto={texto} setTexto={setTexto} hecha={hecha} retro={retro} etiqueta={etiqueta} placeholder={placeholder} teclas={TECLAS_PUNTO} onEnter={comprobar} refCampo={ref} />
      <RetroOF estado={retro?.estado}>{retro?.texto}</RetroOF>
      <Acciones hecha={hecha} fallos={fallos} comprobar={comprobar} ver={ver} />
    </div>
  );
}
