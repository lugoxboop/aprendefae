// Uso: node scripts/precalculo/preguntas-informe.mjs  → escribe el antes/después y el examen para la prueba en frío.
import { readFileSync, writeFileSync } from "node:fs";
import { PREGUNTAS, palabras } from "../../src/precalculo/preguntas.js";

const filas = Object.entries(PREGUNTAS);
const ctx = (q) => [q.rol, q.situacion].filter(Boolean).join(" ");
const plano = (t) => (t || "").replace(/\\(dfrac|frac)\{([^}]*)\}\{([^}]*)\}/g, "($2)/($3)").replace(/\\text\{([^}]*)\}/g, "$1").replace(/\\longrightarrow/g, "→").replace(/\;/g, " ").replace(/\\(qquad|quad)/g, "  ").replace(/\\square/g, "□").replace(/\\/g, "");

let md = `# Preguntas del piloto · antes y después\n\nReglas: orquestador/conocimiento/preguntas-claras.md (rol → una situación → todos los datos → la pregunta, un verbo y una sola cosa; contexto ≤ 30 palabras, pregunta ≤ 12). Fuente única: \`src/precalculo/preguntas.js\`; la prueba \`src/precalculo/__tests__/preguntas.test.mjs\` mide los límites.\n\n| id | Antes | Después: contexto · datos | Después: pregunta | Palabras (ctx/preg) |\n|---|---|---|---|---|\n`;
for (const [id, q] of filas) {
  const d = q.datos ? ` · \`${plano(q.datos)}\`` : "";
  const op = q.opciones ? `<br>Opciones: ${q.opciones.map((o) => (o.bien ? `**${o.texto}**` : o.texto)).join(" / ")}` : "";
  md += `| ${id} | ${q.antes.replace(/\|/g, "/")} | ${ctx(q) || "—"}${d} | ${q.pregunta}${op} | ${palabras(ctx(q))}/${palabras(q.pregunta)}${q.largo ? " (largo: " + q.largo + ")" : ""} |\n`;
}
const destino = "temas/precalculo/factorizacion/preguntas-antes-despues.md";
let previo = ""; try { previo = readFileSync(destino, "utf8"); } catch {}
const frio = previo.indexOf("\n## Prueba en frío");
writeFileSync(destino, md + (frio >= 0 ? previo.slice(frio) : ""));

let ex = "";
for (const [id, q] of filas) {
  ex += `### ${id}\n${ctx(q)}\n${q.datos ? "Datos: " + plano(q.datos) + "\n" : ""}Pregunta: ${q.pregunta}\n`;
  if (q.opciones) ex += q.opciones.map((o, i) => `  ${"ABCD"[i]}) ${o.texto}`).join("\n") + "\n";
  ex += "\n";
}
writeFileSync("/tmp/frio/examen.md", ex);
writeFileSync("/tmp/frio/claves.json", JSON.stringify(Object.fromEntries(filas.map(([id, q]) => [id, q.opciones ? "ABCD"[q.opciones.findIndex((o) => o.bien)] : null]))));
console.log(filas.length, "preguntas");
