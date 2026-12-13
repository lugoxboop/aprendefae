/*
 * pro-de-h02 · ORDENA LAS RONDAS (Gen) — DE2 los ocho pasos del Delphi, con E-DE2. Medio, 25 FP.
 *
 * Ingenio: antes de armar el suyo, Altomira estudia el Delphi de Acero (2015). Los ocho pasos están
 * revueltos; el analista los toca en el orden en que se hicieron. Con cada acierto el PANEL hace ese
 * paso: el investigador cambia lo que tiene en la mesa (fuentes, agenda de expertos, cuestionario,
 * calculadora…), los cubículos se encienden al elegir expertos, el cuestionario baja y vuelve en la
 * 1.ª circulación (junio de 2014) y en la 2.ª baja la síntesis violeta (septiembre de 2014). La ruta
 * de ocho casillas se llena abajo. Luego, dos microdecisiones con el mismo hilo: el hueco en la lista
 * del pasante (la síntesis) y la pregunta de la gerente sobre para qué sirve reenviar la síntesis
 * (autoexplicación del plan).
 * Gancho visual: el cuestionario que viaja y vuelve entre cubículos aislados, paso por paso.
 * Progresión: ordenar con todo a la vista → hallar el paso que falta → explicar por qué existe.
 * Respaldo: recuperación de una secuencia con retroalimentación inmediata (Roediger y Karpicke, 2006);
 * contigüidad de Mayer (lo que pasa aparece junto al paso que se pone); autoexplicación (Chi, 1994).
 * Fidelidad: plan T8 DE2 y §9 (pasos de Acero con sus fechas; 2.º cuestionario con importancia,
 * tiempo de ocurrencia, restricciones y colaboración; aceptación con 75 % a 100 %).
 * Palabras: contexto 24, reto 10; retros ≤ 15.
 */
import { useRef, useState } from "react";
import BarraAccion from "../../../../src/materias/BarraAccion.jsx";
import { CSS_PF, Elige, Escena, Gerente, PAPEL_PF, Pasante, Portada, Progreso, RetroOF, barajar } from "../../comun/hacer.jsx";
import { CSS_DE, Panel, RONDAS, ROTULOS_ACERO, SIN } from "../../comun/delphi.jsx";

/* Lo que falta antes de cada paso, si se toca a destiempo (≤ 15 palabras). */
export const FALTA = {
  tema: "",
  expertos: "Primero se define el tema: sin él no sabes a quién consultar.",
  cuestionario: "Antes de escribir preguntas, hay que tener el tema y los expertos.",
  c1: "El cuestionario sale solo después de validarlo con una muestra de control.",
  sintesis: "Para sintetizar, primero tienen que volver las respuestas de la 1.ª circulación.",
  cuestionario2: "El 2.º cuestionario se arma con la síntesis de la primera ronda.",
  c2: "La 2.ª circulación lleva el 2.º cuestionario y la síntesis: aún no existen.",
  analisis: "El análisis final va después de la 2.ª circulación.",
};

/* Lo que hizo Acero en cada paso (≤ 15 palabras). */
export const HIZO = {
  tema: "Acero fijó el tema, el posconflicto al 2032, y revisó fuentes abiertas.",
  expertos: "48 expertos: inteligencia, directivos, oficiales de la Escuela, academia e investigadores.",
  cuestionario: "Preguntas abiertas, probadas antes con una muestra de control.",
  c1: "Junio de 2014: el cuestionario sale por correo y vuelve respondido.",
  sintesis: "Moda y análisis cualitativo: queda una lista manejable de hechos.",
  cuestionario2: "Ahora pregunta importancia, tiempo de ocurrencia, restricciones y colaboración.",
  c2: "Septiembre de 2014: cada experto responde viendo la síntesis del grupo.",
  analisis: "Media, moda y percentil; se acepta con 75 % a 100 % de consenso.",
};

export const PREGUNTAS = [
  { id: "q-hueco", va: "sintesis",
    tiene: ["tema", "expertos", "cuestionario", "c1", null, "cuestionario2", "c2", "analisis"],
    contexto: "El pasante copió los pasos para el Delphi de Altomira, pero se le cayó uno.", pregunta: "¿Qué paso va en el hueco?",
    opciones: [
      { id: "sintesis", texto: "Síntesis de la primera ronda", retro: "Sí: sin síntesis, el 2.º cuestionario no tiene de dónde salir." },
      { id: "validar", texto: "Validar con muestra de control", retro: "Esa validación va antes de la 1.ª circulación, en el paso 3." },
      { id: "expertos", texto: "Elegir otra vez a los expertos", retro: "Los expertos se eligen una vez, en el paso 2." },
    ] },
  { id: "q-para-que", va: "reconsiderar",
    contexto: "La gerente pregunta: «¿Para qué reenviarle a cada experto la síntesis del grupo en la segunda ronda?».",
    pregunta: "¿Qué le respondes?",
    opciones: [
      { id: "reconsiderar", texto: "Para que cada uno reconsidere viendo al grupo, en anonimato", retro: "Exacto: así converge la opinión sin que nadie se pliegue a un jefe." },
      { id: "jefe", texto: "Para que el experto de más rango corrija a los demás", retro: "Eso es lo que el anonimato evita: nadie sabe quién dijo qué." },
      { id: "repetir", texto: "Para repetir las mismas preguntas y sacar el promedio", retro: "La 2.ª ronda pregunta otra cosa: importancia, tiempo, restricciones, colaboración." },
    ] },
];

function Ruta({ puestos, nuevo }) {
  return (
    <ol className="h02-ruta" aria-label="Ruta del Delphi de Acero">
      {RONDAS.map((r, k) => {
        const lleno = k < puestos;
        return (
          <li key={r.id} data-lleno={lleno ? "1" : undefined} data-nuevo={nuevo === r.id ? "1" : undefined} data-violeta={lleno && r.violeta ? "1" : undefined}>
            <b>{r.n}</b><span>{lleno ? r.corto : "…"}</span>{lleno && r.fecha && <small>{r.fecha}</small>}
          </li>
        );
      })}
    </ol>
  );
}

export default function H02OrdenaRondas({ pieza, terminar, onFallo }) {
  const id = pieza?.id ?? "pro-de-h02-ordena-rondas";
  const [empezado, setEmpezado] = useState(false);
  const [mazo, setMazo] = useState(() => barajar(RONDAS));
  const [puestos, setPuestos] = useState(0);
  const [fallos, setFallos] = useState(0);
  const [rebote, setRebote] = useState(null);
  const [retro, setRetro] = useState(null);
  const [fase, setFase] = useState(0); // 0 = ordenar; 1..2 = preguntas
  const [hecho, setHecho] = useState(false);
  const [opc, setOpc] = useState(() => PREGUNTAS.map((p) => barajar(p.opciones)));
  const [resultados, setResultados] = useState([]);
  const detalle = useRef([]);
  const inicio = useRef(Date.now());
  const total = RONDAS.length + PREGUNTAS.length;
  function anotar(item, ok, respuesta) { setResultados((r) => [...r, ok]); detalle.current.push({ item, ok, respuesta, orden: detalle.current.length + 1 }); }
  if (!empezado) {
    return (
      <Portada id={id} css={CSS_DE} onEmpezar={() => { setMazo(barajar(RONDAS)); setOpc(PREGUNTAS.map((p) => barajar(p.opciones))); inicio.current = Date.now(); setEmpezado(true); }}
        escena={<Escena izq={{ id: "sobre-carta", alto: 56 }} mascota={<Gerente tamano={160} style={{ flex: "none", margin: "0 -4px" }} />} der={{ id: "calendario-pared", alto: 74 }} alto={206} />}
        papel={PAPEL_PF}
        contexto="Antes de armar su Delphi, Altomira estudia el de Acero (2015): 48 expertos y dos circulaciones en 2014. Sus ocho pasos quedaron revueltos."
        reto="Toca los ocho pasos en el orden en que se hicieron." />
    );
  }
  function tocar(p) {
    if (fase !== 0 || puestos >= RONDAS.length || fallos >= 2) return;
    const quiere = RONDAS[puestos];
    const avanzar = () => { const s = puestos + 1; setPuestos(s); if (s >= RONDAS.length) setHecho(true); };
    if (p.id === quiere.id) {
      anotar(p.id, fallos === 0, p.id); setFallos(0); setRebote(null);
      setRetro({ estado: "bien", texto: `Paso ${p.n}. ${HIZO[p.id]}` }); avanzar(); return;
    }
    const f = fallos + 1; setFallos(f); setRebote(p.id); onFallo?.({ item: quiere.id, eleccion: p.id });
    setRetro({ estado: "mal", texto: `Aún no. ${FALTA[p.id] || FALTA[quiere.id]}` });
    if (f >= 2) setTimeout(() => { anotar(quiere.id, false, p.id); setFallos(0); setRebote(null); setRetro({ estado: "bien", texto: `Iba el paso ${quiere.n}. ${HIZO[quiere.id]}` }); avanzar(); }, 1100);
  }
  function seguir() {
    if (fase < PREGUNTAS.length) { setFase(fase + 1); setHecho(false); setRetro(null); return; }
    const ok = detalle.current.filter((d) => d.ok).length;
    terminar?.({ pct: Math.round((ok / total) * 100), duracionMs: Date.now() - inicio.current, detalle: detalle.current });
  }
  const P = fase > 0 ? PREGUNTAS[fase - 1] : null;
  const puestas = new Set(RONDAS.slice(0, puestos).map((p) => p.id));
  const ult = RONDAS[puestos - 1] ?? null;
  return (
    <div className="of" data-pieza={id}>
      <style>{CSS_PF + CSS_DE + CSS_H02}</style>
      <Progreso total={total} resultados={resultados} />
      {fase === 0 ? (
        <>
          <Panel viaje={ult?.viaje ?? null} mesa={ult?.mesa ?? "escritorio-madera"} rotulo={ult ? `Paso ${ult.n}: ${ult.corto}` : "Investigador"} fecha={ult?.fecha} rotulos={ROTULOS_ACERO} clave={puestos} />
          <Ruta puestos={puestos} nuevo={ult?.id} />
          <h2 className="of-consigna">{hecho ? "Ruta completa: dos rondas y un análisis." : `¿Qué va en el paso ${puestos + 1}?`}</h2>
          {!hecho && (
            <div className="h02-mazo" role="group" aria-label="Pasos por poner">
              {mazo.filter((p) => !puestas.has(p.id)).map((p) => (
                <button key={"c-" + p.id} type="button" className={"h02-carta" + (rebote === p.id ? " of-sacude" : "")} data-carta={p.id} data-marca={rebote === p.id ? "mal" : undefined}
                  disabled={fallos >= 2} onClick={() => tocar(p)}>{p.nombre}</button>
              ))}
            </div>
          )}
          <RetroOF estado={retro?.estado}>{retro?.texto}</RetroOF>
        </>
      ) : (
        <>
          {P.tiene ? (
            <div className="ph-escena h02-preg">
              <Pasante tamano={84} animo={hecho ? "feliz" : "quieta"} style={{ flex: "none" }} />
              <ol className="h02-lista of-cae" key={P.id} aria-label="Lista del pasante">
                {P.tiene.map((q, k) => {
                  const lleno = !q && hecho;
                  const r = RONDAS.find((x) => x.id === (q ?? (lleno ? P.va : null)));
                  return <li key={k} data-hueco={r ? undefined : "1"} data-lleno={lleno ? "1" : undefined}>{k + 1}. {r ? r.corto : "— se cayó —"}</li>;
                })}
              </ol>
            </div>
          ) : (
            <Panel viaje={hecho ? "sintesis" : null} mesa="hoja-perforada" rotulo="La síntesis del grupo" rotulos={["Clima", "Suelos", "Mercados", "Roya"]} clave={fase}
              investigador={<Gerente tamano={48} animo={hecho ? "feliz" : "tranquila"} style={{ flex: "none" }} />}
              pie={hecho ? "Cada uno la lee a solas y vuelve a responder." : null} />
          )}
          <p className="of-texto">{P.contexto}</p>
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

const CSS_H02 = `
.h02-ruta { list-style: none; margin: 0; padding: 0; display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 4px; }
.h02-ruta li { display: grid; gap: 1px; align-content: start; min-height: 50px; padding: 4px 5px; border-radius: 8px; border: 1.5px dashed #4a5262; background: #15181e; }
.h02-ruta li b { font: 800 12px/1 "Geist Mono", monospace; color: #B6BBC5; }
.h02-ruta li span { font: 650 clamp(10px, 3.1vw, 11.5px)/1.2 Geist, Inter, sans-serif; color: #6b7280; overflow-wrap: anywhere; }
.h02-ruta li small { font: 600 clamp(9px, 2.8vw, 10px)/1.1 "Geist Mono", monospace; color: #F2C14E; }
.h02-ruta li[data-lleno] { border-style: solid; border-color: #F2C14E; background: #221e14; }
.h02-ruta li[data-lleno] span { color: #F4F5F7; }
.h02-ruta li[data-violeta] { border-color: ${SIN}; background: #221d33; }
.h02-ruta li[data-nuevo] { animation: ph-entra 360ms cubic-bezier(.3,1.4,.5,1) both; }
@keyframes ph-entra { from { opacity: 0; transform: scale(.6); } to { opacity: 1; transform: none; } }
.h02-mazo { display: flex; flex-wrap: wrap; gap: 8px; }
.h02-carta { flex: 1 1 40%; min-height: 48px; padding: 8px 10px; border-radius: 12px; border: 2px solid #3A3F49; background: #F6EFD9; color: #1c1a16;
  font: 700 14.5px/1.25 Geist, Inter, sans-serif; cursor: pointer; touch-action: manipulation; text-align: left; }
.h02-carta[data-marca="mal"] { border-color: #b0402a; }
.h02-carta[data-marca="mal"]::before { content: "✗ "; color: #b0402a; font-weight: 800; }
.h02-carta:focus-visible { outline: 3px solid #F2C14E; outline-offset: 2px; }
.h02-preg { display: flex; align-items: center; gap: 8px; padding: 10px 8px; }
.h02-lista { margin: 0; padding: 8px 10px; list-style: none; flex: 1; border-radius: 8px; background: #FBF7EC; color: #1c1a16; font: 600 13.5px/1.5 Geist, Inter, sans-serif; }
.h02-lista li[data-hueco] { color: #b0402a; font-style: italic; }
.h02-lista li[data-lleno] { color: #0e7f70; font-weight: 800; }
@media (prefers-reduced-motion: reduce) { .h02-ruta li[data-nuevo] { animation: none; } }
`;
