#!/usr/bin/env node
/* Imprime el tablero de la cola (el mismo TABLERO.md que vive en la rama `cola`).
 *   node scripts/cola/tablero.mjs */
import { tablero } from "../../src/cola/linea.js";
import { leer } from "./almacen.mjs";

try { process.stdout.write(tablero(leer())); }
catch (e) { console.error(`ERROR ${e.message}`); process.exit(1); }
