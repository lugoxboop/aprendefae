/*
 * pc-ea-h10 · REPASO DEL INFORME DE MISIÓN (Gen) — práctica mezclada T1 + T2 (M3). Medio.
 *
 * Ingenio: el informe de cierre de la misión tiene ocho casillas por llenar,
 * mezcladas como en Saber Pro: signos y fracciones del tema 1, evaluar,
 * restar polinomios, exponentes negativos, leyes y exponentes fraccionarios
 * (A11, que en el camino va justo antes: por eso 4^(1/2) del plan §4 está aquí).
 * Cada casilla dice de qué subtema es (no depende solo del color). El
 * analista escribe; el sello del informe se completa casilla a casilla.
 * Respaldo: práctica intercalada y espaciada (Rohrer y Taylor, 2007).
 */
import { useState } from "react";
import Formula from "../../../../src/mate/Formula.jsx";
import { CSS_OF, Gato, Ilustrado, Portada, PreguntaNumero, Progreso, Teo } from "./comun/oficina.jsx";
import { BotonSeguir, CSS_EA, PreguntaExpresion, useRonda } from "./comun/presupuesto.jsx";

export const CASILLAS = [
  { id: "m1", tema: "T1 · Signos y jerarquía", caso: "Teo anota el ajuste del mes en la libreta:", tex: "-2^2+3", pregunta: "¿Cuánto da el ajuste?", num: "-1",
    retro: "−2² = −4 (el cuadrado es solo del 2); −4 + 3 = −1.", tipicos: [{ resp: "7", retro: "−2² es −(2²) = −4, no (−2)² = 4." }, { resp: "-7", retro: "−4 + 3 sube: queda −1." }] },
  { id: "m2", tema: "T1 · Fracciones", caso: "Becas usa ½ del fondo y Salud usa ⅓.", tex: "\\tfrac12+\\tfrac13", pregunta: "¿Qué fracción del fondo usan juntos?", num: "5/6",
    retro: "3/6 + 2/6 = 5/6.", tipicos: [{ resp: "2/5", retro: "No se suman arriba y abajo: lleva a sextos primero." }, { resp: "2/6", retro: "½ son 3 sextos y ⅓ son 2: suma 3 + 2." }] },
  { id: "m3", tema: "T2 · Evaluar", caso: "La pérdida por cambio de moneda se calcula con 3x² − x.", tex: "3x^2-x,\\;x=-2", pregunta: "¿Cuánto da con x = −2?", num: "14",
    retro: "3·(−2)² − (−2) = 12 + 2 = 14.", tipicos: [{ resp: "10", retro: "−x con x = −2 es −(−2) = +2." }, { resp: "-14", retro: "(−2)² = 4 es positivo: 3·4 = 12." }, { resp: "38", retro: "Primero la potencia: 3·(−2)² = 3·4, no (3·(−2))²." }] },
  { id: "m4", tema: "T2 · Restar polinomios", caso: "La cotización A cuesta 4x; la B cuesta x − 5.", tex: "4x-(x-5)", pregunta: "Escribe A − B, ya reducida.", expr: "3x+5", teclas: ["x", "+", "−", "⌫"],
    retro: "4x − x + 5 = 3x + 5: el menos llegó al −5.", tipicos: [{ resp: "3x-5", retro: "El menos va también al −5: −(−5) = +5." }] },
  { id: "m5", tema: "T2 · Exponente negativo", caso: "El fondo se duplica cada año y hoy vale 1 millón.", tex: "2^{-2}", pregunta: "¿Cuánto valía hace dos años?", num: "1/4",
    retro: "2⁻² = 1/2² = ¼ de millón.", tipicos: [{ resp: "-4", retro: "Hacia atrás se divide: el valor no es negativo." }, { resp: "-1/4", retro: "No hay deuda: es un cuarto de millón." }] },
  { id: "m6", tema: "T2 · Leyes de los exponentes", caso: "En el informe hay que simplificar:", tex: "x^4\\cdot x^2", pregunta: "Escribe la forma corta.", expr: "x^6", teclas: ["x", "^", "²", "⌫"],
    retro: "x⁶: 4 + 2 factores.", tipicos: [{ resp: "x^8", retro: "Se suman los exponentes al multiplicar: 4 + 2." }] },
  { id: "m7", tema: "T2 · Exponentes fraccionarios", caso: "En el informe aparece:", tex: "9^{1/2}", pregunta: "¿Cuánto vale?", num: "3",
    retro: "9^(1/2) = √9 = 3.", tipicos: [{ resp: "9/2", retro: "x^(1/2) no es x/2: es la raíz cuadrada." }, { resp: "81", retro: "El exponente ½ es raíz, no cuadrado." }] },
  { id: "m8", tema: "T2 · Exponentes fraccionarios", caso: "Y la última casilla del informe:", tex: "8^{2/3}", pregunta: "¿Cuánto vale?", num: "4",
    retro: "∛8 = 2 y 2² = 4.", tipicos: [{ resp: "16/3", retro: "No es 8·2/3: primero la raíz cúbica, luego al cuadrado." }, { resp: "64", retro: "El 3 de abajo es raíz cúbica: ∛8 = 2." }] },
];

const CSS = `
.h10-informe { display: grid; grid-template-columns: repeat(8, minmax(0,1fr)); gap: 4px; }
.h10-celda { height: 30px; border-radius: 6px; border: 1.5px solid #3A3F49; display: grid; place-items: center; font: 700 12px/1 "Geist Mono", monospace; color: #B6BBC5; background: #1B1E24; }
.h10-celda[data-ok="1"] { border-color: #4FC2B2; color: #4FC2B2; } .h10-celda[data-ok="0"] { border-color: #F28B6A; color: #F28B6A; }
.h10-celda[data-actual="1"] { border-color: #6F86FF; color: #C9D2FF; }
.h10-tema { justify-self: start; padding: 3px 9px; border-radius: 999px; background: rgba(245,146,207,.14); color: #F7B7DE; font: 600 12px/1.3 Geist, Inter, sans-serif; }
`;

export default function H10Repaso({ pieza, terminar, onFallo }) {
  const [empezado, setEmpezado] = useState(false);
  const ronda = useRonda(CASILLAS.length, terminar);
  const id = pieza?.id ?? "pc-ea-h10-repaso";

  if (!empezado) {
    return (
      <Portada id={id} css={CSS_EA + CSS} onEmpezar={() => setEmpezado(true)}
        escena={
          <div className="of-escena of-escena--piso" data-escena style={{ display: "flex", alignItems: "flex-end", justifyContent: "center", padding: "12px 6px 0", minHeight: 210 }}>
            <Teo tamano={160} style={{ flex: "none" }} />
            <Ilustrado id="carpeta-argollas" alto={90} style={{ flex: "none", marginBottom: 22 }} />
            <Gato tamano={120} style={{ flex: "none" }} />
          </div>
        }
        papel="analista de presupuestos de la oficina de cooperación"
        contexto="La misión terminó. El informe de cierre tiene ocho casillas con cuentas de los temas 1 y 2, mezcladas."
        reto="Llena las ocho casillas del informe de cierre." />
    );
  }

  const c = CASILLAS[ronda.paso];
  const resolver = ({ ok, respuesta }) => ronda.anotar(c.id, ok, respuesta);
  return (
    <div className="of" data-pieza={id}>
      <style>{CSS_OF}{CSS_EA}{CSS}</style>
      <Progreso total={CASILLAS.length} resultados={ronda.resultados} />
      <div className="of-escena" data-escena style={{ display: "grid", gridTemplateColumns: "auto 1fr", alignItems: "end", gap: 6, padding: "8px 10px 10px" }}>
        <Teo tamano={100} animo={ronda.resuelto ? "feliz" : "tranquila"} />
        <div style={{ display: "grid", gap: 6 }}>
          <p className="of-rotulo">Informe de cierre</p>
          <div className="h10-informe" aria-label={`Casilla ${ronda.paso + 1} de 8`}>
            {CASILLAS.map((x, k) => (
              <span key={x.id} className="h10-celda" data-ok={k < ronda.resultados.length ? (ronda.resultados[k] ? "1" : "0") : undefined} data-actual={k === ronda.paso && !ronda.resuelto ? "1" : undefined}>
                {k < ronda.resultados.length ? (ronda.resultados[k] ? "✓" : "✗") : k + 1}
              </span>
            ))}
          </div>
        </div>
      </div>
      <span className="h10-tema">{c.tema}</span>
      <div className="ea-hoja of-cae" key={c.id} style={{ display: "grid", gap: 6 }}>
        <p className="of-texto" style={{ color: "#121418", fontSize: 15.5 }}>{c.caso}</p>
        <div style={{ textAlign: "center", fontSize: 24 }}><Formula tex={c.tex} /></div>
      </div>
      <h2 className="of-consigna">{c.pregunta}</h2>
      {c.num !== undefined ? (
        <PreguntaNumero key={"q" + c.id} pedida={c.num} tipicos={c.tipicos} retroBien={c.retro} etiqueta="Tu respuesta" onResuelta={resolver} onFallo={() => onFallo?.({ item: c.id })} />
      ) : (
        <PreguntaExpresion key={"q" + c.id} pedida={c.expr} tipicos={c.tipicos} retroBien={c.retro} teclas={c.teclas} etiqueta="Tu respuesta" onResuelta={resolver} onFallo={() => onFallo?.({ item: c.id })} />
      )}
      <BotonSeguir ronda={ronda} />
    </div>
  );
}
