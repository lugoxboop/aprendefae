/*
 * pro-ve-h06 · ESCRIBE EL RETO (Gen) — VE6, con E-VE6. Medio, 25 FP.
 *
 * Ingenio: las variables estratégicas de Altomira (entrada y enlace) salen del plano como
 * sustantivos. La gerente pide escribirlas como RETOS para el tablero del taller. Ejemplo resuelto
 * que SE RETIRA (plan VE6): 1) un reto completo: ¿cuál de las dos frases es el reto?; 2) falta el
 * verbo; 3) el analista arma solo el reto del precio, ficha por ficha (verbo y qué enfrentar);
 * 4) puente a T5: con qué se eligen los direccionadores de futuro. Cada reto armado se clava en el
 * tablero de corcho, que crece de uno a tres.
 * Gancho visual: la tarjeta de la variable que se voltea y vuelve reto; el tablero de retos con chinches.
 * Progresión: reconocer → completar una parte → construir solo → ubicar el siguiente paso.
 * Respaldo: ejemplos que se retiran (Renkl y Atkinson, 2003); construir antes que elegir genera
 * más recuerdo (efecto de generación, Slamecka y Graf, 1978).
 * Fidelidad: plan T6 VE6 y decisión 2 («reto» = variable estratégica escrita como desafío: paráfrasis
 * de Noether); el Ábaco de Régnier y el IGO (T5) eligen los direccionadores de futuro. Se arma con
 * fichas en vez de texto libre: no hay revisor de respuesta abierta (decisión de Gen, en la orden).
 * Palabras: contexto 27, reto 8; retros ≤ 15.
 */
import { useEffect, useState } from "react";
import { BotonSeguir, CSS_PF, CSS_PH, CSS_PH7, EligeImagen, Escena, Gato, Gerente, Img, PAPEL_PF, Portada, Progreso, RetroOF, VARIABLES, barajar, useRonda } from "../../comun/hacer.jsx";

const RETOS = {
  cal: "Asegurar la calidad del café ante las lluvias irregulares, hacia 2035.",
  rel: "Garantizar el relevo generacional en las fincas, hacia 2035.",
  pre: "Proteger el ingreso de los socios ante la caída del precio internacional, hacia 2035.",
};

export const ITEMS = [
  { id: "reconoce", tipo: "elige", v: "cal", rotulo: "Paso 1 · ejemplo completo", pregunta: "¿Cuál de las dos frases es un reto?", correcta: "reto", columnas: 1,
    opciones: [
      { id: "reto", texto: RETOS.cal, img: "letrero-meta", alto: 40, retro: "Sí: un verbo, qué lograr y frente a qué. Es un desafío." },
      { id: "variable", texto: "La calidad del café.", img: "taza-cata", alto: 40, retro: "Esa es la variable sola: un sustantivo, sin desafío." },
    ] },
  { id: "verbo", tipo: "ficha", v: "rel", rotulo: "Paso 2 · falta el verbo", pregunta: "Elige la ficha que vuelve reto la frase.",
    antes: "", hueco: "verbo", despues: " el relevo generacional en las fincas, hacia 2035.", correcta: "garantizar",
    fichas: [
      { id: "garantizar", texto: "Garantizar", retro: "Sí: el verbo dice qué debe lograr Altomira." },
      { id: "tema", texto: "Tema:", retro: "«Tema» deja un asunto, no un desafío: falta la acción." },
      { id: "relevo", texto: "El relevo:", retro: "Repite el sustantivo: falta un verbo que diga qué lograr." },
    ] },
  { id: "solo-verbo", tipo: "ficha", v: "pre", rotulo: "Paso 3 · ahora tú solo", pregunta: "Arma el reto: primero, el verbo.",
    antes: "", hueco: "verbo", despues: " … , hacia 2035.", correcta: "proteger",
    fichas: [
      { id: "proteger", texto: "Proteger", retro: "Sí: Altomira no controla el precio, pero puede proteger lo suyo." },
      { id: "fijar", texto: "Fijar", retro: "Altomira no fija el precio mundial: el reto es lo que sí enfrenta." },
      { id: "el", texto: "El", retro: "Un artículo no es acción: el reto empieza con un verbo." },
    ] },
  { id: "solo-que", tipo: "ficha", v: "pre", rotulo: "Paso 3 · ahora tú solo", pregunta: "Ahora: ¿qué se protege y frente a qué?",
    antes: "Proteger ", hueco: "qué", despues: ", hacia 2035.", correcta: "ingreso",
    fichas: [
      { id: "ingreso", texto: "el ingreso de los socios ante la caída del precio internacional", retro: "Sí: qué proteger y frente a qué variable clave." },
      { id: "precio", texto: "el precio internacional", retro: "Altomira no puede proteger el precio: protege lo que el precio toca." },
      { id: "cosecha", texto: "la cosecha de mañana", retro: "Es de mañana, no de 2035, y no nombra la variable clave." },
    ] },
  { id: "direccionadores", tipo: "elige", v: null, rotulo: "Paso 4 · el siguiente paso", pregunta: "¿Con qué se eligen los direccionadores de futuro?", correcta: "abaco", columnas: 1,
    opciones: [
      { id: "abaco", texto: "Con el Ábaco de Régnier y el IGO, con los expertos", img: "abaco", alto: 40, retro: "Sí: los expertos votan y el IGO cruza importancia y gobernabilidad." },
      { id: "zona", texto: "Basta con la zona del plano", img: "compuerta", alto: 40, retro: "La zona propone; los expertos y el IGO eligen." },
      { id: "gerente", texto: "Los elige la gerente sola", img: "credencial", alto: 40, retro: "Sin expertos ni IGO se pierde la mirada del grupo." },
    ] },
];

function Tablero({ retos }) {
  return (
    <div className="h06-tablero" aria-label={`Tablero de retos: ${retos.length ? retos.map((v) => RETOS[v]).join(" ") : "vacío"}`}>
      <p className="h06-tab-t">Retos de Altomira para 2035</p>
      {retos.length === 0 && <p className="h06-vacio">Aún sin retos clavados.</p>}
      {retos.map((v, k) => (
        <p key={v} className="h06-nota of-cae" style={{ rotate: `${[-1.2, 0.8, -0.5][k]}deg` }}><Img id="chinche" alto={20} style={{ position: "absolute", top: -9, left: "50%", marginLeft: -8 }} />{RETOS[v]}</p>
      ))}
    </div>
  );
}

export default function H06EscribeElReto({ pieza, terminar, onFallo }) {
  const id = pieza?.id ?? "pro-ve-h06-escribe-el-reto";
  const [empezado, setEmpezado] = useState(false);
  const ronda = useRonda(ITEMS.length, terminar);
  const [opc, setOpc] = useState(() => ITEMS.map((x) => x.opciones ?? x.fichas));
  const [clavados, setClavados] = useState([]);
  const [st, setSt] = useState({ fallos: 0, marcas: {}, retro: null, puesta: null });
  useEffect(() => { setSt({ fallos: 0, marcas: {}, retro: null, puesta: null }); }, [ronda.paso]);
  if (!empezado) {
    return (
      <Portada id={id} css={CSS_PH} onEmpezar={() => { setOpc(ITEMS.map((x) => barajar(x.opciones ?? x.fichas))); setEmpezado(true); }}
        escena={<Escena izq={{ id: "tablero-corcho", alto: 78 }} mascota={<Gerente tamano={158} style={{ flex: "none", margin: "0 -4px" }} />} der={{ id: "chinche", alto: 40 }} alto={206} />}
        papel={PAPEL_PF}
        contexto="El plano dejó tres variables estratégicas: calidad, relevo y precio. Pero un sustantivo no dice qué hacer. La gerente las quiere escritas como retos."
        reto="Convierte cada variable estratégica en un reto." />
    );
  }
  const it = ITEMS[ronda.paso];
  const op = opc[ronda.paso];
  function clavar() { if (it.id === "reconoce") setClavados(["cal"]); if (it.id === "verbo") setClavados((c) => [...c, "rel"]); if (it.id === "solo-que") setClavados((c) => [...c, "pre"]); }
  function ficha(f) {
    if (ronda.resuelto || st.fallos >= 2) return;
    if (f.id === it.correcta) { setSt({ ...st, puesta: f.texto, marcas: { [f.id]: "bien" }, retro: { estado: "bien", texto: f.retro } }); clavar(); ronda.anotar(it.id, st.fallos === 0, f.id); return; }
    const k = st.fallos + 1; onFallo?.({ item: it.id, eleccion: f.id });
    setSt({ ...st, fallos: k, marcas: { ...st.marcas, [f.id]: "mal" }, retro: { estado: "mal", texto: f.retro } });
    if (k >= 2) setTimeout(() => {
      const b = it.fichas.find((x) => x.id === it.correcta);
      setSt((s) => ({ ...s, puesta: b.texto, marcas: { ...s.marcas, [b.id]: "bien" }, retro: { estado: "bien", texto: `Era «${b.texto}». ${b.retro}` } })); clavar(); ronda.anotar(it.id, false, f.id);
    }, 1100);
  }
  const V = it.v ? VARIABLES[it.v] : null;
  return (
    <div className="of" data-pieza={id}>
      <style>{CSS_PF + CSS_PH7 + CSS_H06}</style>
      <Progreso total={ITEMS.length} resultados={ronda.resultados} />
      <p className="h06-paso">{it.rotulo}</p>
      {V && (
        <div className="h06-giro" key={it.v}>
          <div className="ph-tarjeta h06-var" data-sin-img={undefined}><Img id={V.img} alto={46} /><div><small>Variable estratégica</small>{V.nombre}</div></div>
          {it.tipo === "ficha" && (
            <p className="h06-frase" aria-live="polite">
              <span className="h06-flecha" aria-hidden="true">↓ reto</span>
              {it.antes}<span className="h06-hueco" data-lleno={st.puesta ? "1" : undefined}>{st.puesta ?? (it.hueco === "verbo" ? "verbo" : "¿qué y frente a qué?")}</span>{it.despues}
            </p>
          )}
        </div>
      )}
      <h2 className="of-consigna">{it.pregunta}</h2>
      {it.tipo === "elige" ? (
        <EligeImagen opciones={op} correcta={it.correcta} columnas={it.columnas} etiqueta={it.pregunta}
          onFallo={(x) => onFallo?.({ item: it.id, eleccion: x })} onResuelta={({ ok, eleccion }) => { clavar(); ronda.anotar(it.id, ok, eleccion); }} />
      ) : (
        <>
          <div className="h06-fichas" role="group" aria-label="Fichas">
            {op.map((f) => (
              <button key={f.id} type="button" className="h06-ficha" data-opcion={f.id} data-marca={st.marcas[f.id]} disabled={ronda.resuelto || st.fallos >= 2 || st.marcas[f.id] === "mal"} onClick={() => ficha(f)}>{f.texto}</button>
            ))}
          </div>
          <RetroOF estado={st.retro?.estado}>{st.retro?.texto}</RetroOF>
        </>
      )}
      <div className="ph-escena h06-escena">
        <Gerente tamano={92} animo={clavados.length ? "feliz" : "tranquila"} style={{ flex: "none", alignSelf: "flex-end" }} />
        <Tablero retos={clavados} />
      </div>
      {ronda.resuelto && ronda.ultimo && <div className="h06-cierre of-cae"><Gato tamano={58} animo="feliz" /><p>Los retos pasan al ábaco y al IGO; los elegidos, al juego de actores.</p></div>}
      <BotonSeguir ronda={ronda} />
    </div>
  );
}

const CSS_H06 = `
.h06-paso { margin: 0; font: 700 12px/1.2 "Geist Mono", monospace; letter-spacing: .06em; text-transform: uppercase; color: #F2C14E; }
.h06-giro { display: grid; gap: 6px; }
.h06-var { grid-template-columns: auto 1fr; }
.h06-frase { position: relative; margin: 0; padding: 12px 12px 12px; border-radius: 12px; background: #1B1E24; border: 2px solid #F2C14E; font: 600 16px/1.6 Geist, Inter, sans-serif; color: #F4F5F7; }
.h06-flecha { display: block; font: 700 11.5px/1.2 "Geist Mono", monospace; color: #F2C14E; text-transform: uppercase; letter-spacing: .06em; margin-bottom: 4px; }
.h06-hueco { display: inline; padding: 1px 6px; border-radius: 6px; border: 2px dashed #8E94A0; color: #8E94A0; font-style: italic; }
.h06-hueco[data-lleno] { border: 2px solid #4FC2B2; color: #F4F5F7; font-style: normal; background: rgba(79,194,178,.14); animation: ph-entra 380ms cubic-bezier(.3,1.4,.5,1) both; }
.h06-fichas { display: flex; flex-wrap: wrap; gap: 8px; }
.h06-ficha { padding: 10px 14px; border-radius: 12px; border: 2px solid #3A3F49; background: #F6EFD9; color: #1c1a16; font: 700 15px/1.3 Geist, Inter, sans-serif; text-align: left; cursor: pointer; touch-action: manipulation;
  box-shadow: 0 4px 0 rgba(0,0,0,.3); }
.h06-ficha:focus-visible { outline: 3px solid #6F86FF; outline-offset: 2px; }
.h06-ficha[data-marca="mal"] { border-color: #b0402a; border-style: dashed; opacity: .7; text-decoration: line-through; }
.h06-ficha[data-marca="mal"]::before { content: "✗ "; color: #b0402a; }
.h06-ficha[data-marca="bien"] { border-color: #0e7f70; box-shadow: 0 0 0 3px rgba(79,194,178,.45); }
.h06-ficha[data-marca="bien"]::before { content: "✓ "; color: #0e7f70; }
.h06-ficha:disabled { cursor: default; }
.h06-escena { display: flex; gap: 4px; align-items: stretch; padding: 10px 8px 0 2px; }
.h06-tablero { flex: 1; display: grid; gap: 10px; align-content: start; padding: 10px 10px 12px; margin-bottom: 10px; border-radius: 10px; border: 6px solid #7a5534;
  background: #c79a64 radial-gradient(circle at 20% 30%, rgba(0,0,0,.08) 0 2px, transparent 3px) 0 0 / 14px 14px; min-height: 150px; }
.h06-tab-t { margin: 0; font: 700 12px/1.2 "Geist Mono", monospace; text-transform: uppercase; color: #2b1d0e; letter-spacing: .04em; }
.h06-vacio { margin: 0; font: 600 13px/1.3 Geist, Inter, sans-serif; color: #4a3520; }
.h06-nota { position: relative; margin: 0; padding: 10px 8px 7px; background: #FFF8DC; color: #1c1a16; border-radius: 3px; box-shadow: 0 3px 0 rgba(0,0,0,.25); font: 600 13px/1.35 Geist, Inter, sans-serif; }
.h06-cierre { display: flex; gap: 8px; align-items: center; padding: 8px 10px; border-radius: 12px; background: #1B1E24; border: 1px solid #3A3F49; }
.h06-cierre p { margin: 0; font: 600 14px/1.35 Geist, Inter, sans-serif; }
.of[data-pieza^="pro-ve-h06"] .ph-cajones .ph-cajon { grid-template-columns: auto 1fr; grid-template-rows: auto; justify-items: start; align-items: center; text-align: left; gap: 10px; padding: 8px 10px; min-height: 0; }
`;
