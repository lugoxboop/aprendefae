/*
 * pc-pr-h08 · LA LIBRETA DE LOS PORCENTAJES (Gen) — P9 multiplicador y P11 porcentaje al
 * revés; encuentra el error. Medio.
 *
 * Ingenio: el pasante llevó los precios del viaje (pasaje, maleta, hotel, taxi, almuerzo)
 * en su libreta. El coordinador toca la PRIMERA línea mala (o «No hay error») y escribe el
 * precio bueno; el gato comprueba con la cadena de MULTIPLICADORES (× 1,2 · × 0,8), que
 * es la idea del plan P9. Errores del plan: E-P6 (+20 % y −20 % «se cancelan», s1), E-P7
 * (10 % + 10 % = 20 %, s2), E-P9 (quitar el IVA restando el 19 % del total, s3); s4 está
 * bien a propósito; s5 deshace × 1,1 con × 0,9 (E-P9 escondido, la más difícil).
 * Respaldo: ejemplos erróneos (Große y Renkl, 2007); el multiplicador como objeto (plan P9).
 */
import { LibretaError } from "./comun/libreta.jsx";

export const PAGINAS = [
  { id: "s1", titulo: "El pasaje", objeto: "sobre-boleto", enunciado: "El pasaje costaba 500 dólares. Subió 20 % y luego bajó 20 %. ¿Cuánto cuesta ahora?",
    lineas: ["Sube 20 % y baja 20 %: se cancelan.", "Precio final: 500 dólares."], mala: 0, pedida: 480,
    porLinea: ["Ahí: el 20 % que baja se calcula sobre 600, no sobre 500.", "Esa sigue a la anterior; el error venía de antes."],
    bien: "480 dólares: 500 × 1,2 = 600 y 600 × 0,8 = 480.", prueba: "500 \\cdot 1{,}2 \\cdot 0{,}8 = 480",
    tipicos: [{ resp: "500", retro: "Ese es el de la libreta: × 1,2 y × 0,8 dan × 0,96." }, { resp: "520", retro: "Bajar 20 % de 600 es quitar 120, no 80." }] },
  { id: "s2", titulo: "La maleta en oferta", objeto: "maleta", enunciado: "Una maleta vale 200 mil pesos. Le hacen un descuento de 10 % y luego otro de 10 %. ¿Precio final?",
    lineas: ["Dos descuentos de 10 % son 20 %.", "200 · 0,8 = 160 mil pesos."], mala: 0, pedida: 162,
    porLinea: ["Ahí: el segundo 10 % se calcula sobre 180, no sobre 200.", "Esa sigue a la anterior; el error venía de antes."],
    bien: "162 mil: 200 × 0,9 = 180 y 180 × 0,9 = 162.", prueba: "200 \\cdot 0{,}9 \\cdot 0{,}9 = 162",
    tipicos: [{ resp: "160", retro: "Ese es el de la libreta: × 0,9 · × 0,9 es × 0,81." }, { resp: "180", retro: "Faltó el segundo descuento: 180 × 0,9." }] },
  { id: "s3", titulo: "La factura del hotel", objeto: "factura", enunciado: "La factura del hotel, con IVA de 19 %, fue de 595 mil pesos. ¿Cuánto valía sin IVA?",
    lineas: ["El IVA es 19 % de 595 = 113,05.", "Sin IVA: 595 − 113,05 = 481,95."], mala: 0, pedida: 500,
    porLinea: ["Ahí: el 19 % se calculó sobre el precio SIN IVA, no sobre 595.", "Esa resta está bien hecha; el error venía de antes."],
    bien: "500 mil: 595 ÷ 1,19 = 500 (y 500 × 1,19 = 595).", prueba: "500 \\cdot 1{,}19 = 595",
    tipicos: [{ resp: "481,95", retro: "Ese es el de la libreta: el total es la base × 1,19." }, { resp: "476", retro: "× 0,81 no deshace × 1,19: se divide entre 1,19." }] },
  { id: "s4", titulo: "El taxi", objeto: "senal-vial", enunciado: "El taxi al aeropuerto costaba 30 mil pesos y subió 10 %. ¿Cuánto cuesta ahora?",
    lineas: ["Subir 10 % es multiplicar por 1,1.", "30 · 1,1 = 33 mil pesos."], mala: null,
    porLinea: ["Esa está bien: subir 10 % es × 1,1.", "Esa está bien: 30 × 1,1 = 33."],
    prueba: "30 \\cdot 1{,}1 = 33" },
  { id: "s5", titulo: "El almuerzo con propina", objeto: "comandera", enunciado: "Un almuerzo con propina de 10 % costó 44 dólares. ¿Cuánto costó sin propina?",
    lineas: ["Con propina: precio × 1,1 = 44.", "Sin propina: 44 · 0,9 = 39,6 dólares."], mala: 1, pedida: 40,
    porLinea: ["Esa está bien: la propina multiplica por 1,1.", "Ahí: × 1,1 se deshace dividiendo entre 1,1, no × 0,9."],
    bien: "40 dólares: 44 ÷ 1,1 = 40 (y 40 × 1,1 = 44).", prueba: "40 \\cdot 1{,}1 = 44",
    tipicos: [{ resp: "39,6", retro: "Ese es el de la libreta: × 0,9 no deshace × 1,1." }, { resp: "48,4", retro: "Eso es subir otra vez; se divide entre 1,1." }] },
];

export default function H08LibretaPorcentajes({ pieza, terminar, onFallo }) {
  return (
    <LibretaError id={pieza?.id ?? "pc-pr-h08-libreta-porcentajes"} paginas={PAGINAS} terminar={terminar} onFallo={onFallo}
      papel="coordinador de logística de la delegación"
      portada={{ objetos: ["sobre-boleto", "calculadora"], reto: "Toca la primera línea con error y corrígela.",
        contexto: "El pasante llevó los precios del viaje en su libreta. A veces suma porcentajes que se multiplican o quita el IVA sobre el total." }}
      pistaNoError="Sí hay un error. ¿Sobre qué base se calculó cada porcentaje?" />
  );
}
