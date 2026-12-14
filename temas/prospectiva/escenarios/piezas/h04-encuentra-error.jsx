/*
 * pro-es-h04 · ENCUENTRA EL ERROR (Gen) — EC3 (E-EC3). Medio, 25 FP.
 *
 * Ingenio: el pasante mandó tres memos sobre el análisis morfológico. Cada memo tiene UN renglón malo.
 * El analista lo toca; el renglón se marca y la calculadora de caminos escribe la cuenta correcta al
 * lado (gato que comprueba). Al lado del memo, la tabla de la que habla, en pequeño, para no adivinar.
 * Gancho visual: la tira de la calculadora que imprime la cuenta buena debajo del memo.
 * Progresión: sumar en vez de multiplicar (E-EC3, lo más común) → creer que todas las combinaciones
 * son coherentes → el ejemplo REAL de Godet (2.916) con el error fino: agregar una configuración «suma
 * solo 1».
 * Respaldo: encontrar el error en ejemplos resueltos (Große y Renkl, 2007; M2 de la skill);
 * retro específica por renglón (Shute, 2008).
 * Fidelidad: plan T9 EC3 y su qué confunde (sumar; creer que todas son coherentes); Godet, ficha 8:
 * 3⁶ × 4 = 2.916 escenarios en su ejemplo, que se reducen con exclusiones y preferencias.
 * Palabras: contexto 25, reto 7; retros ≤ 15.
 */
import { useState } from "react";
import { BotonSeguir, CSS_PF, Documento, Escena, Gato, Pasante, PAPEL_PF, Portada, Progreso, useRonda } from "../../comun/hacer.jsx";
import { CSS_ES, MORFO, TablaMorfo } from "../../comun/escenarios.jsx";

export const MEMOS = [
  { id: "suma", titulo: "Memo 1 · cuántos escenarios", error: "l3", tabla: true,
    lineas: [
      { id: "l1", texto: "La tabla de Altomira tiene 4 componentes." },
      { id: "l2", texto: "Cada componente tiene 3 configuraciones." },
      { id: "l3", texto: "Escenarios posibles: 3 + 3 + 3 + 3 = 12." },
      { id: "l4", texto: "Después quitaremos los que no sean coherentes." },
    ],
    retros: { l1: "Bien: precio, crecimiento, relevo y clima.", l2: "Bien: cada fila tiene 3 casillas.", l4: "Bien: las exclusiones vienen después del conteo." },
    cuenta: "3 × 3 × 3 × 3 = 81, no 12" },
  { id: "coherentes", titulo: "Memo 2 · qué hacemos con los 81", error: "l2", tabla: true,
    lineas: [
      { id: "l1", texto: "Salen 81 combinaciones: 3 × 3 × 3 × 3." },
      { id: "l2", texto: "Las 81 son coherentes: ninguna se descarta." },
      { id: "l3", texto: "Cada escenario toma una casilla por fila." },
      { id: "l4", texto: "La junta escogerá unos pocos para estudiar." },
    ],
    retros: { l1: "Bien: ese es el producto.", l3: "Bien: así se arma un camino.", l4: "Bien: de 81 no se estudian todos." },
    cuenta: "Precio bajo + expansión agresiva no cabe: 81 − 9 = 72" },
  { id: "godet", titulo: "Memo 3 · el ejemplo del libro de Godet", error: "l4", tabla: false,
    lineas: [
      { id: "l1", texto: "Godet: 6 componentes con 3 configuraciones y 1 con 4." },
      { id: "l2", texto: "3⁶ = 729 combinaciones para los seis primeros." },
      { id: "l3", texto: "729 × 4 = 2.916 escenarios en total." },
      { id: "l4", texto: "Una configuración más en el último suma solo 1 escenario." },
    ],
    retros: { l1: "Bien: así es el sistema de su ejemplo.", l2: "Bien: 3 × 3 × 3 × 3 × 3 × 3 = 729.", l3: "Bien: el producto de Godet." },
    cuenta: "729 × 5 = 3.645: suma 729, no 1" },
];

export default function H04EncuentraError({ pieza, terminar, onFallo }) {
  const id = pieza?.id ?? "pro-es-h04-encuentra-error";
  const [empezado, setEmpezado] = useState(false);
  const ronda = useRonda(MEMOS.length, terminar);
  if (!empezado) {
    return (
      <Portada id={id} css={CSS_PF + CSS_ES} onEmpezar={() => setEmpezado(true)}
        escena={<Escena izq={{ id: "memorando-clip", alto: 62 }} mascota={<Pasante tamano={150} style={{ flex: "none", margin: "0 -2px" }} />} der={{ id: "sumadora", alto: 62 }} alto={200} />}
        papel={PAPEL_PF}
        contexto="El pasante contó los escenarios de la tabla morfológica en tres memos. En cada memo hay un renglón equivocado."
        reto="Toca el renglón equivocado de cada memo." />
    );
  }
  const m = MEMOS[ronda.paso];
  return (
    <div className="of" data-pieza={id}>
      <style>{CSS_PF + CSS_ES + CSS_H04}</style>
      <Progreso total={MEMOS.length} resultados={ronda.resultados} />
      {m.tabla
        ? <TablaMorfo compacta camino={{ pre: 1, cre: 1, rel: 2, cli: 0 }} morfo={MORFO} />
        : <div className="h04-godet"><Pasante tamano={70} /><p>Ejemplo real de Godet: 7 componentes; seis con 3 configuraciones y uno con 4.</p></div>}
      <h2 className="of-consigna">¿Qué renglón está mal?</h2>
      <Documento key={m.id} titulo={m.titulo} autor="Memo del pasante" lineas={m.lineas} error={m.error} retros={m.retros}
        onFallo={(l) => onFallo?.({ item: m.id, eleccion: l })} onHallado={(ok) => ronda.anotar(m.id, ok, m.error)} />
      {ronda.resuelto && (
        <div className="h04-tira of-cae" data-cuenta><Gato tamano={54} animo="feliz" /><p><small>La cuenta buena</small>{m.cuenta}</p></div>
      )}
      {ronda.resuelto && ronda.ultimo && <p className="h04-cierre of-cae">Las configuraciones se multiplican, y no todas las combinaciones son coherentes.</p>}
      <BotonSeguir ronda={ronda} />
    </div>
  );
}

const CSS_H04 = `
.h04-godet { display: flex; align-items: center; gap: 8px; padding: 8px 10px; border-radius: 14px; background: #1B1E24; border: 1px solid #3A3F49; }
.h04-godet p { margin: 0; font: 600 14px/1.35 Geist, Inter, sans-serif; color: #F4F5F7; }
.h04-tira { display: flex; align-items: center; gap: 8px; padding: 8px 10px; border-radius: 4px 4px 14px 14px; background: repeating-linear-gradient(#F6F1E7 0 22px, #EDE5D3 22px 23px); color: #1B1E24; border-top: 3px dashed #8A909C; }
.h04-tira p { margin: 0; font: 700 15px/1.3 "Geist Mono", monospace; }
.h04-tira small { display: block; font: 700 11px/1.2 "Geist Mono", monospace; color: #6A4A00; text-transform: uppercase; }
.h04-cierre { margin: 0; padding: 8px 10px; border-radius: 12px; background: #1B1E24; border: 1px solid #3A3F49; font: 600 14px/1.35 Geist, Inter, sans-serif; color: #F4F5F7; }
`;
