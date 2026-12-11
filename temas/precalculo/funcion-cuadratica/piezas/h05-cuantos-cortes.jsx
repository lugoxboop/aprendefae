/*
 * pc-fc-h05 · ¿CUÁNTOS CORTES CON EL EJE X? (Gen) — C5 cortes y discriminante. Fácil, 10 FP.
 * La ÚNICA A-B-C-D del tema (1 de 11), con la parábola animada. Va al caso del día y a la sala.
 *
 * Ingenio: Teo revisa cinco curvas de UTILIDAD de los puestos de la delegación. Donde la
 * curva corta el eje x, la utilidad es cero (ni gana ni pierde). El coordinador PREDICE
 * cuántos cortes hay solo con la fórmula; al responder, la parábola baja a su lugar en la
 * pizarra, los cortes laten con su rótulo y aparece el discriminante b² − 4ac con su signo.
 * Ítems: dos cortes (c1, c4), uno (c3, el vértice toca el eje), ninguno (c2, c5).
 * La opción «No se sabe sin graficar» enseña que el discriminante lo dice antes de dibujar.
 * Errores del plan: E-C5 creer que toda parábola corta el eje x (c2: x² + 4 «corta en ±2»);
 * confundir el corte con el eje x con el corte con el eje y (retro de c2 y c5).
 * Respaldo: predecir y revelar (compromiso antes de ver, Brod, 2021); el mismo hecho en
 * fórmula, número (Δ) y gráfica (Ainsworth, 2006).
 */
import { useState } from "react";
import Formula from "../../../../src/mate/Formula.jsx";
import { BotonSeguir, CSS_DG, CSS_EA, CSS_FC, CSS_FL, CSS_OF, CSS_PR, Elige, Escena, Pizarra, Portada, Progreso, Teo, barajar, cortesX, cuad, texCuad, useRonda } from "./comun/parabolas.jsx";

const OPC = [{ id: "2", texto: "2 cortes" }, { id: "1", texto: "1 corte" }, { id: "0", texto: "Ningún corte" }, { id: "nose", texto: "No se sabe sin graficar" }];
const NOSE = "Sí se sabe: el discriminante b² − 4ac lo dice antes de dibujar.";
export const CURVAS = [
  { id: "c1", puesto: "Puesto de memorias", q: { a: 1, b: 0, c: -4 }, correcta: "2", vista: { x: [-4, 4], y: [-5, 6], my: 1 },
    retro: { 2: "Δ = 0 + 16 = 16 > 0: corta en −2 y en 2.", 1: "Δ = 16 > 0: son dos cortes, −2 y 2.", 0: "x² − 4 = 0 tiene solución: x = ±2.", nose: NOSE } },
  { id: "c2", puesto: "Puesto de afiches", q: { a: 1, b: 0, c: 4 }, correcta: "0", vista: { x: [-4, 4], y: [-2, 10], my: 2 },
    retro: { 0: "Δ = −16 < 0: x² + 4 nunca vale 0.", 2: "x² + 4 = 0 pide x² = −4: no hay real (E-C5).", 1: "Toca el eje y en (0, 4), no el eje x.", nose: NOSE } },
  { id: "c3", puesto: "Puesto de café", q: { a: 1, b: -6, c: 9 }, correcta: "1", vista: { x: [-1, 7], y: [-2, 9], my: 1 },
    retro: { 1: "Δ = 36 − 36 = 0: el vértice toca el eje en x = 3.", 2: "Δ = 0: los dos cortes se juntan en uno, x = 3.", 0: "Δ = 0, no negativo: toca el eje en x = 3.", nose: NOSE } },
  { id: "c4", puesto: "Puesto de camisetas", q: { a: -1, b: 2, c: 3 }, correcta: "2", vista: { x: [-3, 5], y: [-5, 5], my: 1 },
    retro: { 2: "Δ = 4 + 12 = 16 > 0: corta en −1 y en 3.", 1: "Δ = 16 > 0: abre hacia abajo y cruza dos veces.", 0: "Abre hacia abajo desde (1, 4): sí cruza el eje.", nose: NOSE } },
  { id: "c5", puesto: "Puesto de llaveros", q: { a: 2, b: 1, c: 5 }, correcta: "0", vista: { x: [-3, 3], y: [-2, 12], my: 2 },
    retro: { 0: "Δ = 1 − 40 = −39 < 0: no corta el eje x.", 2: "Δ = 1 − 40 < 0: no hay raíces reales.", 1: "Corta el eje y en (0, 5); el eje x, nunca.", nose: NOSE } },
];

const CSS = `
.h05-ficha { padding: 10px 12px; border-radius: 12px; background: #232733; border: 1px solid #3A3F49; flex: 1; min-width: 0; margin-bottom: 16px; }
.h05-ficha p { margin: 0; font: 600 14px/1.3 Geist, Inter, sans-serif; color: #B6BBC5; }
.h05-ficha .fc-ec { text-align: left; font-size: 19px; padding: 2px 0 0; white-space: nowrap; }
.h05-baja { animation: h05-baja 900ms cubic-bezier(.3,.9,.4,1) both; }
@keyframes h05-baja { from { opacity: 0; transform: translateY(-28px); } }
.h05-delta { display: flex; flex-wrap: wrap; gap: 6px 12px; align-items: center; justify-content: center; margin: 6px 0 0; font-size: 17px; }
.h05-delta b { font: 700 12px/1.2 "Geist Mono", monospace; letter-spacing: .06em; text-transform: uppercase; color: #8E94A0; }
.h05-elige .pr-elige { grid-template-columns: 1fr 1fr; }
.h05-elige .pr-elige button { min-height: 56px; font-size: 16px; }
.h05-elige .pr-elige > [role="status"] { grid-column: 1 / -1; }
@media (prefers-reduced-motion: reduce) { .h05-baja { animation: none; } }
`;
const verR = (v) => String(Math.round(v * 100) / 100).replace(".", ",").replace("-", "−");

export default function H05CuantosCortes({ pieza, terminar, onFallo }) {
  const id = pieza?.id ?? "pc-fc-h05-cuantos-cortes";
  const [empezado, setEmpezado] = useState(false);
  const ronda = useRonda(CURVAS.length, terminar);
  const cv = CURVAS[ronda.paso];
  const [ops, setOps] = useState(() => barajar(OPC.slice(0, 3)).concat(OPC[3]));
  const css = CSS_EA + CSS_PR + CSS_DG + CSS_FL + CSS_FC + CSS;

  if (!empezado) {
    return (
      <Portada id={id} css={css} onEmpezar={() => setEmpezado(true)}
        escena={<Escena izq={{ id: "carpa-mesa", alto: 92 }} mascota={<Teo tamano={160} style={{ flex: "none", margin: "0 -4px" }} />} der={{ id: "caja-fuerte", alto: 74 }} alto={214} />}
        papel="coordinador de logística de la delegación"
        contexto="Teo revisa la utilidad de cinco puestos de la feria. Donde la curva corta el eje x, la utilidad es cero: ni gana ni pierde."
        reto="Predice cuántos cortes con el eje x tiene cada curva." />
    );
  }
  const { a, b, c } = cv.q;
  const D = b * b - 4 * a * c;
  const raices = cortesX(cv.q);
  const ok = ronda.resuelto;
  const v = cv.vista;
  function seguir() { setOps(barajar(OPC.slice(0, 3)).concat(OPC[3])); ronda.seguir(); }

  return (
    <div className="of" data-pieza={id}>
      <style>{CSS_OF}{css}</style>
      <Progreso total={CURVAS.length} resultados={ronda.resultados} />
      <Escena mascota={<Teo tamano={66} animo={ok ? "feliz" : "tranquila"} style={{ flex: "none" }} />} alto={112} style={{ justifyContent: "flex-start" }}>
        <div className="h05-ficha of-cae" key={cv.id} data-escena>
          <p className="of-rotulo" style={{ margin: 0 }}>Curva {ronda.paso + 1} de {CURVAS.length}</p>
          <p>Utilidad del {cv.puesto.toLowerCase()} (cifras inventadas)</p>
          <div className="fc-ec"><Formula tex={texCuad(cv.q, "U(x)")} /></div>
        </div>
      </Escena>
      <div key={cv.id + (ok ? "-ok" : "")} className={ok ? "h05-baja" : undefined}>
        <Pizarra x={v.x} y={v.y} marcas={1} marcasY={v.my} alto={220}
          titulo={ok ? `La curva de utilidad: ${raices.length === 0 ? "no corta el eje x" : raices.length === 1 ? `toca el eje x en ${verR(raices[0])}` : `corta el eje x en ${raices.map(verR).join(" y ")}`}` : "Pizarra en blanco: la curva aparece al responder"}
          curvas={ok ? [{ f: cuad(cv.q), color: "s" }] : []}
          puntos={ok ? raices.map((r, k) => ({ id: "r" + k, x: r, y: 0, color: "k", etiqueta: verR(r), dx: raices.length === 2 && k === 0 ? -22 : 8, dy: a > 0 ? 18 : -10 })) : []} />
      </div>
      {ok && (
        <p className="h05-delta of-cae" data-delta>
          <b>discriminante</b>
          <Formula tex={`b^2 - 4ac = ${D} ${D > 0 ? "> 0" : D === 0 ? "= 0" : "< 0"}`} />
          <span style={{ color: "#B6BBC5", fontSize: 14 }}>→ {raices.length === 2 ? "dos cortes" : raices.length === 1 ? "un corte" : "ningún corte"}</span>
        </p>
      )}
      <h2 className="of-consigna">¿Cuántos cortes con el eje x tiene?</h2>
      <div className="h05-elige">
        <Elige key={"e" + cv.id} etiqueta="Cortes con el eje x" correcta={cv.correcta} opciones={ops.map((o) => ({ ...o, retro: cv.retro[o.id] }))}
          onResuelta={({ ok: limpio, eleccion }) => ronda.anotar(cv.id, limpio, eleccion)} onFallo={() => onFallo?.({ item: cv.id })} />
      </div>
      <BotonSeguir ronda={{ ...ronda, seguir }} />
    </div>
  );
}
