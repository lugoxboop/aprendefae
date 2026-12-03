/*
 * AUTORIZACIÓN DE DATOS PERSONALES (Ley 1581 de 2012) — pedido de Mateo, 3-dic-2026.
 *
 * Hasta hoy el diálogo decía «Al entrar aceptas…»: aceptación pasiva, sin
 * constancia. Ahora la aceptación es expresa (una casilla sin marcar) y queda
 * registrada en el servidor con la versión y la hora (migración 0179).
 *
 * Cómo viaja la casilla hasta el servidor: antes de entrar todavía no hay
 * cuenta a la que atarla, así que la marca se deja en sessionStorage con la
 * versión aceptada. Al volver de Google (por ventana o por redirección, que
 * vuelve a esta misma pestaña), el AuthProvider la encuentra y la registra
 * como origen «ingreso». Quien ya tenía cuenta, o entró sin pasar por la
 * casilla, ve una vez el paso «Política de privacidad» y la registra como
 * «actualizacion».
 *
 * VERSION_POLITICA es la fecha de la política vigente. Cambiarla vuelve a
 * pedir la aceptación a todos una vez: hacerlo solo con cambios de fondo.
 */
export const VERSION_POLITICA = "2026-12-03";

const CLAVE = "fae-autorizacion-previa";

const almacenPorDefecto = () => {
  try { return globalThis.sessionStorage ?? null; } catch { return null; }
};

export function marcarAceptacionPrevia(acepta, almacen = almacenPorDefecto()) {
  try {
    if (!almacen) return;
    if (acepta) almacen.setItem(CLAVE, VERSION_POLITICA);
    else almacen.removeItem(CLAVE);
  } catch { /* sin almacenamiento: se pedirá en el paso de después */ }
}

export function hayAceptacionPrevia(almacen = almacenPorDefecto()) {
  try { return almacen?.getItem(CLAVE) === VERSION_POLITICA; } catch { return false; }
}

/*
 * ¿Hay que enseñar el paso? Solo con un «no» seguro del servidor. Si la
 * consulta falló (red, o la migración aún no aplicada) el estado es null y
 * NO se bloquea a nadie: un estudiante sin poder entrar a estudiar es peor
 * que una constancia que se pedirá en la próxima visita.
 */
export function necesitaAutorizacion({ session, cargando, leyendoPerfil, autorizacion }) {
  return Boolean(session) && !cargando && !leyendoPerfil && autorizacion === false;
}
