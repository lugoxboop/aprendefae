// node herramientas/mide-katex.mjs <fichas.js> <salida.json>
// Para cada estado de fichas.js, renderiza la expresión entera con KaTeX (misma versión y CSS
// que el video) y mide dónde queda cada ficha. También mide cada ficha sola, para poder pintarla
// suelta (y moverla) exactamente donde caería dentro de la expresión.
//   salida: { tam, estados: { <estado>: { W, H, f: { <k>: { x, y } } } } }  (px a tam)
import { createRequire } from "node:module";
import { execSync } from "node:child_process";
import fs from "node:fs";
import path from "node:path";
import katex from "katex";
const { chromium } = createRequire(execSync("npm root -g").toString().trim() + "/")("playwright");
const [ruta, salida] = process.argv.slice(2);
const { EST, TAM, texDe } = await import(path.resolve(ruta));
const css = fs.readFileSync("node_modules/katex/dist/katex.min.css", "utf8").replaceAll("url(fonts/", `url(file://${path.resolve("node_modules/katex/dist/fonts")}/`);
const K = (tex) => katex.renderToString(tex, { throwOnError: true, trust: true, strict: false });
let html = `<html><head><style>${css} body{margin:0} .caja{position:absolute;left:0;top:0;white-space:nowrap;font-size:${TAM}px;line-height:1.2}</style></head><body>`;
const ids = [];
for (const [nom, fichas] of Object.entries(EST)) {
  html += `<div class="caja" id="E-${nom}">${K(fichas.map((f) => `\\htmlClass{tk-${f.k}}{${texDe(f)}}`).join(""))}</div>`;
  for (const f of fichas) { const id = `S-${nom}-${f.k}`; ids.push([nom, f.k, id]); html += `<div class="caja" id="${id}">${K(`\\htmlClass{tk-${f.k}}{${texDe(f)}}`)}</div>`; }
}
html += "</body></html>";
const archivo = "/tmp/mide-katex.html"; fs.writeFileSync(archivo, html);
const b = await chromium.launch(); const p = await b.newPage();
await p.goto("file://" + archivo); await p.evaluate(() => document.fonts.ready);
const estados = {};
for (const [nom, fichas] of Object.entries(EST)) {
  const r = await p.evaluate(({ nom, ks }) => {
    const c = document.getElementById("E-" + nom), rc = c.getBoundingClientRect();
    const f = {};
    for (const k of ks) { const e = c.querySelector(".tk-" + k).getBoundingClientRect(); f[k] = { x: e.left - rc.left, y: e.top - rc.top }; }
    const kx = c.querySelector(".katex-html").getBoundingClientRect();
    return { W: kx.width, H: rc.height, f };
  }, { nom, ks: fichas.map((f) => f.k) });
  estados[nom] = r;
}
for (const [nom, k, id] of ids) {
  const o = await p.evaluate(({ id, k }) => { const c = document.getElementById(id), rc = c.getBoundingClientRect(), e = c.querySelector(".tk-" + k).getBoundingClientRect(); return { x: e.left - rc.left, y: e.top - rc.top }; }, { id, k });
  const g = estados[nom].f[k]; g.x = +(g.x - o.x).toFixed(1); g.y = +(g.y - o.y).toFixed(1);
}
for (const e of Object.values(estados)) { e.W = +e.W.toFixed(1); e.H = +e.H.toFixed(1); }
await b.close();
fs.writeFileSync(salida, JSON.stringify({ tam: TAM, estados }, null, 1) + "\n");
for (const [n, e] of Object.entries(estados)) console.log(n, e.W, e.H);
