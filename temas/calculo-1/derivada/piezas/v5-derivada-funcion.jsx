import { useState } from "react";
import { Aprender, T, F, E, S, P, K, Opciones, Deslizador, Respuesta, Enunciado } from "../../comun/base.jsx";
import { Plano } from "../../comun/graficos.jsx";
import { dec } from "../../comun/numeros.js";
import { A, dA } from "./comun-aprobacion.js";

/* V5 · La derivada como función: f′ dibuja, punto por punto, la pendiente de f. */

function P1({ listo }) {
  const [t, setT] = useState(1);
  const [vistos, setVistos] = useState({});
  const mover = (v) => { setT(v); const n = { ...vistos, [v < 4 ? "s" : v > 4 ? "b" : "c"]: true }; setVistos(n); if (n.s && n.b && n.c) listo(); };
  const m = dA(t);
  return (
    <>
      <T>Arriba, la aprobación <F t={`${S("A")}(${E("t")})`} /> con su tangente. Abajo se dibuja <F t={`${P("A'")}(${E("t")})`} />: la pendiente en cada mes.</T>
      <div className="c1-pizarra">
        <Plano x={[0, 8]} y={[35, 60]} marcasY={5} alto={160} rotuloX="t" rotuloY="A"
          curvas={[{ f: A, color: "s", desde: 0, hasta: 8 }]} rectas={[{ m, b: A(t) - m * t, color: "p" }]}
          puntos={[{ id: "p", x: t, y: A(t), color: "s" }]} />
        <Plano x={[0, 8]} y={[-9, 9]} marcasY={4} alto={140} rotuloX="t" rotuloY="A′"
          curvas={[{ f: dA, color: "p", desde: 0, hasta: t }]}
          puntos={[{ id: "q", x: t, y: m, color: "p", etiqueta: `A′ = ${dec(m)}`, dx: t > 5 ? -76 : 10 }]} />
      </div>
      <Deslizador etiqueta="Mes t" valor={t} min={0} max={8} paso={0.5} onCambio={mover} color="var(--t-lin)" formato={dec} />
      <T dos>{vistos.s && vistos.b && vistos.c ? "Donde A sube, A′ > 0; en la cima, A′ = 0; donde baja, A′ < 0." : "Recorre todo, incluida la cima (t = 4)."}</T>
    </>
  );
}

function P2({ listo }) {
  return (
    <Opciones compromiso onBien={listo} pregunta="¿La gráfica de f′ se parece a la de f?" opciones={[
      { texto: "Sí: es la misma forma, un poco movida.", bien: false, devolucion: "Arriba hay una montaña; abajo, una recta que baja. f′ no copia la forma: registra la pendiente." },
      { texto: "No: f′ registra pendientes, no alturas.", bien: true, devolucion: "Exacto. La cima de f es donde f′ cruza el 0." },
    ]} />
  );
}

function P3({ listo, onFallo }) {
  return (
    <>
      <Enunciado rol="Eres consultor de un gobierno." situacion="La aprobación tiene derivada A′(t) = 8 − 2t (puntos por mes)."
        datos={`${P("A'")}(${E("t")}) = 8 - 2${E("t")}`} pregunta="¿En qué mes t deja de subir la aprobación?" />
      <Respuesta tipo="numero" correcta={4} onBien={listo} onFallo={onFallo} alAcertar="Exacto: A′(4) = 0. Antes es positiva (sube); después, negativa (baja)."
        tipicos={[{ resp: 8, mensaje: "8 es A′(0), el ritmo al inicio. Busca dónde A′ vale 0." }]} />
    </>
  );
}

export default function V5DerivadaFuncion({ terminar, onFallo }) {
  return (
    <Aprender rotulo="La derivada · V5" titulo="La derivada como función" etiqueta="calculo-1/derivada-funcion" terminar={terminar} onFallo={onFallo}
      pantallas={[{ titulo: "Dibuja f′", C: P1 }, { titulo: "Predice", C: P2 }, { titulo: "Ahora tú", C: P3 }]} />
  );
}
