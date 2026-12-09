/*
 * Lo que el estudiante hizo con sus bases.
 *
 * 1. EN EL APARATO (localStorage): qué bases ya repasó y cuántas veces falló
 *    cada concepto. Con eso el panel pinta la cadena (repasada / por
 *    repasar) y el diagnóstico decide qué sugerir. No necesita sesión.
 *
 * 2. PARA EL PANEL DOCENTE (Supabase, migración 0181): cada uso del botón
 *    queda registrado con su concepto y la opción elegida. Usarlo NO quita FP
 *    (no llama al motor de FP). Sin sesión no se manda nada, y un
 *    fallo de red no molesta al estudiante: se ignora en silencio.
 */
import { supabase } from "../lib/supabase.js";

const CLAVE = "fae-bases-v1";

export const ACCIONES = ["abrir", "aprender", "repasada", "video", "bases", "bruno", "sugerencia", "sugerencia-aceptada"];

function leer(almacen) {
  try {
    const crudo = almacen?.getItem(CLAVE);
    const datos = crudo ? JSON.parse(crudo) : null;
    return { repasadas: {}, fallos: {}, ...(datos && typeof datos === "object" ? datos : {}) };
  } catch {
    return { repasadas: {}, fallos: {} };
  }
}

function guardar(almacen, datos) {
  try { almacen?.setItem(CLAVE, JSON.stringify(datos)); } catch { /* lleno o privado */ }
}

const local = () => { try { return typeof window !== "undefined" ? window.localStorage : null; } catch { return null; } };

export function estaRepasada(id, almacen = local()) {
  return Boolean(leer(almacen).repasadas[id]);
}

export function marcarRepasada(id, almacen = local(), ahora = Date.now()) {
  const d = leer(almacen);
  d.repasadas[id] = ahora;
  guardar(almacen, d);
}

export function sumarFallo(id, almacen = local()) {
  const d = leer(almacen);
  d.fallos[id] = (d.fallos[id] ?? 0) + 1;
  guardar(almacen, d);
  return d.fallos[id];
}

export function reiniciarFallos(id, almacen = local()) {
  const d = leer(almacen);
  delete d.fallos[id];
  guardar(almacen, d);
}

export function fallosDe(id, almacen = local()) {
  return leer(almacen).fallos[id] ?? 0;
}

/* Al panel docente. Nunca lanza: devuelve true si quedó registrado. */
export async function registrarAyuda({ concepto, accion, pieza = null, materia = null, detalle = null }, cliente = supabase) {
  if (!concepto || !ACCIONES.includes(accion) || !cliente?.rpc) return false;
  try {
    const sesion = await cliente.auth?.getSession?.();
    if (!sesion?.data?.session) return false;
    const { error } = await cliente.rpc("ayuda_registrar", {
      p_concepto: concepto,
      p_accion: accion,
      p_pieza: pieza,
      p_materia: materia,
      p_detalle: detalle,
    });
    return !error;
  } catch {
    return false;
  }
}
