/*
 * pc-fc-h04 · LA LIBRETA DEL VÉRTICE (Gen) — encuentra el error, C3 y C4. Medio, 25 FP.
 *
 * Ingenio: el conejo pasante buscó en su libreta los vértices de las curvas del informe.
 * El coordinador toca la PRIMERA línea mala (o «No hay error»), escribe el valor correcto
 * y el gato comprueba evaluando. Una página está bien a propósito (p3).
 * Errores del plan: E-C3 sin el menos de −b (p1); E-C4 h con el signo cambiado (p2) y k sin
 * su signo (p5); además el (−2)² sin paréntesis de T9 (p4), que aquí cambia k.
 * Orden: p1 primero, p2–p4 al azar, p5 al final (completar el cuadrado, la más larga).
 * Respaldo: ejemplos erróneos con autoexplicación (Große y Renkl, 2007; Adams et al.,
 * 2014); M2 «encuentra el error» de la skill. Libreta común de T9 (LibretaFL), sin copiar.
 */
import { LibretaFL } from "../../funciones-lineales/piezas/comun/libreta.jsx";

const VIENE = "Sale de la anterior: el error venía de antes.";
export const PAGINAS = [
  { id: "p1", titulo: "Vértice de las ventas", enun: "f(x) = x^2 - 6x + 1", tarea: "Hallar el vértice.",
    lineas: ["a = 1,\\ \\ b = -6", "h = -\\dfrac{6}{2(1)} = -3", "k = (-3)^2 - 6(-3) + 1 = 28"], mala: 1,
    porLinea: ["Esa está bien: a = 1 y b = −6.", "Ahí: −b es −(−6) = +6. h = 6/2 = 3 (E-C3).", VIENE],
    pregunta: "¿Cuál es h, la x del vértice?", pedida: 3, tipicos: [{ resp: "-3", retro: "Ese es el de la libreta: −(−6) es +6." }],
    bien: "h = −(−6)/2 = 3; y k = 9 − 18 + 1 = −8.", prueba: "h = \\tfrac{-(-6)}{2} = 3\\quad f(3) = 9 - 18 + 1 = -8" },
  { id: "p2", titulo: "Costo en forma canónica", enun: "C(x) = 2(x - 3)^2 + 1", tarea: "Leer el vértice.",
    lineas: ["h = -3", "k = 1", "\\text{vértice } (-3,\\ 1)"], mala: 0,
    porLinea: ["Ahí: x − 3 se hace 0 con x = 3. h = 3 (E-C4).", "Esa está bien: k es el de afuera, 1.", "Sale de la primera línea: el error venía de antes."],
    pregunta: "¿Cuál es h?", pedida: 3, tipicos: [{ resp: "-3", retro: "Ese es el de la libreta: x − 3 = 0 da x = 3." }, { resp: "2", retro: "El 2 de adelante es a; h está en el paréntesis." }],
    bien: "x = 3 anula el paréntesis: vértice (3, 1).", prueba: "C(3) = 2(3 - 3)^2 + 1 = 1" },
  { id: "p3", titulo: "Ingreso de la feria", enun: "I(x) = -x^2 + 4x + 1", tarea: "Hallar el vértice.",
    lineas: ["a = -1,\\ \\ b = 4", "h = -\\dfrac{4}{2(-1)} = 2", "k = -(2)^2 + 4(2) + 1 = 5"], mala: null,
    porLinea: ["Esa está bien: a = −1 y b = 4.", "Esa está bien: −4/(−2) = 2.", "Esa está bien: −4 + 8 + 1 = 5."],
    bien: "Correcto: no hay error. Vértice (2, 5).", prueba: "I(2) = -4 + 8 + 1 = 5" },
  { id: "p4", titulo: "Costo de las sillas", enun: "f(x) = x^2 + 4x + 3", tarea: "Hallar el vértice.",
    lineas: ["h = -\\dfrac{4}{2(1)} = -2", "k = -2^2 + 4(-2) + 3", "= -4 - 8 + 3 = -9"], mala: 1,
    porLinea: ["Esa está bien: h = −4/2 = −2.", "Ahí: −2 entró sin paréntesis. Es (−2)² = +4.", VIENE],
    pregunta: "¿Cuál es k, el valor en el vértice?", pedida: -1, tipicos: [{ resp: "-9", retro: "Ese es el de la libreta: (−2)² es +4." }, { resp: "3", retro: "3 es c, el valor en x = 0. Evalúa en x = −2." }],
    bien: "k = (−2)² + 4(−2) + 3 = 4 − 8 + 3 = −1.", prueba: "(-2)^2 + 4(-2) + 3 = 4 - 8 + 3 = -1" },
  { id: "p5", titulo: "Completar el cuadrado", enun: "g(x) = x^2 - 4x + 7", tarea: "Pasar a forma canónica y leer el vértice.",
    lineas: ["g(x) = (x - 2)^2 - 4 + 7", "g(x) = (x - 2)^2 + 3", "\\text{vértice } (2,\\ -3)"], mala: 2,
    porLinea: ["Esa está bien: (x − 2)² trae un +4 de más; se resta.", "Esa está bien: −4 + 7 = 3.", "Ahí: k es +3, con su signo. Vértice (2, 3) (E-C4)."],
    pregunta: "¿Cuál es k?", pedida: 3, tipicos: [{ resp: "-3", retro: "Ese es el de la libreta: en a(x − h)² + k, k = +3." }, { resp: "7", retro: "7 es c. Con x = 2: 4 − 8 + 7." }],
    bien: "g(x) = (x − 2)² + 3: vértice (2, 3).", prueba: "g(2) = 4 - 8 + 7 = 3" },
];

export default function H04LibretaVertice({ pieza, terminar, onFallo }) {
  return (
    <LibretaFL id={pieza?.id ?? "pc-fc-h04-libreta-vertice"} paginas={PAGINAS} terminar={terminar} onFallo={onFallo}
      pistaNoError="Sí hay un error. Revisa el signo de h, los paréntesis y el signo de k."
      portada={{ objetos: ["libreta-anillada-verde", "lampara-mesa"], contexto: "El pasante buscó en su libreta los vértices de las curvas del informe. Algunas páginas tienen un error.", reto: "Toca la primera línea con error y corrígela." }} />
  );
}
