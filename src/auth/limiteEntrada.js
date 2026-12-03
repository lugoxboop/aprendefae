/*
 * Límite de intentos de entrada (pedido por Mateo, 3-dic-2026).
 *
 * Contexto: en AprendeFAE se entra SOLO con Google. No hay contraseña propia
 * que adivinar: la protección fuerte contra fuerza bruta la ponen Google (que
 * bloquea a quien prueba contraseñas) y Supabase (que limita por IP el punto
 * donde se canjea el token: 150 cada 5 min, ráfagas de 30). Este módulo añade
 * la capa de la casa, generosa a propósito:
 *
 *   - 10 entradas fallidas en 15 minutos en el mismo navegador → pausa hasta
 *     que el fallo más viejo salga de la ventana, con un mensaje amable.
 *   - Se cuenta por NAVEGADOR, no por IP: en un colegio cuarenta estudiantes
 *     comparten la misma IP y no deben pagar por los errores de uno.
 *   - Cuando el que frena es Supabase (respuesta 429), no se cuenta como fallo
 *     del estudiante: se explica que hay mucha gente entrando a la vez desde la
 *     misma red y que espere un minuto.
 *   - Entrar bien borra el contador.
 *
 * Si el almacenamiento del navegador no está disponible (modo privado,
 * bloqueado), todo sigue funcionando: simplemente no hay pausa local.
 */

export const MAX_FALLOS = 10;
export const VENTANA_MS = 15 * 60 * 1000;
const CLAVE = "fae:entrada:fallos";

function almacenPorDefecto() {
  try {
    return typeof window !== "undefined" ? window.localStorage : null;
  } catch {
    return null;
  }
}

export function leerFallos(ahora = Date.now(), almacen = almacenPorDefecto()) {
  if (!almacen) return [];
  try {
    const crudo = JSON.parse(almacen.getItem(CLAVE) || "[]");
    if (!Array.isArray(crudo)) return [];
    return crudo
      .filter((t) => typeof t === "number" && t <= ahora && ahora - t < VENTANA_MS)
      .sort((a, b) => a - b);
  } catch {
    return [];
  }
}

function guardar(fallos, almacen) {
  if (!almacen) return;
  try {
    if (fallos.length) almacen.setItem(CLAVE, JSON.stringify(fallos));
    else almacen.removeItem(CLAVE);
  } catch {
    /* sin almacenamiento no hay pausa local; no es un error para el estudiante */
  }
}

export function registrarFallo(ahora = Date.now(), almacen = almacenPorDefecto()) {
  /* Solo se guardan los últimos MAX_FALLOS: no hace falta más para decidir. */
  const fallos = [...leerFallos(ahora, almacen), ahora].slice(-MAX_FALLOS);
  guardar(fallos, almacen);
  return fallos.length;
}

export function limpiarFallos(almacen = almacenPorDefecto()) {
  guardar([], almacen);
}

/* Milisegundos que faltan para poder intentar otra vez; 0 si no hay pausa. */
export function pausaRestante(ahora = Date.now(), almacen = almacenPorDefecto()) {
  const fallos = leerFallos(ahora, almacen);
  if (fallos.length < MAX_FALLOS) return 0;
  const libera = fallos[fallos.length - MAX_FALLOS] + VENTANA_MS;
  return Math.max(0, libera - ahora);
}

export function esLimiteDelServidor(err) {
  if (!err) return false;
  if (err.status === 429) return true;
  return /rate limit|too many requests/i.test(String(err.message || ""));
}

export function mensajePausa(ms) {
  const minutos = Math.max(1, Math.ceil(ms / 60000));
  return `Hubo muchos intentos de entrada seguidos. Por seguridad, espera ${minutos} ${
    minutos === 1 ? "minuto" : "minutos"
  } y vuelve a intentarlo.`;
}

export const MENSAJE_RED_OCUPADA =
  "Hay muchas personas entrando a la vez desde esta red. Espera un minuto y vuelve a intentarlo.";

export const MENSAJE_FALLO = "No pudimos iniciar tu sesión. Inténtalo de nuevo.";

/*
 * Decide qué hacer con el resultado de un intento. Devuelve el mensaje a
 * mostrar, o null si entró bien. Lleva la cuenta de fallos.
 */
export function procesarIntento(err, ahora = Date.now(), almacen = almacenPorDefecto()) {
  if (!err) {
    limpiarFallos(almacen);
    return null;
  }
  if (esLimiteDelServidor(err)) return MENSAJE_RED_OCUPADA;
  registrarFallo(ahora, almacen);
  const pausa = pausaRestante(ahora, almacen);
  return pausa > 0 ? mensajePausa(pausa) : MENSAJE_FALLO;
}

/* Antes de intentar: si hay pausa, el mensaje; si no, null. */
export function mensajeSiEnPausa(ahora = Date.now(), almacen = almacenPorDefecto()) {
  const pausa = pausaRestante(ahora, almacen);
  return pausa > 0 ? mensajePausa(pausa) : null;
}
