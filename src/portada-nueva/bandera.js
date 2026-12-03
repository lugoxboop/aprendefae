/*
 * ⚑ LA PORTADA NUEVA ES UNA PRUEBA (Mateo, 3-dic-2026).
 *
 * El rediseño de la portada (borrador de Design: la mascota dice el siguiente
 * paso, el camino de la materia y el dato) se prueba SIN cambiarle la portada
 * a ningún estudiante. Solo la ve quien entra con `?portada=nueva` en la
 * dirección; eso queda guardado en ese navegador. `?portada=actual` (o el
 * botón «Volver a la portada actual» de la propia prueba) la apaga.
 *
 * Para quedarse con ella para todos: POR_DEFECTO = "nueva". Para quitarla del
 * todo: borrar src/portada-nueva/ y las tres líneas que la llaman en
 * HomeScreen.jsx. El punto de retorno en git es la etiqueta
 * `antes-rediseno-portada`.
 */
export const POR_DEFECTO = "actual";
export const CLAVE = "aprendefae-portada";

export function leerPortada() {
  if (typeof window === "undefined") return POR_DEFECTO;
  try {
    const pedido = new URLSearchParams(window.location.search).get("portada");
    if (pedido === "nueva" || pedido === "actual") {
      window.localStorage.setItem(CLAVE, pedido);
      return pedido;
    }
    const guardada = window.localStorage.getItem(CLAVE);
    if (guardada === "nueva" || guardada === "actual") return guardada;
  } catch {
    /* Sin almacenamiento (modo privado): manda la dirección o el valor por defecto. */
  }
  return POR_DEFECTO;
}

export function elegirPortada(valor) {
  try { window.localStorage.setItem(CLAVE, valor); } catch { /* */ }
  /* Se limpia ?portada= de la dirección para que recargar no la vuelva a imponer. */
  const u = new URL(window.location.href);
  u.searchParams.delete("portada");
  window.location.replace(u.toString());
}
