/*
 * c1-reg-h05 · ENCUENTRA EL ERROR DE LA CADENA (Gen) — G6 regla de la cadena. Medio, 25 FP. (M2)
 *
 * Ingenio: el pasante derivó tres métricas compuestas y, con su derivada, dibujó en la pizarra
 * su «tangente» en un punto. Se ve desde el principio que su recta NO se apoya en la curva: la
 * corta o se queda corta de inclinación. El analista toca el renglón donde se equivocó y ESCRIBE
 * la derivada buena. Al acertar, la regla del gato (la tangente buena) se apoya en el mismo punto
 * y queda al lado de la del pasante: la diferencia de inclinación es justo el factor g′ que
 * faltaba. A diferencia de h02 (elegir el arreglo), aquí el arreglo se escribe.
 * Errores del plan: E-G3, olvidar la derivada de adentro (e1); multiplicar por lo de adentro y no
 * por su derivada (e2); derivar adentro y afuera a la vez (e3, error en el primer renglón).
 * Cada renglón bueno tocado tiene su retro.
 * Progresión: potencia de una recta, error al final (e1) → exponencial, error al final (e2) →
 * raíz, error arriba y los renglones de abajo lo arrastran (e3).
 * Respaldo: encontrar errores en ejemplos resueltos (Große y Renkl, 2007; M2 de la skill);
 * contraste visual entre la recta mala y la buena (aprendizaje por contraste, Schwartz y
 * Bransford, 1998); producción de la corrección, no solo reconocimiento (efecto de generación).
 * Fidelidad (Stewart §3.4): (f∘g)′(x) = f′(g(x))·g′(x). Fórmulas distintas de las de G6.
 */
import { useState } from "react";
import Formula from "../../../../src/mate/Formula.jsx";
import { BotonSeguir, CSS_DER, CSS_DG, CSS_EA, CSS_EO, CSS_FL, CSS_OF, CSS_PR, CSS_RD, Conejo, Escena, Gato, PAPEL, Pizarra, Portada, PreguntaFuncion, Progreso, Renglones, RetroOF, n, tangenteSeg, teclas, texMate, useRonda } from "./comun-hacer.jsx";

const E = Math.exp;
const TECLAS = teclas(["x", "^", "+", "−", "·", "/", "(", ")", "√", "eˣ"]);

export const HOJAS = [
  { id: "e1", tarea: "Alcance de los afiches: (4x − 3)³. El pasante derivó y dibujó su recta en x = 1.", ftex: "h(x) = (4x - 3)^{3}", mala: 2,
    renglones: [
      { tex: "\\text{afuera: } u^{3} \\to 3u^{2}", dice: "afuera: u al cubo da 3 u al cuadrado", por: "Bien: afuera es «al cubo» y deriva en 3u²." },
      { tex: "\\text{adentro: } u = 4x - 3", dice: "adentro: u = 4x − 3", por: "Bien: eso es lo de adentro." },
      { tex: "h'(x) = 3(4x - 3)^{2}", dice: "h prima de x = 3 por (4x − 3) al cuadrado" },
    ],
    f: (x) => (4 * x - 3) ** 3, mala_g: (x) => 3 * (4 * x - 3) ** 2, g: (x) => 12 * (4 * x - 3) ** 2, mostrar: "12(4x − 3)^2",
    tipicos: [{ g: (x) => 3 * (4 * x - 3) ** 2, retro: "Es la misma del pasante: falta ·(4x − 3)′ = 4." }, { g: (x) => 12 * (4 * x - 3) ** 3, retro: "Afuera, el exponente baja y queda 2." }],
    bien: "3(4x − 3)²·4 = 12(4x − 3)². En x = 1: 12, no 3.",
    cierre: "La diferencia es el ·4 de adentro.", a: 1, plano: { x: [0.3, 1.5], y: [-4, 14], marcas: 1, marcasY: 2 }, medio: 0.35 },
  { id: "e2", tarea: "Vistas de un video: e^(x²). Otra vez dibujó su recta en x = 1.", ftex: "h(x) = e^{x^{2}}", mala: 2,
    renglones: [
      { tex: "\\text{afuera: } e^{u} \\to e^{u}", dice: "afuera: e a la u da e a la u", por: "Bien: la exponencial deriva en ella misma." },
      { tex: "\\text{adentro: } u = x^{2},\\ u' = 2x", dice: "adentro: u = x al cuadrado, u prima = 2x", por: "Bien: la derivada de adentro es 2x." },
      { tex: "h'(x) = e^{x^{2}}\\cdot x^{2}", dice: "h prima de x = e a la x al cuadrado por x al cuadrado" },
    ],
    f: (x) => E(x * x), mala_g: (x) => E(x * x) * x * x, g: (x) => 2 * x * E(x * x), mostrar: "2x·e^(x^2)",
    tipicos: [{ g: (x) => E(x * x) * x * x, retro: "Es la del pasante: se multiplica por u′ = 2x, no por u." }, { g: (x) => E(x * x), retro: "Falta ·(x²)′ = 2x." }, { g: (x) => x * x * E(x * x - 1), retro: "eᵘ no es potencia: no baja nada. (eᵘ)′ = eᵘ." }],
    bien: "e^(x²)·2x. En x = 1: 2e ≈ 5,44, no e ≈ 2,72.",
    cierre: "Se multiplica por u′ = 2x, no por u = x².", a: 1, plano: { x: [-0.5, 1.6], y: [0, 10], marcas: 0.5, marcasY: 2 }, medio: 0.35 },
  { id: "e3", tarea: "Señal de la antena: √(1 + 4x). Su recta va en x = 2.", ftex: "h(x) = \\sqrt{1 + 4x}", mala: 0,
    renglones: [
      { tex: "h'(x) = \\dfrac{1}{2\\sqrt{4}}", dice: "h prima de x = 1 sobre 2 raíz de 4" },
      { tex: "= \\dfrac{1}{4}", dice: "= 1 cuarto", por: "La cuenta sale de su renglón 1: el error viene de antes." },
      { tex: "\\text{en } x = 2:\\ 0{,}25", dice: "en x = 2: 0,25", por: "Sigue su renglón anterior: el error está arriba." },
    ],
    f: (x) => Math.sqrt(1 + 4 * x), mala_g: () => 0.25, g: (x) => 2 / Math.sqrt(1 + 4 * x), mostrar: "4/(2√(1 + 4x))",
    tipicos: [{ g: () => 0.25, retro: "Derivaste adentro y afuera a la vez. Adentro se deja igual: √(1 + 4x)." }, { g: (x) => 1 / (2 * Math.sqrt(1 + 4 * x)), retro: "Afuera bien; falta ·(1 + 4x)′ = 4." }],
    bien: "4/(2√(1 + 4x)) = 2/√(1 + 4x). En x = 2: 2/3 ≈ 0,67.",
    cierre: "Adentro se deja igual y luego ·4.", a: 2, plano: { x: [0, 6], y: [0, 6], marcas: 1, marcasY: 1 }, medio: 1.6 },
];

export default function H05ErrorCadena({ pieza, terminar, onFallo }) {
  const id = pieza?.id ?? "c1-reg-h05-error-cadena";
  const [empezado, setEmpezado] = useState(false);
  const ronda = useRonda(HOJAS.length, terminar);
  const h = HOJAS[ronda.paso];
  const [marcas, setMarcas] = useState({});
  const [hallado, setHallado] = useState(false);
  const [fallos, setFallos] = useState(0);
  const [retro, setRetro] = useState(null);
  const css = CSS_OF + CSS_EA + CSS_PR + CSS_DG + CSS_FL + CSS_EO + CSS_DER + CSS_RD + CSS_H05;

  if (!empezado) {
    return (
      <Portada id={id} css={css} onEmpezar={() => setEmpezado(true)}
        escena={<Escena izq={{ id: "pantalla-proyeccion", alto: 92 }} mascota={<Conejo tamano={150} style={{ flex: "none", margin: "0 -4px" }} />} der={{ id: "regla-madera", alto: 60 }} alto={214} />}
        papel={PAPEL}
        contexto="El pasante derivó tres métricas compuestas y dibujó su tangente. No se apoya bien en la curva: algo falló. Fórmulas de ejemplo."
        reto="Toca el renglón con el error y escribe la derivada buena." />
    );
  }

  const listo = ronda.resuelto;
  function tocar(k) {
    if (hallado || listo) return;
    if (k === h.mala) { setMarcas((m) => ({ ...m, [k]: "mal" })); setHallado(true); setRetro(null); return; }
    setFallos((f) => f + 1); onFallo?.({ item: h.id, paso: "renglon" });
    setMarcas((m) => ({ ...m, [k]: "bien" }));
    setRetro({ estado: "mal", texto: `${h.renglones[k].por} Busca otro renglón.` });
  }
  function seguir() { setMarcas({}); setHallado(false); setFallos(0); setRetro(null); ronda.seguir(); }
  const mp = h.mala_g(h.a); const mb = h.g(h.a);
  const segs = [{ ...tangenteSeg(h.f, mp, h.a, { medio: h.medio, color: "#F28B6A", guion: true, ancho: 3 }) }];
  if (listo) segs.push(tangenteSeg(h.f, mb, h.a, { medio: h.medio }));

  return (
    <div className="of" data-pieza={id}>
      <style>{css}</style>
      <Progreso total={HOJAS.length} resultados={ronda.resultados} />
      <div className="eo-dato of-cae" key={h.id}>
        <Conejo tamano={64} animo={listo ? "feliz" : "quieta"} style={{ flex: "none" }} />
        <div style={{ minWidth: 0 }}>
          <p className="of-rotulo">Hoja {ronda.paso + 1} de {HOJAS.length}</p>
          <p className="eo-frase">{h.tarea}</p>
        </div>
      </div>
      <div className="rd-modelo"><Formula tex={h.ftex} /></div>
      <Pizarra {...h.plano} alto={200} rotuloX="x" rotuloY="h"
        titulo={`Curva de h con la recta del pasante en x = ${h.a}, pendiente ${n(mp)}. ${listo ? `La tangente buena tiene pendiente ${n(mb)}.` : ""}`}
        curvas={[{ f: h.f, color: "s", ancho: 3.5, desde: h.plano.x[0], hasta: h.plano.x[1] }]}
        segmentos={segs}
        puntos={[{ id: "t", x: h.a, y: h.f(h.a), color: "k", etiqueta: `x = ${h.a}`, dx: 10, dy: 20 }]}
        leyenda={[{ texto: `pasante: pendiente ${n(mp)}`, color: "#F28B6A", guion: true }, ...(listo ? [{ texto: `gato: pendiente ${n(mb)}`, color: "#F592CF" }] : [])]} />
      <Renglones renglones={h.renglones} marcas={marcas} onTocar={tocar} deshabilitado={hallado || listo} />
      {!hallado && <h2 className="of-consigna">Toca el renglón con el error.</h2>}
      <RetroOF estado={retro?.estado}>{retro?.texto}</RetroOF>
      {hallado && (
        <>
          {!listo && <h2 className="of-consigna">Escribe la derivada buena.</h2>}
          <PreguntaFuncion key={h.id + "q"} g={h.g} mostrar={h.mostrar} tipicos={h.tipicos} retroBien={h.bien}
            prefijo="h′(x) =" etiqueta="La derivada buena h′(x)" placeholder="usa el teclado" teclas={TECLAS} aTex={texMate}
            retroOtro="Esa no es. Afuera derivado con adentro igual, por la derivada de adentro."
            onResuelta={({ ok, respuesta }) => ronda.anotar(h.id, ok && fallos === 0, respuesta)} onFallo={() => onFallo?.({ item: h.id, paso: "arreglo" })} />
        </>
      )}
      {listo && (
        <div className="eo-gato of-cae" data-gato style={{ gridTemplateColumns: "auto 1fr" }}>
          <Gato tamano={60} animo="feliz" />
          <p className="of-texto" style={{ margin: 0, fontSize: 15 }}>Ahora sí se apoya: pendiente {n(mb)} y no {n(mp)}. {h.cierre}</p>
        </div>
      )}
      <BotonSeguir ronda={{ ...ronda, seguir }} />
    </div>
  );
}

const CSS_H05 = "";
