/*
 * ═══════════════════════════════════════════════════════════════════════════
 * DE DÓNDE SALEN LAS PREGUNTAS DE LAS SALAS DE ENTRENAMIENTO
 * (pedido de Mateo, 2-dic-2026: «las actividades que se hagan en las salas
 * tienen que ser de las actividades que ya se tienen»).
 *
 * Antes las salas preguntaban del pool del Repaso de Gestión de Proyectos
 * (src/vivo/banco.js): la tarjeta suelta, sin el caso de la actividad ni el
 * papel del estudiante, y solo de esa materia. Ahora cada pregunta es una
 * tarjeta de una Hacer publicada, CON su escena:
 *
 *   caso      el contexto de la actividad («En la fábrica de techos de Ciudad
 *             Juárez…», «Te contratan en el DANE…») y, si la tarjeta trae uno
 *             propio, el de la tarjeta;
 *   papel     quién eres en esa historia;
 *   pregunta  la consigna, en forma de pregunta de un toque;
 *   tarjeta   lo que se decide (el enunciado);
 *   tema      el subtema (o el tema) que se está preguntando;
 *   opciones  los destinos de la actividad, con su correcta.
 *
 * NI UNA COPIA DE CONTENIDO: todo se lee de los textos que pinta cada Hacer
 * (textos*.js). Si alguien corrige un texto, la sala lo pregunta corregido.
 *
 * LO QUE SE GUARDA EN LA BASE (0172, entreno_guardar_preguntas): solo
 * enunciado, pregunta, rotulo, subtema, detalle {rotulo, texto} y opciones.
 * Por eso el caso viaja en `detalle.texto` y el papel en `detalle.rotulo`,
 * y la actividad en `rotulo`. Sin migración nueva.
 *
 * Materias: Formulación y Desarrollo de Proyectos y Logística salen solas de
 * sus pasos «decidir» (las dos usan comun/preparar.js). Macroeconomía tiene
 * mecánicas propias por pieza: aquí se adaptan sus bancos de un toque
 * (clasificar en cajas), tema por tema, con la escena de cada Hacer.
 * ═══════════════════════════════════════════════════════════════════════════
 */
import { SUBJECTS, nombreDeActividad, ubicacionDeActividad } from "../data/subjects.js";
import { pasosDecidir } from "../gestion-proyectos/repaso/pool.js";
import { PIEZAS_TEXTO_GP } from "../gestion-proyectos/etiquetas.js";
import { subtema as subtemaGP } from "../gestion-proyectos/estructura.js";
import { PIEZAS_TEXTO_LOG } from "../logistica/textos.js";
import { SUBTEMAS as SUBTEMAS_LOG } from "../logistica/estructura.js";
import * as DA from "../macro2026/demanda-agregada/textos.js";
import * as PE from "../macro2026/politica-economica/textos.js";
import * as PF from "../macro2026/politica-fiscal/textos.js";
import * as PM from "../macro2026/politica-monetaria/textos.js";
import * as PC from "../macro2026/politica-cambiaria/textos.js";
import { aclarar } from "./textos-sala.js";

/* ─── Las materias que se pueden jugar, en el orden de la portada ─── */
export const MATERIAS_SALAS = [
  { id: "gestion-proyectos", nombre: "Formulación y Desarrollo de Proyectos", corto: "Proyectos", icono: "🗂️", color: "63,193,176" },
  { id: "logistica", nombre: "Logística", corto: "Logística", icono: "🚚", color: "233,185,73" },
  { id: "macroeconomia", nombre: "Macroeconomía", corto: "Macro", icono: "📈", color: "111,134,255" },
];
export const NOMBRE_MATERIA = Object.fromEntries(MATERIAS_SALAS.map((m) => [m.id, m.nombre]));
export const materiaSala = (id) => MATERIAS_SALAS.find((m) => m.id === id) ?? null;

/* «Toda la materia»: un id de tema que mezcla todos sus temas. */
export const TODA = "__toda__";

export const CANTIDADES = [5, 8, 10];
/* Con el caso hay más que leer: el tiempo arranca más largo que en la Clase en vivo. */
export const DURACIONES = [30, 45, 60];

const tituloDeTema = (materia, tema) => SUBJECTS[materia]?.topics?.find((t) => t.id === tema)?.title ?? tema;
const limpio = (t) => String(t ?? "").replace(/\s+/g, " ").trim();

/* ─── Formulación y Logística: los pasos «decidir» de cada Hacer ─────── */

function opcionDe(d) {
  return { id: String(d.id), texto: d.pista ? `${d.nombre} (${d.pista})` : String(d.nombre) };
}

function nombreSubtema(materia, ids = []) {
  for (const id of ids ?? []) {
    const s = materia === "logistica" ? SUBTEMAS_LOG[id] : subtemaGP(id);
    if (s?.nombre) return s.nombre;
  }
  return null;
}

function itemsDePiezas(materia, piezas) {
  const out = [];
  for (const pieza of piezas) {
    const ub = ubicacionDeActividad(pieza.id);
    if (!ub || ub.materiaId !== materia) continue;
    const actividad = nombreDeActividad(pieza.id) ?? pieza.nombre ?? null;
    for (const paso of pasosDecidir(pieza)) {
      if (!paso?.id || paso.tipo === "ordenar" || paso.tipo === "casillas" || paso.apuesta) continue;
      const destinos = paso.destinos ?? [];
      if (destinos.length < 2 || destinos.length > 6 || !destinos.some((d) => d.id === paso.clave)) continue;
      const tarjeta = paso.texto ?? paso.contexto;
      /* Una tarjeta de una o dos palabras («La vía.») solo se entiende sobre el mapa de su actividad. */
      if (!tarjeta || limpio(tarjeta).split(" ").length < 3) continue;
      const caso = [pieza.contexto, paso.texto && paso.contexto ? paso.contexto : null].filter(Boolean).map(limpio).join("\n");
      out.push({
        clave: `${pieza.id}:${paso.id}`,
        tema: ub.temaId,
        actividad,
        caso,
        casoPaso: paso.texto && paso.contexto ? limpio(paso.contexto) : null,
        papel: limpio(pieza.rol),
        pregunta: limpio(paso.consigna ?? pieza.consigna),
        enunciado: limpio(tarjeta),
        subtema: nombreSubtema(materia, paso.subtemas ?? pieza.subtemas) ?? tituloDeTema(materia, ub.temaId),
        opciones: destinos.map(opcionDe),
        correcta: String(paso.clave),
      });
    }
  }
  return out;
}

/* ─── Macroeconomía: sus bancos de un toque, con la escena de la Hacer ── */

const SUBTEMAS_MACRO = { ...PE.SUBTEMAS, ...PF.SUBTEMAS, ...PM.SUBTEMAS, ...PC.SUBTEMAS };

function macro(tema, actividadId, escenas, pregunta, banco, { enunciado, opciones, correcta, contexto = null }) {
  const escena = escenas?.[actividadId] ?? {};
  const actividad = nombreDeActividad(actividadId);
  const lista = typeof opciones === "function" ? null : opciones;
  return banco.map((x) => {
    const ops = lista ?? opciones(x);
    const sub = (x.subtemas ?? []).map((s) => SUBTEMAS_MACRO[s]).find(Boolean);
    return {
      clave: `${actividadId}:${x.id}`,
      tema,
      actividad,
      caso: [escena.contexto, contexto?.(x)].filter(Boolean).map(limpio).join("\n"),
      papel: limpio(escena.rol),
      pregunta,
      enunciado: limpio(enunciado(x)),
      subtema: sub ?? tituloDeTema("macroeconomia", tema),
      opciones: ops,
      correcta: String(correcta(x)),
    };
  });
}

const op = (id, texto) => ({ id, texto });

function itemsMacro() {
  const da = "demanda-agregada", pe = "politica-economica", pf = "politica-fiscal", pm = "politica-monetaria", pc = "politica-cambiaria";
  const MOV = (tipo, sentido) => (tipo === "gira" ? (sentido > 0 ? "empina" : "aplana") : (sentido > 0 ? "sube" : "baja"));
  const PELDANOS = [op("problema", "Problema"), op("objetivo", "Objetivo"), op("estrategia", "Estrategia (la rama)"), op("instrumento", "Instrumento"), op("medida", "Medida"), op("meta", "Meta")];
  return [
    ...macro(da, "da26-h1-llena-carrito", DA.ESCENAS, "¿Quién hace esta compra?", DA.BANCO_H1, {
      enunciado: (x) => x.ficha,
      opciones: [op("C", "Consumo: las familias"), op("I", "Inversión: las empresas"), op("G", "Gasto del Gobierno"), op("XN", "Exportaciones netas")],
      correcta: (x) => x.correcta,
    }),
    ...macro(da, "da26-h3-gira-o-sube", DA.ESCENAS, "¿Qué le pasa a la recta de la demanda agregada?", DA.BANCO_H3, {
      enunciado: (x) => x.suceso,
      opciones: [op("sube", "Se desplaza hacia arriba"), op("baja", "Se desplaza hacia abajo"), op("empina", "Gira: se empina"), op("aplana", "Gira: se aplana")],
      correcta: (x) => MOV(x.tipo, x.sentido),
    }),
    ...macro(pe, "pe26-h1-seis-cajones", PE.ESCENAS, "¿En qué peldaño de la política va este enunciado?", PE.BANCO_H1, {
      enunciado: (x) => x.texto, opciones: PELDANOS, correcta: (x) => x.correcta,
    }),
    ...macro(pe, "pe26-h3-cables", PE.ESCENAS, "¿Qué rama de la política usa este instrumento?", PE.BANCO_H3, {
      enunciado: (x) => x.nombre,
      opciones: [op("fiscal", "Política fiscal"), op("monetaria", "Política monetaria"), op("cambiaria", "Política cambiaria"), op("comercial", "Política comercial")],
      correcta: (x) => x.rama,
    }),
    ...macro(pf, "pf26-h1-moneda", PF.ESCENAS, "¿Qué clase de tributo es?", PF.BANCO_H1, {
      enunciado: (x) => x.texto, opciones: [op("impuesto", "Impuesto"), op("tasa", "Tasa"), op("contribucion", "Contribución")], correcta: (x) => x.correcta,
    }),
    ...macro(pf, "pf26-h2-cajero", PF.ESCENAS, "¿Es un impuesto directo o indirecto?", PF.BANCO_H2, {
      enunciado: (x) => x.texto, opciones: [op("directo", "Directo: mira quién eres"), op("indirecto", "Indirecto: mira qué compras")], correcta: (x) => x.correcta,
    }),
    ...macro(pf, "pf26-h4-expande", PF.ESCENAS, "¿Esta medida es expansiva o contraccionista?", PF.BANCO_H4, {
      enunciado: (x) => x.texto, opciones: [op("expansiva", "Expansiva: la demanda sube"), op("contraccionista", "Contraccionista: la demanda baja")], correcta: (x) => x.plato,
    }),
    ...macro(pm, "pm26-h1-entra-sale", PM.ESCENAS, "¿Qué le pasa a la base monetaria?", PM.BANCO_H1, {
      enunciado: (x) => x.texto, opciones: [op("sube", "Sube"), op("baja", "Baja"), op("igual", "Queda igual")], correcta: (x) => x.correctas.bm,
    }),
    ...macro(pm, "pm26-h3-cajas", PM.ESCENAS, "¿En qué agregado entra primero?", PM.BANCO_H3, {
      enunciado: (x) => x.texto, opciones: PM.CAJAS_H3.map((c) => op(c.id, c.nombre)), correcta: (x) => x.correcta,
    }),
    ...macro(pm, "pm26-h4-mueve-tasa", PM.ESCENAS, "¿Qué pasa con la tasa de interés?", PM.BANCO_H4, {
      enunciado: (x) => x.texto, opciones: [op("sube", "La tasa sube"), op("baja", "La tasa baja")], correcta: (x) => x.tasa,
    }),
    ...macro(pc, "pc26-h2-empuja-curva", PC.ESCENAS, "¿Qué curva del mercado de dólares se mueve, y hacia dónde?", PC.BANCO_H2, {
      enunciado: (x) => x.texto,
      opciones: [op("oferta-derecha", "Crece la oferta de dólares"), op("oferta-izquierda", "Cae la oferta de dólares"), op("demanda-derecha", "Crece la demanda de dólares"), op("demanda-izquierda", "Cae la demanda de dólares")],
      correcta: (x) => `${x.curva}-${x.direccion}`,
    }),
    ...macro(pc, "pc26-h4-a-quien-sirve", PC.ESCENAS, "¿A quién le sirve esta noticia?", PC.BANCO_H4, {
      enunciado: (x) => x.texto, opciones: [op("exportadora", PC.H4.exportadora), op("importadora", PC.H4.importadora)], correcta: (x) => x.gana,
    }),
    ...macro(pc, "pc26-h6-correa", PC.ESCENAS, "¿Qué régimen cambiario describe?", PC.BANCO_H6, {
      enunciado: (x) => x.texto, opciones: PC.REGIMENES.map((r) => op(r.id, r.nombre)), correcta: (x) => x.regimen,
    }),
  ];
}

/* ─── El banco completo, armado una sola vez ─── */

let CACHE = null;
function banco() {
  if (CACHE) return CACHE;
  /* Cada pregunta pasa por su texto de sala (textos-sala.js, Gen 9-dic): sin el visual de la Hacer, se lee sola. */
  const claras = (items) => items.map(aclarar).filter(Boolean);
  CACHE = {
    "gestion-proyectos": claras(itemsDePiezas("gestion-proyectos", PIEZAS_TEXTO_GP)),
    logistica: claras(itemsDePiezas("logistica", PIEZAS_TEXTO_LOG)),
    macroeconomia: claras(itemsMacro().filter((x) => x.enunciado && x.opciones.some((o) => o.id === x.correcta))),
  };
  return CACHE;
}
export const itemsDeMateria = (materia) => banco()[materia] ?? [];

/* Las variantes de un mismo ítem comparten clave: cuenta una sola. */
function unidades(items) {
  const vistos = new Map();
  for (const x of items) if (!vistos.has(x.clave)) vistos.set(x.clave, x);
  return [...vistos.values()];
}

/** Los temas de una materia que tienen preguntas, con cuántas y de cuántas actividades. */
export function temasDeSala(materia) {
  const items = itemsDeMateria(materia);
  const temas = (SUBJECTS[materia]?.topics ?? [])
    .map((t) => {
      const suyos = unidades(items.filter((x) => x.tema === t.id));
      return { id: t.id, titulo: t.title, disponibles: suyos.length, actividades: new Set(suyos.map((x) => x.actividad)).size };
    })
    .filter((t) => t.disponibles > 0);
  if (temas.length > 1) {
    const todos = unidades(items);
    temas.unshift({ id: TODA, titulo: "Toda la materia", disponibles: todos.length, actividades: new Set(todos.map((x) => x.actividad)).size, mezcla: true });
  }
  return temas;
}

/** Un caso de muestra del tema, para que quien arma la sala vea qué se va a jugar. */
export function muestraDeTema(materia, tema, azar = Math.random) {
  const items = itemsDeMateria(materia).filter((x) => tema === TODA || x.tema === tema);
  return items.length ? items[Math.floor(azar() * items.length)] : null;
}

function barajar(lista, azar) {
  const a = [...lista];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(azar() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

/** Un ítem del banco en la forma que guarda la sala (ver arriba: sin migración). */
export function aPreguntaSala(item, azar = Math.random) {
  const p = {
    clave: item.clave,
    enunciado: item.enunciado,
    opciones: barajar(item.opciones, azar).map((o) => ({ id: String(o.id), texto: String(o.texto) })),
    correcta: item.correcta,
    subtema: item.subtema,
  };
  if (item.pregunta) p.pregunta = item.pregunta;
  if (item.actividad) p.rotulo = item.actividad;
  if (item.caso || item.papel) p.detalle = { rotulo: item.papel ?? "", texto: item.caso ?? "" };
  return p;
}

/**
 * Las preguntas de una partida: `cantidad` tarjetas distintas, al azar, sin
 * repetir actividad mientras alcance (así una partida de 8 recorre 8 casos).
 * Las opciones se barajan siempre: en una sala todos miran el mismo tablero.
 */
export function armarPreguntasSala(materia, tema, cantidad, azar = Math.random) {
  const todos = barajar(unidades(itemsDeMateria(materia).filter((x) => tema === TODA || x.tema === tema)), azar);
  const elegidos = [];
  const usadas = new Set();
  for (const x of todos) {
    if (elegidos.length >= cantidad) break;
    if (usadas.has(x.actividad)) continue;
    usadas.add(x.actividad);
    elegidos.push(x);
  }
  for (const x of todos) {
    if (elegidos.length >= cantidad) break;
    if (!elegidos.includes(x)) elegidos.push(x);
  }
  return elegidos.map((x) => aPreguntaSala(x, azar));
}

/** Para pintar una pregunta guardada: separa el caso en párrafos. */
export function casoDe(pregunta) {
  const texto = pregunta?.detalle?.texto ?? "";
  return { parrafos: String(texto).split("\n").map(limpio).filter(Boolean), papel: limpio(pregunta?.detalle?.rotulo) };
}
