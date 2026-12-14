/*
 * pro-et-h01 · ¿OBJETIVO, META O ACCIÓN? (Gen) — ET1 (E-ET1). Fácil, 10 FP.
 *
 * Ingenio: la junta de Altomira escribió ocho frases en tarjetas para pasar de la apuesta a la
 * acción. El analista lleva cada tarjeta a su cajón: Objetivo (el letrero de meta: qué se quiere
 * lograr), Meta (la cinta métrica y el calendario: con número y fecha) o Acción (la caja de
 * herramientas: lo que se hace). La tarjeta cae en el cajón y se apila como chip.
 * Gancho visual: arriba, la bandera de la apuesta; cada chip que cae se ve debajo de ella en su
 * cajón, y al final los tres cajones juntos son la escalera apuesta → objetivo → meta → acción.
 * Progresión: tarjetas nítidas primero (objetivo sin cifra, meta con número y fecha, acción con verbo
 * de hacer) → trampas al final: una acción redactada como objetivo con número («dictar un curso a 20
 * jóvenes en marzo» sigue siendo una acción) y un objetivo que parece meta pero no tiene cifra ni
 * fecha («mejorar la calidad del café»), que es justo E-ET1.
 * Respaldo: práctica de recuperación con clasificación (Roediger y Karpicke, 2006); contraejemplos
 * para delimitar el concepto (ejemplos y no-ejemplos, Tennyson y Cocchiarella, 1986); retro por cajón
 * (Shute, 2008).
 * Fidelidad: plan T10 ET1 (objetivo = qué se quiere lograr hacia la apuesta; meta = medible y con
 * fecha; acción = lo que se hace) y su «qué confunde».
 * Palabras: contexto 25, reto 9, pregunta 5; retros ≤ 15.
 */
import { useState } from "react";
import { BotonSeguir, Clasificador, CSS_PF, Escena, Gerente, Img, PAPEL_PF, Portada, Progreso, useRonda } from "../../comun/hacer.jsx";
import { APUESTA, CSS_ET } from "../../comun/estrategias.jsx";

export const CAJONES = [
  { id: "objetivo", nombre: "Objetivo", sub: "qué se quiere lograr", img: "letrero-meta" },
  { id: "meta", nombre: "Meta", sub: "con número y fecha", img: "cinta-metrica" },
  { id: "accion", nombre: "Acción", sub: "lo que se hace", img: "m:caja-herramientas" },
];

export const ITEMS = [
  { id: "marca", texto: "Vender café especial con marca propia.", corto: "Marca propia", va: "objetivo",
    bien: "Dice qué se quiere lograr, sin cifra ni fecha: objetivo.",
    retro: { meta: "¿Cuánto y para cuándo? No lo dice: aún no es meta.", accion: "Nadie «hace» esto el lunes: es lo que se quiere lograr." } },
  { id: "toneladas", texto: "Vender 40 toneladas con marca propia en 2030.", corto: "40 t en 2030", va: "meta",
    bien: "Número (40 t) y fecha (2030): el objetivo ya es medible.",
    retro: { objetivo: "Tiene número y fecha: eso lo vuelve meta.", accion: "No dice qué se hace; dice cuánto y cuándo se logra." } },
  { id: "tostadora", texto: "Comprar una tostadora para la planta.", corto: "Tostadora", va: "accion",
    bien: "Es algo que se hace: una acción hacia el objetivo de marca propia.",
    retro: { objetivo: "Comprar es hacer. El objetivo es para qué se compra.", meta: "No mide un logro; es un paso concreto: acción." } },
  { id: "relevo", texto: "Lograr que los jóvenes releven a los mayores.", corto: "Relevo", va: "objetivo",
    bien: "Qué se quiere lograr hacia la apuesta: objetivo.",
    retro: { meta: "Le falta número y fecha para ser meta.", accion: "No es un paso concreto; es lo que se busca lograr." } },
  { id: "socios", texto: "Que 30 % de los socios tenga menos de 35 años en 2032.", corto: "30 % en 2032", va: "meta",
    bien: "El relevo con número (30 %) y fecha (2032): meta.",
    retro: { objetivo: "Ya tiene cifra y fecha: el objetivo se volvió meta.", accion: "No dice qué hacer; dice cuánto lograr y cuándo." } },
  { id: "feria", texto: "Llevar el café de Altomira a la feria de cafés especiales.", corto: "Feria", va: "accion",
    bien: "Un paso concreto que se ejecuta: acción.",
    retro: { objetivo: "Llevar el café es hacer algo; el objetivo es vender con marca.", meta: "No mide un resultado; es lo que se hace." } },
  { id: "curso", texto: "Dictar un curso de catación a 20 jóvenes en marzo.", corto: "Curso", va: "accion",
    bien: "Tiene cifra y fecha, pero dictar un curso es hacer: acción.",
    retro: { meta: "Las cifras no bastan: dictar un curso es algo que se hace.", objetivo: "Un curso no es lo que se quiere lograr; es un medio." } },
  { id: "calidad", texto: "Mejorar la calidad del café.", corto: "Calidad", va: "objetivo",
    bien: "Qué se quiere lograr, sin número ni fecha: objetivo.",
    retro: { meta: "¿Cuánto y para cuándo? Sin número ni fecha no es meta.", accion: "«Mejorar» no dice qué se hace: es lo que se busca." } },
];

export default function H01ObjetivoMetaAccion({ pieza, terminar, onFallo }) {
  const id = pieza?.id ?? "pro-et-h01-objetivo-meta-accion";
  const [empezado, setEmpezado] = useState(false);
  const ronda = useRonda(ITEMS.length, terminar);
  if (!empezado) {
    return (
      <Portada id={id} css={CSS_PF + CSS_ET} onEmpezar={() => setEmpezado(true)}
        escena={<Escena izq={{ id: "mastil-banderas", alto: 84 }} mascota={<Gerente tamano={160} style={{ flex: "none", margin: "0 -4px" }} />} der={{ id: "tablero-corcho", alto: 70 }} alto={206} />}
        papel={PAPEL_PF}
        contexto="Altomira ya eligió su escenario apuesta. La junta escribió ocho frases para llevarlo a la práctica, pero las mezcló en el tablero."
        reto="Lleva cada frase a objetivo, meta o acción." />
    );
  }
  return (
    <div className="of" data-pieza={id}>
      <style>{CSS_PF + CSS_ET + CSS_H01}</style>
      <Progreso total={ITEMS.length} resultados={ronda.resultados} />
      <div className="h01-apuesta"><Img id="mastil-banderas" alto={44} /><p><small>Escenario apuesta</small>{APUESTA}</p></div>
      <Clasificador items={ITEMS} cajones={CAJONES} ronda={ronda} columnas={3} rotulo="Frase"
        pregunta="¿Objetivo, meta o acción?" onFallo={onFallo} />
      {ronda.resuelto && ronda.ultimo && (
        <p className="h01-cierre of-cae"><b>Objetivo</b> qué se logra · <b>meta</b> cuánto y cuándo · <b>acción</b> qué se hace.</p>
      )}
      <BotonSeguir ronda={ronda} />
    </div>
  );
}

const CSS_H01 = `
.h01-apuesta { display: flex; align-items: center; gap: 8px; padding: 8px 10px; border-radius: 14px; background: #2a2416; border: 2px solid #F2C14E; }
.h01-apuesta p { margin: 0; font: 600 13.5px/1.35 Geist, Inter, sans-serif; color: #F4F5F7; }
.h01-apuesta small { display: block; font: 700 10.5px/1.2 "Geist Mono", monospace; color: #F2C14E; text-transform: uppercase; letter-spacing: .04em; }
.h01-cierre { margin: 0; padding: 8px 10px; border-radius: 12px; background: #1B1E24; border: 1px solid #B9A4FF; font: 600 14px/1.4 Geist, Inter, sans-serif; color: #F4F5F7; }
.h01-cierre b { color: #B9A4FF; }
`;
