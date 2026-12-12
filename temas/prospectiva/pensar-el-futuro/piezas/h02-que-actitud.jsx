/*
 * pro-pfu-h02 · ¿QUÉ ACTITUD ES? (Gen) — PF3 las cuatro actitudes frente al futuro (Godet, de
 * Ozbekhan). Medio, 25 FP. Error del plan: E-PF3 (preactivo = proactivo) y E-PF4 (reactivo
 * siempre es malo: aquí el bombero no se castiga, solo se nombra).
 *
 * Ingenio: la gerente repasa ocho decisiones que Altomira tomó (o no tomó) en los últimos años y
 * el analista las archiva con la figura de Godet que la describe. Los cuatro cajones son las
 * figuras con su objeto: la arena del avestruz, la manguera del bombero, la caja fuerte del
 * asegurador y el plano del conspirador; cada decisión queda a la vista bajo su figura (gancho
 * visual: el archivador de las cuatro figuras).
 * Progresión: pasivo y reactivo claros → preactivo (riego antes de la sequía) → proactivo (marca
 * nueva) → los pares que más se confunden: reactivo con preactivo (buscar comprador / seguro) y
 * preactivo con proactivo (cambiar la norma, la más difícil).
 * Respaldo: clasificación con ejemplos y contraejemplos (Tennyson y Cocchiarella, 1986); práctica
 * de recuperación (Roediger y Karpicke, 2006); retro por opción.
 * Fidelidad (Godet, 2000, cap. 1): pasivo sufre el cambio; reactivo espera a que se declare el
 * fuego para combatirlo; preactivo se prepara para los cambios previsibles; proactivo actúa para
 * provocar los cambios deseados. Decisiones inventadas, propias de una cooperativa cafetera.
 * Palabras: contexto 25, reto 9; retros ≤ 15.
 */
import { useState } from "react";
import { BotonSeguir, CSS_PF, CSS_PH, Clasificador, Escena, FIGURAS, Gerente, Img, PAPEL_PF, Portada, Progreso, useRonda } from "../../comun/hacer.jsx";

export const CAJONES = ["avestruz", "bombero", "asegurador", "conspirador"].map((k) => ({
  id: k, nombre: FIGURAS[k].nombre, sub: FIGURAS[k].actitud, img: FIGURAS[k].img, alto: 50,
}));

export const ITEMS = [
  { id: "d1", va: "avestruz", corto: "«ya pasará»", anio: "2019", texto: "Llega la roya a la región y la cooperativa no cambia nada: «ya pasará».",
    retro: { bombero: "El bombero actúa cuando ya hay daño. Aquí no actúa nadie.", asegurador: "No se prepara para nada: deja que la roya llegue.", conspirador: "No provoca ningún cambio: lo sufre sin moverse." },
    bien: "Avestruz, pasivo: sufre el cambio sin mirarlo." },
  { id: "d2", va: "bombero", corto: "fungicida de urgencia", anio: "2020", texto: "Cuando la roya ya dañó la cosecha, compra fungicida de urgencia.",
    retro: { avestruz: "Sí actúa, aunque tarde: el avestruz no haría nada.", asegurador: "Actúa después del daño, no antes: no es prepararse.", conspirador: "Apaga un incendio; no provoca un cambio que desee." },
    bien: "Bombero, reactivo: espera a que el fuego se declare para combatirlo." },
  { id: "d3", va: "asegurador", corto: "riego antes de la sequía", anio: "2021", texto: "Se anuncian años secos y deja listo un sistema de riego antes.",
    retro: { avestruz: "Sí mira lo que viene y actúa antes.", bombero: "Actúa antes de la sequía, no cuando ya llegó.", conspirador: "La sequía no la provoca ni la desea: se prepara para ella." },
    bien: "Asegurador, preactivo: se prepara para un cambio previsible." },
  { id: "d4", va: "conspirador", corto: "marca nueva", anio: "2022", texto: "Crea una marca de café especial para abrir un mercado que aún no existe.",
    retro: { avestruz: "Lejos de quedarse quieta, crea algo nuevo.", bombero: "No responde a ningún daño: se adelanta.", asegurador: "No se protege de un cambio: provoca el que desea." },
    bien: "Conspirador, proactivo: actúa para provocar el cambio que desea." },
  { id: "d5", va: "bombero", corto: "buscar otro comprador", anio: "2023", texto: "Tras perder a su comprador más grande, sale a buscar otro.",
    retro: { avestruz: "Sí reacciona: sale a buscar.", asegurador: "Busca después de perderlo; prepararse sería antes.", conspirador: "Repara una pérdida; no crea un cambio deseado." },
    bien: "Bombero, reactivo. Y no es un error: a veces toca apagar el fuego." },
  { id: "d6", va: "asegurador", corto: "seguro de cosecha", anio: "2024", texto: "Contrata un seguro de cosecha antes de la temporada de lluvias.",
    retro: { avestruz: "Mira lo que viene y se protege.", bombero: "Lo contrata antes del daño, no después.", conspirador: "No cambia nada del futuro: se cubre ante él." },
    bien: "Asegurador, preactivo: prevenir sale más barato que reparar." },
  { id: "d7", va: "avestruz", corto: "nadie lo mira", anio: "2025", texto: "El precio lleva tres años bajando y nadie lo pone en la agenda.",
    retro: { bombero: "No hay ni reacción tardía: nadie hace nada.", asegurador: "No se prepara: ni siquiera lo discute.", conspirador: "No provoca nada: mira hacia otro lado." },
    bien: "Avestruz, pasivo: el problema está a la vista y no se mira." },
  { id: "d8", va: "conspirador", corto: "cambiar la norma", anio: "2026", texto: "Se une con otras cooperativas para cambiar la norma de exportación a su favor.",
    retro: { avestruz: "Actúa, y en grande.", bombero: "No apaga un daño: busca un cambio nuevo.", asegurador: "No se prepara para la norma: la cambia. Eso es proactivo." },
    bien: "Conspirador, proactivo: no espera la norma, la cambia a su favor." },
];

export default function H02QueActitud({ pieza, terminar, onFallo }) {
  const id = pieza?.id ?? "pro-pfu-h02-que-actitud";
  const [empezado, setEmpezado] = useState(false);
  const ronda = useRonda(ITEMS.length, terminar);
  if (!empezado) {
    return (
      <Portada id={id} css={CSS_PH + CSS_H02} onEmpezar={() => setEmpezado(true)}
        escena={<Escena izq={{ id: "archivador-cajones", alto: 110 }} mascota={<Gerente tamano={165} style={{ flex: "none", margin: "0 -4px" }} />} der={{ id: "rama-cafeto", alto: 104 }} alto={214} />}
        papel={PAPEL_PF}
        contexto="La gerente repasa ocho decisiones que Altomira tomó en los últimos años. Godet describe cuatro actitudes frente al futuro, cada una con su figura."
        reto="Archiva cada decisión con la figura que la describe." />
    );
  }
  return (
    <div className="of" data-pieza={id}>
      <style>{CSS_PF + CSS_H02}</style>
      <Progreso total={ITEMS.length} resultados={ronda.resultados} />
      <Clasificador items={ITEMS} cajones={CAJONES} ronda={ronda} columnas={2} rotulo="Decisión"
        cabeza={(it) => (
          <div className="ph-escena ph-cafetal h02-escena">
            <Img id="rama-cafeto" alto={92} style={{ marginBottom: 10 }} />
            <Gerente tamano={118} animo={ronda.resuelto ? "feliz" : "tranquila"} />
            <span className="h02-anio" aria-label={`Año ${it.anio}`}>{it.anio}</span>
          </div>
        )}
        pregunta="¿Qué figura de Godet es?"
        onFallo={(x) => onFallo?.(x)} />
      <BotonSeguir ronda={ronda} />
    </div>
  );
}

const CSS_H02 = `
.h02-escena { display: flex; align-items: flex-end; justify-content: center; gap: 10px; padding: 16px 8px 0; min-height: 140px; }
.h02-anio { align-self: center; padding: 6px 10px; border-radius: 10px; border: 2px solid #F2C14E; color: #F2C14E; font: 700 20px/1 "Geist Mono", ui-monospace, monospace; background: #151a26; }
`;
