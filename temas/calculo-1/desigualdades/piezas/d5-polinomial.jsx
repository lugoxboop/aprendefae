import { useState } from "react";
import { Aprender, T, F, E, K, Opciones, PasoAPaso, Respuesta, Enunciado, Dice, Ficha } from "../../comun/base.jsx";
import { Recta } from "../../comun/graficos.jsx";

/*
 * D5 · Desigualdad no lineal (polinomial): factorizar, puntos críticos y tabla
 * de signos. PyR (x² < 9) → simulador «la tabla de signos viva» → ER que se retira.
 * Base: precalculo/factorizar (el piloto).
 */

const x = E("x");
const signo = (v) => (Math.abs(v) < 1e-9 ? "0" : v > 0 ? "+" : "-");
const ver = (s) => (s === "-" ? "−" : s);

function P1({ listo }) {
  const [hecho, setHecho] = useState(false);
  return (
    <>
      <div className="c1-pizarra"><F t={`${x}^2 < ${K("9")}`} bloque /></div>
      <Opciones compromiso pregunta="¿Qué números cumplen x² < 9?" onElegir={() => { setHecho(true); listo(); }} opciones={[
        { tex: "x < 3", bien: false, devolucion: "Es la respuesta más común. Pero prueba x = −5: (−5)² = 25, y 25 < 9 es falso. Y −5 < 3 sí. Algo falla." },
        { tex: "-3 < x < 3", bien: true, devolucion: "Bien. Los negativos grandes, al cuadrado, también pasan de 9. Veamos un método que no dependa de adivinar." },
        { tex: "x < \\pm 3", bien: false, devolucion: "«± 3» no es un número: no se puede comparar con «<». Hace falta otro método." },
      ]} />
      {hecho && <Dice quien="gato">El truco de «sacar raíz» no sirve en desigualdades. Pasamos todo a un lado y factorizamos.</Dice>}
    </>
  );
}

const FAC = [
  { nombre: "x + 3", f: (v) => v + 3, color: "var(--t-lin)" },
  { nombre: "x − 3", f: (v) => v - 3, color: "var(--t-lin)" },
];

function P2({ listo }) {
  const [v, setV] = useState(-5);
  const [zonas, setZonas] = useState({});
  const zona = v < -3 ? "izq" : v > 3 ? "der" : v === -3 || v === 3 ? "borde" : "medio";
  const mover = (_, nv) => {
    setV(nv);
    const z = nv < -3 ? "izq" : nv > 3 ? "der" : Math.abs(nv) === 3 ? "borde" : "medio";
    const n = { ...zonas, [z]: true };
    setZonas(n);
    if (n.izq && n.medio && n.der) listo();
  };
  const sProd = signo(FAC[0].f(v) * FAC[1].f(v));
  const pintar = [];
  if (zonas.izq) pintar.push({ a: -Infinity, b: -3, ac: false, bc: false, color: "ok" });
  if (zonas.medio) pintar.push({ a: -3, b: 3, ac: false, bc: false, color: "p" });
  if (zonas.der) pintar.push({ a: 3, b: Infinity, ac: false, bc: false, color: "ok" });
  return (
    <>
      <div className="c1-pizarra"><F t={`${x}^2 - 9 < 0`} bloque /><F t={`\\Longleftrightarrow\\; (${x} + 3)(${x} - 3) < 0`} bloque chica /></div>
      <T>Arrastra <F t={x} /> por la recta. Mira el signo de cada factor y el del producto.</T>
      <div className="c1-pizarra">
        <Recta min={-6} max={6} arrastrables={["x"]} onMover={mover} tramos={pintar}
          puntos={[{ id: "x", x: v, color: "e", etiqueta: `x = ${String(v).replace("-", "−")}`, nombre: "valor de x" }]} />
        <table className="c1-signos" aria-live="polite">
          <tbody>
            {FAC.map((fa) => <tr key={fa.nombre}><th><F t={fa.nombre.replace("−", "-").replace("x", x)} /></th><td data-s={signo(fa.f(v))} data-actual="1">{ver(signo(fa.f(v)))}</td></tr>)}
            <tr><th>producto</th><td data-s={sProd} data-actual="1">{ver(sProd)}</td></tr>
          </tbody>
        </table>
      </div>
      <p className="c1-estado" style={{ color: sProd === "-" ? "var(--t-fac)" : "var(--c1-ink2)" }}>{zona === "borde" ? "Aquí vale 0: no es < 0" : sProd === "-" ? "Negativo: cumple" : "Positivo: no cumple"}</p>
      {zonas.izq && zonas.medio && zonas.der ? <T dos>El signo solo cambia en <b>−3</b> y <b>3</b>, donde un factor vale 0. Solución: (−3, 3).</T> : <T dos>Visita las tres zonas: antes de −3, entre −3 y 3, y después de 3.</T>}
    </>
  );
}

function TablaZonas() {
  return (
    <table className="c1-signos c1-signos--5">
      <thead><tr><td /><td>&lt; −2</td><td>entre</td><td>&gt; 3</td></tr></thead>
      <tbody><tr><th>producto</th><td data-s="+">+</td><td data-s="-">−</td><td data-s="+">+</td></tr></tbody>
    </table>
  );
}

function P3({ listo, onFallo }) {
  return (
    <>
      <PasoAPaso onFallo={onFallo} onFin={listo} pasos={[
        { tex: `${x}^2 - ${x} - 6 \\ge 0`, porque: "Ya está todo a un lado, comparado con 0." },
        { tex: `(${x} - 3)(${x} + 2) \\ge 0`, porque: "Factorizamos: dos números que multiplican −6 y suman −1 son −3 y 2." },
        { tex: `\\text{puntos críticos: } ${K("-2")},\\ ${K("3")}`, porque: "Donde cada factor vale 0. Parten la recta en tres zonas.",
          pregunta: { texto: "¿Por qué bastan esos dos puntos?", opciones: [
            { texto: "Porque un factor solo puede cambiar de signo donde vale 0.", bien: true, devolucion: "Eso es: entre dos puntos críticos ningún factor cambia de signo, así que el producto tampoco." },
            { texto: "Porque son las soluciones de la desigualdad.", bien: false, devolucion: "No exactamente: son los bordes de las zonas. La solución sale de mirar el signo en cada zona." },
          ] } },
        { nodo: <TablaZonas />, resumen: "tabla de signos", porque: "Probamos un número de cada zona: −3 da +, 0 da −, 4 da +." },
        { tex: `${x} \\in (-\\infty,\\ -2] \\cup [3,\\ \\infty)`, hueco: { tipo: "intervalo", pide: "escribe la solución de ≥ 0 (el producto positivo o cero). Usa ∪ para unir.", correcta: "(-∞,-2] ∪ [3,∞)",
          tipicos: [{ resp: "[-2, 3]", mensaje: "Esa es la zona donde el producto es negativo. Aquí piden ≥ 0." }, { resp: "(-∞,-2) ∪ (3,∞)", mensaje: "Casi: es «≥», así que los puntos donde vale 0 (−2 y 3) también entran." }],
          alAcertar: "Bien: (−∞, −2] ∪ [3, ∞). Los extremos entran porque el producto ahí vale 0." } },
      ]} />
      <Ficha titulo="Tabla de signos" boton="Ver el método" definicion={<>1. Pasa todo a un lado: … &gt; 0. 2. Factoriza. 3. Marca donde cada factor vale 0. 4. Prueba el signo en cada zona. 5. Elige las zonas que cumplen; con ≥ o ≤ suma los ceros.</>}
        ejemplos={[{ tex: "(x-1)(x+4) < 0 \\Rightarrow (-4,\\ 1)", nota: "negativo entre las raíces" }]}
        contraejemplos={[{ tex: "x^2 < 9 \\Rightarrow x < 3", nota: "sacar raíz pierde los negativos" }]} />
    </>
  );
}

function P4({ listo, onFallo }) {
  return (
    <>
      <Enunciado rol="Eres analista de un ministerio." situacion="El saldo de un programa, en miles de millones, es x² − 4x, con x los años desde su inicio. Está en déficit cuando es negativo."
        datos={`${x}^2 - 4${x} < 0`} pregunta="¿En qué años x hay déficit?" />
      <Respuesta tipo="intervalo" correcta="(0, 4)" onBien={listo} onFallo={onFallo}
        alAcertar="Exacto: x(x − 4) < 0 entre sus raíces, 0 y 4: (0, 4)."
        tipicos={[{ resp: "x<4", mensaje: "Dividiste entre x, pero x puede ser negativo o cero. Factoriza: x(x − 4) < 0, y usa la tabla de signos." }, { resp: "[0, 4]", mensaje: "En 0 y en 4 el saldo vale 0, no es negativo: los extremos no entran." }, { resp: "(-∞,0) ∪ (4,∞)", mensaje: "Esas son las zonas positivas. Prueba x = 1: 1 − 4 = −3, negativo." }]} />
    </>
  );
}

export default function D5Polinomial({ terminar, onFallo }) {
  return (
    <Aprender rotulo="Desigualdades · D5" titulo="Desigualdad polinomial" etiqueta="calculo-1/desigualdad-polinomial" terminar={terminar} onFallo={onFallo}
      pantallas={[
        { titulo: "Predice", C: P1 },
        { titulo: "La tabla de signos, viva", C: P2 },
        { titulo: "Paso a paso", C: P3 },
        { titulo: "Ahora tú", C: P4 },
      ]} />
  );
}
