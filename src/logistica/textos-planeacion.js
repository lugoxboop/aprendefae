/*
 * ═══════════════════════════════════════════════════════════════════════════
 * LOGÍSTICA · TEMA 1 · PLANEACIÓN AGREGADA — los textos de las Hacer
 *
 * Fuente: Render, cap. 13 (ejemplos 1 a 4 y Problema Resuelto 13.1, el
 * fabricante de techos de Ciudad Juárez) y Jacobs, cap. 19 (caso CA&J).
 * Fichas en palabras propias: orquestador/conocimiento/logistica/fichas.md.
 *
 * Hilo de historia: el estudiante es quien planea las operaciones de la
 * fábrica de techos de enero a junio. Primero entiende las decisiones
 * (horizontes, palancas, estrategias) y después reproduce, celda por celda,
 * la hoja de cálculo de los cuatro planes del libro, como en el taller.
 *
 * Mismas formas que Gestión de Proyectos (comun/preparar.js): etapas
 * «clasificar», «micros» (con pasos «decidir», «casillas», «ordenar» y el
 * motor nuevo «hoja») y «memorando».
 * ═══════════════════════════════════════════════════════════════════════════
 */

const it = (id, texto, clave, retro, extra = {}) => ({ id, texto, clave, retro, ...extra });
const ent = (id, nombre, clave, extra = {}) => ({ id, nombre, clave, tolerancia: 0, miles: true, ...extra });

/* ─── Los datos del libro (Render, ejemplo 1) ─── */
export const MESES = ["Ene", "Feb", "Mar", "Abr", "May", "Jun"];
export const DEMANDA = [900, 700, 800, 1200, 1500, 1100];
export const DIAS = [22, 18, 21, 21, 22, 20];
export const POR_DIA = [41, 39, 38, 57, 68, 55];
const filas = (f) => MESES.map((m, k) => ({ id: m.toLowerCase(), nombre: m, v: f(k) }));

/* ─── H01 · Tres relojes (horizontes) ─── */
export const LOG_PLA_H01 = {
  id: "log26-pla-h01-relojes",
  contexto: "En la fábrica de techos de Ciudad Juárez llegan decisiones de todos los tamaños a tu escritorio.",
  rol: "Planeas las operaciones de la fábrica.",
  consigna: "Lleva cada decisión al plazo que le toca.",
  cierre: "La planeación agregada vive en el mediano plazo: de 3 a 18 meses.",
  protagonista: "log-plan",
  subtemas: ["log-pla-horizontes"],
  elenco: ["log-plan", "log-planta"],
  etapas: [{
    tipo: "clasificar",
    consigna: "Lleva cada decisión al plazo que le toca.",
    destinos: [
      { id: "largo", nombre: "Largo plazo", pista: "más de 1 año" },
      { id: "mediano", nombre: "Mediano plazo", pista: "3 a 18 meses" },
      { id: "corto", nombre: "Corto plazo", pista: "menos de 3 meses" },
    ],
    partida: { porClave: 2 },
    banco: [
      it("pla-h01-01", "Construir una segunda planta en Monterrey.", "largo", "Capacidad y ubicación son decisiones de largo plazo."),
      it("pla-h01-02", "Lanzar una línea nueva de tejas solares.", "largo", "Productos nuevos: largo plazo, la decide la alta dirección."),
      it("pla-h01-03", "Elegir dónde poner el nuevo centro de distribución.", "largo", "La ubicación es de largo plazo."),
      it("pla-h01-04", "Fijar cuántos trabajadores habrá de enero a junio.", "mediano", "Seis meses de fuerza laboral: planeación agregada, mediano plazo."),
      it("pla-h01-05", "Decidir cuánto inventario acumular antes de mayo.", "mediano", "Inventario para varios meses: mediano plazo."),
      it("pla-h01-06", "Definir cuánto subcontratar en el semestre.", "mediano", "Subcontratar por meses es una palanca del plan agregado."),
      it("pla-h01-07", "Asignar quién trabaja en la línea 2 el lunes.", "corto", "Asignar trabajo de un día es corto plazo."),
      it("pla-h01-08", "Programar el tiempo extra de esta semana.", "corto", "Una semana: corto plazo, programación."),
      it("pla-h01-09", "Ordenar los pedidos que salen mañana.", "corto", "Mañana es corto plazo: secuenciar pedidos."),
    ],
  }],
};

/* ─── H02 · Las ocho palancas (alternativas de Render, tabla 13.1) ─── */
export const LOG_PLA_H02 = {
  id: "log26-pla-h02-palancas",
  contexto: "En mayo se venden 1500 rollos y en febrero solo 700. Ventas y la planta proponen ideas para equilibrar.",
  rol: "Planeas las operaciones y ordenas las propuestas.",
  consigna: "¿La idea mueve la capacidad o la demanda?",
  cierre: "Cinco palancas mueven la capacidad; tres mueven la demanda.",
  protagonista: "log-plan",
  subtemas: ["log-pla-alternativas"],
  elenco: ["log-plan", "log-ventas", "log-planta"],
  etapas: [{
    tipo: "clasificar",
    consigna: "¿La idea mueve la capacidad o la demanda?",
    destinos: [
      { id: "capacidad", nombre: "Mueve la capacidad", pista: "producir distinto" },
      { id: "demanda", nombre: "Mueve la demanda", pista: "vender distinto" },
    ],
    partida: { todas: true },
    banco: [
      it("pla-h02-01", "Producir de más en febrero y guardarlo para mayo.", "capacidad", "Cambiar niveles de inventario: absorbe la demanda, no la cambia."),
      it("pla-h02-02", "Contratar 6 personas para abril y mayo.", "capacidad", "Variar la fuerza de trabajo cambia cuánto puedes producir."),
      it("pla-h02-03", "Pagar tiempo extra los sábados de mayo.", "capacidad", "Tiempo extra: más producción con la misma gente."),
      it("pla-h02-04", "Mandar 300 rollos a un taller externo.", "capacidad", "Subcontratar suma capacidad de otro."),
      it("pla-h02-05", "Contratar personal de medio tiempo para la temporada.", "capacidad", "Tiempo parcial: capacidad flexible, sobre todo en servicios."),
      it("pla-h02-06", "Dar 10 % de descuento en enero para vender más.", "demanda", "Precio y promoción influyen en la demanda."),
      it("pla-h02-07", "Aceptar pedidos de mayo y entregarlos en junio.", "demanda", "Órdenes pendientes: mueven la demanda en el tiempo."),
      it("pla-h02-08", "Fabricar también canaletas, que se venden en invierno.", "demanda", "Mezclar productos de temporada opuesta empareja la demanda."),
    ],
    despues: {
      id: "pla-h02-09", consigna: "¿Cuál palanca puede regalarle tu cliente a un competidor?",
      destinos: [{ id: "sub", nombre: "Subcontratar" }, { id: "extra", nombre: "Tiempo extra" }, { id: "inv", nombre: "Acumular inventario" }],
      barajar: true, clave: "sub",
      retros: { extra: "El tiempo extra cansa, pero el cliente sigue contigo.", inv: "El inventario cuesta, pero no abre la puerta a otro." },
      despues: "Subcontratar arriesga calidad y le muestra tu cliente a otro.",
    },
  }],
};

/* ─── H03 · ¿Persigues o nivelas? (estrategias) ─── */
export const LOG_PLA_H03 = {
  id: "log26-pla-h03-estrategias",
  contexto: "La gerente de planta te pasa planes para el semestre. Antes de calcularlos hay que saber qué estrategia sigue cada uno.",
  rol: "Planeas las operaciones y clasificas los planes.",
  consigna: "Pon cada plan en su estrategia.",
  cierre: "Persecución sigue la demanda; nivelación produce parejo; mixta combina palancas.",
  protagonista: "log-plan",
  subtemas: ["log-pla-estrategias"],
  elenco: ["log-plan", "log-planta"],
  etapas: [{
    tipo: "clasificar",
    consigna: "Pon cada plan en su estrategia.",
    destinos: [
      { id: "persecucion", nombre: "Persecución", pista: "produce lo que se pide" },
      { id: "nivelacion", nombre: "Nivelación", pista: "produce parejo" },
      { id: "mixta", nombre: "Mixta", pista: "combina palancas" },
    ],
    partida: { porClave: 2 },
    banco: [
      it("pla-h03-01", "Cada mes producir exactamente la demanda, contratando y despidiendo.", "persecucion", "Producir igual a la demanda de cada periodo es perseguirla."),
      it("pla-h03-02", "Contratar en abril y mayo, despedir en junio.", "persecucion", "La fuerza laboral sigue a la demanda: persecución."),
      it("pla-h03-03", "Igualar la producción al pronóstico de cada mes.", "persecucion", "Producción = pronóstico del periodo: persecución."),
      it("pla-h03-04", "Producir 50 rollos al día todo el semestre.", "nivelacion", "Producción diaria uniforme: nivelación."),
      it("pla-h03-05", "Mantener 10 trabajadores y guardar el exceso en bodega.", "nivelacion", "Fuerza constante y el inventario amortigua: nivelación."),
      it("pla-h03-06", "Producir lo mismo cada día y dejar que el inventario suba y baje.", "nivelacion", "El inventario absorbe la diferencia: nivelación."),
      it("pla-h03-07", "Usar a la vez tiempo extra y subcontratación.", "mixta", "Dos palancas a la vez: estrategia mixta."),
      it("pla-h03-08", "Acumular inventario y además contratar en mayo.", "mixta", "Combina inventario y fuerza laboral: mixta."),
    ],
  }],
};

/* ─── H04 · La demanda por día (Render, ejemplo 1) ─── */
export const LOG_PLA_H04 = {
  id: "log26-pla-h04-demanda-dia",
  contexto: "Los meses no tienen los mismos días hábiles. Para comparar, la fábrica mide la demanda por día.",
  rol: "Planeas las operaciones y armas la primera hoja.",
  consigna: "Divide la demanda entre los días de cada mes.",
  cierre: "6200 rollos en 124 días: la planta debe sacar 50 al día en promedio.",
  protagonista: "log-plan",
  subtemas: ["log-pla-costos"],
  elenco: ["log-plan", "log-ventas"],
  etapas: [{
    tipo: "micros",
    consigna: "Divide la demanda entre los días de cada mes.",
    pasos: [
      {
        tipo: "hoja", id: "pla-h04-hoja", subtemas: ["log-pla-costos"], ejemplo: true,
        consigna: "Divide la demanda entre los días de cada mes.",
        contexto: "Redondea al entero, como el libro.",
        columnas: [
          { id: "dem", nombre: "Demanda" },
          { id: "dias", nombre: "Días" },
          { id: "dpd", nombre: "Demanda por día", formula: "= Demanda ÷ Días" },
        ],
        filas: filas((k) => ({ dem: DEMANDA[k], dias: DIAS[k], dpd: POR_DIA[k] })),
        llenar: "dpd", tolerancia: 0.6, formulaVisible: true,
        total: { nombre: "Promedio del semestre (6200 ÷ 124)", clave: 50, tolerancia: 0.01, formula: "= Total demanda ÷ Total días", retro: "Suma toda la demanda y divide entre todos los días: 6200 ÷ 124." },
        trampas: [{ valor: 22, retro: "Ese es el número de días. Divide la demanda entre ellos." }],
        retro: "Demanda por día = demanda del mes ÷ días hábiles del mes.",
      },
      {
        id: "pla-h04-02", consigna: "¿Qué mes exige más producción por día?",
        destinos: MESES.slice(3).map((m) => ({ id: m.toLowerCase(), nombre: m })).concat([{ id: "ene", nombre: "Ene" }]),
        barajar: true, clave: "may",
        retros: { abr: "Abril pide 57 al día; mayo pide 68.", jun: "Junio pide 55 al día; mayo pide 68.", ene: "Enero pide 41 al día; mayo pide 68." },
        despues: "Mayo pide 68 al día: muy por encima del promedio de 50.",
      },
    ],
  }],
};

/* ─── H05 · Plan 1: nivelar (Render, ejemplo 2) ─── */
const PROD_1 = [1100, 900, 1050, 1050, 1100, 1000];
const CAMBIO_1 = [200, 200, 250, -150, -400, -100];
const FINAL_1 = [200, 400, 650, 500, 100, 0];
export const LOG_PLA_H05 = {
  id: "log26-pla-h05-plan-nivelar",
  contexto: "Plan 1: diez trabajadores fijos producen 50 rollos al día. Lo que sobra se guarda en bodega a $5 por rollo al mes.",
  rol: "Planeas las operaciones y calculas el plan 1.",
  consigna: "Reproduce la hoja del plan 1.",
  cierre: "Plan 1 cuesta $108 450: $9250 de inventario y $99 200 de mano de obra.",
  protagonista: "log-plan",
  subtemas: ["log-pla-costos", "log-pla-estrategias"],
  elenco: ["log-plan", "log-bodega"],
  etapas: [
    {
      tipo: "micros",
      consigna: "Calcula la producción de cada mes a 50 por día.",
      pasos: [{
        tipo: "hoja", id: "pla-h05-prod", subtemas: ["log-pla-costos"], ejemplo: true,
        consigna: "Calcula la producción de cada mes a 50 por día.",
        columnas: [
          { id: "dias", nombre: "Días" },
          { id: "prod", nombre: "Producción", formula: "= Días × 50" },
        ],
        filas: filas((k) => ({ dias: DIAS[k], prod: PROD_1[k] })),
        llenar: "prod", formulaVisible: true,
        trampas: [{ valor: 900, fila: "feb", retro: "Esa es la demanda de febrero. Producción = 18 días × 50." }],
        retro: "Producción del mes = días hábiles × 50 rollos.",
      }],
    },
    {
      tipo: "micros",
      consigna: "Ahora sigue el inventario mes a mes.",
      pasos: [
        {
          tipo: "hoja", id: "pla-h05-cambio", subtemas: ["log-pla-costos"], ejemplo: true,
          consigna: "¿Cuánto sube o baja el inventario cada mes?",
          contexto: "Si baja, escríbelo con signo menos.",
          columnas: [
            { id: "prod", nombre: "Producción" },
            { id: "dem", nombre: "Demanda" },
            { id: "cambio", nombre: "Cambio de inventario", formula: "= Producción − Demanda" },
          ],
          filas: filas((k) => ({ prod: PROD_1[k], dem: DEMANDA[k], cambio: CAMBIO_1[k] })),
          llenar: "cambio",
          trampas: [{ valor: 150, fila: "abr", retro: "En abril se vende más de lo que se produce: es −150." }],
          retro: "Cambio = producción − demanda. Negativo si se vende más de lo producido.",
        },
        {
          tipo: "hoja", id: "pla-h05-final", subtemas: ["log-pla-costos"], ejemplo: true,
          consigna: "Acumula el inventario final de cada mes.",
          contexto: "Enero empieza en cero.",
          columnas: [
            { id: "cambio", nombre: "Cambio" },
            { id: "final", nombre: "Inventario final", formula: "= Final del mes anterior + Cambio" },
          ],
          filas: filas((k) => ({ cambio: CAMBIO_1[k], final: FINAL_1[k] })),
          llenar: "final",
          total: { nombre: "Unidades mantenidas (suma de la columna)", clave: 1850, formula: "= SUMA(inventarios finales)", retro: "Suma los seis inventarios finales: 200 + 400 + … + 0." },
          trampas: [{ valor: 250, fila: "mar", retro: "Ese es el cambio. Súmalo a los 400 de febrero." }],
          retro: "Inventario final = el final del mes anterior + el cambio de este mes.",
        },
        {
          tipo: "casillas", id: "pla-h05-costo", subtemas: ["log-pla-costos"],
          consigna: "Calcula el costo total del plan 1.",
          texto: "1850 rollos en bodega · 10 trabajadores · $80 al día · 124 días",
          casillas: [
            ent("inv", "Inventario (1850 × $5)", 9250, { unidad: "$", trampas: [{ valor: 1850, retro: "Multiplica las unidades por $5 al mes." }] }),
            ent("mo", "Mano de obra (10 × $80 × 124)", 99200, { unidad: "$" }),
            ent("total", "Costo total del plan 1", 108450, { unidad: "$" }),
          ],
          retro: "Inventario 1850 × 5 = 9250; mano de obra 10 × 80 × 124 = 99 200.",
        },
      ],
    },
  ],
};

/* ─── H06 · Plan 2: planta para el mes más flojo + subcontratar (ejemplo 3) ─── */
export const LOG_PLA_H06 = {
  id: "log26-pla-h06-plan-subcontratar",
  contexto: "Plan 2: la planta cubre solo el mes más flojo, marzo, y lo demás lo hace un subcontratista a $20 el rollo.",
  rol: "Planeas las operaciones y calculas el plan 2.",
  consigna: "Calcula el plan 2 paso a paso.",
  cierre: "Plan 2 cuesta $105 152: el más barato de los tres primeros.",
  protagonista: "log-plan",
  subtemas: ["log-pla-costos"],
  elenco: ["log-plan", "log-finanzas"],
  etapas: [{
    tipo: "micros",
    consigna: "Calcula el plan 2 paso a paso.",
    pasos: [
      {
        tipo: "casillas", id: "pla-h06-01", subtemas: ["log-pla-costos"],
        consigna: "¿Cuántos trabajadores cubren marzo?",
        texto: "Marzo: 800 rollos en 21 días · 5 rollos por trabajador al día",
        casillas: [
          ent("dia", "Producción diaria (800 ÷ 21, redondeada)", 38, { miles: false }),
          ent("trab", "Trabajadores (38 ÷ 5)", 7.6, { miles: false, tolerancia: 0.01, trampas: [{ valor: 8, retro: "El libro no redondea: deja 7,6 trabajadores." }] }),
        ],
        retro: "800 ÷ 21 ≈ 38 al día; cada trabajador hace 5: 38 ÷ 5 = 7,6.",
      },
      {
        tipo: "casillas", id: "pla-h06-02", subtemas: ["log-pla-costos"],
        consigna: "¿Cuánto hace la planta y cuánto el subcontratista?",
        texto: "38 rollos al día · 124 días · demanda total 6200",
        casillas: [
          ent("interna", "Producción interna (38 × 124)", 4712, { unidad: "rollos" }),
          ent("sub", "Subcontratadas (6200 − 4712)", 1488, { unidad: "rollos" }),
        ],
        retro: "Interna = 38 × 124 = 4712. El resto, 6200 − 4712, se subcontrata.",
      },
      {
        tipo: "casillas", id: "pla-h06-03", subtemas: ["log-pla-costos"],
        consigna: "Calcula el costo total del plan 2.",
        texto: "7,6 trabajadores · $80 al día · 124 días · 1488 rollos a $20",
        casillas: [
          ent("mo", "Mano de obra (7,6 × $80 × 124)", 75392, { unidad: "$" }),
          ent("sub", "Subcontratación (1488 × $20)", 29760, { unidad: "$" }),
          ent("total", "Costo total del plan 2", 105152, { unidad: "$" }),
        ],
        retro: "75 392 de mano de obra + 29 760 de subcontratación = 105 152.",
      },
    ],
  }],
};

/* ─── H07 · Plan 3: contratar y despedir (ejemplo 4) ─── */
const BASICO_3 = [14400, 11200, 12800, 19200, 24000, 17600];
const CAMBIO_3 = [0, -2, -1, 19, 11, -13];
export const LOG_PLA_H07 = {
  id: "log26-pla-h07-plan-perseguir",
  contexto: "Plan 3: producir cada mes justo la demanda. Subir la tasa diaria cuesta $300 por unidad; bajarla, $600.",
  rol: "Planeas las operaciones y calculas el plan 3.",
  consigna: "Reproduce la hoja del plan 3.",
  cierre: "Perseguir la demanda sale en $117 800: el plan más caro.",
  protagonista: "log-plan",
  subtemas: ["log-pla-costos", "log-pla-estrategias"],
  elenco: ["log-plan", "log-planta"],
  etapas: [
    {
      tipo: "micros",
      consigna: "Calcula el costo básico de producir cada mes.",
      pasos: [{
        tipo: "hoja", id: "pla-h07-basico", subtemas: ["log-pla-costos"], ejemplo: true,
        consigna: "Calcula el costo básico de producir cada mes.",
        contexto: "Cada rollo toma 1,6 horas a $10 la hora.",
        columnas: [
          { id: "dem", nombre: "Demanda" },
          { id: "basico", nombre: "Costo básico ($)", formula: "= Demanda × 1,6 × 10" },
        ],
        filas: filas((k) => ({ dem: DEMANDA[k], basico: BASICO_3[k] })),
        llenar: "basico", formulaVisible: true,
        total: { nombre: "Costo básico del semestre", clave: 99200, formula: "= SUMA(costos básicos)" },
        trampas: [{ valor: 1120, fila: "feb", retro: "Faltan los $10 la hora: 700 × 1,6 × 10." }],
        retro: "Costo básico = demanda × 1,6 horas × $10.",
      }],
    },
    {
      tipo: "micros",
      consigna: "Ahora el costo de subir y bajar la tasa.",
      pasos: [
        {
          tipo: "hoja", id: "pla-h07-cambio", subtemas: ["log-pla-costos"],
          consigna: "¿Cuánto sube o baja la tasa diaria cada mes?",
          contexto: "En diciembre ya se producían 41 al día.",
          columnas: [
            { id: "dpd", nombre: "Tasa diaria" },
            { id: "cambio", nombre: "Cambio de tasa", formula: "= Tasa del mes − Tasa anterior" },
          ],
          filas: filas((k) => ({ dpd: POR_DIA[k], cambio: CAMBIO_3[k] })),
          llenar: "cambio",
          trampas: [{ valor: 2, fila: "feb", retro: "De 41 a 39 la tasa baja: es −2." }],
          retro: "Cambio = tasa diaria del mes − tasa diaria del mes anterior.",
        },
        {
          tipo: "casillas", id: "pla-h07-costo", subtemas: ["log-pla-costos"],
          consigna: "Calcula el costo total del plan 3.",
          texto: "Sube 19 + 11 = 30 · baja 2 + 1 + 13 = 16 · costo básico $99 200",
          casillas: [
            ent("sube", "Aumentar la tasa (30 × $300)", 9000, { unidad: "$" }),
            ent("baja", "Despedir (16 × $600)", 9600, { unidad: "$", trampas: [{ valor: 4800, retro: "Despedir cuesta $600 por unidad, no $300." }] }),
            ent("total", "Costo total del plan 3", 117800, { unidad: "$" }),
          ],
          retro: "Es por unidad de tasa diaria: 30 × 300 y 16 × 600, más 99 200.",
        },
      ],
    },
  ],
};

/* ─── H08 · Plan 4: ocho trabajadores y tiempo extra (Problema Resuelto 13.1, el del taller) ─── */
const PROD_4 = [880, 720, 840, 840, 880, 800];
const INICIAL_4 = [0, 0, 20, 60, 0, 0];
const EXTRA_4 = [20, 0, 0, 300, 620, 300];
const FINAL_4 = [0, 20, 60, 0, 0, 0];
export const LOG_PLA_H08 = {
  id: "log26-pla-h08-plan-extra",
  contexto: "Plan 4, el del taller: 8 trabajadores fijos y tiempo extra cuando falte. El tiempo extra cuesta $17 la hora.",
  rol: "Planeas las operaciones y resuelves el plan 4.",
  consigna: "Reproduce la hoja del Problema Resuelto 13.1.",
  cierre: "Plan 4 cuesta $113 488. Aun así, el plan 2 sigue siendo el más barato.",
  protagonista: "log-plan",
  subtemas: ["log-pla-costos"],
  elenco: ["log-plan", "log-planta", "log-finanzas"],
  etapas: [
    {
      tipo: "micros",
      consigna: "8 trabajadores × 5 rollos = 40 al día. Calcula la producción.",
      pasos: [{
        tipo: "hoja", id: "pla-h08-prod", subtemas: ["log-pla-costos"], ejemplo: true,
        consigna: "Calcula la producción con 40 rollos al día.",
        columnas: [
          { id: "dias", nombre: "Días" },
          { id: "prod", nombre: "Producción", formula: "= Días × 40" },
        ],
        filas: filas((k) => ({ dias: DIAS[k], prod: PROD_4[k] })),
        llenar: "prod", formulaVisible: true,
        trampas: [{ valor: 900, fila: "feb", retro: "Con 50 al día era el plan 1. Aquí son 40: 18 × 40." }],
        retro: "Producción = días × 40 (8 trabajadores × 5 rollos).",
      }],
    },
    {
      tipo: "micros",
      consigna: "Lo que falte, con tiempo extra. Lo que sobre, a bodega.",
      pasos: [
        {
          tipo: "hoja", id: "pla-h08-extra", subtemas: ["log-pla-costos"],
          consigna: "¿Cuántos rollos van en tiempo extra cada mes?",
          contexto: "Si no falta nada, escribe 0.",
          columnas: [
            { id: "ini", nombre: "Inventario inicial" },
            { id: "prod", nombre: "Producción" },
            { id: "dem", nombre: "Demanda" },
            { id: "extra", nombre: "Tiempo extra (rollos)", formula: "= MAX(0; Demanda − Inicial − Producción)" },
          ],
          filas: filas((k) => ({ ini: INICIAL_4[k], prod: PROD_4[k], dem: DEMANDA[k], extra: EXTRA_4[k] })),
          llenar: "extra",
          total: { nombre: "Rollos en tiempo extra (suma)", clave: 1240, formula: "= SUMA(tiempo extra)" },
          trampas: [{ valor: 360, fila: "abr", retro: "Abril arranca con 60 en bodega: faltan 300, no 360." }],
          retro: "Tiempo extra = demanda − inventario inicial − producción, si es positivo.",
        },
        {
          tipo: "hoja", id: "pla-h08-final", subtemas: ["log-pla-costos"],
          consigna: "¿Cuánto queda en bodega al final de cada mes?",
          columnas: [
            { id: "ini", nombre: "Inicial" },
            { id: "prod", nombre: "Producción" },
            { id: "extra", nombre: "Extra" },
            { id: "dem", nombre: "Demanda" },
            { id: "final", nombre: "Inventario final", formula: "= Inicial + Producción + Extra − Demanda" },
          ],
          filas: filas((k) => ({ ini: INICIAL_4[k], prod: PROD_4[k], extra: EXTRA_4[k], dem: DEMANDA[k], final: FINAL_4[k] })),
          llenar: "final",
          total: { nombre: "Unidades mantenidas (suma)", clave: 80 },
          retro: "Final = inicial + producción + extra − demanda.",
        },
        {
          tipo: "casillas", id: "pla-h08-costo", subtemas: ["log-pla-costos"],
          consigna: "Calcula el costo del tiempo extra.",
          texto: "1240 rollos en tiempo extra · 1,6 horas cada uno · $17 la hora",
          casillas: [
            ent("horas", "Horas extra (1240 × 1,6)", 1984, { unidad: "h" }),
            ent("costo", "Costo del tiempo extra (1984 × $17)", 33728, { unidad: "$", trampas: [{ valor: 21080, retro: "Faltan las horas: 1240 rollos × 1,6 h, y luego × $17." }] }),
          ],
          retro: "Primero pasa los rollos a horas (× 1,6) y luego multiplica por $17.",
        },
        {
          tipo: "casillas", id: "pla-h08-total", subtemas: ["log-pla-costos"],
          consigna: "Suma el costo total del plan 4.",
          texto: "Inventario 80 × $5 = $400 · regular 8 × $80 × 124 = $79 360 · extra $33 728",
          casillas: [ent("total", "Costo total del plan 4", 113488, { unidad: "$" })],
          retro: "400 + 79 360 + 33 728 = 113 488.",
        },
      ],
    },
  ],
};

/* ─── H09 · ¿Qué plan gana? (tabla 13.5 y qué pasa si…) ─── */
export const LOG_PLA_H09 = {
  id: "log26-pla-h09-que-plan-gana",
  contexto: "Finanzas quiere los cuatro planes en una sola tabla y saber qué tan firme es la decisión.",
  rol: "Planeas las operaciones y presentas la recomendación.",
  consigna: "Compara los planes y pon a prueba al ganador.",
  cierre: "El método gráfico compara los planes que tú propones: no garantiza el óptimo.",
  protagonista: "log-plan",
  subtemas: ["log-pla-costos", "log-pla-estrategias"],
  elenco: ["log-plan", "log-finanzas"],
  etapas: [{
    tipo: "micros",
    consigna: "Compara los planes y pon a prueba al ganador.",
    pasos: [
      {
        tipo: "ordenar", id: "pla-h09-orden", subtemas: ["log-pla-costos"], puntuaPares: true,
        consigna: "Ordena los planes del más barato al más caro.",
        retro: "Mira las cifras: arriba el costo menor, abajo el mayor.",
        items: [
          { id: "p2", texto: "Plan 2 · subcontratar · $105 152" },
          { id: "p1", texto: "Plan 1 · nivelar · $108 450" },
          { id: "p4", texto: "Plan 4 · tiempo extra · $113 488" },
          { id: "p3", texto: "Plan 3 · contratar y despedir · $117 800" },
        ],
      },
      {
        tipo: "casillas", id: "pla-h09-02", subtemas: ["log-pla-costos"],
        consigna: "Si subcontratar costara $30, ¿cuánto costaría el plan 2?",
        texto: "Mano de obra $75 392 · 1488 rollos subcontratados",
        casillas: [ent("total", "Plan 2 con subcontratación a $30", 119832, { unidad: "$", trampas: [{ valor: 105152, retro: "Ese es el costo a $20. Recalcula 1488 × 30." }] })],
        retro: "75 392 + 1488 × 30 = 75 392 + 44 640 = 119 832.",
      },
      {
        id: "pla-h09-03", consigna: "Con subcontratación a $30, ¿qué plan gana ahora?",
        destinos: [{ id: "p1", nombre: "Plan 1 · $108 450" }, { id: "p2", nombre: "Plan 2 · $119 832" }, { id: "p4", nombre: "Plan 4 · $113 488" }],
        barajar: true, clave: "p1",
        retros: { p2: "A $30 el plan 2 ya cuesta 119 832: lo superan.", p4: "113 488 es menos que 119 832, pero el plan 1 es aún menor." },
        despues: "Un cambio de costo puede voltear la decisión: por eso se recalcula.",
      },
      {
        id: "pla-h09-04", consigna: "¿El método gráfico encuentra el plan óptimo?",
        destinos: [{ id: "no", nombre: "No: evalúa los planes que propones" }, { id: "si", nombre: "Sí: siempre da el más barato" }],
        clave: "no",
        retros: { si: "Solo compara lo que pruebas; un plan que no probaste puede ser mejor." },
      },
    ],
  }],
};

/* ─── H10 · El requerimiento de producción (Jacobs, caso CA&J) ─── */
const DEM_CAJ = [1800, 1500, 1100, 900, 1100, 1600];
const SS_CAJ = [450, 375, 275, 225, 275, 400];
const INI_CAJ = [400, 450, 375, 275, 225, 275];
const REQ_CAJ = [1850, 1425, 1000, 850, 1150, 1725];
export const LOG_PLA_H10 = {
  id: "log26-pla-h10-requerimiento",
  contexto: "CA&J, otra fábrica, guarda siempre un inventario de seguridad del 25 % de la demanda del mes. Arranca enero con 400.",
  rol: "Planeas las operaciones en CA&J.",
  consigna: "Calcula cuánto hay que producir cada mes.",
  cierre: "El requerimiento suma 8000, igual que la demanda: el colchón se traslada mes a mes.",
  protagonista: "log-plan",
  subtemas: ["log-pla-pvyo"],
  elenco: ["log-plan", "log-bodega"],
  etapas: [
    {
      tipo: "micros",
      consigna: "Calcula el inventario de seguridad de cada mes.",
      pasos: [{
        tipo: "hoja", id: "pla-h10-ss", subtemas: ["log-pla-pvyo"], ejemplo: true,
        consigna: "Calcula el inventario de seguridad de cada mes.",
        columnas: [
          { id: "dem", nombre: "Demanda" },
          { id: "ss", nombre: "Inventario de seguridad", formula: "= Demanda × 0,25" },
        ],
        filas: filas((k) => ({ dem: DEM_CAJ[k], ss: SS_CAJ[k] })),
        llenar: "ss", formulaVisible: true,
        retro: "Inventario de seguridad = 25 % de la demanda del mes.",
      }],
    },
    {
      tipo: "micros",
      consigna: "Ahora el requerimiento de producción.",
      pasos: [{
        tipo: "hoja", id: "pla-h10-req", subtemas: ["log-pla-pvyo"], ejemplo: true,
        consigna: "Calcula el requerimiento de producción.",
        contexto: "El inventario inicial de cada mes es el de seguridad del mes anterior.",
        columnas: [
          { id: "ini", nombre: "Inventario inicial" },
          { id: "dem", nombre: "Demanda" },
          { id: "ss", nombre: "Inv. seguridad" },
          { id: "req", nombre: "Requerimiento", formula: "= Demanda + Inv. seguridad − Inicial" },
        ],
        filas: filas((k) => ({ ini: INI_CAJ[k], dem: DEM_CAJ[k], ss: SS_CAJ[k], req: REQ_CAJ[k] })),
        llenar: "req",
        total: { nombre: "Requerimiento del semestre", clave: 8000 },
        trampas: [{ valor: 1500, fila: "feb", retro: "Esa es solo la demanda. Suma el colchón y resta lo que ya tienes." }],
        retro: "Requerimiento = demanda + inventario de seguridad − inventario inicial.",
      }],
    },
  ],
};

/* ─── H11 · El memorando del practicante ─── */
export const LOG_PLA_H11 = {
  id: "log26-pla-h11-memorando",
  contexto: "El practicante escribió el resumen del plan agregado para la gerencia. Antes de enviarlo, revísalo.",
  rol: "Planeas las operaciones y revisas el memorando.",
  consigna: "Toca las frases con error y corrígelas.",
  cierre: "Memorando corregido: listo para la gerencia.",
  protagonista: "log-plan",
  subtemas: ["log-pla-alternativas", "log-pla-estrategias", "log-pla-costos", "log-pla-horizontes"],
  elenco: ["log-plan", "log-practicante"],
  etapas: [{
    tipo: "memorando",
    consigna: "Toca las frases con error y corrígelas.",
    membrete: "FÁBRICA DE TECHOS · RESUMEN DEL PLAN AGREGADO",
    partida: { conError: 3, correctas: 2 },
    frases: [
      { id: "pla-h11-01", texto: "En el plan 1 el inventario no cuesta, porque producimos lo mismo cada día.", error: true, subtema: "log-pla-costos",
        buena: "Nivelar acumula inventario, y guardarlo cuesta $5 por rollo al mes.",
        malas: [{ texto: "El inventario solo cuesta si se pierde.", retro: "Mantenerlo cuesta aunque no se pierda." }, { texto: "Solo cuesta en el plan de persecución.", retro: "La persecución casi no guarda inventario." }] },
      { id: "pla-h11-02", texto: "Contratar cuesta $300 por cada trabajador nuevo.", error: true, subtema: "log-pla-costos",
        buena: "Cuesta $300 por cada unidad que sube la tasa diaria.",
        malas: [{ texto: "Cuesta $300 por cada rollo del mes.", retro: "Es por unidad de tasa diaria, no por rollo vendido." }, { texto: "Contratar no cuesta nada.", retro: "Contratar y capacitar cuesta $300 por unidad de tasa." }] },
      { id: "pla-h11-03", texto: "El tiempo extra del plan 4 cuesta 1240 × $17.", error: true, subtema: "log-pla-costos",
        buena: "Son 1240 rollos × 1,6 horas × $17 la hora.",
        malas: [{ texto: "Son 1240 rollos × $10 la hora.", retro: "$10 es el salario normal; el extra es $17." }, { texto: "Son 1240 × $80 al día.", retro: "$80 es el salario diario normal." }] },
      { id: "pla-h11-04", texto: "El programa maestro es lo mismo que el pronóstico de ventas.", error: true, subtema: "log-pla-horizontes",
        buena: "El programa maestro dice qué producir y cuándo; no es un pronóstico.",
        malas: [{ texto: "El programa maestro es el plan de la alta dirección a 5 años.", retro: "Sale de desagregar el plan agregado." }, { texto: "El programa maestro es la lista de despidos.", retro: "Dice qué productos fabricar y cuándo." }] },
      { id: "pla-h11-05", texto: "Subcontratar no tiene riesgos: el cliente nunca se entera.", error: true, subtema: "log-pla-alternativas",
        buena: "Subcontratar arriesga calidad y le muestra tu cliente a un competidor.",
        malas: [{ texto: "Subcontratar siempre es lo más caro.", retro: "En este caso fue lo más barato." }, { texto: "Subcontratar baja la moral de la planta.", retro: "Eso lo causan más los despidos." }] },
      { id: "pla-h11-06", texto: "El plan agregado se hace por familias de productos, no modelo por modelo.", error: false, subtema: "log-pla-horizontes",
        retro: "Correcta: agrega por familias, como rollos de techo." },
      { id: "pla-h11-07", texto: "La planeación agregada mira de 3 a 18 meses.", error: false, subtema: "log-pla-horizontes",
        retro: "Correcta: es el mediano plazo." },
      { id: "pla-h11-08", texto: "La persecución iguala la producción a la demanda de cada mes.", error: false, subtema: "log-pla-estrategias",
        retro: "Correcta: eso es perseguir la demanda." },
    ],
  }],
};

export const PIEZAS_TEXTO_PLANEACION = [
  LOG_PLA_H01, LOG_PLA_H02, LOG_PLA_H03, LOG_PLA_H04, LOG_PLA_H05, LOG_PLA_H06,
  LOG_PLA_H07, LOG_PLA_H08, LOG_PLA_H09, LOG_PLA_H10, LOG_PLA_H11,
];
