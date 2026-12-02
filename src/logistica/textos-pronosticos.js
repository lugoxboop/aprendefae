/*
 * ═══════════════════════════════════════════════════════════════════════════
 * LOGÍSTICA · TEMA 2 · PRONÓSTICOS — los textos de las Hacer
 *
 * Fuente: Jacobs, cap. 18 (fórmulas, ejemplos 18.1 a 18.3, problema resuelto
 * 4) y su ejercicio de análisis: la cafetera en cinco centros de
 * distribución, el taller que pide el profesor (PMS de 5 y 3, SE con α 0,2 y
 * 0,4, DMA, EPMA y señal de rastreo). Fichas: orquestador/conocimiento/
 * logistica/fichas.md.
 *
 * Hilo de historia: el estudiante es analista de demanda de la marca de
 * cafeteras y pronostica las ventas semanales de sus centros de distribución.
 * Las cifras de los pronósticos salen de aprender/calculos.js (las mismas que
 * se midieron contra la tabla del libro), redondeadas a 2 decimales.
 * ═══════════════════════════════════════════════════════════════════════════
 */
import { CAFETERAS, ANTES, pms, se } from "./aprender/calculos.js";

const it = (id, texto, clave, retro, extra = {}) => ({ id, texto, clave, retro, ...extra });
const ent = (id, nombre, clave, extra = {}) => ({ id, nombre, clave, tolerancia: 0, miles: true, ...extra });
const r2 = (v) => Math.round(v * 100) / 100;
const SEM = (k) => (k < 0 ? `Sem ${k}` : `Sem ${k + 1}`);

/* Las filas de una hoja semanal: las `previas` semanas de antes y las primeras `n` del taller. */
function semanas(centro, previas, n, f) {
  const s = CAFETERAS[centro];
  const out = [];
  for (let k = -previas; k < 0; k += 1) out.push({ id: `m${-k}`, nombre: `Sem ${k}`, v: { real: s[ANTES + k] } });
  for (let k = 0; k < n; k += 1) out.push({ id: `s${k + 1}`, nombre: SEM(k), v: { real: s[ANTES + k], ...f(k) } });
  return out;
}

const PMS3_ATL = pms(CAFETERAS.Atlanta, 3).map(r2);
const ERR3_ATL = PMS3_ATL.slice(0, 6).map((p, k) => r2(Math.abs(CAFETERAS.Atlanta[ANTES + k] - p)));
const DMA6_ATL = r2(ERR3_ATL.reduce((s, x) => s + x, 0) / 6);
const PMS5_BOS = pms(CAFETERAS.Boston, 5).map(r2);
const SE2_DAL = se(CAFETERAS.Dallas, 0.2, 3).map(r2);

/* ─── P01 · ¿Táctico o estratégico? ─── */
export const LOG_PRO_H01 = {
  id: "log26-pro-h01-horizonte",
  contexto: "La marca de cafeteras recibe pedidos de pronóstico de todas las áreas. Unos miran la próxima semana; otros, varios años.",
  rol: "Eres analista de demanda de la marca de cafeteras.",
  consigna: "¿Es un pronóstico táctico o estratégico?",
  cierre: "Táctico: corto plazo, un artículo. Estratégico: mediano y largo plazo, demanda agregada.",
  protagonista: "log-pron",
  subtemas: ["log-pro-tipos"],
  elenco: ["log-pron", "log-ventas"],
  etapas: [{
    tipo: "clasificar",
    consigna: "¿Es un pronóstico táctico o estratégico?",
    destinos: [
      { id: "tactico", nombre: "Táctico", pista: "semanas, un artículo" },
      { id: "estrategico", nombre: "Estratégico", pista: "meses o años, agregado" },
    ],
    partida: { porClave: 3 },
    banco: [
      it("pro-h01-01", "Cuántas cafeteras pedir para Atlanta la próxima semana.", "tactico", "Una semana y un artículo: táctico."),
      it("pro-h01-02", "Cuántos vendedores poner en tienda el sábado.", "tactico", "Personal de corto plazo: táctico."),
      it("pro-h01-03", "Cuánto inventario de filtros tener este mes.", "tactico", "Inventario de un artículo a corto plazo: táctico."),
      it("pro-h01-04", "Cuántas cafeteras se venderán el próximo año, sumando todos los modelos.", "estrategico", "Demanda agregada de un año: estratégico."),
      it("pro-h01-05", "Si hace falta otra planta en los próximos tres años.", "estrategico", "Capacidad a largo plazo: estratégico."),
      it("pro-h01-06", "Dónde abrir un nuevo centro de distribución.", "estrategico", "Ubicación: decisión estratégica."),
    ],
  }],
};

/* ─── P02 · Las seis caras de la demanda ─── */
export const LOG_PRO_H02 = {
  id: "log26-pro-h02-componentes",
  contexto: "Al mirar dos años de ventas de cafeteras, Ventas anotó lo que ve en la gráfica.",
  rol: "Eres analista de demanda y separas los componentes.",
  consigna: "¿Qué componente de la demanda describe cada nota?",
  cierre: "Promedio, tendencia, estacional, cíclico, aleatorio y autocorrelación: las seis caras.",
  protagonista: "log-pron",
  subtemas: ["log-pro-componentes"],
  elenco: ["log-pron", "log-ventas"],
  etapas: [{
    tipo: "clasificar",
    consigna: "¿Qué componente de la demanda describe cada nota?",
    destinos: [
      { id: "promedio", nombre: "Promedio" },
      { id: "tendencia", nombre: "Tendencia" },
      { id: "estacional", nombre: "Estacional" },
      { id: "ciclico", nombre: "Cíclico" },
      { id: "aleatorio", nombre: "Aleatorio" },
      { id: "auto", nombre: "Autocorrelación" },
    ],
    partida: { todas: true },
    banco: [
      it("pro-h02-01", "Las ventas giran alrededor de 40 por semana.", "promedio", "El nivel alrededor del que se mueve la demanda: promedio."),
      it("pro-h02-02", "Cada año se vende un 5 % más que el anterior.", "tendencia", "Un crecimiento sostenido es tendencia."),
      it("pro-h02-03", "Cada diciembre se venden el doble de cafeteras.", "estacional", "Se repite en la misma época de cada año: estacional."),
      it("pro-h02-04", "Cada varios años una recesión baja las ventas.", "ciclico", "Ciclos de varios años, como la economía: cíclico."),
      it("pro-h02-05", "Una semana vende 30 y la otra 55, sin causa conocida.", "aleatorio", "Variación sin explicación: aleatoria."),
      it("pro-h02-06", "Si una semana vende alto, la siguiente suele vender alto también.", "auto", "El valor depende del anterior: autocorrelación."),
    ],
  }],
};

/* ─── P03 · PMS de 3 semanas en Atlanta (taller, pregunta 1) ─── */
export const LOG_PRO_H03 = {
  id: "log26-pro-h03-pms3",
  contexto: "Atlanta pide pronosticar cada semana con el promedio de las tres semanas anteriores.",
  rol: "Eres analista de demanda del centro de Atlanta.",
  consigna: "Reproduce la hoja del promedio móvil de 3 semanas.",
  cierre: "En las 13 semanas, el PMS de 3 en Atlanta da un DMA de 11,44.",
  protagonista: "log-pron",
  subtemas: ["log-pro-promedios", "log-pro-errores"],
  elenco: ["log-pron", "log-compras"],
  etapas: [
    {
      tipo: "micros",
      consigna: "Calcula el pronóstico de cada semana.",
      pasos: [{
        tipo: "hoja", id: "pro-h03-pms", subtemas: ["log-pro-promedios"], ejemplo: true, cabezaFila: "Semana",
        consigna: "Calcula el pronóstico de cada semana.",
        contexto: "Usa 2 decimales.",
        columnas: [{ id: "real", nombre: "Demanda real" }, { id: "pron", nombre: "PMS de 3", formula: "= PROMEDIO(3 semanas anteriores)" }],
        filas: semanas("Atlanta", 3, 6, (k) => ({ pron: PMS3_ATL[k] })),
        llenar: "pron", tolerancia: 0.05, formulaVisible: true,
        trampas: [{ valor: 38.33, fila: "s2", retro: "Ese promedio incluye la semana 2. Usa solo las tres anteriores." }],
        retro: "Pronóstico = promedio de las 3 semanas justo antes.",
      }],
    },
    {
      tipo: "micros",
      consigna: "Ahora mide qué tanto se equivocó.",
      pasos: [{
        tipo: "hoja", id: "pro-h03-error", subtemas: ["log-pro-errores"], ejemplo: true, cabezaFila: "Semana",
        consigna: "Calcula el error absoluto de cada semana.",
        columnas: [{ id: "real", nombre: "Real" }, { id: "pron", nombre: "PMS 3" }, { id: "err", nombre: "|Error|", formula: "= ABS(Real − Pronóstico)" }],
        filas: semanas("Atlanta", 0, 6, (k) => ({ pron: PMS3_ATL[k], err: ERR3_ATL[k] })),
        llenar: "err", tolerancia: 0.05,
        total: { nombre: "DMA de estas 6 semanas", clave: DMA6_ATL, tolerancia: 0.05, formula: "= PROMEDIO(errores absolutos)", retro: "DMA = suma de errores absolutos ÷ 6." },
        trampas: [{ valor: -8.67, fila: "s1", retro: "Es error absoluto: sin signo." }],
        retro: "Error absoluto = |real − pronóstico|, siempre positivo.",
      }],
    },
  ],
};

/* ─── P04 · PMS de 5 semanas en Boston ─── */
export const LOG_PRO_H04 = {
  id: "log26-pro-h04-pms5",
  contexto: "Boston prefiere un promedio más largo: las cinco semanas anteriores.",
  rol: "Eres analista de demanda del centro de Boston.",
  consigna: "Calcula el promedio móvil de 5 semanas.",
  cierre: "Más semanas en el promedio: más suave, pero llega tarde a los cambios.",
  protagonista: "log-pron",
  subtemas: ["log-pro-promedios"],
  elenco: ["log-pron", "log-compras"],
  etapas: [{
    tipo: "micros",
    consigna: "Calcula el promedio móvil de 5 semanas.",
    pasos: [
      {
        tipo: "hoja", id: "pro-h04-pms", subtemas: ["log-pro-promedios"], cabezaFila: "Semana",
        consigna: "Calcula el promedio móvil de 5 semanas.",
        columnas: [{ id: "real", nombre: "Demanda real" }, { id: "pron", nombre: "PMS de 5", formula: "= PROMEDIO(5 semanas anteriores)" }],
        filas: semanas("Boston", 5, 4, (k) => ({ pron: PMS5_BOS[k] })),
        llenar: "pron", tolerancia: 0.05,
        retro: "Suma las 5 semanas justo antes y divide entre 5.",
      },
      {
        id: "pro-h04-02", consigna: "¿Cuál sigue más rápido un cambio de la demanda?",
        destinos: [{ id: "tres", nombre: "PMS de 3" }, { id: "cinco", nombre: "PMS de 5" }],
        clave: "tres",
        retros: { cinco: "Con 5 semanas, el dato nuevo pesa 1/5: tarda más en notarse." },
        despues: "Periodo corto: reacciona rápido, pero oscila más.",
      },
    ],
  }],
};

/* ─── P05 · Promedio móvil ponderado (Jacobs, ejemplo del PMP) ─── */
export const LOG_PRO_H05 = {
  id: "log26-pro-h05-ponderado",
  contexto: "Una tienda vendió 100, 90, 105 y 95 cafeteras en los meses 1 a 4. Quiere pesar más lo reciente.",
  rol: "Eres analista de demanda y calculas el promedio ponderado.",
  consigna: "Pronostica con pesos 0,4; 0,3; 0,2 y 0,1.",
  cierre: "Con pesos, lo reciente cuenta más. Los pesos siempre suman 1.",
  protagonista: "log-pron",
  subtemas: ["log-pro-promedios"],
  elenco: ["log-pron", "log-ventas"],
  etapas: [{
    tipo: "micros",
    consigna: "Pronostica con pesos 0,4; 0,3; 0,2 y 0,1.",
    pasos: [
      {
        id: "pro-h05-01", consigna: "¿Cuánto deben sumar los pesos?",
        destinos: [{ id: "uno", nombre: "1" }, { id: "cien", nombre: "100" }, { id: "n", nombre: "El número de meses" }],
        barajar: true, clave: "uno",
        retros: { cien: "Se escriben como fracción: 0,4 + 0,3 + 0,2 + 0,1 = 1.", n: "Suman 1, sin importar cuántos meses uses." },
      },
      {
        tipo: "casillas", id: "pro-h05-02", subtemas: ["log-pro-promedios"],
        consigna: "Pronostica el mes 5.",
        texto: "Mes 4: 95 (peso 0,4) · mes 3: 105 (0,3) · mes 2: 90 (0,2) · mes 1: 100 (0,1)",
        casillas: [ent("f5", "Pronóstico del mes 5", 97.5, { miles: false, tolerancia: 0.01, trampas: [{ valor: 101.5, retro: "Invertiste los pesos: el 0,4 va al mes más reciente." }] })],
        retro: "0,4 × 95 + 0,3 × 105 + 0,2 × 90 + 0,1 × 100 = 97,5.",
      },
      {
        tipo: "casillas", id: "pro-h05-03", subtemas: ["log-pro-promedios"],
        consigna: "El mes 5 vendió 110. Pronostica el mes 6.",
        texto: "Ahora el 0,4 va al mes 5: 110 · 95 · 105 · 90",
        casillas: [ent("f6", "Pronóstico del mes 6", 102.5, { miles: false, tolerancia: 0.01 })],
        retro: "0,4 × 110 + 0,3 × 95 + 0,2 × 105 + 0,1 × 90 = 102,5.",
      },
    ],
  }],
};

/* ─── P06 · Suavizamiento exponencial con α 0,2 en Dallas (taller, pregunta 2) ─── */
export const LOG_PRO_H06 = {
  id: "log26-pro-h06-suavizamiento",
  contexto: "Dallas quiere un método que no guarde tantas semanas: el suavizamiento exponencial.",
  rol: "Eres analista de demanda del centro de Dallas.",
  consigna: "Reproduce la hoja del suavizamiento exponencial.",
  cierre: "En las 13 semanas, Dallas con α 0,2 da un DMA de 10,24.",
  protagonista: "log-pron",
  subtemas: ["log-pro-suavizamiento"],
  elenco: ["log-pron", "log-compras"],
  etapas: [
    {
      tipo: "micros",
      consigna: "Primero, la fórmula y el arranque.",
      pasos: [
        {
          tipo: "casillas", id: "pro-h06-01", subtemas: ["log-pro-suavizamiento"],
          consigna: "Calienta con el ejemplo del libro.",
          texto: "Pronóstico anterior 1050 · real 1000 · α = 0,05",
          casillas: [ent("f", "Nuevo pronóstico", 1047.5, { miles: false, tolerancia: 0.01, trampas: [{ valor: 1002.5, retro: "Partes del pronóstico, no de la venta: 1050 + 0,05 × (1000 − 1050)." }] })],
          retro: "F = 1050 + 0,05 × (1000 − 1050) = 1047,5.",
        },
        {
          tipo: "casillas", id: "pro-h06-02", subtemas: ["log-pro-suavizamiento"],
          consigna: "¿Con qué pronóstico arranca la semana 1?",
          texto: "Dallas, semanas −3 a −1: 40 · 64 · 43 (promedio de las tres)",
          casillas: [ent("f1", "Pronóstico de la semana 1", 49, { miles: false, tolerancia: 0.01 })],
          retro: "(40 + 64 + 43) ÷ 3 = 49.",
        },
      ],
    },
    {
      tipo: "micros",
      consigna: "Ahora, semana a semana con α = 0,2.",
      pasos: [{
        tipo: "hoja", id: "pro-h06-se", subtemas: ["log-pro-suavizamiento"], ejemplo: true, cabezaFila: "Semana",
        consigna: "Calcula el pronóstico de cada semana con α = 0,2.",
        contexto: "Usa 2 decimales.",
        columnas: [{ id: "real", nombre: "Demanda real" }, { id: "pron", nombre: "SE α 0,2", formula: "= F anterior + 0,2 × (Real anterior − F anterior)" }],
        filas: semanas("Dallas", 0, 6, (k) => ({ pron: SE2_DAL[k] })),
        llenar: "pron", tolerancia: 0.06, formulaVisible: true,
        retro: "Nuevo = pronóstico anterior + 0,2 × (real anterior − pronóstico anterior).",
      }],
    },
  ],
};

/* ─── P07 · Suavizamiento con tendencia (Jacobs, ejemplo 18.1) ─── */
export const LOG_PRO_H07 = {
  id: "log26-pro-h07-tendencia",
  contexto: "Las ventas suben cada mes y el suavizamiento simple se queda atrás. Toca sumarle la tendencia.",
  rol: "Eres analista de demanda y ajustas por tendencia.",
  consigna: "Aplica el suavizamiento con tendencia del ejemplo 18.1.",
  cierre: "Con α y δ, el pronóstico persigue la subida en vez de quedarse atrás.",
  protagonista: "log-pron",
  subtemas: ["log-pro-suavizamiento"],
  elenco: ["log-pron", "log-practicante"],
  etapas: [{
    tipo: "micros",
    consigna: "Aplica el suavizamiento con tendencia del ejemplo 18.1.",
    pasos: [
      {
        tipo: "casillas", id: "pro-h07-01", subtemas: ["log-pro-suavizamiento"],
        consigna: "Calcula F y la nueva tendencia.",
        texto: "PIT anterior 110 · T anterior 10 · real 115 · α 0,2 · δ 0,3",
        casillas: [
          ent("f", "F = 110 + 0,2 × (115 − 110)", 111, { miles: false, tolerancia: 0.01 }),
          ent("t", "T = 10 + 0,3 × (111 − 110)", 10.3, { miles: false, tolerancia: 0.01 }),
        ],
        retro: "F = 110 + 0,2 × 5 = 111. T = 10 + 0,3 × 1 = 10,3.",
      },
      {
        tipo: "casillas", id: "pro-h07-02", subtemas: ["log-pro-suavizamiento"],
        consigna: "Suma la tendencia al pronóstico.",
        texto: "PIT = F + T = 111 + 10,3",
        casillas: [ent("pit", "Pronóstico incluida la tendencia (PIT)", 121.3, { miles: false, tolerancia: 0.01 })],
        retro: "PIT = 111 + 10,3 = 121,3.",
      },
      {
        tipo: "casillas", id: "pro-h07-03", subtemas: ["log-pro-suavizamiento"],
        consigna: "El mes siguiente se vendieron 120. Repite.",
        texto: "PIT anterior 121,3 · T anterior 10,3 · real 120",
        casillas: [
          ent("f", "F", 121.04, { miles: false, tolerancia: 0.01 }),
          ent("t", "T", 10.22, { miles: false, tolerancia: 0.01 }),
          ent("pit", "PIT", 131.26, { miles: false, tolerancia: 0.02 }),
        ],
        retro: "F = 121,3 + 0,2 × (−1,3) = 121,04; T = 10,3 + 0,3 × (−0,26) = 10,22.",
      },
    ],
  }],
};

/* ─── P08 · DMA, EPMA y señal de rastreo (Jacobs, problema resuelto 4) ─── */
const REAL_PR4 = [700, 760, 780, 790, 850, 950];
const PRON_PR4 = [660, 840, 750, 835, 910, 890];
const DESV_PR4 = [40, -80, 30, -45, -60, 60];
const SCEP_PR4 = [40, -40, -10, -55, -115, -55];
const MES_PR4 = ["Oct", "Nov", "Dic", "Ene", "Feb", "Mar"];
const filasPR4 = (f) => MES_PR4.map((m, k) => ({ id: m.toLowerCase(), nombre: m, v: { real: REAL_PR4[k], pron: PRON_PR4[k], ...f(k) } }));
export const LOG_PRO_H08 = {
  id: "log26-pro-h08-senal",
  contexto: "Seis meses de pronósticos de cafeteras industriales. La gerencia pregunta si el método está sesgado.",
  rol: "Eres analista de demanda y auditas el pronóstico.",
  consigna: "Calcula DMA, EPMA y señal de rastreo.",
  cierre: "SR = −1,05: dentro de los límites. No hay evidencia para cambiar el método.",
  protagonista: "log-pron",
  subtemas: ["log-pro-errores"],
  elenco: ["log-pron", "log-finanzas"],
  etapas: [
    {
      tipo: "micros",
      consigna: "Calcula la desviación de cada mes.",
      pasos: [{
        tipo: "hoja", id: "pro-h08-desv", subtemas: ["log-pro-errores"], ejemplo: true,
        consigna: "Calcula la desviación de cada mes.",
        contexto: "Con signo: si el real quedó por debajo, es negativa.",
        columnas: [{ id: "real", nombre: "Real" }, { id: "pron", nombre: "Pronóstico" }, { id: "desv", nombre: "Desviación", formula: "= Real − Pronóstico" }],
        filas: filasPR4((k) => ({ desv: DESV_PR4[k] })),
        llenar: "desv",
        trampas: [{ valor: 80, fila: "nov", retro: "760 está por debajo de 840: la desviación es −80." }],
        retro: "Desviación = real − pronóstico, con su signo.",
      }],
    },
    {
      tipo: "micros",
      consigna: "Acumula los errores y saca los indicadores.",
      pasos: [
        {
          tipo: "hoja", id: "pro-h08-scep", subtemas: ["log-pro-errores"], ejemplo: true,
          consigna: "Acumula la suma corriente de errores (SCEP).",
          columnas: [{ id: "desv", nombre: "Desviación" }, { id: "scep", nombre: "SCEP", formula: "= SCEP anterior + Desviación" }],
          filas: filasPR4((k) => ({ desv: DESV_PR4[k], scep: SCEP_PR4[k] })),
          llenar: "scep",
          retro: "SCEP = la suma acumulada de las desviaciones, con signo.",
        },
        {
          tipo: "casillas", id: "pro-h08-ind", subtemas: ["log-pro-errores"],
          consigna: "Calcula los tres indicadores.",
          texto: "Suma de |desviaciones| = 315 · SCEP final = −55 · 6 meses",
          casillas: [
            ent("dma", "DMA (315 ÷ 6)", 52.5, { miles: false, tolerancia: 0.01 }),
            ent("sr", "Señal de rastreo (SCEP ÷ DMA)", -1.05, { miles: false, tolerancia: 0.01, signo: true }),
            ent("epma", "EPMA (%)", 6.53, { miles: false, tolerancia: 0.02 }),
          ],
          retro: "DMA 315/6 = 52,5. SR −55/52,5 = −1,05. EPMA = promedio de |error|/real × 100.",
        },
      ],
    },
  ],
};

/* ─── P09 · ¿Qué dice la tabla del taller? ─── */
export const LOG_PRO_H09 = {
  id: "log26-pro-h09-que-metodo",
  contexto: "Ya está la tabla del taller: DMA de cuatro métodos en los cinco centros. Ahora hay que leerla.",
  rol: "Eres analista de demanda y recomiendas un método.",
  consigna: "Interpreta los resultados del taller.",
  cierre: "No hay un método ganador para todos: se elige con el error, centro por centro.",
  protagonista: "log-pron",
  subtemas: ["log-pro-errores", "log-pro-suavizamiento"],
  elenco: ["log-pron", "log-finanzas"],
  etapas: [{
    tipo: "micros",
    consigna: "Interpreta los resultados del taller.",
    pasos: [
      {
        id: "pro-h09-01", contexto: "Atlanta: PMS5 11,17 · PMS3 11,44 · SE 0,2 10,76 · SE 0,4 11,87",
        consigna: "¿Qué método recomiendas para Atlanta?",
        destinos: [{ id: "se2", nombre: "SE α 0,2" }, { id: "pms5", nombre: "PMS de 5" }, { id: "se4", nombre: "SE α 0,4" }],
        barajar: true, clave: "se2",
        retros: { pms5: "11,17 es mayor que 10,76: gana el DMA más bajo.", se4: "Ese es el DMA más alto de Atlanta." },
      },
      {
        id: "pro-h09-02", contexto: "Dallas: SE 0,2 da 10,24 y SE 0,4 da 9,52.",
        consigna: "¿Qué le conviene a la demanda de Dallas?",
        destinos: [{ id: "rapido", nombre: "Reaccionar más rápido (α alto)" }, { id: "lento", nombre: "Suavizar más (α bajo)" }],
        clave: "rapido",
        retros: { lento: "Con α 0,4 el error bajó: le sirve reaccionar más rápido." },
      },
      {
        id: "pro-h09-03", contexto: "Los Ángeles, PMS de 5: señal de rastreo = 2,12.",
        consigna: "¿Qué indica esa señal positiva?",
        destinos: [{ id: "corto", nombre: "La demanda real suele superar al pronóstico" }, { id: "largo", nombre: "El pronóstico suele pasarse" }, { id: "nada", nombre: "El error es cero" }],
        barajar: true, clave: "corto",
        retros: { largo: "Si el pronóstico se pasara, la suma de errores sería negativa.", nada: "SR mide el sesgo, no el tamaño: 2,12 no es cero." },
      },
      {
        id: "pro-h09-04", contexto: "Chicago tiene el DMA más alto con los cuatro métodos.",
        consigna: "¿Por qué?",
        destinos: [{ id: "irregular", nombre: "Su demanda es más irregular" }, { id: "mal", nombre: "Usó mal las fórmulas" }],
        clave: "irregular",
        retros: { mal: "Las fórmulas son las mismas; su demanda salta (hasta 95 en una semana)." },
      },
      {
        id: "pro-h09-05", consigna: "Si un solo centro atendiera todo el país, su pronóstico sería…",
        destinos: [{ id: "mejor", nombre: "Más preciso: los errores se compensan" }, { id: "peor", nombre: "Menos preciso: hay más demanda" }],
        clave: "mejor",
        retros: { peor: "Sumar demandas compensa altas con bajas: el agregado es más estable." },
      },
    ],
  }],
};

/* ─── P10 · Regresión y estacionalidad (Jacobs, ejemplos 18.2 y 18.3) ─── */
const EST = [200, 350, 300, 150];
const FAC = [0.8, 1.4, 1.2, 0.6];
const PRO = [220, 385, 330, 165];
const ESTACIONES = ["Primavera", "Verano", "Otoño", "Invierno"];
export const LOG_PRO_H10 = {
  id: "log26-pro-h10-regresion",
  contexto: "Doce trimestres de ventas que crecen. La gerencia quiere la recta de tendencia y los factores de temporada.",
  rol: "Eres analista de demanda y ajustas la recta.",
  consigna: "Calcula la recta y los factores estacionales.",
  cierre: "Recta Y = 441,67 + 359,6t; factores 0,8 · 1,4 · 1,2 · 0,6.",
  protagonista: "log-pron",
  subtemas: ["log-pro-regresion"],
  elenco: ["log-pron", "log-practicante"],
  etapas: [
    {
      tipo: "micros",
      consigna: "Ajusta la recta del ejemplo 18.2.",
      pasos: [
        {
          tipo: "casillas", id: "pro-h10-01", subtemas: ["log-pro-regresion"],
          consigna: "Calcula la pendiente b y la intersección a.",
          texto: "n 12 · Σty 268 200 · Σt² 650 · t̄ 6,5 · ȳ 2779,17",
          casillas: [
            ent("b", "b = (Σty − n·t̄·ȳ) ÷ (Σt² − n·t̄²)", 359.6, { miles: false, tolerancia: 0.1 }),
            ent("a", "a = ȳ − b·t̄", 441.67, { miles: false, tolerancia: 0.5 }),
          ],
          retro: "b = (268 200 − 216 775) ÷ (650 − 507) = 359,6; a = 2779,17 − 359,6 × 6,5.",
        },
        {
          tipo: "casillas", id: "pro-h10-02", subtemas: ["log-pro-regresion"],
          consigna: "Pronostica el trimestre 13.",
          texto: "Y = 441,67 + 359,6 × t",
          casillas: [ent("y", "Y del trimestre 13", 5116.5, { miles: false, tolerancia: 1 })],
          retro: "441,67 + 359,6 × 13 = 5116,5.",
        },
      ],
    },
    {
      tipo: "micros",
      consigna: "Ahora la temporada (ejemplo 18.3).",
      pasos: [
        {
          tipo: "hoja", id: "pro-h10-fac", subtemas: ["log-pro-regresion"], ejemplo: true, cabezaFila: "Estación",
          consigna: "Calcula el factor de cada estación.",
          contexto: "El año vendió 1000: 250 por estación en promedio.",
          columnas: [{ id: "v", nombre: "Ventas" }, { id: "f", nombre: "Factor", formula: "= Ventas ÷ 250" }],
          filas: ESTACIONES.map((e, k) => ({ id: e.toLowerCase(), nombre: e, v: { v: EST[k], f: FAC[k] } })),
          llenar: "f", tolerancia: 0.01, formulaVisible: true,
          retro: "Factor = ventas de la estación ÷ promedio por estación (250).",
        },
        {
          tipo: "hoja", id: "pro-h10-pron", subtemas: ["log-pro-regresion"], cabezaFila: "Estación",
          consigna: "El año próximo se esperan 1100. Pronostica cada estación.",
          contexto: "1100 ÷ 4 = 275 por estación.",
          columnas: [{ id: "f", nombre: "Factor" }, { id: "p", nombre: "Pronóstico", formula: "= 275 × Factor" }],
          filas: ESTACIONES.map((e, k) => ({ id: e.toLowerCase(), nombre: e, v: { f: FAC[k], p: PRO[k] } })),
          llenar: "p", tolerancia: 0.5,
          retro: "Pronóstico = 275 × factor de la estación.",
        },
      ],
    },
  ],
};

/* ─── P11 · Sin datos: técnicas cualitativas y CPFR ─── */
export const LOG_PRO_H11 = {
  id: "log26-pro-h11-cualitativas",
  contexto: "La marca lanza una cafetera nueva: no hay historia de ventas. Toca pronosticar de otras formas.",
  rol: "Eres analista de demanda del lanzamiento.",
  consigna: "¿Qué técnica están usando?",
  cierre: "Sin historia, se pronostica con juicio organizado: encuestas, paneles, analogías o Delphi.",
  protagonista: "log-pron",
  subtemas: ["log-pro-cualitativos"],
  elenco: ["log-pron", "log-ventas"],
  etapas: [{
    tipo: "clasificar",
    consigna: "¿Qué técnica están usando?",
    destinos: [
      { id: "mercado", nombre: "Investigación de mercado" },
      { id: "consenso", nombre: "Consenso de panel" },
      { id: "analogia", nombre: "Analogía histórica" },
      { id: "delphi", nombre: "Método Delphi" },
      { id: "cpfr", nombre: "CPFR" },
    ],
    partida: { todas: true },
    banco: [
      it("pro-h11-01", "Encuestan a 500 clientes sobre si comprarían la cafetera.", "mercado", "Preguntar a los consumidores: investigación de mercado."),
      it("pro-h11-02", "Ventas, finanzas y gerencia se reúnen y acuerdan una cifra.", "consenso", "Discusión abierta hasta un acuerdo: consenso de panel."),
      it("pro-h11-03", "Usan las ventas de la tostadora para estimar la cafetera.", "analogia", "Un producto parecido como guía: analogía histórica."),
      it("pro-h11-04", "Expertos anónimos responden en rondas hasta acercar sus cifras.", "delphi", "Anónimo y por rondas: Delphi."),
      it("pro-h11-05", "La cadena de tiendas y la marca comparten pronósticos y planean juntas el resurtido.", "cpfr", "Planear, pronosticar y resurtir en colaboración: CPFR."),
    ],
  }],
};

/* ─── P12 · El memorando del practicante ─── */
export const LOG_PRO_H12 = {
  id: "log26-pro-h12-memorando",
  contexto: "El practicante resumió el informe de pronósticos para la gerencia. Antes de enviarlo, revísalo.",
  rol: "Eres analista de demanda y revisas el memorando.",
  consigna: "Toca las frases con error y corrígelas.",
  cierre: "Memorando corregido: listo para la gerencia.",
  protagonista: "log-pron",
  subtemas: ["log-pro-promedios", "log-pro-suavizamiento", "log-pro-errores"],
  elenco: ["log-pron", "log-practicante"],
  etapas: [{
    tipo: "memorando",
    consigna: "Toca las frases con error y corrígelas.",
    membrete: "CAFETERAS · RESUMEN DE PRONÓSTICOS",
    partida: { conError: 3, correctas: 2 },
    frases: [
      { id: "pro-h12-01", texto: "El PMS de 5 semanas reacciona más rápido que el de 3.", error: true, subtema: "log-pro-promedios",
        buena: "El de 3 reacciona más rápido; el de 5 suaviza más.",
        malas: [{ texto: "Los dos reaccionan igual.", retro: "Con menos semanas, el dato nuevo pesa más." }, { texto: "El de 5 no se retrasa nunca.", retro: "Más semanas, más retraso ante cambios." }] },
      { id: "pro-h12-02", texto: "Con α = 0,9 el pronóstico casi ignora la última venta.", error: true, subtema: "log-pro-suavizamiento",
        buena: "Con α alto, la última venta pesa mucho: reacciona rápido.",
        malas: [{ texto: "α no cambia nada.", retro: "α decide cuánto pesa el último error." }, { texto: "Con α = 0,9 el pronóstico no cambia.", retro: "Cambia casi todo el error de golpe." }] },
      { id: "pro-h12-03", texto: "El DMA promedia los errores con su signo.", error: true, subtema: "log-pro-errores",
        buena: "Promedia el valor absoluto de los errores.",
        malas: [{ texto: "Suma los errores al cuadrado.", retro: "Eso es otra medida; el DMA usa valor absoluto." }, { texto: "Divide el error entre la demanda.", retro: "Eso se parece al EPMA." }] },
      { id: "pro-h12-04", texto: "El suavizamiento simple sigue bien una tendencia creciente.", error: true, subtema: "log-pro-suavizamiento",
        buena: "Se queda atrás ante tendencias; por eso existe el ajustado a la tendencia.",
        malas: [{ texto: "Se adelanta a la tendencia.", retro: "Se retrasa: solo mira el pasado." }, { texto: "Solo funciona con tendencia.", retro: "Funciona mejor sin tendencia." }] },
      { id: "pro-h12-05", texto: "En el promedio ponderado, los pesos suman 1.", error: false, subtema: "log-pro-promedios", retro: "Correcta: 0,4 + 0,3 + 0,2 + 0,1 = 1." },
      { id: "pro-h12-06", texto: "El EPMA expresa el error como porcentaje de la demanda real.", error: false, subtema: "log-pro-errores", retro: "Correcta: por eso sirve para comparar series." },
      { id: "pro-h12-07", texto: "Una señal de rastreo positiva indica que el pronóstico se queda corto.", error: false, subtema: "log-pro-errores", retro: "Correcta: la demanda real lo supera." },
    ],
  }],
};

export const PIEZAS_TEXTO_PRONOSTICOS = [
  LOG_PRO_H01, LOG_PRO_H02, LOG_PRO_H03, LOG_PRO_H04, LOG_PRO_H05, LOG_PRO_H06,
  LOG_PRO_H07, LOG_PRO_H08, LOG_PRO_H09, LOG_PRO_H10, LOG_PRO_H11, LOG_PRO_H12,
];
