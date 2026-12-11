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
        "id": "que-es-prospectiva",
        "nombre": "¿Qué es la prospectiva?",
        "resumen": "Futuro y futuros posibles: previsión, pronóstico y prospectiva; las escuelas francesa y anglosajona."
      },
      {
        "id": "tendencias",
        "nombre": "Tendencias y señales de cambio",
        "resumen": "Megatendencias, tendencias, hechos portadores de futuro, señales débiles y rupturas."
      },
      {
        "id": "variables-clave",
        "nombre": "Variables clave",
        "resumen": "Análisis estructural: qué variables mueven el sistema y cuáles dependen de las demás."
      },
      {
        "id": "actores",
        "nombre": "Juego de actores",
        "resumen": "Quién puede cambiar el futuro: poder, objetivos, alianzas y conflictos entre actores."
      },
      {
        "id": "delphi",
        "nombre": "Método Delphi y consulta a expertos",
        "resumen": "Rondas, consenso y disenso: cómo preguntarles a los expertos sin que se contagien."
      },
      {
        "id": "escenarios",
        "nombre": "Construcción de escenarios",
        "resumen": "Ejes de incertidumbre, análisis morfológico y escenarios probables, deseables y de ruptura."
      },
      {
        "id": "prospectiva-estrategica",
        "nombre": "De los escenarios a la estrategia",
        "resumen": "Escenario apuesta, backcasting y opciones estratégicas para una organización."
      },
      {
        "id": "retos-2040",
        "nombre": "Los desafíos globales al 2040",
        "resumen": "Los grandes problemas del milenio hacia 2040 y lo que significan para una empresa."
      }
    ]
  }
];

export const PAQUETES = {
  "calculo-1/desigualdades": {
    "materia": "calculo-1",
    "tema": "desigualdades",
    "estado": "preparacion",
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
        "id": "c1-des-a02-desigualdad-lineal",
        "tipo": "aprender",
        "formato": "componente",
        "archivo": "piezas/d2-lineal.jsx",
        "nombre": "Desigualdad lineal: el tope de gastos",
        "concepto": "calculo-1/desigualdad-lineal",
        "subtema": "lineales",
        "orden": 2,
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
        "orden": 3,
        "bases": [
          "calculo-1/desigualdad-lineal"
        ],
        "casoDelDia": false,
        "sala": false
      },
      {
        "id": "c1-des-a04-doble",
        "tipo": "aprender",
        "formato": "componente",
        "archivo": "piezas/d4-doble.jsx",
        "nombre": "Desigualdad doble: entre dos topes",
        "concepto": "calculo-1/desigualdad-doble",
        "subtema": "lineales",
        "orden": 4,
        "bases": [
          "calculo-1/desigualdad-lineal",
          "calculo-1/desigualdad-signo"
        ],
        "casoDelDia": false,
        "sala": false
      },
      {
        "id": "c1-des-a05-polinomial",
        "tipo": "aprender",
        "formato": "componente",
        "archivo": "piezas/d5-polinomial.jsx",
        "nombre": "Desigualdad polinomial: la tabla de signos",
        "concepto": "calculo-1/desigualdad-polinomial",
        "subtema": "no-lineales",
        "orden": 5,
        "bases": [
          "calculo-1/intervalos",
          "precalculo/factorizar"
        ],
        "casoDelDia": false,
        "sala": false
      },
      {
        "id": "c1-des-a06-racional",
        "tipo": "aprender",
        "formato": "componente",
        "archivo": "piezas/d6-racional.jsx",
        "nombre": "Desigualdad racional: el denominador manda",
        "concepto": "calculo-1/desigualdad-racional",
        "subtema": "no-lineales",
        "orden": 6,
        "bases": [
          "calculo-1/desigualdad-polinomial"
        ],
        "casoDelDia": false,
        "sala": false
      },
      {
        "id": "c1-des-a07-valor-absoluto",
        "tipo": "aprender",
        "formato": "componente",
        "archivo": "piezas/d7-valor-absoluto.jsx",
        "nombre": "Valor absoluto: una distancia",
        "concepto": "calculo-1/valor-absoluto",
        "subtema": "valor-absoluto",
        "orden": 7,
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
        "orden": 8,
        "bases": [
          "calculo-1/desigualdad-doble",
          "calculo-1/valor-absoluto"
        ],
        "casoDelDia": false,
        "sala": false
      },
      {
        "id": "c1-des-a09-estrategia",
        "tipo": "aprender",
        "formato": "componente",
        "archivo": "piezas/d9-estrategia.jsx",
        "nombre": "¿Qué hago primero? Estrategia",
        "concepto": "calculo-1/desigualdades",
        "subtema": "no-lineales",
        "orden": 9,
        "bases": [
          "calculo-1/desigualdad-lineal",
          "calculo-1/desigualdad-polinomial",
          "calculo-1/desigualdad-racional",
          "calculo-1/desigualdad-valor-absoluto"
        ],
        "casoDelDia": false,
        "sala": false
      }
    ]
  },
  "calculo-1/rectas": {
    "materia": "calculo-1",
    "tema": "rectas",
    "estado": "preparacion",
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
        "id": "c1-rec-a03-punto-pendiente",
        "tipo": "aprender",
        "formato": "componente",
        "archivo": "piezas/r3-punto-pendiente.jsx",
        "nombre": "Forma punto-pendiente",
        "concepto": "calculo-1/recta-punto-pendiente",
        "subtema": "ecuacion-recta",
        "orden": 3,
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
        "orden": 4,
        "bases": [
          "calculo-1/pendiente"
        ],
        "casoDelDia": false,
        "sala": false
      },
      {
        "id": "c1-rec-a05-paralelas-perpendiculares",
        "tipo": "aprender",
        "formato": "componente",
        "archivo": "piezas/r5-paralelas-perpendiculares.jsx",
        "nombre": "Paralelas y perpendiculares",
        "concepto": "calculo-1/paralelas-perpendiculares",
        "subtema": "ecuacion-recta",
        "orden": 5,
        "bases": [
          "calculo-1/recta-pendiente-interseccion"
        ],
        "casoDelDia": false,
        "sala": false
      },
      {
        "id": "c1-rec-a06-modelo-lineal",
        "tipo": "aprender",
        "formato": "componente",
        "archivo": "piezas/r6-modelo-lineal.jsx",
        "nombre": "La recta como modelo: tasa y valor inicial",
        "concepto": "calculo-1/modelo-lineal",
        "subtema": "modelo",
        "orden": 6,
        "bases": [
          "calculo-1/recta-punto-pendiente",
          "calculo-1/recta-pendiente-interseccion"
        ],
        "casoDelDia": false,
        "sala": false
      }
    ]
  },
  "calculo-1/funciones": {
    "materia": "calculo-1",
    "tema": "funciones",
    "estado": "preparacion",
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
        "id": "c1-fun-a03-dominio-rango",
        "tipo": "aprender",
        "formato": "componente",
        "archivo": "piezas/u3-dominio-rango.jsx",
        "nombre": "Dominio y rango",
        "concepto": "calculo-1/dominio-rango",
        "subtema": "leer",
        "orden": 3,
        "bases": [
          "calculo-1/funcion",
          "calculo-1/intervalos"
        ],
        "casoDelDia": false,
        "sala": false
      },
      {
        "id": "c1-fun-a04-notacion",
        "tipo": "aprender",
        "formato": "componente",
        "archivo": "piezas/u4-notacion.jsx",
        "nombre": "La notación f(x) y evaluar f(a + h)",
        "concepto": "calculo-1/notacion-funcional",
        "subtema": "leer",
        "orden": 4,
        "bases": [
          "calculo-1/funcion"
        ],
        "casoDelDia": false,
        "sala": false
      },
      {
        "id": "c1-fun-a05-recta-vertical",
        "tipo": "aprender",
        "formato": "componente",
        "archivo": "piezas/u5-recta-vertical.jsx",
        "nombre": "La prueba de la recta vertical",
        "concepto": "calculo-1/recta-vertical",
        "subtema": "idea",
        "orden": 5,
        "bases": [
          "calculo-1/funcion"
        ],
        "casoDelDia": false,
        "sala": false
      },
      {
        "id": "c1-fun-a06-por-secciones",
        "tipo": "aprender",
        "formato": "componente",
        "archivo": "piezas/u6-por-secciones.jsx",
        "nombre": "Funciones definidas por secciones",
        "concepto": "calculo-1/por-secciones",
        "subtema": "tipos",
        "orden": 6,
        "bases": [
          "calculo-1/notacion-funcional",
          "calculo-1/intervalos"
        ],
        "casoDelDia": false,
        "sala": false
      },
      {
        "id": "c1-fun-a07-simetria",
        "tipo": "aprender",
        "formato": "componente",
        "archivo": "piezas/u7-simetria.jsx",
        "nombre": "Simetría: funciones pares e impares",
        "concepto": "calculo-1/simetria",
        "subtema": "leer",
        "orden": 7,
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
        "orden": 8,
        "bases": [
          "calculo-1/representaciones"
        ],
        "casoDelDia": false,
        "sala": false
      },
      {
        "id": "c1-fun-a09-catalogo",
        "tipo": "aprender",
        "formato": "componente",
        "archivo": "piezas/u9-catalogo.jsx",
        "nombre": "Catálogo de funciones esenciales",
        "concepto": "calculo-1/catalogo-funciones",
        "subtema": "tipos",
        "orden": 9,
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
        "orden": 10,
        "bases": [
          "calculo-1/catalogo-funciones",
          "calculo-1/modelo-lineal"
        ],
        "casoDelDia": false,
        "sala": false
      }
    ]
  },
  "calculo-1/transformaciones": {
    "materia": "calculo-1",
    "tema": "transformaciones",
    "estado": "preparacion",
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
        "id": "c1-tra-a03-reflexiones",
        "tipo": "aprender",
        "formato": "componente",
        "archivo": "piezas/x3-reflexiones.jsx",
        "nombre": "Reflexiones: −f(x) y f(−x)",
        "concepto": "calculo-1/reflexiones",
        "subtema": "mover",
        "orden": 3,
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
        "orden": 4,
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
        "orden": 5,
        "bases": [
          "calculo-1/desplazamiento-horizontal",
          "calculo-1/alargamiento-vertical"
        ],
        "casoDelDia": false,
        "sala": false
      },
      {
        "id": "c1-tra-a06-combinar",
        "tipo": "aprender",
        "formato": "componente",
        "archivo": "piezas/x6-combinar.jsx",
        "nombre": "Combinar transformaciones: el orden importa",
        "concepto": "calculo-1/combinar-transformaciones",
        "subtema": "combinar",
        "orden": 6,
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
        "id": "c1-tra-a07-composicion",
        "tipo": "aprender",
        "formato": "componente",
        "archivo": "piezas/x7-composicion.jsx",
        "nombre": "Composición de funciones: máquinas en cadena",
        "concepto": "calculo-1/composicion",
        "subtema": "combinar",
        "orden": 7,
        "bases": [
          "calculo-1/funcion"
        ],
        "casoDelDia": false,
        "sala": false
      }
    ]
  },
  "calculo-1/exponenciales-logaritmos": {
    "materia": "calculo-1",
    "tema": "exponenciales-logaritmos",
    "estado": "preparacion",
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
        "id": "c1-exp-a02-numero-e",
        "tipo": "aprender",
        "formato": "componente",
        "archivo": "piezas/l2-numero-e.jsx",
        "nombre": "El número e",
        "concepto": "calculo-1/numero-e",
        "subtema": "exponencial",
        "orden": 2,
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
        "orden": 3,
        "bases": [
          "calculo-1/funcion",
          "calculo-1/reflexiones"
        ],
        "casoDelDia": false,
        "sala": false
      },
      {
        "id": "c1-exp-a04-logaritmo",
        "tipo": "aprender",
        "formato": "componente",
        "archivo": "piezas/l4-logaritmo.jsx",
        "nombre": "El logaritmo",
        "concepto": "calculo-1/logaritmo",
        "subtema": "logaritmo",
        "orden": 4,
        "bases": [
          "calculo-1/funcion-exponencial",
          "calculo-1/funcion-inversa"
        ],
        "casoDelDia": false,
        "sala": false
      },
      {
        "id": "c1-exp-a05-leyes",
        "tipo": "aprender",
        "formato": "componente",
        "archivo": "piezas/l5-leyes.jsx",
        "nombre": "Leyes de los logaritmos",
        "concepto": "calculo-1/leyes-logaritmos",
        "subtema": "logaritmo",
        "orden": 5,
        "bases": [
          "calculo-1/logaritmo",
          "fundamentos/potencias"
        ],
        "casoDelDia": false,
        "sala": false
      },
      {
        "id": "c1-exp-a06-ln",
        "tipo": "aprender",
        "formato": "componente",
        "archivo": "piezas/l6-ln.jsx",
        "nombre": "Logaritmo natural y cambio de base",
        "concepto": "calculo-1/logaritmo-natural",
        "subtema": "logaritmo",
        "orden": 6,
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
        "orden": 7,
        "bases": [
          "calculo-1/leyes-logaritmos",
          "calculo-1/logaritmo-natural"
        ],
        "casoDelDia": false,
        "sala": false
      },
      {
        "id": "c1-exp-a08-ecuacion-logaritmica",
        "tipo": "aprender",
        "formato": "componente",
        "archivo": "piezas/l8-ecuacion-logaritmica.jsx",
        "nombre": "Ecuaciones logarítmicas",
        "concepto": "calculo-1/ecuacion-logaritmica",
        "subtema": "ecuaciones",
        "orden": 8,
        "bases": [
          "calculo-1/leyes-logaritmos",
          "calculo-1/dominio-rango"
        ],
        "casoDelDia": false,
        "sala": false
      },
      {
        "id": "c1-exp-a09-crecimiento",
        "tipo": "aprender",
        "formato": "componente",
        "archivo": "piezas/l9-crecimiento.jsx",
        "nombre": "Crecimiento y decaimiento exponencial",
        "concepto": "calculo-1/crecimiento-exponencial",
        "subtema": "ecuaciones",
        "orden": 9,
        "bases": [
          "calculo-1/ecuacion-exponencial"
        ],
        "casoDelDia": false,
        "sala": false
      }
    ]
  },
  "calculo-1/interes-compuesto": {
    "materia": "calculo-1",
    "tema": "interes-compuesto",
    "estado": "preparacion",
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
        "id": "c1-int-a03-continua",
        "tipo": "aprender",
        "formato": "componente",
        "archivo": "piezas/i3-continua.jsx",
        "nombre": "Capitalización continua",
        "concepto": "calculo-1/capitalizacion-continua",
        "subtema": "compuesto",
        "orden": 3,
        "bases": [
          "calculo-1/interes-compuesto",
          "calculo-1/numero-e"
        ],
        "casoDelDia": false,
        "sala": false
      },
      {
        "id": "c1-int-a04-despejar",
        "tipo": "aprender",
        "formato": "componente",
        "archivo": "piezas/i4-despejar.jsx",
        "nombre": "Despejar el tiempo o la tasa",
        "concepto": "calculo-1/despejar-interes",
        "subtema": "decidir",
        "orden": 4,
        "bases": [
          "calculo-1/interes-compuesto",
          "calculo-1/ecuacion-exponencial"
        ],
        "casoDelDia": false,
        "sala": false
      },
      {
        "id": "c1-int-a05-tasa-efectiva",
        "tipo": "aprender",
        "formato": "componente",
        "archivo": "piezas/i5-tasa-efectiva.jsx",
        "nombre": "Comparar opciones: la tasa efectiva",
        "concepto": "calculo-1/tasa-efectiva",
        "subtema": "decidir",
        "orden": 5,
        "bases": [
          "calculo-1/capitalizacion-continua"
        ],
        "casoDelDia": false,
        "sala": false
      }
    ]
  },
  "calculo-1/limites": {
    "materia": "calculo-1",
    "tema": "limites",
    "estado": "preparacion",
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
        "id": "c1-lim-a03-infinito",
        "tipo": "aprender",
        "formato": "componente",
        "archivo": "piezas/m3-infinito.jsx",
        "nombre": "Límites infinitos y asíntotas verticales",
        "concepto": "calculo-1/limite-infinito",
        "subtema": "infinito",
        "orden": 3,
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
        "orden": 4,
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
        "orden": 5,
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
        "orden": 6,
        "bases": [
          "calculo-1/limite-factorizar"
        ],
        "casoDelDia": false,
        "sala": false
      },
      {
        "id": "c1-lim-a07-al-infinito",
        "tipo": "aprender",
        "formato": "componente",
        "archivo": "piezas/m7-al-infinito.jsx",
        "nombre": "Límites al infinito",
        "concepto": "calculo-1/limite-al-infinito",
        "subtema": "infinito",
        "orden": 7,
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
        "orden": 8,
        "bases": [
          "calculo-1/limite-al-infinito"
        ],
        "casoDelDia": false,
        "sala": false
      },
      {
        "id": "c1-lim-a09-estrategia",
        "tipo": "aprender",
        "formato": "componente",
        "archivo": "piezas/m9-estrategia.jsx",
        "nombre": "¿Qué hago con este límite?",
        "concepto": "calculo-1/limites",
        "subtema": "infinito",
        "orden": 9,
        "bases": [
          "calculo-1/limite-infinito",
          "calculo-1/limite-factorizar",
          "calculo-1/limite-racionalizar",
          "calculo-1/limite-al-infinito"
        ],
        "casoDelDia": false,
        "sala": false
      }
    ]
  },
  "calculo-1/derivada": {
    "materia": "calculo-1",
    "tema": "derivada",
    "estado": "preparacion",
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
        "id": "c1-der-a02-tangente",
        "tipo": "aprender",
        "formato": "componente",
        "archivo": "piezas/v2-tangente.jsx",
        "nombre": "De la secante a la tangente",
        "concepto": "calculo-1/recta-tangente",
        "subtema": "tangente",
        "orden": 2,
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
        "orden": 3,
        "bases": [
          "calculo-1/recta-tangente",
          "calculo-1/limite-factorizar"
        ],
        "casoDelDia": false,
        "sala": false
      },
      {
        "id": "c1-der-a04-interpretacion",
        "tipo": "aprender",
        "formato": "componente",
        "archivo": "piezas/v4-interpretacion.jsx",
        "nombre": "La derivada como razón de cambio",
        "concepto": "calculo-1/razon-instantanea",
        "subtema": "derivada",
        "orden": 4,
        "bases": [
          "calculo-1/definicion-derivada"
        ],
        "casoDelDia": false,
        "sala": false
      },
      {
        "id": "c1-der-a05-derivada-funcion",
        "tipo": "aprender",
        "formato": "componente",
        "archivo": "piezas/v5-derivada-funcion.jsx",
        "nombre": "La derivada como función",
        "concepto": "calculo-1/derivada-funcion",
        "subtema": "derivada",
        "orden": 5,
        "bases": [
          "calculo-1/razon-instantanea",
          "calculo-1/creciente-decreciente"
        ],
        "casoDelDia": false,
        "sala": false
      },
      {
        "id": "c1-der-a06-derivabilidad",
        "tipo": "aprender",
        "formato": "componente",
        "archivo": "piezas/v6-derivabilidad.jsx",
        "nombre": "Dónde no hay derivada",
        "concepto": "calculo-1/derivabilidad",
        "subtema": "derivada",
        "orden": 6,
        "bases": [
          "calculo-1/derivada-funcion",
          "calculo-1/limites-laterales"
        ],
        "casoDelDia": false,
        "sala": false
      }
    ]
  },
  "calculo-1/reglas-derivacion": {
    "materia": "calculo-1",
    "tema": "reglas-derivacion",
    "estado": "preparacion",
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
        "id": "c1-reg-a03-producto",
        "tipo": "aprender",
        "formato": "componente",
        "archivo": "piezas/g3-producto.jsx",
        "nombre": "Regla del producto",
        "concepto": "calculo-1/regla-producto",
        "subtema": "combinar",
        "orden": 3,
        "bases": [
          "calculo-1/regla-potencia"
        ],
        "casoDelDia": false,
        "sala": false
      },
      {
        "id": "c1-reg-a04-cociente",
        "tipo": "aprender",
        "formato": "componente",
        "archivo": "piezas/g4-cociente.jsx",
        "nombre": "Regla del cociente",
        "concepto": "calculo-1/regla-cociente",
        "subtema": "combinar",
        "orden": 4,
        "bases": [
          "calculo-1/regla-producto"
        ],
        "casoDelDia": false,
        "sala": false
      },
      {
        "id": "c1-reg-a05-trigonometricas",
        "tipo": "aprender",
        "formato": "componente",
        "archivo": "piezas/g5-trigonometricas.jsx",
        "nombre": "Derivadas de seno y coseno",
        "concepto": "calculo-1/derivada-trigonometrica",
        "subtema": "basicas",
        "orden": 5,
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
        "orden": 6,
        "bases": [
          "calculo-1/regla-potencia",
          "calculo-1/composicion"
        ],
        "casoDelDia": false,
        "sala": false
      },
      {
        "id": "c1-reg-a07-implicita",
        "tipo": "aprender",
        "formato": "componente",
        "archivo": "piezas/g7-implicita.jsx",
        "nombre": "Derivación implícita",
        "concepto": "calculo-1/derivacion-implicita",
        "subtema": "especiales",
        "orden": 7,
        "bases": [
          "calculo-1/regla-cadena"
        ],
        "casoDelDia": false,
        "sala": false
      },
      {
        "id": "c1-reg-a08-logaritmo",
        "tipo": "aprender",
        "formato": "componente",
        "archivo": "piezas/g8-logaritmo.jsx",
        "nombre": "Derivada del logaritmo",
        "concepto": "calculo-1/derivada-logaritmo",
        "subtema": "especiales",
        "orden": 8,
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
        "orden": 9,
        "bases": [
          "calculo-1/regla-producto",
          "calculo-1/regla-cociente",
          "calculo-1/regla-cadena",
          "calculo-1/derivada-logaritmo"
        ],
        "casoDelDia": false,
        "sala": false
      }
    ]
  },
  "calculo-1/razones-de-cambio": {
    "materia": "calculo-1",
    "tema": "razones-de-cambio",
    "estado": "preparacion",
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
        "id": "c1-raz-a02-costo-marginal",
        "tipo": "aprender",
        "formato": "componente",
        "archivo": "piezas/z2-costo-marginal.jsx",
        "nombre": "Costo marginal",
        "concepto": "calculo-1/costo-marginal",
        "subtema": "marginal",
        "orden": 2,
        "bases": [
          "calculo-1/razon-de-cambio"
        ],
        "casoDelDia": false,
        "sala": false
      },
      {
        "id": "c1-raz-a03-utilidad-marginal",
        "tipo": "aprender",
        "formato": "componente",
        "archivo": "piezas/z3-utilidad-marginal.jsx",
        "nombre": "Ingreso y utilidad marginal",
        "concepto": "calculo-1/ingreso-utilidad-marginal",
        "subtema": "marginal",
        "orden": 3,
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
        "orden": 4,
        "bases": [
          "calculo-1/costo-marginal"
        ],
        "casoDelDia": false,
        "sala": false
      },
      {
        "id": "c1-raz-a05-leer-tasa",
        "tipo": "aprender",
        "formato": "componente",
        "archivo": "piezas/z5-leer-tasa.jsx",
        "nombre": "Leer la tasa en una frase",
        "concepto": "calculo-1/interpretar-derivada",
        "subtema": "contexto",
        "orden": 5,
        "bases": [
          "calculo-1/razon-de-cambio",
          "calculo-1/costo-marginal"
        ],
        "casoDelDia": false,
        "sala": false
      }
    ]
  },
  "calculo-1/optimizacion": {
    "materia": "calculo-1",
    "tema": "optimizacion",
    "estado": "preparacion",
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
        "id": "c1-opt-a03-crece-decrece",
        "tipo": "aprender",
        "formato": "componente",
        "archivo": "piezas/o3-crece-decrece.jsx",
        "nombre": "Crece y decrece con f′",
        "concepto": "calculo-1/primera-derivada",
        "subtema": "forma",
        "orden": 3,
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
        "orden": 4,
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
        "orden": 5,
        "bases": [
          "calculo-1/concavidad"
        ],
        "casoDelDia": false,
        "sala": false
      },
      {
        "id": "c1-opt-a06-lhospital",
        "tipo": "aprender",
        "formato": "componente",
        "archivo": "piezas/o6-lhospital.jsx",
        "nombre": "Formas indeterminadas y l'Hospital",
        "concepto": "calculo-1/lhospital",
        "subtema": "forma",
        "orden": 6,
        "bases": [
          "calculo-1/limite-factorizar",
          "calculo-1/regla-cociente"
        ],
        "casoDelDia": false,
        "sala": false
      },
      {
        "id": "c1-opt-a07-trazado",
        "tipo": "aprender",
        "formato": "componente",
        "archivo": "piezas/o7-trazado.jsx",
        "nombre": "Trazado de curvas",
        "concepto": "calculo-1/trazado-curvas",
        "subtema": "forma",
        "orden": 7,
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
        "orden": 8,
        "bases": [
          "calculo-1/intervalo-cerrado",
          "calculo-1/segunda-derivada",
          "calculo-1/costo-marginal"
        ],
        "casoDelDia": false,
        "sala": false
      },
      {
        "id": "c1-opt-a09-aversion-riesgo",
        "tipo": "aprender",
        "formato": "componente",
        "archivo": "piezas/o9-aversion-riesgo.jsx",
        "nombre": "Aversión al riesgo con la derivada",
        "concepto": "calculo-1/aversion-riesgo",
        "subtema": "aplicaciones",
        "orden": 9,
        "bases": [
          "calculo-1/concavidad"
        ],
        "casoDelDia": false,
        "sala": false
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
  }
};

/* El código de cada pieza con formato «componente», cargado solo al abrirla. */
export const COMPONENTES = {
  "c1-des-a01-intervalos": () => import("../../temas/calculo-1/desigualdades/piezas/d1-intervalos.jsx"),
  "c1-des-a02-desigualdad-lineal": () => import("../../temas/calculo-1/desigualdades/piezas/d2-lineal.jsx"),
  "c1-des-a03-signo": () => import("../../temas/calculo-1/desigualdades/piezas/d3-signo.jsx"),
  "c1-des-a04-doble": () => import("../../temas/calculo-1/desigualdades/piezas/d4-doble.jsx"),
  "c1-des-a05-polinomial": () => import("../../temas/calculo-1/desigualdades/piezas/d5-polinomial.jsx"),
  "c1-des-a06-racional": () => import("../../temas/calculo-1/desigualdades/piezas/d6-racional.jsx"),
  "c1-des-a07-valor-absoluto": () => import("../../temas/calculo-1/desigualdades/piezas/d7-valor-absoluto.jsx"),
  "c1-des-a08-valor-absoluto-desigualdad": () => import("../../temas/calculo-1/desigualdades/piezas/d8-valor-absoluto-desigualdad.jsx"),
  "c1-des-a09-estrategia": () => import("../../temas/calculo-1/desigualdades/piezas/d9-estrategia.jsx"),
  "c1-rec-a01-plano-distancia": () => import("../../temas/calculo-1/rectas/piezas/r1-plano-distancia.jsx"),
  "c1-rec-a02-pendiente": () => import("../../temas/calculo-1/rectas/piezas/r2-pendiente.jsx"),
  "c1-rec-a03-punto-pendiente": () => import("../../temas/calculo-1/rectas/piezas/r3-punto-pendiente.jsx"),
  "c1-rec-a04-pendiente-interseccion": () => import("../../temas/calculo-1/rectas/piezas/r4-pendiente-interseccion.jsx"),
  "c1-rec-a05-paralelas-perpendiculares": () => import("../../temas/calculo-1/rectas/piezas/r5-paralelas-perpendiculares.jsx"),
  "c1-rec-a06-modelo-lineal": () => import("../../temas/calculo-1/rectas/piezas/r6-modelo-lineal.jsx"),
  "c1-fun-a01-funcion": () => import("../../temas/calculo-1/funciones/piezas/u1-funcion.jsx"),
  "c1-fun-a02-representaciones": () => import("../../temas/calculo-1/funciones/piezas/u2-representaciones.jsx"),
  "c1-fun-a03-dominio-rango": () => import("../../temas/calculo-1/funciones/piezas/u3-dominio-rango.jsx"),
  "c1-fun-a04-notacion": () => import("../../temas/calculo-1/funciones/piezas/u4-notacion.jsx"),
  "c1-fun-a05-recta-vertical": () => import("../../temas/calculo-1/funciones/piezas/u5-recta-vertical.jsx"),
  "c1-fun-a06-por-secciones": () => import("../../temas/calculo-1/funciones/piezas/u6-por-secciones.jsx"),
  "c1-fun-a07-simetria": () => import("../../temas/calculo-1/funciones/piezas/u7-simetria.jsx"),
  "c1-fun-a08-creciente": () => import("../../temas/calculo-1/funciones/piezas/u8-creciente.jsx"),
  "c1-fun-a09-catalogo": () => import("../../temas/calculo-1/funciones/piezas/u9-catalogo.jsx"),
  "c1-fun-a10-modelo": () => import("../../temas/calculo-1/funciones/piezas/u10-modelo.jsx"),
  "c1-tra-a01-vertical": () => import("../../temas/calculo-1/transformaciones/piezas/x1-vertical.jsx"),
  "c1-tra-a02-horizontal": () => import("../../temas/calculo-1/transformaciones/piezas/x2-horizontal.jsx"),
  "c1-tra-a03-reflexiones": () => import("../../temas/calculo-1/transformaciones/piezas/x3-reflexiones.jsx"),
  "c1-tra-a04-alargamiento-vertical": () => import("../../temas/calculo-1/transformaciones/piezas/x4-alargamiento-vertical.jsx"),
  "c1-tra-a05-alargamiento-horizontal": () => import("../../temas/calculo-1/transformaciones/piezas/x5-alargamiento-horizontal.jsx"),
  "c1-tra-a06-combinar": () => import("../../temas/calculo-1/transformaciones/piezas/x6-combinar.jsx"),
  "c1-tra-a07-composicion": () => import("../../temas/calculo-1/transformaciones/piezas/x7-composicion.jsx"),
  "c1-exp-a01-exponencial": () => import("../../temas/calculo-1/exponenciales-logaritmos/piezas/l1-exponencial.jsx"),
  "c1-exp-a02-numero-e": () => import("../../temas/calculo-1/exponenciales-logaritmos/piezas/l2-numero-e.jsx"),
  "c1-exp-a03-inversa": () => import("../../temas/calculo-1/exponenciales-logaritmos/piezas/l3-inversa.jsx"),
  "c1-exp-a04-logaritmo": () => import("../../temas/calculo-1/exponenciales-logaritmos/piezas/l4-logaritmo.jsx"),
  "c1-exp-a05-leyes": () => import("../../temas/calculo-1/exponenciales-logaritmos/piezas/l5-leyes.jsx"),
  "c1-exp-a06-ln": () => import("../../temas/calculo-1/exponenciales-logaritmos/piezas/l6-ln.jsx"),
  "c1-exp-a07-ecuacion-exponencial": () => import("../../temas/calculo-1/exponenciales-logaritmos/piezas/l7-ecuacion-exponencial.jsx"),
  "c1-exp-a08-ecuacion-logaritmica": () => import("../../temas/calculo-1/exponenciales-logaritmos/piezas/l8-ecuacion-logaritmica.jsx"),
  "c1-exp-a09-crecimiento": () => import("../../temas/calculo-1/exponenciales-logaritmos/piezas/l9-crecimiento.jsx"),
  "c1-int-a01-simple-compuesto": () => import("../../temas/calculo-1/interes-compuesto/piezas/i1-simple-compuesto.jsx"),
  "c1-int-a02-formula": () => import("../../temas/calculo-1/interes-compuesto/piezas/i2-formula.jsx"),
  "c1-int-a03-continua": () => import("../../temas/calculo-1/interes-compuesto/piezas/i3-continua.jsx"),
  "c1-int-a04-despejar": () => import("../../temas/calculo-1/interes-compuesto/piezas/i4-despejar.jsx"),
  "c1-int-a05-tasa-efectiva": () => import("../../temas/calculo-1/interes-compuesto/piezas/i5-tasa-efectiva.jsx"),
  "c1-lim-a01-limite": () => import("../../temas/calculo-1/limites/piezas/m1-limite.jsx"),
  "c1-lim-a02-laterales": () => import("../../temas/calculo-1/limites/piezas/m2-laterales.jsx"),
  "c1-lim-a03-infinito": () => import("../../temas/calculo-1/limites/piezas/m3-infinito.jsx"),
  "c1-lim-a04-leyes": () => import("../../temas/calculo-1/limites/piezas/m4-leyes.jsx"),
  "c1-lim-a05-factorizar": () => import("../../temas/calculo-1/limites/piezas/m5-factorizar.jsx"),
  "c1-lim-a06-racionalizar": () => import("../../temas/calculo-1/limites/piezas/m6-racionalizar.jsx"),
  "c1-lim-a07-al-infinito": () => import("../../temas/calculo-1/limites/piezas/m7-al-infinito.jsx"),
  "c1-lim-a08-grados": () => import("../../temas/calculo-1/limites/piezas/m8-grados.jsx"),
  "c1-lim-a09-estrategia": () => import("../../temas/calculo-1/limites/piezas/m9-estrategia.jsx"),
  "c1-der-a01-tasa-promedio": () => import("../../temas/calculo-1/derivada/piezas/v1-tasa-promedio.jsx"),
  "c1-der-a02-tangente": () => import("../../temas/calculo-1/derivada/piezas/v2-tangente.jsx"),
  "c1-der-a03-definicion": () => import("../../temas/calculo-1/derivada/piezas/v3-definicion.jsx"),
  "c1-der-a04-interpretacion": () => import("../../temas/calculo-1/derivada/piezas/v4-interpretacion.jsx"),
  "c1-der-a05-derivada-funcion": () => import("../../temas/calculo-1/derivada/piezas/v5-derivada-funcion.jsx"),
  "c1-der-a06-derivabilidad": () => import("../../temas/calculo-1/derivada/piezas/v6-derivabilidad.jsx"),
  "c1-reg-a01-potencia": () => import("../../temas/calculo-1/reglas-derivacion/piezas/g1-potencia.jsx"),
  "c1-reg-a02-exponencial": () => import("../../temas/calculo-1/reglas-derivacion/piezas/g2-exponencial.jsx"),
  "c1-reg-a03-producto": () => import("../../temas/calculo-1/reglas-derivacion/piezas/g3-producto.jsx"),
  "c1-reg-a04-cociente": () => import("../../temas/calculo-1/reglas-derivacion/piezas/g4-cociente.jsx"),
  "c1-reg-a05-trigonometricas": () => import("../../temas/calculo-1/reglas-derivacion/piezas/g5-trigonometricas.jsx"),
  "c1-reg-a06-cadena": () => import("../../temas/calculo-1/reglas-derivacion/piezas/g6-cadena.jsx"),
  "c1-reg-a07-implicita": () => import("../../temas/calculo-1/reglas-derivacion/piezas/g7-implicita.jsx"),
  "c1-reg-a08-logaritmo": () => import("../../temas/calculo-1/reglas-derivacion/piezas/g8-logaritmo.jsx"),
  "c1-reg-a09-estrategia": () => import("../../temas/calculo-1/reglas-derivacion/piezas/g9-estrategia.jsx"),
  "c1-raz-a01-razon": () => import("../../temas/calculo-1/razones-de-cambio/piezas/z1-razon.jsx"),
  "c1-raz-a02-costo-marginal": () => import("../../temas/calculo-1/razones-de-cambio/piezas/z2-costo-marginal.jsx"),
  "c1-raz-a03-utilidad-marginal": () => import("../../temas/calculo-1/razones-de-cambio/piezas/z3-utilidad-marginal.jsx"),
  "c1-raz-a04-promedio": () => import("../../temas/calculo-1/razones-de-cambio/piezas/z4-promedio.jsx"),
  "c1-raz-a05-leer-tasa": () => import("../../temas/calculo-1/razones-de-cambio/piezas/z5-leer-tasa.jsx"),
  "c1-opt-a01-extremos": () => import("../../temas/calculo-1/optimizacion/piezas/o1-extremos.jsx"),
  "c1-opt-a02-intervalo-cerrado": () => import("../../temas/calculo-1/optimizacion/piezas/o2-intervalo-cerrado.jsx"),
  "c1-opt-a03-crece-decrece": () => import("../../temas/calculo-1/optimizacion/piezas/o3-crece-decrece.jsx"),
  "c1-opt-a04-concavidad": () => import("../../temas/calculo-1/optimizacion/piezas/o4-concavidad.jsx"),
  "c1-opt-a05-segunda-derivada": () => import("../../temas/calculo-1/optimizacion/piezas/o5-segunda-derivada.jsx"),
  "c1-opt-a06-lhospital": () => import("../../temas/calculo-1/optimizacion/piezas/o6-lhospital.jsx"),
  "c1-opt-a07-trazado": () => import("../../temas/calculo-1/optimizacion/piezas/o7-trazado.jsx"),
  "c1-opt-a08-optimizacion": () => import("../../temas/calculo-1/optimizacion/piezas/o8-optimizacion.jsx"),
  "c1-opt-a09-aversion-riesgo": () => import("../../temas/calculo-1/optimizacion/piezas/o9-aversion-riesgo.jsx"),
  "pc-nre-a01-enteros": () => import("../../temas/precalculo/numeros-reales/piezas/n1-enteros.jsx"),
  "pc-nre-a02-signos": () => import("../../temas/precalculo/numeros-reales/piezas/n2-signos.jsx"),
  "pc-nre-a03-potencias": () => import("../../temas/precalculo/numeros-reales/piezas/n3-potencias.jsx"),
  "pc-nre-a04-jerarquia": () => import("../../temas/precalculo/numeros-reales/piezas/n4-jerarquia.jsx"),
  "pc-nre-a05-divisibilidad": () => import("../../temas/precalculo/numeros-reales/piezas/n5-divisibilidad.jsx"),
  "pc-nre-a06-factores-primos": () => import("../../temas/precalculo/numeros-reales/piezas/n6-factores-primos.jsx"),
  "pc-nre-a07-mcd-mcm": () => import("../../temas/precalculo/numeros-reales/piezas/n7-mcd-mcm.jsx"),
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
};
