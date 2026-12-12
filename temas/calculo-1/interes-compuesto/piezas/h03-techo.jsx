/*
 * c1-int-h03 · EL TECHO DE LA CAPITALIZACIÓN (Gen) — I3 capitalización continua A = Peʳᵗ. Medio, 25 FP.
 *
 * Ingenio: simulador con control. Un banco le ofrece al país capitalizar su ahorro «cada vez más
 * seguido». El analista mueve el deslizador de frecuencia (anual → semestral → trimestral →
 * mensual → diaria → cada hora) y ve en vivo dos cosas: el monto A de esa frecuencia (número
 * grande junto a la alcancía) y un punto nuevo en la pizarra por cada frecuencia probada. Los
 * puntos suben cada vez MENOS: se amontonan bajo una línea que aún tiene un «?». Cuando ya probó
 * hasta la diaria, se le pide escribir ese techo: P·eʳᵗ. Al acertar, la línea del techo aparece
 * a guiones justo encima de los puntos, con su valor: más seguido nunca pasa el techo.
 * Concepto (plan I3): capitalizar más seguido NO hace crecer sin límite; se acerca a Peʳᵗ.
 * Errores: usar la fórmula anual (P(1 + r)ᵗ), r sin pasar a decimal, eᵗ sin la r, olvidar P.
 * Ejemplo que se retira (M4): c1 trae A = P e^{rt} con números, c2 con letras, c3 nada.
 * Progresión: números redondos (c1) → tasa de una cifra y más años (c2) → tasa con decimal (c3).
 * Hilo: el ahorro del fondo del país (plan §1, el fondo); mismo papel de analista.
 * Respaldo: aprendizaje por exploración guiada con simulación (de Jong y van Joolingen, 1998);
 * predecir y luego ver (el techo con «?» es una pregunta abierta antes de la revelación).
 */
import { useState } from "react";
import Formula from "../../../../src/mate/Formula.jsx";
import { BotonSeguir, CSS_DG, CSS_EA, CSS_EO, CSS_FL, CSS_IC, CSS_OF, CSS_PR, EscenaM, IlustradoM, NOMBRE_N, OTRO, PAPEL, Pizarra, Portada, PreguntaAprox, Progreso, Teo, d, monto, texMonto, useRonda } from "./comun-hacer.jsx";

const NS = [1, 2, 4, 12, 365, 8760];
const DIARIA = 4;
const CORTO = ["año", "sem.", "trim.", "mes", "día", "hora"];

export const CASOS = [
  { id: "c1", P: 50, tasa: 12, t: 5, guia: texMonto({ P: 50, r: 0.12, n: Infinity, t: 5 }) },
  { id: "c2", P: 120, tasa: 7, t: 8, guia: texMonto({ n: Infinity }) },
  { id: "c3", P: 400, tasa: 4.5, t: 12, guia: null },
].map((c) => {
  const r = c.tasa / 100; const techo = c.P * Math.exp(r * c.t);
  return {
    ...c, r, techo,
    tipicos: [
      { valor: c.P * (1 + r) ** c.t, retro: `Esa es la anual, el punto más bajo. El techo usa e: ${c.P}·e^(${String(r).replace(".", ",")}·${c.t}).` },
      { valor: c.P * Math.exp(c.t), tol: c.P * Math.exp(c.t) * 0.01, retro: "Falta la r en el exponente: es e^(r·t), no eᵗ." },
      { valor: Math.exp(r * c.t), retro: `Eso es solo e^(rt). Falta multiplicar por P = ${c.P}.` },
      { valor: 1e15, tol: 1e15 - (c.P * 20), retro: `Usaste r = ${String(c.tasa).replace(".", ",")}. El ${String(c.tasa).replace(".", ",")} % es ${String(r).replace(".", ",")}.` },
      OTRO("Ese no es. El techo es A = P·e^(r·t), con r en decimal."),
    ],
    bien: `A = ${c.P}·e^(${String(r).replace(".", ",")}·${c.t}) ≈ ${d(techo, 1)}: ninguna frecuencia lo pasa.`,
  };
});

const CSS_H03 = `
.ic-medidor { display: grid; grid-template-columns: auto 1fr; gap: 10px; align-items: center; padding: 8px 12px; border-radius: 14px;
  background: linear-gradient(180deg, #1c2333, #161b27); border: 1.5px solid #34507a; }
.ic-medidor p { margin: 0; }
.ic-monto { font: 800 30px/1.1 "Geist Mono", monospace; color: #B9A4FF; font-variant-numeric: tabular-nums; }
.ic-frec { font: 700 13px/1.3 "Geist Mono", monospace; letter-spacing: .06em; text-transform: uppercase; color: #F2C14E; }
.ic-deslizador { display: grid; gap: 4px; padding: 6px 4px 0; }
.ic-deslizador input { width: 100%; height: 44px; accent-color: #6F86FF; touch-action: manipulation; }
.ic-paradas { display: grid; grid-template-columns: repeat(6, minmax(0, 1fr)); font: 600 11.5px/1.2 Geist, sans-serif; color: #C9CED6; text-align: center; }
.ic-paradas span[data-vista="1"] { color: #F4F5F7; font-weight: 800; }
`;

export default function H03Techo({ pieza, terminar, onFallo }) {
  const id = pieza?.id ?? "c1-int-h03-techo";
  const [empezado, setEmpezado] = useState(false);
  const ronda = useRonda(CASOS.length, terminar);
  const c = CASOS[ronda.paso];
  const [k, setK] = useState(0);
  const [vistas, setVistas] = useState([0]);
  const listo = ronda.resuelto;
  const css = CSS_OF + CSS_EA + CSS_PR + CSS_DG + CSS_FL + CSS_EO + CSS_IC + CSS_H03;

  if (!empezado) {
    return (
      <Portada id={id} css={css} onEmpezar={() => setEmpezado(true)}
        escena={<EscenaM izq={{ id: "alcancia", alto: 80 }} mascota={<Teo tamano={160} style={{ flex: "none", margin: "0 -4px" }} />} der={{ id: "frasco-banco", alto: 96 }} alto={214} />}
        papel={PAPEL}
        contexto="Un banco ofrece capitalizar el ahorro del país cada vez más seguido: cada mes, cada día, cada hora. Cifras de ejemplo."
        reto="Mueve la frecuencia y encuentra el techo del monto." />
    );
  }

  const A = (j) => monto(c.P, c.r, NS[j], c.t);
  const lo = A(0); const span = c.techo - lo;
  const y = [Math.floor(lo - span * 0.6), Math.ceil(c.techo + span * 0.6)];
  const paso = Math.max(1, Math.round((y[1] - y[0]) / 4));
  const puedePreguntar = Math.max(...vistas) >= DIARIA;
  function mover(j) { setK(j); setVistas((v) => (v.includes(j) ? v : [...v, j])); }
  function resuelta({ ok, respuesta }) { ronda.anotar(c.id, ok, respuesta); }
  function seguir() { setK(0); setVistas([0]); ronda.seguir(); }

  return (
    <div className="of" data-pieza={id}>
      <style>{css}</style>
      <Progreso total={CASOS.length} resultados={ronda.resultados} />
      <div className="eo-dato of-cae" key={c.id}>
        <IlustradoM id="frasco-banco" alto={58} />
        <div style={{ minWidth: 0 }}>
          <p className="of-rotulo">Ahorro {ronda.paso + 1} de {CASOS.length} · miles de millones</p>
          <p className="eo-frase"><b style={{ color: "#F2C14E" }}>P = {c.P}</b> al <b style={{ color: "#F592CF" }}>r = {String(c.tasa).replace(".", ",")} %</b> anual durante <b style={{ color: "#4FC9E0" }}>t = {c.t} años</b>.</p>
        </div>
      </div>
      <div className="ic-medidor" aria-live="polite">
        <Teo tamano={70} animo={listo ? "feliz" : "tranquila"} />
        <div>
          <p className="ic-frec">Capitaliza: {NOMBRE_N[NS[k]]} <span style={{ textTransform: "none" }}>· n = {NS[k].toLocaleString("es-CO")}</span></p>
          <p className="ic-monto">A ≈ {d(A(k), 2)}</p>
        </div>
      </div>
      <Pizarra x={[0.5, 6.5]} y={y} marcas={1} marcasY={paso} alto={210} margenIzq={40} rotuloX="" rotuloY=""
        titulo={`Monto por frecuencia; techo ${listo ? `≈ ${d(c.techo, 1)}` : "desconocido"}`}
        rectas={listo ? [{ m: 0, b: c.techo, color: "s", guion: true, ancho: 2.5 }] : [{ m: 0, b: c.techo, color: "tenue", guion: true, ancho: 1.5 }]}
        segmentos={vistas.map((j) => ({ x1: j + 1, y1: y[0], x2: j + 1, y2: A(j), color: j === k ? "k" : "s", ancho: j === k ? 6 : 3 }))}
        puntos={[...vistas.map((j) => ({ id: "v" + j, x: j + 1, y: A(j), color: j === k ? "k" : "s" })),
          { id: "techo", x: 6.5, y: c.techo, color: listo ? "s" : "tenue", etiqueta: listo ? `techo ≈ ${d(c.techo, 1)}` : "techo = ?", dx: -104, dy: -10 }]}
        leyenda={[{ texto: "la que elegiste", color: "#F2C14E" }, { texto: "otras probadas", color: "#B9A4FF" }, { texto: "techo", color: "#8a90a0", guion: true }]} />
      <div className="ic-deslizador">
        <input type="range" min={0} max={NS.length - 1} step={1} value={k} disabled={listo} data-deslizador
          aria-label="Frecuencia de capitalización" aria-valuetext={`${NOMBRE_N[NS[k]]}, A ≈ ${d(A(k), 2)}`}
          onChange={(e) => mover(Number(e.target.value))} />
        <div className="ic-paradas" aria-hidden="true">{NS.map((n, j) => <span key={n} data-vista={vistas.includes(j) ? "1" : undefined}>{CORTO[j]}</span>)}</div>
      </div>
      {!puedePreguntar && <h2 className="of-consigna">Mueve la frecuencia hasta «diaria».</h2>}
      {puedePreguntar && (
        <>
          {c.guia && !listo && <div className="eo-formula"><Formula tex={c.guia} /><small>capitalización continua: el techo</small></div>}
          {!listo && <h2 className="of-consigna">Escribe el techo del monto, con una cifra decimal.</h2>}
          <PreguntaAprox key={c.id + "q"} pedida={c.techo} tol={0.06} mostrar={d(c.techo, 1)} tipicos={c.tipicos} retroBien={c.bien}
            onResuelta={resuelta} onFallo={() => onFallo?.({ item: c.id })} prefijo="A =" etiqueta="El techo del monto, en miles de millones" />
        </>
      )}
      <BotonSeguir ronda={{ ...ronda, seguir }} />
    </div>
  );
}
