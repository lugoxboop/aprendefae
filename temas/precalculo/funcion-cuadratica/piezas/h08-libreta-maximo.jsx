/*
 * pc-fc-h08 · LA LIBRETA DEL MÁXIMO (Gen) — encuentra el error, C6 a C8. Difícil, 50 FP.
 *
 * Ingenio: el pasante respondió en su libreta las preguntas del comité: ingresos máximos,
 * costos mínimos y rangos. El coordinador toca la PRIMERA línea mala (o «No hay error»),
 * escribe el valor correcto y el gato comprueba. Aquí los errores están al final de cada
 * página (la cuenta del vértice está bien y falla la lectura): más difícil que h04.
 * Errores del plan: E-C6 responder con la x del vértice (p1); E-C7 usar h en el rango (p2 y
 * p5, este con a < 0); −(2)² leído como +4 (p4). p3 está bien a propósito.
 * Orden: p1 primero, p2–p4 al azar, p5 al final.
 * Respaldo: ejemplos erróneos con autoexplicación (Große y Renkl, 2007); M2 de la skill.
 */
import { LibretaFL } from "../../funciones-lineales/piezas/comun/libreta.jsx";

const BIEN = (t) => `Esa está bien: ${t}`;
export const PAGINAS = [
  { id: "p1", titulo: "Ingreso máximo de la feria", enun: "I(x) = -x^2 + 6x", tarea: "¿Cuál es el ingreso máximo?",
    lineas: ["h = -\\dfrac{6}{2(-1)} = 3", "a = -1 < 0:\\ \\text{hay máximo}", "\\text{ingreso máximo} = 3"], mala: 2,
    porLinea: [BIEN("h = −6/(−2) = 3."), BIEN("abre hacia abajo, hay máximo."), "Ahí: 3 es la x. El máximo es I(3) = 9 (E-C6)."],
    pregunta: "¿Cuál es el ingreso máximo?", pedida: 9, tipicos: [{ resp: "3", retro: "Ese es el de la libreta: 3 es h. Evalúa I(3)." }, { resp: "-9", retro: "−9 + 18 = 9, positivo." }],
    bien: "I(3) = −9 + 18 = 9: el ingreso máximo es 9.", prueba: "I(3) = -(3)^2 + 6(3) = -9 + 18 = 9" },
  { id: "p2", titulo: "Rango del costo", enun: "C(x) = (x - 1)^2 + 2", tarea: "Hallar el rango.",
    lineas: ["\\text{vértice } (1,\\ 2)", "a = 1 > 0:\\ \\text{hay mínimo}", "\\text{rango } [1,\\ \\infty)"], mala: 2,
    porLinea: [BIEN("x = 1 anula el paréntesis; queda 2."), BIEN("abre hacia arriba."), "Ahí: usó h. El rango empieza en k = 2 (E-C7)."],
    pregunta: "¿Desde qué valor empieza el rango?", pedida: 2, tipicos: [{ resp: "1", retro: "Ese es el de la libreta: 1 es h, no k." }],
    bien: "El rango es [2, ∞): C nunca baja de 2.", prueba: "C(1) = 0 + 2 = 2\\quad C(x) \\ge 2" },
  { id: "p3", titulo: "Mínimo de la utilidad", enun: "U(x) = x^2 + 2x - 3", tarea: "¿Cuál es la utilidad mínima?",
    lineas: ["h = -\\dfrac{2}{2(1)} = -1", "k = (-1)^2 + 2(-1) - 3 = -4", "\\text{utilidad mínima} = -4"], mala: null,
    porLinea: [BIEN("h = −2/2 = −1."), BIEN("1 − 2 − 3 = −4."), BIEN("a > 0: mínimo, k = −4.")],
    bien: "Correcto: no hay error. Mínimo −4 en x = −1.", prueba: "U(-1) = 1 - 2 - 3 = -4" },
  { id: "p4", titulo: "Ingreso del puesto", enun: "I(x) = -x^2 + 4x - 1", tarea: "¿Cuál es el ingreso máximo?",
    lineas: ["h = -\\dfrac{4}{2(-1)} = 2", "k = -(2)^2 + 4(2) - 1", "k = 4 + 8 - 1 = 11"], mala: 2,
    porLinea: [BIEN("h = −4/(−2) = 2."), BIEN("se reemplaza x = 2."), "Ahí: −(2)² es −4, no 4."],
    pregunta: "¿Cuál es el ingreso máximo?", pedida: 3, tipicos: [{ resp: "11", retro: "Ese es el de la libreta: −(2)² = −4." }, { resp: "2", retro: "2 es h; el máximo es I(2)." }],
    bien: "k = −4 + 8 − 1 = 3: ingreso máximo 3.", prueba: "I(2) = -4 + 8 - 1 = 3" },
  { id: "p5", titulo: "Rango del pasaje", enun: "P(x) = -3(x + 2)^2 + 4", tarea: "Hallar el rango.",
    lineas: ["\\text{vértice } (-2,\\ 4)", "a = -3 < 0:\\ \\text{hay máximo}", "\\text{rango } (-\\infty,\\ -2]"], mala: 2,
    porLinea: [BIEN("x = −2 anula el paréntesis; queda 4."), BIEN("abre hacia abajo."), "Ahí: −2 es h. El rango llega hasta k = 4 (E-C7)."],
    pregunta: "¿Hasta qué valor llega el rango?", pedida: 4, tipicos: [{ resp: "-2", retro: "Ese es el de la libreta: −2 es h, no k." }, { resp: "-3", retro: "−3 es a: dice hacia dónde abre, no hasta dónde." }],
    bien: "El rango es (−∞, 4]: P nunca pasa de 4.", prueba: "P(-2) = 0 + 4 = 4\\quad P(x) \\le 4" },
];

export default function H08LibretaMaximo({ pieza, terminar, onFallo }) {
  return (
    <LibretaFL id={pieza?.id ?? "pc-fc-h08-libreta-maximo"} paginas={PAGINAS} terminar={terminar} onFallo={onFallo}
      pistaNoError="Sí hay un error. Revisa si respondió con h o con k."
      portada={{ objetos: ["libreta-anillada", "taza-cafe"], contexto: "El pasante respondió en su libreta las preguntas del comité: ingresos máximos, costos mínimos y rangos. Algunas páginas fallan.", reto: "Toca la primera línea con error y corrígela." }} />
  );
}
