import { supabase } from "../lib/supabase.js";
import { itemsDeMateria, aPreguntaSala, MATERIAS_SALAS } from "../entreno/banco-salas.js";

/*
 * ═══════════════════════════════════════════════════════════════════════════
 * EL CASO DEL DÍA Y LOS PARCHES — el lado del sitio de la 0179 (pedido de
 * Mateo, 3-dic-2026, tras el análisis de playus).
 *
 * Todo lo que importa lo decide la base: qué caso es el de hoy (el primero en
 * publicarlo lo deja fijo), cuándo empieza a contar el intento, si se acertó,
 * cuántos puntos y en qué puesto se va. Aquí se arman las preguntas y se
 * llama a sus funciones.
 *
 * EL CASO DE HOY se elige con una semilla fija (materia + fecha de Bogotá):
 * cualquier navegador elige el mismo, así que da igual quién lo publique.
 * Es UNA actividad Hacer con su escena, y 3 de sus decisiones.
 * ═══════════════════════════════════════════════════════════════════════════
 */

export const DECISIONES = 3;
export const MATERIAS_JUEGO = MATERIAS_SALAS;
export const materiaJuego = (id) => MATERIAS_JUEGO.find((m) => m.id === id) ?? null;

/* La fecha de hoy en Bogotá (AAAA-MM-DD): la misma que usa la base. */
export function hoyBogota(ahora = new Date()) {
  return new Intl.DateTimeFormat("en-CA", { timeZone: "America/Bogota", year: "numeric", month: "2-digit", day: "2-digit" }).format(ahora);
}

/* Un generador con semilla (mulberry32) a partir de un texto. */
export function semilla(texto) {
  let h = 1779033703 ^ texto.length;
  for (let i = 0; i < texto.length; i++) {
    h = Math.imul(h ^ texto.charCodeAt(i), 3432918353);
    h = (h << 13) | (h >>> 19);
  }
  let a = h >>> 0;
  return () => {
    a |= 0; a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/**
 * Las 3 decisiones del caso de una materia en una fecha: siempre las mismas.
 * Se elige una actividad con al menos 3 decisiones y se toman 3 de ellas.
 */
export function casoDelDia(materia, fecha, items = itemsDeMateria(materia)) {
  const porActividad = new Map();
  for (const x of items) {
    const k = x.actividad ?? x.clave.split(":")[0];
    if (!porActividad.has(k)) porActividad.set(k, new Map());
    porActividad.get(k).set(x.clave, x);
  }
  const candidatas = [...porActividad.entries()]
    .filter(([, m]) => m.size >= DECISIONES)
    .sort(([a], [b]) => a.localeCompare(b));
  if (!candidatas.length) return null;
  const azar = semilla(`${materia}|${fecha}`);
  const [actividad, mapa] = candidatas[Math.floor(azar() * candidatas.length)];
  const lista = [...mapa.values()].sort((a, b) => a.clave.localeCompare(b.clave));
  const elegidas = [];
  while (elegidas.length < DECISIONES) {
    const k = Math.floor(azar() * lista.length);
    elegidas.push(lista.splice(k, 1)[0]);
  }
  return { actividad, preguntas: elegidas.map((x) => aPreguntaSala(x, azar)) };
}

async function rpc(nombre, args, cliente = supabase) {
  if (!cliente) return { error: new Error("Sin conexión con el servidor") };
  const { data, error } = await cliente.rpc(nombre, args);
  return error ? { error } : { data };
}

/** El estado de hoy de una materia; si nadie ha publicado el caso, lo publica. */
export async function estadoCaso(materia, c) {
  const r = await rpc("caso_dia_estado", { p_materia: materia }, c);
  if (r.error || r.data?.publicado) return r;
  const caso = casoDelDia(materia, r.data?.fecha ?? hoyBogota());
  if (!caso) return r;
  return rpc("caso_dia_publicar", { p_materia: materia, p_preguntas: caso.preguntas }, c);
}
export const empezarCaso = (materia, c) => rpc("caso_dia_empezar", { p_materia: materia }, c);
export const responderCaso = (materia, indice, opcion, c) => rpc("caso_dia_responder", { p_materia: materia, p_indice: indice, p_opcion: opcion }, c);
export const rankingCaso = (materia, c) => rpc("caso_dia_ranking", { p_materia: materia }, c);

export const misParches = (c) => rpc("parches_mios", {}, c);
export const tablaParche = (id, c) => rpc("parche_tabla", { p_parche: id }, c);
export const crearParche = (nombre, c) => rpc("parche_crear", { p_nombre: nombre }, c);
export const unirseParche = (codigo, c) => rpc("parche_unirse", { p_codigo: String(codigo ?? "").replace(/\D/g, "").slice(0, 6) }, c);
export const salirParche = (id, c) => rpc("parche_salir", { p_parche: id }, c);

export function mensajeJuego(error) {
  const m = String(error?.message ?? error ?? "");
  if (/código/i.test(m)) return "No hay un parche con ese código.";
  if (/lleno/i.test(m)) return "Ese parche ya está lleno (30 personas).";
  if (/10 parches/i.test(m)) return "Ya estás en 10 parches. Sal de uno para entrar a otro.";
  if (/Ya jugaste/i.test(m)) return "Ya jugaste el caso de hoy. Vuelve mañana por otro.";
  if (/Sin sesión/i.test(m)) return "Necesitas iniciar sesión.";
  if (/nombre/i.test(m)) return "Ponle nombre al parche.";
  return "No se pudo conectar. Inténtalo otra vez.";
}

/* Horas y minutos que faltan para que cierre el caso (medianoche de Bogotá). */
export function faltaPara(cierra, ahora = Date.now()) {
  const ms = Math.max(0, new Date(cierra).getTime() - ahora);
  const h = Math.floor(ms / 3600000), m = Math.floor((ms % 3600000) / 60000);
  return h > 0 ? `${h} h ${String(m).padStart(2, "0")} min` : `${m} min`;
}

/* El texto que se comparte (estilo Wordle): cuadritos, sin las respuestas. */
export function textoCompartir({ materia, fecha, respuestas = [], puntos = 0, puesto = null }) {
  const m = materiaJuego(materia);
  const cuadros = respuestas.map((r) => (r.acerto ? "🟩" : "🟥")).join("");
  const [, mes, d] = String(fecha ?? "").split("-");
  const fechaCorta = d ? `${Number(d)}/${Number(mes)}` : "";
  const lineas = [`AprendeFAE · Caso del Día ${m?.corto ?? ""} ${fechaCorta}`.trim(), `${cuadros} ${puntos} pts${puesto ? ` · puesto ${puesto}` : ""}`];
  return lineas.join("\n");
}

/* El enlace para invitar a un parche. */
export const enlaceParche = (codigo, origen = typeof location !== "undefined" ? location.origin + location.pathname : "") =>
  `${origen}#/jugar/unirse-${codigo}`;
