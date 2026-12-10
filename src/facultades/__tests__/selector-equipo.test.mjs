import { test } from "node:test";
import assert from "node:assert/strict";
import { facultadPrevia, fijarFacultadPrevia } from "../estructura.js";

/* Una pestaña de mentira: sessionStorage, location e history mínimos. */
function pestana(href) {
  const guardado = new Map();
  const win = {
    sessionStorage: { getItem: (k) => guardado.get(k) ?? null, setItem: (k, v) => guardado.set(k, String(v)) },
    location: new URL(href),
    history: { state: null, replaceState(_s, _t, u) { win.location = new URL(String(u)); } },
  };
  Object.defineProperty(win, "location", { value: win.location, writable: true });
  return win;
}

test("★ el botón manda sobre «facultad=» de la dirección (Mateo, 10-dic)", () => {
  const antes = globalThis.window;
  globalThis.window = pestana("https://planck.test/?equipo=1&facultad=gri#/inicio");
  try {
    assert.equal(facultadPrevia({ ubicacion: window.location }), "gri");
    fijarFacultadPrevia("fae");
    assert.equal(window.location.search, "?equipo=1", "la dirección ya no fija la facultad");
    assert.equal(window.location.hash, "#/inicio", "no se pierde la pantalla");
    assert.equal(facultadPrevia({ ubicacion: window.location }), "fae");
    fijarFacultadPrevia("gri");
    assert.equal(facultadPrevia({ ubicacion: window.location }), "gri");
    fijarFacultadPrevia("inventada");
    assert.equal(facultadPrevia({ ubicacion: window.location }), "gri", "una facultad que no existe no cambia nada");
  } finally { globalThis.window = antes; }
});

test("sin modo equipo el botón no abre ninguna facultad de prueba", () => {
  const antes = globalThis.window;
  globalThis.window = pestana("https://planck.test/");
  try {
    fijarFacultadPrevia("gri");
    assert.equal(facultadPrevia({ ubicacion: window.location }), null);
  } finally { globalThis.window = antes; }
});
