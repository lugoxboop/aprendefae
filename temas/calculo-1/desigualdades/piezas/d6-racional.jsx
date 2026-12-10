import { useState } from "react";
import { Aprender, T, F, E, K, Opciones, Respuesta, Enunciado, Banda } from "../../comun/base.jsx";
import { Recta } from "../../comun/graficos.jsx";

/* D6 · Desigualdad racional: el denominador también da puntos críticos y nunca se incluye. */

const x = E("x");
const sg = (v) => (Math.abs(v) < 1e-9 ? "0" : v > 0 ? "+" : "-");
const ver = (s) => (s === "-" ? "−" : s);

function P1({ listo }) {
  return (
    <>
      <div className="c1-pizarra"><F t={`\\dfrac{${x} + 1}{${x} - 1} \\ge 0`} bloque /></div>
      <Opciones compromiso onBien={listo} pregunta="¿Puedes multiplicar los dos lados por (x − 1) para quitar la fracción?" opciones={[
        { texto: "Sí, siempre: es como en una ecuación.", bien: false, devolucion: "En una ecuación sí, pero aquí no: si x − 1 es negativo, el sentido se voltea, y no sabemos su signo." },
        { texto: "Solo si sé el signo de x − 1.", bien: true, devolucion: "Exacto. Como depende de x, mejor no multiplicar: usamos la tabla de signos con numerador y denominador." },
        { texto: "Nunca se puede multiplicar en una desigualdad.", bien: false, devolucion: "Sí se puede, por un número de signo conocido. El problema es que el signo de x − 1 cambia con x." },
      ]} />
    </>
  );
}

const ZONAS = [
  { r: "x < −1", c: "< −1", v: -2 }, { r: "−1", c: "−1", v: -1 }, { r: "−1 < x < 1", c: "entre", v: 0 }, { r: "1", c: "1", v: 1 }, { r: "x > 1", c: "> 1", v: 2 },
];

function P2({ listo }) {
  const [n, setN] = useState(0);
  const sig = () => { const k = n + 1; setN(k); if (k >= ZONAS.length) listo(); };
  const fila = (f) => ZONAS.map((z, k) => {
    if (k >= n) return <td key={k} />;
    const s = f(z.v);
    return <td key={k} data-s={s}>{ver(s)}</td>;
  });
  const cociente = (v) => (v === 1 ? "∄" : sg((v + 1) / (v - 1)));
  const tramos = n >= ZONAS.length ? [{ a: -Infinity, b: -1, ac: false, bc: true, color: "p" }, { a: 1, b: Infinity, ac: false, bc: false, color: "p" }] : [];
  return (
    <>
      <T>Puntos críticos: donde el <b>numerador</b> vale 0 (x = −1) y donde el <b>denominador</b> vale 0 (x = 1). Llena la tabla zona por zona.</T>
      <div className="c1-pizarra" style={{ overflowX: "auto" }}>
        <table className="c1-signos c1-signos--5">
          <thead><tr><td /><>{ZONAS.map((z) => <td key={z.r}>{z.c}</td>)}</></tr></thead>
          <tbody>
            <tr><th><F t={`${x}+1`} /></th>{fila((v) => sg(v + 1))}</tr>
            <tr><th><F t={`${x}-1`} /></th>{fila((v) => sg(v - 1))}</tr>
            <tr><th><F t={`\\tfrac{${x}+1}{${x}-1}`} /></th>{fila(cociente)}</tr>
          </tbody>
        </table>
        <Recta min={-4} max={4} tramos={tramos} puntos={n >= 4 ? [{ id: "h", x: 1, color: "p", lleno: false, etiqueta: "x ≠ 1" }] : []} />
      </div>
      {n < ZONAS.length
        ? <button type="button" className="c1-boton" style={{ flex: "0 0 auto" }} onClick={sig}>Probar {ZONAS[n].r.includes("x") ? `la zona ${ZONAS[n].r}` : `x = ${ZONAS[n].r}`}</button>
        : <Banda tipo="bien">Solución: (−∞, −1] ∪ (1, ∞). El −1 entra (ahí vale 0). El 1 <b>nunca</b>: no se divide entre 0 (∄).</Banda>}
    </>
  );
}

function P3({ listo, onFallo }) {
  return (
    <>
      <Enunciado rol="Eres analista de datos de un concejo." situacion="El indicador de eficiencia de un programa es x/(x − 2), con x en cientos de beneficiarios. Es negativo cuando el programa pierde."
        datos={`\\dfrac{${x}}{${x} - 2} < 0`} pregunta="¿Para qué x es negativo el indicador?" />
      <Respuesta tipo="intervalo" correcta="(0, 2)" onBien={listo} onFallo={onFallo}
        alAcertar="Exacto: puntos críticos 0 y 2; entre ellos el cociente es negativo. El 2 nunca entra."
        tipicos={[{ resp: "x<0", mensaje: "Multiplicaste por (x − 2) sin saber su signo. Usa la tabla con los puntos 0 y 2." }, { resp: "[0, 2)", mensaje: "En x = 0 el indicador vale 0, y piden < 0: el 0 no entra." }, { resp: "(0, 2]", mensaje: "En x = 2 se divide entre 0: nunca entra." }]} />
    </>
  );
}

export default function D6Racional({ terminar, onFallo }) {
  return (
    <Aprender rotulo="Desigualdades · D6" titulo="Desigualdad racional" etiqueta="calculo-1/desigualdad-racional" terminar={terminar} onFallo={onFallo}
      pantallas={[
        { titulo: "Predice", C: P1 },
        { titulo: "Numerador y denominador", C: P2 },
        { titulo: "Ahora tú", C: P3 },
      ]} />
  );
}
