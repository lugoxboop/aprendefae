// node limpia.mjs <prefijo> [--prueba]  → borra del bucket público todo lo que empiece por <prefijo>
// (por ejemplo «reels/»). Solo toca instagram-publico; nunca datos de estudiantes.
// Mateo (1-dic-2026): borrar los Reels simples para que no ocupen espacio.
import { supabase, BUCKET } from "./supabase.mjs";

const [prefijo, bandera] = process.argv.slice(2);
if (!prefijo || !prefijo.endsWith("/")) throw new Error("Uso: node limpia.mjs <carpeta/> [--prueba]");
const { url, h } = await supabase();
const nombres = [];
for (let offset = 0; ; offset += 1000) {
  const r = await fetch(`${url}/storage/v1/object/list/${BUCKET}`, {
    method: "POST", headers: { ...h, "content-type": "application/json" },
    body: JSON.stringify({ prefix: prefijo, limit: 1000, offset, sortBy: { column: "name", order: "asc" } }),
  });
  if (!r.ok) throw new Error(`No se pudo listar: ${r.status} ${(await r.text()).slice(0, 200)}`);
  const lote = (await r.json()).filter((o) => o.id);   // solo archivos, no subcarpetas
  nombres.push(...lote.map((o) => prefijo + o.name));
  if (lote.length < 1000) break;
}
console.log(`${nombres.length} archivos en ${prefijo}`);
if (bandera === "--prueba" || !nombres.length) process.exit(0);
for (let i = 0; i < nombres.length; i += 100) {
  const r = await fetch(`${url}/storage/v1/object/${BUCKET}`, {
    method: "DELETE", headers: { ...h, "content-type": "application/json" },
    body: JSON.stringify({ prefixes: nombres.slice(i, i + 100) }),
  });
  if (!r.ok) throw new Error(`No se pudo borrar: ${r.status} ${(await r.text()).slice(0, 200)}`);
}
console.log(`Borrados ${nombres.length} archivos de ${prefijo}.`);
