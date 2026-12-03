/*
 * Render completo de un video del motor, de punta a punta:
 *   1. telemetría (metricas.json) desde la escena pura
 *   2. video mudo con Remotion
 *   3. pista de efectos desde las señales de la escena
 *   4. mezcla (voz manda, -16 LUFS, efectos ≥6 dB bajo la voz, música con ducking y
 *      silencio en el reto) y empaquetado mp4
 *   5. copia a /mnt/project-files/animacion/<video>/ (regla R-29: el mp4 no vive solo en el contenedor)
 *   Después: python3 revisor/revisar.py salida/<video>   → PASA / NO PASA
 *
 *   node herramientas/render.mjs patron01 [--piel cuaderno] [--sin-copia] [--solo-audio]
 */
import { renderMedia, selectComposition } from "@remotion/renderer";
import { execFileSync } from "node:child_process";
import { mkdirSync, copyFileSync, existsSync } from "node:fs";
import path from "node:path";
import { pathToFileURL } from "node:url";
import { RAIZ, SONIDO, PROYECTO, navegador, empaqueta } from "./comun.mjs";

const VIDEOS = {
  patron01: { comp: "Patron01", dir: "src/videos/patron01", voz: "public/patron01/voz.mp3" },
};
const args = process.argv.slice(2);
const id = args[0];
const piel = args.includes("--piel") ? args[args.indexOf("--piel") + 1] : "chibi";
const V = VIDEOS[id];
if (!V) throw new Error(`No conozco el video «${id}». Hay: ${Object.keys(VIDEOS).join(", ")}`);
const nombre = piel === "chibi" ? id : `${id}-${piel}`;
const sal = path.join(RAIZ, "salida", nombre);
mkdirSync(sal, { recursive: true });
const corre = (cmd, a) => execFileSync(cmd, a, { stdio: "inherit", cwd: RAIZ });

console.log("1 · telemetría");
corre("node", ["herramientas/metricas.mjs", V.dir, path.join(sal, "metricas.json")]);

const soloAudio = args.includes("--solo-audio"); // reusa el video ya renderizado (cambió solo el sonido)
console.log("2 · video");
if (!soloAudio) {
const serveUrl = await empaqueta();
const browserExecutable = navegador();
const inputProps = { piel };
const composition = await selectComposition({ serveUrl, id: V.comp, inputProps, browserExecutable });
let ultimo = -1;
await renderMedia({
  composition, serveUrl, inputProps, browserExecutable, codec: "h264", crf: 23, muted: true,
  outputLocation: path.join(sal, "video.mp4"), concurrency: Number(process.env.HILOS || 4),
  onProgress: ({ progress }) => { const p = Math.floor(progress * 10); if (p !== ultimo) { ultimo = p; process.stdout.write(`${p * 10}% `); } },
});
console.log();
}

console.log("3 · efectos");
corre("python3", ["audio/pista_fx.py", path.join(sal, "metricas.json"), path.join(sal, "fx.wav")]);

console.log("4 · mezcla");
const mod = await import(pathToFileURL(path.resolve(RAIZ, V.dir, "escena.js")).href);
const m = JSON.parse((await import("node:fs")).readFileSync(path.join(sal, "metricas.json"), "utf8"));
const silencio = m.silencioMusica.map(([a, b]) => `${a.toFixed(2)}-${b.toFixed(2)}`).join(",");
corre("python3", ["audio/mezcla.py", "--voz", V.voz, "--fx", path.join(sal, "fx.wav"), "--musica", path.join(SONIDO, "musica", mod.MUSICA + ".mp3"),
  "--video", path.join(sal, "video.mp4"), "--salida", path.join(sal, "final.mp4"), "--informe", path.join(sal, "audio.json"), ...(silencio ? ["--silencio", silencio] : [])]);

if (!args.includes("--sin-copia") && existsSync("/mnt/project-files")) {
  const dest = path.join(PROYECTO, nombre);
  mkdirSync(dest, { recursive: true });
  copyFileSync(path.join(sal, "final.mp4"), path.join(dest, `${nombre}.mp4`));
  console.log("5 · copiado a", dest);
}
console.log("listo:", path.join(sal, "final.mp4"));
