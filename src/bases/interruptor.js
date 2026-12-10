/*
 * EL INTERRUPTOR del botón «¿Te perdiste?» y del diagnóstico.
 *
 * PUBLICADO en false = ningún estudiante lo ve. Lo enciende solo el visto
 * bueno de Mateo (orden del 9-dic-2026: «nada visible a estudiantes sin el
 * visto bueno de Mateo»). Mientras tanto, el equipo lo prueba así:
 *
 *   - abriendo la vista previa interna #/fundamentos (la enciende para esa
 *     pestaña), o
 *   - añadiendo ?bases=1 a la dirección (también solo esa pestaña).
 *
 * Se guarda en sessionStorage, no en localStorage: cerrar la pestaña lo
 * apaga, así que un enlace de prueba no deja el botón encendido para siempre
 * en el celular de nadie.
 */
export const PUBLICADO = false;

const CLAVE = "fae-bases-previa";

function almacen() {
  try { return typeof window !== "undefined" ? window.sessionStorage : null; } catch { return null; }
}

export function activarPrevia() {
  try { almacen()?.setItem(CLAVE, "1"); } catch { /* modo privado: sin previa */ }
}

export function basesVisibles({ publicado = PUBLICADO, ubicacion = typeof window !== "undefined" ? window.location : null } = {}) {
  if (publicado) return true;
  if (ubicacion && /[?&]bases=1(?:&|$)/.test(ubicacion.search ?? "")) { activarPrevia(); return true; }
  try { return almacen()?.getItem(CLAVE) === "1"; } catch { return false; }
}
