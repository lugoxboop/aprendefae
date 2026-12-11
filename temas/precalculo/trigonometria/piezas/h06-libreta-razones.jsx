/*
 * pc-tr-h06 · LA LIBRETA DE LAS RAZONES (Gen) — encuentra el error, R3–R5. Medio, 25 FP.
 *
 * Ingenio: el conejo pasante calculó en su libreta las medidas de la rampa, la escalera y
 * el cable de la sede. El coordinador toca la PRIMERA línea mala (o «No hay error»),
 * escribe el valor correcto y el gato comprueba. Una página está bien a propósito (p4).
 * Errores del plan: E-R3 sen θ = adyacente/hipotenusa (p1); E-R4 «el triángulo grande
 * tiene un seno mayor» (p2: sale 6/5, un seno mayor que 1); E-R5 la calculadora en
 * radianes (p3); y el despeje al revés de T6 Q5 (p5).
 * Orden: p1 primero, p2–p4 al azar, p5 al final.
 * Respaldo: ejemplos erróneos con autoexplicación (Große y Renkl, 2007; Adams et al., 2014);
 * M2 «encuentra el error» de la skill. Libreta común del tema (LibretaTrig).
 */
import { LibretaTrig } from "./comun/triangulos.jsx";

const VIENE = "Sale de la anterior: el error venía de antes.";
export const PAGINAS = [
  { id: "p1", titulo: "El seno de la rampa", tarea: "Rampa 3-4-5 con θ en el piso. Calcular sen θ.", enun: "\\text{op} = 3,\\quad \\text{ady} = 4,\\quad \\text{hip} = 5",
    lineas: ["\\operatorname{sen}\\theta = \\dfrac{\\text{ady}}{\\text{hip}}", "= \\dfrac{4}{5}", "= 0{,}8"], mala: 0,
    porLinea: ["Ahí: el seno es opuesto sobre hipotenusa, no adyacente.", VIENE, VIENE],
    pregunta: "¿Cuánto vale sen θ?", pedida: 3 / 5, tipicos: [{ resp: "4/5", retro: "Ese es el de la libreta: 4 es el adyacente." }, { resp: "3/4", retro: "Eso es tan θ. El seno usa la hipotenusa." }],
    bien: "sen θ = 3/5 = 0,6: opuesto sobre hipotenusa.", prueba: "\\operatorname{sen}\\theta = \\tfrac{3}{5} = 0{,}6" },
  { id: "p2", titulo: "La rampa del doble", tarea: "Rampa del doble, 6-8-10, con el mismo θ. Calcular sen θ.", enun: "\\text{Rampa 3-4-5: } \\operatorname{sen}\\theta = \\tfrac{3}{5}",
    lineas: ["\\text{lados} \\times 2:\\ 6,\\ 8,\\ 10", "\\operatorname{sen}\\theta = 2 \\cdot \\tfrac{3}{5}", "= \\tfrac{6}{5} = 1{,}2"], mala: 1,
    porLinea: ["Esa está bien: los tres lados se duplican.", "Ahí: el seno no se duplica; es 6/10.", VIENE],
    pregunta: "¿Cuánto vale sen θ en la rampa del doble?", pedida: 3 / 5, tipicos: [{ resp: "6/5", retro: "Ese es el de la libreta. Un seno no pasa de 1." }],
    bien: "6/10 = 3/5: con el mismo ángulo, la razón no cambia.", prueba: "\\tfrac{6}{10} = \\tfrac{3}{5} \\quad \\text{como en la 3-4-5}" },
  { id: "p3", titulo: "La escalera", tarea: "Escalera de 10 m a 30° del piso. ¿A qué altura llega?", enun: "\\text{hip} = 10\\ \\text{m},\\quad \\theta = 30^\\circ",
    lineas: ["\\text{op} = 10 \\cdot \\operatorname{sen} 30^\\circ", "\\operatorname{sen} 30^\\circ = -0{,}988", "\\text{op} = -9{,}88\\ \\text{m}"], mala: 1,
    porLinea: ["Esa está bien: opuesto = hipotenusa · sen θ.", "Ahí: calculadora en radianes. En grados, sen 30° = 0,5.", VIENE],
    pregunta: "¿A cuántos metros de altura llega?", pedida: 5, tipicos: [{ resp: "-9,88", retro: "Ese es el de la libreta: una altura no es negativa." }, { resp: "8,66", retro: "Eso es 10 · cos 30°: el piso, no la altura." }],
    bien: "10 · 0,5 = 5 m de altura.", prueba: "10 \\cdot \\operatorname{sen} 30^\\circ \\quad = 10 \\cdot 0{,}5 = 5\\ \\text{m}" },
  { id: "p4", titulo: "La tangente de la rampa", tarea: "Rampa que sube 3 m en 4 m de piso. Calcular tan θ.", enun: "\\text{op} = 3,\\quad \\text{ady} = 4",
    lineas: ["\\tan\\theta = \\dfrac{\\text{op}}{\\text{ady}}", "= \\dfrac{3}{4}", "= 0{,}75"], mala: null,
    porLinea: ["Esa está bien: tangente es opuesto sobre adyacente.", "Esa está bien: 3 sobre 4.", "Esa está bien: 3/4 = 0,75."],
    bien: "Correcto: no hay error. tan θ = 0,75.", prueba: "\\tan\\theta = \\tfrac{3}{4} = 0{,}75" },
  { id: "p5", titulo: "El cable de la carpa", tarea: "Cable de 8 m a 60° del piso. ¿Cuánto piso cubre?", enun: "\\text{hip} = 8\\ \\text{m},\\quad \\theta = 60^\\circ",
    lineas: ["\\cos 60^\\circ = \\dfrac{\\text{ady}}{8}", "\\text{ady} = \\dfrac{8}{\\cos 60^\\circ}", "= \\dfrac{8}{0{,}5} = 16\\ \\text{m}"], mala: 1,
    porLinea: ["Esa está bien: coseno es adyacente sobre hipotenusa.", "Ahí: el 8 divide; pasa multiplicando: ady = 8 · cos 60°.", VIENE],
    pregunta: "¿Cuántos metros de piso cubre?", pedida: 4, tipicos: [{ resp: "16", retro: "Ese es el de la libreta: el cateto no supera la hipotenusa." }],
    bien: "8 · 0,5 = 4 m de piso.", prueba: "\\text{ady} = 8 \\cdot \\cos 60^\\circ \\quad = 8 \\cdot 0{,}5 = 4\\ \\text{m}" },
];

export default function H06LibretaRazones({ pieza, terminar, onFallo }) {
  return (
    <LibretaTrig id={pieza?.id ?? "pc-tr-h06-libreta-razones"} paginas={PAGINAS} terminar={terminar} onFallo={onFallo}
      pistaNoError="Sí hay un error. Revisa qué lado va arriba, la calculadora y el despeje."
      portada={{ objetos: ["libreta-anillada-verde", "calculadora"], contexto: "El pasante calculó en su libreta la rampa, la escalera y el cable de la sede. Algunas páginas tienen un error.", reto: "Toca la primera línea con error y corrígela." }} />
  );
}
