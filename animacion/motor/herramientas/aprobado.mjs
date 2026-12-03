/*
 * R-01 · ¿Mateo aprobó ESTE archivo exacto?
 *   node herramientas/aprobado.mjs video.mp4            → sale 0 si está aprobado, 1 si no
 *   node herramientas/aprobado.mjs video.mp4 --anotar "Mateo, 2026-12-04, hilo X"
 *        (solo después de que Mateo lo aprobó por escrito; guarda la huella en animacion/aprobados.json)
 * Antes de publicar o fusionar cualquier video, esto tiene que salir 0.
 */
import { createHash } from "node:crypto";
import { readFileSync, writeFileSync } from "node:fs";
import path from "node:path";
import { RAIZ } from "./comun.mjs";

const [archivo, flag, nota] = process.argv.slice(2);
const huella = createHash("sha256").update(readFileSync(archivo)).digest("hex");
const reg = path.join(RAIZ, "../aprobados.json");
const R = JSON.parse(readFileSync(reg, "utf8"));
if (flag === "--anotar") {
  if (!nota) throw new Error("Di quién lo aprobó y dónde: --anotar \"Mateo, fecha, hilo\"");
  R.aprobados.push({ archivo: path.basename(archivo), sha256: huella, nota, fecha: new Date().toISOString() });
  writeFileSync(reg, JSON.stringify(R, null, 2) + "\n");
  console.log("anotado:", huella);
} else {
  const a = R.aprobados.find((x) => x.sha256 === huella);
  console.log(a ? `APROBADO (${a.nota})` : `SIN APROBAR: ${path.basename(archivo)} (${huella.slice(0, 12)}…). No se publica.`);
  process.exit(a ? 0 : 1);
}
