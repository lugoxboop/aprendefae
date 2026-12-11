/*
 * pc-fc-h10 · PROBLEMA TIPO SABER PRO (Gen) — C10 elegir el camino. Difícil, 50 FP.
 *
 * Ingenio: cinco problemas mezclados de la cumbre, como en la prueba Saber Pro. Paso 1: el
 * coordinador ELIGE el camino más corto (leer la forma canónica, h = −b/(2a), el
 * discriminante o evaluar); cada camino equivocado tiene su porqué. Paso 2: escribe la
 * respuesta (número o punto) y la pizarra dibuja la curva con lo que se pedía marcado.
 * Mezcla intercalada a propósito: el camino no se repite dos veces seguidas.
 * Errores del plan: hacer todo el procedimiento cuando basta leer (k1, k5); responder con la
 * x cuando se pide el valor (k1, E-C6) o al revés (k2, E-C8); (2 · 4)² por 2 · 4² (k4);
 * h con el signo cambiado (k5, E-C4).
 * Respaldo: práctica intercalada que obliga a elegir la estrategia (Rohrer y Taylor, 2007);
 * diagrama de decisión como andamio (plan C10).
 */
import { useState } from "react";
import { BotonSeguir, CF, CSS_DG, CSS_EA, CSS_FC, CSS_FL, CSS_OF, CSS_PR, Elige, Escena, Pizarra, Portada, PreguntaNumero, PreguntaPunto, Progreso, RetroOF, Teo, barajar, cortesX, cuad, useRonda, vertice } from "./comun/parabolas.jsx";

const CAMINOS = [
  { id: "leer", texto: "Leer el vértice en a(x − h)² + k" },
  { id: "formula", texto: "Calcular h = −b/(2a) y luego f(h)" },
  { id: "discr", texto: "Calcular el discriminante b² − 4ac" },
  { id: "evaluar", texto: "Reemplazar el x dado en la función" },
];
function retroCamino(elegido, k) {
  if (elegido === "leer") return "No está en forma a(x − h)² + k: no se lee directo.";
  if (elegido === "discr") return "El discriminante cuenta cortes con el eje x; aquí no se piden.";
  if (elegido === "evaluar") return "No hay un x dado: lo que se busca es el vértice.";
  if (k.camino === "leer") return "Ya está en forma canónica: el vértice se lee sin calcular.";
  if (k.camino === "evaluar") return "No se pide el vértice: se pide el valor en un x dado.";
  return "No se pide el vértice, sino si la curva corta el eje x.";
}
export const PROBLEMAS = [
  { id: "k1", objeto: "mesa-conferencias", contexto: "El alquiler de la sala cuesta C(x) = 3(x − 4)² + 7 (miles), con x horas de uso. ¿Cuál es el costo mínimo?",
    camino: "leer", tipo: "numero", pedida: 7, q: { a: 3, b: -24, c: 55 }, marca: "v",
    tipicos: [{ resp: "4", retro: "4 son las horas; el costo mínimo es k = 7 (E-C6)." }, { resp: "3", retro: "3 es a: abre hacia arriba. El mínimo es k." }], bien: "Se lee: vértice (4, 7); costo mínimo 7 mil.", vista: { x: [0, 8], y: [0, 30], my: 5 } },
  { id: "k2", objeto: "tranvia", contexto: "El ingreso del bus es I(x) = −2x² + 12x (cientos de miles), con x cientos de pasajes. ¿Cuántos cientos de pasajes dan el ingreso máximo?",
    camino: "formula", tipo: "numero", pedida: 3, q: { a: -2, b: 12, c: 0 }, marca: "v",
    tipicos: [{ resp: "-3", retro: "−12/(2 · (−2)) = −12/(−4) = 3." }, { resp: "18", retro: "18 es el ingreso máximo; se piden los pasajes (E-C8)." }], bien: "h = −12/(−4) = 3: 300 pasajes (ingreso 18).", vista: { x: [-1, 7], y: [-2, 20], my: 4 } },
  { id: "k4", objeto: "salon-comunal", contexto: "El salón cobra S(x) = 2x² − 3x + 10 (miles), con x horas de limpieza. ¿Cuánto cobra con 4 horas?",
    camino: "evaluar", tipo: "numero", pedida: 30, q: { a: 2, b: -3, c: 10 }, marca: 4,
    tipicos: [{ resp: "62", retro: "Es 2 · 4² = 32, no (2 · 4)² = 64." }, { resp: "54", retro: "−3 · 4 es −12: 32 − 12 + 10." }], bien: "S(4) = 2 · 16 − 12 + 10 = 30 mil.", vista: { x: [-1, 5], y: [0, 36], my: 6 } },
  { id: "k3", objeto: "mesa-tazas", contexto: "La utilidad del café es U(x) = x² − 2x + 5 (miles). ¿Cuántas veces llega a cero? Escribe cuántos cortes con el eje x.",
    camino: "discr", tipo: "numero", pedida: 0, q: { a: 1, b: -2, c: 5 }, marca: "cortes",
    tipicos: [{ resp: "2", retro: "Δ = 4 − 20 = −16 < 0: no hay cortes." }, { resp: "1", retro: "Δ = −16, no 0: la curva no toca el eje x." }], bien: "Δ = (−2)² − 4 · 5 = −16 < 0: nunca llega a cero.", vista: { x: [-2, 4], y: [-2, 10], my: 2 } },
  { id: "k5", objeto: "sobre-boleto", contexto: "El costo de los pasajes es P(x) = (x + 2)² − 9 (miles). ¿Cuál es el vértice de P?",
    camino: "leer", tipo: "punto", x: -2, y: -9, q: { a: 1, b: 4, c: -5 }, marca: "v",
    tipicos: [{ x: 2, y: -9, retro: "x + 2 = 0 da x = −2 (E-C4)." }, { x: -2, y: 9, retro: "k lleva su signo: − 9." }], bien: "Se lee: x = −2 anula el paréntesis; vértice (−2, −9).", vista: { x: [-7, 3], y: [-10, 6], my: 2 } },
];

const CSS = `
.h10-caso { padding: 10px 12px; border-radius: 12px; background: #F6F1E7; color: #1c2a5c; box-shadow: 0 8px 20px rgba(0,0,0,.35); }
.h10-caso p { margin: 0; font: 600 15px/1.4 Geist, Inter, sans-serif; }
.h10-caminos .pr-elige button { font-size: 15px; text-align: left; }
`;
const n = (v) => String(v).replace("-", "−");

export default function H10SaberPro({ pieza, terminar, onFallo }) {
  const id = pieza?.id ?? "pc-fc-h10-saber-pro";
  const [empezado, setEmpezado] = useState(false);
  const ronda = useRonda(PROBLEMAS.length, terminar);
  const k = PROBLEMAS[ronda.paso];
  const [camino, setCamino] = useState(false);
  const [limpio, setLimpio] = useState(true);
  const [orden, setOrden] = useState(() => barajar(CAMINOS));
  const css = CSS_EA + CSS_PR + CSS_DG + CSS_FL + CSS_FC + CSS;

  if (!empezado) {
    return (
      <Portada id={id} css={css} onEmpezar={() => setEmpezado(true)}
        escena={<Escena izq={{ id: "fajo-formularios", alto: 80 }} mascota={<Teo tamano={160} style={{ flex: "none", margin: "0 -4px" }} />} der={{ id: "calculadora", alto: 70 }} alto={214} />}
        papel="coordinador de logística de la delegación"
        contexto="Cinco problemas mezclados de la cumbre, como en la prueba Saber Pro. Antes de calcular, elige el camino más corto: leer, calcular el vértice, el discriminante o evaluar."
        reto="Elige el camino y resuelve." />
    );
  }
  function seguir() { setCamino(false); setLimpio(true); setOrden(barajar(CAMINOS)); ronda.seguir(); }
  const anotar = ({ ok, respuesta }) => ronda.anotar(k.id, ok && limpio, respuesta);
  const f = cuad(k.q); const { h, k: kv } = vertice(k.q); const v = k.vista;
  const puntos = !ronda.resuelto ? [] : k.marca === "v" ? [{ id: "v", x: h, y: kv, color: "k", etiqueta: `(${n(h)}, ${n(kv)})`, dx: 10, dy: k.q.a > 0 ? 18 : -10 }]
    : k.marca === "cortes" ? cortesX(k.q).map((r, j) => ({ id: "r" + j, x: r, y: 0, color: "k" }))
    : [{ id: "e", x: k.marca, y: f(k.marca), color: "e", etiqueta: `(${k.marca}, ${f(k.marca)})`, dx: -70, dy: -8 }];

  return (
    <div className="of" data-pieza={id}>
      <style>{CSS_OF}{css}</style>
      <Progreso total={PROBLEMAS.length} resultados={ronda.resultados} />
      <p className="of-rotulo" style={{ margin: "2px 2px 6px" }}>Problema {ronda.paso + 1} de {PROBLEMAS.length} <span style={{ textTransform: "none", letterSpacing: 0 }}>(cifras inventadas)</span></p>
      <Escena mascota={<Teo tamano={96} animo={ronda.resuelto ? "feliz" : "tranquila"} style={{ flex: "none" }} />} der={{ id: k.objeto, alto: 62, abajo: 24 }} alto={118} style={{ justifyContent: "center" }} />
      <div className="h10-caso of-cae" key={k.id} data-escena><p>{k.contexto}</p></div>
      {camino && (
        <div style={{ marginTop: 8 }}>
          <Pizarra x={v.x} y={v.y} marcas={1} marcasY={v.my} alto={210} titulo={ronda.resuelto ? "La curva del problema con lo que se pedía marcado" : "Pizarra: la curva aparece al resolver"}
            curvas={ronda.resuelto ? [{ f, color: "s" }] : []} puntos={puntos}
            segmentos={ronda.resuelto && k.marca === "v" ? [{ x1: h, y1: v.y[0], x2: h, y2: v.y[1], color: CF.h, guion: true, ancho: 2 }] : []} />
        </div>
      )}
      {!camino && (
        <>
          <h2 className="of-consigna">¿Qué camino es el más corto?</h2>
          <div className="h10-caminos">
            <Elige key={"c" + k.id} etiqueta="El camino" correcta={k.camino} onFallo={() => { setLimpio(false); onFallo?.({ item: k.id }); }}
              onResuelta={({ ok }) => { if (!ok) setLimpio(false); setTimeout(() => setCamino(true), 700); }}
              opciones={orden.map((c) => ({ id: c.id, texto: c.texto, retro: c.id === k.camino ? "Ese es el camino corto." : retroCamino(c.id, k) }))} />
          </div>
        </>
      )}
      {camino && !ronda.resuelto && (
        <>
          <RetroOF estado="bien">{`Camino: ${CAMINOS.find((c) => c.id === k.camino).texto}. Ahora resuelve.`}</RetroOF>
          <h2 className="of-consigna">{k.tipo === "punto" ? "Escribe el vértice (h, k)." : "Escribe el valor."}</h2>
          {k.tipo === "numero" && <PreguntaNumero key={"q" + k.id} pedida={k.pedida} tipicos={k.tipicos} retroBien={k.bien} conFraccion={false} etiqueta="El valor" onResuelta={anotar} onFallo={() => onFallo?.({ item: k.id })} />}
          {k.tipo === "punto" && <PreguntaPunto key={"q" + k.id} x={k.x} y={k.y} tipicos={k.tipicos} pistas={{ nada: "Lee h dentro del paréntesis y k afuera.", signo: "x + 2 = 0 da x = −2 (E-C4)." }} retroBien={k.bien} onResuelta={anotar} onFallo={() => onFallo?.({ item: k.id })} />}
        </>
      )}
      {ronda.resuelto && <RetroOF estado="bien">{k.bien}</RetroOF>}
      <BotonSeguir ronda={{ ...ronda, seguir }} />
    </div>
  );
}
