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
  }
};

/* El código de cada pieza con formato «componente», cargado solo al abrirla. */
export const COMPONENTES = {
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
};
