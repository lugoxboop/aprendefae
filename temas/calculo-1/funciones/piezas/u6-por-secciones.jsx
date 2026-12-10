import { useState } from "react";
import { Aprender, T, F, E, S, K, PasoAPaso, Respuesta, Enunciado, Deslizador } from "../../comun/base.jsx";
import { Plano } from "../../comun/graficos.jsx";

/*
 * U6 · Funciones definidas por secciones: primero se ubica el tramo, luego se evalúa.
 * Contexto: un impuesto por tramos (tarifas inventadas, dichas como tales; no es la norma de ningún país).
 */

const imp = (i) => (i <= 10 ? 0 : i <= 50 ? 0.1 * (i - 10) : 4 + 0.3 * (i - 50));
const tramo = (i) => (i <= 10 ? 0 : i <= 50 ? 1 : 2);
const fmt = (v) => String(Math.round(v * 10) / 10).replace(".", ",");
const COL = ["var(--t-lin)", "var(--t-fac)", "var(--t-cte)"];
/* La regla por tramos como lista (cada tramo: su condición en cian y su regla). Una llave «cases» no cabe a 320 px. */
const TRAMOS = [
  { si: `${E("i")} \\le 10`, regla: "0" },
  { si: `10 < ${E("i")} \\le 50`, regla: `0{,}1(${E("i")} - 10)` },
  { si: `${E("i")} > 50`, regla: `4 + 0{,}3(${E("i")} - 50)` },
];
function Tramos({ activo }) {
  return (
    <div className="c1-tramos" role="list" aria-label="Impuesto por tramos">
      {TRAMOS.map((t, k) => (
        <div key={k} role="listitem" className="c1-tramo" data-activo={activo === k ? "1" : undefined} style={{ "--c": COL[k] }}>
          <span className="c1-tramo-si">si <F t={t.si} /></span>
          <F t={`${S("T")} = ${t.regla}`} />
        </div>
      ))}
    </div>
  );
}

function P1({ listo }) {
  const [i, setI] = useState(5);
  const [vistos, setVistos] = useState(new Set([0]));
  const mover = (v) => { setI(v); const n = new Set(vistos); n.add(tramo(v)); setVistos(n); if (n.size === 3) listo(); };
  const tr = tramo(i);
  return (
    <>
      <T>Un impuesto de ejemplo: <F t={E("i")} /> son tus ingresos anuales y <F t={S("T")} /> el impuesto, ambos en millones. Cada tramo tiene su regla.</T>
      <div className="c1-pizarra">
        <Tramos activo={tr} />
        <Plano x={[0, 70]} y={[0, 12]} marcas={10} marcasY={2} alto={180} rotuloX="i" rotuloY="T"
          curvas={[{ f: imp, color: "s", desde: 0, hasta: 70 }]} segmentos={[{ x1: i, y1: 0, x2: i, y2: imp(i), color: "e", guion: true, ancho: 2 }]}
          puntos={[{ id: "p", x: i, y: imp(i), color: "s", etiqueta: `T = ${fmt(imp(i))}`, dx: -64 }]} />
        <p className="c1-estado" style={{ color: COL[tr] }}>Tramo {tr + 1}: {["no paga", "paga 10 % de lo que pasa de 10", "4 fijos + 30 % de lo que pasa de 50"][tr]}</p>
      </div>
      <Deslizador etiqueta="Ingresos i (millones)" valor={i} min={0} max={70} onCambio={mover} color="var(--t-lin)" />
      {vistos.size < 3 && <T dos>Visita los tres tramos.</T>}
    </>
  );
}

function P2({ listo, onFallo }) {
  return (
    <>
      <T>Siempre en dos pasos: <b>¿en qué tramo cae?</b> y luego <b>evalúa con esa regla</b>.</T>
      <PasoAPaso onFallo={onFallo} onFin={listo} pasos={[
        { tex: `10 < ${E("30")} \\le 50`, porque: "30 cae en el segundo tramo.",
          pregunta: { texto: "¿Por qué no se usa la tercera regla?", opciones: [
            { texto: "Porque 30 no es mayor que 50.", bien: true, devolucion: "Exacto: cada entrada usa solo la regla de su tramo." },
            { texto: "Porque la tercera es para impuestos grandes.", bien: false, devolucion: "No se elige por el tamaño del impuesto: se elige por la condición sobre i." },
          ] } },
        { tex: `${S("T")}(${E("30")}) = 0{,}1(30 - 10) = ${K("2")}`, porque: "Evaluamos con la regla del segundo tramo: 2 millones." },
        { tex: `${S("T")}(${E("60")}) = 4 + 3 = ${K("7")}`, hueco: { tipo: "numero", pide: "calcula T(60): ubica el tramo y evalúa.", correcta: 7,
          tipicos: [{ resp: 5, mensaje: "Usaste la regla del segundo tramo, pero 60 > 50: va la tercera." }, { resp: 3, mensaje: "Falta sumar los 4 fijos del tercer tramo." }], alAcertar: "Bien: 60 > 50, tercer tramo: 4 + 0,3·10 = 4 + 3 = 7 millones." } },
      ]} />
    </>
  );
}

function P3({ listo, onFallo }) {
  return (
    <>
      <Enunciado rol="Eres asesor tributario." situacion="Con el impuesto de ejemplo de la pantalla anterior, una persona gana 50 millones al año."
        pregunta="¿Cuánto impuesto paga, en millones?"><Tramos /></Enunciado>
      <Respuesta tipo="numero" correcta={4} onBien={listo} onFallo={onFallo} alAcertar="Exacto: 50 cumple 10 < 50 ≤ 50, segundo tramo: 0,1·40 = 4."
        tipicos={[{ resp: 0, mensaje: "50 no es ≤ 10: no cae en el primer tramo." }, { resp: 7, mensaje: "El tercer tramo es para i > 50, y 50 no es mayor que 50." }]} />
    </>
  );
}

export default function U6PorSecciones({ terminar, onFallo }) {
  return (
    <Aprender rotulo="Funciones · U6" titulo="Funciones definidas por secciones" etiqueta="calculo-1/por-secciones" terminar={terminar} onFallo={onFallo}
      pantallas={[{ titulo: "El impuesto por tramos", C: P1 }, { titulo: "Ubica y evalúa", C: P2 }, { titulo: "Ahora tú", C: P3 }]} />
  );
}
