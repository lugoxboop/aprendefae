/*
 * pro-de-h01 · ¿DELPHI O NO? (Gen) — DE1, con E-DE1 y E-DE2. Fácil, 10 FP.
 *
 * Ingenio: antes de diseñar su propio Delphi, la gerente de Altomira trae cinco consultas que
 * hicieron otros. El analista decide si cada una es un Delphi. La tarjeta NO muestra la escena:
 * el panel queda con signos de pregunta y, al responder, REVELA cómo fue la consulta (cuestionarios
 * que van y vuelven entre cubículos, una sala donde uno habla primero, una encuesta de una sola vez,
 * dos rondas sin síntesis). Cada respuesta cae como ficha en su cajón.
 * Gancho visual: el panel de cubículos con los sobres que viajan (solo existe en T8).
 * Progresión: un Delphi completo → la reunión (E-DE1) → la encuesta única (E-DE2) → el Delphi real
 * de Acero → la trampa fina: dos rondas pero sin síntesis.
 * Respaldo: clasificar con ejemplos y contraejemplos (variación contrastada; Marton, 2015) y
 * retroalimentación inmediata y específica (Hattie y Timperley, 2007).
 * Fidelidad: plan T8 DE1 y §1 (anónimo, a distancia, rondas, la 2.ª ronda muestra la síntesis;
 * eliminación de líderes, Godet). Acero (2015): 48 expertos, junio y septiembre de 2014, correo
 * electrónico. Las otras consultas son inventadas y se dicen como ejemplos.
 * Palabras: contexto 25, reto 8; tarjetas ≤ 22; retros ≤ 15.
 */
import { useState } from "react";
import { BotonSeguir, CSS_PF, Clasificador, Escena, Gerente, PAPEL_PF, Portada, Progreso, useRonda } from "../../comun/hacer.jsx";
import { CSS_DE, Panel, ROTULOS_ACERO } from "../../comun/delphi.jsx";

export const CAJONES = [
  { id: "delphi", nombre: "Es Delphi", sub: "rondas, anónimo, a distancia", img: "sobre-carta" },
  { id: "no", nombre: "No es Delphi", sub: "le falta algo clave", img: "mesa-conferencias" },
];

export const ITEMS = [
  { id: "c1-gremio", va: "delphi", corto: "gremio", escena: "idavuelta", pie: "Cuestionario por correo · cada uno en su cubículo",
    texto: "Un gremio cafetero envía un cuestionario a 30 expertos que no se conocen. Luego les reenvía la síntesis y responden otra vez.",
    bien: "Es Delphi: anónimo, a distancia y con segunda ronda que muestra la síntesis.",
    retro: { no: "Tiene todo: expertos aislados, cuestionario y una segunda ronda con la síntesis." } },
  { id: "c2-sala", va: "no", corto: "sala", escena: "sala", pie: "Cara a cara: el que habla primero arrastra a los demás",
    texto: "Una alcaldía reúne a 8 expertos en una sala, y el secretario de Agricultura opina primero.",
    bien: "No: es una reunión. El que habla primero arrastra a los demás.",
    retro: { delphi: "Se ven cara a cara y el secretario pesa más. El Delphi los aísla." } },
  { id: "c3-encuesta", va: "no", corto: "encuesta", escena: "encuesta", pie: "Una sola vez: no hay segunda ronda",
    texto: "Una tostadora pregunta una sola vez a 500 clientes qué precio pagarían por el café en 2035.",
    bien: "No: es una encuesta única, sin rondas y sin expertos.",
    retro: { delphi: "Una sola vez y a clientes: no hay rondas ni expertos que converjan." } },
  { id: "c4-acero", va: "delphi", corto: "Acero", escena: "idavuelta", rotulos: true, pie: "Junio y septiembre de 2014 · por correo electrónico",
    texto: "Acero (2015) consultó a 48 expertos por correo electrónico, en junio y en septiembre de 2014, sin que se vieran.",
    bien: "Es Delphi: dos circulaciones a distancia, con expertos que no se ven.",
    retro: { no: "Dos circulaciones, a distancia y sin verse: es el Delphi real del curso." } },
  { id: "c5-sin-sintesis", va: "no", corto: "sin síntesis", escena: "idavuelta", pie: "2.ª ronda sin síntesis: cada uno responde solo otra vez",
    texto: "Una universidad manda dos cuestionarios a 20 expertos, pero en el segundo nadie ve lo que respondió el grupo.",
    bien: "No: sin ver la síntesis del grupo, nadie puede reconsiderar.",
    retro: { delphi: "Falta lo clave: en la 2.ª ronda cada experto ve la síntesis." } },
];

export default function H01DelphiONo({ pieza, terminar, onFallo }) {
  const id = pieza?.id ?? "pro-de-h01-delphi-o-no";
  const [empezado, setEmpezado] = useState(false);
  const ronda = useRonda(ITEMS.length, terminar);
  if (!empezado) {
    return (
      <Portada id={id} css={CSS_DE} onEmpezar={() => setEmpezado(true)}
        escena={<Escena izq={{ id: "sobre-carta", alto: 58 }} mascota={<Gerente tamano={160} style={{ flex: "none", margin: "0 -4px" }} />} der={{ id: "mesa-conferencias", alto: 70 }} alto={206} />}
        papel={PAPEL_PF}
        contexto="Altomira quiere consultar a expertos sobre su café en 2035. Antes de diseñar su Delphi, la gerente te trae cinco consultas que hicieron otros."
        reto="Clasifica cada consulta: ¿es un Delphi o no?" />
    );
  }
  const it = ITEMS[ronda.paso];
  return (
    <div className="of" data-pieza={id}>
      <style>{CSS_PF + CSS_DE}</style>
      <Progreso total={ITEMS.length} resultados={ronda.resultados} />
      <Clasificador items={ITEMS} cajones={CAJONES} ronda={ronda} columnas={2} rotulo="Consulta"
        pregunta="¿Esta consulta es un Delphi?" onFallo={(x) => onFallo?.(x)} />
      <Panel key={it.id} viaje={ronda.resuelto ? it.escena : "espera"} rotulos={it.rotulos ? ROTULOS_ACERO : null}
        rotulo={ronda.resuelto ? "Así fue la consulta" : "¿Cómo fue la consulta?"} pie={ronda.resuelto ? it.pie : "Responde y mira cómo se hizo."} clave={ronda.paso} />
      <BotonSeguir ronda={ronda} />
    </div>
  );
}
