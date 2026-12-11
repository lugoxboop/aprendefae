/*
 * c1-des-h06 · ¿LO INCLUYO O NO? (Gen) — D6 desigualdad racional. Medio, 25 FP.
 *
 * Ingenio: la razón «votos por mesa abierta» da desigualdades con fracciones (cifras de
 * ejemplo). Antes de todo, una apuesta (PyR del plan, solo en q1): «¿puedo pasar x − 1 a
 * multiplicar?». Luego, por cada fracción: Paso 1, el analista CLASIFICA cada punto
 * crítico mirando qué pasa al reemplazarlo: si da 0/algo, ● entra (con ≥ o ≤) u ○ no
 * entra (con > o <); si da algo/0, va al CANDADO: no existe, nunca entra. Paso 2, con los
 * signos ya escritos bajo la recta, toca los tramos que cumplen. La solución sale de juntar
 * las dos decisiones.
 * Idea del plan (D6): el denominador también da puntos críticos y NUNCA se incluye; no se
 * multiplica en cruz sin saber el signo. Errores: E-D3 (multiplicar por x − 1), E-D4
 * (incluir el cero del denominador).
 * Progresión: ≥ con un punto de cada uno → estricta → ≤ → factor 3 − x → dos ceros abajo.
 * Respaldo: predecir y ser refutado (hipercorrección, Butterfield y Metcalfe, 2001);
 * clasificar con la razón a la vista, sustitución concreta (Chi et al., 1994).
 */
import { useState } from "react";
import BarraAccion from "../../../../src/materias/BarraAccion.jsx";
import Formula from "../../../../src/mate/Formula.jsx";
import { BotonSeguir, CSS_C1H, CSS_DG, CSS_EA, CSS_OF, CSS_PR, Elige, Escena, Hoja, Ilustrado, PAPEL, Portada, Progreso, RectaTocable, RetroOF, Teo, leer, mismoConjunto, num, texIntervalo, useRonda } from "./comun-hacer.jsx";

/* puntos: [{ x, de: "num" | "den", sust: TeX de lo que da al reemplazar }] · signos: bajo cada tramo */
export const FRACCIONES = [
  { id: "q1", titulo: "Mesas A contra B", tex: "\\dfrac{x+1}{x-1} \\ge 0", estricta: false, min: -3, max: 3,
    puntos: [{ x: -1, de: "num", sust: "\\tfrac{0}{-2} = 0" }, { x: 1, de: "den", sust: "\\tfrac{2}{0}" }], signos: ["+", "−", "+"], pedida: "(-∞,-1]∪(1,∞)" },
  { id: "q2", titulo: "Jurados por mesa", tex: "\\dfrac{x-2}{x+3} < 0", estricta: true, min: -5, max: 4,
    puntos: [{ x: -3, de: "den", sust: "\\tfrac{-5}{0}" }, { x: 2, de: "num", sust: "\\tfrac{0}{5} = 0" }], signos: ["+", "−", "+"], pedida: "(-3,2)" },
  { id: "q3", titulo: "Votos nulos por mesa", tex: "\\dfrac{x}{x-4} \\le 0", estricta: false, min: -2, max: 6,
    puntos: [{ x: 0, de: "num", sust: "\\tfrac{0}{-4} = 0" }, { x: 4, de: "den", sust: "\\tfrac{4}{0}" }], signos: ["+", "−", "+"], pedida: "[0,4)" },
  { id: "q4", titulo: "Mesas sin reemplazo", tex: "\\dfrac{3-x}{x+1} > 0", estricta: true, min: -3, max: 5,
    puntos: [{ x: -1, de: "den", sust: "\\tfrac{4}{0}" }, { x: 3, de: "num", sust: "\\tfrac{0}{4} = 0" }], signos: ["−", "+", "−"], pedida: "(-1,3)" },
  { id: "q5", titulo: "Reparto en dos turnos", tex: "\\dfrac{x+2}{(x-1)(x-5)} \\ge 0", estricta: false, min: -4, max: 7,
    puntos: [{ x: -2, de: "num", sust: "\\tfrac{0}{21} = 0" }, { x: 1, de: "den", sust: "\\tfrac{3}{0}" }, { x: 5, de: "den", sust: "\\tfrac{7}{0}" }], signos: ["−", "+", "−", "+"], pedida: "[-2,1)∪(5,∞)" },
];
const APUESTA = [
  { id: "no", texto: "No: no sé si x − 1 es positivo", retro: "Eso: si x − 1 es negativo, el sentido se voltea." },
  { id: "si", texto: "Sí, y el ≥ se queda igual", retro: "Si x − 1 es negativo, el ≥ se voltea: no lo sabes." },
  { id: "siempre", texto: "Sí, pero siempre volteo el ≥", retro: "Solo se voltea si x − 1 es negativo, y eso depende de x." },
];
const CLASES = [
  { id: "entra", rot: "● Entra" },
  { id: "fuera", rot: "○ No entra" },
  { id: "candado", rot: "No existe" },
];
const claseDe = (q, p) => (p.de === "den" ? "candado" : q.estricta ? "fuera" : "entra");
function retroClase(q, p, elegida) {
  if (p.de === "den") return elegida === "entra" ? "Da algo entre 0: no existe. Nunca entra." : "No es que valga 0: es ÷ 0. Va al candado.";
  if (elegida === "candado") return "Da 0 entre algo: eso sí existe y vale 0.";
  return q.estricta ? "Vale 0, y la desigualdad es estricta: 0 no cumple." : "Vale 0, y ≥ o ≤ acepta el 0: entra.";
}

const CSS = `
.h06-hoja { font-size: 24px; text-align: center; }
.h06-pts { display: grid; gap: 8px; }
.h06-pt { display: grid; grid-template-columns: auto 1fr; gap: 6px 10px; align-items: center; padding: 8px; border-radius: 12px; background: #1B1E24; border: 1.5px solid #3A3F49; }
.h06-pt[data-mal="1"] { border-color: #F28B6A; }
.h06-pt[data-bien="1"] { border-color: #4FC2B2; }
.h06-x { font: 700 15px/1.2 "Geist Mono", monospace; color: #F2C14E; }
.h06-sust { font-size: 18px; }
.h06-tres { grid-column: 1 / -1; display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 5px; }
.h06-tres button { min-height: 46px; border-radius: 10px; border: 1.5px solid #3A3F49; background: #151a26; color: #F4F5F7; font: 700 14px/1.1 Geist, Inter, sans-serif; cursor: pointer; touch-action: manipulation; display: flex; align-items: center; justify-content: center; gap: 4px; padding: 2px 4px; }
.h06-tres button[aria-pressed="true"] { border-color: #F2C14E; background: rgba(242,193,78,.16); }
.h06-tres button:disabled { cursor: default; }
.h06-tres img { width: 22px; height: 22px; object-fit: contain; }
.h06-candados { display: flex; justify-content: center; gap: 10px; flex-wrap: wrap; margin-top: 2px; font: 600 13px/1.2 "Geist Mono", monospace; color: #B6BBC5; }
.h06-candados span { display: inline-flex; align-items: center; gap: 4px; }
`;

export default function H06Incluyo({ pieza, terminar, onFallo }) {
  const id = pieza?.id ?? "c1-des-h06-incluyo";
  const [empezado, setEmpezado] = useState(false);
  const ronda = useRonda(FRACCIONES.length, terminar);
  const q = FRACCIONES[ronda.paso];
  const [apostada, setApostada] = useState(false);
  const [clases, setClases] = useState({});
  const [marcas, setMarcas] = useState({});
  const [fase, setFase] = useState("clasifica");
  const [tramos, setTramos] = useState([]);
  const [limpio, setLimpio] = useState(true);
  const [retro, setRetro] = useState(null);

  if (!empezado) {
    return (
      <Portada id={id} css={CSS_EA + CSS_PR + CSS_DG + CSS_C1H + CSS} onEmpezar={() => setEmpezado(true)}
        escena={<Escena izq={{ id: "urna-vidrio", alto: 88 }} mascota={<Teo tamano={160} style={{ flex: "none", margin: "0 -4px" }} />} der={{ id: "caja-fuerte", alto: 86 }} alto={214} />}
        papel={PAPEL}
        contexto="Las razones del escrutinio dan desigualdades con fracciones (cifras de ejemplo). Donde el denominador vale 0, la fracción no existe."
        reto="Decide qué puntos críticos entran y toca los tramos que cumplen." />
    );
  }

  const cortes = q.puntos.map((p) => p.x);
  function elegir(k, c) { if (fase !== "clasifica") return; setRetro(null); setMarcas({}); setClases((s) => ({ ...s, [k]: c })); }
  function comprobarClases() {
    const k = q.puntos.findIndex((p, i) => clases[i] !== claseDe(q, p));
    if (k < 0) { setMarcas(Object.fromEntries(q.puntos.map((_, i) => [i, "bien"]))); setFase("tramos"); setTramos(Array(cortes.length + 1).fill(false)); setRetro({ estado: "bien", texto: "Puntos listos. Ahora toca los tramos que cumplen." }); return; }
    setLimpio(false); onFallo?.({ item: q.id }); setMarcas({ [k]: "mal" });
    setRetro({ estado: "mal", texto: clases[k] === undefined ? `Falta decidir x = ${num(q.puntos[k].x)}.` : retroClase(q, q.puntos[k], clases[k]) });
  }
  const sel = { tramos, puntos: q.puntos.map((p) => claseDe(q, p) === "entra") };
  function tocar({ tipo, k }) { if (tipo !== "tramo" || ronda.resuelto) return; setRetro(null); setTramos((t) => t.map((v, i) => (i === k ? !v : v))); }
  function comprobarTramos() {
    const quiero = q.signos.map((s) => (q.tex.includes("\\ge") || q.tex.includes(">") ? s === "+" : s === "−"));
    const k = quiero.findIndex((v, i) => v !== tramos[i]);
    if (k < 0) { const meta = leer(q.pedida).partes; setRetro({ estado: "bien", texto: "Los tramos que cumplen, más los puntos ●. El candado nunca entra." }); ronda.anotar(q.id, limpio, texIntervalo(meta)); return; }
    setLimpio(false); onFallo?.({ item: q.id });
    const pide = quiero.some((v, i) => v && q.signos[i] === "+") ? "+" : "−";
    setRetro({ estado: "mal", texto: `Se piden los tramos ${pide}: mira los signos bajo la recta.` });
  }
  function seguir() { setClases({}); setMarcas({}); setFase("clasifica"); setTramos([]); setLimpio(true); setRetro(null); ronda.seguir(); }
  const meta = leer(q.pedida).partes;

  return (
    <div className="of" data-pieza={id}>
      <style>{CSS_OF}{CSS_EA}{CSS_PR}{CSS_DG}{CSS_C1H}{CSS}</style>
      <Progreso total={FRACCIONES.length} resultados={ronda.resultados} />
      <Escena mascota={<Teo tamano={96} animo={ronda.resuelto ? "feliz" : "tranquila"} style={{ flex: "none" }} />} der={{ id: "caja-fuerte", alto: 58, abajo: 24 }} alto={118} style={{ justifyContent: "flex-start" }}>
        <div style={{ paddingBottom: 30, flex: 1, minWidth: 0 }}><p className="of-rotulo">Razón {ronda.paso + 1} · {q.titulo}</p><p className="of-texto" style={{ fontSize: 14, marginTop: 4 }}>{!apostada && ronda.paso === 0 ? "Antes, una apuesta." : fase === "clasifica" ? "Paso 1: los puntos críticos." : "Paso 2: los tramos."}</p></div>
      </Escena>
      <Hoja key={q.id}><p className="h06-hoja"><Formula tex={q.tex} /></p></Hoja>
      {ronda.paso === 0 && !apostada ? (
        <>
          <h2 className="of-consigna">¿Puedes pasar x − 1 a multiplicar al otro lado?</h2>
          <Elige opciones={APUESTA} correcta="no" etiqueta="La apuesta" onFallo={() => onFallo?.({ item: "apuesta" })} onResuelta={() => setTimeout(() => setApostada(true), 1400)} />
        </>
      ) : (
        <>
          <div className="dg-pizarra" data-escena>
            {fase === "clasifica" ? (
              <div className="h06-pts">
                {q.puntos.map((p, k) => (
                  <div key={q.id + k} className="h06-pt" data-mal={marcas[k] === "mal" ? "1" : undefined}>
                    <span className="h06-x">x = {num(p.x)}</span>
                    <span className="h06-sust"><Formula tex={p.sust} /></span>
                    <div className="h06-tres" role="group" aria-label={`Punto x = ${num(p.x)}`}>
                      {CLASES.map((c) => (
                        <button key={c.id} type="button" aria-pressed={clases[k] === c.id} data-clase={`${k}-${c.id}`} onClick={() => elegir(k, c.id)}>
                          {c.id === "candado" && <Ilustrado id="caja-fuerte" alto={22} />}{c.rot}
                        </button>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <>
                <RectaTocable cortes={cortes} sel={sel} onTocar={tocar} min={q.min} max={q.max} debajo={q.signos} deshabilitado={ronda.resuelto} titulo="Recta: toca los tramos que cumplen; los puntos ya están decididos" />
                <p className="h06-candados">{q.puntos.filter((p) => p.de === "den").map((p) => <span key={p.x}><Ilustrado id="caja-fuerte" alto={18} />x = {num(p.x)} no existe</span>)}</p>
                {ronda.resuelto && <p style={{ textAlign: "center", fontSize: 21, margin: "4px 0 2px" }}><Formula tex={texIntervalo(meta)} /></p>}
              </>
            )}
          </div>
          {fase === "clasifica" && <h2 className="of-consigna">¿Cada punto entra, no entra o no existe?</h2>}
          {fase === "tramos" && !ronda.resuelto && <h2 className="of-consigna">¿Qué tramos cumplen? Tócalos.</h2>}
          <RetroOF estado={retro?.estado}>{retro?.texto}</RetroOF>
          {fase === "clasifica" && <BarraAccion><button type="button" className="of-boton of-boton--primario" onClick={comprobarClases} data-comprobar-clases>Comprobar los puntos</button></BarraAccion>}
          {fase === "tramos" && !ronda.resuelto && <BarraAccion><button type="button" className="of-boton of-boton--primario" onClick={comprobarTramos} data-comprobar-tramos>Comprobar los tramos</button></BarraAccion>}
        </>
      )}
      <BotonSeguir ronda={{ ...ronda, seguir }} />
    </div>
  );
}
// Comprobación interna (no se usa en la pieza): la selección de tramos + puntos da la pedida.
export const _cuadra = () => FRACCIONES.every((q) => {
  const quiero = q.signos.map((s) => (q.tex.includes("\\ge") || q.tex.includes(">") ? s === "+" : s === "−"));
  const cortes = q.puntos.map((p) => p.x);
  const partes = [];
  quiero.forEach((v, k) => { if (v) partes.push({ a: k ? cortes[k - 1] : -Infinity, b: k < cortes.length ? cortes[k] : Infinity, ac: k > 0 && claseDe(q, q.puntos[k - 1]) === "entra", bc: k < cortes.length && claseDe(q, q.puntos[k]) === "entra" }); });
  return mismoConjunto(leer(partes.map((p) => `${p.ac ? "[" : "("}${p.a === -Infinity ? "-∞" : p.a},${p.b === Infinity ? "∞" : p.b}${p.bc ? "]" : ")"}`).join("∪")).partes, leer(q.pedida).partes);
});
