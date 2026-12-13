/*
 * pro-es-h02 · ¿QUÉ TIPO ES? (Gen) — EC2 (E-EC2). Fácil, 10 FP.
 *
 * Ingenio: la junta de Altomira recibe seis escenarios para 2035 y el analista los ordena en el cono de
 * futuros. Tres cajones de Godet: TENDENCIAL (prolonga lo que ya pasa), CONTRASTADO (exploración
 * extrema, a un borde) y NORMATIVO (parte de un futuro deseado o temido y se construye hacia atrás).
 * Cada tarjeta clasificada aparece en el cono: el tendencial sobre la línea punteada que sale de hoy,
 * los contrastados contra los bordes, los normativos como banderín en 2035 con la flecha que vuelve.
 * Gancho visual: el cono de futuros (posibles ⊃ plausibles ⊃ probables) que se va poblando.
 * Progresión: los obvios primero (sigue igual; desastre extremo; la junta dibuja el que quiere) → las
 * trampas: el tendencial que el pasante llama «el que queremos» (E-EC2) y el normativo que parte de un
 * futuro TEMIDO (normativo no es solo «el deseado»).
 * Respaldo: clasificación con ejemplos y contraejemplos (Tennyson y Cocchiarella, 1986); señalización
 * espacial de Mayer: el lugar en el cono dice el tipo.
 * Fidelidad: plan T9 EC2 y decisión 2. Godet: exploratorios = tendenciales o contrastados (parten del
 * pasado y el presente); normativos = de anticipación, desde imágenes deseables o rechazables, hechos
 * hacia atrás. El cono y su lectura (posibles, plausibles, probables) es paráfrasis de Noether.
 * Palabras: contexto 26, reto 8; retros ≤ 15.
 */
import { useState } from "react";
import { BotonSeguir, CSS_PF, Clasificador, Escena, Gato, Gerente, PAPEL_PF, Portada, Progreso, barajar, useRonda } from "../../comun/hacer.jsx";
import { CSS_ES, Conos } from "../../comun/escenarios.jsx";

export const CAJONES = [
  { id: "tendencial", nombre: "Tendencial", sub: "prolonga lo que ya pasa", img: "m:carretera", alto: 44 },
  { id: "contrastado", nombre: "Contrastado", sub: "explora un extremo", img: "cambiavias", alto: 44 },
  { id: "normativo", nombre: "Normativo", sub: "parte del futuro deseado o temido", img: "mastil-banderas", alto: 44 },
];

export const ITEMS = [
  { id: "igual", va: "tendencial", corto: "Sigue igual", img: "granos-cafe",
    texto: "Si todo sigue como va: café barato, vendido sin marca a la exportadora.",
    bien: "Tendencial: estira hasta 2035 lo que ya está pasando.",
    retro: { contrastado: "No hay nada extremo: es lo de hoy, estirado.", normativo: "Nadie lo eligió como meta: sale de prolongar el presente." } },
  { id: "roya", va: "contrastado", corto: "Roya y sequía", img: "m:nube-tormenta",
    texto: "La roya y una sequía larga llegan juntas y se llevan casi toda la cosecha.",
    bien: "Contrastado: explora a propósito un extremo, al borde del cono.",
    retro: { tendencial: "Hoy no pasa eso: es una ruptura extrema, no una prolongación.", normativo: "No parte de una meta de la junta: explora un extremo." } },
  { id: "meta", va: "normativo", corto: "Marca propia", img: "taza-marca-ambar",
    texto: "La junta describe el café con marca propia que quiere en 2035 y traza el camino hacia atrás.",
    bien: "Normativo: parte del futuro deseado y se construye de 2035 hacia hoy.",
    retro: { tendencial: "No prolonga el presente: parte de lo que la junta quiere.", contrastado: "No explora un extremo: describe una meta y su camino." } },
  { id: "triple", va: "contrastado", corto: "Paga el triple", img: "portacontenedores",
    texto: "Un comprador extranjero decide pagar el triple por todo el café de la región.",
    bien: "Contrastado: una ruptura extrema, aunque sea buena noticia.",
    retro: { tendencial: "Hoy nadie paga el triple: es un salto, no una prolongación.", normativo: "No lo eligió la junta: es un extremo que se explora." } },
  { id: "pasante", va: "tendencial", corto: "Envejece", img: "reloj-arena",
    texto: "El pasante escribe: «Socios cada vez mayores y menos jóvenes, como ahora. Es el que queremos».",
    bien: "Tendencial, aunque el pasante diga que lo quiere: prolonga lo que pasa.",
    retro: { normativo: "Que alguien lo quiera no lo vuelve normativo: estira el presente.", contrastado: "Nada extremo: es la tendencia de hoy, estirada." } },
  { id: "temido", va: "normativo", corto: "Futuro temido", img: "lote-cerca",
    texto: "La junta describe la cooperativa cerrada en 2035 y busca qué camino llevaría ahí, para evitarlo.",
    bien: "Normativo: también se parte de un futuro rechazable, hacia atrás.",
    retro: { contrastado: "No explora un extremo al azar: parte de una imagen temida.", tendencial: "No prolonga hoy: parte de 2035 y busca el camino hacia atrás." } },
];

export default function H02QueTipoEs({ pieza, terminar, onFallo }) {
  const id = pieza?.id ?? "pro-es-h02-que-tipo-es";
  const [empezado, setEmpezado] = useState(false);
  const [orden] = useState(ITEMS); // progresión fija: obvios primero, trampas al final
  const [cajones, setCajones] = useState(CAJONES);
  const ronda = useRonda(ITEMS.length, terminar);
  if (!empezado) {
    return (
      <Portada id={id} css={CSS_PF + CSS_ES} onEmpezar={() => { setCajones(barajar(CAJONES)); setEmpezado(true); }}
        escena={<Escena izq={{ id: "telescopio", alto: 92 }} mascota={<Gerente tamano={160} style={{ flex: "none", margin: "0 -4px" }} />} der={{ id: "mastil-banderas", alto: 84 }} alto={210} />}
        papel={PAPEL_PF}
        contexto="La junta de Altomira tiene seis escenarios para 2035. Unos estiran el presente, otros exploran un extremo y otros parten de una meta."
        reto="Clasifica cada escenario y ubícalo en el cono." />
    );
  }
  const hechos = orden.slice(0, ronda.paso + (ronda.resuelto ? 1 : 0)).map((x) => ({ id: x.id, corto: x.corto, tipo: x.va }));
  return (
    <div className="of" data-pieza={id}>
      <style>{CSS_PF + CSS_ES + CSS_H02}</style>
      <Progreso total={orden.length} resultados={ronda.resultados} />
      <Conos marcas={hechos} />
      <Clasificador items={orden} cajones={cajones} ronda={ronda} onFallo={onFallo} columnas={3} rotulo="Escenario" pregunta="¿Qué tipo de escenario es?" />
      {ronda.resuelto && ronda.ultimo && (
        <div className="h02-cierre of-cae"><Gato tamano={60} animo="feliz" /><p>Tendencial no es «el que queremos»: el que se elige como meta es normativo.</p></div>
      )}
      <BotonSeguir ronda={ronda} />
    </div>
  );
}

const CSS_H02 = `
.of[data-pieza] .ph-cajones .ph-cajon { padding-left: 4px; padding-right: 4px; }
.of[data-pieza] .ph-cajones .ph-cajon-nombre { font-size: 13px; }
.of[data-pieza] .ph-cajones .ph-cajon-sub { font-size: 11px; }
.h02-cierre { display: flex; gap: 8px; align-items: center; padding: 8px 10px; border-radius: 12px; background: #1B1E24; border: 1px solid #3A3F49; }
.h02-cierre p { margin: 0; font: 600 14px/1.35 Geist, Inter, sans-serif; color: #F4F5F7; }
`;
