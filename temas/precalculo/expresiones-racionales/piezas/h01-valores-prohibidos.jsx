/*
 * pc-fr-h01 · LOS VALORES PROHIBIDOS (Gen) — R1, dominio de una expresión racional. Fácil.
 *
 * Ingenio: en la cumbre, cada fórmula de costos es una fracción con x. El
 * analista marca en la recta los x prohibidos (los que anulan el
 * DENOMINADOR) y el gato los prueba uno a uno: abajo da 0 → «no existe» y la
 * recta queda con un aro vacío (el hueco del plan R1). Los distractores son
 * los ceros del numerador (E-R1: «el numerador también prohíbe»): el gato
 * muestra 0/3 = 0, que sí existe. d3 enseña que x = −3 prohíbe aunque también
 * anule arriba (0/0); d5 no prohíbe nada (x² + 4 nunca es 0).
 * Respaldo: predecir y comprobar con números (refutación, plan R1);
 * práctica de recuperación (Roediger y Karpicke, 2006).
 */
import { useState } from "react";
import Formula from "../../../../src/mate/Formula.jsx";
import { COLOR, CSS_OF, Gato, Ilustrado, Portada, Progreso, RetroOF, Teo } from "./comun/oficina.jsx";
import { BotonSeguir, CSS_EA, useRonda } from "./comun/presupuesto.jsx";
import { CSS_RA, texR } from "./comun/racional.jsx";
import { evaluar } from "./comun/algebra.js";
import BarraAccion from "../../../../src/materias/BarraAccion.jsx";

export const ITEMS = [
  { id: "d1", titulo: "Bebidas por delegado", num: "x-1", den: "x+2", prohibidos: [-2],
    bien: "x ≠ −2: con −2, abajo da −2 + 2 = 0." },
  { id: "d2", titulo: "Salas por delegación", num: "7", den: "x(x-5)", prohibidos: [0, 5],
    bien: "x ≠ 0 y x ≠ 5: cada factor de abajo se anula una vez.",
    falta: "Abajo hay dos factores, x y (x − 5): cada uno puede dar 0." },
  { id: "d3", titulo: "Intérpretes por idioma", num: "x+3", den: "x^2-9", prohibidos: [3, -3],
    bien: "x ≠ 3 y x ≠ −3: x² − 9 = (x + 3)(x − 3).",
    falta: "x² − 9 = (x + 3)(x − 3): busca el cero de cada factor.",
    nota: { [-3]: "Con −3 también da 0 arriba, pero 0/0 tampoco existe." } },
  { id: "d4", titulo: "Transporte por grupo", num: "2x+1", den: "x^2+x-6", prohibidos: [-3, 2],
    bien: "x ≠ −3 y x ≠ 2: x² + x − 6 = (x + 3)(x − 2).",
    falta: "Factoriza abajo: dos números que multipliquen −6 y sumen 1." },
  { id: "d5", titulo: "Folletos por mesa", num: "x^2-4", den: "x^2+4", prohibidos: [],
    bien: "Ninguno: x² + 4 vale al menos 4, nunca 0.",
    falta: "" },
];
const VALORES = [-6, -5, -4, -3, -2, -1, 0, 1, 2, 3, 4, 5, 6];
const num = (n) => (n < 0 ? `−${-n}` : `${n}`);
const val = (t, x) => { const v = evaluar(t, { x }); return v ? v.n / v.d : NaN; };

const CSS = `
.h01-recta svg { display: block; width: 100%; height: auto; }
.h01-teclas { display: grid; grid-template-columns: repeat(7, minmax(0, 1fr)); gap: 5px; }
.h01-v { min-height: 46px; border-radius: 10px; border: 1.5px solid #3A3F49; background: #1B1E24; color: #F4F5F7; font: 700 16px/1 "Geist Mono", monospace; cursor: pointer; touch-action: manipulation; padding: 0; }
.h01-v[aria-pressed="true"] { border: 2.5px dashed #F2C14E; background: rgba(242,193,78,.14); color: #F2C14E; }
.h01-v[data-res="si"] { border-style: solid; border-color: #4FC2B2; color: #4FC2B2; background: rgba(79,194,178,.12); }
.h01-v[data-res="no"] { border-style: solid; border-color: #F28B6A; color: #F28B6A; }
.h01-v:disabled { cursor: default; }
.h01-ninguno { grid-column: span 7; }
.h01-gato { display: grid; grid-template-columns: auto 1fr; gap: 10px; align-items: center; padding: 10px 12px; border-radius: 12px; background: #1B1E24; border: 1px solid #3A3F49; }
.h01-gato table { width: 100%; border-collapse: collapse; font: 600 14.5px/1.3 "Geist Mono", monospace; }
.h01-gato td { padding: 3px 4px; border-bottom: 1px dashed #3A3F49; }
.h01-gato td:last-child { text-align: right; }
.h01-dom { font: 700 15px/1.3 "Geist Mono", monospace; color: #F2C14E; }
`;

/* La recta: marca con aro vacío (hueco) los x elegidos o comprobados. Modelo exacto: a mano (paso 6). */
function RectaHuecos({ marcados, comprobados }) {
  const W = 340, x0 = 16, paso = (W - 2 * x0) / 12, X = (v) => x0 + (v + 6) * paso;
  return (
    <div className="h01-recta" aria-hidden="true">
      <svg viewBox={`0 0 ${W} 58`}>
        <line x1="4" y1="26" x2={W - 4} y2="26" stroke="#B6BBC5" strokeWidth="2" />
        <path d={`M${W - 4} 26 l-7 -5 v10 z M4 26 l7 -5 v10 z`} fill="#B6BBC5" />
        {VALORES.map((v) => (
          <g key={v}>
            <line x1={X(v)} y1="20" x2={X(v)} y2="32" stroke="#B6BBC5" strokeWidth="1.5" />
            <text x={X(v)} y="50" textAnchor="middle" fill="#B6BBC5" fontSize="14.5" fontFamily="Geist Mono, monospace">{num(v)}</text>
          </g>
        ))}
        {marcados.map((v) => {
          const r = comprobados?.[v];
          const color = r === "no" ? COLOR.mal : r === "si" ? "#4FC2B2" : "#F2C14E";
          return <circle key={v} cx={X(v)} cy="26" r="8" fill="#151a26" stroke={color} strokeWidth="3" strokeDasharray={r ? "0" : "3 2"} />;
        })}
      </svg>
    </div>
  );
}

export default function H01ValoresProhibidos({ pieza, terminar, onFallo }) {
  const [empezado, setEmpezado] = useState(false);
  const ronda = useRonda(ITEMS.length, terminar);
  const id = pieza?.id ?? "pc-fr-h01-valores-prohibidos";
  const [marcados, setMarcados] = useState([]);
  const [ninguno, setNinguno] = useState(false);
  const [comprobados, setComprobados] = useState(null);
  const [fallos, setFallos] = useState(0);
  const [retro, setRetro] = useState(null);

  if (!empezado) {
    return (
      <Portada id={id} css={CSS_EA + CSS_RA + CSS} onEmpezar={() => setEmpezado(true)}
        escena={
          <div className="of-escena of-escena--piso" data-escena style={{ display: "flex", alignItems: "flex-end", justifyContent: "center", padding: "12px 6px 0", minHeight: 210 }}>
            <Ilustrado id="mastil-banderas" alto={150} style={{ flex: "none", marginBottom: 20 }} />
            <Teo tamano={165} style={{ flex: "none", margin: "0 -8px" }} />
            <Ilustrado id="mesa-conferencias" alto={80} style={{ flex: "none", marginBottom: 22 }} />
          </div>
        }
        papel="analista de presupuestos de la cumbre"
        contexto="Para la cumbre de la oficina, Teo guarda sus fórmulas de costos como fracciones con x. Si el denominador da 0, la cuenta no existe: ese x queda prohibido."
        reto="Marca en la recta los x prohibidos." />
    );
  }

  const it = ITEMS[ronda.paso];
  const prohib = it.prohibidos;

  function tocar(v) {
    if (ronda.resuelto) return;
    setNinguno(false); setComprobados(null); setRetro(null);
    setMarcados((m) => (m.includes(v) ? m.filter((y) => y !== v) : [...m, v].sort((a, b) => a - b)));
  }
  function tocarNinguno() { if (ronda.resuelto) return; setMarcados([]); setComprobados(null); setRetro(null); setNinguno((n) => !n); }

  function comprobar() {
    if (!marcados.length && !ninguno) { setRetro({ estado: "mal", texto: "Toca al menos un valor, o «Ninguno»." }); return; }
    const res = {};
    for (const v of marcados) res[v] = prohib.includes(v) ? "si" : "no";
    setComprobados(res);
    const sobran = marcados.filter((v) => !prohib.includes(v));
    const faltan = prohib.filter((v) => !marcados.includes(v));
    if (!sobran.length && !faltan.length) {
      const ok = fallos === 0;
      setRetro({ estado: "bien", texto: it.bien });
      ronda.anotar(it.id, ok, ninguno ? "ninguno" : marcados.join(","));
      return;
    }
    setFallos((f) => f + 1); onFallo?.({ item: it.id });
    if (sobran.length) {
      const v = sobran[0], arriba = val(it.num, v), abajo = val(it.den, v);
      setRetro({ estado: "mal", texto: arriba === 0
        ? `Con x = ${num(v)} arriba da 0 y abajo ${num(abajo)}: 0 ÷ ${num(abajo)} = 0 sí existe.`
        : `Con x = ${num(v)} abajo da ${num(abajo)}, no 0: ese x sí sirve.` });
      return;
    }
    if (ninguno) { const v = faltan[0]; setRetro({ estado: "mal", texto: `Con x = ${num(v)} abajo da 0. ${it.falta}`.trim() }); return; }
    setRetro({ estado: "mal", texto: `${it.nota?.[faltan[0]] ? `Te falta uno. ${it.nota[faltan[0]]}` : `Te falta uno. ${it.falta}`}` });
  }
  function ver() {
    setMarcados(prohib); setNinguno(!prohib.length);
    const res = {}; for (const v of prohib) res[v] = "si"; setComprobados(res);
    setRetro({ estado: "bien", texto: it.bien });
    ronda.anotar(it.id, false, "vio la respuesta");
  }
  function seguir() { setMarcados([]); setNinguno(false); setComprobados(null); setFallos(0); setRetro(null); ronda.seguir(); }

  const probar = [...new Set([...marcados, ...(ronda.resuelto ? prohib : [])])].sort((a, b) => a - b);

  return (
    <div className="of" data-pieza={id}>
      <style>{CSS_OF}{CSS_EA}{CSS_RA}{CSS}</style>
      <Progreso total={ITEMS.length} resultados={ronda.resultados} />
      <div className="of-escena" data-escena style={{ display: "flex", alignItems: "flex-end", gap: 6, padding: "8px 10px 0" }}>
        <Teo tamano={100} animo={ronda.resuelto ? "feliz" : "tranquila"} style={{ flex: "none" }} />
        <div style={{ paddingBottom: 12, minWidth: 0 }}>
          <p className="of-rotulo">{it.titulo}</p>
          <p className="of-texto" style={{ fontSize: 15, marginTop: 4 }}>Una fórmula de Teo, en x.</p>
        </div>
      </div>
      <div className="ra-hoja" key={it.id} data-escena aria-label={`Fracción: (${it.num}) entre (${it.den})`}>
        <p className="ra-ley"><span><i style={{ color: "#0b7d93" }}>■</i> numerador</span><span><i style={{ color: "#9a6b00" }}>■</i> denominador</span></p>
        <Formula tex={`\\dfrac{\\color{#0b7d93}{${texR(it.num)}}}{\\color{#9a6b00}{${texR(it.den)}}}`} />
        {ronda.resuelto && <p className="h01-dom of-cae" style={{ color: "#121418", marginTop: 6 }}>{prohib.length ? `x ≠ ${prohib.map(num).join(", x ≠ ")}` : "Ningún x prohibido"}</p>}
      </div>
      <h2 className="of-consigna">¿Qué x hacen 0 el denominador?</h2>
      <RectaHuecos marcados={ronda.resuelto ? prohib : marcados} comprobados={comprobados} />
      <div className="h01-teclas" role="group" aria-label="Valores de x">
        {VALORES.map((v) => (
          <button key={v} type="button" className="h01-v" aria-pressed={marcados.includes(v)} data-res={comprobados?.[v]} data-valor={v}
            disabled={ronda.resuelto} onClick={() => tocar(v)} aria-label={`x igual a ${num(v)}`}>{num(v)}</button>
        ))}
        <button type="button" className="h01-v h01-ninguno" aria-pressed={ninguno} disabled={ronda.resuelto} onClick={tocarNinguno} data-ninguno>Ninguno está prohibido</button>
      </div>
      <RetroOF estado={retro?.estado}>{retro?.texto}</RetroOF>
      {comprobados && probar.length > 0 && (
        <div className="h01-gato of-cae" data-comprueba>
          <Gato tamano={72} animo={ronda.resuelto ? "feliz" : "quieta"} />
          <div>
            <p className="of-rotulo" style={{ marginBottom: 4 }}>El gato prueba abajo</p>
            <table><tbody>
              {probar.map((v) => { const a = val(it.den, v); return (
                <tr key={v}><td>x = {num(v)}</td><td>{a === 0 ? "0 → no existe" : `${num(a)} → existe`}</td></tr>
              ); })}
            </tbody></table>
          </div>
        </div>
      )}
      {!ronda.resuelto && (
        <BarraAccion>
          {fallos >= 2 ? (
            <div className="of-dos">
              <button type="button" className="of-boton" onClick={ver} data-ver>Ver respuesta</button>
              <button type="button" className="of-boton of-boton--primario" onClick={comprobar} data-comprobar>Comprobar</button>
            </div>
          ) : <button type="button" className="of-boton of-boton--primario" onClick={comprobar} data-comprobar>Comprobar</button>}
        </BarraAccion>
      )}
      <BotonSeguir ronda={{ ...ronda, seguir }} />
    </div>
  );
}
