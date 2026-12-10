import { useState } from "react";
import { Aprender, T, F, E, S, P, K, Opciones, Deslizador, Respuesta, Enunciado, Ficha } from "../../comun/base.jsx";
import { Plano } from "../../comun/graficos.jsx";
import { dec } from "../../comun/numeros.js";
import { f, df, ddf } from "./comun-cubica.js";

/* O4 · Concavidad: la tangente recorre la curva. Si queda debajo, cóncava hacia arriba (f′ crece, f″ > 0). */

function P1({ listo }) {
  const [x, setX] = useState(-1.5);
  const [lados, setLados] = useState({ i: true, d: false });
  const mover = (v) => { setX(v); const n = { i: lados.i || v < 0, d: lados.d || v > 0 }; setLados(n); if (n.i && n.d) listo(); };
  const m = df(x); const c2 = ddf(x);
  const txt = c2 > 0 ? "La tangente queda debajo: cóncava hacia arriba. f″ > 0." : c2 < 0 ? "La tangente queda encima: cóncava hacia abajo. f″ < 0." : "En x = 0 la tangente cruza la curva: punto de inflexión.";
  return (
    <>
      <T>Mueve la tangente por <F t={`${S("f")}(${E("x")}) = ${E("x")}^3 - 3${E("x")}`} />. ¿Queda encima o debajo?</T>
      <div className="c1-pizarra">
        <Plano x={[-2.5, 2.5]} y={[-6, 6]} marcasY={2} alto={200}
          curvas={[{ f, color: "s", desde: -2.5, hasta: 2.5 }]} rectas={[{ m, b: f(x) - m * x, color: "p", ancho: 2 }]}
          puntos={[{ id: "a", x, y: f(x), color: "e" }, ...(lados.i && lados.d ? [{ id: "i", x: 0, y: 0, color: "k", etiqueta: "inflexión", dx: 8, dy: -10 }] : [])]} />
        <p className="c1-estado" aria-live="polite"><F t={`${P("f''")}(${E(dec(x, 1).replace(",", "{,}"))}) = ${dec(c2, 0)}`} /></p>
      </div>
      <Deslizador etiqueta="Punto x" valor={x} min={-2} max={2} paso={0.5} onCambio={mover} color="var(--t-lin)" formato={(v) => dec(v, 1)} />
      <T dos>{txt}</T>
    </>
  );
}

function P2({ listo }) {
  const [rev, setRev] = useState(false);
  return (
    <>
      <Opciones compromiso onElegir={() => { setRev(true); listo(); }} pregunta="¿Cóncava hacia arriba quiere decir creciente?" opciones={[
        { texto: "Sí: si se abre hacia arriba, sube.", bien: false, devolucion: "No. Mira x² a la izquierda de 0: baja, y aun así es cóncava hacia arriba." },
        { texto: "No: puede bajar y ser cóncava hacia arriba.", bien: true, devolucion: "Exacto. La concavidad habla de cómo cambia la pendiente (f″), no de si f sube (f′)." },
      ]} />
      {rev && <div className="c1-pizarra c1-entra"><Plano x={[-3, 3]} y={[-1, 9]} marcasY={2} alto={180}
        curvas={[{ f: (x) => x * x, color: "s", desde: -3, hasta: 0 }, { f: (x) => x * x, color: "tenue", desde: 0, hasta: 3 }]}
        puntos={[{ id: "a", x: -2, y: 4, color: "p", etiqueta: "baja y es cóncava ↑", dx: 10, dy: 4 }]} /></div>}
      {rev && <Ficha titulo="Concavidad e inflexión" definicion={<>Si <F t="f''(x) > 0" /> en un intervalo, f es cóncava hacia arriba ahí (la tangente queda debajo); si <F t="f''(x) < 0" />, cóncava hacia abajo. Un punto de inflexión es donde la concavidad cambia.</>}
        ejemplos={[{ tex: "x^3 - 3x:\\ x = 0", nota: "f″ cambia de − a +" }]}
        contraejemplos={[{ tex: "x^4:\\ x = 0", nota: "f″ = 0, pero no cambia de signo" }]} />}
    </>
  );
}

function P3({ listo, onFallo }) {
  return (
    <>
      <Enunciado rol="Eres analista de un observatorio fiscal." situacion="Un modelo de ejemplo da la deuda f(x) = x³ − 6x², con x en años. Su segunda derivada es f″(x) = 6x − 12."
        datos={`${P("f''")}(${E("x")}) = 6${E("x")} - 12`} pregunta="¿En qué x está el punto de inflexión?" />
      <Respuesta tipo="numero" correcta={2} onBien={listo} onFallo={onFallo} alAcertar="Exacto: f″ = 0 en x = 2 y cambia de signo ahí."
        tipicos={[{ resp: 4, mensaje: "Ahí f′ = 0: es un número crítico. La inflexión es donde f″ cambia de signo." }, { resp: 0, mensaje: "Ahí f′ = 0. Resuelve 6x − 12 = 0." }]} />
    </>
  );
}

export default function O4Concavidad({ terminar, onFallo }) {
  return (
    <Aprender rotulo="Optimización · O4" titulo="Concavidad y puntos de inflexión" etiqueta="calculo-1/concavidad" terminar={terminar} onFallo={onFallo}
      pantallas={[{ titulo: "La tangente", C: P1 }, { titulo: "Predice", C: P2 }, { titulo: "Ahora tú", C: P3 }]} />
  );
}
