/*
 * pc-fc-h11 · REPASO MEZCLADO T8–T10 (Gen) — práctica intercalada. Medio, 25 FP.
 *
 * Ingenio: la noche antes de cerrar la feria, Teo repasa con el coordinador siete cuentas
 * sueltas del informe: una desigualdad cuadrática (T8), una recta y una evaluación (T9) y
 * vértice, máximo, cortes y rango (T10), MEZCLADAS. Cada ítem trae el campo que pide su
 * respuesta (número, punto, conjunto o recta), así que el estudiante reconoce el tipo sin
 * que se lo digan; el tema va en una etiqueta pequeña.
 * Errores de los planes: E-C3 (r1), E-C6 (r4), E-C7 (r7), Δ = 0 leído como dos cortes (r6);
 * corchete en las raíces de una desigualdad estricta (r2, T8); m y b al revés (r3, T9);
 * −(−3) mal (r5, T9).
 * Respaldo: práctica intercalada y espaciada (Rohrer y Taylor, 2007; M3 de la skill).
 */
import { useState } from "react";
import { PreguntaRecta } from "../../funciones-lineales/piezas/comun/rectas.jsx";
import { BotonSeguir, CSS_DG, CSS_EA, CSS_FC, CSS_FL, CSS_OF, CSS_PR, Escena, Portada, PreguntaConjunto, PreguntaNumero, PreguntaPunto, Progreso, RetroOF, Teo, useRonda } from "./comun/parabolas.jsx";

export const ITEMS = [
  { id: "r1", tema: "T10 · vértice", objeto: "carpeta-documento", texto: "La curva del costo del transporte es C(x) = x² − 8x + 20.", pregunta: "Escribe el vértice (h, k) de C.", tipo: "punto", x: 4, y: 4,
    tipicos: [{ x: -4, y: 68, retro: "−(−8)/2 = 4, positivo (E-C3)." }, { x: 4, y: 20, retro: "20 es c. k = C(4) = 16 − 32 + 20." }], bien: "h = 8/2 = 4; C(4) = 16 − 32 + 20 = 4." },
  { id: "r2", tema: "T8 · desigualdad", objeto: "caja-fuerte", texto: "La utilidad U(x) = x² − 4x es negativa entre sus raíces, 0 y 4.", pregunta: "Escribe el conjunto donde U(x) < 0.", tipo: "conjunto", pedida: "(0,4)", v: "x",
    tipicos: [{ resp: "[0,4]", retro: "En 0 y 4 vale cero, no negativo: paréntesis." }, { resp: "(-∞,0)∪(4,∞)", retro: "Abre hacia arriba: es negativa entre las raíces." }], bien: "x(x − 4) < 0 entre las raíces: (0, 4)." },
  { id: "r3", tema: "T9 · recta", objeto: "encuadernadora", texto: "La imprenta cobra 120 mil de montaje y 3 mil por cada memoria.", pregunta: "Escribe la recta del costo y según x.", tipo: "recta", m: 3, b: 120, mostrar: "y = 3x + 120",
    tipicos: [{ m: 120, b: 3, retro: "Al revés: 3 es la pendiente y 120 el corte." }, { m: 3, b: 0, retro: "Falta el montaje: corta el eje y en 120." }], bien: "m = 3, b = 120: y = 3x + 120." },
  { id: "r4", tema: "T10 · máximo", objeto: "bolsa-dinero", texto: "El ingreso de la feria es I(x) = −x² + 10x (cientos de miles).", pregunta: "¿Cuál es el ingreso máximo?", tipo: "numero", pedida: 25,
    tipicos: [{ resp: "5", retro: "5 es la x; el máximo es I(5) = 25 (E-C6)." }, { resp: "75", retro: "−x² con x = 5 es −25: −25 + 50." }], bien: "h = 5; I(5) = −25 + 50 = 25." },
  { id: "r5", tema: "T9 · evaluar", objeto: "sumadora", texto: "La sumadora usa la regla f(x) = 2x² − x.", pregunta: "¿Cuánto vale f(−3)?", tipo: "numero", pedida: 21,
    tipicos: [{ resp: "15", retro: "−(−3) es +3: 18 + 3." }, { resp: "-21", retro: "(−3)² = +9; 2 · 9 = 18, más 3." }, { resp: "39", retro: "Es 2 · (−3)² = 18, no (2 · (−3))² = 36." }], bien: "2(−3)² − (−3) = 18 + 3 = 21." },
  { id: "r6", tema: "T10 · cortes", objeto: "mesa-tazas", texto: "La utilidad del café es U(x) = x² + 2x + 1.", pregunta: "¿Cuántos cortes con el eje x tiene U?", tipo: "numero", pedida: 1,
    tipicos: [{ resp: "2", retro: "Δ = 4 − 4 = 0: los dos cortes se juntan en uno." }, { resp: "0", retro: "Δ = 0, no negativo: toca el eje en x = −1." }], bien: "Δ = 2² − 4 = 0: un corte, x = −1." },
  { id: "r7", tema: "T10 · rango", objeto: "sobre-boleto", texto: "El costo de los pasajes es C(x) = 2(x + 1)² + 3.", pregunta: "Escribe el rango de C en intervalo.", tipo: "conjunto", pedida: "[3,∞)", v: "y",
    tipicos: [{ resp: "[-1,∞)", retro: "Usaste h; el rango va desde k = 3 (E-C7)." }, { resp: "(3,∞)", retro: "C vale 3 en x = −1: corchete." }, { resp: "(-∞,3]", retro: "a = 2 > 0: abre hacia arriba, desde 3." }], bien: "Mínimo k = 3, abre hacia arriba: [3, ∞)." },
];

const CSS = `
.h11-caso { padding: 10px 12px; border-radius: 12px; background: #F6F1E7; color: #1c2a5c; box-shadow: 0 8px 20px rgba(0,0,0,.35); }
.h11-caso p { margin: 0; font: 600 15.5px/1.4 Geist, Inter, sans-serif; }
.h11-tag { display: inline-block; margin-bottom: 4px; padding: 2px 8px; border-radius: 6px; background: #1c2a5c; color: #F6F1E7; font: 700 11.5px/1.3 "Geist Mono", monospace; text-transform: uppercase; letter-spacing: .05em; }
`;

export default function H11RepasoMezclado({ pieza, terminar, onFallo }) {
  const id = pieza?.id ?? "pc-fc-h11-repaso-mezclado";
  const [empezado, setEmpezado] = useState(false);
  const ronda = useRonda(ITEMS.length, terminar);
  const it = ITEMS[ronda.paso];
  const css = CSS_EA + CSS_PR + CSS_DG + CSS_FL + CSS_FC + CSS;

  if (!empezado) {
    return (
      <Portada id={id} css={css} onEmpezar={() => setEmpezado(true)}
        escena={<Escena izq={{ id: "calendario-pared", alto: 84 }} mascota={<Teo tamano={160} style={{ flex: "none", margin: "0 -4px" }} />} der={{ id: "maleta", alto: 76 }} alto={214} />}
        papel="coordinador de logística de la delegación"
        contexto="La noche antes de cerrar la feria, Teo repasa siete cuentas sueltas del informe: desigualdades, rectas y parábolas, todas mezcladas."
        reto="Resuelve cada cuenta con su respuesta." />
    );
  }
  const anotar = ({ ok, respuesta }) => ronda.anotar(it.id, ok, respuesta);
  const fallo = () => onFallo?.({ item: it.id });

  return (
    <div className="of" data-pieza={id}>
      <style>{CSS_OF}{css}</style>
      <Progreso total={ITEMS.length} resultados={ronda.resultados} />
      <Escena mascota={<Teo tamano={96} animo={ronda.resuelto ? "feliz" : "tranquila"} style={{ flex: "none" }} />} der={{ id: it.objeto, alto: 62, abajo: 24 }} alto={118} style={{ justifyContent: "center" }} />
      <div className="h11-caso of-cae" key={it.id} data-escena>
        <span className="h11-tag">{it.tema}</span>
        <p>{it.texto} <span style={{ color: "#565C66", fontWeight: 500 }}>(Cifras inventadas.)</span></p>
      </div>
      {!ronda.resuelto && (
        <>
          <h2 className="of-consigna">{it.pregunta}</h2>
          {it.tipo === "numero" && <PreguntaNumero key={"q" + it.id} pedida={it.pedida} tipicos={it.tipicos} retroBien={it.bien} conFraccion={false} etiqueta={it.pregunta} onResuelta={anotar} onFallo={fallo} />}
          {it.tipo === "conjunto" && <PreguntaConjunto key={"q" + it.id} pedida={it.pedida} tipicos={it.tipicos} retroBien={it.bien} variable={it.v} soloIntervalo={it.v === "y"} etiqueta={it.pregunta} onResuelta={anotar} onFallo={fallo} />}
          {it.tipo === "punto" && <PreguntaPunto key={"q" + it.id} x={it.x} y={it.y} tipicos={it.tipicos} retroBien={it.bien} onResuelta={anotar} onFallo={fallo} />}
          {it.tipo === "recta" && <PreguntaRecta key={"q" + it.id} m={it.m} b={it.b} tipicos={it.tipicos} retroBien={it.bien} mostrar={it.mostrar} onResuelta={anotar} onFallo={fallo} />}
        </>
      )}
      {ronda.resuelto && <RetroOF estado="bien">{it.bien}</RetroOF>}
      <BotonSeguir ronda={ronda} />
    </div>
  );
}
