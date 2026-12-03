import { ID_REPASO_MACRO, POOL_MACRO, TEMAS_DEL_POOL_MACRO, ajustarItems } from "../macro2026/repaso/pool.js";
import { ID_REPASO_GP, TEMAS_DEL_POOL_GP } from "../gestion-proyectos/repaso/alta.js";
import { ID_REPASO_LOG, TEMAS_DEL_POOL_LOG } from "../logistica/repaso/alta.js";

/*
 * ═══════════════════════════════════════════════════════════════════════════
 * LOS REPASOS DIARIOS QUE EXISTEN, Y DE DÓNDE SALE EL POOL DE CADA UNO.
 *
 * Hasta el 23-oct-2026 había uno, el de Macroeconomía, y el motor lo llevaba
 * escrito por dentro. Desde entonces el motor recibe el repaso como dato.
 *
 * El 22-nov-2026 el de Macro salió con todo su material (orden de Mateo: la
 * materia se rehace desde cero), así que hoy hay uno, el de Contabilidad. Con
 * él se fue el «Macro por defecto»: las funciones del motor ya no suponen un
 * repaso, lo reciben siempre, y repasoDe() sin id avisa en vez de elegir uno.
 * Un default que apunta a otra materia es la forma más fácil de pintarle a un
 * estudiante el pool equivocado sin que nada falle.
 *
 * El 25-nov-2026 volvió el de Macro (visto bueno de Mateo), con id nuevo
 * —«repaso-diario-macro»; el viejo, «repaso-diario», es lápida desde la 0258—
 * y dos diferencias que van como dato, no como «¿es el de Macro?» en el motor:
 *
 *   poolCompleto  su pool son 14 plantillas que sortean sus cifras en cada
 *                 intento, no ítems sueltos de cada actividad. Se usa entero
 *                 desde el desbloqueo (3 actividades de Macro hechas): filtrarlo
 *                 por actividad dejaría la ronda en dos o tres consultas.
 *   ajustar       la regla de los cinco temas (pool.js · equilibrar), aplicada
 *                 dentro de vistaPreviaDelDia para que el banner y la partida
 *                 sigan saliendo de la misma tirada.
 *
 * El 28-nov-2026 salió el de Contabilidad con toda la materia (0284; orden
 * de Mateo): su fila es lápida y su pool se fue con el código.
 * El 29-nov-2026 entró el de Gestión de Proyectos, con una tercera opción:
 *
 *   soloVistos    del pool entra un ítem solo si su actividad está hecha Y el
 *                 estudiante ya respondió ESE ítem (su clave está en el
 *                 historial). Orden de Mateo: el repaso solo pregunta lo que
 *                 el estudiante ya hizo; las Hacer de GP sortean del banco,
 *                 así que «hice la actividad» no basta.
 *
 *   id         la actividad transversal (ACTIVIDADES_TRANSVERSALES)
 *   materiaId  la materia a la que vuelve y cuyo fondo pinta
 *   temas      los temas que alimentan el pool, en su orden
 *   pool       los ítems de cada actividad, por tema
 *   poolCompleto, ajustar   opcionales; ver arriba
 * ═══════════════════════════════════════════════════════════════════════════
 */
export const REPASOS = {
  [ID_REPASO_MACRO]: { id: ID_REPASO_MACRO, materiaId: "macroeconomia", temas: TEMAS_DEL_POOL_MACRO, pool: POOL_MACRO, poolCompleto: true, ajustar: ajustarItems },
  /* Su pool llega al importar src/gestion-proyectos/repaso/pool.js (registrarPool): ver alta.js. */
  [ID_REPASO_GP]: { id: ID_REPASO_GP, materiaId: "gestion-proyectos", temas: TEMAS_DEL_POOL_GP, pool: [], soloVistos: true },
  /* El de Logística (3-dic-2026), igual que el de GP: su pool llega con src/logistica/repaso/pool.js. */
  [ID_REPASO_LOG]: { id: ID_REPASO_LOG, materiaId: "logistica", temas: TEMAS_DEL_POOL_LOG, pool: [], soloVistos: true },
};

/**
 * Un pool que llega aparte, para no cargarlo en los índices de otra materia
 * (hoy, el de Gestión de Proyectos). Solo se puede llenar un repaso dado de
 * alta y con el pool vacío: registrar dos veces es un error de cableado.
 */
export function registrarPool(id, pool) {
  const r = repasoDe(id);
  if (r.pool.length > 0 && r.pool !== pool) throw new Error(`El pool de ${id} ya estaba registrado`);
  r.pool = pool;
}

/** El repaso de un id. Sin id, o con uno que no existe, revienta: no hay repaso por defecto. */
export function repasoDe(id) {
  const r = REPASOS[id];
  if (!r) throw new Error(`Repaso desconocido: ${id}`);
  return r;
}

/**
 * Los ítems de un repaso que salen de las actividades que el estudiante ya
 * completó (o todos, con `poolCompleto`). Con `soloVistos`, además, solo los
 * que ya respondió: su clave está en el historial. Sin historial no hay nada
 * visto, y el pool queda vacío (nunca se pregunta lo que no se jugó).
 */
export function poolDel(repaso, hechas, historial = null) {
  if (repaso.poolCompleto) return repaso.pool;
  const deHechas = repaso.pool.filter((x) => hechas.has(x.actividad));
  if (!repaso.soloVistos) return deHechas;
  return deHechas.filter((x) => historial?.has(x.clave) === true);
}
