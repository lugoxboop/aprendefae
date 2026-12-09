import { useState } from "react";
import { Aprender, T, Seg, Opciones } from "../../comun/base.jsx";
import { Plano } from "../../comun/graficos.jsx";

/* U5 · Prueba de la recta vertical: una curva es gráfica de función si ninguna recta vertical la corta más de una vez. */

const CURVAS = {
  par: { l: "Parábola", ramas: [(v) => v * v / 2 - 2], cortes: (c) => [c * c / 2 - 2] },
  cir: { l: "Círculo", ramas: [(v) => Math.sqrt(9 - v * v), (v) => -Math.sqrt(9 - v * v)], cortes: (c) => (Math.abs(c) < 3 ? [Math.sqrt(9 - c * c), -Math.sqrt(9 - c * c)] : Math.abs(c) === 3 ? [0] : []) },
  lat: { l: "Acostada", ramas: [(v) => (v >= -2 ? Math.sqrt(v + 2) : NaN), (v) => (v >= -2 ? -Math.sqrt(v + 2) : NaN)], cortes: (c) => (c > -2 ? [Math.sqrt(c + 2), -Math.sqrt(c + 2)] : c === -2 ? [0] : []) },
};

function P1({ listo }) {
  const [k, setK] = useState("par");
  const [c, setC] = useState({ x: 1, y: 0 });
  const [vio, setVio] = useState(false);
  const cu = CURVAS[k];
  const cortes = cu.cortes(c.x);
  const mover = (_, pt) => { setC({ x: pt.x, y: 0 }); if (k !== "par" && cu.cortes(pt.x).length > 1) { setVio(true); listo(); } };
  return (
    <>
      <Seg etiqueta="Curva" valor={k} onCambio={setK} opciones={Object.entries(CURVAS).map(([v, o]) => ({ v, l: o.l }))} />
      <div className="c1-pizarra">
        <Plano x={[-4, 4]} y={[-4, 4]} igual onMover={mover} arrastrables={["c"]}
          curvas={cu.ramas.map((f) => ({ f, color: "s" }))} rectas={[{ vertical: c.x, color: "p", ancho: 2 }]}
          puntos={[{ id: "c", x: c.x, y: -3.5, color: "p", nombre: "recta vertical" }, ...cortes.map((y, i) => ({ id: "k" + i, x: c.x, y, color: "k" }))]} />
        <p className="c1-estado" style={{ color: cortes.length > 1 ? "var(--c1-err)" : "var(--c1-ink2)" }}>{cortes.length > 1 ? `La corta ${cortes.length} veces: no es función` : cortes.length === 1 ? "La corta una vez" : "No la corta"}</p>
      </div>
      <T dos>{vio ? "Si una vertical la corta dos veces, esa x tendría dos salidas. No es función." : "Arrastra la recta rosa (desde su punto de abajo). Prueba con el círculo."}</T>
    </>
  );
}

function P2({ listo }) {
  return (
    <Opciones compromiso onBien={listo} pregunta="Para saber si una curva es gráfica de una función, ¿qué recta usas?" opciones={[
      { texto: "Una horizontal: si corta dos veces, no es función.", bien: false, devolucion: "La horizontal mira si dos entradas dan la misma salida, y eso sí se permite (x² lo hace). Se usa la vertical." },
      { texto: "Una vertical: si corta dos veces, no es función.", bien: true, devolucion: "Exacto: la vertical fija una entrada x y cuenta sus salidas." },
    ]} />
  );
}

export default function U5RectaVertical({ terminar, onFallo }) {
  return (
    <Aprender rotulo="Funciones · U5" titulo="La prueba de la recta vertical" etiqueta="calculo-1/recta-vertical" terminar={terminar} onFallo={onFallo}
      pantallas={[{ titulo: "Pasa la recta", C: P1 }, { titulo: "¿Vertical u horizontal?", C: P2 }]} />
  );
}
