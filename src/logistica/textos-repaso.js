/*
 * ═══════════════════════════════════════════════════════════════════════════
 * LOGÍSTICA · TEMA 4 · REPASO DE TODO EL CURSO — los textos de las Hacer
 *
 * Orden de Mateo (3-dic-2026): «un par de retos más para repasar y para
 * todo». Dos retos que cruzan los tres temas con el mismo hilo de historia
 * (la marca de cafeteras del taller de pronósticos):
 *
 *   R01 · Del pronóstico a la bodega: el caso completo en tres etapas
 *         (pronosticar → planear la producción → fijar el inventario).
 *   R02 · La caja de herramientas: qué método resuelve cada pedido, y el
 *         informe del trimestre para corregir.
 *
 * Cifras propias, redondas a propósito para que se hagan a mano: siguen las
 * fórmulas de Jacobs 18 y Render 12 y 13 (ver fichas.md).
 * ═══════════════════════════════════════════════════════════════════════════
 */
const it = (id, texto, clave, retro, extra = {}) => ({ id, texto, clave, retro, ...extra });
const dec = (id, nombre, clave, tolerancia = 0.01, extra = {}) => ({ id, nombre, clave, tolerancia, miles: false, ...extra });

/* El trimestre de la marca: producción nivelada de 1200 al mes. */
const TRIMESTRE = [
  { id: "ene", nombre: "Enero", prod: 1200, dem: 1000, final: 200 },
  { id: "feb", nombre: "Febrero", prod: 1200, dem: 1300, final: 100 },
  { id: "mar", nombre: "Marzo", prod: 1200, dem: 1300, final: 0 },
];

/* ─── R01 · Del pronóstico a la bodega (el caso completo) ─── */
export const LOG_REP_H01 = {
  id: "log26-rep-h01-caso-completo",
  contexto: "La marca de cafeteras arma su trimestre: pronostica la demanda, decide cuánto producir y fija el inventario de filtros.",
  rol: "Eres analista de logística y llevas el caso completo.",
  consigna: "Pronostica, planea la producción y fija el inventario.",
  cierre: "Pronóstico 1160, plan nivelado de $1200 en bodega y filtros de a 200 con ROP 80: el trimestre cuadra.",
  protagonista: "log-analista",
  subtemas: ["log-pro-suavizamiento", "log-pro-errores", "log-pla-costos", "log-pla-estrategias", "log-inv-eoq", "log-inv-rop", "log-inv-abc"],
  elenco: ["log-analista", "log-ventas", "log-bodega"],
  etapas: [
    {
      tipo: "micros",
      consigna: "Primero, pronostica la demanda de enero.",
      pasos: [
        {
          tipo: "casillas", id: "rep-h01-se", subtemas: ["log-pro-suavizamiento"],
          consigna: "Pronostica enero con suavizamiento exponencial.",
          texto: "Pronóstico de diciembre: 1100 · Venta real de diciembre: 1300 · α = 0,3",
          casillas: [dec("f", "F enero = 1100 + 0,3 × (1300 − 1100)", 1160, 0.5, {
            trampas: [
              { valor: 1490, retro: "α multiplica el error (1300 − 1100), no la venta." },
              { valor: 1300, retro: "Esa es la venta real: el pronóstico solo corrige una parte del error." },
            ],
          })],
          retro: "F = F anterior + α × (real − F anterior) = 1100 + 0,3 × 200 = 1160.",
        },
        {
          id: "rep-h01-02", subtemas: ["log-pro-errores"],
          contexto: "Seis meses seguidos la venta superó al pronóstico. Señal de rastreo: +5,2.",
          consigna: "¿Qué haces con el método?",
          destinos: [
            { id: "revisar", nombre: "Revisarlo: se queda corto una y otra vez" },
            { id: "seguir", nombre: "Seguir igual: el error es normal" },
            { id: "bajar", nombre: "Bajar el pronóstico de enero" },
          ],
          clave: "revisar",
          retros: {
            seguir: "+5,2 pasa el límite de ±4: hay sesgo, no ruido.",
            bajar: "La señal es positiva: la demanda está por ENCIMA del pronóstico.",
          },
          despues: "Señal fuera de ±4: el método está sesgado y hay que revisarlo.",
        },
        {
          tipo: "casillas", id: "rep-h01-dma", subtemas: ["log-pro-errores"],
          consigna: "Calcula el DMA de estos tres meses.",
          texto: "Errores (real − pronóstico): −40, +60 y −20",
          casillas: [dec("dma", "DMA", 40, 0.01, {
            trampas: [{ valor: 0, retro: "Sumaste con signo y se cancelaron. El DMA usa valores absolutos." }],
          })],
          retro: "DMA = (40 + 60 + 20) ÷ 3 = 40.",
        },
      ],
    },
    {
      tipo: "micros",
      consigna: "Ahora, planea la producción del trimestre.",
      pasos: [
        {
          tipo: "hoja", id: "rep-h01-inv", subtemas: ["log-pla-costos"], ejemplo: true,
          consigna: "Sigue el inventario final de cada mes.",
          contexto: "Plan nivelado: 1200 cafeteras al mes. El trimestre arranca sin inventario.",
          columnas: [
            { id: "prod", nombre: "Producción" },
            { id: "dem", nombre: "Demanda" },
            { id: "final", nombre: "Inventario final", formula: "= Final anterior + Producción − Demanda" },
          ],
          filas: TRIMESTRE.map((m) => ({ id: m.id, nombre: m.nombre, v: { prod: m.prod, dem: m.dem, final: m.final } })),
          llenar: "final",
          trampas: [{ valor: -100, fila: "feb", retro: "Suma lo que quedó de enero: 200 + 1200 − 1300 = 100." }],
          retro: "Final = final anterior + producción − demanda.",
        },
        {
          tipo: "casillas", id: "rep-h01-costo", subtemas: ["log-pla-costos"],
          consigna: "¿Cuánto cuesta guardar ese inventario?",
          texto: "Guardar una cafetera cuesta $4 al mes, sobre el inventario final de cada mes.",
          casillas: [dec("c", "Costo de mantener ($)", 1200, 0.5, {
            trampas: [{ valor: 300, retro: "Esas son cafeteras: multiplícalas por $4." }],
          })],
          retro: "(200 + 100 + 0) × $4 = $1200.",
        },
        {
          id: "rep-h01-04", subtemas: ["log-pla-estrategias"],
          consigna: "¿Qué estrategia es producir 1200 cada mes?",
          destinos: [
            { id: "nivelar", nombre: "Nivelación" },
            { id: "perseguir", nombre: "Persecución" },
            { id: "subcontratar", nombre: "Subcontratación" },
          ],
          clave: "nivelar",
          retros: {
            perseguir: "Perseguir sería producir 1000, 1300 y 1300: lo que pide cada mes.",
            subcontratar: "Nadie de afuera produce: la planta hace todo.",
          },
          despues: "Producción fija y el inventario absorbe la diferencia: nivelación.",
        },
      ],
    },
    {
      tipo: "micros",
      consigna: "Por último, fija el inventario de filtros.",
      pasos: [
        {
          tipo: "casillas", id: "rep-h01-eoq", subtemas: ["log-inv-eoq"],
          consigna: "Calcula el lote económico de filtros.",
          texto: "D = 4000 filtros al año · S = $25 por pedido · H = $5 por filtro al año",
          casillas: [dec("q", "Q* = √(2DS ÷ H)", 200, 0.5, {
            trampas: [{ valor: 40000, retro: "Falta la raíz cuadrada: √40 000 = 200." }],
          })],
          retro: "Q* = √(2 × 4000 × 25 ÷ 5) = √40 000 = 200.",
        },
        {
          tipo: "casillas", id: "rep-h01-rop", subtemas: ["log-inv-rop"],
          consigna: "¿Con cuántos filtros en bodega se pide?",
          texto: "250 días hábiles al año · el proveedor tarda 5 días",
          casillas: [
            dec("d", "Demanda diaria (4000 ÷ 250)", 16),
            dec("rop", "ROP (d × L)", 80, 0.01, { trampas: [{ valor: 16, retro: "Esa es la demanda de un día. Multiplícala por los 5 días." }] }),
          ],
          retro: "d = 16 al día; ROP = 16 × 5 = 80 filtros.",
        },
        {
          id: "rep-h01-abc", subtemas: ["log-inv-abc"],
          contexto: "En la bodega, las cafeteras son el 10 % de los artículos y el 70 % del dinero.",
          consigna: "¿Qué clase ABC son las cafeteras?",
          destinos: [{ id: "A", nombre: "Clase A" }, { id: "B", nombre: "Clase B" }, { id: "C", nombre: "Clase C" }],
          clave: "A",
          retros: {
            B: "La B es intermedia; 70 % del dinero en pocos artículos es A.",
            C: "La C son muchos artículos con poco dinero: es lo contrario.",
          },
          despues: "Pocos artículos, mucho dinero: clase A, control estricto.",
        },
      ],
    },
  ],
};

/* ─── R02 · La caja de herramientas (todo el curso) ─── */
export const LOG_REP_H02 = {
  id: "log26-rep-h02-herramientas",
  contexto: "Llegan pedidos de todas las áreas de la marca de cafeteras. Cada uno necesita una herramienta distinta del curso.",
  rol: "Eres analista de logística y eliges la herramienta.",
  consigna: "¿Qué herramienta resuelve cada pedido?",
  cierre: "Pronosticar, planear y controlar el inventario: cada pedido con su herramienta.",
  protagonista: "log-analista",
  subtemas: ["log-pro-promedios", "log-pro-suavizamiento", "log-pro-regresion", "log-pla-estrategias", "log-inv-eoq", "log-inv-probabilisticos"],
  elenco: ["log-analista", "log-practicante"],
  etapas: [
    {
      tipo: "clasificar",
      consigna: "¿Qué herramienta resuelve cada pedido?",
      destinos: [
        { id: "pms", nombre: "Promedio móvil" },
        { id: "se", nombre: "Suavizamiento exponencial" },
        { id: "reg", nombre: "Regresión lineal" },
        { id: "plan", nombre: "Plan agregado" },
        { id: "eoq", nombre: "Lote económico (EOQ)" },
        { id: "seg", nombre: "Inventario de seguridad" },
      ],
      partida: { porClave: 2 },
      banco: [
        it("rep-h02-01", "Pronosticar la próxima semana con el promedio de las 3 últimas.", "pms", "Promediar las últimas n semanas: promedio móvil.", { subtema: "log-pro-promedios" }),
        it("rep-h02-02", "La demanda es estable y basta promediar las últimas semanas.", "pms", "Sin tendencia, el promedio móvil funciona bien.", { subtema: "log-pro-promedios" }),
        it("rep-h02-03", "Cada una de las últimas 5 semanas debe pesar igual.", "pms", "Pesos iguales en n semanas: promedio móvil simple.", { subtema: "log-pro-promedios" }),
        it("rep-h02-04", "Solo guardan el último pronóstico y la última venta.", "se", "Con eso basta en el suavizamiento exponencial.", { subtema: "log-pro-suavizamiento" }),
        it("rep-h02-05", "Corregir el pronóstico con una parte del error de la semana pasada.", "se", "F nuevo = F + α × error: suavizamiento.", { subtema: "log-pro-suavizamiento" }),
        it("rep-h02-06", "Que lo reciente pese más, ajustando un solo parámetro α.", "se", "α controla cuánto pesa lo reciente.", { subtema: "log-pro-suavizamiento" }),
        it("rep-h02-07", "Doce trimestres de ventas que crecen: proyectar el trimestre 13.", "reg", "Una tendencia clara se proyecta con una recta.", { subtema: "log-pro-regresion" }),
        it("rep-h02-08", "Saber cuántas cafeteras de más se venden cada trimestre.", "reg", "Es la pendiente b de la recta Y = a + b·t.", { subtema: "log-pro-regresion" }),
        it("rep-h02-09", "Ajustar una recta Y = a + b·t a las ventas.", "reg", "Mínimos cuadrados: regresión lineal.", { subtema: "log-pro-regresion" }),
        it("rep-h02-10", "Decidir cuánto producir cada mes del semestre, todos los modelos juntos.", "plan", "Mediano plazo y por familias: plan agregado.", { subtema: "log-pla-estrategias" }),
        it("rep-h02-11", "Elegir entre contratar, guardar o subcontratar para el pico de diciembre.", "plan", "Son las palancas del plan agregado.", { subtema: "log-pla-estrategias" }),
        it("rep-h02-12", "Comparar el costo total de cuatro planes de producción.", "plan", "Así se elige el plan agregado más barato.", { subtema: "log-pla-estrategias" }),
        it("rep-h02-13", "Cuántos filtros pedir cada vez para gastar lo menos posible.", "eoq", "Cuánto pedir: el lote económico.", { subtema: "log-inv-eoq" }),
        it("rep-h02-14", "Equilibrar lo que cuesta pedir con lo que cuesta guardar.", "eoq", "En Q* ordenar y mantener cuestan lo mismo.", { subtema: "log-inv-eoq" }),
        it("rep-h02-15", "¿Pedir 200 o 1000 filtros por pedido? No hay descuentos.", "eoq", "Sin descuentos, la respuesta es Q*.", { subtema: "log-inv-eoq" }),
        it("rep-h02-16", "La demanda durante la entrega varía y no quieren quedarse sin producto.", "seg", "El colchón cubre la demanda incierta.", { subtema: "log-inv-probabilisticos" }),
        it("rep-h02-17", "Quieren un 95 % de nivel de servicio.", "seg", "Seguridad = Z × σ, con Z de 1,65.", { subtema: "log-inv-probabilisticos" }),
        it("rep-h02-18", "Cuántas unidades extra tener por encima de d × L.", "seg", "Eso es el inventario de seguridad.", { subtema: "log-inv-probabilisticos" }),
      ],
    },
    {
      tipo: "memorando",
      consigna: "Toca las frases con error y corrígelas.",
      membrete: "MARCA DE CAFETERAS · INFORME DEL TRIMESTRE",
      partida: { conError: 3, correctas: 2 },
      frases: [
        { id: "rep-h02-m1", texto: "El suavizamiento exponencial necesita todas las ventas del año.", error: true, subtema: "log-pro-suavizamiento",
          buena: "Solo necesita el último pronóstico y la última venta.",
          malas: [{ texto: "Necesita las últimas 5 semanas.", retro: "Eso es el promedio móvil de 5." }, { texto: "Necesita una recta de regresión.", retro: "La regresión es otro método." }] },
        { id: "rep-h02-m2", texto: "Con señal de rastreo +5, el pronóstico se pasa.", error: true, subtema: "log-pro-errores",
          buena: "Con +5 la demanda supera al pronóstico: se queda corto.",
          malas: [{ texto: "Con +5 el error es cero.", retro: "El error es grande y con sesgo." }, { texto: "Con +5 todo está bajo control.", retro: "Pasa el límite de ±4." }] },
        { id: "rep-h02-m3", texto: "Nivelar la producción no genera costo de inventario.", error: true, subtema: "log-pla-costos",
          buena: "Nivelar acumula inventario en los meses flojos, y guardarlo cuesta.",
          malas: [{ texto: "Nivelar obliga a contratar cada mes.", retro: "Eso es la persecución." }, { texto: "Nivelar elimina cualquier faltante.", retro: "Puede faltar si el inventario no alcanza." }] },
        { id: "rep-h02-m4", texto: "El EOQ es donde el costo de ordenar es el más bajo.", error: true, subtema: "log-inv-eoq",
          buena: "El EOQ es donde ordenar y mantener cuestan lo mismo.",
          malas: [{ texto: "Es donde mantener cuesta cero.", retro: "Con algo en bodega, mantener siempre cuesta." }, { texto: "Es el pedido más grande posible.", retro: "Pedir mucho dispara el costo de mantener." }] },
        { id: "rep-h02-m5", texto: "El punto de reorden es la demanda de un día.", error: true, subtema: "log-inv-rop",
          buena: "ROP = demanda diaria × días de entrega, más la seguridad.",
          malas: [{ texto: "ROP = el lote económico Q*.", retro: "Q* dice cuánto pedir, no cuándo." }, { texto: "ROP = la demanda del año.", retro: "Solo cubre los días de entrega." }] },
        { id: "rep-h02-m6", texto: "La clase A son pocos artículos con la mayor parte del dinero.", error: false, subtema: "log-inv-abc",
          retro: "Correcta: por eso se controlan más de cerca." },
        { id: "rep-h02-m7", texto: "El plan agregado mira de 3 a 18 meses y trabaja por familias.", error: false, subtema: "log-pla-horizontes",
          retro: "Correcta: mediano plazo y agregado." },
        { id: "rep-h02-m8", texto: "El DMA promedia los errores sin su signo.", error: false, subtema: "log-pro-errores",
          retro: "Correcta: así no se cancelan entre sí." },
      ],
    },
  ],
};

export const PIEZAS_TEXTO_REPASO = [LOG_REP_H01, LOG_REP_H02];
