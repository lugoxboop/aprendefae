/*
 * ═══════════════════════════════════════════════════════════════════════════
 * LOGÍSTICA · LAS FIGURAS DE LAS LECCIONES (Aprender)
 *
 * Cada pantalla de una lección lleva UNA figura grande que enseña la idea:
 *   escena     las mascotas del tema haciendo la acción, con objetos
 *              ilustrados (nunca rectángulos planos como protagonistas).
 *   tabla      la hoja de cálculo del libro, solo para leer, con la columna
 *              que importa resaltada y su fórmula de Excel encima.
 *   barras     demanda contra producción por mes (datos exactos: SVG a mano,
 *              montado sobre un objeto ilustrado).
 *   tarjetas   conceptos que se voltean al tocarlos (práctica de recuperación).
 *   simPlan, simPronostico, simEOQ, pareto, campana: simuladores con
 *              deslizadores; los números cambian en vivo y salen de
 *              ./calculos.js (las cifras del libro).
 *
 * Celular: todo mide 100 % del ancho; los SVG usan viewBox; los textos de
 * las gráficas, 11 px o más. Movimiento: solo transform y opacity; con
 * movimiento reducido, nada se mueve. Coral solo para lo que falta o falla.
 * ═══════════════════════════════════════════════════════════════════════════
 */
import { useState } from "react";
import { Deslizador } from "../../macro2026/comun/ui.jsx";
import { Personaje } from "../../gestion-proyectos/comun/elenco.jsx";
import { Objeto } from "../../gestion-proyectos/comun/objetos.jsx";
import { mostrar } from "../../gestion-proyectos/comun/motores/hoja-calc.js";
import { MESES, DEMANDA } from "../textos-planeacion.js";
import { planJuarez, CAFETERAS, ANTES, pms, se, errores, costoInventario, eoq, SHARP, Z_LIBRO, SILICON, CLASE_SILICON } from "./calculos.js";

const AMBAR = "#f2c14e";
const CIELO = "#8fd3f2";
const MENTA = "#86e0c3";
const LILA = "#b9aeff";
const CORAL = "#E76F51";
const TINTA = "#f4f5f7";
const TENUE = "#b6bfcc";

export const CSS_FIG = `
.lg-fig { display: grid; gap: 10px; }
.lg-escena { position: relative; display: flex; flex-wrap: wrap; align-items: flex-end; justify-content: center; gap: 8px 12px; min-height: 220px; padding: 14px 10px 10px; border-radius: 16px;
  background: radial-gradient(120% 90% at 50% 100%, var(--lg-luz, rgba(242,193,78,.18)), transparent 60%), linear-gradient(180deg, var(--lg-a, #2b3a4a), var(--lg-b, #121c28)); overflow: hidden; }
.lg-escena .gp-personaje figcaption { font-size: 12px; }
.lg-escena-obj { display: grid; justify-items: center; gap: 4px; }
.lg-escena-obj span { font: 600 12px/1.2 var(--planck-font-sans, system-ui, sans-serif); color: ${TENUE}; text-align: center; max-width: 120px; }
.lg-globo { flex: 0 0 100%; margin: 0 0 4px; box-sizing: border-box; padding: 6px 12px; border-radius: 12px; background: rgba(8,16,30,.86); border: 1px solid var(--lg-acento, ${AMBAR});
  font: 700 15px/1.3 var(--planck-font-sans, system-ui, sans-serif); color: ${TINTA}; text-align: center; }
.lg-caja { overflow-x: auto; -webkit-overflow-scrolling: touch; overscroll-behavior-x: contain; border-radius: 12px; border: 2px solid #c9d3df; background: #fbfcfd; }
.lg-tabla { border-collapse: separate; border-spacing: 0; min-width: 100%; color: #15202e; font: 600 14px/1.2 var(--planck-font-sans, system-ui, sans-serif); }
.lg-tabla th, .lg-tabla td { border-right: 1px solid #d5dde7; border-bottom: 1px solid #d5dde7; text-align: center; white-space: nowrap; padding: 8px 7px; }
.lg-tabla thead th { background: #1f6f63; color: #fff; font: 700 12px/1.2 var(--planck-font-sans, system-ui, sans-serif); white-space: normal; min-width: 58px; max-width: 100px; vertical-align: bottom; }
.lg-tabla thead th[data-resalta="1"] { background: ${AMBAR}; color: #15202e; }
.lg-tabla .lg-fx th { background: #fff8e1; color: #5b4a12; font: 700 11px/14px var(--planck-font-mono, ui-monospace, monospace); padding: 3px 4px; }
.lg-tabla .lg-fija { position: sticky; left: 0; z-index: 1; background: #e9eef4; color: #4a5a6e; text-align: left; font-weight: 700; }
.lg-tabla thead .lg-fija { background: #174f47; color: #fff; z-index: 2; }
.lg-tabla td { font-family: var(--planck-font-mono, ui-monospace, monospace); }
.lg-tabla td[data-resalta="1"] { background: #fff4d0; font-weight: 800; }
.lg-tabla tr[data-total="1"] td, .lg-tabla tr[data-total="1"] th { background: #e9eef4; font-weight: 800; }
.lg-pie-fig { margin: 0; font-size: 13px; line-height: 1.35; color: ${TENUE}; }
.lg-svg { display: block; width: 100%; height: auto; }
.lg-svg text { font-family: var(--planck-font-sans, system-ui, sans-serif); }
.lg-grafica { position: relative; padding: 10px 8px 8px; border-radius: 14px; background: rgba(8,16,30,.72); border: 1px solid rgba(244,245,247,.16); }
.lg-grafica-obj { position: absolute; right: 8px; top: 6px; opacity: .95; pointer-events: none; }
.lg-leyenda { display: flex; flex-wrap: wrap; gap: 6px 14px; margin: 6px 2px 0; font: 600 12px/1.2 var(--planck-font-sans, system-ui, sans-serif); color: ${TENUE}; }
.lg-leyenda i { display: inline-block; width: 14px; height: 10px; margin-right: 5px; vertical-align: -1px; border-radius: 2px; }
.lg-tarjetas { display: grid; grid-template-columns: repeat(auto-fit, minmax(min(100%, 140px), 1fr)); gap: 8px; }
.lg-tarjeta { position: relative; display: grid; align-content: start; gap: 6px; min-height: 112px; padding: 10px; border-radius: 14px; border: 1.5px solid rgba(244,245,247,.28); background: rgba(22,38,61,.92); color: ${TINTA};
  font: inherit; text-align: left; cursor: pointer; touch-action: manipulation; transition: transform 200ms cubic-bezier(.3,.9,.4,1); }
.lg-tarjeta:focus-visible { outline: 2px solid ${TINTA}; outline-offset: 2px; }
.lg-tarjeta[aria-pressed="true"] { border-color: var(--lg-acento, ${AMBAR}); background: rgba(31,50,80,.96); }
.lg-tarjeta b { font: 800 15px/1.25 var(--planck-font-sans, system-ui, sans-serif); }
.lg-tarjeta small { font-size: 14px; line-height: 1.35; color: #dfe4ea; }
.lg-tarjeta em { font-style: normal; font-size: 12px; color: ${TENUE}; }
.lg-tarjeta .lg-num { position: absolute; top: 8px; right: 10px; font: 700 12px/1 var(--planck-font-mono, monospace); color: var(--lg-acento, ${AMBAR}); }
.lg-sim { display: grid; gap: 10px; }
.lg-opciones { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 6px; }
.lg-opcion { min-height: 44px; padding: 6px 8px; border-radius: 10px; border: 1.5px solid rgba(244,245,247,.35); background: rgba(31,50,80,.7); color: ${TINTA}; font: 700 13px/1.2 var(--planck-font-sans, system-ui, sans-serif); cursor: pointer; touch-action: manipulation; }
.lg-opcion[aria-pressed="true"] { background: #fbf7ee; color: #121418; border-color: #fbf7ee; }
.lg-opcion[aria-pressed="true"]::before { content: "● "; }
.lg-cifras { display: grid; grid-template-columns: repeat(auto-fit, minmax(min(100%, 120px), 1fr)); gap: 6px; }
.lg-cifra { padding: 8px 10px; border-radius: 10px; background: rgba(8,16,30,.78); border: 1px solid rgba(244,245,247,.16); }
.lg-cifra span { display: block; font-size: 12px; line-height: 1.25; color: ${TENUE}; }
.lg-cifra b { display: block; margin-top: 2px; font: 800 18px/1.1 var(--planck-font-mono, ui-monospace, monospace); color: ${TINTA}; }
.lg-cifra[data-total="1"] { border-color: var(--lg-acento, ${AMBAR}); }
.lg-cifra[data-total="1"] b { color: var(--lg-acento, ${AMBAR}); font-size: 21px; }
.lg-cifra[data-falta="1"] { border-color: ${CORAL}; }
.lg-sello { justify-self: start; padding: 4px 10px; border-radius: 999px; background: var(--lg-acento, ${AMBAR}); color: #121418; font: 800 12px/16px var(--planck-font-sans, system-ui, sans-serif); }
@media (prefers-reduced-motion: reduce) { .lg-tarjeta { transition: none; } }
`;

/* ─── Escena: mascotas + objetos ilustrados ─── */
function Escena({ quien = [], objetos = [], globo = null, paleta }) {
  return (
    <div className="lg-escena" data-fig="escena" style={paleta}>
      {globo && <p className="lg-globo" data-globo>{globo}</p>}
      {quien.map((q, k) => <Personaje key={q} quien={q} alto={k === 0 ? 168 : 124} />)}
      {objetos.map((o) => (
        <div className="lg-escena-obj" key={o.id}>
          <Objeto id={o.id} alto={o.alto ?? 96} />
          {o.rotulo && <span>{o.rotulo}</span>}
        </div>
      ))}
    </div>
  );
}

/* ─── Tabla del libro, solo lectura ─── */
function Tabla({ columnas, filas, resaltar = null, formula = null, cabezaFila = "Mes", total = null, pie = null, objeto = null }) {
  return (
    <div className="lg-fig" data-fig="tabla">
      {objeto && <div style={{ display: "flex", justifyContent: "center" }}><Objeto id={objeto} alto={84} /></div>}
      <div className="lg-caja" role="region" aria-label="Tabla del libro" tabIndex={0}>
        <table className="lg-tabla">
          <thead>
            <tr>
              <th className="lg-fija" scope="col">{cabezaFila}</th>
              {columnas.map((c) => <th key={c.id} scope="col" data-resalta={c.id === resaltar ? "1" : undefined}>{c.nombre}</th>)}
            </tr>
            {formula && (
              <tr className="lg-fx">
                <th className="lg-fija" aria-hidden="true">fx</th>
                {columnas.map((c) => <th key={c.id}>{c.id === resaltar ? formula : ""}</th>)}
              </tr>
            )}
          </thead>
          <tbody>
            {filas.map((f) => (
              <tr key={f.nombre} data-total={f.total ? "1" : undefined}>
                <th className="lg-fija" scope="row">{f.nombre}</th>
                {columnas.map((c) => <td key={c.id} data-resalta={c.id === resaltar ? "1" : undefined}>{mostrar(f.v[c.id])}</td>)}
              </tr>
            ))}
            {total && (
              <tr data-total="1">
                <th className="lg-fija" scope="row">{total.nombre}</th>
                {columnas.map((c) => <td key={c.id} data-resalta={c.id === resaltar ? "1" : undefined}>{mostrar(total.v[c.id])}</td>)}
              </tr>
            )}
          </tbody>
        </table>
      </div>
      {pie && <p className="lg-pie-fig">{pie}</p>}
    </div>
  );
}

/* ─── Barras por mes: demanda (contorno) contra producción (relleno), línea de referencia ─── */
function Barras({ etiquetas = MESES, demanda = DEMANDA, produccion = null, apiladas = null, linea = null, lineaTexto = null, maximo = null, objeto = null, unidad = "rollos" }) {
  const W = 340;
  const H = 210;
  const izq = 34;
  const abajo = 24;
  const arriba = 14;
  const n = etiquetas.length;
  const ancho = (W - izq - 6) / n;
  const tope = maximo ?? Math.max(...demanda, ...(produccion ?? [0]), ...(apiladas ? apiladas.map((a, k) => (produccion?.[k] ?? 0) + a.reduce((s, x) => s + x, 0)) : [0])) * 1.12;
  const y = (v) => H - abajo - ((H - abajo - arriba) * v) / tope;
  const marcas = [0, tope / 2, tope].map((v) => Math.round(v / 100) * 100);
  return (
    <div className="lg-grafica" data-fig="barras">
      <svg className="lg-svg" viewBox={`0 0 ${W} ${H}`} role="img" aria-label={`Demanda${produccion ? " y producción" : ""} por mes, en ${unidad}`}>
        {marcas.map((v, i) => (
          <g key={`${v}-${i}`}>
            <line x1={izq} x2={W - 4} y1={y(v)} y2={y(v)} stroke="rgba(244,245,247,.12)" />
            <text x={izq - 4} y={y(v) + 4} textAnchor="end" fontSize="11" fill={TENUE}>{v}</text>
          </g>
        ))}
        {etiquetas.map((m, k) => {
          const x = izq + k * ancho;
          const p = produccion?.[k] ?? null;
          const pila = apiladas?.[k] ?? [];
          let base = p ?? 0;
          return (
            <g key={m}>
              {p != null && <rect x={x + ancho * 0.16} y={y(p)} width={ancho * 0.68} height={y(0) - y(p)} rx="3" fill={AMBAR} opacity=".92" />}
              {pila.map((v, j) => {
                if (!v) return null;
                const r = <rect key={j} x={x + ancho * 0.16} y={y(base + v)} width={ancho * 0.68} height={y(base) - y(base + v)} fill={j === 0 ? LILA : MENTA} stroke="#0b1424" strokeDasharray="3 2" />;
                base += v;
                return r;
              })}
              <rect x={x + ancho * 0.1} y={y(demanda[k])} width={ancho * 0.8} height={y(0) - y(demanda[k])} rx="3" fill="none" stroke={CIELO} strokeWidth="2.5" />
              <text x={x + ancho / 2} y={y(Math.max(demanda[k], base)) - 4} textAnchor="middle" fontSize="11" fontWeight="700" fill={CIELO}>{demanda[k]}</text>
              <text x={x + ancho / 2} y={H - 8} textAnchor="middle" fontSize="12" fontWeight="700" fill={TINTA}>{m}</text>
            </g>
          );
        })}
        {linea != null && (
          <g>
            <line x1={izq} x2={W - 4} y1={y(linea)} y2={y(linea)} stroke={MENTA} strokeWidth="2.5" strokeDasharray="6 4" />
            {lineaTexto && <text x={W - 6} y={y(linea) - 5} textAnchor="end" fontSize="12" fontWeight="800" fill={MENTA}>{lineaTexto}</text>}
          </g>
        )}
      </svg>
      <div className="lg-leyenda" style={{ alignItems: "center" }}>
        {objeto && <Objeto id={objeto} alto={40} />}
        <span><i style={{ border: `2px solid ${CIELO}` }} />Demanda</span>
        {produccion && <span><i style={{ background: AMBAR }} />Producción normal</span>}
        {apiladas && <span><i style={{ background: LILA }} />Extra o subcontratado</span>}
        {linea != null && <span><i style={{ borderTop: `3px dashed ${MENTA}`, height: 0 }} />{lineaTexto ?? "Referencia"}</span>}
      </div>
    </div>
  );
}

/* ─── Tarjetas que se voltean ─── */
function Tarjetas({ items }) {
  const [abiertas, setAbiertas] = useState(() => new Set());
  const voltear = (k) => setAbiertas((s) => { const n = new Set(s); if (n.has(k)) n.delete(k); else n.add(k); return n; });
  return (
    <div className="lg-fig">
      <div className="lg-tarjetas" data-fig="tarjetas">
        {items.map((t, k) => (
          <button type="button" key={t.titulo} className="lg-tarjeta" aria-pressed={abiertas.has(k)} onClick={() => voltear(k)} data-tarjeta-leccion={k}>
            <span className="lg-num" aria-hidden="true">{k + 1}</span>
            {t.objeto && <Objeto id={t.objeto} alto={40} />}
            <b>{t.titulo}</b>
            {abiertas.has(k) ? <small>{t.texto}</small> : <em>Toca para ver</em>}
          </button>
        ))}
      </div>
      <p className="lg-pie-fig">{abiertas.size} de {items.length} vistas.</p>
    </div>
  );
}

const pesos = (v) => `$${mostrar(Math.round(v))}`;

/* ─── Simulador «Arma tu plan» (Render 13) ─── */
const ESTRATEGIAS = [
  { id: "inventario", nombre: "Nivelar con inventario" },
  { id: "sub", nombre: "Planta fija + subcontratar" },
  { id: "extra", nombre: "Planta fija + tiempo extra" },
  { id: "perseguir", nombre: "Perseguir la demanda" },
];
const DEL_LIBRO = { "inventario:10": "Plan 1 del libro", "sub:7.6": "Plan 2 del libro", "extra:8": "Plan 4 del libro (taller)", perseguir: "Plan 3 del libro" };

function SimPlan({ inicial = { estrategia: "inventario", trabajadores: 10 } }) {
  const [estrategia, setEstrategia] = useState(inicial.estrategia);
  const [trab, setTrab] = useState(inicial.trabajadores);
  const plan = planJuarez(trab, estrategia);
  const libro = estrategia === "perseguir" ? DEL_LIBRO.perseguir : DEL_LIBRO[`${estrategia}:${trab}`];
  const prod = plan.meses.map((m) => m.regular);
  const pilas = plan.meses.map((m) => [m.extra + m.sub]);
  return (
    <div className="lg-sim" data-fig="sim-plan" data-total-plan={plan.total}>
      <div className="lg-opciones" role="group" aria-label="Estrategia">
        {ESTRATEGIAS.map((x) => (
          <button type="button" key={x.id} className="lg-opcion" aria-pressed={estrategia === x.id} onClick={() => setEstrategia(x.id)} data-estrategia={x.id}>{x.nombre}</button>
        ))}
      </div>
      {estrategia !== "perseguir" && (
        <Deslizador id="trabajadores" etiqueta="Trabajadores fijos" min={6} max={12} paso={0.2} valor={trab} onCambio={(v) => setTrab(Math.round(v * 10) / 10)} formato={(v) => mostrar(v)} extremos={["6", "12"]} />
      )}
      <Barras produccion={prod} apiladas={estrategia === "sub" || estrategia === "extra" ? pilas : null} objeto="fabrica" />
      <div className="lg-cifras">
        <div className="lg-cifra"><span>Mano de obra normal</span><b>{pesos(plan.costos.regular)}</b></div>
        {estrategia === "perseguir" && <div className="lg-cifra"><span>Contratar y despedir</span><b>{pesos(plan.costos.cambios)}</b></div>}
        {estrategia !== "perseguir" && <div className="lg-cifra"><span>Inventario ({mostrar(plan.unidadesInv)} u × $5)</span><b>{pesos(plan.costos.inventario)}</b></div>}
        {estrategia === "extra" && <div className="lg-cifra"><span>Tiempo extra</span><b>{pesos(plan.costos.extra)}</b></div>}
        {estrategia === "sub" && <div className="lg-cifra"><span>Subcontratación</span><b>{pesos(plan.costos.sub)}</b></div>}
        {plan.falta > 0 && <div className="lg-cifra" data-falta="1"><span>Rollos sin entregar</span><b>{mostrar(plan.falta)}</b></div>}
        <div className="lg-cifra" data-total="1"><span>Costo total</span><b data-costo-total>{pesos(plan.total)}</b></div>
      </div>
      {libro && plan.falta === 0 && <span className="lg-sello" data-sello-libro>{libro}</span>}
      {plan.falta > 0 && <p className="lg-pie-fig" style={{ color: "#ffb4a2" }}>Con tan poca gente, la bodega no alcanza: sube los trabajadores.</p>}
    </div>
  );
}

/* ─── Línea de tiempo de una serie (pronósticos) ─── */
function Serie({ reales, pron = null, desde = 0, etiquetaPron = "Pronóstico", alto = 200 }) {
  const W = 340;
  const H = alto;
  const izq = 28;
  const abajo = 22;
  const n = reales.length;
  const todo = [...reales, ...(pron ?? []).filter((v) => v != null)];
  const max = Math.max(...todo) * 1.1;
  const min = Math.min(0, ...todo);
  const x = (k) => izq + ((W - izq - 8) * k) / (n - 1);
  const y = (v) => H - abajo - ((H - abajo - 10) * (v - min)) / (max - min);
  const camino = (vals, off = 0) => vals.map((v, k) => (v == null ? "" : `${k === 0 || vals[k - 1] == null ? "M" : "L"}${x(k + off).toFixed(1)},${y(v).toFixed(1)}`)).join(" ");
  return (
    <div className="lg-grafica" data-fig="serie">
      <svg className="lg-svg" viewBox={`0 0 ${W} ${H}`} role="img" aria-label="Demanda real y pronóstico por semana">
        {[0, Math.round(max / 2), Math.round(max)].map((v, i) => (
          <g key={`${v}-${i}`}><line x1={izq} x2={W - 4} y1={y(v)} y2={y(v)} stroke="rgba(244,245,247,.12)" /><text x={izq - 4} y={y(v) + 4} textAnchor="end" fontSize="11" fill={TENUE}>{v}</text></g>
        ))}
        {desde > 0 && <rect x={izq} y={6} width={x(desde) - izq - 4} height={H - abajo - 6} fill="rgba(244,245,247,.05)" />}
        <path d={camino(reales)} fill="none" stroke={CIELO} strokeWidth="2.5" />
        {reales.map((v, k) => <circle key={k} cx={x(k)} cy={y(v)} r="3.2" fill={CIELO} />)}
        {pron && <path d={camino(pron)} fill="none" stroke={AMBAR} strokeWidth="3" strokeDasharray="7 4" />}
        {pron && pron.map((v, k) => (v == null ? null : <rect key={k} x={x(k) - 3} y={y(v) - 3} width="6" height="6" fill={AMBAR} />))}
        <text x={izq + 2} y={H - 6} fontSize="11" fill={TENUE}>{desde > 0 ? "Antes" : "Semana 1"}</text>
        <text x={W - 6} y={H - 6} textAnchor="end" fontSize="11" fill={TENUE}>Semana 13</text>
      </svg>
      <div className="lg-leyenda">
        <span><i style={{ background: CIELO, borderRadius: "50%", width: 10 }} />Demanda real</span>
        {pron && <span><i style={{ background: AMBAR }} />{etiquetaPron}</span>}
      </div>
    </div>
  );
}

/* ─── Simulador de pronósticos: PMS de n semanas o SE con α (taller de cafeteras) ─── */
function SimPronostico({ centro = "Atlanta", metodo: m0 = "pms" }) {
  const [metodo, setMetodo] = useState(m0);
  const [n, setN] = useState(3);
  const [alfa, setAlfa] = useState(0.2);
  const [c, setC] = useState(centro);
  const serie = CAFETERAS[c];
  const reales = serie.slice(ANTES);
  const pron = metodo === "pms" ? pms(serie, n) : se(serie, alfa, 3);
  const err = errores(reales, pron);
  return (
    <div className="lg-sim" data-fig="sim-pronostico" data-dma={err.dma.toFixed(2)}>
      <div className="lg-opciones" role="group" aria-label="Método">
        <button type="button" className="lg-opcion" aria-pressed={metodo === "pms"} onClick={() => setMetodo("pms")} data-metodo="pms">Promedio móvil</button>
        <button type="button" className="lg-opcion" aria-pressed={metodo === "se"} onClick={() => setMetodo("se")} data-metodo="se">Suavizamiento</button>
      </div>
      <div className="lg-opciones" role="group" aria-label="Centro" style={{ gridTemplateColumns: "repeat(5, minmax(0, 1fr))" }}>
        {Object.keys(CAFETERAS).map((k) => (
          <button type="button" key={k} className="lg-opcion" style={{ fontSize: 12, padding: "4px 2px" }} aria-pressed={c === k} onClick={() => setC(k)}>{k === "Chicago" ? "Chic." : k === "Atlanta" ? "Atl." : k === "Boston" ? "Bost." : k === "Dallas" ? "Dall." : k}</button>
        ))}
      </div>
      {metodo === "pms"
        ? <Deslizador id="n" etiqueta="Semanas en el promedio (n)" min={2} max={5} valor={n} onCambio={setN} formato={(v) => `${v}`} extremos={["2", "5"]} />
        : <Deslizador id="alfa" etiqueta="Constante de suavizamiento (α)" min={0.1} max={0.9} paso={0.1} valor={alfa} onCambio={(v) => setAlfa(Math.round(v * 10) / 10)} formato={(v) => mostrar(v)} extremos={["0,1 lento", "0,9 rápido"]} />}
      <Serie reales={reales} pron={pron} etiquetaPron={metodo === "pms" ? `PMS de ${n}` : `SE α ${mostrar(alfa)}`} />
      <div className="lg-cifras">
        <div className="lg-cifra" data-total="1"><span>DMA (error promedio)</span><b data-dma-vivo>{mostrar(Math.round(err.dma * 100) / 100)}</b></div>
        <div className="lg-cifra"><span>EPMA</span><b>{mostrar(Math.round(err.epma * 10) / 10)} %</b></div>
        <div className="lg-cifra"><span>Señal de rastreo</span><b>{mostrar(Math.round(err.sr * 100) / 100)}</b></div>
      </div>
    </div>
  );
}

/* ─── Simulador EOQ: diente de sierra y curvas de costo (Sharp, Inc.) ─── */
function SimEOQ({ D = SHARP.D, S = SHARP.S, H = SHARP.H }) {
  const [Q, setQ] = useState(100);
  const c = costoInventario(Q, { D, S, H });
  const qe = eoq(D, S, H);
  const W = 340;
  const Hh = 150;
  const izq = 30;
  const qs = Array.from({ length: 46 }, (_, k) => 50 + k * 10);
  const maxC = 210;
  const x = (q) => izq + ((W - izq - 8) * (q - 50)) / 450;
  const y = (v) => Hh - 20 - ((Hh - 30) * Math.min(v, maxC)) / maxC;
  const linea = (f) => qs.map((q, k) => `${k ? "L" : "M"}${x(q).toFixed(1)},${y(f(q)).toFixed(1)}`).join(" ");
  /* El diente de sierra del año: D/Q pedidos. */
  const ordenes = D / Q;
  const dientes = Math.min(12, Math.ceil(ordenes));
  const anchoD = (W - izq - 8) / Math.max(ordenes, 1);
  const yS = (v) => 100 - 10 - (80 * v) / 500;
  return (
    <div className="lg-sim" data-fig="sim-eoq" data-q={Q}>
      <Deslizador id="q" etiqueta="Tamaño de cada pedido (Q)" min={50} max={500} paso={10} valor={Q} onCambio={setQ} formato={(v) => `${v} u`} extremos={["50", "500"]} />
      <div className="lg-grafica">
        <span className="lg-grafica-obj"><Objeto id="estiba-cajas" alto={44} /></span>
        <svg className="lg-svg" viewBox={`0 0 ${W} 100`} role="img" aria-label={`Inventario en el año con pedidos de ${Q} unidades`}>
          <line x1={izq} x2={W - 4} y1={yS(0)} y2={yS(0)} stroke="rgba(244,245,247,.25)" />
          {Array.from({ length: dientes }, (_, k) => {
            const x0 = izq + k * anchoD;
            const x1 = Math.min(W - 8, x0 + anchoD);
            return <path key={k} d={`M${x0},${yS(Q)} L${x1},${yS(Q * (1 - (x1 - x0) / anchoD))}`} stroke={MENTA} strokeWidth="2.5" fill="none" />;
          })}
          {Array.from({ length: dientes }, (_, k) => <line key={`v${k}`} x1={izq + k * anchoD} x2={izq + k * anchoD} y1={yS(0)} y2={yS(Q)} stroke={MENTA} strokeWidth="1.5" strokeDasharray="2 2" />)}
          <line x1={izq} x2={W - 8} y1={yS(Q / 2)} y2={yS(Q / 2)} stroke={AMBAR} strokeDasharray="5 4" />
          <text x={W - 8} y={yS(Q / 2) - 4} textAnchor="end" fontSize="11" fontWeight="700" fill={AMBAR}>promedio Q/2 = {mostrar(Q / 2)}</text>
          <text x={izq - 4} y={yS(Q) + 4} textAnchor="end" fontSize="11" fill={TENUE}>{Q}</text>
        </svg>
        <p className="lg-pie-fig" style={{ margin: "2px 4px 0" }}>{mostrar(Math.round(ordenes * 100) / 100)} pedidos al año</p>
      </div>
      <div className="lg-grafica">
        <svg className="lg-svg" viewBox={`0 0 ${W} ${Hh}`} role="img" aria-label="Costo anual de ordenar, de mantener y total según Q">
          <path d={linea((q) => (D / q) * S)} fill="none" stroke={CIELO} strokeWidth="2.5" />
          <path d={linea((q) => (q / 2) * H)} fill="none" stroke={AMBAR} strokeWidth="2.5" />
          <path d={linea((q) => (D / q) * S + (q / 2) * H)} fill="none" stroke={TINTA} strokeWidth="3" />
          <line x1={x(qe)} x2={x(qe)} y1={10} y2={Hh - 20} stroke={MENTA} strokeDasharray="4 3" />
          <text x={x(qe) + 4} y={20} fontSize="11" fontWeight="800" fill={MENTA}>Q* = {mostrar(Math.round(qe))}</text>
          <circle cx={x(Q)} cy={y(c.total)} r="6" fill={TINTA} stroke="#0b1424" strokeWidth="2" />
          <text x={izq} y={Hh - 4} fontSize="11" fill={TENUE}>Q = 50</text>
          <text x={W - 8} y={Hh - 4} textAnchor="end" fontSize="11" fill={TENUE}>Q = 500</text>
        </svg>
        <div className="lg-leyenda">
          <span><i style={{ background: CIELO }} />Ordenar (D/Q)·S</span>
          <span><i style={{ background: AMBAR }} />Mantener (Q/2)·H</span>
          <span><i style={{ background: TINTA }} />Total</span>
        </div>
      </div>
      <div className="lg-cifras">
        <div className="lg-cifra"><span>Ordenar</span><b>${mostrar(Math.round(c.ordenar * 100) / 100)}</b></div>
        <div className="lg-cifra"><span>Mantener</span><b>${mostrar(Math.round(c.mantener * 100) / 100)}</b></div>
        <div className="lg-cifra" data-total="1"><span>Costo total</span><b data-ct-vivo>${mostrar(Math.round(c.total * 100) / 100)}</b></div>
      </div>
      {Q === 200 && <span className="lg-sello" data-sello-libro>Q* del libro: los dos costos son iguales</span>}
    </div>
  );
}

/* ─── Pareto ABC (Silicon Chips) ─── */
function Pareto() {
  const vol = SILICON.map((s) => s.unidades * s.costo);
  const total = vol.reduce((s, v) => s + v, 0);
  const W = 340;
  const H = 190;
  const izq = 8;
  const ancho = (W - izq - 8) / vol.length;
  const y = (p) => H - 40 - (H - 60) * p;
  const COL = { A: AMBAR, B: CIELO, C: MENTA };
  return (
    <div className="lg-grafica" data-fig="pareto">
      <span className="lg-grafica-obj"><Objeto id="estante-metalico" alto={56} /></span>
      <svg className="lg-svg" viewBox={`0 0 ${W} ${H}`} role="img" aria-label="Volumen anual en dinero de los 10 artículos, de mayor a menor">
        {vol.map((v, k) => {
          const p = v / total;
          const cl = CLASE_SILICON[k];
          return (
            <g key={k}>
              <rect x={izq + k * ancho + 3} y={y(p * 2.2)} width={ancho - 6} height={y(0) - y(p * 2.2)} rx="3" fill={COL[cl]} />
              <text x={izq + k * ancho + ancho / 2} y={y(p * 2.2) - 4} textAnchor="middle" fontSize="11" fontWeight="700" fill={TINTA}>{mostrar(Math.round(p * 1000) / 10)}</text>
              <text x={izq + k * ancho + ancho / 2} y={H - 24} textAnchor="middle" fontSize="13" fontWeight="800" fill={COL[cl]}>{cl}</text>
              <text x={izq + k * ancho + ancho / 2} y={H - 8} textAnchor="middle" fontSize="9" fill={TENUE}>{SILICON[k].id.slice(-3)}</text>
            </g>
          );
        })}
      </svg>
      <div className="lg-leyenda">
        <span><i style={{ background: AMBAR }} />A · 20 % de artículos, 72 % del dinero</span>
        <span><i style={{ background: CIELO }} />B · 30 % y 23 %</span>
        <span><i style={{ background: MENTA }} />C · 50 % y 5 %</span>
      </div>
    </div>
  );
}

/* ─── Campana: inventario de seguridad con Z (hospital, Render ej. 11) ─── */
function Campana({ mu = 350, sigma = 10 }) {
  const [k, setK] = useState(3);
  const { nivel, z } = Z_LIBRO[k];
  const ss = z * sigma;
  const W = 340;
  const H = 160;
  const x = (v) => 20 + ((W - 40) * (v - (mu - 4 * sigma))) / (8 * sigma);
  const pdf = (v) => Math.exp(-((v - mu) ** 2) / (2 * sigma * sigma));
  const y = (p) => H - 28 - (H - 44) * p;
  const pts = Array.from({ length: 81 }, (_, i) => mu - 4 * sigma + (i * sigma) / 10);
  const corte = mu + ss;
  const area = pts.filter((v) => v <= corte);
  return (
    <div className="lg-sim" data-fig="campana" data-ss={ss}>
      <Deslizador id="nivel" etiqueta="Nivel de servicio" min={0} max={Z_LIBRO.length - 1} valor={k} onCambio={setK} formato={(i) => `${Z_LIBRO[i].nivel} %`} extremos={["80 %", "99 %"]} />
      <div className="lg-grafica">
        <span className="lg-grafica-obj"><Objeto id="caja-paquete" alto={44} /></span>
        <svg className="lg-svg" viewBox={`0 0 ${W} ${H}`} role="img" aria-label={`Demanda durante el tiempo de entrega, nivel de servicio ${nivel} %`}>
          <path d={`M${x(area[0])},${y(0)} ${area.map((v) => `L${x(v).toFixed(1)},${y(pdf(v)).toFixed(1)}`).join(" ")} L${x(corte)},${y(0)} Z`} fill="rgba(134,224,195,.35)" />
          <path d={pts.map((v, i) => `${i ? "L" : "M"}${x(v).toFixed(1)},${y(pdf(v)).toFixed(1)}`).join(" ")} fill="none" stroke={TINTA} strokeWidth="2.5" />
          <line x1={x(mu)} x2={x(mu)} y1={y(0)} y2={y(1)} stroke={CIELO} strokeDasharray="4 3" />
          <text x={x(mu)} y={H - 10} textAnchor="middle" fontSize="11" fontWeight="700" fill={CIELO}>μ {mu}</text>
          <line x1={x(corte)} x2={x(corte)} y1={y(0)} y2={y(1)} stroke={AMBAR} strokeWidth="2.5" />
          <text x={x(corte)} y={12} textAnchor="middle" fontSize="11" fontWeight="800" fill={AMBAR}>ROP {mostrar(Math.round((mu + ss) * 10) / 10)}</text>
          <text x={x(mu + 3 * sigma)} y={y(0.12)} textAnchor="middle" fontSize="11" fill="#ffb4a2">faltante {100 - nivel} %</text>
        </svg>
      </div>
      <div className="lg-cifras">
        <div className="lg-cifra"><span>Z del libro</span><b>{mostrar(z)}</b></div>
        <div className="lg-cifra"><span>Inv. de seguridad (Z·σ)</span><b>{mostrar(Math.round(ss * 10) / 10)}</b></div>
        <div className="lg-cifra" data-total="1"><span>Punto de reorden</span><b>{mostrar(Math.round((mu + ss) * 10) / 10)}</b></div>
      </div>
    </div>
  );
}

const FIGURAS = { escena: Escena, tabla: Tabla, barras: Barras, tarjetas: Tarjetas, simPlan: SimPlan, serie: Serie, simPronostico: SimPronostico, simEOQ: SimEOQ, pareto: Pareto, campana: Campana };
export const TIPOS_FIGURA = Object.keys(FIGURAS);

export function Figura({ fig, paleta }) {
  const F = FIGURAS[fig?.tipo];
  if (!F) return null;
  const { tipo, ...props } = fig;
  return <F {...props} paleta={paleta} />;
}
