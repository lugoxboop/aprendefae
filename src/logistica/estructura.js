/*
 * ═══════════════════════════════════════════════════════════════════════════
 * LOGÍSTICA — EL ESQUELETO DE LA MATERIA (orden de Mateo, 1 y 2-dic-2026)
 *
 * Materia nueva para el curso del profesor Andrés Botero. El profesor no
 * explica estos temas en clase: los estudiantes los estudian solos y hacen un
 * taller en Excel reproduciendo el ejemplo largo de cada libro. Lo que más le
 * importa: que entiendan los conceptos y que sepan hacer los números.
 *
 * Tres temas, en el orden que pidió el profesor (y Mateo: «incluye todos los
 * PDF»):
 *   1. Planeación agregada (Render cap. 13 + Jacobs cap. 19)
 *   2. Pronósticos (Jacobs cap. 18)
 *   3. Inventarios (Render cap. 12)
 *
 * tema → un TEMA del índice (tarjeta). subtema → la etiqueta con que cada
 * pieza dice qué enseña y con que el panel docente ve en qué falla un grupo.
 *
 * LOS IDS NO SE CAMBIAN UNA VEZ PUBLICADOS (quedan en fp_detalle).
 * ═══════════════════════════════════════════════════════════════════════════
 */

export const MATERIA = "logistica";
export const NOMBRE_MATERIA = "Logística";
/* El corte ya es el del profesor (sus seis PDFs, 2-dic-2026): reemplaza el esqueleto provisional de 7 módulos del 1-dic. */
export const CONFIRMADO = true;
export const LEMA = "Del proveedor a la puerta del cliente: el viaje de cada producto.";
export const FUENTES = "Render y Heizer, caps. 12 y 13 · Jacobs y Chase, caps. 18 y 19";

const s = (id, nombre) => ({ id, nombre });

export const TEMAS = Object.freeze([
  {
    id: "log-planeacion",
    titulo: "Planeación agregada",
    resumen: "Cuánto producir mes a mes y con qué palancas, al menor costo (Render 13, Jacobs 19).",
    libro: "Render, cap. 13 · Jacobs, cap. 19",
    subtemas: [
      s("log-pla-horizontes", "Horizontes, plan agregado y programa maestro"),
      s("log-pla-alternativas", "Las ocho alternativas de capacidad y demanda"),
      s("log-pla-estrategias", "Persecución, nivelación y estrategia mixta"),
      s("log-pla-costos", "Costear los planes (método gráfico)"),
      s("log-pla-pvyo", "Planeación de ventas y operaciones (caso CA&J)"),
    ],
  },
  {
    id: "log-pronosticos",
    titulo: "Pronósticos",
    resumen: "Promedios móviles, suavizamiento exponencial y cómo medir el error (Jacobs 18).",
    libro: "Jacobs, cap. 18",
    subtemas: [
      s("log-pro-tipos", "Tipos y horizontes de pronóstico"),
      s("log-pro-componentes", "Componentes de la demanda"),
      s("log-pro-promedios", "Promedio móvil simple y ponderado"),
      s("log-pro-suavizamiento", "Suavizamiento exponencial (y con tendencia)"),
      s("log-pro-errores", "Error del pronóstico: DMA, EPMA y señal de rastreo"),
      s("log-pro-regresion", "Regresión lineal y estacionalidad"),
      s("log-pro-cualitativos", "Técnicas cualitativas y CPFR"),
    ],
  },
  {
    id: "log-inventarios",
    titulo: "Inventarios",
    resumen: "Cuánto pedir y cuándo: ABC, cantidad económica y punto de reorden (Render 12).",
    libro: "Render, cap. 12",
    subtemas: [
      s("log-inv-funciones", "Funciones, tipos y costos del inventario"),
      s("log-inv-abc", "Análisis ABC y conteo cíclico"),
      s("log-inv-eoq", "Cantidad económica a ordenar (EOQ)"),
      s("log-inv-rop", "Punto de reorden"),
      s("log-inv-produccion", "Cantidad económica a producir y descuentos"),
      s("log-inv-probabilisticos", "Inventario de seguridad y nivel de servicio"),
      s("log-inv-sistemas", "Sistemas Q y P, un solo periodo"),
    ],
  },
  /* Orden de Mateo (3-dic-2026): retos de repaso que cruzan los tres temas. Solo Hacer. */
  {
    id: "log-repaso",
    titulo: "Repaso de todo el curso",
    resumen: "Pronosticar, planear y controlar el inventario en un mismo caso.",
    libro: "Render, caps. 12 y 13 · Jacobs, cap. 18",
    subtemas: [
      s("log-rep-integrador", "Los tres temas en un mismo caso"),
    ],
  },
]);

export const temaDe = (id) => TEMAS.find((t) => t.id === id) ?? null;
export const SUBTEMAS = Object.freeze(Object.fromEntries(TEMAS.flatMap((t) => t.subtemas.map((x) => [x.id, { ...x, tema: t.id }]))));

/* Alias para el índice (IndiceLogistica.jsx) y la identidad visual: un módulo = un tema. */
export const MODULOS = TEMAS;
