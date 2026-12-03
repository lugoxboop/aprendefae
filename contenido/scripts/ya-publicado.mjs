#!/usr/bin/env node
/* Bloquea publicar dos veces lo mismo (Mateo, 2-dic: «eso no puede pasar»).
 * Uso: node contenido/scripts/ya-publicado.mjs <pieza> ["primera línea del pie"]
 * Sale con código 1 y «YA PUBLICADO» si la pieza (o su equivalente) ya está en publicados.json,
 * o si la primera línea del pie coincide con un pie ya registrado. */
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
const aqui = path.dirname(fileURLToPath(import.meta.url));
const reg = JSON.parse(fs.readFileSync(path.join(aqui, "..", "publicados.json"), "utf8"));
const [pieza, pie = ""] = process.argv.slice(2);
if (!pieza) { console.error("uso: ya-publicado.mjs <pieza> [pie]"); process.exit(2); }
const limpia = (s) => s.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[^a-z0-9 ]/g, "").trim();
const base = reg.equivalentes?.[pieza] && reg.piezas[reg.equivalentes[pieza]] ? reg.equivalentes[pieza] : pieza;
if (reg.piezas[base]) { console.log(`YA PUBLICADO: ${pieza} (${base}, ${reg.piezas[base]})`); process.exit(1); }
if (pie && (reg.pies || []).some((p) => limpia(p) === limpia(pie))) { console.log(`YA PUBLICADO: el pie «${pie}» ya salió`); process.exit(1); }
console.log(`libre: ${pieza}`);
