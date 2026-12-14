/*
 * pc-po-h10 · REPASO DEL EVENTO (Gen) — práctica mezclada T2 + T3 (M3). Medio.
 *
 * Ingenio: el informe de cierre del evento tiene ocho casillas por llenar,
 * mezcladas como en Saber Pro: restar polinomios y evaluar (tema 2) con
 * multiplicar, productos notables y dividir (tema 3). Cada casilla dice de qué
 * subtema es (no depende solo del color). El analista escribe; el informe se
 * completa casilla a casilla. m4 vuelve al ingreso del evento (h02) con x = 10.
 * Respaldo: práctica intercalada y espaciada (Rohrer y Taylor, 2007).
 */
import { useState } from "react";
import Formula from "../../../../src/mate/Formula.jsx";
import { CSS_OF, Gato, Ilustrado, Portada, PreguntaNumero, Progreso, Teo } from "./comun/oficina.jsx";
import { BotonSeguir, CSS_EA, PreguntaExpresion, useRonda } from "./comun/presupuesto.jsx";

export const CASILLAS = [
  { id: "m1", tema: "T2 · Restar polinomios", caso: "La cotización A cuesta 3x² − 2x + 1; la B, x² − 5x + 4.", tex: "(3x^2-2x+1)-(x^2-5x+4)", pregunta: "Escribe A − B, ya reducida.", expr: "2x^2+3x-3", teclas: ["x", "²", "+", "−", "⌫"],
    retro: "2x² + 3x − 3: el menos llegó a los tres términos.", tipicos: [{ resp: "2x^2-7x+5", retro: "Solo cambiaste el primero: −(−5x) = +5x y −4." }, { resp: "2x^2+3x+5", retro: "1 − 4 = −3: el 4 también se resta." }] },
  { id: "m2", tema: "T3 · Producto de monomios", caso: "En la hoja de Teo hay que multiplicar:", tex: "2x^3\\cdot(-3x^2)", pregunta: "Escribe el producto.", expr: "-6x^5", teclas: ["x", "^", "−", "⌫"],
    retro: "−6x⁵: 2 · (−3) = −6 y 3 + 2 = 5.", tipicos: [{ resp: "-6x^6", retro: "Los exponentes se suman: 3 + 2 = 5." }, { resp: "6x^5", retro: "Más por menos da menos: −6." }, { resp: "-x^5", retro: "Los coeficientes se multiplican: 2 · (−3) = −6." }] },
  { id: "m3", tema: "T3 · Suma por diferencia", caso: "El marco de la pancarta mide (x − 5) por (x + 5).", tex: "(x-5)(x+5)", pregunta: "Escribe el producto, ya reducido.", expr: "x^2-25", teclas: ["x", "²", "+", "−", "⌫"],
    retro: "x² − 25: los −5x y +5x se cancelan.", tipicos: [{ resp: "x^2+25", retro: "(−5)(5) = −25." }, { resp: "x^2-10x-25", retro: "−5x + 5x = 0: no queda término en x." }] },
  { id: "m4", tema: "T2 · Evaluar", caso: "El ingreso del evento es −5x² + 200x + 6 000 (miles). Teo sube la boleta x = 10.", tex: "-5x^2+200x+6000,\\;x=10", pregunta: "¿Cuánto es el ingreso?", num: "7500",
    retro: "−500 + 2 000 + 6 000 = 7 500 mil pesos.", tipicos: [{ resp: "7950", retro: "x² con x = 10 es 100: −5 · 100 = −500." }, { resp: "8500", retro: "−5x² resta: −5 · 100 = −500, no + 500." }, { resp: "10500", retro: "Primero la potencia: −5 · 10², no (−5 · 10)²." }] },
  { id: "m5", tema: "T3 · Producto de binomios", caso: "El tapete mide (2x + 1) por (x − 3).", tex: "(2x+1)(x-3)", pregunta: "Escribe el producto, ya reducido.", expr: "2x^2-5x-3", teclas: ["x", "²", "+", "−", "⌫"],
    retro: "2x² − 5x − 3: −6x + x = −5x.", tipicos: [{ resp: "2x^2-3", retro: "Faltan las casillas cruzadas: −6x y x." }, { resp: "2x^2-7x-3", retro: "1 · x = +x: −6x + x = −5x." }, { resp: "2x^2-5x+3", retro: "1 · (−3) = −3." }] },
  { id: "m6", tema: "T3 · Cuadrado de un binomio", caso: "El stand cuadrado tiene lado x + 4.", tex: "(x+4)^2", pregunta: "Escribe el área, ya reducida.", expr: "x^2+8x+16", teclas: ["x", "²", "+", "−", "⌫"],
    retro: "x² + 8x + 16: el término del medio es 8x.", tipicos: [{ resp: "x^2+16", retro: "Falta el término del medio: 2 · x · 4 = 8x." }, { resp: "x^2+4x+16", retro: "Son dos rectángulos 4x: 8x." }] },
  { id: "m7", tema: "T3 · Polinomio entre monomio", caso: "El costo total es 12x³ − 8x² y hay 4x asistentes.", tex: "\\dfrac{12x^3-8x^2}{4x}", pregunta: "¿Cuál es el costo promedio?", expr: "3x^2-2x", teclas: ["x", "²", "+", "−", "⌫"],
    retro: "3x² − 2x: los dos términos entre 4x.", tipicos: [{ resp: "3x^2-8x^2", retro: "Solo dividiste el primero: −8x² ÷ 4x = −2x." }, { resp: "3x^3-2x^2", retro: "x³ ÷ x = x²: los exponentes se restan." }] },
  { id: "m8", tema: "T3 · Algoritmo de la división", caso: "(x² + 2x + 5) ÷ (x + 1) da cociente x + 1.", tex: "x^2+2x+5=(x+1)(x+1)+r", pregunta: "¿Cuál es el residuo r?", num: "4",
    retro: "(x + 1)² = x² + 2x + 1; faltan 4.", tipicos: [{ resp: "0", retro: "(x + 1)(x + 1) = x² + 2x + 1, no + 5." }, { resp: "5", retro: "Al multiplicar ya hay + 1: 5 − 1 = 4." }] },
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
  const id = pieza?.id ?? "pc-po-h10-repaso";

  if (!empezado) {
    return (
      <Portada id={id} css={CSS_EA + CSS} onEmpezar={() => setEmpezado(true)}
        escena={
          <div className="of-escena of-escena--piso" data-escena style={{ display: "flex", alignItems: "flex-end", justifyContent: "center", padding: "12px 6px 0", minHeight: 210 }}>
            <Teo tamano={160} style={{ flex: "none" }} />
            <Ilustrado id="tablero-corcho" alto={90} style={{ flex: "none", marginBottom: 22 }} />
            <Gato tamano={120} style={{ flex: "none" }} />
          </div>
        }
        papel="analista de presupuestos de la oficina de cooperación"
        contexto="El evento terminó. El informe de cierre tiene ocho casillas con cuentas de los temas 2 y 3, mezcladas."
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
