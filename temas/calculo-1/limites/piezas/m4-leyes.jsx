import { Aprender, T, F, E, S, P, K, Respuesta, PasoAPaso, Ficha, Dice } from "../../comun/base.jsx";

/* M4 · Leyes de los límites y sustitución directa (polinomios y racionales con denominador ≠ 0). */

const LEYES = [
  { n: "Suma y resta", tex: "\\lim(f \\pm g) = \\lim f \\pm \\lim g" },
  { n: "Constante por función", tex: "\\lim(c\\,f) = c\\lim f" },
  { n: "Producto", tex: "\\lim(f\\,g) = \\lim f\\cdot\\lim g" },
  { n: "Cociente (si lím g ≠ 0)", tex: "\\lim\\tfrac{f}{g} = \\tfrac{\\lim f}{\\lim g}" },
  { n: "Potencia", tex: "\\lim f^n = (\\lim f)^n" },
];

function P1({ listo }) {
  return (
    <>
      <div className="c1-tramos" role="list" aria-label="Leyes de los límites">
        {LEYES.map((l, k) => <div key={k} role="listitem" className="c1-tramo" style={{ "--c": ["var(--t-lin)", "var(--t-cte)", "var(--t-fac)", "var(--t-cuad)", "var(--c1-ok)"][k] }}><span className="c1-tramo-si">{l.n}</span><F t={l.tex} /></div>)}
      </div>
      <Dice quien="gato">Consecuencia: en un polinomio, o en una racional con denominador ≠ 0 en a, basta <b>sustituir</b> x = a.</Dice>
      <Ficha titulo="Sustitución directa" definicion={<>Si f es un polinomio o una función racional y a está en su dominio, <F t="\lim_{x\to a} f(x) = f(a)" />.</>}
        ejemplos={[{ tex: "\\lim_{x\\to 2}(x^2+1) = 5", nota: "" }]}
        contraejemplos={[{ tex: "\\lim_{x\\to 3}\\tfrac{x^2-9}{x-3}", nota: "3 no está en el dominio: da 0/0" }]} />
      <button type="button" className="c1-boton c1-boton-2" style={{ flex: "0 0 auto" }} onClick={listo}>Entendido</button>
    </>
  );
}

function P2({ listo, onFallo }) {
  const x = E("x");
  return (
    <PasoAPaso onFallo={onFallo} onFin={listo} pasos={[
      { tex: `\\lim_{${x}\\to 2} \\dfrac{${x}^2 + 3${x}}{${x} + 1}`, porque: "Una racional." },
      { tex: `\\text{abajo: } 2 + 1 = 3 \\ne 0`, porque: "El denominador no se anula.",
        pregunta: { texto: "¿Por qué importa que abajo no dé 0?", opciones: [
          { texto: "Porque la ley del cociente solo vale si el límite de abajo no es 0.", bien: true, devolucion: "Exacto. Si diera 0, habría que hacer otra cosa." },
          { texto: "No importa: siempre se sustituye.", bien: false, devolucion: "Sí importa: con 0 abajo, la ley del cociente no se puede usar." },
        ] } },
      { tex: `= \\dfrac{4 + 6}{3} = ${S("\\tfrac{10}{3}")}`, porque: "Sustituimos x = 2." },
    ]} />
  );
}

function P3({ listo, onFallo }) {
  return (
    <>
      <T>Calcula <F t={`\\lim_{${E("x")}\\to 1} (2${E("x")}^3 - ${E("x")} + 4)`} />.</T>
      <Respuesta tipo="numero" correcta={5} onBien={listo} onFallo={onFallo} alAcertar="Exacto: es un polinomio, se sustituye: 2 − 1 + 4 = 5."
        tipicos={[{ resp: 9, mensaje: "Revisa el signo: 2·1³ − 1 + 4 = 5." }]} />
    </>
  );
}

export default function M4Leyes({ terminar, onFallo }) {
  return (
    <Aprender rotulo="Límites · M4" titulo="Leyes de los límites" etiqueta="calculo-1/leyes-limites" terminar={terminar} onFallo={onFallo}
      pantallas={[{ titulo: "Las leyes", C: P1 }, { titulo: "Paso a paso", C: P2 }, { titulo: "Ahora tú", C: P3 }]} />
  );
}
