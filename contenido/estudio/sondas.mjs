// node sondas.mjs <pieza> <video.mp4>
// Sondas de Nino sobre las regresiones de animacion/regresiones.md (R01, R02, R03, R04, R08,
// R09, R10, R14, R16). Devuelven números, no opiniones. Son una propuesta para el revisor
// automático de Jane: cuando exista, estas comprobaciones se mudan allá y este archivo se borra.
// Sale con código 1 si alguna FALLA.
import fs from "node:fs";
import path from "node:path";
import { execFileSync, spawnSync } from "node:child_process";
import { crearTiempo } from "./src/comun/tiempo.js";

const [pieza, video] = process.argv.slice(2);
if (!pieza || !video) throw new Error("Uso: node sondas.mjs <pieza> <video.mp4>");
const dir = path.resolve("src/piezas", pieza);
const guion = fs.readFileSync(path.join(dir, "guion.txt"), "utf8");
const codigoPieza = fs.readFileSync(path.join(dir, "Video.jsx"), "utf8");
// El cierre puede vivir en una piel compartida (p. ej. pieles/cuaderno-vivo/escena.jsx): se suma
// el código de los .jsx relativos que importa la pieza.
const importados = [...codigoPieza.matchAll(/from\s+"(\.[^"]+\.jsx)"/g)]
  .map((m) => path.resolve(dir, m[1])).filter((f) => fs.existsSync(f))
  .map((f) => fs.readFileSync(f, "utf8"));
const codigo = [codigoPieza, ...importados].join("\n");
const pie = fs.existsSync(path.join(dir, "pie.txt")) ? fs.readFileSync(path.join(dir, "pie.txt"), "utf8") : "";
const voz = (fs.readFileSync(path.join(dir, "tiempos.js"), "utf8").match(/tiempos-([\w-]+)\.json/) || [])[1];
const DATOS = JSON.parse(fs.readFileSync(path.join(dir, `tiempos-${voz}.json`), "utf8"));
/* las mismas opciones de crearTiempo que usa la pieza */
const opc = codigo.match(/crearTiempo\(DATOS,\s*(\{[^;]*\})\)/);
const T = crearTiempo(DATOS, opc ? Function(`return (${opc[1]})`)() : {});

const filas = [];
const anota = (r, nombre, ok, medido) => filas.push({ r, nombre, ok, medido });
const ff = (args) => execFileSync("ffmpeg", ["-hide_banner", "-nostats", ...args], { encoding: "utf8", stdio: ["ignore", "pipe", "pipe"], maxBuffer: 1 << 28 });
const ffErr = (args) => spawnSync("ffmpeg", ["-hide_banner", "-nostats", ...args], { encoding: "utf8", maxBuffer: 1 << 28 }).stderr;
const dur = Number(execFileSync("ffprobe", ["-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0", video], { encoding: "utf8" }));

/* duración del patrón */
anota("encargo", "duración 20–30 s", dur >= 20 && dur <= 30.05, `${dur.toFixed(2)} s`);

/* R01 · cierre solo «planck» */
const prohib = /aprendefae|link en la bio|aprende\s*fae/i;
anota("R01", "sin «AprendeFAE» ni «link en la bio» en guion, pie ni código", !prohib.test(guion) && !prohib.test(pie) && !prohib.test(codigo.replace(/\/\*[\s\S]*?\*\//g, "")), prohib.test(guion + pie) ? "aparece" : "no aparece");
const logoOk = /planck-p-perfil-grafito/.test(codigo);
anota("R01", "el cierre es el logo de perfil («p» + cuadrito sobre grafito)", logoOk, logoOk ? "sí" : "no");

/* R02 · ningún tramo de voz se solapa con el siguiente */
let solapes = 0;
T.TRAMOS.forEach((tr, i) => { const s = T.TRAMOS[i + 1]; if (s && tr.a1 > s.a0 + 1e-6) solapes++; });
anota("R02", "tramos de voz sin solape", solapes === 0, `${solapes} solapes en ${T.TRAMOS.length} tramos`);

/* R03 · la voz trae todas las frases del guion */
const frases = guion.split("\n").map((l) => l.trim()).filter(Boolean);
const limpia = (s) => s.toLowerCase().normalize("NFD").replace(/[^a-z0-9ñ ]/g, "").replace(/\s+/g, " ").trim();
const faltan = frases.filter((f, i) => !DATOS.escenas[i] || limpia(DATOS.escenas[i].texto) !== limpia(f));
anota("R03", "voz completa (frase a frase igual al guion)", faltan.length === 0, `${frases.length - faltan.length}/${frases.length} frases`);

/* R04 y R14 · tono y cierres prohibidos */
const tono = /\b(ñam|yupi|wii+|holi|amiguit\w*|perrit\w*|chiquit\w*)\b/i;
anota("R04", "tono no infantil (lista negra en guion y pie)", !tono.test(guion + pie), (guion + pie).match(tono)?.[0] || "limpio");
anota("R04", "sin corazones ni estrellas de la carpeta fiesta", !/fiesta\/(corazon|estrella)/.test(codigo), "revisado");
const cta = /\bcomenta\b|escr[ií]benos|por dm|link en la bio/i;
anota("R14", "sin «comenta PALABRA» ni «escríbenos»", !cta.test(guion + pie), (guion + pie).match(cta)?.[0] || "limpio");

/* R09 · formato «Felicidades, has creado X» */
const fel = frases.findIndex((f) => /felicidades/i.test(f));
anota("R09", "«Felicidades» con al menos una frase de partes después", fel >= 0 && fel < frases.length - 2, fel >= 0 ? `frase ${fel + 1} de ${frases.length}` : "no está");

/* R16 · gancho: la voz arranca antes de 0,3 s y el cuadro 0 ya tiene contenido */
anota("R16", "la voz empieza antes de 0,3 s", T.TRAMOS[0].habla < 0.3, `${T.TRAMOS[0].habla.toFixed(2)} s`);

/* R08 (Doherty) · en 0–3 s algo cambia cada 0,4 s: diferencia media entre cuadros a 0,4 s */
const tmp = fs.mkdtempSync("/tmp/sondas-");
ff(["-y", "-i", video, "-t", "3.2", "-vf", "fps=2.5,scale=270:480,format=gray", path.join(tmp, "c%02d.pgm")]);
const leePgm = (f) => { const b = fs.readFileSync(f); let i = 0, campos = 0; while (campos < 4) { while (b[i] === 0x20 || b[i] === 0x0a) i++; while (b[i] !== 0x20 && b[i] !== 0x0a) i++; campos++; } return b.subarray(i + 1); };
const cs = fs.readdirSync(tmp).sort().map((f) => leePgm(path.join(tmp, f)));
const difs = [];
for (let k = 1; k < cs.length; k++) { let s = 0; for (let j = 0; j < cs[k].length; j++) s += Math.abs(cs[k][j] - cs[k - 1][j]); difs.push(s / cs[k].length); }
const minDif = Math.min(...difs);
anota("R08", "Doherty: cambio visible cada 0,4 s en 0–3 s (dif. media ≥ 1,0 de 255)", minDif >= 1.0, `mín ${minDif.toFixed(2)} · ${difs.map((d) => d.toFixed(1)).join(" ")}`);
/* la imagen del cuadro 0 no está vacía (contraste) */
const c0 = cs[0]; let m = 0; for (const v of c0) m += v; m /= c0.length; let sd = 0; for (const v of c0) sd += (v - m) ** 2; sd = Math.sqrt(sd / c0.length);
anota("R16", "el cuadro 0 ya tiene imagen (desv. de gris ≥ 20)", sd >= 20, `${sd.toFixed(1)}`);

/* R10 · sonido: volumen total y que nada fuera de la voz suene más que la voz */
const eb = ffErr(["-i", video, "-af", "ebur128=peak=true", "-f", "null", "-"]);
const integ = Number((eb.match(/I:\s+(-?[\d.]+) LUFS/g) || []).pop()?.match(/-?[\d.]+/)[0]);
anota("R10", "volumen integrado entre −18 y −12 LUFS", integ >= -18 && integ <= -12, `${integ} LUFS`);
/* volumen momentáneo (400 ms) cada 0,1 s */
const mom = [...eb.matchAll(/t:\s*([\d.]+)\s+TARGET.*?M:\s*(-?[\d.]+)/g)].map((x) => [Number(x[1]), Number(x[2])]);
const habla = (t) => T.TRAMOS.some((tr) => t >= tr.habla + 0.2 && t <= tr.calla);
const callado = (t) => !T.TRAMOS.some((tr) => t >= tr.habla - 0.45 && t <= tr.calla + 0.45);
const enVoz = mom.filter(([t]) => habla(t)).map(([, v]) => v).sort((a, b) => a - b);
const medVoz = enVoz[Math.floor(enVoz.length / 2)];
const fuera = mom.filter(([t]) => callado(t) && t < T.DURACION_S - 0.3).map(([, v]) => v);
const maxFuera = Math.max(...fuera);
anota("R10", "fuera de la voz, nada pasa de (mediana de la voz − 3 dB)", maxFuera <= medVoz - 3, `voz ${medVoz?.toFixed(1)} · fuera máx ${maxFuera.toFixed(1)} LUFS-M`);

fs.rmSync(tmp, { recursive: true, force: true });
const fallas = filas.filter((f) => !f.ok);
const tabla = ["| Regla | Sonda | Medido | Resultado |", "|---|---|---|---|", ...filas.map((f) => `| ${f.r} | ${f.nombre} | ${f.medido} | ${f.ok ? "PASA" : "**FALLA**"} |`)].join("\n");
console.log(tabla);
console.log(`\n${fallas.length ? "FALLA" : "PASA"} · ${filas.length - fallas.length}/${filas.length} sondas`);
process.exit(fallas.length ? 1 : 0);
