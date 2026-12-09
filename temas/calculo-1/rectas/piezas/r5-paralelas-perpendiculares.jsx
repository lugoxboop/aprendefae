import { useState } from "react";
import { Aprender, T, F, P, Opciones, Respuesta, Enunciado, Seg, Ficha } from "../../comun/base.jsx";
import { Plano } from "../../comun/graficos.jsx";

/*
 * R5 · Paralelas (m₁ = m₂) y perpendiculares (m₁·m₂ = −1).
 * Predice y revela: girar 90° el escalón (Δx, Δy) = (1, 2) da (−2, 1): por eso la pendiente es −1/2.
 */

function P1({ listo }) {
  const [rev, setRev] = useState(false);
  const [elegida, setElegida] = useState(false);
  /* Escalón original: de (0,0) a (1,0) a (1,2). Girado 90°: de (0,0) a (0,1) a (−2,1). */
  const esc = rev
    ? [{ x1: 0, y1: 0, x2: 0, y2: 1, color: "s", rotulo: "Δy = 1", dx: 26 }, { x1: 0, y1: 1, x2: -2, y2: 1, color: "e", rotulo: "Δx = −2", dy: -10 }]
    : [{ x1: 0, y1: 0, x2: 1, y2: 0, color: "e", rotulo: "Δx = 1", dy: 16 }, { x1: 1, y1: 0, x2: 1, y2: 2, color: "s", rotulo: "Δy = 2", dx: 28 }];
  return (
    <>
      <div className="c1-pizarra">
        <Plano x={[-3, 3]} y={[-2, 3]} igual rectas={[{ m: 2, b: 0, color: "p" }, ...(rev ? [{ m: -0.5, b: 0, color: "k" }] : [])]} segmentos={esc} />
      </div>
      <Opciones compromiso onElegir={() => setElegida(true)} pregunta="La recta rosa tiene m = 2. ¿Qué pendiente tiene su perpendicular?" opciones={[
        { tex: "-2", bien: false, devolucion: "Es la predicción más común. Pero −2 no forma un ángulo recto con 2. Gira el escalón y mira." },
        { tex: "-\\tfrac{1}{2}", bien: true, devolucion: "Bien predicho. Gira el escalón para ver por qué." },
        { tex: "\\tfrac{1}{2}", bien: false, devolucion: "Casi: es el recíproco, pero falta el signo. Gira el escalón y mira." },
      ]} />
      {elegida && !rev && <button type="button" className="c1-boton" style={{ flex: "0 0 auto" }} onClick={() => { setRev(true); listo(); }}>Girar el escalón 90°</button>}
      {rev && <T>Al girar 90°, Δx y Δy <b>se intercambian</b> y uno cambia de signo: Δy/Δx = 1/(−2) = −½. Por eso <F t={`${P("m_1")}\\cdot ${P("m_2")} = -1`} />.</T>}
    </>
  );
}

function P2({ listo }) {
  const [m, setM] = useState(2);
  const [modo, setModo] = useState("par");
  const [vistos, setVistos] = useState({ par: true });
  const m2 = modo === "par" ? m : -1 / m;
  const cambiar = (v) => { setModo(v); const n = { ...vistos, [v]: true }; setVistos(n); if (n.par && n.per) listo(); };
  const fmt = (v) => {
    if (Number.isInteger(v)) return String(v).replace("-", "−");
    for (let d = 2; d <= 10; d++) if (Math.abs(v * d - Math.round(v * d)) < 1e-9) return `${v < 0 ? "−" : ""}${Math.abs(Math.round(v * d))}/${d}`;
    return String(Math.round(v * 100) / 100).replace(".", ",").replace("-", "−");
  };
  return (
    <>
      <Seg etiqueta="Tipo de recta" valor={modo} onCambio={cambiar} opciones={[{ v: "par", l: "Paralela" }, { v: "per", l: "Perpendicular" }]} />
      <div className="c1-pizarra">
        <Plano x={[-4, 4]} y={[-4, 4]} igual rectas={[{ m, b: -1, color: "p" }, { m: m2, b: 1, color: "k" }]} />
        <p className="c1-lectura"><span className="c1-chip">m₁ = <b style={{ color: "var(--t-fac)" }}>{fmt(m)}</b></span><span className="c1-chip">m₂ = <b style={{ color: "var(--t-cte)" }}>{fmt(m2)}</b></span>{modo === "per" && <span className="c1-chip">m₁·m₂ = <b>−1</b></span>}</p>
      </div>
      <div className="c1-rejilla-3" role="group" aria-label="Pendiente de la recta rosa">
        {[-2, -0.5, 0.5, 1, 2, 3].map((v) => <button key={v} type="button" className="c1-boton c1-boton-2 c1-boton-chico" aria-pressed={m === v} onClick={() => setM(v)}>m₁ = {fmt(v)}</button>)}
      </div>
      <Ficha titulo="Paralelas y perpendiculares" definicion={<>Dos rectas no verticales son <b>paralelas</b> si tienen la misma pendiente, y <b>perpendiculares</b> si el producto de sus pendientes es −1 (una es la recíproca opuesta de la otra).</>}
        ejemplos={[{ tex: "m = 3 \\;\\Rightarrow\\; m_\\perp = -\\tfrac{1}{3}", nota: "recíproca opuesta" }]} contraejemplos={[{ tex: "m = 3 \\;\\Rightarrow\\; m_\\perp = -3", nota: "3·(−3) = −9, no −1" }]} />
    </>
  );
}

function P3({ listo, onFallo }) {
  return (
    <>
      <Enunciado rol="Eres urbanista." situacion="Una avenida va en línea recta con pendiente 3/4 en el plano de la ciudad. Se diseña una calle que la cruce en ángulo recto."
        pregunta="¿Qué pendiente debe tener la calle?" />
      <Respuesta tipo="numero" correcta={-4 / 3} onBien={listo} onFallo={onFallo} placeholder="Ej.: −2/5"
        alAcertar="Exacto: −4/3. Comprueba: (3/4)·(−4/3) = −1."
        tipicos={[{ resp: -3 / 4, mensaje: "Cambiaste el signo, pero falta invertir la fracción: la perpendicular es la recíproca opuesta." }, { resp: 4 / 3, mensaje: "Invertiste la fracción, pero falta cambiar el signo: el producto debe dar −1." }, { resp: 3 / 4, mensaje: "Esa es la pendiente de una paralela, no de una perpendicular." }]} />
    </>
  );
}

export default function R5ParalelasPerpendiculares({ terminar, onFallo }) {
  return (
    <Aprender rotulo="Rectas · R5" titulo="Paralelas y perpendiculares" etiqueta="calculo-1/paralelas-perpendiculares" terminar={terminar} onFallo={onFallo}
      pantallas={[{ titulo: "Predice", C: P1 }, { titulo: "Paralela o perpendicular", C: P2 }, { titulo: "Ahora tú", C: P3 }]} />
  );
}
