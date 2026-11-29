/*
 * ═══════════════════════════════════════════════════════════════════════════
 * MACRO 2026 · EL ÍNDICE DE APRENDER DE UN TEMA
 *
 * 26-nov: la lista numerada pasó a cartelera con «la que sigue» en grande.
 * 28-nov (Mateo: «sigue siendo una lista de videos»): las filas pasan a un
 * estante de episodios tipo reel, con anillo de avance y «temporada
 * completa». El dibujo vive en CarteleraAprender.jsx, común con Gestión de
 * Proyectos; aquí solo se traduce cada pieza de Macro a su forma: póster y
 * duración si tiene microvideo (videosAprender.js), si no su escena (cielo de
 * la hora, telón del tema y mascota) y el papel del estudiante (TU PAPEL).
 *
 * «Vista» se recuerda SOLO en este dispositivo, con la misma clave de antes
 * (lo que el estudiante ya vio sigue visto).
 * ═══════════════════════════════════════════════════════════════════════════
 */
import CarteleraAprender, { guardarVista } from "./CarteleraAprender.jsx";
import { FONDOS_TEMA, HORAS, TEMAS_ESCENA } from "./Escenario.jsx";
import { INTERACCIONES, MASCOTAS, rutaInteraccion, rutaMascota } from "./mascotas.jsx";
import { videoDe } from "./videosAprender.js";

const CLAVE = "fae-macro26-aprender-vistas";

export function marcarVista(id) {
  guardarVista(CLAVE, id);
}

/* La imagen de la mascota de una escena: una pose o una escena de varias. */
function arteMascota(escena) {
  if (escena?.escena && INTERACCIONES[escena.escena]) return rutaInteraccion(escena.escena);
  const m = escena?.mascota;
  if (m && MASCOTAS[m.id]) return rutaMascota(m.id, m.pose).src;
  return null;
}

/**
 * piezas: las Aprender visibles del tema, en orden. escenas: el mapa ESCENAS
 * del tema (llega aparte, con sus textos; null mientras carga). retos: cuántas
 * Hacer publicadas tiene el tema (0 = sin puente).
 */
export default function IndiceAprender({ temaId, titulo, escenaTema = "plaza", piezas, escenas, retos = 0, onAbrir, onRetos }) {
  const acento = (TEMAS_ESCENA[escenaTema] ?? TEMAS_ESCENA.plaza).acento;
  const traducidas = piezas.map((p) => {
    const video = videoDe(p.id);
    const escena = escenas?.[p.id];
    return {
      id: p.id,
      nombre: p.nombre,
      tipo: video ? "video" : "interactiva",
      poster: video?.poster,
      foco: video?.foco,
      segundos: video?.segundos,
      fondo: video ? null : FONDOS_TEMA[escenaTema],
      mascota: video ? null : arteMascota(escena),
      cielo: HORAS[escena?.hora] ?? HORAS.dia,
      rol: escena?.rol,
    };
  });
  const primeraMascota = piezas.map((p) => arteMascota(escenas?.[p.id])).find(Boolean) ?? null;
  return (
    <CarteleraAprender
      temaId={temaId}
      ceja="MACROECONOMÍA · APRENDER"
      titulo={titulo}
      acento={acento}
      piezas={traducidas}
      claveVistas={CLAVE}
      mascotaFin={primeraMascota}
      onAbrir={(p) => onAbrir(p.id)}
      puente={retos > 0 && onRetos ? { sub: `${retos} ${retos === 1 ? "reto" : "retos"} de ${titulo}`, onClick: onRetos } : null}
    />
  );
}
