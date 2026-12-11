/*
 * pc-de-h05 · LA LIBRETA DE LAS DESIGUALDADES (Gen) — D4 a D6. Medio, 25 FP.
 *
 * Ingenio: el conejo pasante despejó las desigualdades del presupuesto en su libreta.
 * El coordinador toca la PRIMERA línea mala (o «No hay error») y escribe el conjunto
 * bueno. Al final, dos rectas: la franja de la libreta (violeta) contra la buena (cian):
 * el error se ve como un pedazo de recta equivocado.
 * Errores del plan: E-D5 (no voltear, p1), E-D6 (voltear al sumar, p2), E-D7 (restar solo
 * en el centro de la doble, p3), voltear solo un lado de la doble (p5). p4 está bien a
 * propósito. p1 primero, p2–p4 al azar, p5 al final (la más difícil).
 * Respaldo: ejemplos erróneos (Große y Renkl, 2007; Adams et al., 2014).
 */
import { LibretaConjunto } from "./comun/intervalos.jsx";

export const PAGINAS = [
  { id: "p1", titulo: "Viáticos", tex: "-3x + 2 < 11", lineas: ["-3x < 9", "x < -3"], mala: 1, libreta: "(-∞,-3)", pedida: "(-3,∞)", min: -8, max: 4, rot: [-8, -6, -4, -3, -2, 0, 2, 4],
    porLinea: ["Esa está bien: restó 2 a los dos lados.", "Ahí: dividió entre −3 y no volteó. Es x > −3."],
    bien: "x > −3: por −3 se voltea.", tipicos: [{ resp: "(-∞,-3)", retro: "Ese es el de la libreta: falta voltear al dividir entre −3." }] },
  { id: "p2", titulo: "Sillas extra", tex: "x - 4 > -1", lineas: ["x < -1 + 4", "x < 3"], mala: 0, libreta: "(-∞,3)", pedida: "(3,∞)", min: -2, max: 8, rot: [-2, 0, 2, 3, 4, 6, 8],
    porLinea: ["Ahí: sumar 4 no voltea el signo, aunque haya un −1.", "Esa sale bien de la anterior: el error venía de antes."],
    bien: "x > 3: sumar 4 conserva el sentido.", tipicos: [{ resp: "(-∞,3)", retro: "Ese es el de la libreta: sumar nunca voltea." }] },
  { id: "p3", titulo: "Mesas por salón", tex: "-1 < 2x + 3 \\le 5", lineas: ["-1 < 2x \\le 5", "-\\tfrac{1}{2} < x \\le \\tfrac{5}{2}"], mala: 0, libreta: "(-1/2,5/2]", pedida: "(-2,1]", min: -4, max: 4, rot: [-4, -3, -2, -1, 0, 1, 2, 3, 4],
    porLinea: ["Ahí: restó 3 solo en el centro. Se resta en las tres partes.", "Esa sale bien de la anterior: el error venía de antes."],
    bien: "−4 < 2x ≤ 2, entre 2: −2 < x ≤ 1.", tipicos: [{ resp: "(-1/2,5/2]", retro: "Ese es el de la libreta: el 3 se resta en las tres partes." }, { resp: "(-4,2]", retro: "Falta dividir las tres partes entre 2." }] },
  { id: "p4", titulo: "Dos proveedores", tex: "2x - 5 \\ge 3x - 1", lineas: ["-x - 5 \\ge -1", "-x \\ge 4", "x \\le -4"], mala: null, libreta: "(-∞,-4]", pedida: "(-∞,-4]", min: -8, max: 2, rot: [-8, -6, -4, -2, 0, 2],
    porLinea: ["Esa está bien: restó 3x a los dos lados.", "Esa está bien: sumó 5 a los dos lados.", "Esa está bien: por −1 volteó el signo."],
    bien: "Correcto: no hay error. Por −1 sí se voltea." },
  { id: "p5", titulo: "Temperatura de la bodega", tex: "-4 \\le 2 - 3x < 5", lineas: ["-6 \\le -3x < 3", "2 \\le x < -1"], mala: 1, libreta: null, libretaTexto: "2 ≤ x < −1 (ningún número es ≥ 2 y < −1)", pedida: "(-1,2]", min: -4, max: 4, rot: [-4, -3, -2, -1, 0, 1, 2, 3, 4],
    porLinea: ["Esa está bien: restó 2 en las tres partes.", "Ahí: dividió entre −3 sin voltear. Se voltean los dos signos."],
    bien: "2 ≥ x > −1, de menor a mayor: −1 < x ≤ 2.", tipicos: [{ resp: "[2,-1)", retro: "El menor va primero: −1 < x ≤ 2." }, { resp: "[-1,2)", retro: "Al voltear, ≤ pasa al lado del 2: (−1, 2]." }] },
];

export default function H05LibretaLineales({ pieza, terminar, onFallo }) {
  return (
    <LibretaConjunto id={pieza?.id ?? "pc-de-h05-libreta-lineales"} paginas={PAGINAS} terminar={terminar} onFallo={onFallo}
      papel="coordinador de logística de la delegación"
      pistaNoError="Sí hay un error. ¿Se volteó donde no tocaba, o se olvidó voltear?"
      portada={{ objetos: ["libreta-anillada", "escritorio-madera"], contexto: "El pasante despejó en su libreta las desigualdades del presupuesto. A veces voltea el signo donde no toca, u opera en una sola parte.", reto: "Toca la primera línea con error y corrígela." }} />
  );
}
