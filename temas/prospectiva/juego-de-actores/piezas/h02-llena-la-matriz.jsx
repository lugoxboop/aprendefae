/*
 * pro-ja-h02 · LLENA LA MATRIZ DE POSICIONES (Gen) — JA3 (E-JA3). Medio, 25 FP.
 *
 * Ingenio: cuatro actores de Altomira dan su declaración sobre tres objetivos del reto «¿cómo se
 * vende el café en 2035?». El analista convierte cada declaración en su fila de la matriz
 * Actores × Objetivos: +1 de acuerdo, 0 neutral, −1 en desacuerdo. Al comprobar una fila, la
 * matriz se llena y el GRÁFICO DE CONVERGENCIAS se redibuja en vivo: aparece una línea entre los
 * actores que comparten un objetivo, con su número. Cierre: el pasante lee un 0 como desacuerdo
 * (E-JA3) y el analista le responde.
 * Gancho visual: la matriz que se llena fila a fila y, debajo, la red de alianzas posibles que nace
 * de ella (posturas → alianzas, la relación del plan JA3).
 * Progresión: caficultores (dos +1 y un 0 dicho claro) → comprador (dos −1) → tostadora (dos 0:
 * la trampa del neutral) → ambiental (un 0 escondido en «no cambia nada») → el 0 del pasante.
 * Respaldo: traducir texto a una representación estructurada (Ainsworth, 2006); retro inmediata por
 * casilla (Shute, 2008); ver la consecuencia en vivo (Mayer, principio de señalización).
 * Fidelidad: plan T7 JA3 (Godet, ficha 7, fase 3): matriz de posiciones +1/−1/0 frente a OBJETIVOS,
 * no simpatías; convergencia = mismo signo no nulo en un objetivo. Declaraciones inventadas.
 * Palabras: contexto 27, reto 9; declaraciones ≤ 30; retros ≤ 15.
 */
import { useEffect, useState } from "react";
import { BotonSeguir, CSS_PF, Elige, Escena, Gato, Gerente, Img, PAPEL_PF, Pasante, Portada, Progreso, RetroOF, barajar, useRonda } from "../../comun/hacer.jsx";
import { ACTORES, CSS_JA, Grafo, MatrizPosiciones, Postura, convergencias } from "../../comun/actores.jsx";

export const OBJETIVOS = [
  { id: "min", corto: "Precio mínimo", largo: "Precio mínimo al productor" },
  { id: "sello", corto: "Sello obligatorio", largo: "Sello ambiental obligatorio" },
  { id: "tostar", corto: "Tostar aquí", largo: "Tostar en el país antes de vender" },
];
export const FILAS = ["caf", "com", "tos", "amb"];

export const ITEMS = [
  { id: "caf", dice: "Queremos un precio mínimo y tostar aquí para ganar más. El sello nos da igual, mientras no lo paguemos nosotros.",
    fila: [1, 0, 1],
    retro: [
      { 0: "Pide el precio mínimo: está de acuerdo, +1.", "-1": "«Queremos un precio mínimo»: es acuerdo, +1." },
      { 1: "«Nos da igual» no es apoyo: es neutral, 0.", "-1": "«Nos da igual» no es oponerse: neutral, 0." },
      { 0: "«Tostar aquí para ganar más»: lo quiere, +1.", "-1": "Quieren tostar aquí: acuerdo, +1." },
    ],
    bien: "Fila lista: +1, 0, +1. El 0 dice «ni a favor ni en contra»." },
  { id: "com", dice: "Pagamos precio de bolsa, no precio mínimo. Exigimos el sello. Compramos el café verde y lo tostamos afuera.",
    fila: [-1, 1, -1],
    retro: [
      { 1: "«No precio mínimo»: se opone, −1.", 0: "Lo rechaza con claridad: no es neutral, −1." },
      { 0: "«Exigimos el sello»: es acuerdo fuerte, +1.", "-1": "Lo exige: está a favor, +1." },
      { 1: "Tuesta afuera: no quiere que se tueste aquí, −1.", 0: "Compra el café verde para tostarlo afuera: −1." },
    ],
    bien: "Fila lista: −1, +1, −1. Ya se ven choques con los caficultores." },
  { id: "tos", dice: "El precio al productor no es asunto nuestro; el sello tampoco. Queremos que el café se tueste en el país.",
    fila: [0, 0, 1],
    retro: [
      { 1: "«No es asunto nuestro»: no lo apoya. Neutral, 0.", "-1": "No se opone: dice que no es su asunto. Neutral, 0." },
      { 1: "«Tampoco» es asunto suyo: neutral, 0.", "-1": "No dice que no al sello: le es indiferente, 0." },
      { 0: "«Queremos que se tueste en el país»: +1.", "-1": "Lo pide: está de acuerdo, +1." },
    ],
    bien: "Fila lista: 0, 0, +1. Dos neutrales no son dos desacuerdos." },
  { id: "amb", dice: "Un precio justo al productor cuida el bosque. El sello debe ser obligatorio. Dónde se tueste no cambia nada para el río.",
    fila: [1, 1, 0],
    retro: [
      { 0: "«Un precio justo cuida el bosque»: lo apoya, +1.", "-1": "Lo defiende por el bosque: acuerdo, +1." },
      { 0: "«Debe ser obligatorio»: acuerdo claro, +1.", "-1": "Lo exige: está a favor, +1." },
      { 1: "«No cambia nada»: le es indiferente, 0.", "-1": "No se opone: dice que no cambia nada. Neutral, 0." },
    ],
    bien: "Fila lista: +1, +1, 0. La matriz está completa." },
];

const FINAL = {
  id: "cero",
  dice: "La tostadora puso 0 al sello y el comprador +1: chocan en el sello.",
  correcta: "no",
  opciones: [
    { id: "no", texto: "No chocan: el 0 es neutral, no desacuerdo", retro: "Divergencia es +1 contra −1. Con un 0 no hay choque." },
    { id: "si", texto: "Sí chocan: el 0 es lo contrario de +1", retro: "El 0 es neutral: ni a favor ni en contra." },
    { id: "medio", texto: "Chocan a medias: cuenta media divergencia", retro: "No hay medias: divergencia es +1 contra −1." },
  ],
};

const vacia = () => FILAS.map(() => OBJETIVOS.map(() => null));
const paresDe = (m, hasta) => {
  const pares = [];
  for (let i = 0; i < FILAS.length; i++) for (let j = i + 1; j < FILAS.length; j++) {
    if (i < hasta && j < hasta) pares.push({ a: FILAS[i], b: FILAS[j], valor: convergencias(m, i, j) });
  }
  return pares;
};

export default function H02LlenaLaMatriz({ pieza, terminar, onFallo }) {
  const id = pieza?.id ?? "pro-ja-h02-llena-la-matriz";
  const [empezado, setEmpezado] = useState(false);
  const ronda = useRonda(ITEMS.length + 1, terminar);
  const [m, setM] = useState(vacia);
  const [llenas, setLlenas] = useState(0);
  const [sel, setSel] = useState([null, null, null]);
  const [st, setSt] = useState({ fallos: 0, marcas: {}, retro: null });
  const [opc, setOpc] = useState(FINAL.opciones);
  useEffect(() => { setSel([null, null, null]); setSt({ fallos: 0, marcas: {}, retro: null }); }, [ronda.paso]);
  if (!empezado) {
    return (
      <Portada id={id} css={CSS_PF + CSS_JA + CSS_H02} onEmpezar={() => { setOpc(barajar(FINAL.opciones)); setEmpezado(true); }}
        escena={<Escena izq={{ id: "microfono-mesa", alto: 62 }} mascota={<Gerente tamano={160} style={{ flex: "none", margin: "0 -4px" }} />} der={{ id: "papel-milimetrado", alto: 64 }} alto={206} />}
        papel={PAPEL_PF}
        contexto="Cuatro actores dieron su declaración sobre tres objetivos de cómo vender el café en 2035. La matriz de posiciones guarda cada postura: +1, 0 o −1."
        reto="Convierte cada declaración en su fila de la matriz." />
    );
  }
  const enFinal = ronda.paso >= ITEMS.length;
  const it = ITEMS[ronda.paso];
  const i = ronda.paso;
  function poner(ok) {
    setM((x) => x.map((f, k) => (k === i ? [...it.fila] : f))); setLlenas(i + 1);
    ronda.anotar(it.id, ok, sel.map((v) => (v == null ? "?" : v)).join(","));
  }
  function comprobar() {
    if (ronda.resuelto || st.fallos >= 2 || sel.some((v) => v == null)) return;
    const malas = sel.map((v, k) => (v !== it.fila[k] ? k : -1)).filter((k) => k >= 0);
    if (!malas.length) { setSt({ ...st, marcas: Object.fromEntries(sel.map((_, k) => [`${i}-${k}`, "bien"])), retro: { estado: "bien", texto: it.bien } }); poner(st.fallos === 0); return; }
    const f = st.fallos + 1; onFallo?.({ item: it.id, eleccion: sel.join(",") });
    const k0 = malas[0];
    setSt({ fallos: f, marcas: Object.fromEntries(malas.map((k) => [`sel-${k}`, "mal"])), retro: { estado: "mal", texto: it.retro[k0][String(sel[k0])] ?? "Relee la declaración de ese objetivo." } });
    if (f >= 2) setTimeout(() => { setSel([...it.fila]); setSt((s) => ({ ...s, marcas: {}, retro: { estado: "bien", texto: `Era ${it.fila.map((v) => (v === 1 ? "+1" : v === -1 ? "−1" : "0")).join(", ")}. ${it.bien}` } })); poner(false); }, 1100);
  }
  const A = it ? ACTORES[it.id] : null;
  return (
    <div className="of" data-pieza={id}>
      <style>{CSS_PF + CSS_JA + CSS_H02}</style>
      <Progreso total={ITEMS.length + 1} resultados={ronda.resultados} />
      {!enFinal ? (
        <div className="h02-dice ph-cae" key={it.id} data-tarjeta>
          <span className="h02-quien"><Img id={A.img} alto={44} /><b>{A.nombre}</b><small>Declaración {i + 1} de 4</small></span>
          <p>«{it.dice}»</p>
        </div>
      ) : (
        <div className="h02-pasante of-cae"><Pasante tamano={74} /><p className="of-caso">«{FINAL.dice}»</p></div>
      )}
      <MatrizPosiciones actores={FILAS} objetivos={OBJETIVOS} m={m} resalta={enFinal ? null : i} marcas={st.marcas} />
      {!enFinal && <>
        <h2 className="of-consigna">¿Qué postura tiene en cada objetivo?</h2>
        <div className="h02-sel" role="group" aria-label="Postura por objetivo">
          {OBJETIVOS.map((o, k) => (
            <div key={o.id} className="h02-fila" data-marca={st.marcas[`sel-${k}`]}>
              <span className="h02-obj">{o.largo}</span>
              <div className="h02-botones">
                {[1, 0, -1].map((v) => (
                  <button key={v} type="button" className="h02-boton" data-sel={`${k}:${v}`} aria-pressed={sel[k] === v} disabled={ronda.resuelto || st.fallos >= 2}
                    onClick={() => setSel((s) => s.map((x, j) => (j === k ? v : x)))}>
                    <Postura v={v} tam={26} /><small>{v === 1 ? "acuerdo" : v === -1 ? "desacuerdo" : "neutral"}</small>
                  </button>
                ))}
              </div>
            </div>
          ))}
        </div>
        <RetroOF estado={st.retro?.estado}>{st.retro?.texto}</RetroOF>
        {!ronda.resuelto && st.fallos < 2 && (
          <button type="button" className="of-boton of-boton--primario" data-comprobar disabled={sel.some((v) => v == null)} onClick={comprobar}>Comprobar la fila</button>
        )}
      </>}
      <div className="h02-red">
        <p className="h02-red-tit"><span className="h02-linea" aria-hidden="true" /> Gráfico de convergencias: objetivos compartidos</p>
        <Grafo actores={FILAS} pares={paresDe(m, llenas)} tipo="conv" alto={214} max={2} />
      </div>
      {enFinal && <>
        <h2 className="of-consigna">¿Qué le respondes al pasante?</h2>
        <Elige opciones={opc} correcta={FINAL.correcta} etiqueta="Respuestas" onFallo={(x) => onFallo?.({ item: FINAL.id, eleccion: x })}
          onResuelta={({ ok, eleccion }) => ronda.anotar(FINAL.id, ok, eleccion)} />
        {ronda.resuelto && <div className="h02-cierre of-cae"><Gato tamano={60} animo="feliz" /><p>Cada línea nace de un objetivo con el mismo signo. El 0 no une ni separa.</p></div>}
      </>}
      <BotonSeguir ronda={ronda} />
    </div>
  );
}

const CSS_H02 = `
.h02-dice { display: grid; gap: 6px; padding: 10px 12px; border-radius: 14px; background: #F6F1E7; color: #1B1E24; border-left: 5px solid #F2C14E; }
.h02-quien { display: grid; grid-template-columns: auto 1fr; grid-template-rows: auto auto; column-gap: 8px; align-items: center; }
.h02-quien img { grid-row: span 2; }
.h02-quien b { font: 700 15px/1.2 Geist, Inter, sans-serif; }
.h02-quien small { font: 600 11px/1.2 "Geist Mono", monospace; color: #7A6A4A; }
.h02-dice p { margin: 0; font: 500 16px/1.4 Geist, Inter, sans-serif; }
.h02-sel { display: grid; gap: 8px; }
.h02-fila { display: grid; gap: 4px; padding: 6px 8px; border-radius: 12px; background: #1B1E24; border: 1px solid #3A3F49; }
.h02-fila[data-marca="mal"] { border: 2px solid #FF6B5A; }
.h02-obj { font: 700 14px/1.25 Geist, Inter, sans-serif; color: #F4F5F7; }
.h02-botones { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 6px; }
.h02-boton { display: grid; justify-items: center; gap: 2px; min-height: 52px; padding: 4px; border-radius: 10px; border: 2px solid #3A3F49; background: #22262E; color: #D7DAE0; font: 600 11px/1.1 Geist, Inter, sans-serif; cursor: pointer; }
.h02-boton[aria-pressed="true"] { border-color: #F2C14E; background: #3A3220; color: #FFF; box-shadow: 0 0 0 2px #F2C14E55; }
.h02-red { display: grid; gap: 6px; }
.h02-red-tit { margin: 0; display: flex; align-items: center; gap: 6px; font: 700 13px/1.3 Geist, Inter, sans-serif; color: #D7DAE0; }
.h02-linea { width: 22px; height: 4px; border-radius: 2px; background: #B9A4FF; flex: none; }
.h02-pasante { display: flex; align-items: flex-end; gap: 6px; }
.h02-pasante .of-caso { margin: 0 0 10px; flex: 1; }
.h02-cierre { display: flex; gap: 8px; align-items: center; padding: 8px 10px; border-radius: 12px; background: #1B1E24; border: 1px solid #3A3F49; }
.h02-cierre p { margin: 0; font: 600 14px/1.35 Geist, Inter, sans-serif; color: #F4F5F7; }
`;
