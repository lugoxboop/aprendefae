/*
 * Movimiento secundario AUTOMÁTICO (principios 5 y 8). Ningún video tiene que
 * pedirlo: el personaje lo trae puesto. Por eso un personaje nunca queda quieto
 * más de 0,5 s (regla R-05): siempre respira, se balancea y parpadea.
 *
 *   respira(t)          → escala vertical del torso y subida del pecho
 *   balanceo(t)         → transferencia de peso sutil (cadera y cabeza)
 *   parpadeo(t)         → 0 abierto … 1 cerrado; intervalos al azar de 2 a 5 s
 *   muelle(fuente, t)   → sigue a otra señal con retraso y rebote (orejas, cola, ropa)
 *   aplastaEstira(tr,t) → escala (sx, sy) que conserva el volumen según velocidad e impactos
 */
import { azar, ruido } from "./azar.js";
import { velocidad } from "./canal.js";

export const respira = (t, semilla = 0, ritmo = 1) => {
  const s = Math.sin((t + semilla * 1.7) * 2.2 * ritmo);
  return { escY: 1 + 0.028 * s, pecho: -5 * s };
};

export const balanceo = (t, semilla = 0, fuerza = 1) => ({
  x: 4 * fuerza * ruido(t * 0.55, semilla),
  giro: 1.6 * fuerza * ruido(t * 0.4, semilla + 9),
  cabeza: 2.4 * fuerza * ruido(t * 0.5, semilla + 3),
});

/* Parpadeos: la secuencia sale de la semilla, así es igual en todos los cuadros. */
const CACHE_PARP = new Map();
function tiemposParpadeo(semilla, hasta) {
  let lista = CACHE_PARP.get(semilla);
  if (!lista || lista.hasta < hasta) {
    const r = azar(semilla + 0.5);
    const tiempos = [];
    let t = 0.6 + r() * 1.4;
    while (t < hasta + 6) {
      tiempos.push({ t, doble: r() < 0.18 });
      t += 2 + r() * 3; // cada 2 a 5 s (pedido de Mateo)
    }
    lista = { hasta: hasta + 6, tiempos };
    CACHE_PARP.set(semilla, lista);
  }
  return lista.tiempos;
}
const UNO = (d) => (d < 0 || d > 0.16 ? 0 : d < 0.06 ? d / 0.06 : 1 - (d - 0.06) / 0.1);
export function parpadeo(t, semilla = 0, extra = []) {
  let c = 0;
  for (const p of tiemposParpadeo(semilla, t)) {
    if (p.t > t + 0.2) break;
    c = Math.max(c, UNO(t - p.t));
    if (p.doble) c = Math.max(c, UNO(t - p.t - 0.22));
  }
  for (const te of extra) c = Math.max(c, UNO(t - te)); // parpadeos pedidos (cambio de mirada)
  return c;
}
export const intervalosParpadeo = (semilla, hasta) => tiemposParpadeo(semilla, hasta).filter((p) => p.t <= hasta).map((p) => p.t);

/*
 * Muelle amortiguado: x'' = k (objetivo − x) − c x'. Se simula desde t=0 con paso fijo
 * (determinista). Para orejas, cola, ropa y antenas: siguen al cuerpo con retraso
 * (desfase, principio 5) y se asientan solas.
 */
const CACHE_MUELLE = new Map();
export function muelle(fuente, t, { k = 90, c = 9, clave = "", paso = 1 / 120 } = {}) {
  const id = clave;
  let st = id ? CACHE_MUELLE.get(id) : null;
  if (!st || st.t > t) st = { t: 0, x: fuente(0), v: 0 };
  while (st.t < t) {
    const h = Math.min(paso, t - st.t);
    const a = k * (fuente(st.t) - st.x) - c * st.v;
    st = { t: st.t + h, x: st.x + (st.v + a * h) * h, v: st.v + a * h };
  }
  if (id) CACHE_MUELLE.set(id, st);
  return st.x;
}

/*
 * Aplastar y estirar (principio 1). Estira en la dirección del movimiento según la
 * rapidez y aplasta al aterrizar. Siempre conserva el área: sx · sy = 1.
 *   impactos: tiempos en que el cuerpo toca el piso con fuerza (0..1)
 */
export function aplastaEstira(tr, t, impactos = []) {
  let estira = 0;
  if (tr) {
    const { vx, vy } = velocidad(tr, t);
    const rap = Math.hypot(vx, vy);
    estira = Math.min(0.16, rap / 9000);
    // estira en vertical cuando el movimiento es sobre todo vertical
    if (Math.abs(vy) < Math.abs(vx)) estira = -estira * 0.6;
  }
  let aplasta = 0;
  for (const g of impactos) {
    const d = t - g.t;
    if (d >= 0 && d < 0.6) aplasta += (g.f ?? 1) * 0.22 * Math.exp(-d * 8) * Math.cos(d * 22);
  }
  const sy = 1 + estira - aplasta;
  return { sx: 1 / sy, sy };
}
