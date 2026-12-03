/* Azar determinista: el mismo video renderizado dos veces sale igual (Remotion pinta
 * cuadros en paralelo y en desorden, así que nada puede depender de Math.random). */
export function azar(semilla) {
  let s = (Math.abs(Math.floor(semilla * 9973)) % 2147483646) + 1;
  return () => { s = (s * 16807) % 2147483647; return (s - 1) / 2147483646; };
}
/* ruido suave 1D (valor interpolado) en [-1, 1] */
export function ruido(t, semilla = 0) {
  const i = Math.floor(t), f = t - i;
  const h = (n) => { const x = Math.sin((n + semilla * 57.13) * 127.1) * 43758.5453; return (x - Math.floor(x)) * 2 - 1; };
  const u = f * f * (3 - 2 * f);
  return h(i) * (1 - u) + h(i + 1) * u;
}
