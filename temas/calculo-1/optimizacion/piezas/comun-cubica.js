/* La cúbica de trabajo del tema: f(x) = x³ − 3x. Críticos en ±1, inflexión en 0. */
export const f = (x) => x ** 3 - 3 * x;
export const df = (x) => 3 * x * x - 3;
export const ddf = (x) => 6 * x;
