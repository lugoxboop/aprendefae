/*
 * pc-de-h09 · LA LIBRETA DE LAS CUADRÁTICAS (Gen) — D8 a D11. Difícil, 50 FP.
 *
 * Ingenio: segunda libreta del pasante, ahora con x². El coordinador toca la PRIMERA
 * línea mala (o «No hay error») y escribe el conjunto bueno (con teclas ∅ y ℝ). Al final,
 * la franja de la libreta (violeta) contra la buena (cian).
 * Errores del plan: E-D9 (solo el caso «los dos factores +», q1), E-D10 (x < ±4, q2),
 * E-D11 (x² + 1 > 0 «no tiene solución», q3; y al revés: sin cortes ≠ todo ℝ, q5).
 * q4 está bien a propósito. q1 primero, q2–q4 al azar, q5 al final (la más difícil).
 * Respaldo: ejemplos erróneos (Große y Renkl, 2007); errores documentados en Tsamir y
 * Almog (2001) y Blanco y Garrote (2007), citados en el plan.
 */
import { LibretaConjunto } from "./comun/intervalos.jsx";

export const PAGINAS = [
  { id: "q1", titulo: "Ganancia de la rifa", tex: "(x-2)(x-3) > 0", lineas: ["x-2>0\\ \\text{y}\\ x-3>0", "x>3"], mala: 0, libreta: "(3,∞)", pedida: "(-∞,2)∪(3,∞)", min: -2, max: 6, rot: [-2, -1, 0, 1, 2, 3, 4, 5, 6],
    porLinea: ["Ahí: el producto también es + si los DOS factores son −.", "Esa sale de la anterior: el error venía de antes."],
    bien: "Tramos +: x < 2 o x > 3.", tipicos: [{ resp: "(3,∞)", retro: "Ese es el de la libreta: falta x < 2, donde los dos son −." }, { resp: "(2,3)", retro: "Ese tramo da − · + = −. Se pide > 0." }] },
  { id: "q2", titulo: "El área del estand", tex: "x^2 < 16", lineas: ["x < \\pm 4", "x < 4"], mala: 0, libreta: "(-∞,4)", pedida: "(-4,4)", min: -7, max: 7, rot: [-6, -4, -2, 0, 2, 4, 6],
    porLinea: ["Ahí: la raíz no reparte la desigualdad. (x+4)(x−4) < 0.", "Esa sale de la anterior: el error venía de antes."],
    bien: "−4 < x < 4: con −5, (−5)² = 25 no es < 16.", tipicos: [{ resp: "(-∞,4)", retro: "Ese es el de la libreta: x = −5 da 25, no es < 16." }, { resp: "(-∞,-4)∪(4,∞)", retro: "Esos son los x con x² > 16." }] },
  { id: "q3", titulo: "El cuadrado más uno", tex: "x^2 + 1 > 0", lineas: ["x^2 > -1", "\\text{No tiene solución}"], mala: 1, libreta: "∅", libretaTexto: "no tiene solución (∅)", pedida: "ℝ", min: -4, max: 4, rot: [-4, -2, 0, 2, 4],
    porLinea: ["Esa está bien: restó 1 a los dos lados.", "Ahí: todo x² es ≥ 0, así que siempre es > −1. Sirve todo ℝ."],
    bien: "Todo número cumple: ℝ = (−∞, ∞).", tipicos: [{ resp: "∅", retro: "Prueba x = 0: 0 + 1 = 1 > 0. Sí hay solución." }] },
  { id: "q4", titulo: "Mesas en el pasillo", tex: "x^2 - 4x \\le 0", lineas: ["x(x-4) \\le 0", "\\text{cortes: } 0 \\text{ y } 4", "0 \\le x \\le 4"], mala: null, libreta: "[0,4]", pedida: "[0,4]", min: -2, max: 6, rot: [-2, 0, 2, 4, 6],
    porLinea: ["Esa está bien: sacó x de factor común.", "Esa está bien: cada factor vale 0 ahí.", "Esa está bien: entre 0 y 4 el producto es −, y ≤ incluye los cortes."],
    bien: "Correcto: no hay error. Entre los cortes da −, y ≤ los incluye." },
  { id: "q5", titulo: "La cuota imposible", tex: "x^2 + 2x + 5 < 0", lineas: ["\\Delta = 4 - 20 = -16", "\\text{Sin cortes: sirve todo } \\mathbb{R}"], mala: 1, libreta: "ℝ", pedida: "∅", min: -4, max: 4, rot: [-4, -2, 0, 2, 4],
    porLinea: ["Esa está bien: el discriminante es negativo.", "Ahí: sin cortes el signo es siempre el de a (+). Nunca < 0."],
    bien: "Nunca es negativa: ningún número cumple, ∅.", tipicos: [{ resp: "ℝ", retro: "Ese es el de la libreta: x = 0 da 5, que no es < 0." }, { resp: "(-∞,∞)", retro: "Prueba x = 0: 5 < 0 es falso. No sirve ninguno." }] },
];

export default function H09LibretaCuadraticas({ pieza, terminar, onFallo }) {
  return (
    <LibretaConjunto id={pieza?.id ?? "pc-de-h09-libreta-cuadraticas"} paginas={PAGINAS} conTodo terminar={terminar} onFallo={onFallo}
      papel="coordinador de logística de la delegación"
      pistaNoError="Sí hay un error. Prueba un número en la desigualdad original."
      portada={{ objetos: ["libreta-anillada-verde", "mesa-cajones"], contexto: "El pasante resolvió en su libreta las desigualdades con x². A veces saca raíz como en una ecuación, o se queda con un solo tramo.", reto: "Toca la primera línea con error y corrígela." }} />
  );
}
