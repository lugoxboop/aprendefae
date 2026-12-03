/*
 * Telemetría de un video para el revisor: muestrea la escena (funciones puras) en cada
 * cuadro y escribe metricas.json con lo que el píxel solo no sabe decir:
 *   · dónde está cada personaje en pantalla (caja), si respira y si parpadea
 *   · los eventos de cambio (claves de cámara, cortes, poses, expresiones)
 *   · las capas de fondo y su profundidad, los efectos de sonido, los subtítulos
 *
 *   node herramientas/metricas.mjs src/videos/patron01 salida/patron01/metricas.json
 */
import { readFileSync, writeFileSync, mkdirSync } from "node:fs";
import path from "node:path";
import { pathToFileURL } from "node:url";
import { aPantalla } from "../src/escena/camara.js";

const [dir, salida] = process.argv.slice(2);
const mod = await import(pathToFileURL(path.resolve(dir, "escena.js")).href);
const palabras = JSON.parse(readFileSync(path.resolve(dir, "voz.palabras.json"), "utf8"));
const E = mod.crearEscena(palabras);
const { FPS, DURACION } = mod;
const n = Math.round(DURACION * FPS);

const personajes = {};
for (const pj of E.personajes) personajes[pj.id] = { cajas: [], respira: [], parpadeo: [], visible: [], mov: [] };
/* cuánto se movió el rig entre un cuadro y el siguiente (grados + px de las articulaciones) */
const vector = (e) => [e.x, e.y, e.cuerpo.x, e.cuerpo.y, e.cuerpo.giro, e.cuerpo.escX * 100, e.cuerpo.escY * 100, e.cabeza.giro, e.cabeza.y, e.cabeza.vuelta * 60,
  e.brazoI, e.brazoD, e.pieI, e.pieD, e.orejaI, e.orejaD, e.cola, e.cara.parpadeo * 40, e.cara.mirada[0] * 20, e.cara.mirada[1] * 20, e.lado * 50];
const previo = {};
for (let f = 0; f < n; f++) {
  const t = f / FPS;
  const cam = E.cam(t);
  for (const pj of E.personajes) {
    const e = pj(t);
    const [x0, y0, x1, y1] = e.bbox;
    const a = aPantalla(cam, 1, [x0, y0]), b = aPantalla(cam, 1, [x1, y1]);
    const m = personajes[pj.id];
    m.cajas.push([a[0], a[1], b[0], b[1]].map((v) => Math.round(v)));
    m.respira.push(+e.vivo.respira.toFixed(4));
    m.parpadeo.push(+e.vivo.parpadeo.toFixed(3));
    m.visible.push(e.visible ? 1 : 0);
    const v = vector(e);
    m.mov.push(previo[pj.id] ? +v.reduce((s, x, i) => s + Math.abs(x - previo[pj.id][i]), 0).toFixed(3) : 0);
    previo[pj.id] = v;
  }
}
const eventos = [];
for (const k of E.cam.claves) eventos.push({ t: k.t, tipo: k.curva === "corte" ? "corte" : "camara" });
for (const pj of E.personajes) {
  for (const k of pj.poses) eventos.push({ t: k.t, tipo: "pose", quien: pj.id, que: k.pose });
  for (const k of pj.caras) eventos.push({ t: k.t, tipo: "cara", quien: pj.id, que: k.exp });
}
eventos.sort((a, b) => a.t - b.t);
const out = {
  fps: FPS, duracion: DURACION, cuadros: n,
  personajes, eventos,
  capas: E.capas,
  sfx: E.sfx,
  subtitulos: E.frases.map((f) => ({ ini: f.ini, fin: f.fin, texto: f.palabras.map((p) => p.w).join(" "), y: E.posSubtitulo ? E.posSubtitulo((f.ini + f.fin) / 2) : null })),
  zonaSegura: E.zonaSegura || null,
  ultimaPalabra: E.V.final(),
  palabras: palabras.map((p) => [p.w, p.ini]),
  voz: mod.VOZ || null, fuente: mod.FUENTE || null, termino: mod.TERMINO || null, musica: mod.MUSICA || null,
  silencioMusica: E.silencioMusica || [],
  reto: E.reto ? { ini: E.reto.ini, fin: E.reto.fin } : null,
};
mkdirSync(path.dirname(salida), { recursive: true });
writeFileSync(salida, JSON.stringify(out));
console.log(`metricas: ${n} cuadros, ${eventos.length} eventos, ${E.sfx.length} efectos → ${salida}`);
