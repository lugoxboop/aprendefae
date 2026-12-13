/*
 * pro-fc-h08 · REPASO MEZCLADO T3–T5 (Gen). Medio, 25 FP. La única con A-B-C-D (1 de 8).
 *
 * Ingenio: antes de entregar el listado de factores al paso 3, el comité de Altomira hace seis
 * preguntas cruzadas. Cada acierto mete una hoja del listado en la carpeta del taller.
 * Mezcla: T5 (actor, punto crítico, árbol, IGO), T4 (imponderable) y T3 (qué paso sigue).
 * Gancho visual: la carpeta del taller que se llena hoja por hoja junto a la mesa del comité.
 * Respaldo: práctica intercalada y espaciada de temas anteriores (Rohrer, 2012; Cepeda y otros, 2006).
 * Fidelidad: planes T3, T4 y T5 de Noether. FC2 (punto crítico = problema presente) entra aquí
 * porque el plan no le da Hacer propio.
 * Palabras: contexto 28, preguntas ≤ 9; retros ≤ 15.
 */
import { useState } from "react";
import { BotonSeguir, CSS_PF, CSS_PH, EligeImagen, Escena, Gerente, Img, PAPEL_PF, Portada, Progreso, barajar, paso, useRonda } from "../../comun/hacer.jsx";

const pso = (k, retro) => ({ id: k, texto: paso(k).nombre, img: paso(k).img, alto: 40, retro });

export const ITEMS = [
  { id: "r1", tema: "T5", correcta: "actor", columnas: 3,
    situacion: "El pasante anotó «La Federación de Cafeteros» como factor de cambio.", pregunta: "¿Qué es en realidad?",
    opciones: [
      { id: "actor", texto: "Un actor", img: "credencial", alto: 40, retro: "Sí: es quién actúa. Los actores van en el paso 4." },
      { id: "factor", texto: "Un factor", img: "termometro-pared", alto: 40, retro: "No varía: es una entidad que actúa." },
      { id: "opinion", texto: "Una opinión", img: "megafono", alto: 40, retro: "No dice qué hacer: nombra a alguien." },
    ] },
  { id: "r2", tema: "T5", correcta: "critico", columnas: 3,
    situacion: "Hoy la planta de secado se daña en cada cosecha.", pregunta: "¿Qué es para el taller?",
    opciones: [
      { id: "critico", texto: "Punto crítico", img: "puente-grietas", alto: 40, retro: "Sí: es un problema presente que frena a Altomira." },
      { id: "amenaza", texto: "Amenaza futura", img: "m:nube-tormenta", alto: 40, retro: "Ya pasa hoy y es interno: no es una amenaza futura." },
      { id: "anhelado", texto: "Cambio anhelado", img: "letrero-meta", alto: 40, retro: "Nadie lo quiere lograr: es un problema de hoy." },
    ] },
  { id: "r3", tema: "T4", correcta: "imponderable", columnas: 3,
    situacion: "Un decreto sorpresa prohíbe exportar café durante un mes.", pregunta: "¿Qué es para el estado del arte?",
    opciones: [
      { id: "imponderable", texto: "Imponderable", img: "piedra", alto: 40, retro: "Sí: improbable, de golpe y de enorme impacto." },
      { id: "tendencia", texto: "Tendencia", img: "m:globo", alto: 40, retro: "No es un cambio sostenido: llega de golpe." },
      { id: "moda", texto: "Moda pasajera", img: "boya", alto: 40, retro: "No es una moda: cambia el rumbo de golpe." },
    ] },
  { id: "r4", tema: "T5", correcta: "raices", columnas: 3,
    situacion: "Los socios saben catar y clasificar el café por taza.", pregunta: "¿Dónde va en el árbol?",
    opciones: [
      { id: "raices", texto: "Raíces", img: "m:arbol-raices", alto: 40, retro: "Sí: es un saber-hacer, una competencia." },
      { id: "tronco", texto: "Tronco", img: "tostadora", alto: 40, retro: "No es capacidad de producción: es un saber." },
      { id: "ramas", texto: "Ramas", img: "rama-cafeto", alto: 40, retro: "No es un producto que se vende: es un saber." },
    ] },
  { id: "r5", tema: "T3", correcta: "variables", columnas: 3,
    situacion: "El listado de factores ya está limpio y en familias.", pregunta: "¿A qué paso entra?",
    opciones: [
      pso("variables", "Sí: en el paso 3 se buscan los factores que mandan."),
      pso("escenarios", "Escenarios es el paso 5: antes faltan variables y actores."),
      pso("estrategias", "Estrategias es el último paso, no el siguiente."),
    ] },
  { id: "r6", tema: "T5", correcta: "vigilar", columnas: 1,
    situacion: "Las lluvias irregulares pesan mucho, pero Altomira no controla el clima.", pregunta: "¿Qué hace el IGO con ese factor?",
    opciones: [
      { id: "vigilar", texto: "Lo marca como reto: vigilar y buscar aliados", img: "binoculares", alto: 36, retro: "Sí: importante y poco gobernable es un reto." },
      { id: "quitar", texto: "Lo quita: no depende de Altomira", img: "caneca", alto: 36, retro: "No se descarta lo importante solo porque no se controle." },
      { id: "ya", texto: "Lo marca como éxito: actuar ya", img: "letrero-meta", alto: 36, retro: "Éxito pide alta gobernabilidad, y el clima no se controla." },
    ] },
];

export default function H08Repaso({ pieza, terminar, onFallo }) {
  const id = pieza?.id ?? "pro-fc-h08-repaso";
  const [empezado, setEmpezado] = useState(false);
  const ronda = useRonda(ITEMS.length, terminar);
  const [orden, setOrden] = useState(() => ITEMS.map((x) => barajar(x.opciones)));
  const it = ITEMS[ronda.paso];
  if (!empezado) {
    return (
      <Portada id={id} css={CSS_PH} onEmpezar={() => { setOrden(ITEMS.map((x) => barajar(x.opciones))); setEmpezado(true); }}
        escena={<Escena izq={{ id: "carpeta-argollas", alto: 70 }} mascota={<Gerente tamano={160} style={{ flex: "none", margin: "0 -4px" }} />} der={{ id: "mesa-redonda", alto: 74 }} alto={210} />}
        papel={PAPEL_PF}
        contexto="Antes de entregar el listado de factores al paso 3, el comité de Altomira te hace seis preguntas sobre el taller, el estado del arte y el modelo."
        reto="Responde las seis preguntas del comité." />
    );
  }
  const temaN = { T3: "El modelo", T4: "Estado del arte", T5: "Factores de cambio" }[it.tema];
  const hojas = ronda.resultados.filter(Boolean).length;
  return (
    <div className="of" data-pieza={id}>
      <style>{CSS_PF + CSS_H08}</style>
      <Progreso total={ITEMS.length} resultados={ronda.resultados} />
      <div className="ph-escena h08-comite">
        <div className="h08-carpeta" aria-label={`Hojas del listado en la carpeta: ${hojas} de ${ITEMS.length}`}>
          <Img id="carpeta-argollas" alto={64} />
          <span className="h08-hojas" aria-hidden="true">{ITEMS.map((x, k) => <i key={x.id} data-on={k < hojas ? "1" : undefined} />)}</span>
        </div>
        <Gerente tamano={92} animo={ronda.resuelto ? "feliz" : "tranquila"} />
        <p className="of-rotulo" style={{ alignSelf: "center" }}>Pregunta {ronda.paso + 1} de {ITEMS.length}<br />{temaN}</p>
      </div>
      <p className="of-caso" key={"s" + it.id}>{it.situacion}</p>
      <h2 className="of-consigna">{it.pregunta}</h2>
      <EligeImagen key={it.id} opciones={orden[ronda.paso]} correcta={it.correcta} columnas={it.columnas} etiqueta="Respuestas"
        onFallo={(x) => onFallo?.({ item: it.id, eleccion: x })}
        onResuelta={({ ok, eleccion }) => ronda.anotar(it.id, ok, eleccion)} />
      <BotonSeguir ronda={ronda} />
    </div>
  );
}

const CSS_H08 = `
.h08-comite { display: flex; align-items: flex-end; justify-content: center; gap: 10px; padding: 12px 8px 0; min-height: 112px; }
.h08-carpeta { display: grid; justify-items: center; gap: 4px; margin-bottom: 8px; }
.h08-hojas { display: flex; gap: 3px; }
.h08-hojas i { width: 9px; height: 12px; border-radius: 2px; border: 1.5px dashed #6b7282; }
.h08-hojas i[data-on] { border-style: solid; border-color: #F6EFD9; background: #F6EFD9; animation: ph-entra 360ms cubic-bezier(.3,1.4,.5,1) both; }
.of[data-pieza^="pro-fc-h08"] .ph-cajones[style*="repeat(3"] .ph-cajon { padding: 8px 2px; }
.of[data-pieza^="pro-fc-h08"] .ph-cajones[style*="repeat(3"] .ph-cajon-nombre { font-size: 12.5px; letter-spacing: -.01em; }
.of[data-pieza^="pro-fc-h08"] .ph-cajones[style*="repeat(1"] .ph-cajon { grid-template-columns: auto 1fr; grid-template-rows: auto; justify-items: start; align-items: center; text-align: left; gap: 10px; padding: 8px 10px; }
`;
