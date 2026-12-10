import { useState } from "react";
import { Aprender, T, F, E, S, P, K, Opciones, Seg, Deslizador, Respuesta, Enunciado, Ficha } from "../../comun/base.jsx";
import { Plano } from "../../comun/graficos.jsx";
import { dec, miles } from "../../comun/numeros.js";

/* M3 · Límites infinitos y asíntotas verticales: f(x) crece sin cota cerca de a. El signo depende del lado. */

const HS = [1, 0.5, 0.1, 0.01, 0.001];
const f = (x) => 1 / (x - 3);

function P1({ listo }) {
  const [lado, setLado] = useState("d");
  const [k, setK] = useState(0);
  const [vistos, setVistos] = useState({});
  const marcar = (l, i) => { const n = { ...vistos }; if (i >= 3) n[l] = true; setVistos(n); if (n.i && n.d) listo(); };
  const x = lado === "d" ? 3 + HS[k] : 3 - HS[k];
  const y = f(x);
  return (
    <>
      <T>La función de ejemplo <F t={`${S("f")}(${E("x")}) = \\dfrac{1}{${E("x")} - 3}`} />. Acércate a 3 y mira el valor.</T>
      <Seg etiqueta="Lado" valor={lado} onCambio={(v) => { setLado(v); marcar(v, k); }} opciones={[{ v: "i", l: "Izquierda" }, { v: "d", l: "Derecha" }]} />
      <div className="c1-pizarra">
        <Plano x={[-1, 7]} y={[-6, 6]} marcasY={2} alto={220} rectas={[{ vertical: 3, color: "tenue", guion: true }]}
          curvas={[{ f, color: "s", desde: -1, hasta: 2.999 }, { f, color: "s", desde: 3.001, hasta: 7 }]}
          puntos={Math.abs(y) <= 6 ? [{ id: "p", x, y, color: lado === "d" ? "p" : "e" }] : []} />
        <p className="c1-estado" style={{ color: lado === "d" ? "var(--t-fac)" : "var(--t-lin)" }}>x = {dec(x, 3)} → f(x) = {Math.abs(y) >= 1000 ? (y < 0 ? "−" : "") + miles(Math.abs(y)) : dec(y, 2)}</p>
      </div>
      <Deslizador etiqueta="Distancia a 3" valor={k} min={0} max={4} onCambio={(i) => { setK(i); marcar(lado, i); }} color="var(--t-lin)" formato={(i) => dec(HS[i], 3)} />
      <T dos>{vistos.i && vistos.d ? "Por la derecha crece sin cota (+∞); por la izquierda baja sin cota (−∞)." : "Acércate mucho, por los dos lados."}</T>
    </>
  );
}

function P2({ listo }) {
  return (
    <>
      <Opciones compromiso onBien={listo} pregunta="¿Es cierto que el límite de 1/(x − 3) cuando x → 3 es +∞?" opciones={[
        { texto: "Sí: 1/0 = ∞.", bien: false, devolucion: "1/0 no es un número, y el signo depende del lado: −∞ por la izquierda, +∞ por la derecha." },
        { texto: "No: por la izquierda es −∞ y por la derecha +∞.", bien: true, devolucion: "Exacto. Hay que mirar el signo de cada lado." },
      ]} />
      <Ficha titulo="Asíntota vertical" definicion={<>La recta x = a es una <b>asíntota vertical</b> de f si al menos uno de los límites laterales en a es +∞ o −∞. ∞ no es un número: dice que f crece (o baja) sin cota.</>}
        ejemplos={[{ tex: "\\lim_{x\\to 3^+}\\tfrac{1}{x-3} = +\\infty", nota: "" }, { tex: "\\lim_{x\\to 3^-}\\tfrac{1}{x-3} = -\\infty", nota: "" }]}
        contraejemplos={[{ tex: "\\tfrac{1}{0} = \\infty", nota: "no es una cuenta" }]} />
    </>
  );
}

function P3({ listo, onFallo }) {
  return (
    <>
      <Enunciado rol="Eres analista de un ministerio." situacion="El costo promedio por beneficiario es C(q) = 500/(q + 4), con q real en el modelo."
        datos={`${S("C")}(${E("q")}) = \\dfrac{500}{${E("q")} + 4}`} pregunta="¿En qué valor de q está su asíntota vertical?" />
      <Respuesta tipo="numero" correcta={-4} onBien={listo} onFallo={onFallo} alAcertar="Exacto: en q = −4 el denominador se hace 0 y el numerador no."
        tipicos={[{ resp: 4, mensaje: "q + 4 = 0 cuando q = −4, no 4." }, { resp: 500, mensaje: "500 es el numerador. La asíntota está donde el denominador vale 0." }]} />
    </>
  );
}

export default function M3Infinito({ terminar, onFallo }) {
  return (
    <Aprender rotulo="Límites · M3" titulo="Límites infinitos y asíntotas verticales" etiqueta="calculo-1/limite-infinito" terminar={terminar} onFallo={onFallo}
      pantallas={[{ titulo: "Sin cota", C: P1 }, { titulo: "Predice", C: P2 }, { titulo: "Ahora tú", C: P3 }]} />
  );
}
