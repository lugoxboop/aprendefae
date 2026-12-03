import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { FICHA_RESERVA } from "../theme.js";
import { SUBJECTS } from "../data/subjects.js";

/*
 * ═══════════════════════════════════════════════════════════════════════════
 * LA BANDA DE LA FICHA DE FP (Xeno, 24 oct., #349).
 *
 *   ·  (hasta el 3-dic) la ficha se quedaba fija; ahora se aparta al bajar (ver abajo)
 *   ·  en Contabilidad todo destino de un desplazamiento automático lleva
 *      scroll-margin-top de 84 px, por CSS, con el mismo número que theme.js
 *   ·  todas las vistas de Contabilidad llevan esa reserva, y Macro no
 * ═══════════════════════════════════════════════════════════════════════════
 */

const leer = (ruta) => readFileSync(new URL(ruta, import.meta.url), "utf8");

/*
 * 3-dic-2026, orden de Mateo: la ficha tapaba títulos al bajar (Salas, Amigos,
 * portada) y «Entrar» la primera tarjeta. Desde entonces SÍ se aparta al
 * bajar, pero con las tres garantías por las que se deshizo en octubre: vuelve
 * al subir, vuelve sola al ganar FP, y con el menú abierto nunca se aparta.
 */
test("★★★ la ficha se aparta al bajar, pero vuelve al subir, al ganar FP y nunca con el menú abierto", () => {
  const fuente = leer("../components/auth/AccountControl.jsx");
  assert.match(fuente, /addEventListener\("scroll", alDesplazar, \{ passive: true \}\)/, "oyente pasivo");
  assert.match(fuente, /if \(d < 0 \|\| Date\.now\(\) < fijadaHasta\) setPos\("cinta"\)/, "al subir o al ganar FP vuelve");
  assert.match(fuente, /escucharFP\(\(\) => \{\s*fijadaHasta/, "ganar FP la trae de vuelta");
  assert.match(fuente, /pos === "apartada" && !abierta/, "con el menú abierto no se aparta");
  assert.match(fuente, /\.fae-cuenta-flotante\.fae-cuenta-oculta:not\(:focus-within\)/, "con el foco dentro no se aparta");
  assert.doesNotMatch(fuente, /UMBRAL_FICHA/);
});

test("★★★ la regla de global.css usa el mismo número que FICHA_RESERVA (84)", () => {
  assert.equal(FICHA_RESERVA, 84);
  const css = leer("../styles/global.css");
  const regla = css.match(/\.fae-reserva-ficha \*\s*\{([^}]*)\}/);
  assert.ok(regla, "falta la regla .fae-reserva-ficha * en global.css");
  assert.match(regla[1], new RegExp(`scroll-margin-top:\\s*${FICHA_RESERVA}px`));
});

test("★★★ Contabilidad salió (28-nov-2026, 0284): ninguna vista lleva ya la reserva", () => {
  /*
   * La reserva era solo de las vistas de Contabilidad. Con la materia fuera,
   * App.jsx ya no tiene lista ni pone la clase: si volviera a aparecer sin
   * una materia que la pida, desplazaría 84 px de más en Macro o en GP.
   * La regla de global.css se queda para la próxima materia que la necesite.
   */
  const app = leer("../App.jsx");
  assert.doesNotMatch(app, /VISTAS_CONTABILIDAD/);
  assert.doesNotMatch(app, /fae-reserva-ficha/);
  assert.ok(!("contabilidad" in SUBJECTS), "Contabilidad ya no está en el registro");
});

test("★★★ la reserva sigue valiendo con caja: el selector es de descendientes", () => {
  /*
   * El envoltorio dejó de ser `display: contents` el 28-oct. La regla es
   * `.fae-reserva-ficha *`, que apunta a los descendientes y funciona igual
   * con caja que sin ella; si algún día se cambiara a `> *` o a `:scope`,
   * esto lo cazaría.
   */
  const css = leer("../styles/global.css");
  assert.match(css, /\.fae-reserva-ficha \*\s*\{/, "el selector tiene que llegar a todos los descendientes");
});
