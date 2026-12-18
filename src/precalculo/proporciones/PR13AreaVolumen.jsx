import { useEffect, useRef, useState } from "react";
import Aprender from "../comun/Aprender.jsx";
import { Autoexplicacion, Banda, EntradaMate, Enunciado, Ficha, M, Q, pegar } from "../comun/piezas.jsx";
import { AlaVista } from "../numeros-reales/N4Jerarquia.jsx";
import { AlaVistaTras } from "../polinomios/P2MonomioPolinomio.jsx";
import { PrediccionVista } from "../expresiones-racionales/R3Multiplicar.jsx";
import { FinTras, suave, verAhora } from "../ecuaciones/Q2Lineales.jsx";
import { Teo } from "../../../temas/precalculo/proporciones/piezas/comun/delegacion.jsx";
import "../numeros-reales/numeros-reales.css";
import "./proporciones.css";

/*
 * T7 · P13 · Unidades de área y volumen   concepto: precalculo/conversion-area-volumen
 *   id: pc-pr-a13-area-volumen
 * Plan: temas/precalculo/proporciones/plan.md (P13). Subtema: conversion-de-unidades (sesión 33).
 * Bases: P12 conversión de unidades (factor unitario).
 * Idea: 1 m² es un cuadrado de 1 m por 1 m. Al pasar a cm, CADA lado lleva su factor 100:
 *   1 m² = 100 cm · 100 cm = 10 000 cm². En volumen, tres lados: 1 m³ = 100³ cm³ = 1 000 000 cm³.
 *   El factor lineal se eleva al exponente de la unidad: (100 cm / 1 m)² es el factor unitario de P12
 *   usado dos veces.
 * Lo que confunde (plan, E-P11): usar el factor lineal (3 m² = 300 cm²); sumar los factores (200).
 * Formato (plan): PREDICE Y REVELA con un cuadrado de 1 m partido en cuadritos de 1 cm (100 × 100).
 *   P1 predice y revela (pr13-q1): el tablero de 1 m² en cm². Revelación: una fila de 100 cuadritos
 *      (con acercamiento a los primeros 10), las filas que bajan hasta 100 y la cuenta 100 · 100.
 *   P2 simulador «el factor se repite»: dos controles, el cambio de unidad (m→dm 10, m→cm 100,
 *      km→m 1 000) y la dimensión (longitud, área, volumen). La figura muestra un factor por lado;
 *      la cuenta escribe k, k · k o k · k · k. Transferencia abierta (pr13-q2): tanque de 2 m³ en dm³.
 *   P3 autoexplicación con Teo (pr13-q3): alfombra de 3 m × 2 m, Teo escribe 600 cm². Revelación: la
 *      alfombra en cm (300 × 200 = 60 000) y la tira de 600 cm² que dijo Teo, a escala.
 *   P4 tú solo (pr13-q4): caja de 0,2 m³ en cm³ → 200 000 + ficha.
 * Colores (plan §6, los de P12): la unidad de partida (m, km) cian; la de llegada (cm, dm, m) y el
 *   resultado violeta; el factor lineal (10, 100, 1 000) ámbar. Lo de Teo, con borde coral (error).
 * Mascota: ninguna en la cuadrícula (la figura sola); Teo solo en P3, donde se equivoca.
 * Números distintos de los Hacer de Gen (h12: 3 m², 0,5 m³, 1,8 km).
 * Fidelidad: la cuadrícula y la alfombra están a escala (1 unidad del SVG = 1 cm).
 * Respaldo: predice y revela contra la intuición (Tippett, 2010); representación de área como
 *   cuadrícula de unidades (Battista, 2007; Outhred y Mitchelmore, 2000); simulación para relaciones
 *   entre variables (de Jong y van Joolingen, 1998); autoexplicación (Aleven y Koedinger, 2002).
 * Fuente: sílabo FIGO201I, sesión 33 (conversión de unidades). Cifras inventadas.
 */

const LIN = "#4FC9E0", CUAD = "#B9A4FF", CTE = "#F2C14E";
const c = (col, t) => `\\textcolor{${col}}{${t}}`;
const par = (t) => c(LIN, t), lle = (t) => c(CUAD, t), fa = (t) => c(CTE, t);
const T = (s) => `\\text{${s}}`;
const miles = (n) => String(n).replace(/\B(?=(\d{3})+(?!\d))/g, "\u00A0");
const milesTex = (n) => miles(n).replace(/\u00A0/g, "\\,");

/* Cuenta de 0 a `hasta` en `ms` (de golpe si el sistema pide menos movimiento). */
function useCuenta(activo, hasta, ms) {
  const [n, setN] = useState(0);
  useEffect(() => {
    if (!activo) { setN(0); return undefined; }
    if (!suave()) { setN(hasta); return undefined; }
    let raf, t0;
    const paso = (t) => { t0 ??= t; const f = Math.min(1, (t - t0) / ms); setN(Math.max(1, Math.round(f * hasta))); if (f < 1) raf = requestAnimationFrame(paso); };
    raf = requestAnimationFrame(paso);
    return () => cancelAnimationFrame(raf);
  }, [activo, hasta, ms]);
  return n;
}

/*
 * Cuadricula: un cuadrado de 1 m a escala (1 unidad = 1 cm). fase 1: la primera fila de 100 cuadritos
 * de 1 cm (violeta) se traza de izquierda a derecha; fase 2: las filas bajan hasta llenar el cuadrado.
 * Las líneas cada 10 cm ayudan a contar. Exportada para T11 geometría.
 */
export function Cuadricula({ fase, etiqueta }) {
  const lineas = [];
  for (let i = 10; i < 100; i += 10) lineas.push(<line key={`v${i}`} x1={i} y1={0} x2={i} y2={100} />, <line key={`h${i}`} x1={0} y1={i} x2={100} y2={i} />);
  return (
    <svg className="p13-cuad" viewBox="-16 -16 120 120" role="img" aria-label={etiqueta}>
      <text className="p13-lado" x={50} y={-6} textAnchor="middle"><tspan className="p13-m">1 m</tspan> = <tspan className="p13-k">100</tspan> <tspan className="p13-u">cm</tspan></text>
      <text className="p13-lado" x={-6} y={50} textAnchor="middle" transform="rotate(-90 -6 50)"><tspan className="p13-m">1 m</tspan> = <tspan className="p13-k">100</tspan> <tspan className="p13-u">cm</tspan></text>
      <rect x={0} y={0} width={100} height={100} className="p13-fondo" />
      {fase >= 2 && <rect x={0} y={1} width={100} height={99} className="p13-filas" />}
      <g className="p13-rej">{lineas}</g>
      <rect x={0} y={0} width={100} height={100} className="p13-borde" />
      {fase >= 1 && <rect x={0} y={0} width={100} height={1} className="p13-fila" />}
    </svg>
  );
}

/* Acercamiento: los primeros 10 cm de la fila, cuadrito por cuadrito. */
function Lupa() {
  const ref = useRef(null);
  useEffect(() => { const t = verAhora(ref.current, "nearest", 300); return () => clearTimeout(t); }, []);
  return (
    <div ref={ref} style={{ scrollMarginBottom: 96 }} className="p13-lupa" role="img" aria-label="Acercamiento: los primeros 10 centímetros de la fila son 10 cuadritos de 1 centímetro de lado.">
      <span className="pc-rotulo">Lupa: primeros 10 cm</span>
      <div className="p13-lupa-fila" aria-hidden="true">{Array.from({ length: 10 }, (_, i) => <span key={i} style={{ animationDelay: `${i * 60}ms` }} />)}</div>
      <p className="p13-lupa-nota">cada cuadrito: 1 cm de lado, 1 cm²</p>
    </div>
  );
}

/* ── P1 · ¿Cuántos cm² mide 1 m²? (predice y revela) ────────────────── */
function P1Tablero({ listo }) {
  const q = Q("pr13-q1");
  const [op, setOp] = useState(null);
  const [fase, setFase] = useState(0);
  const piz = useRef(null);
  useEffect(() => {
    if (!op) return undefined;
    const ms = suave() ? 1 : 0;
    const t0 = verAhora(piz.current, "start", suave() ? 1400 : 30);
    const t1 = setTimeout(() => setFase(1), 1900 * ms);
    const t2 = setTimeout(() => setFase(2), 4300 * ms);
    const t3 = setTimeout(() => setFase(3), 7200 * ms);
    return () => [t0, t1, t2, t3].forEach(clearTimeout);
  }, [op]);
  const filas = useCuenta(fase >= 2, 100, 2600);
  return (
    <>
      <Enunciado q={q} />
      <div className="pp-pred"><PrediccionVista q={q} onElegir={(o) => setOp((e) => e || o)} /></div>
      <div ref={piz} style={{ scrollMarginTop: 12, scrollMarginBottom: 96 }}>
        {op && (
          <div className="pc-pizarra pp-sim p13-piz">
            <span className="pc-rotulo">En cuadritos de 1 cm</span>
            <Cuadricula fase={fase} etiqueta="Cuadrado de 1 metro de lado, 100 centímetros por lado. La primera fila tiene 100 cuadritos de 1 centímetro de lado; hay 100 filas: 10 000 centímetros cuadrados." />
            <p className="p13-cuenta" aria-live="polite">
              {fase >= 1 && <span className="pp-entra">Fila 1: <strong className="t-cte">100</strong> cuadritos</span>}
              {fase >= 2 && <span className="pp-entra"> · filas: <strong className="t-cte p13-num">{filas}</strong></span>}
            </p>
            {fase >= 1 && <Lupa />}
            {fase >= 3 && (
              <div className="p13-lineas pp-entra">
                <p className="pp-sin-corte"><M t={`${par(`1\\,${T("m")}^2`)} = ${par(`1\\,${T("m")}`)} \\cdot ${par(`1\\,${T("m")}`)}`} /></p>
                <p className="pp-sin-corte"><M t={`= ${fa(100)}\\,${lle(T("cm"))} \\cdot ${fa(100)}\\,${lle(T("cm"))}`} /></p>
                <p className="pp-sin-corte"><M t={`= ${lle(`10\\,000\\,${T("cm")}^2`)}`} /></p>
              </div>
            )}
          </div>
        )}
      </div>
      {fase >= 3 && (
        <AlaVistaTras ms={900}>
          <p className="pc-porque">Un lado mide 100 cm, pero 1 m² tiene <strong>dos</strong> lados. Cada uno se pasa a cm: 100 filas de 100 cuadritos. El 100 se usa dos veces: <strong className="pp-sin-corte">100 · 100 = 10&nbsp;000</strong>.</p>
          <FinTras ms={1200} listo={listo} />
        </AlaVistaTras>
      )}
    </>
  );
}

/* ── P2 · El factor se repite (simulador) ────────────────────────────── */
const CAMBIOS = [
  { k: 10, de: "m", a: "dm", boton: "m → dm" },
  { k: 100, de: "m", a: "cm", boton: "m → cm" },
  { k: 1000, de: "km", a: "m", boton: "km → m" },
];
const DIMS = [
  { n: 1, boton: "Longitud", nombre: "longitud" },
  { n: 2, boton: "Área", nombre: "área" },
  { n: 3, boton: "Volumen", nombre: "volumen" },
];
const sup = (n) => (n === 1 ? "" : `^${n}`);

/* Figura del simulador: segmento, cuadrado o cubo; en cada lado, «= k unidad» en ámbar. */
export function Figura({ n, k, de, a }) {
  const rot = (x, y, extra = {}) => (
    <text className="p13-lado p13-lado-s" x={x} y={y} textAnchor="middle" {...extra}><tspan className="p13-k">{miles(k)}</tspan> <tspan className="p13-u">{a}</tspan></text>
  );
  const etiqueta = n === 1
    ? `Segmento de 1 ${de}: ${miles(k)} ${a}.`
    : n === 2 ? `Cuadrado de 1 ${de} por lado: ${miles(k)} ${a} por un lado y ${miles(k)} ${a} por el otro.`
      : `Cubo de 1 ${de} por arista: ${miles(k)} ${a} de ancho, de alto y de fondo.`;
  return (
    <svg className="p13-fig" viewBox="0 0 220 160" role="img" aria-label={etiqueta}>
      {n === 1 && (
        <g key="s" className="pp-entra">
          <line x1={30} y1={82} x2={190} y2={82} className="p13-seg" />
          {k === 10 && Array.from({ length: 11 }, (_, i) => <line key={i} x1={30 + i * 16} y1={76} x2={30 + i * 16} y2={88} className="p13-tic" />)}
          <text className="p13-lado p13-lado-s" x={110} y={62} textAnchor="middle"><tspan className="p13-m">1 {de}</tspan></text>
          {rot(110, 114)}
        </g>
      )}
      {n === 2 && (
        <g key="c" className="pp-entra">
          <rect x={70} y={34} width={100} height={100} className="p13-cara" />
          {k === 10 && [1, 2, 3, 4, 5, 6, 7, 8, 9].map((i) => <g key={i} className="p13-rej"><line x1={70 + i * 10} y1={34} x2={70 + i * 10} y2={134} /><line x1={70} y1={34 + i * 10} x2={170} y2={34 + i * 10} /></g>)}
          <rect x={70} y={34} width={100} height={100} className="p13-borde" />
          {rot(120, 24)}
          {rot(58, 84, { transform: "rotate(-90 58 84)" })}
        </g>
      )}
      {n === 3 && (
        <g key="v" className="pp-entra">
          <polygon points="60,58 96,30 186,30 150,58" className="p13-cara p13-cara-arriba" />
          <polygon points="150,58 186,30 186,120 150,148" className="p13-cara p13-cara-lado" />
          <rect x={60} y={58} width={90} height={90} className="p13-cara" />
          <polyline points="60,58 96,30 186,30 186,120 150,148 60,148 60,58 150,58 186,30" className="p13-borde" />
          <line x1={150} y1={58} x2={150} y2={148} className="p13-borde" />
          {rot(105, 163)}
          {rot(48, 103, { transform: "rotate(-90 48 103)" })}
          {rot(182, 148, { transform: "rotate(-38 182 148)" })}
        </g>
      )}
    </svg>
  );
}

const P2_RES = {
  respuesta: "2000", pideFactorizada: false,
  alAcertar: "Eso: 1 m³ son 10 · 10 · 10, o sea 1 000 dm³. El tanque tiene 2 · 1 000 = 2 000 dm³.",
  errores: [
    { expresion: "20", codigo: "E-P11", mensaje: "20 usa el 10 una sola vez, como en una longitud. Un m³ tiene tres lados: el 10 va una vez por cada uno." },
    { expresion: "200", codigo: "E-P11", mensaje: "200 usa el 10 dos veces, como en un área. En volumen hay tres lados: 10 · 10 · 10." },
    { expresion: "60", codigo: "E-P11", mensaje: "60 suma tres veces el 10. Los factores de cada lado se multiplican: 10 · 10 · 10 = 1 000." },
    { expresion: "2", codigo: "E-P11", mensaje: "Si escribiste 2.000 con punto de miles, escríbelo sin punto: 2000. Si no, falta multiplicar por 10 · 10 · 10." },
    { expresion: "0.002", codigo: "E-P11", mensaje: "Dividiste. El dm es más pequeño que el m: salen MÁS dm³. Se multiplica por 10 · 10 · 10." },
  ],
  mensajes: { error: "Un m³ tiene tres lados de 1 m, y cada uno son 10 dm: 1 m³ = 10 · 10 · 10 dm³. Multiplica eso por 2." },
};
function P2Simulador({ listo }) {
  const [ci, setCi] = useState(1);
  const [n, setN] = useState(1);
  const [vistos, setVistos] = useState(["1-1"]);
  const [bien, setBien] = useState(false);
  const preg = useRef(null);
  const simu = useRef(null);
  const ver = (a, b) => { setCi(a); setN(b); verAhora(simu.current, "start", 60); setVistos((s) => (s.includes(`${a}-${b}`) ? s : [...s, `${a}-${b}`])); };
  const dimsVistas = new Set(vistos.map((v) => v.split("-")[1])).size;
  const listos = vistos.length >= 4 && dimsVistas === 3;
  useEffect(() => { if (listos) { const t = verAhora(preg.current, "start", suave() ? 1600 : 30); return () => clearTimeout(t); } return undefined; }, [listos]);
  const { k, de, a } = CAMBIOS[ci];
  const total = k ** n;
  const kk = Array.from({ length: n }, () => fa(milesTex(k))).join(" \\cdot ");
  return (
    <>
      <p className="pc-contexto">Elige un cambio de unidad y si mides una <strong>longitud</strong>, un <strong>área</strong> o un <strong>volumen</strong>. Mira cuántas veces se usa el <span className="t-cte">factor</span>.</p>
      <div ref={simu} className="pc-pizarra pp-sim p13-piz" style={{ scrollMarginTop: 8 }}>
        <div className="p13-grupo" role="group" aria-label="Cambio de unidad">
          {CAMBIOS.map((x, i) => <button key={x.boton} type="button" className="pc-opcion p13-b" aria-pressed={ci === i} onClick={() => ver(i, n)}>{x.boton}</button>)}
        </div>
        <div className="p13-grupo" role="group" aria-label="Qué se mide">
          {DIMS.map((d) => <button key={d.n} type="button" className="pc-opcion p13-b" aria-pressed={n === d.n} onClick={() => ver(ci, d.n)}>{d.boton}</button>)}
        </div>
        <div className="pp-cuentas p13-cuentas" aria-live="polite">
          <p><span className="pp-lado">{n === 1 ? "Una vez" : n === 2 ? "Dos veces" : "Tres veces"}</span><span className="pp-sin-corte p13-larga" key={`${ci}-${n}`}><span className="pp-entra"><M t={`${par(`1\\,${T(de)}${sup(n)}`)} = ${kk}\\,${lle(`${T(a)}${sup(n)}`)}`} /></span></span></p>
          <p><span className="pp-lado">Total</span><span className="pp-sin-corte" key={`t${ci}-${n}`}><span className="pp-entra"><M t={`${par(`1\\,${T(de)}${sup(n)}`)} = ${lle(`${milesTex(total)}\\,${T(a)}${sup(n)}`)}`} /></span></span></p>
        </div>
        <span className="pc-rotulo">{DIMS[n - 1].boton}: {n === 1 ? "1 factor" : `${n} factores`}</span>
        <Figura n={n} k={k} de={de} a={a} />
        {!listos && <p className="pp-nota">Prueba las tres medidas y al menos 4 combinaciones ({Math.min(vistos.length, 4)} de 4).</p>}
      </div>
      <div ref={preg} style={{ scrollMarginTop: 12, scrollMarginBottom: 96 }}>
        {listos && (
          <>
            <div className="pp-aire"><Banda tipo="bien">El factor de la longitud va una vez <strong>por cada lado</strong>: una vez en longitud, dos en área (<span className="pp-sin-corte">k · k = k²</span>) y tres en volumen (<span className="pp-sin-corte">k³</span>).</Banda></div>
            <EntradaMate q={Q("pr13-q2")} ejercicio={P2_RES} teclas={false} placeholder="Número" onBien={() => { setBien(true); listo(); }} />
          </>
        )}
      </div>
      {bien && (
        <AlaVistaTras ms={1300}>
          <div className="pc-pizarra pp-sim p13-piz">
            <span className="pc-rotulo">El tanque</span>
            <p className="p13-linea pp-sin-corte"><M t={`${par(`2\\,${T("m")}^3`)} = 2 \\cdot ${fa(10)} \\cdot ${fa(10)} \\cdot ${fa(10)}\\,${lle(`${T("dm")}^3`)}`} /></p>
            <p className="p13-linea pp-sin-corte"><M t={`= ${lle(`2\\,000\\,${T("dm")}^3`)}`} /></p>
          </div>
        </AlaVistaTras>
      )}
    </>
  );
}

/* ── P3 · La alfombra de Teo (autoexplicación) ───────────────────────── */
/* La alfombra a escala (1 unidad = 1 cm): 300 × 200 cm, en 6 cuadrados de 1 m², y la tira de Teo (600 cm²: 6 cm × 100 cm). */
function Alfombra({ teo }) {
  const m = [];
  for (let i = 0; i < 3; i++) for (let j = 0; j < 2; j++) m.push([i * 100, j * 100]);
  return (
    <svg className="p13-alf" viewBox="-30 -26 340 254" role="img"
      aria-label="Alfombra de 300 centímetros por 200: seis cuadrados de 1 metro cuadrado, cada uno de 10 000 centímetros cuadrados. Total 60 000. La tira de 600 centímetros cuadrados que escribió Teo es una franja de 6 centímetros por 1 metro.">
      <text className="p13-lado p13-lado-a" x={150} y={-8} textAnchor="middle"><tspan className="p13-m">3 m</tspan> = <tspan className="p13-u">300 cm</tspan></text>
      <text className="p13-lado p13-lado-a" x={-10} y={100} textAnchor="middle" transform="rotate(-90 -10 100)"><tspan className="p13-m">2 m</tspan> = <tspan className="p13-u">200 cm</tspan></text>
      {m.map(([x, y], i) => (
        <g key={i} className="p13-metro" style={{ animationDelay: `${(suave() ? 1500 : 0) + i * 220}ms` }}>
          <rect x={x} y={y} width={100} height={100} className="p13-cara" />
          <text x={x + 50} y={y + 58} textAnchor="middle" className="p13-diez">10 000</text>
        </g>
      ))}
      <rect x={0} y={0} width={300} height={200} className="p13-borde" />
      {teo && <rect x={0} y={0} width={100} height={6} className="p13-teo" />}
    </svg>
  );
}
function P3Teo({ listo }) {
  const q = Q("pr13-q3");
  const [bien, setBien] = useState(false);
  const [teo, setTeo] = useState(false);
  const piz = useRef(null);
  useEffect(() => {
    if (!bien) return undefined;
    const t = verAhora(piz.current, "start", suave() ? 1400 : 30);
    const t2 = setTimeout(() => setTeo(true), suave() ? 3400 : 0);
    return () => { clearTimeout(t); clearTimeout(t2); };
  }, [bien]);
  return (
    <>
      <p className="pc-contexto">{pegar(`${q.rol} ${q.situacion}`)}</p>
      <div className="pc-fila-mascota pp-teo">
        <Teo tamano={60} titulo="Teo, el pasante" />
        <div className="pc-pizarra pp-razon-grande p13-teo-piz" aria-label="La cuenta de Teo: 6 metros cuadrados por 100 igual a 600 centímetros cuadrados.">
          <span className="pc-rotulo">La cuenta de Teo</span>
          <p className="pp-centro p13-libreta pp-sin-corte"><M t={`6\\,${T("m")}^2 \\cdot 100 = 600\\,${T("cm")}^2`} /></p>
        </div>
      </div>
      <Autoexplicacion pregunta={q.pregunta} opciones={q.opciones} onBien={() => setBien(true)} />
      <div ref={piz} style={{ scrollMarginTop: 12, scrollMarginBottom: 96 }}>
        {bien && (
          <div className="pc-pizarra pp-sim p13-piz">
            <span className="pc-rotulo">La alfombra en cm²</span>
            <Alfombra teo={teo} />
            {teo && <p className="p13-teo-nota pp-entra"><span className="p13-teo-m" aria-hidden="true" /> Los 600 cm² de Teo: una tira de 6 cm por 1 m.</p>}
            <div className="p13-lineas">
              <p className="pp-sin-corte"><M t={`${par(`6\\,${T("m")}^2`)} = 6 \\cdot ${fa(100)} \\cdot ${fa(100)}\\,${lle(`${T("cm")}^2`)}`} /></p>
              <p className="pp-sin-corte"><M t={`= ${lle(`60\\,000\\,${T("cm")}^2`)}`} /></p>
            </div>
          </div>
        )}
      </div>
      {teo && (
        <AlaVistaTras ms={1200}>
          <p className="pc-porque">300 cm · 200 cm = 60 000 cm²: seis cuadrados de 10 000. Con un solo 100, Teo pasó a cm un lado y dejó el otro en metros: su alfombra es la tira.</p>
          <FinTras ms={1200} listo={listo} />
        </AlaVistaTras>
      )}
    </>
  );
}

/* ── P4 · Tú solo + ficha ─────────────────────────────────────────────── */
const P4_RES = {
  respuesta: "200000", pideFactorizada: false,
  alAcertar: "Eso: 0,2 · 100 · 100 · 100 da 200 000 cm³.",
  errores: [
    { expresion: "20", codigo: "E-P11", mensaje: "20 usa el 100 una sola vez, como en una longitud. Un m³ tiene tres lados: 100 · 100 · 100." },
    { expresion: "2000", codigo: "E-P11", mensaje: "2 000 usa el 100 dos veces, como en un área. En volumen son tres lados: 100 · 100 · 100." },
    { expresion: "200", codigo: "E-P11", mensaje: "Si escribiste 200.000 con punto de miles, escríbelo sin punto: 200000. Si no, 200 usa el factor 1 000: de m a cm el factor es 100, tres veces." },
    { expresion: "60", codigo: "E-P11", mensaje: "60 suma tres veces el 100. Los factores de cada lado se multiplican: 100 · 100 · 100." },
    { expresion: "0.0000002", codigo: "E-P11", mensaje: "Dividiste. El cm es más pequeño que el m: salen MÁS cm³. Se multiplica." },
  ],
  mensajes: { error: "1 m³ = 100 · 100 · 100 cm³ = 1 000 000 cm³. Multiplica 0,2 por eso." },
};
function P4Solo({ listo }) {
  const [bien, setBien] = useState(false);
  return (
    <>
      <EntradaMate q={Q("pr13-q4")} ejercicio={P4_RES} teclas={false} placeholder="Número" onBien={() => { setBien(true); listo(); }} />
      {bien && (
        <AlaVista>
          <div className="pc-pizarra pp-sim p13-piz">
            <span className="pc-rotulo">La caja</span>
            <p className="p13-linea pp-sin-corte"><M t={`${par(`0{,}2\\,${T("m")}^3`)} = 0{,}2 \\cdot ${fa(100)} \\cdot ${fa(100)} \\cdot ${fa(100)}\\,${lle(`${T("cm")}^3`)}`} /></p>
            <p className="p13-linea pp-sin-corte"><M t={`= ${lle(`200\\,000\\,${T("cm")}^3`)}`} /></p>
            <div className="pp-cuentas">
              <p><span className="pp-lado">Lados</span><span>tres: el 100 va tres veces</span></p>
              <p><span className="pp-lado">Sentido</span><span>el cm³ es muy pequeño: salen muchos</span></p>
            </div>
          </div>
          <Ficha titulo="Unidades de área y volumen" boton="Ver la ficha: área y volumen"
            definicion={<>Si <span className="pp-sin-corte">1 <span className="t-lin">m</span> = <span className="t-cte">100</span> <span className="t-cuad">cm</span></span>, cada lado lleva ese factor. En <strong>área</strong> hay dos lados y en <strong>volumen</strong> tres: el factor de la longitud se eleva al exponente de la unidad.
              <span className="p13-def-f"><span className="pp-sin-corte"><M t={`1\\,${T("m")}^2 = 100^2\\,${T("cm")}^2`} /></span> <span className="pp-sin-corte"><M t={`= 10\\,000\\,${T("cm")}^2`} /></span></span>
              <span className="p13-def-f"><span className="pp-sin-corte"><M t={`1\\,${T("m")}^3 = 100^3\\,${T("cm")}^3`} /></span> <span className="pp-sin-corte"><M t={`= 1\\,000\\,000\\,${T("cm")}^3`} /></span></span></>}
            ejemplos={[
              { tex: `6\\ ${T("m")}^2 = 6 \\cdot 100 \\cdot 100\\ ${T("cm")}^2`, nota: "La alfombra: 60 000 cm², como 300 cm · 200 cm." },
              { tex: `2\\ ${T("m")}^3 = 2 \\cdot 10^3\\ ${T("dm")}^3`, nota: "El tanque: 2 000 dm³. De m a dm el factor es 10, tres veces." },
              { tex: `1\\ ${T("km")}^2 = 1\\,000^2\\ ${T("m")}^2`, nota: "Un km² son 1 000 000 m²." },
            ]}
            contraejemplos={[
              { tex: `6\\ ${T("m")}^2 = 600\\ ${T("cm")}^2`, nota: "Mal: usa el 100 una sola vez, como si fuera una longitud." },
              { tex: `1\\ ${T("m")}^2 = 200\\ ${T("cm")}^2`, nota: "Mal: los factores de los dos lados se multiplican, no se suman." },
              { tex: `1\\ ${T("m")}^3 = 300\\ ${T("cm")}^3`, nota: "Mal: el exponente 3 no multiplica al 100; dice cuántas veces va el 100." },
            ]} />
        </AlaVista>
      )}
    </>
  );
}

export const PR13 = {
  id: "pc-pr-a13-area-volumen",
  etiqueta: "precalculo/conversion-area-volumen",
  titulo: "Unidades de área y volumen",
  pantallas: [
    { C: P1Tablero, titulo: "¿Cuántos cm² mide 1 m²?" },
    { C: P2Simulador, titulo: "El factor se repite" },
    { C: P3Teo, titulo: "La alfombra de Teo" },
    { C: P4Solo, titulo: "Tú solo: la caja" },
  ],
};

export default function PR13AreaVolumen(props) {
  return <Aprender rotulo="Proporciones · P13" titulo={PR13.titulo} etiqueta={PR13.etiqueta} pantallas={PR13.pantallas} {...props} />;
}
