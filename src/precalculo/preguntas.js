/*
 * TODAS las preguntas del piloto de Precálculo, en un solo lugar y medibles
 * (orquestador/conocimiento/preguntas-claras.md, orden de Mateo del 9-dic):
 *   rol → una sola situación → todos los datos → la pregunta (un verbo, una sola cosa).
 * Contexto (rol + situación) ≤ 30 palabras y pregunta ≤ 12, salvo que se
 * necesite más para que se entienda (entonces `largo: "por qué"`).
 * Los nombres son los de la fuente (factorizar, factor común, forma factorizada…).
 * `antes` guarda el texto viejo para el antes/después de Mateo.
 * `subtema` es la etiqueta de concepto de la pieza (botón «¿Te perdiste?»).
 * En las opciones, `bien` marca la correcta; su posición varía y su largo se
 * parece al de las demás (una prueba lo mide).
 */
const TALLER = "Resuelves el taller de factorización de Precálculo.";
const MONITOR = "Eres monitor de Precálculo y revisas el taller de un compañero.";
const PISO = "Diseñas el piso de un local con baldosas de álgebra: cuadrados x², tiras x y cuadritos 1.";
const BASE = "Repasas una base que necesitas para factorizar en Precálculo.";
const OFICINA = "Llevas las cuentas de una oficina de cooperación (cifras inventadas).";
const RUMOR = "Analizas cómo se difunde un rumor en un grupo de chat (cifras inventadas).";
const TALLER_N = "Resuelves el taller de números reales de Precálculo.";
const EJEMPLO = "Sigues un ejemplo resuelto del taller de Precálculo.";
const MONITOR_N = "Eres monitor del taller de números reales de Precálculo.";
const CUMBRE = "Organizas la cumbre de la oficina de cooperación.";

const o = (texto, bien, devolucion) => ({ texto, bien, devolucion });

export const PREGUNTAS = {
  /* ── B0 · igualdad ── */
  "b0-q1": { pieza: "fu26-b0-igualdad", subtema: "fu-igualdad", rol: BASE, situacion: "En esta igualdad falta un número: el del cuadro.", datos: "2 + 3 = \\square + 1",
    pregunta: "¿Qué número va en el cuadro?", antes: "Completa la igualdad. Sin pensarlo mucho: lo primero que te salga. · ¿Qué número va en el cuadro?" },
  "b0-q2": { pieza: "fu26-b0-igualdad", subtema: "fu-igualdad", rol: "La balanza muestra la misma igualdad: 2 + 3 a la izquierda, el cuadro + 1 a la derecha.", situacion: "Cambia el valor del cuadro con los botones.",
    pregunta: "¿Con qué valor del cuadro queda nivelada?", antes: "El «=» es una balanza… Cambia el número del cuadro hasta nivelarla." },
  "b0-q3": { pieza: "fu26-b0-igualdad", subtema: "fu-igualdad", rol: "Tienes dos igualdades con x. Elige una y prueba varios valores de x en la balanza.", situacion: "",
    datos: "\\text{A: } 2(x+3) = 2x+6 \\qquad \\text{B: } x+3 = 2x",
    pregunta: "¿Cuál se cumple para todos los valores de x?", antes: "Con letras, prueba varios valores de x. ¿La balanza se queda nivelada?" },

  /* ── B1 · variable y expresión ── */
  "b1-q1": { pieza: "fu26-b1-variable", subtema: "fu-variable-expresion", rol: "Cambia el valor de x con los botones y compara los dos resultados.", situacion: "",
    datos: "2x \\quad \\text{y} \\quad x^2", pregunta: "¿2x y x² dan lo mismo para todos los valores de x?", antes: "(sin pregunta: solo instrucción de mover x)" },

  /* ── B2 · equivalencia ── */
  "b2-q1": { pieza: "fu26-b2-equivalencia", subtema: "fu-equivalencia", rol: MONITOR, situacion: "Tu compañero escribió que estas dos expresiones son equivalentes.", datos: "(x+1)^2 \\quad \\text{y} \\quad x^2+1",
    pregunta: "¿Son equivalentes las dos expresiones?", antes: "¿(x+1)² y x²+1 son la misma expresión? Predice y luego prueba. · Predice",
    opciones: [o("Sí, son equivalentes.", false, "Pruébalo abajo con varios valores de x."), o("No, no son equivalentes.", true, "Compruébalo abajo: basta un valor donde no coincidan.")] },

  /* ── B3 · distributiva ── */
  "b3-q1": { pieza: "fu26-b3-distributiva", subtema: "fu-distributiva", rol: BASE, situacion: "Te piden quitar el paréntesis multiplicando.", datos: "4(x+5)",
    pregunta: "¿Cuál es la forma desarrollada de 4(x + 5)?", antes: "Tu turno: desarrolla (quita el paréntesis). · Forma desarrollada" },

  /* ── B4 · potencias ── */
  "b4-q1": { pieza: "fu26-b4-potencias", subtema: "fu-potencias", rol: EJEMPLO, situacion: "En el ejemplo, x² · x³ se escribió como (x · x) · (x · x · x).", pregunta: "¿Por qué x² · x³ da x⁵?", antes: "¿Por qué se suman los exponentes y no se multiplican?",
    opciones: [o("Porque se suman las bases x.", false, "Las bases no se suman: x + x sería 2x. Se cuentan las x multiplicadas."), o("Porque son 2 + 3 = 5 equis multiplicadas.", true, "Eso. x² · x³ = x⁵, no x⁶ (error E-j)."), o("No da x⁵: da x⁶, porque 2 · 3 = 6.", false, "x⁶ serían 6 equis; arriba hay 5. Ese es el error E-j.")] },
  "b4-q2": { pieza: "fu26-b4-potencias", subtema: "fu-potencias", rol: "Cambia el valor de x con los botones y compara los dos resultados.", situacion: "", datos: "2x^2 \\quad \\text{y} \\quad (2x)^2",
    pregunta: "¿2x² y (2x)² dan lo mismo para todo x?", antes: "¿2x² y (2x)² son lo mismo?" },

  /* ── B5 · signos ── */
  "b5-q1": { pieza: "fu26-b5-signos", subtema: "fu-signos", rol: BASE, situacion: "El signo menos de adelante multiplica a todo el paréntesis.", datos: "-(x-3)",
    pregunta: "¿Cómo queda −(x − 3) sin paréntesis?", antes: "Tu turno: quita el paréntesis. El menos de adelante multiplica a todo. · Sin paréntesis" },

  /* ── B6 · multiplicar binomios ── */
  "b6-q1": { pieza: "fu26-b6-binomios", subtema: "fu-multiplicar-binomios", rol: BASE, situacion: "Te piden multiplicar dos binomios.", datos: "(x+4)(x+1)",
    pregunta: "¿Cuál es la forma desarrollada de (x + 4)(x + 1)?", antes: "Tu turno: desarrolla. · Forma desarrollada" },

  /* ── B7 · factores de un número ── */
  "b7-q1": { pieza: "fu26-b7-factores", subtema: "fu-factores-numero", rol: "Diseñas un piso rectangular con exactamente 12 cuadritos iguales, en filas completas. Una sola fila también vale.", situacion: "Prueba anchos de 1 a 12 con los botones.",
    pregunta: "¿Con qué anchos (cuadritos por fila) quedan todas completas?", antes: "12 cuadritos. ¿De qué anchos se puede armar un rectángulo sin que sobre ni falte?" },
  "b7-q2": { pieza: "fu26-b7-factores", subtema: "fu-factores-numero", rol: BASE, situacion: "El mayor factor común es el número más grande que divide a los dos.", datos: "12 \\quad \\text{y} \\quad 18",
    pregunta: "¿Cuál es el mayor factor común de 12 y 18?", antes: "El mayor factor común de dos números es… · Mayor factor común de 12 y 18" },

  /* ── F1 · qué es factorizar ── */
  "f1-q1": { pieza: "pc26-fac-a01-que-es", subtema: "pc-fac-que-es", rol: PISO, situacion: "Tienes 1 cuadrado x², 3 tiras x y 2 cuadritos 1. Debes usarlas todas en un rectángulo.",
    largo: "el inventario de baldosas es el dato del problema", pregunta: "¿Cuánto mide cada lado del rectángulo?", antes: "Me llegaron 1 baldosa grande, 3 tiras y 2 cuadritos. Quiero un piso rectangular con todas." },
  "f1-q2": { pieza: "pc26-fac-a01-que-es", subtema: "pc-fac-que-es", rol: "Cambia el valor de x con los botones y compara las dos formas.", situacion: "", datos: "(x+1)(x+2) \\quad \\text{y} \\quad x^2+3x+2",
    pregunta: "¿Las dos formas dan lo mismo para cada x?", antes: "¿Factorizar cambió el valor? Pruébalo con varios x." },
  "f1-q3": { pieza: "pc26-fac-a01-que-es", subtema: "pc-fac-que-es", rol: TALLER, situacion: "Piensa en el rectángulo de baldosas que forma esta expresión.", datos: "x^2+5x+6",
    pregunta: "¿Cuál es la forma factorizada de x² + 5x + 6?", antes: "Ahora tú: arma en tu cabeza el piso de x²+5x+6 y escribe sus lados como producto. · Forma factorizada" },

  /* ── F2 · factor común ── */
  "f2-q1": { pieza: "pc26-fac-a02-factor-comun", subtema: "pc-fac-comun", rol: EJEMPLO, situacion: "En el ejemplo, 6x² + 9x quedó como 3x(2x + 3).", pregunta: "¿Por qué se saca 3x, en vez de solo 3?", antes: "¿Por qué se saca 3x y no solo 3?",
    opciones: [o("Porque así adentro queda solo x.", false, "Adentro queda 2x + 3, no x. Se saca 3x porque es lo más grande que comparten."), o("Porque la x siempre es factor común.", false, "No siempre: en 4x + 4 la x no está en los dos términos, así que no sale."), o("Porque 3x es el mayor factor común.", true, "Exacto. Con solo 3 quedaría 3(2x² + 3x), y adentro todavía hay una x común.")] },
  "f2-q2": { pieza: "pc26-fac-a02-factor-comun", subtema: "pc-fac-comun", rol: EJEMPLO, situacion: "El factor común de 4x y 4 es 4.", datos: "4x + 4",
    pregunta: "¿Cuál es la forma factorizada de 4x + 4?", antes: "Te toca: saca el 4 y escribe la forma factorizada." },
  "f2-q3": { pieza: "pc26-fac-a02-factor-comun", subtema: "pc-fac-comun", rol: EJEMPLO, situacion: "Escribe el número y la potencia de x que dividen a los dos términos.", datos: "10x^3 \\quad \\text{y} \\quad 15x^2",
    pregunta: "¿Cuál es el mayor factor común de 10x³ y 15x²?", antes: "Te toca: escribe el factor común (número y potencia de x)." },
  "f2-q4": { pieza: "pc26-fac-a02-factor-comun", subtema: "pc-fac-comun", rol: EJEMPLO, situacion: "El factor común es 5x².", datos: "10x^3 - 15x^2",
    pregunta: "¿Cuál es la forma factorizada de 10x³ − 15x²?", antes: "Te toca: escribe la forma factorizada completa." },
  "f2-q5": { pieza: "pc26-fac-a02-factor-comun", subtema: "pc-fac-comun", rol: TALLER, situacion: "El primer término es negativo: saca el factor común con su signo menos.", datos: "-2x^2 + 8x",
    pregunta: "¿Cuál es la forma factorizada de −2x² + 8x?", antes: "Solo, y con un signo menos adelante. Saca el factor común con su signo: · Forma factorizada" },

  /* ── F3 · agrupación ── */
  "f3-q1": { pieza: "pc26-fac-a03-agrupacion", subtema: "pc-fac-agrupacion", rol: EJEMPLO, situacion: "Al agrupar x³ + 2x² + 3x + 6, quedó x²(x + 2) + 3(x + 2).", pregunta: "¿Qué le falta a x²(x + 2) + 3(x + 2)?", antes: "¿Por qué no paramos aquí?",
    opciones: [o("Volver a agrupar los cuatro términos.", false, "La agrupación está bien: lo prueba que salió el mismo paréntesis dos veces."), o("Sacar (x + 2) como factor común.", true, "Eso. Todavía es una suma de dos términos; el paréntesis repetido es el factor común."), o("Sacar la x de la segunda pareja.", false, "El 3 de la segunda pareja no tiene x. Lo común a las dos es (x + 2).")] },
  "f3-q2": { pieza: "pc26-fac-a03-agrupacion", subtema: "pc-fac-agrupacion", rol: EJEMPLO, situacion: "Ya tienes x²(x − 3) + 4(x − 3).", datos: "x^3 - 3x^2 + 4x - 12",
    pregunta: "¿Cuál es la forma factorizada de x³ − 3x² + 4x − 12?", antes: "Te toca: saca el paréntesis repetido y escribe la forma factorizada." },
  "f3-q3": { pieza: "pc26-fac-a03-agrupacion", subtema: "pc-fac-agrupacion", rol: EJEMPLO, situacion: "En la segunda pareja, −5x − 5, el factor común es −5.", datos: "-5x - 5",
    pregunta: "¿Cómo queda −5x − 5 al sacar el factor −5?", antes: "Te toca: saca el factor común de la segunda pareja, −5x − 5 (con su signo)." },
  "f3-q4": { pieza: "pc26-fac-a03-agrupacion", subtema: "pc-fac-agrupacion", rol: EJEMPLO, situacion: "Ya tienes x²(x + 1) − 5(x + 1). Factoriza con coeficientes enteros.", datos: "x^3 + x^2 - 5x - 5",
    pregunta: "¿Cuál es la forma factorizada de x³ + x² − 5x − 5?", antes: "Te toca: escribe la forma factorizada completa." },

  /* ── F4 · diferencia de cuadrados ── */
  "f4-q1": { pieza: "pc26-fac-a04-dif-cuadrados", subtema: "pc-fac-dif-cuadrados", rol: TALLER, situacion: "Todavía no has visto el método: inténtalo de todos modos.", datos: "x^2 - 9",
    pregunta: "¿Qué producto de dos factores es igual a x² − 9?", antes: "Antes del método, inténtalo: ¿puedes escribir esto como un producto? · Tu intento" },
  "f4-q2": { pieza: "pc26-fac-a04-dif-cuadrados", subtema: "pc-fac-dif-cuadrados", rol: EJEMPLO, situacion: "(x + 3)(x − 3) da x² − 9.", datos: "x^2 + 9",
    pregunta: "¿Se puede factorizar x² + 9 con números reales?", antes: "Entonces, ¿se puede factorizar x² + 9 de la misma forma?",
    opciones: [o("Sí: x² + 9 = (x + 3)(x + 3).", false, "(x + 3)² da x² + 6x + 9: sobra el término del medio."), o("Sí: x² + 9 = (x + 3)(x − 3).", false, "Multiplícalo: da x² − 9, no x² + 9. Ese es el error E-d."), o("No: con reales no se factoriza.", true, "Exacto. Con más no se cancela nada: la suma de cuadrados no se factoriza con reales.")] },
  "f4-q3": { pieza: "pc26-fac-a04-dif-cuadrados", subtema: "pc-fac-dif-cuadrados", rol: TALLER, situacion: "Los dos términos son cuadrados: 4x² = (2x)² y 25 = 5².", datos: "4x^2 - 25",
    pregunta: "¿Cuál es la forma factorizada de 4x² − 25?", antes: "Tu turno. Primero: ¿de qué es cuadrado cada término? · Forma factorizada" },

  /* ── F5 · trinomio cuadrado perfecto ── */
  "f5-q1": { pieza: "pc26-fac-a05-tcp", subtema: "pc-fac-tcp", rol: "Diseñas un piso cuadrado.", situacion: "Cada lado mide x + 3.", datos: "(x+3)^2",
    pregunta: "¿Cuál es su área, escrita sin paréntesis?", antes: "Un piso cuadrado de lado x+3. ¿Cuánto mide su área? · Escríbela desarrollada (sin paréntesis)" },
  "f5-q2": { pieza: "pc26-fac-a05-tcp", subtema: "pc-fac-tcp", rol: EJEMPLO, situacion: "Quieres saber si x² + 10x + 25 es (x + 5)². Los extremos ya son cuadrados: x² y 5².", pregunta: "¿Qué falta comprobar para que sea (x + 5)²?", antes: "¿Por qué hay que revisar el término del medio?",
    opciones: [o("Que x² y 25 sean cuadrados.", false, "Eso ya está comprobado. No basta: x² + 9x + 25 tiene esos extremos y no es (x + 5)²."), o("Que tenga tres términos.", false, "Muchos trinomios no son cuadrados perfectos, como x² + 7x + 12."), o("Que 10x sea 2 · x · 5.", true, "Eso: las dos franjas iguales. Con extremos cuadrados y ese medio, es (x + 5)².")] },
  "f5-q3": { pieza: "pc26-fac-a05-tcp", subtema: "pc-fac-tcp", rol: TALLER, situacion: "El término del medio es negativo.", datos: "x^2 - 6x + 9",
    pregunta: "¿Cuál es la forma factorizada de x² − 6x + 9?", antes: "Tu turno, con un menos en el medio: · Forma factorizada" },

  /* ── F6 · trinomio x² + bx + c ── */
  "f6-q1": { pieza: "pc26-fac-a06-trinomio-simple", subtema: "pc-fac-trinomio-simple", rol: PISO, situacion: "El piso es x² + 7x + 12. Cambia los dos números de los lados con los botones.",
    largo: "el rol del piso necesita nombrar las tres baldosas", datos: "x^2 + 7x + 12", pregunta: "¿Qué dos números multiplican 12 y suman 7?", antes: "Piso de x²+7x+12. Busca los dos números de los lados." },
  "f6-q2": { pieza: "pc26-fac-a06-trinomio-simple", subtema: "pc-fac-trinomio-simple", rol: EJEMPLO, situacion: "El trinomio es x² − 2x − 15.", pregunta: "¿Qué par multiplica −15 y suma −2?", antes: "¿Cuál par sirve, y por qué?",
    opciones: [o("−3 y 5", false, "Multiplican −15, pero suman +2. El término del medio es −2x."), o("1 y −15", false, "Multiplican −15, pero suman −14."), o("3 y −5", true, "Eso: 3 · (−5) = −15 y 3 + (−5) = −2.")] },
  "f6-q3": { pieza: "pc26-fac-a06-trinomio-simple", subtema: "pc-fac-trinomio-simple", rol: TALLER, situacion: "Busca dos números que multipliquen −12 y sumen +1.", datos: "x^2 + x - 12",
    pregunta: "¿Cuál es la forma factorizada de x² + x − 12?", antes: "Tu turno: dos números que multipliquen −12 y sumen +1. · Forma factorizada" },

  /* ── F7 · método ac ── */
  "f7-q1": { pieza: "pc26-fac-a07-trinomio-ac", subtema: "pc-fac-trinomio-ac", rol: EJEMPLO, situacion: "En 2x² + 7x + 3, a · c = 2 · 3 = 6.", pregunta: "¿Por qué se parte 7x en x + 6x?", antes: "¿Por qué partir 7x en x + 6x y no en 3x + 4x?",
    opciones: [o("Porque 1 · 6 = 6 y 1 + 6 = 7.", true, "Eso: multiplican a · c y suman b. Con 3x + 4x las parejas no comparten paréntesis (3 · 4 = 12)."), o("Porque 1 + 6 = 7; el producto da igual.", false, "3 + 4 también suma 7, y con 3x + 4x no sale el mismo paréntesis: también deben multiplicar a · c = 6."), o("Porque 6 es el número mayor.", false, "No es por tamaño: es porque 1 · 6 = a · c y 1 + 6 = b.")] },
  "f7-q2": { pieza: "pc26-fac-a07-trinomio-ac", subtema: "pc-fac-trinomio-ac", rol: EJEMPLO, situacion: "Ya tienes x(3x + 4) + 2(3x + 4).", datos: "3x^2 + 10x + 8",
    pregunta: "¿Cuál es la forma factorizada de 3x² + 10x + 8?", antes: "Te toca: escribe la forma factorizada." },
  "f7-q3": { pieza: "pc26-fac-a07-trinomio-ac", subtema: "pc-fac-trinomio-ac", rol: TALLER, situacion: "Aquí a · c = 6 · (−2) = −12.", datos: "6x^2 - x - 2",
    pregunta: "¿Cuál es la forma factorizada de 6x² − x − 2?", antes: "Solo, con signos. Pista: a·c = −12; busca dos números que multipliquen −12 y sumen −1. · Forma factorizada" },

  /* ── F8 · cubos ── */
  "f8-q1": { pieza: "pc26-fac-a08-cubos", subtema: "pc-fac-cubos", rol: MONITOR, situacion: "Tu compañero escribió esta igualdad.", datos: "x^3 + 8 = (x+2)^3",
    pregunta: "¿Es correcta la igualdad de tu compañero?", antes: "Muchos escriben x³+8 = (x+2)³. ¿Será? · Pruébalo antes de responder: ¿es cierta esa igualdad?",
    opciones: [o("Sí: con x = 0 da 8 y 8.", false, "Un valor que coincide no demuestra nada. Prueba x = 1: da 9 y 27."), o("No: con x = 1 da 9 y 27.", true, "Eso. Un solo contraejemplo basta para tumbar una identidad.")] },
  "f8-q2": { pieza: "pc26-fac-a08-cubos", subtema: "pc-fac-cubos", rol: EJEMPLO, situacion: "Ya tienes x³ + 8 = (x + 2)(x² − 2x + 4). Factorizas con enteros.", pregunta: "¿Por qué x² − 2x + 4 queda sin factorizar?", antes: "¿Por qué el segundo factor no se sigue factorizando?",
    opciones: [o("Porque tiene tres términos.", false, "x² + 5x + 6 también tiene tres y sí se factoriza. Decide el par de números."), o("Porque su primer coeficiente es 1.", false, "x² + 5x + 6 también empieza con 1 y sí se factoriza. Decide el par de números."), o("Ningún par de enteros da 4 y −2.", true, "Exacto (F6): no hay dos enteros que multipliquen 4 y sumen −2.")] },
  "f8-q3": { pieza: "pc26-fac-a08-cubos", subtema: "pc-fac-cubos", rol: TALLER, situacion: "27 es un cubo: 27 = 3³.", datos: "x^3 - 27",
    pregunta: "¿Cuál es la forma factorizada de x³ − 27?", antes: "Tu turno, con resta. Primero: ¿de qué es cubo 27? · Forma factorizada" },

  /* ── F9 · estrategia ── */
  "f9-q1": { pieza: "pc26-fac-a09-estrategia", subtema: "pc-fac-estrategia", rol: EJEMPLO, situacion: "", pregunta: "¿Tiene 2x² − 8 un factor común distinto de 1?", antes: "¿Tiene factor común?",
    opciones: [o("Sí: el 2.", true, "Bien: siempre se mira primero. Simplifica todo lo que sigue."), o("No: ninguno.", false, "2 divide a 2x² y a 8.")] },
  "f9-q2": { pieza: "pc26-fac-a09-estrategia", subtema: "pc-fac-estrategia", rol: EJEMPLO, situacion: "", pregunta: "¿Qué patrón tiene x² − 4?", antes: "Adentro quedan dos términos. ¿Qué patrón es?",
    opciones: [o("Trinomio cuadrado perfecto", false, "Un trinomio tiene tres términos; aquí hay dos."), o("Diferencia de cuadrados", true, "Eso: dos términos restados, los dos cuadrados (x² y 2²).")] },
  "f9-q3": { pieza: "pc26-fac-a09-estrategia", subtema: "pc-fac-estrategia", rol: EJEMPLO, situacion: "Al factorizar 2x² − 8 llegaste a 2(x + 2)(x − 2).", pregunta: "¿Se puede factorizar más 2(x + 2)(x − 2)?", antes: "¿Algún factor se puede seguir factorizando?",
    opciones: [o("Sí: x + 2 tiene factor común.", false, "x + 2 no tiene factor común ni patrón: es de grado 1."), o("No: ya está completa.", true, "Ahora sí. Quien para en 2(x² − 4) comete el error E-e.")] },
  "f9-q4": { pieza: "pc26-fac-a09-estrategia", subtema: "pc-fac-estrategia", rol: EJEMPLO, situacion: "", pregunta: "¿Tiene x³ − 2x² − 3x un factor común?", antes: "¿Tiene factor común?",
    opciones: [o("No: son términos distintos.", false, "Distintos, pero los tres tienen x."), o("Sí: los tres tienen x.", true, "Eso: la x sale como factor común.")] },
  "f9-q5": { pieza: "pc26-fac-a09-estrategia", subtema: "pc-fac-estrategia", rol: EJEMPLO, situacion: "", pregunta: "¿Qué método sirve para x² − 2x − 3?", antes: "Quedan tres términos con x² sola. ¿Qué método?",
    opciones: [o("Diferencia de cuadrados", false, "Esa es para dos términos restados; aquí hay tres."), o("Trinomio x² + bx + c", true, "Eso (F6): dos números que multiplican −3 y suman −2: 1 y −3.")] },
  "f9-q6": { pieza: "pc26-fac-a09-estrategia", subtema: "pc-fac-estrategia", rol: EJEMPLO, situacion: "", pregunta: "¿Se puede factorizar más x(x + 1)(x − 3)?", antes: "¿Se puede seguir?",
    opciones: [o("No: ya está completa.", true, "Completa: todos los factores son de grado 1."), o("Sí: sacando otra x.", false, "La x ya salió; adentro no queda x común.")] },
  "f9-q7": { pieza: "pc26-fac-a09-estrategia", subtema: "pc-fac-estrategia", rol: TALLER, situacion: "Factoriza por completo con números reales. Si no se puede, escríbela tal como está.", datos: "3x^2 - 27",
    pregunta: "¿Cuál es la forma factorizada completa de 3x² − 27?", antes: "Mezclados, como en un examen. Factoriza por completo; si no se puede, escríbela igual. · Expresión 1" },
  "f9-q8": { pieza: "pc26-fac-a09-estrategia", subtema: "pc-fac-estrategia", rol: TALLER, situacion: "Factoriza por completo con números reales. Si no se puede, escríbela tal como está.", datos: "x^2 + 25",
    pregunta: "¿Cómo queda x² + 25 factorizada por completo?", antes: "(misma consigna) · Expresión 2" },

  /* ── F10 · producto cero ── */
  "f10-q1": { pieza: "pc26-fac-a10-producto-cero", subtema: "pc-fac-producto-cero", rol: TALLER, situacion: "Resuelves esta ecuación. Basta con un valor.", datos: "(x-2)(x-3) = 0",
    pregunta: "¿Qué valor de x cumple la ecuación?", antes: "Si una multiplicación da 0, ¿qué puedes decir de sus factores? · Escribe un valor de x que la cumpla" },
  "f10-q2": { pieza: "pc26-fac-a10-producto-cero", subtema: "pc-fac-producto-cero", rol: "Un truco tentador: igualar cada factor a 6 (x − 2 = 6, así x = 8).", situacion: "Prueba valores de x en la balanza.", datos: "(x-2)(x-3) = 6",
    pregunta: "¿Qué dos valores de x nivelan la balanza?", antes: "Ahora (x−2)(x−3) = 6. Un truco tentador… Pruébalo en la balanza." },
  "f10-q3": { pieza: "pc26-fac-a10-producto-cero", subtema: "pc-fac-producto-cero", rol: EJEMPLO, situacion: "Alguien divide x² = 4x entre x y obtiene x = 4.", pregunta: "¿Qué solución se pierde al dividir entre x?", antes: "¿Por qué no conviene dividir entre x?",
    opciones: [o("La solución x = 4.", false, "x = 4 sí aparece al dividir. La que se pierde es otra."), o("Ninguna: da lo mismo.", false, "Prueba x = 0: 0² = 4 · 0 se cumple, y dividiendo desaparece."), o("La solución x = 0.", true, "Exacto: x puede ser 0, y no se divide entre 0 (error E-h).")] },
  "f10-q4": { pieza: "pc26-fac-a10-producto-cero", subtema: "pc-fac-producto-cero", rol: TALLER, situacion: "Vas a resolver x² − 5x + 6 = 0. Primero, factoriza el lado izquierdo.", datos: "x^2 - 5x + 6",
    pregunta: "¿Cuál es la forma factorizada de x² − 5x + 6?", antes: "Tu turno: resuelve x² − 5x + 6 = 0. Primero, factoriza el lado izquierdo. · Lado izquierdo factorizado" },
  "f10-q5": { pieza: "pc26-fac-a10-producto-cero", subtema: "pc-fac-producto-cero", rol: EJEMPLO, situacion: "Ya tienes (x − 2)(x − 3) = 0. Basta con un valor.",
    pregunta: "¿Qué valor de x cumple x² − 5x + 6 = 0?", antes: "Escribe una de las soluciones" },

  /* ── F11 · fracciones ── */
  "f11-q1": { pieza: "pc26-fac-a11-fracciones", subtema: "pc-fac-fracciones", rol: MONITOR, situacion: "Tu compañero simplificó (x + 2)/x tachando las dos x, y escribió que da 2.", datos: "\\dfrac{x+2}{x} \\;\\longrightarrow\\; 2",
    pregunta: "¿Es correcta la simplificación de tu compañero?", antes: "Arriba hay una x y abajo otra. ¿Se tachan? · Predice: ¿es cierto?",
    opciones: [o("Sí: la x se cancela arriba y abajo.", false, "Es el error más común (E-f). Pruébalo con números abajo."), o("No: arriba la x suma, no multiplica.", true, "Eso. Compruébalo con números abajo.")] },
  "f11-q2": { pieza: "pc26-fac-a11-fracciones", subtema: "pc-fac-fracciones", rol: EJEMPLO, situacion: "Al simplificar (x² − 9)/(x − 3), queda x + 3 con x ≠ 3.", pregunta: "¿Por qué aparece «x ≠ 3»?", antes: "¿Por qué aparece «x ≠ 3»?",
    opciones: [o("Porque x + 3 no puede ser 6.", false, "x + 3 sí puede valer 6. El problema es la división entre 0 de la original."), o("Porque x = 3 anula el denominador.", true, "Exacto: la fracción original no existe en x = 3, y simplificar no lo arregla.")] },
  "f11-q3": { pieza: "pc26-fac-a11-fracciones", subtema: "pc-fac-fracciones", rol: TALLER, situacion: "Factoriza primero el numerador y luego cancela factores. Escribe solo la expresión simplificada.", datos: "\\dfrac{x^2+5x+6}{x+2}",
    pregunta: "¿Cuál es la forma simplificada de esta fracción?", antes: "Tu turno: simplifica. Factoriza primero el numerador. · Simplificada" },
  /* ── T1 · N1 · enteros y recta numérica (tema numeros-reales; sin «antes»: son nuevas) ── */
  "n1-q1": { pieza: "pc-nre-a01-enteros", subtema: "precalculo/enteros", rol: OFICINA, situacion: "La cuenta A cerró el mes con saldo de −8 millones; la cuenta B, con −2 millones.",
    pregunta: "¿Cuál de los dos saldos es mayor?",
    opciones: [o("−8 millones, porque 8 es más que 2.", false, "Es la intuición más común. Pero A debe 8 y B debe 2: ¿quién está mejor? Míralo en la recta."), o("−2 millones, porque esa cuenta debe menos.", true, "Bien pensado. En la recta lo vas a ver: −2 queda a la derecha de −8."), o("Son iguales: las dos cuentas deben.", false, "Las dos deben, pero no lo mismo: A debe 8 y B debe 2. Míralo en la recta.")] },
  "n1-q2": { pieza: "pc-nre-a01-enteros", subtema: "precalculo/enteros", rol: "La recta muestra el saldo de una cuenta.", situacion: "Mueve el saldo a −8 y después a −2.",
    pregunta: "¿Cuál de los dos queda más a la derecha?" },
  "n1-q3": { pieza: "pc-nre-a01-enteros", subtema: "precalculo/enteros", rol: OFICINA, situacion: "Cuatro proyectos cerraron el mes con saldos de 3, −8, 5 y −2 millones. Tócalos de menor a mayor.",
    pregunta: "¿Cuál es el orden de los saldos, de menor a mayor?" },
  "n1-q4": { pieza: "pc-nre-a01-enteros", subtema: "precalculo/enteros", rol: OFICINA, situacion: "Dos cuentas están a 5 millones del saldo cero: una a favor y otra en contra. Márcalas en la recta.",
    pregunta: "¿Qué saldos tienen esas dos cuentas?" },
  /* ── T1 · N2 · operaciones con signos ── */
  "n2-q1": { pieza: "pc-nre-a02-signos", subtema: "precalculo/operaciones-con-signos", rol: OFICINA, situacion: "La oficina tiene un saldo de 5 millones. Le perdonan una deuda de 3 millones: se le resta −3.",
    pregunta: "¿Cuánto vale 5 − (−3), el saldo nuevo?",
    opciones: [o("2 millones, porque restar siempre hace bajar el saldo.", false, "Restar 3 sí baja el saldo. Pero aquí se resta una deuda, −3. Míralo en la recta."), o("8 millones, porque quitar una deuda hace subir el saldo.", true, "Bien pensado. En la recta vas a ver por qué restar −3 es lo mismo que sumar 3."), o("−8 millones, porque menos con menos da negativo.", false, "La oficina no quedó debiendo: le quitaron una deuda. Míralo en la recta.")] },
  "n2-q2": { pieza: "pc-nre-a02-signos", subtema: "precalculo/operaciones-con-signos", rol: OFICINA, situacion: "El saldo está en 3 millones y llega un gasto de 5 millones: se suma −5. Ajústalo en la recta.",
    pregunta: "¿Dónde queda el saldo después de sumar −5?" },
  "n2-q3": { pieza: "pc-nre-a02-signos", subtema: "precalculo/operaciones-con-signos", rol: OFICINA, situacion: "El saldo está en 5 millones. Prueba restarle 3 y después restarle −3.",
    pregunta: "¿Qué cambia entre restar 3 y restar −3?" },
  "n2-q4": { pieza: "pc-nre-a02-signos", subtema: "precalculo/operaciones-con-signos", rol: "Cada fila de la tabla multiplica por −2 un número que baja de uno en uno.", situacion: "3 · (−2) = −6: tres deudas de 2 millones. Mira cómo cambia el resultado.",
    pregunta: "¿Cuánto vale (−1) · (−2)?",
    opciones: [o("−2, porque el resultado lleva el signo menos.", false, "Mira el patrón: cada fila sube 2. Después de 0 no puede volver a bajar."), o("2, porque cada fila el resultado sube 2.", true, "Eso. El patrón no se rompe en el 0: después de 0 viene 2.")] },
  /* ── T1 · N3 · potenciación y radicación ── */
  "n3-q1": { pieza: "pc-nre-a03-potencias", subtema: "precalculo/potencias-y-raices", rol: RUMOR, situacion: "Una persona lo publica y en la ronda 1 se lo envía a 2 personas. Desde ahí, solo quienes lo recibieron en la ronda anterior lo reenvían, cada uno a 2 personas nuevas.", largo: "la regla de reenvío completa evita dos lecturas (prueba en frío)",
    pregunta: "¿Cuántas personas nuevas reciben el rumor en la ronda 3?",
    opciones: [o("6, porque cada ronda suma 2 personas nuevas.", false, "Sumar 2 por ronda da 2 · 3 = 6. Pero cada persona nueva también reenvía: cada ronda se duplica. Míralo ronda por ronda."), o("8, porque cada ronda duplica a la ronda anterior.", true, "Bien pensado. Ahora vas a ver por qué 2³ es 2 · 2 · 2."), o("14, porque se cuentan todos los que ya lo tienen.", false, "Ese es el total acumulado. La pregunta es solo por las personas nuevas de la ronda 3. Míralo ronda por ronda.")] },
  "n3-q2": { pieza: "pc-nre-a03-potencias", subtema: "precalculo/potencias-y-raices", rol: TALLER_N, situacion: "En el taller aparece −3², escrito así: sin paréntesis.", datos: "-3^2",
    pregunta: "¿Cuánto vale −3²?",
    opciones: [o("−9, porque el exponente eleva solo el 3.", true, "Eso. El menos queda por fuera. Míralo paso a paso."), o("9, porque menos por menos da más.", false, "Sería así con paréntesis: (−3)². Sin paréntesis, el exponente no alcanza el menos. Míralo paso a paso.")] },
  "n3-q3": { pieza: "pc-nre-a03-potencias", subtema: "precalculo/potencias-y-raices", rol: TALLER_N, situacion: "El ejercicio siguiente del taller pone el menos dentro del paréntesis, junto con el 3.", datos: "(-3)^2",
    pregunta: "¿Cuánto vale (−3)²?",
    opciones: [o("−9, porque el paréntesis no cambia el resultado.", false, "Aquí el paréntesis mete el menos en la base: (−3) · (−3). Mismo signo, positivo."), o("9, porque la base −3 se multiplica dos veces.", true, "Exacto: el paréntesis hace que la base sea −3. Poner o quitar el paréntesis cambia el resultado.")] },
  "n3-q4": { pieza: "pc-nre-a03-potencias", subtema: "precalculo/potencias-y-raices", rol: TALLER_N, situacion: "Un compañero escribió √(9 + 16) = √9 + √16 = 3 + 4 = 7.", datos: "\\sqrt{9+16}",
    pregunta: "¿Cuánto vale √(9 + 16)?",
    opciones: [o("5, porque 9 + 16 = 25 y 5² = 25.", true, "Eso. Primero lo de adentro de la raíz. Míralo abajo con baldosas."), o("7, porque √9 + √16 = 3 + 4.", false, "Es el error más común: la raíz no se reparte en una suma. 7² = 49, no 25. Míralo abajo con baldosas.")] },
  "n3-q5": { pieza: "pc-nre-a03-potencias", subtema: "precalculo/potencias-y-raices", rol: "Embaldosas un piso cuadrado con baldosas cuadradas iguales (cifras inventadas).", situacion: "Tienes 25 baldosas y se usan todas, sin cortar ninguna. Cambia el lado con los botones.",
    pregunta: "¿Cuántas baldosas tiene cada lado del piso?" },

  /* ── N4 · jerarquía de las operaciones ── */
  "n4-q1": { pieza: "pc-nre-a04-jerarquia", subtema: "precalculo/jerarquia-operaciones", rol: OFICINA, situacion: "El saldo es de 50 millones y se pagan 3 facturas de 12 millones cada una, como muestra la cuenta.", largo: "la cuenta de la pizarra es el dato: sin ella no hay jerarquía que decidir",
    pregunta: "¿Cuántos millones quedan de saldo?",
    opciones: [o("564, porque primero 50 − 3 = 47 y luego 47 · 12.", false, "Así la oficina pagaría 47 facturas de 12, no 3. Las 3 facturas son un solo monto: 3 · 12 = 36. Míralo en el dibujo."), o("14, porque las 3 facturas suman 36 y 50 − 36 = 14.", true, "Eso. Míralo en el dibujo: las 3 facturas salen juntas del saldo.")] },
  "n4-q2": { pieza: "pc-nre-a04-jerarquia", subtema: "precalculo/jerarquia-operaciones", rol: EJEMPLO, situacion: "En este paso, la cuenta está en 50 − 2 · 4².",
    pregunta: "¿Por qué se calcula 4² antes que 2 · 4?",
    opciones: [o("Porque da igual: 2 · 4² y (2 · 4)² valen lo mismo.", false, "No valen lo mismo: 2 · 4² = 2 · 16 = 32, pero (2 · 4)² = 8² = 64. La potencia está en un escalón más alto."), o("Porque siempre se opera de derecha a izquierda.", false, "No: en un mismo escalón se va de izquierda a derecha. Aquí decide que la potencia está en un escalón más alto."), o("Porque las potencias se calculan antes que las multiplicaciones.", true, "Exacto. Y la razón: 4² abrevia 4 · 4, así que es un solo número, 16, que se calcula primero.")] },
  "n4-q3": { pieza: "pc-nre-a04-jerarquia", subtema: "precalculo/jerarquia-operaciones", rol: TALLER_N, situacion: "Dos compañeros resolvieron 12 ÷ 3 · 2: uno obtuvo 8 y el otro, 2.", datos: "12 \\div 3 \\cdot 2",
    pregunta: "¿Cuánto vale 12 ÷ 3 · 2?",
    opciones: [o("8, porque se opera de izquierda a derecha.", true, "Eso. Míralo paso a paso: dividir entre 3 es multiplicar por ⅓."), o("2, porque se multiplica antes de dividir.", false, "Es el error más común: multiplicar y dividir están en el mismo escalón. Míralo paso a paso.")] },
  "n4-q4": { pieza: "pc-nre-a04-jerarquia", subtema: "precalculo/jerarquia-operaciones", rol: EJEMPLO, situacion: "Al ejemplo le falta el último paso. Ya está en 30 − 4 + 3: solo quedan una resta y una suma.",
    pregunta: "¿Cuál es el resultado de 30 − 4 + 3?" },
  "n4-q5": { pieza: "pc-nre-a04-jerarquia", subtema: "precalculo/jerarquia-operaciones", rol: EJEMPLO, situacion: "El ejemplo empieza en 2 · 3² − (7 − 1) ÷ 2. Haz solo el paréntesis y la potencia, y escribe la cuenta que queda.",
    pregunta: "¿Qué cuenta queda después de ese paso?" },
  "n4-q6": { pieza: "pc-nre-a04-jerarquia", subtema: "precalculo/jerarquia-operaciones", rol: EJEMPLO, situacion: "Ahora la cuenta está en 2 · 9 − 6 ÷ 2. Haz la multiplicación y la división, sin hacer todavía la resta.",
    pregunta: "¿Qué cuenta queda después de ese paso?" },
  "n4-q7": { pieza: "pc-nre-a04-jerarquia", subtema: "precalculo/jerarquia-operaciones", rol: TALLER_N, situacion: "Esta cuenta ya no tiene ejemplo: la resuelves tú de principio a fin y escribes solo el número.", datos: "40 - 3 \\cdot (2 + 2)^2 \\div 6",
    pregunta: "¿Cuánto vale la cuenta?" },
  /* ── N5 · divisibilidad y números primos ── */
  "n5-q1": { pieza: "pc-nre-a05-divisibilidad", subtema: "precalculo/divisibilidad", rol: "Organizas una reunión de la oficina de cooperación (cifras inventadas).", situacion: "Hay 12 delegados y todas las mesas tienen el mismo número de puestos. Se vale una sola mesa con los 12, o 12 mesas de 1.", largo: "la aclaración de 1 mesa y de 12 mesas de 1 evita la duda de si cuentan (prueba en frío, 2.ª ronda)",
    pregunta: "¿Con qué cantidades de mesas se sientan todos sin que sobre nadie?" },
  "n5-q2": { pieza: "pc-nre-a05-divisibilidad", subtema: "precalculo/divisibilidad", rol: "Organizas la reunión de la oficina de cooperación.", situacion: "Los 12 delegados quedaron en 3 mesas iguales, sin que sobre nadie: 12 = 3 · 4. «a divide a b» quiere decir que b se reparte en a mesas iguales sin que sobre nadie.", largo: "la definición va en el enunciado: «12 divide a 3» suena a «12 entre 3» (prueba en frío, 4.ª ronda)",
    pregunta: "¿Qué frase es correcta?",
    opciones: [o("12 divide a 3.", false, "Al revés. El que divide es el que cabe exacto: el 3 cabe en 12 cuatro veces; el 12 no cabe en 3."), o("3 divide a 4.", false, "4 en 3 mesas iguales no se puede: sobra 1. Aquí lo que se reparte son los 12 delegados, y caben en 3 mesas: 3 divide a 12."), o("3 divide a 12.", true, "Eso. Y es lo mismo que decir «12 es divisible por 3»: las dos frases dicen 12 = 3 · 4.")] },
  "n5-q3": { pieza: "pc-nre-a05-divisibilidad", subtema: "precalculo/divisibilidad", rol: TALLER_N, situacion: "Un primo tiene exactamente dos divisores distintos: el 1 y él mismo. Toca cada número; puede haber varios primos.",
    pregunta: "¿Cuáles de estos números son primos?" },
  "n5-q4": { pieza: "pc-nre-a05-divisibilidad", subtema: "precalculo/divisibilidad", rol: TALLER_N, situacion: "Un compañero escribió en el taller: «51 es primo, porque no es par ni termina en 5».",
    pregunta: "¿Tiene razón tu compañero?",
    opciones: [o("Sí: no lo divide el 2 ni el 5, así que es primo.", false, "No basta: faltan otros divisores, como el 3. Pruébalo con las mesas."), o("No: 51 = 7 · 7 + 2, así que lo divide el 7.", false, "Si sobran 2, el 7 no cabe exacto: 7 no divide a 51. Pero otro número sí. Pruébalo con las mesas."), o("No: 51 = 3 · 17, así que el 3 es otro divisor.", true, "Eso. Compruébalo: prueba sentar los 51 delegados en 3 mesas.")] },
  "n5-q5": { pieza: "pc-nre-a05-divisibilidad", subtema: "precalculo/divisibilidad", rol: TALLER_N, situacion: "«÷ 2», «÷ 5» y «÷ 10» reparten en grupos de 2, de 5 y de 10. Cada número se dibuja como decenas (columnas de 10) y unidades.", largo: "define los tres botones de reparto (prueba en frío, 2.ª ronda)",
    pregunta: "¿Qué decide si sobra algo: las decenas o las unidades?" },
  "n5-q6": { pieza: "pc-nre-a05-divisibilidad", subtema: "precalculo/divisibilidad", rol: TALLER_N, situacion: "Repartes 74 en grupos de 3. Cada decena deja 1 suelto (amarillo), porque 10 = 9 + 1. Las unidades también quedan sueltas.",
    pregunta: "¿Cuántos amarillos hay en total, antes de agruparlos de 3 en 3?" },
  "n5-q7": { pieza: "pc-nre-a05-divisibilidad", subtema: "precalculo/divisibilidad", rol: TALLER_N, situacion: "Quieres saber si 87 es primo. Usa los criterios del 2, del 3 y del 5 para probar divisores.", datos: "87",
    pregunta: "¿Cuál es el menor divisor de 87 mayor que 1?" },
  /* ── N6 · descomposición en factores primos ── */
  "n6-q1": { pieza: "pc-nre-a06-factores-primos", subtema: "precalculo/factores-primos", rol: MONITOR, situacion: "Le pidieron descomponer 60 en factores primos y escribió 60 = 4 · 15.",
    pregunta: "¿Terminó la descomposición?",
    opciones: [o("Sí: 4 · 15 da 60, así que ya terminó.", false, "4 · 15 sí da 60, pero «factores primos» pide que cada factor sea primo, y ni el 4 ni el 15 lo son."), o("No: el 4 y el 15 todavía se pueden partir.", true, "Eso: 4 = 2 · 2 y 15 = 3 · 5. Mira cómo se abre el árbol."), o("No: tenía que empezar con 6 · 10.", false, "Se puede empezar con cualquier par que dé 60. Lo que falta es que el 4 y el 15 no son primos.")] },
  "n6-q2": { pieza: "pc-nre-a06-factores-primos", subtema: "precalculo/factores-primos", rol: EJEMPLO, situacion: "El árbol de 60 quedó con las hojas 2, 3, 2 y 5. Un compañero propone partir también el 5, como 5 = 1 · 5.", largo: "la pregunta anterior se regalaba con el color y la pantalla 1; ahora pide el porqué de detenerse (prueba en frío, 2.ª ronda)",
    pregunta: "¿Sirve partir el 5 así?",
    opciones: [o("Sí: 1 · 5 también da 5.", false, "Da 5, pero no aporta nada: el 1 no es primo y el 5 sigue igual. Por eso un primo es una hoja."), o("No: el 1 no es primo y no aporta nada.", true, "Eso. Un primo solo se escribe como 1 · él mismo: partirlo no da nada nuevo, así que el árbol para ahí."), o("Sí: así el árbol queda más completo.", false, "Un árbol con 1 no es más completo: el 1 no es primo y no se escribe en la descomposición.")] },
  "n6-q3": { pieza: "pc-nre-a06-factores-primos", subtema: "precalculo/factores-primos", rol: TALLER_N, situacion: "El árbol de 60 se puede empezar con 2 · 30, 3 · 20, 4 · 15, 5 · 12 o 6 · 10. Antes de probar, predice.", largo: "nombra los cinco pares para que la predicción tenga datos (prueba en frío, 2.ª ronda)",
    pregunta: "¿Cambian las hojas finales según el par?",
    opciones: [o("Sí: cada par da hojas distintas.", false, "Pruébalo con los botones: mira las hojas de cada camino."), o("No: siempre salen las mismas hojas.", true, "Compruébalo con los botones: mira las hojas de cada camino."), o("Depende: cambian si el par tiene un primo.", false, "Pruébalo con los botones: 2 · 30 y 4 · 15 tienen pares distintos; mira sus hojas.")] },
  "n6-q4": { pieza: "pc-nre-a06-factores-primos", subtema: "precalculo/factores-primos", rol: EJEMPLO, situacion: "El ejemplo empezó con 90 = 9 · 10; este paso lo haces tú. Parte el 9 y el 10 hasta que solo queden primos, en cualquier orden y sin potencias.", largo: "aclara quién hace el paso y que aún no van potencias (prueba en frío, 1.ª ronda)",
    pregunta: "¿Qué producto de primos da 90?" },
  "n6-q5": { pieza: "pc-nre-a06-factores-primos", subtema: "precalculo/factores-primos", rol: EJEMPLO, situacion: "El ejemplo empezó con 72 = 8 · 9; los dos pasos que faltan los haces tú. Primero, parte el 8 y el 9 hasta que solo queden primos, sin potencias.", largo: "aclara quién hace los pasos y que las potencias van después (prueba en frío, 1.ª ronda)",
    pregunta: "¿Qué producto de primos da 72?" },
  "n6-q6": { pieza: "pc-nre-a06-factores-primos", subtema: "precalculo/factores-primos", rol: EJEMPLO, situacion: "Quedó 72 = 2 · 2 · 2 · 3 · 3. Un factor que se repite se escribe como potencia: 5 · 5 · 5 = 5³. Las teclas a², a³ y aⁿ elevan el número escrito antes.", largo: "explica la tecla del exponente (prueba en frío, 2.ª ronda)",
    pregunta: "¿Cómo queda 72 escrito con potencias?" },
  "n6-q7": { pieza: "pc-nre-a06-factores-primos", subtema: "precalculo/factores-primos", rol: TALLER_N, situacion: "Ya sin ejemplo: descompón el número en factores primos y junta en potencias los que se repiten.", datos: "150",
    pregunta: "¿Cuál es la descomposición de 150 en factores primos?" },
  "n7-q1": { pieza: "pc-nre-a07-mcd-mcm", subtema: "precalculo/mcd-mcm", rol: CUMBRE, situacion: "Un panel de 18 cm por 24 cm se cubre con cuadrados iguales, sin cortarlos ni dejar espacio. Antes de probar, predice.",
    pregunta: "¿Cuánto mide el lado del cuadrado más grande posible?",
    opciones: [o("3 cm", false, "3 sí sirve: cabe justo en 18 y en 24. Pero hay uno más grande; búscalo con el control."), o("6 cm", true, "Compruébalo con el control: 6 cabe justo en 18 y en 24."), o("8 cm", false, "Prueba con 8: 24 ÷ 8 = 3 justo, pero 18 ÷ 8 deja 2 cm.")] },
  "n7-q2": { pieza: "pc-nre-a07-mcd-mcm", subtema: "precalculo/mcd-mcm", rol: CUMBRE, situacion: "El comité A se reúne cada 4 meses y el comité B, cada 6. Hoy se reunieron los dos.",
    pregunta: "¿En cuántos meses vuelven a coincidir por primera vez?",
    opciones: [o("En 10 meses", false, "En el mes 10 no se reúne ninguno: 10 no es múltiplo de 4 ni de 6. Pasa los meses y mira."), o("En 12 meses", true, "Compruébalo: pasa los meses y mira dónde caen juntos."), o("En 24 meses", false, "En el mes 24 sí coinciden, pero antes ya coincidieron. Pasa los meses y mira.")] },
  "n7-q3": { pieza: "pc-nre-a07-mcd-mcm", subtema: "precalculo/mcd-mcm", rol: CUMBRE, situacion: "Dos cintas, de 40 cm y 56 cm, se cortan en trozos todos del mismo largo, lo más largos posible, sin sobrantes.",
    pregunta: "¿Qué se calcula para hallar el largo de cada trozo?",
    opciones: [o("El m. c. m. de 40 y 56", false, "El m. c. m. no baja de 56: un trozo así no sale de la cinta de 40. Partir en partes iguales, lo más grandes posible, es M. C. D."), o("El M. C. D. de 40 y 56", true, "Eso: el largo debe dividir a 40 y a 56, y ser el mayor. M. C. D.⁠(40, 56) = 8 cm."), o("La resta 56 − 40", false, "56 − 40 = 16, y 16 no divide a 40: sobra cinta. El largo debe dividir a los dos: M. C. D.")] },
  "n7-q4": { pieza: "pc-nre-a07-mcd-mcm", subtema: "precalculo/mcd-mcm", rol: CUMBRE, situacion: "Hacia la sede sale un bus cada 12 minutos y otro cada 18 minutos. Acaban de salir juntos.",
    pregunta: "¿Qué se calcula para saber cuándo vuelven a salir juntos?",
    opciones: [o("La resta 18 − 12", false, "En el minuto 6 no sale ningún bus. Salen juntos en un múltiplo de 12 y de 18: el menor es el m. c. m."), o("El M. C. D. de 12 y 18", false, "El M. C. D. es 6: en el minuto 6 no sale ningún bus. Dos ciclos que coinciden piden m. c. m."), o("El m. c. m. de 12 y 18", true, "Eso: el primer minuto que es múltiplo de 12 y de 18. m. c. m.⁠(12, 18) = 36 minutos.")] },
  "n7-q5": { pieza: "pc-nre-a07-mcd-mcm", subtema: "precalculo/mcd-mcm", rol: EJEMPLO, situacion: "Con 18 = 2 · 3² y 24 = 2³ · 3, el ejemplo escribió M. C. D. = 2¹ · 3¹ = 6.",
    pregunta: "¿Por qué el 2 lleva exponente 1, si 24 tiene 2³?",
    opciones: [o("Porque 18 tiene un solo 2, y 2³ = 8 no divide a 18.", true, "Eso. Un divisor de 18 no puede tener más doses que 18. Por eso va el menor exponente."), o("Porque el M. C. D. lleva cada primo una sola vez, sin exponente.", false, "No siempre: M. C. D.⁠(8, 24) = 8 = 2³. Va el menor exponente, y aquí es 1 porque 18 tiene un solo 2."), o("Porque se restan los exponentes: 24 tiene 2³ y 18 tiene 2¹.", false, "Restar daría 3 − 1 = 2, y 2² = 4 no divide a 18. Va el menor exponente: 18 tiene un solo 2.")] },
  "n7-q6": { pieza: "pc-nre-a07-mcd-mcm", subtema: "precalculo/mcd-mcm", rol: EJEMPLO, situacion: "Ya está 20 = 2² · 5 y 30 = 2 · 3 · 5. Este paso es tuyo: primos comunes, cada uno con su menor exponente.",
    pregunta: "¿Cuál es el M. C. D. de 20 y 30?" },
  "n7-q7": { pieza: "pc-nre-a07-mcd-mcm", subtema: "precalculo/mcd-mcm", rol: TALLER_N, situacion: "Ya sin ejemplo: descompón los dos números en factores primos y toma los primos comunes, cada uno con su menor exponente.", datos: "\\htmlClass{t-lin}{28} \\quad \\text{y} \\quad \\htmlClass{t-cte}{42}",
    pregunta: "¿Cuál es el M. C. D. de 28 y 42?" },
  "n7-q8": { pieza: "pc-nre-a07-mcd-mcm", subtema: "precalculo/mcd-mcm", rol: TALLER_N, situacion: "Con los mismos 28 y 42: ahora todos los primos que aparecen, cada uno con su mayor exponente.",
    pregunta: "¿Cuál es el m. c. m. de 28 y 42?" },
/* ── N8 · números racionales ── (números distintos de los del Hacer h07 de Gen: 1/4–1/3, 3/4–2/3, 3/6, 0,333…, 5/8–3/5, 1/2 = 4/8, 2/3 = 8/12) */
  "n8-q1": { pieza: "pc-nre-a08-racionales", subtema: "precalculo/racionales", rol: CUMBRE, situacion: "En el almuerzo hay dos tortas iguales. La de la mesa A se parte en partes iguales entre 5 delegados; la de la mesa B, entre 8. Antes de probar con el control, predice.", largo: "las dos mesas y «partes iguales» son los datos de la predicción",
    pregunta: "¿En qué mesa le toca más torta a cada delegado?",
    opciones: [o("En la B: 8 es mayor que 5", false, "8 es mayor, pero parte la torta en pedazos más pequeños. Compruébalo con el control."), o("En la A, la de 5 delegados", true, "Compruébalo con el control: mira el tamaño de 1/5 y de 1/8."), o("Igual: las tortas son iguales", false, "Las tortas sí, los pedazos no: una se parte en 5 y otra en 8. Míralo con el control.")] },
  "n8-q2": { pieza: "pc-nre-a08-racionales", subtema: "precalculo/racionales", rol: "Exploras fracciones con el simulador.", situacion: "Cada casilla de la lista se marca sola y queda marcada; para cada una sirve cualquier fracción que encaje. Prueba con los botones; no se escribe nada.", largo: "aclara que las casillas no se desmarcan y que sirve cualquier fracción (prueba en frío, 4 rondas)",
    pregunta: "¿Logras marcar las tres casillas?" },
  "n8-q3": { pieza: "pc-nre-a08-racionales", subtema: "precalculo/racionales", rol: MONITOR_N, situacion: "Tu compañero escribió que 0,555… (el 5 sin fin) no es racional: nunca termina. Antes de ver la cuenta, predice.",
    pregunta: "¿0,555… es un número racional?",
    opciones: [o("No: un decimal sin fin no es fracción", false, "Mira la división 5 ÷ 9: el decimal sin fin sale de una fracción."), o("Solo si se redondea a 0,56", false, "Redondear cambia el número: 0,56 = 56/100 es otro. Mira la división 5 ÷ 9."), o("Sí: es igual a una fracción de enteros", true, "Eso. Míralo: divide 5 entre 9, cifra por cifra.")] },
  "n8-q4": { pieza: "pc-nre-a08-racionales", subtema: "precalculo/racionales", rol: "Sigues con la división de arriba.", situacion: "Al dividir cualquier número entre 9 cifra por cifra, en cada paso anotas lo que sobra, como con 5 ÷ 9.",
    pregunta: "¿Por qué toda división entre 9 termina o se repite?",
    opciones: [o("Porque lo que sobra solo puede ser de 0 a 8: si no es 0, se repite.", true, "Eso. Lo que sobra se llama residuo: con 9 posibles, a lo sumo en 9 pasos uno vuelve y desde ahí todo se repite. Pasa con cualquier denominador."), o("Porque 9 es impar, y al dividir entre un impar las cifras se repiten.", false, "No depende de ser impar: 1 ÷ 5 = 0,2 termina y 1 ÷ 6 = 0,1666… se repite. Depende de los residuos."), o("Porque al dividir entre 9 siempre sobra 1, y ese 1 se repite.", false, "No siempre sobra 1: en 5 ÷ 9 sobra 5. Lo que importa es que lo que sobra solo puede ser de 0 a 8.")] },
  "n8-q5": { pieza: "pc-nre-a08-racionales", subtema: "precalculo/racionales", rol: CUMBRE, situacion: "La barra muestra los 2/5 del fondo que van a viajes. Partirás cada quinto en 3 partes iguales. Antes de probar, predice.",
    pregunta: "¿Qué fracción de la barra queda pintada?",
    opciones: [o("2/15 de la barra", false, "Hay 15 partes, sí, pero las pintadas ya no son 2: cada quinto pintado dio 3. Pruébalo."), o("6/5 de la barra", false, "6/5 es más que la barra entera, y lo pintado no creció. Pruébalo con el control."), o("6/15 de la barra", true, "Compruébalo con el control: cuenta las partes pintadas y las totales.")] },
  "n8-q6": { pieza: "pc-nre-a08-racionales", subtema: "precalculo/racionales", rol: EJEMPLO, situacion: "Para simplificar 18/24, se dividió arriba y abajo entre 6, el M. C. D. de 18 y 24. También servía el 2.",
    pregunta: "¿Por qué conviene el M. C. D. en lugar del 2?",
    opciones: [o("Entre 2 cambia el valor: 9/12 ya no es igual a 18/24.", false, "Entre 2 no cambia el valor: 9/12 = 18/24. El problema es que 9/12 aún se simplifica (entre 3)."), o("Entre 2 queda 9/12, que aún se simplifica: falta otro paso.", true, "Eso. El M. C. D. es el mayor divisor común: tras dividir entre él, no queda nada común y se llega de una vez."), o("Entre 2 no se puede: el 2 no divide a 18 ni a 24.", false, "Sí se puede: 18 y 24 son pares, y 9/12 = 18/24. Pero 9/12 aún se simplifica; con el M. C. D. se llega de una vez.")] },
  "n8-q7": { pieza: "pc-nre-a08-racionales", subtema: "precalculo/racionales", rol: EJEMPLO, situacion: "Ya se sabe que M. C. D.⁠(20, 30) = 10. Este paso es tuyo: divide el 20 y el 30 entre 10. Escribe la fracción con la raya, así: 5/7.", largo: "dice quién hace el paso y cómo se escribe una fracción en el campo",
    pregunta: "¿Cuánto es 20/30 simplificada?" },
  "n8-q8": { pieza: "pc-nre-a08-racionales", subtema: "precalculo/racionales", rol: TALLER_N, situacion: "Ya sin ejemplo: simplifica la fracción hasta que sea irreducible. Escríbela con la raya, así: 5/7.", datos: "\\frac{\\htmlClass{t-lin}{16}}{\\htmlClass{t-cte}{40}}",
    pregunta: "¿Cuánto es 16/40 simplificada?" },
  "n8-q9": { pieza: "pc-nre-a08-racionales", subtema: "precalculo/racionales", rol: "", situacion: "16/40 simplificada es 2/5. Antes de dividir 2 entre 5, predice.",
    pregunta: "¿Cómo es el decimal de 2/5?",
    opciones: [o("Se repite: 0,4444…", false, "Divide 2 entre 5: 20 ÷ 5 = 4 y sobra 0. Con residuo 0, la división termina."), o("Termina: 0,4", true, "Eso: 2 ÷ 5 = 0,4. Cuando el denominador simplificado solo tiene los primos 2 y 5, el decimal termina."), o("Termina: 2,5", false, "2,5 es 5 ÷ 2, la división al revés. 2/5 es 2 ÷ 5 = 0,4.")] },
  /* ── N9 · suma y resta de fracciones ── (números distintos de los del Hacer h08 de Gen: ½ + ⅓, ¾ − 1/6) */
  "n9-q1": { pieza: "pc-nre-a09-suma-fracciones", subtema: "precalculo/suma-fracciones", rol: OFICINA, situacion: "1/3 del fondo va a salud y 1/4 a educación. Un compañero sumó 1/3 + 1/4 = 2/7. Antes de ver las barras, predice.", largo: "la predicción necesita las dos partes y la suma del compañero",
    pregunta: "¿Puede ser 2/7 lo que reciben las dos juntas?",
    opciones: [o("Sí: 1 + 1 = 2 arriba y 3 + 4 = 7 abajo", false, "Así se suman arriba y abajo por separado. Mira las barras: 2/7 es menos que 1/3 sola."), o("No: 2/7 es menos que lo de salud sola", true, "Compruébalo en las barras: 2/7 queda más corta que 1/3."), o("Sí, si el fondo se parte en 7 partes iguales", false, "Con 7 partes, ni 1/3 ni 1/4 caen justo en una raya. Mira las barras: 2/7 es menos que 1/3 sola.")] },
  "n9-q2": { pieza: "pc-nre-a09-suma-fracciones", subtema: "precalculo/suma-fracciones", rol: "Exploras con el simulador.", situacion: "Con los botones partes la regla en partes iguales. Busca el menor número de partes en que 1/3 y 1/4 terminan justo en una raya.",
    pregunta: "¿Cuál es ese menor número de partes?" },
  "n9-q3": { pieza: "pc-nre-a09-suma-fracciones", subtema: "precalculo/suma-fracciones", rol: "Sigues con las barras de arriba.", situacion: "Ya en doceavos: 4/12 + 3/12 = 7/12. Los numeradores se sumaron (4 + 3); el denominador 12, no.",
    pregunta: "¿Por qué el 12 se queda igual en la suma?",
    opciones: [o("Porque dice el tamaño de cada parte, y juntar no lo cambia.", true, "Eso. 4 doceavos y 3 doceavos son 7 doceavos, como 4 sillas y 3 sillas son 7 sillas: la parte sigue siendo un doceavo."), o("Porque el 12 es el m. c. m., y el m. c. m. no se toca.", false, "Con 24 de denominador común, el 24 también se quedaría: 8/24 + 6/24 = 14/24. Se queda porque dice el tamaño de la parte."), o("Porque 12 + 12 = 24 daría un resultado demasiado grande.", false, "Al revés: 7/24 sería más pequeño, la mitad de 7/12. El 12 se queda porque dice el tamaño de la parte.")] },
  "n9-q4": { pieza: "pc-nre-a09-suma-fracciones", subtema: "precalculo/suma-fracciones", rol: EJEMPLO, situacion: "Para pasar 5/6 a doceavos, el ejemplo multiplicó el 6 por 2, y también el 5 por 2.",
    pregunta: "¿Por qué se multiplica también el 5?",
    opciones: [o("Para que la fracción valga lo mismo que antes.", true, "Eso. Arriba y abajo por el mismo número: cada sexto partido en 2, y lo pintado no cambia."), o("Porque lo de arriba se multiplica por el denominador común, 12.", false, "Por 12 arriba y por 2 abajo cambia la fracción: 60/12 = 5. Arriba y abajo van por el mismo 2."), o("Para que el numerador quede par y luego se simplifique.", false, "No se busca que quede par. Arriba y abajo por 2 para que la fracción valga lo mismo: 10/12 = 5/6.")] },
  "n9-q5": { pieza: "pc-nre-a09-suma-fracciones", subtema: "precalculo/suma-fracciones", rol: EJEMPLO, situacion: "Ya está 7/10 − 1/4 = 14/20 − 5/20. Este paso es tuyo: resta. Escribe la fracción con la raya, así: 5/7.", largo: "dice quién hace el paso y cómo se escribe una fracción en el campo",
    pregunta: "¿Cuánto es 14/20 − 5/20?" },
  "n9-q6": { pieza: "pc-nre-a09-suma-fracciones", subtema: "precalculo/suma-fracciones", rol: EJEMPLO, situacion: "Para sumar 2/9 + 5/6 hace falta un denominador común. Este paso es tuyo: el menor múltiplo de 9 y de 6.",
    pregunta: "¿Cuál es el m. c. m. de 9 y 6?" },
  "n9-q7": { pieza: "pc-nre-a09-suma-fracciones", subtema: "precalculo/suma-fracciones", rol: EJEMPLO, situacion: "Ya está 2/9 + 5/6 = 4/18 + 15/18. Este paso también es tuyo: suma. Déjala como fracción, con la raya, así: 5/7.", largo: "dice quién hace el paso y cómo se escribe una fracción en el campo",
    pregunta: "¿Cuánto es 4/18 + 15/18?" },
  "n9-q8": { pieza: "pc-nre-a09-suma-fracciones", subtema: "precalculo/suma-fracciones", rol: TALLER_N, situacion: "Ya sin ejemplo: resta con el m. c. m. de los denominadores y simplifica si se puede. Escribe la fracción con la raya, así: 5/7.", largo: "dice cómo se escribe una fracción en el campo", datos: "\\frac{\\htmlClass{t-lin}{5}}{\\htmlClass{t-cte}{6}} - \\frac{\\htmlClass{t-lin}{3}}{\\htmlClass{t-cte}{8}}",
    pregunta: "¿Cuánto es 5/6 − 3/8?" },
  "n9-q9": { pieza: "pc-nre-a09-suma-fracciones", subtema: "precalculo/suma-fracciones", rol: MONITOR_N, situacion: "En 5/6 − 3/8, Ana usó 24, el m. c. m., y le dio 11/24. Luis usó 48 y le dio 22/48.",
    pregunta: "¿Los dos resultados valen lo mismo?",
    opciones: [o("No: con 48 el valor cambia y Luis se equivocó.", false, "Con 48 el valor no cambia: 22/48, dividida entre 2, da 11/24. A Luis solo le falta simplificar."), o("Sí: valen lo mismo; a Luis le falta simplificar.", true, "Eso: 22/48 = 11/24 (entre 2). Sirve cualquier denominador común; con el m. c. m. se llega sin simplificar."), o("No: 22/48 vale el doble, porque 48 es 2 · 24.", false, "Arriba también se duplicó: 22 = 2 · 11. Arriba y abajo por 2, el valor no cambia: 22/48 = 11/24.")] },
  /* ── N10 · multiplicación y división de fracciones ── (números distintos de los del Hacer h08 de Gen: ⅔ · ¾, ¾ ÷ 1/8, 2 ÷ 2/5) */
  "n10-q1": { pieza: "pc-nre-a10-producto-fracciones", subtema: "precalculo/producto-fracciones", rol: OFICINA, situacion: "Educación recibe 4/5 del fondo y gasta 2/3 de eso en becas. Antes de ver el dibujo, predice.",
    pregunta: "¿Lo de becas es más o menos que 4/5 del fondo?",
    opciones: [o("Más: al multiplicar, el resultado crece", false, "Multiplicar por un número menor que 1 achica. Mira el dibujo: las becas son solo un pedazo de lo de educación."), o("Igual: el 2/3 se queda dentro de educación", false, "Se queda dentro, pero no lo llena: 2/3 de algo es menos que todo ese algo. Mira el dibujo."), o("Menos: es solo una parte de lo de educación", true, "Eso. Las becas son 2/3 de lo de educación: un pedazo de un pedazo del fondo.")] },
  "n10-q2": { pieza: "pc-nre-a10-producto-fracciones", subtema: "precalculo/producto-fracciones", rol: "Exploras con el simulador.", situacion: "Con los botones eliges qué parte de lo de educación va a becas. Pon 2/3 y mira los cuadritos de todo el fondo. Escribe la fracción con la raya, así: 5/7.", largo: "dice qué poner en el simulador y cómo se escribe una fracción en el campo",
    pregunta: "¿Qué fracción de todo el fondo va a becas?" },
  "n10-q3": { pieza: "pc-nre-a10-producto-fracciones", subtema: "precalculo/producto-fracciones", rol: "Sigues con el dibujo de arriba.", situacion: "Para hallar 2/3 de 4/5 se multiplicó arriba por arriba y abajo por abajo: 8/15. Nadie pasó las fracciones a un mismo denominador.",
    pregunta: "¿Por qué aquí sobra el denominador común?",
    opciones: [o("Porque no se juntan partes: se toma una parte de otra.", true, "Eso. El denominador común sirve para juntar partes en una suma. Aquí el dibujo parte el fondo en 3 · 5 = 15 cuadritos."), o("Porque 3 y 5 son primos y ya están simplificados.", false, "Con 2/4 de 4/6 tampoco hace falta. Al multiplicar no se juntan partes: se toma una parte de otra."), o("Porque el denominador común solo se usa con enteros.", false, "Con enteros no hay denominadores. El común sirve para sumar o restar fracciones; al multiplicar se toma una parte de otra.")] },
  "n10-q4": { pieza: "pc-nre-a10-producto-fracciones", subtema: "precalculo/producto-fracciones", rol: TALLER_N, situacion: "Ya sin dibujo: multiplica arriba por arriba y abajo por abajo, y simplifica. Escribe la fracción con la raya, así: 5/7.", largo: "dice cómo se escribe una fracción en el campo", datos: "\\frac{\\htmlClass{t-lin}{3}}{\\htmlClass{t-cte}{4}} \\cdot \\frac{\\htmlClass{t-lin}{2}}{\\htmlClass{t-cte}{7}}",
    pregunta: "¿Cuánto es 3/4 · 2/7?" },
  "n10-q5": { pieza: "pc-nre-a10-producto-fracciones", subtema: "precalculo/producto-fracciones", rol: OFICINA, situacion: "Quedan 3/5 del fondo. Cada viaje a terreno cuesta 1/10 del fondo. Antes de ver la barra, predice.",
    pregunta: "¿Cuántos viajes alcanzan con lo que queda?",
    opciones: [o("3/50 de un viaje", false, "3/50 es 3/5 · 1/10: eso es multiplicar. Aquí se cuenta cuántas veces cabe 1/10 en 3/5."), o("6 viajes completos", true, "Eso. 3/5 son 6/10: caben 6 viajes de 1/10."), o("1/6 de un viaje", false, "Al revés: 1/6 sale de invertir la primera. Cuenta cuántas veces cabe 1/10 en 3/5.")] },
  "n10-q6": { pieza: "pc-nre-a10-producto-fracciones", subtema: "precalculo/producto-fracciones", rol: EJEMPLO, situacion: "Para hallar 5/6 ÷ 2/9, el ejemplo cambió «÷ 2/9» por «· 9/2». En 1 entero caben 9/2 porciones de 2/9.",
    pregunta: "¿Por qué se puede cambiar ÷ 2/9 por · 9/2?",
    opciones: [o("Porque en la división siempre se invierten las dos fracciones.", false, "Solo se invierte la que divide. Si inviertes también 5/6, cuentas otra cosa: cuántas veces cabe 6/5 en 9/2."), o("Porque en 5/6 caben 5/6 de las 9/2 porciones que caben en 1.", true, "Eso. Si en 1 caben 9/2 porciones, en 5/6 caben 5/6 de esas: 5/6 · 9/2."), o("Porque así el 9 y el 6 se simplifican más fácil al final.", false, "Simplificar es un efecto, no el porqué. Se cambia porque en 1 caben 9/2 porciones de 2/9.")] },
  "n10-q7": { pieza: "pc-nre-a10-producto-fracciones", subtema: "precalculo/producto-fracciones", rol: EJEMPLO, situacion: "Ya está 4/5 ÷ 2/3 = 4/5 · 3/2. Este paso es tuyo: multiplica y simplifica. Escribe la fracción con la raya, así: 5/7.", largo: "dice quién hace el paso y cómo se escribe una fracción en el campo",
    pregunta: "¿Cuánto es 4/5 · 3/2, simplificada?" },
  "n10-q8": { pieza: "pc-nre-a10-producto-fracciones", subtema: "precalculo/producto-fracciones", rol: TALLER_N, situacion: "Ya sin ejemplo: divide multiplicando por el recíproco de la segunda, y simplifica. Escribe la fracción con la raya, así: 5/7.", largo: "dice cómo se escribe una fracción en el campo", datos: "\\frac{\\htmlClass{t-lin}{7}}{\\htmlClass{t-cte}{8}} \\div \\frac{\\htmlClass{t-lin}{3}}{\\htmlClass{t-cte}{4}}",
    pregunta: "¿Cuánto es 7/8 ÷ 3/4?" },
  "n10-q9": { pieza: "pc-nre-a10-producto-fracciones", subtema: "precalculo/producto-fracciones", rol: MONITOR_N, situacion: "Teo escribió: 2/5 ÷ 3/10 = 5/2 · 3/10 = 15/20 = 3/4.",
    pregunta: "¿Qué hizo mal Teo?",
    opciones: [o("Invirtió la primera; se invierte la segunda: 4/3.", true, "Eso. Se invierte la que divide: 2/5 · 10/3 = 20/15 = 4/3. Y caben más de una vez: 3/10 es menos que 2/5."), o("Le faltó pasar todo a un denominador común.", false, "No hace falta denominador común para dividir. El error es otro: invirtió 2/5, y se invierte la que divide."), o("Nada: 3/4 está bien simplificada al final.", false, "Simplificó bien, pero desde un paso errado: invirtió 2/5. Se invierte la que divide: 2/5 · 10/3 = 4/3.")] },
};

export const palabras = (s) => (s || "").replace(/[−+·=()]/g, " ").split(/\s+/).filter((w) => /[\p{L}\d]/u.test(w)).length;
