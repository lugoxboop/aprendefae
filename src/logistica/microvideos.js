/*
 * ═══════════════════════════════════════════════════════════════════════════
 * LOGÍSTICA · LOS MICROVIDEOS DE JANE: qué video abre cada Aprender y cuál
 * repasa cada Hacer
 *
 * Pedido de Mateo (2-dic-2026): que los videos respondan a las actividades de
 * Gen. Cada grupo de actividades tiene su video general, y cada actividad
 * tiene su «Repasar» que lleva directo al video que la explica.
 * Mateo autorizó publicar sin esperar su revisión («Publica ya, sin
 * esperarme», 2-dic-2026), solo para Logística.
 *
 * Los datos de cada video (archivo, duración, transcripción, fuente) salen
 * de microvideos-datos.js, que genera la publicación. Aquí solo el cruce.
 * ═══════════════════════════════════════════════════════════════════════════
 */
import { VIDEOS_LOG } from "./microvideos-datos.js";

export { VIDEOS_LOG };

/* Aprender → sus videos, en el orden en que se ven. El primero es el general. */
export const POR_APRENDER = Object.freeze({
  "log26-pla-a01-horizontes": ["lg01"],
  "log26-pla-a02-palancas": ["lg02"],
  "log26-pla-a03-estrategias": ["lg03"],
  "log26-pla-a04-juarez": ["lg04"],
  "log26-pla-a05-cuatro-planes": ["lg05", "lg06", "lg07", "lg12"],
  "log26-pla-a06-simulador": ["lg05", "lg06", "lg07", "lg12"],
  "log26-pla-a07-caj": ["lg13"],
  "log26-pro-a01-para-que": ["lg14"],
  "log26-pro-a02-componentes": ["lg14"],
  "log26-pro-a03-promedios": ["lg08", "lg09"],
  "log26-pro-a04-suavizamiento": ["lg10", "lg15"],
  "log26-pro-a05-errores": ["lg11"],
  "log26-pro-a06-simulador": ["lg08", "lg10", "lg11"],
  "log26-pro-a07-regresion": ["lg16", "lg17"],
  "log26-inv-a01-para-que": ["lg18"],
  "log26-inv-a02-abc": ["lg19"],
  "log26-inv-a03-eoq": ["lg20"],
  "log26-inv-a04-cuando-pedir": ["lg21", "lg22"],
  "log26-inv-a05-seguridad": ["lg23"],
  "log26-inv-a06-sistemas": ["lg24"],
});

/* Hacer → el video que lo explica (lo que el reto pide hacer, no solo el tema). */
export const POR_RETO = Object.freeze({
  "log26-pla-h01-relojes": "lg01",
  "log26-pla-h02-palancas": "lg02",
  "log26-pla-h03-estrategias": "lg03",
  "log26-pla-h04-demanda-dia": "lg04",
  "log26-pla-h05-plan-nivelar": "lg05",
  "log26-pla-h06-plan-subcontratar": "lg06",
  "log26-pla-h07-plan-perseguir": "lg07",
  "log26-pla-h08-plan-extra": "lg12",
  "log26-pla-h09-que-plan-gana": "lg07", // compara los planes (tabla 13.5)
  "log26-pla-h10-requerimiento": "lg13",
  "log26-pla-h11-memorando": "lg07",
  "log26-pro-h01-horizonte": "lg14",
  "log26-pro-h02-componentes": "lg14",
  "log26-pro-h03-pms3": "lg08",
  "log26-pro-h04-pms5": "lg08",
  "log26-pro-h05-ponderado": "lg09",
  "log26-pro-h06-suavizamiento": "lg10",
  "log26-pro-h07-tendencia": "lg15",
  "log26-pro-h08-senal": "lg11",
  "log26-pro-h09-que-metodo": "lg11", // gana el de menor error
  "log26-pro-h10-regresion": "lg16",
  "log26-pro-h11-cualitativas": "lg17",
  "log26-pro-h12-memorando": "lg11",
  "log26-inv-h01-tipos": "lg18",
  "log26-inv-h02-abc": "lg19",
  "log26-inv-h03-conteo": "lg19",
  "log26-inv-h04-eoq": "lg20",
  "log26-inv-h05-robusto": "lg20",
  "log26-inv-h06-reorden": "lg21",
  "log26-inv-h07-producir": "lg22",
  "log26-inv-h08-descuentos": "lg22",
  "log26-inv-h09-seguridad": "lg23",
  "log26-inv-h10-z": "lg23",
  "log26-inv-h11-un-periodo": "lg24",
  "log26-inv-h12-q-p": "lg24",
  "log26-inv-h13-memorando": "lg19",
  "log26-rep-h01-caso-completo": "lg10", // arranca pronosticando con suavización
  "log26-rep-h02-herramientas": "lg11", // elegir el método por su error
});

/* Los videos publicados de un Aprender (los que ya tienen archivo). */
export const videosDe = (aprenderId) => (POR_APRENDER[aprenderId] ?? []).filter((v) => VIDEOS_LOG[v]);

/* El video listo para <ProveedorRepaso>, o null si el reto no tiene. */
export function videoDeRepaso(hacerId) {
  const vid = POR_RETO[hacerId];
  const v = vid ? VIDEOS_LOG[vid] : null;
  return v ? { videoId: vid, ...v } : null;
}
