import { useState } from "react";
import { Aprender, T, F, E, S, P, K, Opciones, Deslizador, Ficha } from "../../comun/base.jsx";
import { Plano } from "../../comun/graficos.jsx";
import { dec } from "../../comun/numeros.js";

/* G5 · Derivadas de sen y cos, en un solo Aprender corto (decisión de Mateo, 9-dic): la pendiente de sen x dibuja cos x. */

const PI = Math.PI;

function P1({ listo }) {
  const [x, setX] = useState(0);
  const mover = (v) => { setX(v); if (v >= PI) listo(); };
  const m = Math.cos(x);
  return (
    <>
      <T>Arriba, <F t={`${S("y")} = \\operatorname{sen} ${E("x")}`} /> con su tangente. Abajo se dibuja su pendiente.</T>
      <div className="c1-pizarra">
        <Plano x={[0, 6.5]} y={[-1.5, 1.5]} marcasY={1} alto={140} curvas={[{ f: Math.sin, color: "s" }]} rectas={[{ m, b: Math.sin(x) - m * x, color: "p" }]} puntos={[{ id: "p", x, y: Math.sin(x), color: "s" }]} />
        <Plano x={[0, 6.5]} y={[-1.5, 1.5]} marcasY={1} alto={140} rotuloY="pendiente"
          curvas={[{ f: Math.cos, color: "tenue", guion: true }, { f: Math.cos, color: "p", desde: 0, hasta: Math.max(0.001, x) }]} puntos={[{ id: "q", x, y: m, color: "p", etiqueta: dec(m), dx: 8 }]} />
      </div>
      <Deslizador etiqueta="x (radianes)" valor={x} min={0} max={6.25} paso={0.25} onCambio={mover} color="var(--t-lin)" formato={dec} />
      <T dos>{x >= PI ? "La pendiente de sen x dibuja exactamente cos x (la punteada)." : "Avanza hasta pasar π ≈ 3,14."}</T>
    </>
  );
}

function P2({ listo }) {
  return (
    <>
      <Opciones compromiso onBien={listo} pregunta="Entonces, ¿(cos x)′ = sen x?" opciones={[
        { texto: "Sí: es el mismo cambio al revés.", bien: false, devolucion: "Justo después de 0, cos x baja (pendiente negativa) y sen x es positivo. Falta el signo: (cos x)′ = −sen x." },
        { texto: "No: (cos x)′ = −sen x.", bien: true, devolucion: "Exacto. Después de 0, cos x baja: la pendiente es negativa." },
      ]} />
      <Ficha titulo="Derivadas de seno y coseno" definicion={<>Con x en radianes: <F t="\tfrac{d}{dx}(\operatorname{sen} x) = \cos x" /> y <F t="\tfrac{d}{dx}(\cos x) = -\operatorname{sen} x" />.</>}
        ejemplos={[{ tex: "(3\\operatorname{sen} x)' = 3\\cos x", nota: "" }]}
        contraejemplos={[{ tex: "(\\cos x)' = \\operatorname{sen} x", nota: "falta el signo" }]} />
    </>
  );
}

export default function G5Trigonometricas({ terminar, onFallo }) {
  return (
    <Aprender rotulo="Reglas · G5" titulo="Derivadas de seno y coseno" etiqueta="calculo-1/derivada-trigonometrica" terminar={terminar} onFallo={onFallo}
      pantallas={[{ titulo: "La pendiente del seno", C: P1 }, { titulo: "Predice", C: P2 }]} />
  );
}
