#!/usr/bin/env node
/*
 * MARCAR EN LA COLA (guardado por pieza). Cada marca sube al instante a la rama
 * `cola` y regenera el tablero. Correrla DESPUÉS de subir la pieza a tu rama.
 *
 * Todos los agentes:
 *   empezar  <agente> <orden> <clave> [--piezas "id|título;id|título"]   abre la etapa (o agrega piezas)
 *   pieza    <agente> <orden> <clave> <pieza> [--ref "rama@sha o #PR"]    marca UNA casilla
 *   decision <agente> <orden> <clave> "texto"                            anota una duda reversible ya decidida
 *   terminar <agente> <orden> <clave> [--forzar]                         cierra la etapa (todas las casillas)
 *   bloquear <agente> <orden> <clave> "motivo"                           SOLO lo crítico (irreversible / sin material)
 *   desbloquear <agente> <orden> <clave>
 *
 * Solo Erwin (la orden):
 *   nueva  --titulo "<nombre de la carpeta>" --carpeta <idDrive>     (materia y facultad salen del nombre)
 *   nueva  --materia <id> --nombre "<Nombre>" --facultad <id> [--carpeta <idDrive> --titulo "<carpeta>"]
 *          [--origen drive|panel-docente|canon] [--llegada <ISO>]
 *   temas  <orden> '[{"id":"…","nombre":"…"}]'
 *   orden  <orden> [--estado <nueva|en-curso|esperando-visto-bueno|publicada|retirada>] [--issue <n>] [--decision "texto"]
 *          [--facultad <id>] [--carpeta <idDrive> --titulo "<carpeta>"] [--profesor "<nombre>"]   (correcciones)
 *          [--paralela si|no]          trabajar esta orden a la vez que la de la línea
 *          [--pausa videos[,…]|ninguna] etapas que nadie toma por ahora (integrar no las espera)
 *
 * <clave> = <tema>.<etapa> (p. ej. factorizacion.plan) o _materia.<alta|cierre|aviso>.
 */
import { AGENTES, ESTADOS_ORDEN, empezar, marcarPieza, terminar, decidir, bloquear, desbloquear, comprobarDueno, partirClave } from "../../src/cola/linea.js";
import { guardar } from "./almacen.mjs";
import { catalogo } from "./carpeta.mjs";
import { leerCarpeta } from "../../src/cola/linea.js";

const args = process.argv.slice(2);
const op = args.shift();
const opcion = (nombre) => { const i = args.indexOf(`--${nombre}`); if (i < 0) return undefined; const v = args[i + 1]; args.splice(i, 2); return v; };
const bandera = (nombre) => { const i = args.indexOf(`--${nombre}`); if (i < 0) return false; args.splice(i, 1); return true; };
const fallar = (m) => { console.error(m); process.exit(2); };
const rutaOrden = (id) => `ordenes/${id}/orden.json`;
const rutaEtapa = (id, k) => `ordenes/${id}/etapas/${k}.json`;
const buscar = (datos, id) => datos.find((d) => d.orden.id === id) ?? fallar(`no existe la orden «${id}»`);
const slug = (s) => s.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");

function etapa(fn) {
  const [agente, id, k, ...resto] = args;
  if (!AGENTES.includes(agente)) fallar(`agente desconocido: ${agente}`);
  if (!id || !k) fallar("faltan <orden> y <clave>");
  try { comprobarDueno(agente, k); } catch (e) { fallar(e.message); }
  return guardar((datos) => {
    const d = buscar(datos, id);
    const { tema } = partirClave(k);
    if (tema && !(d.orden.temas ?? []).some((t) => t.id === tema)) fallar(`el tema «${tema}» no está en la orden ${id}`);
    const nueva = fn(agente, k, d.etapas[k], resto);
    return { archivos: { [rutaEtapa(id, k)]: nueva }, mensaje: `${agente} ${id} ${k} ${op}${resto[0] ? " " + resto[0] : ""}` };
  });
}

let msg;
try {
  switch (op) {
    case "empezar": {
      const piezas = (opcion("piezas") ?? "").split(";").map((s) => s.trim()).filter(Boolean).map((s) => { const [id, ...t] = s.split("|"); return { id: id.trim(), titulo: t.join("|").trim() || id.trim() }; });
      msg = etapa((a, k, et) => empezar(a, k, et, piezas));
      break;
    }
    case "pieza": { const ref = opcion("ref"); msg = etapa((a, k, et, [p]) => marcarPieza(a, k, et, p ?? fallar("falta <pieza>"), ref)); break; }
    case "decision": msg = etapa((a, k, et, [t]) => decidir(a, k, et, t ?? fallar("falta el texto"))); break;
    case "terminar": { const forzar = bandera("forzar"); msg = etapa((a, k, et) => terminar(a, k, et, { forzar })); break; }
    case "bloquear": msg = etapa((a, k, et, [m]) => bloquear(a, k, et, m ?? fallar("falta el motivo"))); break;
    case "desbloquear": msg = etapa((a, k, et) => desbloquear(a, k, et)); break;
    case "nueva": {
      let materia = opcion("materia"), nombre = opcion("nombre"), facultad = opcion("facultad");
      const carpeta = opcion("carpeta"), titulo = opcion("titulo");
      if (titulo && (!materia || !nombre || !facultad)) {
        const l = leerCarpeta(titulo, catalogo());
        if (!l.ok) fallar(l.motivo);
        if (!l.facultad && !facultad) fallar(`no reconozco la facultad «${l.facultadTexto}»: créala (materias-y-facultades.md) o pasa --facultad <id>`);
        materia ??= l.materia; nombre ??= l.nombre; facultad ??= l.facultad;
      }
      if (!materia || !nombre || !facultad) fallar("nueva necesita --titulo o --materia, --nombre y --facultad");
      const tipo = opcion("origen") ?? (carpeta ? "drive" : "canon");
      const llegada = opcion("llegada") ?? new Date().toISOString();
      msg = guardar((datos) => {
        if (carpeta && datos.some((d) => d.orden.origen?.carpeta === carpeta)) fallar(`la carpeta ${carpeta} ya tiene orden`);
        const n = Math.max(0, ...datos.map((d) => d.orden.n)) + 1;
        const id = `${String(n).padStart(4, "0")}-${slug(materia)}-${slug(facultad)}`;
        const orden = { id, n, materia, nombre, facultad, estado: "nueva", llegada, issue: null, temas: [], decisiones: [],
          origen: { tipo, carpeta: carpeta ?? null, titulo: titulo ?? null, url: carpeta ? `https://drive.google.com/drive/folders/${carpeta}` : null } };
        return { archivos: { [rutaOrden(id)]: orden }, mensaje: `erwin nueva orden ${id}` };
      });
      break;
    }
    case "temas": {
      const [id, json] = args;
      let temas; try { temas = JSON.parse(json); } catch { fallar("la lista de temas no es JSON"); }
      if (!Array.isArray(temas) || !temas.every((t) => /^[a-z0-9]+(-[a-z0-9]+)*$/.test(t.id ?? "") && t.nombre)) fallar("cada tema necesita id (minúsculas-con-guiones) y nombre");
      msg = guardar((datos) => {
        const d = buscar(datos, id);
        /* Un tema que ya empezó no se quita: solo se agregan o se reordenan. */
        const empezados = new Set(Object.keys(d.etapas).map((k) => partirClave(k).tema).filter(Boolean));
        for (const t of empezados) if (!temas.some((x) => x.id === t)) fallar(`el tema «${t}» ya tiene trabajo: no se puede quitar`);
        return { archivos: { [rutaOrden(id)]: { ...d.orden, temas: temas.map(({ id: i, nombre }) => ({ id: i, nombre })) } }, mensaje: `erwin ${id} temas (${temas.length})` };
      });
      break;
    }
    case "orden": {
      const [id] = args;
      const estado = opcion("estado"), issue = opcion("issue"), decision = opcion("decision");
      const facultad = opcion("facultad"), carpeta = opcion("carpeta"), titulo = opcion("titulo"), profesor = opcion("profesor");
      const paralela = opcion("paralela"), pausa = opcion("pausa");
      if (estado && !ESTADOS_ORDEN.includes(estado)) fallar(`estado inválido: ${estado}`);
      msg = guardar((datos) => {
        const d = buscar(datos, id);
        const o = { ...d.orden };
        if (estado) o.estado = estado;
        if (issue) o.issue = Number(issue);
        if (facultad) o.facultad = facultad;
        if (paralela) o.paralela = paralela === "si";
        if (pausa != null) o.pausa = pausa === "" || pausa === "ninguna" ? [] : pausa.split(",").map((x) => x.trim());
        if (profesor) o.profesor = profesor;
        if (carpeta) o.origen = { ...(o.origen ?? {}), tipo: "drive", carpeta, url: `https://drive.google.com/drive/folders/${carpeta}`, titulo: titulo ?? o.origen?.titulo ?? null };
        if (decision) o.decisiones = [...(o.decisiones ?? []), { fecha: new Date().toISOString(), texto: decision }];
        return { archivos: { [rutaOrden(id)]: o }, mensaje: `erwin ${id} orden${estado ? " " + estado : ""}` };
      });
      break;
    }
    default:
      fallar("uso: node scripts/cola/marcar.mjs <empezar|pieza|decision|terminar|bloquear|desbloquear|nueva|temas|orden> … (ver cabecera)");
  }
  console.log(`OK ${msg}`);
} catch (e) {
  console.error(`ERROR ${e.message}`);
  process.exit(1);
}
