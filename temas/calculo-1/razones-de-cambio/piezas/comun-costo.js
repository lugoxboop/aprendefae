/* El costo de ejemplo de todo el tema (cifras inventadas y dichas como tales):
 * C(q) = 100 + 12q + 0,5q², en millones de pesos, con q miles de beneficiarios de un subsidio. */
export const C = (q) => 100 + 12 * q + 0.5 * q * q;
export const dC = (q) => 12 + q;
export const prom = (q) => C(q) / q;
