#!/usr/bin/env node
// Arma el Plugin Planck desde plugin-planck/ y lo valida. Crea dist/plugin-planck.plugin (un zip).
// Uso: node plugin-planck/armar.mjs
import { readFileSync, existsSync, readdirSync, mkdirSync } from "node:fs";
import { execSync } from "node:child_process";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const raiz = dirname(fileURLToPath(import.meta.url));
const errores = [];
const avisos = [];

// 1. Manifiesto
const manPath = join(raiz, ".claude-plugin", "plugin.json");
if (!existsSync(manPath)) errores.push("falta .claude-plugin/plugin.json");
let man = {};
try { man = JSON.parse(readFileSync(manPath, "utf8")); } catch { errores.push("plugin.json no es JSON válido"); }
if (!man.name || !/^[a-z0-9-]+$/.test(man.name)) errores.push("name debe ser kebab-case");
if (!man.version || !/^\d+\.\d+\.\d+$/.test(man.version)) errores.push("version debe ser semver (X.Y.Z)");

// 2. Cada skill tiene SKILL.md con name + description en el frontmatter
const skillsDir = join(raiz, "skills");
if (existsSync(skillsDir)) {
  for (const d of readdirSync(skillsDir, { withFileTypes: true }).filter(e => e.isDirectory())) {
    const sm = join(skillsDir, d.name, "SKILL.md");
    if (!existsSync(sm)) { errores.push(`skills/${d.name}: falta SKILL.md`); continue; }
    const t = readFileSync(sm, "utf8");
    if (!/^---[\s\S]*?\nname:\s*\S+/.test(t)) errores.push(`skills/${d.name}: falta name en el frontmatter`);
    if (!/\ndescription:\s*\S+/.test(t)) errores.push(`skills/${d.name}: falta description`);
    const mDesc = t.match(/\ndescription:\s*(.+)/);
    if (mDesc && /[<>]/.test(mDesc[1])) errores.push(`skills/${d.name}: la descripción no puede llevar signos < o > (el validador los lee como etiquetas XML)`);
    const body = t.replace(/^---[\s\S]*?---/, "").trim();
    if (body.split(/\s+/).length > 3000) avisos.push(`skills/${d.name}: cuerpo largo (>3000 palabras); considera mover detalle a references/`);
  }
}

// 3. El repo es público: nada de claves ni material de profes dentro del plugin
const prohibido = /(-----BEGIN|api[_-]?key\s*[:=]\s*['"][^'"]+|xi-api-key\s*[:=])/i;
const walk = (p) => readdirSync(p, { withFileTypes: true }).flatMap(e => {
  const full = join(p, e.name);
  if (e.isDirectory()) return e.name === "dist" ? [] : walk(full);
  return [full];
});
for (const f of walk(raiz)) {
  if (f.endsWith("armar.mjs")) continue; // el validador contiene el patrón que busca
  if (/\.(md|json|mjs|txt)$/.test(f)) {
    const t = readFileSync(f, "utf8");
    if (prohibido.test(t)) errores.push(`${f.replace(raiz, "plugin-planck")}: parece contener una clave; sácala`);
  }
}

if (errores.length) {
  console.error("NO PASA:\n- " + errores.join("\n- "));
  process.exit(1);
}
avisos.forEach(a => console.warn("aviso: " + a));

// 4. Empaquetar
const dist = join(raiz, "dist");
mkdirSync(dist, { recursive: true });
const out = join(dist, `${man.name}.plugin`);
execSync(`cd "${raiz}" && zip -r "${out}" . -x "dist/*" -x "*.DS_Store" >/dev/null`);
console.log(`PASA · ${man.name} v${man.version} → ${out.replace(process.cwd() + "/", "")}`);
