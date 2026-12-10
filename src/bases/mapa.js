/*
 * ═══════════ EL MAPA DE BASES (Erwin, Célula A, 9-dic-2026) ═══════════
 *
 * Pedido de Mateo para el piloto de matemáticas: los prerrequisitos guardados
 * EN DATOS, no en texto, para que la plataforma los lea. Cada concepto es un
 * nodo con sus bases enlazadas por id; una base puede ser de otro tema o de
 * otra materia. Lo leen el botón «¿Te perdiste?» (la cadena y la base que
 * falta) y el diagnóstico (la base más probable tras fallos repetidos).
 *
 * LA FORMA DE UN NODO (acordada con Noether; detalle y reglas en
 * orquestador/conocimiento/bases/mapa-de-bases.md):
 *
 *   id        "materia/concepto", en minúsculas y con guiones. Es la etiqueta
 *             que lleva cada pieza (Aprender o Hacer) en su campo `concepto`.
 *   nombre    cómo se le dice al estudiante («Qué es una igualdad»).
 *   materia   id de MATERIAS_BASE.
 *   tema      id del tema dentro de la materia, o null si es transversal.
 *   bases     ids de los conceptos que hay que tener para entender este.
 *             Solo las DIRECTAS: la cadena completa la arma grafo.js.
 *   ficha     el repaso corto que se abre en el panel: `idea` (≤ 40
 *             palabras), `ejemplos` (LaTeX, los pinta KaTeX) y `minutos`.
 *   aprender  null, o dónde está el Aprender completo en el sitio:
 *             { vista, modo, extra } (lo mismo que recibe navegar()).
 *   video     null, o { youtube: "<id>" }.
 *   estado    "provisional" (lo propuso la Célula A para arrancar) o
 *             "confirmado" (lo revisó el arquitecto del tema, Noether).
 *
 * Fundamentos es la materia transversal: se construye una vez y la usan
 * todas. El tema de Precálculo es el del piloto (factorización); sus nodos
 * son PROVISIONALES hasta que Noether publique su plan.md y los confirme o
 * los cambie. Las fichas de aquí son un primer borrador para que el panel
 * tenga qué mostrar: el texto definitivo lo escribe Noether.
 *
 * Nada de esto es visible a estudiantes mientras el interruptor
 * (interruptor.js) esté apagado.
 */

export const MATERIAS_BASE = {
  fundamentos: {
    id: "fundamentos",
    nombre: "Fundamentos",
    transversal: true,
    descripcion: "Lo que todas las materias dan por sabido. Se construye una vez y lo usan todas.",
  },
  precalculo: {
    id: "precalculo",
    nombre: "Precálculo",
    transversal: false,
    descripcion: "Precálculo (GRI): números, álgebra, ecuaciones y funciones.",
  },
};

export const TEMAS_BASE = {
  "precalculo/factorizacion": { materia: "precalculo", id: "factorizacion", nombre: "Factorización" },
  "precalculo/numeros-reales": { materia: "precalculo", id: "numeros-reales", nombre: "Números reales" },
  "precalculo/expresiones-algebraicas": { materia: "precalculo", id: "expresiones-algebraicas", nombre: "Expresiones algebraicas" },
  "precalculo/polinomios": { materia: "precalculo", id: "polinomios", nombre: "Operaciones con polinomios" },
  "precalculo/expresiones-racionales": { materia: "precalculo", id: "expresiones-racionales", nombre: "Fracciones algebraicas" },
};

const F = "fundamentos";
const P = "precalculo";

export const CONCEPTOS = [
  /* ── Fundamentos: las siete bases que pidió Mateo ───────────────────── */
  {
    id: "fundamentos/igualdad",
    nombre: "Qué es una igualdad",
    materia: F, tema: null,
    bases: [],
    ficha: {
      idea: "Una igualdad dice que lo de la izquierda vale lo mismo que lo de la derecha. Es una balanza quieta: si cambias un lado, cambias el otro igual y sigue en equilibrio.",
      ejemplos: ["3 + 4 = 7", "x + x = 2x"],
      minutos: 2,
    },
    aprender: null, video: null, estado: "provisional",
  },
  {
    id: "fundamentos/operaciones",
    nombre: "Operaciones y su orden",
    materia: F, tema: null,
    bases: ["fundamentos/igualdad"],
    ficha: {
      idea: "Primero lo que está en paréntesis, luego las potencias, después multiplicar y dividir, y al final sumar y restar. Con los signos: menos por menos da más.",
      ejemplos: ["2 + 3 \\cdot 4 = 14", "(-2)(-3) = 6"],
      minutos: 2,
    },
    aprender: null, video: null, estado: "provisional",
  },
  {
    id: "fundamentos/ecuacion",
    nombre: "Qué es una ecuación",
    materia: F, tema: null,
    bases: ["fundamentos/igualdad", "fundamentos/operaciones"],
    ficha: {
      idea: "Una ecuación es una igualdad con un valor escondido: la incógnita. Resolverla es encontrar el número que la vuelve verdadera, haciendo lo mismo a los dos lados.",
      ejemplos: ["x + 3 = 5", "x = 2"],
      minutos: 2,
    },
    aprender: null, video: null, estado: "provisional",
  },
  {
    id: "fundamentos/fracciones",
    nombre: "Fracciones",
    materia: F, tema: null,
    bases: ["fundamentos/operaciones"],
    ficha: {
      idea: "Una fracción es una división pendiente: el de abajo dice en cuántas partes cortas, el de arriba cuántas tomas. Para sumar, primero igualas lo de abajo.",
      ejemplos: ["\\frac{1}{2} + \\frac{1}{3} = \\frac{5}{6}"],
      minutos: 2,
    },
    aprender: null, video: null, estado: "provisional",
  },
  {
    id: "fundamentos/potencias",
    nombre: "Potencias",
    materia: F, tema: null,
    bases: ["fundamentos/operaciones"],
    ficha: {
      idea: "Una potencia abrevia una multiplicación repetida: x² es x por x. Si multiplicas potencias de la misma base, sumas los exponentes.",
      ejemplos: ["x^2 \\cdot x^3 = x^5", "(x+3)^2 = (x+3)(x+3)"],
      minutos: 2,
    },
    aprender: null, video: null, estado: "provisional",
  },
  {
    id: "fundamentos/porcentajes",
    nombre: "Porcentajes",
    materia: F, tema: null,
    bases: ["fundamentos/fracciones"],
    ficha: {
      idea: "Un porcentaje es una fracción con 100 abajo: 25 % son 25 de cada 100, o sea un cuarto. Para sacar el 25 % de 80, multiplicas 80 por 0,25.",
      ejemplos: ["25\\,\\% \\text{ de } 80 = 80 \\cdot 0{,}25 = 20"],
      minutos: 2,
    },
    aprender: null, video: null, estado: "provisional",
  },
  {
    id: "fundamentos/leer-grafica",
    nombre: "Leer una gráfica",
    materia: F, tema: null,
    bases: ["fundamentos/operaciones"],
    ficha: {
      idea: "Cada punto de una gráfica es una pareja: cuánto avanzas a la derecha (x) y cuánto subes (y). Para leerlo, baja del punto al eje x y ve de lado al eje y.",
      ejemplos: ["(x,\\,y) = (2,\\,5)"],
      minutos: 2,
    },
    aprender: null, video: null, estado: "provisional",
  },

  /* ── Precálculo · factorización (PROVISIONAL hasta el plan.md de Noether) ── */
  {
    id: "precalculo/expresiones-equivalentes",
    nombre: "Expresiones equivalentes",
    materia: P, tema: "factorizacion",
    bases: ["fundamentos/igualdad", "fundamentos/operaciones"],
    ficha: {
      idea: "Dos expresiones son equivalentes si dan lo mismo para cualquier valor de x. Por eso 2(x + 1) y 2x + 2 son la misma cosa escrita de dos formas.",
      ejemplos: ["2(x+1) = 2x + 2"],
      minutos: 2,
    },
    aprender: null, video: null, estado: "provisional",
  },
  {
    id: "precalculo/distributiva",
    nombre: "Propiedad distributiva",
    materia: P, tema: "factorizacion",
    bases: ["fundamentos/operaciones", "precalculo/expresiones-equivalentes", "precalculo/propiedades-reales"],
    ficha: {
      idea: "Multiplicar por un paréntesis es repartir: el de afuera multiplica a cada término de adentro. Factorizar es hacer ese camino de regreso.",
      ejemplos: ["3(x+2) = 3x + 6"],
      minutos: 2,
    },
    aprender: null, video: null, estado: "provisional",
  },
  {
    id: "precalculo/producto-de-binomios",
    nombre: "Multiplicar dos paréntesis",
    materia: P, tema: "factorizacion",
    bases: ["precalculo/distributiva", "fundamentos/potencias"],
    ficha: {
      idea: "Cada término del primer paréntesis multiplica a cada término del segundo. Después juntas los términos que se parecen.",
      ejemplos: ["(x+2)(x+3) = x^2 + 5x + 6"],
      minutos: 2,
    },
    aprender: null, video: null, estado: "provisional",
  },
  {
    id: "precalculo/factorizar",
    nombre: "Qué es factorizar",
    materia: P, tema: "factorizacion",
    bases: ["precalculo/expresiones-equivalentes", "precalculo/distributiva"],
    ficha: {
      idea: "Factorizar es escribir una expresión como una multiplicación. Es la distributiva al revés: de 2x + 2 vuelves a 2(x + 1).",
      ejemplos: ["2x + 2 = 2(x+1)"],
      minutos: 2,
    },
    aprender: null, video: null, estado: "provisional",
  },
  {
    id: "precalculo/factor-comun",
    nombre: "Factor común",
    materia: P, tema: "factorizacion",
    bases: ["precalculo/factorizar", "fundamentos/potencias", "precalculo/mcd-mcm", "precalculo/terminos-semejantes", "precalculo/leyes-exponentes"],
    ficha: {
      idea: "Si todos los términos comparten un factor, lo sacas adelante y dejas en el paréntesis lo que sobra de cada uno.",
      ejemplos: ["6x^2 + 9x = 3x(2x + 3)"],
      minutos: 2,
    },
    aprender: null, video: null, estado: "provisional",
  },
  {
    id: "precalculo/diferencia-de-cuadrados",
    nombre: "Diferencia de cuadrados",
    materia: P, tema: "factorizacion",
    bases: ["precalculo/factorizar", "precalculo/producto-de-binomios", "precalculo/suma-por-diferencia"],
    ficha: {
      idea: "Un cuadrado menos otro cuadrado se abre en suma por resta. Los términos del medio se cancelan.",
      ejemplos: ["x^2 - 9 = (x+3)(x-3)"],
      minutos: 2,
    },
    aprender: null, video: null, estado: "provisional",
  },
  {
    id: "precalculo/trinomio-cuadrado-perfecto",
    nombre: "Trinomio cuadrado perfecto",
    materia: P, tema: "factorizacion",
    bases: ["precalculo/factorizar", "precalculo/producto-de-binomios", "precalculo/potencia-de-suma", "precalculo/cuadrado-binomio"],
    ficha: {
      idea: "Si el primero y el último son cuadrados y el del medio es el doble de sus raíces, es un paréntesis al cuadrado.",
      ejemplos: ["x^2 + 6x + 9 = (x+3)^2"],
      minutos: 2,
    },
    aprender: null, video: null, estado: "provisional",
  },
  {
    id: "precalculo/trinomio-x2-bx-c",
    nombre: "Trinomio x² + bx + c",
    materia: P, tema: "factorizacion",
    bases: ["precalculo/factorizar", "precalculo/producto-de-binomios", "fundamentos/operaciones"],
    ficha: {
      idea: "Busca dos números que multiplicados den c y sumados den b. Esos dos números van en los paréntesis.",
      ejemplos: ["x^2 + 5x + 6 = (x+2)(x+3)"],
      minutos: 2,
    },
    aprender: null, video: null, estado: "provisional",
  },

  /* ── Precálculo · T1–T3 (línea de producción, 10-dic-2026). Generados por Erwin de
   * la columna «Etiqueta» de los plan.md de Noether (temas/precalculo/<tema>/plan.md):
   * nombre e idea de la fila, bases de la columna «Bases». Provisionales. ── */
  {
    id: "precalculo/enteros",
    nombre: "Números enteros y la recta numérica",
    materia: P, tema: "numeros-reales",
    bases: ["fundamentos/operaciones"],
    ficha: { idea: "Números enteros y la recta numérica: el signo dice el lado; más a la izquierda es menor.", ejemplos: [], minutos: 2 },
    aprender: null, video: null, estado: "provisional",
  },
  {
    id: "precalculo/operaciones-con-signos",
    nombre: "Operaciones con signos",
    materia: P, tema: "numeros-reales",
    bases: ["precalculo/enteros"],
    ficha: { idea: "Operaciones con signos: sumar es moverse; restar es sumar el opuesto; el signo del producto sale del patrón.", ejemplos: [], minutos: 2 },
    aprender: null, video: null, estado: "provisional",
  },
  {
    id: "precalculo/potencias-y-raices",
    nombre: "Potenciación y radicación",
    materia: P, tema: "numeros-reales",
    bases: ["precalculo/operaciones-con-signos", "fundamentos/potencias"],
    ficha: { idea: "Potenciación y radicación: potencia = multiplicación repetida; raíz = la operación que la deshace.", ejemplos: [], minutos: 2 },
    aprender: null, video: null, estado: "provisional",
  },
  {
    id: "precalculo/jerarquia-operaciones",
    nombre: "Jerarquía de las operaciones",
    materia: P, tema: "numeros-reales",
    bases: ["precalculo/operaciones-con-signos", "precalculo/potencias-y-raices"],
    ficha: { idea: "Jerarquía de las operaciones: paréntesis → potencias y raíces → multiplicación y división (de izquierda a derecha) → suma y resta (de izquierda a derecha).", ejemplos: [], minutos: 2 },
    aprender: null, video: null, estado: "provisional",
  },
  {
    id: "precalculo/divisibilidad",
    nombre: "Divisibilidad y números primos",
    materia: P, tema: "numeros-reales",
    bases: ["precalculo/jerarquia-operaciones"],
    ficha: { idea: "Divisibilidad y números primos: a es divisible por b si b cabe exacto; primo = solo dos divisores.", ejemplos: [], minutos: 2 },
    aprender: null, video: null, estado: "provisional",
  },
  {
    id: "precalculo/factores-primos",
    nombre: "Descomposición en factores primos",
    materia: P, tema: "numeros-reales",
    bases: ["precalculo/divisibilidad"],
    ficha: { idea: "Descomposición en factores primos: todo entero mayor que 1 se escribe como producto de primos, de una sola forma.", ejemplos: [], minutos: 2 },
    aprender: null, video: null, estado: "provisional",
  },
  {
    id: "precalculo/mcd-mcm",
    nombre: "M. C. D. y m. c. m.",
    materia: P, tema: "numeros-reales",
    bases: ["precalculo/factores-primos"],
    ficha: { idea: "M. C. D. y m. c. m.: el máximo común divisor reparte en grupos iguales lo más grandes posible; el mínimo común múltiplo hace coincidir ciclos.", ejemplos: [], minutos: 2 },
    aprender: null, video: null, estado: "provisional",
  },
  {
    id: "precalculo/racionales",
    nombre: "Números racionales",
    materia: P, tema: "numeros-reales",
    bases: ["precalculo/mcd-mcm"],
    ficha: { idea: "Números racionales: a/b con b ≠ 0 es una división; fracciones equivalentes; simplificar con el M. C. D.; decimal finito o periódico.", ejemplos: [], minutos: 2 },
    aprender: null, video: null, estado: "provisional",
  },
  {
    id: "precalculo/suma-fracciones",
    nombre: "Suma y resta de fracciones",
    materia: P, tema: "numeros-reales",
    bases: ["precalculo/mcd-mcm", "precalculo/racionales"],
    ficha: { idea: "Suma y resta de fracciones: solo se suman partes del mismo tamaño → común denominador (el m. c. m.).", ejemplos: [], minutos: 2 },
    aprender: null, video: null, estado: "provisional",
  },
  {
    id: "precalculo/producto-fracciones",
    nombre: "Multiplicación y división de fracciones",
    materia: P, tema: "numeros-reales",
    bases: ["precalculo/racionales"],
    ficha: { idea: "Multiplicación y división de fracciones: multiplicar es «parte de una parte» (área); dividir es «cuántas caben» → por el recíproco.", ejemplos: [], minutos: 2 },
    aprender: null, video: null, estado: "provisional",
  },
  {
    id: "precalculo/fracciones-combinadas",
    nombre: "Operaciones combinadas con fracciones",
    materia: P, tema: "numeros-reales",
    bases: ["precalculo/jerarquia-operaciones", "precalculo/suma-fracciones", "precalculo/producto-fracciones"],
    ficha: { idea: "Operaciones combinadas con fracciones: (incluye fracción de fracciones).", ejemplos: [], minutos: 2 },
    aprender: null, video: null, estado: "provisional",
  },
  {
    id: "precalculo/irracionales",
    nombre: "Números irracionales",
    materia: P, tema: "numeros-reales",
    bases: ["precalculo/racionales", "precalculo/potencias-y-raices"],
    ficha: { idea: "Números irracionales: decimal infinito no periódico; √2 no es una fracción.", ejemplos: [], minutos: 2 },
    aprender: null, video: null, estado: "provisional",
  },
  {
    id: "precalculo/conjuntos-numericos",
    nombre: "Los reales y sus conjuntos",
    materia: P, tema: "numeros-reales",
    bases: ["precalculo/enteros", "precalculo/racionales", "precalculo/irracionales"],
    ficha: { idea: "Los reales y sus conjuntos: ℕ ⊂ ℤ ⊂ ℚ ⊂ ℝ; ℚ e I no se cruzan; pertenencia (∈), unión e intersección.", ejemplos: [], minutos: 2 },
    aprender: null, video: null, estado: "provisional",
  },
  {
    id: "precalculo/propiedades-reales",
    nombre: "Propiedades de los reales",
    materia: P, tema: "numeros-reales",
    bases: ["precalculo/operaciones-con-signos"],
    ficha: { idea: "Propiedades de los reales: conmutativa, asociativa y distributiva (la que sostiene factorización).", ejemplos: [], minutos: 2 },
    aprender: null, video: null, estado: "provisional",
  },
  {
    id: "precalculo/expresion-algebraica",
    nombre: "Qué es una expresión algebraica",
    materia: P, tema: "expresiones-algebraicas",
    bases: ["precalculo/jerarquia-operaciones"],
    ficha: { idea: "Qué es una expresión algebraica: variable, término, coeficiente, constante.", ejemplos: [], minutos: 2 },
    aprender: null, video: null, estado: "provisional",
  },
  {
    id: "precalculo/evaluar-expresion",
    nombre: "Evaluar",
    materia: P, tema: "expresiones-algebraicas",
    bases: ["precalculo/expresion-algebraica", "precalculo/operaciones-con-signos", "precalculo/jerarquia-operaciones"],
    ficha: { idea: "Evaluar: sustituir la variable con paréntesis y seguir la jerarquía.", ejemplos: [], minutos: 2 },
    aprender: null, video: null, estado: "provisional",
  },
  {
    id: "precalculo/polinomio",
    nombre: "Polinomios",
    materia: P, tema: "expresiones-algebraicas",
    bases: ["precalculo/expresion-algebraica"],
    ficha: { idea: "Polinomios: monomio, binomio, trinomio; grado; ordenar.", ejemplos: [], minutos: 2 },
    aprender: null, video: null, estado: "provisional",
  },
  {
    id: "precalculo/terminos-semejantes",
    nombre: "Términos semejantes",
    materia: P, tema: "expresiones-algebraicas",
    bases: ["precalculo/polinomio"],
    ficha: { idea: "Términos semejantes: misma parte literal con los mismos exponentes; se suman los coeficientes.", ejemplos: [], minutos: 2 },
    aprender: null, video: null, estado: "provisional",
  },
  {
    id: "precalculo/suma-resta-polinomios",
    nombre: "Suma y resta de polinomios",
    materia: P, tema: "expresiones-algebraicas",
    bases: ["precalculo/terminos-semejantes", "precalculo/propiedades-reales"],
    ficha: { idea: "Suma y resta de polinomios: restar es sumar el opuesto de cada término.", ejemplos: [], minutos: 2 },
    aprender: null, video: null, estado: "provisional",
  },
  {
    id: "precalculo/leyes-exponentes",
    nombre: "Producto y cociente de igual base",
    materia: P, tema: "expresiones-algebraicas",
    bases: ["precalculo/potencias-y-raices"],
    ficha: { idea: "Producto y cociente de igual base: se suman o restan exponentes porque se cuentan factores.", ejemplos: [], minutos: 2 },
    aprender: null, video: null, estado: "provisional",
  },
  {
    id: "precalculo/exponente-cero-negativo",
    nombre: "Exponente cero y exponentes negativos",
    materia: P, tema: "expresiones-algebraicas",
    bases: ["precalculo/leyes-exponentes"],
    ficha: { idea: "Exponente cero y exponentes negativos: Exponente cero y exponentes negativos.", ejemplos: [], minutos: 2 },
    aprender: null, video: null, estado: "provisional",
  },
  {
    id: "precalculo/potencia-de-suma",
    nombre: "La potencia no reparte sobre una suma",
    materia: P, tema: "expresiones-algebraicas",
    bases: ["precalculo/leyes-exponentes", "precalculo/potencias-y-raices"],
    ficha: { idea: "La potencia no reparte sobre una suma: (x + y)² ≠ x² + y².", ejemplos: [], minutos: 2 },
    aprender: null, video: null, estado: "provisional",
  },
  {
    id: "precalculo/simplificar-exponentes",
    nombre: "Simplificar con varias leyes",
    materia: P, tema: "expresiones-algebraicas",
    bases: ["precalculo/leyes-exponentes", "precalculo/exponente-cero-negativo"],
    ficha: { idea: "Simplificar con varias leyes: a la vez y dejar exponentes positivos.", ejemplos: [], minutos: 2 },
    aprender: null, video: null, estado: "provisional",
  },
  {
    id: "precalculo/exponentes-fraccionarios",
    nombre: "Exponentes fraccionarios y radicales",
    materia: P, tema: "expresiones-algebraicas",
    bases: ["precalculo/leyes-exponentes", "precalculo/potencias-y-raices"],
    ficha: { idea: "Exponentes fraccionarios y radicales: a^(1/n) es la raíz n-ésima, por la potencia de una potencia.", ejemplos: [], minutos: 2 },
    aprender: null, video: null, estado: "provisional",
  },
  {
    id: "precalculo/producto-monomios",
    nombre: "Multiplicación de monomios",
    materia: P, tema: "polinomios",
    bases: ["precalculo/leyes-exponentes"],
    ficha: { idea: "Multiplicación de monomios: coeficientes por coeficientes, exponentes de igual base se suman.", ejemplos: [], minutos: 2 },
    aprender: null, video: null, estado: "provisional",
  },
  {
    id: "precalculo/monomio-por-polinomio",
    nombre: "Monomio por polinomio",
    materia: P, tema: "polinomios",
    bases: ["precalculo/producto-monomios", "precalculo/propiedades-reales"],
    ficha: { idea: "Monomio por polinomio: (distributiva): el monomio multiplica a cada término.", ejemplos: [], minutos: 2 },
    aprender: null, video: null, estado: "provisional",
  },
  {
    id: "precalculo/producto-polinomios",
    nombre: "Polinomio por polinomio",
    materia: P, tema: "polinomios",
    bases: ["precalculo/monomio-por-polinomio", "precalculo/terminos-semejantes"],
    ficha: { idea: "Polinomio por polinomio: cada término por cada término; la tabla de productos.", ejemplos: [], minutos: 2 },
    aprender: null, video: null, estado: "provisional",
  },
  {
    id: "precalculo/cuadrado-binomio",
    nombre: "Cuadrado de un binomio",
    materia: P, tema: "polinomios",
    bases: ["precalculo/producto-polinomios", "precalculo/potencia-de-suma"],
    ficha: { idea: "Cuadrado de un binomio: (a ± b)² = a² ± 2ab + b².", ejemplos: [], minutos: 2 },
    aprender: null, video: null, estado: "provisional",
  },
  {
    id: "precalculo/suma-por-diferencia",
    nombre: "Suma por diferencia",
    materia: P, tema: "polinomios",
    bases: ["precalculo/producto-polinomios"],
    ficha: { idea: "Suma por diferencia: (a + b)(a − b) = a² − b².", ejemplos: [], minutos: 2 },
    aprender: null, video: null, estado: "provisional",
  },
  {
    id: "precalculo/cubo-binomio",
    nombre: "Cubo de un binomio",
    materia: P, tema: "polinomios",
    bases: ["precalculo/cuadrado-binomio"],
    ficha: { idea: "Cubo de un binomio: (a + b)³ = a³ + 3a²b + 3ab² + b³.", ejemplos: [], minutos: 2 },
    aprender: null, video: null, estado: "provisional",
  },
  {
    id: "precalculo/productos-notables",
    nombre: "Productos notables como atajo",
    materia: P, tema: "polinomios",
    bases: ["precalculo/cuadrado-binomio", "precalculo/suma-por-diferencia", "precalculo/cubo-binomio"],
    ficha: { idea: "Productos notables como atajo: reconocer cuál es antes de multiplicar.", ejemplos: [], minutos: 2 },
    aprender: null, video: null, estado: "provisional",
  },
  {
    id: "precalculo/polinomio-entre-monomio",
    nombre: "Polinomio entre monomio",
    materia: P, tema: "polinomios",
    bases: ["precalculo/producto-monomios", "precalculo/leyes-exponentes"],
    ficha: { idea: "Polinomio entre monomio: cada término entre el monomio.", ejemplos: [], minutos: 2 },
    aprender: null, video: null, estado: "provisional",
  },
  {
    id: "precalculo/division-larga",
    nombre: "División larga de polinomios",
    materia: P, tema: "polinomios",
    bases: ["precalculo/producto-polinomios", "precalculo/polinomio-entre-monomio", "precalculo/suma-resta-polinomios"],
    ficha: { idea: "División larga de polinomios: dividir el primer término, multiplicar, restar, bajar; hasta que el residuo tenga menor grado.", ejemplos: [], minutos: 2 },
    aprender: null, video: null, estado: "provisional",
  },
  {
    id: "precalculo/algoritmo-division",
    nombre: "Algoritmo de la división",
    materia: P, tema: "polinomios",
    bases: ["precalculo/division-larga"],
    ficha: { idea: "Algoritmo de la división: dividendo = divisor · cociente + residuo, con grado del residuo menor que el del divisor.", ejemplos: [], minutos: 2 },
    aprender: null, video: null, estado: "provisional",
  },

  /* ── Precálculo · T5 fracciones algebraicas (10-dic-2026). De la columna «Etiqueta»
   * de temas/precalculo/expresiones-racionales/plan.md. Provisionales. ── */
  {
    id: "precalculo/expresion-racional",
    nombre: "Expresión racional y su dominio",
    materia: P, tema: "expresiones-racionales",
    bases: ["precalculo/racionales", "precalculo/factorizar"],
    ficha: { idea: "Expresión racional: cociente de polinomios; el denominador no puede valer 0.", ejemplos: [], minutos: 2 },
    aprender: null, video: null, estado: "provisional",
  },
  {
    id: "precalculo/simplificar-racional",
    nombre: "Simplificar expresiones racionales",
    materia: P, tema: "expresiones-racionales",
    bases: ["precalculo/expresion-racional", "precalculo/factorizar"],
    ficha: { idea: "Simplificar: factorizar y cancelar factores, nunca términos.", ejemplos: [], minutos: 2 },
    aprender: null, video: null, estado: "provisional",
  },
  {
    id: "precalculo/producto-racional",
    nombre: "Multiplicar expresiones racionales",
    materia: P, tema: "expresiones-racionales",
    bases: ["precalculo/simplificar-racional", "precalculo/producto-fracciones"],
    ficha: { idea: "Multiplicar: factorizar todo, cancelar factores comunes y multiplicar lo que queda.", ejemplos: [], minutos: 2 },
    aprender: null, video: null, estado: "provisional",
  },
  {
    id: "precalculo/division-racional",
    nombre: "Dividir expresiones racionales",
    materia: P, tema: "expresiones-racionales",
    bases: ["precalculo/producto-racional"],
    ficha: { idea: "Dividir: multiplicar por el recíproco del divisor.", ejemplos: [], minutos: 2 },
    aprender: null, video: null, estado: "provisional",
  },
  {
    id: "precalculo/suma-mismo-denominador",
    nombre: "Sumar y restar con igual denominador",
    materia: P, tema: "expresiones-racionales",
    bases: ["precalculo/suma-resta-polinomios"],
    ficha: { idea: "Con igual denominador se opera el numerador completo, entre paréntesis.", ejemplos: [], minutos: 2 },
    aprender: null, video: null, estado: "provisional",
  },
  {
    id: "precalculo/mcd-algebraico",
    nombre: "Mínimo común denominador",
    materia: P, tema: "expresiones-racionales",
    bases: ["precalculo/mcd-mcm", "precalculo/factorizar"],
    ficha: { idea: "Mínimo común denominador: el m. c. m. de los denominadores, con sus factores.", ejemplos: [], minutos: 2 },
    aprender: null, video: null, estado: "provisional",
  },
  {
    id: "precalculo/suma-racional",
    nombre: "Sumar y restar con distinto denominador",
    materia: P, tema: "expresiones-racionales",
    bases: ["precalculo/suma-mismo-denominador", "precalculo/mcd-algebraico"],
    ficha: { idea: "Llevar al denominador común, amplificar cada fracción, operar el numerador y simplificar.", ejemplos: [], minutos: 2 },
    aprender: null, video: null, estado: "provisional",
  },
  {
    id: "precalculo/errores-racionales",
    nombre: "Errores de reparto en fracciones",
    materia: P, tema: "expresiones-racionales",
    bases: ["precalculo/suma-racional", "precalculo/suma-fracciones"],
    ficha: { idea: "1/x + 1/y no es 1/(x + y): el denominador no se reparte.", ejemplos: [], minutos: 2 },
    aprender: null, video: null, estado: "provisional",
  },
  {
    id: "precalculo/fraccion-compleja",
    nombre: "Fracciones complejas",
    materia: P, tema: "expresiones-racionales",
    bases: ["precalculo/division-racional", "precalculo/suma-racional"],
    ficha: { idea: "Fracción compleja: simplificar arriba y abajo, o multiplicar todo por el denominador común.", ejemplos: [], minutos: 2 },
    aprender: null, video: null, estado: "provisional",
  },
];
