/*
 * c1-fun-h04 · LA LIBRETA DE f(a + h) (Gen) — U4 notación f(x) y evaluar. Medio, 25 FP.
 *
 * Ingenio (M2, encuentra el error): el pasante de la campaña evalúa los modelos del equipo
 * en su libreta. El analista toca la PRIMERA línea mala (o «No hay error»), escribe el valor
 * correcto y el gato lo comprueba con la entrada ya sumada. La trampa del tema es E-U1:
 * f(a + h) = f(a) + h. Todo con números, para que el error se vea (16 ≠ 10, plan U4).
 * Modelos de la campaña (cifras de ejemplo): alcance R(t) = t² (miles de personas, t en
 * semanas de pauta) y aprobación A(t) = 30 + 3t.
 * Errores del plan: E-U1 en p1 y p5; (a + h)² = a² + h² en p3; f(2) leído como 2 (f(x) =
 * f·x, «la salida es la entrada») en p4; p2 sin error (en una recta sí sale bien: así se
 * ve que la regla no es «nunca» sino «cada entrada completa reemplaza a t»).
 * Progresión: f(3 + 1) → página limpia → cuadrado de una suma → notación → la resta
 * A(4 + 2) − A(4), la base de la derivada (plan U4).
 * Respaldo: encontrar errores ajenos (Große y Renkl, 2007); contraste con la página limpia.
 */
import { LibretaFL } from "../../../precalculo/funciones-lineales/piezas/comun/libreta.jsx";
import { PAPEL } from "./comun-hacer.jsx";

export const PAGINAS = [
  { id: "p1", titulo: "Alcance de la pauta", tarea: "R: alcance en miles; t: semanas. Calcula R(3 + 1).", enun: "R(t) = t^2", mala: 0,
    lineas: ["R(3 + 1) = R(3) + 1", "= 9 + 1", "= 10"],
    porLinea: ["Ahí: sumó 1 a la salida. La entrada completa es 3 + 1 = 4.", "Esa sigue a la línea 1; el error empezó antes.", "La cuenta 9 + 1 = 10 está bien; el error es de antes."],
    pregunta: "¿Cuánto vale R(3 + 1)?", pedida: 16, tipicos: [{ resp: "10", retro: "Eso es R(3) + 1. Primero suma: R(4) = 4²." }, { resp: "8", retro: "4² es 4 · 4 = 16, no 4 · 2." }],
    bien: "R(3 + 1) = R(4) = 16 mil personas.", prueba: "R(4) = 4^2 = 16 \\quad R(3) + 1 = 10 \\ne 16" },
  { id: "p2", titulo: "Aprobación en la semana 7", tarea: "A: aprobación en %. Calcula A(2 + 5).", enun: "A(t) = 30 + 3t", mala: null,
    lineas: ["A(2 + 5) = 30 + 3(2 + 5)", "= 30 + 6 + 15", "= 51"],
    porLinea: ["Esta está bien: 2 + 5 entra completo en t.", "Bien: 3(2 + 5) = 6 + 15.", "Bien: 30 + 6 + 15 = 51."],
    bien: "Sin error: la entrada completa, 2 + 5, reemplazó a t.", prueba: "A(7) = 30 + 21 = 51" },
  { id: "p3", titulo: "Alcance con dos semanas más", tarea: "R: alcance en miles; t: semanas. Calcula R(2 + 3).", enun: "R(t) = t^2", mala: 0,
    lineas: ["R(2 + 3) = 2^2 + 3^2", "= 4 + 9", "= 13"],
    porLinea: ["Ahí: (2 + 3)² no es 2² + 3². Falta el 2 · 2 · 3.", "4 + 9 viene de la línea 1, que ya estaba mal.", "4 + 9 = 13 está bien; el error es de antes."],
    pregunta: "¿Cuánto vale R(2 + 3)?", pedida: 25, tipicos: [{ resp: "13", retro: "(2 + 3)² ≠ 2² + 3². Suma primero: 5²." }, { resp: "7", retro: "Eso es R(2) + 3. La entrada es 5." }],
    bien: "R(2 + 3) = R(5) = 25.", prueba: "R(5) = 5^2 = 25 \\quad 2^2 + 3^2 = 13 \\ne 25" },
  { id: "p4", titulo: "Voluntarios inscritos", tarea: "f(x): voluntarios en la semana x. Calcula f(5) − f(2).", enun: "f(x) = 2x + 1", mala: 1,
    lineas: ["f(5) = 2 \\cdot 5 + 1 = 11", "f(5) - f(2) = 11 - 2", "= 9"],
    porLinea: ["Esta está bien: f(5) = 11.", "Ahí: f(2) no es 2. Es la salida de 2: 2 · 2 + 1.", "11 − 2 = 9, pero f(2) ya estaba mal."],
    pregunta: "¿Cuánto vale f(5) − f(2)?", pedida: 6, tipicos: [{ resp: "9", retro: "f(2) = 2 · 2 + 1 = 5, no 2." }, { resp: "3", retro: "Eso es 5 − 2, las entradas. Resta las salidas: 11 − 5." }],
    bien: "f(5) − f(2) = 11 − 5 = 6.", prueba: "f(2) = 5 \\quad 11 - 5 = 6" },
  { id: "p5", titulo: "¿Cuánto sube en dos semanas?", tarea: "Calcula A(4 + 2) − A(4).", enun: "A(t) = 30 + 3t", mala: 1,
    lineas: ["A(4 + 2) - A(4)", "= (A(4) + 2) - A(4)", "= 2"],
    porLinea: ["Esta solo copia lo pedido: está bien.", "Ahí: A(4 + 2) no es A(4) + 2. Es A(6).", "Sale de la línea 2, que ya estaba mal."],
    pregunta: "¿Cuánto vale A(4 + 2) − A(4)?", pedida: 6, tipicos: [{ resp: "2", retro: "A(4 + 2) = A(6) = 48, y A(4) = 42." }, { resp: "48", retro: "Eso es A(6). Falta restar A(4) = 42." }],
    bien: "Sube 6 puntos: 48 − 42. Esta resta será la base de la derivada.", prueba: "A(6) - A(4) = 48 - 42 = 6" },
];

export default function H04Libreta({ pieza, terminar, onFallo }) {
  return (
    <LibretaFL id={pieza?.id ?? "c1-fun-h04-libreta"} paginas={PAGINAS} terminar={terminar} onFallo={onFallo} papel={PAPEL}
      pistaNoError="Mira bien: ¿la entrada completa reemplazó a la variable?"
      portada={{ objetos: ["libreta-anillada", "calculadora"], contexto: "El pasante evalúa los modelos de la campaña en su libreta (cifras de ejemplo). Cada página tiene a lo sumo un error.", reto: "Encuentra el error y corrígelo." }} />
  );
}
