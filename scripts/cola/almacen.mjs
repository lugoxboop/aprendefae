/*
 * Lectura y escritura de la cola (rama `cola`). Lo usan turno.mjs, marcar.mjs
 * y tablero.mjs. Con COLA_DIR=<carpeta> trabaja sobre una carpeta suelta, sin
 * git (pruebas y ensayos).
 *
 * Lectura: `git fetch --depth=1 origin cola` + `git show` — no hace checkout ni
 * toca tu rama de trabajo. La rama es huérfana y pesa unos KB.
 * Escritura: un worktree aparte en .cola-trabajo/ (ignorado por git); si el
 * push choca con el de otro agente, vuelve a traer la rama y repite el cambio
 * (cada cambio es «deja la etapa X así», así que repetirlo es seguro).
 */
import { execFileSync } from "node:child_process";
import { existsSync, mkdirSync, readFileSync, readdirSync, writeFileSync, rmSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";
import { tablero } from "../../src/cola/linea.js";

const RAIZ = fileURLToPath(new URL("../../", import.meta.url));
export const RAMA = process.env.COLA_RAMA ?? "cola";
const TRABAJO = join(RAIZ, ".cola-trabajo");
const git = (args, opts = {}) => execFileSync("git", args, { cwd: RAIZ, encoding: "utf8", stdio: ["ignore", "pipe", "pipe"], ...opts });

/* ── Lectura ── */
function leerDeCarpeta(dir) {
  const base = join(dir, "ordenes");
  if (!existsSync(base)) return [];
  return readdirSync(base).sort().filter((id) => existsSync(join(base, id, "orden.json"))).map((id) => {
    const orden = JSON.parse(readFileSync(join(base, id, "orden.json"), "utf8"));
    const etapas = {};
    const de = join(base, id, "etapas");
    if (existsSync(de)) for (const f of readdirSync(de).filter((x) => x.endsWith(".json"))) etapas[f.slice(0, -5)] = JSON.parse(readFileSync(join(de, f), "utf8"));
    return { orden, etapas };
  });
}

function leerDeGit() {
  try { git(["fetch", "--quiet", "--depth=1", "origin", `+refs/heads/${RAMA}:refs/remotes/origin/${RAMA}`]); }
  catch (e) { throw new Error(`no pude traer la rama «${RAMA}» (${String(e.stderr || e.message).trim().split("\n").pop()})`); }
  const ref = `origin/${RAMA}`;
  const rutas = git(["ls-tree", "-r", "--name-only", ref, "--", "ordenes"]).split("\n").filter(Boolean);
  const porOrden = new Map();
  for (const r of rutas) {
    const m = r.match(/^ordenes\/([^/]+)\/(orden\.json|etapas\/(.+)\.json)$/);
    if (!m) continue;
    const d = porOrden.get(m[1]) ?? { orden: null, etapas: {} };
    const json = JSON.parse(git(["show", `${ref}:${r}`]));
    if (m[2] === "orden.json") d.orden = json; else d.etapas[m[3]] = json;
    porOrden.set(m[1], d);
  }
  return [...porOrden.values()].filter((d) => d.orden);
}

export const leer = () => (process.env.COLA_DIR ? leerDeCarpeta(process.env.COLA_DIR) : leerDeGit());

/* ── Escritura ── */
const escribirJSON = (ruta, obj) => { mkdirSync(dirname(ruta), { recursive: true }); writeFileSync(ruta, JSON.stringify(obj, null, 2) + "\n"); };

/*
 * cambio(datos) → { archivos: { "ordenes/…/x.json": objeto }, mensaje }
 * Recibe el estado ACTUAL de la cola (recién traído) y devuelve qué escribir.
 */
export function guardar(cambio, { intentos = 6 } = {}) {
  if (process.env.COLA_DIR) {
    const dir = process.env.COLA_DIR;
    const { archivos, mensaje } = cambio(leerDeCarpeta(dir));
    for (const [r, o] of Object.entries(archivos)) escribirJSON(join(dir, r), o);
    writeFileSync(join(dir, "TABLERO.md"), tablero(leerDeCarpeta(dir)));
    return mensaje;
  }
  for (let n = 1; n <= intentos; n++) {
    git(["fetch", "--quiet", "--depth=1", "origin", `+refs/heads/${RAMA}:refs/remotes/origin/${RAMA}`]);
    if (!existsSync(join(TRABAJO, ".git"))) {
      rmSync(TRABAJO, { recursive: true, force: true });
      git(["worktree", "prune"]);
      git(["worktree", "add", "--force", "--detach", TRABAJO, `origin/${RAMA}`]);
    }
    const w = (args) => execFileSync("git", args, { cwd: TRABAJO, encoding: "utf8", stdio: ["ignore", "pipe", "pipe"] });
    w(["reset", "--quiet", "--hard", `origin/${RAMA}`]);
    w(["clean", "-fdq"]);
    const { archivos, mensaje } = cambio(leerDeCarpeta(TRABAJO));
    for (const [r, o] of Object.entries(archivos)) escribirJSON(join(TRABAJO, r), o);
    writeFileSync(join(TRABAJO, "TABLERO.md"), tablero(leerDeCarpeta(TRABAJO)));
    w(["add", "-A"]);
    if (!w(["status", "--porcelain"]).trim()) return `${mensaje} (sin cambios)`;
    w(["-c", "user.name=Linea de produccion", "-c", "user.email=linea@planck.invalid", "commit", "--quiet", "-m", `cola: ${mensaje}`]);
    try {
      w(["push", "--quiet", "origin", `HEAD:refs/heads/${RAMA}`]);
      return mensaje;
    } catch (e) {
      if (n === intentos) throw new Error(`no pude subir a la cola tras ${intentos} intentos: ${String(e.stderr || e.message).trim().split("\n").pop()}`);
      execFileSync("sleep", [String(1 + Math.random() * 3)]);
    }
  }
}
