/*
 * c1-reg-h06 · LA Y ESCONDIDA (Gen) — G7 derivación implícita. Difícil, 50 FP.
 *
 * Ingenio: algunas curvas del tablero AMARRAN x e y en una ecuación y nadie despejó y: la zona
 * de cobertura de una antena (un círculo), un presupuesto fijo (precio · cantidad = 12). La y
 * está ESCONDIDA: es una función de x aunque no se vea. En la tarjeta de la ecuación cada y
 * lleva debajo su etiqueta «y(x)» (no solo color). El analista escribe y′ en x e y. Al acertar
 * aparece la ecuación derivada con cada y′ enmarcado (la cadena que pidió cada y) y la regla
 * del gato se apoya en la curva en el punto marcado, con la pendiente que dio su fórmula.
 * El revisor compara SOBRE la curva (PreguntaImplicita): −x/y y −x/√(100 − x²) valen igual.
 * Errores del plan: E-G5, olvidar y′ al derivar y² (y1: −1; y3: 0 si usa (fg)′ = f′g′); el
 * signo al despejar (y1, y2, y4); invertir la fracción (y2, y3); olvidar que xy es un producto
 * (y4: −x/y); dejar y′ a la derecha (retro propia antes de leer).
 * Progresión: círculo → producto xy = 12 → cubos → elipse inclinada con un producto dentro.
 * Respaldo: práctica de recuperación con respuesta abierta (M1); señalización de la «y
 * escondida» con etiqueta (Mayer); la tangente confirma en otra representación.
 * Fidelidad (Stewart §3.5): se deriva cada lado respecto a x; por la cadena, (yⁿ)′ = n·yⁿ⁻¹·y′.
 * Ecuaciones distintas de las de G7 (x² + y² = 25).
 */
import { useState } from "react";
import Formula from "../../../../src/mate/Formula.jsx";
import { BotonSeguir, CSS_DER, CSS_DG, CSS_EA, CSS_EO, CSS_FL, CSS_OF, CSS_PR, CSS_RD, Escena, Gato, Ilustrado, PAPEL, Pizarra, Portada, PreguntaImplicita, Progreso, Teo, n, tangenteSeg, teclas, useRonda } from "./comun-hacer.jsx";

const TECLAS = teclas(["x", "y", "^", "+", "−", "·", "/", "(", ")"]);
const Y = "\\underset{\\scriptscriptstyle y(x)}{\\color{#0b7d93}y}";
const YP = "\\boxed{\\color{#c2417f}y'}";
const raiz = Math.sqrt; const cbrt = Math.cbrt;
const elipse = (s) => (x) => (-x + s * raiz(28 - 3 * x * x)) / 2;

export const ITEMS = [
  { id: "y1", ilustrado: "antena", dato: "Zona de cobertura de la antena: un círculo de radio 10 km.", eq: `x^{2} + ${Y}^{2} = 100`,
    deriv: `2x + 2y\\,${YP} = 0`, p: [6, 8],
    g: (x, y) => -x / y, mostrar: "−x/y", curvas: [(x) => raiz(100 - x * x), (x) => -raiz(100 - x * x)], plano: { x: [-11, 11], y: [-11, 11], marcas: 5, marcasY: 5 }, medio: 3, desde: -10, hasta: 10,
    puntos: [[6, 8], [8, 6], [-6, 8], [3, raiz(91)], [5, -raiz(75)], [-7, -raiz(51)]],
    tipicos: [{ g: () => -1, retro: "Faltó y′: y² deriva en 2y·y′, porque y depende de x." }, { g: (x, y) => x / y, retro: "Revisa el signo: 2y·y′ = −2x, así que y′ = −x/y." }, { g: (x, y) => -y / x, retro: "Al revés: despeja y′, que va con 2y. Queda −x/y." }],
    bien: "y′ = −x/y. En (6, 8): −0,75. La tangente baja." },
  { id: "y2", ilustrado: "bolsa-dinero", dato: "Presupuesto fijo: precio x por cantidad y siempre da 12 millones.", eq: `x\\,${Y} = 12`,
    deriv: `1\\cdot y + x\\,${YP} = 0`, p: [3, 4],
    g: (x, y) => -y / x, mostrar: "−y/x", curvas: [(x) => 12 / x], plano: { x: [0, 8], y: [0, 10], marcas: 1, marcasY: 2 }, medio: 1.6, desde: 1.25, hasta: 8,
    puntos: [[3, 4], [2, 6], [4, 3], [6, 2], [1.5, 8], [8, 1.5]],
    tipicos: [{ g: () => 0, retro: "x·y es un producto: (xy)′ = 1·y + x·y′, no 1·y′." }, { g: (x, y) => -x / y, retro: "Al revés: x·y′ = −y, así que y′ = −y/x." }, { g: (x, y) => y / x, retro: "Revisa el signo: y pasa restando." }],
    bien: "y′ = −y/x. En (3, 4): −4/3. Más precio, menos cantidad." },
  { id: "y3", ilustrado: "cajas-madera", dato: "Dos bodegas cúbicas: sus volúmenes, x³ e y³, suman 9.", eq: `x^{3} + ${Y}^{3} = 9`,
    deriv: `3x^{2} + 3y^{2}\\,${YP} = 0`, p: [1, 2],
    g: (x, y) => -(x * x) / (y * y), mostrar: "−x^2/y^2", curvas: [(x) => cbrt(9 - x ** 3)], plano: { x: [-2, 3], y: [-1, 4], marcas: 1, marcasY: 1 }, medio: 1, desde: -2, hasta: 2.05,
    puntos: [[1, 2], [0, cbrt(9)], [2, 1], [-1, cbrt(10)], [1.5, cbrt(9 - 3.375)], [0.5, cbrt(8.875)]],
    tipicos: [{ g: (x, y) => (x * x) / (y * y), retro: "Revisa el signo: 3y²·y′ = −3x²." }, { g: (x, y) => -(y * y) / (x * x), retro: "Al revés: y′ va con 3y², así que divides entre y²." }, { g: (x, y) => -x / y, retro: "Los exponentes bajan uno: x³ da 3x², y³ da 3y²·y′." }],
    bien: "y′ = −x²/y². En (1, 2): −1/4." },
  { id: "y4", ilustrado: "mapa-plegable", dato: "Ruta de la caravana: x² + xy + y² = 7. Ojo: xy es un producto.", eq: `x^{2} + x\\,${Y} + ${Y}^{2} = 7`,
    deriv: `2x + y + x\\,${YP} + 2y\\,${YP} = 0`, p: [1, 2],
    g: (x, y) => -(2 * x + y) / (x + 2 * y), mostrar: "−(2x + y)/(x + 2y)", curvas: [elipse(1), elipse(-1)], plano: { x: [-3.5, 3.5], y: [-3.5, 3.5], marcas: 1, marcasY: 1 }, medio: 1, desde: -3.0550, hasta: 3.0550,
    puntos: [[1, 2], [1, -3], [2, 1], [-1, 3], [0, raiz(7)], [2, -3]],
    tipicos: [{ g: (x, y) => -x / y, retro: "Falta derivar xy: es un producto, da y + x·y′." }, { g: (x, y) => -(2 * x + y) / (2 * y), retro: "xy da y + x·y′: ese x·y′ también va al despejar." }, { g: (x, y) => (2 * x + y) / (x + 2 * y), retro: "Revisa el signo: 2x + y pasa restando." }],
    bien: "y′ = −(2x + y)/(x + 2y). En (1, 2): −4/5." },
];

export default function H06YEscondida({ pieza, terminar, onFallo }) {
  const id = pieza?.id ?? "c1-reg-h06-y-escondida";
  const [empezado, setEmpezado] = useState(false);
  const ronda = useRonda(ITEMS.length, terminar);
  const it = ITEMS[ronda.paso];
  const listo = ronda.resuelto;
  const css = CSS_OF + CSS_EA + CSS_PR + CSS_DG + CSS_FL + CSS_EO + CSS_DER + CSS_RD + CSS_H06;

  if (!empezado) {
    return (
      <Portada id={id} css={css} onEmpezar={() => setEmpezado(true)}
        escena={<Escena izq={{ id: "antena", alto: 96 }} mascota={<Teo tamano={165} style={{ flex: "none", margin: "0 -4px" }} />} der={{ id: "binoculares", alto: 70 }} alto={216} />}
        papel={PAPEL}
        contexto="Algunas curvas del tablero amarran x e y en una ecuación, sin despejar y. Pero y sigue siendo función de x: está escondida. Cifras de ejemplo."
        reto="Deriva los dos lados y despeja y′." />
    );
  }

  const [px, py] = it.p; const m = it.g(px, py);
  const f0 = it.curvas.find((c) => Math.abs(c(px) - py) < 1e-6) ?? it.curvas[0];
  return (
    <div className="of" data-pieza={id}>
      <style>{css}</style>
      <Progreso total={ITEMS.length} resultados={ronda.resultados} />
      <div className="eo-dato of-cae" key={it.id}>
        <Ilustrado id={it.ilustrado} alto={56} style={{ flex: "none" }} />
        <div style={{ minWidth: 0 }}>
          <p className="of-rotulo">Curva {ronda.paso + 1} de {ITEMS.length}</p>
          <p className="eo-frase">{it.dato}</p>
        </div>
      </div>
      <div className="rd-modelo h06-eq">
        <Formula tex={it.eq} />
        <small>Cada <b style={{ color: "#0b7d93" }}>y</b> es <b>y(x)</b>: al derivarla, pide su y′.</small>
        {listo && <div className="h06-der of-cae"><Formula tex={it.deriv} /></div>}
      </div>
      <Pizarra {...it.plano} igual alto={220} rotuloX="x" rotuloY="y"
        titulo={`Curva ${it.dato} Punto (${px}, ${py}). ${listo ? `Tangente con pendiente ${n(m)}.` : ""}`}
        curvas={it.curvas.map((c) => ({ f: c, color: "s", ancho: 3.5, desde: it.desde, hasta: it.hasta }))}
        segmentos={listo ? [tangenteSeg(f0, m, px, { medio: it.medio })] : []}
        puntos={[{ id: "p", x: px, y: py, color: listo ? "p" : "k", etiqueta: `(${px}, ${py})`, dx: 10, dy: -12 }]}
        leyenda={listo ? [{ texto: `tangente: pendiente ${n(m)}`, color: "#F592CF" }] : null} />
      {listo && (
        <div className="eo-gato of-cae" data-gato style={{ gridTemplateColumns: "auto 1fr" }}>
          <Gato tamano={60} animo="feliz" />
          <p className="of-texto" style={{ margin: 0, fontSize: 15 }}>En ({px}, {py}) tu y′ da {n(m)}: la regla del gato se apoya justo con esa pendiente.</p>
        </div>
      )}
      {!listo && <h2 className="of-consigna">Escribe y′ con x e y.</h2>}
      <PreguntaImplicita key={it.id + "q"} g={it.g} puntos={it.puntos} mostrar={it.mostrar} tipicos={it.tipicos} retroBien={it.bien} teclado={TECLAS}
        retroOtro="Esa no es. Deriva cada término; cada y lleva su y′. Luego despeja."
        onResuelta={({ ok, respuesta }) => ronda.anotar(it.id, ok, respuesta)} onFallo={() => onFallo?.({ item: it.id })} />
      <BotonSeguir ronda={ronda} />
    </div>
  );
}

const CSS_H06 = `
.h06-eq .katex { font-size: clamp(18px, 5.6vw, 24px); }
.h06-der { margin-top: 4px; padding: 6px 10px; border-radius: 10px; background: #fff3d0; box-shadow: inset 0 0 0 2px #e0b24a; }
.h06-der .katex { font-size: clamp(14px, 4.4vw, 18px); }
`;
