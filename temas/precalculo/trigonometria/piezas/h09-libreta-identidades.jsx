/*
 * pc-tr-h09 · LA LIBRETA DE LAS IDENTIDADES (Gen) — encuentra el error, R8–R9. Difícil, 50 FP.
 *
 * Ingenio: el pasante pasó a limpio las cuentas de la rampa (sen θ = 3/5) y quiso «demostrar»
 * dos identidades para el informe de la sede. El coordinador toca la PRIMERA línea mala
 * (o «No hay error») y la corrige: con un número exacto, con un valor (√2) o eligiendo el
 * paso que sí demuestra. El gato comprueba. Una página está bien a propósito (p4).
 * Errores del plan: E-R6 sen θ + cos θ = 1 (p1, y p5 como contraejemplo); escribir sen θ²
 * por sen²θ, aquí elevar solo el numerador (p2); E-R7 «comprobar» con un ángulo y darla por
 * demostrada (p3) o con dos (p5).
 * Orden: p1 primero, p2–p4 al azar, p5 al final.
 * Respaldo: ejemplos erróneos con autoexplicación (Große y Renkl, 2007); un contraejemplo
 * como prueba de que no es identidad (plan R9); M2 de la skill.
 */
import { LibretaTrig } from "./comun/triangulos.jsx";

const VIENE = "Sale de la anterior: el error venía de antes.";
export const PAGINAS = [
  { id: "p1", titulo: "El coseno de la rampa", tarea: "La rampa tiene sen θ = 3/5. Hallar cos θ.", enun: "\\operatorname{sen}\\theta = \\tfrac{3}{5}",
    lineas: ["\\cos\\theta = 1 - \\operatorname{sen}\\theta", "= 1 - \\tfrac{3}{5}", "= \\tfrac{2}{5}"], mala: 0,
    porLinea: ["Ahí: sen θ + cos θ = 1 es falso. Es sen²θ + cos²θ = 1.", VIENE, VIENE],
    pregunta: "¿Cuánto vale cos θ?", pedida: 4 / 5, tipicos: [{ resp: "2/5", retro: "Ese es el de la libreta: usa los cuadrados." }, { resp: "16/25", retro: "Eso es cos²θ. Falta la raíz: 4/5." }],
    bien: "cos²θ = 1 − 9/25 = 16/25, así que cos θ = 4/5.", prueba: "\\cos^2\\theta = 1 - \\tfrac{9}{25} = \\tfrac{16}{25} \\quad \\cos\\theta = \\tfrac{4}{5}" },
  { id: "p2", titulo: "Comprobar con 30°", tarea: "Revisar sen²θ + cos²θ = 1 con θ = 30°.", enun: "\\operatorname{sen} 30^\\circ = \\tfrac{1}{2},\\quad \\cos 30^\\circ = \\tfrac{\\sqrt{3}}{2}",
    lineas: ["\\operatorname{sen}^2 30^\\circ = \\left(\\tfrac{1}{2}\\right)^2 = \\tfrac{1}{4}", "\\cos^2 30^\\circ = \\tfrac{(\\sqrt{3})^2}{2} = \\tfrac{3}{2}", "\\tfrac{1}{4} + \\tfrac{3}{2} = \\tfrac{7}{4}"], mala: 1,
    porLinea: ["Esa está bien: (1/2)² = 1/4.", "Ahí: se eleva toda la fracción, también el 2.", VIENE],
    pregunta: "¿Cuánto vale cos² 30°?", pedida: 3 / 4, tipicos: [{ resp: "3/2", retro: "Ese es el de la libreta: el 2 también va al cuadrado." }, { resp: "3", retro: "(√3)² = 3 es solo el numerador; falta dividir entre 4." }],
    bien: "(√3/2)² = 3/4; y 1/4 + 3/4 = 1, como debe ser.", prueba: "\\tfrac{1}{4} + \\tfrac{3}{4} = 1" },
  { id: "p3", titulo: "Demostrar tan · cos", tarea: "Demostrar que tan θ · cos θ = sen θ.", enun: "\\tan\\theta \\cdot \\cos\\theta \\overset{?}{=} \\operatorname{sen}\\theta",
    lineas: ["\\theta = 45^\\circ:\\ \\tan 45^\\circ \\cdot \\cos 45^\\circ = \\tfrac{\\sqrt{2}}{2}", "\\operatorname{sen} 45^\\circ = \\tfrac{\\sqrt{2}}{2}", "\\text{Iguales: demostrada}"], mala: 2,
    porLinea: ["Esa cuenta está bien: 1 · √2/2.", "Esa está bien: sen 45° = √2/2.", "Ahí: un ángulo no demuestra. Hay que valer para todo θ."],
    pregunta: "¿Cuál paso sí la demuestra?", correcta: "a",
    opciones: [
      { id: "a", texto: "tan θ · cos θ = (sen θ / cos θ) · cos θ = sen θ", retro: "Transforma un lado, para todo θ, hasta llegar al otro." },
      { id: "b", texto: "Probar también con 30° y con 60°", retro: "Más ejemplos tampoco demuestran: hay infinitos ángulos." },
      { id: "c", texto: "Elevar los dos lados al cuadrado y comparar", retro: "Operar los dos lados a la vez la trata como ecuación." },
    ],
    bien: "tan θ = sen θ / cos θ; el cos θ se cancela y queda sen θ.", prueba: "\\tfrac{\\operatorname{sen}\\theta}{\\cos\\theta} \\cdot \\cos\\theta = \\operatorname{sen}\\theta" },
  { id: "p4", titulo: "La tangente desde sen y cos", tarea: "Con sen θ = 3/5 y cos θ = 4/5, hallar tan θ.", enun: "\\operatorname{sen}\\theta = \\tfrac{3}{5},\\quad \\cos\\theta = \\tfrac{4}{5}",
    lineas: ["\\tan\\theta = \\dfrac{\\operatorname{sen}\\theta}{\\cos\\theta}", "= \\dfrac{3/5}{4/5}", "= \\tfrac{3}{4}"], mala: null,
    porLinea: ["Esa está bien: tan θ = sen θ / cos θ.", "Esa está bien: reemplazó los dos valores.", "Esa está bien: los quintos se cancelan."],
    bien: "Correcto: no hay error. tan θ = 3/4, como en la rampa.", prueba: "\\tfrac{3/5}{4/5} = \\tfrac{3}{4}" },
  { id: "p5", titulo: "¿Es identidad?", tarea: "El pasante dice que sen θ + cos θ = 1 es identidad.", enun: "\\operatorname{sen}\\theta + \\cos\\theta \\overset{?}{=} 1",
    lineas: ["\\theta = 0^\\circ:\\ 0 + 1 = 1", "\\theta = 90^\\circ:\\ 1 + 0 = 1", "\\text{Se cumple: es identidad}"], mala: 2,
    porLinea: ["Esa cuenta está bien.", "Esa cuenta está bien.", "Ahí: dos ángulos no bastan. Prueba con 45°."],
    pregunta: "¿Cuánto da sen 45° + cos 45°?", valor: Math.SQRT2, mostrar: "√2",
    tipicosValor: [{ valor: 1, retro: "Calcula: √2/2 + √2/2. No da 1." }],
    bien: "√2/2 + √2/2 = √2 ≈ 1,41 ≠ 1: no es identidad.", prueba: "\\tfrac{\\sqrt{2}}{2} + \\tfrac{\\sqrt{2}}{2} = \\sqrt{2} \\neq 1" },
];

export default function H09LibretaIdentidades({ pieza, terminar, onFallo }) {
  return (
    <LibretaTrig id={pieza?.id ?? "pc-tr-h09-libreta-identidades"} paginas={PAGINAS} terminar={terminar} onFallo={onFallo}
      pistaNoError="Sí hay un error. Revisa los cuadrados y si se demostró para todo θ."
      portada={{ objetos: ["libreta-anillada-verde", "pliego-acta"], contexto: "El pasante pasó a limpio las cuentas de la rampa y quiso demostrar dos identidades para el informe. Algunas páginas fallan.", reto: "Toca la primera línea con error y corrígela." }} />
  );
}
