/*
 * c1-des-h01 · EL UMBRAL EN LA RECTA (Gen) — D1 intervalos. Fácil, 10 FP.
 *
 * Ingenio: Teo trae cuatro reglas de la jornada electoral (cifras de ejemplo). Por cada
 * regla llegan cinco casos reales del escrutinio sobre la recta (partidos, votantes,
 * horas, saldos). Paso 1: el analista TOCA los casos que cumplen la regla; el caso del
 * borde (justo 3 %, justo 18 años, justo las 16:00) es el que decide corchete o paréntesis.
 * Paso 2: escribe la regla en notación de intervalo. Al final, el escrutinio: el conjunto
 * pintado y cada caso con ✓ o ✗ encima.
 * Idea del plan (D1): la respuesta no es un número, es un pedazo de recta; punto lleno ↔
 * corchete, hueco ↔ paréntesis, ∞ siempre abierto (E-D6).
 * Distinto de Precálculo h01 (allí se arrastran los extremos): aquí se decide caso por caso
 * y el borde se descubre tocando, antes de escribir.
 * Progresión: un tope a la izquierda → hasta ∞ → dos topes (uno abierto) → hacia −∞.
 * Respaldo: contrastar ejemplos y no-ejemplos junto al borde de la categoría (Tennyson y
 * Cocchiarella, 1986); práctica de recuperación al escribir (Roediger y Karpicke, 2006).
 */
import { useState } from "react";
import BarraAccion from "../../../../src/materias/BarraAccion.jsx";
import Formula from "../../../../src/mate/Formula.jsx";
import { BotonSeguir, CSS_C1H, CSS_DG, CSS_EA, CSS_OF, CSS_PR, Escena, Escrutinio, Ilustrado, PAPEL, Portada, PreguntaConjunto, Progreso, RetroOF, Teo, dentro, pedidaDe, useRonda } from "./comun-hacer.jsx";
import { Recta } from "../../comun/graficos.jsx";

export const REGLAS = [
  { id: "r1", objeto: "marcador-estadio", titulo: "Personería del partido", regla: "Un partido conserva la personería con al menos el 3 % de los votos.",
    tex: "3 \\le p \\le 100", v: "p", min: 0, max: 10, marcas: 1, pedida: "[3,100]", unidad: " %",
    casos: [{ x: 1.5, rot: "1,5 %" }, { x: 2.9, rot: "2,9 %" }, { x: 3, rot: "3 %" }, { x: 4.5, rot: "4,5 %" }, { x: 8, rot: "8 %" }],
    borde: "Justo 3 % es «al menos 3»: sí conserva.", casi: "2,9 % se queda corto: no llega al 3 %.",
    tipicos: [{ resp: "(3,100]", retro: "Con 3 % sí conserva: corchete en el 3." }, { resp: "[3,∞)", retro: "Un porcentaje no pasa de 100: el tope es 100." }] },
  { id: "r2", objeto: "urna-vidrio", titulo: "Edad para votar", regla: "En esta elección vota quien tenga 18 años o más.",
    tex: "e \\ge 18", v: "e", min: 14, max: 26, marcas: 1, pedida: "[18,∞)", unidad: " años",
    casos: [{ x: 16, rot: "16 años" }, { x: 17, rot: "17 años" }, { x: 18, rot: "18 años" }, { x: 21, rot: "21 años" }, { x: 25, rot: "25 años" }],
    borde: "Con 18 años ya vota: el 18 entra.", casi: "17 años todavía no alcanza.",
    tipicos: [{ resp: "(18,∞)", retro: "El que cumple 18 vota: corchete en el 18." }, { resp: "[18,∞]", retro: "∞ no es una edad que se alcance: paréntesis junto a ∞." }, { resp: "(-∞,18]", retro: "Al revés: votan los de 18 y MÁS, hacia la derecha." }] },
  { id: "r3", objeto: "reloj-pared", titulo: "Horario de la jornada", regla: "Se vota desde las 8:00; a las 16:00 se cierran las mesas.",
    tex: "8 \\le h < 16", v: "h", min: 6, max: 18, marcas: 1, pedida: "[8,16)", unidad: "",
    casos: [{ x: 7.5, rot: "7:30" }, { x: 8, rot: "8:00" }, { x: 12, rot: "12:00" }, { x: 16, rot: "16:00" }, { x: 17, rot: "17:00" }],
    borde: "A las 8:00 ya se vota; a las 16:00 ya cerró.", casi: "7:30 es antes de abrir: no entra.",
    tipicos: [{ resp: "[8,16]", retro: "A las 16:00 ya cerraron: paréntesis en el 16." }, { resp: "(8,16)", retro: "A las 8:00 ya se vota: corchete en el 8." }] },
  { id: "r4", objeto: "bolsa-dinero", titulo: "Alerta de sobregiro", regla: "Salta la alerta si el saldo de campaña es menor que −2 millones.",
    tex: "s < -2", v: "s", min: -6, max: 4, marcas: 1, pedida: "(-∞,-2)", unidad: "",
    casos: [{ x: -5, rot: "−5 M" }, { x: -3, rot: "−3 M" }, { x: -2, rot: "−2 M" }, { x: -1, rot: "−1 M" }, { x: 2, rot: "2 M" }],
    borde: "−2 no es menor que −2: no salta la alerta.", casi: "−1 está por encima de −2: no salta.",
    tipicos: [{ resp: "(-∞,-2]", retro: "«Menor que −2» deja fuera el −2: paréntesis." }, { resp: "(-2,∞)", retro: "Menor que −2 es más deuda: hacia la izquierda." }] },
];

const CSS = `
.h01c-cartel { display: grid; grid-template-columns: auto 1fr; gap: 10px; align-items: center; padding: 10px 12px; border-radius: 14px;
  background: linear-gradient(180deg, #1c2333, #161b27); border: 1.5px solid #34507a; }
.h01c-cartel p { margin: 0; }
.h01c-regla { font-size: 15.5px; line-height: 1.4; color: #F4F5F7; }
.h01c-tex { font-size: 21px; color: #F2C14E; margin-top: 4px !important; }
.h01c-fichas { display: grid; grid-template-columns: repeat(auto-fit, minmax(84px, 1fr)); gap: 6px; margin-top: 6px; }
.h01c-fichas button { min-height: 48px; border-radius: 12px; border: 1.5px dashed #3A3F49; background: #1B1E24; color: #F4F5F7; font: 700 15px/1.1 Geist, Inter, sans-serif; cursor: pointer; touch-action: manipulation; display: grid; place-items: center; gap: 2px; padding: 4px; }
.h01c-fichas button[aria-pressed="true"] { border-style: solid; border-color: #F2C14E; background: rgba(242,193,78,.14); }
.h01c-fichas button[aria-pressed="true"]::before { content: "✓ entra"; font: 700 11px/1 "Geist Mono", monospace; color: #F2C14E; }
.h01c-fichas button[aria-pressed="false"]::before { content: "toca"; font: 600 11px/1 "Geist Mono", monospace; color: #8E94A0; }
.h01c-fichas button[data-mal="1"] { border-color: #F28B6A; box-shadow: 0 0 0 2px rgba(242,139,106,.45); }
.h01c-fichas button:disabled { cursor: default; }
`;

export default function H01Umbral({ pieza, terminar, onFallo }) {
  const id = pieza?.id ?? "c1-des-h01-umbral";
  const [empezado, setEmpezado] = useState(false);
  const ronda = useRonda(REGLAS.length, terminar);
  const r = REGLAS[ronda.paso];
  const meta = pedidaDe(r.pedida);
  const [sel, setSel] = useState({});
  const [malos, setMalos] = useState({});
  const [elegidos, setElegidos] = useState(false);
  const [fallos, setFallos] = useState(0);
  const [retro, setRetro] = useState(null);

  if (!empezado) {
    return (
      <Portada id={id} css={CSS_EA + CSS_PR + CSS_DG + CSS_C1H + CSS} onEmpezar={() => setEmpezado(true)}
        escena={<Escena izq={{ id: "urna-vidrio", alto: 92 }} mascota={<Teo tamano={160} style={{ flex: "none", margin: "0 -4px" }} />} der={{ id: "marcador-estadio", alto: 96 }} alto={214} />}
        papel={PAPEL}
        contexto="Día de elecciones de Concejo (cifras de ejemplo). Cada regla deja pasar muchos casos: partidos, votantes, horas. El borde decide."
        reto="Toca los casos que cumplen y escribe el intervalo." />
    );
  }

  function tocar(k) {
    if (elegidos) return;
    setRetro(null); setMalos({});
    setSel((s) => ({ ...s, [k]: !s[k] }));
  }
  function comprobarCasos() {
    const m = {};
    r.casos.forEach((c, k) => { if (!!sel[k] !== dentro(meta, c.x)) m[k] = true; });
    const mal = Object.keys(m).map(Number);
    if (!mal.length) { setElegidos(true); setRetro({ estado: "bien", texto: "Esos son. Ahora escribe la regla como intervalo." }); return; }
    setFallos((f) => f + 1); onFallo?.({ item: r.id }); setMalos(m);
    const k = mal[0], c = r.casos[k];
    const esBorde = meta.some((p) => p.a === c.x || p.b === c.x);
    setRetro({ estado: "mal", texto: esBorde ? r.borde : (k === 1 && r.casi) ? r.casi : `${c.rot} ${dentro(meta, c.x) ? "sí cumple: tócalo." : "no cumple: quítalo."}` });
  }
  function seguir() { setSel({}); setMalos({}); setElegidos(false); setFallos(0); setRetro(null); ronda.seguir(); }

  const puntos = r.casos.map((c, k) => ({ id: "c" + k, x: c.x, color: sel[k] ? "k" : "#8E94A0", lleno: !!sel[k], nombre: c.rot }));

  return (
    <div className="of" data-pieza={id}>
      <style>{CSS_OF}{CSS_EA}{CSS_PR}{CSS_DG}{CSS_C1H}{CSS}</style>
      <Progreso total={REGLAS.length} resultados={ronda.resultados} />
      <Escena mascota={<Teo tamano={104} animo={ronda.resuelto ? "feliz" : "tranquila"} style={{ flex: "none" }} />} der={{ id: r.objeto, alto: 70, abajo: 24 }} alto={132} style={{ justifyContent: "flex-start" }}>
        <div style={{ paddingBottom: 30, minWidth: 0, flex: 1 }}>
          <p className="of-rotulo">Regla {ronda.paso + 1} · {r.titulo}</p>
          <p className="of-texto" style={{ fontSize: 14.5, marginTop: 4 }}>Jornada electoral (cifras de ejemplo).</p>
        </div>
      </Escena>
      <div className="h01c-cartel of-cae" key={r.id}>
        <Ilustrado id="megafono" alto={54} />
        <div>
          <p className="h01c-regla">{r.regla}</p>
          <p className="h01c-tex"><Formula tex={r.tex} /></p>
        </div>
      </div>
      <div className="dg-pizarra" data-escena>
        {!ronda.resuelto
          ? (
            <>
              <div className="c1 dg-lienzo"><Recta min={r.min} max={r.max} marcas={r.marcas} puntos={puntos} alto={100} titulo={`Casos de la regla ${ronda.paso + 1} sobre la recta`} /></div>
              <div className="h01c-fichas" role="group" aria-label="Casos del escrutinio">
                {r.casos.map((c, k) => (
                  <button key={r.id + k} type="button" aria-pressed={!!sel[k]} data-caso={k} data-mal={malos[k] ? "1" : undefined} disabled={elegidos} onClick={() => tocar(k)}>{c.rot}</button>
                ))}
              </div>
            </>
          )
          : <Escrutinio min={r.min} max={r.max} marcas={r.marcas} partes={meta} casos={r.casos} />}
      </div>
      {!elegidos && <h2 className="of-consigna">¿Qué casos cumplen la regla? Tócalos.</h2>}
      {!elegidos && <RetroOF estado={retro?.estado}>{retro?.texto}</RetroOF>}
      {!elegidos && <BarraAccion><button type="button" className="of-boton of-boton--primario" onClick={comprobarCasos} data-comprobar-casos>Comprobar los casos</button></BarraAccion>}
      {elegidos && !ronda.resuelto && (
        <>
          <RetroOF estado="bien">{retro?.texto}</RetroOF>
          <h2 className="of-consigna">Escribe la regla en notación de intervalo.</h2>
          <PreguntaConjunto key={"q" + r.id} pedida={r.pedida} tipicos={r.tipicos} variable={r.v} soloIntervalo etiqueta="El intervalo"
            retroBien="El borde manda: lleno es corchete, hueco es paréntesis."
            onResuelta={({ ok, respuesta }) => ronda.anotar(r.id, ok && fallos === 0, respuesta)} onFallo={() => onFallo?.({ item: r.id })} />
        </>
      )}
      {ronda.resuelto && <RetroOF estado="bien">Escrutinio: el intervalo deja pasar justo los casos ✓.</RetroOF>}
      <BotonSeguir ronda={{ ...ronda, seguir }} />
    </div>
  );
}
