/*
 * c1-fun-h05 · ¿CUÁNTO IMPUESTO PAGAS? (Gen) — U6 funciones definidas por secciones. Medio, 25 FP.
 *
 * Ingenio: la campaña propone el impuesto por tramos de U6 (tarifas INVENTADAS, y se dice).
 * Llegan ciudadanos con su ingreso anual. Su ficha aparece sobre la cinta de ingresos (0 a 100
 * millones, pintada en tres tramos con número, color y trazo), en su lugar exacto. El
 * analista hace los dos pasos de U6, en orden: 1) toca la tarjeta del tramo donde cae; 2)
 * escribe T(i) con la regla de ESE tramo. Al acertar, la cuenta aparece escrita con su regla.
 * Errores del plan: E-U4 (evaluar en el tramo equivocado) en c3 y c5; el borde (10 ≤ 10 va al
 * primero; 51 > 50 va al tercero) en c4 y c5; olvidar los 4 fijos del tercer tramo (c3, c5);
 * aplicar el % al ingreso entero y no a «lo que pasa de» (c1).
 * Progresión: interior del tramo 2 → tramo 1 → tramo 3 → borde 10 → justo después de 50.
 * La regla es la MISMA de U6 y los ingresos son otros (30, 60 y 50 ya salieron allí).
 * Respaldo: el procedimiento en dos pasos visibles (Catrambone, 1998, submetas rotuladas);
 * recuperación al escribir el valor (Roediger y Karpicke, 2006).
 */
import { useState } from "react";
import Formula from "../../../../src/mate/Formula.jsx";
import { Recta } from "../../comun/graficos.jsx";
import { BotonSeguir, CSS_C1F, CSS_DG, CSS_EA, CSS_FL, CSS_OF, CSS_PR, Escena, Ilustrado, PAPEL, Portada, PreguntaNumero, Progreso, RetroOF, Teo, useRonda, v } from "./comun-hacer.jsx";

export const TRAMOS = [
  { n: 1, si: "i \\le 10", regla: "T = 0", dice: "no paga", color: "#4FC9E0", trama: "lisa" },
  { n: 2, si: "10 < i \\le 50", regla: "T = 0{,}1\\,(i - 10)", dice: "10 % de lo que pasa de 10", color: "#F592CF", trama: "rayas" },
  { n: 3, si: "i > 50", regla: "T = 4 + 0{,}3\\,(i - 50)", dice: "4 fijos + 30 % de lo que pasa de 50", color: "#F2C14E", trama: "puntos" },
];
export const T = (i) => (i <= 10 ? 0 : i <= 50 ? 0.1 * (i - 10) : 4 + 0.3 * (i - 50));
const tramoDe = (i) => (i <= 10 ? 1 : i <= 50 ? 2 : 3);

export const DATOS = [
  { id: "c1", quien: "Una profesora", i: 25, cuenta: "T(25) = 0{,}1\\,(25 - 10) = 1{,}5",
    malTramo: { 1: "25 es mayor que 10: ya pasó el primer tramo.", 3: "25 no es mayor que 50: no llega al tercero." },
    tipicos: [{ resp: "15", retro: "15 es lo que pasa de 10. Falta el 10 %: 0,1 · 15." }, { resp: "2,5", retro: "El 10 % es de lo que pasa de 10, no de 25." }],
    bien: "Paga 1,5 millones: el 10 % de 15." },
  { id: "c2", quien: "Un estudiante que trabaja", i: 8, cuenta: "T(8) = 0",
    malTramo: { 2: "8 no es mayor que 10: cae en el primer tramo.", 3: "8 está lejos de 50: primer tramo." },
    tipicos: [{ resp: "0,8", retro: "8 ≤ 10: en el primer tramo no se paga." }, { resp: "-0,2", retro: "Esa es la regla del segundo tramo; 8 ≤ 10 no paga." }],
    bien: "8 ≤ 10: primer tramo, paga 0." },
  { id: "c3", quien: "Un médico", i: 80, cuenta: "T(80) = 4 + 0{,}3\\,(80 - 50) = 13",
    malTramo: { 1: "80 es mucho más que 10: mira el último tramo.", 2: "80 es mayor que 50: el segundo tramo acaba en 50." },
    tipicos: [{ resp: "7", retro: "Usaste el segundo tramo. 80 > 50: va el tercero." }, { resp: "9", retro: "0,3 · 30 = 9. Falta sumar los 4 fijos." }, { resp: "24", retro: "El 30 % es de lo que pasa de 50: de 30." }],
    bien: "Paga 4 + 9 = 13 millones." },
  { id: "c4", quien: "Una tendera", i: 10, cuenta: "T(10) = 0",
    malTramo: { 2: "10 no es mayor que 10: el segundo empieza después.", 3: "10 está en el primer tramo: i ≤ 10." },
    tipicos: [{ resp: "1", retro: "10 ≤ 10: primer tramo, no paga." }],
    bien: "10 ≤ 10: justo en el borde, primer tramo. Paga 0." },
  { id: "c5", quien: "Un ingeniero", i: 51, cuenta: "T(51) = 4 + 0{,}3\\,(51 - 50) = 4{,}3",
    malTramo: { 1: "51 es mucho más que 10.", 2: "51 > 50: ya pasó al tercer tramo." },
    tipicos: [{ resp: "4,1", retro: "Esa es la regla del segundo. 51 > 50: tercer tramo." }, { resp: "0,3", retro: "Faltan los 4 fijos del tercer tramo." }, { resp: "19,3", retro: "El 30 % es solo de lo que pasa de 50: de 1." }],
    bien: "Paga 4 + 0,3 = 4,3 millones." },
];

const CSS = `
.h05f-tramos { display: grid; gap: 7px; }
.h05f-tramo { display: grid; grid-template-columns: auto 1fr; gap: 4px 10px; align-items: center; text-align: left; padding: 9px 12px; border-radius: 12px;
  border: 2px solid #3A3F49; border-left: 8px solid var(--c); background: #1B1E24; color: #F4F5F7; cursor: pointer; min-height: 48px; }
.h05f-tramo[data-trama="rayas"] { border-left-style: double; }
.h05f-tramo[data-trama="puntos"] { border-left-style: dotted; }
.h05f-tramo .h05f-n { grid-row: span 2; display: grid; place-items: center; width: 30px; height: 30px; border-radius: 15px; background: var(--c); color: #0d1220; font: 800 16px/1 "Geist Mono", monospace; }
.h05f-tramo .h05f-si { font-size: 15px; } .h05f-tramo .h05f-regla { font-size: 15px; color: #F2C14E; overflow-x: auto; }
.h05f-tramo[data-marca="bien"] { border-color: #4FC2B2; border-left-color: var(--c); background: #183530; }
.h05f-tramo[data-marca="mal"] { border-color: #F28B6A; border-left-color: var(--c); background: #3a2420; }
.h05f-tramo:disabled { cursor: default; opacity: .9; }
.h05f-tramo:focus-visible { outline: 3px solid #F2C14E; outline-offset: 2px; }
.h05f-cinta { padding: 6px 4px 0; border-radius: 14px; background: #151a26; border: 1px solid #3A3F49; }
.h05f-ficha { display: flex; gap: 10px; align-items: center; }
.h05f-cuenta { font-size: 19px; text-align: center; margin: 2px 0; overflow-x: auto; }
`;

export default function H05Impuesto({ pieza, terminar, onFallo }) {
  const id = pieza?.id ?? "c1-fun-h05-impuesto";
  const [empezado, setEmpezado] = useState(false);
  const ronda = useRonda(DATOS.length, terminar);
  const d = DATOS[ronda.paso];
  const [tramo, setTramo] = useState(null);
  const [marcas, setMarcas] = useState({});
  const [fallos, setFallos] = useState(0);
  const [retro, setRetro] = useState(null);
  const css = CSS_OF + CSS_EA + CSS_PR + CSS_DG + CSS_FL + CSS_C1F + CSS;

  if (!empezado) {
    return (
      <Portada id={id} css={css} onEmpezar={() => setEmpezado(true)}
        escena={<Escena izq={{ id: "factura", alto: 86 }} mascota={<Teo tamano={160} style={{ flex: "none", margin: "0 -4px" }} />} der={{ id: "bolsa-dinero", alto: 86 }} alto={214} />}
        papel={PAPEL}
        contexto="La campaña propone un impuesto por tramos (tarifas inventadas). i es el ingreso anual y T el impuesto, ambos en millones."
        reto="Ubica el tramo y calcula cuánto paga cada uno." />
    );
  }

  const correcto = tramoDe(d.i);
  function tocar(n) {
    if (tramo) return;
    if (n === correcto) { setMarcas({ [n]: "bien" }); setTramo(n); setRetro(null); return; }
    setFallos((f) => f + 1); onFallo?.({ item: d.id });
    setMarcas((m) => ({ ...m, [n]: "mal" })); setRetro({ estado: "mal", texto: d.malTramo[n] });
  }
  function seguir() { setTramo(null); setMarcas({}); setFallos(0); setRetro(null); ronda.seguir(); }
  const tr = TRAMOS[correcto - 1];

  return (
    <div className="of" data-pieza={id}>
      <style>{css}</style>
      <Progreso total={DATOS.length} resultados={ronda.resultados} />
      <Escena mascota={<Teo tamano={92} animo={ronda.resuelto ? "feliz" : "tranquila"} style={{ flex: "none" }} />} der={{ id: "factura", alto: 58, abajo: 24 }} alto={112} style={{ justifyContent: "flex-start" }}>
        <div style={{ paddingBottom: 30, minWidth: 0, flex: 1 }}>
          <p className="of-rotulo">Ciudadano {ronda.paso + 1} de {DATOS.length}</p>
          <p className="of-texto" style={{ fontSize: 15, marginTop: 4 }}>{d.quien} gana <b>i = {v(d.i)}</b> millones al año.</p>
        </div>
      </Escena>
      <div className="h05f-cinta" key={d.id}>
        <div className="c1 dg-lienzo">
          <Recta min={0} max={100} marcas={10} rotulos={[0, 10, 50, 100]} alto={86}
            titulo={`Cinta de ingresos de 0 a 100 en tres tramos; la ficha está en ${d.i}`}
            tramos={[{ a: 0, b: 10, ac: true, bc: true, color: TRAMOS[0].color }, { a: 10, b: 50, ac: false, bc: true, color: TRAMOS[1].color }, { a: 50, b: 100, ac: false, bc: false, color: TRAMOS[2].color, sigue: true }]}
            puntos={[{ id: "i", x: d.i, color: "#F4F5F7", etiqueta: `i = ${v(d.i)}` }]} />
        </div>
        <p className="fl-ley" aria-hidden="true">{TRAMOS.map((t) => <span key={t.n}><i style={{ borderColor: t.color }} data-guion={t.n === 3 ? "1" : undefined} />tramo {t.n}</span>)}</p>
      </div>
      {!tramo && <h2 className="of-consigna">Paso 1: ¿en qué tramo cae {v(d.i)}?</h2>}
      <div className="h05f-tramos" role="group" aria-label="Los tres tramos del impuesto">
        {TRAMOS.map((t) => (
          <button key={t.n} type="button" className="h05f-tramo" style={{ "--c": t.color }} data-trama={t.trama} data-opcion={"t" + t.n} data-marca={marcas[t.n]}
            disabled={!!tramo || fallos >= 3} onClick={() => tocar(t.n)} aria-label={`Tramo ${t.n}: si ${t.si.replace(/\\le/g, "≤")}, ${t.dice}`}>
            <span className="h05f-n" aria-hidden="true">{t.n}</span>
            <span className="h05f-si" aria-hidden="true">si <Formula tex={t.si} /></span>
            <span className="h05f-regla" aria-hidden="true"><Formula tex={t.regla} /></span>
          </button>
        ))}
      </div>
      {!tramo && <RetroOF estado={retro?.estado}>{retro?.texto}</RetroOF>}
      {tramo && (
        <>
          <RetroOF estado="bien">{`Tramo ${tramo}: ${tr.dice}.`}</RetroOF>
          <h2 className="of-consigna">Paso 2: ¿cuánto vale T({v(d.i)})?</h2>
          <PreguntaNumero key={"q" + d.id} pedida={Math.round(T(d.i) * 100) / 100} tipicos={d.tipicos} retroBien={d.bien} etiqueta={`T(${d.i}) en millones`} conFraccion={false}
            onResuelta={({ ok, respuesta }) => ronda.anotar(d.id, ok && fallos === 0, respuesta)} onFallo={() => onFallo?.({ item: d.id })} />
          {ronda.resuelto && <p className="h05f-cuenta of-cae" aria-label={d.cuenta}><Formula tex={d.cuenta} /></p>}
        </>
      )}
      <BotonSeguir ronda={{ ...ronda, seguir }} />
    </div>
  );
}
