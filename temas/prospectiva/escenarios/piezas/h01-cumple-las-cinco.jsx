/*
 * pro-es-h01 · ¿CUMPLE LAS CINCO? (Gen) — EC1 (E-EC1). Medio, 25 FP.
 *
 * Ingenio: el pasante escribió cuatro borradores de escenario para Altomira 2035. Cada uno viene
 * dibujado como una carretera de hoy a 2035 con sus hitos. El analista los revisa con los sellos de
 * Godet (pertinencia, coherencia, verosimilitud, importancia, transparencia) y uno más: «le falta el
 * camino». Toca el sello de lo que falla; el sello cae sobre el borrador y aparece la versión arreglada.
 * Gancho visual: la carretera del escenario; en el primero está vacía y punteada (solo la imagen final).
 * Progresión: lo más visible (no hay camino, E-EC1) → contradicción interna (coherencia) → lo que no
 * podría pasar (verosimilitud) → lo que no se explica (transparencia, lo más fino).
 * Respaldo: conceptos por contraejemplos (Tennyson y Cocchiarella, 1986), como pide el plan EC1;
 * retro inmediata y específica por opción (Shute, 2008).
 * Fidelidad: plan T9 EC1 (Godet, ficha 1): un escenario es la situación futura MÁS el camino; las
 * hipótesis deben ser pertinentes, coherentes, verosímiles, importantes y transparentes. Cada borrador
 * falla en UNA sola cosa (la redacción evita que fallen dos).
 * Palabras: contexto 28, reto 9; retros ≤ 15.
 */
import { useState } from "react";
import { BotonSeguir, CSS_PF, EligeImagen, Escena, Gato, Gerente, PAPEL_PF, Portada, Progreso, barajar, useRonda } from "../../comun/hacer.jsx";
import { CONDICIONES, CSS_ES, Camino } from "../../comun/escenarios.jsx";

export const ITEMS = [
  { id: "sin-camino", falla: "camino", titulo: "Escenario «Marca propia»", hitos: [],
    final: { texto: "Altomira exporta su café con marca propia.", img: "taza-marca-ambar" },
    arreglo: "2027 abre la planta de secado · 2031 primer contrato directo · 2035 marca propia.",
    retro: {
      camino: "Eso es: hay foto final, pero no cómo se llega desde hoy.",
      pertinencia: "Trata del café de Altomira: es pertinente. Mira la carretera.",
      coherencia: "No hay hipótesis que choquen: falta algo antes.",
      verosimilitud: "Una marca propia podría pasar. ¿Qué hay entre hoy y 2035?",
      importancia: "Cambiaría mucho a la cooperativa. Lo que falta es la vía.",
      transparencia: "No esconde nada: simplemente no hay hitos escritos.",
    } },
  { id: "incoherente", falla: "coherencia", titulo: "Escenario «Ganancia doble»",
    hitos: [{ ano: "2029", texto: "El precio del café cae a la mitad." }, { ano: "2032", texto: "Los socios venden la misma cantidad." }],
    final: { texto: "Los socios ganan el doble que hoy.", img: "m:pila-monedas" },
    arreglo: "2035: los socios ganan menos y buscan la prima por calidad.",
    retro: {
      coherencia: "Sí: mitad de precio y misma cantidad no pueden dar el doble.",
      camino: "Tiene hitos de 2029 y 2032: el camino está. Revisa si encajan.",
      pertinencia: "Precio e ingreso son del problema de Altomira: es pertinente.",
      verosimilitud: "Cada hito solo podría pasar; el lío es juntarlos.",
      importancia: "Precio e ingreso importan mucho. ¿Encajan entre sí?",
      transparencia: "Se ve cada supuesto. El problema es que se contradicen.",
    } },
  { id: "inverosimil", falla: "verosimilitud", titulo: "Escenario «Dueños del mundo»",
    hitos: [{ ano: "2028", texto: "Altomira compra la exportadora más grande del mundo." }, { ano: "2031", texto: "Cierra a sus competidores." }],
    final: { texto: "Altomira fija sola el precio mundial del café.", img: "portacontenedores" },
    arreglo: "2028: Altomira se asocia con otras dos cooperativas para exportar.",
    retro: {
      verosimilitud: "Eso: una cooperativa pequeña no compra la mayor exportadora del mundo.",
      coherencia: "Los hitos encajan entre sí. El problema es que no podrían pasar.",
      camino: "Hay hitos de 2028 y 2031: el camino existe.",
      pertinencia: "Trata del café de Altomira. ¿Podría pasar de verdad?",
      importancia: "Sería enorme, sí. Pero ¿es creíble para una cooperativa?",
      transparencia: "Dice qué pasa en cada año. Lo que falla es si es creíble.",
    } },
  { id: "opaco", falla: "transparencia", titulo: "Escenario «Salto secreto»",
    hitos: [{ ano: "2030", texto: "«Pasa algo que preferimos no explicar»." }, { ano: "2033", texto: "Las ventas se triplican." }],
    final: { texto: "Altomira es la cooperativa más grande de la región.", img: "edificio-oficinas" },
    arreglo: "2030: entra el comprador internacional con prima por café lavado.",
    retro: {
      transparencia: "Sí: el hito clave no se dice. Nadie puede revisar de dónde sale.",
      coherencia: "No se contradice: no se puede saber, porque no se explica.",
      verosimilitud: "Crecer así podría pasar. Lo raro es el hito escondido.",
      camino: "Hay hitos; uno no dice qué pasa. ¿Qué condición es esa?",
      pertinencia: "Trata de Altomira. Lo que falla es el hito de 2030.",
      importancia: "Importa, sí. Pero ¿se ve de dónde sale el salto?",
    } },
];

const OPCIONES = Object.entries(CONDICIONES).map(([id, c]) => ({ id, texto: c.nombre, sub: c.sub, img: c.img, alto: 34 }));

export default function H01CumpleLasCinco({ pieza, terminar, onFallo }) {
  const id = pieza?.id ?? "pro-es-h01-cumple-las-cinco";
  const [empezado, setEmpezado] = useState(false);
  const [opcs, setOpcs] = useState(OPCIONES);
  const ronda = useRonda(ITEMS.length, terminar);
  if (!empezado) {
    return (
      <Portada id={id} css={CSS_PF + CSS_ES} onEmpezar={() => { setOpcs(barajar(OPCIONES)); setEmpezado(true); }}
        escena={<Escena izq={{ id: "sello-goma", alto: 58 }} mascota={<Gerente tamano={160} style={{ flex: "none", margin: "0 -4px" }} />} der={{ id: "portapapeles", alto: 70 }} alto={206} />}
        papel={PAPEL_PF}
        contexto="Un escenario describe Altomira en 2035 y el camino desde hoy. El pasante trae cuatro borradores; cada uno falla en una sola cosa."
        reto="Sella lo que falla en cada borrador." />
    );
  }
  const it = ITEMS[ronda.paso];
  const listo = ronda.resuelto;
  return (
    <div className="of" data-pieza={id}>
      <style>{CSS_PF + CSS_ES + CSS_H01}</style>
      <Progreso total={ITEMS.length} resultados={ronda.resultados} />
      <Camino key={it.id} titulo={it.titulo} hitos={it.hitos} final={it.final}
        sello={listo ? CONDICIONES[it.falla].nombre.replace("Le falta el camino", "falta el camino") : null} arreglo={listo ? it.arreglo : null} />
      <h2 className="of-consigna">¿Qué falla en este borrador?</h2>
      <EligeImagen key={`e-${it.id}`} columnas={2} etiqueta="Sellos de Godet"
        opciones={opcs.map((o) => ({ ...o, retro: it.retro[o.id] }))} correcta={it.falla}
        onFallo={(x) => onFallo?.({ item: it.id, eleccion: x })} onResuelta={({ ok, eleccion }) => ronda.anotar(it.id, ok, eleccion)} />
      {listo && ronda.ultimo && (
        <div className="h01-cierre of-cae"><Gato tamano={60} animo="feliz" /><p>Imagen final más camino, y las cinco condiciones: eso es un escenario.</p></div>
      )}
      <BotonSeguir ronda={ronda} />
    </div>
  );
}

const CSS_H01 = `
.of[data-pieza] .ph-cajon .ph-cajon-nombre { font-size: 13px; }
.h01-cierre { display: flex; gap: 8px; align-items: center; padding: 8px 10px; border-radius: 12px; background: #1B1E24; border: 1px solid #3A3F49; }
.h01-cierre p { margin: 0; font: 600 14px/1.35 Geist, Inter, sans-serif; color: #F4F5F7; }
`;
