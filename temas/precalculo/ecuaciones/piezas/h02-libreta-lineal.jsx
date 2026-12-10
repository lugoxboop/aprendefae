/*
 * pc-ec-h02 · LA LIBRETA DEL PASANTE (Gen) — Q2 lineales y Q3 lineales con fracciones. Medio.
 *
 * Ingenio: el conejo pasante resolvió las cuentas de la cumbre en su libreta. El
 * analista toca la PRIMERA línea mala (o «No hay error») y escribe el x bueno.
 * Luego la balanza del panda prueba los dos valores en la ecuación ORIGINAL: con
 * el de la libreta la viga se inclina; con el bueno se nivela (el error se ve, no
 * se cuenta). Errores del plan: E-Q1 (dividir solo un término, e1), E-Q2 (signo
 * al pasar, e2), E-Q3 (multiplicar solo la fracción, e3 y e5); e4 está bien a
 * propósito. e1 primero, e2–e4 al azar, e5 al final (la más difícil).
 * Respaldo: ejemplos erróneos (Große y Renkl, 2007; Adams et al., 2014);
 * comprobar sustituyendo (plan Q1).
 */
import { useState } from "react";
import BarraAccion from "../../../../src/materias/BarraAccion.jsx";
import Formula from "../../../../src/mate/Formula.jsx";
import { Conejo, CSS_OF, Ilustrado, Portada, PreguntaNumero, Progreso, RetroOF, barajar } from "./comun/oficina.jsx";
import { BotonSeguir, CSS_EA, useRonda } from "./comun/presupuesto.jsx";
import { Balanza, CSS_BZ } from "./comun/balanza.jsx";
import { evaluar } from "./comun/algebra.js";
import { aFraccion, texNumero, verNumero } from "./comun/numeros.js";

/* izq/der: los lados de la original (para evaluar); tex: cómo se ve. */
export const PAGINAS = [
  { id: "e1", titulo: "Sillas por fila", tex: "4x+8=20", izq: "4x+8", der: "20",
    lineas: ["x+8=5", "x=-3"], mala: 0, libreta: -3, pedida: 3,
    porLinea: ["Ahí: dividió entre 4 solo el 4x. El 8 también se divide.", "Esa sale bien de la anterior: el error venía de antes."],
    bien: "x = 3: restas 8 (4x = 12) y divides entre 4.",
    tipicos: [{ resp: "-3", retro: "Ese es el de la libreta: el 8 también se divide entre 4." }, { resp: "7", retro: "20 + 8 no: el 8 se resta a los dos lados." }] },
  { id: "e2", titulo: "Mesas que faltan", tex: "3x-4=8", izq: "3x-4", der: "8",
    lineas: ["3x=4", "x=\\tfrac{4}{3}"], mala: 0, libreta: "4/3", pedida: 4,
    porLinea: ["Ahí: para quitar −4 se suma 4 a los dos lados: 3x = 12.", "Esa sale bien de la anterior: el error venía de antes."],
    bien: "x = 4: sumas 4 (3x = 12) y divides entre 3.",
    tipicos: [{ resp: "4/3", retro: "Ese es el de la libreta: −4 pasa sumando, 8 + 4 = 12." }] },
  { id: "e3", titulo: "La mitad del transporte", tex: "\\tfrac{x}{2}+3=5", izq: "x/2+3", der: "5",
    lineas: ["x+3=10", "x=7"], mala: 0, libreta: 7, pedida: 4,
    porLinea: ["Ahí: multiplicó por 2 solo x/2. El 3 también: x + 6 = 10.", "Esa sale bien de la anterior: el error venía de antes."],
    bien: "x = 4: por 2 TODO, x + 6 = 10.",
    tipicos: [{ resp: "7", retro: "Ese es el de la libreta: el 3 también se multiplica por 2." }, { resp: "1", retro: "Revisa: x/2 = 2, así que x = 4, no 1." }] },
  { id: "e4", titulo: "Dos cotizaciones", tex: "5x-2=3x+6", izq: "5x-2", der: "3x+6",
    lineas: ["2x-2=6", "2x=8", "x=4"], mala: null, libreta: 4,
    porLinea: ["Esa está bien: restó 3x a los dos lados.", "Esa está bien: sumó 2 a los dos lados.", "Esa está bien: dividió todo entre 2."] },
  { id: "e5", titulo: "Tercios y sextos", tex: "\\tfrac{x}{3}+\\tfrac{1}{2}=\\tfrac{5}{6}", izq: "x/3+1/2", der: "5/6",
    lineas: ["2x+1=5", "x=2"], mala: 0, libreta: 2, pedida: 1,
    porLinea: ["Ahí: por 6, el 1/2 da 3, no 1. Queda 2x + 3 = 5.", "Esa sale bien de la anterior: el error venía de antes."],
    bien: "x = 1: por 6 todos los términos, 2x + 3 = 5.",
    tipicos: [{ resp: "2", retro: "Ese es el de la libreta: 6 · 1/2 = 3." }, { resp: "1/3", retro: "Revisa: 2x = 2, así que x = 1." }] },
];
const NO_ERROR = "no-error";
/* Un plato: la sustitución arriba y su valor abajo (cabe a 320 px). */
const dos = (arriba, val) => `\\begin{gathered}\\scriptstyle ${arriba}\\\\ =${texNumero(val)}\\end{gathered}`;

const CSS = `
.h02-libreta { position: relative; padding: 12px 12px 12px 34px; border-radius: 12px; background: #F6F1E7; color: #121418; box-shadow: 0 10px 24px rgba(0,0,0,.35);
  background-image: linear-gradient(90deg, transparent 24px, #e7a6a6 24px 26px, transparent 26px), repeating-linear-gradient(#F6F1E7 0 39px, #dfe6f2 39px 40px); }
.h02-libreta .katex { color: #121418; }
.h02-enun { font-size: 21px; padding: 2px 0 8px; }
.h02-linea { display: block; width: 100%; min-height: 52px; margin: 4px 0; padding: 6px 10px; border-radius: 10px; border: 2px solid transparent; background: rgba(255,255,255,.55); text-align: left; cursor: pointer; touch-action: manipulation; font-size: 20px; }
.h02-linea:focus-visible { outline: 3px solid #6F86FF; }
.h02-linea[data-marca="mala"] { border-color: #F28B6A; background: rgba(242,139,106,.14); }
.h02-linea[data-marca="mala"]::before { content: "✗ "; color: #b0402a; font-weight: 800; }
.h02-linea[data-marca="bien"] { border-color: #4FC2B2; }
.h02-linea[data-marca="bien"]::before { content: "✓ "; color: #1f7f72; font-weight: 800; }
.h02-linea:disabled { cursor: default; }
.h02-prueba { display: grid; gap: 8px; padding: 10px; border-radius: 14px; background: #151a26; border: 1px solid #3A3F49; }
.h02-cual { display: grid; grid-template-columns: 1fr 1fr; gap: 8px; }
.h02-cual button { font-size: 14.5px; padding: 8px 6px; }
.h02-cual button[aria-pressed="true"] { border-color: #6F86FF; background: rgba(111,134,255,.18); }
`;

const sust = (expr, v) => {
  const f = aFraccion(v), t = texNumero(f);
  const par = f.n < 0 || f.d !== 1 ? `\\left(${t}\\right)` : t;
  return expr.replace(/(\d)x/g, `$1\\cdot ${par}`).replace(/x\/(\d)/g, `\\tfrac{${t}}{$1}`).replace(/(\d)\/(\d)/g, "\\tfrac{$1}{$2}").replace(/x/g, t);
};

export default function H02LibretaLineal({ pieza, terminar, onFallo }) {
  const [empezado, setEmpezado] = useState(false);
  const [orden] = useState(() => [PAGINAS[0], ...barajar(PAGINAS.slice(1, 4)), PAGINAS[4]]);
  const ronda = useRonda(orden.length, terminar);
  const id = pieza?.id ?? "pc-ec-h02-libreta-lineal";
  const [hallada, setHallada] = useState(false);
  const [marcas, setMarcas] = useState({});
  const [fallos, setFallos] = useState(0);
  const [retro, setRetro] = useState(null);
  const [cual, setCual] = useState("libreta");

  if (!empezado) {
    return (
      <Portada id={id} css={CSS_EA + CSS_BZ + CSS} onEmpezar={() => setEmpezado(true)}
        escena={
          <div className="of-escena of-escena--piso" data-escena style={{ display: "flex", alignItems: "flex-end", justifyContent: "center", padding: "12px 6px 0", minHeight: 210 }}>
            <Ilustrado id="libreta-anillada" alto={84} style={{ flex: "none", marginBottom: 22 }} />
            <Conejo tamano={160} style={{ flex: "none", margin: "0 -4px" }} />
            <Ilustrado id="escritorio-madera" alto={92} style={{ flex: "none", marginBottom: 20 }} />
          </div>
        }
        papel="analista de presupuestos de la cumbre"
        contexto="El pasante resolvió en su libreta las ecuaciones de la cumbre. A veces hace una operación en un solo término o en un solo lado."
        reto="Toca la primera línea con error y corrígela." />
    );
  }

  const pg = orden[ronda.paso];
  const escribir = hallada && pg.mala !== null && !ronda.resuelto;

  function tocar(k) {
    if (hallada || ronda.resuelto) return;
    if (k === pg.mala) { setMarcas({ [k]: "mala" }); setHallada(true); setRetro({ estado: "bien", texto: pg.porLinea[k] }); return; }
    if (k === NO_ERROR) {
      if (pg.mala === null) { setMarcas(Object.fromEntries(pg.lineas.map((_, i) => [i, "bien"]))); setHallada(true); setRetro({ estado: "bien", texto: "Correcto: esta página no tiene error." }); ronda.anotar(pg.id, fallos === 0, "no hay error"); return; }
      setFallos((f) => f + 1); onFallo?.({ item: pg.id }); setRetro({ estado: "mal", texto: "Sí hay un error. Mira qué se hizo a cada término." }); return;
    }
    setFallos((f) => f + 1); onFallo?.({ item: pg.id });
    setMarcas((m) => ({ ...m, [k]: "bien" }));
    setRetro({ estado: "mal", texto: pg.porLinea[k] });
  }
  function seguir() { setHallada(false); setMarcas({}); setFallos(0); setRetro(null); setCual("libreta"); ronda.seguir(); }

  const v = cual === "bueno" && pg.pedida !== undefined ? pg.pedida : pg.libreta;
  const vi = evaluar(pg.izq, { x: aFraccion(v) }), vd = evaluar(pg.der, { x: aFraccion(v) });
  const dif = vi && vd ? vi.n / vi.d - vd.n / vd.d : 0;

  return (
    <div className="of" data-pieza={id}>
      <style>{CSS_OF}{CSS_EA}{CSS_BZ}{CSS}</style>
      <Progreso total={orden.length} resultados={ronda.resultados} />
      <div className="of-escena" data-escena style={{ display: "flex", alignItems: "flex-end", gap: 6, padding: "8px 10px 0" }}>
        <Conejo tamano={96} animo={hallada && pg.mala !== null ? "triste" : "tranquila"} style={{ flex: "none" }} />
        <div style={{ paddingBottom: 12, minWidth: 0 }}>
          <p className="of-rotulo">Página {ronda.paso + 1} · {pg.titulo}</p>
          <p className="of-texto" style={{ fontSize: 15, marginTop: 4 }}>La libreta del pasante (cifras inventadas).</p>
        </div>
      </div>
      <div className="h02-libreta of-cae" key={pg.id} data-escena>
        <div className="h02-enun" aria-label="La ecuación"><Formula tex={pg.tex} /></div>
        {pg.lineas.map((l, k) => (
          <button key={k} type="button" className="h02-linea" data-linea={k} data-marca={marcas[k]} disabled={hallada || ronda.resuelto} onClick={() => tocar(k)} aria-label={`Línea ${k + 1}`}>
            <Formula tex={l} />
          </button>
        ))}
      </div>
      {!hallada && <h2 className="of-consigna">Toca la primera línea con error.</h2>}
      <RetroOF estado={retro?.estado}>{retro?.texto}</RetroOF>
      {escribir && (
        <>
          <h2 className="of-consigna">¿Cuánto vale x de verdad?</h2>
          <PreguntaNumero key={"q" + pg.id} pedida={pg.pedida} tipicos={pg.tipicos} retroBien={pg.bien} etiqueta="El valor de x"
            prefijo={<span style={{ font: "700 20px/1 Geist Mono, monospace", color: "#4FC9E0", whiteSpace: "nowrap" }}>x =</span>}
            onResuelta={({ ok, respuesta }) => { setCual("bueno"); ronda.anotar(pg.id, ok && fallos === 0, respuesta); }} onFallo={() => onFallo?.({ item: pg.id })} />
        </>
      )}
      {ronda.resuelto && (
        <div className="h02-prueba of-cae" data-comprueba>
          <p className="of-rotulo">La balanza prueba en la ecuación original</p>
          {pg.pedida !== undefined && (
            <div className="h02-cual" role="group" aria-label="Qué valor probar">
              <button type="button" className="of-boton" aria-pressed={cual === "libreta"} onClick={() => setCual("libreta")} data-cual="libreta">Libreta: x = {verNumero(pg.libreta)}</button>
              <button type="button" className="of-boton" aria-pressed={cual === "bueno"} onClick={() => setCual("bueno")} data-cual="bueno">Bueno: x = {verNumero(pg.pedida)}</button>
            </div>
          )}
          <Balanza izq={dos(sust(pg.izq, v), vi)} der={pg.der.includes("x") ? dos(sust(pg.der, v), vd) : texNumero(vd)}
            inclina={dif === 0 ? 0 : Math.sign(dif) * 0.8} nivel={dif === 0}
            etiqueta={`Con x = ${verNumero(v)}: izquierda ${verNumero(vi)}, derecha ${verNumero(vd)}. ${dif === 0 ? "Nivelada" : "Inclinada"}.`} />
        </div>
      )}
      {!hallada && !ronda.resuelto && (
        <BarraAccion><button type="button" className="of-boton" onClick={() => tocar(NO_ERROR)} data-no-error>No hay error en esta página</button></BarraAccion>
      )}
      <BotonSeguir ronda={{ ...ronda, seguir }} />
    </div>
  );
}
