/*
 * pro-et-h04 · CALCULA EL PUNTAJE (Gen) — ET3 (E-ET3). Medio, 25 FP.
 *
 * Ingenio: la junta califica cuatro acciones (notas 1–5) en tres criterios. La gerente trae una
 * POLÍTICA, que es un juego de pesos (barras violeta con su % escrito). El analista calcula el
 * puntaje de una acción (promedio ponderado: Σ nota × peso). Al acertar, la calculadora llena el
 * resto y el ranking cae en orden. Luego llega otra política: los pesos cambian, el analista
 * recalcula dos acciones y el ranking SE REORDENA (las sillas jóvenes pasan al primer puesto).
 * Gancho visual: el ranking que se reacomoda al cambiar los pesos de la balanza.
 * Progresión: un puntaje con la política «Apuesta primero» → el mismo con «Caja corta» (mismas notas,
 * otro resultado) → la acción que salta al primer puesto con la nueva política.
 * Respaldo: práctica de recuperación con cálculo (Roediger y Karpicke, 2006); errores típicos con retro
 * propia: promediar sin pesos (E-ET3), usar la política anterior, olvidar que el peso es un % (Shute, 2008).
 * Fidelidad: plan T10 ET3 (cada acción se califica en cada criterio y se promedia con pesos; una
 * política es un juego de pesos; cambiar de política puede cambiar el orden); Godet, ficha 13
 * (MULTIPOL). Matemática: promedio ponderado con pesos en % (base `precalculo/porcentaje`).
 * Revisor: el numérico común (decimales con coma o punto, fracciones); el de Erwin (#849) no hace falta.
 * Palabras: contexto 28, reto 9; preguntas ≤ 12; retros ≤ 15.
 */
import { useState } from "react";
import { BotonSeguir, CSS_PF, Escena, Gato, Gerente, PAPEL_PF, Portada, PreguntaNumero, Progreso, useRonda } from "../../comun/hacer.jsx";
import { ACCIONES, CRITERIOS, CSS_ET, POLITICAS, Pesos, Ranking, TablaNotas, verPuntaje } from "../../comun/estrategias.jsx";

const acc = (id) => ACCIONES.find((a) => a.id === id);
const cuenta = (a, pol) => `${CRITERIOS.map((c) => `${a.notas[c.id]} × ${POLITICAS[pol].pesos[c.id]} %`).join(" + ")} = ${verPuntaje(a, pol)}`;

export const ITEMS = [
  { id: "escuela-apuesta", accion: "escuela", pol: "apuesta", pedida: "22/5", revela: ACCIONES.map((a) => a.id),
    pregunta: "¿Qué puntaje saca la escuela de catación?",
    tipicos: [
      { resp: "4", retro: "Promediaste sin pesos. Multiplica cada nota por su peso." },
      { resp: "12", retro: "Sumaste las notas. Cada nota se multiplica por su peso." },
      { resp: "440", retro: "Los pesos son porcentajes: 60 % es 0,6, no 60." },
    ],
    bien: "4,4: el impacto pesa 60 % y la escuela saca 5 ahí." },
  { id: "escuela-caja", accion: "escuela", pol: "caja", pedida: "39/10", revela: ["escuela"],
    pregunta: "Nueva política. ¿Cuánto saca ahora la escuela?",
    tipicos: [
      { resp: "22/5", retro: "Esos son los pesos viejos. Usa los de «Caja corta»." },
      { resp: "4", retro: "Sin pesos da 4. Multiplica por los pesos nuevos." },
      { resp: "390", retro: "Los pesos son porcentajes: 50 % es 0,5." },
    ],
    bien: "3,9: mismas notas, otros pesos, otro puntaje." },
  { id: "sillas-caja", accion: "sillas", pol: "caja", pedida: "9/2", revela: ACCIONES.map((a) => a.id),
    pregunta: "¿Y cuánto sacan las sillas jóvenes con «Caja corta»?",
    tipicos: [
      { resp: "21/5", retro: "Ese es el puntaje con la política vieja. Cambia los pesos." },
      { resp: "433/100", retro: "Promediaste sin pesos. Multiplica cada nota por su peso." },
      { resp: "13/3", retro: "Promediaste sin pesos. Multiplica cada nota por su peso." },
      { resp: "450", retro: "Los pesos son porcentajes: 30 % es 0,3." },
    ],
    bien: "4,5: con «Caja corta» las sillas pasan al primer puesto." },
];

export default function H04CalculaElPuntaje({ pieza, terminar, onFallo }) {
  const id = pieza?.id ?? "pro-et-h04-calcula-el-puntaje";
  const [empezado, setEmpezado] = useState(false);
  const ronda = useRonda(ITEMS.length, terminar);
  if (!empezado) {
    return (
      <Portada id={id} css={CSS_PF + CSS_ET} onEmpezar={() => setEmpezado(true)}
        escena={<Escena izq={{ id: "m:balanza-brazo", alto: 78 }} mascota={<Gerente tamano={160} style={{ flex: "none", margin: "0 -4px" }} />} der={{ id: "calculadora", alto: 64 }} alto={206} />}
        papel={PAPEL_PF}
        contexto="La junta calificó cuatro acciones de 1 a 5 en tres criterios. Cada política da un peso a cada criterio, y el puntaje sale de ahí."
        reto="Calcula el puntaje de cada acción con sus pesos." />
    );
  }
  const it = ITEMS[ronda.paso];
  const a = acc(it.accion);
  const revelados = ronda.resuelto ? it.revela : ITEMS.slice(0, ronda.paso).filter((x) => x.pol === it.pol).map((x) => x.accion);
  return (
    <div className="of" data-pieza={id}>
      <style>{CSS_PF + CSS_ET + CSS_H04}</style>
      <Progreso total={ITEMS.length} resultados={ronda.resultados} />
      <Pesos pol={it.pol} />
      <TablaNotas resalta={a.id} />
      <h2 className="of-consigna" key={"c-" + it.id}>{it.pregunta}</h2>
      <PreguntaNumero key={it.id} pedida={it.pedida} tipicos={it.tipicos} conFraccion={false} etiqueta={it.pregunta} retroBien={it.bien}
        retroDistinto="Multiplica cada nota por su peso en % y suma."
        onFallo={() => onFallo?.({ item: it.id })} onResuelta={({ ok, respuesta }) => ronda.anotar(it.id, ok, respuesta)} />
      {ronda.resuelto && <p className="h04-cuenta of-cae" data-cuenta>{cuenta(a, it.pol)}</p>}
      <div className="h04-rank">
        <p className="of-rotulo">Orden con «{POLITICAS[it.pol].nombre}»</p>
        <Ranking pol={it.pol} revelados={revelados} clave={ronda.resuelto ? 1 : 0} />
      </div>
      {ronda.resuelto && ronda.ultimo && (
        <div className="h04-cierre of-cae"><Gato tamano={56} animo="feliz" /><p>Cambiar de política cambió el orden: no hay un solo ranking.</p></div>
      )}
      <BotonSeguir ronda={ronda} />
    </div>
  );
}

const CSS_H04 = `
.h04-cuenta { margin: 0; padding: 8px 10px; border-radius: 4px 4px 14px 14px; background: repeating-linear-gradient(#F6F1E7 0 22px, #EDE5D3 22px 23px); color: #1B1E24; border-top: 3px dashed #8A909C;
  font: 700 13.5px/1.4 "Geist Mono", monospace; }
.h04-rank { display: grid; gap: 4px; }
.h04-cierre { display: flex; gap: 8px; align-items: center; padding: 8px 10px; border-radius: 12px; background: #1B1E24; border: 1px solid #B9A4FF; }
.h04-cierre p { margin: 0; font: 600 14px/1.35 Geist, Inter, sans-serif; color: #F4F5F7; }
`;
