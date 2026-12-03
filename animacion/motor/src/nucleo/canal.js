/*
 * Canales de animación «pose a pose» (principio 4): se fijan las claves y el motor
 * llena los cuadros de en medio. Todo es una función pura del tiempo t (segundos).
 *
 *   canal([[t, valor, curva?], ...], { personaje })   → número en el tiempo
 *   trayecto([{ t, x, y, curva?, arco? }, ...], ...)  → punto 2D en el tiempo
 *
 * Reglas que el motor hace cumplir (no se pueden saltar desde un video):
 *   · R-11  Un canal de personaje con curva «lineal» LANZA un error al construirse.
 *   · R-12  Un trayecto de personaje nunca va en línea recta: si la clave no trae
 *           `arco`, el motor le pone uno (15 % de la distancia, hacia arriba).
 *           `arco: 0` en un personaje también lanza error.
 *   · R-13  Anticipación automática: antes de cada desplazamiento de personaje,
 *           un retroceso corto en sentido contrario (principio 2).
 *   · La curva por omisión de un personaje es «rebote» (sobrepaso y asiento:
 *           principio 5, continuidad), no «suave».
 */
import { CURVAS, curva as curvaDe, lerp, clamp01 } from "./curvas.js";

export class MovimientoLineal extends Error {
  constructor(nombre) {
    super(`El canal de personaje «${nombre}» pide curva lineal. Prohibido (regla R-11): usa suave, sale, rebote, anticipa, aterriza o elastico.`);
    this.name = "MovimientoLineal";
  }
}
export class TrayectoRecto extends Error {
  constructor(nombre) {
    super(`El trayecto de personaje «${nombre}» pide arco 0 (línea recta). Prohibido (regla R-12): los personajes se mueven en arcos.`);
    this.name = "TrayectoRecto";
  }
}

const normaliza = (claves) =>
  claves.map((k) => (Array.isArray(k) ? { t: k[0], v: k[1], curva: k[2] } : { ...k })).sort((a, b) => a.t - b.t);

/* Canal escalar. En un personaje, la curva por omisión es «rebote». */
export function canal(claves, { personaje = false, nombre = "canal", omision } = {}) {
  const K = normaliza(claves);
  const porOmision = omision || (personaje ? "rebote" : "suave");
  K.forEach((k, i) => {
    if (i === 0) return;
    k.curva = k.curva || porOmision;
    if (personaje && k.curva === "lineal") throw new MovimientoLineal(nombre);
    curvaDe(k.curva);
  });
  const f = (t) => {
    if (t <= K[0].t) return K[0].v;
    for (let i = 1; i < K.length; i++) {
      if (t <= K[i].t) {
        const a = K[i - 1], b = K[i];
        const p = (t - a.t) / Math.max(1e-6, b.t - a.t);
        return lerp(a.v, b.v, CURVAS[b.curva](p));
      }
    }
    return K[K.length - 1].v;
  };
  f.claves = K;
  f.personaje = personaje;
  f.nombre = nombre;
  return f;
}

/*
 * Trayecto 2D con arcos y anticipación. Cada clave: { t, x, y, curva?, arco?, anticipa? }.
 * El tramo que llega a la clave b sale de la clave a en t=a.t y llega en b.t.
 *   arco: cuánto se levanta el punto medio (px, positivo = hacia arriba en pantalla)
 *   anticipa: segundos de retroceso antes de salir (personaje: 0,14 s por omisión)
 */
export function trayecto(claves, { personaje = true, nombre = "trayecto" } = {}) {
  const K = [...claves].sort((a, b) => a.t - b.t).map((k) => ({ ...k }));
  K.forEach((k, i) => {
    if (i === 0) return;
    const a = K[i - 1];
    const dist = Math.hypot(k.x - a.x, k.y - a.y);
    k.curva = k.curva || (personaje ? "rebote" : "suave");
    if (personaje && k.curva === "lineal") throw new MovimientoLineal(nombre);
    if (personaje && k.arco === 0 && dist > 1) throw new TrayectoRecto(nombre);
    if (k.arco === undefined) k.arco = personaje ? 0.15 * dist : 0;
    if (k.anticipa === undefined) k.anticipa = personaje && dist > 20 ? Math.min(0.16, (k.t - a.t) * 0.3) : 0;
    curvaDe(k.curva);
  });
  const f = (t) => {
    // ¿estamos en la anticipación previa a algún tramo?
    for (let i = 1; i < K.length; i++) {
      const a = K[i - 1], b = K[i];
      const ta = a.t - (b.anticipa || 0);
      if (b.anticipa && t > ta && t < a.t && (i === 1 || t > K[i - 2].t)) {
        const p = clamp01((t - ta) / b.anticipa);
        const dx = b.x - a.x, dy = b.y - a.y, d = Math.hypot(dx, dy) || 1;
        const atras = Math.min(36, 0.07 * d) * Math.sin(p * Math.PI * 0.5);
        return { x: a.x - (dx / d) * atras, y: a.y - (dy / d) * atras + atras * 0.4, fase: "anticipa", p };
      }
    }
    if (t <= K[0].t) return { x: K[0].x, y: K[0].y, fase: "quieto", p: 0 };
    for (let i = 1; i < K.length; i++) {
      const a = K[i - 1], b = K[i];
      if (t <= b.t) {
        const p = (t - a.t) / Math.max(1e-6, b.t - a.t);
        const q = CURVAS[b.curva](p);
        // arco: parábola sobre la recta a→b, máxima a mitad de camino (en p, no en q,
        // para que el pico llegue con la velocidad y no con la distancia)
        const levanta = b.arco * 4 * clamp01(p) * (1 - clamp01(p));
        return { x: lerp(a.x, b.x, q), y: lerp(a.y, b.y, q) - levanta, fase: "viaja", p };
      }
    }
    const u = K[K.length - 1];
    return { x: u.x, y: u.y, fase: "quieto", p: 1 };
  };
  f.claves = K;
  f.personaje = personaje;
  f.nombre = nombre;
  return f;
}

/* velocidad (px/s) de un trayecto por diferencias finitas */
export function velocidad(tr, t, h = 1 / 120) {
  const a = tr(t - h), b = tr(t + h);
  return { vx: (b.x - a.x) / (2 * h), vy: (b.y - a.y) / (2 * h) };
}
