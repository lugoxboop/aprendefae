/*
 * pc-fl-h12 · LA LIBRETA DE LOS SISTEMAS (Gen) — encuentra el error, L12 a L14. Difícil, 50 FP.
 *
 * Ingenio: el pasante resolvió en su libreta los sistemas de la logística. El coordinador
 * toca la PRIMERA línea mala (o «No hay error») y escribe el par correcto; el gato lo
 * prueba en las dos ecuaciones. En la última, el pasante cree que 0 = −5 es un error de
 * cuentas: la corrección es cuántas soluciones hay (0).
 * Errores del plan: E-L10 (sustituir en la misma ecuación, p1), E-L11 (multiplicar un solo
 * término, p2), E-L12 (responder solo x, p3), sumar cuando había que restar (p5), leer
 * 0 = −5 como error de cuentas (p6). p4 está bien a propósito.
 * Respaldo: ejemplos erróneos (Große y Renkl, 2007); M2 de la skill.
 */
import { LibretaFL } from "./comun/libreta.jsx";

export const PAGINAS = [
  { id: "p1", titulo: "Sillas y mesas", tarea: "Resolver por sustitución.", enun: "x + y = 3,\\quad 2x - y = 0", lineas: ["y = 3 - x", "x + (3 - x) = 3", "3 = 3", "\\text{infinitas soluciones}"], mala: 1,
    porLinea: ["Esa está bien: despejó y de la primera.", "Ahí: lo sustituyó en la MISMA ecuación. Va en la otra: 2x − (3 − x) = 0.", "Sale de la anterior: el error venía de antes.", "Sale de la anterior: el error venía de antes."],
    pregunta: "¿Qué par (x, y) resuelve el sistema?", par: [1, 2], tiposPar: [{ x: 3, y: 0, retro: "(3, 0) cumple la primera; 2(3) − 0 = 6, no 0." }],
    bien: "2x − (3 − x) = 0 → 3x = 3 → x = 1, y = 2.", prueba: "1 + 2 = 3\\ \\checkmark\\quad 2(1) - 2 = 0\\ \\checkmark" },
  { id: "p2", titulo: "Bonos y pasajes", tarea: "Resolver por eliminación (×3 la primera).", enun: "2x + y = 5,\\quad x - 3y = -1", lineas: ["6x + y = 15", "+\\ (x - 3y = -1)", "7x - 2y = 14"], mala: 0,
    porLinea: ["Ahí: multiplicó por 3 solo el 2x y el 5. Es 6x + 3y = 15.", "Esa está bien: la segunda va tal cual.", "Sale de la primera línea: el error venía de antes."],
    pregunta: "¿Qué par (x, y) resuelve el sistema?", par: [2, 1], tiposPar: [{ x: 2, y: 0, retro: "x = 2 bien: 2(2) + y = 5 da y = 1." }],
    bien: "6x + 3y = 15; sumando, 7x = 14: x = 2, y = 1.", prueba: "2(2) + 1 = 5\\ \\checkmark\\quad 2 - 3(1) = -1\\ \\checkmark" },
  { id: "p3", titulo: "Dos turnos", tarea: "Resolver por eliminación.", enun: "x + y = 7,\\quad x - y = 1", lineas: ["2x = 8", "x = 4", "\\text{Solución: } x = 4"], mala: 2,
    porLinea: ["Esa está bien: sumó y se fue y.", "Esa está bien: 8 / 2 = 4.", "Ahí: falta y. La solución es un par (x, y)."],
    pregunta: "¿Qué par (x, y) resuelve el sistema?", par: [4, 3], tiposPar: [{ x: 4, y: 4, retro: "4 + y = 7 da y = 3." }],
    bien: "x = 4 y 4 + y = 7: y = 3. El par es (4, 3).", prueba: "4 + 3 = 7\\ \\checkmark\\quad 4 - 3 = 1\\ \\checkmark" },
  { id: "p4", titulo: "Tarifa doble", tarea: "Resolver por sustitución.", enun: "y = 2x,\\quad x + y = 6", lineas: ["x + 2x = 6", "3x = 6,\\ x = 2", "y = 2(2) = 4", "(2, 4)"], mala: null,
    porLinea: ["Esa está bien: sustituyó y = 2x en la otra.", "Esa está bien.", "Esa está bien: volvió a calcular y.", "Esa está bien: el par completo."],
    bien: "Correcto: no hay error. Sustituyó en la otra y dio el par.", prueba: "4 = 2(2)\\ \\checkmark\\quad 2 + 4 = 6\\ \\checkmark" },
  { id: "p5", titulo: "Carpetas y lapiceros", tarea: "Resolver por eliminación.", enun: "3x + 2y = 12,\\quad 3x - y = 3", lineas: ["\\text{sumar: } 6x + y = 15", "6x + y - 15 = 0", "\\text{no se elimina nada}"], mala: 0,
    porLinea: ["Ahí: sumó, y 3x + 3x no se cancela. Hay que restar.", "Sale de la anterior: el error venía de antes.", "Sale de la anterior: el error venía de antes."],
    pregunta: "¿Qué par (x, y) resuelve el sistema?", par: [2, 3], tiposPar: [{ x: 3, y: 2, retro: "Al revés: primero x, luego y." }],
    bien: "Restando: 3y = 9, y = 3; 3x − 3 = 3, x = 2.", prueba: "3(2) + 2(3) = 12\\ \\checkmark\\quad 3(2) - 3 = 3\\ \\checkmark" },
  { id: "p6", titulo: "Dos ofertas", tarea: "Resolver por eliminación.", enun: "x + 2y = 4,\\quad 2x + 4y = 13", lineas: ["2x + 4y = 8", "\\text{restar: } 0 = 8 - 13", "0 = -5", "\\text{error de cuentas}"], mala: 3,
    porLinea: ["Esa está bien: multiplicó toda la primera por 2.", "Esa está bien: restó las dos.", "Esa está bien: 8 − 13 = −5.", "Ahí: 0 = −5 no es un error de cuentas: no hay par que cumpla las dos."],
    pregunta: "¿Cuántas soluciones tiene el sistema?", pedida: 0, tipicos: [{ resp: "1", retro: "0 = −5 nunca es cierto: ningún par sirve." }],
    bien: "Ninguna: son paralelas (misma pendiente, −½, distinto corte).", prueba: "y = -\\tfrac{1}{2}x + 2\\quad y = -\\tfrac{1}{2}x + \\tfrac{13}{4}" },
];

export default function H12LibretaSistemas({ pieza, terminar, onFallo }) {
  return (
    <LibretaFL id={pieza?.id ?? "pc-fl-h12-libreta-sistemas"} paginas={PAGINAS} terminar={terminar} onFallo={onFallo}
      pistaNoError="Sí hay un error. ¿Sustituyó en la otra ecuación? ¿Multiplicó todo? ¿Dio el par?"
      portada={{ objetos: ["libreta-anillada", "estacion-tranvia"], contexto: "El pasante resolvió en su libreta los sistemas de la logística: sustitución y eliminación. Algunas páginas tienen un error.", reto: "Toca la primera línea con error y corrígela." }} />
  );
}
