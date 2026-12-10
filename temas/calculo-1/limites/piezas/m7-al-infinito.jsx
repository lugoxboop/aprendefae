import { useState } from "react";
import { Aprender, T, F, E, S, P, K, Opciones, Deslizador, Respuesta, PasoAPaso, Ficha } from "../../comun/base.jsx";
import { Plano } from "../../comun/graficos.jsx";

/* M7 · Límites al infinito: x crece sin cota y f(x) se pega a un nivel L (asíntota horizontal). Se puede cruzar. */

const f = (x) => (2 * x * x + x) / (x * x + 1);
const RS = [5, 10, 50, 200];

function P1({ listo }) {
  const [k, setK] = useState(0);
  const mover = (i) => { setK(i); if (i >= 2) listo(); };
  const R = RS[k];
  return (
    <>
      <T>La función de ejemplo <F t={`${S("f")}(${E("x")}) = \\dfrac{2${E("x")}^2 + ${E("x")}}{${E("x")}^2 + 1}`} />. Aleja la cámara.</T>
      <div className="c1-pizarra">
        <Plano x={[-R, R]} y={[-1, 3.5]} marcas={R / 5} marcasY={1} alto={200} rectas={[{ m: 0, b: 2, color: "k", guion: true }]}
          curvas={[{ f, color: "s" }]} puntos={k === 0 ? [{ id: "c", x: 2, y: 2, color: "p", etiqueta: "la cruza en x = 2", dx: -40, dy: 22 }] : []} />
        <p className="c1-estado" style={{ color: "var(--t-cte)" }}>Nivel punteado: y = 2</p>
      </div>
      <Deslizador etiqueta="Ventana: de −R a R" valor={k} min={0} max={3} onCambio={mover} color="var(--t-lin)" formato={(i) => `R = ${RS[i]}`} />
      <T dos>{k >= 2 ? "De lejos, la curva se pega a y = 2. Eso es lím f(x) = 2 cuando x → ±∞." : "Aleja más."}</T>
    </>
  );
}

function P2({ listo, onFallo }) {
  const x = E("x");
  return (
    <PasoAPaso onFallo={onFallo} onFin={listo} pasos={[
      { tex: `\\dfrac{2${x}^2 + ${x}}{${x}^2 + 1}`, porque: "La mayor potencia del denominador es x²." },
      { tex: `= \\dfrac{2 + \\frac{1}{${x}}}{1 + \\frac{1}{${x}^2}}`, porque: "Dividimos arriba y abajo entre x²." },
      { tex: `\\to \\dfrac{2 + 0}{1 + 0} = ${S("2")}`, porque: "1/x y 1/x² van a 0.",
        pregunta: { texto: "¿Por qué 1/x → 0 cuando x → ∞?", opciones: [
          { texto: "Porque 1 entre un número enorme es casi 0.", bien: true, devolucion: "Exacto: 1/1.000 = 0,001; 1/1.000.000 = 0,000001…" },
          { texto: "Porque ∞/∞ = 0.", bien: false, devolucion: "No hay ∞/∞ aquí: es 1 entre un número que crece. Se acerca a 0." },
        ] } },
    ]} />
  );
}

function P3({ listo }) {
  return (
    <>
      <Opciones compromiso onBien={listo} pregunta="¿Una curva puede cruzar su asíntota horizontal?" opciones={[
        { texto: "No: la asíntota no se toca nunca.", bien: false, devolucion: "La de la pantalla 1 cruza y = 2 en x = 2. Lo que dice la asíntota es a dónde va de lejos, no que no se toque." },
        { texto: "Sí: la asíntota habla de lo que pasa de lejos.", bien: true, devolucion: "Exacto. Esta cruza y = 2 en x = 2 y después se le pega." },
      ]} />
      <Ficha titulo="Asíntota horizontal" definicion={<>La recta y = L es una <b>asíntota horizontal</b> de f si <F t="\lim_{x\to\infty} f(x) = L" /> o <F t="\lim_{x\to-\infty} f(x) = L" />.</>}
        ejemplos={[{ tex: "\\lim_{x\\to\\infty}\\tfrac{2x^2+x}{x^2+1} = 2", nota: "" }]}
        contraejemplos={[{ tex: "\\tfrac{\\infty}{\\infty} = 1", nota: "falso: se divide entre la mayor potencia" }]} />
    </>
  );
}

function P4({ listo, onFallo }) {
  return (
    <>
      <T>Calcula <F t={`\\lim_{${E("x")}\\to\\infty} \\dfrac{3${E("x")} + 5}{6${E("x")} - 1}`} />.</T>
      <Respuesta tipo="numero" correcta={0.5} onBien={listo} onFallo={onFallo} alAcertar="Exacto: entre x queda (3 + 5/x)/(6 − 1/x) → 3/6 = 1/2."
        tipicos={[{ resp: 1, mensaje: "∞/∞ no es 1. Divide arriba y abajo entre x." }, { resp: -5, mensaje: "Eso es 5/(−1): lo que pasa en x = 0, no lejos." }]} />
    </>
  );
}

export default function M7AlInfinito({ terminar, onFallo }) {
  return (
    <Aprender rotulo="Límites · M7" titulo="Límites al infinito" etiqueta="calculo-1/limite-al-infinito" terminar={terminar} onFallo={onFallo}
      pantallas={[{ titulo: "Aleja la cámara", C: P1 }, { titulo: "Paso a paso", C: P2 }, { titulo: "Predice", C: P3 }, { titulo: "Ahora tú", C: P4 }]} />
  );
}
