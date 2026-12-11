/*
 * pc-de-h12 · REPASO MEZCLADO T6–T8 (Gen) — práctica intercalada. Medio, 25 FP.
 *
 * Ingenio: la víspera de la cumbre, Teo deja seis tarjetas mezcladas en el tablero:
 * ecuaciones (T6), proporciones (T7) y desigualdades (T8). Cada tarjeta dice de qué tipo
 * es, pero no cómo se resuelve. El par r2 / r4 es a propósito la MISMA expresión:
 * x² − 5x + 6 = 0 da dos puntos; x² − 5x + 6 ≤ 0 da el pedazo entre ellos. La recta lo
 * muestra junto (D3: una desigualdad no tiene una respuesta, tiene un pedazo de recta).
 * Respaldo: práctica intercalada y espaciada (Rohrer y Taylor, 2007; M3 de la skill);
 * contraste ecuación / desigualdad sobre la misma expresión (Schwartz et al., 2011).
 */
import { useState } from "react";
import Formula from "../../../../src/mate/Formula.jsx";
import { CSS_SO, PreguntaSoluciones } from "../../ecuaciones/piezas/comun/soluciones.jsx";
import { BotonSeguir, CSS_DG, CSS_EA, CSS_OF, CSS_PR, Escena, Hoja, Portada, PreguntaConjunto, PreguntaNumero, Progreso, RectaConjunto, RetroOF, T, Teo, leer, useRonda } from "./comun/intervalos.jsx";

export const TARJETAS = [
  { id: "r1", tipo: "Desigualdad", tema: "T8", objeto: "bolsa-dinero", ctx: "Lo que queda de viáticos, 2x − 3, debe ser menor que 7.", tex: "2x - 3 < 7", modo: "conjunto", pedida: "(-∞,5)",
    tipicos: [{ resp: "(5,∞)", retro: "Se divide entre 2, positivo: no se voltea." }], bien: "2x < 10 → x < 5.", recta: { min: 0, max: 8, rot: [0, 2, 4, 5, 6, 8] } },
  { id: "r2", tipo: "Ecuación", tema: "T6", objeto: "tablero-corcho", ctx: "El ancho x de la tarima, en metros, cumple x² − 5x + 6 = 0.", tex: "x^2 - 5x + 6 = 0", modo: "soluciones", pedida: [2, 3],
    falta: { 2: "Falta x = 2: (x − 2)(x − 3) = 0 da dos.", 3: "Falta x = 3: (x − 2)(x − 3) = 0 da dos." }, bien: "(x − 2)(x − 3) = 0: x = 2 o x = 3." },
  { id: "r3", tipo: "Proporción", tema: "T7", objeto: "canasta", ctx: "4 delegados comen 6 kg de arroz en la semana. Van 10 delegados.", tex: "\\tfrac{4}{6} = \\tfrac{10}{x}", modo: "numero", pedida: 15, pregunta: "¿Cuántos kg de arroz para 10?",
    tipicos: [{ resp: "12", retro: "6 + 6 no: es proporcional. 6 ÷ 4 = 1,5 kg por delegado." }, { resp: "8", retro: "Va al revés: más delegados, más arroz." }], bien: "1,5 kg por delegado × 10 = 15 kg." },
  { id: "r4", tipo: "Desigualdad", tema: "T8", objeto: "tablero-corcho", ctx: "Misma tarima: el costo extra, x² − 5x + 6, no puede ser positivo.", tex: "x^2 - 5x + 6 \\le 0", modo: "conjunto", pedida: "[2,3]",
    tipicos: [{ resp: "(-∞,2]∪[3,∞)", retro: "Ahí el producto es +. Se pide ≤ 0: entre los cortes." }, { resp: "(2,3)", retro: "En 2 y 3 vale 0, y ≤ 0 lo incluye." }], bien: "Entre 2 y 3, con los dos. La ecuación daba solo los puntos.",
    recta: { min: 0, max: 5, rot: [0, 1, 2, 3, 4, 5], puntosEc: [2, 3] } },
  { id: "r5", tipo: "Ecuación", tema: "T6", objeto: "calculadora", ctx: "Dos cotizaciones: 3x − 4 y 2x + 5. ¿Cuándo cuestan lo mismo?", tex: "3x - 4 = 2x + 5", modo: "numero", pedida: 9, pregunta: "¿Cuánto vale x?",
    tipicos: [{ resp: "1", retro: "−4 pasa sumando: x = 5 + 4 = 9." }], bien: "Restas 2x y sumas 4: x = 9." },
  { id: "r6", tipo: "Proporción", tema: "T7", objeto: "sobre-boleto", ctx: "La entrada al foro subió de 80 a 100 mil pesos.", tex: "\\tfrac{100 - 80}{80} \\cdot 100", modo: "numero", pedida: 25, pregunta: "¿Qué porcentaje subió?",
    tipicos: [{ resp: "20", retro: "20 es lo que subió en pesos; en % es 20 de 80." }, { resp: "80", retro: "80 es el precio de antes: 20 ÷ 80 = 0,25." }], bien: "20 de 80 es 25 %." },
];

const CSS = CSS_SO + `
.h12-tarjeta { display: grid; gap: 6px; }
.h12-chip { justify-self: start; padding: 3px 10px; border-radius: 999px; font: 700 12px/1.3 "Geist Mono", monospace; letter-spacing: .06em; text-transform: uppercase; border: 1.5px solid; }
.h12-ctx { margin: 0; font-size: 15px; line-height: 1.4; color: #2a2f38; }
.h12-tex { font-size: 23px; text-align: center; }
`;
const CHIP = { Desigualdad: { c: T.sol, f: "solid" }, "Ecuación": { c: T.dos, f: "dashed" }, "Proporción": { c: T.cte, f: "dotted" } };

export default function H12RepasoMezclado({ pieza, terminar, onFallo }) {
  const id = pieza?.id ?? "pc-de-h12-repaso-mezclado";
  const [empezado, setEmpezado] = useState(false);
  const ronda = useRonda(TARJETAS.length, terminar);
  const t = TARJETAS[ronda.paso];

  if (!empezado) {
    return (
      <Portada id={id} css={CSS_EA + CSS_PR + CSS_DG + CSS} onEmpezar={() => setEmpezado(true)}
        escena={<Escena izq={{ id: "tablero-corcho", alto: 92 }} mascota={<Teo tamano={160} style={{ flex: "none", margin: "0 -4px" }} />} der={{ id: "portapapeles", alto: 80 }} alto={214} />}
        papel="coordinador de logística de la delegación"
        contexto="Es la víspera de la cumbre. Teo dejó seis tarjetas mezcladas: ecuaciones, proporciones y desigualdades. Cada una se resuelve distinto."
        reto="Resuelve cada tarjeta del tablero." />
    );
  }
  const chip = CHIP[t.tipo];
  const anotar = ({ ok, respuesta }) => ronda.anotar(t.id, ok, respuesta);
  const fallo = () => onFallo?.({ item: t.id });

  return (
    <div className="of" data-pieza={id}>
      <style>{CSS_OF}{CSS_EA}{CSS_PR}{CSS_DG}{CSS}</style>
      <Progreso total={TARJETAS.length} resultados={ronda.resultados} />
      <Escena mascota={<Teo tamano={100} animo={ronda.resuelto ? "feliz" : "tranquila"} style={{ flex: "none" }} />} der={{ id: t.objeto, alto: 62, abajo: 24 }} alto={118} style={{ justifyContent: "flex-start" }}>
        <div style={{ paddingBottom: 30, flex: 1 }}><p className="of-rotulo">Tarjeta {ronda.paso + 1} de {TARJETAS.length}</p><p className="of-texto" style={{ fontSize: 14.5, marginTop: 4 }}>Cifras inventadas.</p></div>
      </Escena>
      <Hoja key={t.id}>
        <div className="h12-tarjeta">
          <span className="h12-chip" style={{ color: "#121418", borderColor: chip.c, borderStyle: chip.f, background: `${chip.c}33` }}>{t.tipo} · {t.tema}</span>
          <p className="h12-ctx">{t.ctx}</p>
          <div className="h12-tex"><Formula tex={t.tex} /></div>
        </div>
      </Hoja>
      {!ronda.resuelto && <h2 className="of-consigna">{t.modo === "conjunto" ? "¿Qué valores de x cumplen?" : t.modo === "soluciones" ? "Escribe todas las soluciones." : t.pregunta}</h2>}
      {t.modo === "conjunto" && !ronda.resuelto && <PreguntaConjunto key={"q" + t.id} pedida={t.pedida} tipicos={t.tipicos} retroBien={t.bien} etiqueta="El conjunto" onResuelta={anotar} onFallo={fallo} />}
      {t.modo === "soluciones" && !ronda.resuelto && <PreguntaSoluciones key={"q" + t.id} pedida={t.pedida} falta={t.falta} retroBien={t.bien} etiqueta="Soluciones" onResuelta={anotar} onFallo={fallo} />}
      {t.modo === "numero" && !ronda.resuelto && <PreguntaNumero key={"q" + t.id} pedida={t.pedida} tipicos={t.tipicos} retroBien={t.bien} etiqueta={t.pregunta} onResuelta={anotar} onFallo={fallo} />}
      {ronda.resuelto && <RetroOF estado="bien">{t.bien}</RetroOF>}
      {ronda.resuelto && t.recta && (
        <div className="dg-pizarra of-cae" data-escena>
          {t.recta.puntosEc && <p className="of-rotulo" style={{ margin: "2px 6px" }}>● la ecuación (tarjeta 2) · ▬ la desigualdad</p>}
          <RectaConjunto min={t.recta.min} max={t.recta.max} rotulos={t.recta.rot} partes={leer(t.pedida).partes}
            puntos={(t.recta.puntosEc ?? []).map((x) => ({ id: "e" + x, x, color: "s", etiqueta: `x = ${x}` }))} />
        </div>
      )}
      <BotonSeguir ronda={ronda} />
    </div>
  );
}
