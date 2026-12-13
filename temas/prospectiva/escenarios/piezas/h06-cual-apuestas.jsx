/*
 * pro-es-h06 · ¿CUÁL APUESTAS? (Gen) — EC6 (E-EC6) con EC5 (E-EC5). Medio, 25 FP. La única A-B-C-D del tema.
 *
 * Ingenio: el plano de h05 vuelve, ahora con un medidor en cada espacio de futuro: la probabilidad que
 * le dieron los expertos con el SMIC (subjetiva, de juguete y dicha así). La junta debe elegir el
 * escenario APUESTA; la tentación es el medidor más alto («Prima sin manos», 40 %). Al acertar, el
 * banderín se clava en «Relevo con prima». Luego la gerente se asusta: «el SMIC le da 15 %: no va a
 * pasar» (E-EC5). Y al final, los expertos dicen que si el precio sube, más jóvenes vuelven: el
 * analista predice qué le pasa a la apuesta y los medidores se mueven (probabilidad condicional, solo en
 * palabras, como pide el plan).
 * Gancho visual: los cuatro medidores sobre el plano que se reacomodan con la condición, y el banderín.
 * Progresión: elegir la apuesta (vencer «la más probable») → qué es y qué no es el SMIC → cómo una
 * hipótesis cambia la probabilidad de otra.
 * Respaldo: conflicto cognitivo con la intuición (Posner et al., 1982); predecir y revelar (Kapur,
 * 2014); retro específica por opción (Shute, 2008).
 * Fidelidad: plan T9 EC5 y EC6 (Godet, ficha 11): probabilidades SUBJETIVAS de expertos, simples y
 * condicionales; el SMIC no dice qué va a pasar. La apuesta = deseable y factible, no la más probable
 * (plan §1: no se pinta como «la ganadora» de las probabilidades). Cifras de juguete que suman 100 %.
 * No repite T3 h05: aquí la apuesta sale del plano de Schwartz y se suma el SMIC condicional.
 * Palabras: contexto 29, reto 6; retros ≤ 15.
 */
import { useState } from "react";
import { BotonSeguir, CSS_PF, Elige, Escena, Gato, Gerente, PAPEL_PF, Portada, Progreso, barajar, useRonda } from "../../comun/hacer.jsx";
import { CSS_ES, CUADRANTES_ES, PlanoEjes } from "../../comun/escenarios.jsx";

export const PROB = { "1-0": 0.4, "0-0": 0.25, "0-1": 0.2, "1-1": 0.15 };
export const PROB_COND = { "1-0": 0.28, "0-0": 0.25, "0-1": 0.2, "1-1": 0.27 };

export const ITEMS = [
  { id: "apuesta", consigna: "¿Cuál es el escenario apuesta de Altomira?", correcta: "1-1",
    opciones: [
      { id: "1-1", texto: CUADRANTES_ES["1-1"].nombre, retro: "Sí: deseable y factible. Se elige para construirlo, aunque hoy tenga 15 %." },
      { id: "1-0", texto: CUADRANTES_ES["1-0"].nombre, retro: "Es el más probable, pero sin relevo la cooperativa se apaga." },
      { id: "0-0", texto: CUADRANTES_ES["0-0"].nombre, retro: "Es un futuro rechazable: se vigila para evitarlo, no se le apuesta." },
      { id: "0-1", texto: CUADRANTES_ES["0-1"].nombre, retro: "Hay relevo, pero el café barato no da para vivir: no es el deseado." },
    ] },
  { id: "smic", caso: "La gerente se asusta: «El SMIC le da 15 % a la apuesta. Entonces no va a pasar».",
    consigna: "¿Qué le respondes a la gerente?", correcta: "sub",
    opciones: [
      { id: "sub", texto: "El SMIC da probabilidades de expertos; no dice qué pasará", retro: "Eso: son juicios de expertos, y la apuesta se construye con acciones." },
      { id: "cambiar", texto: "Tiene razón: apostemos a la de 40 %", retro: "La apuesta no es la más probable: es la deseable y factible." },
      { id: "subir", texto: "Subamos el 15 % para que sea la más probable", retro: "Las cifras salen de los expertos; no se cambian para que gusten." },
    ] },
  { id: "cond", caso: "Los expertos agregan: si el precio sube, es más probable que los jóvenes vuelvan.",
    consigna: "¿Qué le pasa a la probabilidad de «Relevo con prima»?", correcta: "sube",
    opciones: [
      { id: "sube", texto: "Sube: con precio alto, más jóvenes vuelven", retro: "Sí: una hipótesis cambia la probabilidad de otra. 15 % pasa a 27 %." },
      { id: "igual", texto: "No cambia: cada hipótesis va por su lado", retro: "El SMIC pregunta justo eso: si pasa A, ¿cambia B? Aquí sí." },
      { id: "baja", texto: "Baja: más jóvenes significa menos prima", retro: "Al revés: precio alto y jóvenes que vuelven se juntan más." },
    ] },
];

export default function H06CualApuestas({ pieza, terminar, onFallo }) {
  const id = pieza?.id ?? "pro-es-h06-cual-apuestas";
  const [empezado, setEmpezado] = useState(false);
  const ronda = useRonda(ITEMS.length, terminar);
  const [opcs, setOpcs] = useState(ITEMS.map((x) => x.opciones));
  if (!empezado) {
    return (
      <Portada id={id} css={CSS_PF + CSS_ES} onEmpezar={() => { setOpcs(ITEMS.map((x) => barajar(x.opciones))); setEmpezado(true); }}
        escena={<Escena izq={{ id: "telescopio", alto: 92 }} mascota={<Gerente tamano={160} style={{ flex: "none", margin: "0 -4px" }} />} der={{ id: "mastil-banderas", alto: 84 }} alto={210} />}
        papel={PAPEL_PF}
        contexto="Los expertos ya le dieron a cada espacio de futuro su probabilidad con el SMIC. La junta debe elegir uno para construirlo de aquí a 2035."
        reto="Elige el escenario apuesta." />
    );
  }
  const it = ITEMS[ronda.paso];
  const bandera = ronda.paso > 0 || ronda.resuelto ? "1-1" : null;
  const prob = it.id === "cond" && ronda.resuelto ? PROB_COND : PROB;
  return (
    <div className="of" data-pieza={id}>
      <style>{CSS_PF + CSS_ES + CSS_H06}</style>
      <Progreso total={ITEMS.length} resultados={ronda.resultados} />
      <p className="h06-nota">Barras = probabilidad según los expertos (SMIC). Cifras de ejemplo.</p>
      <PlanoEjes x="pre" y="rel" nombres prob={prob} bandera={bandera} />
      {it.caso && <p className="h06-caso of-cae" key={`c-${it.id}`}>{it.caso}</p>}
      <h2 className="of-consigna" key={`q-${it.id}`}>{it.consigna}</h2>
      <Elige key={`e-${it.id}`} opciones={opcs[ronda.paso]} correcta={it.correcta} etiqueta="Opciones"
        onFallo={(x) => onFallo?.({ item: it.id, eleccion: x })} onResuelta={({ ok, eleccion }) => ronda.anotar(it.id, ok, eleccion)} />
      {ronda.resuelto && ronda.ultimo && (
        <div className="h06-cierre of-cae"><Gato tamano={60} animo="feliz" /><p>Se apuesta a lo deseable y factible; el SMIC y el plan vigía dicen cómo va.</p></div>
      )}
      <BotonSeguir ronda={ronda} />
    </div>
  );
}

const CSS_H06 = `
.h06-nota { margin: 0; font: 600 12px/1.3 Geist, Inter, sans-serif; color: #B6BBC5; text-align: center; }
.h06-caso { margin: 0; padding: 8px 10px; border-radius: 12px; background: #F6F1E7; color: #1B1E24; border-left: 4px solid #F2C14E; font: 600 14px/1.35 Geist, Inter, sans-serif; }
.h06-cierre { display: flex; gap: 8px; align-items: center; padding: 8px 10px; border-radius: 12px; background: #1B1E24; border: 1px solid #3A3F49; }
.h06-cierre p { margin: 0; font: 600 14px/1.35 Geist, Inter, sans-serif; color: #F4F5F7; }
`;
