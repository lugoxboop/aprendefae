/*
 * LOGÍSTICA · TEMA 2 · LAS LECCIONES DE APRENDER (pronósticos)
 *
 * Una idea por pantalla, ≤ 20 palabras de texto, y una figura grande que
 * enseña (aprender/figuras.jsx). Mismo hilo que las Hacer: la marca de
 * cafeteras y sus cinco centros de distribución (Jacobs 18, el taller).
 */
import { CAFETERAS, ANTES, pms, se } from "./aprender/calculos.js";

const r2 = (v) => Math.round(v * 100) / 100;
const fila = (nombre, v) => ({ nombre, v });
const ESCENA_DEMANDA = (contexto, quien = ["log-pron", "log-ventas"], objeto = "cafetera-goteo") => ({
  quien, objeto, rol: "Eres analista de demanda de la marca de cafeteras.", contexto,
});

const ATL = CAFETERAS.Atlanta;
const DAL = CAFETERAS.Dallas;
const REAL_ATL = ATL.slice(ANTES);
const REAL_DAL = DAL.slice(ANTES);
const PMS3_ATL = pms(ATL, 3);
const SE2_DAL = se(DAL, 0.2, 3);
const SE7_DAL = se(DAL, 0.7, 3);

export const LECCIONES_PRONOSTICOS = [
  {
    id: "log26-pro-a01-para-que",
    escena: ESCENA_DEMANDA("La marca vende cafeteras en cinco ciudades. Cada semana hay que decidir cuántas enviar a cada centro.", ["log-pron", "log-ventas"], "telescopio"),
    pantallas: [
      { texto: "Pronosticar es estimar la demanda futura para decidir hoy: cuánto producir, comprar y enviar.",
        fig: { tipo: "escena", quien: [], objetos: [{ id: "cafetera-goteo", rotulo: "¿Cuántas venderá Atlanta?" }, { id: "camion-cafe", rotulo: "¿Cuántas enviar?" }], globo: "Sin pronóstico, se adivina" } },
      { texto: "Dos horizontes: táctico para semanas y un artículo; estratégico para meses o años, agregado.",
        fig: { tipo: "tarjetas", items: [
          { titulo: "Táctico", objeto: "lupa", texto: "Corto plazo, un artículo: cuántas cafeteras enviar a Atlanta la próxima semana." },
          { titulo: "Estratégico", objeto: "telescopio", texto: "Mediano y largo plazo, demanda agregada: si abrir un sexto centro." },
        ] } },
      { texto: "Cuatro familias de técnicas. Este tema se centra en las series de tiempo.",
        fig: { tipo: "tarjetas", items: [
          { titulo: "Cualitativas", objeto: "mesa-conferencias", texto: "Juicio y opinión de expertos, cuando faltan datos." },
          { titulo: "Series de tiempo", objeto: "papel-milimetrado", texto: "El pasado de la demanda predice el futuro." },
          { titulo: "Causales", objeto: "plano-cuadriculado", texto: "La demanda depende de otra cosa: precio, clima, promociones." },
          { titulo: "Simulación", objeto: "calculadora", texto: "Prueba escenarios «qué pasa si» en un modelo." },
        ] } },
      { texto: "Todo pronóstico se equivoca. La pregunta no es si falla, sino cuánto y hacia dónde.",
        fig: { tipo: "serie", reales: REAL_ATL, pron: PMS3_ATL, etiquetaPron: "Un pronóstico" } },
    ],
  },
  {
    id: "log26-pro-a02-componentes",
    escena: ESCENA_DEMANDA("Ventas mira la gráfica de Chicago y no entiende por qué sube y baja tanto."),
    pantallas: [
      { texto: "La demanda de Chicago parece caótica. En realidad mezcla varias fuerzas a la vez.",
        fig: { tipo: "serie", reales: CAFETERAS.Chicago.slice(ANTES) } },
      { texto: "Seis componentes forman la demanda. Separarlos ayuda a elegir el método de pronóstico.",
        fig: { tipo: "tarjetas", items: [
          { titulo: "Promedio", objeto: "regla-madera", texto: "El nivel alrededor del cual se mueve la demanda." },
          { titulo: "Tendencia", objeto: "escalera", texto: "Sube o baja de forma sostenida con el tiempo." },
          { titulo: "Estacional", objeto: "termometro-pared", texto: "Se repite cada año: más cafeteras en diciembre." },
          { titulo: "Cíclico", objeto: "noria", texto: "Ciclos de varios años, como la economía." },
          { titulo: "Aleatorio", objeto: "nube-tormenta", texto: "Lo que nadie puede predecir. Siempre queda algo." },
          { titulo: "Autocorrelación", objeto: "cadena-gancho", texto: "Lo de esta semana se parece a lo de la anterior." },
        ] } },
      { texto: "La parte aleatoria nunca desaparece. Un buen método la suaviza en vez de perseguirla.",
        fig: { tipo: "escena", quien: ["log-pron"], objetos: [{ id: "nube-tormenta", rotulo: "Ruido aleatorio" }], globo: "No persigas cada pico" } },
    ],
  },
  {
    id: "log26-pro-a03-promedios",
    escena: ESCENA_DEMANDA("Para Atlanta tienes 5 semanas de ventas anteriores. Toca pronosticar la semana 1.", ["log-pron", "log-compras"]),
    pantallas: [
      { texto: "Promedio móvil simple: el pronóstico es el promedio de las últimas n semanas.",
        fig: { tipo: "tabla", cabezaFila: "Semana", objeto: "cafetera-goteo", columnas: [{ id: "real", nombre: "Demanda real" }],
          filas: [-5, -4, -3, -2, -1].map((k) => fila(`Sem ${k}`, { real: ATL[ANTES + k] })) } },
      { texto: "Semana 1 con n = 3: (30 + 58 + 37) ÷ 3 = 41,67 cafeteras.",
        fig: { tipo: "tabla", cabezaFila: "Semana", resaltar: "pron", formula: "= PROMEDIO(3 anteriores)",
          columnas: [{ id: "real", nombre: "Real" }, { id: "pron", nombre: "PMS de 3" }],
          filas: [0, 1, 2, 3].map((k) => fila(`Sem ${k + 1}`, { real: REAL_ATL[k], pron: r2(PMS3_ATL[k]) })) } },
      { texto: "Cada semana la ventana avanza: entra la venta nueva y sale la más vieja.",
        fig: { tipo: "serie", reales: REAL_ATL, pron: PMS3_ATL, etiquetaPron: "PMS de 3" } },
      { texto: "Con n grande el pronóstico es más suave, pero reacciona tarde a los cambios.",
        fig: { tipo: "tarjetas", items: [
          { titulo: "n pequeño (3)", objeto: "reloj-arena", texto: "Reacciona rápido, pero salta con cada pico." },
          { titulo: "n grande (5)", objeto: "estiba-cajas", texto: "Más estable, pero llega tarde cuando la demanda cambia de verdad." },
        ] } },
      { texto: "Promedio ponderado: la semana más reciente pesa más. Los pesos siempre suman 1.",
        fig: { tipo: "tabla", cabezaFila: "Mes", objeto: "balanza-viga", columnas: [{ id: "v", nombre: "Ventas" }, { id: "w", nombre: "Peso" }],
          filas: [fila("Mes 1", { v: 100, w: 0.1 }), fila("Mes 2", { v: 90, w: 0.2 }), fila("Mes 3", { v: 105, w: 0.3 }), fila("Mes 4", { v: 95, w: 0.4 })],
          total: { nombre: "Pronóstico mes 5", v: { v: 97.5, w: 1 } }, pie: "0,1·100 + 0,2·90 + 0,3·105 + 0,4·95 = 97,5" } },
    ],
  },
  {
    id: "log26-pro-a04-suavizamiento",
    escena: ESCENA_DEMANDA("En Dallas no quieres guardar tantas semanas de datos. Basta el último pronóstico y la última venta.", ["log-pron", "log-compras"], "taza-cafe"),
    pantallas: [
      { texto: "Suavizamiento exponencial: el pronóstico nuevo corrige el anterior con una parte del error.",
        fig: { tipo: "tarjetas", items: [
          { titulo: "Ft = Ft−1 + α (At−1 − Ft−1)", objeto: "taza-cafe", texto: "Pronóstico anterior más α veces lo que se equivocó." },
          { titulo: "α entre 0 y 1", objeto: "palanca-hierro", texto: "α alto reacciona rápido; α bajo suaviza más." },
        ] } },
      { texto: "Dallas arranca con el promedio de 3 semanas: 49. Luego 49 + 0,2 × (27 − 49) = 44,6.",
        fig: { tipo: "tabla", cabezaFila: "Semana", resaltar: "pron", formula: "= F + 0,2 × (Real − F)",
          columnas: [{ id: "real", nombre: "Real" }, { id: "pron", nombre: "SE α 0,2" }],
          filas: [0, 1, 2, 3].map((k) => fila(`Sem ${k + 1}`, { real: REAL_DAL[k], pron: r2(SE2_DAL[k]) })) } },
      { texto: "Con α 0,2 la línea apenas se mueve: suaviza los picos de Dallas.",
        fig: { tipo: "serie", reales: REAL_DAL, pron: SE2_DAL, etiquetaPron: "SE α 0,2" } },
      { texto: "Con α 0,7 la línea persigue cada venta: reacciona rápido, pero también al ruido.",
        fig: { tipo: "serie", reales: REAL_DAL, pron: SE7_DAL, etiquetaPron: "SE α 0,7" } },
      { texto: "Si la demanda crece, el suavizamiento simple se queda atrás. Se agrega la tendencia T.",
        fig: { tipo: "tarjetas", items: [
          { titulo: "F: el nivel", objeto: "taza-cafe", texto: "Ft = PITt−1 + α (At−1 − PITt−1)" },
          { titulo: "T: la tendencia", objeto: "escalera", texto: "Tt = Tt−1 + δ (Ft − PITt−1)" },
          { titulo: "PIT = F + T", objeto: "papel-milimetrado", texto: "El pronóstico que incluye la tendencia." },
        ] } },
    ],
  },
  {
    id: "log26-pro-a05-errores",
    escena: ESCENA_DEMANDA("Finanzas quiere saber qué método confiar. Hay que medir cuánto se equivoca cada uno.", ["log-pron", "log-finanzas"], "semaforo"),
    pantallas: [
      { texto: "El error de cada semana es real menos pronóstico. Su valor absoluto quita el signo.",
        fig: { tipo: "tabla", cabezaFila: "Semana", resaltar: "err", formula: "= ABS(Real − Pronóstico)",
          columnas: [{ id: "real", nombre: "Real" }, { id: "pron", nombre: "PMS 3" }, { id: "err", nombre: "|Error|" }],
          filas: [0, 1, 2, 3].map((k) => fila(`Sem ${k + 1}`, { real: REAL_ATL[k], pron: r2(PMS3_ATL[k]), err: r2(Math.abs(REAL_ATL[k] - PMS3_ATL[k])) })) } },
      { texto: "Tres medidas del error. Cada una responde una pregunta distinta.",
        fig: { tipo: "tarjetas", items: [
          { titulo: "DMA", objeto: "regla-madera", texto: "Desviación media absoluta: cuántas unidades falla, en promedio." },
          { titulo: "EPMA", objeto: "calculadora", texto: "El error en porcentaje de la demanda: compara series distintas." },
          { titulo: "Señal de rastreo", objeto: "semaforo", texto: "Suma de errores ÷ DMA. Dice si el sesgo es hacia arriba o abajo." },
        ] } },
      { texto: "Señal positiva: la demanda supera al pronóstico. Negativa: el pronóstico se pasa.",
        fig: { tipo: "escena", quien: ["log-finanzas"], objetos: [{ id: "semaforo", rotulo: "Fuera de ±4: revisar el método" }], globo: "¿Hacia dónde falla?" } },
      { texto: "Gana el método con menor DMA. Mueve el simulador y compáralos.",
        fig: { tipo: "simPronostico", centro: "Atlanta", metodo: "pms" } },
    ],
  },
  {
    id: "log26-pro-a06-simulador",
    portada: false,
    escena: ESCENA_DEMANDA("Es el taller: cinco centros, dos métodos. Prueba cuál se equivoca menos en cada ciudad.", ["log-pron", "log-compras"]),
    pantallas: [
      { texto: "Elige un centro y un método. Mira cómo cambian el DMA y la señal.",
        fig: { tipo: "simPronostico", centro: "Dallas", metodo: "se" } },
      { texto: "Prueba Chicago: su demanda es tan irregular que ningún método baja mucho el error.",
        fig: { tipo: "simPronostico", centro: "Chicago", metodo: "pms" } },
    ],
  },
  {
    id: "log26-pro-a07-regresion",
    escena: ESCENA_DEMANDA("Ventas tiene 12 trimestres de datos que crecen. Quiere una recta para proyectar el siguiente año.", ["log-pron", "log-practicante"], "plano-cuadriculado"),
    pantallas: [
      { texto: "Regresión lineal: una recta Y = a + b·t que pasa lo más cerca posible de los datos.",
        fig: { tipo: "tarjetas", items: [
          { titulo: "b: la pendiente", objeto: "escalera", texto: "Cuánto crece la demanda por periodo." },
          { titulo: "a: el intercepto", objeto: "regla-madera", texto: "Dónde arranca la recta en t = 0." },
        ] } },
      { texto: "En el ejemplo del libro, b = 359,6 y a = 441,67. El trimestre 13 da 5116,5.",
        fig: { tipo: "tabla", cabezaFila: "Dato", objeto: "plano-cuadriculado", columnas: [{ id: "v", nombre: "Valor" }],
          filas: [fila("b (pendiente)", { v: 359.6 }), fila("a (intercepto)", { v: 441.67 }), fila("Y del trimestre 13", { v: 5116.5 })] } },
      { texto: "Si hay estaciones, se calcula un factor: venta de la estación ÷ promedio.",
        fig: { tipo: "tabla", cabezaFila: "Estación", resaltar: "f", formula: "= Ventas ÷ 250",
          columnas: [{ id: "v", nombre: "Ventas" }, { id: "f", nombre: "Factor" }, { id: "p", nombre: "Pronóstico" }],
          filas: [fila("Primavera", { v: 200, f: 0.8, p: 220 }), fila("Verano", { v: 350, f: 1.4, p: 385 }), fila("Otoño", { v: 300, f: 1.2, p: 330 }), fila("Invierno", { v: 150, f: 0.6, p: 165 })],
          pie: "Pronóstico = 275 × factor" } },
      { texto: "Sin datos, se pronostica con juicio: encuestas, paneles, analogías, Delphi o CPFR con clientes.",
        fig: { tipo: "tarjetas", items: [
          { titulo: "Investigación de mercado", objeto: "portapapeles", texto: "Preguntar a los clientes qué piensan comprar." },
          { titulo: "Consenso de panel", objeto: "mesa-redonda", texto: "Expertos discuten juntos hasta acordar." },
          { titulo: "Analogía histórica", objeto: "album-fotos", texto: "Un producto parecido del pasado sirve de guía." },
          { titulo: "Delphi", objeto: "sobre-carta", texto: "Expertos anónimos responden por rondas hasta converger." },
          { titulo: "CPFR", objeto: "apreton-manos", texto: "Cliente y proveedor pronostican juntos con datos compartidos." },
        ] } },
    ],
  },
];
