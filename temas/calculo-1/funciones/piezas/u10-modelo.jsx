import { useState } from "react";
import { Aprender, T, Respuesta, Enunciado, Opciones } from "../../comun/base.jsx";
import { Plano } from "../../comun/graficos.jsx";

/* U10 · Modelo matemático: escoger el tipo de función que describe unos datos (diferencias constantes → lineal). */

const DATOS = {
  a: { n: "Gasto en seguridad", ys: [12, 15, 18, 21, 24] },
  b: { n: "Población urbana", ys: [10, 12, 15, 19, 24] },
};

function Tabla({ ys, dif }) {
  return (
    <table className="c1-signos c1-signos--5" aria-label="Datos por año">
      <tbody>
        <tr><th style={{ color: "var(--t-lin)" }}>año</th>{ys.map((_, k) => <td key={k} style={{ color: "var(--t-lin)" }}>{k}</td>)}</tr>
        <tr><th style={{ color: "var(--t-cuad)" }}>valor</th>{ys.map((v, k) => <td key={k} style={{ color: "var(--t-cuad)" }}>{v}</td>)}</tr>
        {dif && <tr><th style={{ color: "var(--t-fac)" }}>cambio</th><td />{ys.slice(1).map((v, k) => <td key={k} style={{ color: "var(--t-fac)" }}>+{v - ys[k]}</td>)}</tr>}
      </tbody>
    </table>
  );
}

function P1({ listo }) {
  const [k, setK] = useState("a");
  const [dif, setDif] = useState(false);
  const [vistos, setVistos] = useState({});
  const d = DATOS[k];
  const ver = () => { setDif(true); const n = { ...vistos, [k]: true }; setVistos(n); if (n.a && n.b) listo(); };
  return (
    <>
      <div className="c1-nav c1-nav--parejo">
        {Object.entries(DATOS).map(([id, o]) => <button key={id} type="button" className="c1-boton c1-boton-2" aria-pressed={k === id} onClick={() => { setK(id); setDif(false); }}>{o.n}</button>)}
      </div>
      <div className="c1-pizarra">
        <Tabla ys={d.ys} dif={dif} />
        <Plano x={[0, 5]} y={[0, 30]} marcasY={10} alto={170} rotuloX="año" rotuloY="valor" puntos={d.ys.map((v, i) => ({ id: "p" + i, x: i, y: v, color: "s" }))}
          rectas={dif && k === "a" ? [{ m: 3, b: 12, color: "p", guion: true }] : []} />
      </div>
      {!dif ? <button type="button" className="c1-boton" style={{ flex: "0 0 auto" }} onClick={ver}>Calcular los cambios año a año</button>
        : <T>{k === "a" ? "Cambia siempre lo mismo (+3): los puntos caen en una recta. Modelo lineal." : "Los cambios crecen (+2, +3, +4, +5): no es una recta. Hace falta otro modelo."}</T>}
      {!(vistos.a && vistos.b) && dif && <T dos>Prueba con la otra tabla.</T>}
    </>
  );
}

function P2({ listo }) {
  return (
    <Opciones compromiso onBien={listo} pregunta="¿Basta con unir los puntos con líneas para tener el modelo?" opciones={[
      { texto: "Sí: así se ve la tendencia.", bien: false, devolucion: "Unir puntos no da una regla para predecir. Un modelo es una función (una fórmula) que se ajusta a los datos." },
      { texto: "No: hay que escoger un tipo de función que siga el patrón.", bien: true, devolucion: "Exacto: primero miras el patrón (¿cambios constantes?), luego escoges la familia del catálogo." },
    ]} />
  );
}

function P3({ listo, onFallo }) {
  return (
    <>
      <Enunciado rol="Eres analista de un concejo." situacion="El presupuesto de cultura fue 2, 5, 8 y 11 (miles de millones) en los años x = 0, 1, 2 y 3."
        pregunta="Escribe el modelo lineal y = mx + b." />
      <div className="c1-pizarra"><Tabla ys={[2, 5, 8, 11]} /></div>
      <Respuesta tipo="recta" correcta={{ m: 3, b: 2 }} onBien={listo} onFallo={onFallo} alAcertar="Exacto: y = 3x + 2. Sube 3 por año y empezó en 2."
        tipicos={[{ resp: { m: 2, b: 3 }, mensaje: "Al revés: lo que sube por año (3) es m; el valor en x = 0 (2) es b." }]} />
    </>
  );
}

export default function U10Modelo({ terminar, onFallo }) {
  return (
    <Aprender rotulo="Funciones · U10" titulo="Modelos matemáticos" etiqueta="calculo-1/modelo-matematico" terminar={terminar} onFallo={onFallo}
      pantallas={[{ titulo: "¿Qué patrón siguen?", C: P1 }, { titulo: "Predice", C: P2 }, { titulo: "Ahora tú", C: P3 }]} />
  );
}

