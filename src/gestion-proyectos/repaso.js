/*
 * ═══════════════════════════════════════════════════════════════════════════
 * GESTIÓN DE PROYECTOS · QUÉ MICROVIDEO REPASA CADA RETO (Hacer → video)
 *
 * Pedido de Mateo (29-nov-2026): un botón «Repasar» en cada Hacer que lleve
 * directo al microvideo de Jane que explica su tema.
 *
 * La regla: el video es el Aprender con microvideo que comparte el PRIMER
 * subtema del reto (los subtemas son los ids de estructura.js; en caps. 4 a 13
 * hay un video por proceso, así que el cruce es uno a uno).
 *
 * Donde un subtema tiene varios videos (caps. 1 y 3) o ninguno, Gen eligió a
 * mano, leyendo la transcripción de cada video contra lo que ejercita el reto
 * (POR_RETO). `null` = no hay video que explique ese tema: el reto no muestra
 * el botón, porque mandar a un video que no lo explica sería falso (D1).
 * Hoy sin video: H14 (ética), H16 (gobernanza) y C03-H06 (estilos de liderazgo).
 * ═══════════════════════════════════════════════════════════════════════════
 */
import { PIEZAS } from "./catalogo.js";
import { MICROVIDEOS } from "./microvideos.js";

export const POR_RETO = Object.freeze({
  /* gp-c1-proyectos tiene cuatro videos: cada reto va al que ejercita. */
  "gp26-fun-h01-bandeja": "gp26-fun-a1-proyecto-operacion", // proyecto u operación
  "gp26-fun-h02-reloj": "gp26-fun-a02-puente-cien-anos", // temporal: cuándo termina
  "gp26-fun-h03-sellos": "gp26-fun-a04-grieta-que-manda", // los cuatro factores que lo hacen nacer
  "gp26-fun-h04-puente": "gp26-fun-a03-mostrador-celular", // estado actual → estado futuro
  "gp26-fun-h05-portafolio": "gp26-fun-a06-tres-sedes", // proyecto, programa, portafolio
  /* gp-c1-procesos-areas tiene tres. */
  "gp26-fun-h08-calendario": "gp26-fun-a08-cinco-grupos", // grupos de procesos ≠ fases
  "gp26-fun-h09-central": "gp26-fun-a09-diez-areas", // las diez áreas
  "gp26-fun-h10-cafetera": "gp26-fun-a10-datos-informes", // datos → información → informes
  /* gp-c1-negocio tiene tres. */
  "gp26-fun-h11-caso-puente": "gp26-fun-a12-caso-de-negocio",
  "gp26-fun-h12-balanzas": "gp26-fun-a14-exito",
  /* Sin video propio en su subtema, pero uno que sí lo explica. */
  "gp26-fun-c03-h02-tranvia": "gp26-fun-a17-esfera", // la esfera de influencia, con sus cinco frentes
  "gp26-fun-c03-h04-llavero": "gp26-fun-a19-liderar", // poder de la posición y de las relaciones
  "gp26-fun-c03-h07-mosaico": "gp26-fun-a19-liderar", // integrar en tres niveles (cierre del video)
  /* Ningún video explica su tema todavía (pedirlo a Jane). */
  "gp26-fun-h14-sobre": null, // código de ética
  "gp26-fun-h16-nudos": null, // gobernanza
  "gp26-fun-c03-h06-comandas": null, // estilos de liderazgo
});

const todas = () => Object.values(PIEZAS).flat();

/* subtema → ids de Aprender con microvideo, en el orden del camino. */
const videosPorSubtema = () => {
  const m = {};
  for (const pz of todas()) {
    if (pz.tipo !== "aprender" || !MICROVIDEOS[pz.id]) continue;
    for (const s of pz.subtemas ?? []) (m[s] ??= []).push(pz.id);
  }
  return m;
};

/* El id del Aprender cuyo video repasa el reto, o null. */
export function aprenderDeRepaso(hacerId) {
  if (Object.hasOwn(POR_RETO, hacerId)) return POR_RETO[hacerId];
  const pieza = todas().find((pz) => pz.id === hacerId);
  const primero = pieza?.subtemas?.[0];
  return (primero && videosPorSubtema()[primero]?.[0]) ?? null;
}

/* El video listo para <ProveedorRepaso>, o null si el reto no tiene. */
export function videoDeRepaso(hacerId) {
  const aid = aprenderDeRepaso(hacerId);
  const v = aid ? MICROVIDEOS[aid] : null;
  return v ? { aprenderId: aid, ...v } : null;
}
