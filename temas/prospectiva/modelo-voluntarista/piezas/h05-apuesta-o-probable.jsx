/*
 * pro-mv-h05 · ¿APUESTA O PROBABLE? (Gen) — MV6 escenario apuesta. Medio, 25 FP.
 * Error del plan: E-MV5 (escenario apuesta = escenario más probable). La única A-B-C-D del tema (1 de 6).
 *
 * Ingenio: la junta de Altomira tiene sobre la mesa cuatro escenarios para 2035, cada uno con su
 * medidor del PLAN VIGÍA (qué tan probable es hoy; cifras de juguete). El analista elige cuál será el
 * escenario apuesta: la tentación es el del medidor más alto. Al acertar, el banderín se clava en la
 * apuesta. Luego: ¿para qué sirve el plan vigía si la apuesta tiene solo 20 %? Y al final, un año
 * después, las acciones hacen subir el medidor de la apuesta: ¿hacia dónde apuntan las estrategias?
 * Gancho visual: los cuatro medidores del plan vigía que se mueven y el banderín de la apuesta.
 * Progresión: elegir la apuesta (vencer la intuición del más probable) → el papel del plan vigía →
 * el papel de las estrategias (cierre del embudo).
 * Respaldo: conflicto cognitivo con la intuición (Posner et al., 1982); retro específica por opción.
 * Fidelidad: plan T3 MV6 y decisión 4 (apuesta = deseable y factible, elegida para construirla; lectura
 * de Noether desde el voluntarismo, T1). Escenarios deseables o rechazables: Godet (plan-curso §4).
 * El plan vigía da la probabilidad de los escenarios (SMIC). Porcentajes de juguete, dichos en pantalla.
 * Palabras: contexto 27, reto 8; retros ≤ 15.
 */
import { useState } from "react";
import { BotonSeguir, CSS_PF, CSS_PH, Elige, Escena, Gerente, Img, PAPEL_PF, Portada, Progreso, TONO, barajar, useRonda } from "../../comun/hacer.jsx";

export const ESCENARIOS = [
  { id: "igual", nombre: "Todo sigue igual", texto: "Café barato, vendido sin marca a la exportadora.", img: "granos-cafe", prob: 50,
    retro: "Es el más probable, pero no es el futuro que Altomira quiere construir." },
  { id: "roya", nombre: "La roya avanza", texto: "La plaga se lleva la mitad de los cafetales.", img: "m:nube-tormenta", prob: 25,
    retro: "Es un futuro rechazable: se vigila, no se le apuesta." },
  { id: "marca", nombre: "Café con marca propia", texto: "Café especial con marca, exportado directo por la cooperativa.", img: "taza-marca-ambar", prob: 20,
    retro: "Sí: deseable y factible. Se elige para construirlo, aunque hoy sea poco probable." },
  { id: "gigante", nombre: "Dueños del mercado", texto: "Altomira compra la exportadora más grande del mundo.", img: "portacontenedores", prob: 5,
    retro: "Deseable, pero no factible para una cooperativa: no sirve de apuesta." },
];

export const PREGUNTAS = [
  { id: "p1", pregunta: "¿Cuál escenario debe ser la apuesta?", va: "marca", opciones: null },
  { id: "p2", pregunta: "Si la apuesta tiene 20 %, ¿para qué sirve el plan vigía?", va: "ok",
    opciones: [
      { id: "ok", texto: "Para vigilar qué tan probable es cada escenario mientras se construye.", retro: "Sí: el plan vigía mide; la apuesta no cambia por un medidor bajo." },
      { id: "cambiar", texto: "Para cambiar la apuesta por la de 50 %.", retro: "La apuesta no es la más probable: es la que se elige construir." },
      { id: "nada", texto: "Para nada: la apuesta ya está elegida.", retro: "Sí sirve: muestra si el futuro elegido se acerca o se aleja." },
    ] },
  { id: "p3", contexto: "Un año después, Altomira ya ejecuta sus primeras acciones y el plan vigía volvió a medir.", pregunta: "¿Hacia qué escenario apuntan las estrategias de Altomira?", va: "apuesta",
    opciones: [
      { id: "apuesta", texto: "Hacia el escenario apuesta: café con marca propia.", retro: "Sí: objetivos, metas y acciones buscan construir la apuesta." },
      { id: "probable", texto: "Hacia el más probable, para no fallar.", retro: "Eso sería esperar el futuro; el modelo es voluntarista: lo construye." },
      { id: "todos", texto: "Hacia los cuatro a la vez.", retro: "Las estrategias apuntan a uno: el que se eligió como apuesta." },
    ] },
];

function Medidor({ e, prob, apuesta, marca }) {
  return (
    <div className="h05-esc" data-esc={e.id} data-marca={marca} data-apuesta={apuesta ? "1" : undefined}>
      {apuesta && <Img id="mastil-banderas" alto={40} style={{ position: "absolute", top: -14, right: 2 }} className="of-cae" />}
      <Img id={e.img} alto={40} />
      <span className="h05-nombre">{apuesta ? "★ " : ""}{e.nombre}</span>
      <span className="h05-texto">{e.texto}</span>
      <span className="h05-barra" role="img" aria-label={`Probabilidad hoy: ${prob} %`}><span style={{ width: `${prob}%` }} /></span>
      <span className="h05-pct">{prob} %</span>
    </div>
  );
}

export default function H05ApuestaOProbable({ pieza, terminar, onFallo }) {
  const id = pieza?.id ?? "pro-mv-h05-apuesta-o-probable";
  const [empezado, setEmpezado] = useState(false);
  const [orden, setOrden] = useState(() => barajar(ESCENARIOS));
  const [opc, setOpc] = useState(() => PREGUNTAS.map((p) => p.opciones && barajar(p.opciones)));
  const ronda = useRonda(PREGUNTAS.length, terminar);
  const [marcas, setMarcas] = useState({});
  const [retro, setRetro] = useState(null);
  const [fallos, setFallos] = useState(0);
  if (!empezado) {
    return (
      <Portada id={id} css={CSS_PH} onEmpezar={() => { setOrden(barajar(ESCENARIOS)); setOpc(PREGUNTAS.map((p) => p.opciones && barajar(p.opciones))); setEmpezado(true); }}
        escena={<Escena izq={{ id: "telescopio", alto: 96 }} mascota={<Gerente tamano={160} style={{ flex: "none", margin: "0 -4px" }} />} der={{ id: "playa-faro", alto: 82 }} alto={214} />}
        papel={PAPEL_PF}
        contexto="La junta de Altomira tiene cuatro escenarios para 2035. El plan vigía ya midió qué tan probable es hoy cada uno."
        reto="Elige el escenario apuesta de la cooperativa." />
    );
  }
  const P = PREGUNTAS[ronda.paso];
  function tocar(e) {
    if (ronda.resuelto || fallos >= 2 || ronda.paso !== 0) return;
    if (e.id === P.va) { setMarcas((m) => ({ ...m, [e.id]: "bien" })); setRetro({ estado: "bien", texto: e.retro }); ronda.anotar(P.id, fallos === 0, e.id); return; }
    const f = fallos + 1; setFallos(f); onFallo?.({ item: P.id, eleccion: e.id });
    setMarcas((m) => ({ ...m, [e.id]: "mal" })); setRetro({ estado: "mal", texto: e.retro });
    if (f >= 2) setTimeout(() => { setMarcas((m) => ({ ...m, [P.va]: "bien" })); setRetro({ estado: "bien", texto: `Era «Café con marca propia». ${ESCENARIOS.find((x) => x.id === P.va).retro}` }); ronda.anotar(P.id, false, e.id); }, 1100);
  }
  /* Un año después (p3): las acciones mueven el medidor de la apuesta (cifras de juguete). */
  const despues = ronda.paso === 2;
  const prob = (e) => (despues ? { igual: 40, roya: 20, marca: 35, gigante: 5 }[e.id] : e.prob);
  return (
    <div className="of" data-pieza={id}>
      <style>{CSS_PF + CSS_H05}</style>
      <Progreso total={PREGUNTAS.length} resultados={ronda.resultados} />
      <div className="ph-escena h05-mesa">
        <p className="h05-rot">{despues ? "Plan vigía, un año después" : "Plan vigía: probabilidad hoy"} <small>(cifras de juguete)</small></p>
        <div className="h05-grid" role="group" aria-label="Escenarios">
          {orden.map((e) => ronda.paso === 0 ? (
            <button key={"b-" + e.id} type="button" className="h05-btn" data-opcion={e.id} disabled={ronda.resuelto || fallos >= 2} onClick={() => tocar(e)}>
              <Medidor e={e} prob={prob(e)} apuesta={ronda.resuelto && e.id === "marca"} marca={marcas[e.id]} />
            </button>
          ) : <Medidor key={"m-" + e.id} e={e} prob={prob(e)} apuesta={e.id === "marca"} />)}
        </div>
      </div>
      {P.contexto && <p className="of-texto of-cae">{P.contexto}</p>}
      <h2 className="of-consigna">{P.pregunta}</h2>
      {ronda.paso === 0 ? (
        <p role="status" aria-live="polite" className={retro ? "of-retro of-cae" : undefined} data-estado={retro?.estado} data-retro={retro ? "" : undefined}>
          {retro && <><b aria-hidden="true">{retro.estado === "bien" ? "✓" : "✗"}</b><span>{retro.texto}</span></>}
        </p>
      ) : (
        <Elige key={P.id} opciones={opc[ronda.paso]} correcta={P.va} etiqueta="Opciones"
          onResuelta={({ ok, eleccion }) => ronda.anotar(P.id, ok, eleccion)}
          onFallo={(x) => onFallo?.({ item: P.id, eleccion: x })} />
      )}
      <BotonSeguir ronda={ronda} />
    </div>
  );
}

const CSS_H05 = `
.h05-mesa { padding: 10px 8px 12px; background: radial-gradient(120% 90% at 50% 0%, #3a2c1e 0%, #18140f 80%); }
.h05-rot { margin: 0 0 14px; text-align: center; font: 700 14px/1.3 Geist, Inter, sans-serif; color: ${TONO.ant}; }
.h05-rot small { color: #D7DAE0; font-weight: 600; }
.h05-grid { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 12px 8px; }
.h05-btn { all: unset; display: block; cursor: pointer; touch-action: manipulation; border-radius: 14px; }
.h05-btn:focus-visible { outline: 3px solid #F2C14E; outline-offset: 2px; }
.h05-btn:disabled { cursor: default; }
.h05-esc { position: relative; height: 100%; box-sizing: border-box; display: grid; justify-items: center; gap: 3px; padding: 8px 6px; border-radius: 14px; border: 2px solid #3A3F49;
  background: #F6EFD9; color: #1c1a16; text-align: center; }
.h05-esc[data-marca="mal"] { border-color: #b0402a; background: #fbe3db; }
.h05-esc[data-marca="mal"] .h05-nombre::before { content: "✗ "; color: #b0402a; }
.h05-esc[data-marca="bien"], .h05-esc[data-apuesta] { border-color: #0e7f70; box-shadow: 0 0 0 3px rgba(79,194,178,.45); }
.h05-nombre { font: 800 14px/1.2 Geist, Inter, sans-serif; }
.h05-texto { font: 500 12.5px/1.3 Geist, Inter, sans-serif; color: #3d372b; }
.h05-barra { width: 100%; height: 10px; border-radius: 6px; background: #d9cfb6; overflow: hidden; margin-top: auto; }
.h05-barra span { display: block; height: 100%; background: #2a5d8f; transition: width 900ms cubic-bezier(.3,1,.5,1); }
.h05-pct { font: 800 15px/1 "Geist Mono", monospace; }
@media (prefers-reduced-motion: reduce) { .h05-barra span { transition: none; } }
`;
