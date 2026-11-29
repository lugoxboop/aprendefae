/*
 * ═══════════════════════════════════════════════════════════════════════════
 * MACRO 2026 · QUÉ MICROVIDEO REPASA CADA RETO (Hacer → video de Jane)
 *
 * Pedido de Mateo (29-nov-2026): botón «Repasar» en cada Hacer que lleve
 * directo al microvideo que explica su tema. Hoy hay video en T1 (demanda
 * agregada) y T2 (política económica); T3 a T5 aún no tienen, y sus retos no
 * muestran el botón. Elegido por Gen leyendo cada transcripción contra lo que
 * ejercita el reto. `null` = ningún video explica ese tema (el Aprender de esos
 * subtemas es interactivo, no microvideo).
 * ═══════════════════════════════════════════════════════════════════════════
 */
import { MICROVIDEOS } from "./microvideos.js";

export const REPASO_MACRO = Object.freeze({
  "da26-h1-llena-carrito": "da26-a1-carrito", // C, I, G y XN en el carrito
  "da26-h4-empresario": "da26-a1-carrito", // cada titular mueve un componente de la DA
  "da26-h3-gira-o-sube": "da26-a5-bisagra-ascensor", // ascensor (desplaza) o bisagra (gira)
  "da26-h2-arma-formula": "da26-a2-vaso-renta", // renta disponible y propensión a consumir
  "da26-h5-libreta": "da26-a6-eco-multiplicador",
  "da26-h6-meta": "da26-a6-eco-multiplicador",
  "pe26-h5-dos-fiebres": "pe26-a2-fiebre", // recesión vs. inflación
  "pe26-h3-cables": null, // ramas de la política: Aprender interactivo (A4)
  "pe26-h1-seis-cajones": null, // ámbitos: Aprender interactivo (A5)
  "pe26-h2-grupo-logico": null,
  "pe26-h4-expediente": null,
});

export function videoDeRepasoMacro(hacerId) {
  const aid = REPASO_MACRO[hacerId];
  const v = aid ? MICROVIDEOS[aid] : null;
  return v ? { aprenderId: aid, ...v } : null;
}
