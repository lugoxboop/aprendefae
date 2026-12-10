import { useState } from "react";
import { Aprender, T, F, E, S, P, K, Opciones, Seg, Enunciado, Ficha } from "../../comun/base.jsx";
import { Plano } from "../../comun/graficos.jsx";
import { dec } from "../../comun/numeros.js";

/* O9 · Aversión al riesgo con la derivada. Lotería 0 o 100 (mitad y mitad) contra 50 seguros: misma ganancia esperada.
   La utilidad esperada de la lotería es el punto medio de la cuerda; la del seguro, la curva en 50. Decide u″. */

const U = {
  conc: { f: (x) => 10 * Math.sqrt(x), n: "Cóncava", tex: "u = 10\\sqrt{x}", tipo: "averso", txt: "La curva queda encima de la cuerda: los 50 seguros valen más que la lotería. Prefiere lo seguro: averso al riesgo." },
  lin: { f: (x) => x, n: "Lineal", tex: "u = x", tipo: "neutral", txt: "Curva y cuerda coinciden: le da igual. Neutral al riesgo." },
  conv: { f: (x) => (x * x) / 100, n: "Convexa", tex: "u = \\tfrac{x^2}{100}", tipo: "amante", txt: "La curva queda debajo de la cuerda: prefiere apostar. Amante del riesgo." },
};

function P1({ listo }) {
  const [v, setV] = useState("conc");
  const [vistos, setVistos] = useState(new Set(["conc"]));
  const ver = (x) => { setV(x); const n = new Set(vistos).add(x); setVistos(n); if (n.size >= 3) listo(); };
  const u = U[v]; const seguro = u.f(50); const loteria = (u.f(0) + u.f(100)) / 2;
  return (
    <>
      <T>Lotería: <F t={K("0")} /> o <F t={K("100")} /> millones, mitad y mitad. O <F t={E("50")} /> seguros. Misma ganancia esperada.</T>
      <Seg etiqueta="Forma de la utilidad" valor={v} onCambio={ver} opciones={Object.entries(U).map(([k, x]) => ({ v: k, l: x.n }))} />
      <div className="c1-pizarra">
        <Plano x={[0, 100]} y={[0, 100]} marcas={25} marcasY={25} alto={210} rotuloX="x" rotuloY="u" margenIzq={34}
          curvas={[{ f: u.f, color: "s", desde: 0, hasta: 100 }]}
          segmentos={[{ x1: 0, y1: u.f(0), x2: 100, y2: u.f(100), color: "k", guion: true, ancho: 2 }, { x1: 50, y1: 0, x2: 50, y2: Math.max(seguro, loteria), color: "tenue", guion: true, ancho: 1.5 }]}
          puntos={[{ id: "s", x: 50, y: seguro, color: "e", etiqueta: "seguro", dx: v === "conv" ? 8 : -62, dy: v === "conv" ? 18 : -6 }, ...(v !== "lin" ? [{ id: "l", x: 50, y: loteria, color: "k", etiqueta: "lotería", dx: v === "conv" ? -64 : 8, dy: v === "conv" ? -6 : 18 }] : [])]} />
        <p className="c1-estado" aria-live="polite"><F t={`${u.tex}:\\ ${E("u(50)")} = ${dec(seguro, 1).replace(",", "{,}")}\\ \\text{vs}\\ ${K(dec(loteria, 1).replace(",", "{,}"))}`} /></p>
      </div>
      <T dos>{u.txt}</T>
    </>
  );
}

function P2({ listo }) {
  return (
    <>
      <T>Ana: <F t={`u_A = 20\\sqrt{x}`} />. Beto: <F t={`u_B = 10\\sqrt{x}`} />. La curva de Ana siempre va más arriba.</T>
      <Opciones compromiso onBien={listo} pregunta="¿Ana es más aversa al riesgo que Beto?" opciones={[
        { texto: "Sí: su utilidad es más alta.", bien: false, devolucion: "La altura no dice nada del riesgo. Las dos son √x estirada: la misma forma, la misma decisión ante la lotería." },
        { texto: "No: lo que decide es la forma, no la altura.", bien: true, devolucion: "Exacto. Ambas son cóncavas del mismo modo: las dos prefieren lo seguro por igual." },
      ]} />
      <Ficha titulo="Actitud ante el riesgo" definicion={<>Con una utilidad u(x) de la riqueza: si <F t="u'' < 0" /> (cóncava), la persona es aversa al riesgo; si <F t="u'' = 0" /> (lineal), neutral; si <F t="u'' > 0" /> (convexa), amante del riesgo.</>}
        ejemplos={[{ tex: "u = \\sqrt{x}:\\ u'' = -\\tfrac{1}{4}x^{-3/2} < 0", nota: "aversa" }]}
        contraejemplos={[{ tex: "u \\text{ alta} \\Rightarrow \\text{aversa}", nota: "falso: decide la forma" }]} />
    </>
  );
}

function P3({ listo }) {
  return (
    <>
      <Enunciado rol="Eres asesor de un fondo de pensiones públicas." situacion="Un afiliado tiene utilidad u(x) = ln x, con x su ahorro en millones. Su segunda derivada es u″(x) = −1/x²."
        datos={`${P("u''")}(${E("x")}) = -\\dfrac{1}{${E("x")}^2}`} pregunta="¿Qué actitud ante el riesgo tiene?" />
      <Opciones onBien={listo} opciones={[
        { texto: "Averso al riesgo.", bien: true, devolucion: "Exacto: u″ < 0 para todo x > 0. Cóncava: prefiere lo seguro." },
        { texto: "Neutral al riesgo.", bien: false, devolucion: "Neutral exige u″ = 0. Aquí −1/x² nunca es cero." },
        { texto: "Amante del riesgo.", bien: false, devolucion: "Amante exige u″ > 0. Aquí −1/x² siempre es negativa." },
      ]} />
    </>
  );
}

export default function O9AversionRiesgo({ terminar, onFallo }) {
  return (
    <Aprender rotulo="Optimización · O9" titulo="Aversión al riesgo con la derivada" etiqueta="calculo-1/aversion-riesgo" terminar={terminar} onFallo={onFallo}
      pantallas={[{ titulo: "La lotería", C: P1 }, { titulo: "Predice", C: P2 }, { titulo: "Clasifica", C: P3 }]} />
  );
}
