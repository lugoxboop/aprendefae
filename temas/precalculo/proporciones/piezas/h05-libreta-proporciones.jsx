/*
 * pc-pr-h05 · LA LIBRETA DE LAS PROPORCIONES (Gen) — P2–P6, encuentra el error. Medio.
 *
 * Ingenio: el conejo pasante resolvió en su libreta los problemas de la delegación. El
 * coordinador toca la PRIMERA línea mala (o «No hay error») y escribe el número bueno.
 * Después el gato lo comprueba con la cuenta que se conserva (la razón en la directa, el
 * producto en la inversa), y la libreta queda corregida en rojo junto a la línea mala.
 * Errores del plan: E-P2 (aditivo, p1), E-P4 (inversa como directa, p2), E-P5 (datos
 * cruzados mal, p3), p4 está bien a propósito, p5 dice «inversa» pero calcula directa
 * (E-P4 escondido, la más difícil). p1 primero, p2–p4 al azar, p5 al final.
 * Respaldo: ejemplos erróneos (Große y Renkl, 2007; Adams et al., 2014).
 */
import { LibretaError } from "./comun/libreta.jsx";

export const PAGINAS = [
  { id: "p1", titulo: "Mesas del salón", enunciado: "2 mesas alcanzan para 6 delegados. ¿Cuántos caben en 5 mesas?",
    lineas: ["De 2 a 5 mesas se suman 3.", "Delegados: 6 + 3 = 9."], mala: 0, pedida: 15,
    porLinea: ["Ahí: la razón se conserva multiplicando (× 2,5), no sumando.", "Esa suma está bien hecha; el error venía de antes."],
    bien: "15: de 2 a 5 mesas es × 2,5, y 6 × 2,5 = 15.", prueba: "\\tfrac{6}{2} = \\tfrac{15}{5} = 3",
    tipicos: [{ resp: "9", retro: "Ese es el de la libreta: la razón no se conserva sumando." }, { resp: "8", retro: "Sumaste otra vez; se multiplica por 2,5." }] },
  { id: "p2", titulo: "La comida de la alacena", enunciado: "Para 8 delegados la comida alcanza 15 días. ¿Cuántos días alcanza para 12?",
    lineas: ["Más delegados, más días: es directa.", "x = 15 · 12 ÷ 8", "x = 22,5 días"], mala: 0, pedida: 10,
    porLinea: ["Ahí: más delegados comen la comida MÁS rápido. Es inversa.", "Esa cuenta sigue a la línea anterior; el error venía de antes.", "Esa cuenta está bien hecha; el error venía de antes."],
    bien: "10 días: 8 · 15 = 120 raciones, y 120 ÷ 12 = 10.", prueba: "8 \\cdot 15 = 12 \\cdot 10 = 120",
    tipicos: [{ resp: "22,5", retro: "Ese es el de la libreta: es inversa, el producto se conserva." }, { resp: "45/2", retro: "Ese es el de la libreta: es inversa, el producto se conserva." }] },
  { id: "p3", titulo: "El peso del equipaje", enunciado: "4 maletas pesan 60 kg. ¿Cuánto pesan 10 maletas iguales?",
    lineas: ["Más maletas, más peso: es directa.", "x = 4 · 10 ÷ 60", "x ≈ 0,67 kg"], mala: 1, pedida: 150,
    porLinea: ["Esa está bien: más maletas, más peso.", "Ahí: cruzó mal los datos. Es 60 · 10 ÷ 4: kg arriba.", "Esa cuenta sigue a la anterior; el error venía de antes."],
    bien: "150 kg: cada maleta pesa 15 kg, y 15 × 10 = 150.", prueba: "\\tfrac{60}{4} = \\tfrac{150}{10} = 15",
    tipicos: [{ resp: "2/3", retro: "Ese es el de la libreta: los kg van arriba, 60 · 10 ÷ 4." }, { resp: "66", retro: "Sumaste 6; se multiplica por 2,5." }] },
  { id: "p4", titulo: "Noches de hotel", enunciado: "3 noches de hotel cuestan 450 mil pesos. ¿Cuánto cuestan 5 noches?",
    lineas: ["Más noches, más dinero: es directa.", "x = 450 · 5 ÷ 3", "x = 750 mil pesos"], mala: null,
    porLinea: ["Esa está bien: más noches, más dinero.", "Esa está bien: 450 arriba con el 5.", "Esa está bien: 2250 ÷ 3 = 750."],
    prueba: "\\tfrac{450}{3} = \\tfrac{750}{5} = 150" },
  { id: "p5", titulo: "La tarima de la cumbre", enunciado: "6 técnicos arman la tarima en 4 horas. ¿Cuánto tardan 8 técnicos?",
    lineas: ["Más técnicos, menos horas: es inversa.", "x = 4 · 8 ÷ 6", "x ≈ 5,3 horas"], mala: 1, pedida: 3,
    porLinea: ["Esa está bien: es inversa.", "Ahí: dijo inversa pero calculó como directa. Es 6 · 4 ÷ 8.", "Esa cuenta sigue a la anterior; el error venía de antes."],
    bien: "3 horas: 6 · 4 = 24 horas de trabajo, y 24 ÷ 8 = 3.", prueba: "6 \\cdot 4 = 8 \\cdot 3 = 24",
    tipicos: [{ resp: "16/3", retro: "Ese es el de la libreta: en la inversa el producto se conserva." }, { resp: "5,3", retro: "Ese es el de la libreta: en la inversa el producto se conserva." }, { resp: "2", retro: "Restaste 2 horas; se conserva el producto: 24 ÷ 8." }] },
];
export default function H05LibretaProporciones({ pieza, terminar, onFallo }) {
  return (
    <LibretaError id={pieza?.id ?? "pc-pr-h05-libreta-proporciones"} paginas={PAGINAS} terminar={terminar} onFallo={onFallo}
      papel="coordinador de logística de la delegación"
      portada={{ objetos: ["libreta-anillada", "maleta"], reto: "Toca la primera línea con error y corrígela.",
        contexto: "El pasante resolvió en su libreta problemas de la delegación. A veces suma donde se multiplica o trata una inversa como directa." }}
      pistaNoError="Sí hay un error. Revisa si es directa o inversa." />
  );
}
