/*
 * pro-est-h01 · ¿PLAN O PAUTA? (Gen) — ES1 estrategia como plan y ES2 pauta de acción (maniobra).
 * Fácil, 10 FP. Error del plan: E-ES2 (leer la acción visible como la intención).
 *
 * Ingenio: Cafexport (una trilladora inventada) compite con Altomira por el café de la zona. La
 * gerente dejó seis anuncios y el analista los separa en dos cajones ilustrados: el PLANO enrollado
 * (plan: un curso de acción pensado para cumplirse) y el MEGÁFONO (pauta: una maniobra cuyo fin es
 * mover al competidor). Al acertar se levanta el TELÓN: dos renglones, «lo que se ve» y «lo que se
 * busca». En un plan dicen lo mismo; en una pauta, no (gancho visual: el telón que separa la
 * acción visible de la intención real).
 * Progresión: plan con presupuesto y fecha (obvio) → la maniobra del ejemplo del plan (trilladora
 * para negociar) → la planta de Mintzberg (ampliar para disuadir) → plan por trimestres → pauta
 * sin la palabra «amenaza» (filtrar una noticia) → plan que parece maniobra (empaque nuevo).
 * Respaldo: ejemplos y contraejemplos de un concepto (Tennyson y Cocchiarella, 1986); recuperación
 * con retroalimentación inmediata y específica (Shute, 2008).
 * Fidelidad: Mintzberg (1987): plan = curso de acción consciente, previo a las acciones y con
 * propósito; pauta = una maniobra para ganarle a un oponente o competidor: la estrategia real es
 * la amenaza (la empresa amplía su planta para disuadir al competidor de construir la suya).
 * Palabras: contexto 26, reto 9; retros ≤ 15.
 */
import { useState } from "react";
import { BotonSeguir, CSS_PF, CSS_PH, Clasificador, Escena, Gerente, Img, PAPEL_PF, Portada, Progreso, TONO, useRonda } from "../../comun/hacer.jsx";

export const CAJONES = [
  { id: "plan", nombre: "Plan", sub: "se hace para cumplirlo", img: "plano-enrollado", alto: 52 },
  { id: "pauta", nombre: "Pauta de acción", sub: "maniobra ante el rival", img: "megafono", alto: 52 },
];

export const ITEMS = [
  { id: "a1", va: "plan", corto: "trilladora en 2027", texto: "«Compraremos trilladora propia en 2027: el presupuesto está aprobado y la obra empieza en marzo».",
    ve: "Comprar una trilladora.", busca: "Tener la trilladora en 2027.",
    retro: { pauta: "No busca mover a nadie: tiene presupuesto y fecha para cumplirse." },
    bien: "Plan: un curso de acción pensado antes, para cumplirse tal cual." },
  { id: "a2", va: "pauta", corto: "trilladora para negociar", texto: "«Le diremos a Cafexport que tendremos trilladora propia, para que nos pague mejor la carga».",
    ve: "Anunciar una trilladora.", busca: "Que Cafexport pague mejor.",
    retro: { plan: "La trilladora es la amenaza; el fin real es el precio de Cafexport." },
    bien: "Pauta: la acción visible es una maniobra para mover al competidor." },
  { id: "a3", va: "pauta", corto: "bodega al doble", texto: "«Ampliaremos la bodega al doble, para que la nueva compradora vea que aquí no cabe nadie más».",
    ve: "Ampliar la bodega.", busca: "Que la nueva compradora no llegue.",
    retro: { plan: "Ampliar es el medio; el fin es disuadir a la compradora. Eso es pauta." },
    bien: "Pauta, como la planta de Mintzberg: ampliar para disuadir al competidor." },
  { id: "a4", va: "plan", corto: "40 fincas orgánicas", texto: "«Certificaremos 40 fincas en café orgánico, 10 por trimestre, con un técnico por vereda».",
    ve: "Certificar 40 fincas.", busca: "Tener 40 fincas certificadas.",
    retro: { pauta: "No hay rival al que mover: es una meta con pasos y plazos." },
    bien: "Plan: propósito claro, decidido antes de actuar." },
  { id: "a5", va: "pauta", corto: "filtrar lo de Japón", texto: "«Haremos correr que exportaremos a Japón, así el comprador de siempre no se va con Cafexport».",
    ve: "Correr la voz de Japón.", busca: "Retener al comprador de siempre.",
    retro: { plan: "Lo de Japón es la maniobra; el fin es que el comprador no se vaya." },
    bien: "Pauta: la estrategia real es el efecto sobre el otro, no Japón." },
  { id: "a6", va: "plan", corto: "empaque nuevo", texto: "«En junio cambiamos el empaque para entrar a supermercados; el diseño y la fecha ya están».",
    ve: "Cambiar el empaque.", busca: "Entrar a supermercados en junio.",
    retro: { pauta: "Nadie es el blanco de la maniobra: es un paso para llegar a una meta." },
    bien: "Plan: la acción se hace para cumplirla, no para mover a un rival." },
];

/* El telón: lo que se ve y lo que se busca. En el plan coinciden; en la pauta, no. */
function Telon({ it }) {
  const igual = it.va === "plan";
  return (
    <div className="ph-escena h01-telon of-cae" data-telon={it.va} role="img" aria-label={`Lo que se ve: ${it.ve} Lo que se busca: ${it.busca} ${igual ? "Coinciden: plan." : "No coinciden: pauta."}`}>
      <Img id="teatro-telon" alto={74} style={{ flex: "none" }} />
      <div style={{ display: "grid", gap: 6, minWidth: 0 }} aria-hidden="true">
        <p className="h01-fila"><small>Lo que se ve</small>{it.ve}</p>
        <p className="h01-fila" data-igual={igual ? "1" : "0"}><small>Lo que se busca</small>{it.busca}</p>
        <p className="h01-sello" style={{ color: igual ? TONO.acc : TONO.per }}>{igual ? "= coinciden: plan" : "≠ no coinciden: pauta"}</p>
      </div>
    </div>
  );
}

export default function H01PlanOPauta({ pieza, terminar, onFallo }) {
  const id = pieza?.id ?? "pro-est-h01-plan-o-pauta";
  const [empezado, setEmpezado] = useState(false);
  const ronda = useRonda(ITEMS.length, terminar);
  if (!empezado) {
    return (
      <Portada id={id} css={CSS_PH} onEmpezar={() => setEmpezado(true)}
        escena={<Escena izq={{ id: "plano-enrollado", alto: 80 }} mascota={<Gerente tamano={165} style={{ flex: "none", margin: "0 -4px" }} />} der={{ id: "megafono", alto: 78 }} alto={214} />}
        papel={PAPEL_PF}
        contexto="Cafexport, otra trilladora, compite con Altomira por el café de la zona. La gerente dejó seis anuncios y quiere saber qué busca cada uno."
        reto="¿Cada anuncio es un plan o una pauta de acción?" />
    );
  }
  const it = ITEMS[ronda.paso];
  return (
    <div className="of" data-pieza={id}>
      <style>{CSS_PF + CSS_H01}</style>
      <Progreso total={ITEMS.length} resultados={ronda.resultados} />
      <div className="ph-escena" style={{ display: "flex", alignItems: "flex-end", justifyContent: "center", gap: 8, padding: "16px 8px 0", minHeight: 140 }}>
        <Img id="plano-enrollado" alto={56} style={{ marginBottom: 14 }} />
        <Gerente tamano={120} animo={ronda.resuelto ? "feliz" : "tranquila"} />
        <Img id="megafono" alto={58} style={{ marginBottom: 14 }} />
      </div>
      <Clasificador items={ITEMS} cajones={CAJONES} ronda={ronda} rotulo="Anuncio"
        pregunta="¿Plan o pauta de acción?"
        onFallo={(x) => onFallo?.(x)} />
      {ronda.resuelto && <Telon key={it.id} it={it} />}
      <BotonSeguir ronda={ronda} />
    </div>
  );
}

const CSS_H01 = `
.h01-telon { display: flex; align-items: center; gap: 12px; padding: 12px; }
.h01-fila { margin: 0; padding: 6px 10px; border-radius: 8px; background: #F6EFD9; color: #1c1a16; font: 600 15px/1.3 Geist, Inter, sans-serif; }
.h01-fila small { display: block; font: 600 11px/1.2 "Geist Mono", monospace; letter-spacing: .06em; text-transform: uppercase; color: #6b5f45; }
.h01-fila[data-igual="0"] { background: #FCE9B8; box-shadow: inset 4px 0 0 #F2C14E; }
.h01-sello { margin: 0; font: 700 14px/1.2 Geist, Inter, sans-serif; }
`;
