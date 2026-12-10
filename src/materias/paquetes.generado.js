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
    "descripcion": "El álgebra que necesitas para cálculo, empezando por factorizar.",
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
        "id": "factorizacion",
        "nombre": "Factorización",
        "resumen": "Escribir una expresión como una multiplicación, y para qué sirve."
      },
      {
        "id": "exponentes-radicales",
        "nombre": "Exponentes y radicales",
        "resumen": "Las reglas de las potencias y las raíces, y cómo pasar de una a otra."
      },
      {
        "id": "expresiones-racionales",
        "nombre": "Expresiones racionales",
        "resumen": "Simplificar, sumar y dividir fracciones con letras, usando la factorización."
      },
      {
        "id": "ecuaciones",
        "nombre": "Ecuaciones",
        "resumen": "Resolver ecuaciones lineales, cuadráticas y otras que se reducen a ellas."
      },
      {
        "id": "desigualdades",
        "nombre": "Desigualdades y valor absoluto",
        "resumen": "Resolver desigualdades y escribir la solución como intervalo."
      },
      {
        "id": "funciones",
        "nombre": "Funciones y sus gráficas",
        "resumen": "Qué es una función, su dominio y cómo se lee y transforma su gráfica."
      },
      {
        "id": "polinomios-racionales",
        "nombre": "Funciones polinómicas y racionales",
        "resumen": "Ceros, forma de la gráfica y asíntotas de polinomios y cocientes."
      },
      {
        "id": "exponenciales-logaritmos",
        "nombre": "Exponenciales y logaritmos",
        "resumen": "Crecimiento, interés compuesto y logaritmos para despejar exponentes."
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
  }
};

/* El código de cada pieza con formato «componente», cargado solo al abrirla. */
export const COMPONENTES = {

};
