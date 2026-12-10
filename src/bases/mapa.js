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
    descripcion: "Piloto de matemáticas: factorización.",
  },
};

export const TEMAS_BASE = {
  "precalculo/factorizacion": { materia: "precalculo", id: "factorizacion", nombre: "Factorización" },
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
    bases: ["fundamentos/operaciones", "precalculo/expresiones-equivalentes"],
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
    bases: ["precalculo/factorizar", "fundamentos/potencias"],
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
    bases: ["precalculo/factorizar", "precalculo/producto-de-binomios"],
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
    bases: ["precalculo/factorizar", "precalculo/producto-de-binomios"],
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
];
