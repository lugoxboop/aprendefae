import { Aprender, T, F, E, S, P, K, Respuesta, PasoAPaso, Ficha, Dice } from "../../comun/base.jsx";

/* V3 · Definición: f′(a) = lím_{h→0} [f(a + h) − f(a)] / h. El ejemplo resuelto se retira. */

const DEF = `${S("f")}'(${E("a")}) = \\lim_{${P("h")}\\to 0} \\dfrac{${S("f")}(${E("a")} + ${P("h")}) - ${S("f")}(${E("a")})}{${P("h")}}`;

function P1({ listo, onFallo }) {
  const a = E("a"); const h = P("h");
  return (
    <>
      <div className="c1-pizarra"><F t={DEF} bloque chica /></div>
      <T dos>La pendiente de la secante, con h cada vez más pequeño. Con <F t={`${S("f")}(${E("x")}) = ${E("x")}^2`} />:</T>
      <PasoAPaso onFallo={onFallo} onFin={listo} pasos={[
        { tex: `\\dfrac{(${a} + ${h})^2 - ${a}^2}{${h}}`, porque: "Lo que entra a f es todo (a + h)." },
        { tex: `= \\dfrac{2${a}${h} + ${h}^2}{${h}}`, porque: "(a + h)² = a² + 2ah + h²; el a² se cancela.",
          pregunta: { texto: "¿Por qué no queda (a² + h² − a²)/h?", opciones: [
            { texto: "Porque (a + h)² no es a² + h²: falta 2ah.", bien: true, devolucion: "Exacto. Es el error de T3 que vuelve aquí." },
            { texto: "Sí queda así: da h.", bien: false, devolucion: "(a + h)² = a² + 2ah + h². Sin el 2ah, la derivada saldría 0." },
          ] } },
        { tex: `= 2${a} + ${h}`, porque: "Dividimos entre h (h ≠ 0 en el límite)." },
        { tex: `\\to ${S("f")}'(${a}) = ${S("2" + a)}`, porque: "Con h → 0 queda 2a." },
      ]} />
    </>
  );
}

function P2({ listo, onFallo }) {
  const a = E("a"); const h = P("h");
  return (
    <>
      <T>Con <F t={`${S("f")}(${E("x")}) = 3${E("x")} + 1`} /> te toca el final.</T>
      <PasoAPaso onFallo={onFallo} onFin={listo} pasos={[
        { tex: `\\dfrac{3(${a} + ${h}) + 1 - (3${a} + 1)}{${h}}`, porque: "Sustituimos en la definición." },
        { tex: `= \\dfrac{3${h}}{${h}}`, porque: "Todo se cancela menos 3h." },
        { tex: `${S("f")}'(${a}) = ${S("3")}`, hueco: { tipo: "numero", pide: "simplifica y haz h → 0. ¿Cuánto vale f′(a)?", correcta: 3,
          tipicos: [{ resp: 0, mensaje: "3h/h no es 0: es 3 (h ≠ 0)." }], alAcertar: "Bien: una recta tiene la misma pendiente en todas partes, 3." } },
      ]} />
    </>
  );
}

function P3({ listo, onFallo }) {
  return (
    <>
      <T>Con <F t={`${S("f")}(${E("x")}) = ${E("x")}^2`} />, ya sabes que <F t={`${S("f")}'(${E("a")}) = 2${E("a")}`} />. ¿Cuánto vale <F t={`${S("f")}'(${E("5")})`} />?</T>
      <Respuesta tipo="numero" correcta={10} onBien={listo} onFallo={onFallo} alAcertar="Exacto: 2·5 = 10. En x = 5 la curva sube 10 por cada unidad."
        tipicos={[{ resp: 25, mensaje: "Eso es f(5): el valor. La derivada es la pendiente: 2·5." }]} />
      <Ficha titulo="Derivada en un punto" definicion={<>La <b>derivada de f en a</b> es <F t="f'(a) = \lim_{h\to 0}\frac{f(a+h)-f(a)}{h}" />, si el límite existe. Es la pendiente de la recta tangente en (a, f(a)).</>}
        ejemplos={[{ tex: "(x^2)'\\big|_{a} = 2a", nota: "" }]}
        contraejemplos={[{ tex: "f(a+h) = f(a) + h", nota: "falso en general" }]} />
    </>
  );
}

export default function V3Definicion({ terminar, onFallo }) {
  return (
    <Aprender rotulo="La derivada · V3" titulo="Definición de derivada" etiqueta="calculo-1/definicion-derivada" terminar={terminar} onFallo={onFallo}
      pantallas={[{ titulo: "Paso a paso", C: P1 }, { titulo: "Te falta uno", C: P2 }, { titulo: "Ahora tú", C: P3 }]} />
  );
}
