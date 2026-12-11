/*
 * pc-fc-h07 · MÁXIMO, MÍNIMO Y RANGO (Gen) — C7 máximo o mínimo · C8 dominio y rango.
 * Medio, 25 FP.
 *
 * Ingenio: el comité pregunta, de tres curvas del informe, el mejor o el peor valor
 * posible y entre qué valores se mueve la curva. El coordinador escribe el VALOR (no la x)
 * y luego el RANGO en intervalo. Al acertar el valor, la parábola aparece con su vértice;
 * al acertar el rango, se pinta la franja del rango sobre el eje y (ámbar, gruesa, con
 * rótulo), justo desde k hacia arriba o hacia abajo. Hilo: costo de la imprenta (mínimo),
 * ingreso de la feria (máximo) y utilidad de un puesto (se calcula el vértice).
 * Errores del plan: E-C6 dar la x del vértice cuando se pide el valor (m1, m3, m5); E-C7
 * usar h en el rango (m2, m4); dar ℝ como rango; abrir el corchete en k.
 * Respaldo: microdesafíos encadenados sobre un mismo contexto (carga cognitiva); rango
 * leído en la gráfica enlazada con el intervalo escrito (Ainsworth, 2006).
 */
import { useState } from "react";
import Formula from "../../../../src/mate/Formula.jsx";
import { BotonSeguir, CF, CSS_DG, CSS_EA, CSS_FC, CSS_FL, CSS_OF, CSS_PR, Escena, Pizarra, Portada, PreguntaConjunto, PreguntaNumero, Progreso, RetroOF, Teo, cuad, texCuad, useRonda, vertice } from "./comun/parabolas.jsx";

const H = (s) => `\\textcolor{${CF.h}}{${s}}`; const K = (s) => `\\textcolor{${CF.c}}{${s}}`;
export const CURVAS = {
  C: { nombre: "Costo de la imprenta (miles)", tex: `C(x) = (x - ${H(1)})^2 + ${K(2)}`, q: { a: 1, b: -2, c: 3 }, vista: { x: [-2, 4], y: [-1, 9], my: 1 } },
  I: { nombre: "Ingreso de la feria (cientos de miles)", tex: texCuad({ a: -1, b: 6, c: 0 }, "I(x)"), q: { a: -1, b: 6, c: 0 }, vista: { x: [-1, 7], y: [-2, 11], my: 1 } },
  U: { nombre: "Utilidad de un puesto (miles)", tex: texCuad({ a: 2, b: -8, c: 5 }, "U(x)"), q: { a: 2, b: -8, c: 5 }, vista: { x: [-1, 5], y: [-4, 8], my: 1 } },
};
export const PASOS = [
  { id: "m1", curva: "C", tipo: "valor", pregunta: "¿Cuál es el costo mínimo?", pedida: 2,
    tipicos: [{ resp: "1", retro: "1 es la x del vértice; el costo mínimo es k = 2 (E-C6)." }, { resp: "3", retro: "3 es C(0). El mínimo está en el vértice: k." }], bien: "a = 1 > 0: abre hacia arriba; mínimo k = 2." },
  { id: "m2", curva: "C", tipo: "rango", pregunta: "Escribe el rango de C en intervalo.", pedida: "[2,∞)",
    tipicos: [{ resp: "[1,∞)", retro: "Usaste h. El rango va desde k = 2 (E-C7)." }, { resp: "(2,∞)", retro: "C vale 2 en x = 1: el 2 entra, corchete." }, { resp: "(-∞,∞)", retro: "C nunca baja de 2: no es todo ℝ." }, { resp: "(-∞,2]", retro: "Abre hacia arriba: desde 2 hacia arriba." }],
    bien: "De k = 2 hacia arriba: [2, ∞). El dominio sí es todo ℝ." },
  { id: "m3", curva: "I", tipo: "valor", pregunta: "¿Cuál es el ingreso máximo?", pedida: 9,
    tipicos: [{ resp: "3", retro: "3 es la x del vértice; el máximo es I(3) = 9 (E-C6)." }, { resp: "-9", retro: "−(3)² = −9, más 6 · 3 = 18: 9." }, { resp: "27", retro: "−x² con x = 3 es −9, no 9." }], bien: "h = −6/(−2) = 3; I(3) = −9 + 18 = 9." },
  { id: "m4", curva: "I", tipo: "rango", pregunta: "Escribe el rango de I en intervalo.", pedida: "(-∞,9]",
    tipicos: [{ resp: "[9,∞)", retro: "Abre hacia abajo: nada pasa de 9." }, { resp: "(-∞,3]", retro: "Usaste h. El tope es k = 9 (E-C7)." }, { resp: "(-∞,9)", retro: "I vale 9 en x = 3: el 9 entra, corchete." }],
    bien: "Abre hacia abajo: de 9 hacia abajo, (−∞, 9]." },
  { id: "m5", curva: "U", tipo: "valor", pregunta: "¿Cuál es el valor mínimo de U?", pedida: -3,
    tipicos: [{ resp: "2", retro: "2 es h; el valor es U(2) = 8 − 16 + 5 (E-C6)." }, { resp: "5", retro: "5 es c, el valor en x = 0. Evalúa en h = 2." }, { resp: "29", retro: "h = −(−8)/4 = 2, positivo; U(2) = −3." }],
    bien: "h = 8/4 = 2; U(2) = 8 − 16 + 5 = −3." },
];

const CSS = `
.h07-hoja { padding: 10px 12px; border-radius: 12px; background: #232733; border: 1px solid #3A3F49; flex: 1; min-width: 0; margin-bottom: 16px; }
.h07-hoja p { margin: 0; font: 600 14px/1.3 Geist, Inter, sans-serif; color: #B6BBC5; }
.h07-hoja .fc-ec { text-align: left; font-size: 19px; padding: 2px 0 0; white-space: nowrap; }
`;

export default function H07MaximoRango({ pieza, terminar, onFallo }) {
  const id = pieza?.id ?? "pc-fc-h07-maximo-rango";
  const [empezado, setEmpezado] = useState(false);
  const ronda = useRonda(PASOS.length, terminar);
  const p = PASOS[ronda.paso];
  const cv = CURVAS[p.curva];
  const css = CSS_EA + CSS_PR + CSS_DG + CSS_FL + CSS_FC + CSS;
  const hecho = (k) => ronda.paso > k || (ronda.paso === k && ronda.resuelto);

  if (!empezado) {
    return (
      <Portada id={id} css={css} onEmpezar={() => setEmpezado(true)}
        escena={<Escena izq={{ id: "termometro-pared", alto: 96 }} mascota={<Teo tamano={160} style={{ flex: "none", margin: "0 -4px" }} />} der={{ id: "carpeta-argollas", alto: 74 }} alto={214} />}
        papel="coordinador de logística de la delegación"
        contexto="De tres curvas del informe, el comité quiere el mejor o el peor valor posible y entre qué valores se mueve cada una."
        reto="Escribe el valor y el rango de cada curva." />
    );
  }
  const { h, k } = vertice(cv.q);
  const v = cv.vista;
  const idx = PASOS.findIndex((q) => q.curva === p.curva && q.tipo === "valor");
  const conCurva = hecho(idx);
  const conRango = PASOS.some((q, j) => q.curva === p.curva && q.tipo === "rango" && hecho(j));
  const arriba = cv.q.a > 0;
  const xr = 0; // la franja del rango va sobre el eje y (plan C8)

  return (
    <div className="of" data-pieza={id}>
      <style>{CSS_OF}{css}</style>
      <Progreso total={PASOS.length} resultados={ronda.resultados} />
      <Escena mascota={<Teo tamano={66} animo={ronda.resuelto ? "feliz" : "tranquila"} style={{ flex: "none" }} />} alto={112} style={{ justifyContent: "flex-start" }}>
        <div className="h07-hoja of-cae" key={p.curva} data-escena>
          <p className="of-rotulo" style={{ margin: 0 }}>Paso {ronda.paso + 1} de {PASOS.length} <span style={{ textTransform: "none", letterSpacing: 0 }}>(cifras inventadas)</span></p>
          <p>{cv.nombre}</p>
          <div className="fc-ec"><Formula tex={cv.tex} /></div>
        </div>
      </Escena>
      <Pizarra key={p.curva} x={v.x} y={v.y} marcas={1} marcasY={v.my} alto={240}
        titulo={conCurva ? `La parábola con vértice (${h}, ${k})${conRango ? `; el rango va de ${k} hacia ${arriba ? "arriba" : "abajo"}` : ""}` : "Pizarra en blanco: la curva aparece al acertar el valor"}
        curvas={conCurva ? [{ f: cuad(cv.q), color: "s" }] : []}
        puntos={conCurva ? [{ id: "v", x: h, y: k, color: "k", etiqueta: `(${h}, ${k})`.replace(/-/g, "−"), dx: 10, dy: arriba ? 18 : -10 }] : []}
        segmentos={[
          ...(conCurva ? [{ x1: v.x[0], y1: k, x2: h, y2: k, color: "k", guion: true, ancho: 1.5 }] : []),
          ...(conRango ? [{ x1: xr, y1: k, x2: xr, y2: arriba ? v.y[1] : v.y[0], color: "k", ancho: 9, rotulo: "rango", dx: 26, dy: arriba ? -40 : 40 }] : []),
        ]} />
      <h2 className="of-consigna" key={"h" + p.id}>{p.pregunta}</h2>
      {p.tipo === "valor" && !ronda.resuelto && (
        <PreguntaNumero key={p.id} pedida={p.pedida} tipicos={p.tipicos} retroBien={p.bien} conFraccion={false} etiqueta={p.pregunta}
          onResuelta={({ ok, respuesta }) => ronda.anotar(p.id, ok, respuesta)} onFallo={() => onFallo?.({ item: p.id })} />
      )}
      {p.tipo === "rango" && !ronda.resuelto && (
        <PreguntaConjunto key={p.id} pedida={p.pedida} tipicos={p.tipicos} retroBien={p.bien} variable="y" soloIntervalo etiqueta={p.pregunta}
          onResuelta={({ ok, respuesta }) => ronda.anotar(p.id, ok, respuesta)} onFallo={() => onFallo?.({ item: p.id })} />
      )}
      {ronda.resuelto && <RetroOF estado="bien">{p.bien}</RetroOF>}
      <BotonSeguir ronda={ronda} />
    </div>
  );
}
