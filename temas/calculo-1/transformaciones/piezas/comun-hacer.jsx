/*
 * CÁLCULO 1 · TRANSFORMACIONES · lo común de los Hacer de Gen (T4).
 *
 * Hilo (plan §1 y los Aprender X1–X7 de Noether): LA CURVA DE APROBACIÓN de la campaña. La
 * función vieja de todo el tema es √x (asimétrica: deja ver hacia dónde se mueve). Si todo el
 * país sube, la curva sube (f(x) + k); si la campaña arranca tarde, la curva se corre a la
 * DERECHA (f(x − h)). El estudiante sigue siendo el ANALISTA DE DATOS DE LA CAMPAÑA de T3.
 * Teo (zorro) trae los encargos; el conejo es el pasante que dibuja y se equivoca; el gato
 * comprueba con un número. Cifras de ejemplo, y se dice.
 *
 * Lo común NO se copia (paquete-de-tema.md, «Matemáticas reutilizables»): personajes, escena,
 * ronda, campos, botones, plano y pizarra vienen de Precálculo T9
 * (`temas/precalculo/funciones-lineales/piezas/comun/rectas.jsx`), que usa el plano de
 * Cálculo 1. El evaluador de expresiones (con √) es el de Cálculo 1 (`../../comun/revisar.js`).
 * Aquí solo vive lo NUEVO, sin cuento dentro (el contexto entra por props):
 *   transformar(g, pasos)   aplica pasos { tipo: "h"|"k"|"c"|"neg"|"negx"|"cx", v } en orden.
 *   mismaFuncion(texto, g)  ¿lo escrito es la misma función que g? (compara en una rejilla de
 *                           x, incluido dónde existe: √(−x) y −√x NO son la misma).
 *   <PreguntaFormula>       campo + teclas (√, x, paréntesis) + vista KaTeX + revisor por
 *                           función (M1), con errores típicos que son funciones.
 *   <Cadena>                dos máquinas ilustradas en cadena: la salida de g entra a f (X7).
 * Colores (plan-curso): lo de AFUERA (salida) violeta, lo de ADENTRO (entrada) cian, la
 * curva vieja gris a guiones, la nueva violeta llena; error coral. Nunca solo color: la
 * vieja va a guiones y cada curva lleva rótulo.
 */
import { useRef, useState } from "react";
import Formula from "../../../../src/mate/Formula.jsx";
import { evaluar } from "../../comun/revisar.js";
import { Acciones, Campo, Ilustrado, RetroOF } from "../../../precalculo/funciones-lineales/piezas/comun/rectas.jsx";
import { f as raiz } from "./comun-curva.js";

export * from "../../../precalculo/funciones-lineales/piezas/comun/rectas.jsx";
export { raiz };

export const PAPEL = "analista de datos de la campaña";

export const v = (n) => (Number.isInteger(n) ? String(n) : String(Math.round(n * 100) / 100).replace(".", ",")).replace("-", "−");

/* ─── Transformaciones como datos ─── */
export function paso1(g, { tipo, v: a }) {
  if (tipo === "h") return (x) => g(x - a);          // a la derecha a
  if (tipo === "k") return (x) => g(x) + a;          // sube a
  if (tipo === "c") return (x) => a * g(x);          // alarga vertical ×a
  if (tipo === "cx") return (x) => g(a * x);         // contrae horizontal ÷a
  if (tipo === "neg") return (x) => -g(x);           // espejo en el eje x
  if (tipo === "negx") return (x) => g(-x);          // espejo en el eje y
  return g;
}
export const transformar = (g, pasos) => pasos.reduce(paso1, g);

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
/* Lo escrito como función de x: acepta «y = …», «f(x) = …» o solo la expresión. */
export function leerFuncion(texto) {
  const lados = String(texto ?? "").split("=");
  const der = lados[lados.length - 1].trim();
  if (!der) return null;
  if (!Number.isFinite(evaluar(der, { x: 4.37 })) && !Number.isFinite(evaluar(der, { x: -4.37 })) && !Number.isFinite(evaluar(der, { x: 0.37 }))) return null;
  return (x) => evaluar(der, { x });
}
export const mismaFuncion = (texto, g) => { const h = leerFuncion(texto); return !!h && igualesFn(h, g); };

/* «2√(x−1)+3» → TeX para la vista previa. */
export function texFormula(s) {
  let t = String(s).replace(/\s+/g, "").replace(/\*/g, "·");
  let out = ""; let i = 0;
  while (i < t.length) {
    if (t[i] === "√" || t.startsWith("sqrt", i)) {
      i += t[i] === "√" ? 1 : 4;
      if (t[i] === "(") {
        let d = 0; let j = i;
        for (; j < t.length; j++) { if (t[j] === "(") d++; if (t[j] === ")") { d--; if (d === 0) break; } }
        out += `\\sqrt{${texFormula(t.slice(i + 1, j))}}`; i = j + 1; continue;
      }
      const m = /^[\d.,]+|^[a-z]/i.exec(t.slice(i));
      out += `\\sqrt{${m ? m[0] : "\\ "}}`; i += m ? m[0].length : 0; continue;
    }
    out += t[i]; i++;
  }
  return out.replace(/·/g, "\\cdot ").replace(/-/g, "−").replace(/,/g, "{,}");
}

const TECLAS_FORMULA = [["√", "√(", "Raíz cuadrada"], ["x", "x"], ["(", "(", "Abre paréntesis"], [")", ")", "Cierra paréntesis"], ["+", "+"], ["−", "-", "Menos"], ["·", "*", "Por"], ["/", "/", "Dividido"], ["x²", "^2", "Al cuadrado"], ["⌫", null, "Borrar"]];

/**
 * Una fórmula escrita (M1, respuesta abierta). Se corrige por FUNCIÓN, no por texto:
 * √(4x), 2√x y 2·√(x) son la misma.
 *   pedida: la función (x) => …   ·   mostrar: el texto de la respuesta («y = −√x»).
 *   tipicos: [{ g: (x) => …, retro }] — errores típicos que son otras funciones (≤ 15 palabras).
 * onIntento(fn|null) en cada intento legible (para dibujarlo encima); onResuelta una sola vez.
 */
export function PreguntaFormula({ pedida, mostrar, tipicos = [], retroBien, onResuelta, onFallo, onIntento, etiqueta = "Tu fórmula", placeholder = "y = √(x − 2) + 1" }) {
  const [texto, setTexto] = useState("");
  const [fallos, setFallos] = useState(0);
  const [retro, setRetro] = useState(null);
  const [hecha, setHecha] = useState(false);
  const ref = useRef(null);
  function fallar(t) { setFallos((f) => f + 1); onFallo?.(); setRetro({ estado: "mal", texto: t }); }
  function comprobar() {
    if (hecha) return;
    if (!texto.trim()) { setRetro({ estado: "mal", texto: "Escribe la fórmula, como y = √(x − 2) + 1." }); return; }
    const h = leerFuncion(texto);
    if (!h) { setRetro({ estado: "mal", texto: "No logro leerla. Usa la tecla √ y paréntesis: √(x − 2)." }); return; }
    onIntento?.(h);
    if (igualesFn(h, pedida)) { setHecha(true); setRetro({ estado: "bien", texto: retroBien ?? "Correcto." }); onResuelta?.({ ok: fallos === 0, respuesta: texto, vio: false }); return; }
    const t = tipicos.find((x) => igualesFn(h, x.g));
    fallar(t ? t.retro : "Esa curva no coincide. Compara dónde empieza y un punto más.");
  }
  function ver() {
    setHecha(true); setTexto(mostrar); onIntento?.(pedida);
    setRetro({ estado: "bien", texto: `La respuesta: ${mostrar}. ${retroBien ?? ""}`.trim() });
    onResuelta?.({ ok: false, respuesta: "vio la respuesta", vio: true });
  }
  return (
    <div className="of-entrada">
      <Campo texto={texto} setTexto={setTexto} hecha={hecha} retro={retro} etiqueta={etiqueta} placeholder={placeholder} teclas={TECLAS_FORMULA} onEnter={comprobar} refCampo={ref} />
      <div className="of-previa" aria-hidden="true">{texto.trim() ? <Formula tex={texFormula(texto)} /> : <span className="of-texto--2" style={{ fontSize: 14 }}>Aquí ves lo que escribes</span>}</div>
      <RetroOF estado={retro?.estado}>{retro?.texto}</RetroOF>
      <Acciones hecha={hecha} fallos={fallos} comprobar={comprobar} ver={ver} />
    </div>
  );
}

/*
 * <Cadena g="x + 1" f="x^2" entrada={2} medio={3} salida={9} fase="quieta|g|f|fin" orden="fg" />
 * Dos máquinas ilustradas en fila (X7): la bola entra a la PRIMERA, su salida viaja por el
 * tubo y entra a la SEGUNDA. orden "fg" = f(g(x)) (primero g); "gf" = g(f(x)) (primero f).
 */
export function Cadena({ f, g, entrada, medio = null, salida = null, fase = "quieta", orden = "fg", nf = "f", ng = "g" }) {
  const [p, s] = orden === "fg" ? [{ n: ng, r: g }, { n: nf, r: f }] : [{ n: nf, r: f }, { n: ng, r: g }];
  const ver = (x) => (x == null ? "?" : typeof x === "number" ? v(x) : x);
  const etapa = { quieta: 0, g: 1, f: 2, fin: 3 }[fase] ?? 0;
  return (
    <div className="tr-cadena" data-fase={fase} data-v={typeof entrada === "string" ? "1" : undefined} role="img"
      aria-label={`Entra ${ver(entrada)} a ${p.n}${etapa >= 2 ? `, sale ${ver(medio)} y entra a ${s.n}` : ""}${etapa >= 3 ? `, sale ${ver(salida)}` : ""}`}>
      <span className="tr-bola tr-bola--x" data-en={etapa}>{ver(entrada)}</span>
      <div className="tr-maq">
        <span className="tr-regla"><b>{p.n}</b><Formula tex={p.r} /></span>
        <Ilustrado id="sumadora" alto={78} />
      </div>
      <div className="tr-tubo" aria-hidden="true"><span className="tr-bola tr-bola--m" data-ve={etapa >= 2 ? "1" : undefined}>{ver(etapa >= 2 ? medio : null)}</span></div>
      <div className="tr-maq">
        <span className="tr-regla"><b>{s.n}</b><Formula tex={s.r} /></span>
        <Ilustrado id="sumadora" alto={78} />
      </div>
      <span className="tr-bola tr-bola--y" data-ve={etapa >= 3 ? "1" : undefined}>{ver(etapa >= 3 ? salida : null)}</span>
    </div>
  );
}

export const CSS_TR = `
.tr-formula { display: flex; align-items: center; justify-content: center; gap: 8px; flex-wrap: wrap; padding: 8px 10px; border-radius: 14px;
  background: #F6F1E7; color: #1c2a5c; box-shadow: 0 5px 0 #d9d0bf; }
.tr-formula .katex { font-size: 1.35em; color: #1c2a5c; }
.tr-formula small { font: 600 13px/1.3 Geist, Inter, sans-serif; color: #565C66; }
.tr-dato { display: grid; grid-template-columns: auto 1fr; gap: 10px; align-items: center; padding: 9px 12px; border-radius: 14px;
  background: linear-gradient(180deg, #1c2333, #161b27); border: 1.5px solid #34507a; }
.tr-dato p { margin: 0; }
.tr-frase { font-size: 15.5px; line-height: 1.4; color: #F4F5F7; }
.tr-chip { display: inline-flex; align-items: center; gap: 6px; padding: 3px 9px; border-radius: 10px; font: 700 14px/1.3 "Geist Mono", monospace; border: 1.5px solid #3A3F49; color: #F4F5F7; background: #1B1E24; }
.tr-cadena { display: grid; grid-template-columns: auto minmax(0,1fr) minmax(22px,auto) minmax(0,1fr) auto; align-items: end; gap: 3px; padding: 8px 4px 6px; border-radius: 16px;
  background: radial-gradient(120% 90% at 50% 0%, #24304a, #141824); border: 1px solid #3A3F49; }
.tr-maq { display: grid; justify-items: center; gap: 2px; min-width: 0; }
.tr-maq img { max-width: 100%; height: auto !important; }
.tr-regla { display: inline-flex; align-items: center; gap: 5px; padding: 2px 7px; border-radius: 9px; background: #F6F1E7; color: #1c2a5c; font-size: 14px; white-space: nowrap; }
.tr-regla b { font: 700 13px/1 "Geist Mono", monospace; color: #8a5a00; }
.tr-tubo { align-self: center; display: grid; place-items: center; min-height: 12px; margin-bottom: 22px; background: linear-gradient(180deg, transparent 42%, #8E94A0 42%, #5a6070 58%, transparent 58%); }
.tr-bola { display: inline-grid; place-items: center; white-space: nowrap; min-width: 34px; height: 34px; padding: 0 5px; border-radius: 17px; font: 700 15px/1 "Geist Mono", monospace; align-self: center; margin-bottom: 22px;
  transition: transform 600ms cubic-bezier(.3,.9,.4,1), opacity 400ms; }
.tr-bola--x { background: #0e3a44; color: #4FC9E0; border: 2px solid #4FC9E0; }
.tr-bola--x[data-en="1"], .tr-bola--x[data-en="2"], .tr-bola--x[data-en="3"] { opacity: .45; transform: translateX(6px) scale(.85); }
.tr-bola--m { position: relative; left: auto; top: auto; transform: scale(.2); opacity: 0; background: #3a2f10; color: #F2C14E; border: 2px solid #F2C14E; margin: 0; }
.tr-bola--m[data-ve="1"] { transform: none; opacity: 1; }
.tr-bola--y { background: #2a2147; color: #B9A4FF; border: 2px solid #B9A4FF; opacity: .25; }
.tr-bola--y[data-ve="1"] { opacity: 1; animation: tr-sale 520ms cubic-bezier(.3,.9,.4,1); }
@keyframes tr-sale { from { transform: translateX(-14px) scale(.6); } to { transform: none; } }
.tr-pasos { display: grid; gap: 6px; }
.tr-paso { display: grid; grid-template-columns: 30px 1fr; align-items: center; gap: 8px; min-height: 48px; padding: 6px 10px; border-radius: 12px; border: 2px solid #3A3F49;
  background: #1B1E24; color: #F4F5F7; font: 700 15.5px/1.3 Geist, Inter, sans-serif; text-align: left; cursor: pointer; touch-action: manipulation; }
.tr-paso[data-lugar] { border-color: #F2C14E; background: #2b2615; }
.tr-paso[data-activo="1"] { border-color: #4FC2B2; background: #183530; }
.tr-paso[data-mal="1"] { border-color: #F28B6A; background: #3a2420; }
.tr-paso:disabled { cursor: default; }
.tr-paso:focus-visible { outline: 3px solid #F2C14E; outline-offset: 2px; }
.tr-num { display: inline-grid; place-items: center; width: 28px; height: 28px; border-radius: 50%; border: 2px dashed #5a6378; font: 700 14px/1 "Geist Mono", monospace; color: #8E94A0; }
.tr-paso[data-lugar] .tr-num { border: 2px solid #F2C14E; color: #F2C14E; }
.tr-cadena[data-v="1"] { grid-template-columns: 1fr; justify-items: center; gap: 2px; padding: 10px 8px; }
.tr-cadena[data-v="1"] .tr-maq { grid-template-columns: auto auto; align-items: center; gap: 10px; }
.tr-cadena[data-v="1"] .tr-bola { margin: 0; }
.tr-cadena[data-v="1"] .tr-tubo { margin: 0; min-height: 40px; width: 100%; background: linear-gradient(90deg, transparent calc(50% - 5px), #8E94A0 calc(50% - 5px), #5a6070 calc(50% + 5px), transparent calc(50% + 5px)); }
.tr-cadena[data-v="1"] .tr-bola--x[data-en] { transform: none; }
@media (prefers-reduced-motion: reduce) { .tr-bola, .tr-bola--y[data-ve="1"] { transition: none; animation: none; } }
`;
