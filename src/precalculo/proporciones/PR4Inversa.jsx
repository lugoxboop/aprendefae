import { useEffect, useRef, useState } from "react";
import Aprender from "../comun/Aprender.jsx";
import { Autoexplicacion, Banda, EntradaMate, Enunciado, Ficha, M, Q, pegar } from "../comun/piezas.jsx";
import { AlaVista } from "../numeros-reales/N4Jerarquia.jsx";
import { AlaVistaTras } from "../polinomios/P2MonomioPolinomio.jsx";
import { PrediccionVista } from "../expresiones-racionales/R3Multiplicar.jsx";
import { FinTras, coma, suave, verAhora } from "../ecuaciones/Q2Lineales.jsx";
import { useSuave } from "./PR3Directa.jsx";
import { Teo } from "../../../temas/precalculo/proporciones/piezas/comun/delegacion.jsx";
import "../numeros-reales/numeros-reales.css";
import "./proporciones.css";

/*
 * T7 · P4 · Proporcionalidad inversa   concepto: precalculo/proporcionalidad-inversa   id: pc-pr-a04-inversa
 * Plan: temas/precalculo/proporciones/plan.md (P4). Subtema: razones-y-proporciones (sesión 30).
 * Bases: P2 proporción (y P3, para contrastar con la directa). Prepara P6 (regla de tres inversa).
 * Idea: x e y son inversamente proporcionales si x · y = k es constante; equivale a y = k ÷ x: si x se
 *   multiplica por un número, y se divide entre ese número.
 * Lo que confunde (plan, E-P4): «más delegados, más días de comida»; aplicar la directa por costumbre; y
 *   creer que todo lo que baja cuando la otra sube es inverso.
 * Formato (plan): PREDICE Y REVELA + SIMULADOR del rectángulo de área fija (plan §1: en la inversa no se usa
 *   la tabla con flechas iguales, se usa el rectángulo de lados x e y y área k, fiel a x · y = k).
 *   El rectángulo SIEMPRE se mueve por la curva y = k ÷ x: en cada cuadro de la animación el área es k
 *   (la esquina viaja sobre la hipérbola; nada de interpolar los dos lados por separado, que mentiría).
 *   P1 predice y revela (pr4-q1): 9 días para 8 delegados; llegan 4 → 6 días, no 13,5 (directa) ni 5 o 13.
 *   P2 simulador: × 2, ÷ 2, × 3, ÷ 3 a los delegados; los días reciben la operación contraria (rosa);
 *     la comida (72 raciones, ámbar) no cambia; transferencia abierta (pr4-q2: 16 días, 5 → 10 delegados: 8).
 *   P3 las tres agencias de Teo (pr4-q3): solo C tiene traductores · horas fijo (96); A y B bajan sin serlo.
 *   P4 tú solo (pr4-q4): 4 impresoras, 15 min → 6 impresoras: 10 min + el rectángulo + ficha.
 * Colores (plan §6): x cian (delegados, traductores, impresoras), y violeta (días, horas, minutos), la
 *   constante k = x · y ámbar (el área, la comida total); la operación en rosa; lo que rompe en coral.
 * Mascota (plan §6): Teo solo en P3, como el que trae las agencias; el rectángulo y la tabla sin mascota.
 * Números distintos de los Hacer de Gen (h03: 10/20/30 delegados y 120; h04: 12 → 20 delegados, 10 días;
 *   3 → 5 traductores, 10 días).
 * Respaldo: problema antes de la explicación (Kapur, 2014); el uso excesivo de lo lineal / directo en
 *   problemas inversos (Van Dooren, De Bock y Verschaffel, 2010; De Bock et al., 2007); modelo de área
 *   para la relación multiplicativa (Lamon, 2007); simulación con retroalimentación inmediata (de Jong y
 *   van Joolingen, 1998); varias representaciones con el mismo color (Ainsworth, 2006); autoexplicación
 *   (Chi, 1994); contrastar casos (Rittle-Johnson y Star, 2007).
 * Fuente: sílabo FIGO201I, sesión 30 (razones y proporciones; magnitudes inversamente proporcionales).
 *   Cifras inventadas.
 */

const LIN = "#4FC9E0", CUAD = "#B9A4FF", CTE = "#F2C14E";
const c = (col, t) => `\\textcolor{${col}}{${t}}`;
const X = (t) => c(LIN, t), Y = (t) => c(CUAD, t), K = (t) => c(CTE, t);

/*
 * El rectángulo de área fija: lados x (cian, abajo) e y (violeta, a la izquierda), área k en ámbar
 * con su cuadrícula de 1 × 1 (cada cuadrito = una unidad de k: 1 delegado · 1 día = 1 ración).
 * `x` es el valor que se anima; el alto sale de k ÷ x, así el área es k en todo momento.
 * `xt` es el valor final (los rótulos muestran números enteros, no los del camino).
 * `antes` = [x, y]: el contorno punteado del rectángulo anterior. `curva`: la curva y = k ÷ x.
 */
export function AreaK({ k, x, xt = x, maxX, maxY, rotX, rotY, antes = null, curva = false, dentro = null, etiqueta, W = 270, H = 220 }) {
  const iz = 44, de = 14, ar = 16, ab = 30;
  const sx = (v) => iz + (v / maxX) * (W - iz - de);
  const sy = (v) => H - ab - (v / maxY) * (H - ar - ab);
  const y = k / x, yt = k / xt;
  const ux = sx(1) - sx(0), uy = sy(0) - sy(1);
  const id = `pp-cel-${k}-${maxX}-${maxY}`;
  const pts = [];
  if (curva) {
    const x0 = k / maxY;
    for (let i = 0; i <= 60; i++) { const v = x0 + ((maxX - x0) * i) / 60; pts.push(`${sx(v).toFixed(1)},${sy(k / v).toFixed(1)}`); }
  }
  const anchoR = sx(x) - iz, altoR = sy(0) - sy(y);
  return (
    <div className="pp-area-caja">
    <svg className="pp-area" viewBox={`0 0 ${W} ${H}`} role="img" aria-label={etiqueta}>
      <defs>
        <pattern id={id} patternUnits="userSpaceOnUse" x={iz} y={sy(0)} width={ux} height={uy}>
          <path d={`M 0 0 H ${ux} M 0 0 V ${uy}`} className="pp-cel" />
        </pattern>
      </defs>
      <line className="pp-eje" x1={iz} x2={W - de} y1={sy(0)} y2={sy(0)} />
      <line className="pp-eje" x1={iz} x2={iz} y1={sy(0)} y2={ar - 6} />
      {curva && <polyline className="pp-hiper" points={pts.join(" ")} />}
      <rect className="pp-area-k" x={iz} y={sy(y)} width={anchoR} height={altoR} />
      <rect x={iz} y={sy(y)} width={anchoR} height={altoR} fill={`url(#${id})`} />
      {antes && <rect className="pp-antes" x={iz} y={sy(antes[1])} width={sx(antes[0]) - iz} height={sy(0) - sy(antes[1])} />}
      <circle className="pp-esquina" cx={sx(x)} cy={sy(y)} r="6" />
      <text className="pp-eje-num" x={iz - 6} y={sy(0) + 5} textAnchor="end">0</text>
      <text className="pp-eje-num pp-eje-y" x={iz - 6} y={sy(y) + 5} textAnchor="end">{coma(yt)}</text>
      <text className="pp-eje-num pp-eje-x" x={sx(x)} y={H - 8} textAnchor="middle">{coma(xt)}</text>
      {dentro && altoR > 26 && anchoR > String(dentro).length * 9.8 + 10 && (() => {
        /* Placa ámbar detrás del texto: tapa la cuadrícula y el contorno de «antes» que lo cruzaba. */
        const an = String(dentro).length * 9.8 + 10, cx = iz + anchoR / 2, cy = sy(y / 2);
        return <g><rect className="pp-area-placa" x={cx - an / 2} y={cy - 13} width={an} height={26} rx="5" /><text className="pp-area-txt" x={cx} y={cy + 6} textAnchor="middle">{dentro}</text></g>;
      })()}
    </svg>
    {/* Los nombres de los ejes van fuera del dibujo: dentro chocaban con el rectángulo cuando llega al borde. */}
    <p className="pp-ejes" aria-hidden="true"><span className="t-lin">→ {rotX}</span><span className="t-cuad">↑ {rotY}</span></p>
    </div>
  );
}

/* La tabla x · y · x · y: el producto en ámbar si es el mismo en todas las filas; si cambia, en coral. */
export function TablaP({ filas, colX, colY, etiqueta, sinK = false }) {
  const ps = filas.map(([x, y]) => x * y);
  const fijo = ps.every((v) => Math.abs(v - ps[0]) < 1e-9);
  return (
    <table className="pp-tk" data-fijo={fijo ? "1" : "0"} aria-label={etiqueta}>
      <thead><tr><th className="t-lin">x: {colX}</th><th className="t-cuad">y: {colY}</th><th className="pp-tk-q">x · y</th></tr></thead>
      <tbody>
        {filas.map(([x, y], i) => (
          <tr key={i}><td className="t-lin">{coma(x)}</td><td className="t-cuad">{coma(y)}</td><td className="pp-tk-q">{sinK ? "?" : coma(x * y)}</td></tr>
        ))}
      </tbody>
    </table>
  );
}

/* Anima x de `de` a `a` tras `ms` (al montar o cuando cambia `a`). */
function useLlegar(de, a, ms) {
  const [x, setX] = useState(de);
  useEffect(() => { const t = setTimeout(() => setX(a), suave() ? ms : 0); return () => clearTimeout(t); }, [a, ms]);
  return x;
}

/* Monta a sus hijos tras `ms` (sin movimiento reducido, al instante). */
function Tras({ ms, children }) {
  const [ver, setVer] = useState(false);
  useEffect(() => { const t = setTimeout(() => setVer(true), suave() ? ms : 0); return () => clearTimeout(t); }, [ms]);
  return ver ? children : null;
}

/* ── P1 · La comida de la delegación (predice y revela) ──────────────── */
function Revela1() {
  const xt = useLlegar(8, 12, 2300);
  const xv = useSuave(xt, 1100);
  return (
    <>
      <AreaK k={72} x={xv} xt={xt} maxX={14} maxY={11} rotX="delegados" rotY="días" antes={xt === 12 ? [8, 9] : null} curva={xt === 12}
        dentro={`${coma(xt)} · ${coma(72 / xt)} = 72`}
        etiqueta="Rectángulo de 8 delegados por 9 días: 72 cuadritos, uno por ración. Se estira a 12 delegados y baja a 6 días: siguen siendo 72 raciones." />
      <p className="pp-leyenda-arr"><span className="pp-cuadrito" aria-hidden="true" /> 1 cuadrito = la comida de 1 delegado en 1 día</p>
    </>
  );
}
function P1Comida({ listo }) {
  const q = Q("pr4-q1");
  const [op, setOp] = useState(null);
  const piz = useRef(null);
  useEffect(() => { if (op) { const t = verAhora(piz.current, "start", suave() ? 1400 : 30); return () => clearTimeout(t); } return undefined; }, [op]);
  return (
    <>
      <Enunciado q={q} datos={false} />
      <div className="pp-pred"><PrediccionVista q={q} onElegir={(o) => setOp((e) => e || o)} /></div>
      {op && (
        <div ref={piz} className="pc-pizarra pp-sim pp-entra" style={{ scrollMarginTop: 12, scrollMarginBottom: 96 }}>
          <span className="pc-rotulo">La comida es un rectángulo</span>
          <Revela1 />
        </div>
      )}
      {op && (
        <Tras ms={3400}><AlaVistaTras ms={900}>
          <p className="pc-porque">La comida no cambia: son <strong className="t-cte">72 raciones</strong>. Más delegados la gastan más rápido: <span className="pp-sin-corte">72 ÷ 12 = 6</span> días. El rectángulo se ensancha y baja, pero su área sigue igual.</p>
          <FinTras ms={1200} listo={listo} />
        </AlaVistaTras></Tras>
      )}
    </>
  );
}

/* ── P2 · Reparte la comida (simulador) ───────────────────────────────── */
const K2 = 72, MIN_X = 3, MAX_X = 18;
const OPS = [{ t: "× 2", f: 2 }, { t: "÷ 2", f: 1 / 2 }, { t: "× 3", f: 3 }, { t: "÷ 3", f: 1 / 3 }];
const contraria = (t) => (t[0] === "×" ? "÷" : "×") + t.slice(1);
const P2_RES = {
  respuesta: "8", pideFactorizada: false,
  alAcertar: "Eso: 5 · 16 = 80 raciones, y 80 ÷ 10 = 8 días. Los delegados × 2, los días ÷ 2.",
  errores: [
    { expresion: "32", codigo: "E-P4", mensaje: "32 es 16 · 2: la resolviste como directa. Con el doble de delegados, la comida dura la mitad." },
    { expresion: "11", codigo: "E-P2", mensaje: "11 resta 5 días porque llegaron 5 delegados. No se resta: la misma comida se reparte entre 10." },
    { expresion: "21", codigo: "E-P4", mensaje: "21 suma días, pero más delegados gastan la comida más rápido." },
    { expresion: "80", codigo: "E-P4", mensaje: "80 son las raciones: 5 · 16. Ahora repártelas entre los 10 delegados." },
    { expresion: "160", codigo: "E-P4", mensaje: "160 es 16 · 10. Las raciones son 5 · 16 = 80, y se reparten entre 10." },
  ],
  mensajes: { error: "Halla las raciones (5 · 16) y repártelas entre 10 delegados." },
};
function P2Simulador({ listo }) {
  const [x, setX] = useState(6);
  const [prev, setPrev] = useState(null); // { x, op }
  const [usadas, setUsadas] = useState([]);
  const [bien, setBien] = useState(false);
  const preg = useRef(null);
  const tabla = useRef(null);
  useEffect(() => { if (usadas.length) { const t = verAhora(tabla.current, "nearest", suave() ? 450 : 30); return () => clearTimeout(t); } return undefined; }, [usadas.length]);
  const listos = usadas.length >= 3 && usadas.some((t) => t[0] === "×") && usadas.some((t) => t[0] === "÷");
  useEffect(() => { if (listos) { const t = verAhora(preg.current, "start", suave() ? 1300 : 30); return () => clearTimeout(t); } return undefined; }, [listos]);
  const xv = useSuave(x, 700);
  const y = K2 / x;
  const aplicar = (o) => { const n = x * o.f; setPrev({ x, op: o.t }); setX(n); setUsadas((s) => [...s, o.t]); };
  const puede = (o) => { const n = x * o.f; return Number.isInteger(n) && n >= MIN_X && n <= MAX_X; };
  return (
    <>
      <p className="pc-contexto">Hay <strong className="t-cte">72 raciones</strong>. Cambia los delegados con los botones y mira qué les pasa a los días.</p>
      <div className="pc-pizarra pp-sim">
        <p className="pp-formula" aria-live="polite"><span className="pp-sin-corte"><M t={`${X(coma(x))} \\cdot ${Y(coma(y).replace(",", "{,}"))} = ${K(72)}`} /></span></p>
        <AreaK k={K2} x={xv} xt={x} maxX={MAX_X} maxY={24} rotX="delegados" rotY="días" curva
          dentro="72 raciones" H={230}
          etiqueta={`Rectángulo de ${x} delegados por ${coma(y)} días: el área sigue siendo 72 raciones. Su esquina va por la curva.`} />
        <div className="pp-ops" role="group" aria-label="Cambiar los delegados">
          {OPS.map((o) => (
            <button key={o.t} type="button" className="pc-boton pp-op" aria-label={`Delegados ${o.t.replace("×", "por").replace("÷", "entre")}`} disabled={!puede(o)} onClick={() => aplicar(o)}>{o.t}</button>
          ))}
        </div>
        {!listos && <p className="pp-nota">Toca los botones tres veces, con algún × y algún ÷.</p>}
        <table ref={tabla} style={{ scrollMarginBottom: 96 }} className="pp-tk pp-inv" data-fijo="1" aria-live="polite" aria-label={prev ? `Antes ${prev.x} delegados y ${coma(K2 / prev.x)} días; ahora ${x} delegados y ${coma(y)} días. Los delegados ${prev.op}, los días ${contraria(prev.op)}. El producto sigue en 72.` : `${x} delegados y ${coma(y)} días: 72 raciones.`}>
          <thead><tr><th className="t-lin">delegados</th><th className="t-cuad">días</th><th className="pp-tk-q">x · y</th></tr></thead>
          <tbody>
            {prev && <tr><td className="t-lin">{prev.x}</td><td className="t-cuad">{coma(K2 / prev.x)}</td><td className="pp-tk-q">72</td></tr>}
            {prev && (
              <tr className="pp-inv-op" key={`${prev.x}-${x}`}>
                <td><span className="pp-chip pp-entra">{prev.op}</span></td>
                <td><span className="pp-chip pp-entra">{contraria(prev.op)}</span></td>
                <td />
              </tr>
            )}
            <tr><td className="t-lin">{x}</td><td className="t-cuad">{coma(y)}</td><td className="pp-tk-q">72</td></tr>
          </tbody>
        </table>
      </div>
      <div ref={preg} style={{ scrollMarginTop: 12, scrollMarginBottom: 96 }}>
        {listos && (
          <>
            <div className="pp-aire"><Banda tipo="bien">Lo que se le hace a una, a la otra le toca lo contrario: <span className="pp-sin-corte">× 2</span> delegados, <span className="pp-sin-corte">÷ 2</span> días. Así <span className="pp-sin-corte">x · y</span> sigue en 72: eso es ser <strong>inversamente proporcionales</strong>.</Banda></div>
            <EntradaMate q={Q("pr4-q2")} ejercicio={P2_RES} teclas={false} placeholder="Un número" onBien={() => { setBien(true); listo(); }} />
          </>
        )}
      </div>
      {bien && (
        <AlaVistaTras ms={1300}>
          <div className="pc-pizarra pp-sim">
            <span className="pc-rotulo">Con la constante</span>
            <div className="pp-cuentas">
              <p><span className="pp-lado">Las raciones</span><span className="pp-sin-corte"><M t={`${K("k")} = ${X(5)} \\cdot ${Y(16)} = ${K(80)}`} /></span></p>
              <p><span className="pp-lado">10 delegados</span><span className="pp-sin-corte"><M t={`${Y("y")} = \\dfrac{${K(80)}}{${X(10)}} = ${Y(8)}`} /></span></p>
            </div>
          </div>
        </AlaVistaTras>
      )}
    </>
  );
}

/* ── P3 · Las tres agencias de Teo (¿cuál es inversa?) ────────────────── */
const AG = { A: [30, 25, 15], B: [36, 30, 18], C: [48, 24, 12] }, TRAD = [2, 4, 8];
function P3Agencias({ listo }) {
  const q = Q("pr4-q3");
  const [bien, setBien] = useState(false);
  const piz = useRef(null);
  useEffect(() => { if (bien) { const t = verAhora(piz.current, "start", suave() ? 1400 : 30); return () => clearTimeout(t); } return undefined; }, [bien]);
  return (
    <>
      <p className="pc-contexto">{pegar(`${q.rol} ${q.situacion}`)}</p>
      <div className="pc-fila-mascota pp-teo">
        <Teo tamano={60} titulo="Teo, el pasante" />
        <div className="pc-pizarra pp-cot-caja">
          <span className="pc-rotulo">Horas para traducir</span>
          <table className="pp-cot" aria-label="Horas que tarda cada agencia según los traductores. 2 traductores: A 30, B 36, C 48. 4 traductores: A 25, B 30, C 24. 8 traductores: A 15, B 18, C 12.">
            <thead><tr><th className="t-lin">traductores</th><th>A</th><th>B</th><th>C</th></tr></thead>
            <tbody>
              {TRAD.map((x, i) => (
                <tr key={x}><td className="t-lin">{x}</td>{["A", "B", "C"].map((l) => <td key={l} className="t-cuad">{AG[l][i]}</td>)}</tr>
              ))}
            </tbody>
          </table>
          <p className="pp-nota">Horas que tarda cada agencia.</p>
        </div>
      </div>
      <Autoexplicacion pregunta={q.pregunta} opciones={q.opciones} onBien={() => setBien(true)} />
      <div ref={piz} style={{ scrollMarginTop: 12, scrollMarginBottom: 96 }}>
        {bien && (
          <div className="pc-pizarra pp-sim pp-entra">
            <span className="pc-rotulo">Traductores · horas</span>
            <table className="pp-cot pp-cot-q" aria-label="Traductores por horas. A: 60, 100, 120. B: 72, 120, 144. C: 96, 96, 96.">
              <thead><tr><th className="t-lin">traductores</th><th>A</th><th>B</th><th>C</th></tr></thead>
              <tbody>
                {TRAD.map((x, i) => (
                  <tr key={x}><td className="t-lin">{x}</td>{["A", "B", "C"].map((l) => <td key={l} data-fijo={l === "C" ? "1" : "0"}>{x * AG[l][i]}</td>)}</tr>
                ))}
              </tbody>
            </table>
            <p className="pp-nota">En C, de 2 a 4 traductores (× 2) las horas pasan de 48 a 24 (÷ 2). En A y B bajan, pero no a la mitad.</p>
          </div>
        )}
      </div>
      {bien && (
        <AlaVistaTras ms={2600}>
          <p className="pc-porque">Si <span className="pp-sin-corte">x · y</span> es siempre <strong>k</strong>, entonces <span className="pp-sin-corte">y = k ÷ x</span>: si una se multiplica por 2, la otra se divide entre 2. Que una baje cuando la otra sube no basta: hay que mirar el producto.</p>
          <FinTras ms={1200} listo={listo} />
        </AlaVistaTras>
      )}
    </>
  );
}

/* ── P4 · Tú solo: las impresoras + ficha ─────────────────────────────── */
const P4_RES = {
  respuesta: "10", pideFactorizada: false,
  alAcertar: "Eso: 4 · 15 = 60 minutos de impresora, y 60 ÷ 6 = 10.",
  errores: [
    { expresion: "22.5", codigo: "E-P4", mensaje: "22,5 es 15 · 6 ÷ 4: la resolviste como directa. Con más impresoras se tarda menos, no más." },
    { expresion: "13", codigo: "E-P2", mensaje: "13 resta 2 minutos porque llegaron 2 impresoras. No se resta: se conserva el producto x · y." },
    { expresion: "17", codigo: "E-P4", mensaje: "17 suma minutos, pero con más impresoras se tarda menos." },
    { expresion: "60", codigo: "E-P4", mensaje: "60 es k = 4 · 15. Ahora repártelo entre las 6 impresoras." },
    { expresion: "90", codigo: "E-P4", mensaje: "90 es 15 · 6. La constante es 4 · 15 = 60, y se reparte entre 6." },
  ],
  mensajes: { error: "Halla k = x · y con las 4 impresoras y divídelo entre 6." },
};
function P4Solo({ listo }) {
  const [bien, setBien] = useState(false);
  return (
    <>
      <div className="pc-pizarra pp-sim">
        <span className="pc-rotulo">Las impresoras</span>
        <TablaP sinK={!bien} filas={bien ? [[4, 15], [6, 10]] : [[4, 15]]} colX="impresoras" colY="minutos"
          etiqueta={bien ? "Tabla: 4 impresoras, 15 minutos; 6 impresoras, 10 minutos; x por y da 60 en las dos." : "Tabla: 4 impresoras tardan 15 minutos; x por y, sin calcular."} />
      </div>
      <EntradaMate q={Q("pr4-q4")} ejercicio={P4_RES} teclas={false} placeholder="Un número" onBien={() => { setBien(true); listo(); }} />
      {bien && (
        <AlaVista>
          <div className="pc-pizarra pp-sim">
            <p className="pp-formula"><span className="pp-sin-corte"><M t={`${Y("y")} = \\dfrac{${K(60)}}{${X("x")}}`} /></span></p>
            <AreaInterp />
          </div>
          <Ficha titulo="Proporcionalidad inversa" boton="Ver la ficha: proporcionalidad inversa"
            definicion={<>Dos magnitudes <M t="x" /> e <M t="y" /> son <strong>inversamente proporcionales</strong> si su producto es constante: <span className="pp-sin-corte"><M t="x \cdot y = k" /></span>, con <M t="k \neq 0" />. Equivale a <span className="pp-sin-corte"><M t="y = \dfrac{k}{x}" /></span>: si <M t="x" /> se multiplica por un número, <M t="y" /> se divide entre ese número.</>}
            ejemplos={[
              { tex: `${X(8)} \\cdot ${Y(9)} = ${X(12)} \\cdot ${Y(6)} = ${K(72)}`, nota: "La comida: 72 raciones, para 8 o para 12 delegados." },
              { tex: `${X(2)} \\cdot ${Y(48)} = ${X(4)} \\cdot ${Y(24)} = ${K(96)}`, nota: "La agencia C: el doble de traductores, la mitad de horas." },
              { tex: `${Y("y")} = \\dfrac{${K(60)}}{${X("x")}}`, nota: "Las impresoras: 4 · 15 = 6 · 10 = 60." },
            ]}
            contraejemplos={[
              { tex: "30,\\ 25,\\ 15", nota: "La agencia A: baja, pero 60, 100 y 120 no son un producto fijo." },
              { tex: `${Y("y")} = ${K(3)} \\cdot ${X("x")}`, nota: "Directa: si una sube, la otra también sube." },
              { tex: "x + y = 50", nota: "Una sube y la otra baja, pero se conserva la suma, no el producto." },
            ]} />
        </AlaVista>
      )}
    </>
  );
}
function AreaInterp() {
  const xt = useLlegar(4, 6, 900);
  const xv = useSuave(xt, 1000);
  return (
    <AreaK k={60} x={xv} xt={xt} maxX={8} maxY={18} rotX="impresoras" rotY="minutos" antes={xt === 6 ? [4, 15] : null} curva
      dentro={`${coma(xt)} · ${coma(60 / xt)} = 60`}
      etiqueta="Rectángulo de 4 impresoras por 15 minutos que se ensancha a 6 impresoras y baja a 10 minutos: el área sigue en 60." />
  );
}

export const PR4 = {
  id: "pc-pr-a04-inversa",
  etiqueta: "precalculo/proporcionalidad-inversa",
  titulo: "Proporcionalidad inversa",
  pantallas: [
    { C: P1Comida, titulo: "La comida de la delegación" },
    { C: P2Simulador, titulo: "Reparte la comida" },
    { C: P3Agencias, titulo: "Las tres agencias" },
    { C: P4Solo, titulo: "Tú solo: las impresoras" },
  ],
};

export default function PR4Inversa(props) {
  return <Aprender rotulo="Proporciones · P4" titulo={PR4.titulo} etiqueta={PR4.etiqueta} pantallas={PR4.pantallas} {...props} />;
}
