/*
 * LOGÍSTICA · TEMA 1 · LAS LECCIONES DE APRENDER (planeación agregada)
 *
 * Una idea por pantalla, ≤ 20 palabras de texto, y una figura grande que
 * enseña (aprender/figuras.jsx). Mismo hilo que las Hacer: la fábrica de
 * techos de Ciudad Juárez (Render 13) y CA&J (Jacobs 19).
 */
import { MESES, DEMANDA, DIAS, POR_DIA } from "./textos-planeacion.js";

const meses = (f) => MESES.map((m, k) => ({ nombre: m, v: f(k) }));
const fila = (nombre, v) => ({ nombre, v });
const ESCENA_PLANTA = (contexto, quien = ["log-plan", "log-planta"], objeto = "fabrica") => ({
  quien, objeto, rol: "Planeas las operaciones de la fábrica de techos.", contexto,
});

const PROD_1 = [1100, 900, 1050, 1050, 1100, 1000];
const CAMBIO_1 = [200, 200, 250, -150, -400, -100];
const FINAL_1 = [200, 400, 650, 500, 100, 0];

export const LECCIONES_PLANEACION = [
  {
    id: "log26-pla-a01-horizontes",
    escena: ESCENA_PLANTA("La fábrica de Ciudad Juárez vende rollos para techos. En primavera se vende mucho más que en invierno."),
    pantallas: [
      { texto: "Planear en agregado es decidir cuánto producir mes a mes, sin bajar al detalle de cada modelo.",
        fig: { tipo: "escena", quien: [], objetos: [{ id: "calendario-pared", rotulo: "Enero a junio" }, { id: "estiba-cajas", rotulo: "Rollos de techo" }], globo: "¿Cuánto producir cada mes?" } },
      { texto: "Tres horizontes. La planeación agregada vive en el mediano plazo: de 3 a 18 meses.",
        fig: { tipo: "tarjetas", items: [
          { titulo: "Largo plazo", objeto: "calendario-pared", texto: "Más de un año. Capacidad, ubicación, productos nuevos. Lo decide la alta dirección." },
          { titulo: "Mediano plazo", objeto: "reloj-pared", texto: "3 a 18 meses. Fuerza laboral, inventario, subcontratación: el plan agregado." },
          { titulo: "Corto plazo", objeto: "reloj-arena", texto: "Menos de 3 meses. Asignar trabajo, programar turnos, tiempo extra." },
        ] } },
      { texto: "Se planea por familias: «rollos de techo», no cada color o grosor. Así el plan es manejable.",
        fig: { tipo: "escena", quien: ["log-planta"], objetos: [{ id: "estiba-cajas", rotulo: "Una familia: rollos" }, { id: "cajas-madera", rotulo: "No 40 modelos sueltos" }] } },
      { texto: "Cuatro ingredientes. La meta: cumplir la demanda pronosticada al menor costo posible.",
        fig: { tipo: "tarjetas", items: [
          { titulo: "Una unidad general", objeto: "caja-paquete", texto: "Rollos, toneladas, horas: una medida común para toda la familia." },
          { titulo: "Un pronóstico agregado", objeto: "papel-milimetrado", texto: "Cuánto se venderá por mes en el periodo." },
          { titulo: "Los costos", objeto: "calculadora", texto: "Cuánto cuesta producir, guardar, contratar, despedir o subcontratar." },
          { titulo: "Un modelo", objeto: "sumadora", texto: "Algo que combine pronóstico y costos para elegir el plan." },
        ] } },
      { texto: "Ventas y operaciones acuerdan el plan. Luego se desagrega en el programa maestro: qué producir y cuándo.",
        fig: { tipo: "tarjetas", items: [
          { titulo: "1 · Planeación de ventas y operaciones", objeto: "mesa-conferencias", texto: "Ventas, finanzas y operaciones cuadran demanda y recursos." },
          { titulo: "2 · Plan agregado", objeto: "calendario-pared", texto: "Cuánto de la familia, mes a mes." },
          { titulo: "3 · Programa maestro", objeto: "portapapeles", texto: "Qué modelos y cuándo. No es un pronóstico de ventas." },
          { titulo: "4 · Materiales (MRP)", objeto: "estante-metalico", texto: "Qué piezas pedir para cumplir el programa." },
        ] } },
    ],
  },
  {
    id: "log26-pla-a02-palancas",
    escena: ESCENA_PLANTA("Ventas trae el pronóstico: mayo será el mes más fuerte y febrero el más flojo.", ["log-plan", "log-ventas"], "palanca-hierro"),
    pantallas: [
      { texto: "La demanda sube y baja; la planta, no tanto. Para cuadrarlas hay ocho palancas.",
        fig: { tipo: "barras", linea: 1033, lineaTexto: "promedio 1033", objeto: "fabrica" } },
      { texto: "Cinco palancas cambian la capacidad. La demanda sigue igual: tú la absorbes.",
        fig: { tipo: "tarjetas", items: [
          { titulo: "Inventario", objeto: "bodega-repleta", texto: "Producir en temporada baja y vender en alta. Cuesta guardar." },
          { titulo: "Contratar o despedir", objeto: "casco-obra", texto: "Ajustar la gente. Cuesta capacitar, indemnizar y baja la moral." },
          { titulo: "Tiempo extra u ocio", objeto: "reloj-pared", texto: "Misma gente, más o menos horas. Primas y cansancio." },
          { titulo: "Subcontratar", objeto: "camion-cafe", texto: "Otro produce por ti. Riesgo de calidad y de perder al cliente." },
          { titulo: "Tiempo parcial", objeto: "silla-oficina", texto: "Gente por horas en los picos. Común en servicios." },
        ] } },
      { texto: "Tres palancas mueven la demanda: precio y promoción, pedidos pendientes y productos de temporada opuesta.",
        fig: { tipo: "tarjetas", items: [
          { titulo: "Influir en la demanda", objeto: "letrero-luminoso", texto: "Publicidad, promociones y descuentos en los meses flojos." },
          { titulo: "Órdenes pendientes", objeto: "portapapeles", texto: "Aceptar el pedido hoy y entregarlo después." },
          { titulo: "Mezclar productos", objeto: "termometro-vidrio", texto: "Calefactores y aires acondicionados: uno se vende cuando el otro no." },
        ] } },
      { texto: "Cada palanca tiene su precio. Subcontratar, por ejemplo, puede mostrarle tu cliente a un competidor.",
        fig: { tipo: "escena", quien: ["log-finanzas"], objetos: [{ id: "camion-cafe", rotulo: "El subcontratista" }, { id: "balanza-brazo", rotulo: "Ahorro contra riesgo" }], globo: "Barato no siempre es seguro" } },
    ],
  },
  {
    id: "log26-pla-a03-estrategias",
    escena: ESCENA_PLANTA("Con las palancas sobre la mesa, la gerente de planta pregunta qué camino seguir."),
    pantallas: [
      { texto: "Persecución: cada mes produces justo lo que se pide. Contratas, despides o usas tiempo extra.",
        fig: { tipo: "barras", produccion: DEMANDA, objeto: "montacargas" } },
      { texto: "Nivelación: produces parejo. Sobra en invierno y falta en primavera; el inventario amortigua.",
        fig: { tipo: "barras", produccion: PROD_1, objeto: "bodega-repleta" } },
      { texto: "Mixta: combinas dos o más palancas. Casi todos los planes reales son mixtos.",
        fig: { tipo: "tarjetas", items: [
          { titulo: "Fuerza fija + horas variables", objeto: "reloj-pared", texto: "Misma gente; tiempo extra en picos y menos horas en valles." },
          { titulo: "Fuerza fija + subcontratar", objeto: "camion-cafe", texto: "La planta cubre lo básico; un tercero, los picos." },
          { titulo: "Inventario + contratar", objeto: "bodega", texto: "Guardas un poco y contratas un poco." },
        ] } },
      { texto: "Cada estrategia paga algo distinto: perseguir paga cambios de personal; nivelar paga inventario.",
        fig: { tipo: "tabla", cabezaFila: "Estrategia", columnas: [{ id: "paga", nombre: "Qué cuesta" }, { id: "gana", nombre: "Qué ahorra" }],
          filas: [fila("Persecución", { paga: "Contratar y despedir", gana: "Casi no guarda" }), fila("Nivelación", { paga: "Guardar inventario", gana: "Gente estable" }), fila("Mixta", { paga: "Un poco de cada", gana: "Equilibrio" })] } },
    ],
  },
  {
    id: "log26-pla-a04-juarez",
    escena: ESCENA_PLANTA("Ventas entregó el pronóstico de enero a junio: 6200 rollos en total.", ["log-plan", "log-ventas"], "calendario-pared"),
    pantallas: [
      { texto: "Seis meses, 6200 rollos. Pero cada mes tiene distintos días hábiles: no se pueden comparar directo.",
        fig: { tipo: "tabla", columnas: [{ id: "dem", nombre: "Demanda" }, { id: "dias", nombre: "Días hábiles" }],
          filas: meses((k) => ({ dem: DEMANDA[k], dias: DIAS[k] })), total: { nombre: "Total", v: { dem: 6200, dias: 124 } } } },
      { texto: "Por eso se calcula la demanda por día. Mayo pide 68; marzo, solo 38.",
        fig: { tipo: "tabla", resaltar: "dpd", formula: "= Demanda ÷ Días", columnas: [{ id: "dem", nombre: "Demanda" }, { id: "dias", nombre: "Días" }, { id: "dpd", nombre: "Por día" }],
          filas: meses((k) => ({ dem: DEMANDA[k], dias: DIAS[k], dpd: POR_DIA[k] })) } },
      { texto: "El promedio del semestre es 50 rollos al día: 6200 ÷ 124 días.",
        fig: { tipo: "barras", demanda: POR_DIA, linea: 50, lineaTexto: "promedio 50/día", maximo: 80, unidad: "rollos por día", objeto: "calendario-pared" } },
      { texto: "Estos costos los usan los cuatro planes. Cópialos en tu hoja de Excel.",
        fig: { tipo: "tabla", cabezaFila: "Costo", columnas: [{ id: "valor", nombre: "Valor" }], objeto: "calculadora",
          filas: [
            fila("Mantener inventario", { valor: "$5 por rollo al mes" }), fila("Subcontratar", { valor: "$20 por rollo" }),
            fila("Salario normal", { valor: "$10 la hora · $80 al día" }), fila("Tiempo extra", { valor: "$17 la hora" }),
            fila("Horas por rollo", { valor: "1,6 h (5 rollos al día)" }), fila("Subir la tasa diaria", { valor: "$300 por unidad" }),
            fila("Bajar la tasa diaria", { valor: "$600 por unidad" }),
          ] } },
      { texto: "El método gráfico: cinco pasos para costear planes y compararlos. Es prueba y error.",
        fig: { tipo: "tarjetas", items: [
          { titulo: "1 · Demanda", texto: "La demanda de cada periodo." },
          { titulo: "2 · Capacidad", texto: "Normal, tiempo extra y subcontratación." },
          { titulo: "3 · Costos", texto: "Mano de obra, contratar, despedir e inventario." },
          { titulo: "4 · Política", texto: "Reglas de la empresa: inventario mínimo, gente estable." },
          { titulo: "5 · Planes", texto: "Armar planes alternativos y comparar su costo total." },
        ] } },
    ],
  },
  {
    id: "log26-pla-a05-cuatro-planes",
    escena: ESCENA_PLANTA("La gerencia pide cuatro planes costeados para decidir el semestre.", ["log-plan", "log-finanzas"], "sumadora"),
    pantallas: [
      { texto: "Plan 1, nivelar: 10 trabajadores, 50 al día. La bodega guarda 1850 rollos-mes en total.",
        fig: { tipo: "tabla", resaltar: "final", formula: "= Anterior + Cambio", columnas: [{ id: "prod", nombre: "Producción" }, { id: "dem", nombre: "Demanda" }, { id: "cambio", nombre: "Cambio" }, { id: "final", nombre: "Inv. final" }],
          filas: meses((k) => ({ prod: PROD_1[k], dem: DEMANDA[k], cambio: CAMBIO_1[k], final: FINAL_1[k] })), total: { nombre: "Total", v: { prod: 6200, dem: 6200, final: 1850 } } } },
      { texto: "Plan 1 cuesta $108 450: inventario más mano de obra.",
        fig: { tipo: "tabla", cabezaFila: "Plan 1", resaltar: "valor", columnas: [{ id: "cuenta", nombre: "Cuenta" }, { id: "valor", nombre: "Costo ($)" }],
          filas: [fila("Inventario", { cuenta: "1850 × $5", valor: 9250 }), fila("Mano de obra", { cuenta: "10 × $80 × 124", valor: 99200 })], total: { nombre: "Total", v: { valor: 108450 } } } },
      { texto: "Plan 2: planta para marzo (7,6 trabajadores) y el resto subcontratado a $20. Total $105 152.",
        fig: { tipo: "tabla", cabezaFila: "Plan 2", resaltar: "valor", columnas: [{ id: "cuenta", nombre: "Cuenta" }, { id: "valor", nombre: "Resultado" }],
          filas: [fila("Por día", { cuenta: "800 ÷ 21", valor: 38 }), fila("Trabajadores", { cuenta: "38 ÷ 5", valor: 7.6 }), fila("Internas", { cuenta: "38 × 124", valor: 4712 }), fila("Subcontratadas", { cuenta: "6200 − 4712", valor: 1488 }), fila("Mano de obra ($)", { cuenta: "7,6 × 80 × 124", valor: 75392 }), fila("Subcontratar ($)", { cuenta: "1488 × 20", valor: 29760 })],
          total: { nombre: "Total ($)", v: { valor: 105152 } } } },
      { texto: "Plan 3, perseguir: subir la tasa cuesta $300 por unidad; bajarla, $600. Total $117 800.",
        fig: { tipo: "tabla", resaltar: "cambio", columnas: [{ id: "dpd", nombre: "Tasa diaria" }, { id: "cambio", nombre: "Cambio" }, { id: "basico", nombre: "Costo básico" }],
          filas: meses((k) => ({ dpd: POR_DIA[k], cambio: [0, -2, -1, 19, 11, -13][k], basico: DEMANDA[k] * 16 })), total: { nombre: "Total", v: { basico: 99200 } },
          pie: "Sube 30 × $300 = $9000 · baja 16 × $600 = $9600 · más $99 200." } },
      { texto: "Plan 4, el del taller: 8 trabajadores y tiempo extra. 1240 rollos × 1,6 h × $17 = $33 728.",
        fig: { tipo: "tabla", resaltar: "extra", columnas: [{ id: "ini", nombre: "Inicial" }, { id: "prod", nombre: "Producción" }, { id: "dem", nombre: "Demanda" }, { id: "extra", nombre: "Extra" }, { id: "final", nombre: "Final" }],
          filas: meses((k) => ({ ini: [0, 0, 20, 60, 0, 0][k], prod: [880, 720, 840, 840, 880, 800][k], dem: DEMANDA[k], extra: [20, 0, 0, 300, 620, 300][k], final: [0, 20, 60, 0, 0, 0][k] })),
          total: { nombre: "Total", v: { extra: 1240, final: 80 } }, pie: "$400 inventario + $79 360 normal + $33 728 extra = $113 488." } },
      { texto: "Gana el plan 2. El método gráfico compara lo que pruebas; no garantiza el plan óptimo.",
        fig: { tipo: "tabla", cabezaFila: "Plan", resaltar: "total", columnas: [{ id: "estr", nombre: "Estrategia" }, { id: "total", nombre: "Costo ($)" }],
          filas: [fila("Plan 1", { estr: "Nivelar", total: 108450 }), fila("Plan 2", { estr: "Subcontratar", total: 105152 }), fila("Plan 3", { estr: "Perseguir", total: 117800 }), fila("Plan 4", { estr: "Tiempo extra", total: 113488 })] } },
    ],
  },
  {
    id: "log26-pla-a06-simulador",
    portada: false,
    escena: ESCENA_PLANTA("Ahora mandas tú: elige la estrategia y cuántos trabajadores fijos tiene la planta.", ["log-plan", "log-planta"], "cinta-transportadora"),
    pantallas: [
      { texto: "Mueve los trabajadores y la estrategia. Encuentra los cuatro planes del libro y el más barato.",
        fig: { tipo: "simPlan", inicial: { estrategia: "inventario", trabajadores: 10 } } },
      { texto: "Con 8 trabajadores y tiempo extra está el plan del taller. ¿Qué pasa con 9?",
        fig: { tipo: "simPlan", inicial: { estrategia: "extra", trabajadores: 8 } } },
    ],
  },
  {
    id: "log26-pla-a07-caj",
    escena: { quien: ["log-plan", "log-bodega"], objeto: "estiba-cajas", rol: "Planeas las operaciones en CA&J (Jacobs, cap. 19).", contexto: "CA&J arranca enero con 400 unidades y quiere un colchón del 25 % de la demanda de cada mes." },
    pantallas: [
      { texto: "El inventario de seguridad es un colchón contra sorpresas. En CA&J es el 25 % de la demanda del mes.",
        fig: { tipo: "tabla", resaltar: "ss", formula: "= Demanda × 0,25", columnas: [{ id: "dem", nombre: "Demanda" }, { id: "ss", nombre: "Inv. seguridad" }],
          filas: meses((k) => ({ dem: [1800, 1500, 1100, 900, 1100, 1600][k], ss: [450, 375, 275, 225, 275, 400][k] })) } },
      { texto: "Requerimiento = demanda + colchón − lo que ya tienes. Enero: 1800 + 450 − 400 = 1850.",
        fig: { tipo: "tabla", resaltar: "req", formula: "= Dem + Seg − Inicial", columnas: [{ id: "ini", nombre: "Inicial" }, { id: "dem", nombre: "Demanda" }, { id: "ss", nombre: "Seguridad" }, { id: "req", nombre: "Requerimiento" }],
          filas: meses((k) => ({ ini: [400, 450, 375, 275, 225, 275][k], dem: [1800, 1500, 1100, 900, 1100, 1600][k], ss: [450, 375, 275, 225, 275, 400][k], req: [1850, 1425, 1000, 850, 1150, 1725][k] })),
          total: { nombre: "Total", v: { dem: 8000, req: 8000 } } } },
      { texto: "Mismos cuatro tipos de plan, otros costos. En CA&J gana subcontratar: $160 000.",
        fig: { tipo: "tabla", cabezaFila: "Plan", resaltar: "total", columnas: [{ id: "estr", nombre: "Estrategia" }, { id: "total", nombre: "Costo ($)" }],
          filas: [fila("Plan 1", { estr: "Producción exacta, gente variable", total: 172350 }), fila("Plan 2", { estr: "Gente fija, inventario variable", total: 162488 }), fila("Plan 3", { estr: "Gente fija baja + subcontratar", total: 160000 }), fila("Plan 4", { estr: "Gente fija + tiempo extra", total: 165491 })] } },
    ],
  },
];
