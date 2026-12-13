/*
 * pro-mv-h01 · ORDENA EL MODELO (Gen) — MV2 los siete pasos del modelo voluntarista en orden.
 * Fácil, 10 FP. Errores del plan: E-MV2 (escenarios antes de variables) y E-MV3 (saltar el estado del arte).
 *
 * Ingenio: la gerente trae el EMBUDO del plan 2035 de Altomira, vacío. El analista toca las siete
 * tarjetas en el orden en que se hacen; cada acierto cae en su franja (la franja es más angosta que la
 * anterior: de mucho a poco) con la pregunta guía del paso. Si toca una antes de tiempo, rebota con lo
 * que falta antes. Luego, dos microdecisiones con la misma gerente: el hueco del pasante (¿qué paso va
 * entre variables y escenarios?) y la tentación de saltarse el estado del arte.
 * Gancho visual: el embudo que se llena franja a franja (solo existe en T3).
 * Progresión: ordenar con todo a la vista → hallar un paso que falta → defender el primer paso (E-MV3).
 * Respaldo: recuperación de una secuencia con retroalimentación inmediata (Roediger y Karpicke, 2006);
 * señalización y contigüidad de Mayer (la pregunta guía aparece junto al paso que se pone).
 * Fidelidad: orden de la presentación (Mojica 2005; Vargas-Villarraga 2020), plan-curso §2. Las
 * preguntas guía son paráfrasis de Noether (plan T3 §1, decisión 2) y se muestran como guía, no como cita.
 * Palabras: contexto 25, reto 9; retros ≤ 15.
 */
import { useRef, useState } from "react";
import BarraAccion from "../../../../src/materias/BarraAccion.jsx";
import { CSS_PF, CSS_PH4, Elige, Embudo, Escena, Fases, Gerente, PAPEL_PF, PASOS, Pasante, Portada, Progreso, RetroOF, barajar } from "../../comun/hacer.jsx";

/* Lo que falta antes de cada paso, si se toca a destiempo (≤ 15 palabras). */
export const FALTA = {
  estado: "",
  factores: "Primero, saber qué pasa hoy en el sector: el estado del arte.",
  variables: "Antes de escoger lo que manda, hay que listar todo lo que puede cambiar.",
  actores: "Los actores se miran sobre las variables: primero hay que tenerlas.",
  escenarios: "Los escenarios se arman con variables y actores ya vistos.",
  vigia: "El plan vigía mide escenarios: primero hay que construirlos.",
  estrategias: "Las estrategias van al final: buscan llegar al escenario apuesta.",
};

export const PREGUNTAS = [
  { id: "r2", titulo: "Lista del pasante", tiene: ["estado", "factores", "variables", null, "escenarios", "vigia", "estrategias"], va: "actores",
    contexto: "El pasante copió los pasos en una lista, pero se le cayó uno.", pregunta: "¿Qué paso falta en el hueco?",
    opciones: [
      { id: "actores", texto: "Juego de actores", retro: "Sí: tras las variables se mira quién puede moverlas." },
      { id: "factores", texto: "Factores de cambio", retro: "Ya está en la lista, en el paso 2." },
      { id: "tendencias", texto: "Análisis de tendencias", retro: "Es parte del estado del arte, no un paso propio." },
    ] },
  { id: "r3", titulo: null, va: "ok",
    contexto: "La gerente dice: «Nos saltamos el estado del arte; llevamos 40 años en el café y ya lo conocemos».",
    pregunta: "¿Qué le respondes como analista?",
    opciones: [
      { id: "ok", texto: "No: sin saber qué pasa hoy, los factores salen a ciegas.", retro: "Exacto: el estado del arte es el insumo de todo lo demás." },
      { id: "si", texto: "Sí: con tanta experiencia, se puede empezar por factores.", retro: "La experiencia no reemplaza el análisis de tendencias y competitividad." },
      { id: "final", texto: "Sí, y se hace al final para confirmar.", retro: "Va primero: sin él, los demás pasos no tienen base." },
    ] },
];

export default function H01OrdenaModelo({ pieza, terminar, onFallo }) {
  const id = pieza?.id ?? "pro-mv-h01-ordena-modelo";
  const [empezado, setEmpezado] = useState(false);
  const [mazo, setMazo] = useState(() => barajar(PASOS));
  const [puestos, setPuestos] = useState(0);
  const [fallos, setFallos] = useState(0);
  const [rebote, setRebote] = useState(null);
  const [retro, setRetro] = useState(null);
  const [fase, setFase] = useState(0); // 0 = embudo; 1..2 = preguntas
  const [hecho, setHecho] = useState(false);
  const [opc, setOpc] = useState(() => PREGUNTAS.map((p) => barajar(p.opciones)));
  const [resultados, setResultados] = useState([]);
  const detalle = useRef([]);
  const inicio = useRef(Date.now());
  const total = PASOS.length + PREGUNTAS.length;
  function anotar(item, ok, respuesta) { setResultados((r) => [...r, ok]); detalle.current.push({ item, ok, respuesta, orden: detalle.current.length + 1 }); }
  if (!empezado) {
    return (
      <Portada id={id} css={CSS_PH4} onEmpezar={() => { setMazo(barajar(PASOS)); setOpc(PREGUNTAS.map((p) => barajar(p.opciones))); inicio.current = Date.now(); setEmpezado(true); }}
        escena={<Escena izq={{ id: "embudo", alto: 92 }} mascota={<Gerente tamano={160} style={{ flex: "none", margin: "0 -4px" }} />} der={{ id: "monton-hojas", alto: 76 }} alto={214} />}
        papel={PAPEL_PF}
        contexto="Altomira usará el modelo voluntarista para su plan 2035. Son siete pasos y van como un embudo: de mucha información a pocas decisiones."
        reto="Toca los siete pasos en el orden en que se hacen." />
    );
  }
  function tocar(p) {
    if (fase !== 0 || puestos >= PASOS.length || fallos >= 2) return;
    const quiere = PASOS[puestos];
    const avanzar = () => { const s = puestos + 1; setPuestos(s); if (s >= PASOS.length) setHecho(true); };
    if (p.id === quiere.id) {
      anotar(p.id, fallos === 0, p.id); setFallos(0); setRebote(null);
      setRetro({ estado: "bien", texto: `Paso ${p.n}: ${p.nombre}. ${p.pregunta}` }); avanzar(); return;
    }
    const f = fallos + 1; setFallos(f); setRebote(p.id); onFallo?.({ item: quiere.id, eleccion: p.id });
    setRetro({ estado: "mal", texto: `Aún no. ${FALTA[p.id] || FALTA[quiere.id]}` });
    if (f >= 2) setTimeout(() => { anotar(quiere.id, false, p.id); setFallos(0); setRebote(null); setRetro({ estado: "bien", texto: `Iba el paso ${quiere.n}: ${quiere.nombre}.` }); avanzar(); }, 1100);
  }
  function seguir() {
    if (fase < PREGUNTAS.length) { setFase(fase + 1); setHecho(false); setRetro(null); return; }
    const ok = detalle.current.filter((d) => d.ok).length;
    terminar?.({ pct: Math.round((ok / total) * 100), duracionMs: Date.now() - inicio.current, detalle: detalle.current });
  }
  const P = fase > 0 ? PREGUNTAS[fase - 1] : null;
  const puestas = new Set(PASOS.slice(0, puestos).map((p) => p.id));
  return (
    <div className="of" data-pieza={id}>
      <style>{CSS_PF + CSS_PH4 + CSS_H01}</style>
      <Progreso total={total} resultados={resultados} />
      {fase === 0 ? (
        <>
          <div className="ph-escena h01-escena">
            <div className="h01-gerente"><Gerente tamano={56} animo={hecho ? "feliz" : "tranquila"} /></div>
            <Embudo llenos={puestos} nuevo={PASOS[puestos - 1]?.id} ver="pregunta" />
            <Fases />
          </div>
          <h2 className="of-consigna">{hecho ? "Embudo completo: de mucho a poco." : `¿Qué va en el paso ${puestos + 1}?`}</h2>
          {!hecho && (
            <div className="h01-mazo" role="group" aria-label="Pasos por poner">
              {mazo.filter((p) => !puestas.has(p.id)).map((p) => (
                <button key={"c-" + p.id} type="button" className={"h01-carta" + (rebote === p.id ? " of-sacude" : "")} data-carta={p.id} data-marca={rebote === p.id ? "mal" : undefined}
                  disabled={fallos >= 2} onClick={() => tocar(p)}>{p.nombre}</button>
              ))}
            </div>
          )}
          <RetroOF estado={retro?.estado}>{retro?.texto}</RetroOF>
        </>
      ) : (
        <>
          <div className="ph-escena h01-preg">
            {P.tiene ? <Pasante tamano={92} animo={hecho ? "feliz" : "quieta"} /> : <Gerente tamano={98} animo={hecho ? "feliz" : "tranquila"} />}
            {P.tiene ? (
              <ol className="h01-lista of-cae" key={P.id} aria-label={P.titulo}>
                {P.tiene.map((q, k) => {
                  const lleno = !q && hecho;
                  const p = PASOS.find((x) => x.id === (q ?? (lleno ? P.va : null)));
                  return <li key={k} data-hueco={p ? undefined : "1"} data-lleno={lleno ? "1" : undefined}>{k + 1}. {p ? p.nombre : "— se cayó —"}</li>;
                })}
              </ol>
            ) : <div className="h01-bocadillo of-cae">{P.contexto}</div>}
          </div>
          {P.tiene && <p className="of-texto">{P.contexto}</p>}
          <h2 className="of-consigna">{P.pregunta}</h2>
          <Elige key={P.id} opciones={opc[fase - 1]} correcta={P.va} etiqueta="Opciones"
            onResuelta={({ ok, eleccion }) => { anotar(P.id, ok, eleccion); setHecho(true); }}
            onFallo={(x) => onFallo?.({ item: P.id, eleccion: x })} />
        </>
      )}
      {hecho && <BarraAccion><button type="button" className="of-boton of-boton--primario" onClick={seguir} data-siguiente>{fase < PREGUNTAS.length ? "Siguiente" : "Terminar"}</button></BarraAccion>}
    </div>
  );
}

const CSS_H01 = `
.h01-escena { position: relative; display: grid; gap: 6px; padding: 10px 8px 10px; }
.h01-gerente { position: absolute; left: 0; top: 4px; z-index: 1; }
.h01-mazo { display: flex; flex-wrap: wrap; gap: 8px; }
.h01-carta { flex: 1 1 40%; min-height: 48px; padding: 8px 10px; border-radius: 12px; border: 2px solid #3A3F49; background: #F6EFD9; color: #1c1a16;
  font: 700 15px/1.25 Geist, Inter, sans-serif; cursor: pointer; touch-action: manipulation; }
.h01-carta[data-marca="mal"] { border-color: #b0402a; }
.h01-carta[data-marca="mal"]::before { content: "✗ "; color: #b0402a; font-weight: 800; }
.h01-carta:focus-visible { outline: 3px solid #6F86FF; }
.h01-preg { display: flex; align-items: flex-end; gap: 8px; padding: 12px 10px 10px; }
.h01-lista { flex: 1; min-width: 0; list-style: none; margin: 0; display: grid; gap: 3px; padding: 10px; border-radius: 6px; background: #FBF7EC; color: #1c1a16; box-shadow: 0 6px 0 rgba(0,0,0,.25);
  font: 600 14px/1.3 Geist, Inter, sans-serif; }
.h01-lista li { padding: 2px 6px; border-radius: 6px; border: 2px solid transparent; }
.h01-lista li[data-hueco] { border: 2px dashed #b0402a; color: #7a2a1a; }
.h01-lista li[data-lleno] { border-color: #0e7f70; background: #dcf3ef; color: #0b5a50; }
.h01-bocadillo { flex: 1; min-width: 0; position: relative; padding: 12px; border-radius: 14px; background: #FBF7EC; color: #1c1a16; font: 600 15.5px/1.4 Geist, Inter, sans-serif; margin-bottom: 40px; }
.h01-bocadillo::after { content: ""; position: absolute; left: -10px; bottom: 14px; border: 8px solid transparent; border-right-color: #FBF7EC; }
`;
