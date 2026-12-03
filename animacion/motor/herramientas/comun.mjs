/* Lo común a los scripts de render: un solo empaquetado y el navegador sin cabeza. */
import { bundle } from "@remotion/bundler";
import { existsSync, readdirSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

export const RAIZ = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
export const REPO = path.resolve(RAIZ, "../..");
export const SONIDO = path.join(REPO, "orquestador/conocimiento/jane/microvideos/macro/sonido");
export const SFX_WAV = path.join(REPO, "orquestador/conocimiento/jane/microvideos/macro/public/sfx");
export const PROYECTO = "/mnt/project-files/animacion";

export function navegador() {
  if (process.env.NAVEGADOR) return process.env.NAVEGADOR;
  const base = "/opt/pw-browsers";
  if (existsSync(base)) {
    const d = readdirSync(base).find((n) => n.startsWith("chromium_headless_shell-"));
    if (d) return path.join(base, d, "chrome-headless-shell-linux64/chrome-headless-shell");
  }
  return undefined; // Remotion descarga el suyo
}

let _b;
export async function empaqueta() {
  if (!_b) _b = await bundle({ entryPoint: path.join(RAIZ, "src/index.jsx"), publicDir: path.join(RAIZ, "public") });
  return _b;
}
