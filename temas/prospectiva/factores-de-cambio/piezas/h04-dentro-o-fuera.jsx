/*
 * pro-fc-h04 · ¿DENTRO O FUERA? (Gen) — FC5, con E-FC5. Fácil, 10 FP.
 *
 * Ingenio: con el árbol de Altomira hecho, el taller arma su DOFA. Llegan nueve hallazgos y el
 * analista los lleva a fortaleza o debilidad (DENTRO: salen del árbol) u oportunidad o amenaza
 * (FUERA: salen del entorno). Cierre con el cruce de Godet: cuando llega una amenaza, ¿qué
 * debilidad se enciende? Así la DOFA no queda como cuatro listas sueltas.
 * Gancho visual: el árbol de Altomira (dentro) frente al globo del entorno (fuera), y en el cruce la
 * nube de la amenaza que «enciende» una de las tres debilidades del puente agrietado.
 * Progresión: una de cada cajón clara → el clima (E-FC5: parece debilidad, es amenaza) → el
 * cruce amenaza × debilidad al final.
 * Respaldo: contraste interno/externo con contraejemplos (Tennyson y Cocchiarella, 1986); el cruce
 * final es transferencia de la regla a un caso (Barnett y Ceci, 2002).
 * Fidelidad: plan T5 FC5 (Godet, ficha 5: debilidades y fortalezas internas; oportunidades y
 * amenazas externas; «son las amenazas y las oportunidades lo que dan a esta debilidad o a aquella
 * fuerza toda su importancia»). Sin estrategias FO/DO/FA/DA (plan §8.5). Hallazgos de juguete.
 * Palabras: contexto 26, reto 9; cruce: contexto 14, pregunta 9; retros ≤ 15.
 */
import { useState } from "react";
import { BotonSeguir, CSS_PF, CSS_PH, CSS_PH6, Clasificador, EligeImagen, Escena, Gato, Gerente, Img, PAPEL_PF, Portada, Progreso, barajar, cajonesDofa, useRonda } from "../../comun/hacer.jsx";

const CAJONES = cajonesDofa();

export const ITEMS = [
  { id: "d1", va: "fortaleza", corto: "40 años de altura",
    texto: "Los socios cultivan café de altura desde hace 40 años.",
    bien: "Fortaleza: un saber propio, de las raíces del árbol.",
    retro: { debilidad: "Es algo que Altomira hace bien, no algo que le falla.", oportunidad: "No viene de fuera: es un saber de los socios.", amenaza: "No viene de fuera ni hace daño: es propio y suma." } },
  { id: "d2", va: "debilidad", corto: "secadora dañada",
    texto: "La planta de secado se daña en cada cosecha.",
    bien: "Debilidad: falla algo propio, en el tronco del árbol.",
    retro: { fortaleza: "Algo que se daña no es una fortaleza.", oportunidad: "No viene del entorno: la planta es de Altomira.", amenaza: "Es un problema interno: la planta es propia." } },
  { id: "d3", va: "oportunidad", corto: "compradores de Asia",
    texto: "Compradores de Asia buscan café especial.",
    bien: "Oportunidad: viene del entorno y Altomira puede aprovecharla.",
    retro: { fortaleza: "No es algo de Altomira: está fuera, en el mercado.", debilidad: "No es interno ni falla nada: es un mercado que se abre.", amenaza: "No hace daño: es un mercado que se abre." } },
  { id: "d4", va: "amenaza", corto: "plaga nueva",
    texto: "Llega una plaga nueva a la región.",
    bien: "Amenaza: viene de fuera y puede dañar la cosecha.",
    retro: { fortaleza: "Una plaga no suma: es un daño que viene.", debilidad: "La plaga no es de Altomira: viene del entorno.", oportunidad: "No abre nada: puede dañar la cosecha." } },
  { id: "d5", va: "debilidad", corto: "sin ventas en línea",
    texto: "Altomira no tiene página web ni ventas en línea.",
    bien: "Debilidad: es una carencia propia, dentro de la cooperativa.",
    retro: { fortaleza: "Una carencia no es fortaleza.", oportunidad: "Lo que falta adentro es debilidad, no oportunidad.", amenaza: "Nadie de fuera la causa: es una carencia propia." } },
  { id: "d6", va: "oportunidad", corto: "créditos baratos",
    texto: "El Gobierno abre créditos baratos para el campo.",
    bien: "Oportunidad: viene del entorno y puede aprovecharse.",
    retro: { fortaleza: "No es propio: lo ofrece el Gobierno, desde fuera.", debilidad: "No falla nada adentro: es una ayuda que llega.", amenaza: "No hace daño: es un apoyo que se abre." } },
  { id: "d7", va: "fortaleza", corto: "premio de catación",
    texto: "El café de Altomira ganó un premio de catación.",
    bien: "Fortaleza: la calidad es de Altomira, está dentro.",
    retro: { debilidad: "Un premio no es un problema: es calidad propia.", oportunidad: "El premio ya es de Altomira: está dentro, no fuera.", amenaza: "No viene de fuera ni hace daño." } },
  { id: "d8", va: "debilidad", corto: "cafetales viejos",
    texto: "Pocos socios renovaron sus cafetales con variedades resistentes.",
    bien: "Debilidad: es algo propio que hoy está flojo.",
    retro: { fortaleza: "Que pocos renueven es una carencia, no una fortaleza.", oportunidad: "No viene del entorno: son las fincas de los socios.", amenaza: "No viene de fuera: es una decisión de los socios." } },
  { id: "d9", va: "amenaza", corto: "lluvias irregulares",
    texto: "El clima cambia y las lluvias son irregulares.",
    bien: "Amenaza: el clima no es de Altomira, viene de fuera.",
    retro: { fortaleza: "Las lluvias irregulares no suman: pueden dañar.", debilidad: "El clima no es de Altomira: viene de fuera. Es amenaza.", oportunidad: "No abre nada: puede dañar las cosechas." } },
];

const CRUCE = {
  correcta: "cafetales",
  opciones: [
    { id: "cafetales", texto: "Cafetales viejos", sub: "pocos resistentes", retro: "Sí: la plaga pega en cafetales sin variedades resistentes. Esa pesa más." },
    { id: "secado", texto: "Secadora dañada", sub: "falla cada cosecha", retro: "La plaga ataca la mata, no la planta de secado." },
    { id: "web", texto: "Sin ventas en línea", sub: "no tiene página", retro: "Vender en línea no cambia cuánto daña la plaga." },
  ],
};

export default function H04DentroOFuera({ pieza, terminar, onFallo }) {
  const id = pieza?.id ?? "pro-fc-h04-dentro-o-fuera";
  const [empezado, setEmpezado] = useState(false);
  const ronda = useRonda(ITEMS.length + 1, terminar);
  const [opc, setOpc] = useState(CRUCE.opciones);
  const [encendida, setEncendida] = useState(null);
  if (!empezado) {
    return (
      <Portada id={id} css={CSS_PH} onEmpezar={() => { setOpc(barajar(CRUCE.opciones)); setEmpezado(true); }}
        escena={<Escena izq={{ id: "m:arbol-raices", alto: 104 }} mascota={<Gerente tamano={150} style={{ flex: "none", margin: "0 -4px" }} />} der={{ id: "m:globo", alto: 84 }} alto={206} />}
        papel={PAPEL_PF}
        contexto="Con el árbol de Altomira listo, el taller arma su DOFA. Llegan nueve hallazgos: unos salen del árbol y otros del entorno."
        reto="Lleva cada hallazgo a su lugar en la DOFA." />
    );
  }
  const enCruce = ronda.paso >= ITEMS.length;
  return (
    <div className="of" data-pieza={id}>
      <style>{CSS_PF + CSS_PH6 + CSS_H04}</style>
      <Progreso total={ITEMS.length + 1} resultados={ronda.resultados} />
      <div className="ph-escena h04-escena">
        <figure><Img id="m:arbol-raices" alto={70} /><figcaption>Dentro<br /><small>el árbol</small></figcaption></figure>
        <Gerente tamano={88} animo={ronda.resuelto ? "feliz" : "tranquila"} />
        <figure><Img id="m:globo" alto={58} /><figcaption>Fuera<br /><small>el entorno</small></figcaption></figure>
      </div>
      {!enCruce ? (
        <Clasificador items={ITEMS} cajones={CAJONES} ronda={ronda} rotulo="Hallazgo" columnas={2}
          pregunta="¿Dónde va en la DOFA?" onFallo={(x) => onFallo?.(x)} />
      ) : (
        <div className="h04-cruce of-cae" data-cruce>
          <div className="ph-tarjeta" data-sin-img><div><small>El cruce · amenaza</small>Llega la plaga nueva. La gerente pregunta cuál debilidad pesa más ahora.</div></div>
          <div className="h04-nube" aria-hidden="true"><Img id="m:nube-tormenta" alto={56} /></div>
          <h2 className="of-consigna">¿Qué debilidad se enciende con esa amenaza?</h2>
          <EligeImagen opciones={opc.map((o) => ({ ...o, img: "puente-grietas", alto: 34 }))} correcta={CRUCE.correcta} columnas={3} etiqueta="Debilidades de Altomira"
            onFallo={(x) => onFallo?.({ item: "cruce", eleccion: x })}
            onResuelta={({ ok, eleccion }) => { setEncendida(CRUCE.correcta); ronda.anotar("cruce", ok, eleccion); }} />
          {encendida && <div className="h04-cierre of-cae"><Gato tamano={64} animo="feliz" /><p>La amenaza le da su peso a la debilidad (Godet). Por eso se cruzan.</p></div>}
        </div>
      )}
      <BotonSeguir ronda={ronda} />
    </div>
  );
}

const CSS_H04 = `
.h04-escena { display: flex; align-items: flex-end; justify-content: space-around; gap: 6px; padding: 10px 8px 0; min-height: 118px; }
.h04-escena figure { margin: 0 0 8px; display: grid; justify-items: center; gap: 2px; }
.h04-escena figcaption { text-align: center; font: 800 13px/1.1 Geist, Inter, sans-serif; color: #F2C14E; }
.h04-escena figure:last-child figcaption { color: #4FC9E0; }
.h04-escena small { font: 500 11.5px/1.1 Geist, Inter, sans-serif; color: #B6BBC5; }
.of[data-pieza^="pro-fc-h04"] .ph-cajon { min-height: 112px; }
.h04-cruce { display: grid; gap: 8px; }
.h04-nube { display: flex; justify-content: center; margin: -4px 0 -6px; }
.of[data-pieza^="pro-fc-h04"] .h04-cruce .ph-cajon[data-marca="bien"] { box-shadow: 0 0 18px 4px rgba(245,146,207,.55); }
.h04-cruce .ph-cajon-nombre { font-size: 13px; }
.h04-cruce .ph-cajon-sub { font-size: 11px; }
.h04-cierre { display: flex; gap: 8px; align-items: center; padding: 8px 10px; border-radius: 12px; background: #1B1E24; border: 1px solid #3A3F49; }
.h04-cierre p { margin: 0; font: 600 14px/1.35 Geist, Inter, sans-serif; color: #F4F5F7; }
`;
