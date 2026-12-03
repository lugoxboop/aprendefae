import { test } from "node:test";
import assert from "node:assert/strict";
import { existsSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { ESPECIES, PALETAS_MASCOTA, tinteDe } from "../mascotas.js";
import { MARIONETAS, ANIMOS, svgMarioneta, tieneMarioneta, tablasPelaje, IRIS_NATURAL } from "../marionetas.js";
import { PIEZAS } from "../marionetas-piezas.js";

/*
 * ═══════════════════════════════════════════════════════════════════════════
 * LAS MARIONETAS no se quedan sin pieza.
 *
 * Cada especie del selector tiene su marioneta; cada pieza que la marioneta
 * nombra existe en el recorte (PIEZAS) y en public/mascotas/ —con sus capas
 * _p y _f si es teñible—. Una pieza que falte sería un hueco en la cara de la
 * mascota de un estudiante, y en el navegador no da error: solo no se ve.
 * ═══════════════════════════════════════════════════════════════════════════
 */

const publico = (esp, archivo) =>
  fileURLToPath(new URL(`../../../public/mascotas/${esp}/${archivo}`, import.meta.url));

function nombradas(M) {
  const C = M.cabeza;
  const listas = [
    [M.cola, M.torso, ...(M.piernas || []), ...(M.brazos || [])],
    [...(C.orejas || []), C.base],
    [...C.tranquila.ojos, ...(C.tranquila.resto || []), ...C.feliz, ...C.triste, ...C.racha],
  ];
  const n = new Set(listas.flat().filter(Boolean).map((p) => p[0]));
  n.add("llama");
  if (C.lagrima) n.add("lagrima");
  return [...n];
}

test("★ las seis especies del selector tienen marioneta", () => {
  for (const { id } of ESPECIES) assert.ok(tieneMarioneta(id), `${id} no tiene marioneta`);
});

test("★ toda pieza nombrada existe en el recorte y en public/mascotas", () => {
  for (const [esp, M] of Object.entries(MARIONETAS)) {
    for (const n of nombradas(M)) {
      const d = PIEZAS[esp].piezas[n];
      assert.ok(d, `${esp}: falta ${n} en PIEZAS`);
      assert.ok(existsSync(publico(esp, `${n}.webp`)), `${esp}: falta ${n}.webp`);
      if (d[2]) {
        assert.ok(existsSync(publico(esp, `${n}_p.webp`)), `${esp}: falta ${n}_p.webp`);
        assert.ok(existsSync(publico(esp, `${n}_f.webp`)), `${esp}: falta ${n}_f.webp`);
      }
    }
  }
});

test("★ natural pinta el arte tal cual; una paleta, por el filtro de pelaje", () => {
  for (const { id } of ESPECIES) {
    const nat = svgMarioneta(id, { uid: "t" }).inner;
    assert.doesNotMatch(nat, /_p\.webp|<filter id="mta-pel/, `${id} natural no debe teñir`);
    for (const p of PALETAS_MASCOTA.filter((x) => x.id !== "natural")) {
      const t = svgMarioneta(id, { tinte: tinteDe(p.id), uid: "t" }).inner;
      assert.match(t, /<filter id="mta-pel-t"/, `${id}/${p.id} sin filtro`);
      assert.match(t, /_p\.webp/, `${id}/${p.id} sin capa de pelaje`);
    }
  }
});

test("★ cada ánimo tiene su cara, y las tablas del filtro son colores válidos", () => {
  assert.deepEqual(ANIMOS, ["tranquila", "feliz", "celebra", "triste", "racha"]);
  for (const { id } of ESPECIES) {
    const inner = svgMarioneta(id, { uid: "t" }).inner;
    for (const c of ["mta-c-tranquila", "mta-c-feliz", "mta-c-triste", "mta-c-racha"]) assert.ok(inner.includes(c), `${id}: falta ${c}`);
    for (const tabla of tablasPelaje(id, tinteDe("chocolate"))) {
      const v = tabla.split(" ").map(Number);
      assert.equal(v.length, 48);
      assert.ok(v.every((x) => x >= 0 && x <= 1), `${id}: tabla fuera de rango`);
    }
  }
});

test("★ busto y cuerpo entero caben en la proporción del recuadro (140 × 150)", () => {
  for (const { id } of ESPECIES) {
    for (const busto of [true, false]) {
      const [, , w, h] = svgMarioneta(id, { busto }).viewBox.split(" ").map(Number);
      assert.ok(Math.abs(w / h - 140 / 150) < 0.01, `${id}: ${busto ? "busto" : "cuerpo"} ${w}×${h}`);
    }
  }
});

/*
 * LOS ACCESORIOS: cada uno que se vende tiene cómo ponerse, sus piezas existen,
 * y puesto encima no rompe el recuadro.
 */
import { ACCESORIOS_META } from "../mascotas.js";
import { ACCESORIOS_MARIONETA, PIEZAS_ACCESORIO, chocaCon } from "../accesorios-marioneta.js";
import { PRECIO_ACCESORIO } from "../../cristales/cristales.js";

test("★ todo accesorio de la tienda tiene precio, se pone en la marioneta y sus piezas existen", () => {
  assert.deepEqual(ACCESORIOS_META.map((a) => a.id).sort(), Object.keys(PRECIO_ACCESORIO).sort());
  for (const { id } of ACCESORIOS_META) {
    const A = ACCESORIOS_MARIONETA[id];
    assert.ok(A, `${id} no sabe ponerse`);
    /* Las piezas de sus partes y, si va armado (audífonos), las del armado. */
    for (const pieza of [...A.partes.map((pt) => pt.pieza), ...(A.piezasRig || [])]) {
      assert.ok(PIEZAS_ACCESORIO[pieza], `${id}: falta ${pieza} en PIEZAS_ACCESORIO`);
      assert.ok(existsSync(fileURLToPath(new URL(`../../../public/mascotas/accesorios/${pieza}.webp`, import.meta.url))), `${id}: falta ${pieza}.webp`);
    }
  }
});

test("★ puesto en cada especie, el accesorio se pinta y el recuadro sigue en 140 × 150", () => {
  for (const { id: esp } of ESPECIES) {
    for (const { id } of ACCESORIOS_META) {
      for (const busto of [true, false]) {
        const r = svgMarioneta(esp, { puestos: [id], busto });
        assert.match(r.inner, new RegExp(`mta-acc-${id}"`), `${esp}: no se pinta ${id}`);
        const [, , w, h] = r.viewBox.split(" ").map(Number);
        assert.ok(Math.abs(w / h - 140 / 150) < 0.01, `${esp}/${id}: ${w}×${h}`);
        assert.doesNotMatch(r.inner, /NaN|undefined/, `${esp}/${id}: coordenada rota`);
      }
    }
    assert.doesNotMatch(svgMarioneta(esp, { puestos: ["no-existe"] }).inner, /mta-acc/);
  }
});

test("★ dos sombreros no se llevan a la vez; un sombrero y unas gafas, sí", () => {
  assert.deepEqual(chocaCon("pirata", ["gorro", "gafas", "capa"]), ["gorro"]);
  assert.deepEqual(chocaCon("gafas_sol", ["gorro", "gafas"]), ["gafas"]);
  assert.deepEqual(chocaCon("medalla", ["traje", "bufanda"]), []);
});

/* 0174: los ojos de otro color y el cuerpo a medida. */
test("★ los ojos van dibujados en vector, del color elegido, en todas las caras y especies (3-dic)", () => {
  for (const { id } of ESPECIES) {
    const t = svgMarioneta(id, { uid: "o", iris: "#3E7CC2", bicolor: true }).inner;
    assert.doesNotMatch(t, /mta-iris/, `${id}: ya no hay filtro de iris (la canica)`);
    assert.doesNotMatch(t, /\/(ojo_[id]|feliz(_[id])?|triste_[id]|racha(_[id])?)\.webp/, `${id}: queda un ojo de mapa de bits`);
    /* Abiertos, tristes y de racha: dos de cada uno, con el iris elegido y el segundo color. */
    for (const forma of ["abierto", "triste", "racha"]) {
      assert.ok((t.match(new RegExp(`data-ojo="${forma}"`, "g")) || []).length >= 2, `${id}: ojos «${forma}»`);
    }
    const solo = svgMarioneta(id, { uid: "o", iris: "#3E7CC2" }).inner;
    assert.notEqual(solo, svgMarioneta(id, { uid: "o" }).inner, `${id}: el iris elegido no cambia nada`);
    assert.notEqual(t, solo, `${id}: la heterocromía no pinta el segundo color`);
    /* 2.º ajuste: todo ojo abierto lleva párpado (recorte) y pestañitas. */
    assert.ok((solo.match(/<clipPath id="mta-oj-/g) || []).length >= 6, `${id}: ojos sin párpado`);
    assert.ok((t.match(/data-ojo="feliz"/g) || []).length >= 2, `${id}: sin ojos felices`);
  }
  assert.equal(svgMarioneta("gato", { uid: "o" }).inner, svgMarioneta("gato", { uid: "o", iris: IRIS_NATURAL }).inner, "sin ojos elegidos, el café natural");
  /* 0180: las pestañas solo con hembra. */
  for (const { id } of ESPECIES) {
    const macho = svgMarioneta(id, { uid: "o" }).inner, hembra = svgMarioneta(id, { uid: "o", pestanas: true }).inner;
    assert.ok(hembra.length > macho.length, `${id}: la hembra no lleva pestañas`);
  }
});

test("★ el cuerpo a medida ensancha el torso y crece la cabeza sin despegarla del cuello", async () => {
  const { marionetaAjustada } = await import("../marionetas.js");
  const { PIEZAS } = await import("../marionetas-piezas.js");
  for (const { id } of ESPECIES) {
    const M = MARIONETAS[id], P = PIEZAS[id];
    /*
     * 25-nov (falla grave): esta prueba solo buscaba «scale(1.22 1)» en el
     * texto y pasaba mientras en pantalla el gordito crecía hacia la izquierda
     * (el navegador escalaba desde la esquina del grupo, no desde su centro).
     * Ahora mide dónde queda el torso: más ancho y con el MISMO centro.
     */
    const tn = M.torso[0], te = M.torso[3]?.escala || 1;
    const centroTorso = M.torso[1] + (P.piezas[tn][0] * te) / 2;
    for (const cpx of [-2, -1, 1, 2]) {
      const svg = svgMarioneta(id, { uid: "c", complexion: cpx }).inner;
      const m = svg.match(new RegExp(`<g class="mta-cuerpo"><g transform="translate\\(([\\d.-]+) [\\d.-]+\\)"><image href="[^"]*/${tn}(?:_p)?\\.webp" width="([\\d.]+)"`));
      assert.ok(m, `${id} ${cpx}: el torso se pinta sin grupo escalado`);
      const [x, w] = [+m[1], +m[2]];
      assert.ok(Math.abs(x + w / 2 - centroTorso) < 0.6, `${id} ${cpx}: el torso crece desde su centro (${x + w / 2} vs ${centroTorso})`);
      assert.ok(Math.abs(w - P.piezas[tn][0] * te * (1 + cpx * 0.11)) < 0.6, `${id} ${cpx}: el torso cambia de ancho`);
      /* Ningún grupo de piezas escala desde una esquina desconocida: o es el
         espejo de una pieza (origen en su 0,0) o lleva el origen fijo. */
      for (const g of svg.match(/<g transform="translate[^"]*scale\([^"]*"[^>]*>/g) || []) {
        assert.ok(/scale\(-1 1\)/.test(g) || g.includes("transform-origin:0 0"), `${id} ${cpx}: grupo escalado sin origen fijo: ${g}`);
      }
    }
    const { M: G } = marionetaAjustada(M, P, { cabeza: 2 });
    const [cw, ch] = P.piezas[M.cabeza.base[0]];
    const barbilla = (m) => m.cabeza.en[1] + ch * m.cabeza.en[2];
    const centro = (m) => m.cabeza.en[0] + (cw * m.cabeza.en[2]) / 2;
    assert.ok(Math.abs(barbilla(G) - barbilla(M)) < 0.01, `${id}: la barbilla no se mueve`);
    assert.ok(Math.abs(centro(G) - centro(M)) < 0.01, `${id}: la cabeza sigue centrada`);
    assert.ok(G.cabeza.en[2] > M.cabeza.en[2], `${id}: cabezón es más grande`);
  }
});

test("★ el perro lleva la cabeza montada sobre los hombros, como los demás (21-nov)", async () => {
  const { PIEZAS } = await import("../marionetas-piezas.js");
  const M = MARIONETAS.perro, P = PIEZAS.perro;
  const [cw, ch] = P.piezas[M.cabeza.base[0]];
  const [, , hy, hs] = [0, ...M.cabeza.en];
  const solape = hy + ch * hs - M.torso[2];
  const proporcion = (cw * hs) / P.piezas[M.torso[0]][0];
  assert.ok(solape >= 45, `la barbilla tapa el corte del torso (solape ${solape.toFixed(0)} px)`);
  assert.ok(proporcion <= 1.75, `cabeza no más de 1,75 veces el cuerpo (${proporcion.toFixed(2)})`);
});

/*
 * Proporciones (21-nov, Mateo: «todos tienen errores de proporción»). Reglas
 * comunes a las siete: los pies en el suelo (el panda se hundía 42 px bajo su
 * sombra), la barbilla montada sobre los hombros (el hurón apenas tocaba) y
 * la cabeza entre 1,1 y 1,75 veces el ancho del cuerpo.
 */
test("★ proporciones: pies en el suelo, cabeza montada y de un ancho razonable", async () => {
  const { PIEZAS } = await import("../marionetas-piezas.js");
  for (const { id } of ESPECIES) {
    const M = MARIONETAS[id], P = PIEZAS[id].piezas;
    const e = M.torso[3]?.escala || 1;
    const [tw, th] = P[M.torso[0]].map((v) => v * e);
    let pies = M.torso[2] + th;
    for (const p of M.piernas || []) pies = Math.max(pies, p[2] + P[p[0]][1] * (p[3]?.escala || 1));
    assert.ok(pies <= 692 && pies >= 640, `${id}: los pies en el suelo (684), no ${Math.round(pies)}`);
    const [hx, hy, hs] = M.cabeza.en;
    const [cw, ch] = P[M.cabeza.base[0]];
    const solape = hy + ch * hs - M.torso[2];
    assert.ok(solape >= 30, `${id}: la barbilla monta sobre los hombros (${Math.round(solape)} px)`);
    const r = (cw * hs) / tw;
    assert.ok(r >= 1.1 && r <= 1.75, `${id}: cabeza ${r.toFixed(2)} veces el cuerpo`);
    const centroCabeza = hx + (cw * hs) / 2, centroTorso = M.torso[1] + tw / 2;
    assert.ok(Math.abs(centroCabeza - centroTorso) < 12, `${id}: cabeza centrada sobre el cuerpo`);
  }
});
