/*
 * ═══════════════════════════════════════════════════════════════════════════
 * EL REPASO DIARIO · CÓMO SE ARMA UN ÍTEM DESDE LOS TEXTOS DE UNA HACER.
 *
 * Nació en pool.js para Gestión de Proyectos (29-nov-2026) y desde el
 * 3-dic-2026 lo comparte Logística, cuyas Hacer corren en la misma Partida de
 * GP (src/logistica/Hacer.jsx) y registran el mismo detalle (`item: paso.id`).
 * Vive aparte de pool.js para que importar esto NO cargue los textos de las
 * 141 Hacer de GP ni registre su pool: cada materia trae solo los suyos.
 * Ver el comentario de pool.js: qué entra, qué queda fuera y por qué.
 * ═══════════════════════════════════════════════════════════════════════════
 */
import { nombreDeActividad, ubicacionDeActividad } from "../../data/subjects.js";
import { despuesDe, retroDe } from "../comun/preparar.js";

const retro = (texto) => (texto ? [{ tipo: "retro", texto }] : []);
const opcionDe = (d) => ({ id: d.id, texto: d.pista ? `${d.nombre} (${d.pista})` : d.nombre });

/* Un paso «decidir» (ya con destinos y consigna heredados) → ítem del repaso, o null si no es de un toque. */
function itemDe(pieza, ubicacion, paso) {
  if (!paso?.id || paso.tipo === "ordenar" || paso.tipo === "casillas" || paso.apuesta) return null;
  const destinos = paso.destinos ?? [];
  if (destinos.length < 2 || !destinos.some((d) => d.id === paso.clave)) return null;
  const enunciado = paso.texto ?? paso.contexto;
  if (!enunciado) return null;
  return {
    clave: `${pieza.id}:${paso.id}`,
    actividad: pieza.id,
    itemId: String(paso.id),
    materia: ubicacion.temaId,
    rotulo: pieza.nombre ?? null,
    enunciado,
    ...(paso.texto && paso.contexto ? { detalle: { rotulo: "Contexto", texto: paso.contexto } } : {}),
    pregunta: paso.consigna ?? null,
    opciones: destinos.map(opcionDe),
    correcta: paso.clave,
    devolucion: (elegida) => retro(retroDe(paso, elegida)),
    barajarOpciones: false,
  };
}

/* Los pasos «decidir» posibles de una pieza, con lo que heredan de su etapa o micro (como preparar.js). */
export function pasosDecidir(pieza) {
  const out = [];
  for (const e of pieza.etapas ?? []) {
    if (e.tipo === "clasificar") {
      for (const x of e.banco ?? []) out.push({ ...x, consigna: x.consigna ?? e.consigna, destinos: x.destinos ?? e.destinos });
      for (const d of despuesDe(e)) out.push({ ...d, consigna: d.consigna ?? e.consigna, destinos: d.destinos ?? e.destinos });
    } else if (e.tipo === "micros") {
      for (const m of e.pasos ?? []) {
        if (m.items) {
          for (const x of m.items) out.push({ ...x, consigna: x.consigna ?? m.consigna ?? e.consigna, destinos: x.destinos ?? m.destinos ?? e.destinos, retro: x.retro ?? m.retro });
        } else out.push({ ...m, consigna: m.consigna ?? e.consigna, destinos: m.destinos ?? e.destinos });
      }
    }
  }
  return out;
}

/* El pool de una materia: los pasos «decidir» de sus Hacer publicadas (las que el catálogo ubica en uno de sus temas). */
export function poolDePiezas(piezas, temas) {
  return piezas.flatMap((pieza) => {
    const ubicacion = ubicacionDeActividad(pieza.id);
    if (!ubicacion || !temas.includes(ubicacion.temaId)) return [];
    const nombre = nombreDeActividad(pieza.id) ?? pieza.nombre;
    return pasosDecidir(pieza).map((p) => itemDe({ ...pieza, nombre }, ubicacion, p)).filter(Boolean);
  });
}
