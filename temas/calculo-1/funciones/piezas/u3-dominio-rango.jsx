import { useState } from "react";
import { Aprender, T, F, E, S, K, PasoAPaso, Respuesta, Enunciado, Seg, Ficha } from "../../comun/base.jsx";
import { Plano } from "../../comun/graficos.jsx";

/* U3 · Dominio y rango: ¿qué no puede entrar a la máquina? ¿qué puede salir? */

const x = E("x");

function P1({ listo, onFallo }) {
  return (
    <>
      <T>El <b>dominio</b> son las entradas que la máquina acepta. Dos cosas la rompen: <b>dividir entre 0</b> y <b>raíz par de un negativo</b>.</T>
      <PasoAPaso onFallo={onFallo} onFin={listo} pasos={[
        { tex: `${S("f")}(${x}) = \\sqrt{${x} - 2}`, porque: "Hay una raíz cuadrada: lo de adentro no puede ser negativo." },
        { tex: `${x} - 2 \\ge 0`, pregunta: { texto: "¿Por qué ≥ y no > ?", opciones: [
          { texto: "Porque √0 = 0 existe: el cero sí puede entrar.", bien: true, devolucion: "Exacto. Solo los negativos rompen la raíz." },
          { texto: "Porque es una desigualdad lineal.", bien: false, devolucion: "Lo es, pero eso no decide el ≥. Lo decide que √0 sí existe." },
        ] } },
        { tex: `\\text{Dominio: } [${K("2")},\\ \\infty)`, porque: "Despejamos: x ≥ 2." },
        { tex: `${S("g")}(${x}) = \\dfrac{1}{${x} - 3}`, porque: "Ahora una fracción: el denominador no puede valer 0." },
        { tex: `(-\\infty,${K("3")}) \\cup (${K("3")},\\infty)`, hueco: { tipo: "intervalo", pide: "escribe todos los reales menos el que hace 0 al denominador (usa ∪).", correcta: "(-∞,3) ∪ (3,∞)",
          tipicos: [{ resp: "(-∞,∞)", mensaje: "Con x = 3 queda 1/0: el 3 no puede entrar." }, { resp: "(3,∞)", mensaje: "Los menores que 3 sí pueden entrar: x − 3 es negativo, pero no es 0." }], alAcertar: "Bien: todos menos el 3." } },
      ]} />
    </>
  );
}

function P2({ listo }) {
  const [eje, setEje] = useState("dom");
  const [vistos, setVistos] = useState({ dom: true });
  const cambiar = (v) => { setEje(v); const n = { ...vistos, [v]: true }; setVistos(n); if (n.dom && n.ran) listo(); };
  return (
    <>
      <Seg etiqueta="Qué sombrear" valor={eje} onCambio={cambiar} opciones={[{ v: "dom", l: "Dominio (eje x)" }, { v: "ran", l: "Rango (eje y)" }]} />
      <div className="c1-pizarra">
        <Plano x={[-1, 9]} y={[-1, 4]} igual curvas={[{ f: (v) => (v >= 2 ? Math.sqrt(v - 2) : NaN), color: "s", desde: 2 }]}
          segmentos={eje === "dom" ? [{ x1: 2, y1: 0, x2: 9, y2: 0, color: "e", ancho: 8 }] : [{ x1: 0, y1: 0, x2: 0, y2: 4, color: "s", ancho: 8 }]}
          puntos={[{ id: "o", x: 2, y: 0, color: "s" }]} />
        <F t={eje === "dom" ? `\\text{Dominio} = [${K("2")},\\ \\infty)` : `\\text{Rango} = [${K("0")},\\ \\infty)`} bloque chica />
      </div>
      <T dos>{eje === "dom" ? "El dominio se lee en el eje horizontal: dónde hay curva encima o debajo." : "El rango se lee en el eje vertical: qué alturas alcanza la curva."}</T>
      <Ficha titulo="Dominio y rango" definicion={<>El <b>dominio</b> es el conjunto de entradas permitidas. El <b>rango</b> es el conjunto de todas las salidas f(x) posibles.</>}
        ejemplos={[{ tex: "\\sqrt{x-2}:\\ D=[2,\\infty),\\ R=[0,\\infty)", nota: "" }]} contraejemplos={[{ tex: "\\text{Rango de }\\sqrt{x-2} = [2,\\infty)", nota: "eso es el dominio, leído en el eje equivocado" }]} />
    </>
  );
}

function P3({ listo, onFallo }) {
  return (
    <>
      <Enunciado rol="Eres analista de un ministerio." situacion="El costo promedio por beneficiario es C(q) = 500/(q + 4), con q un número real cualquiera en el modelo."
        datos={`${S("C")}(${E("q")}) = \\dfrac{500}{${E("q")} + 4}`} pregunta="¿Cuál es el dominio de C?" />
      <Respuesta tipo="intervalo" correcta="(-∞,-4) ∪ (-4,∞)" onBien={listo} onFallo={onFallo} alAcertar="Exacto: todos menos q = −4, donde se dividiría entre 0."
        tipicos={[{ resp: "(-∞,4) ∪ (4,∞)", mensaje: "Revisa: q + 4 = 0 cuando q = −4, no 4." }, { resp: "(-∞,∞)", mensaje: "Hay un número que hace 0 al denominador." }]} />
    </>
  );
}

export default function U3DominioRango({ terminar, onFallo }) {
  return (
    <Aprender rotulo="Funciones · U3" titulo="Dominio y rango" etiqueta="calculo-1/dominio-rango" terminar={terminar} onFallo={onFallo}
      pantallas={[{ titulo: "¿Qué puede entrar?", C: P1 }, { titulo: "Leerlos en la gráfica", C: P2 }, { titulo: "Ahora tú", C: P3 }]} />
  );
}
