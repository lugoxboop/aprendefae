import { useEffect, useRef, useState } from "react";
import Aprender from "../comun/Aprender.jsx";
import Mascota from "../../components/Mascota.jsx";
import PasoAPaso from "../comun/PasoAPaso.jsx";
import { Autoexplicacion, EntradaMate, Enunciado, Ficha, M, Q } from "../comun/piezas.jsx";
import { AlaVista } from "../numeros-reales/N4Jerarquia.jsx";
import { AlaVistaTras } from "../polinomios/P2MonomioPolinomio.jsx";
import { PrediccionVista } from "../expresiones-racionales/R3Multiplicar.jsx";
import { CTE, FinTras, LIN, suave, verAhora } from "./Q2Lineales.jsx";
import "../numeros-reales/numeros-reales.css";
import "./ecuaciones.css";

/*
 * Q10 · El discriminante   concepto: precalculo/discriminante   id: pc-ec-a10-discriminante
 * Plan: temas/precalculo/ecuaciones/plan.md (Q10). Subtema: cuadraticas (sesión 25).
 * Bases: Q9 (la fórmula cuadrática, precalculo/formula-cuadratica).
 * Idea: lo que va dentro de la raíz de la fórmula, D = b² − 4ac, decide ANTES de resolver cuántas
 *   soluciones reales hay: D > 0 dos (± da dos números distintos), D = 0 una (+√0 = −√0), D < 0 ninguna
 *   (ningún real al cuadrado da negativo).
 * Lo que confunde (plan): creer que toda cuadrática tiene dos soluciones. También el signo de −4ac.
 * Formato (plan): SIMULADOR con a, b y c; D cambia de signo y el número de soluciones (0, 1, 2) cambia en
 *   vivo, con la parábola como apoyo (anticipa el tema 10).
 *   P1 predice y revela (problema antes, ec10-q1): Teo dice que toda cuadrática tiene dos; en
 *      x² − 2x + 3 = 0 la fórmula pide √(−8); el gato busca un número que al cuadrado dé −8 y no hay; la
 *      curva y = x² − 2x + 3 nunca toca la línea del 0 → ninguna solución real. Nombre: discriminante.
 *   P2 simulador: a, b y c con deslizador y botones; D con sus números, el veredicto (2 · 1 · 0) y la
 *      parábola con los cortes marcados. Reto: encontrar las tres salidas. Autoexplicación (ec10-q2):
 *      ¿por qué con D = 0 sale una sola?
 *   P3 ejemplo completo: 2x² − 3x − 5 = 0 → D = 49 → dos (y se comprueba con la fórmula: 5/2 y −1);
 *      transferencia sobre el signo de −4ac (ec10-q3: 5x² + x − 7 = 0, a y c de signo contrario).
 *   P4 falta un paso: 4x² − 12x + 9 = 0, el estudiante escribe D = 0 (ec10-q4); la curva toca en 3/2.
 *   P5 tú solo: 3x² + 4x + 2 = 0 → 0 soluciones reales (ec10-q5) + camino y ficha.
 * Colores (plan §6): a y x² violeta, b cian (como la x), c ámbar; los cortes con la línea del 0 (las
 *   soluciones, valores de x) en cian. D, en tinta: no es un término de la ecuación. Nunca solo color:
 *   cada coeficiente lleva su nombre y cada veredicto su número.
 * Fidelidad (regla 10): la curva es y = ax² + bx + c dibujada con datos exactos; las soluciones son las x
 *   donde y = 0. Escala vertical libre (se dice: es apoyo, el tema 10 la estudia). «Ninguna» es «ninguna
 *   solución real», como en la fuente.
 * Mascotas: solo el gato que comprueba con números (P1), como en Q1–Q9. Teo es el pasante.
 * Números distintos de los Hacer de Gen (h07: x² − 6x + 5, x² − 4x + 4, x² + 2x + 5, 2x² + 3x + 4,
 *   −x² + 4x − 1) y de Q8–Q9.
 * Respaldo: predice y revela contra la intuición «siempre dos» (Tippett, 2010); simulador con
 *   representaciones vinculadas número–gráfica (Ainsworth, 2006; Mayer, principio multimedia); ejemplo
 *   que se retira con autoexplicación (Renkl y Atkinson, 2003; Chi y otros, 1994).
 * Fuente: Stewart, Redlin y Watson, Precálculo 6.ª ed., §1.5 («El discriminante»: D = b² − 4ac; si
 *   D > 0 hay dos soluciones reales distintas, si D = 0 una, si D < 0 ninguna real); sílabo FIGO201I,
 *   sesión 25. Cifras inventadas.
 */

export const CUAD = "#B9A4FF";
export const A = (n) => `\\textcolor{${CUAD}}{${n}}`;
export const B = (n) => `\\textcolor{${LIN}}{${n}}`;
export const C = (n) => `\\textcolor{${CTE}}{${n}}`;
const COL = { a: CUAD, b: LIN, c: CTE, x: LIN };
export const L = (t) => t.replace(/\\[a-zA-Z]+|x\^2|[abcx]/g, (m) => (m === "x^2" ? A("x^2") : m.length === 1 ? `\\textcolor{${COL[m]}}{${m}}` : m));
const fr = (n, d) => `\\dfrac{${n}}{${d}}`;
const O = "\\;\\text{o}\\;";
const t = (k, tex) => ({ k, tex });
const DISC = `D = ${L("b^2 - 4ac")}`;
const FORMULA = `${L("x")} = ${fr(L("-b \\pm \\sqrt{b^2 - 4ac}"), L("2a"))}`;
const TECLAS_NUM = [{ v: "−", l: "−", a: "Menos" }, { v: "⌫", l: "⌫", a: "Borrar" }];

/* La ecuación ax² + bx + c = 0 con sus números, término a término en su color. */
export function texEc(a, b, c) {
  const ta = `${a === 1 ? "" : a === -1 ? "-" : a}x^2`;
  const tb = b === 0 ? "" : ` ${b < 0 ? "-" : "+"} ${B(`${Math.abs(b) === 1 ? "" : Math.abs(b)}x`)}`;
  const tc = c === 0 ? "" : ` ${c < 0 ? "-" : "+"} ${C(Math.abs(c))}`;
  return `${A(ta)}${tb}${tc} = 0`;
}
const par = (n) => (n < 0 ? `(${n})` : `${n}`);
/* D = b² − 4ac con los números puestos (paréntesis en los negativos) y su valor. */
const texD = (a, b, c) => `D = ${B(`${par(b)}^2`)} - 4 \\cdot ${A(par(a))} \\cdot ${C(par(c))}`;
const valD = (a, b, c) => b * b - 4 * a * c;
const cuantas = (d) => (d > 0 ? 2 : d === 0 ? 1 : 0);
const VEREDICTO = {
  2: { k: "dos", icono: "2", titulo: "Dos soluciones reales", nota: "D > 0: la raíz existe y el ± da dos números distintos." },
  1: { k: "una", icono: "1", titulo: "Una solución real", nota: "D = 0: +√0 y −√0 son el mismo 0. El ± no separa nada." },
  0: { k: "ninguna", icono: "0", titulo: "Ninguna solución real", nota: "D < 0: ningún número real al cuadrado da negativo." },
};
const num = (n) => (n < 0 ? `−${-n}` : `${n}`);

/* ── La curva y = ax² + bx + c (apoyo): datos exactos, cortes con la línea del 0 marcados ── */
export function Parabola({ a, b, c, titulo, H = 170 }) {
  const W = 300, pad = 10;
  const h = -b / (2 * a), k = c - (b * b) / (4 * a);
  const lo = Math.min(k, 0), hi = Math.max(k, 0);
  const rango = Math.max(hi - lo, 4);
  const y0 = lo - 0.45 * rango, y1 = hi + 0.45 * rango;
  /* Ancho: las ramas salen por las esquinas del lado hacia donde abre la curva. */
  const w = Math.max(1.5, 1.12 * Math.sqrt(Math.abs((a > 0 ? y1 : y0) - k) / Math.abs(a)));
  const x0 = h - w, x1 = h + w;
  const sx = (x) => pad + ((x - x0) / (x1 - x0)) * (W - 2 * pad);
  const sy = (y) => pad + ((y1 - y) / (y1 - y0)) * (H - 2 * pad);
  const f = (x) => a * x * x + b * x + c;
  const pts = Array.from({ length: 81 }, (_, i) => { const x = x0 + ((x1 - x0) * i) / 80; return `${sx(x).toFixed(1)},${sy(f(x)).toFixed(1)}`; });
  const d = valD(a, b, c);
  const cortes = d > 0 ? [(-b - Math.sqrt(d)) / (2 * a), (-b + Math.sqrt(d)) / (2 * a)] : d === 0 ? [h] : [];
  const n = cortes.length;
  return (
    <svg className="ec10-curva" viewBox={`0 0 ${W} ${H}`} role="img"
      aria-label={titulo ?? `La curva y igual a la expresión ${n === 0 ? "no toca" : n === 1 ? "toca en un punto" : "corta en dos puntos"} la línea del 0.`}>
      <defs><clipPath id="ec10-marco"><rect x="0" y="0" width={W} height={H} rx="10" /></clipPath></defs>
      <g clipPath="url(#ec10-marco)">
        <line className="ec10-eje" x1="0" x2={W} y1={sy(0)} y2={sy(0)} />
        {(() => { /* El rótulo de la línea del 0 va donde no pise un corte. */
          const der = cortes.every((x) => sx(x) < W - 56), izq = cortes.every((x) => sx(x) > 56);
          /* Del lado contrario al que abre la curva: ahí, fuera de los cortes, no pasa la curva. */
          const abajo = (der || izq) ? a > 0 : a < 0; /* en medio, entre los cortes, la curva va del otro lado */
          const ty = abajo ? sy(0) + 17 : sy(0) - 8;
          return <text className="ec10-eje-txt" x={der ? W - 6 : izq ? 6 : W / 2} y={ty} textAnchor={der ? "end" : izq ? "start" : "middle"}>y = 0</text>;
        })()}
        <polyline className="ec10-par" points={pts.join(" ")} />
        {cortes.map((x) => <circle key={x} className="ec10-corte" cx={sx(x)} cy={sy(0)} r="7" />)}
      </g>
    </svg>
  );
}

function Veredicto({ d, vivo = false }) {
  const v = VEREDICTO[cuantas(d)];
  return (
    <p className="ec-veredicto ec10-veredicto" data-caso={v.k} aria-live={vivo ? "polite" : undefined}>
      <i aria-hidden="true">{v.icono}</i><span><strong>{v.titulo}</strong>{v.nota}</span>
    </p>
  );
}

function useFases(n, disparo, esperas) {
  const [fase, setFase] = useState(0);
  useEffect(() => {
    if (!disparo || fase >= n) return undefined;
    const tt = setTimeout(() => setFase((f) => f + 1), suave() ? esperas[fase] : 40);
    return () => clearTimeout(tt);
  }, [disparo, fase]); // eslint-disable-line react-hooks/exhaustive-deps
  return fase;
}

/* ── P1 · ¿Siempre dos? (predice y revela, problema antes) ─────────────── */
function P1SiempreDos({ listo }) {
  const q = Q("ec10-q1");
  const [elegida, setElegida] = useState(null);
  /* 1: la fórmula pide √(−8) · 2: el gato busca · 3: la curva */
  const fase = useFases(3, elegida, [1300, 2200, 2200]);
  const refs = [useRef(null), useRef(null), useRef(null)];
  useEffect(() => { if (fase >= 1) { const tt = verAhora(refs[fase - 1].current, fase === 1 ? "start" : "end", 100); return () => clearTimeout(tt); } return undefined; }, [fase]); // eslint-disable-line react-hooks/exhaustive-deps
  return (
    <>
      <div className="pc-pizarra ec-lista">
        <span className="pc-rotulo">La hoja de Teo</span>
        <p className="ec-centro ec-grande"><span className="ec-sin-corte"><M t={texEc(1, -2, 3)} /></span></p>
        <p className="ec-nota ec-centro-txt">«Toda cuadrática tiene dos soluciones: ya las saco con la fórmula».</p>
      </div>
      <Enunciado q={q} datos={false} />
      <PrediccionVista q={q} onElegir={(o) => setElegida((e) => e || o)} />
      <div ref={refs[0]} style={{ scrollMarginTop: 100, scrollMarginBottom: 96 }}>
        {fase >= 1 && (
          <div className="pc-pizarra ec-lista ec-entra">
            <span className="pc-rotulo">La fórmula, con sus números</span>
            <ol>
              <li><span className="ec-sin-corte"><M t={`${L("x")} = ${fr(`${B(2)} \\pm \\sqrt{${B(4)} - ${C(12)}}`, A(2))}`} /></span></li>
              <li><span className="ec-sin-corte"><M t={`${L("x")} = ${fr(`${B(2)} \\pm \\sqrt{-8}`, A(2))}`} /></span><span className="ec-op-neutra">4 − 12 = −8</span></li>
            </ol>
            <p className="ec-nota">Para seguir, hace falta <strong>√(−8)</strong>: un número que al cuadrado dé −8.</p>
          </div>
        )}
      </div>
      <div ref={refs[1]} style={{ scrollMarginBottom: 96 }}>
        {fase >= 2 && (
          <div className="pc-pizarra ec-lista ec-entra">
            <div className="pc-fila-mascota ec-gato">
              <Mascota especie="gato" puestos={["gafas"]} tamano={56} animo="tranquila" titulo="El gato, que comprueba con números" />
              <p className="ec-nota">Busca un número que al cuadrado dé −8:</p>
            </div>
            <p className="ec-centro ec10-pruebas"><span className="ec-sin-corte"><M t="(-3)^2 = 9" /></span><span className="ec-sin-corte"><M t="0^2 = 0" /></span><span className="ec-sin-corte"><M t="3^2 = 9" /></span></p>
            <p className="ec-nota">Positivo o negativo, al cuadrado da <strong>0 o más</strong>. Ningún número real sirve.</p>
          </div>
        )}
      </div>
      <div ref={refs[2]} style={{ scrollMarginBottom: 96 }}>
        {fase >= 3 && (
          <div className="pc-pizarra ec-lista ec-entra">
            <span className="pc-rotulo">La curva</span>
            <Parabola a={1} b={-2} c={3} titulo="La curva y igual a x al cuadrado menos 2x más 3 pasa por encima de la línea del 0 y nunca la toca." />
            <p className="ec-nota">Es y = x² − 2x + 3. Las soluciones son las x donde la curva toca <strong>y = 0</strong>. Esta pasa por encima: ninguna.</p>
          </div>
        )}
      </div>
      {fase >= 3 && (
        <AlaVistaTras ms={2000}>
          <p className="pc-porque">Teo no se equivocó en cuentas: esta ecuación no tiene soluciones reales. Lo de adentro de la raíz, <span className="ec-sin-corte"><M t={L("b^2 - 4ac")} /></span>, lo avisa antes de resolver. Se llama <strong>discriminante</strong>.</p>
          <FinTras ms={1200} listo={listo} />
        </AlaVistaTras>
      )}
    </>
  );
}

/* ── P2 · Simulador: mueve a, b y c ────────────────────────────────────── */
const VALORES_A = [-2, -1, 1, 2];
function Coef({ letra, color, valor, min, max, onCambio, nombre }) {
  return (
    <div className={`ec10-coef ec10-${letra}`}>
      <span className="ec10-coef-n" aria-hidden="true"><M t={`\\textcolor{${color}}{${letra}} = \\textcolor{${color}}{${valor}}`} /></span>
      <button type="button" className="pc-paso-btn" aria-label={`Bajar ${nombre}`} disabled={valor <= min} onClick={() => onCambio(valor - 1)}>−</button>
      <input type="range" min={min} max={max} step={1} value={valor} className="ec10-rango" style={{ accentColor: color }}
        aria-label={nombre} aria-valuetext={num(valor)} onChange={(e) => onCambio(Number(e.target.value))} />
      <button type="button" className="pc-paso-btn" aria-label={`Subir ${nombre}`} disabled={valor >= max} onClick={() => onCambio(valor + 1)}>+</button>
    </div>
  );
}
function P2Simulador({ listo }) {
  const [ia, setIa] = useState(2); /* a = 1 */
  const [b, setB] = useState(-2);
  const [c, setC] = useState(3);
  const [vistos, setVistos] = useState(() => new Set());
  const [movidas, setMovidas] = useState(0);
  const [bien, setBien] = useState(false);
  const a = VALORES_A[ia];
  const d = valD(a, b, c);
  const n = cuantas(d);
  useEffect(() => { setVistos((s) => (s.has(n) ? s : new Set([...s, n]))); }, [n]);
  const mover = (f) => (v) => { f(v); setMovidas((m) => m + 1); };
  const todas = vistos.size === 3;
  const pista = !todas && movidas >= 8 && !vistos.has(1);
  const cierre = useRef(null);
  const refPista = useRef(null);
  useEffect(() => { if (pista) { const tt = verAhora(refPista.current, "nearest", 120); return () => clearTimeout(tt); } return undefined; }, [pista]);
  useEffect(() => { if (todas) { const tt = verAhora(cierre.current, "start", 500); return () => clearTimeout(tt); } return undefined; }, [todas]);
  return (
    <>
      <p className="pc-contexto">Mueve <M t={A("a")} />, <M t={B("b")} /> y <M t={C("c")} />. Consigue las <strong>tres salidas</strong>: dos, una y ninguna solución.</p>
      <div className="pc-pizarra ec-sim ec10-sim">
        <p className="ec-centro"><span className="ec-sin-corte"><M t={texEc(a, b, c)} /></span></p>
        <Parabola a={a} b={b} c={c} H={140} />
        <p className="ec-centro ec10-d"><span className="ec-sin-corte"><M t={texD(a, b, c)} /></span> <span className="ec-sin-corte"><M t={`= ${d}`} /></span></p>
        <Veredicto d={d} vivo />
      </div>
      <div className="ec10-mandos">
        <Coef letra="a" color={CUAD} nombre="el coeficiente a" valor={a} min={-2} max={2}
          onCambio={mover((v) => setIa(VALORES_A.indexOf(v === 0 ? (a > 0 ? -1 : 1) : v)))} />
        <Coef letra="b" color={LIN} nombre="el coeficiente b" valor={b} min={-6} max={6} onCambio={mover(setB)} />
        <Coef letra="c" color={CTE} nombre="el coeficiente c" valor={c} min={-6} max={6} onCambio={mover(setC)} />
        <p className="ec-nota ec10-nota-a">a no puede ser 0: sin x² ya no es cuadrática.</p>
      </div>
      <ul className="ec10-reto" aria-label="Salidas encontradas">
        {[2, 1, 0].map((k) => (
          <li key={k} data-visto={vistos.has(k) ? "1" : "0"}><i aria-hidden="true">{k}</i>{VEREDICTO[k].k}<span className="ec10-ok">{vistos.has(k) ? ", hallada" : ", por hallar"}</span></li>
        ))}
      </ul>
      {pista && <p ref={refPista} style={{ scrollMarginBottom: 96 }} className="ec-nota ec10-pista">Pista para «una»: D = 0 pide b² = 4ac. Prueba <span className="ec-sin-corte">a = 1, b = 2, c = 1</span>.</p>}
      <div ref={cierre} style={{ scrollMarginTop: 100, scrollMarginBottom: 96 }}>
        {todas && (
          <div className="ec-entra">
            <Autoexplicacion q={Q("ec10-q2")} onBien={() => { if (!bien) { setBien(true); listo(); } }} />
          </div>
        )}
      </div>
    </>
  );
}

/* ── P3 · Ejemplo completo: 2x² − 3x − 5 = 0 ───────────────────────────── */
const P3_PASOS = [
  { partes: [t("e", texEc(2, -3, -5))], lectura: "2 x al cuadrado menos 3 x menos 5 igual a 0",
    porque: <>¿Cuántas soluciones tiene? Se leen los coeficientes, con su signo: <span className="ec-sin-corte"><M t={`${A("a")} = ${A(2)}`} /></span>, <span className="ec-sin-corte"><M t={`${B("b")} = ${B(-3)}`} /></span>, <span className="ec-sin-corte"><M t={`${C("c")} = ${C(-5)}`} /></span>.</> },
  { partes: [t("d1", `D = ${B(`${par(-3)}^2`)}`), { k: "br", br: true }, t("d1b", `- 4 \\cdot ${A(par(2))} \\cdot ${C(par(-5))}`)], lectura: "D igual a menos 3 al cuadrado menos 4 por 2 por menos 5",
    porque: "Cada letra de b² − 4ac se cambia por su número. Los negativos van entre paréntesis." },
  { partes: [t("d2", `D = ${B(9)} + 40`)], lectura: "D igual a 9 más 40",
    porque: "(−3)² = 9, positivo. Y −4 · 2 · (−5) = +40: a y c tienen signos contrarios, así que −4ac suma.",
    pregunta: Q("ec10-q3") },
  { partes: [t("d3", "D = 49 > 0")], lectura: "D igual a 49, mayor que 0",
    porque: "D es positivo: la raíz √49 existe, y el ± da dos números distintos." },
  { partes: [t("s", "\\text{Dos soluciones reales}")], lectura: "dos soluciones reales",
    porque: <>Se comprueba con la fórmula: <span className="ec-sin-corte"><M t={`${L("x")} = ${fr(`${B(3)} \\pm 7`, A(4))}`} /></span>, es decir 5/2 o −1. Dos, como avisó D.</> },
];
function P3Completo({ listo }) {
  return (
    <>
      <p className="pc-contexto">Antes de resolver, se cuentan las soluciones con <span className="ec-sin-corte"><M t={DISC} /></span>.</p>
      <div className="ec-pasos-largos ec9-pasos"><PasoAPaso pasos={P3_PASOS} onFin={listo} /></div>
    </>
  );
}

/* ── P4 · Falta un paso: D en 4x² − 12x + 9 = 0 ────────────────────────── */
const P4_RES = {
  respuesta: "0", pideFactorizada: false,
  alAcertar: "Eso: (−12)² = 144 y 4 · 4 · 9 = 144. 144 − 144 = 0.",
  errores: [
    { expresion: "288", codigo: "E-Q10a", mensaje: "c = 9 es positivo: −4 · 4 · 9 = −144, se resta. Queda 144 − 144." },
    { expresion: "-288", codigo: "E-Q10b", mensaje: "(−12)² es positivo: 144. Y luego se resta 4 · 4 · 9 = 144." },
    { expresion: "12", codigo: "E-Q10c", mensaje: "D es lo de adentro de la raíz, sin sacarla: b² − 4ac." },
    { expresion: "1", codigo: "E-Q10d", mensaje: "Eso es cuántas soluciones hay. Aquí se pide el número D = b² − 4ac." },
  ],
  mensajes: { error: "Cambia cada letra por su número: (−12)² − 4 · 4 · 9." },
};
function P4FaltaUno({ listo }) {
  const [bien, setBien] = useState(false);
  return (
    <>
      <div className="pc-pizarra ec-lista">
        <span className="pc-rotulo">Falta un paso</span>
        <p className="ec-centro"><span className="ec-sin-corte"><M t={texEc(4, -12, 9)} /></span></p>
        <ol>
          <li><span className="ec-sin-corte"><M t={texD(4, -12, 9)} /></span></li>
          <li><span className="ec-sin-corte"><M t={`D = ${bien ? "0" : "\\square"}`} /></span></li>
        </ol>
      </div>
      <EntradaMate q={Q("ec10-q4")} etiqueta="Tu respuesta" teclas={TECLAS_NUM} placeholder="Un número" ejercicio={P4_RES} onBien={() => setBien(true)} />
      {bien && (
        <AlaVistaTras ms={1200}>
          <div className="pc-pizarra ec-lista">
            <Veredicto d={0} />
            <ol>
              <li><span className="ec-sin-corte"><M t={`${L("x")} = ${fr(`${B(12)} \\pm \\sqrt{0}`, A(8))} = ${fr(B(12), A(8))} = ${fr(3, 2)}`} /></span></li>
            </ol>
            <Parabola a={4} b={-12} c={9} titulo="La curva y igual a 4x al cuadrado menos 12x más 9 toca la línea del 0 en un solo punto, x igual a 3 medios." />
            <p className="ec-nota">La curva toca la línea del 0 en un solo punto: x = 3/2.</p>
          </div>
          <FinTras ms={1200} listo={listo} />
        </AlaVistaTras>
      )}
    </>
  );
}

/* ── P5 · Tú solo + ficha ─────────────────────────────────────────────── */
const P5_RES = {
  respuesta: "0", pideFactorizada: false,
  alAcertar: "Eso: D = 16 − 24 = −8. Negativo: ninguna solución real.",
  revisor: (escrito) => {
    const s = String(escrito).replace(/−/g, "-").replace(/\s+/g, "");
    if (s === "0") return { estado: "bien" };
    if (s === "2") return { estado: "error", mensaje: "No siempre son dos. Calcula D = 4² − 4 · 3 · 2 y mira su signo." };
    if (s === "1") return { estado: "error", mensaje: "Una sola sale solo con D = 0. Calcula D = 4² − 4 · 3 · 2." };
    if (s === "-8") return { estado: "error", mensaje: "−8 es D. Con D negativo, ¿cuántas soluciones reales hay? Escribe 0, 1 o 2." };
    return { estado: "ilegible", mensaje: "Escribe cuántas soluciones reales hay: 0, 1 o 2." };
  },
};
function P5Solo({ listo }) {
  const [bien, setBien] = useState(false);
  return (
    <>
      <div className="pc-pizarra ec-sim">
        <span className="pc-rotulo">Tu ecuación</span>
        <p className="ec-centro ec-grande"><span className="ec-sin-corte"><M t={texEc(3, 4, 2)} /></span></p>
        <p className="ec-centro ec9-recuerda"><span className="ec10-para">Para contar:</span> <span className="ec-sin-corte"><M t={DISC} /></span></p>
      </div>
      <EntradaMate q={Q("ec10-q5")} etiqueta="Cuántas soluciones" teclas={TECLAS_NUM} placeholder="0, 1 o 2" ejercicio={P5_RES} onBien={() => { setBien(true); listo(); }} />
      {bien && (
        <AlaVista>
          <div className="pc-pizarra ec-lista">
            <span className="pc-rotulo">Un camino</span>
            <ol>
              <li><span className="ec-sin-corte"><M t={texD(3, 4, 2)} /></span></li>
              <li><span className="ec-sin-corte"><M t={`D = ${B(16)} - 24 = -8`} /></span></li>
            </ol>
            <Veredicto d={-8} />
            <Parabola a={3} b={4} c={2} titulo="La curva y igual a 3x al cuadrado más 4x más 2 pasa por encima de la línea del 0 sin tocarla." />
          </div>
          <Ficha titulo="El discriminante" boton="Ver la ficha: el discriminante"
            definicion={<>En <span className="ec-sin-corte"><M t={`${L("ax^2 + bx + c")} = 0`} /></span>, con <M t={`${L("a")} \\neq 0`} />, el discriminante es
              <span className="ec-def-f"><M t={DISC} /></span>
              <span className="ec-tres">
                <span>D &gt; 0: dos soluciones reales.</span>
                <span>D = 0: una solución real.</span>
                <span>D &lt; 0: ninguna solución real.</span>
              </span>
              Es lo de adentro de la raíz en la fórmula cuadrática.</>}
            ejemplos={[
              { tex: texEc(2, -3, -5), nota: "D = 9 + 40 = 49 > 0: dos (5/2 y −1)." },
              { tex: texEc(4, -12, 9), nota: "D = 144 − 144 = 0: una (3/2)." },
              { tex: texEc(1, -2, 3), nota: "D = 4 − 12 = −8 < 0: ninguna real." },
            ]}
            contraejemplos={[
              { tex: "D = -8", nota: "Mal: decir «dos soluciones» en x² − 2x + 3 = 0. Con D < 0, ninguna real." },
              { tex: "D = 144 + 144", nota: "Mal en 4x² − 12x + 9 = 0: c = 9 es positivo, así que −4ac resta." },
              { tex: `D = ${L("b - 4ac")}`, nota: "Mal: b va al cuadrado: b² − 4ac." },
            ]} />
        </AlaVista>
      )}
    </>
  );
}

export const Q10 = {
  id: "pc-ec-a10-discriminante",
  etiqueta: "precalculo/discriminante",
  titulo: "El discriminante",
  pantallas: [
    { C: P1SiempreDos, titulo: "Lo que dice Teo" },
    { C: P2Simulador, titulo: "Mueve a, b y c" },
    { C: P3Completo, titulo: "Contar antes de resolver" },
    { C: P4FaltaUno, titulo: "Te falta un paso" },
    { C: P5Solo, titulo: "Tú solo" },
  ],
};

export default function Q10Discriminante(props) {
  return <Aprender rotulo="Ecuaciones · Q10" titulo={Q10.titulo} etiqueta={Q10.etiqueta} pantallas={Q10.pantallas} {...props} />;
}
