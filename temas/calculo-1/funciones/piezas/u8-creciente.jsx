import { useState } from "react";
import { Aprender, T, F, E, S, Respuesta, Enunciado, Deslizador, Opciones } from "../../comun/base.jsx";
import { Plano } from "../../comun/graficos.jsx";

/* U8 · Crecientes y decrecientes: se dice en intervalos de x (la entrada), mirando si la curva sube al avanzar. */

const A = (t) => 40 + 8 * t - t * t; // aprobación (%) de ejemplo, t en meses; máximo en t = 4
const fmt = (v) => String(Math.round(v * 10) / 10).replace(".", ",");

function P1({ listo }) {
  const [t, setT] = useState(1);
  const [vistos, setVistos] = useState({});
  const sube = t < 4; const cima = t === 4;
  const mover = (v) => { setT(v); const n = { ...vistos, [v < 4 ? "s" : v > 4 ? "b" : "c"]: true }; setVistos(n); if (n.s && n.b) listo(); };
  const flecha = cima ? "→" : sube ? "↗" : "↘";
  return (
    <>
      <T>La aprobación de un gobierno (ejemplo) <F t={`${S("A")}(${E("t")}) = 40 + 8${E("t")} - ${E("t")}^2`} />, con <F t={E("t")} /> en meses. Recorre la curva.</T>
      <div className="c1-pizarra">
        <Plano x={[0, 8]} y={[30, 66]} marcasY={10} alto={200} rotuloX="t" rotuloY="A"
          curvas={[{ f: A, color: "s", desde: 0, hasta: 8 }]}
          segmentos={[
            ...(vistos.s ? [{ x1: 0, y1: 30, x2: 4, y2: 30, color: "ok", ancho: 7 }] : []),
            ...(vistos.b ? [{ x1: 4, y1: 30, x2: 8, y2: 30, color: "p", ancho: 7 }] : []),
          ]}
          puntos={[{ id: "p", x: t, y: A(t), color: "s", etiqueta: `${flecha} ${fmt(A(t))} %`, dx: t > 5 ? -76 : 10, dy: 22 }]} />
        <p className="c1-estado" style={{ color: cima ? "var(--c1-ink)" : sube ? "var(--c1-ok)" : "var(--t-fac)" }}>{cima ? "La cima: ni sube ni baja aquí" : sube ? "Al avanzar t, A sube: creciente" : "Al avanzar t, A baja: decreciente"}</p>
      </div>
      <Deslizador etiqueta="Mes t" valor={t} min={0} max={8} paso={0.5} onCambio={mover} color="var(--t-lin)" formato={fmt} />
      {vistos.s && vistos.b && <T dos>Creciente en (0, 4), decreciente en (4, 8). Los intervalos van en el eje <b>t</b>, no en el eje A.</T>}
    </>
  );
}

function P2({ listo }) {
  return (
    <Opciones compromiso onBien={listo} pregunta="Una curva está toda por encima del eje horizontal. ¿Es creciente?" opciones={[
      { texto: "Sí: está arriba, así que es positiva y crece.", bien: false, devolucion: "Estar arriba dice que el valor es positivo, no que suba. La aprobación de la pantalla anterior es positiva y aun así baja después del mes 4." },
      { texto: "No se sabe: creciente es que suba al avanzar, no que esté arriba.", bien: true, devolucion: "Exacto: crecer es cambiar hacia arriba al moverse a la derecha." },
    ]} />
  );
}

function P3({ listo, onFallo }) {
  return (
    <>
      <Enunciado rol="Eres consultor de una campaña." situacion="La intención de voto es V(t) = 20 + 6t − t², en %, con t en semanas entre 0 y 6. Su máximo está en t = 3."
        datos={`${S("V")}(${E("t")}) = 20 + 6${E("t")} - ${E("t")}^2`} pregunta="¿En qué intervalo de t es creciente V?" />
      <Respuesta tipo="intervalo" correcta="(0, 3)" otras={["[0, 3]", "[0, 3)", "(0, 3]"]} onBien={listo} onFallo={onFallo} alAcertar="Exacto: de la semana 0 a la 3 sube; después baja."
        tipicos={[{ resp: "(20, 29)", mensaje: "Esos son valores de V. El intervalo va en el eje t (las semanas)." }, { resp: "(3, 6)", mensaje: "Ahí la intención baja: es decreciente." }]} />
    </>
  );
}

export default function U8Creciente({ terminar, onFallo }) {
  return (
    <Aprender rotulo="Funciones · U8" titulo="Crecientes y decrecientes" etiqueta="calculo-1/creciente-decreciente" terminar={terminar} onFallo={onFallo}
      pantallas={[{ titulo: "Sube y baja", C: P1 }, { titulo: "Predice", C: P2 }, { titulo: "Ahora tú", C: P3 }]} />
  );
}
