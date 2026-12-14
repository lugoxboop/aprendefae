/*
 * pro-es-h03 · ¿CUÁNTOS FUTUROS? (Gen) — EC3 análisis morfológico. Medio, 25 FP.
 *
 * Ingenio: la tabla morfológica de Altomira 2035 (4 componentes × 3 configuraciones) está sobre la
 * mesa. El analista arma caminos tocando una casilla por fila y ve, abajo, el escenario que sale.
 * Luego responde con un número: cuántos caminos caben (81); la gerente agrega «heladas» al clima:
 * cuántos escenarios MÁS aparecen (27, no 1); y al excluir «precio bajo + expansión agresiva», cuántos
 * quedan (96: se van los 12 caminos que pasan por las dos casillas, no uno solo). El contador revela la
 * cuenta escrita (3 × 3 × 3 × 3) cada vez.
 * Gancho visual: la tabla viva; un camino que toca las dos casillas excluidas se raya en rosa y dice
 * «excluido».
 * Progresión: contar el producto → predecir el salto de una casilla nueva → restar una exclusión.
 * Respaldo: manipular antes de calcular (principio de concreción, Fyfe et al., 2014); refutación del
 * error típico de sumar (E-EC3) con retro específica por respuesta (Shute, 2008).
 * Fidelidad: plan T9 EC3 (Godet, ficha 8): un escenario = una configuración por componente; el total
 * es el PRODUCTO; se reduce con exclusiones. La tabla nunca se dibuja como árbol (plan §1).
 * Matemática: producto de opciones (principio multiplicativo). Respuesta abierta (M1) con el teclado
 * numérico común; el revisor por equivalencia de expresiones de Erwin (#849) no hace falta: son enteros.
 * Palabras: contexto 27, reto 8; retros ≤ 15.
 */
import { useState } from "react";
import { BotonSeguir, CSS_PF, Escena, Gato, Gerente, PAPEL_PF, Portada, PreguntaNumero, Progreso, useRonda } from "../../comun/hacer.jsx";
import { CSS_ES, EXCLUSION, MORFO, TablaMorfo, cuenta } from "../../comun/escenarios.jsx";

const CON_HELADAS = MORFO.map((f) => (f.id === "cli" ? { ...f, conf: [...f.conf, "Heladas"] } : f));

export const ITEMS = [
  { id: "total", morfo: MORFO, excl: [], pedida: 81, rotulo: "Paso 1 · la tabla",
    pregunta: "¿Cuántos caminos distintos caben en esta tabla?",
    tipicos: [
      { resp: "12", retro: "Sumaste 3 + 3 + 3 + 3. Cada fila se combina con todas: multiplica." },
      { resp: "4", retro: "Esas son las filas. Cuenta caminos: una casilla por fila." },
      { resp: "3", retro: "Eso es una fila. Cada fila multiplica a las demás." },
    ],
    bien: "81 = 3 × 3 × 3 × 3: cada fila multiplica a las otras.",
    cuenta: "3 × 3 × 3 × 3 = 81" },
  { id: "mas", morfo: CON_HELADAS, excl: [], nueva: ["cli", 3], pedida: 27, rotulo: "Paso 2 · una casilla nueva",
    pregunta: "La gerente agrega «Heladas». ¿Cuántos escenarios más aparecen?",
    tipicos: [
      { resp: "1", retro: "No es uno: «Heladas» se combina con los 27 caminos de las otras filas." },
      { resp: "3", retro: "Mira las otras tres filas: 3 × 3 × 3 caminos llevan a «Heladas»." },
      { resp: "108", retro: "Ese es el total nuevo. Pregunta cuántos MÁS: 108 − 81." },
    ],
    bien: "27 más: cada camino de las otras filas ahora puede terminar en heladas.",
    cuenta: "3 × 3 × 3 × 4 = 108 (81 + 27)" },
  { id: "quedan", morfo: CON_HELADAS, excl: [EXCLUSION], pedida: 96, rotulo: "Paso 3 · una exclusión",
    pregunta: "«Precio bajo + expansión agresiva» no es coherente. ¿Cuántos quedan?",
    tipicos: [
      { resp: "107", retro: "No es un solo camino: son todos los que pasan por las dos casillas." },
      { resp: "106", retro: "Se quitan caminos, no casillas. ¿Cuántos pasan por las dos?" },
      { resp: "12", retro: "Esos 12 son los que se van. ¿Cuántos quedan de 108?" },
    ],
    bien: "96: se van 1 × 1 × 3 × 4 = 12 caminos incoherentes.",
    cuenta: "108 − (1 × 1 × 3 × 4) = 96" },
];

export default function H03CuantosFuturos({ pieza, terminar, onFallo }) {
  const id = pieza?.id ?? "pro-es-h03-cuantos-futuros";
  const [empezado, setEmpezado] = useState(false);
  const ronda = useRonda(ITEMS.length, terminar);
  const [camino, setCamino] = useState({ pre: 0, cre: 2, rel: 1, cli: 0 });
  if (!empezado) {
    return (
      <Portada id={id} css={CSS_PF + CSS_ES} onEmpezar={() => setEmpezado(true)}
        escena={<Escena izq={{ id: "planero-tres", alto: 70 }} mascota={<Gerente tamano={160} style={{ flex: "none", margin: "0 -4px" }} />} der={{ id: "calculadora", alto: 64 }} alto={206} />}
        papel={PAPEL_PF}
        contexto="La tabla morfológica de Altomira tiene 4 componentes con 3 configuraciones cada uno. Cada escenario toma una casilla por fila."
        reto="Cuenta cuántos futuros salen de la tabla." />
    );
  }
  const it = ITEMS[ronda.paso];
  const total = ronda.resuelto ? cuenta(it.morfo, it.excl) : null;
  return (
    <div className="of" data-pieza={id}>
      <style>{CSS_PF + CSS_ES + CSS_H03}</style>
      <Progreso total={ITEMS.length} resultados={ronda.resultados} />
      <p className="of-rotulo">{it.rotulo} · toca una casilla por fila</p>
      <TablaMorfo morfo={it.morfo} camino={camino} onTocar={(f, i) => setCamino((c) => ({ ...c, [f]: i }))} exclusiones={it.excl} nueva={it.nueva} />
      <div className="h03-contador" data-contador aria-live="polite">
        <span><small>Escenarios en la tabla</small><b>{total ?? "?"}</b></span>
        {ronda.resuelto && <em className="of-cae">{it.cuenta}</em>}
      </div>
      <h2 className="of-consigna" key={`c-${it.id}`}>{it.pregunta}</h2>
      <PreguntaNumero key={it.id} pedida={it.pedida} tipicos={it.tipicos} conFraccion={false} etiqueta={it.pregunta} retroBien={it.bien}
        retroDistinto="Cuenta caminos: una casilla por fila, todas las combinaciones."
        onFallo={() => onFallo?.({ item: it.id })} onResuelta={({ ok, respuesta }) => ronda.anotar(it.id, ok, respuesta)} />
      {ronda.resuelto && ronda.ultimo && (
        <div className="h03-cierre of-cae"><Gato tamano={60} animo="feliz" /><p>Las configuraciones se multiplican; las exclusiones quitan caminos enteros.</p></div>
      )}
      <BotonSeguir ronda={ronda} />
    </div>
  );
}

const CSS_H03 = `
.h03-contador { display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 6px 10px; padding: 8px 12px; border-radius: 14px; background: #22262E; border: 2px solid #4FC9E0; }
.h03-contador span { display: grid; }
.h03-contador small { font: 700 11px/1.2 "Geist Mono", monospace; color: #B6BBC5; text-transform: uppercase; letter-spacing: .04em; }
.h03-contador b { font: 800 30px/1 "Geist Mono", monospace; color: #F4F5F7; }
.h03-contador em { font: 700 14px/1.3 "Geist Mono", monospace; font-style: normal; color: #4FC9E0; }
.h03-cierre { display: flex; gap: 8px; align-items: center; padding: 8px 10px; border-radius: 12px; background: #1B1E24; border: 1px solid #3A3F49; }
.h03-cierre p { margin: 0; font: 600 14px/1.35 Geist, Inter, sans-serif; color: #F4F5F7; }
`;
