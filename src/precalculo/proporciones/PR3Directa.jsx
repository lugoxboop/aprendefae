import { useEffect, useRef, useState } from "react";
import Aprender from "../comun/Aprender.jsx";
import { Autoexplicacion, Banda, EntradaMate, Enunciado, Ficha, M, Q, pegar } from "../comun/piezas.jsx";
import { AlaVista } from "../numeros-reales/N4Jerarquia.jsx";
import { AlaVistaTras } from "../polinomios/P2MonomioPolinomio.jsx";
import { PrediccionVista } from "../expresiones-racionales/R3Multiplicar.jsx";
import { FinTras, coma, suave, verAhora } from "../ecuaciones/Q2Lineales.jsx";
import { Teo } from "../../../temas/precalculo/proporciones/piezas/comun/delegacion.jsx";
import "../numeros-reales/numeros-reales.css";
import "./proporciones.css";

/*
 * T7 · P3 · Proporcionalidad directa   concepto: precalculo/proporcionalidad-directa   id: pc-pr-a03-directa
 * Plan: temas/precalculo/proporciones/plan.md (P3). Subtema: razones-y-proporciones (sesión 30).
 * Bases: P2 proporción. Prepara T9 (funciones lineales: y = kx es la recta por el origen).
 * Idea: x e y son directamente proporcionales si y ÷ x = k es constante; equivale a y = k · x, y su
 *   gráfica es una recta que pasa por el origen (0 de x, 0 de y).
 * Lo que confunde (plan, E-P3): creer que todo lo que crece junto es proporcional (tarifa con arranque).
 * Formato (plan): SIMULADOR (relación entre variables): deslizas la tarifa k y los km; la tabla con
 *   y ÷ x y la recta cambian en vivo; un interruptor agrega el arranque y la recta deja de pasar por 0.
 *   Antes, problema antes de la explicación (predice y revela); después, el porqué del origen y tú solo.
 *   P1 predice y revela (pr3-q1): 30 mil de arranque + 5 mil por km; 4 km = 50 mil → ¿8 km? 70, no 100.
 *   P2 simulador: k (2–8), x (0–10) y el arranque; transferencia abierta (pr3-q2: 3 km = 18 mil → 11 km = 66).
 *   P3 las tres cotizaciones de Teo (pr3-q3): solo B tiene y ÷ x fijo; las tres rectas, solo B sale del 0.
 *   P4 tú solo (pr3-q4): 6 escarapelas = 15 mil → k = 2,5 + la tabla y = 2,5x + ficha.
 * Colores (plan §6): x cian (km, credenciales, escarapelas), y violeta (miles de pesos), la constante k
 *   ámbar; lo que rompe la proporción (el arranque, y ÷ x que cambia) en coral. Rosa no se usa aquí.
 * Mascota (plan §6): Teo solo en P3, como el que trae las cotizaciones; la tabla y la recta sin mascota.
 * Números distintos de los Hacer de Gen (h03: arroz 3 kg, taxi 4 + 3 por km, gasolina 12 km/l,
 *   hotel 100 + 50 de aseo; h04).
 * Fidelidad (regla 10): la recta se dibuja con los valores exactos (y = b + k·x); los cocientes se
 *   redondean a dos decimales solo para mostrarlos (12,5 y 8,75 son exactos).
 * Respaldo: problema antes de la explicación (Kapur, 2014); la confusión «crecen juntas = proporcional»
 *   (Van Dooren, De Bock y Verschaffel, 2010, sobre el uso excesivo de lo lineal); simulación con
 *   retroalimentación inmediata (de Jong y van Joolingen, 1998); varias representaciones en la misma
 *   pantalla con el mismo color (Ainsworth, 2006; Mayer, contigüidad); autoexplicación (Chi, 1994).
 * Fuente: sílabo FIGO201I, sesión 30 (razones y proporciones; magnitudes proporcionales). Cifras inventadas.
 */

const LIN = "#4FC9E0", CUAD = "#B9A4FF", CTE = "#F2C14E";
const c = (col, t) => `\\textcolor{${col}}{${t}}`;
const X = (t) => c(LIN, t), Y = (t) => c(CUAD, t), K = (t) => c(CTE, t);
export const ctex = (v) => coma(v).replace(",", "{,}");

/* Un número que se mueve hasta su valor nuevo (regla 7: nada cambia de golpe). */
export function useSuave(v, ms = 520) {
  const [d, setD] = useState(v);
  const ref = useRef(v);
  useEffect(() => {
    if (!suave()) { ref.current = v; setD(v); return undefined; }
    const a = ref.current, t0 = performance.now();
    let raf = 0;
    const paso = (t) => {
      const p = Math.min(1, (t - t0) / ms), e = 1 - (1 - p) ** 3;
      ref.current = a + (v - a) * e; setD(ref.current);
      if (p < 1) raf = requestAnimationFrame(paso);
    };
    raf = requestAnimationFrame(paso);
    return () => cancelAnimationFrame(raf);
  }, [v, ms]);
  return d;
}

/*
 * La recta: y = b + k · x en unos ejes con el origen marcado. `rectas` = [{ k, b, tipo }] donde
 * tipo "directa" (violeta, sale del 0) u "otra" (gris, con su arranque en coral). Sin mascota.
 */
function Recta({ rectas, xMax, yMax, rotX, rotY = "miles de $", punto = null, etiqueta, rotulos = null, radio = 5.5 }) {
  const W = 270, H = 200, iz = 40, de = 14, ar = 14, ab = 30;
  const sx = (x) => iz + (x / xMax) * (W - iz - de);
  const sy = (y) => H - ab - (y / yMax) * (H - ar - ab);
  return (
    <svg className="pp-recta" viewBox={`0 0 ${W} ${H}`} role="img" aria-label={etiqueta}>
      {[0.5, 1].map((f) => <line key={f} className="pp-rej" x1={iz} x2={W - de} y1={sy(yMax * f)} y2={sy(yMax * f)} />)}
      <line className="pp-eje" x1={iz} x2={W - de} y1={sy(0)} y2={sy(0)} />
      <line className="pp-eje" x1={iz} x2={iz} y1={sy(0)} y2={ar - 4} />
      <text className="pp-eje-num" x={iz - 6} y={sy(0) + 5} textAnchor="end">0</text>
      <text className="pp-eje-num" x={iz - 6} y={sy(yMax) + 5} textAnchor="end">{yMax}</text>
      <text className="pp-eje-num" x={sx(xMax)} y={H - 10} textAnchor="end">{xMax}</text>
      <text className="pp-eje-num" x={sx(xMax / 2)} y={H - 10} textAnchor="middle">{xMax / 2}</text>
      <text className="pp-eje-rot pp-eje-x" x={sx(xMax)} y={sy(0) - 8} textAnchor="end">{rotX}</text>
      <text className="pp-eje-rot pp-eje-y" x={iz + 8} y={ar + 8}>{rotY}</text>
      {rectas.map((r, i) => {
        /* Se corta en el borde de arriba si se sale. */
        const xFin = Math.min(xMax, r.k > 0 ? (yMax - r.b) / r.k : xMax);
        return (
          <g key={i} data-tipo={r.tipo}>
            <line className={`pp-linea pp-linea-${r.tipo}`} x1={sx(0)} y1={sy(r.b)} x2={sx(xFin)} y2={sy(r.b + r.k * xFin)} />
            {r.tipo === "directa" && <circle className="pp-origen" cx={sx(0)} cy={sy(0)} r={radio} />}
            {rotulos?.[i] && (() => { const ro = rotulos[i], xr = ro.x ?? xFin; return <text className={`pp-rot-linea pp-rot-${r.tipo}`} x={sx(xr) + (ro.dx ?? -4)} y={sy(r.b + r.k * xr) + (ro.dy ?? 16)} textAnchor={ro.ancla ?? "end"}>{ro.t}</text>; })()}
          </g>
        );
      })}
      {punto && (
        <g className="pp-punto">
          <line className="pp-guia" x1={sx(punto.x)} x2={sx(punto.x)} y1={sy(0)} y2={sy(punto.y)} />
          <line className="pp-guia" x1={iz} x2={sx(punto.x)} y1={sy(punto.y)} y2={sy(punto.y)} />
          <circle cx={sx(punto.x)} cy={sy(punto.y)} r="7" />
        </g>
      )}
      {/* El arranque va encima de todo: que no lo tape el punto ni el origen de otra recta. */}
      {rectas.map((r, i) => r.tipo === "otra" && r.b > 0 && <circle key={"a" + i} className="pp-arranque" cx={sx(0)} cy={sy(r.b)} r={radio} />)}
    </svg>
  );
}

/* Tabla x · y · y ÷ x. El cociente va en ámbar si es el mismo en todas las filas; si cambia, en coral. */
export function TablaK({ filas, colX, colY = "miles de $", vivo = false, etiqueta }) {
  const qs = filas.map(([x, y]) => (x === 0 ? null : y / x)).filter((v) => v !== null);
  const fijo = qs.length > 1 && qs.every((v) => Math.abs(v - qs[0]) < 1e-9);
  return (
    <table className="pp-tk" data-fijo={fijo ? "1" : "0"} aria-label={etiqueta} aria-live={vivo ? "polite" : undefined}>
      <thead><tr><th className="t-lin">x: {colX}</th><th className="t-cuad">y: {colY}</th><th className="pp-tk-q">y ÷ x</th></tr></thead>
      <tbody>
        {filas.map(([x, y], i) => (
          <tr key={i}><td className="t-lin">{coma(x)}</td><td className="t-cuad">{coma(y)}</td><td className="pp-tk-q">{x === 0 ? "—" : coma(y / x)}</td></tr>
        ))}
      </tbody>
    </table>
  );
}

/* ── P1 · La camioneta al hotel (predice y revela) ───────────────────── */
function P1Camioneta({ listo }) {
  const q = Q("pr3-q1");
  const [op, setOp] = useState(null);
  const piz = useRef(null);
  useEffect(() => { if (op) { const t = verAhora(piz.current, "start", suave() ? 1400 : 30); return () => clearTimeout(t); } return undefined; }, [op]);
  return (
    <>
      <Enunciado q={q} datos={false} />
      <div className="pp-pred"><PrediccionVista q={q} onElegir={(o) => setOp((e) => e || o)} /></div>
      {op && (
        <div ref={piz} className="pc-pizarra pp-sim pp-entra" style={{ scrollMarginTop: 12, scrollMarginBottom: 96 }}>
          <span className="pc-rotulo">La tarifa de la camioneta</span>
          <TablaK filas={[[4, 50], [8, 70]]} colX="km"
            etiqueta="Tabla: 4 km cuestan 50 mil, y 50 entre 4 da 12,5; 8 km cuestan 70 mil, y 70 entre 8 da 8,75." />
          <Recta rectas={[{ k: 5, b: 30, tipo: "otra" }]} xMax={10} yMax={100} rotX="km" punto={{ x: 8, y: 70 }}
            rotulos={[{ t: "30 + 5x", x: 3, dx: 0, dy: -12, ancla: "middle" }]}
            etiqueta="Recta del costo: empieza en 30 mil con 0 km, por el arranque, y sube 5 mil por km; 8 km cuestan 70 mil." />
          <p className="pp-leyenda-arr"><span className="pp-punto-arr" aria-hidden="true" /> el arranque: 30 mil con 0 km</p>
        </div>
      )}
      {op && (
        <AlaVistaTras ms={2600}>
          <p className="pc-porque">Los km se duplican, el costo no: el <strong>arranque</strong> se paga una sola vez. Crecen juntas y aun así no es proporcional: <span className="pp-sin-corte">y ÷ x</span> cambia (12,5 y 8,75) y la recta no sale del 0.</p>
          <FinTras ms={1200} listo={listo} />
        </AlaVistaTras>
      )}
    </>
  );
}

/* ── P2 · Mueve la tarifa (simulador) ─────────────────────────────────── */
function Barra({ nombre, color, valor, min, max, onCambio, tex, valorTexto }) {
  return (
    <div className="pp-ctrl">
      <span className="pp-ctrl-n" aria-hidden="true"><M t={tex} /></span>
      <button type="button" className="pc-paso-btn" aria-label={`Bajar ${nombre}`} disabled={valor <= min} onClick={() => onCambio(valor - 1)}>−</button>
      <input type="range" min={min} max={max} step={1} value={valor} className="pp-rango" style={{ accentColor: color }}
        aria-label={nombre} aria-valuetext={valorTexto} onChange={(e) => onCambio(Number(e.target.value))} />
      <button type="button" className="pc-paso-btn" aria-label={`Subir ${nombre}`} disabled={valor >= max} onClick={() => onCambio(valor + 1)}>+</button>
    </div>
  );
}
const ARR = 30, FILAS = [2, 5, 10];
const P2_RES = {
  respuesta: "66", pideFactorizada: false,
  alAcertar: "Eso: k = 18 ÷ 3 = 6 mil por km, y 6 · 11 = 66.",
  errores: [
    { expresion: "26", codigo: "E-P2", mensaje: "26 suma 8 porque hay 8 km más. En una directa no se suma: se multiplica por la tarifa k = 18 ÷ 3." },
    { expresion: "198", codigo: "E-P3", mensaje: "198 es 18 · 11, pero 18 mil son de 3 km, no de 1. Halla primero k = 18 ÷ 3." },
    { expresion: "6", codigo: "E-P3", mensaje: "6 es k, lo que cuesta 1 km. Te piden 11 km: 6 · 11." },
    { expresion: "66000", codigo: "E-P3", mensaje: "Va en miles de pesos: escribe 66." },
  ],
  mensajes: { error: "Halla k = y ÷ x con los 3 km y multiplícala por 11." },
};
function P2Simulador({ listo }) {
  const [k, setK] = useState(5);
  const [x, setX] = useState(4);
  const [arr, setArr] = useState(false);
  const [vistos, setVistos] = useState({ k: new Set([5]), x: new Set([4]), arr: false });
  const [bien, setBien] = useState(false);
  const preg = useRef(null);
  const cambiaK = (v) => { setK(v); setVistos((s) => ({ ...s, k: new Set(s.k).add(v) })); };
  const cambiaX = (v) => { setX(v); setVistos((s) => ({ ...s, x: new Set(s.x).add(v) })); };
  const cambiaArr = () => { setArr((a) => !a); setVistos((s) => ({ ...s, arr: true })); };
  const listos = vistos.k.size >= 2 && vistos.x.size >= 2 && vistos.arr;
  useEffect(() => { if (listos) { const t = verAhora(preg.current, "start", suave() ? 1100 : 30); return () => clearTimeout(t); } return undefined; }, [listos]);
  const b = arr ? ARR : 0;
  const kv = useSuave(k), bv = useSuave(b), xv = useSuave(x, 380);
  const y = b + k * x;
  return (
    <>
      <p className="pc-contexto">Mueve la tarifa <strong className="t-cte">k</strong> y los km. Luego prende el arranque.</p>
      <div className="pc-pizarra pp-sim">
        <p className="pp-formula" aria-live="polite"><span className="pp-sin-corte"><M t={`${Y("y")} = ${arr ? `${c("#F28B6A", ARR)} + ` : ""}${K(k)} \\cdot ${X("x")}`} /></span></p>
        <Recta rectas={[{ k: kv, b: bv, tipo: arr ? "otra" : "directa" }]} xMax={10} yMax={120} rotX="km" punto={{ x: xv, y: bv + kv * xv }}
          etiqueta={`Recta y igual a ${arr ? "30 más " : ""}${k} por x: ${arr ? "empieza en 30 mil, no en 0" : "sale del origen"}. Con ${x} km, ${y} mil.`} />
        <p className="pp-veredicto" data-ok={arr ? "0" : "1"} aria-live="polite">
          {arr ? <><strong>No es proporcional:</strong> y ÷ x cambia y la recta empieza en 30.</> : <><strong>Directa:</strong> y ÷ x = <span className="t-cte">{k}</span> en todas las filas; la recta sale del 0.</>}
        </p>
        <div className="pp-mandos">
          <Barra nombre="tarifa k, en miles por km" color={CTE} valor={k} min={2} max={8} onCambio={cambiaK} tex={`${K("k")} = ${K(k)}`} valorTexto={`${k} mil por km`} />
          <Barra nombre="kilómetros x" color={LIN} valor={x} min={0} max={10} onCambio={cambiaX} tex={`${X("x")} = ${X(x)}`} valorTexto={`${x} km`} />
          <button type="button" className="pc-boton pp-interruptor" aria-pressed={arr} onClick={cambiaArr}>
            <span className="pp-int-caja" aria-hidden="true" /> Arranque de 30 mil
          </button>
          {!listos && <p className="pp-nota">Mueve las dos barras y prende el arranque.</p>}
        </div>
        <p className="pp-lectura" aria-live="polite"><span className="t-lin">{x} km</span> → <span className="t-cuad">{y} mil</span></p>
        <TablaK filas={FILAS.map((f) => [f, b + k * f])} colX="km" vivo
          etiqueta={`Tabla con ${FILAS.join(", ")} km: y entre x ${arr ? "cambia de fila a fila" : `da ${k} en todas`}.`} />
      </div>
      <div ref={preg} style={{ scrollMarginTop: 12, scrollMarginBottom: 96 }}>
        {listos && (
          <>
            <div className="pp-aire"><Banda tipo="bien">Sin arranque, <span className="pp-sin-corte">y ÷ x</span> es siempre la tarifa <strong>k</strong> y la recta sale del 0: 0 km, 0 pesos. Con arranque, sube igual pero empieza en 30: ya no es proporcional.</Banda></div>
            <EntradaMate q={Q("pr3-q2")} ejercicio={P2_RES} teclas={false} placeholder="Un número" onBien={() => { setBien(true); listo(); }} />
          </>
        )}
      </div>
      {bien && (
        <AlaVistaTras ms={1300}>
          <div className="pc-pizarra pp-sim">
            <span className="pc-rotulo">Con la constante</span>
            <div className="pp-cuentas">
              <p><span className="pp-lado">La tarifa</span><span className="pp-sin-corte"><M t={`${K("k")} = \\dfrac{${Y(18)}}{${X(3)}} = ${K(6)}`} /></span></p>
              <p><span className="pp-lado">11 km</span><span className="pp-sin-corte"><M t={`${Y("y")} = ${K(6)} \\cdot ${X(11)} = ${Y(66)}`} /></span></p>
            </div>
          </div>
        </AlaVistaTras>
      )}
    </>
  );
}

/* ── P3 · Las tres cotizaciones de Teo (¿cuál es proporcional?) ───────── */
const COT = { A: [25, 45, 85], B: [30, 60, 120], C: [40, 50, 70] }, CRED = [10, 20, 40];
function P3Cotizaciones({ listo }) {
  const q = Q("pr3-q3");
  const [bien, setBien] = useState(false);
  const piz = useRef(null);
  useEffect(() => { if (bien) { const t = verAhora(piz.current, "start", suave() ? 1400 : 30); return () => clearTimeout(t); } return undefined; }, [bien]);
  return (
    <>
      <p className="pc-contexto">{pegar(`${q.rol} ${q.situacion}`)}</p>
      <div className="pc-fila-mascota pp-teo">
        <Teo tamano={60} titulo="Teo, el pasante" />
        <div className="pc-pizarra pp-cot-caja">
          <span className="pc-rotulo">Las tres imprentas</span>
          <table className="pp-cot" aria-label="Precio en miles de pesos según las credenciales. 10 credenciales: A 25, B 30, C 40. 20 credenciales: A 45, B 60, C 50. 40 credenciales: A 85, B 120, C 70.">
            <thead><tr><th className="t-lin">credenciales</th><th>A</th><th>B</th><th>C</th></tr></thead>
            <tbody>
              {CRED.map((x, i) => (
                <tr key={x}><td className="t-lin">{x}</td>{["A", "B", "C"].map((l) => <td key={l} className="t-cuad">{COT[l][i]}</td>)}</tr>
              ))}
            </tbody>
          </table>
          <p className="pp-nota">Precios en miles de pesos.</p>
        </div>
      </div>
      <Autoexplicacion pregunta={q.pregunta} opciones={q.opciones} onBien={() => setBien(true)} />
      <div ref={piz} style={{ scrollMarginTop: 12, scrollMarginBottom: 96 }}>
        {bien && (
          <div className="pc-pizarra pp-sim pp-entra">
            <span className="pc-rotulo pr3-rotulo">Precio unitario: y ÷ x</span>
            <table className="pp-cot pp-cot-q" aria-label="Precio entre credenciales. A: 2,5; 2,25; 2,13. B: 3; 3; 3. C: 4; 2,5; 1,75.">
              <thead><tr><th className="t-lin">credenciales</th><th>A</th><th>B</th><th>C</th></tr></thead>
              <tbody>
                {CRED.map((x, i) => (
                  <tr key={x}><td className="t-lin">{x}</td>{["A", "B", "C"].map((l) => <td key={l} data-fijo={l === "B" ? "1" : "0"}>{coma(COT[l][i] / x)}</td>)}</tr>
                ))}
              </tbody>
            </table>
            <Recta rectas={[{ k: 2, b: 5, tipo: "otra" }, { k: 3, b: 0, tipo: "directa" }, { k: 1, b: 30, tipo: "otra" }]} xMax={40} yMax={120} rotX="credenciales"
              rotulos={[{ t: "A", dy: -8 }, { t: "B", dx: -8, dy: 4 }, { t: "C", dy: 22 }]} radio={4}
              etiqueta="Las tres rectas: B sale del origen; A empieza en 5 mil y C en 30 mil, con 0 credenciales." />
          </div>
        )}
      </div>
      {bien && (
        <AlaVistaTras ms={2600}>
          <p className="pc-porque">Si <span className="pp-sin-corte">y ÷ x</span> es siempre <strong>k</strong>, entonces <span className="pp-sin-corte">y = k · x</span>: con 0 credenciales, 0 pesos. Por eso la recta de una directa sale del origen. A y C tienen un cobro fijo: crecen, pero no son proporcionales.</p>
          <FinTras ms={1200} listo={listo} />
        </AlaVistaTras>
      )}
    </>
  );
}

/* ── P4 · Tú solo: las escarapelas + ficha ────────────────────────────── */
const P4_RES = {
  respuesta: "2.5", pideFactorizada: false,
  alAcertar: "Eso: k = 15 ÷ 6 = 2,5 mil pesos por escarapela.",
  errores: [
    { expresion: "0.4", codigo: "E-P1", mensaje: "0,4 es 6 ÷ 15: x ÷ y, al revés. La constante es y ÷ x: miles de pesos entre escarapelas." },
    { expresion: "9", codigo: "E-P2", mensaje: "9 es 15 − 6: restaste. La constante es un cociente: y ÷ x." },
    { expresion: "90", codigo: "E-P3", mensaje: "90 es 15 · 6: multiplicaste. La constante es y ÷ x." },
    { expresion: "2500", codigo: "E-P3", mensaje: "2500 está en pesos; aquí y va en miles: 15 ÷ 6 = 2,5." },
  ],
  mensajes: { error: "Divide los miles de pesos entre las escarapelas: y ÷ x." },
};
function P4Solo({ listo }) {
  const [bien, setBien] = useState(false);
  return (
    <>
      <div className="pc-pizarra pp-sim">
        <span className="pc-rotulo">Las escarapelas</span>
        <TablaK filas={bien ? [[6, 15], [10, 25], [20, 50]] : [[6, 15]]} colX="escarapelas"
          etiqueta={bien ? "Tabla: 6 escarapelas 15 mil, 10 escarapelas 25 mil, 20 escarapelas 50 mil; y entre x da 2,5 en todas." : "Tabla: 6 escarapelas cuestan 15 mil pesos."} />
      </div>
      <EntradaMate q={Q("pr3-q4")} ejercicio={P4_RES} teclas={false} placeholder="Un número" onBien={() => { setBien(true); listo(); }} />
      {bien && (
        <AlaVista>
          <div className="pc-pizarra pp-sim">
            <p className="pp-formula"><span className="pp-sin-corte"><M t={`${Y("y")} = ${K(ctex(2.5))} \\cdot ${X("x")}`} /></span></p>
            <Recta rectas={[{ k: 2.5, b: 0, tipo: "directa" }]} xMax={20} yMax={60} rotX="escarapelas" punto={{ x: 6, y: 15 }}
              etiqueta="Recta y igual a 2,5 por x: sale del origen y pasa por 6 escarapelas, 15 mil." />
          </div>
          <Ficha titulo="Proporcionalidad directa" boton="Ver la ficha: proporcionalidad directa"
            definicion={<>Dos magnitudes <M t="x" /> e <M t="y" /> son <strong>directamente proporcionales</strong> si su cociente es constante: <span className="pp-sin-corte"><M t="\dfrac{y}{x} = k" /></span>, con <M t="k \neq 0" />. Equivale a <span className="pp-sin-corte"><M t="y = k \cdot x" /></span>: si <M t="x" /> se multiplica por un número, <M t="y" /> también. Su gráfica es una recta que pasa por el origen.</>}
            ejemplos={[
              { tex: `${Y("y")} = ${K(5)} \\cdot ${X("x")}`, nota: "La camioneta sin arranque: 5 mil por km; 0 km, 0 pesos." },
              { tex: `${Y("y")} = ${K(3)} \\cdot ${X("x")}`, nota: "La imprenta B: 30, 60 y 120 mil por 10, 20 y 40 credenciales." },
              { tex: `${Y("y")} = ${K(ctex(2.5))} \\cdot ${X("x")}`, nota: "Las escarapelas: 15 ÷ 6 = 25 ÷ 10 = 2,5." },
            ]}
            contraejemplos={[
              { tex: `${Y("y")} = 30 + 5${X("x")}`, nota: "Arranque de 30 mil: crece con los km, pero y ÷ x cambia y la recta no sale del 0." },
              { tex: "25,\\ 45,\\ 85", nota: "La imprenta A: crece con las credenciales, pero 2,5; 2,25; 2,13 por cada una no es fijo." },
              { tex: "x \\cdot y = 120", nota: "Si una sube, la otra baja: eso es otra relación, la proporcionalidad inversa." },
            ]} />
        </AlaVista>
      )}
    </>
  );
}

export const PR3 = {
  id: "pc-pr-a03-directa",
  etiqueta: "precalculo/proporcionalidad-directa",
  titulo: "Proporcionalidad directa",
  pantallas: [
    { C: P1Camioneta, titulo: "La camioneta al hotel" },
    { C: P2Simulador, titulo: "Mueve la tarifa" },
    { C: P3Cotizaciones, titulo: "Las tres cotizaciones" },
    { C: P4Solo, titulo: "Tú solo: las escarapelas" },
  ],
};

export default function PR3Directa(props) {
  return <Aprender rotulo="Proporciones · P3" titulo={PR3.titulo} etiqueta={PR3.etiqueta} pantallas={PR3.pantallas} {...props} />;
}
