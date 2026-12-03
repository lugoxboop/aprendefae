/*
 * Puente al motor (Nino, 3-dic-2026).
 *
 * La piel «Cuaderno vivo» NO trae movimiento propio: todo lo que se mueve sale de aquí.
 * Hoy el motor común de Jane (`animacion/motor/`) todavía no existe, así que el puente
 * reexporta lo que ya está en el estudio (comun/tiempo.js y comun/pro.jsx, que vienen del motor
 * original de Jane). Cuando exista `animacion/motor/`, SOLO cambia este archivo: la piel y las
 * piezas no se tocan.
 *
 * Lo único nuevo es `poseEn` (pose a pose). Es la interfaz que la piel le pide al motor; está
 * marcada PROVISIONAL para que Jane la adopte, la cambie o la reemplace por la suya.
 */
export { FPS, clamp01, lerp, suave, sale, rampa, rebote, pulso, crearTiempo } from "../../comun/tiempo.js";
export { estira, anticipa, sigue, entraSale, arco, azar } from "../../comun/pro.jsx";
import { clamp01, lerp } from "../../comun/tiempo.js";
import { entraSale } from "../../comun/pro.jsx";

/* «a dos»: 12 dibujos por segundo. La piel decide la cadencia del dibujo, no del tiempo. */
export const aDos = (t) => Math.floor(t * 12) / 12;

/*
 * PROVISIONAL — pose a pose con slow in/out, anticipación y follow-through.
 * claves: [[t, pose, { d = 0.32, anticipa = 0.12 }], …] — en `t` la pose ya llegó.
 * Cada pose es un objeto de números (ángulos, desplazamientos); se mezclan campo a campo.
 * - slow in/out: entraSale sobre la duración d.
 * - anticipación: antes de arrancar, retrocede un 12 % en sentido contrario.
 * - follow-through: al llegar se pasa un 8 % y se asienta (resorte amortiguado).
 */
export function poseEn(t, claves, POSES) {
  const dur = (c) => c[2]?.d ?? 0.32;
  let i = -1;
  claves.forEach((c, n) => { if (c[0] - dur(c) <= t) i = n; });
  if (i < 0) return { ...POSES[claves[0][1]] };
  const [tA, nA, oA = {}] = claves[i];
  const prev = i > 0 ? POSES[claves[i - 1][1]] : POSES[nA];
  const dest = POSES[nA];
  const d = dur(claves[i]), ant = oA.anticipa ?? 0.12, pasa = oA.pasa ?? 0.08;
  const p = clamp01((t - (tA - d)) / d);
  let q = entraSale(p);
  if (p < 0.3) q -= ant * Math.sin((p / 0.3) * Math.PI); // retrocede antes de ir (anticipación)
  const g = t - tA;
  if (g > 0) q = 1 + pasa * Math.exp(-g * 7) * Math.sin(g * 16); // se pasa y se asienta
  const out = {};
  for (const c of new Set([...Object.keys(prev), ...Object.keys(dest)])) out[c] = lerp(prev[c] ?? 0, dest[c] ?? 0, q);
  return out;
}

/* claves con un solo valor (expresión, boca): la que esté vigente en t */
export const vigente = (t, claves, def) => { let v = def; for (const [tk, x] of claves) if (t >= tk) v = x; return v; };

/*
 * PROVISIONAL — la vida de fondo de un personaje: respira (1,4 % de escala) y parpadea
 * cada 2,5 a 4 s (R15 de animacion/regresiones.md). `semilla` desfasa a dos personajes.
 */
export function vida(t, semilla = 0) {
  const respira = 1 + 0.014 * Math.sin(t * 2.3 + semilla);
  /* parpadeo: instantes fijos pseudoaleatorios; dura 0,13 s */
  let parpadea = false;
  for (let k = 0, s = 0.9 + semilla * 0.37; s < t + 1; k++) {
    if (t >= s && t < s + 0.13) parpadea = true;
    s += 2.5 + 1.5 * ((Math.sin((k + semilla) * 91.7) + 1) / 2);
  }
  return { respira, parpadea };
}
