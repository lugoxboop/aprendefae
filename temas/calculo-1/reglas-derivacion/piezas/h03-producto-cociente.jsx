/*
 * c1-reg-h03 · PRODUCTO Y COCIENTE (Gen) — G3 regla del producto, G4 regla del cociente. Medio, 25 FP.
 *
 * Ingenio: las métricas de la campaña casi nunca son una sola potencia: el ALCANCE es horas por
 * personas por hora (un producto) y el COSTO POR VOTO es costo entre votos (un cociente). El
 * analista escribe la derivada. Encima, la tarjeta de la regla deja ver el molde con casillas
 * nombradas (afuera de colores: «abajo · (arriba)′ − arriba · (abajo)′, sobre abajo²», la regla
 * nemotécnica de la fuente). Al acertar, el molde se LLENA con las piezas de esta fórmula (cada
 * casilla con su nombre debajo, no solo color) y la regla del gato se apoya en la curva.
 * Ejemplo que se retira (M4): p1–p2 traen el molde con casillas; p3 solo el nombre de la regla;
 * p4 nada (decide sola si es producto o cociente).
 * Errores del plan: E-G1 (p1: eˣ, que es f′g′), E-G2 (p2: 2x; p3: eˣ, que son f′/g′), orden del
 * numerador al revés (p2, p3, p4: el signo se voltea), olvidar g² (p2, p3).
 * Progresión: producto con eˣ → cociente de polinomios → cociente con eˣ (la tangente plana en
 * x = 1 se ve) → cociente con resultado negativo, sin molde.
 * Respaldo: desvanecimiento de ejemplos resueltos (Renkl y Atkinson, 2003); respuesta abierta
 * con revisor por equivalencia (M1); señalización con etiquetas (Mayer, principio de señalización).
 * Fidelidad (Stewart §3.2): (fg)′ = f′g + fg′; (f/g)′ = (g·f′ − f·g′)/g², g ≠ 0.
 * Fórmulas distintas de las de G3 y G4.
 */
import { useState } from "react";
import Formula from "../../../../src/mate/Formula.jsx";
import { BotonSeguir, CSS_DER, CSS_DG, CSS_EA, CSS_EO, CSS_FL, CSS_OF, CSS_PR, CSS_RD, Escena, Gato, Ilustrado, PAPEL, Pizarra, Portada, PreguntaFuncion, Progreso, Teo, n, tangenteSeg, teclas, texMate, useRonda } from "./comun-hacer.jsx";

const E = Math.exp;
const TECLAS = teclas(["x", "^", "+", "−", "·", "/", "(", ")", "eˣ"]);
const V = "\\color{#7c5cff}"; const C = "\\color{#0b7d93}"; const A = "\\color{#9a6b00}";
const MOLDE = {
  pro: `(f\\,g)' = \\underbrace{${C}f'\\cdot g}_{\\text{franja 1}} + \\underbrace{${A}f\\cdot g'}_{\\text{franja 2}}`,
  coc: `\\left(\\dfrac{f}{g}\\right)' = \\dfrac{\\underbrace{${C}g\\cdot f'}_{\\text{abajo}\\cdot(\\text{arriba})'} - \\underbrace{${A}f\\cdot g'}_{\\text{arriba}\\cdot(\\text{abajo})'}}{\\underbrace{${V}g^{2}}_{\\text{abajo}^2}}`,
};

export const ITEMS = [
  { id: "p1", tipo: "pro", ayuda: "molde", ilustrado: "celular", dato: "Alcance: x horas al aire por eˣ personas por hora.", ftex: "A(x) = x\\cdot e^{x}", nombre: "A",
    f: (x) => x * E(x), g: (x) => E(x) + x * E(x), mostrar: "e^(x) + x·e^(x)", a: 0, plano: { x: [-3, 1.5], y: [-1, 7], marcas: 1, marcasY: 1 }, medio: 0.9,
    lleno: `A' = \\underbrace{${C}1\\cdot e^{x}}_{f'\\cdot g} + \\underbrace{${A}x\\cdot e^{x}}_{f\\cdot g'}`,
    tipicos: [{ g: (x) => E(x), retro: "Eso es f′·g′ = 1·eˣ. Faltan las dos franjas: f′g + fg′." }, { g: (x) => x * E(x), retro: "Esa es solo la franja f·g′. Falta f′·g = eˣ." }],
    bien: "eˣ + x·eˣ. En x = 0 el alcance sube a 1 por hora." },
  { id: "p2", tipo: "coc", ayuda: "molde", ilustrado: "urna-vidrio", dato: "Costo por voto: costo x² entre votos (x + 1).", ftex: "C(x) = \\dfrac{x^{2}}{x + 1}", nombre: "C",
    f: (x) => (x * x) / (x + 1), g: (x) => (x * x + 2 * x) / (x + 1) ** 2, mostrar: "(2x(x + 1) − x^2)/(x + 1)^2", a: 1, plano: { x: [0, 4], y: [0, 4], marcas: 1, marcasY: 1 }, medio: 1.2, desde: 0,
    lleno: `C' = \\dfrac{\\underbrace{${C}(x+1)\\cdot 2x}_{\\text{abajo}\\cdot(\\text{arriba})'} - \\underbrace{${A}x^{2}\\cdot 1}_{\\text{arriba}\\cdot(\\text{abajo})'}}{\\underbrace{${V}(x+1)^{2}}_{\\text{abajo}^2}}`,
    tipicos: [{ g: (x) => 2 * x, retro: "Eso es f′/g′ = 2x/1. El cociente no se deriva arriba y abajo por separado." }, { g: (x) => -(x * x + 2 * x) / (x + 1) ** 2, retro: "El orden se volteó: primero abajo·(arriba)′, después se resta." }, { g: (x) => (x * x + 2 * x) / (x + 1), retro: "Falta elevar al cuadrado lo de abajo: (x + 1)²." }],
    bien: "(x² + 2x)/(x + 1)². En x = 1 el costo por voto sube a 0,75 por unidad." },
  { id: "p3", tipo: "coc", ayuda: "nombre", ilustrado: "megafono", dato: "Personas por peso: alcance eˣ entre gasto x.", ftex: "P(x) = \\dfrac{e^{x}}{x}", nombre: "P",
    f: (x) => E(x) / x, g: (x) => (x * E(x) - E(x)) / (x * x), mostrar: "(x·e^(x) − e^(x))/x^2", a: 2, plano: { x: [0, 3], y: [0, 8], marcas: 1, marcasY: 2 }, medio: 0.7, desde: 0.35,
    lleno: `P' = \\dfrac{\\underbrace{${C}x\\cdot e^{x}}_{\\text{abajo}\\cdot(\\text{arriba})'} - \\underbrace{${A}e^{x}\\cdot 1}_{\\text{arriba}\\cdot(\\text{abajo})'}}{\\underbrace{${V}x^{2}}_{\\text{abajo}^2}}`,
    tipicos: [{ g: (x) => E(x), retro: "Eso es (eˣ)′/(x)′ = eˣ/1. Usa abajo·(arriba)′ − arriba·(abajo)′." }, { g: (x) => (E(x) - x * E(x)) / (x * x), retro: "El orden se volteó: empieza con abajo·(arriba)′ = x·eˣ." }, { g: (x) => (x * E(x) - E(x)) / x, retro: "Falta el cuadrado de lo de abajo: x²." }],
    bien: "(x·eˣ − eˣ)/x². En x = 1 da 0: ahí la curva toca su punto más bajo." },
  { id: "p4", tipo: "coc", ayuda: "nada", ilustrado: "bloc-cuadriculado", dato: "Teo te deja una de práctica, sin molde y sin cuento:", ftex: "R(x) = \\dfrac{x + 1}{x - 1}", nombre: "R",
    f: (x) => (x + 1) / (x - 1), g: (x) => -2 / (x - 1) ** 2, mostrar: "−2/(x − 1)^2", a: 3, plano: { x: [1, 6], y: [0, 6], marcas: 1, marcasY: 1 }, medio: 1.4, desde: 1.4,
    lleno: `R' = \\dfrac{${C}(x-1)\\cdot 1 - ${A}(x+1)\\cdot 1}{${V}(x-1)^{2}} = \\dfrac{-2}{(x-1)^{2}}`,
    tipicos: [{ g: () => 1, retro: "Eso es 1/1, derivar arriba y abajo por separado. Es un cociente." }, { g: (x) => 2 / (x - 1) ** 2, retro: "El orden se volteó: abajo·(arriba)′ va primero; sale −2." }, { g: (x) => -2 / (x - 1), retro: "Falta el cuadrado de lo de abajo: (x − 1)²." }],
    bien: "−2/(x − 1)²: siempre negativa, la curva siempre baja." },
];

export default function H03ProductoCociente({ pieza, terminar, onFallo }) {
  const id = pieza?.id ?? "c1-reg-h03-producto-cociente";
  const [empezado, setEmpezado] = useState(false);
  const ronda = useRonda(ITEMS.length, terminar);
  const it = ITEMS[ronda.paso];
  const listo = ronda.resuelto;
  const css = CSS_OF + CSS_EA + CSS_PR + CSS_DG + CSS_FL + CSS_EO + CSS_DER + CSS_RD + CSS_H03;

  if (!empezado) {
    return (
      <Portada id={id} css={css} onEmpezar={() => setEmpezado(true)}
        escena={<Escena izq={{ id: "urna-vidrio", alto: 92 }} mascota={<Teo tamano={165} style={{ flex: "none", margin: "0 -4px" }} />} der={{ id: "calculadora", alto: 84 }} alto={216} />}
        papel={PAPEL}
        contexto="Las métricas del tablero se arman multiplicando o dividiendo: alcance por hora, costo por voto. Teo necesita qué tan rápido cambian. Fórmulas de ejemplo."
        reto="Deriva cada métrica con la regla del producto o del cociente." />
    );
  }

  const m = it.g(it.a);
  return (
    <div className="of" data-pieza={id}>
      <style>{css}</style>
      <Progreso total={ITEMS.length} resultados={ronda.resultados} />
      <div className="eo-dato of-cae" key={it.id}>
        <Ilustrado id={it.ilustrado} alto={56} style={{ flex: "none" }} />
        <div style={{ minWidth: 0 }}>
          <p className="of-rotulo">Métrica {ronda.paso + 1} de {ITEMS.length}</p>
          <p className="eo-frase">{it.dato}</p>
        </div>
      </div>
      <div className="rd-modelo"><Formula tex={it.ftex} /></div>
      <div className="h03-molde" data-lleno={listo ? "1" : "0"} aria-label={listo ? "El molde lleno con esta fórmula" : "El molde de la regla"}>
        <p className="of-rotulo h03-rot">
          <span className="rd-etq" style={{ color: it.tipo === "pro" ? "#0b7d93" : "#7c5cff" }}>{it.tipo === "pro" ? "× producto" : "÷ cociente"}</span>
          {listo ? " Lleno con tus piezas" : it.ayuda === "molde" ? " El molde" : it.ayuda === "nombre" ? " Usa la regla del cociente" : " Sin molde: decide tú"}
        </p>
        {listo ? <div className="h03-f of-cae"><Formula tex={it.lleno} /></div>
          : it.ayuda === "molde" ? <div className="h03-f"><Formula tex={MOLDE[it.tipo]} /></div> : null}
      </div>
      <Pizarra {...it.plano} alto={190} rotuloX="x" rotuloY={it.nombre}
        titulo={`Curva de ${it.nombre}. ${listo ? `Tangente en x = ${it.a}, pendiente ${n(m)}.` : ""}`}
        curvas={[{ f: it.f, color: "s", ancho: 3.5, desde: it.desde ?? it.plano.x[0], hasta: it.plano.x[1] }]}
        segmentos={listo ? [tangenteSeg(it.f, m, it.a, { medio: it.medio })] : []}
        puntos={listo ? [{ id: "t", x: it.a, y: it.f(it.a), color: "p", etiqueta: `${it.nombre}′(${it.a}) = ${n(m)}`, dx: 6, dy: -16 }] : []}
        leyenda={listo ? [{ texto: "tangente: la regla del gato", color: "#F592CF" }] : null} />
      {listo && (
        <div className="eo-gato of-cae" data-gato style={{ gridTemplateColumns: "auto 1fr" }}>
          <Gato tamano={60} animo="feliz" />
          <p className="of-texto" style={{ margin: 0, fontSize: 15 }}>La regla del gato tiene pendiente {n(m)} en x = {it.a}: lo mismo que da tu {it.nombre}′.</p>
        </div>
      )}
      {!listo && <h2 className="of-consigna">Escribe {it.nombre}′(x).</h2>}
      <PreguntaFuncion key={it.id + "q"} g={it.g} mostrar={it.mostrar} tipicos={it.tipicos} retroBien={it.bien}
        prefijo={`${it.nombre}′(x) =`} etiqueta={`La derivada ${it.nombre}′(x)`} placeholder="usa el teclado" teclas={TECLAS} aTex={texMate}
        retroOtro={it.tipo === "pro" ? "Esa no es. Suma las dos franjas: f′·g + f·g′." : "Esa no es. Abajo·(arriba)′ − arriba·(abajo)′, todo sobre abajo²."}
        onResuelta={({ ok, respuesta }) => ronda.anotar(it.id, ok, respuesta)} onFallo={() => onFallo?.({ item: it.id })} />
      <BotonSeguir ronda={ronda} />
    </div>
  );
}

const CSS_H03 = `
.h03-molde { display: grid; gap: 6px; padding: 10px 12px; border-radius: 16px; background: #FBF7EE; color: #1c2a5c; box-shadow: 0 10px 22px rgba(0,0,0,.45);
  border: 3px dashed #c9b98f; overflow-x: auto; }
.h03-molde[data-lleno="1"] { border-style: solid; border-color: #4FC2B2; }
.h03-rot { color: #565C66 !important; margin: 0 !important; display: flex; align-items: center; gap: 6px; flex-wrap: wrap; text-transform: none !important; letter-spacing: 0 !important; }
.h03-f { text-align: center; font-size: clamp(13px, 4.1vw, 17px); white-space: nowrap; }
`;
