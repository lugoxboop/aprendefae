import { Aprender, T, F, E, S, P, K, Opciones, Respuesta, PasoAPaso, Ficha } from "../../comun/base.jsx";
import { TX } from "./teclas.js";

/* G1 · Regla de la potencia (xⁿ)′ = n·xⁿ⁻¹, múltiplo constante, suma y diferencia. El patrón sale de la definición. */

function P1({ listo }) {
  return (
    <>
      <T>Con la definición (como en V3) se obtiene esto. Mira el patrón:</T>
      <div className="c1-tramos" role="list" aria-label="Derivadas obtenidas con la definición">
        {[["x", "1"], ["x^2", "2x"], ["x^3", "3x^2"]].map(([f, d], k) => (
          <div key={k} role="listitem" className="c1-tramo" style={{ "--c": "var(--t-fac)" }}><F t={`(${S(f)})' = ${P(d)}`} /></div>
        ))}
      </div>
      <Opciones compromiso onBien={listo} pregunta="Siguiendo el patrón, ¿(x⁴)′?" opciones={[
        { texto: "4x³", bien: true, devolucion: "Exacto: el exponente baja a multiplicar y el nuevo exponente es uno menos." },
        { texto: "4x⁴", bien: false, devolucion: "El exponente baja, pero también se le resta 1: 4x³. Mira x² → 2x (no 2x²)." },
      ]} />
      <Ficha titulo="Reglas básicas" definicion={<><F t="(x^n)' = n\,x^{n-1}" /> para todo n real. Además <F t="(c\,f)' = c\,f'" />, <F t="(f \pm g)' = f' \pm g'" /> y la derivada de una constante es 0.</>}
        ejemplos={[{ tex: "(x^{1/2})' = \\tfrac12 x^{-1/2}", nota: "" }, { tex: "(7)' = 0", nota: "" }]}
        contraejemplos={[{ tex: "(x^5)' = 5x^5", nota: "falta restar 1" }, { tex: "(7)' = 1", nota: "una constante no cambia" }]} />
    </>
  );
}

function P2({ listo, onFallo }) {
  const x = E("x");
  return (
    <>
      <T>Deriva <F t={`${S("f")}(${x}) = 3${x}^5 - 2${x} + ${K("7")}`} />, término a término.</T>
      <PasoAPaso onFallo={onFallo} onFin={listo} pasos={[
        { tex: `(3${x}^5)' = 3\\cdot 5${x}^4 = 15${x}^4`, porque: "El 3 espera; el 5 baja y queda x⁴." },
        { tex: `(-2${x})' = -2`, porque: "x tiene derivada 1." },
        { tex: `(${K("7")})' = 0`, porque: "Una constante no cambia: pendiente 0.",
          pregunta: { texto: "¿Por qué la derivada de 7 es 0?", opciones: [
            { texto: "Porque y = 7 es una recta horizontal: no sube ni baja.", bien: true, devolucion: "Exacto: pendiente 0." },
            { texto: "Porque 7 no tiene x, así que da 1.", bien: false, devolucion: "Sin x, la gráfica es horizontal: pendiente 0, no 1." },
          ] } },
        { tex: `${S("f")}'(${x}) = 15${x}^4 - 2`, porque: "Sumamos las piezas." },
      ]} />
    </>
  );
}

function P3({ listo, onFallo }) {
  return (
    <>
      <T>Escribe la derivada de <F t={`${S("f")}(${E("x")}) = 4${E("x")}^3 - 5${E("x")}^2 + 6`} />.</T>
      <Respuesta tipo="expresion" teclas={TX} correcta="12x^2-10x" onBien={listo} onFallo={onFallo} alAcertar="Exacto: 12x² − 10x. El 6 desaparece."
        tipicos={[{ resp: "12x^3-10x^2", mensaje: "Bajaste el exponente pero no le restaste 1: 4·3x², no 12x³." }, { resp: "12x^2-10x+1", mensaje: "La derivada de 6 es 0, no 1." }]} />
    </>
  );
}

export default function G1Potencia({ terminar, onFallo }) {
  return (
    <Aprender rotulo="Reglas · G1" titulo="Regla de la potencia" etiqueta="calculo-1/regla-potencia" terminar={terminar} onFallo={onFallo}
      pantallas={[{ titulo: "El patrón", C: P1 }, { titulo: "Término a término", C: P2 }, { titulo: "Ahora tú", C: P3 }]} />
  );
}
