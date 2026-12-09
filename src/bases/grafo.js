/*
 * Lectura del mapa de bases (mapa.js): buscar un concepto, armar su cadena de
 * prerrequisitos, decir cuál falta y validar que el mapa no esté roto.
 * Funciones puras: reciben la lista de conceptos para poder probarlas con
 * mapas de juguete.
 */
import { CONCEPTOS, MATERIAS_BASE } from "./mapa.js";

const ID_VALIDO = /^[a-z0-9]+(?:-[a-z0-9]+)*\/[a-z0-9]+(?:-[a-z0-9]+)*$/;

export function indexar(conceptos = CONCEPTOS) {
  return new Map(conceptos.map((c) => [c.id, c]));
}

const INDICE = indexar();

export function concepto(id, indice = INDICE) {
  return indice.get(id) ?? null;
}

/*
 * La cadena de bases de un concepto, de la más profunda a la más cercana,
 * sin repetir y sin incluir al propio concepto. Es un recorrido en
 * profundidad en postorden: cada base sale después de sus propias bases, así
 * que leer la lista de arriba abajo es el orden en que se aprende.
 */
export function cadena(id, indice = INDICE) {
  const vistos = new Set();
  const salida = [];
  const visitar = (actual, pila) => {
    const nodo = indice.get(actual);
    if (!nodo) return;
    for (const b of nodo.bases) {
      if (vistos.has(b) || pila.has(b)) continue;
      pila.add(b);
      visitar(b, pila);
      pila.delete(b);
      vistos.add(b);
      if (indice.has(b)) salida.push(b);
    }
  };
  visitar(id, new Set([id]));
  return salida;
}

/* La primera base de la cadena (la más profunda) que el estudiante aún no repasó. */
export function basePendiente(id, estaRepasada, indice = INDICE) {
  return cadena(id, indice).find((b) => !estaRepasada(b)) ?? null;
}

/* Cuántos escalones hay hasta el fondo (una base sin bases tiene profundidad 0). */
export function profundidad(id, indice = INDICE, memo = new Map()) {
  if (memo.has(id)) return memo.get(id);
  memo.set(id, 0);
  const nodo = indice.get(id);
  const p = !nodo || nodo.bases.length === 0
    ? 0
    : 1 + Math.max(...nodo.bases.map((b) => profundidad(b, indice, memo)));
  memo.set(id, p);
  return p;
}

/*
 * Lo que el mapa debe cumplir siempre. Devuelve la lista de problemas en
 * palabras (vacía = sano). La corre la prueba de src/bases/__tests__.
 */
export function validarMapa(conceptos = CONCEPTOS, materias = MATERIAS_BASE) {
  const errores = [];
  const indice = new Map();
  for (const c of conceptos) {
    if (indice.has(c.id)) errores.push(`id repetido: ${c.id}`);
    indice.set(c.id, c);
  }
  for (const c of conceptos) {
    if (!ID_VALIDO.test(c.id)) errores.push(`id con forma inválida (materia/concepto): ${c.id}`);
    if (!materias[c.materia]) errores.push(`${c.id}: materia desconocida «${c.materia}»`);
    else if (!c.id.startsWith(`${c.materia}/`)) errores.push(`${c.id}: el id no empieza por su materia «${c.materia}»`);
    if (!c.nombre?.trim()) errores.push(`${c.id}: sin nombre`);
    if (!Array.isArray(c.bases)) errores.push(`${c.id}: bases no es una lista`);
    for (const b of c.bases ?? []) {
      if (b === c.id) errores.push(`${c.id}: es base de sí mismo`);
      else if (!indice.has(b)) errores.push(`${c.id}: base inexistente «${b}»`);
    }
    if (new Set(c.bases).size !== (c.bases ?? []).length) errores.push(`${c.id}: base repetida`);
    const idea = c.ficha?.idea ?? "";
    if (!idea.trim()) errores.push(`${c.id}: ficha sin idea`);
    const palabras = idea.trim().split(/\s+/).filter(Boolean).length;
    if (palabras > 40) errores.push(`${c.id}: la idea de la ficha tiene ${palabras} palabras (máximo 40)`);
    if (!["provisional", "confirmado"].includes(c.estado)) errores.push(`${c.id}: estado inválido «${c.estado}»`);
    if (c.video && !/^[A-Za-z0-9_-]{11}$/.test(c.video.youtube ?? "")) errores.push(`${c.id}: video sin id de YouTube válido`);
  }
  /* Ciclos: un concepto no puede terminar siendo base de sí mismo por otro camino. */
  const estado = new Map();
  const ciclo = (id, camino) => {
    if (estado.get(id) === "hecho") return false;
    if (estado.get(id) === "en-curso") { errores.push(`ciclo: ${[...camino, id].join(" → ")}`); return true; }
    estado.set(id, "en-curso");
    for (const b of indice.get(id)?.bases ?? []) if (indice.has(b) && ciclo(b, [...camino, id])) return true;
    estado.set(id, "hecho");
    return false;
  };
  for (const c of conceptos) ciclo(c.id, []);
  return errores;
}
