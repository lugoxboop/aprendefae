/*
 * c1-des-h03 · LA LIBRETA DEL ESCRUTINIO (Gen) — D3 multiplicar o dividir por un negativo. Medio, 25 FP.
 *
 * Ingenio: el pasante del escrutinio (el conejo) despejó en su libreta las desigualdades
 * de seis mesas. El analista toca la PRIMERA línea mala (o «No hay error») y escribe el
 * conjunto bueno. Al final, dos rectas: la franja de la libreta (violeta) contra la buena
 * (cian): el error se ve como un pedazo de recta al revés.
 * Errores del plan: E-D1 (−2x < 6 → x < −3) en m1; dividir entre negativo sin voltear (m2),
 * multiplicar por −4 sin voltear (m4), voltear al SUMAR (m6, el error contrario), voltear
 * bien pero perder el signo del número (m5). m3 está bien a propósito.
 * Señal del plan para E-D1: probar x = 0 en la original; va en la retro de m1.
 * Orden: m1 primero (el error del plan), m2–m4 y m6 al azar, m5 al final (la más larga).
 * Respaldo: ejemplos erróneos con autoexplicación (Große y Renkl, 2007; Adams et al., 2014).
 * Lo común: <LibretaConjunto> de Precálculo T8 (sin cuento; todo entra por props).
 */
import { LibretaConjunto, PAPEL } from "./comun-hacer.jsx";

export const PAGINAS = [
  { id: "m1", objeto: "urna-vidrio", titulo: "Mesa 12", tex: "-2x < 6", lineas: ["x < -3"], mala: 0, libreta: "(-∞,-3)", pedida: "(-3,∞)", min: -8, max: 4, rot: [-8, -6, -4, -3, -2, 0, 2, 4],
    porLinea: ["Ahí: dividió entre −2 sin voltear. Con x = 0: 0 < 6 sí cumple."],
    bien: "x > −3: al dividir entre −2 el signo se voltea.", tipicos: [{ resp: "(-∞,-3)", retro: "Ese es el de la libreta: x = 0 cumple y ahí no está." }, { resp: "(-∞,3)", retro: "6 entre −2 da −3, y el signo se voltea." }] },
  { id: "m2", objeto: "pliego-acta", titulo: "Mesa 7", tex: "5 - x \\ge 2", lineas: ["-x \\ge -3", "x \\ge 3"], mala: 1, libreta: "[3,∞)", pedida: "(-∞,3]", min: -2, max: 8, rot: [-2, 0, 2, 3, 4, 6, 8],
    porLinea: ["Esa está bien: restó 5 a los dos lados.", "Ahí: multiplicó por −1 sin voltear. Es x ≤ 3."],
    bien: "x ≤ 3: por −1 el ≥ pasa a ≤.", tipicos: [{ resp: "[3,∞)", retro: "Ese es el de la libreta: con x = 10, 5 − 10 no llega a 2." }] },
  { id: "m3", objeto: "portapapeles", titulo: "Mesa 3", tex: "-3(x - 1) \\le 9", lineas: ["-3x + 3 \\le 9", "-3x \\le 6", "x \\ge -2"], mala: null, libreta: "[-2,∞)", pedida: "[-2,∞)", min: -6, max: 4, rot: [-6, -4, -2, 0, 2, 4],
    porLinea: ["Esa está bien: repartió el −3.", "Esa está bien: restó 3 a los dos lados.", "Esa está bien: dividió entre −3 y volteó."],
    bien: "Correcto: no hay error. Dividió entre −3 y volteó." },
  { id: "m4", objeto: "bitacora", titulo: "Mesa 9", tex: "\\dfrac{x}{-4} > 1", lineas: ["x > -4"], mala: 0, libreta: "(-4,∞)", pedida: "(-∞,-4)", min: -8, max: 2, rot: [-8, -6, -4, -2, 0, 2],
    porLinea: ["Ahí: multiplicó por −4 sin voltear. Es x < −4."],
    bien: "x < −4: multiplicar por −4 también voltea.", tipicos: [{ resp: "(-4,∞)", retro: "Ese es el de la libreta: x = 0 da 0 > 1, falso." }] },
  { id: "m6", objeto: "urna-vidrio", titulo: "Mesa 4", tex: "x + 5 < -1", lineas: ["x > -6"], mala: 0, libreta: "(-6,∞)", pedida: "(-∞,-6)", min: -10, max: 2, rot: [-10, -8, -6, -4, -2, 0, 2],
    porLinea: ["Ahí: restar 5 no voltea, aunque el −1 sea negativo."],
    bien: "x < −6: sumar o restar nunca voltea.", tipicos: [{ resp: "(-6,∞)", retro: "Ese es el de la libreta: restar 5 conserva el <." }] },
  { id: "m5", objeto: "portapapeles", titulo: "Mesa 15", tex: "2x - 7 > 5x + 2", lineas: ["-3x - 7 > 2", "-3x > 9", "x < 3"], mala: 2, libreta: "(-∞,3)", pedida: "(-∞,-3)", min: -6, max: 6, rot: [-6, -4, -3, -2, 0, 2, 3, 4, 6],
    porLinea: ["Esa está bien: restó 5x a los dos lados.", "Esa está bien: sumó 7 a los dos lados.", "Ahí: volteó bien, pero 9 entre −3 es −3."],
    bien: "x < −3: se voltea y el número cambia de signo.", tipicos: [{ resp: "(-∞,3)", retro: "Ese es el de la libreta: 9 ÷ (−3) = −3." }, { resp: "(-3,∞)", retro: "Al dividir entre −3 el > pasa a <." }] },
];

export default function H03Libreta({ pieza, terminar, onFallo }) {
  return (
    <LibretaConjunto id={pieza?.id ?? "c1-des-h03-libreta"} paginas={PAGINAS} terminar={terminar} onFallo={onFallo}
      papel={PAPEL}
      pistaNoError="Sí hay un error. ¿Se volteó donde no tocaba, o faltó voltear?"
      portada={{ objetos: ["bitacora", "urna-vidrio"], contexto: "El pasante del escrutinio despejó en su libreta las cuentas de seis mesas (cifras de ejemplo). Con los negativos a veces se enreda.", reto: "Toca la primera línea con error y corrígela." }} />
  );
}
