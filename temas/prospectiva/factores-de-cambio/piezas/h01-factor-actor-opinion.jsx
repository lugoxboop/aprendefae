/*
 * pro-fc-h01 · ¿FACTOR, ACTOR U OPINIÓN? (Gen) — FC1, con E-FC1. Fácil, 10 FP.
 *
 * Ingenio: Altomira abre su taller de factores de cambio en el salón comunal. Los socios sueltan
 * ocho frases y el pasante las anotó todas como «factores». El analista separa: solo pasa al
 * tablero lo que es un FACTOR (algo que puede variar y movería el futuro); lo que es un ACTOR
 * (quién actúa) o una OPINIÓN (qué hacer) va a su propio cajón.
 * Gancho visual: el termómetro de los factores (lo que sube y baja), la credencial del actor y el
 * megáfono de la opinión; el contador «factores en el tablero» crece en el corcho del salón.
 * Progresión: factores obvios (precio, lluvias) → actores con nombre propio → opiniones con «hay
 * que» → al final el más engañoso: «el interés de los jóvenes por el campo» parece un actor
 * («los jóvenes») pero es algo que varía.
 * Respaldo: categorizar con ejemplos y contraejemplos forma el concepto (Tennyson y Cocchiarella,
 * 1986); práctica de recuperación con retro inmediata (Roediger y Karpicke, 2006).
 * Fidelidad: definición del plan T5, FC1 («se nombra como algo que puede variar», no un actor ni
 * una opinión). Frases de Altomira de juguete.
 * Palabras: contexto 27, reto 9; retros ≤ 15.
 */
import { useState } from "react";
import { BotonSeguir, CSS_PF, CSS_PH, CSS_PH6, Clasificador, Escena, Gerente, Img, PAPEL_PF, Portada, Progreso, useRonda } from "../../comun/hacer.jsx";

const CAJONES = [
  { id: "factor", nombre: "Factor de cambio", sub: "algo que puede variar", img: "termometro-pared", alto: 50 },
  { id: "actor", nombre: "Actor", sub: "quién actúa", img: "credencial", alto: 50 },
  { id: "opinion", nombre: "Opinión", sub: "qué hacer, según alguien", img: "megafono", alto: 44 },
];

export const ITEMS = [
  { id: "f1", va: "factor", corto: "precio internacional",
    texto: "«El precio internacional del café».",
    bien: "Factor: sube o baja, y mueve el ingreso de todos los socios.",
    retro: { actor: "El precio no es alguien que actúa: es algo que varía.", opinion: "No dice qué hacer: nombra algo que puede cambiar." } },
  { id: "f2", va: "factor", corto: "lluvias",
    texto: "«El régimen de lluvias en la zona cafetera».",
    bien: "Factor: las lluvias pueden cambiar y mover las cosechas.",
    retro: { actor: "Las lluvias no son una persona ni una entidad: varían.", opinion: "Nadie recomienda nada: es algo que puede cambiar." } },
  { id: "f3", va: "actor", corto: "la Federación",
    texto: "«La Federación Nacional de Cafeteros».",
    bien: "Actor: es quién actúa. Los actores se estudian en el paso 4.",
    retro: { factor: "Es una entidad que actúa, no un fenómeno que varía.", opinion: "No dice qué hacer: nombra a alguien." } },
  { id: "f4", va: "opinion", corto: "exportar más",
    texto: "«Hay que exportar más café».",
    bien: "Opinión: dice qué hacer, no qué puede cambiar.",
    retro: { factor: "«Hay que…» es una propuesta, no algo que varía.", actor: "No nombra a nadie: es lo que alguien cree que conviene." } },
  { id: "f5", va: "factor", corto: "fertilizantes",
    texto: "«El costo de los fertilizantes».",
    bien: "Factor: el costo puede subir o bajar y pesa en cada cosecha.",
    retro: { actor: "Un costo no actúa: cambia.", opinion: "No recomienda nada: nombra algo que puede variar." } },
  { id: "f6", va: "actor", corto: "compradores de Asia",
    texto: "«Los compradores de café especial de Asia».",
    bien: "Actor: son quienes compran y deciden. No son un fenómeno.",
    retro: { factor: "Son personas y empresas que actúan, no algo que varía.", opinion: "No dicen qué hacer: son a quienes se vende." } },
  { id: "f7", va: "opinion", corto: "marca propia",
    texto: "«Deberíamos tener marca propia».",
    bien: "Opinión: «deberíamos» propone una acción, no nombra un cambio.",
    retro: { factor: "Es un deseo de un socio, no algo que varía.", actor: "No nombra a nadie que actúe: propone qué hacer." } },
  { id: "f8", va: "factor", corto: "interés de jóvenes",
    texto: "«El interés de los jóvenes por quedarse en el campo».",
    bien: "Factor: no nombra a los jóvenes, sino su interés, que sube o baja.",
    retro: { actor: "Ojo: no dice «los jóvenes», dice su interés, que varía.", opinion: "No dice qué hacer: nombra algo que puede cambiar." } },
];

export default function H01FactorActorOpinion({ pieza, terminar, onFallo }) {
  const id = pieza?.id ?? "pro-fc-h01-factor-actor-opinion";
  const [empezado, setEmpezado] = useState(false);
  const ronda = useRonda(ITEMS.length, terminar);
  if (!empezado) {
    return (
      <Portada id={id} css={CSS_PH} onEmpezar={() => setEmpezado(true)}
        escena={<Escena izq={{ id: "salon-comunal", alto: 84 }} mascota={<Gerente tamano={160} style={{ flex: "none", margin: "0 -4px" }} />} der={{ id: "tablero-corcho", alto: 70 }} alto={210} />}
        papel={PAPEL_PF}
        contexto="Altomira abre su taller de factores de cambio. Los socios dijeron ocho frases y el pasante las anotó todas como factores."
        reto="Separa: ¿factor de cambio, actor u opinión?" />
    );
  }
  const enTablero = ronda.resultados.length ? ITEMS.slice(0, ronda.resultados.length).filter((x) => x.va === "factor").length : 0;
  return (
    <div className="of" data-pieza={id}>
      <style>{CSS_PF + CSS_PH6 + CSS_H01}</style>
      <Progreso total={ITEMS.length} resultados={ronda.resultados} />
      <div className="ph-escena h01-escena">
        <Img id="salon-comunal" alto={64} style={{ marginBottom: 10 }} />
        <Gerente tamano={100} animo={ronda.resuelto ? "feliz" : "tranquila"} />
        <div className="h01-tablero">
          <Img id="tablero-corcho" alto={56} />
          <p className="h01-cuenta" aria-live="polite"><b>{enTablero}</b> factores<br />en el tablero</p>
        </div>
      </div>
      <Clasificador items={ITEMS} cajones={CAJONES} ronda={ronda} rotulo="Frase" columnas={3}
        pregunta="¿Qué es esta frase?"
        onFallo={(x) => onFallo?.(x)} />
      <BotonSeguir ronda={ronda} />
    </div>
  );
}

const CSS_H01 = `
.h01-escena { display: flex; align-items: flex-end; justify-content: center; gap: 8px; padding: 12px 8px 0; min-height: 120px; }
.h01-tablero { display: grid; justify-items: center; gap: 2px; margin-bottom: 8px; }
.h01-cuenta { margin: 0; text-align: center; font: 600 12px/1.15 Geist, Inter, sans-serif; color: #D7DAE0; }
.h01-cuenta b { font: 800 18px/1 "Geist Mono", monospace; color: #4FC9E0; }
.of[data-pieza^="pro-fc-h01"] .ph-cajon { min-height: 130px; padding: 8px 3px; }
.of[data-pieza^="pro-fc-h01"] .ph-cajon-nombre { font-size: 13.5px; }
.of[data-pieza^="pro-fc-h01"] .ph-cajon-sub { font-size: 11.5px; }
`;
