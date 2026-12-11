/*
 * pc-fl-h08 · ¿CUÁNTO CUESTAN 300 MEMORIAS? (Gen) — L9 modelar con la función lineal.
 * Medio, 25 FP.
 *
 * Ingenio: una sola historia en cinco microdesafíos (hilo del video de Jane, L9): la
 * imprenta cotiza las memorias de la cumbre con un montaje fijo y un valor por ejemplar.
 * El coordinador (1) escribe C(x), (2) calcula 300 memorias, (3) dice qué significa b,
 * (4) qué significa m y (5) cuántas alcanzan con el presupuesto. La gráfica de costos
 * crece paso a paso: la recta al plantear, el punto (300, 1020) al evaluar, b en ámbar en
 * el eje, el escalón de m en rosa, y el tope del presupuesto al final.
 * Errores del plan: cambiar los papeles de m y b (m1, m3, m4); responder sin unidades ni
 * significado (m3, m4: se elige la frase).
 * Respaldo: microdesafíos encadenados sobre un mismo contexto (carga cognitiva: el
 * contexto se lee una vez); representación verbal + algebraica + gráfica enlazadas
 * (Ainsworth, 2006).
 */
import { useState } from "react";
import Formula from "../../../../src/mate/Formula.jsx";
import { BotonSeguir, CSS_DG, CSS_EA, CSS_FL, CSS_OF, CSS_PR, Elige, Escena, Pizarra, Portada, PreguntaExpresion, PreguntaNumero, Progreso, RetroOF, Teo, barajar, useRonda } from "./comun/rectas.jsx";

const FIJO = 120; const POR = 3;
const C = (x) => POR * x + FIJO;

export const PASOS = [
  { id: "m1", tipo: "expresion", pregunta: "Escribe C(x), el costo de x memorias.", pedida: "3x+120", mostrar: "3x + 120",
    tipicos: [{ resp: "120x+3", retro: "Al revés: el 3 va con cada ejemplar, x; el 120 es fijo." }, { resp: "3x", retro: "Falta el montaje: 120 se paga siempre." }, { resp: "123x", retro: "El 120 no se multiplica por x: se paga una vez." }],
    bien: "C(x) = 3x + 120: m = 3, b = 120." },
  { id: "m2", tipo: "numero", pregunta: "¿Cuánto cuestan 300 memorias, en miles?", pedida: 1020,
    tipicos: [{ resp: "900", retro: "Eso es 3 · 300. Falta el montaje de 120." }, { resp: "36003", retro: "El 120 no multiplica a 300: es 3 · 300 + 120." }],
    bien: "C(300) = 3 · 300 + 120 = 1020: un millón veinte mil pesos." },
  { id: "m3", tipo: "elige", pregunta: "¿Qué significa el 120 en C(x)?", correcta: "fijo",
    opciones: [
      { id: "fijo", texto: "Lo que se paga aunque no se imprima ninguna", retro: "Eso: C(0) = 120. Es b, el costo fijo." },
      { id: "cada", texto: "Lo que cuesta cada memoria", retro: "Cada memoria cuesta 3: eso es m, no b." },
      { id: "cant", texto: "El costo de 120 memorias", retro: "C(120) = 480. El 120 es C(0)." },
      { id: "max", texto: "El máximo de memorias que se imprimen", retro: "La cotización no pone máximo: 120 es dinero, en miles." },
    ], bien: "b = 120 mil: el montaje, aunque x = 0." },
  { id: "m4", tipo: "elige", pregunta: "¿Qué significa el 3 en C(x)?", correcta: "cada",
    opciones: [
      { id: "cada", texto: "Cada memoria más suma 3 mil al costo", retro: "Eso: m = 3 es la razón de cambio, 3 mil por memoria." },
      { id: "fijo", texto: "Lo que se paga aunque no se imprima ninguna", retro: "Ese es el 120, b. El 3 va con x." },
      { id: "tres", texto: "Se imprimen de a 3 memorias", retro: "x puede ser cualquier cantidad: el 3 es dinero por memoria." },
      { id: "total", texto: "El costo total de una memoria con montaje", retro: "Una memoria con montaje cuesta C(1) = 123." },
    ], bien: "m = 3: cada memoria más, el costo sube 3 mil." },
  { id: "m5", tipo: "numero", pregunta: "Con 1500 mil, ¿cuántas memorias alcanzan?", pedida: 460,
    tipicos: [{ resp: "500", retro: "1500/3 olvida el montaje: 3x + 120 = 1500." }, { resp: "540", retro: "El 120 se resta, no se suma: 3x = 1380." }],
    bien: "3x + 120 = 1500 → 3x = 1380 → x = 460 memorias." },
];

const CSS = `
.h08-cot { display: grid; grid-template-columns: auto 1fr; gap: 10px; align-items: center; padding: 10px 12px; border-radius: 12px; background: #F6F1E7; color: #1c2a5c; box-shadow: 0 8px 20px rgba(0,0,0,.35); }
.h08-cot p { margin: 0; font: 600 15px/1.4 Geist, Inter, sans-serif; }
.h08-cot b { color: #8a5a00; } .h08-cot em { font-style: normal; color: #a3236f; font-weight: 800; }
.h08-ec { text-align: center; font-size: 20px; padding: 2px 4px 4px; }
.h08-elige .pr-elige button { font-size: 15px; }
`;

export default function H08Memorias({ pieza, terminar, onFallo }) {
  const id = pieza?.id ?? "pc-fl-h08-memorias";
  const [empezado, setEmpezado] = useState(false);
  const ronda = useRonda(PASOS.length, terminar);
  const p = PASOS[ronda.paso];
  const [ops] = useState(() => Object.fromEntries(PASOS.filter((q) => q.opciones).map((q) => [q.id, barajar(q.opciones)])));
  const hecho = (k) => ronda.paso > k || (ronda.paso === k && ronda.resuelto);

  if (!empezado) {
    return (
      <Portada id={id} css={CSS_EA + CSS_PR + CSS_DG + CSS_FL + CSS} onEmpezar={() => setEmpezado(true)}
        escena={<Escena izq={{ id: "encuadernadora", alto: 84 }} mascota={<Teo tamano={160} style={{ flex: "none", margin: "0 -4px" }} />} der={{ id: "monton-hojas", alto: 78 }} alto={214} />}
        papel="coordinador de logística de la delegación"
        contexto="La imprenta cotiza las memorias de la cumbre: 120 mil de montaje, aunque no se imprima ninguna, y 3 mil por cada memoria."
        reto="Arma la función de costo y úsala." />
    );
  }
  const anotar = ({ ok, respuesta, eleccion }) => ronda.anotar(p.id, ok, respuesta ?? eleccion);
  const puntos = [
    ...(hecho(0) ? [{ id: "b", x: 0, y: FIJO, color: "k", etiqueta: hecho(2) ? "b = 120" : undefined, dx: 8, dy: -10 }] : []),
    ...(hecho(1) ? [{ id: "q", x: 300, y: C(300), color: "e", etiqueta: "(300, 1020)", dx: -96, dy: -10 }] : []),
    ...(hecho(4) ? [{ id: "t", x: 460, y: 1500, color: "e", etiqueta: "460", dx: -34, dy: 18 }] : []),
  ];
  const segmentos = [
    ...(hecho(3) ? [{ x1: 150, y1: C(150), x2: 250, y2: C(150), color: "e", rotulo: "+100", dy: 16 }, { x1: 250, y1: C(150), x2: 250, y2: C(250), color: "p", guion: true, rotulo: "+300", dx: 26 }] : []),
    ...(hecho(4) || ronda.paso === 4 ? [{ x1: 0, y1: 1500, x2: 500, y2: 1500, color: "k", guion: true, rotulo: "presupuesto 1500", dy: -8, dx: 40 }] : []),
  ];

  return (
    <div className="of" data-pieza={id}>
      <style>{CSS_OF}{CSS_EA}{CSS_PR}{CSS_DG}{CSS_FL}{CSS}</style>
      <Progreso total={PASOS.length} resultados={ronda.resultados} />
      <div className="h08-cot" data-escena>
        <Teo tamano={64} animo={ronda.resuelto ? "feliz" : "tranquila"} />
        <p>Cotización de la imprenta (cifras inventadas): <b>120 mil</b> de montaje y <em>3 mil</em> por memoria.</p>
      </div>
      <Pizarra x={[0, 500]} y={[0, 1700]} marcas={100} marcasY={300} margenIzq={40} alto={230} rotuloX="x memorias" rotuloY="C (miles)"
        titulo="Gráfica del costo de las memorias" rectas={hecho(0) ? [{ m: POR, b: FIJO, color: "s" }] : []} puntos={puntos} segmentos={segmentos}>
        {hecho(0) && <div className="h08-ec"><Formula tex={`C(x) = \\textcolor{#F592CF}{3}x + \\textcolor{#F2C14E}{120}`} /></div>}
      </Pizarra>
      <p className="of-rotulo" style={{ margin: "8px 2px 0" }}>Paso {ronda.paso + 1} de {PASOS.length}</p>
      <h2 className="of-consigna" key={"h" + p.id}>{p.pregunta}</h2>
      {p.tipo === "expresion" && !ronda.resuelto && (
        <PreguntaExpresion key={p.id} pedida={p.pedida} mostrar={p.mostrar} teclas={["x", "+", "−", "·", "(", ")", "⌫"]} tipicos={p.tipicos} retroBien={p.bien} etiqueta="C(x)"
          onResuelta={anotar} onFallo={() => onFallo?.({ item: p.id })} />
      )}
      {p.tipo === "numero" && !ronda.resuelto && (
        <PreguntaNumero key={p.id} pedida={p.pedida} tipicos={p.tipicos} retroBien={p.bien} conFraccion={false} etiqueta={p.pregunta}
          onResuelta={anotar} onFallo={() => onFallo?.({ item: p.id })} />
      )}
      {p.tipo === "elige" && (
        <div className="h08-elige"><Elige key={p.id} etiqueta={p.pregunta} correcta={p.correcta} opciones={ops[p.id]} onResuelta={anotar} onFallo={() => onFallo?.({ item: p.id })} /></div>
      )}
      {ronda.resuelto && p.tipo !== "elige" && <RetroOF estado="bien">{p.bien}</RetroOF>}
      <BotonSeguir ronda={ronda} />
    </div>
  );
}
