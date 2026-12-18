/*
 * GENERADO por scripts/temas/indexar.mjs a partir de temas/. NO SE EDITA A MANO:
 * se cambia el paquete y se vuelve a correr el script. La prueba
 * src/materias/__tests__/plantilla.test.mjs falla si este archivo y temas/ no
 * dicen lo mismo.
 */
export const FACULTADES_PLANTILLA = [
  {
    "id": "fae",
    "sigla": "FAE",
    "nombre": "Administración de Empresas",
    "resumen": "Macro, Proyectos, Logística…",
    "tono": "#2A9D8F",
    "logo": null,
    "estado": "publicado",
    "nueva": false
  },
  {
    "id": "gri",
    "sigla": "GRI",
    "nombre": "Gobierno y Relaciones Internacionales",
    "resumen": "Contenido en camino",
    "tono": "#C4475E",
    "logo": null,
    "estado": "publicado",
    "nueva": true
  }
];

export const MATERIAS_PLANTILLA = [
  {
    "id": "calculo-1",
    "nombre": "Cálculo 1",
    "descripcion": "Funciones, límites y derivadas de una variable, aplicadas a tasas de cambio, interés compuesto y optimización.",
    "tono": "cielo",
    "icono": "LineChart",
    "profesor": "Daniel Arbeláez Alvarado",
    "prefijo": "c1-",
    "estado": "publicado",
    "transversal": false,
    "facultades": [
      "gri"
    ],
    "temas": [
      {
        "id": "desigualdades",
        "nombre": "Desigualdades",
        "resumen": "Desigualdades lineales y no lineales, con intervalos y valor absoluto."
      },
      {
        "id": "rectas",
        "nombre": "Geometría de coordenadas y rectas",
        "resumen": "Distancia, pendiente y ecuación de la recta; paralelas y perpendiculares."
      },
      {
        "id": "funciones",
        "nombre": "Funciones",
        "resumen": "Cuatro maneras de representar una función, el catálogo esencial y funciones por secciones."
      },
      {
        "id": "transformaciones",
        "nombre": "Nuevas funciones a partir de funciones viejas",
        "resumen": "Desplazar, reflejar, contraer y alargar una gráfica."
      },
      {
        "id": "exponenciales-logaritmos",
        "nombre": "Exponenciales, inversas y logaritmos",
        "resumen": "Crecimiento exponencial, el número e, logaritmos y sus ecuaciones."
      },
      {
        "id": "interes-compuesto",
        "nombre": "Interés compuesto",
        "resumen": "Interés simple y compuesto, capitalización continua y tasa efectiva."
      },
      {
        "id": "limites",
        "nombre": "Límites",
        "resumen": "Qué es un límite, sus leyes, límites infinitos y asíntotas."
      },
      {
        "id": "derivada",
        "nombre": "La derivada",
        "resumen": "Tangentes, tasa de cambio instantánea y la derivada como función."
      },
      {
        "id": "reglas-derivacion",
        "nombre": "Reglas de derivación",
        "resumen": "Potencias, producto, cociente, cadena, implícita y logarítmica."
      },
      {
        "id": "razones-de-cambio",
        "nombre": "Razones de cambio y marginalidad",
        "resumen": "Qué tan rápido cambia algo justo ahora; costo e ingreso marginal."
      },
      {
        "id": "optimizacion",
        "nombre": "Máximos, mínimos y optimización",
        "resumen": "Extremos, forma de la gráfica, L'Hospital y optimización en economía."
      }
    ]
  },
  {
    "id": "fundamentos",
    "nombre": "Fundamentos",
    "descripcion": "Lo que todas las materias dan por sabido: igualdad, operaciones, fracciones, potencias, porcentajes y gráficas.",
    "tono": "lima",
    "icono": "Blocks",
    "profesor": "Equipo AprendeFAE",
    "prefijo": "fun-",
    "estado": "preparacion",
    "transversal": true,
    "temas": [
      {
        "id": "bases",
        "nombre": "Las bases",
        "resumen": "Siete ideas que sostienen todo lo demás, en repasos de 2 minutos."
      }
    ]
  },
  {
    "id": "precalculo",
    "nombre": "Precálculo",
    "descripcion": "Números, álgebra, ecuaciones y funciones: la base para Cálculo y para las preguntas tipo Saber Pro.",
    "tono": "violeta",
    "icono": "Sigma",
    "profesor": "Daniel Arbeláez Alvarado",
    "prefijo": "pc-",
    "estado": "preparacion",
    "transversal": false,
    "facultades": [
      "gri"
    ],
    "temas": [
      {
        "id": "numeros-reales",
        "nombre": "Números reales",
        "resumen": "Enteros, jerarquía de operaciones, divisibilidad, M. C. D. y m. c. m., fracciones e irracionales."
      },
      {
        "id": "expresiones-algebraicas",
        "nombre": "Expresiones algebraicas",
        "resumen": "Qué es una expresión algebraica, suma y resta de polinomios y leyes de los exponentes."
      },
      {
        "id": "polinomios",
        "nombre": "Operaciones con polinomios",
        "resumen": "Multiplicar polinomios, productos notables y división de polinomios."
      },
      {
        "id": "factorizacion",
        "nombre": "Factorización",
        "resumen": "Escribir una expresión como una multiplicación, y para qué sirve."
      },
      {
        "id": "expresiones-racionales",
        "nombre": "Fracciones algebraicas",
        "resumen": "Sumar, restar, multiplicar y dividir expresiones algebraicas con fracciones."
      },
      {
        "id": "ecuaciones",
        "nombre": "Ecuaciones",
        "resumen": "Ecuaciones lineales y cuadráticas, y cómo plantearlas desde un problema."
      },
      {
        "id": "proporciones",
        "nombre": "Razones, proporciones y porcentajes",
        "resumen": "Razones, regla de tres, porcentajes y conversión de unidades."
      },
      {
        "id": "desigualdades",
        "nombre": "Intervalos y desigualdades",
        "resumen": "Operar con intervalos y resolver desigualdades lineales y cuadráticas."
      },
      {
        "id": "funciones-lineales",
        "nombre": "Rectas y función lineal",
        "resumen": "Funciones, la recta, sistemas 2 × 2 y rectas paralelas y perpendiculares."
      },
      {
        "id": "funcion-cuadratica",
        "nombre": "Función cuadrática",
        "resumen": "La parábola: vértice, cortes y para qué sirve."
      },
      {
        "id": "geometria",
        "nombre": "Objetos geométricos",
        "resumen": "Círculos, paralelogramos, esferas, cajas y cilindros: áreas y volúmenes."
      },
      {
        "id": "trigonometria",
        "nombre": "Trigonometría",
        "resumen": "Razones trigonométricas y algunas identidades."
      }
    ]
  },
  {
    "id": "prospectiva",
    "nombre": "Prospectiva",
    "descripcion": "Pensar el futuro para decidir hoy: tendencias, actores, escenarios y estrategia para las organizaciones.",
    "tono": "ambar",
    "icono": "Atom",
    "profesor": "Por confirmar",
    "prefijo": "pro-",
    "estado": "preparacion",
    "transversal": false,
    "facultades": [
      "fae"
    ],
    "temas": [
      {
        "id": "pensar-el-futuro",
        "nombre": "Pensar el futuro",
        "resumen": "Prospectiva, pensamiento de largo plazo y pensamiento sistémico: por qué el futuro se construye."
      },
      {
        "id": "estrategia",
        "nombre": "Estrategia y prospectiva",
        "resumen": "Las 5 P de la estrategia de Mintzberg y cómo la prospectiva la alimenta."
      },
      {
        "id": "modelo-voluntarista",
        "nombre": "El modelo prospectivo voluntarista",
        "resumen": "El modelo latinoamericano de Mojica: sus siete pasos, del estado del arte a las estrategias."
      },
      {
        "id": "estado-del-arte",
        "nombre": "Estado del arte y tendencias",
        "resumen": "Análisis conceptual, contextual y de competitividad; tendencias y megatendencias de América Latina."
      },
      {
        "id": "factores-de-cambio",
        "nombre": "Factores de cambio",
        "resumen": "Puntos críticos con árbol de competencias, matriz del cambio, DOFA, Ábaco de Régnier e IGO."
      },
      {
        "id": "variables-estrategicas",
        "nombre": "Variables estratégicas",
        "resumen": "Análisis estructural con MICMAC: qué variables mueven el sistema y cuáles son los retos."
      },
      {
        "id": "juego-de-actores",
        "nombre": "Juego de actores",
        "resumen": "Actores, retos por actor y grados de poder con MACTOR."
      },
      {
        "id": "delphi",
        "nombre": "Método Delphi",
        "resumen": "Consultar expertos en rondas para calificar eventos futuros, con un caso colombiano."
      },
      {
        "id": "escenarios",
        "nombre": "Escenarios",
        "resumen": "Análisis morfológico, ejes de Peter Schwartz, SMIC y el escenario apuesta."
      },
      {
        "id": "estrategias",
        "nombre": "Del escenario apuesta a las estrategias",
        "resumen": "Árbol de pertinencia, análisis multicriterio y plan vigía."
      }
    ]
  }
];

export const PAQUETES = {
  "calculo-1/desigualdades": {
    "materia": "calculo-1",
    "tema": "desigualdades",
    "estado": "publicado",
    "subtemas": [
      {
        "id": "intervalos",
        "nombre": "Intervalos"
      },
      {
        "id": "lineales",
        "nombre": "Desigualdades lineales"
      },
      {
        "id": "no-lineales",
        "nombre": "Desigualdades no lineales"
      },
      {
        "id": "valor-absoluto",
        "nombre": "Valor absoluto"
      }
    ],
    "piezas": [
      {
        "id": "c1-des-a01-intervalos",
        "tipo": "aprender",
        "formato": "componente",
        "archivo": "piezas/d1-intervalos.jsx",
        "nombre": "Intervalos: ¿qué números sirven?",
        "concepto": "calculo-1/intervalos",
        "subtema": "intervalos",
        "orden": 1,
        "bases": [
          "fundamentos/leer-grafica"
        ],
        "casoDelDia": false,
        "sala": false
      },
      {
        "id": "c1-des-h01-umbral",
        "tipo": "hacer",
        "formato": "componente",
        "archivo": "piezas/h01-umbral.jsx",
        "nombre": "El umbral en la recta",
        "concepto": "calculo-1/intervalos",
        "subtema": "intervalos",
        "orden": 2,
        "bases": [
          "fundamentos/leer-grafica"
        ],
        "casoDelDia": false,
        "sala": false,
        "dificultad": "facil",
        "fp": 10,
        "items": {
          "r1": "al menos 3 % de los votos → [3, 100]",
          "r2": "18 años o más → [18, ∞) (E-D6)",
          "r3": "desde las 8:00, a las 16:00 ya cerró → [8, 16)",
          "r4": "saldo menor que −2 millones → (−∞, −2)"
        }
      },
      {
        "id": "c1-des-a02-desigualdad-lineal",
        "tipo": "aprender",
        "formato": "componente",
        "archivo": "piezas/d2-lineal.jsx",
        "nombre": "Desigualdad lineal: el tope de gastos",
        "concepto": "calculo-1/desigualdad-lineal",
        "subtema": "lineales",
        "orden": 3,
        "bases": [
          "fundamentos/ecuacion",
          "calculo-1/intervalos"
        ],
        "casoDelDia": false,
        "sala": false
      },
      {
        "id": "c1-des-a03-signo",
        "tipo": "aprender",
        "formato": "componente",
        "archivo": "piezas/d3-signo.jsx",
        "nombre": "El signo se voltea con un negativo",
        "concepto": "calculo-1/desigualdad-signo",
        "subtema": "lineales",
        "orden": 4,
        "bases": [
          "calculo-1/desigualdad-lineal"
        ],
        "casoDelDia": false,
        "sala": false
      },
      {
        "id": "c1-des-h02-despeja",
        "tipo": "hacer",
        "formato": "componente",
        "archivo": "piezas/h02-despeja.jsx",
        "nombre": "Despeja el tope",
        "concepto": "calculo-1/desigualdad-lineal",
        "subtema": "lineales",
        "orden": 5,
        "bases": [
          "fundamentos/ecuacion",
          "calculo-1/intervalos"
        ],
        "casoDelDia": false,
        "sala": false,
        "dificultad": "facil",
        "fp": 10,
        "items": {
          "s1": "3x + 12 ≤ 30 → (−∞, 6]",
          "s2": "5x − 4 > 2x + 11 → (5, ∞)",
          "s3": "−2x + 10 > 4 → (−∞, 3) (E-D1)",
          "s4": "8 − 3x ≤ 2 + x → [3/2, ∞)",
          "s5": "−4x − 1 ≥ 7 → (−∞, −2] (E-D1)"
        }
      },
      {
        "id": "c1-des-h03-libreta",
        "tipo": "hacer",
        "formato": "componente",
        "archivo": "piezas/h03-libreta.jsx",
        "nombre": "La libreta del escrutinio",
        "concepto": "calculo-1/desigualdad-signo",
        "subtema": "lineales",
        "orden": 6,
        "bases": [
          "calculo-1/desigualdad-lineal",
          "calculo-1/intervalos"
        ],
        "casoDelDia": false,
        "sala": false,
        "dificultad": "medio",
        "fp": 25,
        "items": {
          "m1": "−2x < 6 → x < −3 (E-D1) · buena (−3, ∞)",
          "m2": "5 − x ≥ 2: por −1 sin voltear · buena (−∞, 3]",
          "m3": "−3(x − 1) ≤ 9: sin error · [−2, ∞)",
          "m4": "x/(−4) > 1: por −4 sin voltear · buena (−∞, −4)",
          "m6": "x + 5 < −1: voltea al restar · buena (−∞, −6)",
          "m5": "2x − 7 > 5x + 2: pierde el signo · buena (−∞, −3)"
        }
      },
      {
        "id": "c1-des-a04-doble",
        "tipo": "aprender",
        "formato": "componente",
        "archivo": "piezas/d4-doble.jsx",
        "nombre": "Desigualdad doble: entre dos topes",
        "concepto": "calculo-1/desigualdad-doble",
        "subtema": "lineales",
        "orden": 7,
        "bases": [
          "calculo-1/desigualdad-lineal",
          "calculo-1/desigualdad-signo"
        ],
        "casoDelDia": false,
        "sala": false
      },
      {
        "id": "c1-des-h04-dos-topes",
        "tipo": "hacer",
        "formato": "componente",
        "archivo": "piezas/h04-dos-topes.jsx",
        "nombre": "Entre dos topes",
        "concepto": "calculo-1/desigualdad-doble",
        "subtema": "lineales",
        "orden": 8,
        "bases": [
          "calculo-1/desigualdad-lineal",
          "calculo-1/desigualdad-signo"
        ],
        "casoDelDia": false,
        "sala": false,
        "dificultad": "medio",
        "fp": 25,
        "items": {
          "d1": "2 < x + 3 ≤ 9 → (−1, 6]",
          "d2": "−1 < 2x + 3 ≤ 5 → (−2, 1]",
          "d3": "4 ≤ 3x − 2 < 13 → [2, 5)",
          "d4": "−5 < 1 − 2x ≤ 7 → [−3, 3) (giran los dos signos)",
          "d5": "0 ≤ (4 − x)/2 < 3 → (−2, 4]"
        }
      },
      {
        "id": "c1-des-a05-polinomial",
        "tipo": "aprender",
        "formato": "componente",
        "archivo": "piezas/d5-polinomial.jsx",
        "nombre": "Desigualdad polinomial: la tabla de signos",
        "concepto": "calculo-1/desigualdad-polinomial",
        "subtema": "no-lineales",
        "orden": 9,
        "bases": [
          "calculo-1/intervalos",
          "precalculo/factorizar"
        ],
        "casoDelDia": false,
        "sala": false
      },
      {
        "id": "c1-des-h05-tabla-viva",
        "tipo": "hacer",
        "formato": "componente",
        "archivo": "piezas/h05-tabla-viva.jsx",
        "nombre": "La tabla de signos viva",
        "concepto": "calculo-1/desigualdad-polinomial",
        "subtema": "no-lineales",
        "orden": 10,
        "bases": [
          "calculo-1/intervalos",
          "precalculo/factorizar"
        ],
        "casoDelDia": false,
        "sala": false,
        "dificultad": "medio",
        "fp": 25,
        "items": {
          "t1": "(x+1)(x−3) < 0 → (−1, 3)",
          "t2": "x² < 9 → (−3, 3) (E-D2)",
          "t3": "x(x−2)(x+3) ≥ 0 → [−3, 0] ∪ [2, ∞)",
          "t4": "x² > 5x → (−∞, 0) ∪ (5, ∞) (no dividir entre x)",
          "t5": "x³ − 4x > 0 → (−2, 0) ∪ (2, ∞)"
        }
      },
      {
        "id": "c1-des-a06-racional",
        "tipo": "aprender",
        "formato": "componente",
        "archivo": "piezas/d6-racional.jsx",
        "nombre": "Desigualdad racional: el denominador manda",
        "concepto": "calculo-1/desigualdad-racional",
        "subtema": "no-lineales",
        "orden": 11,
        "bases": [
          "calculo-1/desigualdad-polinomial"
        ],
        "casoDelDia": false,
        "sala": false
      },
      {
        "id": "c1-des-h06-incluyo",
        "tipo": "hacer",
        "formato": "componente",
        "archivo": "piezas/h06-incluyo.jsx",
        "nombre": "¿Lo incluyo o no?",
        "concepto": "calculo-1/desigualdad-racional",
        "subtema": "no-lineales",
        "orden": 12,
        "bases": [
          "calculo-1/desigualdad-polinomial",
          "precalculo/expresion-racional"
        ],
        "casoDelDia": false,
        "sala": false,
        "dificultad": "medio",
        "fp": 25,
        "items": {
          "apuesta": "¿Se puede multiplicar por x − 1? No: no se sabe su signo (E-D3)",
          "q1": "(x+1)/(x−1) ≥ 0 → (−∞, −1] ∪ (1, ∞) (E-D4)",
          "q2": "(x−2)/(x+3) < 0 → (−3, 2)",
          "q3": "x/(x−4) ≤ 0 → [0, 4)",
          "q4": "(3−x)/(x+1) > 0 → (−1, 3)",
          "q5": "(x+2)/((x−1)(x−5)) ≥ 0 → [−2, 1) ∪ (5, ∞)"
        }
      },
      {
        "id": "c1-des-a07-valor-absoluto",
        "tipo": "aprender",
        "formato": "componente",
        "archivo": "piezas/d7-valor-absoluto.jsx",
        "nombre": "Valor absoluto: una distancia",
        "concepto": "calculo-1/valor-absoluto",
        "subtema": "valor-absoluto",
        "orden": 13,
        "bases": [
          "calculo-1/intervalos"
        ],
        "casoDelDia": false,
        "sala": false
      },
      {
        "id": "c1-des-a08-valor-absoluto-desigualdad",
        "tipo": "aprender",
        "formato": "componente",
        "archivo": "piezas/d8-valor-absoluto-desigualdad.jsx",
        "nombre": "Valor absoluto: cerca y lejos",
        "concepto": "calculo-1/desigualdad-valor-absoluto",
        "subtema": "valor-absoluto",
        "orden": 14,
        "bases": [
          "calculo-1/desigualdad-doble",
          "calculo-1/valor-absoluto"
        ],
        "casoDelDia": false,
        "sala": false
      },
      {
        "id": "c1-des-h07-margen",
        "tipo": "hacer",
        "formato": "componente",
        "archivo": "piezas/h07-margen.jsx",
        "nombre": "El margen de error",
        "concepto": "calculo-1/desigualdad-valor-absoluto",
        "subtema": "valor-absoluto",
        "orden": 15,
        "bases": [
          "calculo-1/valor-absoluto",
          "calculo-1/desigualdad-doble"
        ],
        "casoDelDia": true,
        "sala": true,
        "dificultad": "medio",
        "fp": 25,
        "items": {
          "e1": "|p − 46| ≤ 4 → [42, 50]",
          "e2": "«a lo sumo a 2 de 38» → |p − 38| ≤ 2",
          "e3": "|v| > 3 → (−∞, −3) ∪ (3, ∞) (E-D5)",
          "e4": "|2x − 1| < 5 → (−2, 3)",
          "e5": "|p − 50| ≥ 5 → (−∞, 45] ∪ [55, ∞)"
        },
        "preguntas": [
          {
            "consigna": "Eres analista del observatorio electoral. Una encuesta da a la candidata A 46 %, con margen de error de 4 puntos: |p − 46| ≤ 4. ¿Entre qué valores está p?",
            "opciones": [
              "[42, 50]",
              "[46, 50]",
              "[42, 50)",
              "[−4, 4]"
            ],
            "correcta": 0,
            "retro": "El margen va 4 puntos hacia abajo y 4 hacia arriba de 46."
          },
          {
            "consigna": "Eres analista del observatorio electoral. Hay alerta si la variación diaria v de un partido está a más de 3 puntos del 0: |v| > 3. ¿Qué valores de v disparan la alerta?",
            "opciones": [
              "(−∞, −3) ∪ (3, ∞)",
              "(−3, 3)",
              "(3, ∞)",
              "(−∞, −3] ∪ [3, ∞)"
            ],
            "correcta": 0,
            "retro": "Lejos del 0 son dos pedazos, y > 3 deja fuera el 3 y el −3."
          },
          {
            "consigna": "Eres analista del observatorio electoral. El partido B está a lo sumo a 2 puntos del 38 %. Si p es su porcentaje, ¿qué desigualdad lo dice?",
            "opciones": [
              "|p − 38| ≤ 2",
              "|p + 38| ≤ 2",
              "|p − 2| ≤ 38",
              "p − 38 ≤ 2"
            ],
            "correcta": 0,
            "retro": "|p − 38| es la distancia de p a 38; «a lo sumo 2» es ≤ 2."
          }
        ]
      },
      {
        "id": "c1-des-a09-estrategia",
        "tipo": "aprender",
        "formato": "componente",
        "archivo": "piezas/d9-estrategia.jsx",
        "nombre": "¿Qué hago primero? Estrategia",
        "concepto": "calculo-1/desigualdades",
        "subtema": "no-lineales",
        "orden": 16,
        "bases": [
          "calculo-1/desigualdad-lineal",
          "calculo-1/desigualdad-polinomial",
          "calculo-1/desigualdad-racional",
          "calculo-1/desigualdad-valor-absoluto"
        ],
        "casoDelDia": false,
        "sala": false
      },
      {
        "id": "c1-des-h08-mezclado",
        "tipo": "hacer",
        "formato": "componente",
        "archivo": "piezas/h08-mezclado.jsx",
        "nombre": "Mezclado: ¿qué tipo es?",
        "concepto": "calculo-1/desigualdades",
        "subtema": "no-lineales",
        "orden": 17,
        "bases": [
          "calculo-1/desigualdad-lineal",
          "calculo-1/desigualdad-polinomial",
          "calculo-1/desigualdad-racional",
          "calculo-1/desigualdad-valor-absoluto"
        ],
        "casoDelDia": false,
        "sala": false,
        "dificultad": "dificil",
        "fp": 50,
        "items": {
          "l1": "7 − 2x ≥ 1 → (−∞, 3]",
          "a1": "|x + 1| ≤ 2 → [−3, 1]",
          "p1": "x² − 4 > 0 → (−∞, −2) ∪ (2, ∞)",
          "r1": "(x−3)/(x+2) ≤ 0 → (−2, 3]",
          "d1": "−3 ≤ 1 − 2x < 5 → (−2, 2]",
          "a2": "|3 − x| > 1 → (−∞, 2) ∪ (4, ∞)",
          "p2": "x² + 1 > 0 → ℝ",
          "a3": "|x − 2| < −1 → ∅",
          "r2": "2/(x − 1) < 1 → (−∞, 1) ∪ (3, ∞) (E-D3)",
          "p3": "x³ > x → (−1, 0) ∪ (1, ∞)"
        }
      }
    ]
  },
  "calculo-1/rectas": {
    "materia": "calculo-1",
    "tema": "rectas",
    "estado": "publicado",
    "subtemas": [
      {
        "id": "plano",
        "nombre": "Plano cartesiano"
      },
      {
        "id": "pendiente",
        "nombre": "Pendiente"
      },
      {
        "id": "ecuacion-recta",
        "nombre": "Ecuaciones de la recta"
      },
      {
        "id": "modelo",
        "nombre": "La recta como modelo"
      }
    ],
    "piezas": [
      {
        "id": "c1-rec-a01-plano-distancia",
        "tipo": "aprender",
        "formato": "componente",
        "archivo": "piezas/r1-plano-distancia.jsx",
        "nombre": "El plano y la distancia entre dos puntos",
        "concepto": "calculo-1/plano-distancia",
        "subtema": "plano",
        "orden": 1,
        "bases": [
          "fundamentos/leer-grafica"
        ],
        "casoDelDia": false,
        "sala": false
      },
      {
        "id": "c1-rec-a02-pendiente",
        "tipo": "aprender",
        "formato": "componente",
        "archivo": "piezas/r2-pendiente.jsx",
        "nombre": "La pendiente: cuánto sube por cada paso",
        "concepto": "calculo-1/pendiente",
        "subtema": "pendiente",
        "orden": 2,
        "bases": [
          "calculo-1/plano-distancia",
          "fundamentos/fracciones"
        ],
        "casoDelDia": false,
        "sala": false
      },
      {
        "id": "c1-rec-h01-mide-pendiente",
        "tipo": "hacer",
        "formato": "componente",
        "archivo": "piezas/h01-mide-pendiente.jsx",
        "nombre": "Mide la pendiente",
        "concepto": "calculo-1/pendiente",
        "subtema": "pendiente",
        "orden": 3,
        "bases": [
          "calculo-1/plano-distancia",
          "fundamentos/fracciones"
        ],
        "casoDelDia": false,
        "sala": false,
        "dificultad": "facil",
        "fp": 10,
        "items": {
          "s1": "(1, 4) y (3, 10) → m = 3 (E-R1: 1/3)",
          "s2": "(0, 9) y (3, 3) → m = −2 (signo)",
          "s3": "(0, 2) y (4, 5) → m = 3/4 (E-R1: 4/3)",
          "s4": "A (4, 2), B (0, 8) en desorden → m = −3/2 (orden de la resta)"
        }
      },
      {
        "id": "c1-rec-a03-punto-pendiente",
        "tipo": "aprender",
        "formato": "componente",
        "archivo": "piezas/r3-punto-pendiente.jsx",
        "nombre": "Forma punto-pendiente",
        "concepto": "calculo-1/recta-punto-pendiente",
        "subtema": "ecuacion-recta",
        "orden": 4,
        "bases": [
          "calculo-1/pendiente"
        ],
        "casoDelDia": false,
        "sala": false
      },
      {
        "id": "c1-rec-a04-pendiente-interseccion",
        "tipo": "aprender",
        "formato": "componente",
        "archivo": "piezas/r4-pendiente-interseccion.jsx",
        "nombre": "y = mx + b, horizontales y verticales",
        "concepto": "calculo-1/recta-pendiente-interseccion",
        "subtema": "ecuacion-recta",
        "orden": 5,
        "bases": [
          "calculo-1/pendiente"
        ],
        "casoDelDia": false,
        "sala": false
      },
      {
        "id": "c1-rec-h02-escribe-recta",
        "tipo": "hacer",
        "formato": "componente",
        "archivo": "piezas/h02-escribe-recta.jsx",
        "nombre": "Escribe la recta del presupuesto",
        "concepto": "calculo-1/recta-punto-pendiente",
        "subtema": "ecuacion-recta",
        "orden": 6,
        "bases": [
          "calculo-1/pendiente",
          "calculo-1/recta-pendiente-interseccion"
        ],
        "casoDelDia": false,
        "sala": false,
        "dificultad": "medio",
        "fp": 25,
        "items": {
          "q1": "5 en 2020, crece 2 → y = 2x + 5",
          "q2": "9 en 2022, crece 3 → y − 9 = 3(x − 2) (E-R2)",
          "q3": "10 en 2021, baja 2 → y = −2x + 12 (E-R2, signo)",
          "q4": "7 en 2021 y 13 en 2024 → y = 2x + 5 (E-R1)",
          "q5": "congelado en 8 → y = 8 (horizontal)",
          "q6": "línea del año 2023 → x = 3 (vertical, E-R4)"
        }
      },
      {
        "id": "c1-rec-a05-paralelas-perpendiculares",
        "tipo": "aprender",
        "formato": "componente",
        "archivo": "piezas/r5-paralelas-perpendiculares.jsx",
        "nombre": "Paralelas y perpendiculares",
        "concepto": "calculo-1/paralelas-perpendiculares",
        "subtema": "ecuacion-recta",
        "orden": 7,
        "bases": [
          "calculo-1/recta-pendiente-interseccion"
        ],
        "casoDelDia": false,
        "sala": false
      },
      {
        "id": "c1-rec-h03-clasifica",
        "tipo": "hacer",
        "formato": "componente",
        "archivo": "piezas/h03-clasifica.jsx",
        "nombre": "¿Paralelas, perpendiculares o ninguna?",
        "concepto": "calculo-1/paralelas-perpendiculares",
        "subtema": "ecuacion-recta",
        "orden": 8,
        "bases": [
          "calculo-1/recta-pendiente-interseccion"
        ],
        "casoDelDia": false,
        "sala": false,
        "dificultad": "medio",
        "fp": 25,
        "items": {
          "c1": "y = 2x + 1 y y = 2x − 3 → paralelas",
          "c2": "y = 2x y y = −x/2 + 3 → perpendiculares",
          "c3": "y = 2x + 1 y y = −2x + 1 → ninguna (E-R3)",
          "c4": "y = 3x − 1 y 2y = 6x + 4 → paralelas (despejar)",
          "c5": "y = x/2 + 2 y y = 2x − 1 → ninguna (recíproca sin signo)",
          "c6": "x = 2 y y = −1 → perpendiculares",
          "c7": "y = −2x/3 + 1 y y = 3x/2 − 2 → perpendiculares"
        }
      },
      {
        "id": "c1-rec-h04-libreta",
        "tipo": "hacer",
        "formato": "componente",
        "archivo": "piezas/h04-libreta.jsx",
        "nombre": "La libreta de las rectas",
        "concepto": "calculo-1/paralelas-perpendiculares",
        "subtema": "ecuacion-recta",
        "orden": 9,
        "bases": [
          "calculo-1/pendiente",
          "calculo-1/recta-punto-pendiente",
          "calculo-1/recta-pendiente-interseccion"
        ],
        "casoDelDia": false,
        "sala": false,
        "dificultad": "medio",
        "fp": 25,
        "items": {
          "p1": "m = 2/6 con (1, 4) y (3, 10) → 3 (E-R1)",
          "p2": "y − 9 = 3(x + 2) → y = 3x + 3 (E-R2)",
          "p3": "perpendicular a y = 2x + 1 con −2 → −1/2 (E-R3)",
          "p4": "paralela por (1, 5): sin error",
          "p5": "5/0 = 0 → x = 2 (E-R4)",
          "p6": "perpendicular a −2/3x por (2, 1): faltó sumar 1 → y = 3/2x − 2"
        }
      },
      {
        "id": "c1-rec-a06-modelo-lineal",
        "tipo": "aprender",
        "formato": "componente",
        "archivo": "piezas/r6-modelo-lineal.jsx",
        "nombre": "La recta como modelo: tasa y valor inicial",
        "concepto": "calculo-1/modelo-lineal",
        "subtema": "modelo",
        "orden": 10,
        "bases": [
          "calculo-1/recta-punto-pendiente",
          "calculo-1/recta-pendiente-interseccion"
        ],
        "casoDelDia": false,
        "sala": false
      },
      {
        "id": "c1-rec-h05-lee-recta",
        "tipo": "hacer",
        "formato": "componente",
        "archivo": "piezas/h05-lee-recta.jsx",
        "nombre": "Lee la recta",
        "concepto": "calculo-1/modelo-lineal",
        "subtema": "modelo",
        "orden": 11,
        "bases": [
          "calculo-1/recta-punto-pendiente",
          "calculo-1/recta-pendiente-interseccion"
        ],
        "casoDelDia": true,
        "sala": true,
        "dificultad": "facil",
        "fp": 10,
        "items": {
          "e1": "P = 5t + 60: el 5 es lo que crece por año (no %)",
          "e2": "el 60 es el valor en 2020, t = 0 (no el final)",
          "e3": "P en 2026: t = 6 → 90 (no t = 2026)",
          "e4": "C = 2q + 500: el 2 en miles de pesos por cartilla",
          "e5": "B = −150t + 2400: 150 becarios menos cada año"
        },
        "preguntas": [
          {
            "consigna": "Eres analista de presupuesto del ministerio. El presupuesto de cultura es P = 5t + 60, en miles de millones, con t = años desde 2020. ¿Qué dice el 5?",
            "opciones": [
              "Crece 5 mil millones por año.",
              "Es el presupuesto en 2025.",
              "Crece 5 % por año.",
              "El presupuesto empieza en 5."
            ],
            "correcta": 0,
            "retro": "La pendiente es lo que se suma cada año: 5 mil millones por año."
          },
          {
            "consigna": "Eres analista de presupuesto del ministerio. El presupuesto de cultura es P = 5t + 60, en miles de millones, con t = años desde 2020. ¿Cuánto será en 2026?",
            "opciones": [
              "90 mil millones",
              "30 mil millones",
              "10 190 mil millones",
              "65 mil millones"
            ],
            "correcta": 0,
            "retro": "2026 es t = 6: 5 · 6 + 60 = 90."
          },
          {
            "consigna": "Eres analista de presupuesto del ministerio. Imprimir q cartillas cuesta C = 2q + 500, en miles de pesos. ¿En qué unidades está el 2?",
            "opciones": [
              "Miles de pesos por cartilla",
              "Cartillas por mil pesos",
              "Miles de pesos",
              "Cartillas"
            ],
            "correcta": 0,
            "retro": "La pendiente es ΔC/Δq: miles de pesos por cada cartilla."
          }
        ]
      }
    ]
  },
  "calculo-1/funciones": {
    "materia": "calculo-1",
    "tema": "funciones",
    "estado": "publicado",
    "subtemas": [
      {
        "id": "idea",
        "nombre": "Qué es una función"
      },
      {
        "id": "leer",
        "nombre": "Representar y leer una función"
      },
      {
        "id": "tipos",
        "nombre": "Tipos de funciones"
      }
    ],
    "piezas": [
      {
        "id": "c1-fun-a01-funcion",
        "tipo": "aprender",
        "formato": "componente",
        "archivo": "piezas/u1-funcion.jsx",
        "nombre": "Qué es una función: la máquina",
        "concepto": "calculo-1/funcion",
        "subtema": "idea",
        "orden": 1,
        "bases": [
          "calculo-1/intervalos"
        ],
        "casoDelDia": false,
        "sala": false
      },
      {
        "id": "c1-fun-a02-representaciones",
        "tipo": "aprender",
        "formato": "componente",
        "archivo": "piezas/u2-representaciones.jsx",
        "nombre": "Cuatro maneras de representar una función",
        "concepto": "calculo-1/representaciones",
        "subtema": "idea",
        "orden": 2,
        "bases": [
          "calculo-1/funcion"
        ],
        "casoDelDia": false,
        "sala": false
      },
      {
        "id": "c1-fun-h02-tabla-grafica",
        "tipo": "hacer",
        "formato": "componente",
        "archivo": "piezas/h02-tabla-grafica.jsx",
        "nombre": "De la tabla a la gráfica",
        "concepto": "calculo-1/representaciones",
        "subtema": "idea",
        "orden": 3,
        "bases": [
          "calculo-1/funcion",
          "calculo-1/representaciones"
        ],
        "casoDelDia": false,
        "sala": false,
        "dificultad": "facil",
        "fp": 10,
        "items": {
          "s1": "tabla → gráfica: ubicar 3 puntos (sin invertir (t, V))",
          "s2": "frase → gráfica: «4 abajo y recupera 2 por semana», con negativos",
          "s3": "fórmula V(t) = t² − 2 → gráfica",
          "s4": "gráfica → tabla: V(3) = 4 (E-U3: leer la salida en el eje horizontal)"
        }
      },
      {
        "id": "c1-fun-a03-dominio-rango",
        "tipo": "aprender",
        "formato": "componente",
        "archivo": "piezas/u3-dominio-rango.jsx",
        "nombre": "Dominio y rango",
        "concepto": "calculo-1/dominio-rango",
        "subtema": "leer",
        "orden": 4,
        "bases": [
          "calculo-1/funcion",
          "calculo-1/intervalos"
        ],
        "casoDelDia": false,
        "sala": false
      },
      {
        "id": "c1-fun-h03-dominio-rango",
        "tipo": "hacer",
        "formato": "componente",
        "archivo": "piezas/h03-dominio-rango.jsx",
        "nombre": "Dominio y rango: la sombra",
        "concepto": "calculo-1/dominio-rango",
        "subtema": "leer",
        "orden": 5,
        "bases": [
          "calculo-1/dominio-rango",
          "calculo-1/intervalos"
        ],
        "casoDelDia": false,
        "sala": false,
        "dificultad": "medio",
        "fp": 25,
        "items": {
          "d1": "dominio leído en la gráfica: [0, 8]",
          "d2": "rango en la misma gráfica: [30, 54] (E-U3: rango en el eje x)",
          "d3": "dominio de √(x − 2): [2, ∞) (el borde sí entra)",
          "d4": "dominio de 1/(x − 3): (−∞, 3) ∪ (3, ∞) (E-U2)"
        }
      },
      {
        "id": "c1-fun-a04-notacion",
        "tipo": "aprender",
        "formato": "componente",
        "archivo": "piezas/u4-notacion.jsx",
        "nombre": "La notación f(x) y evaluar f(a + h)",
        "concepto": "calculo-1/notacion-funcional",
        "subtema": "leer",
        "orden": 6,
        "bases": [
          "calculo-1/funcion"
        ],
        "casoDelDia": false,
        "sala": false
      },
      {
        "id": "c1-fun-h04-libreta",
        "tipo": "hacer",
        "formato": "componente",
        "archivo": "piezas/h04-libreta.jsx",
        "nombre": "La libreta de f(a + h)",
        "concepto": "calculo-1/notacion-funcional",
        "subtema": "leer",
        "orden": 7,
        "bases": [
          "calculo-1/notacion-funcional"
        ],
        "casoDelDia": false,
        "sala": false,
        "dificultad": "medio",
        "fp": 25,
        "items": {
          "p1": "R(3 + 1) con R = t²: 16, no R(3) + 1 (E-U1)",
          "p2": "A(2 + 5) con A = 30 + 3t: sin error",
          "p3": "R(2 + 3): 25, no 2² + 3²",
          "p4": "f(5) − f(2) con f = 2x + 1: f(2) es la salida de 2",
          "p5": "A(4 + 2) − A(4) = 6 (E-U1; base de la derivada)"
        }
      },
      {
        "id": "c1-fun-a05-recta-vertical",
        "tipo": "aprender",
        "formato": "componente",
        "archivo": "piezas/u5-recta-vertical.jsx",
        "nombre": "La prueba de la recta vertical",
        "concepto": "calculo-1/recta-vertical",
        "subtema": "idea",
        "orden": 8,
        "bases": [
          "calculo-1/funcion"
        ],
        "casoDelDia": false,
        "sala": false
      },
      {
        "id": "c1-fun-h01-es-funcion",
        "tipo": "hacer",
        "formato": "componente",
        "archivo": "piezas/h01-es-funcion.jsx",
        "nombre": "¿Es función?",
        "concepto": "calculo-1/recta-vertical",
        "subtema": "idea",
        "orden": 9,
        "bases": [
          "calculo-1/funcion",
          "calculo-1/recta-vertical"
        ],
        "casoDelDia": false,
        "sala": false,
        "dificultad": "facil",
        "fp": 10,
        "items": {
          "r1": "tabla semana → aprobación: sí es función",
          "r2": "votante → candidato con salida repetida: sí (E: dos entradas, misma salida)",
          "r3": "candidato → votante: no, Ríos da dos salidas",
          "r4": "curva de la encuesta: sí, la vertical la corta una vez",
          "r5": "curva acostada del pasante: no, t = 3 da 30 y 50",
          "r6": "recta horizontal A = 40: sí (E: probar con la horizontal)"
        }
      },
      {
        "id": "c1-fun-a06-por-secciones",
        "tipo": "aprender",
        "formato": "componente",
        "archivo": "piezas/u6-por-secciones.jsx",
        "nombre": "Funciones definidas por secciones",
        "concepto": "calculo-1/por-secciones",
        "subtema": "tipos",
        "orden": 10,
        "bases": [
          "calculo-1/notacion-funcional",
          "calculo-1/intervalos"
        ],
        "casoDelDia": false,
        "sala": false
      },
      {
        "id": "c1-fun-h05-impuesto",
        "tipo": "hacer",
        "formato": "componente",
        "archivo": "piezas/h05-impuesto.jsx",
        "nombre": "¿Cuánto impuesto pagas?",
        "concepto": "calculo-1/por-secciones",
        "subtema": "tipos",
        "orden": 11,
        "bases": [
          "calculo-1/por-secciones",
          "calculo-1/notacion-funcional"
        ],
        "casoDelDia": false,
        "sala": false,
        "dificultad": "medio",
        "fp": 25,
        "items": {
          "c1": "T(25) = 1,5 (el % es de lo que pasa de 10)",
          "c2": "T(8) = 0, primer tramo",
          "c3": "T(80) = 13 (E-U4 tramo equivocado; los 4 fijos)",
          "c4": "T(10) = 0, borde: 10 ≤ 10",
          "c5": "T(51) = 4,3, borde: 51 > 50"
        }
      },
      {
        "id": "c1-fun-a07-simetria",
        "tipo": "aprender",
        "formato": "componente",
        "archivo": "piezas/u7-simetria.jsx",
        "nombre": "Simetría: funciones pares e impares",
        "concepto": "calculo-1/simetria",
        "subtema": "leer",
        "orden": 12,
        "bases": [
          "calculo-1/notacion-funcional"
        ],
        "casoDelDia": false,
        "sala": false
      },
      {
        "id": "c1-fun-a08-creciente",
        "tipo": "aprender",
        "formato": "componente",
        "archivo": "piezas/u8-creciente.jsx",
        "nombre": "Funciones crecientes y decrecientes",
        "concepto": "calculo-1/creciente-decreciente",
        "subtema": "leer",
        "orden": 13,
        "bases": [
          "calculo-1/representaciones"
        ],
        "casoDelDia": false,
        "sala": false
      },
      {
        "id": "c1-fun-h06-lee-grafica",
        "tipo": "hacer",
        "formato": "componente",
        "archivo": "piezas/h06-lee-grafica.jsx",
        "nombre": "Lee la gráfica",
        "concepto": "calculo-1/creciente-decreciente",
        "subtema": "leer",
        "orden": 14,
        "bases": [
          "calculo-1/creciente-decreciente",
          "calculo-1/simetria"
        ],
        "casoDelDia": true,
        "sala": true,
        "dificultad": "medio",
        "fp": 25,
        "items": {
          "e1": "A crece en (0, 6): el intervalo va en t, no en A",
          "e2": "A decrece en (6, 10) aunque esté arriba del eje",
          "e3": "g(t) = 50 − t² es par: espejo en el eje vertical",
          "e4": "x³ + 1 no es par ni impar (E-U5)"
        },
        "preguntas": [
          {
            "consigna": "Eres analista de datos de la campaña. La aprobación A sube sin parar de 30 % en la semana 0 a 48 % en la semana 6, y luego baja hasta la semana 10. ¿En qué intervalo de semanas crece A?",
            "opciones": [
              "(0, 6)",
              "(30, 48)",
              "(6, 10)",
              "(0, 10)"
            ],
            "correcta": 0,
            "retro": "El intervalo se da en la entrada, las semanas: de 0 a 6."
          },
          {
            "consigna": "Eres analista de datos de la campaña. Con t = semanas desde el debate, la aprobación es g(t) = 50 − t². ¿Qué simetría tiene g?",
            "opciones": [
              "Par: g(−t) = g(t)",
              "Impar: g(−t) = −g(t)",
              "Ninguna simetría",
              "Espejo en el eje t"
            ],
            "correcta": 0,
            "retro": "g(−2) = g(2) = 46: la gráfica se refleja en el eje vertical."
          },
          {
            "consigna": "Eres analista de datos de la campaña. El pasante dice que f(x) = x³ + 1 es impar porque tiene x³. ¿Qué simetría tiene f?",
            "opciones": [
              "Ninguna: f(−1) ≠ ±f(1)",
              "Impar, por el x³",
              "Par: f(−x) = f(x)",
              "Impar: pasa por el origen"
            ],
            "correcta": 0,
            "retro": "f(−1) = 0, f(1) = 2 y −f(1) = −2: ni par ni impar."
          }
        ]
      },
      {
        "id": "c1-fun-a09-catalogo",
        "tipo": "aprender",
        "formato": "componente",
        "archivo": "piezas/u9-catalogo.jsx",
        "nombre": "Catálogo de funciones esenciales",
        "concepto": "calculo-1/catalogo-funciones",
        "subtema": "tipos",
        "orden": 15,
        "bases": [
          "calculo-1/representaciones"
        ],
        "casoDelDia": false,
        "sala": false
      },
      {
        "id": "c1-fun-a10-modelo",
        "tipo": "aprender",
        "formato": "componente",
        "archivo": "piezas/u10-modelo.jsx",
        "nombre": "El modelo matemático: escoger la función",
        "concepto": "calculo-1/modelo-matematico",
        "subtema": "tipos",
        "orden": 16,
        "bases": [
          "calculo-1/catalogo-funciones",
          "calculo-1/modelo-lineal"
        ],
        "casoDelDia": false,
        "sala": false
      },
      {
        "id": "c1-fun-h07-que-funcion",
        "tipo": "hacer",
        "formato": "componente",
        "archivo": "piezas/h07-que-funcion.jsx",
        "nombre": "¿Qué función es?",
        "concepto": "calculo-1/catalogo-funciones",
        "subtema": "tipos",
        "orden": 17,
        "bases": [
          "calculo-1/catalogo-funciones"
        ],
        "casoDelDia": false,
        "sala": false,
        "dificultad": "facil",
        "fp": 10,
        "items": {
          "r1": "unir 2x + 1, x³, √x y 1/x con su gráfica (lineal, potencia, raíz, racional)",
          "r2": "unir x³, 3ˣ, x² − 4 y 1/(x − 2) (E-U6: potencia vs exponencial)"
        }
      }
    ]
  },
  "calculo-1/transformaciones": {
    "materia": "calculo-1",
    "tema": "transformaciones",
    "estado": "publicado",
    "subtemas": [
      {
        "id": "mover",
        "nombre": "Desplazar y reflejar"
      },
      {
        "id": "estirar",
        "nombre": "Alargar y contraer"
      },
      {
        "id": "combinar",
        "nombre": "Combinar y componer"
      }
    ],
    "piezas": [
      {
        "id": "c1-tra-a01-vertical",
        "tipo": "aprender",
        "formato": "componente",
        "archivo": "piezas/x1-vertical.jsx",
        "nombre": "Desplazamientos verticales: f(x) + k",
        "concepto": "calculo-1/desplazamiento-vertical",
        "subtema": "mover",
        "orden": 1,
        "bases": [
          "calculo-1/catalogo-funciones"
        ],
        "casoDelDia": false,
        "sala": false
      },
      {
        "id": "c1-tra-a02-horizontal",
        "tipo": "aprender",
        "formato": "componente",
        "archivo": "piezas/x2-horizontal.jsx",
        "nombre": "Desplazamientos horizontales: f(x − h)",
        "concepto": "calculo-1/desplazamiento-horizontal",
        "subtema": "mover",
        "orden": 2,
        "bases": [
          "calculo-1/desplazamiento-vertical",
          "calculo-1/notacion-funcional"
        ],
        "casoDelDia": false,
        "sala": false
      },
      {
        "id": "c1-tra-h01-mueve-curva",
        "tipo": "hacer",
        "formato": "componente",
        "archivo": "piezas/h01-mueve-curva.jsx",
        "nombre": "Mueve la curva",
        "concepto": "calculo-1/desplazamiento-horizontal",
        "subtema": "mover",
        "orden": 3,
        "bases": [
          "calculo-1/desplazamiento-vertical",
          "calculo-1/desplazamiento-horizontal"
        ],
        "casoDelDia": false,
        "sala": false,
        "dificultad": "facil",
        "fp": 10,
        "items": {
          "m1": "√x + 2: sube 2 (afuera → vertical)",
          "m2": "√x − 1: baja 1",
          "m3": "√(x − 3): 3 a la derecha (E-X1)",
          "m4": "√(x + 2): 2 a la izquierda",
          "m5": "√(x − 1) + 2: las dos a la vez"
        }
      },
      {
        "id": "c1-tra-h02-boceto",
        "tipo": "hacer",
        "formato": "componente",
        "archivo": "piezas/h02-boceto.jsx",
        "nombre": "El boceto del pasante",
        "concepto": "calculo-1/desplazamiento-horizontal",
        "subtema": "mover",
        "orden": 4,
        "bases": [
          "calculo-1/desplazamiento-vertical",
          "calculo-1/desplazamiento-horizontal"
        ],
        "casoDelDia": false,
        "sala": false,
        "dificultad": "medio",
        "fp": 25,
        "items": {
          "b1": "√(x − 2) dibujada a la izquierda (E-X1): juzgar y corregir",
          "b2": "√x + 3 bien dibujada",
          "b3": "√(x + 4) dibujada a la derecha (E-X1)",
          "b4": "R(t) = A(t − 3) dibujada hacia abajo (adentro leído como vertical)",
          "b5": "√(x + 1) − 2 bien dibujada"
        }
      },
      {
        "id": "c1-tra-a03-reflexiones",
        "tipo": "aprender",
        "formato": "componente",
        "archivo": "piezas/x3-reflexiones.jsx",
        "nombre": "Reflexiones: −f(x) y f(−x)",
        "concepto": "calculo-1/reflexiones",
        "subtema": "mover",
        "orden": 5,
        "bases": [
          "calculo-1/desplazamiento-vertical",
          "calculo-1/simetria"
        ],
        "casoDelDia": false,
        "sala": false
      },
      {
        "id": "c1-tra-a04-alargamiento-vertical",
        "tipo": "aprender",
        "formato": "componente",
        "archivo": "piezas/x4-alargamiento-vertical.jsx",
        "nombre": "Alargamientos y contracciones verticales: c·f(x)",
        "concepto": "calculo-1/alargamiento-vertical",
        "subtema": "estirar",
        "orden": 6,
        "bases": [
          "calculo-1/desplazamiento-vertical"
        ],
        "casoDelDia": false,
        "sala": false
      },
      {
        "id": "c1-tra-a05-alargamiento-horizontal",
        "tipo": "aprender",
        "formato": "componente",
        "archivo": "piezas/x5-alargamiento-horizontal.jsx",
        "nombre": "Alargamientos y contracciones horizontales: f(cx)",
        "concepto": "calculo-1/alargamiento-horizontal",
        "subtema": "estirar",
        "orden": 7,
        "bases": [
          "calculo-1/desplazamiento-horizontal",
          "calculo-1/alargamiento-vertical"
        ],
        "casoDelDia": false,
        "sala": false
      },
      {
        "id": "c1-tra-h03-escribe-formula",
        "tipo": "hacer",
        "formato": "componente",
        "archivo": "piezas/h03-escribe-formula.jsx",
        "nombre": "Escribe la fórmula",
        "concepto": "calculo-1/alargamiento-horizontal",
        "subtema": "estirar",
        "orden": 8,
        "bases": [
          "calculo-1/reflexiones",
          "calculo-1/alargamiento-vertical",
          "calculo-1/alargamiento-horizontal"
        ],
        "casoDelDia": false,
        "sala": false,
        "dificultad": "medio",
        "fp": 25,
        "items": {
          "t1": "−√x: espejo en el eje x (E-X2)",
          "t2": "√(−x): espejo en el eje y (E-X2)",
          "t3": "2√x: alarga en vertical",
          "t4": "√x / 2: contrae en vertical",
          "t5": "√(2x): contrae en horizontal (E-X3)"
        }
      },
      {
        "id": "c1-tra-a06-combinar",
        "tipo": "aprender",
        "formato": "componente",
        "archivo": "piezas/x6-combinar.jsx",
        "nombre": "Combinar transformaciones: el orden importa",
        "concepto": "calculo-1/combinar-transformaciones",
        "subtema": "combinar",
        "orden": 9,
        "bases": [
          "calculo-1/desplazamiento-vertical",
          "calculo-1/desplazamiento-horizontal",
          "calculo-1/reflexiones",
          "calculo-1/alargamiento-vertical",
          "calculo-1/alargamiento-horizontal"
        ],
        "casoDelDia": false,
        "sala": false
      },
      {
        "id": "c1-tra-h04-orden",
        "tipo": "hacer",
        "formato": "componente",
        "archivo": "piezas/h04-orden.jsx",
        "nombre": "El orden de los pasos",
        "concepto": "calculo-1/combinar-transformaciones",
        "subtema": "combinar",
        "orden": 10,
        "bases": [
          "calculo-1/desplazamiento-vertical",
          "calculo-1/desplazamiento-horizontal",
          "calculo-1/reflexiones",
          "calculo-1/alargamiento-vertical"
        ],
        "casoDelDia": false,
        "sala": false,
        "dificultad": "medio",
        "fp": 25,
        "items": {
          "o1": "3√x − 2: × 3 antes de − 2",
          "o2": "−√x + 1: espejo antes de + 1",
          "o3": "2√(x + 3) − 1, con tarjeta trampa «3 a la derecha» (E-X1)",
          "o4": "−2√(x − 1) + 4: cuatro pasos y tarjeta trampa"
        }
      },
      {
        "id": "c1-tra-a07-composicion",
        "tipo": "aprender",
        "formato": "componente",
        "archivo": "piezas/x7-composicion.jsx",
        "nombre": "Composición de funciones: máquinas en cadena",
        "concepto": "calculo-1/composicion",
        "subtema": "combinar",
        "orden": 11,
        "bases": [
          "calculo-1/funcion"
        ],
        "casoDelDia": false,
        "sala": false
      },
      {
        "id": "c1-tra-h05-cadena",
        "tipo": "hacer",
        "formato": "componente",
        "archivo": "piezas/h05-cadena.jsx",
        "nombre": "Máquinas en cadena",
        "concepto": "calculo-1/composicion",
        "subtema": "combinar",
        "orden": 12,
        "bases": [
          "calculo-1/notacion-funcional",
          "calculo-1/composicion"
        ],
        "casoDelDia": false,
        "sala": false,
        "dificultad": "medio",
        "fp": 25,
        "items": {
          "c1": "f(g(3)) con f = x², g = x + 2 (E-X4)",
          "c2": "g(f(3)) con las mismas: otro número (E-X5)",
          "c3": "f(g(4)) con f = √x, g = 2x + 1",
          "c4": "escribir f(g(x)) = (x − 4)² (E-X4, E-X5)",
          "c5": "escribir √(x + 5): la composición es un desplazamiento"
        }
      },
      {
        "id": "c1-tra-h06-que-paso",
        "tipo": "hacer",
        "formato": "componente",
        "archivo": "piezas/h06-que-paso.jsx",
        "nombre": "¿Qué le pasó a la curva?",
        "concepto": "calculo-1/combinar-transformaciones",
        "subtema": "combinar",
        "orden": 13,
        "bases": [
          "calculo-1/desplazamiento-horizontal",
          "calculo-1/reflexiones",
          "calculo-1/alargamiento-horizontal",
          "calculo-1/combinar-transformaciones"
        ],
        "casoDelDia": true,
        "sala": true,
        "dificultad": "dificil",
        "fp": 50,
        "items": {
          "e1": "√(x + 3): 3 a la izquierda (E-X1)",
          "e2": "−√x: espejo en el eje x (E-X2)",
          "e3": "√(3x): se contrae en horizontal (E-X3)",
          "e4": "2√(x − 1) − 3: tres pasos y su orden"
        },
        "preguntas": [
          {
            "consigna": "Eres analista de datos de la campaña. La aprobación sigue la curva y = √x (x en semanas). Teo la cambia por y = √(x + 3). ¿Qué le pasó a la curva?",
            "opciones": [
              "Se corrió 3 a la izquierda",
              "Se corrió 3 a la derecha",
              "Subió 3",
              "Bajó 3"
            ],
            "correcta": 0,
            "retro": "x + 3 recibe 0 en x = −3: la curva arranca 3 a la izquierda."
          },
          {
            "consigna": "Eres analista de datos de la campaña. La aprobación sigue la curva y = √x (x en semanas). Teo la cambia por y = −√x. ¿Qué le pasó a la curva?",
            "opciones": [
              "Se reflejó en el eje x",
              "Se reflejó en el eje y",
              "Bajó 1",
              "Se corrió a la izquierda"
            ],
            "correcta": 0,
            "retro": "El menos está afuera: voltea la salida, espejo en el eje x."
          },
          {
            "consigna": "Eres analista de datos de la campaña. La aprobación sigue la curva y = √x (x en semanas). Teo la cambia por y = √(3x). ¿Qué le pasó a la curva?",
            "opciones": [
              "Se contrajo en horizontal",
              "Se estiró en horizontal",
              "Se estiró en vertical × 3",
              "Se corrió 3 a la derecha"
            ],
            "correcta": 0,
            "retro": "f(3x) llega a cada altura 3 veces antes: se contrae en horizontal."
          },
          {
            "consigna": "Eres analista de datos de la campaña. La aprobación sigue la curva y = √x (x en semanas). Teo la cambia por y = 2√(x − 1) − 3. ¿Qué le pasó a la curva?",
            "opciones": [
              "1 a la derecha, × 2 en vertical y 3 abajo",
              "1 a la izquierda, × 2 en vertical y 3 abajo",
              "1 a la derecha, 3 abajo y después × 2",
              "1 a la derecha, × 2 en horizontal y 3 abajo"
            ],
            "correcta": 0,
            "retro": "Adentro primero (1 a la derecha), luego × 2 y al final − 3."
          }
        ]
      }
    ]
  },
  "calculo-1/exponenciales-logaritmos": {
    "materia": "calculo-1",
    "tema": "exponenciales-logaritmos",
    "estado": "publicado",
    "subtemas": [
      {
        "id": "exponencial",
        "nombre": "Funciones exponenciales"
      },
      {
        "id": "logaritmo",
        "nombre": "Inversas y logaritmos"
      },
      {
        "id": "ecuaciones",
        "nombre": "Ecuaciones y modelos"
      }
    ],
    "piezas": [
      {
        "id": "c1-exp-a01-exponencial",
        "tipo": "aprender",
        "formato": "componente",
        "archivo": "piezas/l1-exponencial.jsx",
        "nombre": "La función exponencial",
        "concepto": "calculo-1/funcion-exponencial",
        "subtema": "exponencial",
        "orden": 1,
        "bases": [
          "calculo-1/catalogo-funciones"
        ],
        "casoDelDia": false,
        "sala": false
      },
      {
        "id": "c1-exp-h01-crece-decrece",
        "tipo": "hacer",
        "formato": "componente",
        "archivo": "piezas/h01-crece-decrece.jsx",
        "nombre": "¿Crece o decrece?",
        "concepto": "calculo-1/funcion-exponencial",
        "subtema": "exponencial",
        "orden": 2,
        "bases": [
          "calculo-1/funcion-exponencial"
        ],
        "casoDelDia": false,
        "sala": false,
        "dificultad": "facil",
        "fp": 10,
        "items": {
          "e1": "2^x: crecimiento",
          "e2": "(1/2)^x: decaimiento",
          "e3": "x²: no es exponencial (E-L6)",
          "e4": "0,8^x: decaimiento",
          "e5": "1,05^x: crecimiento lento, pero crecimiento",
          "e6": "2^(−x): decaimiento (E-L6)"
        }
      },
      {
        "id": "c1-exp-a02-numero-e",
        "tipo": "aprender",
        "formato": "componente",
        "archivo": "piezas/l2-numero-e.jsx",
        "nombre": "El número e",
        "concepto": "calculo-1/numero-e",
        "subtema": "exponencial",
        "orden": 3,
        "bases": [
          "calculo-1/funcion-exponencial"
        ],
        "casoDelDia": false,
        "sala": false
      },
      {
        "id": "c1-exp-a03-inversa",
        "tipo": "aprender",
        "formato": "componente",
        "archivo": "piezas/l3-inversa.jsx",
        "nombre": "Funciones inversas",
        "concepto": "calculo-1/funcion-inversa",
        "subtema": "logaritmo",
        "orden": 4,
        "bases": [
          "calculo-1/funcion",
          "calculo-1/reflexiones"
        ],
        "casoDelDia": false,
        "sala": false
      },
      {
        "id": "c1-exp-h02-deshaz-maquina",
        "tipo": "hacer",
        "formato": "componente",
        "archivo": "piezas/h02-deshaz-maquina.jsx",
        "nombre": "Deshaz la máquina",
        "concepto": "calculo-1/funcion-inversa",
        "subtema": "logaritmo",
        "orden": 5,
        "bases": [
          "calculo-1/funcion-inversa"
        ],
        "casoDelDia": false,
        "sala": false,
        "dificultad": "medio",
        "fp": 25,
        "items": {
          "m1": "f(x) = x + 4: f⁻¹(10) = 6 (E-L1)",
          "m2": "f(x) = 3x: f⁻¹(12) = 4 (E-L1)",
          "m3": "escribir f⁻¹ de 2x + 5 (E-L1, orden al revés)",
          "m4": "escribir f⁻¹ de (x − 1)/4 (E-L1)",
          "m5": "f(x) = 2^x: f⁻¹(8) = 3, puente al logaritmo"
        }
      },
      {
        "id": "c1-exp-a04-logaritmo",
        "tipo": "aprender",
        "formato": "componente",
        "archivo": "piezas/l4-logaritmo.jsx",
        "nombre": "El logaritmo",
        "concepto": "calculo-1/logaritmo",
        "subtema": "logaritmo",
        "orden": 6,
        "bases": [
          "calculo-1/funcion-exponencial",
          "calculo-1/funcion-inversa"
        ],
        "casoDelDia": false,
        "sala": false
      },
      {
        "id": "c1-exp-h03-traduce",
        "tipo": "hacer",
        "formato": "componente",
        "archivo": "piezas/h03-traduce.jsx",
        "nombre": "Traduce",
        "concepto": "calculo-1/logaritmo",
        "subtema": "logaritmo",
        "orden": 7,
        "bases": [
          "calculo-1/logaritmo",
          "calculo-1/funcion-exponencial"
        ],
        "casoDelDia": false,
        "sala": false,
        "dificultad": "facil",
        "fp": 10,
        "items": {
          "t1": "2^5 = 32 → log₂ 32 = 5 (base y número cambiados)",
          "t2": "10^3 = 1000 → log 1000 = 3 (base 10 sin escribir)",
          "t3": "log₃ 81 = 4 → 3^4 = 81",
          "t4": "e^0 = 1 → ln 1 = 0",
          "t5": "log₂(1/8) = −3 → 2^(−3) = 1/8 (exponente negativo)"
        }
      },
      {
        "id": "c1-exp-a05-leyes",
        "tipo": "aprender",
        "formato": "componente",
        "archivo": "piezas/l5-leyes.jsx",
        "nombre": "Leyes de los logaritmos",
        "concepto": "calculo-1/leyes-logaritmos",
        "subtema": "logaritmo",
        "orden": 8,
        "bases": [
          "calculo-1/logaritmo",
          "fundamentos/potencias"
        ],
        "casoDelDia": false,
        "sala": false
      },
      {
        "id": "c1-exp-h04-encuentra-error",
        "tipo": "hacer",
        "formato": "componente",
        "archivo": "piezas/h04-encuentra-error.jsx",
        "nombre": "Encuentra el error",
        "concepto": "calculo-1/leyes-logaritmos",
        "subtema": "logaritmo",
        "orden": 9,
        "bases": [
          "calculo-1/leyes-logaritmos",
          "calculo-1/logaritmo"
        ],
        "casoDelDia": false,
        "sala": false,
        "dificultad": "medio",
        "fp": 25,
        "items": {
          "b1": "log 100 + log 10 = log 110 (E-L2)",
          "b2": "log 100 / log 10 = log 90 (E-L3)",
          "b3": "log 10³ = (log 10)³ (ley de la potencia al revés)",
          "b4": "log₂ 32 − log₂ 4 = log₂ 28, error en el renglón del medio (E-L3)"
        }
      },
      {
        "id": "c1-exp-a06-ln",
        "tipo": "aprender",
        "formato": "componente",
        "archivo": "piezas/l6-ln.jsx",
        "nombre": "Logaritmo natural y cambio de base",
        "concepto": "calculo-1/logaritmo-natural",
        "subtema": "logaritmo",
        "orden": 10,
        "bases": [
          "calculo-1/logaritmo",
          "calculo-1/numero-e"
        ],
        "casoDelDia": false,
        "sala": false
      },
      {
        "id": "c1-exp-a07-ecuacion-exponencial",
        "tipo": "aprender",
        "formato": "componente",
        "archivo": "piezas/l7-ecuacion-exponencial.jsx",
        "nombre": "Ecuaciones exponenciales",
        "concepto": "calculo-1/ecuacion-exponencial",
        "subtema": "ecuaciones",
        "orden": 11,
        "bases": [
          "calculo-1/leyes-logaritmos",
          "calculo-1/logaritmo-natural"
        ],
        "casoDelDia": false,
        "sala": false
      },
      {
        "id": "c1-exp-h05-cuando-duplica",
        "tipo": "hacer",
        "formato": "componente",
        "archivo": "piezas/h05-cuando-duplica.jsx",
        "nombre": "¿Cuándo se duplica?",
        "concepto": "calculo-1/ecuacion-exponencial",
        "subtema": "ecuaciones",
        "orden": 12,
        "bases": [
          "calculo-1/ecuacion-exponencial",
          "calculo-1/logaritmo-natural"
        ],
        "casoDelDia": false,
        "sala": false,
        "dificultad": "medio",
        "fp": 25,
        "items": {
          "c1": "e^h = 5: h = ln 5 ≈ 1,6 (E-L4)",
          "c2": "30e^(0,02t) = 60: t ≈ 34,7 (bajar el exponente sin ln)",
          "c3": "30e^(0,02t) = 45: t ≈ 20,3 (aislar antes de ln)",
          "c4": "100e^(−0,1t) = 50: t ≈ 6,9 (signo de k)"
        }
      },
      {
        "id": "c1-exp-a08-ecuacion-logaritmica",
        "tipo": "aprender",
        "formato": "componente",
        "archivo": "piezas/l8-ecuacion-logaritmica.jsx",
        "nombre": "Ecuaciones logarítmicas",
        "concepto": "calculo-1/ecuacion-logaritmica",
        "subtema": "ecuaciones",
        "orden": 13,
        "bases": [
          "calculo-1/leyes-logaritmos",
          "calculo-1/dominio-rango"
        ],
        "casoDelDia": false,
        "sala": false
      },
      {
        "id": "c1-exp-h06-sirve-solucion",
        "tipo": "hacer",
        "formato": "componente",
        "archivo": "piezas/h06-sirve-solucion.jsx",
        "nombre": "¿Sirve esta solución?",
        "concepto": "calculo-1/ecuacion-logaritmica",
        "subtema": "ecuaciones",
        "orden": 14,
        "bases": [
          "calculo-1/ecuacion-logaritmica",
          "calculo-1/leyes-logaritmos"
        ],
        "casoDelDia": true,
        "sala": true,
        "dificultad": "medio",
        "fp": 25,
        "items": {
          "s1": "log₃ x + log₃(x − 8) = 2: solo x = 9 (E-L5)",
          "s2": "log(x + 3) + log x = 1: solo x = 2 (E-L5)",
          "s3": "log₂(x + 5) + log₂(x + 3) = 3: solo x = −1, un negativo que sirve",
          "s4": "log₂(x²) = 4: sirven las dos"
        },
        "preguntas": [
          {
            "consigna": "Eres analista de datos de la campaña. El pasante resolvió log₃ x + log₃(x − 8) = 2 y obtuvo x = 9 o x = −1. ¿Cuáles sirven en la ecuación original?",
            "opciones": [
              "Solo x = 9",
              "Solo x = −1",
              "Las dos",
              "Ninguna"
            ],
            "correcta": 0,
            "retro": "Con x = −1 queda log₃(−1), que no existe. x = 9 da 2 + 0 = 2."
          },
          {
            "consigna": "Eres analista de datos de la campaña. El pasante resolvió log(x + 3) + log x = 1 y obtuvo x = 2 o x = −5. ¿Cuáles sirven en la ecuación original?",
            "opciones": [
              "Solo x = 2",
              "Solo x = −5",
              "Las dos",
              "Ninguna"
            ],
            "correcta": 0,
            "retro": "x = −5 deja log(−2): no existe. x = 2 da log 5 + log 2 = 1."
          },
          {
            "consigna": "Eres analista de datos de la campaña. El pasante resolvió log₂(x + 5) + log₂(x + 3) = 3 y obtuvo x = −1 o x = −7. ¿Cuáles sirven en la ecuación original?",
            "opciones": [
              "Solo x = −1",
              "Solo x = −7",
              "Las dos",
              "Ninguna"
            ],
            "correcta": 0,
            "retro": "x = −1 deja argumentos 4 y 2, positivos: sirve. x = −7 deja negativos."
          },
          {
            "consigna": "Eres analista de datos de la campaña. El pasante resolvió log₂(x²) = 4 y obtuvo x = 4 o x = −4. ¿Cuáles sirven en la ecuación original?",
            "opciones": [
              "Las dos",
              "Solo x = 4",
              "Solo x = −4",
              "Ninguna"
            ],
            "correcta": 0,
            "retro": "Las dos dejan x² = 16 adentro, positivo: log₂ 16 = 4."
          }
        ]
      },
      {
        "id": "c1-exp-a09-crecimiento",
        "tipo": "aprender",
        "formato": "componente",
        "archivo": "piezas/l9-crecimiento.jsx",
        "nombre": "Crecimiento y decaimiento exponencial",
        "concepto": "calculo-1/crecimiento-exponencial",
        "subtema": "ecuaciones",
        "orden": 15,
        "bases": [
          "calculo-1/ecuacion-exponencial"
        ],
        "casoDelDia": false,
        "sala": false
      },
      {
        "id": "c1-exp-h07-mezclado",
        "tipo": "hacer",
        "formato": "componente",
        "archivo": "piezas/h07-mezclado.jsx",
        "nombre": "El tablero del día",
        "concepto": "calculo-1/ecuacion-logaritmica",
        "subtema": "ecuaciones",
        "orden": 16,
        "bases": [
          "calculo-1/funcion-exponencial",
          "calculo-1/funcion-inversa",
          "calculo-1/logaritmo",
          "calculo-1/leyes-logaritmos",
          "calculo-1/ecuacion-exponencial",
          "calculo-1/ecuacion-logaritmica"
        ],
        "casoDelDia": false,
        "sala": false,
        "dificultad": "dificil",
        "fp": 50,
        "items": {
          "r1": "(5/4)^x: crece (E-L6)",
          "r2": "f(x) = 2x + 1: f⁻¹(7) = 3 (E-L1)",
          "r3": "log₅ 125 = 3",
          "r4": "log 50 + log 2 = log 100 = 2 (E-L2)",
          "r5": "12e^(0,05t) = 24: t ≈ 13,9 (E-L4)",
          "r6": "ln(x − 3) + ln(x − 1) = ln 3: solo x = 4 (E-L5)"
        }
      }
    ]
  },
  "calculo-1/interes-compuesto": {
    "materia": "calculo-1",
    "tema": "interes-compuesto",
    "estado": "publicado",
    "subtemas": [
      {
        "id": "compuesto",
        "nombre": "Interés compuesto"
      },
      {
        "id": "decidir",
        "nombre": "Despejar y comparar"
      }
    ],
    "piezas": [
      {
        "id": "c1-int-a01-simple-compuesto",
        "tipo": "aprender",
        "formato": "componente",
        "archivo": "piezas/i1-simple-compuesto.jsx",
        "nombre": "Interés simple contra compuesto",
        "concepto": "calculo-1/interes-simple-compuesto",
        "subtema": "compuesto",
        "orden": 1,
        "bases": [
          "calculo-1/modelo-lineal",
          "calculo-1/funcion-exponencial"
        ],
        "casoDelDia": false,
        "sala": false
      },
      {
        "id": "c1-int-a02-formula",
        "tipo": "aprender",
        "formato": "componente",
        "archivo": "piezas/i2-formula.jsx",
        "nombre": "La fórmula del interés compuesto",
        "concepto": "calculo-1/interes-compuesto",
        "subtema": "compuesto",
        "orden": 2,
        "bases": [
          "calculo-1/interes-simple-compuesto",
          "fundamentos/porcentajes"
        ],
        "casoDelDia": false,
        "sala": false
      },
      {
        "id": "c1-int-h01-cuanto-se-debe",
        "tipo": "hacer",
        "formato": "componente",
        "archivo": "piezas/h01-cuanto-se-debe.jsx",
        "nombre": "¿Cuánto se debe en 10 años?",
        "concepto": "calculo-1/interes-compuesto",
        "subtema": "compuesto",
        "orden": 3,
        "bases": [
          "calculo-1/interes-compuesto",
          "fundamentos/porcentajes"
        ],
        "casoDelDia": false,
        "sala": false,
        "dificultad": "medio",
        "fp": 25,
        "items": {
          "c1": "100 al 8 % anual, 10 años: A ≈ 215,9 (E-I1 r = 8; simple)",
          "c2": "100 al 6 % semestral: A ≈ 180,6 (E-I2; n·t)",
          "c3": "250 al 9 % mensual: A ≈ 612,8 (n·t; anual)",
          "c4": "80 al 5 % trimestral: A ≈ 131,5 (n·t; E-I2)"
        }
      },
      {
        "id": "c1-int-h02-encuentra-error",
        "tipo": "hacer",
        "formato": "componente",
        "archivo": "piezas/h02-encuentra-error.jsx",
        "nombre": "Encuentra el error",
        "concepto": "calculo-1/interes-compuesto",
        "subtema": "compuesto",
        "orden": 4,
        "bases": [
          "calculo-1/interes-compuesto"
        ],
        "casoDelDia": false,
        "sala": false,
        "dificultad": "medio",
        "fp": 25,
        "items": {
          "b1": "r = 5 en vez de 0,05 (E-I1)",
          "b2": "(1 + r)/n en vez de 1 + r/n (E-I2)",
          "b3": "n·t sumado en vez de multiplicado",
          "b4": "interés simple disfrazado: P(1 + r/n · nt)"
        }
      },
      {
        "id": "c1-int-a03-continua",
        "tipo": "aprender",
        "formato": "componente",
        "archivo": "piezas/i3-continua.jsx",
        "nombre": "Capitalización continua",
        "concepto": "calculo-1/capitalizacion-continua",
        "subtema": "compuesto",
        "orden": 5,
        "bases": [
          "calculo-1/interes-compuesto",
          "calculo-1/numero-e"
        ],
        "casoDelDia": false,
        "sala": false
      },
      {
        "id": "c1-int-h03-techo",
        "tipo": "hacer",
        "formato": "componente",
        "archivo": "piezas/h03-techo.jsx",
        "nombre": "El techo de la capitalización",
        "concepto": "calculo-1/capitalizacion-continua",
        "subtema": "compuesto",
        "orden": 6,
        "bases": [
          "calculo-1/capitalizacion-continua",
          "calculo-1/numero-e"
        ],
        "casoDelDia": false,
        "sala": false,
        "dificultad": "medio",
        "fp": 25,
        "items": {
          "c1": "50 al 12 %, 5 años: techo 50e^0,6 ≈ 91,1 (anual; e^t; sin P)",
          "c2": "120 al 7 %, 8 años: techo ≈ 210,1",
          "c3": "400 al 4,5 %, 12 años: techo ≈ 686,4"
        }
      },
      {
        "id": "c1-int-a04-despejar",
        "tipo": "aprender",
        "formato": "componente",
        "archivo": "piezas/i4-despejar.jsx",
        "nombre": "Despejar el tiempo o la tasa",
        "concepto": "calculo-1/despejar-interes",
        "subtema": "decidir",
        "orden": 7,
        "bases": [
          "calculo-1/interes-compuesto",
          "calculo-1/ecuacion-exponencial"
        ],
        "casoDelDia": false,
        "sala": false
      },
      {
        "id": "c1-int-h04-cuando-duplica",
        "tipo": "hacer",
        "formato": "componente",
        "archivo": "piezas/h04-cuando-duplica.jsx",
        "nombre": "¿Cuándo se duplica?",
        "concepto": "calculo-1/despejar-interes",
        "subtema": "decidir",
        "orden": 8,
        "bases": [
          "calculo-1/despejar-interes",
          "calculo-1/ecuacion-exponencial"
        ],
        "casoDelDia": false,
        "sala": false,
        "dificultad": "dificil",
        "fp": 50,
        "items": {
          "c1": "150 al 8 % anual se duplica: t ≈ 9,0 (E-I3 ln2/0,08)",
          "c2": "80 al 10 % semestral se duplica: t ≈ 7,1 (contar semestres)",
          "c3": "60 al 5 % continua se triplica: t ≈ 22,0 (ln 2 en vez de ln 3)",
          "c4": "200 al 7 % anual llega a 500: t ≈ 13,5 (aislar antes de ln)"
        }
      },
      {
        "id": "c1-int-a05-tasa-efectiva",
        "tipo": "aprender",
        "formato": "componente",
        "archivo": "piezas/i5-tasa-efectiva.jsx",
        "nombre": "Comparar opciones: la tasa efectiva",
        "concepto": "calculo-1/tasa-efectiva",
        "subtema": "decidir",
        "orden": 9,
        "bases": [
          "calculo-1/capitalizacion-continua"
        ],
        "casoDelDia": false,
        "sala": false
      },
      {
        "id": "c1-int-h05-que-prestamo",
        "tipo": "hacer",
        "formato": "componente",
        "archivo": "piezas/h05-que-prestamo.jsx",
        "nombre": "¿Qué préstamo conviene?",
        "concepto": "calculo-1/tasa-efectiva",
        "subtema": "decidir",
        "orden": 10,
        "bases": [
          "calculo-1/tasa-efectiva",
          "calculo-1/capitalizacion-continua"
        ],
        "casoDelDia": true,
        "sala": true,
        "dificultad": "medio",
        "fp": 25,
        "items": {
          "q1": "18 % mensual contra 18 % anual: B (efectiva 18 % contra 19,56 %) (E-I4)",
          "q2": "10 % mensual contra 10,3 % anual: B (10,3 % contra 10,47 %)",
          "q3": "9 % continua contra 9,4 % trimestral: A (9,42 % contra 9,74 %)",
          "q4": "8 % diaria, 8,2 % semestral, 8,3 % anual: C (8,30 %)"
        },
        "preguntas": [
          {
            "consigna": "Eres analista de la deuda pública. El país pide 100 prestados por un año. Banco A: 18 % anual capitalizable cada mes. Banco B: 18 % anual capitalizable cada año. ¿Qué préstamo le cuesta menos al país?",
            "opciones": [
              "El del banco B",
              "El del banco A",
              "Cuestan lo mismo",
              "Depende del monto"
            ],
            "correcta": 0,
            "retro": "Misma nominal, pero A capitaliza 12 veces: efectiva 19,56 % contra 18 %."
          },
          {
            "consigna": "Eres analista de la deuda pública. El país pide 100 prestados por un año. Banco A: 10 % anual capitalizable cada mes. Banco B: 10,3 % anual capitalizable cada año. ¿Qué préstamo le cuesta menos al país?",
            "opciones": [
              "El del banco B",
              "El del banco A",
              "Cuestan lo mismo",
              "Depende del monto"
            ],
            "correcta": 0,
            "retro": "A tiene tasa efectiva de 10,47 %; B, de 10,3 %. B es más barato."
          },
          {
            "consigna": "Eres analista de la deuda pública. El país pide 100 prestados por un año. Banco A: 9 % anual con capitalización continua. Banco B: 9,4 % anual capitalizable cada trimestre. ¿Qué préstamo le cuesta menos al país?",
            "opciones": [
              "El del banco A",
              "El del banco B",
              "Cuestan lo mismo",
              "Depende del monto"
            ],
            "correcta": 0,
            "retro": "A: e^0,09 − 1 ≈ 9,42 % efectivo. B: (1 + 0,094/4)⁴ − 1 ≈ 9,74 %."
          },
          {
            "consigna": "Eres analista de la deuda pública. El país pide 100 prestados por un año. A: 8 % anual capitalizable cada día. B: 8,2 % anual cada semestre. C: 8,3 % anual cada año. ¿Cuál cuesta menos?",
            "opciones": [
              "El C",
              "El A",
              "El B",
              "Cuestan lo mismo"
            ],
            "correcta": 0,
            "retro": "Efectivas: A 8,33 %, B 8,37 %, C 8,30 %. C es el más barato."
          }
        ]
      }
    ]
  },
  "calculo-1/limites": {
    "materia": "calculo-1",
    "tema": "limites",
    "estado": "publicado",
    "subtemas": [
      {
        "id": "idea",
        "nombre": "Qué es un límite"
      },
      {
        "id": "calcular",
        "nombre": "Calcular límites"
      },
      {
        "id": "infinito",
        "nombre": "Infinito y estrategia"
      }
    ],
    "piezas": [
      {
        "id": "c1-lim-a01-limite",
        "tipo": "aprender",
        "formato": "componente",
        "archivo": "piezas/m1-limite.jsx",
        "nombre": "El límite de una función",
        "concepto": "calculo-1/limite",
        "subtema": "idea",
        "orden": 1,
        "bases": [
          "calculo-1/funcion"
        ],
        "casoDelDia": false,
        "sala": false
      },
      {
        "id": "c1-lim-a02-laterales",
        "tipo": "aprender",
        "formato": "componente",
        "archivo": "piezas/m2-laterales.jsx",
        "nombre": "Límites laterales",
        "concepto": "calculo-1/limites-laterales",
        "subtema": "idea",
        "orden": 2,
        "bases": [
          "calculo-1/limite"
        ],
        "casoDelDia": false,
        "sala": false
      },
      {
        "id": "c1-lim-h01-lee-limite",
        "tipo": "hacer",
        "formato": "componente",
        "archivo": "piezas/h01-lee-limite.jsx",
        "nombre": "Lee el límite",
        "concepto": "calculo-1/limites-laterales",
        "subtema": "idea",
        "orden": 3,
        "bases": [
          "calculo-1/limite",
          "calculo-1/limites-laterales"
        ],
        "casoDelDia": false,
        "sala": false,
        "dificultad": "facil",
        "fp": 10,
        "items": {
          "l1": "hueco en t = 2: el límite es 40 aunque no haya A(2)",
          "l2": "A(6) = 60 registrado, la curva va a 48 (E-M1)",
          "l3": "salto en t = 5: por la izquierda 53",
          "l4": "salto en t = 5: por la derecha 41",
          "l5": "salto en t = 5: el límite no existe (ni un lado ni el promedio)"
        }
      },
      {
        "id": "c1-lim-h02-encuentra-error",
        "tipo": "hacer",
        "formato": "componente",
        "archivo": "piezas/h02-encuentra-error.jsx",
        "nombre": "Encuentra el error",
        "concepto": "calculo-1/limite",
        "subtema": "idea",
        "orden": 4,
        "bases": [
          "calculo-1/limite",
          "calculo-1/limites-laterales"
        ],
        "casoDelDia": false,
        "sala": false,
        "dificultad": "medio",
        "fp": 25,
        "items": {
          "b1": "tabla: lím = R(3) = 10 en vez de 7 (E-M1)",
          "b2": "«sin C(1) no hay límite»: el límite es 4",
          "b3": "«el límite nunca se alcanza»: lím = V(3) = 35",
          "b4": "«con un lado basta»: el límite no existe (30 y 22)"
        }
      },
      {
        "id": "c1-lim-a03-infinito",
        "tipo": "aprender",
        "formato": "componente",
        "archivo": "piezas/m3-infinito.jsx",
        "nombre": "Límites infinitos y asíntotas verticales",
        "concepto": "calculo-1/limite-infinito",
        "subtema": "infinito",
        "orden": 5,
        "bases": [
          "calculo-1/limites-laterales",
          "calculo-1/desigualdad-racional"
        ],
        "casoDelDia": false,
        "sala": false
      },
      {
        "id": "c1-lim-a04-leyes",
        "tipo": "aprender",
        "formato": "componente",
        "archivo": "piezas/m4-leyes.jsx",
        "nombre": "Leyes de los límites",
        "concepto": "calculo-1/leyes-limites",
        "subtema": "calcular",
        "orden": 6,
        "bases": [
          "calculo-1/limite"
        ],
        "casoDelDia": false,
        "sala": false
      },
      {
        "id": "c1-lim-a05-factorizar",
        "tipo": "aprender",
        "formato": "componente",
        "archivo": "piezas/m5-factorizar.jsx",
        "nombre": "Forma 0/0: factorizar",
        "concepto": "calculo-1/limite-factorizar",
        "subtema": "calcular",
        "orden": 7,
        "bases": [
          "calculo-1/leyes-limites"
        ],
        "casoDelDia": false,
        "sala": false
      },
      {
        "id": "c1-lim-a06-racionalizar",
        "tipo": "aprender",
        "formato": "componente",
        "archivo": "piezas/m6-racionalizar.jsx",
        "nombre": "Forma 0/0 con raíces: racionalizar",
        "concepto": "calculo-1/limite-racionalizar",
        "subtema": "calcular",
        "orden": 8,
        "bases": [
          "calculo-1/limite-factorizar"
        ],
        "casoDelDia": false,
        "sala": false
      },
      {
        "id": "c1-lim-h03-destapa",
        "tipo": "hacer",
        "formato": "componente",
        "archivo": "piezas/h03-destapa.jsx",
        "nombre": "Destapa el 0/0",
        "concepto": "calculo-1/limite-factorizar",
        "subtema": "calcular",
        "orden": 9,
        "bases": [
          "calculo-1/limite-factorizar",
          "calculo-1/limite-racionalizar",
          "calculo-1/leyes-limites"
        ],
        "casoDelDia": false,
        "sala": false,
        "dificultad": "medio",
        "fp": 25,
        "items": {
          "d1": "(x² − 25)/(x − 5), x → 5: 10 (E-M2)",
          "d2": "(x² − x − 6)/(x − 3), x → 3: 5",
          "d3": "(2x² − 8)/(x + 2), x → −2: −8 (signo)",
          "d4": "(√(x + 1) − 3)/(x − 8), x → 8: 1/6 (conjugado)",
          "d5": "(x − 16)/(√x − 4), x → 16: 8 (conjugado abajo)"
        }
      },
      {
        "id": "c1-lim-a07-al-infinito",
        "tipo": "aprender",
        "formato": "componente",
        "archivo": "piezas/m7-al-infinito.jsx",
        "nombre": "Límites al infinito",
        "concepto": "calculo-1/limite-al-infinito",
        "subtema": "infinito",
        "orden": 10,
        "bases": [
          "calculo-1/leyes-limites"
        ],
        "casoDelDia": false,
        "sala": false
      },
      {
        "id": "c1-lim-a08-grados",
        "tipo": "aprender",
        "formato": "componente",
        "archivo": "piezas/m8-grados.jsx",
        "nombre": "Comparar grados",
        "concepto": "calculo-1/limite-grados",
        "subtema": "infinito",
        "orden": 11,
        "bases": [
          "calculo-1/limite-al-infinito"
        ],
        "casoDelDia": false,
        "sala": false
      },
      {
        "id": "c1-lim-h04-asintotas",
        "tipo": "hacer",
        "formato": "componente",
        "archivo": "piezas/h04-asintotas.jsx",
        "nombre": "Asíntotas del costo promedio",
        "concepto": "calculo-1/limite-al-infinito",
        "subtema": "infinito",
        "orden": 12,
        "bases": [
          "calculo-1/limite-infinito",
          "calculo-1/limite-al-infinito",
          "calculo-1/limite-grados"
        ],
        "casoDelDia": false,
        "sala": false,
        "dificultad": "medio",
        "fp": 25,
        "items": {
          "a1": "(3q + 200)/q, q → ∞: 3 (E-M3)",
          "a2": "6/(x − 10), x → 10⁺: +∞ (E-M5)",
          "a3": "6/(x − 10), x → 10⁻: −∞ (E-M5)",
          "a4": "(6x² + x)/(2x² + 5), x → ∞: 3 (E-M3)",
          "a5": "la curva cruza y = 3 en x = 15 (E-M4)",
          "a6": "(4x + 1)/(x² + 3), x → ∞: 0 (grado mayor abajo)"
        }
      },
      {
        "id": "c1-lim-a09-estrategia",
        "tipo": "aprender",
        "formato": "componente",
        "archivo": "piezas/m9-estrategia.jsx",
        "nombre": "¿Qué hago con este límite?",
        "concepto": "calculo-1/limites",
        "subtema": "infinito",
        "orden": 13,
        "bases": [
          "calculo-1/limite-infinito",
          "calculo-1/limite-factorizar",
          "calculo-1/limite-racionalizar",
          "calculo-1/limite-al-infinito"
        ],
        "casoDelDia": false,
        "sala": false
      },
      {
        "id": "c1-lim-h05-que-tecnica",
        "tipo": "hacer",
        "formato": "componente",
        "archivo": "piezas/h05-que-tecnica.jsx",
        "nombre": "¿Qué técnica?",
        "concepto": "calculo-1/limites",
        "subtema": "infinito",
        "orden": 14,
        "bases": [
          "calculo-1/leyes-limites",
          "calculo-1/limite-factorizar",
          "calculo-1/limite-racionalizar",
          "calculo-1/limite-infinito",
          "calculo-1/limite-al-infinito"
        ],
        "casoDelDia": true,
        "sala": true,
        "dificultad": "medio",
        "fp": 25,
        "items": {
          "t1": "x² + 2x, x → 3: sustitución directa",
          "t2": "(x² − 1)/(x + 1), x → −1: 0/0, factorizar",
          "t3": "3/(x − 2), x → 2: k/0, mirar el signo por lado",
          "t4": "(5x³ − x)/(2x³ + 7), x → ∞: dividir por x³",
          "t5": "(√(x + 25) − 5)/x, x → 0: 0/0 con raíz, conjugado"
        },
        "preguntas": [
          {
            "consigna": "Eres analista de datos de la campaña. Te piden el límite de (x² − 1)/(x + 1) cuando x → −1. Al sustituir da 0/0. ¿Con qué técnica sigues?",
            "opciones": [
              "Factorizar y cancelar",
              "Multiplicar por el conjugado",
              "Mirar el signo por cada lado",
              "Dividir por la mayor potencia"
            ],
            "correcta": 0,
            "retro": "0/0 con polinomios: (x − 1)(x + 1)/(x + 1) = x − 1 → −2."
          },
          {
            "consigna": "Eres analista de datos de la campaña. Te piden el límite de 3/(x − 2) cuando x → 2. Al sustituir da 3/0. ¿Con qué técnica sigues?",
            "opciones": [
              "Mirar el signo por cada lado",
              "Factorizar y cancelar",
              "Multiplicar por el conjugado",
              "Dividir por la mayor potencia"
            ],
            "correcta": 0,
            "retro": "k/0 es un límite infinito: por la derecha +∞, por la izquierda −∞."
          },
          {
            "consigna": "Eres analista de datos de la campaña. Te piden el límite de (5x³ − x)/(2x³ + 7) cuando x → ∞. ¿Con qué técnica empiezas?",
            "opciones": [
              "Dividir por la mayor potencia",
              "Sustitución directa",
              "Factorizar y cancelar",
              "Multiplicar por el conjugado"
            ],
            "correcta": 0,
            "retro": "Con x → ∞ se divide entre x³: queda 5/2."
          },
          {
            "consigna": "Eres analista de datos de la campaña. Te piden el límite de (√(x + 25) − 5)/x cuando x → 0. Al sustituir da 0/0. ¿Con qué técnica sigues?",
            "opciones": [
              "Multiplicar por el conjugado",
              "Factorizar y cancelar",
              "Mirar el signo por cada lado",
              "Sustitución directa"
            ],
            "correcta": 0,
            "retro": "0/0 con una raíz: por √(x + 25) + 5 queda 1/10."
          }
        ]
      },
      {
        "id": "c1-lim-h06-cierre",
        "tipo": "hacer",
        "formato": "componente",
        "archivo": "piezas/h06-cierre.jsx",
        "nombre": "El cierre de la noche",
        "concepto": "calculo-1/limites",
        "subtema": "infinito",
        "orden": 15,
        "bases": [
          "calculo-1/limite",
          "calculo-1/limite-factorizar",
          "calculo-1/limite-racionalizar",
          "calculo-1/limite-infinito",
          "calculo-1/limite-al-infinito",
          "calculo-1/limite-grados"
        ],
        "casoDelDia": false,
        "sala": false,
        "dificultad": "dificil",
        "fp": 50,
        "items": {
          "r1": "G(3) = 20 anotado, la recta va a 12 (E-M1)",
          "r2": "(x² + 3x − 10)/(x − 2), x → 2: 7 (E-M2)",
          "r3": "(√(x + 16) − 4)/x, x → 0: 1/8 (conjugado)",
          "r4": "5/(x + 1)², x → −1: +∞ por los dos lados (E-M5)",
          "r5": "(2x² − 7)/(5x² + x), x → ∞: 2/5 (E-M3)",
          "r6": "(x³ + 1)/(x² + 4), x → ∞: +∞ (grado mayor arriba)"
        }
      }
    ]
  },
  "calculo-1/derivada": {
    "materia": "calculo-1",
    "tema": "derivada",
    "estado": "publicado",
    "subtemas": [
      {
        "id": "tangente",
        "nombre": "De la secante a la tangente"
      },
      {
        "id": "derivada",
        "nombre": "La derivada"
      }
    ],
    "piezas": [
      {
        "id": "c1-der-a01-tasa-promedio",
        "tipo": "aprender",
        "formato": "componente",
        "archivo": "piezas/v1-tasa-promedio.jsx",
        "nombre": "Tasa de cambio promedio",
        "concepto": "calculo-1/tasa-promedio",
        "subtema": "tangente",
        "orden": 1,
        "bases": [
          "calculo-1/pendiente",
          "calculo-1/notacion-funcional"
        ],
        "casoDelDia": false,
        "sala": false
      },
      {
        "id": "c1-der-h01-tasa-promedio",
        "tipo": "hacer",
        "formato": "componente",
        "archivo": "piezas/h01-tasa-promedio.jsx",
        "nombre": "Tasa promedio de la encuesta",
        "concepto": "calculo-1/tasa-promedio",
        "subtema": "tangente",
        "orden": 2,
        "bases": [
          "calculo-1/tasa-promedio",
          "calculo-1/pendiente"
        ],
        "casoDelDia": false,
        "sala": false,
        "dificultad": "facil",
        "fp": 10,
        "items": {
          "p1": "mes 1 a 3: 6 puntos por mes (sin dividir, al revés, en desorden)",
          "p2": "mes 2 a 6: 2 puntos por mes",
          "p3": "mes 5 a 8: −3 puntos por mes (signo)",
          "p4": "mes 3 a 7: 0 puntos por mes (sube y baja)"
        }
      },
      {
        "id": "c1-der-a02-tangente",
        "tipo": "aprender",
        "formato": "componente",
        "archivo": "piezas/v2-tangente.jsx",
        "nombre": "De la secante a la tangente",
        "concepto": "calculo-1/recta-tangente",
        "subtema": "tangente",
        "orden": 3,
        "bases": [
          "calculo-1/tasa-promedio",
          "calculo-1/limite"
        ],
        "casoDelDia": false,
        "sala": false
      },
      {
        "id": "c1-der-a03-definicion",
        "tipo": "aprender",
        "formato": "componente",
        "archivo": "piezas/v3-definicion.jsx",
        "nombre": "Definición de derivada",
        "concepto": "calculo-1/definicion-derivada",
        "subtema": "derivada",
        "orden": 4,
        "bases": [
          "calculo-1/recta-tangente",
          "calculo-1/limite-factorizar"
        ],
        "casoDelDia": false,
        "sala": false
      },
      {
        "id": "c1-der-h02-deriva-definicion",
        "tipo": "hacer",
        "formato": "componente",
        "archivo": "piezas/h02-deriva-definicion.jsx",
        "nombre": "Deriva con la definición",
        "concepto": "calculo-1/definicion-derivada",
        "subtema": "derivada",
        "orden": 5,
        "bases": [
          "calculo-1/definicion-derivada",
          "calculo-1/notacion-funcional"
        ],
        "casoDelDia": false,
        "sala": false,
        "dificultad": "dificil",
        "fp": 50,
        "items": {
          "d1": "f(x) = x² + 4x con tres pasos dados: 2x + 4 (quedó una h, se borró 4h/h)",
          "d2": "B(t) = 30 + 10t − t² con el primer paso: 10 − 2t (constante, 2th, E-V2)",
          "d3": "C(x) = 2x² − 3x + 5 sin pasos: 4x − 3 ((x + h)² = x² + h²)"
        }
      },
      {
        "id": "c1-der-a04-interpretacion",
        "tipo": "aprender",
        "formato": "componente",
        "archivo": "piezas/v4-interpretacion.jsx",
        "nombre": "La derivada como razón de cambio",
        "concepto": "calculo-1/razon-instantanea",
        "subtema": "derivada",
        "orden": 6,
        "bases": [
          "calculo-1/definicion-derivada"
        ],
        "casoDelDia": false,
        "sala": false
      },
      {
        "id": "c1-der-h03-que-dice",
        "tipo": "hacer",
        "formato": "componente",
        "archivo": "piezas/h03-que-dice.jsx",
        "nombre": "¿Qué dice B′?",
        "concepto": "calculo-1/razon-instantanea",
        "subtema": "derivada",
        "orden": 7,
        "bases": [
          "calculo-1/razon-instantanea",
          "calculo-1/definicion-derivada"
        ],
        "casoDelDia": true,
        "sala": true,
        "dificultad": "medio",
        "fp": 25,
        "items": {
          "q1": "B′(3) = 4: sube a 4 puntos por mes (E-V1: no es B(3))",
          "q2": "B′(7) = −4: baja a 4 puntos por mes (signo)",
          "q3": "B′(5) = 0: ni sube ni baja (no es «0 %» ni «sin dato»)",
          "q4": "C′(2) = 5: millones por valla con 2 vallas (no es C(2) ni la tasa promedio)"
        },
        "preguntas": [
          {
            "consigna": "Eres analista de datos de la campaña. B(t) es la aprobación en %, con t en meses, y el informe dice B′(3) = 4. ¿Qué dice ese dato?",
            "opciones": [
              "En el mes 3, la aprobación sube a 4 puntos por mes.",
              "En el mes 3, la aprobación es del 4 %.",
              "Del mes 0 al mes 3, la aprobación subió 4 puntos.",
              "En el mes 4, la aprobación es del 3 %."
            ],
            "correcta": 0,
            "retro": "B′ es qué tan rápido cambia, no el valor: 4 puntos por mes en el mes 3."
          },
          {
            "consigna": "Eres analista de datos de la campaña. B(t) es la aprobación en %, con t en meses, y el informe dice B′(7) = −4. ¿Qué dice ese dato?",
            "opciones": [
              "En el mes 7, la aprobación baja a 4 puntos por mes.",
              "En el mes 7, la aprobación es del −4 %.",
              "En el mes 7, la aprobación sube a 4 puntos por mes.",
              "Del mes 7 al mes 11, la aprobación bajó 4 puntos."
            ],
            "correcta": 0,
            "retro": "El signo menos dice que baja: 4 puntos por mes, justo en el mes 7."
          },
          {
            "consigna": "Eres analista de datos de la campaña. B(t) es la aprobación en %, con t en meses; B(5) = 55 y B′(5) = 0. ¿Qué dice B′(5) = 0?",
            "opciones": [
              "En el mes 5, la aprobación ni sube ni baja.",
              "En el mes 5, la aprobación es del 0 %.",
              "Del mes 0 al mes 5, la aprobación no cambió.",
              "En el mes 5, la encuesta no tiene ningún dato."
            ],
            "correcta": 0,
            "retro": "La aprobación es 55 %; B′(5) = 0 dice que en ese mes está quieta."
          },
          {
            "consigna": "Eres analista de datos de la campaña. C(x) es el costo en millones de x vallas, y el informe dice C′(2) = 5. ¿Qué dice ese dato?",
            "opciones": [
              "Con 2 vallas, el costo crece a 5 millones por valla.",
              "Con 2 vallas, el costo total es de 5 millones.",
              "Con 5 vallas, el costo crece a 2 millones por valla.",
              "La segunda valla cuesta 5 millones más que la primera."
            ],
            "correcta": 0,
            "retro": "C′(2) se lee en millones por valla, justo con 2 vallas."
          }
        ]
      },
      {
        "id": "c1-der-a05-derivada-funcion",
        "tipo": "aprender",
        "formato": "componente",
        "archivo": "piezas/v5-derivada-funcion.jsx",
        "nombre": "La derivada como función",
        "concepto": "calculo-1/derivada-funcion",
        "subtema": "derivada",
        "orden": 8,
        "bases": [
          "calculo-1/razon-instantanea",
          "calculo-1/creciente-decreciente"
        ],
        "casoDelDia": false,
        "sala": false
      },
      {
        "id": "c1-der-h04-empareja",
        "tipo": "hacer",
        "formato": "componente",
        "archivo": "piezas/h04-empareja.jsx",
        "nombre": "Empareja f con f′",
        "concepto": "calculo-1/derivada-funcion",
        "subtema": "derivada",
        "orden": 9,
        "bases": [
          "calculo-1/derivada-funcion",
          "calculo-1/creciente-decreciente"
        ],
        "casoDelDia": false,
        "sala": false,
        "dificultad": "medio",
        "fp": 25,
        "items": {
          "t1": "campaña: B con cima → recta que baja; gasto recto → constante; costo con fondo → recta que sube",
          "t2": "sin cuento: cúbica → parábola; parábola con cima → recta (f′ no se parece a f); constante → 0"
        }
      },
      {
        "id": "c1-der-a06-derivabilidad",
        "tipo": "aprender",
        "formato": "componente",
        "archivo": "piezas/v6-derivabilidad.jsx",
        "nombre": "Dónde no hay derivada",
        "concepto": "calculo-1/derivabilidad",
        "subtema": "derivada",
        "orden": 10,
        "bases": [
          "calculo-1/derivada-funcion",
          "calculo-1/limites-laterales"
        ],
        "casoDelDia": false,
        "sala": false
      },
      {
        "id": "c1-der-h05-derivable",
        "tipo": "hacer",
        "formato": "componente",
        "archivo": "piezas/h05-derivable.jsx",
        "nombre": "¿Derivable aquí?",
        "concepto": "calculo-1/derivabilidad",
        "subtema": "derivada",
        "orden": 11,
        "bases": [
          "calculo-1/derivabilidad",
          "calculo-1/limites-laterales"
        ],
        "casoDelDia": false,
        "sala": false,
        "dificultad": "medio",
        "fp": 25,
        "items": {
          "c1": "aprobación del año: pico (debate) y salto (escándalo) sin derivada; arranque y fondo suaves con derivada",
          "c2": "g(x) = 2∛(x − 1) + |x + 1|: pico continuo (E-V4) y tangente vertical sin derivada; dos puntos suaves"
        }
      }
    ]
  },
  "calculo-1/reglas-derivacion": {
    "materia": "calculo-1",
    "tema": "reglas-derivacion",
    "estado": "publicado",
    "subtemas": [
      {
        "id": "basicas",
        "nombre": "Reglas básicas"
      },
      {
        "id": "combinar",
        "nombre": "Producto, cociente y cadena"
      },
      {
        "id": "especiales",
        "nombre": "Implícita, logaritmos y estrategia"
      }
    ],
    "piezas": [
      {
        "id": "c1-reg-a01-potencia",
        "tipo": "aprender",
        "formato": "componente",
        "archivo": "piezas/g1-potencia.jsx",
        "nombre": "Regla de la potencia",
        "concepto": "calculo-1/regla-potencia",
        "subtema": "basicas",
        "orden": 1,
        "bases": [
          "calculo-1/definicion-derivada"
        ],
        "casoDelDia": false,
        "sala": false
      },
      {
        "id": "c1-reg-a02-exponencial",
        "tipo": "aprender",
        "formato": "componente",
        "archivo": "piezas/g2-exponencial.jsx",
        "nombre": "Derivada de la exponencial",
        "concepto": "calculo-1/derivada-exponencial",
        "subtema": "basicas",
        "orden": 2,
        "bases": [
          "calculo-1/regla-potencia",
          "calculo-1/numero-e"
        ],
        "casoDelDia": false,
        "sala": false
      },
      {
        "id": "c1-reg-h01-deriva-rapido",
        "tipo": "hacer",
        "formato": "componente",
        "archivo": "piezas/h01-deriva-rapido.jsx",
        "nombre": "Deriva rápido",
        "concepto": "calculo-1/regla-potencia",
        "subtema": "basicas",
        "orden": 3,
        "bases": [
          "calculo-1/regla-potencia",
          "calculo-1/derivada-exponencial"
        ],
        "casoDelDia": false,
        "sala": false,
        "dificultad": "facil",
        "fp": 10,
        "items": {
          "r1": "x⁴ → 4x³ (E: 4x⁴)",
          "r2": "5x³ − 2x + 8 → 15x² − 2 (constante como 1 o dejarla)",
          "r3": "√x → 1/(2√x) (exponente ½)",
          "r4": "eˣ + x² → eˣ + 2x (E-G4)",
          "r5": "4eˣ − 3/x → 4eˣ + 3/x² (signo del exponente negativo)"
        }
      },
      {
        "id": "c1-reg-a03-producto",
        "tipo": "aprender",
        "formato": "componente",
        "archivo": "piezas/g3-producto.jsx",
        "nombre": "Regla del producto",
        "concepto": "calculo-1/regla-producto",
        "subtema": "combinar",
        "orden": 4,
        "bases": [
          "calculo-1/regla-potencia"
        ],
        "casoDelDia": false,
        "sala": false
      },
      {
        "id": "c1-reg-h02-error-producto",
        "tipo": "hacer",
        "formato": "componente",
        "archivo": "piezas/h02-error-producto.jsx",
        "nombre": "Encuentra el error del producto",
        "concepto": "calculo-1/regla-producto",
        "subtema": "combinar",
        "orden": 5,
        "bases": [
          "calculo-1/regla-producto",
          "calculo-1/regla-potencia",
          "calculo-1/derivada-exponencial"
        ],
        "casoDelDia": false,
        "sala": false,
        "dificultad": "medio",
        "fp": 25,
        "items": {
          "b1": "x²·eˣ: (fg)′ = f′g′ (E-G1), error al final",
          "b2": "x³(2x + 1): E-G1, se comprueba distribuyendo (11 en x = 1)",
          "b3": "(x² + 1)(x² − 1): solo una franja, f′g; da 4x³"
        }
      },
      {
        "id": "c1-reg-a04-cociente",
        "tipo": "aprender",
        "formato": "componente",
        "archivo": "piezas/g4-cociente.jsx",
        "nombre": "Regla del cociente",
        "concepto": "calculo-1/regla-cociente",
        "subtema": "combinar",
        "orden": 6,
        "bases": [
          "calculo-1/regla-producto"
        ],
        "casoDelDia": false,
        "sala": false
      },
      {
        "id": "c1-reg-h03-producto-cociente",
        "tipo": "hacer",
        "formato": "componente",
        "archivo": "piezas/h03-producto-cociente.jsx",
        "nombre": "Producto y cociente",
        "concepto": "calculo-1/regla-cociente",
        "subtema": "combinar",
        "orden": 7,
        "bases": [
          "calculo-1/regla-producto",
          "calculo-1/regla-cociente",
          "calculo-1/derivada-exponencial"
        ],
        "casoDelDia": false,
        "sala": false,
        "dificultad": "medio",
        "fp": 25,
        "items": {
          "p1": "x·eˣ → eˣ + x·eˣ (E-G1: eˣ)",
          "p2": "x²/(x + 1) → (x² + 2x)/(x + 1)² (E-G2: 2x; orden; sin g²)",
          "p3": "eˣ/x → (x·eˣ − eˣ)/x² (E-G2: eˣ)",
          "p4": "(x + 1)/(x − 1) → −2/(x − 1)², sin molde"
        }
      },
      {
        "id": "c1-reg-a05-trigonometricas",
        "tipo": "aprender",
        "formato": "componente",
        "archivo": "piezas/g5-trigonometricas.jsx",
        "nombre": "Derivadas de seno y coseno",
        "concepto": "calculo-1/derivada-trigonometrica",
        "subtema": "basicas",
        "orden": 8,
        "bases": [
          "calculo-1/derivada-funcion"
        ],
        "casoDelDia": false,
        "sala": false
      },
      {
        "id": "c1-reg-a06-cadena",
        "tipo": "aprender",
        "formato": "componente",
        "archivo": "piezas/g6-cadena.jsx",
        "nombre": "Regla de la cadena",
        "concepto": "calculo-1/regla-cadena",
        "subtema": "combinar",
        "orden": 9,
        "bases": [
          "calculo-1/regla-potencia",
          "calculo-1/composicion"
        ],
        "casoDelDia": false,
        "sala": false
      },
      {
        "id": "c1-reg-h04-afuera-adentro",
        "tipo": "hacer",
        "formato": "componente",
        "archivo": "piezas/h04-afuera-adentro.jsx",
        "nombre": "Afuera y adentro",
        "concepto": "calculo-1/regla-cadena",
        "subtema": "combinar",
        "orden": 10,
        "bases": [
          "calculo-1/regla-cadena",
          "calculo-1/composicion",
          "calculo-1/regla-potencia"
        ],
        "casoDelDia": false,
        "sala": false,
        "dificultad": "medio",
        "fp": 25,
        "items": {
          "c1": "(2x + 5)³ → 6(2x + 5)², afuera dado (E-G3)",
          "c2": "e^(4x) → 4e^(4x), afuera dado (E-G3, E-G4)",
          "c3": "√(x² + 9) → x/√(x² + 9), solo nombres (a la vez)",
          "c4": "(x² − 3x)⁵ → 5(x² − 3x)⁴(2x − 3), sin pistas"
        }
      },
      {
        "id": "c1-reg-h05-error-cadena",
        "tipo": "hacer",
        "formato": "componente",
        "archivo": "piezas/h05-error-cadena.jsx",
        "nombre": "Encuentra el error de la cadena",
        "concepto": "calculo-1/regla-cadena",
        "subtema": "combinar",
        "orden": 11,
        "bases": [
          "calculo-1/regla-cadena",
          "calculo-1/derivada-exponencial"
        ],
        "casoDelDia": false,
        "sala": false,
        "dificultad": "medio",
        "fp": 25,
        "items": {
          "e1": "(4x − 3)³: olvidó ·4 (E-G3); 12 y no 3 en x = 1",
          "e2": "e^(x²): multiplicó por u y no por u′",
          "e3": "√(1 + 4x): derivó adentro y afuera a la vez (error arriba)"
        }
      },
      {
        "id": "c1-reg-a07-implicita",
        "tipo": "aprender",
        "formato": "componente",
        "archivo": "piezas/g7-implicita.jsx",
        "nombre": "Derivación implícita",
        "concepto": "calculo-1/derivacion-implicita",
        "subtema": "especiales",
        "orden": 12,
        "bases": [
          "calculo-1/regla-cadena"
        ],
        "casoDelDia": false,
        "sala": false
      },
      {
        "id": "c1-reg-h06-y-escondida",
        "tipo": "hacer",
        "formato": "componente",
        "archivo": "piezas/h06-y-escondida.jsx",
        "nombre": "La y escondida",
        "concepto": "calculo-1/derivacion-implicita",
        "subtema": "especiales",
        "orden": 13,
        "bases": [
          "calculo-1/derivacion-implicita",
          "calculo-1/regla-cadena",
          "calculo-1/regla-producto"
        ],
        "casoDelDia": false,
        "sala": false,
        "dificultad": "dificil",
        "fp": 50,
        "items": {
          "y1": "x² + y² = 100 → −x/y (E-G5: −1)",
          "y2": "xy = 12 → −y/x (producto; E-G1: 0)",
          "y3": "x³ + y³ = 9 → −x²/y²",
          "y4": "x² + xy + y² = 7 → −(2x + y)/(x + 2y) (olvidar el producto xy)"
        }
      },
      {
        "id": "c1-reg-a08-logaritmo",
        "tipo": "aprender",
        "formato": "componente",
        "archivo": "piezas/g8-logaritmo.jsx",
        "nombre": "Derivada del logaritmo",
        "concepto": "calculo-1/derivada-logaritmo",
        "subtema": "especiales",
        "orden": 14,
        "bases": [
          "calculo-1/regla-cadena",
          "calculo-1/leyes-logaritmos"
        ],
        "casoDelDia": false,
        "sala": false
      },
      {
        "id": "c1-reg-a09-estrategia",
        "tipo": "aprender",
        "formato": "componente",
        "archivo": "piezas/g9-estrategia.jsx",
        "nombre": "¿Qué regla uso?",
        "concepto": "calculo-1/reglas-derivacion",
        "subtema": "especiales",
        "orden": 15,
        "bases": [
          "calculo-1/regla-producto",
          "calculo-1/regla-cociente",
          "calculo-1/regla-cadena",
          "calculo-1/derivada-logaritmo"
        ],
        "casoDelDia": false,
        "sala": false
      },
      {
        "id": "c1-reg-h07-que-regla",
        "tipo": "hacer",
        "formato": "componente",
        "archivo": "piezas/h07-que-regla.jsx",
        "nombre": "¿Qué regla uso?",
        "concepto": "calculo-1/reglas-derivacion",
        "subtema": "especiales",
        "orden": 16,
        "bases": [
          "calculo-1/reglas-derivacion",
          "calculo-1/regla-producto",
          "calculo-1/regla-cociente",
          "calculo-1/regla-cadena",
          "calculo-1/derivada-logaritmo"
        ],
        "casoDelDia": true,
        "sala": true,
        "dificultad": "medio",
        "fp": 25,
        "items": {
          "q1": "eˣ + x⁵: básicas, término a término",
          "q2": "(x² + 1)⁷: cadena (no la potencia sola)",
          "q3": "x³ ln x: producto",
          "q4": "sen x / x: cociente",
          "q5": "x^(3x): derivación logarítmica (E-G6)"
        },
        "preguntas": [
          {
            "consigna": "Eres analista de datos de la campaña y debes derivar f(x) = (x² + 1)⁷. ¿Qué regla usas primero?",
            "opciones": [
              "La regla de la cadena.",
              "La regla de la potencia sola: 7(x² + 1)⁶.",
              "La regla del producto.",
              "La regla del cociente."
            ],
            "correcta": 0,
            "retro": "«A la 7» va por fuera y x² + 1 por dentro: cadena, y luego ·2x."
          },
          {
            "consigna": "Eres analista de datos de la campaña y debes derivar h(x) = x³·ln x. ¿Qué regla usas primero?",
            "opciones": [
              "La regla del producto.",
              "La regla de la cadena.",
              "La regla del cociente.",
              "Derivar término a término."
            ],
            "correcta": 0,
            "retro": "x³ y ln x son dos factores que cambian con x: producto."
          },
          {
            "consigna": "Eres analista de datos de la campaña y debes derivar k(x) = sen x / x. ¿Qué regla usas primero?",
            "opciones": [
              "La regla del cociente.",
              "La regla de la cadena.",
              "Derivar arriba y abajo por separado.",
              "La derivación logarítmica."
            ],
            "correcta": 0,
            "retro": "Arriba sen x, abajo x: se dividen, así que cociente."
          },
          {
            "consigna": "Eres analista de datos de la campaña y debes derivar m(x) = x^(3x), con x > 0. ¿Qué regla usas primero?",
            "opciones": [
              "La derivación logarítmica.",
              "La regla de la potencia: 3x·x^(3x − 1).",
              "La regla de la exponencial: x^(3x) tal cual.",
              "La regla del producto."
            ],
            "correcta": 0,
            "retro": "La x está en la base y en el exponente: se saca ln primero."
          }
        ]
      },
      {
        "id": "c1-reg-h08-mezclado",
        "tipo": "hacer",
        "formato": "componente",
        "archivo": "piezas/h08-mezclado.jsx",
        "nombre": "Mezclado de reglas",
        "concepto": "calculo-1/reglas-derivacion",
        "subtema": "especiales",
        "orden": 17,
        "bases": [
          "calculo-1/reglas-derivacion",
          "calculo-1/derivada-trigonometrica",
          "calculo-1/derivada-logaritmo",
          "calculo-1/regla-cadena",
          "calculo-1/regla-producto",
          "calculo-1/regla-cociente"
        ],
        "casoDelDia": false,
        "sala": false,
        "dificultad": "dificil",
        "fp": 50,
        "items": {
          "m1": "3x⁴ − 5x + 2 → 12x³ − 5 (básicas)",
          "m2": "cos(3x) → −3 sen(3x) (cadena y signo)",
          "m3": "x² sen x → 2x sen x + x² cos x (producto)",
          "m4": "x/eˣ → (1 − x)/eˣ (cociente)",
          "m5": "ln(5x) → 1/x (cadena con ln)",
          "m6": "x^(2x) → x^(2x)(2 ln x + 2) (logarítmica, E-G6)"
        }
      }
    ]
  },
  "calculo-1/razones-de-cambio": {
    "materia": "calculo-1",
    "tema": "razones-de-cambio",
    "estado": "publicado",
    "subtemas": [
      {
        "id": "contexto",
        "nombre": "Razones de cambio en contexto"
      },
      {
        "id": "marginal",
        "nombre": "Análisis marginal"
      }
    ],
    "piezas": [
      {
        "id": "c1-raz-a01-razon",
        "tipo": "aprender",
        "formato": "componente",
        "archivo": "piezas/z1-razon.jsx",
        "nombre": "Razón de cambio en contexto",
        "concepto": "calculo-1/razon-de-cambio",
        "subtema": "contexto",
        "orden": 1,
        "bases": [
          "calculo-1/razon-instantanea"
        ],
        "casoDelDia": false,
        "sala": false
      },
      {
        "id": "c1-raz-h01-ritmo",
        "tipo": "hacer",
        "formato": "componente",
        "archivo": "piezas/h01-ritmo.jsx",
        "nombre": "¿A qué ritmo crece?",
        "concepto": "calculo-1/razon-de-cambio",
        "subtema": "contexto",
        "orden": 2,
        "bases": [
          "calculo-1/razon-de-cambio",
          "calculo-1/razon-instantanea"
        ],
        "casoDelDia": false,
        "sala": false,
        "dificultad": "medio",
        "fp": 25,
        "items": {
          "r1": "inscritos N′(3) = 12 miles de beneficiarios por semana (N(3), exponente)",
          "r2": "gasto G′(4) = 44 millones por semana (G(4), falta el 20)",
          "r3": "aprobación S′(6) = −2 puntos por mes (signo)",
          "r4": "tiempo de viaje T′(3) = −8 minutos por ruta (potencia negativa, signo)"
        }
      },
      {
        "id": "c1-raz-a02-costo-marginal",
        "tipo": "aprender",
        "formato": "componente",
        "archivo": "piezas/z2-costo-marginal.jsx",
        "nombre": "Costo marginal",
        "concepto": "calculo-1/costo-marginal",
        "subtema": "marginal",
        "orden": 3,
        "bases": [
          "calculo-1/razon-de-cambio"
        ],
        "casoDelDia": false,
        "sala": false
      },
      {
        "id": "c1-raz-h02-uno-mas",
        "tipo": "hacer",
        "formato": "componente",
        "archivo": "piezas/h02-uno-mas.jsx",
        "nombre": "Mil beneficiarios más",
        "concepto": "calculo-1/costo-marginal",
        "subtema": "marginal",
        "orden": 4,
        "bases": [
          "calculo-1/costo-marginal",
          "calculo-1/razon-de-cambio"
        ],
        "casoDelDia": false,
        "sala": false,
        "dificultad": "medio",
        "fp": 25,
        "items": {
          "m1": "K′(10) = 16 (E-Z2: no es K(10) = 182; no es el exacto 16,5)",
          "m2": "K′(20) = 26 (no es el promedio 19,6)",
          "m3": "de 30 a 31 mil ≈ K′(30) = 36 (no K′(31))",
          "m4": "K′(q) = 30 → q = 24 (problema inverso)"
        }
      },
      {
        "id": "c1-raz-a03-utilidad-marginal",
        "tipo": "aprender",
        "formato": "componente",
        "archivo": "piezas/z3-utilidad-marginal.jsx",
        "nombre": "Ingreso y utilidad marginal",
        "concepto": "calculo-1/ingreso-utilidad-marginal",
        "subtema": "marginal",
        "orden": 5,
        "bases": [
          "calculo-1/costo-marginal"
        ],
        "casoDelDia": false,
        "sala": false
      },
      {
        "id": "c1-raz-a04-promedio",
        "tipo": "aprender",
        "formato": "componente",
        "archivo": "piezas/z4-promedio.jsx",
        "nombre": "Costo promedio y marginal",
        "concepto": "calculo-1/costo-promedio",
        "subtema": "marginal",
        "orden": 6,
        "bases": [
          "calculo-1/costo-marginal"
        ],
        "casoDelDia": false,
        "sala": false
      },
      {
        "id": "c1-raz-h03-encuentra-error",
        "tipo": "hacer",
        "formato": "componente",
        "archivo": "piezas/h03-encuentra-error.jsx",
        "nombre": "Encuentra el error",
        "concepto": "calculo-1/costo-promedio",
        "subtema": "marginal",
        "orden": 7,
        "bases": [
          "calculo-1/costo-promedio",
          "calculo-1/costo-marginal"
        ],
        "casoDelDia": false,
        "sala": false,
        "dificultad": "medio",
        "fp": 25,
        "items": {
          "b1": "E-Z1: K′(10) = k(10) → K′(10) = 16",
          "b2": "E-Z2: K′(20) = 26 como costo de los 20 mil → el mil 21",
          "b3": "marginal 14 < promedio 19 → el promedio baja",
          "b4": "E-Z1: promedio con el marginal → k(16) = 296/16 = 18,5 (error en el renglón del medio)"
        }
      },
      {
        "id": "c1-raz-a05-leer-tasa",
        "tipo": "aprender",
        "formato": "componente",
        "archivo": "piezas/z5-leer-tasa.jsx",
        "nombre": "Leer la tasa en una frase",
        "concepto": "calculo-1/interpretar-derivada",
        "subtema": "contexto",
        "orden": 8,
        "bases": [
          "calculo-1/razon-de-cambio",
          "calculo-1/costo-marginal"
        ],
        "casoDelDia": false,
        "sala": false
      },
      {
        "id": "c1-raz-h04-frase",
        "tipo": "hacer",
        "formato": "componente",
        "archivo": "piezas/h04-frase.jsx",
        "nombre": "Escribe la frase",
        "concepto": "calculo-1/interpretar-derivada",
        "subtema": "contexto",
        "orden": 9,
        "bases": [
          "calculo-1/interpretar-derivada",
          "calculo-1/razon-de-cambio"
        ],
        "casoDelDia": false,
        "sala": false,
        "dificultad": "medio",
        "fp": 25,
        "items": {
          "f1": "K′(10) = 16: con 10 mil, el costo aumenta a razón de 16 millones por cada mil (no 182, unidades)",
          "f2": "S′(6) = −2: disminuye a razón de 2 puntos por mes (signo doble)",
          "f3": "T′(3) = −8: el tiempo disminuye a razón de 8 minutos por ruta",
          "f4": "G′(4) = 44: el gasto aumenta a razón de 44 millones por semana (E-Z3)"
        }
      },
      {
        "id": "c1-raz-h05-cual-costo",
        "tipo": "hacer",
        "formato": "componente",
        "archivo": "piezas/h05-cual-costo.jsx",
        "nombre": "¿Marginal, promedio o total?",
        "concepto": "calculo-1/costo-promedio",
        "subtema": "marginal",
        "orden": 10,
        "bases": [
          "calculo-1/costo-marginal",
          "calculo-1/costo-promedio",
          "calculo-1/ingreso-utilidad-marginal"
        ],
        "casoDelDia": true,
        "sala": true,
        "dificultad": "facil",
        "fp": 10,
        "items": {
          "k1": "182 millones por los 10 mil: costo total (altura)",
          "k2": "18,2 por cada mil de los 10 mil: costo promedio (recta desde el origen)",
          "k3": "de 10 a 11 mil ≈ 16: costo marginal (tangente)",
          "k4": "con 20 mil crece a razón de 26 por mil: costo marginal"
        },
        "preguntas": [
          {
            "consigna": "Eres analista del subsidio de transporte. Atender q miles de beneficiarios cuesta K(q) = 72 + 6q + 0,5q² millones. El informe dice: «Atender a los 10 mil beneficiarios cuesta 182 millones». ¿Qué costo es?",
            "opciones": [
              "Costo total K(q)",
              "Costo promedio k(q)",
              "Costo marginal K′(q)",
              "Ingreso marginal I′(q)"
            ],
            "correcta": 0,
            "retro": "Es lo que cuestan todos juntos: K(10) = 182."
          },
          {
            "consigna": "Eres analista del subsidio de transporte. Atender q miles de beneficiarios cuesta K(q) = 72 + 6q + 0,5q² millones. El informe dice: «Repartido entre los 10 mil, cada mil salió en 18,2 millones». ¿Qué costo es?",
            "opciones": [
              "Costo total K(q)",
              "Costo promedio k(q)",
              "Costo marginal K′(q)",
              "Ingreso marginal I′(q)"
            ],
            "correcta": 1,
            "retro": "Reparte el total entre q: k(10) = 182 ÷ 10 = 18,2."
          },
          {
            "consigna": "Eres analista del subsidio de transporte. Atender q miles de beneficiarios cuesta K(q) = 72 + 6q + 0,5q² millones. El informe dice: «Pasar de 10 mil a 11 mil sumará cerca de 16 millones». ¿Qué costo es?",
            "opciones": [
              "Costo total K(q)",
              "Costo promedio k(q)",
              "Costo marginal K′(q)",
              "Ingreso marginal I′(q)"
            ],
            "correcta": 2,
            "retro": "Es el costo aproximado del mil siguiente: K′(10) = 16."
          },
          {
            "consigna": "Eres analista del subsidio de transporte. Atender q miles de beneficiarios cuesta K(q) = 72 + 6q + 0,5q² millones. El informe dice: «Con 20 mil, el costo crece a razón de 26 millones por cada mil más». ¿Qué costo es?",
            "opciones": [
              "Costo total K(q)",
              "Costo promedio k(q)",
              "Costo marginal K′(q)",
              "Ingreso marginal I′(q)"
            ],
            "correcta": 2,
            "retro": "«A razón de… por cada mil más» es la derivada: K′(20) = 26."
          }
        ]
      }
    ]
  },
  "calculo-1/optimizacion": {
    "materia": "calculo-1",
    "tema": "optimizacion",
    "estado": "publicado",
    "subtemas": [
      {
        "id": "extremos",
        "nombre": "Extremos"
      },
      {
        "id": "forma",
        "nombre": "Forma de la curva"
      },
      {
        "id": "aplicaciones",
        "nombre": "Aplicaciones"
      }
    ],
    "piezas": [
      {
        "id": "c1-opt-a01-extremos",
        "tipo": "aprender",
        "formato": "componente",
        "archivo": "piezas/o1-extremos.jsx",
        "nombre": "Máximos, mínimos y números críticos",
        "concepto": "calculo-1/maximos-minimos",
        "subtema": "extremos",
        "orden": 1,
        "bases": [
          "calculo-1/derivada-funcion"
        ],
        "casoDelDia": false,
        "sala": false
      },
      {
        "id": "c1-opt-a02-intervalo-cerrado",
        "tipo": "aprender",
        "formato": "componente",
        "archivo": "piezas/o2-intervalo-cerrado.jsx",
        "nombre": "Método del intervalo cerrado",
        "concepto": "calculo-1/intervalo-cerrado",
        "subtema": "extremos",
        "orden": 2,
        "bases": [
          "calculo-1/maximos-minimos"
        ],
        "casoDelDia": false,
        "sala": false
      },
      {
        "id": "c1-opt-h01-encuentra-maximo",
        "tipo": "hacer",
        "formato": "componente",
        "archivo": "piezas/h01-encuentra-maximo.jsx",
        "nombre": "Encuentra el máximo",
        "concepto": "calculo-1/intervalo-cerrado",
        "subtema": "extremos",
        "orden": 3,
        "bases": [
          "calculo-1/maximos-minimos",
          "calculo-1/intervalo-cerrado"
        ],
        "casoDelDia": false,
        "sala": false,
        "dificultad": "medio",
        "fp": 25,
        "items": {
          "m1": "I(p) = 12p − p² en [0, 10]: crítico adentro, p = 6, I = 36",
          "m2": "mismo I en [0, 4]: crítico 6 fuera, máximo en el borde p = 4, I = 32 (E-O2)",
          "m3": "g(m) = m³ − 6m² + 9m + 2 en [0, 5]: pico local en 1, absoluto en el borde m = 5, g = 22 (E-O1)"
        }
      },
      {
        "id": "c1-opt-h02-encuentra-error",
        "tipo": "hacer",
        "formato": "componente",
        "archivo": "piezas/h02-encuentra-error.jsx",
        "nombre": "Encuentra el error",
        "concepto": "calculo-1/maximos-minimos",
        "subtema": "extremos",
        "orden": 4,
        "bases": [
          "calculo-1/maximos-minimos",
          "calculo-1/intervalo-cerrado"
        ],
        "casoDelDia": false,
        "sala": false,
        "dificultad": "medio",
        "fp": 25,
        "items": {
          "t1": "E-O1: T′(1) = 0 ⇒ máximo; T′ = 3(m − 1)² ≥ 0, no hay extremo",
          "t2": "E-O2: crítico p = 6 fuera de [0, 4]; máximo en el borde I(4) = 32",
          "t3": "crítico donde f′ no existe: E(x) = |x − 3| + 1, mínimo E(3) = 1"
        }
      },
      {
        "id": "c1-opt-a03-crece-decrece",
        "tipo": "aprender",
        "formato": "componente",
        "archivo": "piezas/o3-crece-decrece.jsx",
        "nombre": "Crece y decrece con f′",
        "concepto": "calculo-1/primera-derivada",
        "subtema": "forma",
        "orden": 5,
        "bases": [
          "calculo-1/maximos-minimos",
          "calculo-1/desigualdad-signo"
        ],
        "casoDelDia": false,
        "sala": false
      },
      {
        "id": "c1-opt-a04-concavidad",
        "tipo": "aprender",
        "formato": "componente",
        "archivo": "piezas/o4-concavidad.jsx",
        "nombre": "Concavidad y puntos de inflexión",
        "concepto": "calculo-1/concavidad",
        "subtema": "forma",
        "orden": 6,
        "bases": [
          "calculo-1/primera-derivada"
        ],
        "casoDelDia": false,
        "sala": false
      },
      {
        "id": "c1-opt-a05-segunda-derivada",
        "tipo": "aprender",
        "formato": "componente",
        "archivo": "piezas/o5-segunda-derivada.jsx",
        "nombre": "Prueba de la segunda derivada",
        "concepto": "calculo-1/segunda-derivada",
        "subtema": "forma",
        "orden": 7,
        "bases": [
          "calculo-1/concavidad"
        ],
        "casoDelDia": false,
        "sala": false
      },
      {
        "id": "c1-opt-h03-empareja",
        "tipo": "hacer",
        "formato": "componente",
        "archivo": "piezas/h03-empareja.jsx",
        "nombre": "Empareja f, f′ y f″",
        "concepto": "calculo-1/concavidad",
        "subtema": "forma",
        "orden": 8,
        "bases": [
          "calculo-1/primera-derivada",
          "calculo-1/concavidad"
        ],
        "casoDelDia": false,
        "sala": false,
        "dificultad": "dificil",
        "fp": 50,
        "items": {
          "g1": "−x² + 4x: f′ = −2x + 4 (no f otra vez), f″ = −2",
          "g2": "x³/3 − 4x: f′ = x² − 4, f″ = 2x (E-O3: cóncava hacia arriba no es creciente)",
          "g3": "6/(1 + x²): f′ cambia de + a −, f″ con dos inflexiones"
        }
      },
      {
        "id": "c1-opt-a06-lhospital",
        "tipo": "aprender",
        "formato": "componente",
        "archivo": "piezas/o6-lhospital.jsx",
        "nombre": "Formas indeterminadas y l'Hospital",
        "concepto": "calculo-1/lhospital",
        "subtema": "forma",
        "orden": 9,
        "bases": [
          "calculo-1/limite-factorizar",
          "calculo-1/regla-cociente"
        ],
        "casoDelDia": false,
        "sala": false
      },
      {
        "id": "c1-opt-h04-lhospital",
        "tipo": "hacer",
        "formato": "componente",
        "archivo": "piezas/h04-lhospital.jsx",
        "nombre": "¿Se puede usar l'Hospital?",
        "concepto": "calculo-1/lhospital",
        "subtema": "forma",
        "orden": 10,
        "bases": [
          "calculo-1/lhospital",
          "calculo-1/limite-factorizar"
        ],
        "casoDelDia": true,
        "sala": true,
        "dificultad": "medio",
        "fp": 25,
        "items": {
          "l1": "(x² − 4)/(x − 2), x → 2: 0/0, sí → 4",
          "l2": "(x² + 3)/(x + 1), x → 1: 4/2, no (E-O4: aplicarla sin indeterminación)",
          "l3": "(3x² + 1)/(x² + 5), x → ∞: ∞/∞, sí → 3",
          "l4": "(x + 1)/x², x → 0: 1/0, no es indeterminada → +∞"
        },
        "preguntas": [
          {
            "consigna": "Eres analista de la Secretaría de Hacienda. El pasante quiere aplicar la regla de l'Hospital a lím (x² − 4)/(x − 2) cuando x → 2. ¿Sirve l'Hospital?",
            "opciones": [
              "Sí: al sustituir da 0/0",
              "Sí: da ∞/∞",
              "No: al sustituir da un número",
              "No: da número/0, no es indeterminada"
            ],
            "correcta": 0,
            "retro": "Arriba 4 − 4 = 0 y abajo 2 − 2 = 0: es 0/0, sí aplica."
          },
          {
            "consigna": "Eres analista de la Secretaría de Hacienda. El pasante quiere aplicar la regla de l'Hospital a lím (x² + 3)/(x + 1) cuando x → 1. ¿Sirve l'Hospital?",
            "opciones": [
              "Sí: al sustituir da 0/0",
              "Sí: da ∞/∞",
              "No: al sustituir da un número",
              "No: da número/0, no es indeterminada"
            ],
            "correcta": 2,
            "retro": "Al sustituir da 4/2 = 2: no es indeterminado."
          },
          {
            "consigna": "Eres analista de la Secretaría de Hacienda. El pasante quiere aplicar la regla de l'Hospital a lím (3x² + 1)/(x² + 5) cuando x → ∞. ¿Sirve l'Hospital?",
            "opciones": [
              "Sí: al sustituir da 0/0",
              "Sí: da ∞/∞",
              "No: al sustituir da un número",
              "No: da número/0, no es indeterminada"
            ],
            "correcta": 1,
            "retro": "Arriba y abajo crecen sin fin: ∞/∞, sí aplica."
          },
          {
            "consigna": "Eres analista de la Secretaría de Hacienda. El pasante quiere aplicar la regla de l'Hospital a lím (x + 1)/x² cuando x → 0. ¿Sirve l'Hospital?",
            "opciones": [
              "Sí: al sustituir da 0/0",
              "Sí: da ∞/∞",
              "No: al sustituir da un número",
              "No: da número/0, no es indeterminada"
            ],
            "correcta": 3,
            "retro": "Da 1/0: no es indeterminada; el cociente crece sin fin."
          }
        ]
      },
      {
        "id": "c1-opt-a07-trazado",
        "tipo": "aprender",
        "formato": "componente",
        "archivo": "piezas/o7-trazado.jsx",
        "nombre": "Trazado de curvas",
        "concepto": "calculo-1/trazado-curvas",
        "subtema": "forma",
        "orden": 11,
        "bases": [
          "calculo-1/primera-derivada",
          "calculo-1/concavidad",
          "calculo-1/limite-infinito",
          "calculo-1/limite-al-infinito"
        ],
        "casoDelDia": false,
        "sala": false
      },
      {
        "id": "c1-opt-a08-optimizacion",
        "tipo": "aprender",
        "formato": "componente",
        "archivo": "piezas/o8-optimizacion.jsx",
        "nombre": "Optimización en gobierno y economía",
        "concepto": "calculo-1/optimizacion",
        "subtema": "aplicaciones",
        "orden": 12,
        "bases": [
          "calculo-1/intervalo-cerrado",
          "calculo-1/segunda-derivada",
          "calculo-1/costo-marginal"
        ],
        "casoDelDia": false,
        "sala": false
      },
      {
        "id": "c1-opt-h05-tasa-recaudo",
        "tipo": "hacer",
        "formato": "componente",
        "archivo": "piezas/h05-tasa-recaudo.jsx",
        "nombre": "La tasa que más recauda",
        "concepto": "calculo-1/optimizacion",
        "subtema": "aplicaciones",
        "orden": 13,
        "bases": [
          "calculo-1/intervalo-cerrado",
          "calculo-1/segunda-derivada"
        ],
        "casoDelDia": false,
        "sala": false,
        "dificultad": "dificil",
        "fp": 50,
        "items": {
          "s1": "R(t) = 8t − 0,2t² (paso dado): R′ = 0 en t = 20",
          "s2": "R(20) = 80 (no la tasa ni la base B(20) = 400)",
          "s3": "E-O5: verificar con R″ = −0,4 < 0, máximo",
          "s4": "C(f) = 2f + 200/f: mínimo en f = 10 (raíz positiva)"
        }
      },
      {
        "id": "c1-opt-a09-aversion-riesgo",
        "tipo": "aprender",
        "formato": "componente",
        "archivo": "piezas/o9-aversion-riesgo.jsx",
        "nombre": "Aversión al riesgo con la derivada",
        "concepto": "calculo-1/aversion-riesgo",
        "subtema": "aplicaciones",
        "orden": 14,
        "bases": [
          "calculo-1/concavidad"
        ],
        "casoDelDia": false,
        "sala": false
      },
      {
        "id": "c1-opt-h06-averso",
        "tipo": "hacer",
        "formato": "componente",
        "archivo": "piezas/h06-averso.jsx",
        "nombre": "¿Averso, neutral o amante?",
        "concepto": "calculo-1/aversion-riesgo",
        "subtema": "aplicaciones",
        "orden": 15,
        "bases": [
          "calculo-1/aversion-riesgo",
          "calculo-1/concavidad"
        ],
        "casoDelDia": false,
        "sala": false,
        "dificultad": "medio",
        "fp": 25,
        "items": {
          "u1": "10√x: u″ < 0, averso",
          "u2": "3x + 20: u″ = 0, neutral",
          "u3": "x²/100: u″ > 0, amante",
          "u4": "80 + x²/200: nivel alto pero convexa, amante (forma vs nivel)",
          "u5": "20 ln(x + 1): u″ < 0, averso"
        }
      },
      {
        "id": "c1-opt-h07-repaso-final",
        "tipo": "hacer",
        "formato": "componente",
        "archivo": "piezas/h07-repaso-final.jsx",
        "nombre": "Repaso final",
        "concepto": "calculo-1/optimizacion",
        "subtema": "aplicaciones",
        "orden": 16,
        "bases": [
          "calculo-1/pendiente",
          "calculo-1/desigualdad-valor-absoluto",
          "calculo-1/ecuacion-exponencial",
          "calculo-1/interes-compuesto",
          "calculo-1/limite-factorizar",
          "calculo-1/regla-potencia",
          "calculo-1/costo-marginal",
          "calculo-1/optimizacion"
        ],
        "casoDelDia": false,
        "sala": false,
        "dificultad": "dificil",
        "fp": 50,
        "items": {
          "v1": "T2 pendiente entre (2, 10) y (6, 30) = 5",
          "v2": "T1 |P − 50| ≤ 8: el más alto, 58",
          "v3": "T5 2ⁿ = 32: n = 5",
          "v4": "T6 1000 · 1,1² = 1210",
          "v5": "T7 lím (x² − 9)/(x − 3), x → 3 = 6",
          "v6": "T8–T9 D(t) = t³: D′(2) = 12",
          "v7": "T10 C(q) = 50 + 4q + q²: C′(5) = 14",
          "v8": "T11 S(t) = 6t − t²: máximo en t = 3"
        }
      }
    ]
  },
  "fundamentos/bases": {
    "materia": "fundamentos",
    "tema": "bases",
    "estado": "preparacion",
    "subtemas": [
      {
        "id": "bases",
        "nombre": "Las siete bases"
      }
    ],
    "piezas": [
      {
        "id": "fun-bas-a01-igualdad",
        "tipo": "aprender",
        "formato": "ficha",
        "nombre": "Qué es una igualdad",
        "concepto": "fundamentos/igualdad",
        "subtema": "bases",
        "orden": 1,
        "bases": [],
        "casoDelDia": false,
        "sala": false
      },
      {
        "id": "fun-bas-a02-operaciones",
        "tipo": "aprender",
        "formato": "ficha",
        "nombre": "Operaciones y su orden",
        "concepto": "fundamentos/operaciones",
        "subtema": "bases",
        "orden": 2,
        "bases": [
          "fundamentos/igualdad"
        ],
        "casoDelDia": false,
        "sala": false
      },
      {
        "id": "fun-bas-a03-ecuacion",
        "tipo": "aprender",
        "formato": "ficha",
        "nombre": "Qué es una ecuación",
        "concepto": "fundamentos/ecuacion",
        "subtema": "bases",
        "orden": 3,
        "bases": [
          "fundamentos/igualdad",
          "fundamentos/operaciones"
        ],
        "casoDelDia": false,
        "sala": false
      },
      {
        "id": "fun-bas-a04-fracciones",
        "tipo": "aprender",
        "formato": "ficha",
        "nombre": "Fracciones",
        "concepto": "fundamentos/fracciones",
        "subtema": "bases",
        "orden": 4,
        "bases": [
          "fundamentos/operaciones"
        ],
        "casoDelDia": false,
        "sala": false
      },
      {
        "id": "fun-bas-a05-potencias",
        "tipo": "aprender",
        "formato": "ficha",
        "nombre": "Potencias",
        "concepto": "fundamentos/potencias",
        "subtema": "bases",
        "orden": 5,
        "bases": [
          "fundamentos/operaciones"
        ],
        "casoDelDia": false,
        "sala": false
      },
      {
        "id": "fun-bas-a06-porcentajes",
        "tipo": "aprender",
        "formato": "ficha",
        "nombre": "Porcentajes",
        "concepto": "fundamentos/porcentajes",
        "subtema": "bases",
        "orden": 6,
        "bases": [
          "fundamentos/fracciones"
        ],
        "casoDelDia": false,
        "sala": false
      },
      {
        "id": "fun-bas-a07-leer-grafica",
        "tipo": "aprender",
        "formato": "ficha",
        "nombre": "Leer una gráfica",
        "concepto": "fundamentos/leer-grafica",
        "subtema": "bases",
        "orden": 7,
        "bases": [
          "fundamentos/operaciones"
        ],
        "casoDelDia": false,
        "sala": false
      },
      {
        "id": "fun-bas-h01-balanza",
        "tipo": "hacer",
        "formato": "preguntas",
        "nombre": "La balanza",
        "concepto": "fundamentos/igualdad",
        "subtema": "bases",
        "orden": 1,
        "bases": [],
        "dificultad": "facil",
        "fp": 10,
        "casoDelDia": true,
        "sala": true,
        "preguntas": [
          {
            "consigna": "En una balanza quieta, a la izquierda hay 3 + 4 kilos. ¿Cuánto debe haber a la derecha?",
            "opciones": [
              "7 kilos",
              "12 kilos",
              "34 kilos"
            ],
            "correcta": 0,
            "retro": "3 + 4 = 7: los dos lados pesan lo mismo, por eso la balanza está quieta."
          },
          {
            "consigna": "Tienes x + 2 = 5. Si le quitas 2 a la izquierda, ¿qué haces a la derecha para que siga siendo igualdad?",
            "opciones": [
              "También le quito 2",
              "Le sumo 2",
              "No hago nada"
            ],
            "correcta": 0,
            "retro": "Lo que haces a un lado lo haces al otro: x = 5 − 2 = 3."
          },
          {
            "consigna": "¿Cuál de estas es una igualdad verdadera?",
            "opciones": [
              "2 · 5 = 10",
              "2 + 5 = 10",
              "2 · 5 = 7"
            ],
            "correcta": 0,
            "retro": "2 · 5 da 10, así que los dos lados valen lo mismo."
          },
          {
            "consigna": "Si 2x = 8, ¿qué haces a los dos lados para dejar sola la x?",
            "opciones": [
              "Divido entre 2",
              "Resto 2",
              "Multiplico por 2"
            ],
            "correcta": 0,
            "retro": "Dividir los dos lados entre 2 mantiene la igualdad: x = 4."
          }
        ]
      }
    ]
  },
  "precalculo/numeros-reales": {
    "materia": "precalculo",
    "tema": "numeros-reales",
    "estado": "preparacion",
    "subtemas": [
      {
        "id": "enteros-y-jerarquia",
        "nombre": "Enteros, signos y jerarquía"
      },
      {
        "id": "divisibilidad",
        "nombre": "Divisibilidad, primos, M. C. D. y m. c. m."
      },
      {
        "id": "racionales",
        "nombre": "Números racionales y operaciones con fracciones"
      },
      {
        "id": "fracciones-combinadas",
        "nombre": "Operaciones combinadas con fracciones"
      },
      {
        "id": "irracionales-y-reales",
        "nombre": "Irracionales, reales y sus propiedades"
      },
      {
        "id": "repaso",
        "nombre": "Repaso mezclado"
      }
    ],
    "piezas": [
      {
        "id": "pc-nre-a01-enteros",
        "tipo": "aprender",
        "formato": "componente",
        "nombre": "Números enteros y la recta numérica",
        "concepto": "precalculo/enteros",
        "subtema": "enteros-y-jerarquia",
        "orden": 1,
        "bases": [
          "fundamentos/operaciones"
        ],
        "casoDelDia": false,
        "sala": false,
        "archivo": "piezas/n1-enteros.jsx"
      },
      {
        "id": "pc-nre-a02-signos",
        "tipo": "aprender",
        "formato": "componente",
        "nombre": "Operaciones con signos",
        "concepto": "precalculo/operaciones-con-signos",
        "subtema": "enteros-y-jerarquia",
        "orden": 2,
        "bases": [
          "precalculo/enteros"
        ],
        "casoDelDia": false,
        "sala": false,
        "archivo": "piezas/n2-signos.jsx"
      },
      {
        "id": "pc-nre-a03-potencias",
        "tipo": "aprender",
        "formato": "componente",
        "nombre": "Potenciación y radicación",
        "concepto": "precalculo/potencias-y-raices",
        "subtema": "enteros-y-jerarquia",
        "orden": 3,
        "bases": [
          "precalculo/operaciones-con-signos",
          "fundamentos/potencias"
        ],
        "casoDelDia": false,
        "sala": false,
        "archivo": "piezas/n3-potencias.jsx"
      },
      {
        "id": "pc-nre-a04-jerarquia",
        "tipo": "aprender",
        "formato": "componente",
        "nombre": "Jerarquía de las operaciones",
        "concepto": "precalculo/jerarquia-operaciones",
        "subtema": "enteros-y-jerarquia",
        "orden": 4,
        "bases": [
          "precalculo/operaciones-con-signos",
          "precalculo/potencias-y-raices"
        ],
        "casoDelDia": false,
        "sala": false,
        "archivo": "piezas/n4-jerarquia.jsx"
      },
      {
        "id": "pc-nre-a05-divisibilidad",
        "tipo": "aprender",
        "formato": "componente",
        "nombre": "Divisibilidad y números primos",
        "concepto": "precalculo/divisibilidad",
        "subtema": "divisibilidad",
        "orden": 5,
        "bases": [
          "precalculo/jerarquia-operaciones"
        ],
        "casoDelDia": false,
        "sala": false,
        "archivo": "piezas/n5-divisibilidad.jsx"
      },
      {
        "id": "pc-nre-a06-factores-primos",
        "tipo": "aprender",
        "formato": "componente",
        "nombre": "Descomposición en factores primos",
        "concepto": "precalculo/factores-primos",
        "subtema": "divisibilidad",
        "orden": 6,
        "bases": [
          "precalculo/divisibilidad"
        ],
        "casoDelDia": false,
        "sala": false,
        "archivo": "piezas/n6-factores-primos.jsx"
      },
      {
        "id": "pc-nre-a07-mcd-mcm",
        "tipo": "aprender",
        "formato": "componente",
        "nombre": "M. C. D. y m. c. m.",
        "concepto": "precalculo/mcd-mcm",
        "subtema": "divisibilidad",
        "orden": 7,
        "bases": [
          "precalculo/factores-primos"
        ],
        "casoDelDia": false,
        "sala": false,
        "archivo": "piezas/n7-mcd-mcm.jsx"
      },
      {
        "id": "pc-nre-a08-racionales",
        "tipo": "aprender",
        "formato": "componente",
        "nombre": "Números racionales",
        "concepto": "precalculo/racionales",
        "subtema": "racionales",
        "orden": 8,
        "bases": [
          "precalculo/mcd-mcm"
        ],
        "casoDelDia": false,
        "sala": false,
        "archivo": "piezas/n8-racionales.jsx"
      },
      {
        "id": "pc-nre-a09-suma-fracciones",
        "tipo": "aprender",
        "formato": "componente",
        "nombre": "Suma y resta de fracciones",
        "concepto": "precalculo/suma-fracciones",
        "subtema": "racionales",
        "orden": 9,
        "bases": [
          "precalculo/mcd-mcm",
          "precalculo/racionales"
        ],
        "casoDelDia": false,
        "sala": false,
        "archivo": "piezas/n9-suma-fracciones.jsx"
      },
      {
        "id": "pc-nre-a10-producto-fracciones",
        "tipo": "aprender",
        "formato": "componente",
        "nombre": "Multiplicación y división de fracciones",
        "concepto": "precalculo/producto-fracciones",
        "subtema": "racionales",
        "orden": 10,
        "bases": [
          "precalculo/racionales"
        ],
        "casoDelDia": false,
        "sala": false,
        "archivo": "piezas/n10-producto-fracciones.jsx"
      },
      {
        "id": "pc-nre-a11-fracciones-combinadas",
        "tipo": "aprender",
        "formato": "componente",
        "nombre": "Operaciones combinadas con fracciones",
        "concepto": "precalculo/fracciones-combinadas",
        "subtema": "fracciones-combinadas",
        "orden": 11,
        "bases": [
          "precalculo/jerarquia-operaciones",
          "precalculo/suma-fracciones",
          "precalculo/producto-fracciones"
        ],
        "casoDelDia": false,
        "sala": false,
        "archivo": "piezas/n11-fracciones-combinadas.jsx"
      },
      {
        "id": "pc-nre-a12-irracionales",
        "tipo": "aprender",
        "formato": "componente",
        "nombre": "Números irracionales",
        "concepto": "precalculo/irracionales",
        "subtema": "irracionales-y-reales",
        "orden": 12,
        "bases": [
          "precalculo/racionales",
          "precalculo/potencias-y-raices"
        ],
        "casoDelDia": false,
        "sala": false,
        "archivo": "piezas/n12-irracionales.jsx"
      },
      {
        "id": "pc-nre-a13-conjuntos",
        "tipo": "aprender",
        "formato": "componente",
        "nombre": "Los reales y sus conjuntos",
        "concepto": "precalculo/conjuntos-numericos",
        "subtema": "irracionales-y-reales",
        "orden": 13,
        "bases": [
          "precalculo/enteros",
          "precalculo/racionales",
          "precalculo/irracionales"
        ],
        "casoDelDia": false,
        "sala": false,
        "archivo": "piezas/n13-conjuntos.jsx"
      },
      {
        "id": "pc-nre-a14-propiedades",
        "tipo": "aprender",
        "formato": "componente",
        "nombre": "Propiedades de los reales",
        "concepto": "precalculo/propiedades-reales",
        "subtema": "irracionales-y-reales",
        "orden": 14,
        "bases": [
          "precalculo/operaciones-con-signos"
        ],
        "casoDelDia": false,
        "sala": false,
        "archivo": "piezas/n14-propiedades.jsx"
      },
      {
        "id": "pc-num-h01-ordena-saldos",
        "tipo": "hacer",
        "formato": "componente",
        "nombre": "Ordena los saldos",
        "concepto": "precalculo/enteros",
        "subtema": "enteros-y-jerarquia",
        "orden": 1,
        "bases": [
          "fundamentos/operaciones"
        ],
        "casoDelDia": false,
        "sala": false,
        "archivo": "piezas/h01-ordena-saldos.jsx",
        "dificultad": "facil",
        "fp": 10,
        "items": {
          "r1": "Ordenar 4 saldos (−8, −2, 0, +5) en la recta (E-N1)",
          "r2": "Ordenar 5 saldos con tres deudas (−10, −6, −1, 3, 7)",
          "d1": "¿Más lejos de 0? −9 o 6 (valor absoluto)",
          "d2": "¿Más lejos de 0? −4 o 4: igual",
          "d3": "¿Más lejos de 0? −3 o 7"
        }
      },
      {
        "id": "pc-num-h02-saldo-final",
        "tipo": "hacer",
        "formato": "componente",
        "nombre": "El saldo final",
        "concepto": "precalculo/operaciones-con-signos",
        "subtema": "enteros-y-jerarquia",
        "orden": 2,
        "bases": [
          "precalculo/enteros"
        ],
        "casoDelDia": false,
        "sala": false,
        "archivo": "piezas/h02-saldo-final.jsx",
        "dificultad": "facil",
        "fp": 10,
        "items": {
          "m1": "−3 + 7 (abono que cruza el 0)",
          "m2": "4 − 9 (pago que deja deuda)",
          "m3": "−5 − 6 (dos deudas se juntan)",
          "m4": "−11 − (−4) (anular un cargo)",
          "m5": "5 − (−3) (E-N2)",
          "p1": "Patrón 3·2, 3·1, 3·0 → 3·(−1)",
          "p2": "Patrón (−3)·2… → (−3)·(−1)",
          "p3": "(−2)·(−5) con el patrón"
        }
      },
      {
        "id": "pc-num-h03-tira-sumadora",
        "tipo": "hacer",
        "formato": "componente",
        "nombre": "La tira de la sumadora",
        "concepto": "precalculo/jerarquia-operaciones",
        "subtema": "enteros-y-jerarquia",
        "orden": 3,
        "bases": [
          "precalculo/operaciones-con-signos",
          "precalculo/potencias-y-raices"
        ],
        "casoDelDia": false,
        "sala": false,
        "archivo": "piezas/h03-tira-sumadora.jsx",
        "dificultad": "medio",
        "fp": 25,
        "items": {
          "t1": "−3² + 10 escrito como 9 + 10 (E-N3)",
          "t2": "12 ÷ 3 · 2 escrito como 12 ÷ 6 (E-N5)",
          "t3": "√(9 + 16) escrito como 3 + 4 (E-N4)",
          "t4": "2 · 5² sin error",
          "t5": "20 − 2³ · 2: restó antes de multiplicar",
          "t6": "8 − 3 + 2 escrito como 8 − 5"
        }
      },
      {
        "id": "pc-num-h04-que-va-primero",
        "tipo": "hacer",
        "formato": "componente",
        "nombre": "¿Qué va primero?",
        "concepto": "precalculo/jerarquia-operaciones",
        "subtema": "enteros-y-jerarquia",
        "orden": 4,
        "bases": [
          "precalculo/operaciones-con-signos",
          "precalculo/potencias-y-raices"
        ],
        "casoDelDia": false,
        "sala": false,
        "archivo": "piezas/h04-que-va-primero.jsx",
        "dificultad": "medio",
        "fp": 25,
        "items": {
          "j1": "6 + 4 · 3",
          "j2": "12 ÷ 3 · 2 (E-N5)",
          "j3": "18 − 6 ÷ 2 + 1 (izquierda a derecha)",
          "j4": "(−3)² − 2 · 5",
          "j5": "2 + 3 · (4 − 1)²",
          "j6": "10 − (2 + 3)² ÷ 5"
        }
      },
      {
        "id": "pc-num-h05-primos",
        "tipo": "hacer",
        "formato": "componente",
        "nombre": "Las mesas y el árbol",
        "concepto": "precalculo/divisibilidad",
        "subtema": "divisibilidad",
        "orden": 5,
        "bases": [
          "precalculo/jerarquia-operaciones"
        ],
        "casoDelDia": false,
        "sala": false,
        "archivo": "piezas/h05-primos.jsx",
        "dificultad": "facil",
        "fp": 10,
        "items": {
          "c1": "9: compuesto (3 mesas de 3)",
          "c2": "7: primo",
          "c3": "51: compuesto (3 · 17), parece primo",
          "c4": "1: ni primo ni compuesto (E-N6)",
          "c5": "29: primo",
          "a1": "Árbol de 60 = 6 · 10: completar hojas",
          "a2": "Árbol de 84 = 4 · 21: completar 21 y su factor",
          "a3": "Árbol de 60 = 4 · 15: otro camino, mismos primos (N6)"
        }
      },
      {
        "id": "pc-num-h06-cumbre",
        "tipo": "hacer",
        "formato": "componente",
        "nombre": "La cumbre y las reuniones",
        "concepto": "precalculo/mcd-mcm",
        "subtema": "divisibilidad",
        "orden": 6,
        "bases": [
          "precalculo/factores-primos"
        ],
        "casoDelDia": false,
        "sala": false,
        "archivo": "piezas/h06-cumbre.jsx",
        "dificultad": "medio",
        "fp": 25,
        "items": {
          "s1": "24 cuadernos y 36 lapiceros en kits: M. C. D. = 12",
          "s2": "Comités cada 6 y 8 meses: m. c. m. = 24",
          "s3": "Rollos de 45 y 60 m en pendones: M. C. D. = 15",
          "s4": "Vuelos cada 4 y 10 días: m. c. m. = 20",
          "s5": "18 y 30 delegados en mesas: M. C. D. = 6"
        }
      },
      {
        "id": "pc-num-h07-cual-mayor",
        "tipo": "hacer",
        "formato": "componente",
        "nombre": "¿Qué proyecto recibe más?",
        "concepto": "precalculo/racionales",
        "subtema": "racionales",
        "orden": 7,
        "bases": [
          "precalculo/mcd-mcm",
          "fundamentos/fracciones"
        ],
        "casoDelDia": false,
        "sala": false,
        "archivo": "piezas/h07-cual-mayor.jsx",
        "dificultad": "facil",
        "fp": 10,
        "items": {
          "f1": "1/4 contra 1/3 (más partes no es más)",
          "f2": "3/4 contra 2/3",
          "f3": "3/6 contra 1/2: equivalentes",
          "f4": "1/3 contra 0,333…: periódico = fracción",
          "f5": "5/8 contra 3/5",
          "e1": "Ajustar ?/8 = 1/2",
          "e2": "Ajustar ?/12 = 2/3"
        }
      },
      {
        "id": "pc-num-h08-reparto",
        "tipo": "hacer",
        "formato": "componente",
        "nombre": "El reparto del pasante",
        "concepto": "precalculo/suma-fracciones",
        "subtema": "racionales",
        "orden": 8,
        "bases": [
          "precalculo/racionales",
          "precalculo/mcd-mcm"
        ],
        "casoDelDia": false,
        "sala": false,
        "archivo": "piezas/h08-reparto.jsx",
        "dificultad": "medio",
        "fp": 25,
        "items": {
          "a1": "½ + ⅓: predice si 2/5 cuadra (E-N8) y escribe 5/6",
          "a2": "¾ − 1/6 = 7/12",
          "m1": "⅔ de ¾ = 1/2 (área)",
          "d1": "¾ ÷ 1/8 = 6 (cuántas caben)",
          "d2": "2 ÷ 2/5 = 5"
        }
      },
      {
        "id": "pc-num-h09-combinada",
        "tipo": "hacer",
        "formato": "componente",
        "nombre": "La operación del informe",
        "concepto": "precalculo/fracciones-combinadas",
        "subtema": "fracciones-combinadas",
        "orden": 9,
        "bases": [
          "precalculo/jerarquia-operaciones",
          "precalculo/suma-fracciones",
          "precalculo/producto-fracciones"
        ],
        "casoDelDia": false,
        "sala": false,
        "archivo": "piezas/h09-combinada.jsx",
        "dificultad": "dificil",
        "fp": 50,
        "items": {
          "c1": "(½ + ⅓) · 6/5 = 1: falta el último paso",
          "c2": "2/3 − ¼ ÷ 3/8 = 0: faltan dos pasos",
          "c3": "(3 + 6)/3 = 3: no tachar en una suma (E-N9)",
          "c4": "(½)/(¾) = 2/3: fracción de fracciones, solo",
          "c5": "1 − (½)² · 4/3 = 2/3, solo"
        }
      },
      {
        "id": "pc-num-h10-conjunto",
        "tipo": "hacer",
        "formato": "componente",
        "nombre": "¿En qué conjunto cae?",
        "concepto": "precalculo/conjuntos-numericos",
        "subtema": "irracionales-y-reales",
        "orden": 10,
        "bases": [
          "precalculo/irracionales",
          "precalculo/racionales",
          "precalculo/enteros"
        ],
        "casoDelDia": false,
        "sala": false,
        "archivo": "piezas/h10-conjunto.jsx",
        "dificultad": "facil",
        "fp": 10,
        "items": {
          "k1": "7: ℕ",
          "k2": "−4: ℤ",
          "k3": "0,75: ℚ (decimal finito)",
          "k4": "√2: I",
          "k5": "√9 = 3: ℕ (una raíz no siempre es irracional)",
          "k6": "π: I",
          "k7": "0,333…: ℚ (periódico)",
          "k8": "22/7: ℚ, no es π (E-N10)",
          "k9": "−2/3: ℚ",
          "k10": "1,0100100010…: I (no periódico)"
        }
      },
      {
        "id": "pc-num-h11-sello",
        "tipo": "hacer",
        "formato": "componente",
        "nombre": "El sello de las reglas",
        "concepto": "precalculo/propiedades-reales",
        "subtema": "irracionales-y-reales",
        "orden": 11,
        "bases": [
          "precalculo/operaciones-con-signos"
        ],
        "casoDelDia": false,
        "sala": false,
        "archivo": "piezas/h11-sello.jsx",
        "dificultad": "medio",
        "fp": 25,
        "items": {
          "r1": "3 + 8 = 8 + 3: vale (conmutativa)",
          "r2": "9 − 4 = 4 − 9: no vale",
          "r3": "(2 + 5) + 1 = 2 + (5 + 1): vale (asociativa)",
          "r4": "4(5 + 2) = 4·5 + 4·2: vale (distributiva, área)",
          "r5": "(8 − 3) − 1 = 8 − (3 − 1): no vale",
          "r6": "2(3·4) = (2·3)(2·4): no vale",
          "r7": "−(7 − 2) = −7 − 2: no vale (E-N11)",
          "r8": "3(x + 4) = 3x + 4: no vale (reparto a medias)"
        }
      },
      {
        "id": "pc-num-h12-repaso",
        "tipo": "hacer",
        "formato": "componente",
        "nombre": "El informe anual",
        "concepto": "precalculo/fracciones-combinadas",
        "subtema": "repaso",
        "orden": 12,
        "bases": [
          "precalculo/enteros",
          "precalculo/operaciones-con-signos",
          "precalculo/jerarquia-operaciones",
          "precalculo/mcd-mcm",
          "precalculo/divisibilidad",
          "precalculo/suma-fracciones",
          "precalculo/producto-fracciones",
          "precalculo/conjuntos-numericos"
        ],
        "casoDelDia": false,
        "sala": false,
        "archivo": "piezas/h12-repaso.jsx",
        "dificultad": "medio",
        "fp": 25,
        "items": {
          "q1": "Saldo menor entre −12, 5, −3, 0, 8 (N1)",
          "q2": "−6 + 10 − 7 (N2)",
          "q3": "30 − 4 · 2² (N4)",
          "q4": "m. c. m.(9, 12) = 36 (N7)",
          "q5": "91 = 7 · 13: menor número de paquetes (N5–N6)",
          "q6": "1 − (2/5 + 1/4) = 7/20 (N9)",
          "q7": "2/3 ÷ 1/6 = 4 (N10)",
          "q8": "(1/2 + 1/4) · 2/3 = 1/2 (N11)",
          "q9": "¿Cuántos irracionales entre −5, 0,5, √16, π, 2/3, √3? (N12–N13)"
        }
      }
    ]
  },
  "precalculo/expresiones-algebraicas": {
    "materia": "precalculo",
    "tema": "expresiones-algebraicas",
    "estado": "preparacion",
    "subtemas": [
      {
        "id": "expresiones",
        "nombre": "Expresiones algebraicas y polinomios"
      },
      {
        "id": "suma-resta-polinomios",
        "nombre": "Términos semejantes, suma y resta de polinomios"
      },
      {
        "id": "leyes-exponentes",
        "nombre": "Leyes de los exponentes"
      },
      {
        "id": "repaso",
        "nombre": "Repaso mezclado"
      }
    ],
    "piezas": [
      {
        "id": "pc-ea-a01-expresion",
        "tipo": "aprender",
        "formato": "componente",
        "nombre": "Qué es una expresión algebraica",
        "concepto": "precalculo/expresion-algebraica",
        "subtema": "expresiones",
        "orden": 1,
        "bases": [
          "precalculo/jerarquia-operaciones"
        ],
        "casoDelDia": false,
        "sala": false,
        "archivo": "piezas/a01-expresion.jsx"
      },
      {
        "id": "pc-ea-a02-evaluar",
        "tipo": "aprender",
        "formato": "componente",
        "nombre": "Evaluar una expresión",
        "concepto": "precalculo/evaluar-expresion",
        "subtema": "expresiones",
        "orden": 2,
        "bases": [
          "precalculo/expresion-algebraica",
          "precalculo/operaciones-con-signos",
          "precalculo/jerarquia-operaciones"
        ],
        "casoDelDia": false,
        "sala": false,
        "archivo": "piezas/a02-evaluar.jsx"
      },
      {
        "id": "pc-ea-a03-polinomios",
        "tipo": "aprender",
        "formato": "componente",
        "nombre": "Polinomios: monomio, binomio, trinomio y grado",
        "concepto": "precalculo/polinomio",
        "subtema": "expresiones",
        "orden": 3,
        "bases": [
          "precalculo/expresion-algebraica",
          "precalculo/evaluar-expresion"
        ],
        "casoDelDia": false,
        "sala": false,
        "archivo": "piezas/a03-polinomios.jsx"
      },
      {
        "id": "pc-ea-a04-semejantes",
        "tipo": "aprender",
        "formato": "componente",
        "nombre": "Términos semejantes",
        "concepto": "precalculo/terminos-semejantes",
        "subtema": "suma-resta-polinomios",
        "orden": 4,
        "bases": [
          "precalculo/polinomio",
          "precalculo/propiedades-reales"
        ],
        "casoDelDia": false,
        "sala": false,
        "archivo": "piezas/a04-semejantes.jsx"
      },
      {
        "id": "pc-ea-a05-suma-resta",
        "tipo": "aprender",
        "formato": "componente",
        "nombre": "Suma y resta de polinomios",
        "concepto": "precalculo/suma-resta-polinomios",
        "subtema": "suma-resta-polinomios",
        "orden": 5,
        "bases": [
          "precalculo/terminos-semejantes",
          "precalculo/propiedades-reales"
        ],
        "casoDelDia": false,
        "sala": false,
        "archivo": "piezas/a05-suma-resta.jsx"
      },
      {
        "id": "pc-ea-a06-igual-base",
        "tipo": "aprender",
        "formato": "componente",
        "nombre": "Producto y cociente de igual base",
        "concepto": "precalculo/leyes-exponentes",
        "subtema": "leyes-exponentes",
        "orden": 6,
        "bases": [
          "precalculo/potencias-y-raices"
        ],
        "casoDelDia": false,
        "sala": false,
        "archivo": "piezas/a06-igual-base.jsx"
      },
      {
        "id": "pc-ea-a07-potencia-potencia",
        "tipo": "aprender",
        "formato": "componente",
        "nombre": "Potencia de una potencia, de un producto y de un cociente",
        "concepto": "precalculo/leyes-exponentes",
        "subtema": "leyes-exponentes",
        "orden": 7,
        "bases": [
          "precalculo/potencias-y-raices"
        ],
        "casoDelDia": false,
        "sala": false,
        "archivo": "piezas/a07-potencia-potencia.jsx"
      },
      {
        "id": "pc-ea-a08-exponente-cero-negativo",
        "tipo": "aprender",
        "formato": "componente",
        "nombre": "Exponente cero y exponentes negativos",
        "concepto": "precalculo/exponente-cero-negativo",
        "subtema": "leyes-exponentes",
        "orden": 8,
        "bases": [
          "precalculo/leyes-exponentes"
        ],
        "casoDelDia": false,
        "sala": false,
        "archivo": "piezas/a08-exponente-cero-negativo.jsx"
      },
      {
        "id": "pc-ea-a09-potencia-suma",
        "tipo": "aprender",
        "formato": "componente",
        "nombre": "La potencia no reparte sobre una suma",
        "concepto": "precalculo/potencia-de-suma",
        "subtema": "leyes-exponentes",
        "orden": 9,
        "bases": [
          "precalculo/leyes-exponentes",
          "precalculo/potencias-y-raices"
        ],
        "casoDelDia": false,
        "sala": false,
        "archivo": "piezas/a09-potencia-suma.jsx"
      },
      {
        "id": "pc-ea-a10-simplificar-exponentes",
        "tipo": "aprender",
        "formato": "componente",
        "nombre": "Simplificar con varias leyes",
        "concepto": "precalculo/simplificar-exponentes",
        "subtema": "leyes-exponentes",
        "orden": 10,
        "bases": [
          "precalculo/leyes-exponentes",
          "precalculo/exponente-cero-negativo"
        ],
        "casoDelDia": false,
        "sala": false,
        "archivo": "piezas/a10-simplificar-exponentes.jsx"
      },
      {
        "id": "pc-ea-a11-exponentes-fraccionarios",
        "tipo": "aprender",
        "formato": "componente",
        "nombre": "Exponentes fraccionarios y radicales",
        "concepto": "precalculo/exponentes-fraccionarios",
        "subtema": "leyes-exponentes",
        "orden": 11,
        "bases": [
          "precalculo/leyes-exponentes",
          "precalculo/potencias-y-raices"
        ],
        "casoDelDia": false,
        "sala": false,
        "archivo": "piezas/a11-exponentes-fraccionarios.jsx"
      },
      {
        "id": "pc-ea-h01-cuanto-cuesta",
        "tipo": "hacer",
        "formato": "componente",
        "nombre": "¿Cuánto cuesta la misión?",
        "concepto": "precalculo/evaluar-expresion",
        "subtema": "expresiones",
        "orden": 1,
        "bases": [
          "precalculo/expresion-algebraica",
          "precalculo/jerarquia-operaciones"
        ],
        "casoDelDia": false,
        "sala": false,
        "archivo": "piezas/h01-cuanto-cuesta.jsx",
        "dificultad": "facil",
        "fp": 10,
        "items": {
          "c1": "Costo de misión d=4, p=3 → 10 000",
          "c2": "d=2, p=5 → 10 700 (cambiar d y p)",
          "c3": "d=10, p=1 → 12 700",
          "e1": "2x² con x=5 → 50",
          "e2": "−x² con x=−3 → −9 (E-A2)",
          "e3": "−x²+2x con x=−3 → −15"
        }
      },
      {
        "id": "pc-ea-h02-receta",
        "tipo": "hacer",
        "formato": "componente",
        "nombre": "La receta del presupuesto",
        "concepto": "precalculo/polinomio",
        "subtema": "expresiones",
        "orden": 2,
        "bases": [
          "precalculo/expresion-algebraica"
        ],
        "casoDelDia": false,
        "sala": false,
        "archivo": "piezas/h02-receta.jsx",
        "dificultad": "facil",
        "fp": 10,
        "items": {
          "k1": "Clasificar las piezas de 850d + 1 200p + 3 000",
          "k2": "Clasificar las piezas de 4x² − x + 7 (coeficiente −1)",
          "p1": "5x²: polinomio de grado 2",
          "p2": "x⁻¹ + 2: no es polinomio",
          "p3": "x⁵ + 2x: grado 5 (no 2 términos)",
          "p4": "√x + 1: no es polinomio",
          "p5": "2x⁴ − x + 9: grado 4",
          "p6": "3/x: no es polinomio"
        }
      },
      {
        "id": "pc-ea-h03-semejantes",
        "tipo": "hacer",
        "formato": "componente",
        "nombre": "Junta los semejantes",
        "concepto": "precalculo/terminos-semejantes",
        "subtema": "suma-resta-polinomios",
        "orden": 3,
        "bases": [
          "precalculo/polinomio"
        ],
        "casoDelDia": false,
        "sala": false,
        "archivo": "piezas/h03-semejantes.jsx",
        "dificultad": "facil",
        "fp": 10,
        "items": {
          "s1": "Agrupar 2x² + 3x + 1 + x² + 2x + 4",
          "s2": "Agrupar 2x + 3y + 4x + y (E-A3)",
          "s3": "¿3x + 2x² = 5x³? con prueba numérica (E-A4)"
        }
      },
      {
        "id": "pc-ea-h04-resta-presupuestos",
        "tipo": "hacer",
        "formato": "componente",
        "nombre": "Suma y resta los presupuestos",
        "concepto": "precalculo/suma-resta-polinomios",
        "subtema": "suma-resta-polinomios",
        "orden": 4,
        "bases": [
          "precalculo/terminos-semejantes",
          "precalculo/operaciones-con-signos"
        ],
        "casoDelDia": false,
        "sala": false,
        "archivo": "piezas/h04-resta-presupuestos.jsx",
        "dificultad": "medio",
        "fp": 25,
        "items": {
          "r1": "Sumar dos presupuestos en d y p",
          "r2": "Restar dos presupuestos en d y p",
          "r3": "(4x² − 3x + 5) − (x² + 2x − 7)",
          "r4": "(2x² + x − 6) − (−x² + 4x − 6)"
        }
      },
      {
        "id": "pc-ea-h05-resta-pasante",
        "tipo": "hacer",
        "formato": "componente",
        "nombre": "La resta del pasante",
        "concepto": "precalculo/suma-resta-polinomios",
        "subtema": "suma-resta-polinomios",
        "orden": 5,
        "bases": [
          "precalculo/terminos-semejantes"
        ],
        "casoDelDia": false,
        "sala": false,
        "archivo": "piezas/h05-resta-pasante.jsx",
        "dificultad": "medio",
        "fp": 25,
        "items": {
          "t1": "(5x²+3x−2)−(2x²−4x+1): x y constante mal (E-A5)",
          "t2": "(6d+8p+40)−(2d+3p+15): p y constante mal (E-A5)",
          "t3": "(x²+5x+4)−(x²−2x+4) = 7x: sin error",
          "t4": "(3x²−2x+6)−(x²−2x−3): constante mal"
        }
      },
      {
        "id": "pc-ea-h06-cuanto-vale",
        "tipo": "hacer",
        "formato": "componente",
        "nombre": "¿Cuánto vale?",
        "concepto": "precalculo/exponente-cero-negativo",
        "subtema": "leyes-exponentes",
        "orden": 6,
        "bases": [
          "precalculo/leyes-exponentes",
          "precalculo/racionales"
        ],
        "casoDelDia": false,
        "sala": false,
        "archivo": "piezas/h06-cuanto-vale.jsx",
        "dificultad": "facil",
        "fp": 10,
        "items": {
          "v1": "2⁰ = 1",
          "v2": "2⁻¹ = 1/2",
          "v3": "2⁻³ = 1/8 (E-A9)",
          "v4": "5⁰ = 1 (x⁰ = 0)",
          "v5": "3⁻² = 1/9",
          "v6": "10⁻² = 1/100"
        }
      },
      {
        "id": "pc-ea-h07-libreta-exponentes",
        "tipo": "hacer",
        "formato": "componente",
        "nombre": "La libreta de exponentes",
        "concepto": "precalculo/leyes-exponentes",
        "subtema": "leyes-exponentes",
        "orden": 7,
        "bases": [
          "precalculo/potencias-y-raices"
        ],
        "casoDelDia": false,
        "sala": false,
        "archivo": "piezas/h07-libreta-exponentes.jsx",
        "dificultad": "medio",
        "fp": 25,
        "items": {
          "l1": "x²·x³ = x⁶ (E-A6)",
          "l2": "2³·2⁴ = 4⁷ (E-A7)",
          "l3": "x⁵·x = x⁶ (bien)",
          "l4": "(x²)³ = x⁵",
          "l5": "(2x)³ = 2x³ (E-A8)",
          "l6": "x⁶ ÷ x² = x³"
        }
      },
      {
        "id": "pc-ea-h08-igual-o-distinto",
        "tipo": "hacer",
        "formato": "componente",
        "nombre": "¿Igual o distinto?",
        "concepto": "precalculo/potencia-de-suma",
        "subtema": "leyes-exponentes",
        "orden": 8,
        "bases": [
          "precalculo/leyes-exponentes"
        ],
        "casoDelDia": false,
        "sala": false,
        "archivo": "piezas/h08-igual-o-distinto.jsx",
        "dificultad": "medio",
        "fp": 25,
        "items": {
          "i1": "(3 + 2)²: baldosas del salón",
          "i2": "Baldosas que faltan con 3² + 2²",
          "i3": "(x + y)² en general (E-A10)",
          "i4": "√(x² + 9) con x = 4"
        }
      },
      {
        "id": "pc-ea-h09-simplifica",
        "tipo": "hacer",
        "formato": "componente",
        "nombre": "Simplifica el informe",
        "concepto": "precalculo/simplificar-exponentes",
        "subtema": "leyes-exponentes",
        "orden": 9,
        "bases": [
          "precalculo/leyes-exponentes",
          "precalculo/exponente-cero-negativo"
        ],
        "casoDelDia": false,
        "sala": false,
        "archivo": "piezas/h09-simplifica.jsx",
        "dificultad": "dificil",
        "fp": 50,
        "items": {
          "s1": "Ejemplo resuelto: ¿qué ley se usó?",
          "s2": "x³·x⁻⁵ → 1/x²",
          "s3": "(2x²)³ → 8x⁶",
          "s4": "x⁷y²/(x³y⁵) → x⁴/y³",
          "s5": "(x⁻²y)³·x⁸ → x²y³"
        }
      },
      {
        "id": "pc-ea-h10-repaso",
        "tipo": "hacer",
        "formato": "componente",
        "nombre": "Repaso del informe de misión",
        "concepto": "precalculo/expresion-algebraica",
        "subtema": "repaso",
        "orden": 10,
        "bases": [
          "precalculo/simplificar-exponentes",
          "precalculo/racionales"
        ],
        "casoDelDia": false,
        "sala": false,
        "archivo": "piezas/h10-repaso.jsx",
        "dificultad": "medio",
        "fp": 25,
        "items": {
          "m1": "−2² + 3 (T1)",
          "m2": "1/2 + 1/3 (T1)",
          "m3": "Evaluar 3x² − x en x = −2",
          "m4": "4x − (x − 5)",
          "m5": "2⁻²",
          "m6": "x⁴·x²",
          "m7": "9^(1/2)",
          "m8": "8^(2/3)"
        }
      }
    ]
  },
  "precalculo/polinomios": {
    "materia": "precalculo",
    "tema": "polinomios",
    "estado": "preparacion",
    "subtemas": [
      {
        "id": "multiplicacion",
        "nombre": "Multiplicación de polinomios"
      },
      {
        "id": "productos-notables",
        "nombre": "Productos notables"
      },
      {
        "id": "division",
        "nombre": "División de polinomios"
      },
      {
        "id": "repaso",
        "nombre": "Repaso mezclado"
      }
    ],
    "piezas": [
      {
        "id": "pc-po-a01-producto-monomios",
        "tipo": "aprender",
        "formato": "componente",
        "nombre": "Multiplicación de monomios",
        "concepto": "precalculo/producto-monomios",
        "subtema": "multiplicacion",
        "orden": 1,
        "bases": [
          "precalculo/leyes-exponentes",
          "precalculo/propiedades-reales"
        ],
        "casoDelDia": false,
        "sala": false,
        "archivo": "piezas/a01-producto-monomios.jsx"
      },
      {
        "id": "pc-po-a02-monomio-por-polinomio",
        "tipo": "aprender",
        "formato": "componente",
        "nombre": "Monomio por polinomio",
        "concepto": "precalculo/monomio-por-polinomio",
        "subtema": "multiplicacion",
        "orden": 2,
        "bases": [
          "precalculo/producto-monomios",
          "precalculo/propiedades-reales"
        ],
        "casoDelDia": false,
        "sala": false,
        "archivo": "piezas/a02-monomio-por-polinomio.jsx"
      },
      {
        "id": "pc-po-a03-polinomio-por-polinomio",
        "tipo": "aprender",
        "formato": "componente",
        "nombre": "Polinomio por polinomio",
        "concepto": "precalculo/producto-polinomios",
        "subtema": "multiplicacion",
        "orden": 3,
        "bases": [
          "precalculo/monomio-por-polinomio",
          "precalculo/terminos-semejantes"
        ],
        "casoDelDia": false,
        "sala": false,
        "archivo": "piezas/a03-polinomio-por-polinomio.jsx"
      },
      {
        "id": "pc-po-a04-cuadrado-binomio",
        "tipo": "aprender",
        "formato": "componente",
        "nombre": "Cuadrado de un binomio",
        "concepto": "precalculo/cuadrado-binomio",
        "subtema": "productos-notables",
        "orden": 4,
        "bases": [
          "precalculo/producto-polinomios",
          "precalculo/potencia-de-suma"
        ],
        "casoDelDia": false,
        "sala": false,
        "archivo": "piezas/a04-cuadrado-binomio.jsx"
      },
      {
        "id": "pc-po-h01-reparte",
        "tipo": "hacer",
        "formato": "componente",
        "nombre": "Reparte el monomio",
        "concepto": "precalculo/monomio-por-polinomio",
        "subtema": "multiplicacion",
        "orden": 1,
        "bases": [
          "precalculo/producto-monomios",
          "precalculo/leyes-exponentes",
          "precalculo/distributiva"
        ],
        "casoDelDia": false,
        "sala": false,
        "archivo": "piezas/h01-reparte.jsx",
        "dificultad": "facil",
        "fp": 10,
        "items": {
          "m1": "3x²·4x³ → 12x⁵ (E-P1)",
          "m2": "(−2x)·5x⁴ → −10x⁵",
          "m3": "2x(x+3) → 2x²+6x, destapando la tabla (E-P2)",
          "m4": "3x(x²+2x+4) → 3x³+6x²+12x",
          "m5": "−4x(x²−2x+1) → −4x³+8x²−4x (signos)"
        }
      },
      {
        "id": "pc-po-h02-ingreso",
        "tipo": "hacer",
        "formato": "componente",
        "nombre": "El ingreso del evento",
        "concepto": "precalculo/producto-polinomios",
        "subtema": "multiplicacion",
        "orden": 2,
        "bases": [
          "precalculo/monomio-por-polinomio",
          "precalculo/terminos-semejantes"
        ],
        "casoDelDia": false,
        "sala": false,
        "archivo": "piezas/h02-ingreso.jsx",
        "dificultad": "medio",
        "fp": 25,
        "items": {
          "i1": "(x+2)(x+3) → x²+5x+6, destapando la tabla (E-P3)",
          "i2": "(20+x)(300−5x) → −5x²+200x+6000, destapando",
          "i3": "(2x−1)(x+4) → 2x²+7x−4",
          "i4": "(x+1)(x²+2x+3) → x³+3x²+5x+3 (trinomio)"
        }
      },
      {
        "id": "pc-po-h03-cuentas-pasante",
        "tipo": "hacer",
        "formato": "componente",
        "nombre": "Las cuentas del pasante",
        "concepto": "precalculo/producto-polinomios",
        "subtema": "multiplicacion",
        "orden": 3,
        "bases": [
          "precalculo/producto-monomios",
          "precalculo/monomio-por-polinomio"
        ],
        "casoDelDia": false,
        "sala": false,
        "archivo": "piezas/h03-cuentas-pasante.jsx",
        "dificultad": "medio",
        "fp": 25,
        "items": {
          "e1": "3x²·4x³ = 12x⁶: error → 12x⁵ (E-P1)",
          "e2": "2x(x+3) = 2x²+3: error → 2x²+6x (E-P2)",
          "e3": "(x+4)(x−1) = x²+3x−4: está bien",
          "e4": "(x+2)(x+3) = x²+6: error → x²+5x+6 (E-P3)",
          "e5": "(x+1)(x²−x+2) = x³+x+2: está bien (se cancelan)"
        }
      },
      {
        "id": "pc-po-h04-que-notable",
        "tipo": "hacer",
        "formato": "componente",
        "nombre": "¿Qué producto notable es?",
        "concepto": "precalculo/productos-notables",
        "subtema": "productos-notables",
        "orden": 4,
        "bases": [
          "precalculo/cuadrado-binomio",
          "precalculo/suma-por-diferencia"
        ],
        "casoDelDia": false,
        "sala": false,
        "archivo": "piezas/h04-que-notable.jsx",
        "dificultad": "facil",
        "fp": 10,
        "items": {
          "n1": "(x+3)² ↔ x²+6x+9 (trampa x²+9, E-P4)",
          "n2": "(x−3)² ↔ x²−6x+9",
          "n3": "(x+3)(x−3) ↔ x²−9",
          "n4": "(2x+1)² ↔ 4x²+4x+1",
          "n5": "(a+5)(a−5) ↔ a²−25",
          "n6": "(y−4)² ↔ y²−8y+16 (trampa y²−16, E-P5)"
        }
      },
      {
        "id": "pc-po-h05-cuadrado-stand",
        "tipo": "hacer",
        "formato": "componente",
        "nombre": "El cuadrado del stand",
        "concepto": "precalculo/cuadrado-binomio",
        "subtema": "productos-notables",
        "orden": 5,
        "bases": [
          "precalculo/producto-polinomios",
          "precalculo/potencia-de-suma"
        ],
        "casoDelDia": false,
        "sala": false,
        "archivo": "piezas/h05-cuadrado-stand.jsx",
        "dificultad": "medio",
        "fp": 25,
        "items": {
          "c1": "(x+3)² = x²+9 del pasante → x²+6x+9 (E-P4)",
          "c2": "(x+5)² = x²+25 → x²+10x+25",
          "c3": "(x−4)² = x²−16 → x²−8x+16 (E-P5)",
          "c4": "(2x+1)² = 4x²+1 → 4x²+4x+1"
        }
      },
      {
        "id": "pc-po-h06-desarrolla",
        "tipo": "hacer",
        "formato": "componente",
        "nombre": "Desarrolla sin la tabla",
        "concepto": "precalculo/productos-notables",
        "subtema": "productos-notables",
        "orden": 6,
        "bases": [
          "precalculo/cuadrado-binomio",
          "precalculo/suma-por-diferencia",
          "precalculo/cubo-binomio"
        ],
        "casoDelDia": false,
        "sala": false,
        "archivo": "piezas/h06-desarrolla.jsx",
        "dificultad": "medio",
        "fp": 25,
        "items": {
          "d1": "(x−5)²: cuadrado de un binomio → x²−10x+25",
          "d2": "(3x+2)(3x−2): suma por diferencia → 9x²−4",
          "d3": "(x+2)(x+5): ninguno → x²+7x+10",
          "d4": "(x+2)³: cubo, 8 bloques → x³+6x²+12x+8 (E-P6)",
          "d5": "(x−1)³: cubo con signos → x³−3x²+3x−1"
        }
      },
      {
        "id": "pc-po-h07-costo-promedio",
        "tipo": "hacer",
        "formato": "componente",
        "nombre": "Costo promedio",
        "concepto": "precalculo/polinomio-entre-monomio",
        "subtema": "division",
        "orden": 7,
        "bases": [
          "precalculo/leyes-exponentes",
          "precalculo/producto-monomios"
        ],
        "casoDelDia": false,
        "sala": false,
        "archivo": "piezas/h07-costo-promedio.jsx",
        "dificultad": "facil",
        "fp": 10,
        "items": {
          "q1": "(6x³+3x)÷3x → 2x²+1, partiendo la fracción (E-P7)",
          "q2": "(10x²+5x)÷5x → 2x+1",
          "q3": "(8x⁴−4x³+12x²)÷4x² → 2x²−x+3",
          "q4": "(9x³−6x)÷(−3x) → −3x²+2"
        }
      },
      {
        "id": "pc-po-h08-division-larga",
        "tipo": "hacer",
        "formato": "componente",
        "nombre": "Completa la división larga",
        "concepto": "precalculo/division-larga",
        "subtema": "division",
        "orden": 8,
        "bases": [
          "precalculo/polinomio-entre-monomio",
          "precalculo/producto-polinomios",
          "precalculo/suma-resta-polinomios"
        ],
        "casoDelDia": false,
        "sala": false,
        "archivo": "piezas/h08-division-larga.jsx",
        "dificultad": "dificil",
        "fp": 50,
        "items": {
          "dl1": "(x²+5x+6)÷(x+2): Teo hace 2 pasos, el analista resta, divide y da el residuo (E-P9)",
          "dl2": "(2x²+3x−5)÷(x−1): divide y resta solo",
          "dl3": "(x³−8)÷(x−2): poner 0x² y 0x (E-P8) y escribir el cociente x²+2x+4",
          "dl4": "(x²+3x+5)÷(x+1): cociente x+2, residuo 3"
        }
      },
      {
        "id": "pc-po-h09-esta-bien",
        "tipo": "hacer",
        "formato": "componente",
        "nombre": "¿Está bien la división?",
        "concepto": "precalculo/algoritmo-division",
        "subtema": "division",
        "orden": 9,
        "bases": [
          "precalculo/division-larga",
          "precalculo/producto-polinomios"
        ],
        "casoDelDia": true,
        "sala": true,
        "archivo": "piezas/h09-esta-bien.jsx",
        "dificultad": "medio",
        "fp": 25,
        "items": {
          "v1": "(x²+5x+7)÷(x+2) = x+3, r 1: está bien",
          "v2": "(x²−1)÷(x−1) = x−1: el cociente no cuadra",
          "v3": "(x³+x²+2)÷x² = x, r x²+2: se paró antes",
          "v4": "(2x²+x+1)÷(x+1) = 2x−1, r 2: está bien",
          "v5": "(x²+4x+6)÷(x+2) = x+2, r 0: el residuo está mal"
        },
        "preguntas": [
          {
            "consigna": "Revisas una división: (x² + 5x + 7) ÷ (x + 2) dio cociente x + 3 y residuo 1. ¿Está bien?",
            "opciones": [
              "Sí: (x + 2)(x + 3) + 1 = x² + 5x + 7",
              "No: el cociente debería ser x + 5",
              "No: el residuo debería ser 0",
              "No: el residuo debería ser 7"
            ],
            "correcta": 0,
            "retro": "Comprueba: divisor · cociente + residuo = x² + 5x + 6 + 1, el dividendo."
          },
          {
            "consigna": "El pasante dividió (x² − 1) ÷ (x − 1) y anotó cociente x − 1, residuo 0. ¿Qué falla?",
            "opciones": [
              "El cociente: (x − 1)(x − 1) = x² − 2x + 1",
              "Nada: está bien",
              "El residuo: debería ser 1",
              "El divisor: no se puede dividir"
            ],
            "correcta": 0,
            "retro": "(x − 1)(x − 1) deja −2x; el cociente correcto es x + 1."
          },
          {
            "consigna": "Dividiste (x³ + x² + 2) ÷ x² y te dio cociente x, residuo x² + 2. ¿Terminaste?",
            "opciones": [
              "No: el residuo tiene grado 2 y aún cabe",
              "Sí: la igualdad cuadra",
              "Sí: el residuo nunca importa",
              "No: el cociente debería ser x²"
            ],
            "correcta": 0,
            "retro": "El residuo debe tener menor grado que el divisor: falta + 1 en el cociente."
          }
        ]
      },
      {
        "id": "pc-po-a05-suma-por-diferencia",
        "tipo": "aprender",
        "formato": "componente",
        "nombre": "Suma por diferencia",
        "concepto": "precalculo/suma-por-diferencia",
        "subtema": "productos-notables",
        "orden": 5,
        "bases": [
          "precalculo/producto-polinomios"
        ],
        "casoDelDia": false,
        "sala": false,
        "archivo": "piezas/a05-suma-por-diferencia.jsx"
      },
      {
        "id": "pc-po-a06-cubo-binomio",
        "tipo": "aprender",
        "formato": "componente",
        "nombre": "Cubo de un binomio",
        "concepto": "precalculo/cubo-binomio",
        "subtema": "productos-notables",
        "orden": 6,
        "bases": [
          "precalculo/cuadrado-binomio"
        ],
        "casoDelDia": false,
        "sala": false,
        "archivo": "piezas/a06-cubo-binomio.jsx"
      },
      {
        "id": "pc-po-a07-productos-notables",
        "tipo": "aprender",
        "formato": "componente",
        "nombre": "Productos notables: ¿qué forma tiene?",
        "concepto": "precalculo/productos-notables",
        "subtema": "productos-notables",
        "orden": 7,
        "bases": [
          "precalculo/cuadrado-binomio",
          "precalculo/suma-por-diferencia",
          "precalculo/cubo-binomio"
        ],
        "casoDelDia": false,
        "sala": false,
        "archivo": "piezas/a07-productos-notables.jsx"
      },
      {
        "id": "pc-po-a08-polinomio-entre-monomio",
        "tipo": "aprender",
        "formato": "componente",
        "nombre": "Polinomio entre monomio",
        "concepto": "precalculo/polinomio-entre-monomio",
        "subtema": "division",
        "orden": 8,
        "bases": [
          "precalculo/producto-monomios",
          "precalculo/monomio-por-polinomio"
        ],
        "casoDelDia": false,
        "sala": false,
        "archivo": "piezas/a08-polinomio-entre-monomio.jsx"
      },
      {
        "id": "pc-po-a09-division-larga",
        "tipo": "aprender",
        "formato": "componente",
        "nombre": "División larga de polinomios",
        "concepto": "precalculo/division-larga",
        "subtema": "division",
        "orden": 9,
        "bases": [
          "precalculo/polinomio-entre-monomio",
          "precalculo/producto-polinomios"
        ],
        "casoDelDia": false,
        "sala": false,
        "archivo": "piezas/a09-division-larga.jsx"
      },
      {
        "id": "pc-po-a10-algoritmo-division",
        "tipo": "aprender",
        "formato": "componente",
        "nombre": "Algoritmo de la división",
        "concepto": "precalculo/algoritmo-division",
        "subtema": "division",
        "orden": 10,
        "bases": [
          "precalculo/division-larga"
        ],
        "casoDelDia": false,
        "sala": false,
        "archivo": "piezas/a10-algoritmo-division.jsx"
      }
    ]
  },
  "precalculo/factorizacion": {
    "materia": "precalculo",
    "tema": "factorizacion",
    "estado": "preparacion",
    "subtemas": [
      {
        "id": "que-es-factorizar",
        "nombre": "Qué es factorizar"
      },
      {
        "id": "factor-comun",
        "nombre": "Factor común"
      },
      {
        "id": "agrupacion",
        "nombre": "Agrupación"
      },
      {
        "id": "productos-notables",
        "nombre": "Diferencia de cuadrados y trinomio cuadrado perfecto"
      },
      {
        "id": "trinomios",
        "nombre": "Trinomios x² + bx + c y ax² + bx + c"
      },
      {
        "id": "estrategia",
        "nombre": "Factorizar por completo"
      },
      {
        "id": "para-que-sirve",
        "nombre": "Para qué sirve factorizar"
      },
      {
        "id": "repaso",
        "nombre": "Repaso mezclado"
      }
    ],
    "piezas": [
      {
        "id": "pc-fac-a01-que-es",
        "tipo": "aprender",
        "formato": "componente",
        "nombre": "¿Qué es factorizar?",
        "concepto": "precalculo/factorizar",
        "subtema": "que-es-factorizar",
        "orden": 1,
        "bases": [
          "precalculo/expresiones-equivalentes",
          "precalculo/distributiva"
        ],
        "casoDelDia": false,
        "sala": false,
        "archivo": "piezas/a01-que-es.jsx"
      },
      {
        "id": "pc-fac-a02-factor-comun",
        "tipo": "aprender",
        "formato": "componente",
        "nombre": "Factor común",
        "concepto": "precalculo/factor-comun",
        "subtema": "factor-comun",
        "orden": 2,
        "bases": [
          "precalculo/factorizar",
          "fundamentos/potencias"
        ],
        "casoDelDia": false,
        "sala": false,
        "archivo": "piezas/a02-factor-comun.jsx"
      },
      {
        "id": "pc-fac-a03-agrupacion",
        "tipo": "aprender",
        "formato": "componente",
        "nombre": "Agrupación de términos",
        "concepto": "precalculo/factor-comun",
        "subtema": "agrupacion",
        "orden": 3,
        "bases": [
          "precalculo/factor-comun"
        ],
        "casoDelDia": false,
        "sala": false,
        "archivo": "piezas/a03-agrupacion.jsx"
      },
      {
        "id": "pc-fac-a04-diferencia-cuadrados",
        "tipo": "aprender",
        "formato": "componente",
        "nombre": "Diferencia de cuadrados",
        "concepto": "precalculo/diferencia-de-cuadrados",
        "subtema": "productos-notables",
        "orden": 4,
        "bases": [
          "precalculo/producto-de-binomios",
          "fundamentos/potencias"
        ],
        "casoDelDia": false,
        "sala": false,
        "archivo": "piezas/a04-diferencia-cuadrados.jsx"
      },
      {
        "id": "pc-fac-a05-cuadrado-perfecto",
        "tipo": "aprender",
        "formato": "componente",
        "nombre": "Trinomio cuadrado perfecto",
        "concepto": "precalculo/trinomio-cuadrado-perfecto",
        "subtema": "productos-notables",
        "orden": 5,
        "bases": [
          "precalculo/producto-de-binomios"
        ],
        "casoDelDia": false,
        "sala": false,
        "archivo": "piezas/a05-cuadrado-perfecto.jsx"
      },
      {
        "id": "pc-fac-a06-trinomio-simple",
        "tipo": "aprender",
        "formato": "componente",
        "nombre": "Trinomios x² + bx + c",
        "concepto": "precalculo/trinomio-x2-bx-c",
        "subtema": "trinomios",
        "orden": 6,
        "bases": [
          "precalculo/factorizar",
          "precalculo/producto-de-binomios"
        ],
        "casoDelDia": false,
        "sala": false,
        "archivo": "piezas/a06-trinomio-simple.jsx"
      },
      {
        "id": "pc-fac-a07-trinomio-ac",
        "tipo": "aprender",
        "formato": "componente",
        "nombre": "Trinomios ax² + bx + c: método ac",
        "concepto": "precalculo/trinomio-x2-bx-c",
        "subtema": "trinomios",
        "orden": 7,
        "bases": [
          "precalculo/trinomio-x2-bx-c",
          "precalculo/factor-comun"
        ],
        "casoDelDia": false,
        "sala": false,
        "archivo": "piezas/a07-trinomio-ac.jsx"
      },
      {
        "id": "pc-fac-a08-cubos",
        "tipo": "aprender",
        "formato": "componente",
        "nombre": "Suma y diferencia de cubos",
        "concepto": "precalculo/factorizar",
        "subtema": "productos-notables",
        "orden": 8,
        "bases": [
          "precalculo/diferencia-de-cuadrados",
          "fundamentos/potencias"
        ],
        "casoDelDia": false,
        "sala": false,
        "archivo": "piezas/a08-cubos.jsx"
      },
      {
        "id": "pc-fac-a09-estrategia",
        "tipo": "aprender",
        "formato": "componente",
        "nombre": "Factorizar por completo: la estrategia",
        "concepto": "precalculo/factorizar",
        "subtema": "estrategia",
        "orden": 9,
        "bases": [
          "precalculo/factor-comun",
          "precalculo/diferencia-de-cuadrados",
          "precalculo/trinomio-x2-bx-c"
        ],
        "casoDelDia": false,
        "sala": false,
        "archivo": "piezas/a09-estrategia.jsx"
      },
      {
        "id": "pc-fac-a10-producto-cero",
        "tipo": "aprender",
        "formato": "componente",
        "nombre": "Producto cero: resolver factorizando",
        "concepto": "precalculo/factorizar",
        "subtema": "para-que-sirve",
        "orden": 10,
        "bases": [
          "precalculo/factor-comun",
          "precalculo/trinomio-x2-bx-c"
        ],
        "casoDelDia": false,
        "sala": false,
        "archivo": "piezas/a10-producto-cero.jsx"
      },
      {
        "id": "pc-fac-a11-fracciones",
        "tipo": "aprender",
        "formato": "componente",
        "nombre": "Simplificar fracciones factorizando",
        "concepto": "precalculo/factorizar",
        "subtema": "para-que-sirve",
        "orden": 11,
        "bases": [
          "precalculo/diferencia-de-cuadrados",
          "precalculo/trinomio-x2-bx-c"
        ],
        "casoDelDia": false,
        "sala": false,
        "archivo": "piezas/a11-fracciones.jsx"
      },
      {
        "id": "pc-fac-h01-producto-o-suma",
        "tipo": "hacer",
        "formato": "componente",
        "nombre": "¿Producto o suma?",
        "concepto": "precalculo/factorizar",
        "subtema": "que-es-factorizar",
        "orden": 1,
        "bases": [
          "precalculo/expresiones-equivalentes",
          "precalculo/distributiva"
        ],
        "casoDelDia": false,
        "sala": false,
        "archivo": "piezas/h01-producto-o-suma.jsx",
        "dificultad": "facil",
        "fp": 10,
        "items": {
          "e1": "(x+2)(x+3): producto de dos binomios",
          "e2": "x²+5x+6: suma (forma desarrollada)",
          "e3": "3(x+1): número por binomio",
          "e4": "3x+3: suma de dos términos",
          "e5": "x(x+4): x por binomio",
          "e6": "x²+4x: suma de dos términos",
          "e7": "x(x+1)+2(x+1): suma de productos (la trampa)",
          "e8": "(x+1)²: potencia de un binomio = producto"
        }
      },
      {
        "id": "pc-fac-h02-factor-comun",
        "tipo": "hacer",
        "formato": "componente",
        "nombre": "Lo que se repite en todos",
        "concepto": "precalculo/factor-comun",
        "subtema": "factor-comun",
        "orden": 2,
        "bases": [
          "precalculo/factorizar",
          "fundamentos/potencias"
        ],
        "casoDelDia": false,
        "sala": false,
        "archivo": "piezas/h02-factor-comun.jsx",
        "dificultad": "medio",
        "fp": 25,
        "items": {
          "p1": "4x+8 = 4(□): lo que va dentro",
          "p2": "4x²+6x = □(2x+3): el factor común",
          "p3": "5x²+10x: factorizar solo",
          "p4": "3x+3: no perder el 1 (E-b)",
          "p5": "12x²+8x: el mayor factor común (F2)"
        }
      },
      {
        "id": "pc-fac-h03-libreta-errores",
        "tipo": "hacer",
        "formato": "componente",
        "nombre": "La libreta del aprendiz",
        "concepto": "precalculo/factor-comun",
        "subtema": "factor-comun",
        "orden": 3,
        "bases": [
          "precalculo/factorizar",
          "fundamentos/potencias"
        ],
        "casoDelDia": false,
        "sala": false,
        "archivo": "piezas/h03-libreta-errores.jsx",
        "dificultad": "medio",
        "fp": 25,
        "items": {
          "l1": "3x+3 = 3(x): se pierde el 1 (E-b)",
          "l2": "6x²+9x = 3(2x²+3x): factor común incompleto (F2)",
          "l3": "−x²+4x = −x(x+4): signo al sacar un negativo (E-i)",
          "l4": "10x²−5x = 5x(2x−1): página sin error",
          "l5": "−2x−8: el error está en la línea del medio (E-i)"
        }
      },
      {
        "id": "pc-fac-h04-dos-grupos",
        "tipo": "hacer",
        "formato": "componente",
        "nombre": "Los dos grupos",
        "concepto": "precalculo/factor-comun",
        "subtema": "agrupacion",
        "orden": 4,
        "bases": [
          "precalculo/factor-comun",
          "fundamentos/potencias"
        ],
        "casoDelDia": false,
        "sala": false,
        "archivo": "piezas/h04-dos-grupos.jsx",
        "dificultad": "medio",
        "fp": 25,
        "items": {
          "g1": "x³+2x²+3x+6: agrupar con todos los signos +",
          "g2": "x³+2x²−3x−6: sacar −3 en el segundo grupo (F11)",
          "g3": "2x³−x²+6x−3: paréntesis común con coeficiente",
          "g4": "x³−5x²−2x+10: signo del segundo grupo (F11)"
        }
      },
      {
        "id": "pc-fac-h05-cual-patron",
        "tipo": "hacer",
        "formato": "componente",
        "nombre": "¿Qué patrón es?",
        "concepto": "precalculo/diferencia-de-cuadrados",
        "subtema": "productos-notables",
        "orden": 5,
        "bases": [
          "precalculo/producto-de-binomios",
          "fundamentos/potencias"
        ],
        "casoDelDia": false,
        "sala": false,
        "archivo": "piezas/h05-cual-patron.jsx",
        "dificultad": "medio",
        "fp": 25,
        "items": {
          "q1": "x²−9: diferencia de cuadrados",
          "q2": "x²+6x+9: trinomio cuadrado perfecto",
          "q3": "x²+9: suma de cuadrados, no se parte (E-d)",
          "q4": "x²−10x+25: trinomio cuadrado con signo menos",
          "q5": "4x²−25: diferencia de cuadrados con coeficiente",
          "q6": "x²+5x+9: parece trinomio cuadrado y no lo es"
        }
      },
      {
        "id": "pc-fac-h06-piso-cuadrado",
        "tipo": "hacer",
        "formato": "componente",
        "nombre": "El piso cuadrado",
        "concepto": "precalculo/trinomio-cuadrado-perfecto",
        "subtema": "productos-notables",
        "orden": 6,
        "bases": [
          "precalculo/producto-de-binomios",
          "precalculo/factorizar"
        ],
        "casoDelDia": false,
        "sala": false,
        "archivo": "piezas/h06-piso-cuadrado.jsx",
        "dificultad": "medio",
        "fp": 25,
        "items": {
          "c1": "(x+3)²: cerrar el piso con 6 tiras (E-a)",
          "c2": "(x+2)²: cerrar el piso con 4 tiras",
          "c3": "(x+5)²: cerrar el piso con 10 tiras",
          "c4": "x²+8x+16 = (x+4)²: factorizar desde el piso"
        }
      },
      {
        "id": "pc-fac-h07-par-que-cuadra",
        "tipo": "hacer",
        "formato": "componente",
        "nombre": "El par que cuadra",
        "concepto": "precalculo/trinomio-x2-bx-c",
        "subtema": "trinomios",
        "orden": 7,
        "bases": [
          "precalculo/producto-de-binomios",
          "fundamentos/operaciones"
        ],
        "casoDelDia": false,
        "sala": false,
        "archivo": "piezas/h07-par-que-cuadra.jsx",
        "dificultad": "medio",
        "fp": 25,
        "items": {
          "t1": "x²+5x+6: par que multiplica 6 y suma 5 (E-c)",
          "t2": "x²+7x+12",
          "t3": "x²+x−6: c negativo, signos distintos (F7)",
          "t4": "x²−7x+10: b negativo, los dos negativos",
          "t5": "x²−x−12: los dos signos en juego"
        }
      },
      {
        "id": "pc-fac-h08-metodo-ac",
        "tipo": "hacer",
        "formato": "componente",
        "nombre": "Método ac, de la mano a solo",
        "concepto": "precalculo/trinomio-x2-bx-c",
        "subtema": "trinomios",
        "orden": 8,
        "bases": [
          "precalculo/trinomio-x2-bx-c",
          "precalculo/factor-comun"
        ],
        "casoDelDia": false,
        "sala": false,
        "archivo": "piezas/h08-metodo-ac.jsx",
        "dificultad": "dificil",
        "fp": 50,
        "items": {
          "a1": "2x²+7x+3: ejemplo completo, solo el resultado (E-F7)",
          "a2": "3x²+10x+8: el par y el resultado",
          "a3": "2x²+5x−3: a·c, el par y el resultado (c negativo)",
          "a4": "6x²+x−2: solo, sin pasos"
        }
      },
      {
        "id": "pc-fac-h09-hasta-el-fondo",
        "tipo": "hacer",
        "formato": "componente",
        "nombre": "Hasta el fondo",
        "concepto": "precalculo/factorizar",
        "subtema": "estrategia",
        "orden": 9,
        "bases": [
          "precalculo/factor-comun",
          "precalculo/diferencia-de-cuadrados",
          "precalculo/trinomio-x2-bx-c"
        ],
        "casoDelDia": false,
        "sala": false,
        "archivo": "piezas/h09-hasta-el-fondo.jsx",
        "dificultad": "dificil",
        "fp": 50,
        "items": {
          "f1": "2x²−8: factor común y luego diferencia de cuadrados (E-e)",
          "f2": "x⁴−16: dos veces diferencia de cuadrados; x²+4 se queda (F10, E-d)",
          "f3": "3x³+6x²−24x: factor común y luego trinomio",
          "f4": "x³−x: factor común y luego diferencia de cuadrados"
        }
      },
      {
        "id": "pc-fac-h10-producto-cero",
        "tipo": "hacer",
        "formato": "componente",
        "nombre": "La balanza en cero",
        "concepto": "precalculo/factorizar",
        "subtema": "para-que-sirve",
        "orden": 10,
        "bases": [
          "fundamentos/igualdad",
          "precalculo/trinomio-x2-bx-c"
        ],
        "casoDelDia": false,
        "sala": false,
        "archivo": "piezas/h10-producto-cero.jsx",
        "dificultad": "dificil",
        "fp": 50,
        "items": {
          "z1": "(x−2)(x−3)=0: las dos soluciones",
          "z2": "x(x+5)=0: no olvidar x = 0",
          "z3": "x²−7x=0: factorizar, no dividir entre x (E-h)",
          "z4": "(x−1)(x−4)=10: el truco solo vale con 0 (E-g)",
          "z5": "x²+x−12=0: factorizar y resolver"
        }
      },
      {
        "id": "pc-fac-h11-se-cancela",
        "tipo": "hacer",
        "formato": "componente",
        "nombre": "¿Se puede cancelar?",
        "concepto": "precalculo/factorizar",
        "subtema": "para-que-sirve",
        "orden": 11,
        "bases": [
          "precalculo/factor-comun",
          "precalculo/diferencia-de-cuadrados",
          "precalculo/trinomio-x2-bx-c"
        ],
        "casoDelDia": false,
        "sala": false,
        "archivo": "piezas/h11-se-cancela.jsx",
        "dificultad": "dificil",
        "fp": 50,
        "items": {
          "k1": "(x+5)/x: no se cancela nada (E-f)",
          "k2": "x(x+3)/(x(x−1)): cancelar el factor x",
          "k3": "(x²−16)/(x−4): factorizar y cancelar (x−4)",
          "k4": "(2x+4)/(x+2): factor común y cancelar",
          "k5": "(x²+5x+6)/(x²+2x): factorizar los dos pisos"
        }
      },
      {
        "id": "pc-fac-h12-repaso-mezclado",
        "tipo": "hacer",
        "formato": "componente",
        "nombre": "Repaso mezclado",
        "concepto": "precalculo/factorizar",
        "subtema": "repaso",
        "orden": 12,
        "bases": [
          "precalculo/factor-comun",
          "precalculo/diferencia-de-cuadrados",
          "precalculo/trinomio-cuadrado-perfecto",
          "precalculo/trinomio-x2-bx-c"
        ],
        "casoDelDia": false,
        "sala": false,
        "archivo": "piezas/h12-repaso-mezclado.jsx",
        "dificultad": "dificil",
        "fp": 50,
        "items": {
          "m1": "6x²+15x: factor común",
          "m2": "x²−49: diferencia de cuadrados",
          "m3": "x²+10x+25: trinomio cuadrado perfecto",
          "m4": "x²−2x−15: trinomio con par",
          "m5": "2x²+x−6: método ac",
          "m6": "x³+3x²+2x+6: agrupación",
          "m7": "3x²−12: factor común y diferencia de cuadrados",
          "m8": "x²+16: no se parte",
          "m9": "x³−9x: factor común y diferencia de cuadrados",
          "m10": "x²+8x+12: trinomio con par"
        }
      }
    ]
  },
  "precalculo/expresiones-racionales": {
    "materia": "precalculo",
    "tema": "expresiones-racionales",
    "estado": "preparacion",
    "subtemas": [
      {
        "id": "multiplicacion-division",
        "nombre": "Dominio, simplificar, multiplicar y dividir"
      },
      {
        "id": "suma-resta",
        "nombre": "Suma y resta de fracciones algebraicas"
      },
      {
        "id": "repaso",
        "nombre": "Repaso mezclado"
      }
    ],
    "piezas": [
      {
        "id": "pc-fr-a01-expresion-racional",
        "tipo": "aprender",
        "formato": "componente",
        "nombre": "Expresión racional y su dominio",
        "concepto": "precalculo/expresion-racional",
        "subtema": "multiplicacion-division",
        "orden": 1,
        "bases": [
          "precalculo/racionales",
          "precalculo/factorizar"
        ],
        "casoDelDia": false,
        "sala": false,
        "archivo": "piezas/a01-expresion-racional.jsx"
      },
      {
        "id": "pc-fr-h01-valores-prohibidos",
        "tipo": "hacer",
        "formato": "componente",
        "nombre": "Los valores prohibidos",
        "concepto": "precalculo/expresion-racional",
        "subtema": "multiplicacion-division",
        "orden": 1,
        "bases": [
          "precalculo/factorizar",
          "precalculo/diferencia-de-cuadrados",
          "precalculo/trinomio-x2-bx-c"
        ],
        "casoDelDia": false,
        "sala": false,
        "archivo": "piezas/h01-valores-prohibidos.jsx",
        "dificultad": "facil",
        "fp": 10,
        "items": {
          "d1": "(x−1)/(x+2): x ≠ −2; el 1 de arriba no prohíbe (E-R1)",
          "d2": "7/(x(x−5)): x ≠ 0, 5",
          "d3": "(x+3)/(x²−9): x ≠ 3, −3 (0/0 tampoco existe)",
          "d4": "(2x+1)/(x²+x−6): x ≠ −3, 2",
          "d5": "(x²−4)/(x²+4): ninguno (±2 solo anulan arriba)"
        }
      },
      {
        "id": "pc-fr-a03-multiplicar",
        "tipo": "aprender",
        "formato": "componente",
        "nombre": "Multiplicar fracciones algebraicas",
        "concepto": "precalculo/producto-racional",
        "subtema": "multiplicacion-division",
        "orden": 3,
        "bases": [
          "precalculo/simplificar-racional",
          "precalculo/producto-fracciones",
          "precalculo/factorizar"
        ],
        "casoDelDia": false,
        "sala": false,
        "archivo": "piezas/a03-multiplicar.jsx"
      },
      {
        "id": "pc-fr-a04-dividir",
        "tipo": "aprender",
        "formato": "componente",
        "nombre": "Dividir fracciones algebraicas",
        "concepto": "precalculo/division-racional",
        "subtema": "multiplicacion-division",
        "orden": 4,
        "bases": [
          "precalculo/producto-racional",
          "precalculo/producto-fracciones"
        ],
        "casoDelDia": false,
        "sala": false,
        "archivo": "piezas/a04-dividir.jsx"
      },
      {
        "id": "pc-fr-a05-mismo-denominador",
        "tipo": "aprender",
        "formato": "componente",
        "nombre": "Sumar y restar con igual denominador",
        "concepto": "precalculo/suma-mismo-denominador",
        "subtema": "suma-resta",
        "orden": 5,
        "bases": [
          "precalculo/suma-fracciones",
          "precalculo/suma-resta-polinomios"
        ],
        "casoDelDia": false,
        "sala": false,
        "archivo": "piezas/a05-mismo-denominador.jsx"
      },
      {
        "id": "pc-fr-a06-comun-denominador",
        "tipo": "aprender",
        "formato": "componente",
        "nombre": "Mínimo común denominador",
        "concepto": "precalculo/mcd-algebraico",
        "subtema": "suma-resta",
        "orden": 6,
        "bases": [
          "precalculo/mcd-mcm",
          "precalculo/factorizar"
        ],
        "casoDelDia": false,
        "sala": false,
        "archivo": "piezas/a06-comun-denominador.jsx"
      },
      {
        "id": "pc-fr-a07-distinto-denominador",
        "tipo": "aprender",
        "formato": "componente",
        "nombre": "Sumar y restar con distinto denominador",
        "concepto": "precalculo/suma-racional",
        "subtema": "suma-resta",
        "orden": 7,
        "bases": [
          "precalculo/mcd-algebraico",
          "precalculo/suma-mismo-denominador",
          "precalculo/suma-fracciones"
        ],
        "casoDelDia": false,
        "sala": false,
        "archivo": "piezas/a07-distinto-denominador.jsx"
      },
      {
        "id": "pc-fr-a08-errores-reparto",
        "tipo": "aprender",
        "formato": "componente",
        "nombre": "Errores de reparto",
        "concepto": "precalculo/errores-racionales",
        "subtema": "suma-resta",
        "orden": 8,
        "bases": [
          "precalculo/suma-racional",
          "precalculo/suma-fracciones"
        ],
        "casoDelDia": false,
        "sala": false,
        "archivo": "piezas/a08-errores-reparto.jsx"
      },
      {
        "id": "pc-fr-a09-fraccion-compleja",
        "tipo": "aprender",
        "formato": "componente",
        "nombre": "Fracciones complejas",
        "concepto": "precalculo/fraccion-compleja",
        "subtema": "multiplicacion-division",
        "orden": 9,
        "bases": [
          "precalculo/division-racional",
          "precalculo/suma-racional"
        ],
        "casoDelDia": false,
        "sala": false,
        "archivo": "piezas/a09-fraccion-compleja.jsx"
      },
      {
        "id": "pc-fr-h03-costo-delegado",
        "tipo": "hacer",
        "formato": "componente",
        "nombre": "Costo por delegado",
        "concepto": "precalculo/producto-racional",
        "subtema": "multiplicacion-division",
        "orden": 3,
        "bases": [
          "precalculo/expresion-racional",
          "precalculo/simplificar-racional",
          "precalculo/producto-fracciones",
          "precalculo/factorizar"
        ],
        "casoDelDia": false,
        "sala": false,
        "archivo": "piezas/h03-costo-delegado.jsx",
        "dificultad": "medio",
        "fp": 25,
        "items": {
          "c1": "(x+2)/(x−1) · (x−1)/(x+5) → (x+2)/(x+5); Teo cancela (guiado)",
          "c2": "(x²−4)/(3x) · 6x/(x+2) → 2(x−2); cancelas tú",
          "c3": "(x²+3x)/(x−2) · (x²−4)/(x²+5x+6) → x",
          "c4": "(x²−1)/(x²+2x) · x/(x−1) → (x+1)/(x+2); sin fichas, confirman al final"
        }
      },
      {
        "id": "pc-fr-h04-libreta-division",
        "tipo": "hacer",
        "formato": "componente",
        "nombre": "La libreta del pasante",
        "concepto": "precalculo/division-racional",
        "subtema": "multiplicacion-division",
        "orden": 4,
        "bases": [
          "precalculo/producto-racional",
          "precalculo/producto-fracciones"
        ],
        "casoDelDia": false,
        "sala": false,
        "archivo": "piezas/h04-libreta-division.jsx",
        "dificultad": "medio",
        "fp": 25,
        "items": {
          "e1": "(x+1)/x ÷ (x+1)/x²: invirtió la primera (E-R3) → x",
          "e2": "(x²−9)/(2x) ÷ (x+3)/(4x): sin error → 2(x−3)",
          "e3": "6/(x−2) ÷ 3/(x²−4): invirtió las dos → 2(x+2)",
          "e4": "x/(x+4) ÷ x²/(x+4): canceló mal al final → 1/x"
        }
      },
      {
        "id": "pc-fr-h05-menos-reparte",
        "tipo": "hacer",
        "formato": "componente",
        "nombre": "El menos que reparte",
        "concepto": "precalculo/suma-mismo-denominador",
        "subtema": "suma-resta",
        "orden": 5,
        "bases": [
          "precalculo/suma-resta-polinomios",
          "precalculo/suma-fracciones",
          "precalculo/simplificar-racional"
        ],
        "casoDelDia": false,
        "sala": false,
        "archivo": "piezas/h05-menos-reparte.jsx",
        "dificultad": "medio",
        "fp": 25,
        "items": {
          "s1": "3x/(x+1) + 2x/(x+1) → 5x/(x+1)",
          "s2": "(x+1)/(x−2) − (x−3)/(x−2) → 4/(x−2) (E-R4)",
          "s3": "(2x+5)/(x+3) − (x+2)/(x+3) → 1",
          "s4": "(x²−x)/(x+2) − (x²−3x−4)/(x+2) → 2"
        }
      },
      {
        "id": "pc-fr-h06-denominador-comun",
        "tipo": "hacer",
        "formato": "componente",
        "nombre": "El denominador común",
        "concepto": "precalculo/mcd-algebraico",
        "subtema": "suma-resta",
        "orden": 6,
        "bases": [
          "precalculo/mcd-mcm",
          "precalculo/factorizar",
          "precalculo/diferencia-de-cuadrados",
          "precalculo/trinomio-x2-bx-c"
        ],
        "casoDelDia": false,
        "sala": false,
        "archivo": "piezas/h06-denominador-comun.jsx",
        "dificultad": "medio",
        "fp": 25,
        "items": {
          "m1": "12 y 18 con primos → 2²·3² = 36",
          "m2": "x(x+1) y x(x−1) → x(x+1)(x−1)",
          "m3": "x²−4 y x+2 (factorizar) → (x+2)(x−2)",
          "m4": "x²(x+3) y x(x+3)² → x²(x+3)²",
          "m5": "x²+5x+6 y x²−9 (factorizar) → (x+2)(x+3)(x−3)"
        }
      },
      {
        "id": "pc-fr-h07-traductores",
        "tipo": "hacer",
        "formato": "componente",
        "nombre": "Los dos traductores",
        "concepto": "precalculo/suma-racional",
        "subtema": "suma-resta",
        "orden": 7,
        "bases": [
          "precalculo/mcd-algebraico",
          "precalculo/suma-mismo-denominador",
          "precalculo/suma-fracciones"
        ],
        "casoDelDia": false,
        "sala": false,
        "archivo": "piezas/h07-traductores.jsx",
        "dificultad": "dificil",
        "fp": 50,
        "items": {
          "t1": "1/x + 1/(x+2) → (2x+2)/(x(x+2)); m. c. d. y amplificación dados (E-R5)",
          "t2": "1/x + 1/(2x) → 3/(2x); m. c. d. dado",
          "t3": "1/x + 1/x² → (x+1)/x²; solo",
          "t4": "1/(x−1) − 1/(x+1) → 2/((x−1)(x+1)); resta, solo"
        }
      },
      {
        "id": "pc-fr-h08-igual-distinto",
        "tipo": "hacer",
        "formato": "componente",
        "nombre": "¿Igual o distinto?",
        "concepto": "precalculo/errores-racionales",
        "subtema": "suma-resta",
        "orden": 8,
        "bases": [
          "precalculo/suma-racional",
          "precalculo/expresiones-equivalentes"
        ],
        "casoDelDia": false,
        "sala": false,
        "archivo": "piezas/h08-igual-distinto.jsx",
        "dificultad": "facil",
        "fp": 10,
        "items": {
          "q1": "1/x + 1/y vs 1/(x+y): distintas (E-R6), siempre primera",
          "q2": "(x+y)/5 vs x/5 + y/5: iguales",
          "q3": "6/(x+y) vs 6/x + 6/y: distintas (E-R7)",
          "q4": "1/x + 1/y vs (x+y)/(xy): iguales",
          "q5": "(x+3)/3 vs x: distintas (E-R2)"
        }
      },
      {
        "id": "pc-fr-h09-fraccion-compleja",
        "tipo": "hacer",
        "formato": "componente",
        "nombre": "El edificio de fracciones",
        "concepto": "precalculo/fraccion-compleja",
        "subtema": "multiplicacion-division",
        "orden": 9,
        "bases": [
          "precalculo/division-racional",
          "precalculo/suma-racional",
          "precalculo/mcd-algebraico"
        ],
        "casoDelDia": false,
        "sala": false,
        "archivo": "piezas/h09-fraccion-compleja.jsx",
        "dificultad": "dificil",
        "fp": 50,
        "items": {
          "f1": "(1 + 1/x)/(1 − 1/x) → (x+1)/(x−1); primer paso de los dos métodos",
          "f2": "(1/x − 1/2)/(x − 2) → −1/(2x); paso del método elegido",
          "f3": "(x − 4/x)/(1 + 2/x) → x − 2; paso del método elegido",
          "f4": "(1/x + 1/(x+1)) / (1/(x(x+1))) → 2x + 1; sin pasos"
        }
      },
      {
        "id": "pc-fr-h10-repaso",
        "tipo": "hacer",
        "formato": "componente",
        "nombre": "Repaso de la cumbre",
        "concepto": "precalculo/suma-racional",
        "subtema": "repaso",
        "orden": 10,
        "bases": [
          "precalculo/suma-fracciones",
          "precalculo/factorizar",
          "precalculo/simplificar-racional",
          "precalculo/division-racional",
          "precalculo/suma-mismo-denominador",
          "precalculo/fraccion-compleja"
        ],
        "casoDelDia": false,
        "sala": false,
        "archivo": "piezas/h10-repaso.jsx",
        "dificultad": "medio",
        "fp": 25,
        "items": {
          "r1": "5/6 − 1/4 → 7/12 (T1)",
          "r2": "(x²−5x+6)/(x−3) → x−2 (R2)",
          "r3": "1/x + 1/(x+1) → (2x+1)/(x(x+1)) (R7)",
          "r4": "(x²−1)/x ÷ (x+1)/x² → x(x−1) (R4)",
          "r5": "(3x+1)/(x−2) − (x+5)/(x−2) → 2 (R5)",
          "r6": "(1 − 1/x)/(x − 1) → 1/x (R9)"
        }
      }
    ]
  },
  "precalculo/ecuaciones": {
    "materia": "precalculo",
    "tema": "ecuaciones",
    "estado": "preparacion",
    "subtemas": [
      {
        "id": "lineales",
        "nombre": "Ecuaciones lineales"
      },
      {
        "id": "cuadraticas",
        "nombre": "Ecuaciones cuadráticas"
      },
      {
        "id": "aplicaciones",
        "nombre": "Fracciones algebraicas y problemas"
      },
      {
        "id": "repaso",
        "nombre": "Repaso mezclado"
      }
    ],
    "piezas": [
      {
        "id": "pc-ec-a01-resolver",
        "tipo": "aprender",
        "formato": "componente",
        "nombre": "Qué es resolver una ecuación",
        "concepto": "precalculo/resolver-ecuacion",
        "subtema": "lineales",
        "orden": 1,
        "bases": [
          "precalculo/evaluar-expresion",
          "fundamentos/igualdad"
        ],
        "casoDelDia": false,
        "sala": false,
        "archivo": "piezas/a01-resolver.jsx"
      },
      {
        "id": "pc-ec-a02-lineales",
        "tipo": "aprender",
        "formato": "componente",
        "nombre": "Ecuaciones lineales: deshacer al revés",
        "concepto": "precalculo/ecuacion-lineal",
        "subtema": "lineales",
        "orden": 2,
        "bases": [
          "precalculo/resolver-ecuacion",
          "precalculo/terminos-semejantes"
        ],
        "casoDelDia": false,
        "sala": false,
        "archivo": "piezas/a02-lineales.jsx"
      },
      {
        "id": "pc-ec-a03-fracciones",
        "tipo": "aprender",
        "formato": "componente",
        "nombre": "Ecuaciones lineales con fracciones",
        "concepto": "precalculo/lineal-con-fracciones",
        "subtema": "lineales",
        "orden": 3,
        "bases": [
          "precalculo/ecuacion-lineal",
          "precalculo/mcd-mcm"
        ],
        "casoDelDia": false,
        "sala": false,
        "archivo": "piezas/a03-fracciones.jsx"
      },
      {
        "id": "pc-ec-a04-casos-especiales",
        "tipo": "aprender",
        "formato": "componente",
        "nombre": "Sin solución e infinitas soluciones",
        "concepto": "precalculo/casos-especiales-ecuacion",
        "subtema": "lineales",
        "orden": 4,
        "bases": [
          "precalculo/ecuacion-lineal"
        ],
        "casoDelDia": false,
        "sala": false,
        "archivo": "piezas/a04-casos-especiales.jsx"
      },
      {
        "id": "pc-ec-a05-despejar",
        "tipo": "aprender",
        "formato": "componente",
        "nombre": "Despejar una variable de una fórmula",
        "concepto": "precalculo/despejar-formula",
        "subtema": "lineales",
        "orden": 5,
        "bases": [
          "precalculo/ecuacion-lineal"
        ],
        "casoDelDia": false,
        "sala": false,
        "archivo": "piezas/a05-despejar.jsx"
      },
      {
        "id": "pc-ec-a07-perder-soluciones",
        "tipo": "aprender",
        "formato": "componente",
        "nombre": "Dividir entre x pierde soluciones",
        "concepto": "precalculo/perder-soluciones",
        "subtema": "cuadraticas",
        "orden": 7,
        "bases": [
          "precalculo/producto-cero",
          "precalculo/factorizar"
        ],
        "casoDelDia": false,
        "sala": false,
        "archivo": "piezas/a07-perder-soluciones.jsx"
      },
      {
        "id": "pc-ec-a08-completar-cuadrado",
        "tipo": "aprender",
        "formato": "componente",
        "nombre": "Completar el cuadrado",
        "concepto": "precalculo/completar-cuadrado",
        "subtema": "cuadraticas",
        "orden": 8,
        "bases": [
          "precalculo/cuadrado-binomio",
          "precalculo/resolver-ecuacion"
        ],
        "casoDelDia": false,
        "sala": false,
        "archivo": "piezas/a08-completar-cuadrado.jsx"
      },
      {
        "id": "pc-ec-a09-formula-cuadratica",
        "tipo": "aprender",
        "formato": "componente",
        "nombre": "La fórmula cuadrática",
        "concepto": "precalculo/formula-cuadratica",
        "subtema": "cuadraticas",
        "orden": 9,
        "bases": [
          "precalculo/completar-cuadrado"
        ],
        "casoDelDia": false,
        "sala": false,
        "archivo": "piezas/a09-formula-cuadratica.jsx"
      },
      {
        "id": "pc-ec-a10-discriminante",
        "tipo": "aprender",
        "formato": "componente",
        "nombre": "El discriminante",
        "concepto": "precalculo/discriminante",
        "subtema": "cuadraticas",
        "orden": 10,
        "bases": [
          "precalculo/formula-cuadratica"
        ],
        "casoDelDia": false,
        "sala": false,
        "archivo": "piezas/a10-discriminante.jsx"
      },
      {
        "id": "pc-ec-a11-elegir-metodo",
        "tipo": "aprender",
        "formato": "componente",
        "nombre": "Elegir el método",
        "concepto": "precalculo/elegir-metodo-cuadratica",
        "subtema": "cuadraticas",
        "orden": 11,
        "bases": [
          "precalculo/producto-cero",
          "precalculo/perder-soluciones",
          "precalculo/completar-cuadrado",
          "precalculo/formula-cuadratica"
        ],
        "casoDelDia": false,
        "sala": false,
        "archivo": "piezas/a11-elegir-metodo.jsx"
      },
      {
        "id": "pc-ec-a12-ecuacion-racional",
        "tipo": "aprender",
        "formato": "componente",
        "nombre": "Ecuaciones con fracciones algebraicas",
        "concepto": "precalculo/ecuacion-racional",
        "subtema": "aplicaciones",
        "orden": 12,
        "bases": [
          "precalculo/lineal-con-fracciones",
          "precalculo/expresion-racional",
          "precalculo/suma-racional"
        ],
        "casoDelDia": false,
        "sala": false,
        "archivo": "piezas/a12-ecuacion-racional.jsx"
      },
      {
        "id": "pc-ec-a13-plantear-ecuacion",
        "tipo": "aprender",
        "formato": "componente",
        "nombre": "Plantear una ecuación desde un problema",
        "concepto": "precalculo/plantear-ecuacion",
        "subtema": "aplicaciones",
        "orden": 13,
        "bases": [
          "precalculo/ecuacion-lineal",
          "precalculo/formula-cuadratica"
        ],
        "casoDelDia": false,
        "sala": false,
        "archivo": "piezas/a13-plantear-ecuacion.jsx"
      },
      {
        "id": "pc-ec-h01-balanza-dias",
        "tipo": "hacer",
        "formato": "componente",
        "nombre": "La balanza de los días",
        "concepto": "precalculo/ecuacion-lineal",
        "subtema": "lineales",
        "orden": 1,
        "bases": [
          "precalculo/resolver-ecuacion",
          "precalculo/operaciones-con-signos",
          "fundamentos/ecuacion"
        ],
        "casoDelDia": false,
        "sala": false,
        "archivo": "piezas/h01-balanza-dias.jsx",
        "dificultad": "facil",
        "fp": 10,
        "items": {
          "b1": "2x + 6 = 10 → x = 2 (con pista: primero −6)",
          "b2": "3x − 4 = 11 → x = 5",
          "b3": "5x + 3 = 2x + 15 → x = 4 (x en los dos platos)",
          "b4": "x/4 + 1 = 3 → x = 8",
          "b5": "4x − 7 = 2x + 5 → x = 6, sin fichas (se escribe)"
        }
      },
      {
        "id": "pc-ec-h02-libreta-lineal",
        "tipo": "hacer",
        "formato": "componente",
        "nombre": "La libreta del pasante",
        "concepto": "precalculo/ecuacion-lineal",
        "subtema": "lineales",
        "orden": 2,
        "bases": [
          "precalculo/resolver-ecuacion",
          "precalculo/lineal-con-fracciones",
          "precalculo/mcd-mcm"
        ],
        "casoDelDia": false,
        "sala": false,
        "archivo": "piezas/h02-libreta-lineal.jsx",
        "dificultad": "medio",
        "fp": 25,
        "items": {
          "e1": "4x + 8 = 20; la libreta divide solo 4x (E-Q1) → x = 3",
          "e2": "3x − 4 = 8; signo al pasar (E-Q2) → x = 4",
          "e3": "x/2 + 3 = 5; multiplica solo x/2 (E-Q3) → x = 4",
          "e4": "5x − 2 = 3x + 6 → x = 4, sin error",
          "e5": "x/3 + 1/2 = 5/6; 6 · 1/2 mal (E-Q3) → x = 1"
        }
      },
      {
        "id": "pc-ec-h03-una-ninguna-infinitas",
        "tipo": "hacer",
        "formato": "componente",
        "nombre": "¿Una, ninguna o infinitas?",
        "concepto": "precalculo/casos-especiales-ecuacion",
        "subtema": "lineales",
        "orden": 3,
        "bases": [
          "precalculo/ecuacion-lineal",
          "precalculo/resolver-ecuacion"
        ],
        "casoDelDia": true,
        "sala": true,
        "archivo": "piezas/h03-una-ninguna-infinitas.jsx",
        "dificultad": "facil",
        "fp": 10,
        "items": {
          "q1": "x + 1 = x + 2 → ninguna (1 = 2)",
          "q2": "2(x + 3) = 2x + 6 → infinitas",
          "q3": "3x + 1 = x + 7 → una (x = 3)",
          "q4": "4x − 8 = 4(x − 2) → infinitas",
          "q5": "5 − 2x = −2x + 1 → ninguna",
          "q6": "3(x − 1) = 2x − 3 → una (x = 0: cero también es solución)"
        },
        "preguntas": [
          {
            "consigna": "Eres analista de la cumbre. Al quitar las x de los dos lados de x + 1 = x + 2 queda 1 = 2. ¿Cuántas soluciones tiene?",
            "opciones": [
              "Ninguna",
              "Una",
              "Infinitas"
            ],
            "correcta": 0,
            "retro": "1 = 2 es falso con cualquier x: ninguna."
          },
          {
            "consigna": "Eres analista de la cumbre. La ecuación 2(x + 3) = 2x + 6 queda 6 = 6 al quitar 2x de los dos lados. ¿Cuántas soluciones tiene?",
            "opciones": [
              "Infinitas",
              "Ninguna",
              "Una: x = 0"
            ],
            "correcta": 0,
            "retro": "6 = 6 es verdad con cualquier x: infinitas."
          },
          {
            "consigna": "Eres analista de la cumbre. Al resolver 3(x − 1) = 2x − 3 queda x = 0. ¿Cuántas soluciones tiene?",
            "opciones": [
              "Una: x = 0",
              "Ninguna",
              "Infinitas"
            ],
            "correcta": 0,
            "retro": "x = 0 es una solución: 3(−1) = −3."
          }
        ]
      },
      {
        "id": "pc-ec-h04-que-tasa",
        "tipo": "hacer",
        "formato": "componente",
        "nombre": "¿Qué tasa hace falta?",
        "concepto": "precalculo/despejar-formula",
        "subtema": "lineales",
        "orden": 4,
        "bases": [
          "precalculo/ecuacion-lineal",
          "precalculo/evaluar-expresion"
        ],
        "casoDelDia": false,
        "sala": false,
        "archivo": "piezas/h04-que-tasa.jsx",
        "dificultad": "medio",
        "fp": 25,
        "items": {
          "t1": "I = P·r·t → r = I/(P·t); con I = 6, P = 40, t = 3: r = 0,05 (con la operación de Teo)",
          "t2": "I = P·r·t → t = I/(P·r); con I = 9, P = 60, r = 0,05: t = 3",
          "t3": "P = 2l + 2a → a = (P − 2l)/2; con P = 46, l = 15: a = 8",
          "t4": "F = 9C/5 + 32 → C = 5(F − 32)/9; con F = 77: C = 25"
        }
      },
      {
        "id": "pc-ec-h05-soluciones-perdidas",
        "tipo": "hacer",
        "formato": "componente",
        "nombre": "Las soluciones perdidas",
        "concepto": "precalculo/perder-soluciones",
        "subtema": "cuadraticas",
        "orden": 5,
        "bases": [
          "precalculo/producto-cero",
          "precalculo/factorizar",
          "precalculo/potencias-y-raices"
        ],
        "casoDelDia": false,
        "sala": false,
        "archivo": "piezas/h05-soluciones-perdidas.jsx",
        "dificultad": "medio",
        "fp": 25,
        "items": {
          "p1": "(x − 2)(x − 3) = 6; producto cero con 6 (E-Q4) → 0 y 5",
          "p2": "x² = 3x; divide entre x (E-Q5) → 0 y 3",
          "p3": "x² = 16; olvida el ± (E-Q6) → 4 y −4",
          "p4": "x² + 2x = 8 → −4 y 2, sin error",
          "p5": "2x² = 10x; la línea 2 divide entre x (E-Q5) → 0 y 5"
        }
      },
      {
        "id": "pc-ec-h06-esquina-que-falta",
        "tipo": "hacer",
        "formato": "componente",
        "nombre": "La esquina que falta",
        "concepto": "precalculo/completar-cuadrado",
        "subtema": "cuadraticas",
        "orden": 6,
        "bases": [
          "precalculo/cuadrado-binomio",
          "precalculo/resolver-ecuacion",
          "precalculo/formula-cuadratica"
        ],
        "casoDelDia": false,
        "sala": false,
        "archivo": "piezas/h06-esquina-que-falta.jsx",
        "dificultad": "medio",
        "fp": 25,
        "items": {
          "c1": "x² + 6x = 16: esquina 3 × 3, (x + 3)² = 25 → 2 y −8 (con los pasos)",
          "c2": "x² + 4x = 12: esquina 2 × 2 → 2 y −6",
          "c3": "x² + 10x = −9: esquina 5 × 5 → −1 y −9",
          "c4": "2x² + 3x − 2 = 0 con la fórmula → 1/2 y −2 (típicos E-Q7 y signo de −b)"
        }
      },
      {
        "id": "pc-ec-h07-cuantas-soluciones",
        "tipo": "hacer",
        "formato": "componente",
        "nombre": "¿Cuántas soluciones?",
        "concepto": "precalculo/discriminante",
        "subtema": "cuadraticas",
        "orden": 7,
        "bases": [
          "precalculo/formula-cuadratica",
          "precalculo/operaciones-con-signos",
          "precalculo/potencias-y-raices"
        ],
        "casoDelDia": true,
        "sala": true,
        "archivo": "piezas/h07-cuantas-soluciones.jsx",
        "dificultad": "facil",
        "fp": 10,
        "items": {
          "d1": "x² − 6x + 5 = 0 → D = 16, dos",
          "d2": "x² − 4x + 4 = 0 → D = 0, una",
          "d3": "x² + 2x + 5 = 0 → D = −16, ninguna",
          "d4": "2x² + 3x + 4 = 0 → D = −23, ninguna",
          "d5": "−x² + 4x − 1 = 0 → D = 12, dos (a negativo)"
        },
        "preguntas": [
          {
            "consigna": "Eres analista de la cumbre. En x² − 6x + 5 = 0, el discriminante b² − 4ac da 16. ¿Cuántas soluciones reales hay?",
            "opciones": [
              "Dos",
              "Una",
              "Ninguna"
            ],
            "correcta": 0,
            "retro": "D > 0: +√16 y −√16 dan dos soluciones."
          },
          {
            "consigna": "Eres analista de la cumbre. En x² − 4x + 4 = 0, el discriminante b² − 4ac da 0. ¿Cuántas soluciones reales hay?",
            "opciones": [
              "Una",
              "Dos",
              "Ninguna"
            ],
            "correcta": 0,
            "retro": "D = 0: +√0 y −√0 son lo mismo, una solución."
          },
          {
            "consigna": "Eres analista de la cumbre. En x² + 2x + 5 = 0, el discriminante b² − 4ac da −16. ¿Cuántas soluciones reales hay?",
            "opciones": [
              "Ninguna",
              "Una",
              "Dos"
            ],
            "correcta": 0,
            "retro": "D < 0: ningún real al cuadrado da negativo."
          }
        ]
      },
      {
        "id": "pc-ec-h08-elige-metodo",
        "tipo": "hacer",
        "formato": "componente",
        "nombre": "Elige el método",
        "concepto": "precalculo/elegir-metodo-cuadratica",
        "subtema": "cuadraticas",
        "orden": 8,
        "bases": [
          "precalculo/producto-cero",
          "precalculo/completar-cuadrado",
          "precalculo/formula-cuadratica",
          "precalculo/factorizar"
        ],
        "casoDelDia": false,
        "sala": false,
        "archivo": "piezas/h08-elige-metodo.jsx",
        "dificultad": "dificil",
        "fp": 50,
        "items": {
          "e1": "(x − 3)² = 25 → raíz: 8 y −2",
          "e2": "x² − 7x + 12 = 0 → factorizar: 3 y 4",
          "e3": "x² + 8x = 20 → completar o factorizar: 2 y −10",
          "e4": "6x² − x − 2 = 0 → fórmula: 2/3 y −1/2",
          "e5": "x² = 5x → factorizar: 0 y 5",
          "e6": "4x² = 9 → raíz o factorizar: 3/2 y −3/2"
        }
      },
      {
        "id": "pc-ec-h09-sirve-solucion",
        "tipo": "hacer",
        "formato": "componente",
        "nombre": "¿Sirve esa solución?",
        "concepto": "precalculo/ecuacion-racional",
        "subtema": "aplicaciones",
        "orden": 9,
        "bases": [
          "precalculo/expresion-racional",
          "precalculo/lineal-con-fracciones",
          "precalculo/producto-cero"
        ],
        "casoDelDia": false,
        "sala": false,
        "archivo": "piezas/h09-sirve-solucion.jsx",
        "dificultad": "medio",
        "fp": 25,
        "items": {
          "s1": "x/(x − 3) = 3/(x − 3) + 2 → candidato 3 se descarta: sin solución",
          "s2": "1/x + 1/2 = 3/4 → 4 sirve",
          "s3": "x²/(x − 1) = 1/(x − 1) → 1 se descarta, queda −1",
          "s4": "2x/(x − 1) − 2/(x − 1) = x → 1 se descarta, queda 2",
          "s5": "6/(x + 2) = x − 3 → 4 y −3 sirven"
        }
      },
      {
        "id": "pc-ec-h10-plantea-resuelve",
        "tipo": "hacer",
        "formato": "componente",
        "nombre": "Plantea y resuelve",
        "concepto": "precalculo/plantear-ecuacion",
        "subtema": "aplicaciones",
        "orden": 10,
        "bases": [
          "precalculo/ecuacion-lineal",
          "precalculo/despejar-formula",
          "precalculo/producto-cero"
        ],
        "casoDelDia": false,
        "sala": false,
        "archivo": "piezas/h10-plantea-resuelve.jsx",
        "dificultad": "dificil",
        "fp": 50,
        "items": {
          "p1": "Presupuesto: 2x + 15 = 47 → 16 días (con pista)",
          "p2": "Interés: 60·3·x = 9 → 0,05",
          "p3": "Salón: x(x + 3) = 40 → 5 m; −8 se descarta (E-Q9)",
          "p4": "Mezcla: 20x + 30(10 − x) = 240 → 6 kg"
        }
      },
      {
        "id": "pc-ec-h11-repaso-salon",
        "tipo": "hacer",
        "formato": "componente",
        "nombre": "Repaso del salón",
        "concepto": "precalculo/plantear-ecuacion",
        "subtema": "repaso",
        "orden": 11,
        "bases": [
          "precalculo/factorizar",
          "precalculo/expresion-racional",
          "precalculo/ecuacion-lineal",
          "precalculo/discriminante",
          "precalculo/ecuacion-racional"
        ],
        "casoDelDia": false,
        "sala": false,
        "archivo": "piezas/h11-repaso-salon.jsx",
        "dificultad": "medio",
        "fp": 25,
        "items": {
          "r1": "T6 lineal: 3(x − 2) = x + 4 → 5",
          "r2": "T4: x² − 9x + 20 = 0 → 4 y 5",
          "r3": "T6 fracciones: x/3 + x/6 = 5 → 10",
          "r4": "T5: (x² − 4)/(x − 2) = 10 → 8 (x ≠ 2)",
          "r5": "T6 discriminante: x² + 4x + 7 = 0 → no tiene",
          "r6": "T6 racional: 3/(x − 1) = 6/(x + 1) → 3"
        }
      }
    ]
  },
  "precalculo/proporciones": {
    "materia": "precalculo",
    "tema": "proporciones",
    "estado": "preparacion",
    "subtemas": [
      {
        "id": "razones-y-proporciones",
        "nombre": "Razones y proporciones"
      },
      {
        "id": "regla-de-tres",
        "nombre": "Regla de tres"
      },
      {
        "id": "porcentajes",
        "nombre": "Porcentajes"
      },
      {
        "id": "conversion-de-unidades",
        "nombre": "Conversión de unidades"
      },
      {
        "id": "repaso",
        "nombre": "Repaso mezclado"
      }
    ],
    "piezas": [
      {
        "id": "pc-pr-a01-razon",
        "tipo": "aprender",
        "formato": "componente",
        "nombre": "Razón",
        "concepto": "precalculo/razon",
        "subtema": "razones-y-proporciones",
        "orden": 1,
        "bases": [
          "precalculo/racionales",
          "precalculo/mcd-mcm"
        ],
        "casoDelDia": false,
        "sala": false,
        "archivo": "piezas/a01-razon.jsx"
      },
      {
        "id": "pc-pr-a02-proporcion",
        "tipo": "aprender",
        "formato": "componente",
        "nombre": "Proporción",
        "concepto": "precalculo/proporcion",
        "subtema": "razones-y-proporciones",
        "orden": 2,
        "bases": [
          "precalculo/razon",
          "precalculo/ecuacion-lineal"
        ],
        "casoDelDia": false,
        "sala": false,
        "archivo": "piezas/a02-proporcion.jsx"
      },
      {
        "id": "pc-pr-a03-directa",
        "tipo": "aprender",
        "formato": "componente",
        "nombre": "Proporcionalidad directa",
        "concepto": "precalculo/proporcionalidad-directa",
        "subtema": "razones-y-proporciones",
        "orden": 3,
        "bases": [
          "precalculo/proporcion"
        ],
        "casoDelDia": false,
        "sala": false,
        "archivo": "piezas/a03-directa.jsx"
      },
      {
        "id": "pc-pr-a04-inversa",
        "tipo": "aprender",
        "formato": "componente",
        "nombre": "Proporcionalidad inversa",
        "concepto": "precalculo/proporcionalidad-inversa",
        "subtema": "razones-y-proporciones",
        "orden": 4,
        "bases": [
          "precalculo/proporcion",
          "precalculo/proporcionalidad-directa"
        ],
        "casoDelDia": false,
        "sala": false,
        "archivo": "piezas/a04-inversa.jsx"
      },
      {
        "id": "pc-pr-a05-regla-de-tres-directa",
        "tipo": "aprender",
        "formato": "componente",
        "nombre": "Regla de tres simple directa",
        "concepto": "precalculo/regla-de-tres-directa",
        "subtema": "regla-de-tres",
        "orden": 5,
        "bases": [
          "precalculo/proporcionalidad-directa",
          "precalculo/ecuacion-lineal"
        ],
        "casoDelDia": false,
        "sala": false,
        "archivo": "piezas/a05-regla-de-tres-directa.jsx"
      },
      {
        "id": "pc-pr-a06-regla-de-tres-inversa",
        "tipo": "aprender",
        "formato": "componente",
        "nombre": "Regla de tres simple inversa",
        "concepto": "precalculo/regla-de-tres-inversa",
        "subtema": "regla-de-tres",
        "orden": 6,
        "bases": [
          "precalculo/proporcionalidad-inversa",
          "precalculo/regla-de-tres-directa"
        ],
        "casoDelDia": false,
        "sala": false,
        "archivo": "piezas/a06-regla-de-tres-inversa.jsx"
      },
      {
        "id": "pc-pr-a07-regla-de-tres-compuesta",
        "tipo": "aprender",
        "formato": "componente",
        "nombre": "Regla de tres compuesta",
        "concepto": "precalculo/regla-de-tres-compuesta",
        "subtema": "regla-de-tres",
        "orden": 7,
        "bases": [
          "precalculo/regla-de-tres-directa",
          "precalculo/regla-de-tres-inversa"
        ],
        "casoDelDia": false,
        "sala": false,
        "archivo": "piezas/a07-regla-de-tres-compuesta.jsx"
      },
      {
        "id": "pc-pr-a08-porcentaje",
        "tipo": "aprender",
        "formato": "componente",
        "nombre": "Porcentaje",
        "concepto": "precalculo/porcentaje",
        "subtema": "porcentajes",
        "orden": 8,
        "bases": [
          "precalculo/proporcion",
          "precalculo/producto-fracciones"
        ],
        "casoDelDia": false,
        "sala": false,
        "archivo": "piezas/a08-porcentaje.jsx"
      },
      {
        "id": "pc-pr-a09-aumentos-descuentos",
        "tipo": "aprender",
        "formato": "componente",
        "nombre": "Aumentos y descuentos",
        "concepto": "precalculo/aumento-descuento",
        "subtema": "porcentajes",
        "orden": 9,
        "bases": [
          "precalculo/porcentaje"
        ],
        "casoDelDia": false,
        "sala": false,
        "archivo": "piezas/a09-aumentos-descuentos.jsx"
      },
      {
        "id": "pc-pr-a10-cambio-porcentual",
        "tipo": "aprender",
        "formato": "componente",
        "nombre": "Cambio porcentual y puntos porcentuales",
        "concepto": "precalculo/cambio-porcentual",
        "subtema": "porcentajes",
        "orden": 10,
        "bases": [
          "precalculo/porcentaje"
        ],
        "casoDelDia": false,
        "sala": false,
        "archivo": "piezas/a10-cambio-porcentual.jsx"
      },
      {
        "id": "pc-pr-a11-porcentaje-inverso",
        "tipo": "aprender",
        "formato": "componente",
        "nombre": "Porcentaje al revés",
        "concepto": "precalculo/porcentaje-inverso",
        "subtema": "porcentajes",
        "orden": 11,
        "bases": [
          "precalculo/aumento-descuento"
        ],
        "casoDelDia": false,
        "sala": false,
        "archivo": "piezas/a11-porcentaje-inverso.jsx"
      },
      {
        "id": "pc-pr-a12-conversion-unidades",
        "tipo": "aprender",
        "formato": "componente",
        "nombre": "Conversión de unidades",
        "concepto": "precalculo/conversion-unidades",
        "subtema": "conversion-de-unidades",
        "orden": 12,
        "bases": [
          "precalculo/producto-fracciones"
        ],
        "casoDelDia": false,
        "sala": false,
        "archivo": "piezas/a12-conversion-unidades.jsx"
      },
      {
        "id": "pc-pr-a13-area-volumen",
        "tipo": "aprender",
        "formato": "componente",
        "nombre": "Unidades de área y volumen",
        "concepto": "precalculo/conversion-area-volumen",
        "subtema": "conversion-de-unidades",
        "orden": 13,
        "bases": [
          "precalculo/conversion-unidades"
        ],
        "casoDelDia": false,
        "sala": false,
        "archivo": "piezas/a13-area-volumen.jsx"
      },
      {
        "id": "pc-pr-a14-elegir-herramienta",
        "tipo": "aprender",
        "formato": "componente",
        "nombre": "Elegir la herramienta",
        "concepto": "precalculo/elegir-herramienta-proporcion",
        "subtema": "conversion-de-unidades",
        "orden": 14,
        "bases": [
          "precalculo/cambio-porcentual",
          "precalculo/porcentaje-inverso",
          "precalculo/conversion-unidades",
          "precalculo/conversion-area-volumen"
        ],
        "casoDelDia": false,
        "sala": false,
        "archivo": "piezas/a14-elegir-herramienta.jsx"
      },
      {
        "id": "pc-pr-h01-arma-delegacion",
        "tipo": "hacer",
        "formato": "componente",
        "nombre": "Arma la delegación",
        "concepto": "precalculo/razon",
        "subtema": "razones-y-proporciones",
        "orden": 1,
        "bases": [
          "precalculo/racionales",
          "precalculo/mcd-mcm",
          "fundamentos/fracciones"
        ],
        "casoDelDia": false,
        "sala": false,
        "archivo": "piezas/h01-arma-delegacion.jsx",
        "dificultad": "facil",
        "fp": 10,
        "items": {
          "r1": "hombres : mujeres = 3 : 2 → mujeres = 2/5 del total (típico 2/3)",
          "r2": "grandes : pequeñas = 4 : 1 → pequeñas = 1/5",
          "r3": "periodistas : diplomáticos = 2 : 5 → diplomáticos : periodistas = 5/2 (el orden importa)",
          "r4": "30 personas, 3 : 2 → 12 mujeres (cinta = 6)",
          "r5": "8 mujeres, 3 : 2 → 20 en total (cinta = 4)"
        }
      },
      {
        "id": "pc-pr-h02-tabla-razones",
        "tipo": "hacer",
        "formato": "componente",
        "nombre": "Completa la tabla de razones",
        "concepto": "precalculo/proporcion",
        "subtema": "razones-y-proporciones",
        "orden": 2,
        "bases": [
          "precalculo/razon",
          "precalculo/producto-fracciones",
          "precalculo/ecuacion-lineal"
        ],
        "casoDelDia": false,
        "sala": false,
        "archivo": "piezas/h02-tabla-razones.jsx",
        "dificultad": "facil",
        "fp": 10,
        "items": {
          "t1": "2 mesas → 6 delegados; 6 mesas → 18 (× 3; típico aditivo 10)",
          "t2": "4 → 12; 10 mesas → 30 (× 2,5; típico 18)",
          "t3": "3 cajas → 45; 1 caja → 15 (÷ 3); 7 cajas → 105 (× 7)",
          "t4": "4 delegados → 6 maletas; 15 maletas → 10 delegados (típico 13 y cruce malo 22,5)"
        }
      },
      {
        "id": "pc-pr-h03-directa-inversa",
        "tipo": "hacer",
        "formato": "componente",
        "nombre": "¿Directa, inversa o ninguna?",
        "concepto": "precalculo/proporcionalidad-directa",
        "subtema": "razones-y-proporciones",
        "orden": 3,
        "bases": [
          "precalculo/proporcion",
          "precalculo/proporcionalidad-inversa"
        ],
        "casoDelDia": true,
        "sala": true,
        "archivo": "piezas/h03-directa-inversa.jsx",
        "dificultad": "medio",
        "fp": 25,
        "items": {
          "c1": "delegados → kg de arroz (2,6)(4,12)(8,24): directa",
          "c2": "delegados → días de comida (10,12)(20,6)(30,4): inversa",
          "c3": "taxi km → miles de pesos (2,10)(4,16)(6,22): ninguna (banderazo, E-P3)",
          "c4": "km/h → horas (40,3)(60,2)(120,1): inversa",
          "c5": "litros → km (5,60)(10,120)(15,180): directa",
          "c6": "noches → hotel con aseo (1,150)(2,250)(3,350): ninguna (E-P3)"
        },
        "preguntas": [
          {
            "consigna": "Eres coordinador de la delegación. Con 10 delegados la comida alcanza 12 días; con 20, 6 días; con 30, 4 días. ¿Cómo son delegados y días?",
            "opciones": [
              "Inversamente proporcionales",
              "Directamente proporcionales",
              "Ni lo uno ni lo otro"
            ],
            "correcta": 0,
            "retro": "x · y = 120 en las tres filas: inversa."
          },
          {
            "consigna": "Eres coordinador de la delegación. El taxi cobra 10 mil por 2 km, 16 mil por 4 km y 22 mil por 6 km. ¿Cómo son km y precio?",
            "opciones": [
              "Ni lo uno ni lo otro",
              "Directamente proporcionales",
              "Inversamente proporcionales"
            ],
            "correcta": 0,
            "retro": "Hay banderazo: 10 ÷ 2 = 5 pero 16 ÷ 4 = 4."
          },
          {
            "consigna": "Eres coordinador de la delegación. El bus recorre 60 km con 5 litros, 120 km con 10 y 180 km con 15. ¿Cómo son litros y km?",
            "opciones": [
              "Directamente proporcionales",
              "Inversamente proporcionales",
              "Ni lo uno ni lo otro"
            ],
            "correcta": 0,
            "retro": "km ÷ litros = 12 siempre: directa."
          }
        ]
      },
      {
        "id": "pc-pr-h04-cuantos-dias",
        "tipo": "hacer",
        "formato": "componente",
        "nombre": "¿Cuántos días alcanza?",
        "concepto": "precalculo/regla-de-tres-inversa",
        "subtema": "regla-de-tres",
        "orden": 4,
        "bases": [
          "precalculo/regla-de-tres-directa",
          "precalculo/proporcionalidad-directa",
          "precalculo/proporcionalidad-inversa"
        ],
        "casoDelDia": false,
        "sala": false,
        "archivo": "piezas/h04-cuantos-dias.jsx",
        "dificultad": "medio",
        "fp": 25,
        "items": {
          "d1": "directa: 12 delegados 30 kg; 20 delegados → 50 kg",
          "d2": "inversa (gemela de d1): 12 delegados 10 días; 20 → 6 días (típico directa 50/3)",
          "d3": "directa: 3 traductores 45 páginas/día; 5 → 75",
          "d4": "inversa (gemela de d3): 3 traductores 10 días; 5 → 6 días",
          "d5": "inversa: 60 km/h 4 h; 80 km/h → 3 h"
        }
      },
      {
        "id": "pc-pr-h05-libreta-proporciones",
        "tipo": "hacer",
        "formato": "componente",
        "nombre": "La libreta de las proporciones",
        "concepto": "precalculo/regla-de-tres-directa",
        "subtema": "regla-de-tres",
        "orden": 5,
        "bases": [
          "precalculo/proporcion",
          "precalculo/regla-de-tres-inversa",
          "precalculo/proporcionalidad-inversa"
        ],
        "casoDelDia": false,
        "sala": false,
        "archivo": "piezas/h05-libreta-proporciones.jsx",
        "dificultad": "medio",
        "fp": 25,
        "items": {
          "p1": "E-P2 aditivo: 2 mesas 6 delegados, 5 mesas → 15 (libreta 9)",
          "p2": "E-P4: 8 delegados 15 días, 12 → 10 días (libreta 22,5 como directa)",
          "p3": "E-P5 cruzado: 4 maletas 60 kg, 10 → 150 kg (libreta 4·10÷60)",
          "p4": "sin error: 3 noches 450 mil, 5 → 750 mil",
          "p5": "E-P4 escondido: dice inversa y calcula directa; 6 técnicos 4 h, 8 → 3 h"
        }
      },
      {
        "id": "pc-pr-h06-comision-crece",
        "tipo": "hacer",
        "formato": "componente",
        "nombre": "La comisión que crece",
        "concepto": "precalculo/regla-de-tres-compuesta",
        "subtema": "regla-de-tres",
        "orden": 6,
        "bases": [
          "precalculo/regla-de-tres-directa",
          "precalculo/regla-de-tres-inversa",
          "precalculo/producto-fracciones"
        ],
        "casoDelDia": false,
        "sala": false,
        "archivo": "piezas/h06-comision-crece.jsx",
        "dificultad": "dificil",
        "fp": 50,
        "items": {
          "k1": "6 delegados 4 días 480 mil; 8 delegados 5 días → 800 (D, D)",
          "k2": "4 traductores 120 páginas 3 días; 5 traductores 200 páginas → 4 días (I, D)",
          "k3": "5 buses 200 delegados 4 viajes; 2 buses 160 delegados → 8 viajes (I, D)",
          "k4": "3 técnicos 8 h/día 6 cabinas 4 días; 4 técnicos 6 h 12 cabinas → 8 días (I, I, D)"
        }
      },
      {
        "id": "pc-pr-h07-tres-preguntas",
        "tipo": "hacer",
        "formato": "componente",
        "nombre": "Las tres preguntas del porcentaje",
        "concepto": "precalculo/porcentaje",
        "subtema": "porcentajes",
        "orden": 7,
        "bases": [
          "precalculo/proporcion",
          "fundamentos/porcentajes",
          "precalculo/racionales"
        ],
        "casoDelDia": true,
        "sala": true,
        "archivo": "piezas/h07-tres-preguntas.jsx",
        "dificultad": "facil",
        "fp": 10,
        "items": {
          "q1": "19 % de 200 mil (IVA) → 38",
          "q2": "45 de 180 delegados → 25 %",
          "q3": "30 es el 15 % de → 200 (típico 4,5: confundir la base)",
          "q4": "54 dólares es el 30 % de → 180",
          "q5": "12,5 % de 64 dólares → 8"
        },
        "preguntas": [
          {
            "consigna": "Eres coordinador de la delegación. La noche de hotel vale 200 mil pesos antes de IVA, y el IVA es 19 %. ¿Cuánto es el IVA?",
            "opciones": [
              "38 mil pesos",
              "19 mil pesos",
              "238 mil pesos"
            ],
            "correcta": 0,
            "retro": "19/100 · 200 = 38 mil."
          },
          {
            "consigna": "Eres coordinador de la delegación. De 180 delegados, 45 hablan francés. ¿Qué porcentaje habla francés?",
            "opciones": [
              "25 %",
              "45 %",
              "4 %"
            ],
            "correcta": 0,
            "retro": "45 ÷ 180 = 0,25 = 25 %."
          },
          {
            "consigna": "Eres coordinador de la delegación. 30 delegados tienen visa y son el 15 % de toda la delegación. ¿Cuántos delegados hay?",
            "opciones": [
              "200",
              "4,5",
              "45"
            ],
            "correcta": 0,
            "retro": "Si 15 % son 30, 100 % son 200."
          }
        ]
      },
      {
        "id": "pc-pr-h08-libreta-porcentajes",
        "tipo": "hacer",
        "formato": "componente",
        "nombre": "La libreta de los porcentajes",
        "concepto": "precalculo/aumento-descuento",
        "subtema": "porcentajes",
        "orden": 8,
        "bases": [
          "precalculo/porcentaje",
          "precalculo/porcentaje-inverso"
        ],
        "casoDelDia": false,
        "sala": false,
        "archivo": "piezas/h08-libreta-porcentajes.jsx",
        "dificultad": "medio",
        "fp": 25,
        "items": {
          "s1": "E-P6: 500 +20 % −20 % → 480 (libreta 500)",
          "s2": "E-P7: 200 −10 % −10 % → 162 (libreta 160)",
          "s3": "E-P9: 595 con IVA → 500 (libreta 481,95)",
          "s4": "sin error: 30 +10 % → 33",
          "s5": "44 con propina 10 % → 40 (libreta 44 · 0,9 = 39,6)"
        }
      },
      {
        "id": "pc-pr-h09-puntos-o-porciento",
        "tipo": "hacer",
        "formato": "componente",
        "nombre": "¿Puntos o por ciento?",
        "concepto": "precalculo/cambio-porcentual",
        "subtema": "porcentajes",
        "orden": 9,
        "bases": [
          "precalculo/porcentaje",
          "precalculo/racionales"
        ],
        "casoDelDia": true,
        "sala": true,
        "archivo": "piezas/h09-puntos-o-porciento.jsx",
        "dificultad": "medio",
        "fp": 25,
        "items": {
          "a1": "desempleo 10 % → 12 %: subió 2 puntos porcentuales (E-P8)",
          "a2": "mismo: subió 20 % (típico 16,7 % dividiendo entre el nuevo)",
          "a3": "inflación 5 % → 4 %: bajó 1 punto, un 20 %",
          "a4": "inscritos 40 → 50: +25 % (típico 20 %)"
        },
        "preguntas": [
          {
            "consigna": "Eres coordinador de la delegación. El desempleo del país sede pasó de 10 % a 12 % (cifras inventadas). ¿Cómo se dice bien?",
            "opciones": [
              "Subió 2 puntos porcentuales",
              "Subió 2 %",
              "Subió 12 %"
            ],
            "correcta": 0,
            "retro": "La resta, 12 − 10, son 2 puntos porcentuales."
          },
          {
            "consigna": "Eres coordinador de la delegación. El desempleo pasó de 10 % a 12 %. ¿En qué porcentaje subió?",
            "opciones": [
              "20 %",
              "2 %",
              "16,7 %"
            ],
            "correcta": 0,
            "retro": "(12 − 10) ÷ 10 = 0,2 = 20 %."
          },
          {
            "consigna": "Eres coordinador de la delegación. Los inscritos a la cumbre pasaron de 40 a 50. ¿Cuál fue el cambio porcentual?",
            "opciones": [
              "+25 %",
              "+20 %",
              "+10 %"
            ],
            "correcta": 0,
            "retro": "(50 − 40) ÷ 40 = 0,25 = 25 %."
          }
        ]
      },
      {
        "id": "pc-pr-h10-cambia-unidad",
        "tipo": "hacer",
        "formato": "componente",
        "nombre": "Cambia la unidad",
        "concepto": "precalculo/conversion-unidades",
        "subtema": "conversion-de-unidades",
        "orden": 10,
        "bases": [
          "precalculo/producto-fracciones",
          "precalculo/racionales",
          "precalculo/conversion-area-volumen"
        ],
        "casoDelDia": false,
        "sala": false,
        "archivo": "piezas/h10-cambia-unidad.jsx",
        "dificultad": "medio",
        "fp": 25,
        "items": {
          "u1": "2,5 km → 2500 m (factor 1000 m / 1 km)",
          "u2": "600 mil pesos a 4 mil por dólar → 150 dólares (E-P10: típico 2400)",
          "u3": "72 km/h → 20 m/s (dos factores)",
          "u4": "3 m² → 30 000 cm² (E-P11: típico 300; cuadrado 100 × 100)",
          "u5": "0,5 m³ → 500 litros (1 m³ = 1000 L)"
        }
      },
      {
        "id": "pc-pr-h11-saber-pro",
        "tipo": "hacer",
        "formato": "componente",
        "nombre": "Problema tipo Saber Pro",
        "concepto": "precalculo/elegir-herramienta-proporcion",
        "subtema": "repaso",
        "orden": 11,
        "bases": [
          "precalculo/razon",
          "precalculo/regla-de-tres-directa",
          "precalculo/regla-de-tres-inversa",
          "precalculo/porcentaje",
          "precalculo/conversion-unidades"
        ],
        "casoDelDia": false,
        "sala": false,
        "archivo": "piezas/h11-saber-pro.jsx",
        "dificultad": "dificil",
        "fp": 50,
        "items": {
          "s1": "inversa: 6 traductores 8 días; 4 → 12",
          "s2": "porcentaje: 15 % de 2400 dólares → 360",
          "s3": "conversión: 150 dólares a 4 mil pesos → 600 mil",
          "s4": "directa: 5 L 60 km; 180 km → 15 L",
          "s5": "razón: 18 delegados 2 : 1 → 6 de universidades",
          "s6": "porcentaje al revés: 238 con IVA → 200"
        }
      },
      {
        "id": "pc-pr-h12-repaso-mezclado",
        "tipo": "hacer",
        "formato": "componente",
        "nombre": "Repaso mezclado",
        "concepto": "precalculo/elegir-herramienta-proporcion",
        "subtema": "repaso",
        "orden": 12,
        "bases": [
          "precalculo/ecuacion-lineal",
          "precalculo/proporcion",
          "precalculo/porcentaje",
          "precalculo/regla-de-tres-inversa",
          "precalculo/conversion-unidades",
          "precalculo/cambio-porcentual"
        ],
        "casoDelDia": false,
        "sala": false,
        "archivo": "piezas/h12-repaso-mezclado.jsx",
        "dificultad": "medio",
        "fp": 25,
        "items": {
          "r1": "T6: 8x + 6 = 70 → 8",
          "r2": "proporción 5/4 = x/12 → 15",
          "r3": "300 + IVA 19 % → 357",
          "r4": "inversa: 4 buses 9 viajes; 6 → 6",
          "r5": "1,8 km → 1800 m",
          "r6": "50 → 60 cafés: +20 %",
          "r7": "T6: 2(x − 3) = x + 4 → 10"
        }
      }
    ]
  },
  "precalculo/desigualdades": {
    "materia": "precalculo",
    "tema": "desigualdades",
    "estado": "preparacion",
    "subtemas": [
      {
        "id": "intervalos",
        "nombre": "Intervalos"
      },
      {
        "id": "desigualdades-lineales",
        "nombre": "Desigualdades lineales"
      },
      {
        "id": "desigualdades-cuadraticas",
        "nombre": "Desigualdades cuadráticas"
      },
      {
        "id": "elegir",
        "nombre": "Elegir el camino"
      },
      {
        "id": "repaso",
        "nombre": "Repaso mezclado"
      }
    ],
    "piezas": [
      {
        "id": "pc-de-a01-intervalos",
        "tipo": "aprender",
        "formato": "componente",
        "nombre": "Intervalos",
        "concepto": "precalculo/intervalos",
        "subtema": "intervalos",
        "orden": 1,
        "bases": [
          "precalculo/enteros",
          "precalculo/conjuntos-numericos"
        ],
        "casoDelDia": false,
        "sala": false,
        "archivo": "piezas/a01-intervalos.jsx"
      },
      {
        "id": "pc-de-h01-tres-formas",
        "tipo": "hacer",
        "formato": "componente",
        "nombre": "Tres formas, un conjunto",
        "concepto": "precalculo/intervalos",
        "subtema": "intervalos",
        "orden": 1,
        "bases": [
          "precalculo/enteros",
          "precalculo/conjuntos-numericos"
        ],
        "casoDelDia": false,
        "sala": false,
        "archivo": "piezas/h01-tres-formas.jsx",
        "dificultad": "facil",
        "fp": 10,
        "items": {
          "r1": "18 ≤ t ≤ 24 (temperatura del salón) → [18, 24]",
          "r2": "5 < m ≤ 12 (duración del discurso) → (5, 12]",
          "r3": "v ≥ 12 (votos para aprobar) → [12, ∞)",
          "r4": "t < −2 (alerta de hielo) → (−∞, −2)"
        }
      },
      {
        "id": "pc-de-h02-union-interseccion",
        "tipo": "hacer",
        "formato": "componente",
        "nombre": "¿Unión o intersección?",
        "concepto": "precalculo/operaciones-intervalos",
        "subtema": "intervalos",
        "orden": 2,
        "bases": [
          "precalculo/intervalos",
          "precalculo/conjuntos-numericos"
        ],
        "casoDelDia": false,
        "sala": false,
        "archivo": "piezas/h02-union-interseccion.jsx",
        "dificultad": "medio",
        "fp": 25,
        "items": {
          "i1": "[2, 8] ∩ [5, 11] = [5, 8]",
          "i2": "(−∞, 2] ∪ [4, ∞): dos pedazos (E-D3)",
          "i3": "(2, 6] ∩ [4, 9) = [4, 6] (extremos mezclados)",
          "i4": "[1, 3] ∩ (5, 8] = ∅",
          "i5": "[−2, 3) ∪ [1, 6] = [−2, 6] (se unen)"
        }
      },
      {
        "id": "pc-de-h03-se-voltea",
        "tipo": "hacer",
        "formato": "componente",
        "nombre": "¿Se voltea o no?",
        "concepto": "precalculo/propiedades-desigualdad",
        "subtema": "desigualdades-lineales",
        "orden": 3,
        "bases": [
          "precalculo/solucion-desigualdad",
          "precalculo/enteros",
          "precalculo/operaciones-con-signos"
        ],
        "casoDelDia": false,
        "sala": false,
        "archivo": "piezas/h03-se-voltea.jsx",
        "dificultad": "facil",
        "fp": 10,
        "items": {
          "s1": "−2 < 5: +3 (se queda), ×(−1) (se voltea)",
          "s2": "4 > 1: −6, ×2 (se quedan), ÷(−2) (se voltea)",
          "s3": "3 < 9: +(−5) no voltea (E-D6), ×(−2) sí",
          "s4": "−2x < 6 ÷ (−2) → x > −3 (E-D5)"
        }
      },
      {
        "id": "pc-de-h04-despeja",
        "tipo": "hacer",
        "formato": "componente",
        "nombre": "Despeja la desigualdad",
        "concepto": "precalculo/desigualdad-lineal",
        "subtema": "desigualdades-lineales",
        "orden": 4,
        "bases": [
          "precalculo/propiedades-desigualdad",
          "precalculo/ecuacion-lineal",
          "precalculo/intervalos"
        ],
        "casoDelDia": false,
        "sala": false,
        "archivo": "piezas/h04-despeja.jsx",
        "dificultad": "medio",
        "fp": 25,
        "items": {
          "d1": "3x − 4 ≤ 11 → (−∞, 5] (E-D1)",
          "d2": "7 − 2x > 1 → (−∞, 3) (voltear, E-D5)",
          "d3": "5x + 2 < 3x + 10 → (−∞, 4)",
          "d4": "x/3 − 1 ≥ 2 → [9, ∞)",
          "d5": "4 − 3x ≥ 2x − 6 → (−∞, 2] (voltear, E-D5)"
        }
      },
      {
        "id": "pc-de-h05-libreta-lineales",
        "tipo": "hacer",
        "formato": "componente",
        "nombre": "La libreta de las desigualdades",
        "concepto": "precalculo/desigualdad-lineal",
        "subtema": "desigualdades-lineales",
        "orden": 5,
        "bases": [
          "precalculo/propiedades-desigualdad",
          "precalculo/desigualdad-doble"
        ],
        "casoDelDia": false,
        "sala": false,
        "archivo": "piezas/h05-libreta-lineales.jsx",
        "dificultad": "medio",
        "fp": 25,
        "items": {
          "p1": "−3x + 2 < 11; no voltea al ÷(−3) (E-D5) → (−3, ∞)",
          "p2": "x − 4 > −1; voltea al sumar (E-D6) → (3, ∞)",
          "p3": "−1 < 2x + 3 ≤ 5; resta solo en el centro (E-D7) → (−2, 1]",
          "p4": "2x − 5 ≥ 3x − 1 → x ≤ −4, sin error",
          "p5": "−4 ≤ 2 − 3x < 5; no voltea la doble → (−1, 2]"
        }
      },
      {
        "id": "pc-de-h06-cuantos-delegados",
        "tipo": "hacer",
        "formato": "componente",
        "nombre": "¿Cuántos delegados caben?",
        "concepto": "precalculo/plantear-desigualdad",
        "subtema": "desigualdades-lineales",
        "orden": 6,
        "bases": [
          "precalculo/desigualdad-lineal",
          "precalculo/plantear-ecuacion"
        ],
        "casoDelDia": false,
        "sala": false,
        "archivo": "piezas/h06-cuantos-delegados.jsx",
        "dificultad": "medio",
        "fp": 25,
        "items": {
          "c1": "«a lo sumo»: 40 + 15d ≤ 260 → máximo 14 delegados",
          "c2": "«al menos»: 35e + 80 ≥ 520 → mínimo 13 entradas (E-D8)",
          "c3": "«más de»: 18 + 4n > 60 → desde 11 delegaciones",
          "c4": "«menos de»: 140 + 23m < 500 → máximo 15 maletas"
        }
      },
      {
        "id": "pc-de-h07-al-menos-a-lo-sumo",
        "tipo": "hacer",
        "formato": "componente",
        "nombre": "¿Al menos o a lo sumo?",
        "concepto": "precalculo/plantear-desigualdad",
        "subtema": "desigualdades-lineales",
        "orden": 7,
        "bases": [
          "precalculo/intervalos",
          "precalculo/solucion-desigualdad"
        ],
        "casoDelDia": true,
        "sala": true,
        "archivo": "piezas/h07-al-menos-a-lo-sumo.jsx",
        "dificultad": "facil",
        "fp": 10,
        "items": {
          "a1": "«a lo sumo 80 personas» → p ≤ 80",
          "a2": "«al menos 12 votos» → v ≥ 12 (E-D8)",
          "a3": "«más de 3 horas» → r > 3",
          "a4": "«no menos de 18 años» → e ≥ 18",
          "a5": "«no más de 10 kg» → m ≤ 10"
        },
        "preguntas": [
          {
            "consigna": "Eres coordinador de logística de la cumbre. El reglamento dice: una propuesta se aprueba con al menos 12 votos. Si v son los votos, ¿qué desigualdad lo dice?",
            "opciones": [
              "v ≥ 12",
              "v ≤ 12",
              "v > 12",
              "v < 12"
            ],
            "correcta": 0,
            "retro": "«Al menos 12» es un piso: 12 votos alcanzan."
          },
          {
            "consigna": "Eres coordinador de logística de la cumbre. El salón admite a lo sumo 80 personas. Si p son las personas, ¿qué desigualdad lo dice?",
            "opciones": [
              "p ≤ 80",
              "p < 80",
              "p ≥ 80",
              "p > 80"
            ],
            "correcta": 0,
            "retro": "«A lo sumo 80» es un techo que incluye el 80."
          },
          {
            "consigna": "Eres coordinador de logística de la cumbre. La maleta de mano debe pesar no más de 10 kg. Si m es el peso, ¿qué desigualdad lo dice?",
            "opciones": [
              "m ≤ 10",
              "m < 10",
              "m ≥ 10",
              "m > 10"
            ],
            "correcta": 0,
            "retro": "«No más de 10» = 10 o menos: m ≤ 10."
          }
        ]
      },
      {
        "id": "pc-de-h08-tabla-signos",
        "tipo": "hacer",
        "formato": "componente",
        "nombre": "La tabla de signos",
        "concepto": "precalculo/desigualdad-cuadratica",
        "subtema": "desigualdades-cuadraticas",
        "orden": 8,
        "bases": [
          "precalculo/operaciones-intervalos",
          "precalculo/solucion-desigualdad",
          "precalculo/producto-cero"
        ],
        "casoDelDia": false,
        "sala": false,
        "archivo": "piezas/h08-tabla-signos.jsx",
        "dificultad": "medio",
        "fp": 25,
        "items": {
          "t1": "(x − 2)(x − 5) < 0 → (2, 5)",
          "t2": "(x + 1)(x − 3) ≥ 0 → (−∞, −1] ∪ [3, ∞) (E-D9)",
          "t3": "x² − x − 6 > 0 → (−∞, −2) ∪ (3, ∞)",
          "t4": "x² < 9 → (−3, 3) (E-D10)",
          "t5": "(2 − x)(x + 4) ≤ 0 → (−∞, −4] ∪ [2, ∞)"
        }
      },
      {
        "id": "pc-de-h09-libreta-cuadraticas",
        "tipo": "hacer",
        "formato": "componente",
        "nombre": "La libreta de las cuadráticas",
        "concepto": "precalculo/desigualdad-cuadratica",
        "subtema": "desigualdades-cuadraticas",
        "orden": 9,
        "bases": [
          "precalculo/desigualdad-cuadrado",
          "precalculo/desigualdad-sin-raices",
          "precalculo/discriminante"
        ],
        "casoDelDia": false,
        "sala": false,
        "archivo": "piezas/h09-libreta-cuadraticas.jsx",
        "dificultad": "dificil",
        "fp": 50,
        "items": {
          "q1": "(x − 2)(x − 3) > 0; solo «los dos +» (E-D9) → (−∞, 2) ∪ (3, ∞)",
          "q2": "x² < 16; x < ±4 (E-D10) → (−4, 4)",
          "q3": "x² + 1 > 0; «no tiene solución» (E-D11) → ℝ",
          "q4": "x² − 4x ≤ 0 → [0, 4], sin error",
          "q5": "x² + 2x + 5 < 0; «sin cortes = ℝ» → ∅"
        }
      },
      {
        "id": "pc-de-h10-memorias",
        "tipo": "hacer",
        "formato": "componente",
        "nombre": "¿Cuántas memorias sin perder?",
        "concepto": "precalculo/aplicacion-desigualdad-cuadratica",
        "subtema": "desigualdades-cuadraticas",
        "orden": 10,
        "bases": [
          "precalculo/desigualdad-cuadratica",
          "precalculo/desigualdad-cuadratica-grafica",
          "precalculo/plantear-ecuacion"
        ],
        "casoDelDia": false,
        "sala": false,
        "archivo": "piezas/h10-memorias.jsx",
        "dificultad": "dificil",
        "fp": 50,
        "items": {
          "m1": "U = I − C = −x² + 30x − 200 (pasar a un lado)",
          "m2": "U ≥ 0 → [10, 20]",
          "m3": "en palabras: entre 1000 y 2000 memorias no se pierde",
          "m4": "tazas: −x² + 14x − 40 > 0 → (4, 10)",
          "m5": "en palabras: más de 400 y menos de 1000 tazas"
        }
      },
      {
        "id": "pc-de-h11-saber-pro",
        "tipo": "hacer",
        "formato": "componente",
        "nombre": "Problema tipo Saber Pro",
        "concepto": "precalculo/elegir-desigualdad",
        "subtema": "elegir",
        "orden": 11,
        "bases": [
          "precalculo/desigualdad-lineal",
          "precalculo/desigualdad-doble",
          "precalculo/desigualdad-cuadratica"
        ],
        "casoDelDia": false,
        "sala": false,
        "archivo": "piezas/h11-saber-pro.jsx",
        "dificultad": "dificil",
        "fp": 50,
        "items": {
          "k1": "doble: 15 ≤ 5 + 2k ≤ 25 → [5, 10]",
          "k2": "cuadrática: x² − 6x + 8 < 0 → (2, 4)",
          "k3": "lineal: −3(x − 2) ≥ 2x + 1 → (−∞, 1]",
          "k4": "cuadrática: x² + 4 < 4x → ∅",
          "k5": "doble con voltear: −1 < 2 − 3t < 8 → (−2, 1)"
        }
      },
      {
        "id": "pc-de-h12-repaso-mezclado",
        "tipo": "hacer",
        "formato": "componente",
        "nombre": "Repaso mezclado",
        "concepto": "precalculo/elegir-desigualdad",
        "subtema": "repaso",
        "orden": 12,
        "bases": [
          "precalculo/desigualdad-lineal",
          "precalculo/desigualdad-cuadratica",
          "precalculo/producto-cero",
          "precalculo/proporcion",
          "precalculo/porcentaje"
        ],
        "casoDelDia": false,
        "sala": false,
        "archivo": "piezas/h12-repaso-mezclado.jsx",
        "dificultad": "medio",
        "fp": 25,
        "items": {
          "r1": "T8: 2x − 3 < 7 → (−∞, 5)",
          "r2": "T6: x² − 5x + 6 = 0 → x = 2, x = 3",
          "r3": "T7: 4 → 6 kg; 10 → 15 kg",
          "r4": "T8: x² − 5x + 6 ≤ 0 → [2, 3] (contraste con r2)",
          "r5": "T6: 3x − 4 = 2x + 5 → x = 9",
          "r6": "T7: de 80 a 100 → sube 25 %"
        }
      }
    ]
  },
  "precalculo/funciones-lineales": {
    "materia": "precalculo",
    "tema": "funciones-lineales",
    "estado": "preparacion",
    "subtemas": [
      {
        "id": "funciones",
        "nombre": "Funciones"
      },
      {
        "id": "recta-y-funcion-lineal",
        "nombre": "Recta y función lineal"
      },
      {
        "id": "sistemas-y-rectas",
        "nombre": "Sistemas 2 × 2, paralelismo y ortogonalidad"
      },
      {
        "id": "elegir",
        "nombre": "Elegir el camino"
      },
      {
        "id": "repaso",
        "nombre": "Repaso mezclado"
      }
    ],
    "piezas": [
      {
        "id": "pc-fl-h01-funcion-o-no",
        "tipo": "hacer",
        "formato": "componente",
        "nombre": "¿Función o no?",
        "concepto": "precalculo/funcion",
        "subtema": "funciones",
        "orden": 1,
        "bases": [
          "precalculo/conjuntos-numericos"
        ],
        "casoDelDia": false,
        "sala": false,
        "archivo": "piezas/h01-funcion-o-no.jsx",
        "dificultad": "facil",
        "fp": 10,
        "items": {
          "t1": "ejemplares → costo: sí es función",
          "t2": "día → temperatura, salida 18 repetida: sí (E-L1)",
          "t3": "edad → estatura, 24 con dos estaturas: no, tocar la fila",
          "t4": "vuelo → hora, dos vuelos a las 6:00: sí (E-L1)",
          "t5": "y² = x, x = 4 da 2 y −2: no, tocar la fila"
        }
      },
      {
        "id": "pc-fl-h02-evalua",
        "tipo": "hacer",
        "formato": "componente",
        "nombre": "Evalúa la función",
        "concepto": "precalculo/evaluar-funcion",
        "subtema": "funciones",
        "orden": 2,
        "bases": [
          "precalculo/funcion",
          "precalculo/evaluar-expresion"
        ],
        "casoDelDia": false,
        "sala": false,
        "archivo": "piezas/h02-evalua.jsx",
        "dificultad": "facil",
        "fp": 10,
        "items": {
          "e1": "C(q) = 12 + 2q, C(5) = 22",
          "e2": "f(x) = x² − 3x, f(−2) = 10 (E-L2)",
          "e3": "g(x) = 4x + 3, g(1/2) = 5",
          "e4": "D(p) = p/4000 − 2, D(200 000) = 48",
          "e5": "f(x) = 2x + 5, f(a + 1) = 2a + 7 (E-L3)"
        }
      },
      {
        "id": "pc-fl-h03-que-entradas",
        "tipo": "hacer",
        "formato": "componente",
        "nombre": "¿Qué entradas se pueden echar?",
        "concepto": "precalculo/dominio-rango",
        "subtema": "funciones",
        "orden": 3,
        "bases": [
          "precalculo/funcion",
          "precalculo/intervalos",
          "precalculo/irracionales"
        ],
        "casoDelDia": false,
        "sala": false,
        "archivo": "piezas/h03-que-entradas.jsx",
        "dificultad": "medio",
        "fp": 25,
        "items": {
          "d1": "f(x) = 3x + 1 → (−∞, ∞)",
          "d2": "g(x) = 1/(x − 2) → (−∞, 2) ∪ (2, ∞) (E-L4)",
          "d3": "h(x) = √(x − 3) → [3, ∞)",
          "d4": "T(t) = 18 + 0,5t con 0 ≤ t ≤ 12 → [0, 12]",
          "d5": "k(x) = √(6 − 2x) → (−∞, 3]"
        }
      },
      {
        "id": "pc-fl-h04-recta-vertical",
        "tipo": "hacer",
        "formato": "componente",
        "nombre": "La prueba de la recta vertical",
        "concepto": "precalculo/grafica-funcion",
        "subtema": "funciones",
        "orden": 4,
        "bases": [
          "precalculo/funcion",
          "precalculo/rectas-horizontal-vertical"
        ],
        "casoDelDia": false,
        "sala": false,
        "archivo": "piezas/h04-recta-vertical.jsx",
        "dificultad": "facil",
        "fp": 10,
        "items": {
          "v1": "y = 2x − 1: sí",
          "v2": "y = x² − 2: sí",
          "v3": "x² + y² = 9: no (x = 0 da 3 y −3)",
          "v4": "x = 3: no, infinitas salidas y sin pendiente (E-L8)",
          "v5": "x = y² − 2: no (x = 2 da 2 y −2)",
          "v6": "y = 2: sí, pendiente 0"
        }
      },
      {
        "id": "pc-fl-h05-pendiente",
        "tipo": "hacer",
        "formato": "componente",
        "nombre": "Calcula la pendiente",
        "concepto": "precalculo/pendiente",
        "subtema": "recta-y-funcion-lineal",
        "orden": 5,
        "bases": [
          "precalculo/racionales",
          "precalculo/operaciones-con-signos"
        ],
        "casoDelDia": false,
        "sala": false,
        "archivo": "piezas/h05-pendiente.jsx",
        "dificultad": "medio",
        "fp": 25,
        "items": {
          "s1": "y = 2x − 1 con puntos que se mueven → m = 2",
          "s2": "(2, 5) y (6, 1) → m = −1 (E-L6)",
          "s3": "recta con m = 2/3, puntos cada 3 → 2/3 (E-L5)",
          "s4": "recta con m = −1/2 → −1/2",
          "s5": "y = 3 → m = 0"
        }
      },
      {
        "id": "pc-fl-h06-dos-puntos",
        "tipo": "hacer",
        "formato": "componente",
        "nombre": "De dos puntos a y = mx + b",
        "concepto": "precalculo/ecuacion-recta",
        "subtema": "recta-y-funcion-lineal",
        "orden": 6,
        "bases": [
          "precalculo/pendiente",
          "precalculo/ecuacion-lineal",
          "precalculo/despejar-formula"
        ],
        "casoDelDia": false,
        "sala": false,
        "archivo": "piezas/h06-dos-puntos.jsx",
        "dificultad": "medio",
        "fp": 25,
        "items": {
          "r1": "(0, 3) y (2, 7) → y = 2x + 3",
          "r2": "(1, 5) y (3, 1) → y = −2x + 7",
          "r3": "(−2, 1) y (4, 4) → y = x/2 + 2",
          "r4": "(10, 40) y (25, 70) → y = 2x + 20 (costo fijo)",
          "r5": "(−3, 2) y (1, 2) → y = 2"
        }
      },
      {
        "id": "pc-fl-h07-libreta-rectas",
        "tipo": "hacer",
        "formato": "componente",
        "nombre": "La libreta de las rectas",
        "concepto": "precalculo/ecuacion-recta",
        "subtema": "recta-y-funcion-lineal",
        "orden": 7,
        "bases": [
          "precalculo/evaluar-funcion",
          "precalculo/pendiente",
          "precalculo/funcion-lineal",
          "precalculo/rectas-horizontal-vertical"
        ],
        "casoDelDia": false,
        "sala": false,
        "archivo": "piezas/h07-libreta-rectas.jsx",
        "dificultad": "medio",
        "fp": 25,
        "items": {
          "p1": "f(−2) sin paréntesis (E-L2) → 10",
          "p2": "avance sobre subida (E-L5) → 3",
          "p3": "restar en distinto orden (E-L6) → −1",
          "p4": "y = 2x − 6, sin error",
          "p5": "corte con el eje x tomado como b (E-L7) → 4/3",
          "p6": "4/0 tomado como 0 (E-L8) → x = 3"
        }
      },
      {
        "id": "pc-fl-h08-memorias",
        "tipo": "hacer",
        "formato": "componente",
        "nombre": "¿Cuánto cuestan 300 memorias?",
        "concepto": "precalculo/modelo-lineal",
        "subtema": "recta-y-funcion-lineal",
        "orden": 8,
        "bases": [
          "precalculo/funcion-lineal",
          "precalculo/plantear-ecuacion",
          "precalculo/ecuacion-lineal"
        ],
        "casoDelDia": false,
        "sala": false,
        "archivo": "piezas/h08-memorias.jsx",
        "dificultad": "medio",
        "fp": 25,
        "items": {
          "m1": "C(x) = 3x + 120",
          "m2": "C(300) = 1020",
          "m3": "120 = lo que se paga aunque x = 0 (b)",
          "m4": "3 = cada memoria suma 3 mil (m)",
          "m5": "3x + 120 = 1500 → 460 memorias"
        }
      },
      {
        "id": "pc-fl-h09-paralelas",
        "tipo": "hacer",
        "formato": "componente",
        "nombre": "¿Paralelas, perpendiculares o ninguna?",
        "concepto": "precalculo/paralelas-perpendiculares",
        "subtema": "sistemas-y-rectas",
        "orden": 9,
        "bases": [
          "precalculo/pendiente",
          "precalculo/rectas-horizontal-vertical",
          "precalculo/operaciones-con-signos"
        ],
        "casoDelDia": true,
        "sala": true,
        "archivo": "piezas/h09-paralelas.jsx",
        "dificultad": "facil",
        "fp": 10,
        "items": {
          "a1": "y = 2x + 1 y y = 2x − 3 → paralelas",
          "a2": "y = 2x y y = −x/2 + 1 → perpendiculares",
          "a3": "y = 2x + 1 y y = −2x + 1 → ninguna (E-L9)",
          "a4": "2x + y = 4 y y = −2x + 7 → paralelas",
          "a5": "x = 3 y y = −1 → perpendiculares",
          "a6": "y = 2x/3 y y = 3x/2 − 2 → ninguna"
        },
        "preguntas": [
          {
            "consigna": "Eres coordinador de logística de la cumbre. En el plano de la sede, un pasillo sigue y = 2x + 1 y otro y = 2x − 3. ¿Cómo son?",
            "opciones": [
              "Paralelas",
              "Perpendiculares",
              "Ninguna de las dos"
            ],
            "correcta": 0,
            "retro": "Misma pendiente, 2: paralelas, aunque b cambie."
          },
          {
            "consigna": "Eres coordinador de logística de la cumbre. Una cinta sigue y = 2x + 1 y un muro y = −2x + 1. ¿Cómo son?",
            "opciones": [
              "Ninguna de las dos",
              "Perpendiculares",
              "Paralelas"
            ],
            "correcta": 0,
            "retro": "2 · (−2) = −4, no −1: se cruzan sin ángulo recto."
          },
          {
            "consigna": "Eres coordinador de logística de la cumbre. Un pasillo sigue y = 2x y una rampa y = −½x + 1. ¿Cómo son?",
            "opciones": [
              "Perpendiculares",
              "Paralelas",
              "Ninguna de las dos"
            ],
            "correcta": 0,
            "retro": "2 · (−½) = −1: perpendiculares."
          }
        ]
      },
      {
        "id": "pc-fl-h10-perpendicular",
        "tipo": "hacer",
        "formato": "componente",
        "nombre": "La perpendicular por el punto",
        "concepto": "precalculo/recta-por-punto",
        "subtema": "sistemas-y-rectas",
        "orden": 10,
        "bases": [
          "precalculo/ecuacion-recta",
          "precalculo/paralelas-perpendiculares"
        ],
        "casoDelDia": false,
        "sala": false,
        "archivo": "piezas/h10-perpendicular.jsx",
        "dificultad": "dificil",
        "fp": 50,
        "items": {
          "q1": "paralela a y = 3x − 2 por (1, 4) → y = 3x + 1",
          "q2": "perpendicular a y = 2x + 1 por (4, 1) → y = −x/2 + 3 (E-L9)",
          "q3": "perpendicular a 3x − 2y = 6 por (3, −1) → y = −2x/3 + 1",
          "q4": "perpendicular a y = 4 por (2, −3) → x = 2"
        }
      },
      {
        "id": "pc-fl-h11-resuelve",
        "tipo": "hacer",
        "formato": "componente",
        "nombre": "Resuelve el sistema",
        "concepto": "precalculo/sistema-2x2",
        "subtema": "sistemas-y-rectas",
        "orden": 11,
        "bases": [
          "precalculo/funcion-lineal",
          "precalculo/ecuacion-lineal",
          "precalculo/casos-especiales-ecuacion"
        ],
        "casoDelDia": false,
        "sala": false,
        "archivo": "piezas/h11-resuelve.jsx",
        "dificultad": "medio",
        "fp": 25,
        "items": {
          "s1": "x + y = 3, x − y = 1 → (2, 1); (3, 0) cumple solo una",
          "s2": "sustitución: y = 2x − 1, 3x + y = 9 → (2, 3)",
          "s3": "eliminación: 2x + 3y = 12, 2x − y = 4 → (3, 2)",
          "s4": "igualación: y = x + 4, y = −2x + 1 → (−1, 3)",
          "s5": "eliminación multiplicando: 3x + 2y = 7, x − 4y = −7 → (1, 2)",
          "s6": "x + y = 3, 2x + 2y = 8 → ninguna solución"
        }
      },
      {
        "id": "pc-fl-h12-libreta-sistemas",
        "tipo": "hacer",
        "formato": "componente",
        "nombre": "La libreta de los sistemas",
        "concepto": "precalculo/sistema-eliminacion",
        "subtema": "sistemas-y-rectas",
        "orden": 12,
        "bases": [
          "precalculo/sistema-2x2",
          "precalculo/sistema-sustitucion"
        ],
        "casoDelDia": false,
        "sala": false,
        "archivo": "piezas/h12-libreta-sistemas.jsx",
        "dificultad": "dificil",
        "fp": 50,
        "items": {
          "p1": "sustituir en la misma ecuación (E-L10) → (1, 2)",
          "p2": "multiplicar un solo término (E-L11) → (2, 1)",
          "p3": "responder solo x (E-L12) → (4, 3)",
          "p4": "sustitución bien hecha, sin error",
          "p5": "sumar en vez de restar → (2, 3)",
          "p6": "0 = −5 leído como error de cuentas → 0 soluciones"
        }
      },
      {
        "id": "pc-fl-h13-transporte",
        "tipo": "hacer",
        "formato": "componente",
        "nombre": "¿Desde cuántos delegados conviene el otro transporte?",
        "concepto": "precalculo/plantear-sistema",
        "subtema": "sistemas-y-rectas",
        "orden": 13,
        "bases": [
          "precalculo/modelo-lineal",
          "precalculo/sistema-sustitucion",
          "precalculo/plantear-ecuacion"
        ],
        "casoDelDia": false,
        "sala": false,
        "archivo": "piezas/h13-transporte.jsx",
        "dificultad": "dificil",
        "fp": 50,
        "items": {
          "t1": "T(x) = 15x + 200",
          "t2": "F(x) = 25x + 80",
          "t3": "15x + 200 = 25x + 80 → x = 12",
          "t4": "cruce (12, 380)",
          "t5": "con más de 12 delegados conviene el tranvía"
        }
      },
      {
        "id": "pc-fl-h14-saber-pro",
        "tipo": "hacer",
        "formato": "componente",
        "nombre": "Problema tipo Saber Pro",
        "concepto": "precalculo/elegir-funciones-lineales",
        "subtema": "elegir",
        "orden": 14,
        "bases": [
          "precalculo/evaluar-funcion",
          "precalculo/ecuacion-recta",
          "precalculo/sistema-sustitucion",
          "precalculo/sistema-eliminacion",
          "precalculo/recta-por-punto"
        ],
        "casoDelDia": false,
        "sala": false,
        "archivo": "piezas/h14-saber-pro.jsx",
        "dificultad": "dificil",
        "fp": 50,
        "items": {
          "k1": "igualación: y = 3x + 50, y = 5x + 10 → (20, 110)",
          "k3": "punto-pendiente: m = 4 y (3, 20) → y = 4x + 8",
          "k2": "eliminación: 2x + 3y = 12, 4x − 3y = 6 → (3, 2)",
          "k4": "evaluar: S(6) = 500 − 40 · 6 = 260",
          "k5": "perpendicular a y = −3x + 1 por (3, 2) → y = x/3 + 1"
        }
      },
      {
        "id": "pc-fl-h15-repaso-mezclado",
        "tipo": "hacer",
        "formato": "componente",
        "nombre": "Repaso mezclado T7–T9",
        "concepto": "precalculo/elegir-funciones-lineales",
        "subtema": "repaso",
        "orden": 15,
        "bases": [
          "precalculo/porcentaje",
          "precalculo/proporcion",
          "precalculo/desigualdad-lineal",
          "precalculo/pendiente",
          "precalculo/sistema-2x2",
          "precalculo/dominio-rango",
          "precalculo/ecuacion-recta"
        ],
        "casoDelDia": false,
        "sala": false,
        "archivo": "piezas/h15-repaso-mezclado.jsx",
        "dificultad": "medio",
        "fp": 25,
        "items": {
          "r1": "pendiente entre (1, 3) y (4, 9) → 2",
          "r2": "400 con aumento de 15 % → 460",
          "r3": "30 + 12d ≤ 150 → (−∞, 10]",
          "r4": "x + y = 10, x − y = 4 → (7, 3)",
          "r5": "3 gastan 450, 8 gastan → 1200",
          "r6": "dominio de √(x + 4) → [−4, ∞)",
          "r7": "m = 3, b = −2 → y = 3x − 2"
        }
      }
    ]
  },
  "precalculo/funcion-cuadratica": {
    "materia": "precalculo",
    "tema": "funcion-cuadratica",
    "estado": "preparacion",
    "subtemas": [
      {
        "id": "grafica-cuadratica",
        "nombre": "La gráfica de la cuadrática"
      },
      {
        "id": "maximo-y-aplicaciones",
        "nombre": "Máximo, mínimo y aplicaciones"
      },
      {
        "id": "elegir",
        "nombre": "Elegir el camino"
      },
      {
        "id": "repaso",
        "nombre": "Repaso mezclado"
      }
    ],
    "piezas": [
      {
        "id": "pc-fc-h01-lineal-o-cuadratica",
        "tipo": "hacer",
        "formato": "componente",
        "nombre": "¿Lineal o cuadrática?",
        "concepto": "precalculo/funcion-cuadratica",
        "subtema": "grafica-cuadratica",
        "orden": 1,
        "bases": [
          "precalculo/evaluar-expresion",
          "precalculo/operaciones-con-signos"
        ],
        "casoDelDia": false,
        "sala": false,
        "archivo": "piezas/h01-lineal-o-cuadratica.jsx",
        "dificultad": "facil",
        "fp": 10,
        "items": {
          "t1": "10, 13, 16, 19, 22 → lineal; sigue 25",
          "t2": "0, 9, 16, 21, 24 → cuadrática; sigue 25",
          "t3": "1, 2, 5, 10, 17 → cuadrática; sigue 26",
          "t4": "20, 17, 14, 11, 8 → lineal; sigue 5",
          "t5": "0x² + 3x + 1 → lineal (E-C1); sigue 16"
        }
      },
      {
        "id": "pc-fc-h02-empareja-parabola",
        "tipo": "hacer",
        "formato": "componente",
        "nombre": "Empareja la parábola",
        "concepto": "precalculo/coeficientes-parabola",
        "subtema": "grafica-cuadratica",
        "orden": 2,
        "bases": [
          "precalculo/evaluar-expresion",
          "precalculo/operaciones-con-signos"
        ],
        "casoDelDia": false,
        "sala": false,
        "archivo": "piezas/h02-empareja-parabola.jsx",
        "dificultad": "facil",
        "fp": 10,
        "items": {
          "r1": "x² + 2, −x² + 3, x² − 2: signo de a y corte c",
          "r2": "3x², ⅓x², x²: tamaño de |a|",
          "r3": "x² + 1, x² − 4x + 1, x² + 4x + 1: b corre el vértice, c fijo (E-C2)"
        }
      },
      {
        "id": "pc-fc-h03-encuentra-vertice",
        "tipo": "hacer",
        "formato": "componente",
        "nombre": "Encuentra el vértice",
        "concepto": "precalculo/vertice",
        "subtema": "grafica-cuadratica",
        "orden": 3,
        "bases": [
          "precalculo/completar-cuadrado",
          "precalculo/evaluar-expresion",
          "precalculo/operaciones-con-signos",
          "precalculo/suma-fracciones"
        ],
        "casoDelDia": false,
        "sala": false,
        "archivo": "piezas/h03-encuentra-vertice.jsx",
        "dificultad": "medio",
        "fp": 25,
        "items": {
          "v1": "(x − 3)² + 2 → (3, 2) (E-C4)",
          "v2": "2(x + 1)² − 5 → (−1, −5) (E-C4)",
          "v3": "x² − 6x + 1 → (3, −8) (E-C3)",
          "v4": "−x² + 4x + 1 → (2, 5)",
          "v5": "2x² + 6x − 1 → (−3/2, −11/2)"
        }
      },
      {
        "id": "pc-fc-h04-libreta-vertice",
        "tipo": "hacer",
        "formato": "componente",
        "nombre": "La libreta del vértice",
        "concepto": "precalculo/forma-canonica",
        "subtema": "grafica-cuadratica",
        "orden": 4,
        "bases": [
          "precalculo/completar-cuadrado",
          "precalculo/evaluar-expresion",
          "precalculo/operaciones-con-signos"
        ],
        "casoDelDia": false,
        "sala": false,
        "archivo": "piezas/h04-libreta-vertice.jsx",
        "dificultad": "medio",
        "fp": 25,
        "items": {
          "p1": "x² − 6x + 1: h = −3 → 3 (E-C3)",
          "p2": "2(x − 3)² + 1: h = −3 → 3 (E-C4)",
          "p3": "−x² + 4x + 1: sin error, (2, 5)",
          "p4": "x² + 4x + 3: −2² → k = −1",
          "p5": "(x − 2)² + 3: vértice (2, −3) → k = 3 (E-C4)"
        }
      },
      {
        "id": "pc-fc-h05-cuantos-cortes",
        "tipo": "hacer",
        "formato": "componente",
        "nombre": "¿Cuántos cortes con el eje x?",
        "concepto": "precalculo/cortes-parabola",
        "subtema": "grafica-cuadratica",
        "orden": 5,
        "bases": [
          "precalculo/discriminante",
          "precalculo/formula-cuadratica",
          "precalculo/desigualdad-sin-raices"
        ],
        "casoDelDia": true,
        "sala": true,
        "archivo": "piezas/h05-cuantos-cortes.jsx",
        "dificultad": "facil",
        "fp": 10,
        "items": {
          "c1": "x² − 4 → 2 cortes (Δ = 16)",
          "c2": "x² + 4 → ninguno (E-C5)",
          "c3": "x² − 6x + 9 → 1 corte (Δ = 0)",
          "c4": "−x² + 2x + 3 → 2 cortes",
          "c5": "2x² + x + 5 → ninguno (Δ = −39)"
        },
        "preguntas": [
          {
            "consigna": "Eres coordinador de logística de la cumbre. La utilidad de un puesto es U(x) = x² − 4. ¿Cuántas veces corta el eje x?",
            "opciones": [
              "2 veces",
              "1 vez",
              "Ninguna"
            ],
            "correcta": 0,
            "retro": "b² − 4ac = 16 > 0: corta en −2 y en 2."
          },
          {
            "consigna": "Eres coordinador de logística de la cumbre. La utilidad de un puesto es U(x) = x² + 4. ¿Cuántas veces corta el eje x?",
            "opciones": [
              "Ninguna",
              "2 veces, en −2 y en 2",
              "1 vez, en (0, 4)"
            ],
            "correcta": 0,
            "retro": "b² − 4ac = −16 < 0: x² + 4 nunca vale 0."
          },
          {
            "consigna": "Eres coordinador de logística de la cumbre. La utilidad de un puesto es U(x) = x² − 6x + 9. ¿Cuántas veces corta el eje x?",
            "opciones": [
              "1 vez",
              "2 veces",
              "Ninguna"
            ],
            "correcta": 0,
            "retro": "b² − 4ac = 0: el vértice toca el eje en x = 3."
          }
        ]
      },
      {
        "id": "pc-fc-h06-grafica-cinco-puntos",
        "tipo": "hacer",
        "formato": "componente",
        "nombre": "Grafica con cinco puntos",
        "concepto": "precalculo/graficar-cuadratica",
        "subtema": "grafica-cuadratica",
        "orden": 6,
        "bases": [
          "precalculo/trinomio-x2-bx-c",
          "precalculo/evaluar-expresion",
          "precalculo/desigualdad-cuadratica-grafica"
        ],
        "casoDelDia": false,
        "sala": false,
        "archivo": "piezas/h06-grafica-cinco-puntos.jsx",
        "dificultad": "medio",
        "fp": 25,
        "items": {
          "f-v": "x² − 4x + 3: vértice (2, −1)",
          "f-y": "corte con y (0, 3)",
          "f-e": "espejo (4, 3)",
          "f-x1": "corte (1, 0) o (3, 0)",
          "f-x2": "el otro corte",
          "g-v": "−x² + 2x + 3: vértice (1, 4)",
          "g-y": "corte con y (0, 3)",
          "g-e": "espejo (2, 3)",
          "g-x1": "corte (−1, 0) o (3, 0)",
          "g-x2": "el otro corte"
        }
      },
      {
        "id": "pc-fc-h07-maximo-rango",
        "tipo": "hacer",
        "formato": "componente",
        "nombre": "Máximo, mínimo y rango",
        "concepto": "precalculo/maximo-minimo",
        "subtema": "maximo-y-aplicaciones",
        "orden": 7,
        "bases": [
          "precalculo/intervalos",
          "precalculo/evaluar-expresion",
          "precalculo/operaciones-con-signos"
        ],
        "casoDelDia": false,
        "sala": false,
        "archivo": "piezas/h07-maximo-rango.jsx",
        "dificultad": "medio",
        "fp": 25,
        "items": {
          "m1": "(x − 1)² + 2: mínimo 2 (E-C6)",
          "m2": "rango [2, ∞) (E-C7)",
          "m3": "−x² + 6x: máximo 9 (E-C6)",
          "m4": "rango (−∞, 9]",
          "m5": "2x² − 8x + 5: mínimo −3"
        }
      },
      {
        "id": "pc-fc-h08-libreta-maximo",
        "tipo": "hacer",
        "formato": "componente",
        "nombre": "La libreta del máximo",
        "concepto": "precalculo/dominio-rango-cuadratica",
        "subtema": "maximo-y-aplicaciones",
        "orden": 8,
        "bases": [
          "precalculo/intervalos",
          "precalculo/evaluar-expresion",
          "precalculo/operaciones-con-signos"
        ],
        "casoDelDia": false,
        "sala": false,
        "archivo": "piezas/h08-libreta-maximo.jsx",
        "dificultad": "dificil",
        "fp": 50,
        "items": {
          "p1": "−x² + 6x: «máximo 3» → 9 (E-C6)",
          "p2": "(x − 1)² + 2: rango [1, ∞) → empieza en 2 (E-C7)",
          "p3": "x² + 2x − 3: sin error, mínimo −4",
          "p4": "−x² + 4x − 1: −(2)² = 4 → máximo 3",
          "p5": "−3(x + 2)² + 4: rango (−∞, −2] → llega a 4 (E-C7)"
        }
      },
      {
        "id": "pc-fc-h09-precio-memorias",
        "tipo": "hacer",
        "formato": "componente",
        "nombre": "¿A qué precio vender las memorias?",
        "concepto": "precalculo/optimizar-cuadratica",
        "subtema": "maximo-y-aplicaciones",
        "orden": 9,
        "bases": [
          "precalculo/evaluar-expresion",
          "precalculo/distributiva",
          "precalculo/plantear-ecuacion"
        ],
        "casoDelDia": false,
        "sala": false,
        "archivo": "piezas/h09-precio-memorias.jsx",
        "dificultad": "dificil",
        "fp": 50,
        "items": {
          "m1": "a 10 mil se venden 200 − 40 = 160",
          "m2": "I(10) = 1600",
          "m3": "precio del máximo: 25 (E-C8)",
          "m4": "ingreso máximo: 2500 (E-C8)",
          "m5": "para el comité: 25 mil, 100 memorias, 2,5 millones"
        }
      },
      {
        "id": "pc-fc-h10-saber-pro",
        "tipo": "hacer",
        "formato": "componente",
        "nombre": "Problema tipo Saber Pro",
        "concepto": "precalculo/elegir-cuadratica",
        "subtema": "elegir",
        "orden": 10,
        "bases": [
          "precalculo/discriminante",
          "precalculo/completar-cuadrado",
          "precalculo/evaluar-expresion",
          "precalculo/elegir-metodo-cuadratica"
        ],
        "casoDelDia": false,
        "sala": false,
        "archivo": "piezas/h10-saber-pro.jsx",
        "dificultad": "dificil",
        "fp": 50,
        "items": {
          "k1": "3(x − 4)² + 7: leer → mínimo 7 (E-C6)",
          "k2": "−2x² + 12x: −b/(2a) → 3 (E-C8)",
          "k4": "2x² − 3x + 10 en x = 4: evaluar → 30",
          "k3": "x² − 2x + 5: discriminante → 0 cortes",
          "k5": "(x + 2)² − 9: leer → (−2, −9) (E-C4)"
        }
      },
      {
        "id": "pc-fc-h11-repaso-mezclado",
        "tipo": "hacer",
        "formato": "componente",
        "nombre": "Repaso mezclado T8–T10",
        "concepto": "precalculo/elegir-cuadratica",
        "subtema": "repaso",
        "orden": 11,
        "bases": [
          "precalculo/desigualdad-cuadratica",
          "precalculo/discriminante",
          "precalculo/evaluar-expresion",
          "precalculo/intervalos",
          "precalculo/completar-cuadrado"
        ],
        "casoDelDia": false,
        "sala": false,
        "archivo": "piezas/h11-repaso-mezclado.jsx",
        "dificultad": "medio",
        "fp": 25,
        "items": {
          "r1": "x² − 8x + 20 → vértice (4, 4) (E-C3)",
          "r2": "x² − 4x < 0 → (0, 4)",
          "r3": "120 fijo + 3 por memoria → y = 3x + 120",
          "r4": "−x² + 10x → máximo 25 (E-C6)",
          "r5": "2x² − x en −3 → 21",
          "r6": "x² + 2x + 1 → 1 corte",
          "r7": "2(x + 1)² + 3 → rango [3, ∞) (E-C7)"
        }
      }
    ]
  },
  "precalculo/geometria": {
    "materia": "precalculo",
    "tema": "geometria",
    "estado": "preparacion",
    "subtemas": [
      {
        "id": "areas",
        "nombre": "Áreas y perímetros"
      },
      {
        "id": "volumenes",
        "nombre": "Volúmenes"
      },
      {
        "id": "elegir",
        "nombre": "Elegir la fórmula"
      },
      {
        "id": "repaso",
        "nombre": "Repaso mezclado"
      }
    ],
    "piezas": [
      {
        "id": "pc-ge-h01-area-o-perimetro",
        "tipo": "hacer",
        "formato": "componente",
        "nombre": "¿Área o perímetro?",
        "concepto": "precalculo/area-perimetro",
        "subtema": "areas",
        "orden": 1,
        "bases": [
          "precalculo/conversion-area-volumen",
          "precalculo/jerarquia-operaciones"
        ],
        "casoDelDia": false,
        "sala": false,
        "archivo": "piezas/h01-area-o-perimetro.jsx",
        "dificultad": "facil",
        "fp": 10,
        "items": {
          "s1": "alfombra del piso 8 × 5 → área (40 m²)",
          "s2": "cinta del borde de la mesa redonda → perímetro",
          "s3": "pintura de la pared 6 × 3 → área (18 m²)",
          "s4": "reja del patio 10 × 4 → perímetro (28 m)",
          "s5": "papel para forrar la mesa 2 × 1 → área (2 m²)",
          "s6": "listón del marco 3 × 2 → perímetro (10 m)",
          "s7": "mismo borde 20 m: 5 × 5 cubre más que 9 × 1 (PyR)"
        }
      },
      {
        "id": "pc-ge-h02-calcula-area",
        "tipo": "hacer",
        "formato": "componente",
        "nombre": "Calcula el área",
        "concepto": "precalculo/paralelogramo",
        "subtema": "areas",
        "orden": 2,
        "bases": [
          "precalculo/potencias-y-raices",
          "precalculo/irracionales",
          "precalculo/conversion-area-volumen"
        ],
        "casoDelDia": false,
        "sala": false,
        "archivo": "piezas/h02-calcula-area.jsx",
        "dificultad": "medio",
        "fp": 25,
        "items": {
          "a1": "rectángulo 8 × 5 → 40 m²",
          "a2": "paralelogramo b 10, lado 6, h 4 → 40 m² (E-G1: 60)",
          "a3": "paralelogramo b 7, lado 5, h 3 → 21 m² (E-G1: 35)",
          "a4": "círculo r 1,5 → 2,25π ≈ 7,07 m² (E-G3: 3π)",
          "a5": "círculo d 4 → 4π ≈ 12,57 m² (E-G2: 16π)",
          "a6": "borde del círculo r 1,5 → 3π ≈ 9,42 m (E-G3: 2,25π)"
        }
      },
      {
        "id": "pc-ge-h03-libreta-areas",
        "tipo": "hacer",
        "formato": "componente",
        "nombre": "La libreta de las áreas",
        "concepto": "precalculo/circulo",
        "subtema": "areas",
        "orden": 3,
        "bases": [
          "precalculo/potencias-y-raices",
          "precalculo/jerarquia-operaciones"
        ],
        "casoDelDia": false,
        "sala": false,
        "archivo": "piezas/h03-libreta-areas.jsx",
        "dificultad": "medio",
        "fp": 25,
        "items": {
          "p1": "paralelogramo lados 6 y 4, h 3: usó el lado → 18 m² (E-G1)",
          "p2": "círculo d 10: π · 10² → 25π (E-G2)",
          "p3": "borde con πr², r 3 → 6π (E-G3)",
          "p4": "mantel r 2 = 4π: sin error",
          "p5": "reja 10 × 4 con 10 · 4 → 28 m (área por perímetro)"
        }
      },
      {
        "id": "pc-ge-h04-cuantas-cajas",
        "tipo": "hacer",
        "formato": "componente",
        "nombre": "¿Cuántas cajas caben?",
        "concepto": "precalculo/paralelepipedo",
        "subtema": "volumenes",
        "orden": 4,
        "bases": [
          "precalculo/potencias-y-raices",
          "precalculo/conversion-area-volumen",
          "precalculo/irracionales"
        ],
        "casoDelDia": false,
        "sala": false,
        "archivo": "piezas/h04-cuantas-cajas.jsx",
        "dificultad": "medio",
        "fp": 25,
        "items": {
          "c1": "caja 4 × 3 × 2 cajitas: primera capa → 12",
          "c2": "caja 4 × 3 × 2: total → 24 (52 es la superficie)",
          "c3": "bodega 5 × 4 × 3 m → 60 m³ (94 m² es la superficie)",
          "c4": "frasco r 5, h 10 → 250π ≈ 785,4 cm³ (E-G4: 100π)",
          "c5": "etiqueta del frasco → 100π ≈ 314,16 cm²",
          "c6": "frasco forrado con dos tapas → 150π ≈ 471,24 cm² (E-G5: 125π)"
        }
      },
      {
        "id": "pc-ge-h05-que-formula",
        "tipo": "hacer",
        "formato": "componente",
        "nombre": "¿Qué fórmula es?",
        "concepto": "precalculo/esfera",
        "subtema": "volumenes",
        "orden": 5,
        "bases": [
          "precalculo/potencias-y-raices"
        ],
        "casoDelDia": true,
        "sala": true,
        "archivo": "piezas/h05-que-formula.jsx",
        "dificultad": "facil",
        "fp": 10,
        "items": {
          "f1": "mantel de la mesa redonda → πr²",
          "f2": "café que cabe en el frasco → πr²h (E-G4: 2πrh)",
          "f3": "etiqueta del frasco → 2πrh",
          "f4": "aire dentro del globo → 4/3 πr³",
          "f5": "papel que forra el globo → 4πr²"
        },
        "preguntas": [
          {
            "consigna": "Eres coordinador de logística de la cumbre. Hay que comprar el café que cabe en un frasco cilíndrico de radio r y altura h. ¿Qué fórmula da lo que cabe?",
            "opciones": [
              "π · r² · h",
              "2 · π · r · h",
              "π · r²"
            ],
            "correcta": 0,
            "retro": "Lo que cabe es volumen: la base πr² apilada h veces."
          },
          {
            "consigna": "Eres coordinador de logística de la cumbre. Hay que forrar con papel todo un globo terráqueo (una esfera) de radio r. ¿Qué fórmula da el papel?",
            "opciones": [
              "4 · π · r²",
              "4/3 · π · r³",
              "π · r²"
            ],
            "correcta": 0,
            "retro": "El papel cubre la superficie de la esfera: 4πr², en cm²."
          },
          {
            "consigna": "Eres coordinador de logística de la cumbre. Hay que comprar cinta para el borde de una mesa redonda de radio r. ¿Qué fórmula da los metros de cinta?",
            "opciones": [
              "2 · π · r",
              "π · r²",
              "4 · π · r²"
            ],
            "correcta": 0,
            "retro": "La cinta va por el borde: la longitud de la circunferencia, 2πr."
          }
        ]
      },
      {
        "id": "pc-ge-h06-si-se-duplica",
        "tipo": "hacer",
        "formato": "componente",
        "nombre": "Si se duplica el radio",
        "concepto": "precalculo/escala-area-volumen",
        "subtema": "volumenes",
        "orden": 6,
        "bases": [
          "precalculo/potencias-y-raices",
          "precalculo/leyes-exponentes",
          "precalculo/conversion-area-volumen"
        ],
        "casoDelDia": false,
        "sala": false,
        "archivo": "piezas/h06-si-se-duplica.jsx",
        "dificultad": "medio",
        "fp": 25,
        "items": {
          "e1": "cubo lado × 2: una cara × 4",
          "e2": "cubo lado × 2: volumen × 8",
          "e3": "cubo lado × 3: volumen × 27",
          "e4": "globo radio × 2: volumen × 8 (E-G6: 2)",
          "e5": "globo radio × 2: superficie × 4",
          "e6": "mesa radio × 3: área × 9"
        }
      },
      {
        "id": "pc-ge-h07-cuantos-litros",
        "tipo": "hacer",
        "formato": "componente",
        "nombre": "¿Cuántos litros caben?",
        "concepto": "precalculo/problemas-geometria",
        "subtema": "volumenes",
        "orden": 7,
        "bases": [
          "precalculo/conversion-unidades",
          "precalculo/conversion-area-volumen",
          "precalculo/despejar-formula",
          "precalculo/irracionales"
        ],
        "casoDelDia": false,
        "sala": false,
        "archivo": "piezas/h07-cuantos-litros.jsx",
        "dificultad": "dificil",
        "fp": 50,
        "items": {
          "l1": "tanque 2 × 1 × 1 m → 2 m³",
          "l2": "2 m³ a litros → 2.000 L (E-G7: 200)",
          "l3": "frasco r 10, h 20 → 2.000π ≈ 6.283,19 cm³",
          "l4": "frasco a litros → 2π ≈ 6,28 L",
          "l5": "2.000 L en frascos de 6,28 L → 318 llenos",
          "l6": "r 5 y 1.000 cm³ → h = 40/π ≈ 12,73 cm (despeje)"
        }
      },
      {
        "id": "pc-ge-h08-saber-pro",
        "tipo": "hacer",
        "formato": "componente",
        "nombre": "Problema tipo Saber Pro",
        "concepto": "precalculo/elegir-geometria",
        "subtema": "elegir",
        "orden": 8,
        "bases": [
          "precalculo/conversion-unidades",
          "precalculo/conversion-area-volumen",
          "precalculo/potencias-y-raices"
        ],
        "casoDelDia": false,
        "sala": false,
        "archivo": "piezas/h08-saber-pro.jsx",
        "dificultad": "dificil",
        "fp": 50,
        "items": {
          "q1": "cinta del borde, mesa d 3 m → perímetro, 3π ≈ 9,42 m",
          "q2": "alfombra paralelogramo b 12, lado 8, h 6 → área 72 m²",
          "q3": "relleno de caja 2 × 0,5 × 0,4 m → volumen 0,4 m³",
          "q4": "papel del globo r 15 cm → área 900π ≈ 2.827,43 cm²",
          "q5": "barril r 0,3 m, h 1 m → volumen 90π ≈ 282,74 L"
        }
      },
      {
        "id": "pc-ge-h09-repaso-mezclado",
        "tipo": "hacer",
        "formato": "componente",
        "nombre": "Repaso mezclado T7, T9–T11",
        "concepto": "precalculo/elegir-geometria",
        "subtema": "repaso",
        "orden": 9,
        "bases": [
          "precalculo/porcentaje",
          "precalculo/conversion-area-volumen",
          "precalculo/evaluar-expresion",
          "precalculo/completar-cuadrado"
        ],
        "casoDelDia": false,
        "sala": false,
        "archivo": "piezas/h09-repaso-mezclado.jsx",
        "dificultad": "medio",
        "fp": 25,
        "items": {
          "r1": "mesa d 4 → 4π ≈ 12,57 m² (E-G2)",
          "r2": "800 mil con 15 % de descuento → 680",
          "r3": "50 fijos + 30 por m² → y = 30x + 50",
          "r4": "cubo de 3 dm → 27 L",
          "r5": "A(x) = x(10 − x) → máximo 25 m²",
          "r6": "0,3 m² → 3.000 cm²",
          "r7": "radio × 3 → aire × 27 (E-G6)"
        }
      }
    ]
  },
  "precalculo/trigonometria": {
    "materia": "precalculo",
    "tema": "trigonometria",
    "estado": "preparacion",
    "subtemas": [
      {
        "id": "trigonometria",
        "nombre": "Trigonometría del triángulo rectángulo"
      },
      {
        "id": "identidades",
        "nombre": "Algunas identidades"
      },
      {
        "id": "elegir",
        "nombre": "Elegir el camino"
      },
      {
        "id": "repaso",
        "nombre": "Repaso de la materia"
      }
    ],
    "piezas": [
      {
        "id": "pc-tr-h01-grados-radianes",
        "tipo": "hacer",
        "formato": "componente",
        "nombre": "Grados ↔ radianes",
        "concepto": "precalculo/grados-radianes",
        "subtema": "trigonometria",
        "orden": 1,
        "bases": [
          "precalculo/irracionales",
          "precalculo/conversion-unidades"
        ],
        "casoDelDia": false,
        "sala": false,
        "archivo": "piezas/h01-grados-radianes.jsx",
        "dificultad": "facil",
        "fp": 10,
        "items": {
          "g1": "180° → π rad",
          "g2": "90° → π/2 rad (E-R1: 90π)",
          "g3": "60° → π/3 rad",
          "g4": "45° → π/4 rad",
          "g5": "π/6 rad → 30°",
          "g6": "2π/3 rad → 120°",
          "g7": "1 rad → ≈ 57,3°"
        }
      },
      {
        "id": "pc-tr-h02-hipotenusa",
        "tipo": "hacer",
        "formato": "componente",
        "nombre": "¿Cuánto mide la hipotenusa?",
        "concepto": "precalculo/pitagoras",
        "subtema": "trigonometria",
        "orden": 2,
        "bases": [
          "precalculo/potencias-y-raices",
          "precalculo/irracionales"
        ],
        "casoDelDia": false,
        "sala": false,
        "archivo": "piezas/h02-hipotenusa.jsx",
        "dificultad": "facil",
        "fp": 10,
        "items": {
          "h1": "catetos 3 y 4 → 5 (E-R2: 7)",
          "h2": "catetos 6 y 8 → 10",
          "h3": "catetos 12 y 5 → 13",
          "h4": "hipotenusa 10, cateto 6 → 8 (c es la escalera)",
          "h5": "catetos 1 y 1 → √2 ≈ 1,41",
          "h6": "hipotenusa 2,6, cateto 2,4 → 1"
        }
      },
      {
        "id": "pc-tr-h03-lados",
        "tipo": "hacer",
        "formato": "componente",
        "nombre": "Opuesto, adyacente, hipotenusa",
        "concepto": "precalculo/razones-trigonometricas",
        "subtema": "trigonometria",
        "orden": 3,
        "bases": [
          "precalculo/razon"
        ],
        "casoDelDia": false,
        "sala": false,
        "archivo": "piezas/h03-lados.jsx",
        "dificultad": "facil",
        "fp": 10,
        "items": {
          "l1": "θ abajo → tocar el opuesto",
          "l2": "θ abajo → tocar el adyacente",
          "l3": "θ abajo → tocar la hipotenusa",
          "l4": "θ arriba → tocar el opuesto (E-R3)",
          "l5": "θ arriba → tocar el adyacente (E-R3)",
          "l6": "triángulo volteado, θ arriba → tocar el opuesto"
        }
      },
      {
        "id": "pc-tr-h04-que-razon",
        "tipo": "hacer",
        "formato": "componente",
        "nombre": "¿Qué razón es?",
        "concepto": "precalculo/razones-trigonometricas",
        "subtema": "trigonometria",
        "orden": 4,
        "bases": [
          "precalculo/razon",
          "precalculo/irracionales"
        ],
        "casoDelDia": true,
        "sala": true,
        "archivo": "piezas/h04-que-razon.jsx",
        "dificultad": "facil",
        "fp": 10,
        "items": {
          "r1": "3-4-5 → sen θ = 3/5 (E-R3: 4/5)",
          "r2": "3-4-5 → cos θ = 4/5",
          "r3": "3-4-5 → tan θ = 3/4",
          "r4": "6-8-10, mismo θ → sen θ = 3/5 (E-R4: 6/5)",
          "r5": "medio cuadrado → tan 45° = 1",
          "r6": "medio equilátero → sen 30° = 1/2"
        },
        "preguntas": [
          {
            "consigna": "Eres coordinador de logística de la cumbre. El marco de la rampa es un triángulo rectángulo: 3 m de alto, 4 m de piso y 5 m de tabla inclinada. θ está en el piso. ¿Cuánto vale sen θ?",
            "opciones": [
              "3/5",
              "4/5",
              "3/4"
            ],
            "correcta": 0,
            "retro": "Seno = opuesto / hipotenusa: el alto (3) sobre la tabla inclinada (5)."
          },
          {
            "consigna": "Eres coordinador de logística de la cumbre. Una rampa de 3-4-5 m tiene sen θ = 3/5. Construyen otra del doble, 6-8-10 m, con el mismo ángulo θ. ¿Cuánto vale su sen θ?",
            "opciones": [
              "3/5",
              "6/5",
              "3/10"
            ],
            "correcta": 0,
            "retro": "Con el mismo ángulo la razón no cambia: 6/10 = 3/5."
          },
          {
            "consigna": "Eres coordinador de logística de la cumbre. Un marco es medio cuadrado: dos catetos de 1 m y un ángulo de 45°. ¿Cuánto vale tan 45°?",
            "opciones": [
              "1",
              "√2",
              "1/√2"
            ],
            "correcta": 0,
            "retro": "Opuesto sobre adyacente: 1/1 = 1."
          }
        ]
      },
      {
        "id": "pc-tr-h05-resuelve",
        "tipo": "hacer",
        "formato": "componente",
        "nombre": "Resuelve el triángulo",
        "concepto": "precalculo/resolver-triangulo",
        "subtema": "trigonometria",
        "orden": 5,
        "bases": [
          "precalculo/despejar-formula",
          "precalculo/razon"
        ],
        "casoDelDia": false,
        "sala": false,
        "archivo": "piezas/h05-resuelve.jsx",
        "dificultad": "medio",
        "fp": 25,
        "items": {
          "s1": "hip 10, 30° → op = 5 m (sen; E-R5: −9,88)",
          "s2": "ady 8, 40° → op ≈ 6,71 m (tan)",
          "s3": "hip 12, 60° → ady = 6 m (cos)",
          "s4": "op 3, ady 4 → θ ≈ 36,87° (tan⁻¹; sin inversa: 0,75)",
          "s5": "op 2, hip 4 → θ = 30° (sen⁻¹)",
          "s6": "op 4, 35° → hip ≈ 6,97 m (se despeja dividiendo)"
        }
      },
      {
        "id": "pc-tr-h06-libreta-razones",
        "tipo": "hacer",
        "formato": "componente",
        "nombre": "La libreta de las razones",
        "concepto": "precalculo/resolver-triangulo",
        "subtema": "trigonometria",
        "orden": 6,
        "bases": [
          "precalculo/despejar-formula",
          "precalculo/razon"
        ],
        "casoDelDia": false,
        "sala": false,
        "archivo": "piezas/h06-libreta-razones.jsx",
        "dificultad": "medio",
        "fp": 25,
        "items": {
          "p1": "E-R3: sen θ = ady/hip → 3/5",
          "p2": "E-R4: el doble duplica el seno → 3/5",
          "p3": "E-R5: sen 30° = −0,988 (radianes) → 5 m",
          "p4": "sin error: tan θ = 3/4",
          "p5": "despeje al revés: ady = 8/cos 60° → 4 m"
        }
      },
      {
        "id": "pc-tr-h07-rampa",
        "tipo": "hacer",
        "formato": "componente",
        "nombre": "¿Cumple la rampa?",
        "concepto": "precalculo/aplicaciones-trigonometria",
        "subtema": "trigonometria",
        "orden": 7,
        "bases": [
          "precalculo/despejar-formula",
          "precalculo/desigualdad-lineal"
        ],
        "casoDelDia": false,
        "sala": false,
        "archivo": "piezas/h07-rampa.jsx",
        "dificultad": "dificil",
        "fp": 50,
        "items": {
          "r1": "sube 0,5 en 6 de piso → tan⁻¹ → 4,76°: cumple (≤ 6°)",
          "r2": "tabla 4 que sube 0,6 → sen⁻¹ → 8,63°: no cumple",
          "a3": "a 15 m, elevación 30° → 8,66 m: la cuerda de 9 m alcanza"
        }
      },
      {
        "id": "pc-tr-h08-noria",
        "tipo": "hacer",
        "formato": "componente",
        "nombre": "La noria y los signos",
        "concepto": "precalculo/circunferencia-unitaria",
        "subtema": "trigonometria",
        "orden": 8,
        "bases": [
          "precalculo/operaciones-con-signos"
        ],
        "casoDelDia": false,
        "sala": false,
        "archivo": "piezas/h08-noria.jsx",
        "dificultad": "medio",
        "fp": 25,
        "items": {
          "n1": "arrastrar a 60° → (+, +)",
          "n2": "arrastrar a 150° → (−, +)",
          "n3": "arrastrar a 210° → (−, −)",
          "n4": "arrastrar a 300° → (+, −)",
          "n5": "tocar los cuadrantes con sen θ < 0 → III y IV"
        }
      },
      {
        "id": "pc-tr-h09-libreta-identidades",
        "tipo": "hacer",
        "formato": "componente",
        "nombre": "La libreta de las identidades",
        "concepto": "precalculo/comprobar-identidad",
        "subtema": "identidades",
        "orden": 9,
        "bases": [
          "precalculo/potencias-y-raices",
          "precalculo/simplificar-racional"
        ],
        "casoDelDia": false,
        "sala": false,
        "archivo": "piezas/h09-libreta-identidades.jsx",
        "dificultad": "dificil",
        "fp": 50,
        "items": {
          "p1": "E-R6: cos θ = 1 − sen θ → 4/5",
          "p2": "(√3/2)² = 3/2 → 3/4",
          "p3": "E-R7: demostrada con θ = 45° → elegir la transformación",
          "p4": "sin error: tan θ = (3/5)/(4/5) = 3/4",
          "p5": "E-R7 con dos ángulos: sen 45° + cos 45° = √2 ≠ 1"
        }
      },
      {
        "id": "pc-tr-h10-completa-identidad",
        "tipo": "hacer",
        "formato": "componente",
        "nombre": "Completa la identidad",
        "concepto": "precalculo/comprobar-identidad",
        "subtema": "identidades",
        "orden": 10,
        "bases": [
          "precalculo/simplificar-racional",
          "precalculo/suma-racional"
        ],
        "casoDelDia": false,
        "sala": false,
        "archivo": "piezas/h10-completa-identidad.jsx",
        "dificultad": "dificil",
        "fp": 50,
        "items": {
          "i1": "tan θ · cos θ = sen θ → ficha sen θ/cos θ; usó tan = sen/cos",
          "i2": "sen θ · csc θ = 1 → ficha 1/sen θ; recíproca",
          "i3": "1 − cos²θ = sen²θ → ficha sen²θ (E-R6: 1 − sen θ); pitagórica",
          "i4": "tan²θ + 1 = sec²θ → dos fichas; pitagórica",
          "i5": "cos θ · tan θ · csc θ = 1 → dos fichas; tan y recíproca"
        }
      },
      {
        "id": "pc-tr-h11-saber-pro",
        "tipo": "hacer",
        "formato": "componente",
        "nombre": "Problema tipo Saber Pro",
        "concepto": "precalculo/elegir-trigonometria",
        "subtema": "elegir",
        "orden": 11,
        "bases": [
          "precalculo/despejar-formula",
          "precalculo/potencias-y-raices"
        ],
        "casoDelDia": false,
        "sala": false,
        "archivo": "piezas/h11-saber-pro.jsx",
        "dificultad": "dificil",
        "fp": 50,
        "items": {
          "k1": "60 km este + 80 km norte → Pitágoras → 100 km",
          "k2": "mirador 30 m, depresión 20° → razón → ≈ 82,42 m",
          "k3": "cable sube 12, anclado a 5 → inversa → ≈ 67,38°",
          "k4": "escalera 6,5, base 2,5 → Pitágoras → 6 m",
          "k5": "rampa 10 m a 8° → razón → ≈ 1,39 m"
        }
      },
      {
        "id": "pc-tr-h12-repaso",
        "tipo": "hacer",
        "formato": "componente",
        "nombre": "Repaso de la materia",
        "concepto": "precalculo/elegir-trigonometria",
        "subtema": "repaso",
        "orden": 12,
        "bases": [
          "precalculo/porcentaje",
          "precalculo/ecuacion-lineal",
          "precalculo/leyes-exponentes",
          "precalculo/completar-cuadrado"
        ],
        "casoDelDia": false,
        "sala": false,
        "archivo": "piezas/h12-repaso.jsx",
        "dificultad": "medio",
        "fp": 25,
        "items": {
          "m1": "T12: sen θ = 2/10 = 0,2",
          "m2": "T7: de 400 a 460 → 15 %",
          "m3": "T6: 120n + 50 = 770 → 6",
          "m4": "T12: 270° → 3π/2 rad",
          "m5": "T10: h(t) = −5t² + 20t → máx 20 m",
          "m6": "T11: círculo r = 1 → π m²",
          "m7": "T1: 2⁵ · 2³ = 256",
          "m8": "T12: 1,2 y 0,9 → diagonal 1,5 m"
        }
      }
    ]
  },
  "prospectiva/pensar-el-futuro": {
    "materia": "prospectiva",
    "tema": "pensar-el-futuro",
    "estado": "preparacion",
    "subtemas": [
      {
        "id": "prospectiva-y-futuro",
        "nombre": "Prospectiva y futuro (Godet)"
      },
      {
        "id": "largo-plazo",
        "nombre": "Pensamiento de largo plazo (Barnett)"
      },
      {
        "id": "pensamiento-sistemico",
        "nombre": "Pensamiento sistémico (Liévano)"
      }
    ],
    "piezas": [
      {
        "id": "pro-pfu-a01-prospectiva",
        "tipo": "aprender",
        "formato": "componente",
        "nombre": "Prospectiva no es predicción",
        "concepto": "prospectiva/prospectiva",
        "subtema": "prospectiva-y-futuro",
        "orden": 1,
        "bases": [],
        "casoDelDia": false,
        "sala": false,
        "archivo": "piezas/pf1-prospectiva.jsx"
      },
      {
        "id": "pro-pfu-h01-prospectiva-o-pronostico",
        "tipo": "hacer",
        "formato": "componente",
        "archivo": "piezas/h01-prospectiva-o-pronostico.jsx",
        "nombre": "¿Prospectiva o pronóstico?",
        "concepto": "prospectiva/prospectiva",
        "subtema": "prospectiva-y-futuro",
        "orden": 2,
        "bases": [
          "prospectiva/prospectiva",
          "prospectiva/futuro-construido"
        ],
        "casoDelDia": true,
        "sala": true,
        "dificultad": "facil",
        "fp": 10,
        "items": {
          "f1": "cifra exacta para 2035 → pronóstico (E-PF1)",
          "f2": "tres futuros y qué hacer en cada uno → prospectiva",
          "f3": "prolongar la línea de 10 años → pronóstico (proyección)",
          "f4": "las tendencias deciden → pronóstico (E-PF2)",
          "f5": "futuro deseable y decisión de hoy → prospectiva",
          "f6": "una acción por cada futuro → prospectiva"
        },
        "preguntas": [
          {
            "consigna": "Eres analista de prospectiva de una cooperativa cafetera. Un socio dice: «En 2035 la libra costará lo de hoy más la inflación». ¿Qué es esa frase?",
            "opciones": [
              "Un pronóstico: da un solo futuro",
              "Prospectiva: explora varios futuros"
            ],
            "correcta": 0,
            "retro": "Da una sola cifra para 2035, como si el futuro ya estuviera escrito: es pronóstico."
          },
          {
            "consigna": "Eres analista de prospectiva de una cooperativa cafetera. La gerente propone dibujar tres futuros del precio y qué haría la cooperativa en cada uno. ¿Qué es eso?",
            "opciones": [
              "Prospectiva: anticipa para decidir",
              "Un pronóstico del precio"
            ],
            "correcta": 0,
            "retro": "Explora varios futuros y prepara la acción para cada uno: es prospectiva."
          },
          {
            "consigna": "Eres analista de prospectiva de una cooperativa cafetera. Un socio dice: «Las tendencias del mercado deciden; solo podemos adaptarnos». Para Godet, ¿qué falla?",
            "opciones": [
              "El futuro depende más de las decisiones de los actores",
              "Las tendencias no existen",
              "La cooperativa no debe adaptarse nunca"
            ],
            "correcta": 0,
            "retro": "Godet: el futuro depende menos de las tendencias que de lo que decidan los actores."
          }
        ]
      },
      {
        "id": "pro-pfu-h02-que-actitud",
        "tipo": "hacer",
        "formato": "componente",
        "archivo": "piezas/h02-que-actitud.jsx",
        "nombre": "¿Qué actitud es?",
        "concepto": "prospectiva/actitudes-futuro",
        "subtema": "prospectiva-y-futuro",
        "orden": 5,
        "bases": [
          "prospectiva/actitudes-futuro"
        ],
        "casoDelDia": true,
        "sala": true,
        "dificultad": "medio",
        "fp": 25,
        "items": {
          "d1": "roya y no cambia nada → avestruz, pasivo",
          "d2": "fungicida cuando ya hay daño → bombero, reactivo",
          "d3": "riego antes de años secos → asegurador, preactivo",
          "d4": "marca para un mercado que no existe → conspirador, proactivo",
          "d5": "buscar comprador tras perderlo → bombero, reactivo (E-PF4)",
          "d6": "seguro antes de las lluvias → asegurador, preactivo",
          "d7": "el precio baja y nadie lo mira → avestruz, pasivo",
          "d8": "cambiar la norma de exportación → conspirador, proactivo (E-PF3)"
        },
        "preguntas": [
          {
            "consigna": "Eres analista de prospectiva de una cooperativa cafetera. Se anuncian años secos y la cooperativa instala riego antes. Según Godet, ¿qué actitud es?",
            "opciones": [
              "Preactiva (el asegurador)",
              "Reactiva (el bombero)",
              "Proactiva (el conspirador)",
              "Pasiva (el avestruz)"
            ],
            "correcta": 0,
            "retro": "Se prepara para un cambio previsible antes de que llegue: preactiva."
          },
          {
            "consigna": "Eres analista de prospectiva de una cooperativa cafetera. Se une con otras para cambiar a su favor la norma de exportación. Según Godet, ¿qué actitud es?",
            "opciones": [
              "Proactiva (el conspirador)",
              "Preactiva (el asegurador)",
              "Reactiva (el bombero)",
              "Pasiva (el avestruz)"
            ],
            "correcta": 0,
            "retro": "No se prepara para la norma: la cambia. Provocar el cambio deseado es proactivo."
          },
          {
            "consigna": "Eres analista de prospectiva de una cooperativa cafetera. Cuando la roya ya dañó la cosecha, compra fungicida de urgencia. Según Godet, ¿qué actitud es?",
            "opciones": [
              "Reactiva (el bombero)",
              "Preactiva (el asegurador)",
              "Pasiva (el avestruz)",
              "Proactiva (el conspirador)"
            ],
            "correcta": 0,
            "retro": "Actúa cuando el fuego ya se declaró: reactiva."
          }
        ]
      },
      {
        "id": "pro-pfu-h03-tres-columnas",
        "tipo": "hacer",
        "formato": "componente",
        "archivo": "piezas/h03-tres-columnas.jsx",
        "nombre": "Arma el plan en tres columnas",
        "concepto": "prospectiva/tres-columnas",
        "subtema": "prospectiva-y-futuro",
        "orden": 7,
        "bases": [
          "prospectiva/actitudes-futuro",
          "prospectiva/tres-columnas"
        ],
        "casoDelDia": true,
        "sala": true,
        "dificultad": "medio",
        "fp": 25,
        "items": {
          "a1": "reparar el tanque tras el aguacero → reactividad",
          "a2": "fondo por si cae el precio → preactividad",
          "a3": "tienda en línea para clientes nuevos → proactividad",
          "a4": "atender la queja de un comprador → reactividad (E-PF4)",
          "a5": "capacitar en roya antes de las lluvias → preactividad",
          "a6": "proponer ruta de turismo → proactividad",
          "c1": "en crisis pesa más la reactividad",
          "c2": "en crecimiento crece la proactividad"
        },
        "preguntas": [
          {
            "consigna": "Eres analista de prospectiva de una cooperativa cafetera. Este año el precio cayó a la mitad y faltan pagos. Según Godet, ¿qué columna del plan debe pesar más?",
            "opciones": [
              "Reactividad",
              "Preactividad",
              "Proactividad"
            ],
            "correcta": 0,
            "retro": "En crisis prevalece la reactividad; las otras dos columnas no se vacían."
          },
          {
            "consigna": "Eres analista de prospectiva de una cooperativa cafetera. Un socio propone pasar todo el plan a la columna proactiva. Según Godet, ¿qué responde?",
            "opciones": [
              "Ninguna columna debe quedar vacía ni repleta",
              "Tiene razón: lo ideal es 100 % proactivo",
              "Mejor todo reactivo: es lo más seguro"
            ],
            "correcta": 0,
            "retro": "Godet: el plan reparte reactividad, preactividad y proactividad, sin vaciar ninguna."
          },
          {
            "consigna": "Eres analista de prospectiva de una cooperativa cafetera. La cooperativa ahorra un fondo por si el precio cae el próximo año. ¿En qué columna del plan va?",
            "opciones": [
              "Preactividad",
              "Reactividad",
              "Proactividad"
            ],
            "correcta": 0,
            "retro": "Se prepara para un cambio previsible: preactividad."
          }
        ]
      },
      {
        "id": "pro-pfu-h04-encuentra-error",
        "tipo": "hacer",
        "formato": "componente",
        "archivo": "piezas/h04-encuentra-error.jsx",
        "nombre": "Encuentra el error",
        "concepto": "prospectiva/prospectiva-estrategia",
        "subtema": "prospectiva-y-futuro",
        "orden": 10,
        "bases": [
          "prospectiva/prospectiva-estrategia",
          "prospectiva/ideas-clave"
        ],
        "casoDelDia": true,
        "sala": true,
        "dificultad": "medio",
        "fp": 25,
        "items": {
          "e1": "escenario deseable tomado por estrategia (E-PF5): renglón y arreglo",
          "e2": "estudio solo de la gerencia, sin apropiación (E-PF6): renglón y arreglo",
          "e3": "idea recibida del tamaño crítico (PF6): renglón y arreglo"
        },
        "preguntas": [
          {
            "consigna": "Eres analista de prospectiva de una cooperativa cafetera. El informe dice: «El escenario deseable ya es nuestra estrategia: va desde enero». Según Godet, ¿qué falla?",
            "opciones": [
              "Toma el deseo por realidad: falta elegir las opciones estratégicas",
              "Falta poner una fecha más lejana",
              "El escenario deseable sobra en el informe"
            ],
            "correcta": 0,
            "retro": "Primero se anticipa el futuro deseable; después se preparan las opciones para llegar."
          },
          {
            "consigna": "Eres analista de prospectiva de una cooperativa cafetera. La gerencia hizo un estudio brillante y nadie lo aplicó. Según el triángulo griego de Godet, ¿qué faltó?",
            "opciones": [
              "Apropiación",
              "Anticipación",
              "Más datos"
            ],
            "correcta": 0,
            "retro": "Anticipación + apropiación → acción. Sin que otros lo hagan suyo, no hay acción."
          },
          {
            "consigna": "Eres analista de prospectiva de una cooperativa cafetera. Un socio dice: «Para crecer hay que ser más grandes; fusionémonos ya». ¿Qué idea clave de Godet aplica?",
            "opciones": [
              "Desconfiar de las ideas recibidas",
              "Los problemas cambian con cada época",
              "La reactividad siempre es un error"
            ],
            "correcta": 0,
            "retro": "Es el mito del tamaño crítico: una idea recibida que hay que comprobar."
          }
        ]
      },
      {
        "id": "pro-pfu-h05-que-barrera",
        "tipo": "hacer",
        "formato": "componente",
        "archivo": "piezas/h05-que-barrera.jsx",
        "nombre": "¿Qué barrera es?",
        "concepto": "prospectiva/barreras-largo-plazo",
        "subtema": "largo-plazo",
        "orden": 13,
        "bases": [
          "prospectiva/largo-plazo",
          "prospectiva/barreras-largo-plazo"
        ],
        "casoDelDia": true,
        "sala": true,
        "dificultad": "facil",
        "fp": 10,
        "items": {
          "b1": "«sin utilidades este año nos sacan» → cortoplacismo",
          "b2": "«la gerencia cambiaba de rumbo» → liderazgo inadecuado",
          "b3": "«nadie sabe hacer escenarios, no hay plata» → estructura, habilidades y recursos",
          "b4": "«el precio de bolsa cambia cada semana» → condiciones externas del mercado",
          "b5": "«mi bono es por la cosecha de este año» → cortoplacismo (incentivos)"
        },
        "preguntas": [
          {
            "consigna": "Eres analista de prospectiva de una cooperativa cafetera. Un socio dice: «Si este año no repartimos utilidades, nos sacan; lo de 2035, después». ¿Qué barrera de Barnett es?",
            "opciones": [
              "Cortoplacismo",
              "Liderazgo inadecuado",
              "Condiciones externas del mercado",
              "Estructura, habilidades y recursos"
            ],
            "correcta": 0,
            "retro": "La presión por el resultado de hoy es cortoplacismo, la barrera más citada (25 %)."
          },
          {
            "consigna": "Eres analista de prospectiva de una cooperativa cafetera. El contador dice: «No tenemos quien sepa hacer escenarios ni plata para contratarlo». ¿Qué barrera de Barnett es?",
            "opciones": [
              "Estructura, habilidades y recursos",
              "Cortoplacismo",
              "Liderazgo inadecuado",
              "Condiciones externas del mercado"
            ],
            "correcta": 0,
            "retro": "Faltan capacidades y dinero adentro: estructura, habilidades y recursos."
          },
          {
            "consigna": "Eres analista de prospectiva de una cooperativa cafetera. Según Barnett, ¿cuál es la barrera al pensamiento de largo plazo que más citan los directivos?",
            "opciones": [
              "El cortoplacismo",
              "El liderazgo inadecuado",
              "La falta de recursos"
            ],
            "correcta": 0,
            "retro": "El cortoplacismo: 25 % de las respuestas, por delante de las demás."
          }
        ]
      },
      {
        "id": "pro-pfu-h06-corto-o-largo",
        "tipo": "hacer",
        "formato": "componente",
        "archivo": "piezas/h06-corto-o-largo.jsx",
        "nombre": "¿Corto o largo plazo?",
        "concepto": "prospectiva/largo-plazo",
        "subtema": "largo-plazo",
        "orden": 14,
        "bases": [
          "prospectiva/largo-plazo"
        ],
        "casoDelDia": true,
        "sala": true,
        "dificultad": "medio",
        "fp": 25,
        "items": {
          "p1": "el horizonte cambia por sector: el café pide un plan más largo",
          "p2": "repartir una parte de la utilidad y guardar otra (E-PF7)",
          "p3": "renovar un tercio de los cafetales cada año (ni exprimir hoy ni renovar todo)"
        },
        "preguntas": [
          {
            "consigna": "Eres analista de prospectiva de una cooperativa cafetera. Hubo una utilidad grande este año. ¿Qué decisión muestra pensamiento de largo plazo sin renunciar al hoy?",
            "opciones": [
              "Repartir una parte y guardar otra para renovar cafetales",
              "Repartir toda la utilidad este año",
              "No repartir nada y meter todo en un proyecto a 2035"
            ],
            "correcta": 0,
            "retro": "Largo plazo es diferir parte del éxito de hoy, no renunciar a él (Senge)."
          },
          {
            "consigna": "Eres analista de prospectiva de una cooperativa cafetera. Una tienda de ropa planea a un año. Según Barnett, ¿la cooperativa debe usar el mismo horizonte?",
            "opciones": [
              "No: el horizonte cambia por sector y el café es de ciclo largo",
              "Sí: el horizonte es igual en todo sector",
              "No necesita horizonte: el café siempre se vende"
            ],
            "correcta": 0,
            "retro": "El horizonte depende del sector: un cafeto nuevo tarda años en producir."
          },
          {
            "consigna": "Eres analista de prospectiva de una cooperativa cafetera. Un socio dice: «Pensar a largo plazo es renunciar a la utilidad de este año». ¿Qué responde Senge, citado por Barnett?",
            "opciones": [
              "Corto y largo plazo son dos partes de la misma unidad",
              "Tiene razón: hay que escoger uno de los dos",
              "El corto plazo no importa"
            ],
            "correcta": 0,
            "retro": "Senge: corto y largo plazo no se oponen; son componentes de lo mismo."
          }
        ]
      },
      {
        "id": "pro-pfu-h07-variables",
        "tipo": "hacer",
        "formato": "componente",
        "archivo": "piezas/h07-variables.jsx",
        "nombre": "Endógena, exógena o de estado",
        "concepto": "prospectiva/pensamiento-sistemico",
        "subtema": "pensamiento-sistemico",
        "orden": 16,
        "bases": [
          "prospectiva/pensamiento-sistemico"
        ],
        "casoDelDia": true,
        "sala": true,
        "dificultad": "medio",
        "fp": 25,
        "items": {
          "v1": "lluvia del año → exógena (E-PF8)",
          "v2": "precio que la cooperativa paga a sus socios → endógena",
          "v3": "café en bodega hoy → de estado",
          "v4": "precio de bolsa en Nueva York → exógena",
          "v5": "horas de capacitación que decide dar → endógena",
          "v6": "hectáreas sembradas con cafetales jóvenes → de estado"
        },
        "preguntas": [
          {
            "consigna": "Eres analista de prospectiva de una cooperativa cafetera y la modelas como un sistema. ¿Qué tipo de variable es la lluvia del año en la región?",
            "opciones": [
              "Exógena",
              "Endógena",
              "De estado"
            ],
            "correcta": 0,
            "retro": "Afecta a la cooperativa desde afuera y ella no la controla: exógena."
          },
          {
            "consigna": "Eres analista de prospectiva de una cooperativa cafetera y la modelas como un sistema. ¿Qué tipo de variable es el precio que la cooperativa paga a sus socios?",
            "opciones": [
              "Endógena",
              "Exógena",
              "De estado"
            ],
            "correcta": 0,
            "retro": "Lo determina la propia cooperativa: endógena."
          },
          {
            "consigna": "Eres analista de prospectiva de una cooperativa cafetera y la modelas como un sistema. ¿Qué tipo de variable son los kilos de café guardados hoy en la bodega?",
            "opciones": [
              "De estado",
              "Endógena",
              "Exógena"
            ],
            "correcta": 0,
            "retro": "Describe lo acumulado en un momento: variable de estado."
          }
        ]
      },
      {
        "id": "pro-pfu-h08-r-o-b",
        "tipo": "hacer",
        "formato": "componente",
        "archivo": "piezas/h08-r-o-b.jsx",
        "nombre": "¿R o B?",
        "concepto": "prospectiva/diagrama-causal",
        "subtema": "pensamiento-sistemico",
        "orden": 18,
        "bases": [
          "prospectiva/pensamiento-sistemico",
          "prospectiva/diagrama-causal"
        ],
        "casoDelDia": true,
        "sala": true,
        "dificultad": "dificil",
        "fp": 50,
        "items": {
          "c1": "calidad → precio → inversión (+, +, +) → R",
          "c2": "café en bodega → ventas con descuento (+, −) → B",
          "c3": "roya → fumigación (+, −) → B",
          "c4": "deuda → renovación → productividad (−, +, −) → R (E-PF9)",
          "c5": "ingreso → cafetales enfermos: signo − y el ciclo queda R"
        },
        "preguntas": [
          {
            "consigna": "Eres analista de prospectiva de una cooperativa cafetera. Un ciclo causal tiene tres flechas con polaridades −, + y −. ¿Qué tipo de ciclo es?",
            "opciones": [
              "De refuerzo (R)",
              "De balance (B)"
            ],
            "correcta": 0,
            "retro": "− · + · − = +: dos «−» se cancelan y el ciclo refuerza."
          },
          {
            "consigna": "Eres analista de prospectiva de una cooperativa cafetera. Más café en bodega trae más ventas con descuento (+), y más ventas bajan el café en bodega (−). ¿Qué ciclo es?",
            "opciones": [
              "De balance (B)",
              "De refuerzo (R)"
            ],
            "correcta": 0,
            "retro": "+ · − = −: el ciclo se frena solo. Balance."
          },
          {
            "consigna": "Eres analista de prospectiva de una cooperativa cafetera. En un diagrama causal, más fumigación trae menos roya. ¿Qué polaridad lleva esa flecha?",
            "opciones": [
              "− (sentido contrario)",
              "+ (mismo sentido)"
            ],
            "correcta": 0,
            "retro": "Una sube y la otra baja: van en sentido contrario, polaridad «−»."
          }
        ]
      },
      {
        "id": "pro-pfu-h09-sintoma-o-fundamental",
        "tipo": "hacer",
        "formato": "componente",
        "archivo": "piezas/h09-sintoma-o-fundamental.jsx",
        "nombre": "Síntoma o fundamental",
        "concepto": "prospectiva/arquetipos",
        "subtema": "pensamiento-sistemico",
        "orden": 20,
        "bases": [
          "prospectiva/diagrama-causal",
          "prospectiva/arquetipos"
        ],
        "casoDelDia": true,
        "sala": true,
        "dificultad": "dificil",
        "fp": 50,
        "items": {
          "s1": "crédito para cubrir la pérdida → sintomática (E-PF10)",
          "s2": "renovar cafetales viejos → fundamental",
          "s3": "bajar el precio a los socios → sintomática",
          "s4": "capacitar en roya → fundamental",
          "s5": "predicción: solo crédito → la productividad baja cosecha tras cosecha"
        },
        "preguntas": [
          {
            "consigna": "Eres analista de prospectiva de una cooperativa cafetera que pierde plata cada cosecha. La junta propone pedir un crédito para cubrir la pérdida. ¿Qué tipo de solución es?",
            "opciones": [
              "Sintomática: alivia hoy, no toca la causa",
              "Fundamental: ataca la causa"
            ],
            "correcta": 0,
            "retro": "Tapa la pérdida del año; la causa sigue ahí. Es la solución sintomática."
          },
          {
            "consigna": "Eres analista de prospectiva de una cooperativa cafetera. Cada cosecha se presta para tapar pérdidas y nunca se renuevan cafetales. ¿Qué pasa con la productividad?",
            "opciones": [
              "Baja cosecha tras cosecha",
              "Se mantiene igual",
              "Sube poco a poco"
            ],
            "correcta": 0,
            "retro": "Desplazamiento de la carga: el síntoma se alivia y la solución fundamental se debilita."
          },
          {
            "consigna": "Eres analista de prospectiva de una cooperativa cafetera con baja productividad. ¿Cuál de estas es una solución fundamental?",
            "opciones": [
              "Renovar los cafetales viejos",
              "Pedir un crédito cada cosecha",
              "Bajar el precio a los socios"
            ],
            "correcta": 0,
            "retro": "Renovar ataca la causa: los cafetales viejos producen poco."
          }
        ]
      },
      {
        "id": "pro-pfu-h10-repaso",
        "tipo": "hacer",
        "formato": "componente",
        "archivo": "piezas/h10-repaso.jsx",
        "nombre": "Repaso: la asamblea",
        "concepto": "prospectiva/prospectiva",
        "subtema": "prospectiva-y-futuro",
        "orden": 21,
        "bases": [
          "prospectiva/prospectiva",
          "prospectiva/actitudes-futuro",
          "prospectiva/prospectiva-estrategia",
          "prospectiva/barreras-largo-plazo",
          "prospectiva/pensamiento-sistemico",
          "prospectiva/diagrama-causal"
        ],
        "casoDelDia": false,
        "sala": false,
        "dificultad": "medio",
        "fp": 25,
        "items": {
          "r1": "PF1: el precio que dé el modelo para 2035 → pronóstico",
          "r2": "PF3: tanques antes de la sequía → asegurador, preactivo",
          "r3": "PF5: los socios hacen suyo el estudio → apropiación",
          "r4": "PF8: nadie sabe hacia dónde vamos → liderazgo inadecuado",
          "r5": "PF9: tasa de cambio del dólar → exógena",
          "r6": "PF10: ciclo +, −, − → R"
        }
      }
    ]
  },
  "prospectiva/estrategia": {
    "materia": "prospectiva",
    "tema": "estrategia",
    "estado": "preparacion",
    "subtemas": [
      {
        "id": "cinco-p",
        "nombre": "Las cinco P de la estrategia (Mintzberg)"
      },
      {
        "id": "prospectiva-estrategica",
        "nombre": "Prospectiva y estrategia (Godet)"
      }
    ],
    "piezas": [
      {
        "id": "pro-est-h01-plan-o-pauta",
        "tipo": "hacer",
        "formato": "componente",
        "archivo": "piezas/h01-plan-o-pauta.jsx",
        "nombre": "¿Plan o pauta?",
        "concepto": "prospectiva/estrategia-pauta",
        "subtema": "cinco-p",
        "orden": 3,
        "bases": [
          "prospectiva/estrategia-plan",
          "prospectiva/estrategia-pauta"
        ],
        "casoDelDia": true,
        "sala": true,
        "dificultad": "facil",
        "fp": 10,
        "items": {
          "a1": "trilladora con presupuesto y fecha → plan",
          "a2": "anunciar trilladora para que Cafexport pague mejor → pauta (E-ES2)",
          "a3": "ampliar la bodega para disuadir a la compradora → pauta (la planta de Mintzberg)",
          "a4": "40 fincas orgánicas por trimestres → plan",
          "a5": "correr la voz de Japón para retener al comprador → pauta",
          "a6": "empaque nuevo con fecha para supermercados → plan"
        },
        "preguntas": [
          {
            "consigna": "Eres analista de una cooperativa cafetera. La gerente aprueba comprar una trilladora en 2027, con presupuesto y fecha de obra. Según Mintzberg, ¿qué estrategia es?",
            "opciones": [
              "Un plan: acción pensada para cumplirse",
              "Una pauta: maniobra ante un rival"
            ],
            "correcta": 0,
            "retro": "Es un curso de acción decidido antes y con propósito: un plan."
          },
          {
            "consigna": "Eres analista de una cooperativa cafetera. La gerente le dice a la trilladora rival que tendrá trilladora propia, solo para que le pague mejor. ¿Qué estrategia es?",
            "opciones": [
              "Una pauta de acción: la amenaza es la estrategia",
              "Un plan para tener trilladora"
            ],
            "correcta": 0,
            "retro": "El fin no es la trilladora: es mover al rival. Eso es una pauta (maniobra)."
          },
          {
            "consigna": "Eres analista de una cooperativa cafetera. Amplía su bodega al doble para que una compradora nueva no llegue a la zona. ¿Cuál es la intención real?",
            "opciones": [
              "Disuadir a la compradora nueva",
              "Guardar más café",
              "Bajar los costos de la bodega"
            ],
            "correcta": 0,
            "retro": "Como la planta de Mintzberg: ampliar es la maniobra; disuadir es la intención."
          }
        ]
      },
      {
        "id": "pro-est-h02-deliberada-o-emergente",
        "tipo": "hacer",
        "formato": "componente",
        "archivo": "piezas/h02-deliberada-o-emergente.jsx",
        "nombre": "¿Deliberada o emergente?",
        "concepto": "prospectiva/deliberada-emergente",
        "subtema": "cinco-p",
        "orden": 6,
        "bases": [
          "prospectiva/estrategia-patron",
          "prospectiva/deliberada-emergente"
        ],
        "casoDelDia": true,
        "sala": true,
        "dificultad": "medio",
        "fp": 25,
        "items": {
          "d1": "tienda abierta en la fecha del plan → deliberada",
          "d2": "tostado en la feria que se volvió línea fija → emergente",
          "d3": "exportar a Alemania y nunca se hizo → no realizada",
          "d4": "regla nunca escrita, decidida desde el inicio → deliberada (E-ES1)",
          "d5": "secado bajo techo tras la sequía, hoy sello de calidad → emergente (E-ES3)",
          "d6": "marca en supermercados anunciada y nunca intentada → no realizada"
        },
        "preguntas": [
          {
            "consigna": "Eres analista de una cooperativa cafetera. Nadie lo planeó, pero vender café tostado en la feria se volvió, año tras año, una línea fija. Según Mintzberg, ¿qué estrategia es?",
            "opciones": [
              "Emergente",
              "Deliberada",
              "No realizada"
            ],
            "correcta": 0,
            "retro": "Un patrón realizado sin intención previa es una estrategia emergente."
          },
          {
            "consigna": "Eres analista de una cooperativa cafetera. La gerente decidió desde el inicio comprar solo café de altura y así ha sido siempre, aunque nunca lo escribió. ¿Qué estrategia es?",
            "opciones": [
              "Deliberada: hubo intención y se realizó",
              "Emergente, porque no estaba escrita",
              "No es estrategia"
            ],
            "correcta": 0,
            "retro": "Un plan no tiene que estar escrito: hubo intención previa y se cumplió."
          },
          {
            "consigna": "Eres analista de una cooperativa cafetera. Tras una sequía, secar bajo techo se volvió costumbre de todas las fincas y hoy es su sello de calidad. ¿Qué es cierto?",
            "opciones": [
              "Es emergente, y emergente no quiere decir mala",
              "Es mala porque fue improvisada",
              "Es deliberada porque funcionó"
            ],
            "correcta": 0,
            "retro": "Emergente es un patrón sin intención previa; puede ser aprendizaje valioso."
          }
        ]
      },
      {
        "id": "pro-est-h03-ocho-tipos",
        "tipo": "hacer",
        "formato": "componente",
        "archivo": "piezas/h03-ocho-tipos.jsx",
        "nombre": "Los ocho tipos",
        "concepto": "prospectiva/deliberada-emergente",
        "subtema": "cinco-p",
        "orden": 7,
        "bases": [
          "prospectiva/deliberada-emergente"
        ],
        "casoDelDia": true,
        "sala": true,
        "dificultad": "dificil",
        "fp": 50,
        "items": {
          "s1": "metas exactas por finca y revisión mensual → planeada",
          "s2": "el fundador y su idea, que cambia al ver oportunidades → empresarial",
          "s3": "todos creen en el comercio justo → ideológica",
          "s4": "límite «solo café especial», libertad adentro → sombrilla",
          "s5": "la gerencia decide quién entra al comité y cómo vota → de proceso",
          "s6": "una finca le vende a un cliente propio sin avisar → desarticulada",
          "s7": "los socios coinciden poco a poco sin orden → de consenso",
          "s8": "una norma obliga a registrar el origen → impuesta"
        },
        "preguntas": [
          {
            "consigna": "Eres analista de una cooperativa cafetera. La gerencia fija un límite, «solo café especial», y dentro de él cada finca escoge qué sembrar. ¿Qué tipo de estrategia es, según Mintzberg?",
            "opciones": [
              "Sombrilla",
              "Planeada",
              "Impuesta"
            ],
            "correcta": 0,
            "retro": "Sombrilla: el líder pone los límites y otros deciden dentro de ellos."
          },
          {
            "consigna": "Eres analista de una cooperativa cafetera. Una norma nueva obliga a registrar el origen de cada lote y la cooperativa no tiene opción. ¿Qué tipo de estrategia es?",
            "opciones": [
              "Impuesta",
              "De consenso",
              "Empresarial"
            ],
            "correcta": 0,
            "retro": "Impuesta: el entorno dicta el patrón, no una intención de la cooperativa."
          },
          {
            "consigna": "Eres analista de una cooperativa cafetera. Sin que nadie lo ordenara, los socios fueron coincidiendo en vender en ferias. ¿Qué tipo de estrategia es?",
            "opciones": [
              "De consenso",
              "Planeada",
              "Ideológica"
            ],
            "correcta": 0,
            "retro": "De consenso: convergen poco a poco, sin una intención central previa."
          }
        ]
      },
      {
        "id": "pro-est-h04-posicion-o-perspectiva",
        "tipo": "hacer",
        "formato": "componente",
        "archivo": "piezas/h04-posicion-o-perspectiva.jsx",
        "nombre": "¿Posición o perspectiva?",
        "concepto": "prospectiva/estrategia-perspectiva",
        "subtema": "cinco-p",
        "orden": 10,
        "bases": [
          "prospectiva/estrategia-posicion",
          "prospectiva/estrategia-perspectiva"
        ],
        "casoDelDia": true,
        "sala": true,
        "dificultad": "medio",
        "fp": 25,
        "items": {
          "p1": "Egg McMuffin (real) → posición",
          "p2": "cena con candelabros en McDonald's (real) → perspectiva",
          "p3": "vender a Europa el mismo café → posición",
          "p4": "alianza con dos cooperativas vecinas → posición colectiva",
          "p5": "café en cápsulas con la misma cultura → posición (E-ES4)",
          "p6": "medir el éxito por taza, no por kilos → perspectiva",
          "p7": "verse como comunidad que cuida la montaña → perspectiva"
        },
        "preguntas": [
          {
            "consigna": "Eres analista de una cooperativa cafetera. McDonald's sumó el desayuno Egg McMuffin con su mismo estilo rápido y estandarizado. Según Mintzberg, ¿qué cambió?",
            "opciones": [
              "Su posición, no su perspectiva",
              "Su perspectiva",
              "Las dos"
            ],
            "correcta": 0,
            "retro": "Entró a otro nicho (el desayuno) con la misma manera de ver el negocio."
          },
          {
            "consigna": "Eres analista de una cooperativa cafetera. Lanza café en cápsulas para supermercados, y los socios siguen trabajando igual que siempre. ¿Qué cambia?",
            "opciones": [
              "La posición",
              "La perspectiva",
              "Nada"
            ],
            "correcta": 0,
            "retro": "Producto nuevo en la misma cultura: cambia su lugar en el mercado, no su perspectiva."
          },
          {
            "consigna": "Eres analista de una cooperativa cafetera. Se une con dos cooperativas vecinas, que compiten por el mismo café, para negociar juntas. ¿Qué estrategia es?",
            "opciones": [
              "Posición colectiva",
              "Perspectiva",
              "Pauta de acción"
            ],
            "correcta": 0,
            "retro": "Cooperar con posibles competidores para ubicarse ante el mercado: posición colectiva."
          }
        ]
      },
      {
        "id": "pro-est-h05-que-p-es",
        "tipo": "hacer",
        "formato": "componente",
        "archivo": "piezas/h05-que-p-es.jsx",
        "nombre": "¿Qué P es?",
        "concepto": "prospectiva/cinco-p",
        "subtema": "cinco-p",
        "orden": 12,
        "bases": [
          "prospectiva/estrategia-plan",
          "prospectiva/estrategia-pauta",
          "prospectiva/estrategia-patron",
          "prospectiva/estrategia-posicion",
          "prospectiva/estrategia-perspectiva",
          "prospectiva/cinco-p"
        ],
        "casoDelDia": true,
        "sala": true,
        "dificultad": "medio",
        "fp": 25,
        "items": {
          "q1": "tienda aprobada por escrito para 2027 → plan",
          "q2": "trilladora anunciada para frenar a Cafexport → pauta",
          "q3": "Ford modelo T en negro (real) → patrón",
          "q4": "«el café especial de la montaña» ante exportadores → posición",
          "q5": "calidad antes que volumen, creencia compartida → perspectiva",
          "q6": "Picasso en azul (real) → patrón",
          "q7": "dos secadoras decididas antes de la cosecha → plan",
          "q8": "ampliar la planta para disuadir (real) → pauta",
          "q9": "descafeinado para hospitales, nicho libre → posición",
          "q10": "la manera HP (real) → perspectiva",
          "c1": "la tienda del pueblo es plan, patrón y posición a la vez → se complementan (E-ES5)"
        },
        "preguntas": [
          {
            "consigna": "Eres analista de una cooperativa cafetera. Recuerdas que Ford vendió durante años su modelo T solo en negro. Según Mintzberg, ¿qué P de la estrategia ilustra?",
            "opciones": [
              "Patrón",
              "Plan",
              "Pauta de acción"
            ],
            "correcta": 0,
            "retro": "Patrón: una consistencia en el comportamiento, intencional o no."
          },
          {
            "consigna": "Eres analista de una cooperativa cafetera. Todos los socios creen que la calidad va antes que el volumen, y así deciden todo. ¿Qué P es?",
            "opciones": [
              "Perspectiva",
              "Posición",
              "Plan"
            ],
            "correcta": 0,
            "retro": "Perspectiva: la manera compartida de ver el mundo, como una personalidad."
          },
          {
            "consigna": "Eres analista de una cooperativa cafetera. Su tienda del pueblo se planeó, abre cada fin de semana y le da un lugar entre turistas. ¿Qué P la describen?",
            "opciones": [
              "Varias a la vez: se complementan",
              "Solo plan",
              "Solo posición"
            ],
            "correcta": 0,
            "retro": "Plan, patrón y posición a la vez: las cinco P no se excluyen."
          }
        ]
      },
      {
        "id": "pro-est-h06-encuentra-error",
        "tipo": "hacer",
        "formato": "componente",
        "archivo": "piezas/h06-encuentra-error.jsx",
        "nombre": "Encuentra el error",
        "concepto": "prospectiva/cinco-p",
        "subtema": "cinco-p",
        "orden": 13,
        "bases": [
          "prospectiva/estrategia-patron",
          "prospectiva/deliberada-emergente",
          "prospectiva/cinco-p"
        ],
        "casoDelDia": true,
        "sala": true,
        "dificultad": "medio",
        "fp": 25,
        "items": {
          "e1": "«como no está escrito, no hay estrategia» → lo que se repite es un patrón (E-ES1)",
          "e2": "«por ser emergente es mala» → emergente puede ser aprendizaje (E-ES3)",
          "e3": "«hay que escoger plan o posición» → las cinco P se complementan (E-ES5)"
        },
        "preguntas": [
          {
            "consigna": "Eres analista de una cooperativa cafetera. Hace 15 años compra solo café de altura, pero nadie lo escribió. El pasante dice que no hay estrategia. ¿Qué falla?",
            "opciones": [
              "Lo que se repite también es estrategia: un patrón",
              "Tiene razón: sin documento no hay estrategia",
              "Falta un plan a 2030"
            ],
            "correcta": 0,
            "retro": "Mintzberg: un patrón es estrategia aunque nadie lo haya escrito."
          },
          {
            "consigna": "Eres analista de una cooperativa cafetera. Secar bajo techo nació sin plan tras una sequía y hoy los compradores pagan más. El pasante dice que es mala por emergente. ¿Qué falla?",
            "opciones": [
              "Emergente no quiere decir mala",
              "Tiene razón: hay que cambiarla",
              "En realidad es deliberada"
            ],
            "correcta": 0,
            "retro": "Lo emergente nace actuando y puede ser aprendizaje valioso."
          },
          {
            "consigna": "Eres analista de una cooperativa cafetera. Su tienda es un plan y también una posición. El pasante pide escoger cuál es «la de verdad». ¿Qué le respondes?",
            "opciones": [
              "No hay que escoger: se complementan",
              "La de verdad es el plan",
              "La de verdad es la posición"
            ],
            "correcta": 0,
            "retro": "Ninguna de las cinco P predomina: se complementan."
          }
        ]
      },
      {
        "id": "pro-est-h07-ordena-q0-q4",
        "tipo": "hacer",
        "formato": "componente",
        "archivo": "piezas/h07-ordena-q0-q4.jsx",
        "nombre": "Ordena Q0–Q4",
        "concepto": "prospectiva/cuestiones-q0-q4",
        "subtema": "prospectiva-estrategica",
        "orden": 15,
        "bases": [
          "prospectiva/prospectiva-estrategia",
          "prospectiva/cuestiones-q0-q4"
        ],
        "casoDelDia": true,
        "sala": true,
        "dificultad": "facil",
        "fp": 10,
        "items": {
          "q0": "peldaño 1: ¿quiénes somos? (Q0)",
          "q1": "peldaño 2: ¿qué puede ocurrir? (Q1)",
          "q2": "peldaño 3: ¿qué podríamos hacer? (Q2)",
          "q3": "peldaño 4: ¿qué vamos a hacer? (Q3)",
          "q4": "peldaño 5: ¿cómo? (Q4)",
          "r2": "hueco entre Q0 y Q2 → Q1",
          "r3": "agenda que empieza en Q3 → empezar por Q0 (E-ES6)",
          "r4": "Q2 antes de Q3: primero lo posible, luego se elige"
        },
        "preguntas": [
          {
            "consigna": "Eres analista de una cooperativa cafetera. La gerente quiere empezar el plan 2035 por «¿qué vamos a hacer?» (Q3). Según Godet, ¿con qué pregunta se empieza?",
            "opciones": [
              "Q0: ¿quiénes somos?",
              "Q2: ¿qué podríamos hacer?",
              "Q4: ¿cómo lo haremos?"
            ],
            "correcta": 0,
            "retro": "Godet: primero «conócete a ti mismo» (Q0), luego Q1 y Q2, y solo después Q3."
          },
          {
            "consigna": "Eres analista de una cooperativa cafetera. La agenda tiene Q0, un hueco, Q2, Q3 y Q4. ¿Qué pregunta falta en el hueco?",
            "opciones": [
              "¿Qué puede ocurrir? (Q1)",
              "¿Qué vamos a hacer? (Q3)",
              "¿Cómo lo haremos? (Q4)"
            ],
            "correcta": 0,
            "retro": "Falta Q1: la prospectiva mira qué puede ocurrir antes de pensar en acciones."
          },
          {
            "consigna": "Eres analista de una cooperativa cafetera. El comité pregunta por qué «¿qué podríamos hacer?» (Q2) va antes de «¿qué vamos a hacer?» (Q3). ¿Qué respondes?",
            "opciones": [
              "Para elegir, antes hay que ver las opciones",
              "Porque Q2 es más fácil",
              "Da igual el orden"
            ],
            "correcta": 0,
            "retro": "Q2 abre las opciones posibles; Q3 elige entre ellas."
          }
        ]
      },
      {
        "id": "pro-est-h08-que-estrategia",
        "tipo": "hacer",
        "formato": "componente",
        "archivo": "piezas/h08-que-estrategia.jsx",
        "nombre": "¿Arriesgada, robusta o flexible?",
        "concepto": "prospectiva/estrategia-incertidumbre",
        "subtema": "prospectiva-estrategica",
        "orden": 19,
        "bases": [
          "prospectiva/exploratoria-normativa",
          "prospectiva/estrategia-incertidumbre"
        ],
        "casoDelDia": true,
        "sala": true,
        "dificultad": "medio",
        "fp": 25,
        "items": {
          "i1": "incertidumbre baja, todo a un escenario → arriesgada",
          "i2": "acción que sirve en los tres escenarios probables → robusta",
          "i3": "incertidumbre alta, alquilar y contratos cortos → flexible",
          "i4": "incertidumbre alta, todo a Japón → recomendar flexible (E-ES8)",
          "i5": "deseable aprobado como estrategia → faltó la fase exploratoria (E-ES7)",
          "i6": "trilladora de 20 años → decisión estratégica (irreversibilidad, Lesourne)"
        },
        "preguntas": [
          {
            "consigna": "Eres analista de una cooperativa cafetera. Sus seis escenarios a 2035 son casi igual de probables. El pasante propone invertirlo todo en exportar a Japón. ¿Qué recomiendas?",
            "opciones": [
              "Una estrategia flexible, con pasos reversibles",
              "Apostar todo a Japón",
              "No hacer nada hasta saber más"
            ],
            "correcta": 0,
            "retro": "Con incertidumbre alta conviene lo flexible; y no hacer nada también es riesgo."
          },
          {
            "consigna": "Eres analista de una cooperativa cafetera. Tres escenarios suman casi todo lo probable, y la gerente mejora la calidad de la taza, que sirve en los tres. ¿Qué estrategia es?",
            "opciones": [
              "Robusta",
              "Arriesgada",
              "Flexible"
            ],
            "correcta": 0,
            "retro": "Rinde bien en varios escenarios probables sin apostar a uno: robusta."
          },
          {
            "consigna": "Eres analista de una cooperativa cafetera. La asamblea aprobó exportar café especial solo porque era el escenario más deseable. ¿Qué faltó?",
            "opciones": [
              "La fase exploratoria: ver qué puede ocurrir",
              "Más presupuesto",
              "La firma de la gerente"
            ],
            "correcta": 0,
            "retro": "Godet: no tomar los deseos por realidades. Primero explorar, luego elegir."
          }
        ]
      },
      {
        "id": "pro-est-h09-repaso",
        "tipo": "hacer",
        "formato": "componente",
        "archivo": "piezas/h09-repaso.jsx",
        "nombre": "Repaso: la junta directiva",
        "concepto": "prospectiva/cinco-p",
        "subtema": "prospectiva-estrategica",
        "orden": 21,
        "bases": [
          "prospectiva/prospectiva",
          "prospectiva/actitudes-futuro",
          "prospectiva/estrategia-pauta",
          "prospectiva/deliberada-emergente",
          "prospectiva/cuestiones-q0-q4",
          "prospectiva/estrategia-incertidumbre"
        ],
        "casoDelDia": false,
        "sala": false,
        "dificultad": "medio",
        "fp": 25,
        "items": {
          "r1": "ES2: trilladora para que Cafexport pague mejor → pauta",
          "r2": "PF1 (T1): precio exacto para 2035 → pronóstico",
          "r3": "ES4: la feria que nadie planeó → emergente",
          "r4": "PF3 (T1): buscar compradores cuando el precio ya cayó → bombero, reactivo",
          "r5": "ES8: la prospectiva responde Q1",
          "r6": "ES10: incertidumbre alta → flexible"
        }
      }
    ]
  },
  "prospectiva/modelo-voluntarista": {
    "materia": "prospectiva",
    "tema": "modelo-voluntarista",
    "estado": "preparacion",
    "subtemas": [
      {
        "id": "modelo",
        "nombre": "El modelo y sus pasos"
      },
      {
        "id": "herramientas",
        "nombre": "Herramientas por paso"
      },
      {
        "id": "escenario-apuesta",
        "nombre": "Escenario apuesta"
      }
    ],
    "piezas": [
      {
        "id": "pro-mv-h01-ordena-modelo",
        "tipo": "hacer",
        "formato": "componente",
        "archivo": "piezas/h01-ordena-modelo.jsx",
        "nombre": "Ordena el modelo",
        "concepto": "prospectiva/pasos-modelo",
        "subtema": "modelo",
        "orden": 3,
        "bases": [
          "prospectiva/modelo-voluntarista",
          "prospectiva/pasos-modelo"
        ],
        "casoDelDia": true,
        "sala": true,
        "dificultad": "facil",
        "fp": 10,
        "items": {
          "estado": "paso 1: estado del arte",
          "factores": "paso 2: factores de cambio",
          "variables": "paso 3: variables estratégicas",
          "actores": "paso 4: juego de actores",
          "escenarios": "paso 5: escenarios (E-MV2 si va antes de variables)",
          "vigia": "paso 6: plan vigía",
          "estrategias": "paso 7: estrategias",
          "r2": "hueco entre variables y escenarios → juego de actores",
          "r3": "saltar el estado del arte → no (E-MV3)"
        },
        "preguntas": [
          {
            "consigna": "Eres analista de una cooperativa cafetera que aplica el modelo prospectivo voluntarista. Ya tiene sus variables estratégicas. ¿Cuál es el paso siguiente?",
            "opciones": [
              "Juego de actores",
              "Escenarios",
              "Estado del arte"
            ],
            "correcta": 0,
            "retro": "Tras las variables se mira quién puede moverlas: el juego de actores."
          },
          {
            "consigna": "Eres analista de una cooperativa cafetera. La gerente quiere saltarse el estado del arte porque «ya conocemos el café». En el modelo voluntarista, ¿qué respondes?",
            "opciones": [
              "Va primero: sin él, los factores salen a ciegas",
              "Se puede saltar con experiencia",
              "Se hace al final, para confirmar"
            ],
            "correcta": 0,
            "retro": "El estado del arte es el primer paso y el insumo de los demás."
          },
          {
            "consigna": "Eres analista de una cooperativa cafetera que aplica el modelo voluntarista. ¿Con qué paso termina el modelo?",
            "opciones": [
              "Estrategias",
              "Escenarios",
              "Plan vigía"
            ],
            "correcta": 0,
            "retro": "Termina en estrategias: objetivos, metas y acciones hacia el escenario apuesta."
          }
        ]
      },
      {
        "id": "pro-mv-h02-que-sale",
        "tipo": "hacer",
        "formato": "componente",
        "archivo": "piezas/h02-que-sale.jsx",
        "nombre": "¿Qué sale de cada paso?",
        "concepto": "prospectiva/embudo-modelo",
        "subtema": "modelo",
        "orden": 5,
        "bases": [
          "prospectiva/pasos-modelo",
          "prospectiva/embudo-modelo"
        ],
        "casoDelDia": true,
        "sala": true,
        "dificultad": "medio",
        "fp": 25,
        "items": {
          "estado": "estado del arte → diagnóstico del sector",
          "factores": "factores de cambio → listado y familias de factores",
          "variables": "variables estratégicas → pocas variables y sus retos",
          "actores": "juego de actores → retos y poder de cada actor",
          "escenarios": "escenarios → escenarios y el escenario apuesta",
          "vigia": "plan vigía → probabilidad de los escenarios",
          "estrategias": "estrategias → objetivos, metas y acciones",
          "c1": "de 30 factores a 6 variables: los demás influyen menos, no se botan"
        },
        "preguntas": [
          {
            "consigna": "Eres analista de una cooperativa cafetera que aplica el modelo prospectivo voluntarista. ¿Qué entrega el paso «factores de cambio» al siguiente?",
            "opciones": [
              "El listado y las familias de factores",
              "La probabilidad de los escenarios",
              "Las acciones priorizadas"
            ],
            "correcta": 0,
            "retro": "Factores de cambio lista todo lo que podría cambiar y lo agrupa en familias."
          },
          {
            "consigna": "Eres analista de una cooperativa cafetera. El modelo partió de 30 factores de cambio y quedaron 6 variables estratégicas. ¿Qué pasó con los otros 24?",
            "opciones": [
              "Siguen en el listado; las 6 son las que más influyen",
              "Se borran porque no sirven",
              "Se agruparon en 6 familias, que son las variables"
            ],
            "correcta": 0,
            "retro": "El paso de variables filtra los factores que más influyen; el resto no se declara inútil."
          },
          {
            "consigna": "Eres analista de una cooperativa cafetera que aplica el modelo voluntarista. ¿Qué paso entrega la probabilidad de cada escenario?",
            "opciones": [
              "Plan vigía",
              "Juego de actores",
              "Estado del arte"
            ],
            "correcta": 0,
            "retro": "El plan vigía mide qué tan probable es cada escenario (con SMIC)."
          }
        ]
      },
      {
        "id": "pro-mv-h03-que-herramienta",
        "tipo": "hacer",
        "formato": "componente",
        "archivo": "piezas/h03-que-herramienta.jsx",
        "nombre": "¿Qué herramienta va aquí?",
        "concepto": "prospectiva/herramientas-modelo",
        "subtema": "herramientas",
        "orden": 8,
        "bases": [
          "prospectiva/pasos-modelo",
          "prospectiva/herramientas-modelo"
        ],
        "casoDelDia": true,
        "sala": true,
        "dificultad": "medio",
        "fp": 25,
        "items": {
          "dofa": "DOFA → factores de cambio",
          "matriz": "matriz del cambio → factores de cambio",
          "micmac": "MICMAC → variables estratégicas (E-MV4 si va a actores)",
          "mactor": "MACTOR → juego de actores",
          "schwartz": "ejes de Schwartz → escenarios",
          "arbol": "árbol de competencias → factores de cambio",
          "morfo": "análisis morfológico → escenarios",
          "smic": "SMIC → plan vigía",
          "pertinencia": "árbol de pertinencia → estrategias",
          "c1": "poder de la exportadora → MACTOR (E-MV4)",
          "c2": "probabilidad de los escenarios → SMIC"
        },
        "preguntas": [
          {
            "consigna": "Eres analista de una cooperativa cafetera que aplica el modelo voluntarista. La gerente quiere saber cuánto poder tiene la exportadora para mover el precio. ¿Qué herramienta usas?",
            "opciones": [
              "MACTOR",
              "MICMAC",
              "SMIC"
            ],
            "correcta": 0,
            "retro": "MACTOR mide el poder y las jugadas de los actores; MICMAC es para variables."
          },
          {
            "consigna": "Eres analista de una cooperativa cafetera. Tienes 30 factores de cambio y debes hallar cuáles influyen más sobre los demás. ¿Qué herramienta usas?",
            "opciones": [
              "MICMAC",
              "MACTOR",
              "Ejes de Peter Schwartz"
            ],
            "correcta": 0,
            "retro": "MICMAC, el análisis estructural, halla las variables estratégicas."
          },
          {
            "consigna": "Eres analista de una cooperativa cafetera. Ya hay cuatro escenarios y la gerente quiere saber cuál tiene más opción de ocurrir. ¿Qué herramienta usas?",
            "opciones": [
              "SMIC",
              "Ejes de Peter Schwartz",
              "DOFA"
            ],
            "correcta": 0,
            "retro": "El plan vigía usa SMIC para la probabilidad de los escenarios."
          }
        ]
      },
      {
        "id": "pro-mv-h04-encuentra-error",
        "tipo": "hacer",
        "formato": "componente",
        "archivo": "piezas/h04-encuentra-error.jsx",
        "nombre": "Encuentra el error",
        "concepto": "prospectiva/herramientas-modelo",
        "subtema": "herramientas",
        "orden": 9,
        "bases": [
          "prospectiva/modelo-voluntarista",
          "prospectiva/pasos-modelo",
          "prospectiva/herramientas-modelo"
        ],
        "casoDelDia": true,
        "sala": true,
        "dificultad": "medio",
        "fp": 25,
        "items": {
          "e1": "escenarios antes de variables → pasarlos después de variables y actores (E-MV2)",
          "e2": "MICMAC para el poder de los actores → MACTOR (E-MV4)",
          "e3": "«el modelo nos dirá qué va a pasar» → no adivina: se elige y se construye (E-MV1)"
        },
        "preguntas": [
          {
            "consigna": "Eres analista de una cooperativa cafetera. El pasante escribió: «Para medir el poder de cada actor usaremos MICMAC». ¿Cómo lo corriges?",
            "opciones": [
              "Usar MACTOR, que mide el poder de los actores",
              "Usar SMIC, que mide probabilidades",
              "Saltar el juego de actores"
            ],
            "correcta": 0,
            "retro": "MICMAC es para hallar variables; el poder de los actores se mide con MACTOR."
          },
          {
            "consigna": "Eres analista de una cooperativa cafetera. El plan de trabajo pone los escenarios en la semana 3 y las variables estratégicas en la semana 4. ¿Qué está mal?",
            "opciones": [
              "Los escenarios van después de variables y actores",
              "Las variables sobran",
              "Nada: el orden da igual"
            ],
            "correcta": 0,
            "retro": "Los escenarios se arman con las variables estratégicas y los actores ya vistos."
          },
          {
            "consigna": "Eres analista de una cooperativa cafetera. Un mensaje dice: «el modelo voluntarista nos dirá qué va a pasar con el café en 2035». ¿Qué corriges?",
            "opciones": [
              "El modelo no adivina: ayuda a elegir un futuro y construirlo",
              "Falta la fecha exacta del pronóstico",
              "Hay que cambiar 2035 por 2030"
            ],
            "correcta": 0,
            "retro": "Es voluntarista: se elige un escenario apuesta y se construye; no se calcula."
          }
        ]
      },
      {
        "id": "pro-mv-h05-apuesta-o-probable",
        "tipo": "hacer",
        "formato": "componente",
        "archivo": "piezas/h05-apuesta-o-probable.jsx",
        "nombre": "¿Apuesta o probable?",
        "concepto": "prospectiva/escenario-apuesta",
        "subtema": "escenario-apuesta",
        "orden": 11,
        "bases": [
          "prospectiva/embudo-modelo",
          "prospectiva/escenario-apuesta"
        ],
        "casoDelDia": true,
        "sala": true,
        "dificultad": "medio",
        "fp": 25,
        "items": {
          "p1": "elegir la apuesta: deseable y factible (café con marca, 20 %), no el más probable (E-MV5)",
          "p2": "plan vigía: vigila la probabilidad de cada escenario; no cambia la apuesta",
          "p3": "las estrategias apuntan al escenario apuesta"
        },
        "preguntas": [
          {
            "consigna": "Eres analista de una cooperativa cafetera. Hay cuatro escenarios; el más probable (50 %) es seguir vendiendo café barato sin marca. ¿Ese debe ser el escenario apuesta?",
            "opciones": [
              "No: la apuesta es el futuro deseable y factible que se elige construir",
              "Sí: siempre se apuesta al más probable",
              "Sí, para no equivocarse"
            ],
            "correcta": 0,
            "retro": "El modelo es voluntarista: la apuesta se elige y se construye; no es la más probable."
          },
          {
            "consigna": "Eres analista de una cooperativa cafetera. Su escenario apuesta tiene hoy 20 % de probabilidad. ¿Para qué sirve el plan vigía?",
            "opciones": [
              "Para vigilar qué tan probable es cada escenario",
              "Para cambiar la apuesta por la más probable",
              "Para nada: la apuesta ya está elegida"
            ],
            "correcta": 0,
            "retro": "El plan vigía mide la probabilidad de los escenarios mientras se construye la apuesta."
          },
          {
            "consigna": "Eres analista de una cooperativa cafetera que eligió su escenario apuesta. ¿Hacia dónde apuntan sus estrategias?",
            "opciones": [
              "Hacia el escenario apuesta",
              "Hacia el escenario más probable",
              "Hacia todos los escenarios a la vez"
            ],
            "correcta": 0,
            "retro": "Objetivos, metas y acciones buscan construir el escenario apuesta."
          }
        ]
      },
      {
        "id": "pro-mv-h06-repaso",
        "tipo": "hacer",
        "formato": "componente",
        "archivo": "piezas/h06-repaso.jsx",
        "nombre": "Repaso mezclado T1–T3",
        "concepto": "prospectiva/pasos-modelo",
        "subtema": "modelo",
        "orden": 12,
        "bases": [
          "prospectiva/actitudes-futuro",
          "prospectiva/cinco-p",
          "prospectiva/pasos-modelo",
          "prospectiva/herramientas-modelo",
          "prospectiva/escenario-apuesta"
        ],
        "casoDelDia": true,
        "sala": true,
        "dificultad": "medio",
        "fp": 25,
        "items": {
          "r1": "T3: dónde se elige el futuro → escenarios (escenario apuesta)",
          "r2": "T1: elegir el futuro y trabajar para que pase → conspirador (proactivo)",
          "r3": "T2: un lote especial cada cosecha → patrón",
          "r4": "T3: MICMAC → variables estratégicas",
          "r5": "T1: precio exacto de la libra en 2035 → pronóstico (E-MV1)",
          "r6": "T3: avisar si la apuesta se vuelve más probable → plan vigía"
        },
        "preguntas": [
          {
            "consigna": "Eres analista de una cooperativa cafetera. Un socio pregunta en qué paso del modelo voluntarista se elige el café que quieren tener en 2035. ¿Qué paso es?",
            "opciones": [
              "Escenarios",
              "Factores de cambio",
              "Estado del arte"
            ],
            "correcta": 0,
            "retro": "En el paso de escenarios se elige el escenario apuesta."
          },
          {
            "consigna": "Eres analista de una cooperativa cafetera. Una socia dice: «Elegimos el café con marca propia y ya trabajamos para que pase». ¿Qué figura de Godet es?",
            "opciones": [
              "El conspirador",
              "El bombero",
              "El avestruz"
            ],
            "correcta": 0,
            "retro": "Proactivo: provoca el cambio que desea, como pide el modelo voluntarista."
          },
          {
            "consigna": "Eres analista de una cooperativa cafetera. Un socio pide que el modelo diga el precio exacto de la libra en 2035. ¿Eso es prospectiva o pronóstico?",
            "opciones": [
              "Pronóstico",
              "Prospectiva"
            ],
            "correcta": 0,
            "retro": "Una cifra única es pronóstico; el modelo voluntarista no adivina, construye."
          }
        ]
      }
    ]
  },
  "prospectiva/estado-del-arte": {
    "materia": "prospectiva",
    "tema": "estado-del-arte",
    "estado": "preparacion",
    "subtemas": [
      {
        "id": "estado-del-arte",
        "nombre": "El estado del arte"
      },
      {
        "id": "tendencias",
        "nombre": "Tendencias y megatendencias"
      },
      {
        "id": "imponderables",
        "nombre": "Acontecimientos inesperados"
      }
    ],
    "piezas": [
      {
        "id": "pro-ea-h01-que-analisis",
        "tipo": "hacer",
        "formato": "componente",
        "archivo": "piezas/h01-que-analisis.jsx",
        "nombre": "¿A qué análisis va?",
        "concepto": "prospectiva/analisis-estado-del-arte",
        "subtema": "estado-del-arte",
        "orden": 3,
        "bases": [
          "prospectiva/estado-del-arte",
          "prospectiva/analisis-estado-del-arte"
        ],
        "casoDelDia": true,
        "sala": true,
        "dificultad": "facil",
        "fp": 10,
        "items": {
          "d1": "café especial y microlote → conceptual",
          "d2": "normas del país para exportar → contextual",
          "d3": "cooperativa vecina con marca propia → competitividad",
          "d4": "90 % de América Latina en ciudades → tendencias",
          "d5": "artículos sobre la roya por año → cienciométrico",
          "d6": "clase media mundial → tendencias",
          "d7": "impuestos y créditos para el campo → contextual",
          "d8": "planta, marca y precios de la tostadora rival → competitividad (E-EA2)"
        },
        "preguntas": [
          {
            "consigna": "Eres analista de una cooperativa cafetera que arma su estado del arte. Tienes este dato: la tostadora rival tiene planta propia, marca y precios bajos. ¿A qué análisis va?",
            "opciones": [
              "Competitividad",
              "Contextual",
              "Conceptual"
            ],
            "correcta": 0,
            "retro": "Son capacidades de un rival: análisis de competitividad."
          },
          {
            "consigna": "Eres analista de una cooperativa cafetera que arma su estado del arte. Tienes este dato: las nuevas normas del país para exportar café. ¿A qué análisis va?",
            "opciones": [
              "Contextual",
              "Competitividad",
              "Cienciométrico"
            ],
            "correcta": 0,
            "retro": "Las normas del país son el entorno: análisis contextual."
          },
          {
            "consigna": "Eres analista de una cooperativa cafetera que arma su estado del arte. Tienes este dato: cuántos artículos científicos sobre la roya salen cada año. ¿A qué análisis va?",
            "opciones": [
              "Cienciométrico",
              "Conceptual",
              "Tendencias y megatendencias"
            ],
            "correcta": 0,
            "retro": "Medir cuánto se investiga es el análisis cienciométrico."
          }
        ]
      },
      {
        "id": "pro-ea-h02-proyectivo-prospectivo",
        "tipo": "hacer",
        "formato": "componente",
        "archivo": "piezas/h02-proyectivo-prospectivo.jsx",
        "nombre": "¿Proyectivo o prospectivo?",
        "concepto": "prospectiva/proyectivo-prospectivo",
        "subtema": "tendencias",
        "orden": 5,
        "bases": [
          "prospectiva/prospectiva",
          "prospectiva/proyectivo-prospectivo"
        ],
        "casoDelDia": true,
        "sala": true,
        "dificultad": "medio",
        "fp": 25,
        "items": {
          "p1": "10 % más cada año → el doble en 2035 → proyectivo",
          "p2": "tres futuros (roya, marca, sequía) → prospectivo",
          "p3": "Internet crecerá poco a poco como en los noventa → proyectivo (Bitar)",
          "p4": "¿y si un comprador de Asia cambia el mercado? → prospectivo",
          "p5": "el precio seguirá como los últimos dos años → proyectivo (tendencia corta)",
          "p6": "rupturas que hoy no se ven → prospectivo"
        },
        "preguntas": [
          {
            "consigna": "Eres analista de una cooperativa cafetera. Un informe dice: «Si vendimos 10 % más cada año, en 2035 venderemos el doble». ¿Ese informe es proyectivo o prospectivo?",
            "opciones": [
              "Proyectivo",
              "Prospectivo"
            ],
            "correcta": 0,
            "retro": "Alarga en línea recta el crecimiento del pasado: es proyectivo."
          },
          {
            "consigna": "Eres analista de una cooperativa cafetera. Un informe propone explorar tres futuros: con roya, con marca propia y con sequía. ¿Es proyectivo o prospectivo?",
            "opciones": [
              "Prospectivo",
              "Proyectivo"
            ],
            "correcta": 0,
            "retro": "Explora varios futuros posibles, no una sola línea: es prospectivo."
          },
          {
            "consigna": "Eres analista de una cooperativa cafetera. Un informe dice: «El precio del café seguirá como en los últimos dos años». ¿Qué error comete según Bitar?",
            "opciones": [
              "Prolonga una tendencia corta",
              "Explora demasiados futuros",
              "Ignora a los rivales"
            ],
            "correcta": 0,
            "retro": "Se adapta a una tendencia corta y la alarga: es proyectivo."
          }
        ]
      },
      {
        "id": "pro-ea-h03-tendencia-o-no",
        "tipo": "hacer",
        "formato": "componente",
        "archivo": "piezas/h03-tendencia-o-no.jsx",
        "nombre": "Tendencia, megatendencia o imponderable",
        "concepto": "prospectiva/tendencias-megatendencias",
        "subtema": "tendencias",
        "orden": 7,
        "bases": [
          "prospectiva/proyectivo-prospectivo",
          "prospectiva/tendencias-megatendencias"
        ],
        "casoDelDia": true,
        "sala": true,
        "dificultad": "medio",
        "fp": 25,
        "items": {
          "t1": "más gente en ciudades en todo el mundo → megatendencia",
          "t2": "precio alto este año → ni lo uno ni lo otro (E-EA4)",
          "t3": "crisis de 2008 → imponderable",
          "t4": "café especial crece 15 años en el país → tendencia",
          "t5": "el planeta se calienta → megatendencia",
          "t6": "bebida de moda un verano → ni lo uno ni lo otro (E-EA4)",
          "t7": "pandemia que cierra puertos → imponderable",
          "t8": "más fincas venden por internet → tendencia (sector, no mundial)"
        },
        "preguntas": [
          {
            "consigna": "Eres analista de una cooperativa cafetera. El pasante dice que el precio del café subió mucho este año y lo anota como tendencia. ¿Tiene razón?",
            "opciones": [
              "No: un año no es un cambio sostenido",
              "Sí: subió mucho",
              "Sí: es una megatendencia"
            ],
            "correcta": 0,
            "retro": "Una tendencia es un cambio sostenido; un año suelto no lo es."
          },
          {
            "consigna": "Eres analista de una cooperativa cafetera. En todo el mundo, cada década más gente vive en ciudades. ¿Qué es eso?",
            "opciones": [
              "Megatendencia",
              "Imponderable",
              "Moda pasajera"
            ],
            "correcta": 0,
            "retro": "Mundial, de largo plazo y toca todos los sectores: megatendencia."
          },
          {
            "consigna": "Eres analista de una cooperativa cafetera. Una pandemia mundial podría cerrar los puertos durante meses. ¿Qué es ese hecho?",
            "opciones": [
              "Imponderable",
              "Tendencia",
              "Megatendencia"
            ],
            "correcta": 0,
            "retro": "Poco probable y de enorme impacto: un imponderable."
          }
        ]
      },
      {
        "id": "pro-ea-h04-cruce-tendencias",
        "tipo": "hacer",
        "formato": "componente",
        "archivo": "piezas/h04-cruce-tendencias.jsx",
        "nombre": "El cruce de tendencias",
        "concepto": "prospectiva/tendencias-mundiales",
        "subtema": "tendencias",
        "orden": 9,
        "bases": [
          "prospectiva/tendencias-megatendencias",
          "prospectiva/tendencias-mundiales"
        ],
        "casoDelDia": true,
        "sala": true,
        "dificultad": "medio",
        "fp": 25,
        "items": {
          "x1": "9.000 millones en 2050 y tierra que cubre el 20 % → demografía × recursos naturales",
          "x2": "lluvias que cambian y cosechas inciertas → cambio climático × recursos naturales",
          "x3": "incongruencia clase media que consume y clima → demografía × cambio climático",
          "x4": "clases medias exigen participación → demografía × empoderamiento ciudadano"
        },
        "preguntas": [
          {
            "consigna": "Eres analista de una cooperativa cafetera y lees a Bitar (2014): en 2050 seremos 9.000 millones y la tierra nueva no alcanza para la comida. ¿Qué dos tendencias se cruzan?",
            "opciones": [
              "Demografía y recursos naturales",
              "Urbanización y tecnologías",
              "Clima y empoderamiento"
            ],
            "correcta": 0,
            "retro": "Más gente (demografía) presiona los alimentos y la tierra (recursos naturales)."
          },
          {
            "consigna": "Eres analista de una cooperativa cafetera. Bitar ve una «incongruencia»: la clase media crece y consume más justo cuando el clima amenaza. ¿Qué tendencias se cruzan?",
            "opciones": [
              "Demografía y cambio climático",
              "Tecnologías y urbanización",
              "Recursos naturales y empoderamiento"
            ],
            "correcta": 0,
            "retro": "Clases medias (demografía) frente al cambio climático."
          },
          {
            "consigna": "Eres analista de una cooperativa cafetera. Según Bitar, las clases medias más educadas exigen más participación a sus gobiernos. ¿Qué tendencias se cruzan?",
            "opciones": [
              "Demografía y empoderamiento ciudadano",
              "Urbanización y clima",
              "Tecnologías y recursos naturales"
            ],
            "correcta": 0,
            "retro": "Clases medias (demografía) que piden participar: empoderamiento ciudadano."
          }
        ]
      },
      {
        "id": "pro-ea-h05-encuentra-error",
        "tipo": "hacer",
        "formato": "componente",
        "archivo": "piezas/h05-encuentra-error.jsx",
        "nombre": "Encuentra el error",
        "concepto": "prospectiva/impacto-tendencias",
        "subtema": "tendencias",
        "orden": 11,
        "bases": [
          "prospectiva/tendencias-mundiales",
          "prospectiva/impacto-tendencias"
        ],
        "casoDelDia": true,
        "sala": true,
        "dificultad": "medio",
        "fp": 25,
        "items": {
          "e1": "cambio climático: «qué significa» copia la tendencia → cosechas de los socios más inciertas (E-EA5)",
          "e2": "clase media en Asia: no dice oportunidad o riesgo → oportunidad: vender café especial en Asia",
          "e3": "tecnologías disruptivas: no vigila nada → precio de los sensores y quién los usa"
        },
        "preguntas": [
          {
            "consigna": "Eres analista de una cooperativa cafetera. El pasante escribió: «Qué significa para la cooperativa: hay cambio climático en el mundo». ¿Qué falla?",
            "opciones": [
              "Copia la tendencia sin traducirla",
              "Dice que es un riesgo",
              "Cita a Bitar"
            ],
            "correcta": 0,
            "retro": "Debe decir qué le hace a la cooperativa: cosechas más inciertas."
          },
          {
            "consigna": "Eres analista de una cooperativa cafetera. La clase media de Asia crece y paga por café especial. El pasante anotó: «Es una tendencia importante». ¿Qué falta decir?",
            "opciones": [
              "Si es oportunidad o riesgo",
              "Su fuente",
              "Su año"
            ],
            "correcta": 0,
            "retro": "La cadena pide decidir: aquí es oportunidad de vender en Asia."
          },
          {
            "consigna": "Eres analista de una cooperativa cafetera. Llegan sensores baratos para medir el suelo. El pasante escribió: «Qué vigilar: nada, siempre llega tarde». ¿Qué conviene vigilar?",
            "opciones": [
              "El precio de los sensores y quién los usa",
              "Nada, como dice el pasante",
              "Solo el clima"
            ],
            "correcta": 0,
            "retro": "Vigilar avisa a tiempo si la oportunidad se acerca."
          }
        ]
      },
      {
        "id": "pro-ea-h06-tu-tendencia",
        "tipo": "hacer",
        "formato": "componente",
        "archivo": "piezas/h06-tu-tendencia.jsx",
        "nombre": "Tu tendencia, tu impacto",
        "concepto": "prospectiva/impacto-tendencias",
        "subtema": "tendencias",
        "orden": 12,
        "bases": [
          "prospectiva/tendencias-mundiales",
          "prospectiva/impacto-tendencias"
        ],
        "casoDelDia": false,
        "sala": false,
        "dificultad": "dificil",
        "fp": 50,
        "items": {
          "u": "urbanización: escribir qué significa (mercado → oportunidad; mano de obra → riesgo), decidir y elegir qué vigilar",
          "a": "recursos naturales (agua): escribir qué significa (ahorro → oportunidad; costo → riesgo), decidir y elegir qué vigilar"
        },
        "preguntas": []
      },
      {
        "id": "pro-ea-h07-cual-vigilarias",
        "tipo": "hacer",
        "formato": "componente",
        "archivo": "piezas/h07-cual-vigilarias.jsx",
        "nombre": "¿Cuál vigilarías?",
        "concepto": "prospectiva/imponderables",
        "subtema": "imponderables",
        "orden": 14,
        "bases": [
          "prospectiva/tendencias-megatendencias",
          "prospectiva/imponderables"
        ],
        "casoDelDia": true,
        "sala": true,
        "dificultad": "medio",
        "fp": 25,
        "items": {
          "v1": "pandemia que cierra puertos → imponderable que se vigila",
          "v2": "comprador asiático de toda la cosecha → imponderable positivo",
          "v3": "borrar el ataque cibernético por improbable → no: se vigila (E-EA6)"
        },
        "preguntas": [
          {
            "consigna": "Eres analista de una cooperativa cafetera y armas la lista de imponderables para vigilar. ¿Cuál de estos hechos va en la lista?",
            "opciones": [
              "Una pandemia que cierra los puertos meses",
              "Que llueva en temporada de lluvias",
              "Que el precio suba un centavo"
            ],
            "correcta": 0,
            "retro": "Poco probable, pero de enorme impacto: un imponderable."
          },
          {
            "consigna": "Eres analista de una cooperativa cafetera. Un comprador asiático podría pedir toda la cosecha especial por diez años. Es improbable y sería bueno. ¿Se vigila?",
            "opciones": [
              "Sí: también hay imponderables positivos",
              "No: solo se vigilan amenazas",
              "No: es improbable"
            ],
            "correcta": 0,
            "retro": "Bitar pide escrutar también los inesperados de consecuencias positivas."
          },
          {
            "consigna": "Eres analista de una cooperativa cafetera. La gerente quiere borrar «ataque cibernético a los pagos» de la lista porque casi nunca pasa. ¿Qué haces?",
            "opciones": [
              "Dejarlo: su impacto sería enorme",
              "Borrarlo: no pasará",
              "Esperar a que pase"
            ],
            "correcta": 0,
            "retro": "Un imponderable se vigila aunque sea improbable."
          }
        ]
      },
      {
        "id": "pro-ea-h08-repaso",
        "tipo": "hacer",
        "formato": "componente",
        "archivo": "piezas/h08-repaso.jsx",
        "nombre": "Repaso mezclado T1–T4",
        "concepto": "prospectiva/estado-del-arte",
        "subtema": "estado-del-arte",
        "orden": 16,
        "bases": [
          "prospectiva/actitudes-futuro",
          "prospectiva/cinco-p",
          "prospectiva/pasos-modelo",
          "prospectiva/estado-del-arte",
          "prospectiva/fuentes-prospectiva",
          "prospectiva/proyectivo-prospectivo"
        ],
        "casoDelDia": true,
        "sala": true,
        "dificultad": "medio",
        "fp": 25,
        "items": {
          "r1": "T4: saltarse el estado del arte → no, va primero (E-EA1)",
          "r2": "T1: «cuando llegue la roya veremos» → bombero (reactivo)",
          "r3": "T4: opinión de quienes más saben → consulta a expertos (EA8)",
          "r4": "T3: el estado del arte alimenta → factores de cambio",
          "r5": "T2: «somos guardianes del café de montaña» → perspectiva",
          "r6": "T4: 5 % cada año como siempre → proyectivo"
        },
        "preguntas": [
          {
            "consigna": "Eres analista de una cooperativa cafetera que aplica el modelo voluntarista. La gerente quiere saltarse el estado del arte porque «ya conocemos el café». ¿Qué respondes?",
            "opciones": [
              "Hacerlo primero",
              "Saltarlo",
              "Hacerlo al final"
            ],
            "correcta": 0,
            "retro": "Sin estado del arte, los factores de cambio salen de la intuición."
          },
          {
            "consigna": "Eres analista de una cooperativa cafetera. Quieren saber qué opinan del café de 2035 quienes más lo conocen. ¿Qué fuente del estado del arte usas?",
            "opciones": [
              "Consulta a expertos",
              "Modelo de simulación",
              "Una búsqueda en internet"
            ],
            "correcta": 0,
            "retro": "El análisis es cualitativo y se apoya en consultas a expertos."
          },
          {
            "consigna": "Eres analista de una cooperativa cafetera. Terminaste el estado del arte. En el modelo voluntarista, ¿qué paso alimenta primero?",
            "opciones": [
              "Factores de cambio",
              "Escenarios",
              "Estrategias"
            ],
            "correcta": 0,
            "retro": "Los factores de cambio salen del estado del arte."
          }
        ]
      }
    ]
  },
  "prospectiva/factores-de-cambio": {
    "materia": "prospectiva",
    "tema": "factores-de-cambio",
    "estado": "preparacion",
    "subtemas": [
      {
        "id": "recoger",
        "nombre": "Recoger los factores"
      },
      {
        "id": "priorizar",
        "nombre": "Priorizar: ábaco e IGO"
      },
      {
        "id": "listado",
        "nombre": "Listado y familias"
      }
    ],
    "piezas": [
      {
        "id": "pro-fc-h01-factor-actor-opinion",
        "tipo": "hacer",
        "formato": "componente",
        "archivo": "piezas/h01-factor-actor-opinion.jsx",
        "nombre": "¿Factor, actor u opinión?",
        "concepto": "prospectiva/factores-de-cambio",
        "subtema": "recoger",
        "orden": 2,
        "bases": [
          "prospectiva/impacto-tendencias",
          "prospectiva/factores-de-cambio"
        ],
        "casoDelDia": true,
        "sala": true,
        "dificultad": "facil",
        "fp": 10,
        "items": {
          "f1": "precio internacional del café → factor",
          "f2": "régimen de lluvias → factor",
          "f3": "la Federación Nacional de Cafeteros → actor (E-FC1)",
          "f4": "«hay que exportar más» → opinión (E-FC1)",
          "f5": "costo de los fertilizantes → factor",
          "f6": "compradores de café especial de Asia → actor",
          "f7": "«deberíamos tener marca propia» → opinión",
          "f8": "interés de los jóvenes por quedarse en el campo → factor (parece actor)"
        },
        "preguntas": [
          {
            "consigna": "Eres analista de una cooperativa cafetera en su taller de factores de cambio. Un socio dice: «La Federación Nacional de Cafeteros». ¿Qué es esa frase?",
            "opciones": [
              "Un actor",
              "Un factor de cambio",
              "Una opinión"
            ],
            "correcta": 0,
            "retro": "Es una entidad que actúa, no algo que varía: es un actor."
          },
          {
            "consigna": "Eres analista de una cooperativa cafetera en su taller de factores de cambio. Un socio dice: «Hay que exportar más café». ¿Qué es esa frase?",
            "opciones": [
              "Una opinión",
              "Un factor de cambio",
              "Un actor"
            ],
            "correcta": 0,
            "retro": "Dice qué hacer, no nombra algo que varía: es una opinión."
          },
          {
            "consigna": "Eres analista de una cooperativa cafetera en su taller de factores de cambio. Un socio dice: «El interés de los jóvenes por quedarse en el campo». ¿Qué es esa frase?",
            "opciones": [
              "Un factor de cambio",
              "Un actor",
              "Una opinión"
            ],
            "correcta": 0,
            "retro": "Nombra el interés, que sube o baja: es un factor de cambio."
          }
        ]
      },
      {
        "id": "pro-fc-h02-arma-el-arbol",
        "tipo": "hacer",
        "formato": "componente",
        "archivo": "piezas/h02-arma-el-arbol.jsx",
        "nombre": "Arma el árbol",
        "concepto": "prospectiva/arbol-competencias",
        "subtema": "recoger",
        "orden": 5,
        "bases": [
          "prospectiva/puntos-criticos",
          "prospectiva/arbol-competencias"
        ],
        "casoDelDia": true,
        "sala": true,
        "dificultad": "medio",
        "fp": 25,
        "items": {
          "a1": "fermentar masa madre → raíces",
          "a2": "horno de 600 panes al día → tronco",
          "a3": "pan tajado a tiendas → ramas",
          "a4": "dominan el horneado con leña → raíces",
          "a5": "tortas para matrimonios → ramas",
          "a6": "línea de amasado y horneado → tronco",
          "a7": "futuro: pan sin gluten a clínicas → ramas (E-FC3)",
          "a8": "saben qué harina sirve para cada pan → raíces"
        },
        "preguntas": [
          {
            "consigna": "Eres analista de una cooperativa y practicas el árbol de competencias con una panadería. Su horno de leña produce 600 panes al día. ¿En qué parte del árbol va?",
            "opciones": [
              "Tronco",
              "Raíces",
              "Ramas"
            ],
            "correcta": 0,
            "retro": "Es la capacidad de producción: va en el tronco."
          },
          {
            "consigna": "Eres analista de una cooperativa y practicas el árbol de competencias con una panadería. Quieren vender pan sin gluten a clínicas en el futuro. ¿En qué parte del árbol va?",
            "opciones": [
              "Ramas",
              "Raíces",
              "Tronco"
            ],
            "correcta": 0,
            "retro": "Es un producto para un mercado, aunque sea futuro: ramas."
          },
          {
            "consigna": "Eres analista de una cooperativa y practicas el árbol de competencias con una panadería. Sus panaderos dominan el horneado con leña. ¿En qué parte del árbol va?",
            "opciones": [
              "Raíces",
              "Tronco",
              "Ramas"
            ],
            "correcta": 0,
            "retro": "Es una competencia técnica de su gente: raíces."
          }
        ]
      },
      {
        "id": "pro-fc-h03-encuentra-error",
        "tipo": "hacer",
        "formato": "componente",
        "archivo": "piezas/h03-encuentra-error.jsx",
        "nombre": "Encuentra el error: la matriz del cambio",
        "concepto": "prospectiva/matriz-cambio",
        "subtema": "recoger",
        "orden": 7,
        "bases": [
          "prospectiva/factores-de-cambio",
          "prospectiva/matriz-cambio"
        ],
        "casoDelDia": true,
        "sala": true,
        "dificultad": "medio",
        "fp": 25,
        "items": {
          "marca": "marca propia en tres países: estaba en esperados → anhelados",
          "sello": "perder el sello de comercio justo: estaba en esperados → temidos",
          "carretera": "carretera ya contratada: estaba en anhelados → esperados (E-FC4: esperado no es bueno)"
        },
        "preguntas": [
          {
            "consigna": "Eres analista de una cooperativa cafetera y revisas su matriz del cambio. La carretera a la vereda, ya contratada, se entrega en 2026. ¿En qué columna va?",
            "opciones": [
              "Esperados",
              "Anhelados",
              "Temidos"
            ],
            "correcta": 0,
            "retro": "Llegará de todos modos: es esperado, aunque sea bueno."
          },
          {
            "consigna": "Eres analista de una cooperativa cafetera y revisas su matriz del cambio. La cooperativa quiere tener marca propia en tres países. ¿En qué columna va?",
            "opciones": [
              "Anhelados",
              "Esperados",
              "Temidos"
            ],
            "correcta": 0,
            "retro": "No llega sola: Altomira quiere lograrla. Es anhelado."
          },
          {
            "consigna": "Eres analista de una cooperativa cafetera y revisas su matriz del cambio. Nadie sabe si perderán el sello de comercio justo, pero no quieren perderlo. ¿En qué columna va?",
            "opciones": [
              "Temidos",
              "Esperados",
              "Anhelados"
            ],
            "correcta": 0,
            "retro": "Se quiere evitar y no es seguro que llegue: temido."
          }
        ]
      },
      {
        "id": "pro-fc-h04-dentro-o-fuera",
        "tipo": "hacer",
        "formato": "componente",
        "archivo": "piezas/h04-dentro-o-fuera.jsx",
        "nombre": "¿Dentro o fuera?",
        "concepto": "prospectiva/dofa",
        "subtema": "recoger",
        "orden": 9,
        "bases": [
          "prospectiva/arbol-competencias",
          "prospectiva/dofa"
        ],
        "casoDelDia": true,
        "sala": true,
        "dificultad": "facil",
        "fp": 10,
        "items": {
          "d1": "cultivan café de altura hace 40 años → fortaleza",
          "d2": "planta de secado se daña → debilidad",
          "d3": "compradores de Asia buscan café especial → oportunidad",
          "d4": "plaga nueva en la región → amenaza",
          "d5": "sin página web ni ventas en línea → debilidad",
          "d6": "créditos baratos del Gobierno → oportunidad",
          "d7": "premio de catación → fortaleza",
          "d8": "pocos cafetales con variedades resistentes → debilidad",
          "d9": "clima cambiante, lluvias irregulares → amenaza (E-FC5)",
          "cruce": "la plaga enciende la debilidad «cafetales viejos»"
        },
        "preguntas": [
          {
            "consigna": "Eres analista de una cooperativa cafetera y armas su DOFA. Hallazgo: el clima cambia y las lluvias son irregulares. ¿Dónde va en la DOFA?",
            "opciones": [
              "Amenaza",
              "Debilidad",
              "Oportunidad",
              "Fortaleza"
            ],
            "correcta": 0,
            "retro": "El clima no es de la cooperativa: viene de fuera. Es amenaza."
          },
          {
            "consigna": "Eres analista de una cooperativa cafetera y armas su DOFA. Hallazgo: la cooperativa no tiene página web ni ventas en línea. ¿Dónde va en la DOFA?",
            "opciones": [
              "Debilidad",
              "Amenaza",
              "Oportunidad",
              "Fortaleza"
            ],
            "correcta": 0,
            "retro": "Es una carencia propia, interna: debilidad."
          },
          {
            "consigna": "Eres analista de una cooperativa cafetera. Llega una plaga nueva a la región. ¿Qué debilidad pesa más ahora: cafetales sin variedades resistentes, planta de secado dañada o no vender en línea?",
            "opciones": [
              "Cafetales sin variedades resistentes",
              "Planta de secado dañada",
              "No vender en línea"
            ],
            "correcta": 0,
            "retro": "La plaga ataca la mata: pesa la debilidad de los cafetales."
          }
        ]
      },
      {
        "id": "pro-fc-h05-lee-el-mosaico",
        "tipo": "hacer",
        "formato": "componente",
        "archivo": "piezas/h05-lee-el-mosaico.jsx",
        "nombre": "Lee el mosaico",
        "concepto": "prospectiva/abaco-regnier",
        "subtema": "priorizar",
        "orden": 11,
        "bases": [
          "prospectiva/factores-de-cambio",
          "prospectiva/abaco-regnier"
        ],
        "casoDelDia": true,
        "sala": true,
        "dificultad": "medio",
        "fp": 25,
        "items": {
          "divergencia": "fila de más divergencia → demanda de café con marca propia",
          "acuerdo": "fila de más acuerdo → precio internacional",
          "blanco-negro": "blanco = voto en blanco; negro = abstención",
          "mayoria": "no se aprueba por mayoría: se debate y cada uno puede cambiar su color (E-FC6)"
        },
        "preguntas": [
          {
            "consigna": "Eres analista de una cooperativa cafetera. En el ábaco de Régnier, cuatro de siete expertos están a favor de un factor y tres en contra. El pasante dice que ganó la mayoría. ¿Qué se hace?",
            "opciones": [
              "Se debate y cada uno puede cambiar su color",
              "Se aprueba por mayoría",
              "Se promedian los colores"
            ],
            "correcta": 0,
            "retro": "El ábaco no busca consenso: muestra la divergencia para debatirla."
          },
          {
            "consigna": "Eres analista de una cooperativa cafetera y lees el ábaco de Régnier. Un experto marcó blanco y otro marcó negro. ¿Qué significa cada color?",
            "opciones": [
              "Blanco: voto en blanco; negro: abstención",
              "Los dos: nadie opinó",
              "Blanco: a favor; negro: en contra"
            ],
            "correcta": 0,
            "retro": "Son respuestas distintas: voto en blanco y abstención."
          },
          {
            "consigna": "Eres analista de una cooperativa cafetera. En el ábaco, un factor tiene verdes y rojos en la misma fila. ¿Qué muestra esa fila?",
            "opciones": [
              "Divergencia que hay que debatir",
              "Consenso de los expertos",
              "Que el factor no importa"
            ],
            "correcta": 0,
            "retro": "Verde y rojo juntos son divergencia: ahí se debate."
          }
        ]
      },
      {
        "id": "pro-fc-h06-reto-o-exito",
        "tipo": "hacer",
        "formato": "componente",
        "archivo": "piezas/h06-reto-o-exito.jsx",
        "nombre": "¿Reto o éxito?",
        "concepto": "prospectiva/igo",
        "subtema": "priorizar",
        "orden": 13,
        "bases": [
          "prospectiva/abaco-regnier",
          "prospectiva/igo"
        ],
        "casoDelDia": true,
        "sala": true,
        "dificultad": "medio",
        "fp": 25,
        "items": {
          "precio": "precio internacional (predicción) → reto",
          "secado": "calidad del secado → elemento de éxito",
          "uniformes": "color de uniformes → menos urgente",
          "moda": "moda de sabor en país lejano → innecesario",
          "lluvias": "lluvias irregulares → reto",
          "catacion": "formación en catación → elemento de éxito",
          "tachar": "no se tacha lo importante y poco gobernable: se vigila (E-FC7)"
        },
        "preguntas": [
          {
            "consigna": "Eres analista de una cooperativa cafetera y priorizas con el IGO. El precio internacional del café pesa muchísimo, pero lo fija el mercado mundial. ¿En qué cuadrante cae?",
            "opciones": [
              "Retos",
              "Elementos de éxito",
              "Innecesarios",
              "Menos urgentes"
            ],
            "correcta": 0,
            "retro": "Muy importante y poco gobernable: es un reto que se vigila."
          },
          {
            "consigna": "Eres analista de una cooperativa cafetera. El pasante quiere quitar del listado el precio internacional porque no depende de la cooperativa. ¿Qué le respondes?",
            "opciones": [
              "No: es un reto, se vigila",
              "Sí: lo que no se controla no importa",
              "No: hay que fijarlo nosotros"
            ],
            "correcta": 0,
            "retro": "Gobernabilidad no es importancia: no se descarta, se vigila."
          },
          {
            "consigna": "Eres analista de una cooperativa cafetera. La calidad del secado define el precio de cada lote y la planta es de la cooperativa. ¿En qué cuadrante del IGO cae?",
            "opciones": [
              "Elementos de éxito",
              "Retos",
              "Menos urgentes",
              "Innecesarios"
            ],
            "correcta": 0,
            "retro": "Importante y gobernable: elemento de éxito, actuar ya."
          }
        ]
      },
      {
        "id": "pro-fc-h07-depura-el-listado",
        "tipo": "hacer",
        "formato": "componente",
        "archivo": "piezas/h07-depura-el-listado.jsx",
        "nombre": "Depura el listado",
        "concepto": "prospectiva/listado-factores",
        "subtema": "listado",
        "orden": 15,
        "bases": [
          "prospectiva/igo",
          "prospectiva/listado-factores"
        ],
        "casoDelDia": true,
        "sala": true,
        "dificultad": "dificil",
        "fp": 50,
        "items": {
          "unir-A": "lluvias irregulares = cambio en el régimen de lluvias (E-FC8)",
          "unir-B": "precio internacional = precio en la bolsa de Nueva York (E-FC8)",
          "unir-C": "secado deficiente = la planta de secado se daña (E-FC8)",
          "nombrar": "«Los jóvenes» → interés de los jóvenes por quedarse en el campo (E-FC1)",
          "precio1": "precio internacional → familia económica",
          "lluvias1": "lluvias irregulares → familia ambiental",
          "jovenes": "interés de los jóvenes → familia social",
          "traz": "normas de trazabilidad → familia político-institucional"
        },
        "preguntas": [
          {
            "consigna": "Eres analista de una cooperativa cafetera y depuras el listado de factores. Tienes «Lluvias irregulares» y «Cambio en el régimen de lluvias». ¿Qué haces con ellos?",
            "opciones": [
              "Unirlos: son un solo factor",
              "Dejar los dos: vienen de fuentes distintas",
              "Quitar los dos del listado"
            ],
            "correcta": 0,
            "retro": "Los dos hablan de cómo cambian las lluvias: un solo factor."
          },
          {
            "consigna": "Eres analista de una cooperativa cafetera. El pasante anotó «Los jóvenes» como factor de cambio. ¿Cómo debe quedar nombrado?",
            "opciones": [
              "Interés de los jóvenes por quedarse en el campo",
              "Los jóvenes de la región",
              "Hay que atraer a los jóvenes"
            ],
            "correcta": 0,
            "retro": "Un factor se nombra como algo que varía, no como alguien."
          },
          {
            "consigna": "Eres analista de una cooperativa cafetera y agrupas factores en familias. La tesorera propuso «Normas de trazabilidad para exportar». ¿En qué familia va?",
            "opciones": [
              "Político-institucional",
              "Económica",
              "Organizacional"
            ],
            "correcta": 0,
            "retro": "Se agrupa por lo que es: una norma de una autoridad."
          }
        ]
      },
      {
        "id": "pro-fc-h08-repaso",
        "tipo": "hacer",
        "formato": "componente",
        "archivo": "piezas/h08-repaso.jsx",
        "nombre": "Repaso mezclado T3–T5",
        "concepto": "prospectiva/listado-factores",
        "subtema": "listado",
        "orden": 16,
        "bases": [
          "prospectiva/pasos-modelo",
          "prospectiva/imponderables",
          "prospectiva/factores-de-cambio",
          "prospectiva/puntos-criticos",
          "prospectiva/arbol-competencias",
          "prospectiva/igo"
        ],
        "casoDelDia": false,
        "sala": true,
        "dificultad": "medio",
        "fp": 25,
        "items": {
          "r1": "la Federación → actor (T5, E-FC1)",
          "r2": "la planta de secado se daña hoy → punto crítico (T5, E-FC2)",
          "r3": "decreto sorpresa → imponderable (T4)",
          "r4": "saber catar → raíces (T5)",
          "r5": "el listado entra al paso 3, variables estratégicas (T3)",
          "r6": "lluvias: importante y poco gobernable → reto (T5, E-FC7)"
        },
        "preguntas": [
          {
            "consigna": "Eres analista de una cooperativa cafetera. Hoy la planta de secado se daña en cada cosecha. Para el taller de factores de cambio, ¿qué es?",
            "opciones": [
              "Un punto crítico",
              "Una amenaza futura",
              "Un cambio anhelado"
            ],
            "correcta": 0,
            "retro": "Es un problema presente que frena a la cooperativa: punto crítico."
          },
          {
            "consigna": "Eres analista de una cooperativa cafetera. Ya tienes el listado de factores limpio y agrupado en familias. ¿A qué paso del modelo entra?",
            "opciones": [
              "Variables estratégicas",
              "Escenarios",
              "Estrategias"
            ],
            "correcta": 0,
            "retro": "El listado entra al paso 3, donde se buscan las variables que mandan."
          },
          {
            "consigna": "Eres analista de una cooperativa cafetera. Un decreto sorpresa prohíbe exportar café durante un mes. Para el estado del arte, ¿qué es?",
            "opciones": [
              "Un imponderable",
              "Una tendencia",
              "Una moda pasajera"
            ],
            "correcta": 0,
            "retro": "Improbable, de golpe y de enorme impacto: imponderable."
          }
        ]
      }
    ]
  },
  "prospectiva/variables-estrategicas": {
    "materia": "prospectiva",
    "tema": "variables-estrategicas",
    "estado": "preparacion",
    "subtemas": [
      {
        "id": "matriz",
        "nombre": "La matriz de influencias"
      },
      {
        "id": "micmac",
        "nombre": "Plano y MICMAC"
      },
      {
        "id": "retos",
        "nombre": "De variables a retos"
      }
    ],
    "piezas": [
      {
        "id": "pro-ve-h01-directa-o-indirecta",
        "tipo": "hacer",
        "formato": "componente",
        "archivo": "piezas/h01-directa-o-indirecta.jsx",
        "nombre": "¿Directa o indirecta?",
        "concepto": "prospectiva/matriz-influencias",
        "subtema": "matriz",
        "orden": 3,
        "bases": [
          "prospectiva/diagrama-causal"
        ],
        "casoDelDia": true,
        "sala": true,
        "dificultad": "facil",
        "fp": 10,
        "items": {
          "for-cal": "formación → calidad: directa (3)",
          "cli-cal": "lluvias → calidad: directa (2)",
          "cal-for": "calidad → formación: no hay (la flecha va al revés)",
          "cal-ing": "calidad → ingreso: directa (3)",
          "for-ing": "formación → ingreso: indirecta, pasa por la calidad (E-VE2)",
          "cli-ing": "lluvias → ingreso: indirecta, pasa por la calidad (E-VE2)"
        },
        "preguntas": [
          {
            "consigna": "Eres analista de una cooperativa cafetera y llenas su matriz de influencias directas. La formación en catación sube el ingreso de los socios porque primero sube la calidad. ¿Cómo va esa relación?",
            "opciones": [
              "Indirecta: en la matriz directa vale 0",
              "Directa: va con su fuerza",
              "No hay influencia"
            ],
            "correcta": 0,
            "retro": "Pasa por la calidad: es indirecta y no se marca en la matriz directa."
          },
          {
            "consigna": "Eres analista de una cooperativa cafetera. Ya anotaste que la formación en catación sube la calidad. ¿Eso responde también si la calidad influye en la formación?",
            "opciones": [
              "No: cada dirección es otra casilla",
              "Sí: es la misma relación",
              "Sí, con la misma fuerza"
            ],
            "correcta": 0,
            "retro": "La fila influye en la columna: i→j y j→i son casillas distintas."
          },
          {
            "consigna": "Eres analista de una cooperativa cafetera. Las lluvias irregulares maduran el grano a destiempo y bajan la calidad del café. ¿Cómo va esa relación en la matriz?",
            "opciones": [
              "Directa: va con su fuerza",
              "Indirecta: vale 0",
              "No hay influencia"
            ],
            "correcta": 0,
            "retro": "La lluvia toca la calidad sin pasar por otra variable: es directa."
          }
        ]
      },
      {
        "id": "pro-ve-h02-suma-la-matriz",
        "tipo": "hacer",
        "formato": "componente",
        "archivo": "piezas/h02-suma-la-matriz.jsx",
        "nombre": "Suma la matriz",
        "concepto": "prospectiva/influencia-dependencia",
        "subtema": "matriz",
        "orden": 5,
        "bases": [
          "prospectiva/matriz-influencias"
        ],
        "casoDelDia": true,
        "sala": true,
        "dificultad": "medio",
        "fp": 25,
        "items": {
          "explica": "autoexplicación: la suma de la fila mide lo que la variable hace (influencia)",
          "for-inf": "influencia de la formación = 3 (E-VE3: el 2 de la columna)",
          "cal-inf": "influencia de la calidad = 3 (no 6, que es su columna)",
          "cal-dep": "dependencia de la calidad = 6",
          "pri-inf": "matriz nueva: influencia de la prima = 3",
          "pri-dep": "matriz nueva: dependencia de la prima = 5"
        },
        "preguntas": [
          {
            "consigna": "Eres analista de una cooperativa cafetera. En la matriz de influencias, la fila de la calidad suma 3 y su columna suma 6. ¿Cuál es su influencia?",
            "opciones": [
              "3",
              "6",
              "9"
            ],
            "correcta": 0,
            "retro": "La influencia es la suma de la fila: lo que la variable hace."
          },
          {
            "consigna": "Eres analista de una cooperativa cafetera. La columna de la prima por calidad tiene 2, 3 y 0. ¿Cuál es su dependencia?",
            "opciones": [
              "5",
              "3",
              "2"
            ],
            "correcta": 0,
            "retro": "La dependencia es la suma de la columna: 2 + 3 + 0 = 5."
          },
          {
            "consigna": "Eres analista de una cooperativa cafetera. En la matriz, ¿qué mide la suma de la fila de una variable?",
            "opciones": [
              "Cuánto influye en las demás",
              "Cuánto la influyen las demás",
              "Cuántas casillas no son cero"
            ],
            "correcta": 0,
            "retro": "La fila es lo que la variable hace: su influencia."
          }
        ]
      },
      {
        "id": "pro-ve-h03-en-que-zona",
        "tipo": "hacer",
        "formato": "componente",
        "archivo": "piezas/h03-en-que-zona.jsx",
        "nombre": "¿En qué zona cae?",
        "concepto": "prospectiva/plano-micmac",
        "subtema": "micmac",
        "orden": 7,
        "bases": [
          "prospectiva/influencia-dependencia"
        ],
        "casoDelDia": true,
        "sala": true,
        "dificultad": "medio",
        "fp": 25,
        "items": {
          "pre": "precio (influencia 10, dependencia 1), predicción → entrada",
          "ing": "ingreso (2, 10) → resultado",
          "cal": "calidad (9, 9) → enlace",
          "fer": "feria (2, 1) → excluidas",
          "sec": "secado (7, 7) → pelotón",
          "rel": "relevo (8, 10) → enlace, no resultado",
          "descartar": "no se descarta una variable de enlace por depender mucho"
        },
        "preguntas": [
          {
            "consigna": "Eres analista de una cooperativa cafetera. En el plano de Godet, el precio internacional tiene influencia 10 y dependencia 1 (promedio 6). ¿En qué zona cae?",
            "opciones": [
              "Entrada",
              "Enlace",
              "Resultado",
              "Excluidas"
            ],
            "correcta": 0,
            "retro": "Mucha influencia y poca dependencia: variable de entrada."
          },
          {
            "consigna": "Eres analista de una cooperativa cafetera. El relevo generacional tiene influencia 8 y dependencia 10; los cortes están en 6. ¿En qué zona cae?",
            "opciones": [
              "Enlace",
              "Resultado",
              "Entrada",
              "Pelotón"
            ],
            "correcta": 0,
            "retro": "Influye y depende mucho: enlace, no solo resultado."
          },
          {
            "consigna": "Eres analista de una cooperativa cafetera. La calidad del café influye 9 y depende 9. El pasante quiere descartarla porque depende de todo. ¿Qué le respondes?",
            "opciones": [
              "No: es de enlace y lo que le pase rebota en todo",
              "Sí: lo que depende no decide",
              "Sí: es de resultado"
            ],
            "correcta": 0,
            "retro": "Las de enlace son inestables y estratégicas: no se descartan."
          }
        ]
      },
      {
        "id": "pro-ve-h04-encuentra-error",
        "tipo": "hacer",
        "formato": "componente",
        "archivo": "piezas/h04-encuentra-error.jsx",
        "nombre": "Encuentra el error",
        "concepto": "prospectiva/plano-micmac",
        "subtema": "micmac",
        "orden": 8,
        "bases": [
          "prospectiva/influencia-dependencia",
          "prospectiva/analisis-estructural"
        ],
        "casoDelDia": true,
        "sala": true,
        "dificultad": "medio",
        "fp": 25,
        "items": {
          "ejes": "el plano del pasante tiene los ejes cambiados (E-VE4)",
          "zona": "con los ejes bien, el precio queda en entrada",
          "sumas": "la influencia se sacó de la columna (E-VE3)",
          "listado": "«El mercado» es una variable sin definir (E-VE1)"
        },
        "preguntas": [
          {
            "consigna": "Eres analista de una cooperativa cafetera. El pasante dibujó el plano con la influencia en horizontal y la dependencia en vertical. ¿Qué está mal?",
            "opciones": [
              "Los ejes están cambiados",
              "Los cortes en el promedio",
              "Nada: da igual el eje"
            ],
            "correcta": 0,
            "retro": "Godet: dependencia en horizontal, influencia en vertical."
          },
          {
            "consigna": "Eres analista de una cooperativa cafetera. El borrador dice: «Influencia de la calidad: suma de su columna, 6». ¿Qué corriges?",
            "opciones": [
              "La influencia es la suma de la fila",
              "La influencia es la suma de toda la matriz",
              "Nada: está bien"
            ],
            "correcta": 0,
            "retro": "La fila da la influencia; la columna, la dependencia."
          },
          {
            "consigna": "Eres analista de una cooperativa cafetera. En el listado de variables, el pasante escribió solo «El mercado». ¿Qué le falta?",
            "opciones": [
              "Definir qué varía",
              "Nada: es una variable",
              "Pasarla a la columna"
            ],
            "correcta": 0,
            "retro": "Cada variable se define; si no, nadie puede llenar su casilla."
          }
        ]
      },
      {
        "id": "pro-ve-h05-quien-sube",
        "tipo": "hacer",
        "formato": "componente",
        "archivo": "piezas/h05-quien-sube.jsx",
        "nombre": "¿Quién sube?",
        "concepto": "prospectiva/micmac-indirecto",
        "subtema": "micmac",
        "orden": 10,
        "bases": [
          "prospectiva/plano-micmac"
        ],
        "casoDelDia": true,
        "sala": true,
        "dificultad": "dificil",
        "fp": 50,
        "items": {
          "sube": "predicción: con caminos de dos pasos la formación sube del 2.º al 1.er puesto (E-VE5)",
          "prima": "con la flecha nueva ingreso → formación, de la prima sale 1 camino de dos pasos",
          "nuclear": "caso nuclear de Godet: el MICMAC reordena lo que dijo el grupo, no lo corrige"
        },
        "preguntas": [
          {
            "consigna": "Eres analista de una cooperativa cafetera. La formación influye solo en la calidad, y la calidad influye en la prima y en el ingreso. Al contar caminos de dos pasos, ¿qué le pasa a la formación?",
            "opciones": [
              "Sube en la clasificación",
              "Baja en la clasificación",
              "Queda igual"
            ],
            "correcta": 0,
            "retro": "Llega a dos variables a través de la calidad: sube."
          },
          {
            "consigna": "Eres analista de una cooperativa cafetera. En el estudio nuclear francés que cita Godet, una variable pasó del puesto 32 al 10 con el MICMAC. ¿Qué hizo el MICMAC?",
            "opciones": [
              "Reordenó lo que dijo el grupo",
              "Corrigió al grupo",
              "Trajo datos nuevos"
            ],
            "correcta": 0,
            "retro": "Usa la misma matriz del grupo y cuenta caminos indirectos."
          },
          {
            "consigna": "Eres analista de una cooperativa cafetera. La prima influye en el ingreso y el ingreso en la formación. ¿Cuántos caminos de dos pasos salen de la prima?",
            "opciones": [
              "1",
              "0",
              "2"
            ],
            "correcta": 0,
            "retro": "Prima → ingreso → formación: un camino de dos pasos."
          }
        ]
      },
      {
        "id": "pro-ve-h06-escribe-el-reto",
        "tipo": "hacer",
        "formato": "componente",
        "archivo": "piezas/h06-escribe-el-reto.jsx",
        "nombre": "Escribe el reto",
        "concepto": "prospectiva/retos",
        "subtema": "retos",
        "orden": 12,
        "bases": [
          "prospectiva/micmac-indirecto",
          "prospectiva/abaco-regnier",
          "prospectiva/igo"
        ],
        "casoDelDia": true,
        "sala": true,
        "dificultad": "medio",
        "fp": 25,
        "items": {
          "reconoce": "ejemplo completo: el reto lleva verbo, qué lograr y frente a qué (E-VE6)",
          "verbo": "falta el verbo: «Garantizar» el relevo generacional",
          "solo-verbo": "solo: «Proteger» (Altomira no fija el precio mundial)",
          "solo-que": "solo: el ingreso de los socios ante la caída del precio internacional",
          "direccionadores": "los direccionadores de futuro se eligen con el ábaco de Régnier y el IGO"
        },
        "preguntas": [
          {
            "consigna": "Eres analista de una cooperativa cafetera. Tu listado dice «La calidad del café» como variable estratégica. ¿Cómo se escribe como reto?",
            "opciones": [
              "Asegurar la calidad del café ante las lluvias irregulares, hacia 2035",
              "La calidad del café",
              "Tema: la calidad"
            ],
            "correcta": 0,
            "retro": "Un reto lleva un verbo, qué lograr y frente a qué."
          },
          {
            "consigna": "Eres analista de una cooperativa cafetera. El precio internacional es variable estratégica, pero la cooperativa no lo fija. ¿Qué reto escribes?",
            "opciones": [
              "Proteger el ingreso de los socios ante la caída del precio",
              "Fijar el precio internacional",
              "El precio internacional"
            ],
            "correcta": 0,
            "retro": "El reto es lo que la cooperativa sí puede enfrentar."
          },
          {
            "consigna": "Eres analista de una cooperativa cafetera. Ya tienes tus retos escritos. ¿Con qué se eligen los direccionadores de futuro?",
            "opciones": [
              "Con el ábaco de Régnier y el IGO",
              "Basta con la zona del plano",
              "Los elige la gerente sola"
            ],
            "correcta": 0,
            "retro": "Los expertos votan y el IGO cruza importancia y gobernabilidad."
          }
        ]
      },
      {
        "id": "pro-ve-h07-repaso",
        "tipo": "hacer",
        "formato": "componente",
        "archivo": "piezas/h07-repaso.jsx",
        "nombre": "Repaso mezclado T4–T6",
        "concepto": "prospectiva/limites-micmac",
        "subtema": "micmac",
        "orden": 14,
        "bases": [
          "prospectiva/micmac-indirecto",
          "prospectiva/igo"
        ],
        "casoDelDia": false,
        "sala": true,
        "dificultad": "medio",
        "fp": 25,
        "items": {
          "r1": "T6: lluvias → relevo es indirecta (pasa por el ingreso)",
          "r2": "T6: influencia del secado = 3 + 1 + 0 = 4",
          "r3": "T6: prima (3, 9) → resultado",
          "r4": "T5: certificación orgánica → elemento de éxito en el IGO",
          "r5": "T4: contar artículos científicos → análisis cienciométrico",
          "r6": "T6: «el MICMAC demuestra el futuro» es el error (E-VE7)"
        },
        "preguntas": [
          {
            "consigna": "Eres analista de una cooperativa cafetera. El pasante concluye: «El MICMAC demuestra cuál será el futuro de la cooperativa». ¿Qué le corriges?",
            "opciones": [
              "Muestra cómo percibe el grupo el sistema, no la realidad",
              "Nada: el MICMAC es la realidad",
              "Que el MICMAC solo sirve para el pasado"
            ],
            "correcta": 0,
            "retro": "Godet: un análisis estructural no es la realidad, es un medio para verla."
          },
          {
            "consigna": "Eres analista de una cooperativa cafetera. La prima por calidad tiene influencia 3 y dependencia 9; los cortes están en 6. ¿En qué zona del plano cae?",
            "opciones": [
              "Resultado",
              "Entrada",
              "Enlace",
              "Excluidas"
            ],
            "correcta": 0,
            "retro": "Poca influencia y mucha dependencia: variable de resultado."
          },
          {
            "consigna": "Eres analista de una cooperativa cafetera. Las lluvias irregulares hacen que los jóvenes dejen las fincas porque bajan el ingreso. ¿Cómo va lluvias → relevo en la matriz directa?",
            "opciones": [
              "Indirecta: vale 0",
              "Directa: va con su fuerza",
              "No hay ningún efecto"
            ],
            "correcta": 0,
            "retro": "Pasa por el ingreso: es un camino de dos pasos."
          }
        ]
      }
    ]
  },
  "prospectiva/juego-de-actores": {
    "materia": "prospectiva",
    "tema": "juego-de-actores",
    "estado": "preparacion",
    "subtemas": [
      {
        "id": "actores",
        "nombre": "Actores y retos"
      },
      {
        "id": "posiciones",
        "nombre": "Posiciones y alianzas"
      },
      {
        "id": "poder",
        "nombre": "Grados de poder"
      }
    ],
    "piezas": [
      {
        "id": "pro-ja-h01-actor-o-no",
        "tipo": "hacer",
        "formato": "componente",
        "archivo": "piezas/h01-actor-o-no.jsx",
        "nombre": "¿Actor o no?",
        "concepto": "prospectiva/actores",
        "subtema": "actores",
        "orden": 2,
        "bases": [
          "prospectiva/listado-factores"
        ],
        "casoDelDia": true,
        "sala": true,
        "dificultad": "facil",
        "fp": 10,
        "items": {
          "caf": "caficultores asociados: actor (controlan la calidad)",
          "tur": "turistas: no es actor (no controlan variable clave)",
          "com": "comprador internacional: actor (fija la prima)",
          "llu": "lluvias: no es actor, es variable (E-JA1)",
          "gob": "gobierno local: actor (controla las vías)",
          "pre": "precio internacional: no es actor, es variable (E-JA1)",
          "tos": "tostadora nacional: actor (mueve el precio)",
          "red": "opinión pública en redes: no es actor (no controla)",
          "amb": "asociación ambiental: actor (da el sello)",
          "ger": "gerencia de la cooperativa: actor (la propia organización)"
        },
        "preguntas": [
          {
            "consigna": "Eres analista de prospectiva de una cooperativa cafetera y listas los actores de su sistema. Alguien propone incluir «el precio internacional del café». ¿Va en la lista de actores?",
            "opciones": [
              "No: es una variable; actor es quien la mueve",
              "Sí: es lo que más influye",
              "Sí, si sube mucho"
            ],
            "correcta": 0,
            "retro": "El precio es una variable clave; los actores son quienes lo mueven."
          },
          {
            "consigna": "Eres analista de prospectiva de una cooperativa cafetera. El gobierno local decide qué vías rurales se arreglan, y las vías son una variable clave. ¿Es actor?",
            "opciones": [
              "Sí: controla una variable clave",
              "No: no vende café",
              "No: es una variable"
            ],
            "correcta": 0,
            "retro": "Actor es quien controla una variable clave, venda o no café."
          },
          {
            "consigna": "Eres analista de prospectiva de una cooperativa cafetera. Muchas personas comentan su café en redes, pero no deciden precio, calidad, relevo ni vías. ¿Son actores?",
            "opciones": [
              "No: no controlan ninguna variable clave",
              "Sí: opinan del café",
              "Sí: son muchas personas"
            ],
            "correcta": 0,
            "retro": "Opinar no es controlar: sin variable clave que mover, no es actor."
          }
        ]
      },
      {
        "id": "pro-ja-h02-llena-la-matriz",
        "tipo": "hacer",
        "formato": "componente",
        "archivo": "piezas/h02-llena-la-matriz.jsx",
        "nombre": "Llena la matriz de posiciones",
        "concepto": "prospectiva/matriz-posiciones",
        "subtema": "posiciones",
        "orden": 5,
        "bases": [
          "prospectiva/actores"
        ],
        "casoDelDia": true,
        "sala": true,
        "dificultad": "medio",
        "fp": 25,
        "items": {
          "caf": "caficultores: +1 precio mínimo, 0 sello, +1 tostar aquí",
          "com": "comprador: −1, +1, −1",
          "tos": "tostadora: 0, 0, +1 (dos neutrales, E-JA3)",
          "amb": "ambiental: +1, +1, 0",
          "cero": "un 0 frente a +1 no es divergencia (E-JA3)"
        },
        "preguntas": [
          {
            "consigna": "Eres analista de prospectiva de una cooperativa cafetera y llenas la matriz de posiciones. La tostadora dice: «El precio al productor no es asunto nuestro». ¿Qué postura le pones en el objetivo «precio mínimo al productor»?",
            "opciones": [
              "0: neutral",
              "−1: en desacuerdo",
              "+1: de acuerdo"
            ],
            "correcta": 0,
            "retro": "No lo apoya ni lo rechaza: dice que no es su asunto. Es 0."
          },
          {
            "consigna": "Eres analista de prospectiva de una cooperativa cafetera. En la matriz de posiciones, el comprador tiene +1 en «sello obligatorio» y la tostadora tiene 0. ¿Hay divergencia entre ellos en ese objetivo?",
            "opciones": [
              "No: el 0 es neutral",
              "Sí: el 0 es desacuerdo",
              "Media divergencia"
            ],
            "correcta": 0,
            "retro": "Divergencia es +1 contra −1. Con un 0 no hay choque."
          },
          {
            "consigna": "Eres analista de prospectiva de una cooperativa cafetera. Los caficultores y la tostadora tienen +1 en «tostar en el país». ¿Qué marca eso en el gráfico de convergencias?",
            "opciones": [
              "Una línea entre ellos con valor 1",
              "Una divergencia",
              "Nada: solo cuenta el +1 de los dos en todo"
            ],
            "correcta": 0,
            "retro": "Mismo signo no nulo en un objetivo: una convergencia."
          }
        ]
      },
      {
        "id": "pro-ja-h03-quienes-se-alian",
        "tipo": "hacer",
        "formato": "componente",
        "archivo": "piezas/h03-quienes-se-alian.jsx",
        "nombre": "¿Quiénes se alían?",
        "concepto": "prospectiva/matriz-posiciones",
        "subtema": "posiciones",
        "orden": 6,
        "bases": [
          "prospectiva/actores"
        ],
        "casoDelDia": true,
        "sala": true,
        "dificultad": "medio",
        "fp": 25,
        "items": {
          "conv": "par con más convergencias: caficultores y gerencia (3)",
          "div": "par con más divergencias: gobierno y ambiental (3)",
          "cero": "caficultores y gerencia se enfrentan en 0 objetivos: el 0 no enfrenta (E-JA3)",
          "menos": "comprador y ambiental convergen en 2: dos −1 al mismo objetivo unen; a objetivos distintos, no"
        },
        "preguntas": [
          {
            "consigna": "Eres analista de prospectiva de una cooperativa cafetera. En la matriz de posiciones, los caficultores tienen 0 en «sello obligatorio» y la gerencia +1. ¿Cuenta como divergencia?",
            "opciones": [
              "No: el 0 es neutral",
              "Sí: piensan distinto",
              "Sí, media divergencia"
            ],
            "correcta": 0,
            "retro": "Divergencia es +1 contra −1 en el mismo objetivo. El 0 no enfrenta."
          },
          {
            "consigna": "Eres analista de prospectiva de una cooperativa cafetera. El comprador y la asociación ambiental tienen −1 en «tostar en el país». ¿Qué es eso en la matriz de posiciones?",
            "opciones": [
              "Una convergencia: rechazan juntos el mismo objetivo",
              "Una divergencia",
              "Nada: los −1 no cuentan"
            ],
            "correcta": 0,
            "retro": "Mismo signo no nulo en el mismo objetivo: convergen, aunque sea rechazando."
          },
          {
            "consigna": "Eres analista de prospectiva de una cooperativa cafetera. El comprador tiene −1 en «precio mínimo» y la asociación ambiental −1 en «vía al puerto». ¿Convergen por eso?",
            "opciones": [
              "No: son objetivos distintos",
              "Sí: los dos dicen −1",
              "Sí, en dos objetivos"
            ],
            "correcta": 0,
            "retro": "La convergencia se cuenta en un mismo objetivo; aquí son dos distintos."
          }
        ]
      },
      {
        "id": "pro-ja-h04-dominante-o-dominado",
        "tipo": "hacer",
        "formato": "componente",
        "archivo": "piezas/h04-dominante-o-dominado.jsx",
        "nombre": "¿Dominante o dominado?",
        "concepto": "prospectiva/grados-poder",
        "subtema": "poder",
        "orden": 8,
        "bases": [
          "prospectiva/matriz-posiciones"
        ],
        "casoDelDia": true,
        "sala": true,
        "dificultad": "medio",
        "fp": 25,
        "items": {
          "com": "comprador (10, 2): dominante (predicción)",
          "gob": "gobierno (8, 4): dominante",
          "caf": "caficultores (3, 11): dominados",
          "amb": "ambiental (2, 2): autónoma",
          "ger": "gerencia (8, 9): de enlace (grande no es dominante)",
          "tos": "tostadora (5, 8): dominada",
          "gana": "el dominante no gana siempre: su postura pesa más"
        },
        "preguntas": [
          {
            "consigna": "Eres analista de prospectiva de una cooperativa cafetera. En el plano de actores (cortes en 6), el comprador internacional tiene influencia 10 y dependencia 2. ¿En qué zona cae?",
            "opciones": [
              "Dominantes",
              "De enlace",
              "Dominados",
              "Autónomos"
            ],
            "correcta": 0,
            "retro": "Mucha influencia y poca dependencia: dominante."
          },
          {
            "consigna": "Eres analista de prospectiva de una cooperativa cafetera. La gerencia es el actor más grande del caso: influencia 8 y dependencia 9, con cortes en 6. ¿En qué zona cae?",
            "opciones": [
              "De enlace",
              "Dominantes",
              "Dominados",
              "Autónomos"
            ],
            "correcta": 0,
            "retro": "Influye mucho y depende mucho: de enlace. Grande no es dominante."
          },
          {
            "consigna": "Eres analista de prospectiva de una cooperativa cafetera. Los caficultores tienen influencia 3 y dependencia 11 en el plano de actores, con cortes en 6. ¿En qué zona caen?",
            "opciones": [
              "Dominados",
              "Autónomos",
              "Dominantes",
              "De enlace"
            ],
            "correcta": 0,
            "retro": "Poca influencia y mucha dependencia: dominados."
          }
        ]
      },
      {
        "id": "pro-ja-h05-encuentra-error",
        "tipo": "hacer",
        "formato": "componente",
        "archivo": "piezas/h05-encuentra-error.jsx",
        "nombre": "Encuentra el error",
        "concepto": "prospectiva/grados-poder",
        "subtema": "poder",
        "orden": 9,
        "bases": [
          "prospectiva/matriz-posiciones"
        ],
        "casoDelDia": true,
        "sala": true,
        "dificultad": "medio",
        "fp": 25,
        "items": {
          "entrada": "«variables de entrada» en vez de dominantes (E-JA4)",
          "resultado": "«variables de resultado» en vez de dominados (E-JA4)",
          "peloton": "«pelotón» para un actor: la gerencia es de enlace (E-JA4)"
        },
        "preguntas": [
          {
            "consigna": "Eres analista de prospectiva de una cooperativa cafetera. En el plano de poder de los actores, el pasante llamó «variables de entrada» a la zona de mucha influencia y poca dependencia. ¿Cómo se llama?",
            "opciones": [
              "Dominantes",
              "Motrices",
              "De enlace"
            ],
            "correcta": 0,
            "retro": "En el plano de actores, mucha influencia y poca dependencia: dominantes."
          },
          {
            "consigna": "Eres analista de prospectiva de una cooperativa cafetera. En el plano de actores, el pasante llamó «resultado» a la zona de poca influencia y mucha dependencia. ¿Cómo se llama?",
            "opciones": [
              "Dominados",
              "Autónomos",
              "Excluidos"
            ],
            "correcta": 0,
            "retro": "Poca influencia y mucha dependencia, en actores: dominados."
          },
          {
            "consigna": "Eres analista de prospectiva de una cooperativa cafetera. Un informe dice: «La gerencia está en el pelotón del plano de actores». ¿Qué está mal?",
            "opciones": [
              "«Pelotón» es una zona de variables, no de actores",
              "Nada: la gerencia es pelotón",
              "Que la gerencia no es actor"
            ],
            "correcta": 0,
            "retro": "El pelotón está en el plano de variables; los actores tienen otras zonas."
          }
        ]
      },
      {
        "id": "pro-ja-h06-que-alianza-crece",
        "tipo": "hacer",
        "formato": "componente",
        "archivo": "piezas/h06-que-alianza-crece.jsx",
        "nombre": "¿Qué alianza crece?",
        "concepto": "prospectiva/alianzas-conflictos",
        "subtema": "posiciones",
        "orden": 11,
        "bases": [
          "prospectiva/matriz-posiciones",
          "prospectiva/grados-poder"
        ],
        "casoDelDia": true,
        "sala": true,
        "dificultad": "dificil",
        "fp": 50,
        "items": {
          "crece": "con el poder al máximo pesa más comprador + gerencia (3,5); contar sin pesar es E-JA5",
          "encoge": "se encoge caficultores + ambiental (0,5)",
          "aliado": "un pequeño aliado de un dominante pesa más (gobierno + tostadora, 2)"
        },
        "preguntas": [
          {
            "consigna": "Eres analista de prospectiva de una cooperativa cafetera. Tres alianzas comparten 2 objetivos cada una. Un colega dice que, por eso, pesan igual. En MACTOR, ¿qué falta?",
            "opciones": [
              "Pesar cada postura con la fuerza del actor",
              "Nada: empatan",
              "Contar también los 0"
            ],
            "correcta": 0,
            "retro": "La fase 6 multiplica la postura por la fuerza: el conteo solo no basta."
          },
          {
            "consigna": "Eres analista de prospectiva de una cooperativa cafetera. Al pesar el poder, la alianza de caficultores (fuerza 0,2) y ambiental (0,3) baja de 2 a 0,5. ¿Por qué?",
            "opciones": [
              "Los dos tienen poca fuerza: su postura pesa poco",
              "Cambiaron de postura",
              "Comparten menos objetivos"
            ],
            "correcta": 0,
            "retro": "Las posturas no cambian; pesan menos porque los dos actores tienen poca fuerza."
          },
          {
            "consigna": "Eres analista de prospectiva de una cooperativa cafetera. El comprador es el actor dominante más fuerte. ¿Qué dice eso de las decisiones del sistema?",
            "opciones": [
              "Su postura pesa más, pero otros pueden contrapesarlo aliados",
              "Que gana siempre",
              "Nada: el poder no cuenta en MACTOR"
            ],
            "correcta": 0,
            "retro": "El poder pesa la postura; no decide solo quién gana."
          }
        ]
      },
      {
        "id": "pro-ja-h07-repaso",
        "tipo": "hacer",
        "formato": "componente",
        "archivo": "piezas/h07-repaso.jsx",
        "nombre": "Repaso mezclado T5–T7",
        "concepto": "prospectiva/alianzas-conflictos",
        "subtema": "poder",
        "orden": 13,
        "bases": [
          "prospectiva/actores",
          "prospectiva/matriz-posiciones",
          "prospectiva/grados-poder",
          "prospectiva/igo"
        ],
        "casoDelDia": true,
        "sala": true,
        "dificultad": "medio",
        "fp": 25,
        "items": {
          "m1": "T7 · la sequía no es actor: es variable (E-JA1)",
          "m2": "T5 · importancia alta y gobernabilidad baja: retos (IGO)",
          "m3": "T6 · influencia 10, dependencia 1: variable de entrada",
          "m4": "T7 · «ni lo apoyamos ni lo frenamos»: 0 (E-JA3)",
          "m5": "T7 · influencia 2, dependencia 10: dominados",
          "m6": "T7 · postura declarada en público: contrastar fuentes (E-JA6)"
        },
        "preguntas": [
          {
            "consigna": "Eres analista de prospectiva de una cooperativa cafetera. En una reunión pública, el gobierno local dijo +1 al precio mínimo, pero no ha hecho nada por él. ¿Qué pones en la matriz de posiciones?",
            "opciones": [
              "Contrasto con otras fuentes antes de poner la postura",
              "+1: lo dijo en público",
              "−1: seguro miente"
            ],
            "correcta": 0,
            "retro": "Los actores pueden esconder su proyecto: la postura se contrasta."
          },
          {
            "consigna": "Eres analista de prospectiva de una cooperativa cafetera. Sobre «tostar en el país», el gobierno local dice: «Ni lo apoyamos ni lo frenamos». ¿Qué postura va en su casilla?",
            "opciones": [
              "0",
              "+1",
              "−1"
            ],
            "correcta": 0,
            "retro": "Ni a favor ni en contra: neutral, 0."
          },
          {
            "consigna": "Eres analista de prospectiva de una cooperativa cafetera. Alguien propone poner «la sequía que puede llegar en 2030» en la lista de actores. ¿Va?",
            "opciones": [
              "No: es una variable, no tiene proyecto",
              "Sí: cambia todo el sistema",
              "Sí, si es muy probable"
            ],
            "correcta": 0,
            "retro": "La sequía cambia el sistema, pero no quiere nada: es variable."
          }
        ]
      }
    ]
  },
  "prospectiva/delphi": {
    "materia": "prospectiva",
    "tema": "delphi",
    "estado": "preparacion",
    "subtemas": [
      {
        "id": "metodo",
        "nombre": "El método Delphi"
      },
      {
        "id": "resultados",
        "nombre": "Hechos portadores y consenso"
      },
      {
        "id": "comparar",
        "nombre": "Delphi y ábaco de Régnier"
      }
    ],
    "piezas": [
      {
        "id": "pro-de-h01-delphi-o-no",
        "tipo": "hacer",
        "formato": "componente",
        "archivo": "piezas/h01-delphi-o-no.jsx",
        "nombre": "¿Delphi o no?",
        "concepto": "prospectiva/delphi",
        "subtema": "metodo",
        "orden": 2,
        "bases": [
          "prospectiva/fuentes-prospectiva",
          "prospectiva/abaco-regnier"
        ],
        "casoDelDia": true,
        "sala": true,
        "dificultad": "facil",
        "fp": 10,
        "items": {
          "c1-gremio": "cuestionario a 30 expertos aislados, 2.ª ronda con síntesis: Delphi",
          "c2-sala": "reunión en sala, uno opina primero: no (E-DE1)",
          "c3-encuesta": "encuesta única a 500 clientes: no (E-DE2)",
          "c4-acero": "Acero 2015, 48 expertos, junio y septiembre de 2014: Delphi",
          "c5-sin-sintesis": "dos cuestionarios sin ver la síntesis: no"
        },
        "preguntas": [
          {
            "consigna": "Eres analista de una cooperativa cafetera y quieres consultar a expertos. Una alcaldía reunió a 8 expertos en una sala y el secretario de Agricultura opinó primero. ¿Eso es un Delphi?",
            "opciones": [
              "No: es una reunión cara a cara",
              "Sí: consultó a expertos",
              "Sí, si hubo dos rondas"
            ],
            "correcta": 0,
            "retro": "El Delphi aísla a los expertos para que nadie se pliegue al que habla primero."
          },
          {
            "consigna": "Eres analista de una cooperativa cafetera. Una tostadora preguntó una sola vez a 500 clientes qué precio pagarían por el café en 2035. ¿Eso es un Delphi?",
            "opciones": [
              "No: es una encuesta de una sola vez",
              "Sí: preguntó a mucha gente",
              "Sí: fue anónima"
            ],
            "correcta": 0,
            "retro": "Sin rondas ni expertos no hay convergencia: es una encuesta."
          },
          {
            "consigna": "Eres analista de una cooperativa cafetera. Una universidad mandó dos cuestionarios a 20 expertos, pero en el segundo nadie vio lo que respondió el grupo. ¿Es un Delphi?",
            "opciones": [
              "No: falta mostrar la síntesis del grupo",
              "Sí: hubo dos rondas",
              "Sí: los expertos no se vieron"
            ],
            "correcta": 0,
            "retro": "En la 2.ª ronda cada experto responde viendo la síntesis del grupo."
          }
        ]
      },
      {
        "id": "pro-de-h02-ordena-rondas",
        "tipo": "hacer",
        "formato": "componente",
        "archivo": "piezas/h02-ordena-rondas.jsx",
        "nombre": "Ordena las rondas",
        "concepto": "prospectiva/rondas-delphi",
        "subtema": "metodo",
        "orden": 4,
        "bases": [
          "prospectiva/delphi"
        ],
        "casoDelDia": true,
        "sala": true,
        "dificultad": "medio",
        "fp": 25,
        "items": {
          "tema": "paso 1: definir el tema y recopilar fuentes",
          "expertos": "paso 2: elegir a los expertos",
          "cuestionario": "paso 3: cuestionario abierto validado con muestra de control",
          "c1": "paso 4: 1.ª circulación (junio de 2014)",
          "sintesis": "paso 5: síntesis (moda y análisis cualitativo)",
          "cuestionario2": "paso 6: 2.º cuestionario (importancia, tiempo, restricciones, colaboración)",
          "c2": "paso 7: 2.ª circulación con la síntesis (septiembre de 2014)",
          "analisis": "paso 8: media, moda, percentil; acepta con 75 % a 100 %",
          "q-hueco": "el paso que falta entre las circulaciones es la síntesis (E-DE2)",
          "q-para-que": "la síntesis vuelve para que cada experto reconsidere en anonimato"
        },
        "preguntas": [
          {
            "consigna": "Eres analista de una cooperativa cafetera y estudias un Delphi. Ya volvieron las respuestas de la primera circulación. ¿Qué paso sigue?",
            "opciones": [
              "Hacer la síntesis: moda y análisis cualitativo",
              "Enviar otra vez el mismo cuestionario",
              "Calcular el consenso final y cerrar"
            ],
            "correcta": 0,
            "retro": "La síntesis da la lista de hechos con que se arma el 2.º cuestionario."
          },
          {
            "consigna": "Eres analista de una cooperativa cafetera. En el Delphi de Acero (2015), ¿qué preguntó el segundo cuestionario?",
            "opciones": [
              "Importancia, tiempo de ocurrencia, restricciones y colaboración",
              "Las mismas preguntas abiertas de la primera ronda",
              "Solo los datos personales de cada experto"
            ],
            "correcta": 0,
            "retro": "La 2.ª ronda pregunta otra cosa y viene con la síntesis del grupo."
          },
          {
            "consigna": "Eres analista de una cooperativa cafetera. La gerente pregunta para qué se le reenvía a cada experto la síntesis del grupo en la 2.ª ronda. ¿Qué le respondes?",
            "opciones": [
              "Para que reconsidere viendo al grupo, en anonimato",
              "Para que el de más rango corrija a los demás",
              "Para repetir las preguntas y promediar"
            ],
            "correcta": 0,
            "retro": "Así converge la opinión sin que nadie se pliegue a un jefe."
          }
        ]
      },
      {
        "id": "pro-de-h03-pasa-el-umbral",
        "tipo": "hacer",
        "formato": "componente",
        "archivo": "piezas/h03-pasa-el-umbral.jsx",
        "nombre": "¿Pasa el umbral?",
        "concepto": "prospectiva/hechos-portadores",
        "subtema": "resultados",
        "orden": 7,
        "bases": [
          "prospectiva/rondas-delphi",
          "prospectiva/tendencias-megatendencias",
          "precalculo/porcentaje"
        ],
        "casoDelDia": true,
        "sala": true,
        "dificultad": "medio",
        "fp": 25,
        "items": {
          "t1-altomira": "umbral 75 %: entran 91, 84 y 77 (este último disminuye) — mini-Delphi inventado",
          "t2-acero-80": "umbral 80 % (prueba): entran 87,3 y 81,2 de la figura 3 de Acero",
          "t3-sociedad": "umbral 80 %: entra 80,25; quedan fuera 79,9 y 75,3"
        },
        "preguntas": [
          {
            "consigna": "Eres analista de una cooperativa cafetera. En su Delphi, el hecho «jóvenes que se quedan en las fincas» disminuye con 77 % de consenso. El umbral es 75 %. ¿Se acepta?",
            "opciones": [
              "Sí: 77 % pasa el umbral",
              "No: el hecho disminuye",
              "No: hace falta 100 %"
            ],
            "correcta": 0,
            "retro": "El umbral mide acuerdo entre expertos, no si el hecho sube o baja."
          },
          {
            "consigna": "Eres analista de una cooperativa cafetera. En el Delphi de Acero (2015), la corrupción disminuye con 79,3 % de consenso. Si el umbral fuera 80 %, ¿se aceptaría?",
            "opciones": [
              "No: 79,3 % no llega a 80 %",
              "Sí: se redondea a 80 %",
              "Sí: es casi seguro"
            ],
            "correcta": 0,
            "retro": "Bajo el umbral queda fuera; las décimas cuentan y no se redondea."
          },
          {
            "consigna": "Eres analista de una cooperativa cafetera. Acero aceptó hechos portadores con 75 % a 100 % de consenso. ¿Cuál de estos se acepta?",
            "opciones": [
              "Veeduría social, 80,25 %",
              "Precio del café, 62 %",
              "Certificación orgánica, 58 %"
            ],
            "correcta": 0,
            "retro": "Solo 80,25 % está entre 75 % y 100 %."
          }
        ]
      },
      {
        "id": "pro-de-h04-encuentra-error",
        "tipo": "hacer",
        "formato": "componente",
        "archivo": "piezas/h04-encuentra-error.jsx",
        "nombre": "Encuentra el error",
        "concepto": "prospectiva/hechos-portadores",
        "subtema": "resultados",
        "orden": 8,
        "bases": [
          "prospectiva/rondas-delphi",
          "precalculo/porcentaje"
        ],
        "casoDelDia": true,
        "sala": true,
        "dificultad": "medio",
        "fp": 25,
        "items": {
          "i1-probabilidad": "«87,3 % de probabilidad»: es acuerdo entre expertos (E-DE4)",
          "i2-certeza": "«consenso alto = seguro»: consenso no es certeza (E-DE4)",
          "i3-una-ronda": "«una sola ronda»: hubo dos, junio y septiembre de 2014 (E-DE2)"
        },
        "preguntas": [
          {
            "consigna": "Eres analista de una cooperativa cafetera. En el Delphi de Acero (2015), la delincuencia común urbana aumenta con 87,3 % de consenso. ¿Qué significa ese 87,3 %?",
            "opciones": [
              "Cuánto coinciden los expertos en que aumenta",
              "La probabilidad de que aumente",
              "El porcentaje de delitos que habrá"
            ],
            "correcta": 0,
            "retro": "El consenso mide acuerdo entre expertos, no probabilidad."
          },
          {
            "consigna": "Eres analista de una cooperativa cafetera. El pasante escribió: «La corrupción tuvo 79,3 % de consenso en que disminuye; entonces es seguro que bajará». ¿Qué le corriges?",
            "opciones": [
              "Consenso alto no es certeza",
              "Nada: 79,3 % es seguro",
              "Que debía decir 100 %"
            ],
            "correcta": 0,
            "retro": "Es la percepción de un panel en 2014, no un hecho cumplido."
          },
          {
            "consigna": "Eres analista de una cooperativa cafetera. Un informe dice que el Delphi de Acero (2015) tuvo una sola ronda. ¿Cuántas circulaciones hubo?",
            "opciones": [
              "Dos: junio y septiembre de 2014",
              "Una: junio de 2014",
              "Cuatro: una por foco"
            ],
            "correcta": 0,
            "retro": "Hubo dos circulaciones; la segunda llevó la síntesis del grupo."
          }
        ]
      },
      {
        "id": "pro-de-h05-delphi-o-abaco",
        "tipo": "hacer",
        "formato": "componente",
        "archivo": "piezas/h05-delphi-o-abaco.jsx",
        "nombre": "¿Delphi o ábaco?",
        "concepto": "prospectiva/delphi-vs-abaco",
        "subtema": "comparar",
        "orden": 10,
        "bases": [
          "prospectiva/delphi",
          "prospectiva/abaco-regnier"
        ],
        "casoDelDia": true,
        "sala": true,
        "dificultad": "medio",
        "fp": 25,
        "items": {
          "s1-roya": "año de llegada sin que el presidente arrastre: Delphi",
          "s2-organico": "ver el desacuerdo en una sesión: ábaco de Régnier",
          "s3-agua": "primero colores, luego convergencia: Delphi-Ábaco",
          "s4-pasante": "«el ábaco también busca consenso»: no (E-DE5)"
        },
        "preguntas": [
          {
            "consigna": "Eres analista de una cooperativa cafetera. La gerente quiere saber en qué año llegará la roya resistente, sin que el presidente del gremio arrastre a los demás. ¿Qué herramienta usas?",
            "opciones": [
              "El Delphi",
              "El ábaco de Régnier",
              "Una reunión abierta"
            ],
            "correcta": 0,
            "retro": "Expertos aislados en rondas anónimas: nadie se pliega al presidente."
          },
          {
            "consigna": "Eres analista de una cooperativa cafetera. La gerente quiere ver, en una sola reunión, en qué están en desacuerdo socios y expertos. ¿Qué herramienta usas?",
            "opciones": [
              "El ábaco de Régnier",
              "El Delphi",
              "Una encuesta única"
            ],
            "correcta": 0,
            "retro": "El ábaco muestra con colores dónde está el desacuerdo, en una sesión."
          },
          {
            "consigna": "Eres analista de una cooperativa cafetera. El pasante dice que el ábaco de Régnier también busca el consenso, solo que con colores. ¿Qué le respondes?",
            "opciones": [
              "No: el ábaco muestra el desacuerdo",
              "Sí: los dos buscan consenso",
              "Sí, en dos rondas anónimas"
            ],
            "correcta": 0,
            "retro": "El ábaco abre el debate; el Delphi es el que busca convergencia."
          }
        ]
      },
      {
        "id": "pro-de-h06-arregla-la-pregunta",
        "tipo": "hacer",
        "formato": "componente",
        "archivo": "piezas/h06-arregla-la-pregunta.jsx",
        "nombre": "Arregla la pregunta",
        "concepto": "prospectiva/limites-delphi",
        "subtema": "metodo",
        "orden": 12,
        "bases": [
          "prospectiva/rondas-delphi"
        ],
        "casoDelDia": true,
        "sala": true,
        "dificultad": "dificil",
        "fp": 50,
        "items": {
          "r1-doble": "pregunta doble (precio y fertilizante) → dos preguntas de un hecho (E-DE6)",
          "r2-vaga": "pregunta vaga («¿mejorará el futuro?») → precisa y cuantificable",
          "r3-dependiente": "pregunta que depende de otra respuesta → independiente"
        },
        "preguntas": [
          {
            "consigna": "Eres analista de una cooperativa cafetera y revisas el cuestionario de su Delphi. Dice: «¿Subirán el precio del café y el costo del fertilizante antes de 2035?». ¿Qué falla?",
            "opciones": [
              "Pide dos cosas a la vez",
              "Es demasiado corta",
              "Pregunta por el futuro"
            ],
            "correcta": 0,
            "retro": "Es doble: un experto no puede decir sí a una y no a la otra."
          },
          {
            "consigna": "Eres analista de una cooperativa cafetera y revisas su cuestionario Delphi. Dice: «¿Mejorará el futuro del café en la región?». ¿Cómo la arreglas?",
            "opciones": [
              "«¿En qué año la mitad de los socios venderá café con sello de calidad?»",
              "«¿Mejorará mucho el café de la región?»",
              "«¿Mejorarán la calidad, el precio y el clima?»"
            ],
            "correcta": 0,
            "retro": "Precisa y cuantificable: todos entienden lo mismo y se responde con un año."
          },
          {
            "consigna": "Eres analista de una cooperativa cafetera. Su cuestionario Delphi pregunta: «Si la variedad resistente llega en 2028, ¿en qué año la tendrá la mitad de las fincas?». ¿Qué regla de Godet rompe?",
            "opciones": [
              "Independencia: depende de otra respuesta",
              "Precisión: es vaga",
              "Ninguna: está bien"
            ],
            "correcta": 0,
            "retro": "Solo se responde sabiendo cuándo llega la variedad: no es independiente."
          }
        ]
      },
      {
        "id": "pro-de-h07-repaso",
        "tipo": "hacer",
        "formato": "componente",
        "archivo": "piezas/h07-repaso.jsx",
        "nombre": "Repaso mezclado T5–T8",
        "concepto": "prospectiva/hechos-portadores",
        "subtema": "resultados",
        "orden": 13,
        "bases": [
          "prospectiva/abaco-regnier",
          "prospectiva/plano-micmac",
          "prospectiva/delphi"
        ],
        "casoDelDia": false,
        "sala": true,
        "dificultad": "medio",
        "fp": 25,
        "items": {
          "r1-abaco": "T5: fila mezclada en el ábaco = divergencia",
          "r2-plano": "T6: influencia 9, dependencia 2 = entrada",
          "r3-actor": "T7: «el precio del café» no es actor (E-JA1)",
          "r4-delphi": "T8: videollamada con voto a mano alzada, una sesión = no es Delphi",
          "r5-umbral": "T8: umbral 75 %: entran 81 y 76, no 72",
          "r6-informe": "T8: «81 % = casi seguro» es error (E-DE4)"
        },
        "preguntas": [
          {
            "consigna": "Eres analista de una cooperativa cafetera. En un ábaco de Régnier, tres expertos ponen «muy en desacuerdo» y dos «muy de acuerdo» a un factor. ¿Qué muestra esa fila?",
            "opciones": [
              "Divergencia: hay que debatirlo",
              "Consenso a favor",
              "Consenso en contra"
            ],
            "correcta": 0,
            "retro": "El ábaco no busca acuerdo: muestra dónde está la divergencia."
          },
          {
            "consigna": "Eres analista de una cooperativa cafetera. Para el juego de actores, el pasante listó al comprador internacional, al gobierno local y «el precio del café». ¿Cuál no es actor?",
            "opciones": [
              "El precio del café",
              "El gobierno local",
              "El comprador internacional"
            ],
            "correcta": 0,
            "retro": "El precio es una variable: no tiene objetivos ni medios de acción."
          },
          {
            "consigna": "Eres analista de una cooperativa cafetera. Otra cooperativa reunió a 12 expertos por videollamada y votaron a mano alzada, en una sola sesión. ¿Es un Delphi?",
            "opciones": [
              "No: sin anonimato ni segunda ronda",
              "Sí: fue a distancia",
              "Sí: consultó a expertos"
            ],
            "correcta": 0,
            "retro": "A distancia no basta: el Delphi es anónimo y va en rondas."
          }
        ]
      }
    ]
  },
  "prospectiva/escenarios": {
    "materia": "prospectiva",
    "tema": "escenarios",
    "estado": "preparacion",
    "subtemas": [
      {
        "id": "escenarios",
        "nombre": "Qué es un escenario y sus tipos"
      },
      {
        "id": "construir",
        "nombre": "Construir escenarios: morfológico y ejes"
      },
      {
        "id": "probabilizar-elegir",
        "nombre": "Probabilizar y elegir la apuesta"
      }
    ],
    "piezas": [
      {
        "id": "pro-es-h01-cumple-las-cinco",
        "tipo": "hacer",
        "formato": "componente",
        "archivo": "piezas/h01-cumple-las-cinco.jsx",
        "nombre": "¿Cumple las cinco?",
        "concepto": "prospectiva/escenario",
        "subtema": "escenarios",
        "orden": 2,
        "bases": [
          "prospectiva/escenario-apuesta",
          "prospectiva/exploratoria-normativa"
        ],
        "casoDelDia": true,
        "sala": true,
        "dificultad": "medio",
        "fp": 25,
        "items": {
          "sin-camino": "solo la imagen final de 2035, sin hitos: le falta el camino (E-EC1)",
          "incoherente": "precio a la mitad, misma cantidad y ganancia doble: falla la coherencia",
          "inverosimil": "una cooperativa compra la mayor exportadora del mundo: falla la verosimilitud",
          "opaco": "«pasa algo que preferimos no explicar»: falla la transparencia"
        },
        "preguntas": [
          {
            "consigna": "Eres analista de prospectiva de una cooperativa cafetera. Un colega entrega su escenario: «En 2035 la cooperativa exporta café con marca propia». No dice nada más. ¿Qué le falta?",
            "opciones": [
              "El camino de hechos desde hoy hasta 2035",
              "Una cifra de ventas",
              "Nada: ya es un escenario"
            ],
            "correcta": 0,
            "retro": "Un escenario es la imagen futura más el camino que lleva a ella."
          },
          {
            "consigna": "Eres analista de prospectiva de una cooperativa cafetera. Un borrador dice: el precio cae a la mitad, se vende lo mismo y los socios ganan el doble. ¿Qué condición falla?",
            "opciones": [
              "Coherencia",
              "Pertinencia",
              "Transparencia"
            ],
            "correcta": 0,
            "retro": "Las hipótesis se contradicen: mitad de precio y misma venta no dan el doble."
          },
          {
            "consigna": "Eres analista de prospectiva de una cooperativa cafetera. Un borrador dice que en 2030 «pasa algo que preferimos no explicar» y las ventas se triplican. ¿Qué condición falla?",
            "opciones": [
              "Transparencia",
              "Verosimilitud",
              "Importancia"
            ],
            "correcta": 0,
            "retro": "Si un supuesto clave no se dice, nadie puede revisar el escenario."
          }
        ]
      },
      {
        "id": "pro-es-h02-que-tipo-es",
        "tipo": "hacer",
        "formato": "componente",
        "archivo": "piezas/h02-que-tipo-es.jsx",
        "nombre": "¿Qué tipo es?",
        "concepto": "prospectiva/tipos-escenarios",
        "subtema": "escenarios",
        "orden": 4,
        "bases": [
          "prospectiva/escenario",
          "prospectiva/exploratoria-normativa"
        ],
        "casoDelDia": true,
        "sala": true,
        "dificultad": "facil",
        "fp": 10,
        "items": {
          "igual": "si todo sigue como va: tendencial",
          "roya": "roya y sequía juntas: contrastado",
          "meta": "la junta describe la meta y traza el camino hacia atrás: normativo",
          "triple": "un comprador paga el triple: contrastado",
          "pasante": "tendencial que el pasante llama «el que queremos»: tendencial (E-EC2)",
          "temido": "parte de la cooperativa cerrada para evitarla: normativo"
        },
        "preguntas": [
          {
            "consigna": "Eres analista de prospectiva de una cooperativa cafetera. Un colega prolonga hasta 2035 lo que ya pasa: socios mayores y café sin marca. Dice: «Es el que queremos». ¿Qué tipo es?",
            "opciones": [
              "Tendencial",
              "Normativo",
              "Contrastado"
            ],
            "correcta": 0,
            "retro": "Prolonga el presente: es tendencial, aunque alguien diga que lo quiere."
          },
          {
            "consigna": "Eres analista de prospectiva de una cooperativa cafetera. La junta describe el café con marca propia que quiere en 2035 y traza el camino hacia atrás. ¿Qué tipo de escenario es?",
            "opciones": [
              "Normativo",
              "Tendencial",
              "Contrastado"
            ],
            "correcta": 0,
            "retro": "Parte de un futuro deseado y se construye hacia atrás: normativo."
          },
          {
            "consigna": "Eres analista de prospectiva de una cooperativa cafetera. Exploras a propósito un extremo: roya y sequía juntas se llevan casi toda la cosecha. ¿Qué tipo de escenario es?",
            "opciones": [
              "Contrastado",
              "Tendencial",
              "Normativo"
            ],
            "correcta": 0,
            "retro": "Explora un extremo, una ruptura: es contrastado."
          }
        ]
      },
      {
        "id": "pro-es-h03-cuantos-futuros",
        "tipo": "hacer",
        "formato": "componente",
        "archivo": "piezas/h03-cuantos-futuros.jsx",
        "nombre": "¿Cuántos futuros?",
        "concepto": "prospectiva/analisis-morfologico",
        "subtema": "construir",
        "orden": 6,
        "bases": [
          "prospectiva/escenario",
          "prospectiva/retos"
        ],
        "casoDelDia": true,
        "sala": true,
        "dificultad": "medio",
        "fp": 25,
        "items": {
          "total": "tabla 4 × 3: 3 × 3 × 3 × 3 = 81 (no 12, E-EC3)",
          "mas": "agregar «Heladas» al clima: 27 escenarios más",
          "quedan": "excluir precio bajo + expansión agresiva: 108 − 12 = 96"
        },
        "preguntas": [
          {
            "consigna": "Eres analista de prospectiva de una cooperativa cafetera. Tu tabla morfológica tiene 4 componentes con 3 configuraciones cada uno. ¿Cuántos escenarios salen?",
            "opciones": [
              "81",
              "12",
              "7"
            ],
            "correcta": 0,
            "retro": "Una casilla por fila y todas las combinaciones: 3 × 3 × 3 × 3 = 81."
          },
          {
            "consigna": "Eres analista de prospectiva de una cooperativa cafetera. Tu tabla tiene 3 componentes con 3 configuraciones: 27 escenarios. Agregas una configuración a uno. ¿Cuántos hay ahora?",
            "opciones": [
              "36",
              "28",
              "30"
            ],
            "correcta": 0,
            "retro": "3 × 3 × 4 = 36: la casilla nueva se combina con 9 caminos."
          },
          {
            "consigna": "Eres analista de prospectiva de una cooperativa cafetera. Tu tabla da 108 escenarios. Excluyes un par de casillas que deja fuera 12 caminos. ¿Cuántos escenarios quedan?",
            "opciones": [
              "96",
              "107",
              "12"
            ],
            "correcta": 0,
            "retro": "Se quitan todos los caminos que pasan por el par: 108 − 12 = 96."
          }
        ]
      },
      {
        "id": "pro-es-h04-encuentra-error",
        "tipo": "hacer",
        "formato": "componente",
        "archivo": "piezas/h04-encuentra-error.jsx",
        "nombre": "Encuentra el error",
        "concepto": "prospectiva/analisis-morfologico",
        "subtema": "construir",
        "orden": 7,
        "bases": [
          "prospectiva/escenario"
        ],
        "casoDelDia": true,
        "sala": true,
        "dificultad": "medio",
        "fp": 25,
        "items": {
          "suma": "3 + 3 + 3 + 3 = 12 en vez de 81 (E-EC3)",
          "coherentes": "«las 81 son coherentes»: faltan las exclusiones",
          "godet": "Godet 2.916: una configuración más suma 729, no 1"
        },
        "preguntas": [
          {
            "consigna": "Eres analista de prospectiva de una cooperativa cafetera. El pasante escribe: «4 componentes con 3 configuraciones: 3 + 3 + 3 + 3 = 12 escenarios». ¿Qué está mal?",
            "opciones": [
              "Se multiplica: son 81",
              "Se resta: son 0",
              "Nada: son 12"
            ],
            "correcta": 0,
            "retro": "Cada escenario toma una casilla por fila: 3 × 3 × 3 × 3 = 81."
          },
          {
            "consigna": "Eres analista de prospectiva de una cooperativa cafetera. El pasante dice que las 81 combinaciones de la tabla morfológica son todas coherentes. ¿Qué le respondes?",
            "opciones": [
              "Algunas se excluyen por incoherentes",
              "Sí: todas sirven igual",
              "Solo sirve la más probable"
            ],
            "correcta": 0,
            "retro": "Precio bajo con expansión agresiva no cabe: hay combinaciones que se excluyen."
          },
          {
            "consigna": "Eres analista de prospectiva de una cooperativa cafetera. Godet tiene 2.916 escenarios (729 × 4). El pasante agrega una configuración al último componente. ¿Cuántos escenarios más hay?",
            "opciones": [
              "729",
              "1",
              "4"
            ],
            "correcta": 0,
            "retro": "La casilla nueva se combina con los 729 caminos de los otros seis."
          }
        ]
      },
      {
        "id": "pro-es-h05-elige-tus-ejes",
        "tipo": "hacer",
        "formato": "componente",
        "archivo": "piezas/h05-elige-tus-ejes.jsx",
        "nombre": "Elige tus ejes",
        "concepto": "prospectiva/ejes-schwartz",
        "subtema": "construir",
        "orden": 9,
        "bases": [
          "prospectiva/tipos-escenarios",
          "prospectiva/imponderables"
        ],
        "casoDelDia": true,
        "sala": true,
        "dificultad": "dificil",
        "fp": 50,
        "items": {
          "eje": "segundo eje con el relevo: precio internacional (no la edad, tendencia firme; no el color de los sacos, poco importante) (E-EC4)",
          "depende": "precio internacional × precio de la tostadora: dependen, dos cuadrantes imposibles",
          "relato": "«se paga bien, no hay quién recoja»: precio alto · jóvenes se van"
        },
        "preguntas": [
          {
            "consigna": "Eres analista de prospectiva de una cooperativa cafetera y armas los ejes de Schwartz. Un colega propone como eje «la edad promedio de los socios sube», que ya se sabe que pasa. ¿Sirve?",
            "opciones": [
              "No: es tendencia firme, no incertidumbre",
              "Sí: es muy importante",
              "Sí, si se cruza con el precio"
            ],
            "correcta": 0,
            "retro": "Un eje necesita incertidumbre: lo que ya se sabe deja medio plano vacío."
          },
          {
            "consigna": "Eres analista de prospectiva de una cooperativa cafetera. Un colega cruza el precio internacional del café con el precio que paga la tostadora, que lo sigue. ¿Sirven esos ejes?",
            "opciones": [
              "No: dependen entre sí",
              "Sí: son dos precios inciertos",
              "Sí: dan cuatro cuadrantes"
            ],
            "correcta": 0,
            "retro": "Si un eje sigue al otro, dos de los cuatro espacios son imposibles."
          },
          {
            "consigna": "Eres analista de prospectiva de una cooperativa cafetera. Tus ejes son precio internacional y si los jóvenes vuelven al campo. ¿Cuántos espacios de futuro salen?",
            "opciones": [
              "4",
              "2",
              "8"
            ],
            "correcta": 0,
            "retro": "Dos ejes cruzados, cada uno con dos polos: cuatro espacios de futuro."
          }
        ]
      },
      {
        "id": "pro-es-h06-cual-apuestas",
        "tipo": "hacer",
        "formato": "componente",
        "archivo": "piezas/h06-cual-apuestas.jsx",
        "nombre": "¿Cuál apuestas?",
        "concepto": "prospectiva/escenario-apuesta-elegir",
        "subtema": "probabilizar-elegir",
        "orden": 12,
        "bases": [
          "prospectiva/smic",
          "prospectiva/escenario-apuesta"
        ],
        "casoDelDia": true,
        "sala": true,
        "dificultad": "medio",
        "fp": 25,
        "items": {
          "apuesta": "apuesta = Relevo con prima (15 %), no Prima sin manos (40 %) (E-EC6)",
          "smic": "«el SMIC le da 15 %: no va a pasar»: son probabilidades de expertos (E-EC5)",
          "cond": "si el precio sube, más jóvenes vuelven: la apuesta sube de 15 % a 27 %"
        },
        "preguntas": [
          {
            "consigna": "Eres analista de prospectiva de una cooperativa cafetera. El escenario más probable tiene 40 % pero deja la cooperativa sin relevo; el deseado y factible tiene 15 %. ¿Cuál es el escenario apuesta?",
            "opciones": [
              "El deseado y factible, de 15 %",
              "El más probable, de 40 %",
              "Ninguno hasta tener más datos"
            ],
            "correcta": 0,
            "retro": "La apuesta es el futuro deseable y factible que se elige construir."
          },
          {
            "consigna": "Eres analista de prospectiva de una cooperativa cafetera. La gerente dice: «el SMIC le da 15 % a nuestra apuesta, así que no va a pasar». ¿Qué le respondes?",
            "opciones": [
              "El SMIC da juicios de expertos; no dice qué pasará",
              "Tiene razón: cambiemos la apuesta",
              "Subamos el 15 %"
            ],
            "correcta": 0,
            "retro": "Son probabilidades subjetivas de expertos, y la apuesta se construye con acciones."
          },
          {
            "consigna": "Eres analista de prospectiva de una cooperativa cafetera. Los expertos dicen que si el precio sube, es más probable que los jóvenes vuelvan. ¿Qué le pasa a «precio alto y jóvenes que vuelven»?",
            "opciones": [
              "Se vuelve más probable",
              "No cambia",
              "Se vuelve menos probable"
            ],
            "correcta": 0,
            "retro": "Una hipótesis cambia la probabilidad de otra: es la probabilidad condicional del SMIC."
          }
        ]
      },
      {
        "id": "pro-es-h07-repaso",
        "tipo": "hacer",
        "formato": "componente",
        "archivo": "piezas/h07-repaso.jsx",
        "nombre": "Repaso mezclado T6–T9",
        "concepto": "prospectiva/escenario-apuesta-elegir",
        "subtema": "probabilizar-elegir",
        "orden": 13,
        "bases": [
          "prospectiva/retos",
          "prospectiva/alianzas-conflictos",
          "prospectiva/tipos-escenarios",
          "prospectiva/analisis-morfologico"
        ],
        "casoDelDia": true,
        "sala": true,
        "dificultad": "medio",
        "fp": 25,
        "items": {
          "m1": "T9: prolongar las ventas de hoy = tendencial",
          "m2": "T6: mucha influencia y mucha dependencia = enlace",
          "m3": "T9: 4 × 5 = 20 escenarios (no 9)",
          "m4": "T7: en la fase 6 la postura se pesa con la fuerza",
          "m5": "T8: Delphi = rondas anónimas con la síntesis del grupo",
          "m6": "T9: la apuesta es deseable y factible, no la más probable"
        },
        "preguntas": [
          {
            "consigna": "Eres analista de prospectiva de una cooperativa cafetera. En el plano MICMAC, la prima por calidad tiene mucha influencia y mucha dependencia. ¿En qué zona queda?",
            "opciones": [
              "Enlace",
              "Entrada",
              "Resultado"
            ],
            "correcta": 0,
            "retro": "Mueve mucho y la mueven mucho: es una variable de enlace, inestable."
          },
          {
            "consigna": "Eres analista de prospectiva de una cooperativa cafetera. Tu tabla morfológica tiene precio con 4 configuraciones y clima con 5. ¿Cuántos escenarios salen?",
            "opciones": [
              "20",
              "9",
              "5"
            ],
            "correcta": 0,
            "retro": "Cada precio va con cada clima: 4 × 5 = 20."
          },
          {
            "consigna": "Eres analista de prospectiva de una cooperativa cafetera. Consultas a 20 expertos sobre la roya en 2035. ¿Qué hace que la consulta sea un Delphi?",
            "opciones": [
              "Rondas anónimas viendo la síntesis del grupo",
              "Una reunión en sala",
              "Una sola encuesta"
            ],
            "correcta": 0,
            "retro": "Expertos aislados y rondas que muestran lo que respondió el grupo."
          }
        ]
      }
    ]
  },
  "prospectiva/estrategias": {
    "materia": "prospectiva",
    "tema": "estrategias",
    "estado": "preparacion",
    "subtemas": [
      {
        "id": "estrategias",
        "nombre": "Objetivos, árbol de pertinencia y multicriterio"
      },
      {
        "id": "plan-vigia",
        "nombre": "Plan vigía"
      },
      {
        "id": "cierre",
        "nombre": "Cierre del modelo"
      }
    ],
    "piezas": [
      {
        "id": "pro-et-h01-objetivo-meta-accion",
        "tipo": "hacer",
        "formato": "componente",
        "archivo": "piezas/h01-objetivo-meta-accion.jsx",
        "nombre": "¿Objetivo, meta o acción?",
        "concepto": "prospectiva/objetivos-metas",
        "subtema": "estrategias",
        "orden": 2,
        "bases": [
          "prospectiva/escenario-apuesta",
          "prospectiva/estrategia-plan"
        ],
        "casoDelDia": true,
        "sala": true,
        "dificultad": "facil",
        "fp": 10,
        "items": {
          "marca": "«vender café especial con marca propia»: objetivo",
          "toneladas": "«40 toneladas en 2030»: meta",
          "tostadora": "«comprar una tostadora»: acción",
          "relevo": "«lograr el relevo»: objetivo",
          "socios": "«30 % menores de 35 en 2032»: meta",
          "feria": "«llevar el café a la feria»: acción",
          "curso": "«curso a 20 jóvenes en marzo»: acción con cifras (E-ET1)",
          "calidad": "«mejorar la calidad»: objetivo sin cifra ni fecha (E-ET1)"
        },
        "preguntas": [
          {
            "consigna": "Eres analista de prospectiva de una cooperativa cafetera. La junta escribió: «Vender 40 toneladas de café con marca propia en 2030». ¿Qué es esa frase?",
            "opciones": [
              "Una meta",
              "Un objetivo",
              "Una acción"
            ],
            "correcta": 0,
            "retro": "Tiene número (40 t) y fecha (2030): el objetivo se volvió medible."
          },
          {
            "consigna": "Eres analista de prospectiva de una cooperativa cafetera. La junta escribió: «Dictar un curso de catación a 20 jóvenes en marzo». ¿Qué es esa frase?",
            "opciones": [
              "Una acción",
              "Una meta",
              "Un objetivo"
            ],
            "correcta": 0,
            "retro": "Aunque tenga cifra y fecha, dictar un curso es algo que se hace."
          },
          {
            "consigna": "Eres analista de prospectiva de una cooperativa cafetera. La junta escribió como meta: «Mejorar la calidad del café». ¿Qué le falta para ser meta?",
            "opciones": [
              "Un número y una fecha",
              "Un verbo de acción",
              "Nada: ya es una meta"
            ],
            "correcta": 0,
            "retro": "Sin cuánto ni para cuándo es un objetivo, no una meta."
          }
        ]
      },
      {
        "id": "pro-et-h02-arma-la-rama",
        "tipo": "hacer",
        "formato": "componente",
        "archivo": "piezas/h02-arma-la-rama.jsx",
        "nombre": "Arma la rama",
        "concepto": "prospectiva/arbol-pertinencia",
        "subtema": "estrategias",
        "orden": 4,
        "bases": [
          "prospectiva/objetivos-metas",
          "prospectiva/arbol-competencias"
        ],
        "casoDelDia": true,
        "sala": true,
        "dificultad": "medio",
        "fp": 25,
        "items": {
          "escuela": "«escuela de catación los sábados»: acción (nivel 4)",
          "relevo": "«lograr el relevo generacional»: objetivo (nivel 2)",
          "formar": "«formar a los jóvenes en el oficio»: medio (nivel 3)",
          "sillas": "«dos sillas jóvenes en la junta»: acción (nivel 4)",
          "voz": "«dar voz a los jóvenes»: medio (nivel 3)"
        },
        "preguntas": [
          {
            "consigna": "Eres analista de prospectiva de una cooperativa cafetera y armas su árbol de pertinencia: apuesta, objetivos, medios y acciones. ¿En qué nivel va «escuela de catación los sábados»?",
            "opciones": [
              "Acciones",
              "Medios",
              "Objetivos"
            ],
            "correcta": 0,
            "retro": "Es algo concreto que se hace: va abajo, en acciones."
          },
          {
            "consigna": "Eres analista de prospectiva de una cooperativa cafetera. En su árbol de pertinencia, «formar a los jóvenes en el oficio» cuelga del objetivo «lograr el relevo». ¿En qué nivel va?",
            "opciones": [
              "Medios",
              "Objetivos",
              "Finalidad"
            ],
            "correcta": 0,
            "retro": "Sirve al relevo y agrupa acciones como la escuela: es un medio."
          },
          {
            "consigna": "Eres analista de prospectiva de una cooperativa cafetera. ¿Qué va arriba del todo en su árbol de pertinencia?",
            "opciones": [
              "La finalidad: el escenario apuesta",
              "Las acciones del lunes",
              "Las competencias técnicas"
            ],
            "correcta": 0,
            "retro": "Se dibuja de arriba abajo: de la finalidad a las acciones."
          }
        ]
      },
      {
        "id": "pro-et-h03-encuentra-error",
        "tipo": "hacer",
        "formato": "componente",
        "archivo": "piezas/h03-encuentra-error.jsx",
        "nombre": "Encuentra el error",
        "concepto": "prospectiva/arbol-pertinencia",
        "subtema": "estrategias",
        "orden": 5,
        "bases": [
          "prospectiva/objetivos-metas",
          "prospectiva/arbol-competencias"
        ],
        "casoDelDia": true,
        "sala": true,
        "dificultad": "medio",
        "fp": 25,
        "items": {
          "subida": "«comprar una tostadora» puesto en objetivos: es acción (E-ET2)",
          "bajada": "«que los jóvenes se queden» puesto en acciones: es objetivo (E-ET2)",
          "nexo": "nexo entre dos medios del mismo nivel: sobra (Godet, ficha 12)"
        },
        "preguntas": [
          {
            "consigna": "Eres analista de prospectiva de una cooperativa cafetera. En el árbol de pertinencia, el pasante puso «comprar una tostadora» en el nivel de objetivos. ¿Dónde va?",
            "opciones": [
              "En acciones, debajo de un medio",
              "En la finalidad, arriba de todo",
              "Se queda en objetivos"
            ],
            "correcta": 0,
            "retro": "Comprar es algo que se hace: es una acción, no un objetivo."
          },
          {
            "consigna": "Eres analista de prospectiva de una cooperativa cafetera. En el árbol de pertinencia, el pasante unió con una línea dos medios del mismo nivel. ¿Qué haces?",
            "opciones": [
              "Quitar la línea: cada medio cuelga de su objetivo",
              "Dejarla: así se ve que se ayudan",
              "Subir uno de los dos a objetivos"
            ],
            "correcta": 0,
            "retro": "En el árbol de pertinencia no hay nexos entre nudos del mismo nivel."
          },
          {
            "consigna": "Eres analista de prospectiva de una cooperativa cafetera. En el árbol de pertinencia, el pasante puso «que los jóvenes se queden en el campo» entre las acciones. ¿Dónde va?",
            "opciones": [
              "En objetivos: es un resultado que se quiere lograr",
              "Se queda en acciones",
              "En medios, junto a «formar»"
            ],
            "correcta": 0,
            "retro": "Nadie «hace» que se queden el lunes: es lo que se quiere lograr."
          }
        ]
      },
      {
        "id": "pro-et-h04-calcula-el-puntaje",
        "tipo": "hacer",
        "formato": "componente",
        "archivo": "piezas/h04-calcula-el-puntaje.jsx",
        "nombre": "Calcula el puntaje",
        "concepto": "prospectiva/multicriterio",
        "subtema": "estrategias",
        "orden": 7,
        "bases": [
          "prospectiva/arbol-pertinencia",
          "prospectiva/igo",
          "precalculo/porcentaje"
        ],
        "casoDelDia": true,
        "sala": true,
        "dificultad": "medio",
        "fp": 25,
        "items": {
          "escuela-apuesta": "escuela con «Apuesta primero» (20/60/20): 4×0,2 + 5×0,6 + 3×0,2 = 4,4 (no 4, E-ET3)",
          "escuela-caja": "escuela con «Caja corta» (50/20/30): 3,9",
          "sillas-caja": "sillas jóvenes con «Caja corta»: 4,5; pasan al primer puesto (el orden cambia con la política)"
        },
        "preguntas": [
          {
            "consigna": "Eres analista de prospectiva de una cooperativa cafetera. Una acción saca 4, 5 y 3 en tres criterios que pesan 20 %, 60 % y 20 %. ¿Cuál es su puntaje?",
            "opciones": [
              "4,4",
              "4",
              "12"
            ],
            "correcta": 0,
            "retro": "4 × 0,2 + 5 × 0,6 + 3 × 0,2 = 4,4. Sin pesos daría 4."
          },
          {
            "consigna": "Eres analista de prospectiva de una cooperativa cafetera. Con la política «Apuesta primero» gana la escuela; con «Caja corta» ganan las sillas jóvenes. ¿Qué cambió?",
            "opciones": [
              "Los pesos de los criterios",
              "Las notas de cada acción",
              "Los criterios"
            ],
            "correcta": 0,
            "retro": "Una política es un juego de pesos: otros pesos, otro orden."
          },
          {
            "consigna": "Eres analista de prospectiva de una cooperativa cafetera. El pasante promedió las notas de cada acción sin mirar los pesos de la política. ¿Qué falla?",
            "opciones": [
              "Cada nota debe multiplicarse por su peso",
              "Nada: el promedio simple basta",
              "Debió sumar las notas sin dividir"
            ],
            "correcta": 0,
            "retro": "El multicriterio promedia con pesos: no todos los criterios valen igual."
          }
        ]
      },
      {
        "id": "pro-et-h05-senal-util",
        "tipo": "hacer",
        "formato": "componente",
        "archivo": "piezas/h05-senal-util.jsx",
        "nombre": "¿Señal útil?",
        "concepto": "prospectiva/plan-vigia",
        "subtema": "plan-vigia",
        "orden": 10,
        "bases": [
          "prospectiva/objetivos-metas",
          "prospectiva/imponderables"
        ],
        "casoDelDia": true,
        "sala": true,
        "dificultad": "medio",
        "fp": 25,
        "items": {
          "util": "elegir la señal conectada a la hipótesis «los jóvenes se van»",
          "entorno": "señal del entorno (prima internacional), no algo que Altomira controla",
          "cronograma": "una lista de fechas de acciones es un cronograma, no un plan vigía (E-ET5)",
          "actuar": "se encienden las señales: avisar y ajustar a tiempo, no seguir igual (E-ET6)"
        },
        "preguntas": [
          {
            "consigna": "Eres analista de prospectiva de una cooperativa cafetera. Su escenario alterno es «los jóvenes se van del campo». ¿Qué señal pones en el plan vigía?",
            "opciones": [
              "Jóvenes del municipio que se van a la ciudad cada año",
              "La fecha del curso de catación",
              "Las ventas de la tienda este mes"
            ],
            "correcta": 0,
            "retro": "Una señal útil se conecta con una hipótesis del escenario alterno."
          },
          {
            "consigna": "Eres analista de prospectiva de una cooperativa cafetera. El pasante entrega como plan vigía: «marzo, curso; junio, tostadora; septiembre, feria». ¿Qué entregó en realidad?",
            "opciones": [
              "Un cronograma de acciones",
              "Un plan vigía",
              "Un árbol de pertinencia"
            ],
            "correcta": 0,
            "retro": "Son fechas de lo que se hace; el plan vigía mira señales del entorno."
          },
          {
            "consigna": "Eres analista de prospectiva de una cooperativa cafetera. Dos señales del plan vigía se encienden: el escenario alterno se vuelve más probable. ¿Qué haces?",
            "opciones": [
              "Avisar a la junta y ajustar las estrategias",
              "Seguir el plan tal cual",
              "Borrar la apuesta y empezar de cero"
            ],
            "correcta": 0,
            "retro": "El plan vigía existe para corregir a tiempo, sin tirar todo."
          }
        ]
      },
      {
        "id": "pro-et-h06-repaso",
        "tipo": "hacer",
        "formato": "componente",
        "archivo": "piezas/h06-repaso.jsx",
        "nombre": "Repaso final T1–T10",
        "concepto": "prospectiva/cierre-modelo",
        "subtema": "cierre",
        "orden": 12,
        "bases": [
          "prospectiva/plan-vigia",
          "prospectiva/priorizar-acciones",
          "prospectiva/actitudes-futuro",
          "prospectiva/deliberada-emergente"
        ],
        "casoDelDia": false,
        "sala": true,
        "dificultad": "dificil",
        "fp": 50,
        "items": {
          "figura": "T1: el conspirador provoca el cambio que desea",
          "triangulo": "T1/T10: anticipación → apropiación → acción",
          "igo": "T5/ET4: acción con importancia y gobernabilidad altas = elemento de éxito (E-ET4)",
          "morfo": "T9: 2 × 3 × 4 = 24 escenarios (no 9)",
          "memo": "T10/ET3: promediar sin pesos (E-ET3)",
          "sorpresa": "ET6: ante una sorpresa se ajusta, no se tira ni se sigue igual (E-ET6)"
        },
        "preguntas": [
          {
            "consigna": "Eres analista de prospectiva de una cooperativa cafetera. La acción «dos sillas jóvenes en la junta» importa mucho para la apuesta y la cooperativa la decide sola. ¿Dónde cae en el IGO?",
            "opciones": [
              "Elementos de éxito: actuar ya",
              "Retos: vigilar y buscar aliados",
              "Menos urgentes: atender después"
            ],
            "correcta": 0,
            "retro": "Importancia alta y gobernabilidad alta: el IGO también ordena acciones."
          },
          {
            "consigna": "Eres analista de prospectiva de una cooperativa cafetera. ¿En qué orden se recorre el triángulo de Godet?",
            "opciones": [
              "Anticipación, apropiación, acción",
              "Acción, anticipación, apropiación",
              "Apropiación, acción, anticipación"
            ],
            "correcta": 0,
            "retro": "Primero se mira el futuro, la gente lo hace suyo y luego se actúa."
          },
          {
            "consigna": "Eres analista de prospectiva de una cooperativa cafetera. En 2031 llega una plaga que nadie previó. ¿Qué pasa con el plan estratégico?",
            "opciones": [
              "Se ajusta: lo emergente convive con lo deliberado",
              "Se tira y se empieza de cero",
              "Se sigue tal cual"
            ],
            "correcta": 0,
            "retro": "La estrategia aprende sobre la marcha; el plan vigía ayuda a ajustar."
          }
        ]
      }
    ]
  }
};

/* El código de cada pieza con formato «componente», cargado solo al abrirla. */
export const COMPONENTES = {
  "c1-des-a01-intervalos": () => import("../../temas/calculo-1/desigualdades/piezas/d1-intervalos.jsx"),
  "c1-des-h01-umbral": () => import("../../temas/calculo-1/desigualdades/piezas/h01-umbral.jsx"),
  "c1-des-a02-desigualdad-lineal": () => import("../../temas/calculo-1/desigualdades/piezas/d2-lineal.jsx"),
  "c1-des-a03-signo": () => import("../../temas/calculo-1/desigualdades/piezas/d3-signo.jsx"),
  "c1-des-h02-despeja": () => import("../../temas/calculo-1/desigualdades/piezas/h02-despeja.jsx"),
  "c1-des-h03-libreta": () => import("../../temas/calculo-1/desigualdades/piezas/h03-libreta.jsx"),
  "c1-des-a04-doble": () => import("../../temas/calculo-1/desigualdades/piezas/d4-doble.jsx"),
  "c1-des-h04-dos-topes": () => import("../../temas/calculo-1/desigualdades/piezas/h04-dos-topes.jsx"),
  "c1-des-a05-polinomial": () => import("../../temas/calculo-1/desigualdades/piezas/d5-polinomial.jsx"),
  "c1-des-h05-tabla-viva": () => import("../../temas/calculo-1/desigualdades/piezas/h05-tabla-viva.jsx"),
  "c1-des-a06-racional": () => import("../../temas/calculo-1/desigualdades/piezas/d6-racional.jsx"),
  "c1-des-h06-incluyo": () => import("../../temas/calculo-1/desigualdades/piezas/h06-incluyo.jsx"),
  "c1-des-a07-valor-absoluto": () => import("../../temas/calculo-1/desigualdades/piezas/d7-valor-absoluto.jsx"),
  "c1-des-a08-valor-absoluto-desigualdad": () => import("../../temas/calculo-1/desigualdades/piezas/d8-valor-absoluto-desigualdad.jsx"),
  "c1-des-h07-margen": () => import("../../temas/calculo-1/desigualdades/piezas/h07-margen.jsx"),
  "c1-des-a09-estrategia": () => import("../../temas/calculo-1/desigualdades/piezas/d9-estrategia.jsx"),
  "c1-des-h08-mezclado": () => import("../../temas/calculo-1/desigualdades/piezas/h08-mezclado.jsx"),
  "c1-rec-a01-plano-distancia": () => import("../../temas/calculo-1/rectas/piezas/r1-plano-distancia.jsx"),
  "c1-rec-a02-pendiente": () => import("../../temas/calculo-1/rectas/piezas/r2-pendiente.jsx"),
  "c1-rec-h01-mide-pendiente": () => import("../../temas/calculo-1/rectas/piezas/h01-mide-pendiente.jsx"),
  "c1-rec-a03-punto-pendiente": () => import("../../temas/calculo-1/rectas/piezas/r3-punto-pendiente.jsx"),
  "c1-rec-a04-pendiente-interseccion": () => import("../../temas/calculo-1/rectas/piezas/r4-pendiente-interseccion.jsx"),
  "c1-rec-h02-escribe-recta": () => import("../../temas/calculo-1/rectas/piezas/h02-escribe-recta.jsx"),
  "c1-rec-a05-paralelas-perpendiculares": () => import("../../temas/calculo-1/rectas/piezas/r5-paralelas-perpendiculares.jsx"),
  "c1-rec-h03-clasifica": () => import("../../temas/calculo-1/rectas/piezas/h03-clasifica.jsx"),
  "c1-rec-h04-libreta": () => import("../../temas/calculo-1/rectas/piezas/h04-libreta.jsx"),
  "c1-rec-a06-modelo-lineal": () => import("../../temas/calculo-1/rectas/piezas/r6-modelo-lineal.jsx"),
  "c1-rec-h05-lee-recta": () => import("../../temas/calculo-1/rectas/piezas/h05-lee-recta.jsx"),
  "c1-fun-a01-funcion": () => import("../../temas/calculo-1/funciones/piezas/u1-funcion.jsx"),
  "c1-fun-a02-representaciones": () => import("../../temas/calculo-1/funciones/piezas/u2-representaciones.jsx"),
  "c1-fun-h02-tabla-grafica": () => import("../../temas/calculo-1/funciones/piezas/h02-tabla-grafica.jsx"),
  "c1-fun-a03-dominio-rango": () => import("../../temas/calculo-1/funciones/piezas/u3-dominio-rango.jsx"),
  "c1-fun-h03-dominio-rango": () => import("../../temas/calculo-1/funciones/piezas/h03-dominio-rango.jsx"),
  "c1-fun-a04-notacion": () => import("../../temas/calculo-1/funciones/piezas/u4-notacion.jsx"),
  "c1-fun-h04-libreta": () => import("../../temas/calculo-1/funciones/piezas/h04-libreta.jsx"),
  "c1-fun-a05-recta-vertical": () => import("../../temas/calculo-1/funciones/piezas/u5-recta-vertical.jsx"),
  "c1-fun-h01-es-funcion": () => import("../../temas/calculo-1/funciones/piezas/h01-es-funcion.jsx"),
  "c1-fun-a06-por-secciones": () => import("../../temas/calculo-1/funciones/piezas/u6-por-secciones.jsx"),
  "c1-fun-h05-impuesto": () => import("../../temas/calculo-1/funciones/piezas/h05-impuesto.jsx"),
  "c1-fun-a07-simetria": () => import("../../temas/calculo-1/funciones/piezas/u7-simetria.jsx"),
  "c1-fun-a08-creciente": () => import("../../temas/calculo-1/funciones/piezas/u8-creciente.jsx"),
  "c1-fun-h06-lee-grafica": () => import("../../temas/calculo-1/funciones/piezas/h06-lee-grafica.jsx"),
  "c1-fun-a09-catalogo": () => import("../../temas/calculo-1/funciones/piezas/u9-catalogo.jsx"),
  "c1-fun-a10-modelo": () => import("../../temas/calculo-1/funciones/piezas/u10-modelo.jsx"),
  "c1-fun-h07-que-funcion": () => import("../../temas/calculo-1/funciones/piezas/h07-que-funcion.jsx"),
  "c1-tra-a01-vertical": () => import("../../temas/calculo-1/transformaciones/piezas/x1-vertical.jsx"),
  "c1-tra-a02-horizontal": () => import("../../temas/calculo-1/transformaciones/piezas/x2-horizontal.jsx"),
  "c1-tra-h01-mueve-curva": () => import("../../temas/calculo-1/transformaciones/piezas/h01-mueve-curva.jsx"),
  "c1-tra-h02-boceto": () => import("../../temas/calculo-1/transformaciones/piezas/h02-boceto.jsx"),
  "c1-tra-a03-reflexiones": () => import("../../temas/calculo-1/transformaciones/piezas/x3-reflexiones.jsx"),
  "c1-tra-a04-alargamiento-vertical": () => import("../../temas/calculo-1/transformaciones/piezas/x4-alargamiento-vertical.jsx"),
  "c1-tra-a05-alargamiento-horizontal": () => import("../../temas/calculo-1/transformaciones/piezas/x5-alargamiento-horizontal.jsx"),
  "c1-tra-h03-escribe-formula": () => import("../../temas/calculo-1/transformaciones/piezas/h03-escribe-formula.jsx"),
  "c1-tra-a06-combinar": () => import("../../temas/calculo-1/transformaciones/piezas/x6-combinar.jsx"),
  "c1-tra-h04-orden": () => import("../../temas/calculo-1/transformaciones/piezas/h04-orden.jsx"),
  "c1-tra-a07-composicion": () => import("../../temas/calculo-1/transformaciones/piezas/x7-composicion.jsx"),
  "c1-tra-h05-cadena": () => import("../../temas/calculo-1/transformaciones/piezas/h05-cadena.jsx"),
  "c1-tra-h06-que-paso": () => import("../../temas/calculo-1/transformaciones/piezas/h06-que-paso.jsx"),
  "c1-exp-a01-exponencial": () => import("../../temas/calculo-1/exponenciales-logaritmos/piezas/l1-exponencial.jsx"),
  "c1-exp-h01-crece-decrece": () => import("../../temas/calculo-1/exponenciales-logaritmos/piezas/h01-crece-decrece.jsx"),
  "c1-exp-a02-numero-e": () => import("../../temas/calculo-1/exponenciales-logaritmos/piezas/l2-numero-e.jsx"),
  "c1-exp-a03-inversa": () => import("../../temas/calculo-1/exponenciales-logaritmos/piezas/l3-inversa.jsx"),
  "c1-exp-h02-deshaz-maquina": () => import("../../temas/calculo-1/exponenciales-logaritmos/piezas/h02-deshaz-maquina.jsx"),
  "c1-exp-a04-logaritmo": () => import("../../temas/calculo-1/exponenciales-logaritmos/piezas/l4-logaritmo.jsx"),
  "c1-exp-h03-traduce": () => import("../../temas/calculo-1/exponenciales-logaritmos/piezas/h03-traduce.jsx"),
  "c1-exp-a05-leyes": () => import("../../temas/calculo-1/exponenciales-logaritmos/piezas/l5-leyes.jsx"),
  "c1-exp-h04-encuentra-error": () => import("../../temas/calculo-1/exponenciales-logaritmos/piezas/h04-encuentra-error.jsx"),
  "c1-exp-a06-ln": () => import("../../temas/calculo-1/exponenciales-logaritmos/piezas/l6-ln.jsx"),
  "c1-exp-a07-ecuacion-exponencial": () => import("../../temas/calculo-1/exponenciales-logaritmos/piezas/l7-ecuacion-exponencial.jsx"),
  "c1-exp-h05-cuando-duplica": () => import("../../temas/calculo-1/exponenciales-logaritmos/piezas/h05-cuando-duplica.jsx"),
  "c1-exp-a08-ecuacion-logaritmica": () => import("../../temas/calculo-1/exponenciales-logaritmos/piezas/l8-ecuacion-logaritmica.jsx"),
  "c1-exp-h06-sirve-solucion": () => import("../../temas/calculo-1/exponenciales-logaritmos/piezas/h06-sirve-solucion.jsx"),
  "c1-exp-a09-crecimiento": () => import("../../temas/calculo-1/exponenciales-logaritmos/piezas/l9-crecimiento.jsx"),
  "c1-exp-h07-mezclado": () => import("../../temas/calculo-1/exponenciales-logaritmos/piezas/h07-mezclado.jsx"),
  "c1-int-a01-simple-compuesto": () => import("../../temas/calculo-1/interes-compuesto/piezas/i1-simple-compuesto.jsx"),
  "c1-int-a02-formula": () => import("../../temas/calculo-1/interes-compuesto/piezas/i2-formula.jsx"),
  "c1-int-h01-cuanto-se-debe": () => import("../../temas/calculo-1/interes-compuesto/piezas/h01-cuanto-se-debe.jsx"),
  "c1-int-h02-encuentra-error": () => import("../../temas/calculo-1/interes-compuesto/piezas/h02-encuentra-error.jsx"),
  "c1-int-a03-continua": () => import("../../temas/calculo-1/interes-compuesto/piezas/i3-continua.jsx"),
  "c1-int-h03-techo": () => import("../../temas/calculo-1/interes-compuesto/piezas/h03-techo.jsx"),
  "c1-int-a04-despejar": () => import("../../temas/calculo-1/interes-compuesto/piezas/i4-despejar.jsx"),
  "c1-int-h04-cuando-duplica": () => import("../../temas/calculo-1/interes-compuesto/piezas/h04-cuando-duplica.jsx"),
  "c1-int-a05-tasa-efectiva": () => import("../../temas/calculo-1/interes-compuesto/piezas/i5-tasa-efectiva.jsx"),
  "c1-int-h05-que-prestamo": () => import("../../temas/calculo-1/interes-compuesto/piezas/h05-que-prestamo.jsx"),
  "c1-lim-a01-limite": () => import("../../temas/calculo-1/limites/piezas/m1-limite.jsx"),
  "c1-lim-a02-laterales": () => import("../../temas/calculo-1/limites/piezas/m2-laterales.jsx"),
  "c1-lim-h01-lee-limite": () => import("../../temas/calculo-1/limites/piezas/h01-lee-limite.jsx"),
  "c1-lim-h02-encuentra-error": () => import("../../temas/calculo-1/limites/piezas/h02-encuentra-error.jsx"),
  "c1-lim-a03-infinito": () => import("../../temas/calculo-1/limites/piezas/m3-infinito.jsx"),
  "c1-lim-a04-leyes": () => import("../../temas/calculo-1/limites/piezas/m4-leyes.jsx"),
  "c1-lim-a05-factorizar": () => import("../../temas/calculo-1/limites/piezas/m5-factorizar.jsx"),
  "c1-lim-a06-racionalizar": () => import("../../temas/calculo-1/limites/piezas/m6-racionalizar.jsx"),
  "c1-lim-h03-destapa": () => import("../../temas/calculo-1/limites/piezas/h03-destapa.jsx"),
  "c1-lim-a07-al-infinito": () => import("../../temas/calculo-1/limites/piezas/m7-al-infinito.jsx"),
  "c1-lim-a08-grados": () => import("../../temas/calculo-1/limites/piezas/m8-grados.jsx"),
  "c1-lim-h04-asintotas": () => import("../../temas/calculo-1/limites/piezas/h04-asintotas.jsx"),
  "c1-lim-a09-estrategia": () => import("../../temas/calculo-1/limites/piezas/m9-estrategia.jsx"),
  "c1-lim-h05-que-tecnica": () => import("../../temas/calculo-1/limites/piezas/h05-que-tecnica.jsx"),
  "c1-lim-h06-cierre": () => import("../../temas/calculo-1/limites/piezas/h06-cierre.jsx"),
  "c1-der-a01-tasa-promedio": () => import("../../temas/calculo-1/derivada/piezas/v1-tasa-promedio.jsx"),
  "c1-der-h01-tasa-promedio": () => import("../../temas/calculo-1/derivada/piezas/h01-tasa-promedio.jsx"),
  "c1-der-a02-tangente": () => import("../../temas/calculo-1/derivada/piezas/v2-tangente.jsx"),
  "c1-der-a03-definicion": () => import("../../temas/calculo-1/derivada/piezas/v3-definicion.jsx"),
  "c1-der-h02-deriva-definicion": () => import("../../temas/calculo-1/derivada/piezas/h02-deriva-definicion.jsx"),
  "c1-der-a04-interpretacion": () => import("../../temas/calculo-1/derivada/piezas/v4-interpretacion.jsx"),
  "c1-der-h03-que-dice": () => import("../../temas/calculo-1/derivada/piezas/h03-que-dice.jsx"),
  "c1-der-a05-derivada-funcion": () => import("../../temas/calculo-1/derivada/piezas/v5-derivada-funcion.jsx"),
  "c1-der-h04-empareja": () => import("../../temas/calculo-1/derivada/piezas/h04-empareja.jsx"),
  "c1-der-a06-derivabilidad": () => import("../../temas/calculo-1/derivada/piezas/v6-derivabilidad.jsx"),
  "c1-der-h05-derivable": () => import("../../temas/calculo-1/derivada/piezas/h05-derivable.jsx"),
  "c1-reg-a01-potencia": () => import("../../temas/calculo-1/reglas-derivacion/piezas/g1-potencia.jsx"),
  "c1-reg-a02-exponencial": () => import("../../temas/calculo-1/reglas-derivacion/piezas/g2-exponencial.jsx"),
  "c1-reg-h01-deriva-rapido": () => import("../../temas/calculo-1/reglas-derivacion/piezas/h01-deriva-rapido.jsx"),
  "c1-reg-a03-producto": () => import("../../temas/calculo-1/reglas-derivacion/piezas/g3-producto.jsx"),
  "c1-reg-h02-error-producto": () => import("../../temas/calculo-1/reglas-derivacion/piezas/h02-error-producto.jsx"),
  "c1-reg-a04-cociente": () => import("../../temas/calculo-1/reglas-derivacion/piezas/g4-cociente.jsx"),
  "c1-reg-h03-producto-cociente": () => import("../../temas/calculo-1/reglas-derivacion/piezas/h03-producto-cociente.jsx"),
  "c1-reg-a05-trigonometricas": () => import("../../temas/calculo-1/reglas-derivacion/piezas/g5-trigonometricas.jsx"),
  "c1-reg-a06-cadena": () => import("../../temas/calculo-1/reglas-derivacion/piezas/g6-cadena.jsx"),
  "c1-reg-h04-afuera-adentro": () => import("../../temas/calculo-1/reglas-derivacion/piezas/h04-afuera-adentro.jsx"),
  "c1-reg-h05-error-cadena": () => import("../../temas/calculo-1/reglas-derivacion/piezas/h05-error-cadena.jsx"),
  "c1-reg-a07-implicita": () => import("../../temas/calculo-1/reglas-derivacion/piezas/g7-implicita.jsx"),
  "c1-reg-h06-y-escondida": () => import("../../temas/calculo-1/reglas-derivacion/piezas/h06-y-escondida.jsx"),
  "c1-reg-a08-logaritmo": () => import("../../temas/calculo-1/reglas-derivacion/piezas/g8-logaritmo.jsx"),
  "c1-reg-a09-estrategia": () => import("../../temas/calculo-1/reglas-derivacion/piezas/g9-estrategia.jsx"),
  "c1-reg-h07-que-regla": () => import("../../temas/calculo-1/reglas-derivacion/piezas/h07-que-regla.jsx"),
  "c1-reg-h08-mezclado": () => import("../../temas/calculo-1/reglas-derivacion/piezas/h08-mezclado.jsx"),
  "c1-raz-a01-razon": () => import("../../temas/calculo-1/razones-de-cambio/piezas/z1-razon.jsx"),
  "c1-raz-h01-ritmo": () => import("../../temas/calculo-1/razones-de-cambio/piezas/h01-ritmo.jsx"),
  "c1-raz-a02-costo-marginal": () => import("../../temas/calculo-1/razones-de-cambio/piezas/z2-costo-marginal.jsx"),
  "c1-raz-h02-uno-mas": () => import("../../temas/calculo-1/razones-de-cambio/piezas/h02-uno-mas.jsx"),
  "c1-raz-a03-utilidad-marginal": () => import("../../temas/calculo-1/razones-de-cambio/piezas/z3-utilidad-marginal.jsx"),
  "c1-raz-a04-promedio": () => import("../../temas/calculo-1/razones-de-cambio/piezas/z4-promedio.jsx"),
  "c1-raz-h03-encuentra-error": () => import("../../temas/calculo-1/razones-de-cambio/piezas/h03-encuentra-error.jsx"),
  "c1-raz-a05-leer-tasa": () => import("../../temas/calculo-1/razones-de-cambio/piezas/z5-leer-tasa.jsx"),
  "c1-raz-h04-frase": () => import("../../temas/calculo-1/razones-de-cambio/piezas/h04-frase.jsx"),
  "c1-raz-h05-cual-costo": () => import("../../temas/calculo-1/razones-de-cambio/piezas/h05-cual-costo.jsx"),
  "c1-opt-a01-extremos": () => import("../../temas/calculo-1/optimizacion/piezas/o1-extremos.jsx"),
  "c1-opt-a02-intervalo-cerrado": () => import("../../temas/calculo-1/optimizacion/piezas/o2-intervalo-cerrado.jsx"),
  "c1-opt-h01-encuentra-maximo": () => import("../../temas/calculo-1/optimizacion/piezas/h01-encuentra-maximo.jsx"),
  "c1-opt-h02-encuentra-error": () => import("../../temas/calculo-1/optimizacion/piezas/h02-encuentra-error.jsx"),
  "c1-opt-a03-crece-decrece": () => import("../../temas/calculo-1/optimizacion/piezas/o3-crece-decrece.jsx"),
  "c1-opt-a04-concavidad": () => import("../../temas/calculo-1/optimizacion/piezas/o4-concavidad.jsx"),
  "c1-opt-a05-segunda-derivada": () => import("../../temas/calculo-1/optimizacion/piezas/o5-segunda-derivada.jsx"),
  "c1-opt-h03-empareja": () => import("../../temas/calculo-1/optimizacion/piezas/h03-empareja.jsx"),
  "c1-opt-a06-lhospital": () => import("../../temas/calculo-1/optimizacion/piezas/o6-lhospital.jsx"),
  "c1-opt-h04-lhospital": () => import("../../temas/calculo-1/optimizacion/piezas/h04-lhospital.jsx"),
  "c1-opt-a07-trazado": () => import("../../temas/calculo-1/optimizacion/piezas/o7-trazado.jsx"),
  "c1-opt-a08-optimizacion": () => import("../../temas/calculo-1/optimizacion/piezas/o8-optimizacion.jsx"),
  "c1-opt-h05-tasa-recaudo": () => import("../../temas/calculo-1/optimizacion/piezas/h05-tasa-recaudo.jsx"),
  "c1-opt-a09-aversion-riesgo": () => import("../../temas/calculo-1/optimizacion/piezas/o9-aversion-riesgo.jsx"),
  "c1-opt-h06-averso": () => import("../../temas/calculo-1/optimizacion/piezas/h06-averso.jsx"),
  "c1-opt-h07-repaso-final": () => import("../../temas/calculo-1/optimizacion/piezas/h07-repaso-final.jsx"),
  "pc-nre-a01-enteros": () => import("../../temas/precalculo/numeros-reales/piezas/n1-enteros.jsx"),
  "pc-nre-a02-signos": () => import("../../temas/precalculo/numeros-reales/piezas/n2-signos.jsx"),
  "pc-nre-a03-potencias": () => import("../../temas/precalculo/numeros-reales/piezas/n3-potencias.jsx"),
  "pc-nre-a04-jerarquia": () => import("../../temas/precalculo/numeros-reales/piezas/n4-jerarquia.jsx"),
  "pc-nre-a05-divisibilidad": () => import("../../temas/precalculo/numeros-reales/piezas/n5-divisibilidad.jsx"),
  "pc-nre-a06-factores-primos": () => import("../../temas/precalculo/numeros-reales/piezas/n6-factores-primos.jsx"),
  "pc-nre-a07-mcd-mcm": () => import("../../temas/precalculo/numeros-reales/piezas/n7-mcd-mcm.jsx"),
  "pc-nre-a08-racionales": () => import("../../temas/precalculo/numeros-reales/piezas/n8-racionales.jsx"),
  "pc-nre-a09-suma-fracciones": () => import("../../temas/precalculo/numeros-reales/piezas/n9-suma-fracciones.jsx"),
  "pc-nre-a10-producto-fracciones": () => import("../../temas/precalculo/numeros-reales/piezas/n10-producto-fracciones.jsx"),
  "pc-nre-a11-fracciones-combinadas": () => import("../../temas/precalculo/numeros-reales/piezas/n11-fracciones-combinadas.jsx"),
  "pc-nre-a12-irracionales": () => import("../../temas/precalculo/numeros-reales/piezas/n12-irracionales.jsx"),
  "pc-nre-a13-conjuntos": () => import("../../temas/precalculo/numeros-reales/piezas/n13-conjuntos.jsx"),
  "pc-nre-a14-propiedades": () => import("../../temas/precalculo/numeros-reales/piezas/n14-propiedades.jsx"),
  "pc-num-h01-ordena-saldos": () => import("../../temas/precalculo/numeros-reales/piezas/h01-ordena-saldos.jsx"),
  "pc-num-h02-saldo-final": () => import("../../temas/precalculo/numeros-reales/piezas/h02-saldo-final.jsx"),
  "pc-num-h03-tira-sumadora": () => import("../../temas/precalculo/numeros-reales/piezas/h03-tira-sumadora.jsx"),
  "pc-num-h04-que-va-primero": () => import("../../temas/precalculo/numeros-reales/piezas/h04-que-va-primero.jsx"),
  "pc-num-h05-primos": () => import("../../temas/precalculo/numeros-reales/piezas/h05-primos.jsx"),
  "pc-num-h06-cumbre": () => import("../../temas/precalculo/numeros-reales/piezas/h06-cumbre.jsx"),
  "pc-num-h07-cual-mayor": () => import("../../temas/precalculo/numeros-reales/piezas/h07-cual-mayor.jsx"),
  "pc-num-h08-reparto": () => import("../../temas/precalculo/numeros-reales/piezas/h08-reparto.jsx"),
  "pc-num-h09-combinada": () => import("../../temas/precalculo/numeros-reales/piezas/h09-combinada.jsx"),
  "pc-num-h10-conjunto": () => import("../../temas/precalculo/numeros-reales/piezas/h10-conjunto.jsx"),
  "pc-num-h11-sello": () => import("../../temas/precalculo/numeros-reales/piezas/h11-sello.jsx"),
  "pc-num-h12-repaso": () => import("../../temas/precalculo/numeros-reales/piezas/h12-repaso.jsx"),
  "pc-ea-a01-expresion": () => import("../../temas/precalculo/expresiones-algebraicas/piezas/a01-expresion.jsx"),
  "pc-ea-a02-evaluar": () => import("../../temas/precalculo/expresiones-algebraicas/piezas/a02-evaluar.jsx"),
  "pc-ea-a03-polinomios": () => import("../../temas/precalculo/expresiones-algebraicas/piezas/a03-polinomios.jsx"),
  "pc-ea-a04-semejantes": () => import("../../temas/precalculo/expresiones-algebraicas/piezas/a04-semejantes.jsx"),
  "pc-ea-a05-suma-resta": () => import("../../temas/precalculo/expresiones-algebraicas/piezas/a05-suma-resta.jsx"),
  "pc-ea-a06-igual-base": () => import("../../temas/precalculo/expresiones-algebraicas/piezas/a06-igual-base.jsx"),
  "pc-ea-a07-potencia-potencia": () => import("../../temas/precalculo/expresiones-algebraicas/piezas/a07-potencia-potencia.jsx"),
  "pc-ea-a08-exponente-cero-negativo": () => import("../../temas/precalculo/expresiones-algebraicas/piezas/a08-exponente-cero-negativo.jsx"),
  "pc-ea-a09-potencia-suma": () => import("../../temas/precalculo/expresiones-algebraicas/piezas/a09-potencia-suma.jsx"),
  "pc-ea-a10-simplificar-exponentes": () => import("../../temas/precalculo/expresiones-algebraicas/piezas/a10-simplificar-exponentes.jsx"),
  "pc-ea-a11-exponentes-fraccionarios": () => import("../../temas/precalculo/expresiones-algebraicas/piezas/a11-exponentes-fraccionarios.jsx"),
  "pc-ea-h01-cuanto-cuesta": () => import("../../temas/precalculo/expresiones-algebraicas/piezas/h01-cuanto-cuesta.jsx"),
  "pc-ea-h02-receta": () => import("../../temas/precalculo/expresiones-algebraicas/piezas/h02-receta.jsx"),
  "pc-ea-h03-semejantes": () => import("../../temas/precalculo/expresiones-algebraicas/piezas/h03-semejantes.jsx"),
  "pc-ea-h04-resta-presupuestos": () => import("../../temas/precalculo/expresiones-algebraicas/piezas/h04-resta-presupuestos.jsx"),
  "pc-ea-h05-resta-pasante": () => import("../../temas/precalculo/expresiones-algebraicas/piezas/h05-resta-pasante.jsx"),
  "pc-ea-h06-cuanto-vale": () => import("../../temas/precalculo/expresiones-algebraicas/piezas/h06-cuanto-vale.jsx"),
  "pc-ea-h07-libreta-exponentes": () => import("../../temas/precalculo/expresiones-algebraicas/piezas/h07-libreta-exponentes.jsx"),
  "pc-ea-h08-igual-o-distinto": () => import("../../temas/precalculo/expresiones-algebraicas/piezas/h08-igual-o-distinto.jsx"),
  "pc-ea-h09-simplifica": () => import("../../temas/precalculo/expresiones-algebraicas/piezas/h09-simplifica.jsx"),
  "pc-ea-h10-repaso": () => import("../../temas/precalculo/expresiones-algebraicas/piezas/h10-repaso.jsx"),
  "pc-po-a01-producto-monomios": () => import("../../temas/precalculo/polinomios/piezas/a01-producto-monomios.jsx"),
  "pc-po-a02-monomio-por-polinomio": () => import("../../temas/precalculo/polinomios/piezas/a02-monomio-por-polinomio.jsx"),
  "pc-po-a03-polinomio-por-polinomio": () => import("../../temas/precalculo/polinomios/piezas/a03-polinomio-por-polinomio.jsx"),
  "pc-po-a04-cuadrado-binomio": () => import("../../temas/precalculo/polinomios/piezas/a04-cuadrado-binomio.jsx"),
  "pc-po-h01-reparte": () => import("../../temas/precalculo/polinomios/piezas/h01-reparte.jsx"),
  "pc-po-h02-ingreso": () => import("../../temas/precalculo/polinomios/piezas/h02-ingreso.jsx"),
  "pc-po-h03-cuentas-pasante": () => import("../../temas/precalculo/polinomios/piezas/h03-cuentas-pasante.jsx"),
  "pc-po-h04-que-notable": () => import("../../temas/precalculo/polinomios/piezas/h04-que-notable.jsx"),
  "pc-po-h05-cuadrado-stand": () => import("../../temas/precalculo/polinomios/piezas/h05-cuadrado-stand.jsx"),
  "pc-po-h06-desarrolla": () => import("../../temas/precalculo/polinomios/piezas/h06-desarrolla.jsx"),
  "pc-po-h07-costo-promedio": () => import("../../temas/precalculo/polinomios/piezas/h07-costo-promedio.jsx"),
  "pc-po-h08-division-larga": () => import("../../temas/precalculo/polinomios/piezas/h08-division-larga.jsx"),
  "pc-po-h09-esta-bien": () => import("../../temas/precalculo/polinomios/piezas/h09-esta-bien.jsx"),
  "pc-po-a05-suma-por-diferencia": () => import("../../temas/precalculo/polinomios/piezas/a05-suma-por-diferencia.jsx"),
  "pc-po-a06-cubo-binomio": () => import("../../temas/precalculo/polinomios/piezas/a06-cubo-binomio.jsx"),
  "pc-po-a07-productos-notables": () => import("../../temas/precalculo/polinomios/piezas/a07-productos-notables.jsx"),
  "pc-po-a08-polinomio-entre-monomio": () => import("../../temas/precalculo/polinomios/piezas/a08-polinomio-entre-monomio.jsx"),
  "pc-po-a09-division-larga": () => import("../../temas/precalculo/polinomios/piezas/a09-division-larga.jsx"),
  "pc-po-a10-algoritmo-division": () => import("../../temas/precalculo/polinomios/piezas/a10-algoritmo-division.jsx"),
  "pc-fac-a01-que-es": () => import("../../temas/precalculo/factorizacion/piezas/a01-que-es.jsx"),
  "pc-fac-a02-factor-comun": () => import("../../temas/precalculo/factorizacion/piezas/a02-factor-comun.jsx"),
  "pc-fac-a03-agrupacion": () => import("../../temas/precalculo/factorizacion/piezas/a03-agrupacion.jsx"),
  "pc-fac-a04-diferencia-cuadrados": () => import("../../temas/precalculo/factorizacion/piezas/a04-diferencia-cuadrados.jsx"),
  "pc-fac-a05-cuadrado-perfecto": () => import("../../temas/precalculo/factorizacion/piezas/a05-cuadrado-perfecto.jsx"),
  "pc-fac-a06-trinomio-simple": () => import("../../temas/precalculo/factorizacion/piezas/a06-trinomio-simple.jsx"),
  "pc-fac-a07-trinomio-ac": () => import("../../temas/precalculo/factorizacion/piezas/a07-trinomio-ac.jsx"),
  "pc-fac-a08-cubos": () => import("../../temas/precalculo/factorizacion/piezas/a08-cubos.jsx"),
  "pc-fac-a09-estrategia": () => import("../../temas/precalculo/factorizacion/piezas/a09-estrategia.jsx"),
  "pc-fac-a10-producto-cero": () => import("../../temas/precalculo/factorizacion/piezas/a10-producto-cero.jsx"),
  "pc-fac-a11-fracciones": () => import("../../temas/precalculo/factorizacion/piezas/a11-fracciones.jsx"),
  "pc-fac-h01-producto-o-suma": () => import("../../temas/precalculo/factorizacion/piezas/h01-producto-o-suma.jsx"),
  "pc-fac-h02-factor-comun": () => import("../../temas/precalculo/factorizacion/piezas/h02-factor-comun.jsx"),
  "pc-fac-h03-libreta-errores": () => import("../../temas/precalculo/factorizacion/piezas/h03-libreta-errores.jsx"),
  "pc-fac-h04-dos-grupos": () => import("../../temas/precalculo/factorizacion/piezas/h04-dos-grupos.jsx"),
  "pc-fac-h05-cual-patron": () => import("../../temas/precalculo/factorizacion/piezas/h05-cual-patron.jsx"),
  "pc-fac-h06-piso-cuadrado": () => import("../../temas/precalculo/factorizacion/piezas/h06-piso-cuadrado.jsx"),
  "pc-fac-h07-par-que-cuadra": () => import("../../temas/precalculo/factorizacion/piezas/h07-par-que-cuadra.jsx"),
  "pc-fac-h08-metodo-ac": () => import("../../temas/precalculo/factorizacion/piezas/h08-metodo-ac.jsx"),
  "pc-fac-h09-hasta-el-fondo": () => import("../../temas/precalculo/factorizacion/piezas/h09-hasta-el-fondo.jsx"),
  "pc-fac-h10-producto-cero": () => import("../../temas/precalculo/factorizacion/piezas/h10-producto-cero.jsx"),
  "pc-fac-h11-se-cancela": () => import("../../temas/precalculo/factorizacion/piezas/h11-se-cancela.jsx"),
  "pc-fac-h12-repaso-mezclado": () => import("../../temas/precalculo/factorizacion/piezas/h12-repaso-mezclado.jsx"),
  "pc-fr-a01-expresion-racional": () => import("../../temas/precalculo/expresiones-racionales/piezas/a01-expresion-racional.jsx"),
  "pc-fr-h01-valores-prohibidos": () => import("../../temas/precalculo/expresiones-racionales/piezas/h01-valores-prohibidos.jsx"),
  "pc-fr-a03-multiplicar": () => import("../../temas/precalculo/expresiones-racionales/piezas/a03-multiplicar.jsx"),
  "pc-fr-a04-dividir": () => import("../../temas/precalculo/expresiones-racionales/piezas/a04-dividir.jsx"),
  "pc-fr-a05-mismo-denominador": () => import("../../temas/precalculo/expresiones-racionales/piezas/a05-mismo-denominador.jsx"),
  "pc-fr-a06-comun-denominador": () => import("../../temas/precalculo/expresiones-racionales/piezas/a06-comun-denominador.jsx"),
  "pc-fr-a07-distinto-denominador": () => import("../../temas/precalculo/expresiones-racionales/piezas/a07-distinto-denominador.jsx"),
  "pc-fr-a08-errores-reparto": () => import("../../temas/precalculo/expresiones-racionales/piezas/a08-errores-reparto.jsx"),
  "pc-fr-a09-fraccion-compleja": () => import("../../temas/precalculo/expresiones-racionales/piezas/a09-fraccion-compleja.jsx"),
  "pc-fr-h03-costo-delegado": () => import("../../temas/precalculo/expresiones-racionales/piezas/h03-costo-delegado.jsx"),
  "pc-fr-h04-libreta-division": () => import("../../temas/precalculo/expresiones-racionales/piezas/h04-libreta-division.jsx"),
  "pc-fr-h05-menos-reparte": () => import("../../temas/precalculo/expresiones-racionales/piezas/h05-menos-reparte.jsx"),
  "pc-fr-h06-denominador-comun": () => import("../../temas/precalculo/expresiones-racionales/piezas/h06-denominador-comun.jsx"),
  "pc-fr-h07-traductores": () => import("../../temas/precalculo/expresiones-racionales/piezas/h07-traductores.jsx"),
  "pc-fr-h08-igual-distinto": () => import("../../temas/precalculo/expresiones-racionales/piezas/h08-igual-distinto.jsx"),
  "pc-fr-h09-fraccion-compleja": () => import("../../temas/precalculo/expresiones-racionales/piezas/h09-fraccion-compleja.jsx"),
  "pc-fr-h10-repaso": () => import("../../temas/precalculo/expresiones-racionales/piezas/h10-repaso.jsx"),
  "pc-ec-a01-resolver": () => import("../../temas/precalculo/ecuaciones/piezas/a01-resolver.jsx"),
  "pc-ec-a02-lineales": () => import("../../temas/precalculo/ecuaciones/piezas/a02-lineales.jsx"),
  "pc-ec-a03-fracciones": () => import("../../temas/precalculo/ecuaciones/piezas/a03-fracciones.jsx"),
  "pc-ec-a04-casos-especiales": () => import("../../temas/precalculo/ecuaciones/piezas/a04-casos-especiales.jsx"),
  "pc-ec-a05-despejar": () => import("../../temas/precalculo/ecuaciones/piezas/a05-despejar.jsx"),
  "pc-ec-a07-perder-soluciones": () => import("../../temas/precalculo/ecuaciones/piezas/a07-perder-soluciones.jsx"),
  "pc-ec-a08-completar-cuadrado": () => import("../../temas/precalculo/ecuaciones/piezas/a08-completar-cuadrado.jsx"),
  "pc-ec-a09-formula-cuadratica": () => import("../../temas/precalculo/ecuaciones/piezas/a09-formula-cuadratica.jsx"),
  "pc-ec-a10-discriminante": () => import("../../temas/precalculo/ecuaciones/piezas/a10-discriminante.jsx"),
  "pc-ec-a11-elegir-metodo": () => import("../../temas/precalculo/ecuaciones/piezas/a11-elegir-metodo.jsx"),
  "pc-ec-a12-ecuacion-racional": () => import("../../temas/precalculo/ecuaciones/piezas/a12-ecuacion-racional.jsx"),
  "pc-ec-a13-plantear-ecuacion": () => import("../../temas/precalculo/ecuaciones/piezas/a13-plantear-ecuacion.jsx"),
  "pc-ec-h01-balanza-dias": () => import("../../temas/precalculo/ecuaciones/piezas/h01-balanza-dias.jsx"),
  "pc-ec-h02-libreta-lineal": () => import("../../temas/precalculo/ecuaciones/piezas/h02-libreta-lineal.jsx"),
  "pc-ec-h03-una-ninguna-infinitas": () => import("../../temas/precalculo/ecuaciones/piezas/h03-una-ninguna-infinitas.jsx"),
  "pc-ec-h04-que-tasa": () => import("../../temas/precalculo/ecuaciones/piezas/h04-que-tasa.jsx"),
  "pc-ec-h05-soluciones-perdidas": () => import("../../temas/precalculo/ecuaciones/piezas/h05-soluciones-perdidas.jsx"),
  "pc-ec-h06-esquina-que-falta": () => import("../../temas/precalculo/ecuaciones/piezas/h06-esquina-que-falta.jsx"),
  "pc-ec-h07-cuantas-soluciones": () => import("../../temas/precalculo/ecuaciones/piezas/h07-cuantas-soluciones.jsx"),
  "pc-ec-h08-elige-metodo": () => import("../../temas/precalculo/ecuaciones/piezas/h08-elige-metodo.jsx"),
  "pc-ec-h09-sirve-solucion": () => import("../../temas/precalculo/ecuaciones/piezas/h09-sirve-solucion.jsx"),
  "pc-ec-h10-plantea-resuelve": () => import("../../temas/precalculo/ecuaciones/piezas/h10-plantea-resuelve.jsx"),
  "pc-ec-h11-repaso-salon": () => import("../../temas/precalculo/ecuaciones/piezas/h11-repaso-salon.jsx"),
  "pc-pr-a01-razon": () => import("../../temas/precalculo/proporciones/piezas/a01-razon.jsx"),
  "pc-pr-a02-proporcion": () => import("../../temas/precalculo/proporciones/piezas/a02-proporcion.jsx"),
  "pc-pr-a03-directa": () => import("../../temas/precalculo/proporciones/piezas/a03-directa.jsx"),
  "pc-pr-a04-inversa": () => import("../../temas/precalculo/proporciones/piezas/a04-inversa.jsx"),
  "pc-pr-a05-regla-de-tres-directa": () => import("../../temas/precalculo/proporciones/piezas/a05-regla-de-tres-directa.jsx"),
  "pc-pr-a06-regla-de-tres-inversa": () => import("../../temas/precalculo/proporciones/piezas/a06-regla-de-tres-inversa.jsx"),
  "pc-pr-a07-regla-de-tres-compuesta": () => import("../../temas/precalculo/proporciones/piezas/a07-regla-de-tres-compuesta.jsx"),
  "pc-pr-a08-porcentaje": () => import("../../temas/precalculo/proporciones/piezas/a08-porcentaje.jsx"),
  "pc-pr-a09-aumentos-descuentos": () => import("../../temas/precalculo/proporciones/piezas/a09-aumentos-descuentos.jsx"),
  "pc-pr-a10-cambio-porcentual": () => import("../../temas/precalculo/proporciones/piezas/a10-cambio-porcentual.jsx"),
  "pc-pr-a11-porcentaje-inverso": () => import("../../temas/precalculo/proporciones/piezas/a11-porcentaje-inverso.jsx"),
  "pc-pr-a12-conversion-unidades": () => import("../../temas/precalculo/proporciones/piezas/a12-conversion-unidades.jsx"),
  "pc-pr-a13-area-volumen": () => import("../../temas/precalculo/proporciones/piezas/a13-area-volumen.jsx"),
  "pc-pr-a14-elegir-herramienta": () => import("../../temas/precalculo/proporciones/piezas/a14-elegir-herramienta.jsx"),
  "pc-pr-h01-arma-delegacion": () => import("../../temas/precalculo/proporciones/piezas/h01-arma-delegacion.jsx"),
  "pc-pr-h02-tabla-razones": () => import("../../temas/precalculo/proporciones/piezas/h02-tabla-razones.jsx"),
  "pc-pr-h03-directa-inversa": () => import("../../temas/precalculo/proporciones/piezas/h03-directa-inversa.jsx"),
  "pc-pr-h04-cuantos-dias": () => import("../../temas/precalculo/proporciones/piezas/h04-cuantos-dias.jsx"),
  "pc-pr-h05-libreta-proporciones": () => import("../../temas/precalculo/proporciones/piezas/h05-libreta-proporciones.jsx"),
  "pc-pr-h06-comision-crece": () => import("../../temas/precalculo/proporciones/piezas/h06-comision-crece.jsx"),
  "pc-pr-h07-tres-preguntas": () => import("../../temas/precalculo/proporciones/piezas/h07-tres-preguntas.jsx"),
  "pc-pr-h08-libreta-porcentajes": () => import("../../temas/precalculo/proporciones/piezas/h08-libreta-porcentajes.jsx"),
  "pc-pr-h09-puntos-o-porciento": () => import("../../temas/precalculo/proporciones/piezas/h09-puntos-o-porciento.jsx"),
  "pc-pr-h10-cambia-unidad": () => import("../../temas/precalculo/proporciones/piezas/h10-cambia-unidad.jsx"),
  "pc-pr-h11-saber-pro": () => import("../../temas/precalculo/proporciones/piezas/h11-saber-pro.jsx"),
  "pc-pr-h12-repaso-mezclado": () => import("../../temas/precalculo/proporciones/piezas/h12-repaso-mezclado.jsx"),
  "pc-de-a01-intervalos": () => import("../../temas/precalculo/desigualdades/piezas/a01-intervalos.jsx"),
  "pc-de-h01-tres-formas": () => import("../../temas/precalculo/desigualdades/piezas/h01-tres-formas.jsx"),
  "pc-de-h02-union-interseccion": () => import("../../temas/precalculo/desigualdades/piezas/h02-union-interseccion.jsx"),
  "pc-de-h03-se-voltea": () => import("../../temas/precalculo/desigualdades/piezas/h03-se-voltea.jsx"),
  "pc-de-h04-despeja": () => import("../../temas/precalculo/desigualdades/piezas/h04-despeja.jsx"),
  "pc-de-h05-libreta-lineales": () => import("../../temas/precalculo/desigualdades/piezas/h05-libreta-lineales.jsx"),
  "pc-de-h06-cuantos-delegados": () => import("../../temas/precalculo/desigualdades/piezas/h06-cuantos-delegados.jsx"),
  "pc-de-h07-al-menos-a-lo-sumo": () => import("../../temas/precalculo/desigualdades/piezas/h07-al-menos-a-lo-sumo.jsx"),
  "pc-de-h08-tabla-signos": () => import("../../temas/precalculo/desigualdades/piezas/h08-tabla-signos.jsx"),
  "pc-de-h09-libreta-cuadraticas": () => import("../../temas/precalculo/desigualdades/piezas/h09-libreta-cuadraticas.jsx"),
  "pc-de-h10-memorias": () => import("../../temas/precalculo/desigualdades/piezas/h10-memorias.jsx"),
  "pc-de-h11-saber-pro": () => import("../../temas/precalculo/desigualdades/piezas/h11-saber-pro.jsx"),
  "pc-de-h12-repaso-mezclado": () => import("../../temas/precalculo/desigualdades/piezas/h12-repaso-mezclado.jsx"),
  "pc-fl-h01-funcion-o-no": () => import("../../temas/precalculo/funciones-lineales/piezas/h01-funcion-o-no.jsx"),
  "pc-fl-h02-evalua": () => import("../../temas/precalculo/funciones-lineales/piezas/h02-evalua.jsx"),
  "pc-fl-h03-que-entradas": () => import("../../temas/precalculo/funciones-lineales/piezas/h03-que-entradas.jsx"),
  "pc-fl-h04-recta-vertical": () => import("../../temas/precalculo/funciones-lineales/piezas/h04-recta-vertical.jsx"),
  "pc-fl-h05-pendiente": () => import("../../temas/precalculo/funciones-lineales/piezas/h05-pendiente.jsx"),
  "pc-fl-h06-dos-puntos": () => import("../../temas/precalculo/funciones-lineales/piezas/h06-dos-puntos.jsx"),
  "pc-fl-h07-libreta-rectas": () => import("../../temas/precalculo/funciones-lineales/piezas/h07-libreta-rectas.jsx"),
  "pc-fl-h08-memorias": () => import("../../temas/precalculo/funciones-lineales/piezas/h08-memorias.jsx"),
  "pc-fl-h09-paralelas": () => import("../../temas/precalculo/funciones-lineales/piezas/h09-paralelas.jsx"),
  "pc-fl-h10-perpendicular": () => import("../../temas/precalculo/funciones-lineales/piezas/h10-perpendicular.jsx"),
  "pc-fl-h11-resuelve": () => import("../../temas/precalculo/funciones-lineales/piezas/h11-resuelve.jsx"),
  "pc-fl-h12-libreta-sistemas": () => import("../../temas/precalculo/funciones-lineales/piezas/h12-libreta-sistemas.jsx"),
  "pc-fl-h13-transporte": () => import("../../temas/precalculo/funciones-lineales/piezas/h13-transporte.jsx"),
  "pc-fl-h14-saber-pro": () => import("../../temas/precalculo/funciones-lineales/piezas/h14-saber-pro.jsx"),
  "pc-fl-h15-repaso-mezclado": () => import("../../temas/precalculo/funciones-lineales/piezas/h15-repaso-mezclado.jsx"),
  "pc-fc-h01-lineal-o-cuadratica": () => import("../../temas/precalculo/funcion-cuadratica/piezas/h01-lineal-o-cuadratica.jsx"),
  "pc-fc-h02-empareja-parabola": () => import("../../temas/precalculo/funcion-cuadratica/piezas/h02-empareja-parabola.jsx"),
  "pc-fc-h03-encuentra-vertice": () => import("../../temas/precalculo/funcion-cuadratica/piezas/h03-encuentra-vertice.jsx"),
  "pc-fc-h04-libreta-vertice": () => import("../../temas/precalculo/funcion-cuadratica/piezas/h04-libreta-vertice.jsx"),
  "pc-fc-h05-cuantos-cortes": () => import("../../temas/precalculo/funcion-cuadratica/piezas/h05-cuantos-cortes.jsx"),
  "pc-fc-h06-grafica-cinco-puntos": () => import("../../temas/precalculo/funcion-cuadratica/piezas/h06-grafica-cinco-puntos.jsx"),
  "pc-fc-h07-maximo-rango": () => import("../../temas/precalculo/funcion-cuadratica/piezas/h07-maximo-rango.jsx"),
  "pc-fc-h08-libreta-maximo": () => import("../../temas/precalculo/funcion-cuadratica/piezas/h08-libreta-maximo.jsx"),
  "pc-fc-h09-precio-memorias": () => import("../../temas/precalculo/funcion-cuadratica/piezas/h09-precio-memorias.jsx"),
  "pc-fc-h10-saber-pro": () => import("../../temas/precalculo/funcion-cuadratica/piezas/h10-saber-pro.jsx"),
  "pc-fc-h11-repaso-mezclado": () => import("../../temas/precalculo/funcion-cuadratica/piezas/h11-repaso-mezclado.jsx"),
  "pc-ge-h01-area-o-perimetro": () => import("../../temas/precalculo/geometria/piezas/h01-area-o-perimetro.jsx"),
  "pc-ge-h02-calcula-area": () => import("../../temas/precalculo/geometria/piezas/h02-calcula-area.jsx"),
  "pc-ge-h03-libreta-areas": () => import("../../temas/precalculo/geometria/piezas/h03-libreta-areas.jsx"),
  "pc-ge-h04-cuantas-cajas": () => import("../../temas/precalculo/geometria/piezas/h04-cuantas-cajas.jsx"),
  "pc-ge-h05-que-formula": () => import("../../temas/precalculo/geometria/piezas/h05-que-formula.jsx"),
  "pc-ge-h06-si-se-duplica": () => import("../../temas/precalculo/geometria/piezas/h06-si-se-duplica.jsx"),
  "pc-ge-h07-cuantos-litros": () => import("../../temas/precalculo/geometria/piezas/h07-cuantos-litros.jsx"),
  "pc-ge-h08-saber-pro": () => import("../../temas/precalculo/geometria/piezas/h08-saber-pro.jsx"),
  "pc-ge-h09-repaso-mezclado": () => import("../../temas/precalculo/geometria/piezas/h09-repaso-mezclado.jsx"),
  "pc-tr-h01-grados-radianes": () => import("../../temas/precalculo/trigonometria/piezas/h01-grados-radianes.jsx"),
  "pc-tr-h02-hipotenusa": () => import("../../temas/precalculo/trigonometria/piezas/h02-hipotenusa.jsx"),
  "pc-tr-h03-lados": () => import("../../temas/precalculo/trigonometria/piezas/h03-lados.jsx"),
  "pc-tr-h04-que-razon": () => import("../../temas/precalculo/trigonometria/piezas/h04-que-razon.jsx"),
  "pc-tr-h05-resuelve": () => import("../../temas/precalculo/trigonometria/piezas/h05-resuelve.jsx"),
  "pc-tr-h06-libreta-razones": () => import("../../temas/precalculo/trigonometria/piezas/h06-libreta-razones.jsx"),
  "pc-tr-h07-rampa": () => import("../../temas/precalculo/trigonometria/piezas/h07-rampa.jsx"),
  "pc-tr-h08-noria": () => import("../../temas/precalculo/trigonometria/piezas/h08-noria.jsx"),
  "pc-tr-h09-libreta-identidades": () => import("../../temas/precalculo/trigonometria/piezas/h09-libreta-identidades.jsx"),
  "pc-tr-h10-completa-identidad": () => import("../../temas/precalculo/trigonometria/piezas/h10-completa-identidad.jsx"),
  "pc-tr-h11-saber-pro": () => import("../../temas/precalculo/trigonometria/piezas/h11-saber-pro.jsx"),
  "pc-tr-h12-repaso": () => import("../../temas/precalculo/trigonometria/piezas/h12-repaso.jsx"),
  "pro-pfu-a01-prospectiva": () => import("../../temas/prospectiva/pensar-el-futuro/piezas/pf1-prospectiva.jsx"),
  "pro-pfu-h01-prospectiva-o-pronostico": () => import("../../temas/prospectiva/pensar-el-futuro/piezas/h01-prospectiva-o-pronostico.jsx"),
  "pro-pfu-h02-que-actitud": () => import("../../temas/prospectiva/pensar-el-futuro/piezas/h02-que-actitud.jsx"),
  "pro-pfu-h03-tres-columnas": () => import("../../temas/prospectiva/pensar-el-futuro/piezas/h03-tres-columnas.jsx"),
  "pro-pfu-h04-encuentra-error": () => import("../../temas/prospectiva/pensar-el-futuro/piezas/h04-encuentra-error.jsx"),
  "pro-pfu-h05-que-barrera": () => import("../../temas/prospectiva/pensar-el-futuro/piezas/h05-que-barrera.jsx"),
  "pro-pfu-h06-corto-o-largo": () => import("../../temas/prospectiva/pensar-el-futuro/piezas/h06-corto-o-largo.jsx"),
  "pro-pfu-h07-variables": () => import("../../temas/prospectiva/pensar-el-futuro/piezas/h07-variables.jsx"),
  "pro-pfu-h08-r-o-b": () => import("../../temas/prospectiva/pensar-el-futuro/piezas/h08-r-o-b.jsx"),
  "pro-pfu-h09-sintoma-o-fundamental": () => import("../../temas/prospectiva/pensar-el-futuro/piezas/h09-sintoma-o-fundamental.jsx"),
  "pro-pfu-h10-repaso": () => import("../../temas/prospectiva/pensar-el-futuro/piezas/h10-repaso.jsx"),
  "pro-est-h01-plan-o-pauta": () => import("../../temas/prospectiva/estrategia/piezas/h01-plan-o-pauta.jsx"),
  "pro-est-h02-deliberada-o-emergente": () => import("../../temas/prospectiva/estrategia/piezas/h02-deliberada-o-emergente.jsx"),
  "pro-est-h03-ocho-tipos": () => import("../../temas/prospectiva/estrategia/piezas/h03-ocho-tipos.jsx"),
  "pro-est-h04-posicion-o-perspectiva": () => import("../../temas/prospectiva/estrategia/piezas/h04-posicion-o-perspectiva.jsx"),
  "pro-est-h05-que-p-es": () => import("../../temas/prospectiva/estrategia/piezas/h05-que-p-es.jsx"),
  "pro-est-h06-encuentra-error": () => import("../../temas/prospectiva/estrategia/piezas/h06-encuentra-error.jsx"),
  "pro-est-h07-ordena-q0-q4": () => import("../../temas/prospectiva/estrategia/piezas/h07-ordena-q0-q4.jsx"),
  "pro-est-h08-que-estrategia": () => import("../../temas/prospectiva/estrategia/piezas/h08-que-estrategia.jsx"),
  "pro-est-h09-repaso": () => import("../../temas/prospectiva/estrategia/piezas/h09-repaso.jsx"),
  "pro-mv-h01-ordena-modelo": () => import("../../temas/prospectiva/modelo-voluntarista/piezas/h01-ordena-modelo.jsx"),
  "pro-mv-h02-que-sale": () => import("../../temas/prospectiva/modelo-voluntarista/piezas/h02-que-sale.jsx"),
  "pro-mv-h03-que-herramienta": () => import("../../temas/prospectiva/modelo-voluntarista/piezas/h03-que-herramienta.jsx"),
  "pro-mv-h04-encuentra-error": () => import("../../temas/prospectiva/modelo-voluntarista/piezas/h04-encuentra-error.jsx"),
  "pro-mv-h05-apuesta-o-probable": () => import("../../temas/prospectiva/modelo-voluntarista/piezas/h05-apuesta-o-probable.jsx"),
  "pro-mv-h06-repaso": () => import("../../temas/prospectiva/modelo-voluntarista/piezas/h06-repaso.jsx"),
  "pro-ea-h01-que-analisis": () => import("../../temas/prospectiva/estado-del-arte/piezas/h01-que-analisis.jsx"),
  "pro-ea-h02-proyectivo-prospectivo": () => import("../../temas/prospectiva/estado-del-arte/piezas/h02-proyectivo-prospectivo.jsx"),
  "pro-ea-h03-tendencia-o-no": () => import("../../temas/prospectiva/estado-del-arte/piezas/h03-tendencia-o-no.jsx"),
  "pro-ea-h04-cruce-tendencias": () => import("../../temas/prospectiva/estado-del-arte/piezas/h04-cruce-tendencias.jsx"),
  "pro-ea-h05-encuentra-error": () => import("../../temas/prospectiva/estado-del-arte/piezas/h05-encuentra-error.jsx"),
  "pro-ea-h06-tu-tendencia": () => import("../../temas/prospectiva/estado-del-arte/piezas/h06-tu-tendencia.jsx"),
  "pro-ea-h07-cual-vigilarias": () => import("../../temas/prospectiva/estado-del-arte/piezas/h07-cual-vigilarias.jsx"),
  "pro-ea-h08-repaso": () => import("../../temas/prospectiva/estado-del-arte/piezas/h08-repaso.jsx"),
  "pro-fc-h01-factor-actor-opinion": () => import("../../temas/prospectiva/factores-de-cambio/piezas/h01-factor-actor-opinion.jsx"),
  "pro-fc-h02-arma-el-arbol": () => import("../../temas/prospectiva/factores-de-cambio/piezas/h02-arma-el-arbol.jsx"),
  "pro-fc-h03-encuentra-error": () => import("../../temas/prospectiva/factores-de-cambio/piezas/h03-encuentra-error.jsx"),
  "pro-fc-h04-dentro-o-fuera": () => import("../../temas/prospectiva/factores-de-cambio/piezas/h04-dentro-o-fuera.jsx"),
  "pro-fc-h05-lee-el-mosaico": () => import("../../temas/prospectiva/factores-de-cambio/piezas/h05-lee-el-mosaico.jsx"),
  "pro-fc-h06-reto-o-exito": () => import("../../temas/prospectiva/factores-de-cambio/piezas/h06-reto-o-exito.jsx"),
  "pro-fc-h07-depura-el-listado": () => import("../../temas/prospectiva/factores-de-cambio/piezas/h07-depura-el-listado.jsx"),
  "pro-fc-h08-repaso": () => import("../../temas/prospectiva/factores-de-cambio/piezas/h08-repaso.jsx"),
  "pro-ve-h01-directa-o-indirecta": () => import("../../temas/prospectiva/variables-estrategicas/piezas/h01-directa-o-indirecta.jsx"),
  "pro-ve-h02-suma-la-matriz": () => import("../../temas/prospectiva/variables-estrategicas/piezas/h02-suma-la-matriz.jsx"),
  "pro-ve-h03-en-que-zona": () => import("../../temas/prospectiva/variables-estrategicas/piezas/h03-en-que-zona.jsx"),
  "pro-ve-h04-encuentra-error": () => import("../../temas/prospectiva/variables-estrategicas/piezas/h04-encuentra-error.jsx"),
  "pro-ve-h05-quien-sube": () => import("../../temas/prospectiva/variables-estrategicas/piezas/h05-quien-sube.jsx"),
  "pro-ve-h06-escribe-el-reto": () => import("../../temas/prospectiva/variables-estrategicas/piezas/h06-escribe-el-reto.jsx"),
  "pro-ve-h07-repaso": () => import("../../temas/prospectiva/variables-estrategicas/piezas/h07-repaso.jsx"),
  "pro-ja-h01-actor-o-no": () => import("../../temas/prospectiva/juego-de-actores/piezas/h01-actor-o-no.jsx"),
  "pro-ja-h02-llena-la-matriz": () => import("../../temas/prospectiva/juego-de-actores/piezas/h02-llena-la-matriz.jsx"),
  "pro-ja-h03-quienes-se-alian": () => import("../../temas/prospectiva/juego-de-actores/piezas/h03-quienes-se-alian.jsx"),
  "pro-ja-h04-dominante-o-dominado": () => import("../../temas/prospectiva/juego-de-actores/piezas/h04-dominante-o-dominado.jsx"),
  "pro-ja-h05-encuentra-error": () => import("../../temas/prospectiva/juego-de-actores/piezas/h05-encuentra-error.jsx"),
  "pro-ja-h06-que-alianza-crece": () => import("../../temas/prospectiva/juego-de-actores/piezas/h06-que-alianza-crece.jsx"),
  "pro-ja-h07-repaso": () => import("../../temas/prospectiva/juego-de-actores/piezas/h07-repaso.jsx"),
  "pro-de-h01-delphi-o-no": () => import("../../temas/prospectiva/delphi/piezas/h01-delphi-o-no.jsx"),
  "pro-de-h02-ordena-rondas": () => import("../../temas/prospectiva/delphi/piezas/h02-ordena-rondas.jsx"),
  "pro-de-h03-pasa-el-umbral": () => import("../../temas/prospectiva/delphi/piezas/h03-pasa-el-umbral.jsx"),
  "pro-de-h04-encuentra-error": () => import("../../temas/prospectiva/delphi/piezas/h04-encuentra-error.jsx"),
  "pro-de-h05-delphi-o-abaco": () => import("../../temas/prospectiva/delphi/piezas/h05-delphi-o-abaco.jsx"),
  "pro-de-h06-arregla-la-pregunta": () => import("../../temas/prospectiva/delphi/piezas/h06-arregla-la-pregunta.jsx"),
  "pro-de-h07-repaso": () => import("../../temas/prospectiva/delphi/piezas/h07-repaso.jsx"),
  "pro-es-h01-cumple-las-cinco": () => import("../../temas/prospectiva/escenarios/piezas/h01-cumple-las-cinco.jsx"),
  "pro-es-h02-que-tipo-es": () => import("../../temas/prospectiva/escenarios/piezas/h02-que-tipo-es.jsx"),
  "pro-es-h03-cuantos-futuros": () => import("../../temas/prospectiva/escenarios/piezas/h03-cuantos-futuros.jsx"),
  "pro-es-h04-encuentra-error": () => import("../../temas/prospectiva/escenarios/piezas/h04-encuentra-error.jsx"),
  "pro-es-h05-elige-tus-ejes": () => import("../../temas/prospectiva/escenarios/piezas/h05-elige-tus-ejes.jsx"),
  "pro-es-h06-cual-apuestas": () => import("../../temas/prospectiva/escenarios/piezas/h06-cual-apuestas.jsx"),
  "pro-es-h07-repaso": () => import("../../temas/prospectiva/escenarios/piezas/h07-repaso.jsx"),
  "pro-et-h01-objetivo-meta-accion": () => import("../../temas/prospectiva/estrategias/piezas/h01-objetivo-meta-accion.jsx"),
  "pro-et-h02-arma-la-rama": () => import("../../temas/prospectiva/estrategias/piezas/h02-arma-la-rama.jsx"),
  "pro-et-h03-encuentra-error": () => import("../../temas/prospectiva/estrategias/piezas/h03-encuentra-error.jsx"),
  "pro-et-h04-calcula-el-puntaje": () => import("../../temas/prospectiva/estrategias/piezas/h04-calcula-el-puntaje.jsx"),
  "pro-et-h05-senal-util": () => import("../../temas/prospectiva/estrategias/piezas/h05-senal-util.jsx"),
  "pro-et-h06-repaso": () => import("../../temas/prospectiva/estrategias/piezas/h06-repaso.jsx"),
};
