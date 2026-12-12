/*
 * c1-opt-h06 · ¿AVERSO, NEUTRAL O AMANTE? (Gen) — O9 aversión al riesgo con la derivada. Medio, 25 FP.
 *
 * Ingenio: Hacienda reparte regalías. Cada municipio elige entre 50 millones SEGUROS o una lotería
 * de 0 o 100 millones, mitad y mitad (misma ganancia esperada). Teo trae la función de utilidad de
 * cada municipio y el analista la manda a uno de tres cajones: averso, neutral o amante al riesgo.
 * Al acertar, el gato dibuja la utilidad con su CUERDA de 0 a 100: el punto medio de la cuerda es
 * lo que vale la lotería; la curva en 50, lo que vale el seguro. Si la curva queda encima de la
 * cuerda, gana lo seguro (gancho visual: la cuerda contra la curva, con ▲ en el que vale más; nunca
 * solo color: la cuerda va a guiones y cada punto lleva su nombre).
 * Error del plan: confundir la FORMA con el NIVEL de utilidad (u4 = 80 + x²/200 tiene niveles
 * altos y aun así es convexa: amante).
 * Progresión: raíz (averso) → recta (neutral) → parábola (amante) → convexa con nivel alto
 * (trampa) → logaritmo (averso, con la cadena de T9).
 * Respaldo: arrastrar y clasificar (práctica de recuperación por categorías); contraste de casos
 * (Schwartz y Bransford 1998); doble codificación signo de u″ + cuerda vs curva (Mayer).
 * Fidelidad (plan §7, decisión de Mateo; teoría de la utilidad esperada): u″ < 0 averso, u″ = 0
 * neutral, u″ > 0 amante; por Jensen, con u cóncava, u(E[x]) > E[u(x)]. Funciones distintas de
 * O9 (10√x, x, x²/100) salvo la raíz, que aquí va con otra lectura (la cuerda numérica).
 */
import { useState } from "react";
import Formula from "../../../../src/mate/Formula.jsx";
import { BotonSeguir, CSS_C1F, CSS_DER, CSS_DG, CSS_EA, CSS_EO, CSS_FL, CSS_OF, CSS_OT, CSS_PR, Cajones, Escena, Gato, Ilustrado, PAPEL_T11, Pizarra, Portada, Progreso, RetroOF, Teo, nn, useRonda } from "./comun-hacer.jsx";

const CAJONES = [
  { id: "averso", texto: "Averso al riesgo", icono: "∩" },
  { id: "neutral", texto: "Neutral al riesgo", icono: "/" },
  { id: "amante", texto: "Amante del riesgo", icono: "∪" },
];

export const ITEMS = [
  { id: "u1", municipio: "Municipio A", u: (x) => 10 * Math.sqrt(x), tex: "u(x) = 10\\sqrt{x}", d2: "u''(x) = -\\tfrac{5}{2}x^{-3/2} < 0", correcta: "averso", y: [0, 110],
    retros: { averso: "Eso: u″ < 0, cóncava: el seguro vale más que la lotería.", neutral: "No es recta: 10√x se dobla, u″ < 0.", amante: "u″ = −(5/2)x^(−3/2) < 0: cóncava, no convexa." } },
  { id: "u2", municipio: "Municipio B", u: (x) => 3 * x + 20, tex: "u(x) = 3x + 20", d2: "u''(x) = 0", correcta: "neutral", y: [0, 340],
    retros: { neutral: "Eso: recta, u″ = 0. Cuerda y curva coinciden: le da igual.", averso: "Una recta no se dobla: u″ = 0, ni cóncava ni convexa.", amante: "Una recta no se dobla: u″ = 0, ni cóncava ni convexa." } },
  { id: "u3", municipio: "Municipio C", u: (x) => (x * x) / 100, tex: "u(x) = \\tfrac{x^2}{100}", d2: "u''(x) = \\tfrac{1}{50} > 0", correcta: "amante", y: [0, 110],
    retros: { amante: "Eso: u″ = 1/50 > 0, convexa: prefiere la lotería.", averso: "u″ = 1/50 > 0: convexa. Lo cóncavo sería averso.", neutral: "x² no es recta: u″ = 1/50, no 0." } },
  { id: "u4", municipio: "Municipio D", u: (x) => 80 + (x * x) / 200, tex: "u(x) = 80 + \\tfrac{x^2}{200}", d2: "u''(x) = \\tfrac{1}{100} > 0", correcta: "amante", y: [0, 140],
    retros: { amante: "Eso: el 80 sube el nivel, pero la forma es convexa: u″ > 0.", averso: "Que la utilidad sea alta no la hace cóncava. Mira u″ = 1/100 > 0.", neutral: "El 80 no cambia la forma: x²/200 se dobla, u″ > 0." } },
  { id: "u5", municipio: "Municipio E", u: (x) => 20 * Math.log(x + 1), tex: "u(x) = 20\\ln(x + 1)", d2: "u''(x) = -\\tfrac{20}{(x + 1)^2} < 0", correcta: "averso", y: [0, 110],
    retros: { averso: "Eso: u″ = −20/(x + 1)² < 0, cóncava: prefiere lo seguro.", neutral: "ln no es recta: u″ = −20/(x + 1)², no 0.", amante: "u″ = −20/(x + 1)² < 0: cóncava, no convexa." } },
];

export default function H06Averso({ pieza, terminar, onFallo }) {
  const id = pieza?.id ?? "c1-opt-h06-averso";
  const [empezado, setEmpezado] = useState(false);
  const ronda = useRonda(ITEMS.length, terminar);
  const it = ITEMS[ronda.paso];
  const [elegido, setElegido] = useState(null);
  const [marca, setMarca] = useState(null);
  const [fallos, setFallos] = useState(0);
  const [retro, setRetro] = useState(null);
  const listo = ronda.resuelto;
  const css = CSS_OF + CSS_EA + CSS_PR + CSS_DG + CSS_FL + CSS_EO + CSS_DER + CSS_C1F + CSS_OT + CSS_H06;

  if (!empezado) {
    return (
      <Portada id={id} css={css} onEmpezar={() => setEmpezado(true)}
        escena={<Escena izq={{ id: "caja-fuerte", alto: 88 }} mascota={<Teo tamano={165} style={{ flex: "none", margin: "0 -4px" }} />} der={{ id: "tablero-galton", alto: 92 }} alto={216} />}
        papel={PAPEL_T11}
        contexto="Hacienda reparte regalías: 50 millones seguros, o una lotería de 0 o 100, mitad y mitad. Cada municipio tiene su utilidad u(x). Modelos de ejemplo."
        reto="Lleva cada municipio a su cajón." />
    );
  }

  function elegir(c) {
    if (listo) return;
    setElegido(c);
    if (c === it.correcta) { setMarca("bien"); setRetro({ estado: "bien", texto: it.retros[c] }); ronda.anotar(it.id, fallos === 0, c); return; }
    setMarca("mal"); setFallos((k) => k + 1); onFallo?.({ item: it.id, eleccion: c });
    setRetro({ estado: "mal", texto: it.retros[c] });
  }
  function seguir() { setElegido(null); setMarca(null); setFallos(0); setRetro(null); ronda.seguir(); }
  const u0 = it.u(0), u100 = it.u(100), seguro = it.u(50), loteria = (u0 + u100) / 2;
  const gana = Math.abs(seguro - loteria) < 1e-6 ? "igual" : seguro > loteria ? "seguro" : "loteria";
  return (
    <div className="of" data-pieza={id}>
      <style>{css}</style>
      <Progreso total={ITEMS.length} resultados={ronda.resultados} />
      <div className="ot-escena of-cae" key={it.id}>
        <Ilustrado id="moneda-farol" alto={56} style={{ flex: "none" }} />
        <div style={{ minWidth: 0 }}>
          <p className="of-rotulo">{it.municipio} · {ronda.paso + 1} de {ITEMS.length}</p>
          <div className="ot-dato"><Formula tex={it.tex} /></div>
          <p className="ot-nota">u: utilidad del municipio · x: millones recibidos</p>
        </div>
      </div>
      {listo && (
        <div className="h06-gato of-cae" data-gato>
          <p className="eo-gato" style={{ margin: 0 }}><Gato tamano={46} animo="feliz" /><span className="of-texto" style={{ fontSize: 15 }}><Formula tex={it.d2} /></span></p>
          <Pizarra x={[0, 100]} y={it.y} marcas={10} marcasY={it.y[1] > 200 ? 50 : 20} alto={200} rotuloX="x" rotuloY="u" margenIzq={it.y[1] >= 100 ? 34 : undefined}
            titulo={`Utilidad y cuerda. Seguro u(50) = ${nn(seguro, 1)}; lotería = ${nn(loteria, 1)}.`}
            curvas={[{ f: it.u, color: "s", ancho: 3.5 }]}
            segmentos={[{ x1: 0, y1: u0, x2: 100, y2: u100, color: "e", ancho: 2.5, guion: true }, { x1: 50, y1: Math.min(seguro, loteria), x2: 50, y2: Math.max(seguro, loteria), color: "#F2C14E", ancho: 2 }]}
            puntos={[{ id: "s", x: 50, y: seguro, color: "s", etiqueta: `${gana === "seguro" ? "▲ " : ""}seguro`, dx: -64, dy: seguro >= loteria ? -10 : 18 },
              { id: "l", x: 50, y: loteria, color: "e", etiqueta: `${gana === "loteria" ? "▲ " : ""}lotería`, dx: 8, dy: loteria > seguro ? -10 : 18 }]}
            leyenda={[{ texto: "utilidad u(x)", color: "#B9A4FF" }, { texto: "cuerda: la lotería", color: "#4FC9E0", guion: true }]} />
          <p className="h06-cuenta">Seguro: u(50) = <b>{nn(seguro, 1)}</b> · Lotería: <b>{nn(loteria, 1)}</b> · {gana === "igual" ? "le da igual" : gana === "seguro" ? "gana lo seguro" : "gana la lotería"}</p>
        </div>
      )}
      {!listo && <h2 className="of-consigna">¿Qué actitud ante el riesgo tiene?</h2>}
      <Cajones opciones={CAJONES} elegido={elegido} marca={marca} onElegir={elegir} deshabilitado={listo} etiqueta="Cajones de actitud ante el riesgo" />
      <RetroOF estado={retro?.estado}>{retro?.texto}</RetroOF>
      <BotonSeguir ronda={{ ...ronda, seguir }} />
    </div>
  );
}

const CSS_H06 = `
.h06-gato { display: grid; gap: 8px; padding: 10px; border-radius: 16px; border: 2px dashed #4FC2B2; background: #141a24; }
.h06-cuenta { margin: 0; font: 600 14px/1.35 Geist, sans-serif; color: #C9CDD4; }
.h06-cuenta b { color: #F4F5F7; font-family: "Geist Mono", monospace; }
.c1f-cajones { grid-template-columns: repeat(3, minmax(0, 1fr)); }
`;
