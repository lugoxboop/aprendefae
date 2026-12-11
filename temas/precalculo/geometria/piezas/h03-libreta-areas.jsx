/*
 * pc-ge-h03 · LA LIBRETA DE LAS ÁREAS (Gen) — encuentra el error, G1–G3. Medio, 25 FP.
 *
 * Ingenio: el conejo pasante calculó en su libreta cuánta alfombra, mantel, cinta y reja
 * comprar para la cumbre. El coordinador toca la PRIMERA línea mala (o «No hay error»),
 * escribe el valor correcto y el gato comprueba la cuenta. Una página está bien a
 * propósito (p4). Las respuestas con π se piden como «¿cuántas veces π?» (un número
 * entero), para que el error que se corrige sea el de la fórmula y no el redondeo.
 * Errores del plan: E-G1 base por lado inclinado (p1); E-G2 el diámetro como radio (p2);
 * E-G3 la longitud con πr² (p3); y el de G1, multiplicar lados para el borde (p5).
 * Orden: p1 primero, p2–p4 al azar, p5 al final.
 * Respaldo: ejemplos erróneos con autoexplicación (Große y Renkl, 2007; Adams et al., 2014);
 * M2 «encuentra el error» de la skill. Libreta común de T9 (LibretaFL), sin copiar.
 */
import { LibretaFL } from "../../funciones-lineales/piezas/comun/libreta.jsx";

const VIENE = "Sale de la anterior: el error venía de antes.";
export const PAGINAS = [
  { id: "p1", titulo: "Alfombra del salón de prensa", enun: "b = 6,\\ \\text{lado} = 4,\\ h = 3", tarea: "Paralelogramo. Área de la alfombra, en m².",
    lineas: ["A = b \\cdot h", "A = 6 \\cdot 4", "A = 24\\ \\text{m}^2"], mala: 1,
    porLinea: ["Esa está bien: el paralelogramo es base por altura.", "Ahí: 4 es el lado inclinado. La altura es 3.", VIENE],
    pregunta: "¿Cuál es el área, en m²?", pedida: 18, tipicos: [{ resp: "24", retro: "Ese es el de la libreta: 4 es el lado, no la altura." }, { resp: "12", retro: "Base 6, altura 3: 6 · 3." }],
    bien: "A = 6 · 3 = 18 m²: la altura es la perpendicular.", prueba: "A = 6 \\cdot 3 = 18\\ \\text{m}^2" },
  { id: "p2", titulo: "Alfombra redonda del vestíbulo", enun: "d = 10\\ \\text{m}", tarea: "Círculo de diámetro 10 m. Área de la alfombra.",
    lineas: ["d = 10", "A = \\pi \\cdot 10^2", "A = 100\\pi \\approx 314\\ \\text{m}^2"], mala: 1,
    porLinea: ["Esa está bien: el diámetro es 10.", "Ahí: usó el diámetro. El radio es 10/2 = 5.", VIENE],
    pregunta: "El área es ¿cuántas veces π?", pedida: 25, tipicos: [{ resp: "100", retro: "Ese es el de la libreta: r = 5, no 10." }, { resp: "10", retro: "Eso sería 2πr con r = 5: el borde. El área es πr²." }],
    bien: "r = 5; A = π · 5² = 25π ≈ 78,54 m².", prueba: "r = 5 \\quad A = \\pi \\cdot 5^2 = 25\\pi" },
  { id: "p3", titulo: "Cinta para el borde de la mesa", enun: "r = 3\\ \\text{m}", tarea: "Mesa redonda. Metros de cinta para el borde.",
    lineas: ["C = \\pi r^2", "C = \\pi \\cdot 3^2", "C = 9\\pi \\approx 28{,}27\\ \\text{m}"], mala: 0,
    porLinea: ["Ahí: πr² es el área. El borde es C = 2πr.", "Sale de la primera línea: el error venía de antes.", VIENE],
    pregunta: "La cinta mide ¿cuántas veces π metros?", pedida: 6, tipicos: [{ resp: "9", retro: "Ese es el de la libreta: es 2πr, no πr²." }, { resp: "3", retro: "Falta el 2: C = 2πr = 2π · 3." }],
    bien: "C = 2π · 3 = 6π ≈ 18,85 m de cinta.", prueba: "C = 2\\pi \\cdot 3 = 6\\pi" },
  { id: "p4", titulo: "Mantel de la mesa pequeña", enun: "r = 2\\ \\text{m}", tarea: "Mesa redonda. Área del mantel.",
    lineas: ["A = \\pi r^2", "A = \\pi \\cdot 2^2", "A = 4\\pi \\approx 12{,}57\\ \\text{m}^2"], mala: null,
    porLinea: ["Esa está bien: área del círculo, πr².", "Esa está bien: r = 2.", "Esa está bien: 4π ≈ 12,57 y va en m²."],
    bien: "Correcto: no hay error. A = 4π ≈ 12,57 m².", prueba: "\\pi \\cdot 2^2 = 4\\pi \\approx 12{,}57" },
  { id: "p5", titulo: "Reja del patio", enun: "10\\ \\text{m} \\times 4\\ \\text{m}", tarea: "Patio rectangular. Metros de reja para cerrarlo.",
    lineas: ["P = 10 \\cdot 4", "P = 40", "\\text{Compro } 40\\ \\text{m de reja}"], mala: 0,
    porLinea: ["Ahí: multiplicar da el área. La reja va por el borde.", "Sale de la primera línea: el error venía de antes.", VIENE],
    pregunta: "¿Cuántos metros de reja se compran?", pedida: 28, tipicos: [{ resp: "40", retro: "Ese es el de la libreta: 40 m² es el área." }, { resp: "14", retro: "Sumaste dos lados; el borde tiene cuatro." }],
    bien: "P = 10 + 4 + 10 + 4 = 28 m de reja.", prueba: "P = 2(10 + 4) = 28\\ \\text{m}" },
];

export default function H03LibretaAreas({ pieza, terminar, onFallo }) {
  return (
    <LibretaFL id={pieza?.id ?? "pc-ge-h03-libreta-areas"} paginas={PAGINAS} terminar={terminar} onFallo={onFallo}
      pistaNoError="Sí hay un error. Revisa la altura, el radio y si es área o borde."
      portada={{ objetos: ["libreta-anillada-verde", "cinta-metrica"], contexto: "El pasante calculó en su libreta la alfombra, el mantel, la cinta y la reja de la cumbre. Algunas páginas tienen un error.", reto: "Toca la primera línea con error y corrígela." }} />
  );
}
