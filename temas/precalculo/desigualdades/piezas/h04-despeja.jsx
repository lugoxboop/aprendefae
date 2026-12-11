/*
 * pc-de-h04 · DESPEJA LA DESIGUALDAD (Gen) — D5 desigualdades lineales. Medio, 25 FP.
 *
 * Ingenio: las líneas del presupuesto de la cumbre llegan como desigualdades lineales.
 * El coordinador escribe el conjunto solución (intervalo o desigualdad: el revisor
 * compara CONJUNTOS). Si se equivoca, el gato toma un número que está en su respuesta y
 * no en la buena (o al revés) y lo prueba en la desigualdad ORIGINAL: el error se ve con
 * un contraejemplo, no se cuenta. Al acertar, la recta pinta la franja y el gato prueba
 * un número de adentro.
 * Errores del plan: E-D5 (no voltear: d2 y d5), E-D1 (≤ escrito con paréntesis: d1),
 * los de T6 Q2 al despejar (d4 con fracción).
 * Progresión: sin negativo → con negativo → x en los dos lados → fracción → x en los dos
 * lados y voltear.
 * Respaldo: práctica de recuperación con respuesta abierta (M1; Roediger y Karpicke, 2006);
 * contraejemplo concreto como retro (retro elaborada, Shute, 2008).
 */
import { useState } from "react";
import Formula from "../../../../src/mate/Formula.jsx";
import { BotonSeguir, CSS_DG, CSS_EA, CSS_OF, CSS_PR, Escena, Hoja, Portada, PreguntaConjunto, Progreso, PruebaGato, RectaConjunto, Teo, TresFormas, contraejemplo, leer, useRonda } from "./comun/intervalos.jsx";

export const LINEAS = [
  { id: "d1", titulo: "Taxis del día",
    tex: "3x - 4 \\le 11", des: { izq: "3x-4", op: "≤", der: "11" }, pedida: "(-∞,5]", min: -2, max: 10, rot: [-2, 0, 2, 4, 5, 6, 8, 10], dentro: 2,
    tipicos: [{ resp: "(-∞,5)", retro: "≤ incluye el 5: 3·5 − 4 = 11 sí cabe. Corchete." }, { resp: "[5,∞)", retro: "Se dividió entre 3, positivo: no se voltea." }] },
  { id: "d2", titulo: "Cupos que sobran",
    tex: "7 - 2x > 1", des: { izq: "7-2x", op: ">", der: "1" }, pedida: "(-∞,3)", min: -4, max: 8, rot: [-4, -2, 0, 2, 3, 4, 6, 8], dentro: 0,
    tipicos: [{ resp: "(3,∞)", retro: "−2x > −6: al dividir entre −2 se voltea. x < 3." }, { resp: "(-∞,3]", retro: "Con x = 3 quedan 7 − 6 = 1, y 1 > 1 es falso." }] },
  { id: "d3", titulo: "Dos cotizaciones",
    tex: "5x + 2 < 3x + 10", des: { izq: "5x+2", op: "<", der: "3x+10" }, pedida: "(-∞,4)", min: -2, max: 10, rot: [-2, 0, 2, 4, 6, 8, 10], dentro: 1,
    tipicos: [{ resp: "(-∞,6)", retro: "Resta 3x a los dos lados: 2x < 8, no 2x < 12." }, { resp: "(4,∞)", retro: "Se dividió entre 2, positivo: no se voltea." }] },
  { id: "d4", titulo: "La tercera parte",
    tex: "\\tfrac{x}{3} - 1 \\ge 2", des: { izq: "x/3-1", op: "≥", der: "2" }, pedida: "[9,∞)", min: 0, max: 16, rot: [0, 3, 6, 9, 12, 15], dentro: 12,
    tipicos: [{ resp: "[1,∞)", retro: "Primero suma 1: x/3 ≥ 3. Luego por 3: x ≥ 9." }, { resp: "[3,∞)", retro: "x/3 ≥ 3 todavía no es x: multiplica por 3." }] },
  { id: "d5", titulo: "Gasto contra ahorro",
    tex: "4 - 3x \\ge 2x - 6", des: { izq: "4-3x", op: "≥", der: "2x-6" }, pedida: "(-∞,2]", min: -4, max: 8, rot: [-4, -2, 0, 2, 4, 6, 8], dentro: 0,
    tipicos: [{ resp: "[2,∞)", retro: "−5x ≥ −10: dividir entre −5 voltea. x ≤ 2." }, { resp: "(-∞,-2]", retro: "−10 ÷ (−5) = 2, positivo." }] },
];

const CSS = `
.h04-linea { font-size: 26px; text-align: center; padding: 8px 0 4px; }
.h04-que { margin: 0; font-size: 14.5px; line-height: 1.4; color: #2a2f38; }
`;

export default function H04Despeja({ pieza, terminar, onFallo }) {
  const id = pieza?.id ?? "pc-de-h04-despeja";
  const [empezado, setEmpezado] = useState(false);
  const ronda = useRonda(LINEAS.length, terminar);
  const l = LINEAS[ronda.paso];
  const [prueba, setPrueba] = useState(null);

  if (!empezado) {
    return (
      <Portada id={id} css={CSS_EA + CSS_PR + CSS_DG + CSS} onEmpezar={() => setEmpezado(true)}
        escena={<Escena izq={{ id: "bolsa-dinero", alto: 84 }} mascota={<Teo tamano={160} style={{ flex: "none", margin: "0 -4px" }} />} der={{ id: "calculadora", alto: 76 }} alto={214} />}
        papel="coordinador de logística de la delegación"
        contexto="Las líneas del presupuesto de la cumbre llegan como desigualdades. Se despejan como una ecuación, con una regla extra: por un negativo, se voltea."
        reto="Escribe todos los valores de x que cumplen." />
    );
  }

  function intento(partes) {
    if (!partes) return;
    const c = contraejemplo(partes, leer(l.pedida).partes);
    setPrueba(c ? { x: c.x, nota: c.enTuya ? "está en tu respuesta" : "no está en tu respuesta" } : null);
  }
  function seguir() { setPrueba(null); ronda.seguir(); }

  return (
    <div className="of" data-pieza={id}>
      <style>{CSS_OF}{CSS_EA}{CSS_PR}{CSS_DG}{CSS}</style>
      <Progreso total={LINEAS.length} resultados={ronda.resultados} />
      <Escena mascota={<Teo tamano={100} animo={ronda.resuelto ? "feliz" : "tranquila"} style={{ flex: "none" }} />} der={{ id: "bolsa-dinero", alto: 62, abajo: 24 }} alto={120} style={{ justifyContent: "flex-start" }}>
        <div style={{ paddingBottom: 30, flex: 1 }}><p className="of-rotulo">Línea {ronda.paso + 1} · {l.titulo}</p><p className="of-texto" style={{ fontSize: 14.5, marginTop: 4 }}>Presupuesto en miles (cifras inventadas).</p></div>
      </Escena>
      <Hoja rotulo="Presupuesto de la cumbre" key={l.id}>
        <p className="h04-que">Teo ya la planteó en x; falta despejarla.</p>
        <div className="h04-linea"><Formula tex={l.tex} /></div>
      </Hoja>
      {ronda.resuelto && (
        <div className="dg-pizarra of-cae" data-escena>
          <RectaConjunto min={l.min} max={l.max} rotulos={l.rot} partes={leer(l.pedida).partes} />
          <TresFormas partes={leer(l.pedida).partes} />
        </div>
      )}
      {prueba !== null && <PruebaGato key={`${l.id}-${prueba.x}`} des={l.des} k={prueba.x} nota={prueba.nota} />}
      {!ronda.resuelto && <h2 className="of-consigna">¿Qué valores de x cumplen?</h2>}
      {!ronda.resuelto && (
        <PreguntaConjunto key={"q" + l.id} pedida={l.pedida} tipicos={l.tipicos} etiqueta="El conjunto solución" onIntento={intento}
          retroBien="Ese es el conjunto: todos los x de la franja cumplen."
          onResuelta={({ ok, respuesta }) => { setPrueba({ x: l.dentro, nota: "está en la franja" }); ronda.anotar(l.id, ok, respuesta); }} onFallo={() => onFallo?.({ item: l.id })} />
      )}
      <BotonSeguir ronda={{ ...ronda, seguir }} />
    </div>
  );
}
