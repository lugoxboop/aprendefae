/*
 * pc-ec-h07 · ¿CUÁNTAS SOLUCIONES? (Gen) — Q10 discriminante. Fácil.
 *
 * Ingenio: antes de resolver, Teo quiere saber si vale la pena: el
 * discriminante b² − 4ac dice cuántas soluciones reales hay. Dos pasos por
 * ítem: 1) escribir el número b² − 4ac (a, b, c en fichas con su signo);
 * 2) decidir 0, 1 o 2 soluciones (microdecisión, no la mecánica principal).
 * Entonces el gato proyecta la parábola en la pizarra ilustrada (datos
 * exactos, a mano) y se ven los cortes con el eje x, marcados con aro y
 * valor: dos, uno (toca) o ninguno (pasa por encima o por debajo). Error del
 * plan: «siempre hay dos» (d2 y d3 lo rompen). Típicos de signo en −4ac.
 * Respaldo: doble codificación número + gráfica (Mayer, principio multimedia);
 * anticipa el tema 10 (plan Q10).
 */
import { useState } from "react";
import Formula from "../../../../src/mate/Formula.jsx";
import { Pizarra } from "../../../../src/macro2026/comun/ilustrados.jsx";
import { CSS_OF, Gato, Ilustrado, Portada, PreguntaNumero, Progreso, RetroOF, Teo, barajar } from "./comun/oficina.jsx";
import { BotonSeguir, CSS_EA, useRonda } from "./comun/presupuesto.jsx";

export const ITEMS = [
  { id: "d1", titulo: "Sillas en filas", a: 1, b: -6, c: 5, tipicos: [{ resp: "56", retro: "c = 5: −4·1·5 = −20, se resta." }, { resp: "-16", retro: "(−6)² = 36, positivo." }] },
  { id: "d2", titulo: "Mesas en cuadro", a: 1, b: -4, c: 4, tipicos: [{ resp: "32", retro: "−4·1·4 = −16: 16 − 16." }, { resp: "-32", retro: "(−4)² = 16, positivo." }] },
  { id: "d3", titulo: "Banderas del patio", a: 1, b: 2, c: 5, tipicos: [{ resp: "24", retro: "−4·1·5 = −20: 4 − 20." }, { resp: "16", retro: "b² = 2² = 4." }] },
  { id: "d4", titulo: "Cajas de café", a: 2, b: 3, c: 4, tipicos: [{ resp: "41", retro: "−4·2·4 = −32, se resta." }, { resp: "-7", retro: "4ac = 4·2·4 = 32, no 16." }] },
  { id: "d5", titulo: "El arco de la entrada", a: -1, b: 4, c: -1, tipicos: [{ resp: "20", retro: "−4·(−1)·(−1) = −4: 16 − 4." }, { resp: "-12", retro: "b² = 16 y −4ac = −4: 16 − 4." }] },
];
const D = (it) => it.b * it.b - 4 * it.a * it.c;
const cuantas = (d) => (d > 0 ? 2 : d === 0 ? 1 : 0);
const sg = (n) => (n < 0 ? `-${-n}` : `+${n}`);
const texEc = (it) => `${it.a === 1 ? "" : it.a === -1 ? "-" : it.a}x^2${sg(it.b)}x${sg(it.c)}=0`.replace(/([+-])1x(?!\^)/g, "$1x");
const num = (n) => (n < 0 ? `−${-n}` : `${n}`);

function retroOpcion(op, d) {
  const n = cuantas(d);
  if (op === n) return n === 2 ? `Exacto: D = ${num(d)} > 0, ±√D da dos.` : n === 1 ? "Exacto: D = 0, y +√0 = −√0: una sola." : `Exacto: D = ${num(d)} < 0, no hay raíz real.`;
  if (n === 2) return op === 1 ? `D = ${num(d)} no es 0: +√D y −√D son distintas.` : `D = ${num(d)} es positivo: su raíz existe.`;
  if (n === 1) return op === 2 ? "Con D = 0, +√0 y −√0 son el mismo número." : "√0 = 0 sí existe: hay una.";
  return `D = ${num(d)} es negativo: ningún real al cuadrado da negativo.`;
}

const CSS = `
.h07-abc { display: flex; gap: 8px; justify-content: center; flex-wrap: wrap; }
.h07-abc span { padding: 6px 12px; border-radius: 10px; border: 1.5px solid #3A3F49; background: #1B1E24; font: 700 17px/1 "Geist Mono", monospace; }
.h07-abc b { color: #B6BBC5; font-weight: 600; margin-right: 6px; }
.h07-ops { display: grid; grid-template-columns: repeat(3, minmax(0,1fr)); gap: 8px; }
.h07-op { min-height: 64px; border-radius: 14px; border: 1.5px solid #3A3F49; background: #262A32; color: #F4F5F7; font: 700 15px/1.2 Geist, sans-serif; cursor: pointer; display: grid; place-items: center; gap: 2px; padding: 6px; }
.h07-op i { font: 800 24px/1 "Geist Mono", monospace; font-style: normal; color: #F2C14E; }
.h07-op[data-marca="bien"] { border-color: #4FC2B2; background: rgba(79,194,178,.12); }
.h07-op[data-marca="mal"] { border-color: #F28B6A; background: rgba(242,139,106,.1); }
.h07-svg { display: block; width: 100%; height: auto; }
`;

function Parabola({ it }) {
  const { a, b, c } = it;
  const xv = -b / (2 * a), d = D(it);
  const x0 = xv - 4, x1 = xv + 4;
  const f = (x) => a * x * x + b * x + c;
  const ys = [f(x0), f(x1), f(xv), 0];
  let y0 = Math.min(...ys) - 1, y1 = Math.max(...ys) + 1;
  y0 = Math.max(y0, -9); y1 = Math.min(y1, 9);
  const W = 300, H = 170;
  const X = (x) => ((x - x0) / (x1 - x0)) * W, Y = (y) => H - ((y - y0) / (y1 - y0)) * H;
  const pts = [];
  for (let k = 0; k <= 80; k++) { const x = x0 + (k / 80) * (x1 - x0); const y = Math.max(y0 - 2, Math.min(y1 + 2, f(x))); pts.push(`${X(x).toFixed(1)},${Y(y).toFixed(1)}`); }
  const raices = d > 0 ? [(-b - Math.sqrt(d)) / (2 * a), (-b + Math.sqrt(d)) / (2 * a)] : d === 0 ? [xv] : [];
  const fmt = (r) => (Number.isInteger(r) ? num(r) : `≈ ${r.toFixed(2).replace(".", ",").replace("-", "−")}`);
  const n = cuantas(d);
  return (
    <svg className="h07-svg" viewBox={`-8 -8 ${W + 16} ${H + 30}`} role="img" aria-label={`Curva de ${texEc(it)}: ${n === 0 ? "no toca y = 0" : n === 1 ? "toca y = 0 en un punto" : "corta y = 0 en dos puntos"}.`}>
      <line x1="0" y1={Y(0)} x2={W} y2={Y(0)} stroke="#E8EDE6" strokeWidth="2" />
      <text x={W - 2} y={Y(0) - 6} textAnchor="end" style={{ font: "600 17px Geist Mono, monospace", fill: "#E8EDE6" }}>y = 0</text>
      {x0 < 0 && x1 > 0 && <line x1={X(0)} y1="0" x2={X(0)} y2={H} stroke="#E8EDE6" strokeWidth="1" opacity=".45" />}
      <polyline points={pts.join(" ")} fill="none" stroke="#F2C14E" strokeWidth="3.2" strokeLinecap="round" className="h07-traza" pathLength="100" style={{ strokeDasharray: 100, strokeDashoffset: 0, animation: "h07-dibuja 900ms ease-out both" }} />
      {raices.map((r, k) => (
        <g key={k}>
          <circle cx={X(r)} cy={Y(0)} r="8" fill="none" stroke="#4FC9E0" strokeWidth="3" />
          <text x={X(r)} y={Y(0) + 26} textAnchor="middle" style={{ font: "700 17px Geist Mono, monospace", fill: "#4FC9E0" }}>{fmt(r)}</text>
        </g>
      ))}
      {n === 0 && <text x={W / 2} y={a > 0 ? Y(0) + 22 : Y(0) - 12} textAnchor="middle" style={{ font: "700 17px Geist, sans-serif", fill: "#F2C14E" }}>no toca y = 0</text>}
      <style>{"@keyframes h07-dibuja { from { stroke-dashoffset: 100; } } @media (prefers-reduced-motion: reduce) { .h07-traza { animation: none !important; } }"}</style>
    </svg>
  );
}

export default function H07CuantasSoluciones({ pieza, terminar, onFallo }) {
  const [empezado, setEmpezado] = useState(false);
  const [orden] = useState(() => [ITEMS[0], ...barajar(ITEMS.slice(1, 4)), ITEMS[4]]);
  const ronda = useRonda(orden.length, terminar);
  const id = pieza?.id ?? "pc-ec-h07-cuantas-soluciones";
  const [fase, setFase] = useState("d");
  const [okD, setOkD] = useState(true);
  const [marcas, setMarcas] = useState({});
  const [retro, setRetro] = useState(null);

  if (!empezado) {
    return (
      <Portada id={id} css={CSS_EA + CSS} onEmpezar={() => setEmpezado(true)}
        escena={
          <div className="of-escena of-escena--piso" data-escena style={{ display: "flex", alignItems: "flex-end", justifyContent: "center", padding: "12px 6px 0", minHeight: 210 }}>
            <Ilustrado id="pantalla-proyeccion" alto={96} style={{ flex: "none", marginBottom: 22 }} />
            <Teo tamano={160} style={{ flex: "none", margin: "0 -4px" }} />
            <Gato tamano={110} style={{ flex: "none" }} />
          </div>
        }
        papel="analista de presupuestos de la cumbre"
        contexto="Antes de resolver una ecuación con x², Teo quiere saber cuántas soluciones reales tiene. El discriminante b² − 4ac lo dice sin resolver."
        reto="Calcula el discriminante y di cuántas soluciones hay." />
    );
  }

  const it = orden[ronda.paso];
  const d = D(it);

  function elegir(op) {
    if (ronda.resuelto) return;
    const ok = op === cuantas(d);
    setMarcas((m) => ({ ...m, [op]: ok ? "bien" : "mal" }));
    setRetro({ estado: ok ? "bien" : "mal", texto: retroOpcion(op, d) });
    if (!ok) { onFallo?.({ item: it.id, opcion: op }); if (Object.keys(marcas).length < 1) return; }
    ronda.anotar(it.id, ok && okD && Object.keys(marcas).length === 0, `D = ${d}; ${op} soluciones`);
  }
  function seguir() { setFase("d"); setOkD(true); setMarcas({}); setRetro(null); ronda.seguir(); }

  return (
    <div className="of" data-pieza={id}>
      <style>{CSS_OF}{CSS_EA}{CSS}</style>
      <Progreso total={orden.length} resultados={ronda.resultados} />
      <div className="of-escena" data-escena style={{ display: "flex", alignItems: "flex-end", gap: 6, padding: "8px 10px 0" }} key={it.id}>
        <Teo tamano={96} animo={ronda.resuelto ? "feliz" : "tranquila"} style={{ flex: "none" }} />
        <div style={{ paddingBottom: 12, minWidth: 0 }}>
          <p className="of-rotulo">{it.titulo} · cifras inventadas</p>
          <div className="of-ec-cab" style={{ fontSize: 22, marginTop: 4 }}><Formula tex={texEc(it)} /></div>
        </div>
      </div>
      <div className="h07-abc" aria-label={`a = ${it.a}, b = ${it.b}, c = ${it.c}`}>
        <span><b>a</b>{num(it.a)}</span><span><b>b</b>{num(it.b)}</span><span><b>c</b>{num(it.c)}</span>
      </div>
      {fase === "d" ? (
        <>
          <h2 className="of-consigna">¿Cuánto da b² − 4ac?</h2>
          <PreguntaNumero key={"d" + it.id} pedida={d} tipicos={it.tipicos} conFraccion={false} etiqueta="El discriminante"
            prefijo={<span style={{ font: "700 20px/1 Geist Mono, monospace", color: "#F2C14E", whiteSpace: "nowrap" }}>D =</span>}
            retroBien={`D = ${num(d)}.`} onResuelta={({ ok }) => { setOkD(ok); setTimeout(() => setFase("n"), 700); }} onFallo={() => onFallo?.({ item: it.id, paso: "D" })} />
        </>
      ) : (
        <>
          <p className="of-texto" style={{ textAlign: "center", margin: 0 }}><Formula tex={`D=${d}`} /></p>
          {!ronda.resuelto && <h2 className="of-consigna">¿Cuántas soluciones reales tiene?</h2>}
          <div className="h07-ops" role="group" aria-label="Número de soluciones">
            {[0, 1, 2].map((op) => (
              <button key={op} type="button" className="h07-op" data-op={op} data-marca={marcas[op] ?? (ronda.resuelto && op === cuantas(d) ? "bien" : undefined)} disabled={ronda.resuelto || !!marcas[op]} onClick={() => elegir(op)}>
                <i>{op}</i>{op === 1 ? "solución" : "soluciones"}
              </button>
            ))}
          </div>
          <RetroOF estado={retro?.estado}>{retro?.texto}</RetroOF>
        </>
      )}
      {ronda.resuelto && (
        <div className="of-cae" data-comprueba>
          <div style={{ display: "flex", alignItems: "flex-end", gap: 8, marginBottom: 4 }}><Gato tamano={64} animo="feliz" style={{ flex: "none" }} /><p className="of-rotulo" style={{ paddingBottom: 8 }}>El gato proyecta la curva: las soluciones son las <span className="of-mate">x</span> donde toca <span className="of-mate">y = 0</span></p></div>
          <Pizarra><Parabola it={it} /></Pizarra>
        </div>
      )}
      <BotonSeguir ronda={{ ...ronda, seguir }} />
    </div>
  );
}
