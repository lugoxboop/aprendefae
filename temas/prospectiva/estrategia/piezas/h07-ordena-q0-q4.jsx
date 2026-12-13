/*
 * pro-est-h07 · ORDENA Q0–Q4 (Gen) — ES8 prospectiva, planificación y estrategia: las cuestiones
 * fundamentales de Godet. Fácil, 10 FP. Error del plan: E-ES6 (empezar por Q3 sin Q0 ni Q1).
 *
 * Ingenio: la gerente quiere subir la ESCALERA del plan 2035 de Altomira, una pregunta por peldaño.
 * El analista toca las tarjetas en orden; cada acierto pone la tarjeta en su peldaño y la gerente
 * sube uno (gancho visual: la gerente que trepa la escalera de preguntas). Si se toca una antes de
 * tiempo, rebota con lo que falta antes. Luego, dos agendas de la gerencia con un hueco: ¿qué
 * pregunta falta? Y para cerrar, el porqué: ¿por qué Q2 va antes de Q3?
 * Progresión: ordenar con todo a la vista → hallar el hueco del medio (Q1) → hallar lo que falta
 * cuando se empieza por Q3 (Q0) → explicar el orden (autoexplicación).
 * Respaldo: autoexplicación (Chi et al., 1994); recuperación de una secuencia (Roediger y
 * Karpicke, 2006).
 * Fidelidad: Godet (2000), cap. 1: Q0 ¿quién soy? (conócete a ti mismo) es previa; la prospectiva
 * responde Q1 ¿qué puede ocurrir?; se vuelve estratégica con Q2 ¿qué puedo hacer?; la estrategia
 * sigue con Q3 ¿qué voy a hacer? y Q4 ¿cómo voy a hacerlo?
 * Palabras: contexto 23, reto 8; retros ≤ 15.
 */
import { useRef, useState } from "react";
import BarraAccion from "../../../../src/materias/BarraAccion.jsx";
import { CSS_PF, CSS_PH, Elige, Escena, Gerente, Img, PAPEL_PF, Portada, Progreso, RetroOF, TONO, barajar } from "../../comun/hacer.jsx";

export const PREGUNTAS = [
  { id: "q0", cod: "Q0", texto: "¿Quiénes somos y qué sabemos hacer?", tipo: "identidad", color: TONO.per, falta: "Todo empieza por conocerse: ¿quiénes somos? (Q0)." },
  { id: "q1", cod: "Q1", texto: "¿Qué le puede pasar al café de aquí a 2035?", tipo: "prospectiva", color: TONO.ant, falta: "Antes de pensar en acciones, mira qué puede ocurrir (Q1)." },
  { id: "q2", cod: "Q2", texto: "¿Qué podríamos hacer ante cada futuro?", tipo: "prospectiva estratégica", color: TONO.ant, falta: "Con los futuros a la vista, ¿qué podríamos hacer? (Q2)." },
  { id: "q3", cod: "Q3", texto: "¿Qué vamos a hacer?", tipo: "estrategia", color: TONO.acc, falta: "Con las opciones a la vista, toca elegir qué hacer (Q3)." },
  { id: "q4", cod: "Q4", texto: "¿Cómo lo vamos a hacer?", tipo: "estrategia", color: TONO.acc, falta: "" },
];

export const AGENDAS = [
  { id: "r2", titulo: "Agenda del comité, martes", tiene: ["q0", null, "q2", "q3", "q4"], va: "q1",
    opciones: [
      { id: "q1", texto: "Q1 ¿Qué le puede pasar al café de aquí a 2035?", retro: "Sí: sin mirar qué puede ocurrir, Q2 no tiene futuros sobre qué actuar." },
      { id: "q3", texto: "Q3 ¿Qué vamos a hacer?", retro: "Q3 ya está en la agenda; falta lo que va antes de Q2." },
      { id: "x", texto: "¿Cuánto costará la publicidad?", retro: "Eso es un detalle de Q4; el hueco está antes de Q2." },
    ] },
  { id: "r3", titulo: "Agenda de la gerente, viernes", tiene: [null, null, null, "q3", "q4"], va: "q0", pregunta: "¿Con qué pregunta debe empezar?",
    opciones: [
      { id: "q0", texto: "Q0 ¿Quiénes somos y qué sabemos hacer?", retro: "Sí: Godet pone primero el «conócete a ti mismo»." },
      { id: "q2", texto: "Q2 ¿Qué podríamos hacer ante cada futuro?", retro: "Va antes de Q3, pero no es la primera: faltan Q0 y Q1." },
      { id: "q4", texto: "Q4 ¿Cómo lo vamos a hacer?", retro: "Q4 ya está, y va al final." },
    ] },
  { id: "r4", titulo: "La pregunta del gato", tiene: null, va: "ok", pregunta: "¿Por qué Q2 va antes de Q3?",
    opciones: [
      { id: "ok", texto: "Para elegir qué hacer, antes hay que ver qué se podría hacer.", retro: "Exacto: Q2 abre las opciones; Q3 elige entre ellas." },
      { id: "facil", texto: "Porque Q2 es más fácil de responder.", retro: "No es por facilidad: Q3 elige entre las opciones que abre Q2." },
      { id: "igual", texto: "Da igual: son la misma pregunta.", retro: "No: Q2 es lo posible; Q3, lo que se decide hacer." },
    ] },
];

function Peldano({ p, k, puesta }) {
  return (
    <li className="h07-peldano" data-peldano={k} data-puesta={puesta ? "1" : undefined} style={{ "--k": k }}>
      <span className="h07-cod" style={{ borderColor: puesta ? p.color : "#4a5262", color: puesta ? p.color : "#8E94A0" }}>{puesta ? p.cod : k + 1}</span>
      {puesta ? <span className="h07-txt of-cae"><b>{p.texto}</b><small>{p.tipo}</small></span> : <span className="h07-txt h07-vacio">peldaño {k + 1}</span>}
    </li>
  );
}

export default function H07OrdenaQ({ pieza, terminar, onFallo }) {
  const id = pieza?.id ?? "pro-est-h07-ordena-q0-q4";
  const [empezado, setEmpezado] = useState(false);
  const [mazo, setMazo] = useState(() => barajar(PREGUNTAS));
  const [subidas, setSubidas] = useState(0);
  const [fallosAct, setFallosAct] = useState(0);
  const [rebote, setRebote] = useState(null);
  const [retro, setRetro] = useState(null);
  const [paso, setPaso] = useState(0); // 0 = escalera; 1..3 = agendas
  const [hecho, setHecho] = useState(false);
  const [opc, setOpc] = useState(() => AGENDAS.map((a) => barajar(a.opciones)));
  const [resultados, setResultados] = useState([]);
  const detalle = useRef([]);
  const inicio = useRef(Date.now());
  const total = PREGUNTAS.length + AGENDAS.length;
  function anotar(item, ok, respuesta) { setResultados((r) => [...r, ok]); detalle.current.push({ item, ok, respuesta, orden: detalle.current.length + 1 }); }
  if (!empezado) {
    return (
      <Portada id={id} css={CSS_PH} onEmpezar={() => { setMazo(barajar(PREGUNTAS)); setOpc(AGENDAS.map((a) => barajar(a.opciones))); inicio.current = Date.now(); setEmpezado(true); }}
        escena={<Escena izq={{ id: "pliego-acta", alto: 80 }} mascota={<Gerente tamano={160} style={{ flex: "none", margin: "0 -4px" }} />} der={{ id: "escalones-madera", alto: 96 }} alto={214} />}
        papel={PAPEL_PF}
        contexto="Para el plan 2035, la gerente quiere subir una escalera de cinco preguntas, de Godet. Cada peldaño se responde antes que el siguiente."
        reto="Toca las preguntas en el orden en que se responden." />
    );
  }
  function tocar(p) {
    if (paso !== 0 || subidas >= PREGUNTAS.length) return;
    const quiere = PREGUNTAS[subidas];
    if (p.id === quiere.id) {
      anotar(p.id, fallosAct === 0, p.id); setFallosAct(0); setRebote(null);
      setRetro({ estado: "bien", texto: `${p.cod}: ${p.tipo}.` });
      const s = subidas + 1; setSubidas(s); if (s >= PREGUNTAS.length) setHecho(true); return;
    }
    const f = fallosAct + 1; setFallosAct(f); setRebote(p.id); onFallo?.({ item: quiere.id, eleccion: p.id });
    setRetro({ estado: "mal", texto: `Aún no. ${quiere.falta}` });
    if (f >= 2) setTimeout(() => { anotar(quiere.id, false, p.id); setFallosAct(0); setRebote(null); setRetro({ estado: "bien", texto: `Iba ${quiere.cod}: ${quiere.texto}` }); const s = subidas + 1; setSubidas(s); if (s >= PREGUNTAS.length) setHecho(true); }, 1100);
  }
  function seguir() {
    if (paso < AGENDAS.length) { setPaso(paso + 1); setHecho(false); setRetro(null); return; }
    const ok = detalle.current.filter((d) => d.ok).length;
    terminar?.({ pct: Math.round((ok / total) * 100), duracionMs: Date.now() - inicio.current, detalle: detalle.current });
  }
  const A = paso > 0 ? AGENDAS[paso - 1] : null;
  const puestas = new Set(PREGUNTAS.slice(0, subidas).map((p) => p.id));
  return (
    <div className="of" data-pieza={id}>
      <style>{CSS_PF + CSS_H07}</style>
      <Progreso total={total} resultados={resultados} />
      {paso === 0 ? (
        <>
          <div className="ph-escena h07-escena">
            <ol className="h07-escalera" aria-label={`Escalera: ${subidas} de 5 peldaños puestos`}>
              {PREGUNTAS.map((p, k) => <Peldano key={p.id} p={p} k={k} puesta={k < subidas} />).reverse()}
            </ol>
            <Img id="escalones-madera" alto={58} style={{ position: "absolute", left: 6, bottom: 6 }} />
            <div className="h07-gerente" style={{ bottom: `${14 + Math.min(subidas, 4) * 13}%` }}>
              <Gerente tamano={78} animo={hecho ? "feliz" : "tranquila"} />
            </div>
          </div>
          <h2 className="of-consigna">{hecho ? "Escalera completa." : `¿Qué pregunta va en el peldaño ${subidas + 1}?`}</h2>
          <div className="h07-mazo" role="group" aria-label="Preguntas por poner">
            {mazo.filter((p) => !puestas.has(p.id)).map((p) => (
              <button key={"c-" + p.id} type="button" className={"h07-carta" + (rebote === p.id ? " of-sacude" : "")} data-carta={p.id} data-marca={rebote === p.id ? "mal" : undefined}
                disabled={fallosAct >= 2} onClick={() => tocar(p)}>{p.texto}</button>
            ))}
          </div>
          <RetroOF estado={retro?.estado}>{retro?.texto}</RetroOF>
        </>
      ) : (
        <>
          <div className="ph-escena h07-agenda-esc">
            <Gerente tamano={98} animo={hecho ? "feliz" : "tranquila"} />
            {A.tiene ? (
              <div className="h07-agenda of-cae" key={A.id}>
                <small>{A.titulo}</small>
                {A.tiene.map((q, k) => {
                  const p = q && PREGUNTAS.find((x) => x.id === q);
                  const lleno = !q && hecho && PREGUNTAS.findIndex((x) => x.id === A.va) === k;
                  return <p key={k} className="h07-renglon" data-hueco={q || lleno ? undefined : "1"} data-lleno={lleno ? "1" : undefined}>{p ? `${p.cod} ${p.texto}` : lleno ? `${A.va.toUpperCase()} ${PREGUNTAS.find((x) => x.id === A.va).texto}` : "— sin pregunta —"}</p>;
                })}
              </div>
            ) : <Img id="m:lupa" alto={84} />}
          </div>
          <h2 className="of-consigna">{A.pregunta ?? "¿Qué pregunta falta en el hueco?"}</h2>
          <Elige key={A.id} opciones={opc[paso - 1]} correcta={A.va} etiqueta="Opciones"
            onResuelta={({ ok, eleccion }) => { anotar(A.id, ok, eleccion); setHecho(true); }}
            onFallo={(x) => onFallo?.({ item: A.id, eleccion: x })} />
        </>
      )}
      {hecho && <BarraAccion><button type="button" className="of-boton of-boton--primario" onClick={seguir} data-siguiente>{paso < AGENDAS.length ? "Siguiente" : "Terminar"}</button></BarraAccion>}
    </div>
  );
}

const CSS_H07 = `
.h07-escena { position: relative; padding: 12px 10px 12px 74px; min-height: 280px; }
.h07-escalera { list-style: none; margin: 0; padding: 0; display: grid; gap: 6px; }
.h07-peldano { display: flex; align-items: center; gap: 8px; padding: 6px 8px; border-radius: 10px; border: 2px dashed #4a5262; min-height: 46px;
  background: linear-gradient(90deg, rgba(150,104,60,.35), rgba(150,104,60,.12)); margin-right: calc((4 - var(--k)) * 8px); }
.h07-peldano[data-puesta] { border-style: solid; border-color: #a9824f; background: linear-gradient(90deg, #8a6236, #6b4a28); }
.h07-cod { flex: none; display: grid; place-items: center; width: 34px; height: 34px; border-radius: 8px; border: 2px solid; background: #141820; font: 800 13px/1 "Geist Mono", monospace; }
.h07-txt { display: grid; font: 600 14px/1.25 Geist, Inter, sans-serif; color: #FBF7EC; }
.h07-txt small { font: 600 11px/1.2 "Geist Mono", monospace; letter-spacing: .05em; text-transform: uppercase; color: #F6E6C8; opacity: .85; }
.h07-vacio { color: #8E94A0; font-size: 13px; }
.h07-gerente { position: absolute; left: 2px; transition: bottom 600ms cubic-bezier(.3,1.2,.5,1); }
.h07-mazo { display: grid; gap: 8px; }
.h07-carta { min-height: 48px; padding: 10px 12px; text-align: left; border-radius: 12px; border: 2px solid #3A3F49; background: #F6EFD9; color: #1c1a16;
  font: 600 15.5px/1.3 Geist, Inter, sans-serif; cursor: pointer; touch-action: manipulation; }
.h07-carta[data-marca="mal"] { border-color: #b0402a; }
.h07-carta[data-marca="mal"]::before { content: "✗ "; color: #b0402a; font-weight: 800; }
.h07-carta:focus-visible { outline: 3px solid #6F86FF; }
.h07-agenda-esc { display: flex; align-items: flex-end; gap: 8px; padding: 12px 10px 10px; }
.h07-agenda { flex: 1; min-width: 0; display: grid; gap: 4px; padding: 10px; border-radius: 6px; background: #FBF7EC; color: #1c1a16; box-shadow: 0 6px 0 rgba(0,0,0,.25); }
.h07-agenda small { font: 600 11px/1.2 "Geist Mono", monospace; text-transform: uppercase; letter-spacing: .06em; color: #6b5f45; }
.h07-renglon { margin: 0; padding: 4px 6px; border-radius: 6px; font: 600 13.5px/1.3 Geist, Inter, sans-serif; }
.h07-renglon[data-lleno] { background: #dcf3ef; color: #0b5a50; border: 2px solid #0e7f70; }
.h07-renglon[data-hueco] { border: 2px dashed #b0402a; color: #7a2a1a; }
@media (prefers-reduced-motion: reduce) { .h07-gerente { transition: none; } }
`;
