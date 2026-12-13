/*
 * pro-mv-h04 · ENCUENTRA EL ERROR (Gen) — MV2, MV5 y MV1. Medio, 25 FP.
 * Errores del plan: E-MV2 (escenarios antes de variables), E-MV4 (MICMAC para el poder de los
 * actores) y E-MV1 («el modelo nos dice qué va a pasar»).
 *
 * Ingenio: el pasante escribió tres borradores para la pasada de Altomira por el modelo. Cada uno tiene
 * UN renglón que contradice el modelo. El analista lo toca (el renglón se tacha) y elige el arreglo;
 * al acertar, el embudo compacto enciende el paso que estaba en juego.
 * Gancho visual: el borrador rayado + el embudo que señala el paso del error.
 * Progresión: un error de orden (se ve en la lista) → un error de herramienta (hay que saber qué hace
 * MICMAC) → un error de concepto (qué promete el modelo: voluntarismo, T1).
 * Respaldo: aprender del error ajeno (worked examples con error, Große y Renkl, 2007); autoexplicación al
 * elegir el arreglo (Chi et al., 1994).
 * Fidelidad: orden y herramientas de la presentación (plan-curso §2–§3); MV1 del plan T3 (el modelo no
 * calcula el futuro: se elige una apuesta y se construye).
 * Palabras: contexto 24, reto 9; retros ≤ 15.
 */
import { useState } from "react";
import { BotonSeguir, CSS_PF, CSS_PH, CSS_PH4, Documento, Elige, Embudo, Escena, Img, PAPEL_PF, Pasante, Portada, Progreso, barajar, useRonda } from "../../comun/hacer.jsx";

export const ITEMS = [
  { id: "e1", titulo: "Plan de trabajo de la pasada", error: "l3", resalta: "escenarios", rotulo: "Escenarios va en el paso 5, tras variables y actores.",
    lineas: [
      { id: "l1", texto: "Semana 1: estado del arte del café." },
      { id: "l2", texto: "Semana 2: factores de cambio." },
      { id: "l3", texto: "Semana 3: escenarios para 2035." },
      { id: "l4", texto: "Semana 4: variables estratégicas y juego de actores." },
    ],
    retros: { l1: "Bien: el estado del arte va primero.", l2: "Bien: factores de cambio es el paso 2.", l4: "Variables y actores van juntos aquí; el problema es lo que va antes." },
    arreglos: [
      { id: "ok", texto: "Pasar escenarios después de variables y actores.", retro: "Sí: los escenarios se arman con las variables y los actores." },
      { id: "antes", texto: "Pasar escenarios a la semana 1, para inspirar.", retro: "Sin estado del arte ni variables, los escenarios salen a ciegas." },
      { id: "quitar", texto: "Quitar variables: con escenarios basta.", retro: "Sin variables estratégicas, los escenarios no tienen con qué armarse." },
    ] },
  { id: "e2", titulo: "Informe: el poder de los actores", error: "l3", resalta: "actores", rotulo: "Juego de actores: el poder se mide con MACTOR.",
    lineas: [
      { id: "l1", texto: "En el paso 4 miramos a los actores del café." },
      { id: "l2", texto: "Son la exportadora, el Estado, los caficultores y los bancos." },
      { id: "l3", texto: "Para medir el poder de cada uno usaremos MICMAC." },
      { id: "l4", texto: "Así sabremos qué retos tiene cada actor." },
    ],
    retros: { l1: "Bien: el juego de actores es el paso 4.", l2: "Bien: es el listado de actores.", l4: "Bien: los retos por actor salen de este paso." },
    arreglos: [
      { id: "ok", texto: "Usar MACTOR, que mide el poder y las jugadas de los actores.", retro: "Sí: MICMAC es para variables; MACTOR, para actores." },
      { id: "smic", texto: "Usar SMIC, que mide probabilidades.", retro: "SMIC da la probabilidad de los escenarios, no el poder de actores." },
      { id: "saltar", texto: "Saltar el paso 4: los actores no cambian nada.", retro: "Los actores pueden mover las variables: por eso hay un paso para ellos." },
    ] },
  { id: "e3", titulo: "Mensaje para la asamblea", error: "l2", resalta: "estrategias", rotulo: "El modelo termina en acciones para construir la apuesta.",
    lineas: [
      { id: "l1", texto: "Altomira aplicará el modelo voluntarista." },
      { id: "l2", texto: "Al final, el modelo nos dirá qué va a pasar con el café en 2035." },
      { id: "l3", texto: "Elegiremos un escenario apuesta." },
      { id: "l4", texto: "Y definiremos las acciones para construirlo." },
    ],
    retros: { l1: "Bien: es el modelo que se va a usar.", l3: "Bien: elegir el escenario apuesta es parte del modelo.", l4: "Bien: las estrategias buscan construir la apuesta." },
    arreglos: [
      { id: "ok", texto: "El modelo no adivina: ayuda a elegir un futuro y construirlo.", retro: "Sí: es voluntarista. El futuro se construye, no se calcula." },
      { id: "fecha", texto: "Agregar la fecha exacta del pronóstico.", retro: "No es un pronóstico: con fecha o sin ella, no adivina." },
      { id: "2030", texto: "Cambiar 2035 por 2030, para acertar más.", retro: "El plazo no es el problema: el modelo no predice." },
    ] },
];

export default function H04EncuentraError({ pieza, terminar, onFallo }) {
  const id = pieza?.id ?? "pro-mv-h04-encuentra-error";
  const [empezado, setEmpezado] = useState(false);
  const ronda = useRonda(ITEMS.length, terminar);
  const it = ITEMS[ronda.paso];
  const [fase, setFase] = useState({ paso: -1, hallado: false, primero: true });
  const [arreglos, setArreglos] = useState(() => ITEMS.map((x) => barajar(x.arreglos)));
  if (fase.paso !== ronda.paso) setFase({ paso: ronda.paso, hallado: false, primero: true });
  if (!empezado) {
    return (
      <Portada id={id} css={CSS_PH} onEmpezar={() => { setArreglos(ITEMS.map((x) => barajar(x.arreglos))); setEmpezado(true); }}
        escena={<Escena izq={{ id: "memorando-clip", alto: 92 }} mascota={<Pasante tamano={165} style={{ flex: "none", margin: "0 -4px" }} />} der={{ id: "embudo", alto: 84 }} alto={214} />}
        papel={PAPEL_PF}
        contexto="El pasante escribió tres borradores sobre la pasada de Altomira por el modelo voluntarista. Cada uno tiene un renglón que contradice el modelo."
        reto="Toca el renglón equivocado y elige cómo arreglarlo." />
    );
  }
  return (
    <div className="of" data-pieza={id}>
      <style>{CSS_PF + CSS_PH4 + CSS_H04}</style>
      <Progreso total={ITEMS.length} resultados={ronda.resultados} />
      <div className="ph-escena h04-escena">
        <Pasante tamano={100} animo={ronda.resuelto ? "feliz" : fase.hallado ? "triste" : "tranquila"} />
        <Img id="memorando-clip" alto={66} style={{ marginBottom: 10 }} />
        <p className="of-rotulo" style={{ alignSelf: "center", whiteSpace: "nowrap" }}>Borrador {ronda.paso + 1} de {ITEMS.length}</p>
      </div>
      <h2 className="of-consigna">{fase.hallado ? "¿Cómo se arregla ese renglón?" : "Toca el renglón equivocado."}</h2>
      <Documento key={it.id} titulo={it.titulo} autor="Borrador del pasante" lineas={it.lineas} error={it.error} retros={it.retros}
        onHallado={(ok) => setFase({ paso: ronda.paso, hallado: true, primero: ok })}
        onFallo={(l) => onFallo?.({ item: it.id, paso: "renglon", eleccion: l })} />
      {fase.hallado && (
        <Elige key={it.id + "a"} opciones={arreglos[ronda.paso]} correcta="ok" etiqueta="Arreglos posibles"
          onResuelta={({ ok, eleccion }) => ronda.anotar(it.id, ok && fase.primero, eleccion)}
          onFallo={(x) => onFallo?.({ item: it.id, paso: "arreglo", eleccion: x })} />
      )}
      {ronda.resuelto && (
        <div className="ph-escena of-cae h04-embudo">
          <Embudo llenos={7} compacto resalta={it.resalta} />
          <p className="h04-rotulo">{it.rotulo}</p>
        </div>
      )}
      <BotonSeguir ronda={ronda} />
    </div>
  );
}

const CSS_H04 = `
.h04-escena { display: flex; align-items: flex-end; justify-content: center; gap: 10px; padding: 12px 8px 0; min-height: 118px; }
.h04-embudo { padding: 8px; display: grid; gap: 6px; }
.h04-rotulo { margin: 0; text-align: center; font: 600 14px/1.3 Geist, Inter, sans-serif; color: #F2C14E; }
`;
