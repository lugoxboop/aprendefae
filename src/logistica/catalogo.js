/*
 * ═══════════════════════════════════════════════════════════════════════════
 * LOGÍSTICA — LAS PIEZAS DE CADA TEMA, EN EL ORDEN DEL CAMINO
 *
 * Mismo contrato que Gestión de Proyectos (src/gestion-proyectos/catalogo.js):
 *   { id, tipo: "aprender" | "hacer", nombre, subtemas, clasificacion? }
 * Las Hacer llevan su clasificación (la misma de su fila en
 * supabase/migrations/0285_logistica_hacer.sql). Las Aprender son lecciones
 * interactivas sin FP (material teórico): no tienen fila de catálogo.
 *
 * PUBLICADAS: Mateo, 26-nov y 2-dic-2026 («publicar todo visible, nada
 * oculto»). Todo lo que está en PIEZAS se publica.
 * ═══════════════════════════════════════════════════════════════════════════
 */
import { MATERIA, NOMBRE_MATERIA, TEMAS } from "./estructura.js";

export const hacer = (dificultad, fpBase, { etapas = 1, modalidad = "evaluativa" } = {}) => ({
  tipo: "hacer", modalidad, dificultad, fpBase, ...(etapas > 1 ? { etapas } : {}),
});
const a = (id, nombre, subtemas) => ({ id, tipo: "aprender", nombre, subtemas });
const h = (id, nombre, subtemas, clasificacion) => ({ id, tipo: "hacer", nombre, subtemas, clasificacion });

export const PREFIJO_PIEZA = "log26-";

export const PIEZAS = Object.freeze({
  "log-planeacion": [
    a("log26-pla-a01-horizontes", "Qué es planear en agregado", ["log-pla-horizontes"]),
    a("log26-pla-a02-palancas", "Ocho palancas para cuadrar oferta y demanda", ["log-pla-alternativas"]),
    a("log26-pla-a03-estrategias", "Perseguir, nivelar o mezclar", ["log-pla-estrategias"]),
    a("log26-pla-a04-juarez", "La fábrica de techos: la demanda", ["log-pla-costos"]),
    a("log26-pla-a05-cuatro-planes", "Los cuatro planes, en números", ["log-pla-costos"]),
    a("log26-pla-a06-simulador", "Simulador: arma tu plan", ["log-pla-costos", "log-pla-estrategias"]),
    a("log26-pla-a07-caj", "CA&J: el colchón de seguridad", ["log-pla-pvyo"]),
    h("log26-pla-h01-relojes", "Tres relojes", ["log-pla-horizontes"], hacer("facil", 10)),
    h("log26-pla-h02-palancas", "Las ocho palancas", ["log-pla-alternativas"], hacer("medio", 25)),
    h("log26-pla-h03-estrategias", "¿Persigues o nivelas?", ["log-pla-estrategias"], hacer("medio", 25)),
    h("log26-pla-h04-demanda-dia", "La demanda por día", ["log-pla-costos"], hacer("facil", 10)),
    h("log26-pla-h05-plan-nivelar", "Plan 1: nivelar", ["log-pla-costos", "log-pla-estrategias"], hacer("medio", 25, { etapas: 2 })),
    h("log26-pla-h06-plan-subcontratar", "Plan 2: subcontratar", ["log-pla-costos"], hacer("medio", 25)),
    h("log26-pla-h07-plan-perseguir", "Plan 3: contratar y despedir", ["log-pla-costos", "log-pla-estrategias"], hacer("dificil", 50, { etapas: 2 })),
    h("log26-pla-h08-plan-extra", "Plan 4: tiempo extra (el del taller)", ["log-pla-costos"], hacer("dificil", 50, { etapas: 2 })),
    h("log26-pla-h09-que-plan-gana", "¿Qué plan gana?", ["log-pla-costos", "log-pla-estrategias"], hacer("medio", 25)),
    h("log26-pla-h10-requerimiento", "El colchón de CA&J", ["log-pla-pvyo"], hacer("medio", 25, { etapas: 2 })),
    h("log26-pla-h11-memorando", "El memorando del practicante", ["log-pla-alternativas", "log-pla-estrategias", "log-pla-costos", "log-pla-horizontes"], hacer("dificil", 50)),
  ],
  "log-pronosticos": [
    a("log26-pro-a01-para-que", "Para qué pronosticar", ["log-pro-tipos"]),
    a("log26-pro-a02-componentes", "Las seis caras de la demanda", ["log-pro-componentes"]),
    a("log26-pro-a03-promedios", "Promedios móviles", ["log-pro-promedios"]),
    a("log26-pro-a04-suavizamiento", "Suavizamiento exponencial", ["log-pro-suavizamiento"]),
    a("log26-pro-a05-errores", "Medir el error", ["log-pro-errores"]),
    a("log26-pro-a06-simulador", "Simulador: el taller de cafeteras", ["log-pro-promedios", "log-pro-suavizamiento", "log-pro-errores"]),
    a("log26-pro-a07-regresion", "Recta, estaciones y juicio", ["log-pro-regresion", "log-pro-cualitativos"]),
    h("log26-pro-h01-horizonte", "¿Táctico o estratégico?", ["log-pro-tipos"], hacer("facil", 10)),
    h("log26-pro-h02-componentes", "Las seis caras de la demanda", ["log-pro-componentes"], hacer("medio", 25)),
    h("log26-pro-h03-pms3", "Atlanta: promedio de 3 semanas", ["log-pro-promedios", "log-pro-errores"], hacer("medio", 25, { etapas: 2 })),
    h("log26-pro-h04-pms5", "Boston: promedio de 5 semanas", ["log-pro-promedios"], hacer("medio", 25)),
    h("log26-pro-h05-ponderado", "El promedio con pesos", ["log-pro-promedios"], hacer("medio", 25)),
    h("log26-pro-h06-suavizamiento", "Dallas: suavizamiento exponencial", ["log-pro-suavizamiento"], hacer("medio", 25, { etapas: 2 })),
    h("log26-pro-h07-tendencia", "Suavizar con tendencia", ["log-pro-suavizamiento"], hacer("dificil", 50)),
    h("log26-pro-h08-senal", "La señal de rastreo", ["log-pro-errores"], hacer("dificil", 50, { etapas: 2 })),
    h("log26-pro-h09-que-metodo", "¿Qué método gana?", ["log-pro-errores", "log-pro-suavizamiento"], hacer("medio", 25)),
    h("log26-pro-h10-regresion", "Recta y estaciones", ["log-pro-regresion"], hacer("dificil", 50, { etapas: 2 })),
    h("log26-pro-h11-cualitativas", "Cuando no hay datos", ["log-pro-cualitativos"], hacer("facil", 10)),
    h("log26-pro-h12-memorando", "El memorando de pronósticos", ["log-pro-promedios", "log-pro-suavizamiento", "log-pro-errores"], hacer("dificil", 50)),
  ],
  "log-inventarios": [
    a("log26-inv-a01-para-que", "Para qué sirve el inventario", ["log-inv-funciones"]),
    a("log26-inv-a02-abc", "El análisis ABC", ["log-inv-abc"]),
    a("log26-inv-a03-eoq", "El lote económico (EOQ)", ["log-inv-eoq"]),
    a("log26-inv-a04-cuando-pedir", "Cuándo pedir, producir o aprovechar descuentos", ["log-inv-rop", "log-inv-produccion"]),
    a("log26-inv-a05-seguridad", "El inventario de seguridad", ["log-inv-probabilisticos"]),
    a("log26-inv-a06-sistemas", "Sistemas Q, P y un solo periodo", ["log-inv-sistemas"]),
    h("log26-inv-h01-tipos", "Cuatro clases de inventario", ["log-inv-funciones"], hacer("facil", 10)),
    h("log26-inv-h02-abc", "Silicon Chips: el análisis ABC", ["log-inv-abc"], hacer("medio", 25, { etapas: 2 })),
    h("log26-inv-h03-conteo", "Conteo cíclico", ["log-inv-abc"], hacer("medio", 25)),
    h("log26-inv-h04-eoq", "Sharp: el lote económico", ["log-inv-eoq"], hacer("medio", 25)),
    h("log26-inv-h05-robusto", "¿Y si te equivocas?", ["log-inv-eoq"], hacer("medio", 25)),
    h("log26-inv-h06-reorden", "¿Cuándo pedir?", ["log-inv-rop"], hacer("facil", 10)),
    h("log26-inv-h07-producir", "Producir en vez de comprar", ["log-inv-produccion"], hacer("medio", 25)),
    h("log26-inv-h08-descuentos", "Wohl's: descuentos por cantidad", ["log-inv-produccion"], hacer("dificil", 50, { etapas: 2 })),
    h("log26-inv-h09-seguridad", "El inventario de seguridad", ["log-inv-probabilisticos"], hacer("dificil", 50)),
    h("log26-inv-h10-z", "Nivel de servicio y Z", ["log-inv-probabilisticos"], hacer("dificil", 50)),
    h("log26-inv-h11-un-periodo", "El modelo de un solo periodo", ["log-inv-sistemas"], hacer("medio", 25)),
    h("log26-inv-h12-q-p", "¿Sistema Q o sistema P?", ["log-inv-sistemas"], hacer("medio", 25)),
    h("log26-inv-h13-memorando", "El memorando de inventarios", ["log-inv-abc", "log-inv-eoq", "log-inv-rop", "log-inv-funciones"], hacer("dificil", 50)),
  ],
  "log-repaso": [
    h("log26-rep-h01-caso-completo", "Del pronóstico a la bodega", ["log-rep-integrador", "log-pro-suavizamiento", "log-pla-costos", "log-inv-eoq"], hacer("dificil", 50, { etapas: 3 })),
    h("log26-rep-h02-herramientas", "La caja de herramientas", ["log-rep-integrador", "log-pro-promedios", "log-pla-estrategias", "log-inv-probabilisticos"], hacer("medio", 25, { etapas: 2 })),
  ],
});

export const PUBLICADAS = Object.freeze(TEMAS.flatMap((t) => PIEZAS[t.id] ?? []).map((pz) => pz.id));
export const estaPublicada = (id) => PUBLICADAS.includes(id);

export const todasLasPiezas = () => TEMAS.flatMap((t) => (PIEZAS[t.id] ?? []).map((pz) => ({ ...pz, moduloId: t.id })));

/* La entrada de SUBJECTS (src/data/subjects.js): solo lo publicado. */
export function materiaParaRegistro() {
  return {
    id: MATERIA,
    name: NOMBRE_MATERIA,
    topics: TEMAS.map((t) => ({
      id: t.id,
      title: t.titulo,
      actividades: (PIEZAS[t.id] ?? [])
        .filter((pz) => estaPublicada(pz.id))
        .map((pz) => ({ id: pz.id, nombre: pz.nombre, clasificacion: pz.clasificacion ?? { tipo: "aprender" } })),
    })).filter((t) => t.actividades.length > 0),
  };
}

/* Cuántas piezas tiene cada subtema (lo que una vista de construcción marca como hueco). */
export function coberturaDe(subtemaId) {
  return todasLasPiezas().filter((pz) => (pz.subtemas ?? []).includes(subtemaId)).length;
}
