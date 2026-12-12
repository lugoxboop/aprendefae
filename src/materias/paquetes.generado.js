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
    "estado": "preparacion",
    "transversal": false,
    "facultades": [
      "gri"
    ],
    "temas": [
      {
        "id": "desigualdades",
        "nombre": "Ecuaciones y desigualdades",
        "resumen": "Desigualdades lineales y no lineales, y la ecuación de la recta."
      },
      {
        "id": "funciones",
        "nombre": "Funciones",
        "resumen": "Qué es una función, cómo se representa y el catálogo de funciones esenciales."
      },
      {
        "id": "limites",
        "nombre": "Límites",
        "resumen": "Calcular límites y entender qué dicen sobre una función."
      },
      {
        "id": "derivadas",
        "nombre": "Derivadas",
        "resumen": "Qué significa la derivada y sus reglas de cálculo."
      },
      {
        "id": "aplicaciones",
        "nombre": "Aplicaciones",
        "resumen": "Interés compuesto, razones de cambio y optimización."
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
  }
];

export const PAQUETES = {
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
  }
};

/* El código de cada pieza con formato «componente», cargado solo al abrirla. */
export const COMPONENTES = {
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
  "pc-po-h01-reparte": () => import("../../temas/precalculo/polinomios/piezas/h01-reparte.jsx"),
  "pc-po-h02-ingreso": () => import("../../temas/precalculo/polinomios/piezas/h02-ingreso.jsx"),
  "pc-po-h03-cuentas-pasante": () => import("../../temas/precalculo/polinomios/piezas/h03-cuentas-pasante.jsx"),
  "pc-po-h04-que-notable": () => import("../../temas/precalculo/polinomios/piezas/h04-que-notable.jsx"),
  "pc-po-h05-cuadrado-stand": () => import("../../temas/precalculo/polinomios/piezas/h05-cuadrado-stand.jsx"),
  "pc-po-h06-desarrolla": () => import("../../temas/precalculo/polinomios/piezas/h06-desarrolla.jsx"),
  "pc-po-h07-costo-promedio": () => import("../../temas/precalculo/polinomios/piezas/h07-costo-promedio.jsx"),
  "pc-po-h08-division-larga": () => import("../../temas/precalculo/polinomios/piezas/h08-division-larga.jsx"),
  "pc-po-h09-esta-bien": () => import("../../temas/precalculo/polinomios/piezas/h09-esta-bien.jsx"),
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
  "pc-fr-h01-valores-prohibidos": () => import("../../temas/precalculo/expresiones-racionales/piezas/h01-valores-prohibidos.jsx"),
  "pc-fr-h03-costo-delegado": () => import("../../temas/precalculo/expresiones-racionales/piezas/h03-costo-delegado.jsx"),
  "pc-fr-h04-libreta-division": () => import("../../temas/precalculo/expresiones-racionales/piezas/h04-libreta-division.jsx"),
  "pc-fr-h05-menos-reparte": () => import("../../temas/precalculo/expresiones-racionales/piezas/h05-menos-reparte.jsx"),
  "pc-fr-h06-denominador-comun": () => import("../../temas/precalculo/expresiones-racionales/piezas/h06-denominador-comun.jsx"),
  "pc-fr-h07-traductores": () => import("../../temas/precalculo/expresiones-racionales/piezas/h07-traductores.jsx"),
  "pc-fr-h08-igual-distinto": () => import("../../temas/precalculo/expresiones-racionales/piezas/h08-igual-distinto.jsx"),
  "pc-fr-h09-fraccion-compleja": () => import("../../temas/precalculo/expresiones-racionales/piezas/h09-fraccion-compleja.jsx"),
  "pc-fr-h10-repaso": () => import("../../temas/precalculo/expresiones-racionales/piezas/h10-repaso.jsx"),
};
