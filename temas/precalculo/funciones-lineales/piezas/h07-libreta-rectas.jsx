/*
 * pc-fl-h07 · LA LIBRETA DE LAS RECTAS (Gen) — encuentra el error, L2 a L8. Medio, 25 FP.
 *
 * Ingenio: el conejo pasante hizo en su libreta las cuentas de las tarifas. El coordinador
 * toca la PRIMERA línea mala (o «No hay error») y escribe lo correcto; el gato comprueba
 * con un número. En la última página la corrección es una recta (x = 3), y se escribe
 * con el revisor de rectas.
 * Errores del plan: E-L2 (p1), E-L5 (p2), E-L6 (p3), E-L7 (p5), E-L8 (p6). p4 está bien a
 * propósito. p1 primero, p2–p5 al azar, p6 al final (la más difícil).
 * Respaldo: ejemplos erróneos con autoexplicación (Große y Renkl, 2007; Adams et al.,
 * 2014); M2 «encuentra el error» de la skill.
 */
import { LibretaFL } from "./comun/libreta.jsx";

export const PAGINAS = [
  { id: "p1", titulo: "La regla con cuadrado", enun: "f(x) = x^2 - 3x", tarea: "Calcular f(−2).", lineas: ["f(-2) = -2^2 - 3 \\cdot -2", "= -4 + 6", "= 2"], mala: 0,
    porLinea: ["Ahí: −2 entró sin paréntesis. Es (−2)² − 3(−2).", "Sale de la anterior: el error venía de antes.", "Sale de la anterior: el error venía de antes."],
    pregunta: "¿Cuánto vale f(−2)?", pedida: 10, tipicos: [{ resp: "2", retro: "Ese es el de la libreta: (−2)² es +4." }, { resp: "-2", retro: "−3 · (−2) es +6: 4 + 6." }],
    bien: "(−2)² − 3(−2) = 4 + 6 = 10.", prueba: "(-2)^2 - 3(-2) = 4 + 6 = 10" },
  { id: "p2", titulo: "Pendiente de la tarifa", enun: "(1, 2) \\text{ y } (3, 8)", tarea: "Pendiente entre los dos puntos.", lineas: ["m = \\dfrac{3 - 1}{8 - 2}", "= \\dfrac{2}{6}", "= \\dfrac{1}{3}"], mala: 0,
    porLinea: ["Ahí: puso avance sobre subida. Va (8 − 2)/(3 − 1).", "Sale de la anterior: el error venía de antes.", "Sale de la anterior: el error venía de antes."],
    pregunta: "¿Cuál es la pendiente m?", pedida: 3, tipicos: [{ resp: "1/3", retro: "Ese es el de la libreta: subida sobre avance, 6/2." }],
    bien: "m = (8 − 2)/(3 − 1) = 6/2 = 3.", prueba: "\\tfrac{8 - 2}{3 - 1} = \\tfrac{6}{2} = 3" },
  { id: "p3", titulo: "Pendiente de los folletos", enun: "(2, 5) \\text{ y } (6, 1)", tarea: "Pendiente entre los dos puntos.", lineas: ["m = \\dfrac{5 - 1}{6 - 2}", "= \\dfrac{4}{4}", "= 1"], mala: 0,
    porLinea: ["Ahí: arriba restó al revés que abajo. Va (1 − 5)/(6 − 2).", "Sale de la anterior: el error venía de antes.", "Sale de la anterior: el error venía de antes."],
    pregunta: "¿Cuál es la pendiente m?", pedida: -1, tipicos: [{ resp: "1", retro: "Ese es el de la libreta: de 5 baja a 1, m < 0." }],
    bien: "m = (1 − 5)/(6 − 2) = −4/4 = −1.", prueba: "\\tfrac{1 - 5}{6 - 2} = \\tfrac{-4}{4} = -1" },
  { id: "p4", titulo: "Los cortes de la tarifa", enun: "y = 2x - 6", tarea: "Pendiente y cortes con los ejes.", lineas: ["m = 2", "\\text{eje } y:\\ (0, -6)", "\\text{eje } x:\\ x = 3"], mala: null,
    porLinea: ["Esa está bien: m es el número que multiplica a x.", "Esa está bien: con x = 0, y = −6.", "Esa está bien: con y = 0, x = 3."],
    bien: "Correcto: no hay error. b es el corte con el eje y.", prueba: "x = 3:\\ 2(3) - 6 = 0\\ \\checkmark" },
  { id: "p5", titulo: "El corte del recargo", enun: "y = 3x - 4", tarea: "Pendiente y cortes con los ejes.", lineas: ["m = 3", "b = -4", "\\text{eje } x:\\ x = -4"], mala: 2,
    porLinea: ["Esa está bien: m = 3.", "Esa está bien: b = −4 es el corte con el eje y.", "Ahí: −4 es el corte con el eje y. Con y = 0, 3x = 4."],
    pregunta: "¿En qué x corta el eje x?", pedida: "4/3", tipicos: [{ resp: "-4", retro: "Ese es el de la libreta: −4 es el corte con el eje y." }, { resp: "-4/3", retro: "3x − 4 = 0 da 3x = 4: x = 4/3, positivo." }],
    bien: "3x − 4 = 0, x = 4/3.", prueba: "3 \\cdot \\tfrac{4}{3} - 4 = 4 - 4 = 0\\ \\checkmark" },
  { id: "p6", titulo: "La columna del salón", enun: "(3, 1) \\text{ y } (3, 5)", tarea: "Recta por los dos puntos.", lineas: ["m = \\dfrac{5 - 1}{3 - 3} = \\dfrac{4}{0}", "m = 0", "y = 1"], mala: 1, recta: true, mostrar: "x = 3",
    porLinea: ["Esa está bien: el avance es 0.", "Ahí: 4/0 no es 0. No se divide entre 0: no hay pendiente.", "Sale de la anterior: el error venía de antes."],
    pregunta: "¿Cuál es la ecuación de la recta?", vertical: 3, tiposRecta: [{ m: 0, b: 1, retro: "Ese es el de la libreta: y = 1 no pasa por (3, 5)." }],
    bien: "Los dos puntos tienen x = 3: la recta es x = 3, vertical.", prueba: "x = 3:\\ (3, 1)\\ \\checkmark\\ \\ (3, 5)\\ \\checkmark" },
];

export default function H07LibretaRectas({ pieza, terminar, onFallo }) {
  return (
    <LibretaFL id={pieza?.id ?? "pc-fl-h07-libreta-rectas"} paginas={PAGINAS} terminar={terminar} onFallo={onFallo}
      pistaNoError="Sí hay un error. Revisa paréntesis, el orden de la resta y los cortes."
      portada={{ objetos: ["libreta-anillada", "escritorio-madera"], contexto: "El pasante hizo en su libreta las cuentas de las tarifas: evaluar, pendientes y cortes. Algunas páginas tienen un error.", reto: "Toca la primera línea con error y corrígela." }} />
  );
}
