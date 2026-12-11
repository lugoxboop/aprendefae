/*
 * c1-rec-h04 · LA LIBRETA DE LAS RECTAS (Gen) — encuentra el error, R2 a R5. Medio, 25 FP.
 *
 * Ingenio: el conejo pasante hizo en su libreta las cuentas del presupuesto y del mapa de
 * obras del ministerio. El analista toca la PRIMERA línea mala (o «No hay error») y escribe
 * lo correcto; el gato comprueba con un número. Las correcciones son una pendiente o una
 * recta (revisor de rectas de Cálculo 1).
 * Errores del plan, uno por página: E-R1 (p1), E-R2 (p2), E-R3 (p3, el foco del plan §4),
 * E-R4 (p5); p4 está bien a propósito; p6 es una perpendicular con fracciones y el error al
 * final (olvidar sumar y₁ al despejar).
 * Orden: p1 primero, p2–p5 al azar, p6 al final (la más difícil).
 * Respaldo: ejemplos erróneos con autoexplicación (Große y Renkl, 2007; Adams et al., 2014);
 * M2 «encuentra el error» de la skill.
 */
import { LibretaFL } from "../../../precalculo/funciones-lineales/piezas/comun/libreta.jsx";
import { PAPEL } from "./comun-hacer.jsx";

const ANTES = "Sale de la anterior: el error venía de antes.";

export const PAGINAS = [
  { id: "p1", titulo: "Pendiente de bibliotecas", enun: "(1, 4) \\text{ y } (3, 10)", tarea: "Pendiente entre los dos años.", lineas: ["m = \\dfrac{3 - 1}{10 - 4}", "= \\dfrac{2}{6}", "= \\dfrac{1}{3}"], mala: 0,
    porLinea: ["Ahí: puso Δx sobre Δy. Va (10 − 4)/(3 − 1).", ANTES, ANTES],
    pregunta: "¿Cuál es la pendiente m?", pedida: 3, tipicos: [{ resp: "1/3", retro: "Ese es el de la libreta: Δy va arriba, 6/2." }, { resp: "6", retro: "Falta dividir entre Δx = 2." }],
    bien: "m = (10 − 4)/(3 − 1) = 6/2 = 3.", prueba: "\\tfrac{10 - 4}{3 - 1} = \\tfrac{6}{2} = 3" },
  { id: "p2", titulo: "Recta de becas", enun: "\\text{pasa por } (2, 9),\\quad m = 3", tarea: "Ecuación de la recta.", lineas: ["y - 9 = 3(x + 2)", "y - 9 = 3x + 6", "y = 3x + 15"], mala: 0, recta: true, m: 3, b: 3, mostrar: "y = 3x + 3",
    porLinea: ["Ahí: con el punto (2, 9) va (x − 2), no (x + 2).", ANTES, ANTES],
    pregunta: "Escribe la ecuación correcta.", tiposRecta: [{ m: 3, b: 15, retro: "Ese es el de la libreta: con x = 2 da 21, no 9." }, { m: 3, b: 9, retro: "9 es el valor en x = 2, no en x = 0." }],
    bien: "y − 9 = 3(x − 2), o sea y = 3x + 3.", prueba: "x = 2:\\ 3(2) + 3 = 9\\ \\checkmark" },
  { id: "p3", titulo: "Vía perpendicular", enun: "\\text{dada: } y = 2x + 1,\\quad \\text{punto: } (0, 4)", tarea: "Vía perpendicular a la dada, por el punto.", lineas: ["m_{\\perp} = -2", "y - 4 = -2(x - 0)", "y = -2x + 4"], mala: 0, recta: true, m: -0.5, b: 4, mostrar: "y = -1/2x + 4",
    porLinea: ["Ahí: −2 es solo la opuesta. Va la recíproca opuesta: −1/2.", ANTES, ANTES],
    pregunta: "Escribe la ecuación correcta.", tiposRecta: [{ m: -2, retro: "Ese es el de la libreta: 2 · (−2) = −4, no −1." }, { m: 0.5, retro: "Falta el signo: 2 · (1/2) = 1, no −1." }, { m: 2, retro: "Con m = 2 sería paralela. Perpendicular: −1/2." }],
    bien: "m⊥ = −1/2: y = −x/2 + 4.", prueba: "2 \\cdot \\left(-\\tfrac{1}{2}\\right) = -1\\ \\checkmark" },
  { id: "p4", titulo: "Vía paralela", enun: "\\text{dada: } y = -3x + 2,\\quad \\text{punto: } (1, 5)", tarea: "Vía paralela a la dada, por el punto.", lineas: ["m = -3", "y - 5 = -3(x - 1)", "y = -3x + 8"], mala: null,
    porLinea: ["Esa está bien: paralela, misma pendiente.", "Esa está bien: punto (1, 5) con (x − 1).", "Esa está bien: −3x + 3 + 5."],
    bien: "Correcto: no hay error. Paralela es la misma m.", prueba: "x = 1:\\ -3(1) + 8 = 5\\ \\checkmark" },
  { id: "p5", titulo: "La línea de 2022", enun: "(2, 1) \\text{ y } (2, 6)", tarea: "Recta por los dos datos de 2022.", lineas: ["m = \\dfrac{6 - 1}{2 - 2} = \\dfrac{5}{0}", "m = 0", "y = 1"], mala: 1, recta: true, vertical: 2, mostrar: "x = 2",
    porLinea: ["Esa está bien: el avance Δx es 0.", "Ahí: 5/0 no es 0. No se divide entre 0: la pendiente no existe.", ANTES],
    pregunta: "Escribe la ecuación correcta.", tiposRecta: [{ m: 0, b: 1, retro: "Ese es el de la libreta: y = 1 no pasa por (2, 6)." }, { vertical: 2022, retro: "x cuenta años desde 2020: 2022 es x = 2." }],
    bien: "Los dos datos tienen x = 2: la recta es x = 2, vertical.", prueba: "x = 2:\\ (2, 1)\\ \\checkmark\\ \\ (2, 6)\\ \\checkmark" },
  { id: "p6", titulo: "Ramal perpendicular", enun: "\\text{dada: } y = -\\tfrac{2}{3}x + 1,\\quad \\text{punto: } (2, 1)", tarea: "Ramal perpendicular a la dada, por el punto.", lineas: ["m_{\\perp} = \\tfrac{3}{2}", "y - 1 = \\tfrac{3}{2}(x - 2)", "y = \\tfrac{3}{2}x - 3"], mala: 2, recta: true, m: 1.5, b: -2, mostrar: "y = 3/2x - 2",
    porLinea: ["Esa está bien: (−2/3) · (3/2) = −1.", "Esa está bien: punto (2, 1) con (x − 2).", "Ahí: al despejar y faltó sumar el 1."],
    pregunta: "Escribe la ecuación correcta.", tiposRecta: [{ m: 1.5, b: -3, retro: "Ese es el de la libreta: con x = 2 da 0, no 1." }, { m: -2 / 3, retro: "Esa es la pendiente de la recta dada, no la perpendicular." }],
    bien: "y = (3/2)x − 3 + 1 = (3/2)x − 2.", prueba: "x = 2:\\ \\tfrac{3}{2}(2) - 2 = 1\\ \\checkmark" },
];

export default function H04Libreta({ pieza, terminar, onFallo }) {
  return (
    <LibretaFL id={pieza?.id ?? "c1-rec-h04-libreta"} paginas={PAGINAS} terminar={terminar} onFallo={onFallo} papel={PAPEL}
      pistaNoError="Sí hay un error. Revisa Δy/Δx, los signos del punto y las perpendiculares."
      portada={{ objetos: ["libreta-anillada-verde", "plano-enrollado"], contexto: "El pasante hizo en su libreta las cuentas del presupuesto y del mapa de obras del ministerio. Algunas páginas tienen un error.", reto: "Toca la primera línea con error y corrígela." }} />
  );
}
