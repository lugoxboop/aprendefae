/*
 * pc-de-h03 · ¿SE VOLTEA O NO? (Gen) — D3 y D4 propiedades de las desigualdades. Fácil, 10 FP.
 *
 * Ingenio: el gato lleva dos números en la recta: el lado izquierdo (● cian) y el
 * derecho (■ violeta) de una desigualdad verdadera. Teo aplica una operación a los dos
 * lados; el coordinador APUESTA el signo que queda (< o >) y la recta lo revela: sumar
 * o restar desliza las dos marcas igual; multiplicar por positivo las estira; por
 * NEGATIVO aparece el espejo en 0 (rosa) y las marcas se cruzan: el orden se invierte.
 * El último ítem pasa a la x (D3): −2x < 6, dividir entre −2, y la recta pinta x > −3.
 * Errores del plan: no voltear (E-D5), voltear al sumar un negativo (E-D6).
 * Progresión: 2 pasos → 3 pasos con ÷ negativo → sumar un negativo → con x.
 * Respaldo: predecir y revelar (Kapur, 2014; predicción antes de la explicación, POE);
 * el espejo es exacto (plan §1: x ↦ −x refleja la recta), nada de balanza (sugiere algo falso).
 */
import { useState } from "react";
import BarraAccion from "../../../../src/materias/BarraAccion.jsx";
import Formula from "../../../../src/mate/Formula.jsx";
import { BotonSeguir, CSS_DG, CSS_EA, CSS_OF, CSS_PR, Elige, Escena, Gato, Portada, Progreso, RectaConjunto, RectaEspejo, RetroOF, T, Teo, useRonda } from "./comun/intervalos.jsx";

/* op: { tex, f (número → número), tipo: "suma" | "pos" | "neg" } */
const suma = (k) => ({ tex: k < 0 ? `+\\,(${k})` : `+\\,${k}`, f: (v) => v + k, tipo: "suma", neg: k < 0 });
const resta = (k) => ({ tex: k < 0 ? `-\\,(${k})` : `-\\,${k}`, f: (v) => v - k, tipo: "suma", neg: k < 0 });
const por = (k) => ({ tex: k < 0 ? `\\times\\,(${k})` : `\\times\\,${k}`, f: (v) => v * k, tipo: k < 0 ? "neg" : "pos" });
const entre = (k) => ({ tex: k < 0 ? `\\div\\,(${k})` : `\\div\\,${k}`, f: (v) => v / k, tipo: k < 0 ? "neg" : "pos" });

export const RONDAS = [
  { id: "s1", izq: -2, der: 5, ops: [suma(3), por(-1)] },
  { id: "s2", izq: 4, der: 1, ops: [resta(6), por(2), entre(-2)] },
  { id: "s3", izq: 3, der: 9, ops: [suma(-5), por(-2)] },
  { id: "s4", conX: true },
];
const RETRO = {
  suma: { bien: "Sumar o restar desliza los dos igual: el orden no cambia.", mal: "Sumar o restar no voltea, ni con un número negativo." },
  pos: { bien: "Por un positivo la recta se estira: el orden se queda.", mal: "Por un positivo no se voltea: solo se estira la recta." },
  neg: { bien: "Por un negativo la recta se refleja en 0: el orden se invierte.", mal: "Fue por un negativo: mira el espejo, las marcas se cruzan." },
};
const signo = (a, b) => (a < b ? "<" : ">");
const texN = (v) => (v < 0 ? `(${v})` : String(v));

const CSS = `
.h03-pizarra { display: grid; gap: 6px; }
.h03-des { display: flex; justify-content: center; align-items: center; gap: 8px; min-height: 52px; font-size: 24px; flex-wrap: wrap; }
.h03-hueco { display: inline-grid; place-items: center; min-width: 46px; height: 46px; border-radius: 10px; border: 2px dashed #6F86FF; color: #C9D2FF; font: 800 26px/1 "Geist Mono", monospace; }
.h03-op { display: inline-flex; align-items: center; gap: 6px; padding: 6px 10px; border-radius: 10px; border: 2px dashed #3A3F49; font-size: 20px; justify-self: center; }
.h03-op[data-neg="1"] { border-color: #F592CF; background: rgba(245,146,207,.1); }
.h03-signos { display: grid; grid-template-columns: 1fr 1fr; gap: 10px; }
.h03-signos .pr-elige { grid-column: 1 / -1; grid-template-columns: 1fr 1fr; }
.h03-signos .pr-elige button { text-align: center; font: 800 30px/1 "Geist Mono", monospace; min-height: 64px; }
.h03-signos .pr-elige [role="status"], .h03-signos .pr-elige .of-retro { grid-column: 1 / -1; }
.h03-pasos { display: flex; gap: 6px; flex-wrap: wrap; font-size: 15px; color: #B6BBC5; }
.h03-pasos > span { padding: 3px 8px; border-radius: 8px; background: #1B1E24; border: 1px solid #3A3F49; }
`;

export default function H03SeVoltea({ pieza, terminar, onFallo }) {
  const id = pieza?.id ?? "pc-de-h03-se-voltea";
  const [empezado, setEmpezado] = useState(false);
  const ronda = useRonda(RONDAS.length, terminar);
  const r = RONDAS[ronda.paso];
  const [paso, setPaso] = useState(0);
  const [vals, setVals] = useState([RONDAS[0].izq, RONDAS[0].der]);
  const [pos, setPos] = useState([RONDAS[0].izq, RONDAS[0].der]);
  const [hist, setHist] = useState([]);
  const [espejo, setEspejo] = useState(false);
  const [revelado, setRevelado] = useState(false);
  const [limpia, setLimpia] = useState(true);
  const [clave, setClave] = useState(0);

  if (!empezado) {
    return (
      <Portada id={id} css={CSS_EA + CSS_PR + CSS_DG + CSS} onEmpezar={() => setEmpezado(true)}
        escena={<Escena mascota={<><Teo tamano={150} style={{ flex: "none", marginRight: -10 }} /><Gato tamano={120} style={{ flex: "none" }} /></>} der={{ id: "espejo-pie", alto: 120, abajo: 18 }} alto={214} />}
        papel="coordinador de logística de la delegación"
        contexto="Para despejar desigualdades del presupuesto, Teo aplica la misma operación a los dos lados. El gato muestra cada lado como una marca en la recta."
        reto="Apuesta el signo que queda después de cada operación." />
    );
  }

  /* Ítem con x (D3): −2x < 6 ÷ (−2). */
  if (r.conX) {
    return (
      <div className="of" data-pieza={id}>
        <style>{CSS_OF}{CSS_EA}{CSS_PR}{CSS_DG}{CSS}</style>
        <Progreso total={RONDAS.length} resultados={ronda.resultados} />
        <Escena mascota={<Teo tamano={100} animo={ronda.resuelto ? "feliz" : "tranquila"} style={{ flex: "none" }} />} der={{ id: "calculadora", alto: 62, abajo: 24 }} alto={120} style={{ justifyContent: "flex-start" }}>
          <div style={{ paddingBottom: 30, flex: 1 }}><p className="of-rotulo">Ahora con la x</p><p className="of-texto" style={{ fontSize: 14.5, marginTop: 4 }}>El gasto extra, en miles: cifras inventadas.</p></div>
        </Escena>
        <div className="dg-pizarra h03-pizarra" data-escena>
          <div className="h03-des"><Formula tex="-2x < 6" /></div>
          <span className="h03-op" data-neg="1"><Formula tex="\div\,(-2)" /> a los dos lados</span>
          <div className="h03-des"><Formula tex="x" /> <span className="h03-hueco">{ronda.resuelto ? ">" : "?"}</span> <Formula tex="-3" /></div>
          {ronda.resuelto && <RectaConjunto min={-8} max={4} rotulos={[-8, -6, -4, -3, -2, 0, 2, 4]} partes={[{ a: -3, b: Infinity, ac: false, bc: false }]} />}
        </div>
        {!ronda.resuelto && <h2 className="of-consigna">¿Qué signo va entre x y −3?</h2>}
        <div className="h03-signos">
          <Elige key="sx" etiqueta="El signo" correcta=">" opciones={[{ id: "<", texto: "<", retro: "Dividiste entre −2, un negativo: el signo se voltea." }, { id: ">", texto: ">", retro: "Por un negativo se voltea: x > −3." }]}
            onResuelta={({ ok }) => ronda.anotar("s4", ok, ok ? ">" : "<")} onFallo={() => onFallo?.({ item: "s4" })} />
        </div>
        {ronda.resuelto && (
          <div className="ea-comprueba of-cae" data-comprueba>
            <Gato tamano={74} animo="feliz" />
            <div><p className="of-rotulo" style={{ marginBottom: 4 }}>El gato prueba con x = 0</p><Formula tex="-2\cdot 0 = 0 < 6\ \checkmark" /><p className="of-texto" style={{ fontSize: 14 }}>0 está en la franja: no es un número, son todos los mayores que −3.</p></div>
          </div>
        )}
        <BotonSeguir ronda={ronda} />
      </div>
    );
  }

  const op = r.ops[paso];
  const nuevos = [op.f(vals[0]), op.f(vals[1])];
  const actual = signo(vals[0], vals[1]);

  function apostar({ ok, eleccion }) {
    setRevelado(true);
    if (!ok) setLimpia(false);
    setEspejo(op.tipo === "neg");
    setTimeout(() => setPos(nuevos), 60);
    setHist((h) => [...h, { tex: `${texN(vals[0])} ${actual} ${texN(vals[1])}` }]);
    if (paso + 1 >= r.ops.length) ronda.anotar(r.id, ok && limpia, eleccion);
  }
  function otraOp() { setVals(nuevos); setPos(nuevos); setPaso(paso + 1); setRevelado(false); setEspejo(false); setClave((c) => c + 1); }
  function seguir() {
    const sig = RONDAS[ronda.paso + 1];
    if (sig && !sig.conX) { setVals([sig.izq, sig.der]); setPos([sig.izq, sig.der]); }
    setPaso(0); setHist([]); setRevelado(false); setEspejo(false); setLimpia(true); setClave((c) => c + 1); ronda.seguir();
  }
  const tras = revelado ? nuevos : null;

  return (
    <div className="of" data-pieza={id}>
      <style>{CSS_OF}{CSS_EA}{CSS_PR}{CSS_DG}{CSS}</style>
      <Progreso total={RONDAS.length} resultados={ronda.resultados} />
      <Escena mascota={<Gato tamano={96} animo={revelado ? "feliz" : "quieta"} style={{ flex: "none" }} />} der={{ id: "espejo-pie", alto: 70, abajo: 22 }} alto={118} style={{ justifyContent: "flex-start" }}>
        <div style={{ paddingBottom: 28, flex: 1 }}><p className="of-rotulo">Cadena {ronda.paso + 1} · operación {paso + 1} de {r.ops.length}</p>
          <div className="h03-pasos" style={{ marginTop: 6 }}>{hist.map((h, k) => <span key={k}><Formula tex={h.tex} /></span>)}</div></div>
      </Escena>
      <div className="dg-pizarra h03-pizarra" data-escena>
        <div className="h03-des"><Formula tex={`${texN(vals[0])} ${actual} ${texN(vals[1])}`} /></div>
        <span className="h03-op" data-neg={op.tipo === "neg" ? "1" : undefined}><Formula tex={op.tex} /> a los dos lados</span>
        <div className="h03-des">
          <Formula tex={tras ? texN(tras[0]) : `${texN(vals[0])}\\,${op.tex.replace("\\,", "")}`} />
          <span className="h03-hueco" data-hueco>{revelado ? signo(nuevos[0], nuevos[1]) : "?"}</span>
          <Formula tex={tras ? texN(tras[1]) : `${texN(vals[1])}\\,${op.tex.replace("\\,", "")}`} />
        </div>
        <RectaEspejo izq={pos[0]} der={pos[1]} espejo={espejo} />
      </div>
      {!revelado && <h2 className="of-consigna">¿Qué signo queda después de la operación?</h2>}
      <div className="h03-signos">
        <Elige key={clave} etiqueta="El signo" correcta={signo(nuevos[0], nuevos[1])}
          opciones={["<", ">"].map((s) => ({ id: s, texto: s, retro: s === signo(nuevos[0], nuevos[1]) ? RETRO[op.tipo].bien : RETRO[op.tipo].mal }))}
          onResuelta={apostar} onFallo={() => { setLimpia(false); onFallo?.({ item: r.id }); }} />
      </div>
      {revelado && !ronda.resuelto && <RetroOF estado="bien">{op.tipo === "neg" ? "Mira: el espejo cruzó las marcas." : "Mira: las marcas no se cruzaron."}</RetroOF>}
      {revelado && !ronda.resuelto && (
        <BarraAccion><button type="button" className="of-boton of-boton--primario" onClick={otraOp} data-otra-op>Siguiente operación</button></BarraAccion>
      )}
      <BotonSeguir ronda={{ ...ronda, seguir }} />
    </div>
  );
}
