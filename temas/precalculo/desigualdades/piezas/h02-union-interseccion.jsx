/*
 * pc-de-h02 · ¿UNIÓN O INTERSECCIÓN? (Gen) — D2 operaciones entre intervalos. Medio, 25 FP.
 *
 * Ingenio: para cada cosa de la cumbre hay DOS condiciones (A y B), dibujadas como dos
 * franjas sobre la recta: A con línea llena, B con línea a trazos (no solo color). El
 * coordinador PINTA el resultado tocando los tramos y los puntos de corte; luego lo
 * escribe. Al acertar, debajo de cada tramo aparece si está en A, en B, en los dos o en
 * ninguno: ∩ = en los dos, ∪ = en uno o en otro, a la vista.
 * Errores del plan: E-D3 (unión de dos pedazos escrita como lo de en medio, i2),
 * intersección vacía (i4), extremos al cruzar abierto con cerrado (i3).
 * Progresión: ∩ simple → ∪ en dos pedazos → ∩ con extremos mezclados → ∩ vacía → ∪ que se une.
 * Respaldo: representación visual enlazada a la simbólica (Ainsworth, 2006); contrastar
 * ∪ y ∩ sobre el mismo par de franjas (aprendizaje por contraste, Schwartz et al., 2011).
 */
import { useState } from "react";
import BarraAccion from "../../../../src/materias/BarraAccion.jsx";
import Formula from "../../../../src/mate/Formula.jsx";
import { BotonSeguir, CSS_DG, CSS_EA, CSS_OF, CSS_PR, Escena, Portada, PreguntaConjunto, Progreso, RectaTocable, RetroOF, T, Teo, leer, mismoConjunto, num, selAConjunto, selVacia, texIntervalo, texIntervaloPlano, useRonda } from "./comun/intervalos.jsx";

export const CASOS = [
  { id: "i1", op: "∩", objeto: "calendario-pared", titulo: "El día del taller", v: "d",
    a: { txt: "El salón está libre del día 2 al 8.", int: "[2,8]" }, b: { txt: "El ponente puede del día 5 al 11.", int: "[5,11]" },
    pide: "Días en que se cumplen las dos.", pedida: "[5,8]", tipicos: [{ resp: "[2,11]", retro: "Esa es la unión. Aquí sirven los días con salón Y ponente." }] },
  { id: "i2", op: "∪", objeto: "pantalla-salidas", titulo: "Vuelos sin huelga", v: "d",
    a: { txt: "Sirven los vuelos hasta el día 2, incluido.", int: "(-∞,2]" }, b: { txt: "También sirven los del día 4 en adelante.", int: "[4,∞)" },
    pide: "Días que sirven por A o por B.", pedida: "(-∞,2]∪[4,∞)", tipicos: [{ resp: "[2,4]", retro: "Lo de en medio no está en A ni en B: son dos pedazos." }, { resp: "(2,4)", retro: "Eso es justo lo que NO sirve: el hueco entre A y B." }] },
  { id: "i3", op: "∩", objeto: "reloj-pared", titulo: "La hora del bus", v: "h",
    a: { txt: "El bus sale después de las 2 y hasta las 6, incluida.", int: "(2,6]" }, b: { txt: "El delegado llega desde las 4 y antes de las 9.", int: "[4,9)" },
    pide: "Horas que cumplen las dos.", pedida: "[4,6]", tipicos: [{ resp: "(4,6]", retro: "A las 4 ya llegó el delegado y el bus sigue: 4 entra." }, { resp: "(2,9)", retro: "Esa es la unión; aquí deben cumplirse las dos." }] },
  { id: "i4", op: "∩", objeto: "calendario-pared", titulo: "Otro ponente", v: "d",
    a: { txt: "El salón está libre del día 1 al 3.", int: "[1,3]" }, b: { txt: "Este ponente puede después del día 5 y hasta el 8.", int: "(5,8]" },
    pide: "Días que cumplen las dos.", pedida: "∅", tipicos: [{ resp: "(3,5]", retro: "Ese hueco no está en ninguna. No hay días comunes: ∅." }, { resp: "[1,3]∪(5,8]", retro: "Esa es la unión. En los dos a la vez no hay ninguno." }] },
  { id: "i5", op: "∪", objeto: "termometro-pared", titulo: "Ropa de la delegación", v: "t",
    a: { txt: "La chaqueta sirve de −2 °C a menos de 3 °C.", int: "[-2,3)" }, b: { txt: "El saco sirve de 1 °C a 6 °C.", int: "[1,6]" },
    pide: "Temperaturas cubiertas por A o por B.", pedida: "[-2,6]", tipicos: [{ resp: "[1,3)", retro: "Esa es la intersección; la unión toma todo lo de A y de B." }, { resp: "[-2,3)∪[1,6]", retro: "Se tocan: une los pedazos en un solo intervalo." }] },
];

/* En qué conjunto está cada tramo, para el rótulo de debajo al acertar. */
const dentro = (partes, x) => partes.some((p) => (x > p.a || (x === p.a && p.ac)) && (x < p.b || (x === p.b && p.bc)));
function cortesDe(c) {
  const s = new Set();
  for (const p of [...leer(c.a.int).partes, ...leer(c.b.int).partes]) { if (isFinite(p.a)) s.add(p.a); if (isFinite(p.b)) s.add(p.b); }
  return [...s].sort((x, y) => x - y);
}
const medio = (cortes, k) => (k === 0 ? cortes[0] - 1 : k === cortes.length ? cortes[k - 1] + 1 : (cortes[k - 1] + cortes[k]) / 2);

const CSS = `
.h02-op { display: inline-grid; place-items: center; width: 46px; height: 46px; border-radius: 12px; border: 2px solid #6F86FF; color: #C9D2FF; font: 800 26px/1 Geist, Inter, sans-serif; background: rgba(111,134,255,.14); flex: none; }
.h02-cond { display: grid; grid-template-columns: 34px 1fr; gap: 6px 8px; align-items: center; font-size: 15px; line-height: 1.35; }
.h02-cond i { font-style: normal; display: grid; place-items: center; height: 30px; border-radius: 8px; font: 800 15px/1 "Geist Mono", monospace; color: #0d1220; }
.h02-ficha { display: grid; gap: 8px; padding: 10px 12px; border-radius: 14px; background: #1B1E24; border: 1px solid #3A3F49; }
.h02-pide { display: flex; gap: 10px; align-items: center; }
.h02-pide p { margin: 0; font-weight: 600; }
.h02-ley { display: flex; gap: 14px; font: 600 12.5px/1.2 "Geist Mono", monospace; color: #B6BBC5; padding: 0 6px; }
.h02-ley span { display: inline-flex; align-items: center; gap: 6px; }
.h02-ley svg { width: 28px; height: 8px; }
`;

export default function H02UnionInterseccion({ pieza, terminar, onFallo }) {
  const id = pieza?.id ?? "pc-de-h02-union-interseccion";
  const [empezado, setEmpezado] = useState(false);
  const ronda = useRonda(CASOS.length, terminar);
  const c = CASOS[ronda.paso];
  const cortes = cortesDe(c);
  const A = leer(c.a.int).partes, B = leer(c.b.int).partes, meta = leer(c.pedida).partes;
  const [sel, setSel] = useState(() => selVacia(cortesDe(CASOS[0])));
  const [pintada, setPintada] = useState(false);
  const [fallos, setFallos] = useState(0);
  const [retro, setRetro] = useState(null);

  if (!empezado) {
    return (
      <Portada id={id} css={CSS_EA + CSS_PR + CSS_DG + CSS} onEmpezar={() => setEmpezado(true)}
        escena={<Escena izq={{ id: "calendario-pared", alto: 92 }} mascota={<Teo tamano={160} style={{ flex: "none", margin: "0 -4px" }} />} der={{ id: "pantalla-salidas", alto: 80 }} alto={214} />}
        papel="coordinador de logística de la delegación"
        contexto="Cada decisión de la cumbre depende de dos condiciones, A y B. A veces deben cumplirse las dos; a veces basta una."
        reto="Pinta en la recta los valores que sirven y escríbelos." />
    );
  }

  function tocar({ tipo, k }) {
    setRetro(null);
    setSel((s) => tipo === "tramo" ? { ...s, tramos: s.tramos.map((v, i) => (i === k ? !v : v)) } : { ...s, puntos: s.puntos.map((v, i) => (i === k ? !v : v)) });
  }
  function comprobar() {
    const dada = selAConjunto(cortes, sel);
    if (mismoConjunto(dada, meta)) { setPintada(true); setRetro({ estado: "bien", texto: c.op === "∩" ? "Eso: solo lo que está en A y en B." : "Eso: todo lo que está en A o en B." }); return; }
    setFallos((f) => f + 1); onFallo?.({ item: c.id });
    const uni = cortes.length + 1, tramosBien = Array.from({ length: uni }, (_, k) => dentro(meta, medio(cortes, k)) === !!sel.tramos[k]).every(Boolean);
    let t;
    const todosA = Array.from({ length: uni }, (_, k) => dentro(A, medio(cortes, k)) || dentro(B, medio(cortes, k)));
    const ambos = Array.from({ length: uni }, (_, k) => dentro(A, medio(cortes, k)) && dentro(B, medio(cortes, k)));
    if (tramosBien) t = "Los tramos van bien; revisa los puntos: ¿cada número de corte cumple?";
    else if (c.op === "∩" && sel.tramos.every((v, k) => v === todosA[k])) t = "Eso es la unión. ∩ pide lo que está en LOS DOS.";
    else if (c.op === "∪" && sel.tramos.every((v, k) => v === ambos[k])) t = "Eso es la intersección. ∪ basta con estar en uno.";
    else if (c.op === "∪" && sel.tramos.some((v, k) => v && !todosA[k])) t = "Pintaste un tramo que no está ni en A ni en B.";
    else t = c.op === "∩" ? "Mira cada tramo: ¿está en A y también en B?" : "Mira cada tramo: ¿está en A o en B?";
    setRetro({ estado: "mal", texto: t });
  }
  function seguir() {
    const sig = CASOS[ronda.paso + 1];
    if (sig) setSel(selVacia(cortesDe(sig)));
    setPintada(false); setFallos(0); setRetro(null); ronda.seguir();
  }
  const debajo = pintada ? Array.from({ length: cortes.length + 1 }, (_, k) => { const x = medio(cortes, k), a = dentro(A, x), b = dentro(B, x); return a && b ? "A y B" : a ? "A" : b ? "B" : "—"; }) : null;

  return (
    <div className="of" data-pieza={id}>
      <style>{CSS_OF}{CSS_EA}{CSS_PR}{CSS_DG}{CSS}</style>
      <Progreso total={CASOS.length} resultados={ronda.resultados} />
      <Escena mascota={<Teo tamano={100} animo={ronda.resuelto ? "feliz" : "tranquila"} style={{ flex: "none" }} />} der={{ id: c.objeto, alto: 66, abajo: 24 }} alto={124} style={{ justifyContent: "flex-start" }}>
        <div style={{ paddingBottom: 30, minWidth: 0, flex: 1 }}>
          <p className="of-rotulo">Caso {ronda.paso + 1} · {c.titulo}</p>
          <p className="of-texto" style={{ fontSize: 14.5, marginTop: 4 }}>Cifras inventadas.</p>
        </div>
      </Escena>
      <div className="h02-ficha of-cae" key={c.id}>
        <div className="h02-cond">
          <i style={{ background: T.dos }}>A</i><span>{c.a.txt} <Formula tex={texIntervalo(A)} /></span>
          <i style={{ background: "transparent", border: `2px dashed ${T.dos}`, color: T.dos }}>B</i><span>{c.b.txt} <Formula tex={texIntervalo(B)} /></span>
        </div>
        <div className="h02-pide"><span className="h02-op" aria-label={c.op === "∩" ? "intersección" : "unión"}>{c.op}</span><p>{c.pide} <span className="of-texto--2" style={{ fontWeight: 500 }}>{c.op === "∩" ? "(intersección: en las dos)" : "(unión: en una o en otra)"}</span></p></div>
      </div>
      <div className="dg-pizarra" data-escena>
        <div className="h02-ley" aria-hidden="true">
          <span><svg viewBox="0 0 28 8"><line x1="2" y1="4" x2="26" y2="4" stroke={T.dos} strokeWidth="5" strokeLinecap="round" /></svg>A</span>
          <span><svg viewBox="0 0 28 8"><line x1="2" y1="4" x2="26" y2="4" stroke={T.dos} strokeWidth="5" strokeDasharray="6 5" /></svg>B</span>
          <span><svg viewBox="0 0 28 8"><line x1="2" y1="4" x2="26" y2="4" stroke={T.sol} strokeWidth="6" strokeLinecap="round" /></svg>Tu resultado</span>
        </div>
        <RectaTocable key={c.id} cortes={cortes} sel={sel} onTocar={tocar} deshabilitado={pintada} debajo={debajo}
          fondo={[...A.map((p) => ({ ...p, color: T.dos })), ...B.map((p) => ({ ...p, color: T.dos, guion: true }))].map((f, k, arr) => ({ ...f, fila: k }))} />
      </div>
      {!pintada && <h2 className="of-consigna">Toca los tramos y los puntos que sirven.</h2>}
      <RetroOF estado={retro?.estado}>{retro?.texto}</RetroOF>
      {!pintada && <BarraAccion><button type="button" className="of-boton of-boton--primario" onClick={comprobar} data-comprobar-recta>Comprobar lo pintado</button></BarraAccion>}
      {pintada && !ronda.resuelto && (
        <>
          <h2 className="of-consigna">Escribe el resultado.</h2>
          <PreguntaConjunto key={"q" + c.id} pedida={c.pedida} tipicos={c.tipicos} variable={c.v} conTodo etiqueta="El resultado"
            retroBien={`${c.op === "∩" ? "A ∩ B" : "A ∪ B"} = ${texIntervaloPlano(meta)}.`}
            onResuelta={({ ok, respuesta }) => ronda.anotar(c.id, ok && fallos === 0, respuesta)} onFallo={() => onFallo?.({ item: c.id })} />
        </>
      )}
      {ronda.resuelto && <RetroOF estado="bien">{`${c.op === "∩" ? "A ∩ B" : "A ∪ B"} = ${texIntervaloPlano(meta)}`}</RetroOF>}
      <BotonSeguir ronda={{ ...ronda, seguir }} />
    </div>
  );
}
