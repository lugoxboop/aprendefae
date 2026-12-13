/*
 * pro-ea-h01 · ¿A QUÉ ANÁLISIS VA? (Gen) — EA2, con E-EA2. Fácil, 10 FP.
 *
 * Ingenio: la gerente le entregó al analista una caja con ocho datos sueltos que juntó el pasante.
 * Para armar el estado del arte de Altomira, cada dato va al cajón de su análisis (los cinco de la
 * presentación, con sus nombres tal cual). El archivador de la cooperativa se llena: cada cajón
 * guarda la ficha que le cayó, así al final se ve el estado del arte completo y repartido.
 * Gancho visual: el archivador de cinco cajones ilustrados que se llena ficha a ficha y el
 * contador «datos archivados» del estado del arte.
 * Progresión: un término (conceptual) → norma del país → rival → fuerza mundial → publicaciones →
 * el par que más se confunde (contextual vs competitividad: E-EA2) al final.
 * Respaldo: clasificar con ejemplos variados ayuda a formar la categoría (práctica de recuperación,
 * Roediger y Karpicke, 2006; contraste de casos, Schwartz y Bransford, 1998).
 * Fidelidad: los cinco análisis de la presentación (plan T4, EA2; definiciones = paráfrasis de
 * Noether, §8.1). Los datos de Altomira son de juguete; las dos tendencias son de Bitar (2014).
 * Palabras: contexto 27, reto 7; retros ≤ 15.
 */
import { useState } from "react";
import { BotonSeguir, CSS_PF, CSS_PH, Clasificador, Escena, Gerente, Img, PAPEL_PF, Portada, Progreso, cajonesAnalisis, useRonda } from "../../comun/hacer.jsx";

const CAJONES = cajonesAnalisis();

export const ITEMS = [
  { id: "d1", va: "conceptual", corto: "café especial", img: "granos-cafe",
    texto: "Qué se entiende por «café especial» y qué es un microlote.",
    bien: "Conceptual: aclara qué es el tema y sus términos.",
    retro: { contextual: "No habla del país ni de normas: define palabras del tema.", competitividad: "No mira a ningún rival: define qué es café especial.", tendencias: "No es una fuerza larga del mundo: es una definición.", cienciometrico: "No cuenta publicaciones: dice qué significa un término." } },
  { id: "d2", va: "contextual", corto: "normas export.", img: "fajo-formularios",
    texto: "Las nuevas normas del país para exportar café.",
    bien: "Contextual: las normas del país son parte del entorno.",
    retro: { conceptual: "No define un término: describe reglas del entorno.", competitividad: "Las normas aplican a todos; no son un rival.", tendencias: "Es una regla del país, no una fuerza mundial de largo plazo.", cienciometrico: "No mide investigación: son normas del país." } },
  { id: "d3", va: "competitividad", corto: "coop. vecina", img: "camion-cafe",
    texto: "La cooperativa vecina ya vende en tres países con marca propia.",
    bien: "Competitividad: es un rival y lo que ya sabe hacer.",
    retro: { conceptual: "No define nada: describe a un rival.", contextual: "Habla de otra cooperativa que compite, no del entorno general.", tendencias: "Es lo que hace un rival, no una fuerza mundial.", cienciometrico: "No cuenta investigaciones: muestra a un competidor." } },
  { id: "d4", va: "tendencias", corto: "ciudades", img: "edificio-oficinas",
    texto: "Hacia 2030, más del 90 % de América Latina vivirá en ciudades (Bitar, 2014).",
    bien: "Tendencias: un cambio largo que empuja a todos.",
    retro: { conceptual: "No define un término: describe un cambio de largo plazo.", contextual: "Va más allá del país y del sector: es una fuerza larga.", competitividad: "No es un rival: empuja a todos por igual.", cienciometrico: "No mide publicaciones: es un cambio en la población." } },
  { id: "d5", va: "cienciometrico", corto: "artículos roya", img: "carpeta-argollas",
    texto: "Cuántos artículos científicos sobre la roya del café salen cada año.",
    bien: "Cienciométrico: mide cuánto y qué se investiga.",
    retro: { conceptual: "No define la roya: cuenta lo que se publica de ella.", contextual: "No es una norma ni el entorno: es cuánto se investiga.", competitividad: "No mira rivales: cuenta artículos científicos.", tendencias: "Contar publicaciones es el análisis cienciométrico." } },
  { id: "d6", va: "tendencias", corto: "clase media", img: "anden-metro",
    texto: "La clase media del mundo crecerá de 1.845 a 4.884 millones (Kharas, 2010).",
    bien: "Tendencias: un cambio demográfico mundial y largo.",
    retro: { conceptual: "No define un término: describe un cambio mundial.", contextual: "Es del mundo entero, no solo del país o del sector.", competitividad: "No es un rival: cambia el mercado para todos.", cienciometrico: "No mide publicaciones: mide personas." } },
  { id: "d7", va: "contextual", corto: "créditos agro", img: "edificio-banco",
    texto: "Los impuestos y créditos del país para el campo.",
    bien: "Contextual: son condiciones del entorno para todos.",
    retro: { conceptual: "No define un término: describe el entorno.", competitividad: "Los créditos son para todos; no describen a un rival.", tendencias: "Es una condición del país hoy, no una fuerza mundial.", cienciometrico: "No cuenta investigaciones: son impuestos y créditos." } },
  { id: "d8", va: "competitividad", corto: "tostadora rival", img: "tostadora",
    texto: "La planta, la marca y los precios de la tostadora que nos compite.",
    bien: "Competitividad: las capacidades de un rival.",
    retro: { conceptual: "No define un término: describe a un rival.", contextual: "Es una empresa que compite, no el entorno general.", tendencias: "Son capacidades de un rival, no una fuerza mundial.", cienciometrico: "No mide investigación: mide al rival." } },
];

export default function H01QueAnalisis({ pieza, terminar, onFallo }) {
  const id = pieza?.id ?? "pro-ea-h01-que-analisis";
  const [empezado, setEmpezado] = useState(false);
  const ronda = useRonda(ITEMS.length, terminar);
  if (!empezado) {
    return (
      <Portada id={id} css={CSS_PH} onEmpezar={() => setEmpezado(true)}
        escena={<Escena izq={{ id: "caja-paquete", alto: 78 }} mascota={<Gerente tamano={165} style={{ flex: "none", margin: "0 -4px" }} />} der={{ id: "archivador-cajones", alto: 92 }} alto={214} />}
        papel={PAPEL_PF}
        contexto="Altomira arma su estado del arte, el paso 1 del modelo. El pasante juntó ocho datos sueltos en una caja y la gerente te la entrega."
        reto="Lleva cada dato al cajón de su análisis." />
    );
  }
  const archivados = ronda.resultados.length;
  return (
    <div className="of" data-pieza={id}>
      <style>{CSS_PF + CSS_H01}</style>
      <Progreso total={ITEMS.length} resultados={ronda.resultados} />
      <div className="ph-escena h01-escena">
        <Img id="caja-paquete" alto={58} style={{ marginBottom: 12 }} />
        <Gerente tamano={104} animo={ronda.resuelto ? "feliz" : "tranquila"} />
        <div className="h01-archivo">
          <Img id="archivador-cajones" alto={70} />
          <p className="h01-cuenta" aria-live="polite"><b>{archivados}</b> de {ITEMS.length}<br />archivados</p>
        </div>
      </div>
      <Clasificador items={ITEMS} cajones={CAJONES} ronda={ronda} rotulo="Dato" columnas={2}
        pregunta="¿A qué análisis va este dato?"
        onFallo={(x) => onFallo?.(x)} />
      <BotonSeguir ronda={ronda} />
    </div>
  );
}

const CSS_H01 = `
.h01-escena { display: flex; align-items: flex-end; justify-content: center; gap: 8px; padding: 14px 8px 0; min-height: 128px; }
.h01-archivo { display: grid; justify-items: center; gap: 2px; margin-bottom: 8px; }
.h01-cuenta { margin: 0; text-align: center; font: 600 12px/1.15 Geist, Inter, sans-serif; color: #D7DAE0; }
.h01-cuenta b { font: 800 18px/1 "Geist Mono", monospace; color: #4FC9E0; }
.of[data-pieza^="pro-ea-h01"] .ph-cajon:last-child { grid-column: 1 / -1; }
.of[data-pieza^="pro-ea-h01"] .ph-cajon { min-height: 104px; }
`;
