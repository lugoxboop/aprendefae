/*
 * pc-fac-h04 · LOS DOS GRUPOS (Gen) — F3, agrupación. Medio.
 *
 * Construir: el pedido trae cuatro términos sin factor común en todos. Teo los
 * reparte en dos bandejas (ilustradas). El inspector (1) elige con qué término
 * va el primero, (2) en cada bandeja elige el factor que saca —y ve en vivo qué
 * queda adentro— hasta que las dos bandejas dejan EL MISMO paréntesis, que se
 * ilumina y viaja al frente, y (3) escribe la forma factorizada.
 * Errores del plan: quedarse a medio camino (x(a+b)+2(a+b)) y F11 (signo al
 * sacar un negativo en el segundo grupo). Varias agrupaciones sirven: todas
 * las válidas se aceptan.
 */
import { useMemo, useRef, useState } from "react";
import BarraAccion from "../../../../src/materias/BarraAccion.jsx";
import Formula from "../../../../src/mate/Formula.jsx";
import { CSS_TALLER, Ilustrado, RetroTT, Teo } from "./comun/taller.jsx";
import EntradaMate from "./comun/entrada.jsx";
import { revisar } from "./comun/revisor.js";

/* Términos como [coeficiente, grado]. */
export const PEDIDOS = [
  { id: "g1", terminos: [[1, 3], [2, 2], [3, 1], [6, 0]], final: "(x+2)(x^2+3)", mini: "Primer pedido: todos los signos son +." },
  { id: "g2", terminos: [[1, 3], [2, 2], [-3, 1], [-6, 0]], final: "(x+2)(x^2-3)", mini: "Mismo taller, pero ahora llegan dos términos negativos." },
  { id: "g3", terminos: [[2, 3], [-1, 2], [6, 1], [-3, 0]], final: "(2x-1)(x^2+3)", mini: "Aquí el paréntesis común lleva un 2 adelante." },
  { id: "g4", terminos: [[1, 3], [-5, 2], [-2, 1], [10, 0]], final: "(x-5)(x^2-2)", mini: "Último pedido: fíjate en el signo del segundo grupo." },
];

const mcd = (a, b) => { a = Math.abs(a); b = Math.abs(b); while (b) [a, b] = [b, a % b]; return a; };
const mono = ([c, d], primero = false) => {
  const s = c < 0 ? "-" : primero ? "" : "+";
  const a = Math.abs(c);
  const cuerpo = d === 0 ? `${a}` : `${a === 1 ? "" : a}x${d > 1 ? `^${d}` : ""}`;
  return `${s}${cuerpo}`;
};
export const texDe = (ts) => ts.map((t, k) => mono(t, k === 0)).join("");
const claveDe = (ts) => JSON.stringify(ts);

/* Los factores que se le pueden ofrecer a una bandeja: el mayor común con + y con −, y uno a medias. */
export function opcionesDe(grupo) {
  const g = mcd(grupo[0][0], grupo[1][0]);
  const m = Math.min(grupo[0][1], grupo[1][1]);
  const ops = [[g, m], [-g, m]];
  if (m > 0) ops.push([g, m - 1]); else if (g > 1) ops.push([1, 0]);
  return ops;
}
export const adentro = (grupo, [c, d]) => grupo.map(([tc, td]) => [tc / c, td - d]);

/* ¿Con este emparejamiento existe una elección que deje el mismo paréntesis? */
export function sirve(g1, g2) {
  for (const a of opcionesDe(g1)) for (const b of opcionesDe(g2)) if (claveDe(adentro(g1, a)) === claveDe(adentro(g2, b))) return true;
  return false;
}

const CSS = `
.h04-fila { display: flex; flex-wrap: wrap; justify-content: center; gap: 8px; }
.h04-term { padding: 8px 12px; border-radius: 10px; background: #F4EBD6; color: #121418; box-shadow: 0 3px 8px rgba(0,0,0,.3); }
.h04-term[data-uno="1"] { outline: 3px solid #6F86FF; outline-offset: 2px; }
.h04-bandejas { display: grid; grid-template-columns: 1fr 1fr; gap: 8px; }
.h04-bandeja { position: relative; display: grid; justify-items: center; align-content: start; gap: 8px; padding: 8px 6px 10px; border-radius: 12px; background: #1B1E24; border: 1px solid #3A3F49; }
.h04-bandeja img { width: 100%; height: auto; max-width: 150px; }
.h04-sobre { position: absolute; top: 18px; left: 0; right: 0; display: flex; justify-content: center; }
.h04-resul { min-height: 40px; display: flex; align-items: center; justify-content: center; text-align: center; font-size: 15px; }
.h04-resul .katex { white-space: nowrap; }
.h04-par[data-igual="1"] { color: #F592CF; text-shadow: 0 0 12px rgba(245,146,207,.55); }
.h04-chips { display: grid; grid-template-columns: 1fr; gap: 6px; width: 100%; }
.h04-chip { min-height: 44px; border-radius: 10px; border: 1.5px solid #3A3F49; background: #262A32; color: #F4F5F7; cursor: pointer; touch-action: manipulation; font: 600 16px/1 Geist, Inter, sans-serif; }
.h04-chip[aria-pressed="true"] { border-color: #6F86FF; background: rgba(111,134,255,.2); }
.h04-chip:focus-visible { outline: 3px solid #F2C14E; outline-offset: 1px; }
.h04-pares { display: grid; gap: 8px; }
.h04-final { display: flex; justify-content: center; padding: 10px; border-radius: 12px; border: 2px solid #F592CF; background: rgba(245,146,207,.08); }
@keyframes h04-viaja { from { transform: translateY(-46px) scale(.8); opacity: .2; } to { transform: none; opacity: 1; } }
.h04-viaja { animation: h04-viaja 600ms cubic-bezier(.3,.9,.4,1) both; }
@media (prefers-reduced-motion: reduce) { .h04-viaja { animation: tt-funde 150ms linear both; } }
.h04-barra { display: flex; gap: 5px; } .h04-barra span { flex: 1; height: 6px; border-radius: 999px; background: #262A32; }
.h04-barra span[data-hecho="1"] { background: #4FC2B2; } .h04-barra span[data-hecho="0"] { background: #F28B6A; }
`;

const plano = (s) => s.replace(/\^2/g, "²").replace(/\^3/g, "³").replace(/-/g, "−");
const F = ({ tex }) => <Formula tex={tex} />;
const fac = ([c, d]) => mono([c, d], true).replace(/^-1x/, "-x").replace(/^1x/, "x");

export default function H04DosGrupos({ pieza, terminar, onFallo }) {
  const [empezado, setEmpezado] = useState(false);
  const [i, setI] = useState(0);
  const [pareja, setPareja] = useState(null); // índice (1..3) del término que va con el primero
  const [malos, setMalos] = useState([]);
  const [elec, setElec] = useState([null, null]);
  const [fase, setFase] = useState("agrupar"); // agrupar → sacar → escribir → listo
  const [texto, setTexto] = useState("");
  const [fallos, setFallos] = useState(0);
  const [retro, setRetro] = useState(null);
  const [resultados, setResultados] = useState([]);
  const limpio = useRef(true);
  const detalle = useRef([]);
  const inicio = useRef(Date.now());
  const pd = PEDIDOS[i];
  const id = pieza?.id ?? "pc-fac-h04-dos-grupos";

  const grupos = useMemo(() => {
    if (pareja === null) return null;
    const t = pd.terminos;
    const resto = [1, 2, 3].filter((k) => k !== pareja);
    return [[t[0], t[pareja]], [t[resto[0]], t[resto[1]]]];
  }, [pareja, pd]);

  const dentro = grupos ? grupos.map((g, k) => (elec[k] ? adentro(g, elec[k]) : null)) : [null, null];
  const iguales = dentro[0] && dentro[1] && claveDe(dentro[0]) === claveDe(dentro[1]);

  function anotar(ok, respuesta) {
    setResultados((r) => [...r, ok]);
    detalle.current.push({ item: pd.id, ok, respuesta, orden: i + 1 });
    if (!ok) onFallo?.({ item: pd.id });
  }

  function emparejar(k) {
    const t = pd.terminos;
    const resto = [1, 2, 3].filter((j) => j !== k);
    if (!sirve([t[0], t[k]], [t[resto[0]], t[resto[1]]])) {
      limpio.current = false;
      setMalos((m) => [...m, k]);
      setRetro({ estado: "mal", texto: `Con ${plano(mono(t[0], true))} y ${plano(mono(t[k], true))} los paréntesis nunca coinciden. Prueba otra pareja.` });
      return;
    }
    setPareja(k); setElec([null, null]); setFase("sacar");
    setRetro({ estado: "bien", texto: "Buena pareja. Ahora saca el común de cada bandeja." });
  }

  function elegir(k, op) {
    if (fase !== "sacar") return;
    const nueva = [...elec]; nueva[k] = op; setElec(nueva);
    const d = grupos.map((g, j) => (nueva[j] ? adentro(g, nueva[j]) : null));
    if (d[0] && d[1] && claveDe(d[0]) === claveDe(d[1])) {
      setRetro({ estado: "bien", texto: "¡El mismo paréntesis en las dos! Ese es el factor común." });
      setFase("escribir");
    } else if (d[0] && d[1]) {
      const soloSigno = claveDe(d[0]) === claveDe(d[1].map(([c, g]) => [-c, g]));
      setRetro({ estado: "mal", texto: soloSigno ? "Casi: los paréntesis difieren en el signo. Saca el negativo." : "Los paréntesis no coinciden. Saca el mayor común de cada una." });
    } else setRetro(null);
  }

  function comprobar() {
    const r = revisar(texto, { pedida: texDe(pd.terminos), forma: "producto" });
    if (r.motivo === "vacio" || r.motivo === "ilegible") { setRetro({ estado: "mal", texto: r.motivo === "vacio" ? "Escribe tu respuesta en el campo." : "No logro leerlo. Revisa paréntesis y signos." }); return; }
    if (r.ok) { anotar(limpio.current && fallos === 0, texto); setRetro({ estado: "bien", texto: `Eso es: ${plano(pd.final)}. Dos factores, nada suelto.` }); setFase("listo"); return; }
    limpio.current = false; setFallos((f) => f + 1);
    setRetro({ estado: "mal", texto: r.motivo === "suma" ? "Aún hay un + entre dos productos. Saca el paréntesis común al frente." : "Multiplica tus factores: no da el pedido. Revisa los signos." });
  }

  function verRespuesta() { anotar(false, "vio la respuesta"); setRetro({ estado: "bien", texto: `La respuesta: ${plano(pd.final)}.` }); setFase("listo"); }

  function seguir() {
    if (i + 1 < PEDIDOS.length) { setI(i + 1); setPareja(null); setMalos([]); setElec([null, null]); setFase("agrupar"); setTexto(""); setFallos(0); setRetro(null); limpio.current = true; return; }
    const aciertos = resultados.filter(Boolean).length;
    terminar?.({ pct: Math.round((aciertos / PEDIDOS.length) * 100), duracionMs: Date.now() - inicio.current, detalle: detalle.current });
  }

  if (!empezado) {
    return (
      <div className="tt" data-pieza={id} data-inicio-hacer>
        <style>{CSS_TALLER}{CSS}</style>
        <div className="tt-escena" style={{ display: "flex", alignItems: "flex-end", justifyContent: "center", padding: "10px 6px 8px" }}>
          <Teo tamano={170} animo="tranquila" style={{ flex: "none" }} />
          <div style={{ display: "grid", gap: 4, flex: "none" }}>
            <Ilustrado id="bandeja-madera" alto={58} />
            <Ilustrado id="bandeja-madera" alto={58} />
          </div>
        </div>
        <p className="tt-papel">Tu papel: inspector del taller de Teo</p>
        <p className="tt-texto">Llegan pedidos de cuatro términos sin un factor común en todos. Teo los reparte en dos bandejas y saca el común de cada una.</p>
        <h2 className="tt-consigna">Arma dos bandejas que dejen el mismo paréntesis.</h2>
        <BarraAccion><button type="button" className="tt-boton tt-boton--primario" onClick={() => setEmpezado(true)} data-empezar>Empezar</button></BarraAccion>
      </div>
    );
  }

  const t = pd.terminos;
  return (
    <div className="tt" data-pieza={id}>
      <style>{CSS_TALLER}{CSS}</style>
      <div className="h04-barra" aria-label={`Pedido ${i + 1} de ${PEDIDOS.length}`}>
        {PEDIDOS.map((x, k) => <span key={x.id} data-hecho={k < resultados.length ? (resultados[k] ? "1" : "0") : undefined} />)}
      </div>
      <div className="tt-pizarra" style={{ padding: 12, display: "grid", gap: 12 }} data-escena>
        <div className="h04-fila" aria-label={`Pedido: ${texDe(t)}`}>
          {t.map((m, k) => <span key={k} className="h04-term" data-uno={k === 0 && fase === "agrupar" ? "1" : undefined}><F tex={mono(m, true)} /></span>)}
        </div>
        {!grupos && (
          <div className="h04-bandejas" aria-hidden="true">
            <div className="h04-bandeja" style={{ opacity: .85 }}><Ilustrado id="bandeja-madera" alto={64} /><span className="tt-rotulo">Bandeja 1</span></div>
            <div className="h04-bandeja" style={{ opacity: .85 }}><Ilustrado id="bandeja-madera" alto={64} /><span className="tt-rotulo">Bandeja 2</span></div>
          </div>
        )}
        {grupos && (
          <div className="h04-bandejas">
            {grupos.map((g, k) => (
              <div key={k} className="h04-bandeja tt-cae" data-bandeja={k}>
                <Ilustrado id="bandeja-madera" alto={52} />
                <div className="h04-sobre"><span className="h04-term" style={{ padding: "4px 8px", fontSize: 14 }}><F tex={texDe(g)} /></span></div>
                <div className="h04-resul">
                  {elec[k] ? (
                    <span><F tex={fac(elec[k])} /><span className="h04-par" data-igual={iguales ? "1" : undefined}><F tex={`(${texDe(dentro[k])})`} /></span></span>
                  ) : <span className="tt-texto--2" style={{ fontSize: 14 }}>¿Qué sacas?</span>}
                </div>
                {fase === "sacar" && (
                  <div className="h04-chips" role="group" aria-label={`Factor de la bandeja ${k + 1}`}>
                    {opcionesDe(g).map((op) => (
                      <button key={claveDe(op)} type="button" className="h04-chip" aria-pressed={claveDe(elec[k] ?? []) === claveDe(op)} onClick={() => elegir(k, op)} data-chip={`${k}:${fac(op)}`}>
                        <F tex={fac(op)} />
                      </button>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </div>
        )}
        {(fase === "escribir" || fase === "listo") && iguales && (
          <div className="h04-final h04-viaja" aria-label="El paréntesis común pasa al frente">
            <F tex={`${fac(elec[0])}\\textcolor{#F592CF}{(${texDe(dentro[0])})}${fac(elec[1]).startsWith("-") ? "" : "+"}${fac(elec[1])}\\textcolor{#F592CF}{(${texDe(dentro[1])})}`} />
          </div>
        )}
      </div>
      <p className="tt-texto--2" style={{ margin: 0, fontSize: 15 }}>{pd.mini}</p>
      {fase === "agrupar" && (
        <>
          <h2 className="tt-consigna">¿Con qué término va <Formula tex={mono(t[0], true)} /> en su bandeja?</h2>
          <div className="h04-pares">
            {[1, 2, 3].map((k) => (
              <button key={k} type="button" className="tt-boton" disabled={malos.includes(k)} onClick={() => emparejar(k)} data-pareja={k}>
                Con <F tex={mono(t[k], true)} />
              </button>
            ))}
          </div>
        </>
      )}
      {fase === "sacar" && <h2 className="tt-consigna">Elige qué sacar en cada bandeja.</h2>}
      {(fase === "escribir" || fase === "listo") && (
        <>
          <h2 className="tt-consigna">Escribe la forma factorizada.</h2>
          <EntradaMate valor={texto} onCambio={setTexto} onEnviar={() => fase === "escribir" && comprobar()} disabled={fase === "listo"} estado={retro?.estado} etiqueta="La forma factorizada" />
        </>
      )}
      {retro && <RetroTT estado={retro.estado}>{retro.texto}</RetroTT>}
      <BarraAccion>
        {fase === "listo" ? (
          <button type="button" className="tt-boton tt-boton--primario" onClick={seguir} data-siguiente>{i + 1 < PEDIDOS.length ? "Siguiente pedido" : "Terminar"}</button>
        ) : fase === "escribir" ? (
          fallos >= 2 ? (
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 8 }}>
              <button type="button" className="tt-boton" onClick={verRespuesta} data-ver>Ver respuesta</button>
              <button type="button" className="tt-boton tt-boton--primario" onClick={comprobar} data-comprobar>Comprobar</button>
            </div>
          ) : <button type="button" className="tt-boton tt-boton--primario" onClick={comprobar} data-comprobar>Comprobar</button>
        ) : <span />}
      </BarraAccion>
    </div>
  );
}
