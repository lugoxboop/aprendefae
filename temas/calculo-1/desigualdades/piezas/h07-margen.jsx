/*
 * c1-des-h07 · EL MARGEN DE ERROR (Gen) — D7 valor absoluto como distancia y D8 desigualdades
 * con valor absoluto. Medio, 25 FP. La ÚNICA A-B-C-D del tema (1 de 8), con componente animado.
 *
 * Ingenio: el observatorio publica encuestas con margen de error (cifras de ejemplo). Cada
 * ítem muestra la recta con el CENTRO (rombo ámbar) y dos flechas de largo r hacia los dos
 * lados. El analista elige; al responder, la franja se revela: CERCA del centro (un pedazo)
 * con < o ≤, LEJOS (dos pedazos) con > o ≥. Los distractores son los errores del plan.
 * Idea del plan: |x − a| = distancia de x a a (D7); |x − a| < r ↔ a − r < x < a + r y
 * |x − a| > r son dos pedazos (D8). Errores: E-D5 (|x| > 3 → −3 < x < 3) en e3; olvidar la
 * rama negativa; |p + a| como distancia a a.
 * Progresión: leer el margen → escribirlo con barras → lejos del 0 → despejar con 2x → ≥.
 * Va al caso del día y a la sala con 3 `preguntas` (piezas.json).
 * Respaldo: la distancia como modelo visual del valor absoluto (Mayer, principio multimedia);
 * distractores diagnósticos con retro propia (Butler y Roediger, 2008).
 */
import { useState } from "react";
import Formula from "../../../../src/mate/Formula.jsx";
import { BandaDistancia, BotonSeguir, CSS_C1H, CSS_DG, CSS_EA, CSS_OF, CSS_PR, Elige, Escena, Hoja, PAPEL, Portada, Progreso, Teo, barajar, useRonda } from "./comun-hacer.jsx";

export const ENCUESTAS = [
  { id: "e1", titulo: "Encuesta del lunes", nota: "Candidata A: 46 %, con margen de error de 4 puntos.", tex: "|p - 46| \\le 4", pregunta: "¿Entre qué valores está p?",
    a: 46, r: 4, lejos: false, incluye: true, min: 38, max: 54, marcas: 1, unidad: " %",
    opciones: [{ id: "ok", texto: "[42, 50]", retro: "Eso: 4 puntos por debajo y 4 por encima de 46." }, { id: "uno", texto: "[46, 50]", retro: "El margen va a los dos lados: también 4 por debajo." }, { id: "abierto", texto: "[42, 50)", retro: "≤ 4 incluye los bordes: corchete también en 50." }, { id: "dist", texto: "[−4, 4]", retro: "Esa es la distancia, no los valores de p: el centro es 46." }] },
  { id: "e2", titulo: "Encuesta del martes", nota: "El partido B está a lo sumo a 2 puntos del 38 %.", tex: "p \\ \\text{a lo sumo a 2 de } 38", pregunta: "¿Qué desigualdad lo dice?",
    a: 38, r: 2, lejos: false, incluye: true, min: 32, max: 44, marcas: 1, unidad: " %",
    opciones: [{ id: "ok", texto: "|p − 38| ≤ 2", retro: "Eso: la distancia de p a 38 es 2 o menos." }, { id: "mas", texto: "|p + 38| ≤ 2", retro: "|p + 38| mide la distancia a −38, no a 38." }, { id: "cruce", texto: "|p − 2| ≤ 38", retro: "Al revés: el centro es 38 y la distancia, 2." }, { id: "sin", texto: "p − 38 ≤ 2", retro: "Sin barras solo frena por arriba: falta el otro lado." }] },
  { id: "e3", titulo: "Alerta de volatilidad", nota: "Hay alerta si la variación diaria v está a más de 3 puntos del 0.", tex: "|v| > 3", pregunta: "¿Qué valores de v disparan la alerta?",
    a: 0, r: 3, lejos: true, incluye: false, min: -6, max: 6, marcas: 1, unidad: "",
    opciones: [{ id: "ok", texto: "(−∞, −3) ∪ (3, ∞)", retro: "Eso: lejos del 0 son dos pedazos." }, { id: "cerca", texto: "(−3, 3)", retro: "Eso es CERCA del 0. Lejos del 0 son dos pedazos." }, { id: "rama", texto: "(3, ∞)", retro: "Falta la rama negativa: −5 también está lejos del 0." }, { id: "cerrado", texto: "(−∞, −3] ∪ [3, ∞)", retro: "> 3 estricto: a distancia justa 3 no hay alerta." }] },
  { id: "e4", titulo: "Índice del debate", nota: "Un índice da 2x − 1; debe quedar a menos de 5 del 0.", tex: "|2x - 1| < 5", pregunta: "¿Qué valores de x cumplen?",
    a: 0.5, r: 2.5, lejos: false, incluye: false, min: -4, max: 5, marcas: 1, unidad: "", rot: [-2, 0.5, 3],
    opciones: [{ id: "ok", texto: "(−2, 3)", retro: "Eso: −5 < 2x − 1 < 5, sumar 1 y dividir entre 2." }, { id: "mal", texto: "(−3, 2)", retro: "Sumar 1 en las tres partes: −4 < 2x < 6." }, { id: "lejos", texto: "(−∞, −2) ∪ (3, ∞)", retro: "< es cerca: un solo pedazo." }, { id: "sin2", texto: "(−4, 6)", retro: "Falta dividir las tres partes entre 2." }] },
  { id: "e5", titulo: "¿Segunda vuelta?", nota: "No hay segunda vuelta si p se aleja 5 puntos o más del 50 %.", tex: "|p - 50| \\ge 5", pregunta: "¿Qué valores de p evitan la segunda vuelta?",
    a: 50, r: 5, lejos: true, incluye: true, min: 40, max: 60, marcas: 1, unidad: " %",
    opciones: [{ id: "ok", texto: "(−∞, 45] ∪ [55, ∞)", retro: "Eso: 5 o más de distancia, hacia los dos lados." }, { id: "cerca", texto: "[45, 55]", retro: "≥ es lejos: dos pedazos, no el centro." }, { id: "abierto", texto: "(−∞, 45) ∪ (55, ∞)", retro: "≥ incluye la distancia justa 5: corchetes en 45 y 55." }, { id: "rama", texto: "[55, ∞)", retro: "Falta la rama de abajo: 44 % también se aleja más de 5." }] },
];

const CSS = `
.h07-hoja { font-size: 23px; text-align: center; }
.h07-nota { font-size: 14px; color: #B6BBC5; margin: 4px 0 0; line-height: 1.35; }
`;

export default function H07Margen({ pieza, terminar, onFallo }) {
  const id = pieza?.id ?? "c1-des-h07-margen";
  const [empezado, setEmpezado] = useState(false);
  const ronda = useRonda(ENCUESTAS.length, terminar);
  const e = ENCUESTAS[ronda.paso];
  const [opciones] = useState(() => ENCUESTAS.map((q) => barajar(q.opciones)));

  if (!empezado) {
    return (
      <Portada id={id} css={CSS_EA + CSS_PR + CSS_DG + CSS_C1H + CSS} onEmpezar={() => setEmpezado(true)}
        escena={<Escena izq={{ id: "portapapeles", alto: 86 }} mascota={<Teo tamano={160} style={{ flex: "none", margin: "0 -4px" }} />} der={{ id: "megafono", alto: 76 }} alto={214} />}
        papel={PAPEL}
        contexto="Las encuestas traen un margen de error (cifras de ejemplo). |p − a| es la distancia de p al centro a."
        reto="Lee la distancia en la recta y elige el conjunto." />
    );
  }

  return (
    <div className="of" data-pieza={id}>
      <style>{CSS_OF}{CSS_EA}{CSS_PR}{CSS_DG}{CSS_C1H}{CSS}</style>
      <Progreso total={ENCUESTAS.length} resultados={ronda.resultados} />
      <Escena mascota={<Teo tamano={96} animo={ronda.resuelto ? "feliz" : "tranquila"} style={{ flex: "none" }} />} der={{ id: "portapapeles", alto: 58, abajo: 24 }} alto={118} style={{ justifyContent: "flex-start" }}>
        <div style={{ paddingBottom: 30, flex: 1, minWidth: 0 }}><p className="of-rotulo">Encuesta {ronda.paso + 1} · {e.titulo}</p><p className="h07-nota">{e.nota}</p></div>
      </Escena>
      <Hoja key={e.id}><p className="h07-hoja"><Formula tex={e.tex} /></p></Hoja>
      <div className="dg-pizarra" data-escena>
        <BandaDistancia key={e.id} min={e.min} max={e.max} a={e.a} r={e.r} lejos={e.lejos} incluye={e.incluye} revelar={ronda.resuelto} marcas={e.marcas} rotulos={e.rot} unidad={e.unidad} />
        <p className="of-texto" style={{ fontSize: 13, textAlign: "center", margin: 0, color: "#8E94A0" }}>◆ centro · flechas: la distancia permitida</p>
      </div>
      <h2 className="of-consigna">{e.pregunta}</h2>
      <Elige key={"q" + e.id} opciones={opciones[ronda.paso]} correcta="ok" etiqueta={e.pregunta}
        onFallo={() => onFallo?.({ item: e.id })}
        onResuelta={({ ok, eleccion }) => ronda.anotar(e.id, ok, e.opciones.find((o) => o.id === eleccion)?.texto)} />
      <BotonSeguir ronda={ronda} />
    </div>
  );
}
