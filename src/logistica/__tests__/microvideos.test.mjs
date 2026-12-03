/*
 * Los microvideos de Logística (pedido de Mateo, 2-dic-2026): cada Hacer
 * tiene su «Repasar», cada Aprender con video lo encuentra, cada archivo
 * existe y cada video dice de qué páginas del libro sale.
 */
import test from "node:test";
import assert from "node:assert/strict";
import { existsSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { PIEZAS } from "../catalogo.js";
import { VIDEOS_LOG, POR_APRENDER, POR_RETO, videoDeRepaso, videosDe } from "../microvideos.js";
import { OBRAS } from "../../fuentes/obras.js";

const PUBLIC = fileURLToPath(new URL("../../../public", import.meta.url));
const piezas = Object.values(PIEZAS).flat();
const LOCALIZADOR = /^\d+(–\d+)?((, | y )\d+(–\d+)?)*$/;

/* Se publican por tandas (primero los 11, luego los 13 nuevos): lo que ya está, completo. */
test("cada microvideo publicado tiene archivo, póster, transcripción y fuente", () => {
  assert.ok(Object.keys(VIDEOS_LOG).length >= 11);
  for (const [id, v] of Object.entries(VIDEOS_LOG)) {
    assert.ok(existsSync(PUBLIC + v.src), `${id}: falta ${v.src}`);
    assert.ok(existsSync(PUBLIC + v.poster), `${id}: falta ${v.poster}`);
    assert.ok(v.segundos >= 40 && v.segundos <= 100, `${id}: duración rara ${v.segundos}`);
    assert.ok(v.transcripcion.length >= 8, `${id}: transcripción corta`);
    assert.ok(v.fuente && OBRAS[v.fuente.obra], `${id}: sin fuente`);
    assert.match(v.fuente.paginas, LOCALIZADOR, `${id}: localizador raro`);
  }
});

test("cada Hacer de Logística tiene su video de repaso", () => {
  const hacer = piezas.filter((pz) => pz.tipo === "hacer");
  assert.equal(hacer.length, 38);
  for (const pz of hacer) assert.match(POR_RETO[pz.id] ?? "", /^lg\d\d$/, `${pz.id} no tiene video de repaso`);
  for (const pz of hacer) if (VIDEOS_LOG[POR_RETO[pz.id]]) assert.ok(videoDeRepaso(pz.id)?.src);
  for (const id of Object.keys(POR_RETO)) assert.ok(hacer.some((pz) => pz.id === id), `repaso de un reto que no existe: ${id}`);
});

test("cada Aprender abre con su video y todo video se usa", () => {
  const aprender = piezas.filter((pz) => pz.tipo === "aprender");
  for (const pz of aprender) assert.ok(POR_APRENDER[pz.id]?.length > 0, `${pz.id} sin video`);
  for (const pz of aprender) assert.ok(videosDe(pz.id).every((v) => VIDEOS_LOG[v]));
  for (const id of Object.keys(POR_APRENDER)) assert.ok(aprender.some((pz) => pz.id === id), `videos de un Aprender que no existe: ${id}`);
  const usados = new Set(Object.values(POR_APRENDER).flat());
  for (let k = 1; k <= 24; k++) assert.ok(usados.has(`lg${String(k).padStart(2, "0")}`), `lg${k} no abre ningún Aprender`);
});
