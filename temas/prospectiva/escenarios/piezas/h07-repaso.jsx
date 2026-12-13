/*
 * pro-es-h07 · REPASO MEZCLADO T6–T9 (Gen) — práctica intercalada. Medio, 25 FP.
 *
 * Ingenio: antes de presentar los escenarios a la asamblea, la gerente repasa con el analista la cadena
 * completa: variables estratégicas (T6), juego de actores (T7), Delphi (T8) y escenarios (T9). Seis
 * casillas, cada una con su mecánica: tarjeta al tipo de escenario, zona del plano MICMAC, número de
 * escenarios de una tabla, peso de una postura en MACTOR, qué hace Delphi y qué es la apuesta. La tira
 * de la «hoja de ruta» de la asamblea se va sellando (✓ / ✗) con el tema escrito en cada casilla.
 * Gancho visual: la hoja de ruta de la asamblea, con un objeto por tema, que se llena casilla a casilla.
 * Progresión: intercalada a propósito (T9 → T6 → T9 → T7 → T8 → T9), de reconocer a decidir.
 * Respaldo: práctica intercalada y espaciada (Rohrer y Taylor, 2007); recuperación (Roediger y
 * Karpicke, 2006); M3 de la skill (práctica mezclada).
 * Fidelidad: T6 VE4 (enlace = mucha influencia y mucha dependencia), T7 JA5 (la fase 6 pesa la postura
 * con la fuerza del actor), T8 (Delphi: expertos aislados, rondas con la síntesis del grupo), T9 EC2,
 * EC3 y EC6. La casilla de T8 no usa el nodo `prospectiva/delphi` como base: aún no está en main.
 * Palabras: contexto 26, reto 7; consignas ≤ 12; retros ≤ 15.
 */
import { useState } from "react";
import { BotonSeguir, CSS_PF, Elige, EligeImagen, Escena, Gato, Gerente, Img, PAPEL_PF, Portada, PreguntaNumero, Progreso, ZONAS_MICMAC, barajar, useRonda } from "../../comun/hacer.jsx";
import { CSS_ES } from "../../comun/escenarios.jsx";

const zona = (id, retro) => ({ id, texto: ZONAS_MICMAC[id].nombre, sub: ZONAS_MICMAC[id].sub, img: ZONAS_MICMAC[id].img, alto: 36, retro });

export const ITEMS = [
  { id: "m1", tema: "T9 · Escenarios", img: "m:carretera", tipo: "cajon",
    caso: "Tarjeta: «Si las ventas siguen como van, en 2035 Altomira vende lo mismo».", consigna: "¿Qué tipo de escenario es?",
    correcta: "ten",
    opciones: [
      { id: "ten", texto: "Tendencial", sub: "prolonga lo de hoy", img: "m:carretera", alto: 36, retro: "Sí: estira el presente hasta 2035." },
      { id: "con", texto: "Contrastado", sub: "explora un extremo", img: "cambiavias", alto: 36, retro: "No hay nada extremo: es lo de hoy, estirado." },
      { id: "nor", texto: "Normativo", sub: "parte de una meta", img: "mastil-banderas", alto: 36, retro: "Nadie lo eligió como meta: prolonga el presente." },
    ] },
  { id: "m2", tema: "T6 · Variables", img: "apreton-manos", tipo: "cajon",
    caso: "En el plano MICMAC, la prima por calidad tiene mucha influencia y mucha dependencia.", consigna: "¿En qué zona queda?",
    correcta: "enlace",
    opciones: [
      zona("enlace", "Sí: mueve mucho y la mueven mucho. Es inestable."),
      zona("entrada", "Entrada es mucha influencia con POCA dependencia."),
      zona("resultado", "Resultado es poca influencia con mucha dependencia."),
    ] },
  { id: "m3", tema: "T9 · Morfológico", img: "calculadora", tipo: "num",
    caso: "Una tabla morfológica pequeña: precio con 4 configuraciones y clima con 5.", consigna: "¿Cuántos escenarios salen?",
    pedida: 20, tipicos: [{ resp: "9", retro: "Sumaste 4 + 5. Cada precio va con cada clima: multiplica." }],
    bien: "4 × 5 = 20 caminos." },
  { id: "m4", tema: "T7 · Actores", img: "mesa-redonda", tipo: "elige",
    caso: "El comprador internacional es el actor con más fuerza en el plano de poder.", consigna: "En la fase 6 de MACTOR, ¿qué pasa con su postura?",
    correcta: "pesa",
    opciones: [
      { id: "pesa", texto: "Pesa más: se multiplica por su fuerza", retro: "Sí: la postura se pesa con la fuerza del actor." },
      { id: "gana", texto: "Gana: su objetivo se cumple seguro", retro: "Pesar no es predecir quién gana." },
      { id: "igual", texto: "Cuenta igual que la de los demás", retro: "Así se cuenta antes de pesar. La fase 6 pesa el poder." },
    ] },
  { id: "m5", tema: "T8 · Delphi", img: "sobre-carta", tipo: "elige",
    caso: "La cooperativa quiere consultar a 20 expertos sobre la roya en 2035.", consigna: "¿Qué hace que la consulta sea un Delphi?",
    correcta: "rondas",
    opciones: [
      { id: "rondas", texto: "Rondas anónimas, viendo la síntesis del grupo", retro: "Sí: aislados, y cada ronda muestra lo que respondió el grupo." },
      { id: "sala", texto: "Una reunión en sala con todos juntos", retro: "Cara a cara, el que habla primero arrastra a los demás." },
      { id: "una", texto: "Una sola encuesta a mucha gente", retro: "Sin rondas ni síntesis no hay convergencia: es una encuesta." },
    ] },
  { id: "m6", tema: "T9 · Apuesta", img: "mastil-banderas", tipo: "elige",
    caso: "El pasante propone: «Apostemos al escenario con la probabilidad SMIC más alta».", consigna: "¿Qué le respondes?",
    correcta: "no",
    opciones: [
      { id: "no", texto: "No: se apuesta al deseable y factible", retro: "Eso: la apuesta se elige para construirla, no por probable." },
      { id: "si", texto: "Sí: es el que va a pasar", retro: "El SMIC da juicios de expertos; no dice qué pasará." },
      { id: "sueno", texto: "No: al más deseable, aunque sea imposible", retro: "También debe ser factible: lo imposible no sirve de apuesta." },
    ] },
];

export default function H07Repaso({ pieza, terminar, onFallo }) {
  const id = pieza?.id ?? "pro-es-h07-repaso";
  const [empezado, setEmpezado] = useState(false);
  const ronda = useRonda(ITEMS.length, terminar);
  const [opcs, setOpcs] = useState(ITEMS.map((x) => x.opciones));
  if (!empezado) {
    return (
      <Portada id={id} css={CSS_PF + CSS_ES} onEmpezar={() => { setOpcs(ITEMS.map((x) => x.opciones && barajar(x.opciones))); setEmpezado(true); }}
        escena={<Escena izq={{ id: "salon-comunal", alto: 72 }} mascota={<Gerente tamano={160} style={{ flex: "none", margin: "0 -4px" }} />} der={{ id: "rotafolio", alto: 76 }} alto={208} />}
        papel={PAPEL_PF}
        contexto="Mañana es la asamblea de Altomira. Antes de mostrar los escenarios, la gerente repasa contigo variables, actores, Delphi y escenarios."
        reto="Resuelve las seis casillas de la hoja de ruta." />
    );
  }
  const it = ITEMS[ronda.paso];
  const anotar = ({ ok, eleccion, respuesta }) => ronda.anotar(it.id, ok, eleccion ?? respuesta);
  return (
    <div className="of" data-pieza={id}>
      <style>{CSS_PF + CSS_ES + CSS_H07}</style>
      <Progreso total={ITEMS.length} resultados={ronda.resultados} />
      <div className="h07-ruta" aria-label="Hoja de ruta de la asamblea">
        {ITEMS.map((x, k) => {
          const r = ronda.resultados[k];
          return (
            <span key={x.id} className="h07-casilla" data-estado={r === undefined ? (k === ronda.paso ? "actual" : undefined) : r ? "bien" : "mal"}>
              <Img id={x.img} alto={24} /><small>{x.tema.split(" · ")[0]}</small><b>{r === undefined ? "·" : r ? "✓" : "✗"}</b>
            </span>
          );
        })}
      </div>
      <p className="h07-caso of-cae" key={`c-${it.id}`}><small>{it.tema}</small>{it.caso}</p>
      <h2 className="of-consigna" key={`q-${it.id}`}>{it.consigna}</h2>
      {it.tipo === "cajon" && (
        <EligeImagen key={`e-${it.id}`} opciones={opcs[ronda.paso]} correcta={it.correcta} columnas={it.opciones.length === 3 ? 3 : 2} etiqueta={it.tema}
          onFallo={(x) => onFallo?.({ item: it.id, eleccion: x })} onResuelta={anotar} />
      )}
      {it.tipo === "elige" && (
        <Elige key={`e-${it.id}`} opciones={opcs[ronda.paso]} correcta={it.correcta} etiqueta={it.tema}
          onFallo={(x) => onFallo?.({ item: it.id, eleccion: x })} onResuelta={anotar} />
      )}
      {it.tipo === "num" && (
        <PreguntaNumero key={`n-${it.id}`} pedida={it.pedida} tipicos={it.tipicos} conFraccion={false} etiqueta={it.consigna} retroBien={it.bien}
          retroDistinto="Cada precio se combina con cada clima." onFallo={() => onFallo?.({ item: it.id })} onResuelta={anotar} />
      )}
      {ronda.resuelto && ronda.ultimo && (
        <div className="h07-cierre of-cae"><Gato tamano={60} animo="feliz" /><p>Variables, actores, expertos y escenarios: la cadena completa hacia la apuesta.</p></div>
      )}
      <BotonSeguir ronda={ronda} />
    </div>
  );
}

const CSS_H07 = `
.h07-ruta { display: grid; grid-template-columns: repeat(6, minmax(0, 1fr)); gap: 4px; padding: 6px; border-radius: 14px; background: #F6F1E7; border: 2px solid #F2C14E; }
.h07-casilla { display: grid; justify-items: center; gap: 1px; padding: 4px 2px; border-radius: 9px; background: #EDE5D3; color: #1B1E24; border: 2px solid transparent; }
.h07-casilla small { font: 700 10px/1 "Geist Mono", monospace; }
.h07-casilla b { font: 800 14px/1 Geist, Inter, sans-serif; }
.h07-casilla[data-estado="actual"] { border-color: #1B1E24; }
.h07-casilla[data-estado="bien"] { background: #D7F3EE; border-color: #2E9C8A; }
.h07-casilla[data-estado="mal"] { background: #FBE3E1; border-color: #C2413A; }
.h07-caso { margin: 0; padding: 8px 10px; border-radius: 12px; background: #1B1E24; border: 1px solid #3A3F49; font: 600 14.5px/1.35 Geist, Inter, sans-serif; color: #F4F5F7; }
.h07-caso small { display: block; font: 700 11px/1.2 "Geist Mono", monospace; color: #F2C14E; text-transform: uppercase; letter-spacing: .04em; }
.of[data-pieza] .ph-cajones .ph-cajon { padding-left: 4px; padding-right: 4px; }
.of[data-pieza] .ph-cajones .ph-cajon-sub { font-size: 11px; }
.of[data-pieza] .ph-cajones .ph-cajon-nombre { font-size: 13px; overflow-wrap: anywhere; }
.h07-cierre { display: flex; gap: 8px; align-items: center; padding: 8px 10px; border-radius: 12px; background: #1B1E24; border: 1px solid #3A3F49; }
.h07-cierre p { margin: 0; font: 600 14px/1.35 Geist, Inter, sans-serif; color: #F4F5F7; }
`;
