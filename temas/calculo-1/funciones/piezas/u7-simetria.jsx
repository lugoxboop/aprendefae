import { useState } from "react";
import { Aprender, T, F, Seg, Opciones, Ficha } from "../../comun/base.jsx";
import { Plano } from "../../comun/graficos.jsx";

/* U7 · Simetría: par si f(−x) = f(x) (espejo en el eje y); impar si f(−x) = −f(x) (giro de 180°). */

const FS = {
  x2: { tex: "x^2", f: (v) => v * v / 2 },
  x3: { tex: "x^3", f: (v) => (v * v * v) / 4 },
  x3m1: { tex: "x^3 + 1", f: (v) => (v * v * v) / 4 + 1 },
};
const escala = { x2: "\\tfrac12 x^2", x3: "\\tfrac14 x^3", x3m1: "\\tfrac14 x^3 + 1" };

function P1({ listo }) {
  const [k, setK] = useState("x2");
  const [op, setOp] = useState(null);
  const [vistos, setVistos] = useState({});
  const f = FS[k].f;
  const g = op === "espejo" ? (v) => f(-v) : op === "giro" ? (v) => -f(-v) : null;
  const coincide = g && [-2.5, -1, 0.5, 2].every((v) => Math.abs(g(v) - f(v)) < 1e-9);
  const hacer = (o) => { setOp(o); const n = { ...vistos, [`${k}-${o}`]: true }; setVistos(n); if (n["x2-espejo"] && n["x3-giro"]) listo(); };
  return (
    <>
      <Seg etiqueta="Función" valor={k} onCambio={(v) => { setK(v); setOp(null); }} opciones={Object.entries(FS).map(([v, o]) => ({ v, l: <F t={o.tex} /> }))} />
      <div className="c1-pizarra">
        <Plano x={[-4, 4]} y={[-4, 4]} igual curvas={[{ f, color: "s" }, ...(g ? [{ f: g, color: "p", guion: true }] : [])]} />
        <p className="c1-estado" style={{ color: !g ? "var(--c1-ink2)" : coincide ? "var(--c1-ok)" : "var(--c1-err)" }}>{!g ? <>f(x) = <F t={escala[k]} /></> : coincide ? "Coincide con la original" : "No coincide"}</p>
      </div>
      <div className="c1-fila">
        <button type="button" className="c1-boton c1-boton-2" aria-pressed={op === "espejo"} onClick={() => hacer("espejo")}>Espejo en el eje y</button>
        <button type="button" className="c1-boton c1-boton-2" aria-pressed={op === "giro"} onClick={() => hacer("giro")}>Girar 180°</button>
      </div>
      <T dos>Si el espejo coincide, es <b>par</b>. Si el giro coincide, es <b>impar</b>. Prueba el espejo con x² y el giro con x³.</T>
    </>
  );
}

function P2({ listo }) {
  return (
    <>
      <Opciones compromiso onBien={listo} pregunta="¿f(x) = x³ + 1 es impar?" opciones={[
        { texto: "Sí: tiene x³, y el exponente 3 es impar.", bien: false, devolucion: "El exponente no basta: f(−1) = 0 y −f(1) = −2. No coinciden. El +1 la sube y rompe el giro." },
        { texto: "No: ni par ni impar.", bien: true, devolucion: "Exacto: f(−1) = 0, f(1) = 2. No es f(1) ni −f(1)." },
      ]} />
      <Ficha titulo="Funciones par e impar" definicion={<><b>Par:</b> f(−x) = f(x) para todo x del dominio (simétrica respecto al eje y). <b>Impar:</b> f(−x) = −f(x) (simétrica respecto al origen).</>}
        ejemplos={[{ tex: "x^2,\\ x^4,\\ |x|", nota: "pares" }, { tex: "x,\\ x^3,\\ \\tfrac1x", nota: "impares" }]}
        contraejemplos={[{ tex: "x^3 + 1", nota: "ni par ni impar" }, { tex: "x^2 + x", nota: "ni par ni impar" }]} />
    </>
  );
}

export default function U7Simetria({ terminar, onFallo }) {
  return (
    <Aprender rotulo="Funciones · U7" titulo="Simetría" etiqueta="calculo-1/simetria" terminar={terminar} onFallo={onFallo}
      pantallas={[{ titulo: "Espejo y giro", C: P1 }, { titulo: "Predice", C: P2 }]} />
  );
}

