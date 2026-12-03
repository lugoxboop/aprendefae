/* Pruebas del motor: cada regla que viene de una corrección de Mateo tiene la suya.
   npm run prueba */
import { test } from "node:test";
import assert from "node:assert/strict";
import { canal, trayecto, MovimientoLineal, TrayectoRecto } from "../src/nucleo/canal.js";
import { intervalosParpadeo, respira, aplastaEstira } from "../src/nucleo/secundario.js";
import { voz, PalabraAmbigua } from "../src/nucleo/tiempo.js";
import { crearPersonaje } from "../src/rig/personaje.js";
import { NOMBRES_POSES } from "../src/rig/poses.js";
import { NOMBRES_EXPRESIONES, NOMBRES_BOCAS } from "../src/rig/expresiones.js";
import { ESPECIES, especie } from "../src/rig/especies.js";

test("R-11 · un canal de personaje con curva lineal no se puede construir", () => {
  assert.throws(() => canal([[0, 0], [1, 100, "lineal"]], { personaje: true, nombre: "brazo" }), MovimientoLineal);
  assert.doesNotThrow(() => canal([[0, 0], [1, 100, "lineal"]], { personaje: false }));
});

test("R-12 · un trayecto de personaje en línea recta no se puede construir; sin arco, el motor pone uno", () => {
  assert.throws(() => trayecto([{ t: 0, x: 0, y: 0 }, { t: 1, x: 500, y: 0, arco: 0 }]), TrayectoRecto);
  const tr = trayecto([{ t: 0, x: 0, y: 0 }, { t: 1, x: 500, y: 0 }]);
  assert.ok(tr(0.5).y < -40, "a mitad de camino va por encima de la recta");
});

test("R-13 · antes de desplazarse, el personaje retrocede (anticipación)", () => {
  const tr = trayecto([{ t: 0, x: 0, y: 0 }, { t: 1, x: 0, y: 0 }, { t: 2, x: 500, y: 0 }]);
  assert.ok(tr(0.95).x < -2, `retrocede antes de salir (x=${tr(0.95).x.toFixed(1)})`);
});

test("parpadeo · cada 2 a 5 s, siempre", () => {
  const ts = intervalosParpadeo(7, 120);
  const d = ts.slice(1).map((t, i) => t - ts[i]);
  assert.ok(Math.min(...d) >= 2 && Math.max(...d) <= 5, `intervalos ${Math.min(...d).toFixed(2)}–${Math.max(...d).toFixed(2)}`);
});

test("R-05 · un personaje parado nunca queda quieto: respira y se balancea", () => {
  const p = crearPersonaje({ id: "t", camino: [{ t: 0, x: 0, y: 0 }] });
  for (let t = 0; t < 20; t += 0.5) {
    const a = p(t), b = p(t + 0.25);
    const dif = Math.abs(a.cuerpo.escY - b.cuerpo.escY) + Math.abs(a.cuerpo.giro - b.cuerpo.giro) + Math.abs(a.cabeza.giro - b.cabeza.giro);
    assert.ok(dif > 0.003, `en t=${t} cambia ${dif}`);
  }
  assert.ok(Math.abs(respira(0.7).escY - 1) > 0, "respira");
});

test("aplastar y estirar · conserva el volumen", () => {
  const tr = trayecto([{ t: 0, x: 0, y: 0 }, { t: 0.5, x: 0, y: -400 }]);
  for (const t of [0.1, 0.25, 0.4]) {
    const { sx, sy } = aplastaEstira(tr, t, [{ t: 0.3, f: 1 }]);
    assert.ok(Math.abs(sx * sy - 1) < 1e-9);
  }
});

test("R-07 · las orejas giran desde su base y con tope (no se despegan ni se balancean de más)", () => {
  for (const esp of ESPECIES) {
    const d = especie(esp);
    if (!d.orejas) continue;
    const p = crearPersonaje({ id: "o" + esp, variante: esp, poses: [{ t: 0, pose: "parado" }, { t: 1, pose: "saltar" }, { t: 2, pose: "correr" }] });
    let max = 0;
    for (let t = 0; t < 4; t += 1 / 30) max = Math.max(max, Math.abs(p(t).orejaI));
    assert.ok(max <= 20 + d.orejas.I.tope + 1e-6, `${esp}: oreja hasta ${max.toFixed(1)}°`);
    const [px, py] = d.orejas.I.pivote;
    assert.ok(py > -1000 && py < -800 && Math.abs(px) < 260, `${esp}: pivote en la base (${px}, ${py})`);
  }
});

test("R-26 · una palabra repetida sin decir cuál lanza error", () => {
  const V = voz([{ w: "vitrina.", ini: 1, fin: 1.4 }, { w: "la", ini: 2, fin: 2.1 }, { w: "vitrina", ini: 3, fin: 3.4 }]);
  assert.throws(() => V.w("vitrina"), PalabraAmbigua);
  assert.equal(V.w("vitrina", 2), 3);
});

test("elenco · 12 poses, 8 expresiones, 6 bocas, 7 especies, todas se pueden evaluar", () => {
  assert.equal(NOMBRES_POSES.length, 12);
  assert.equal(NOMBRES_EXPRESIONES.length, 8);
  assert.equal(NOMBRES_BOCAS.length, 6);
  assert.equal(ESPECIES.length, 7);
  for (const esp of ESPECIES) for (const pose of NOMBRES_POSES) {
    const p = crearPersonaje({ id: esp + pose, variante: esp, poses: [{ t: 0, pose }] });
    const e = p(0.7);
    assert.ok(Number.isFinite(e.cuerpo.y) && Number.isFinite(e.brazoD), `${esp}/${pose}`);
  }
});
