/*
 * ═══════════════════════════════════════════════════════════════════════════
 * GESTIÓN DE PROYECTOS · EL REPASO DIARIO — EL POOL.
 *
 * Orden de Mateo (29-nov-2026): «el repaso diario es una serie de preguntas
 * que el estudiante ya hizo. No le vas a preguntar algo que todavía no ha
 * hecho». Por eso este repaso lleva `soloVistos` (src/repaso/repasos.js): del
 * pool entra un ítem solo si su actividad está completada Y el estudiante ya
 * respondió ESE ítem —su clave está en repaso_historial—. Las Hacer sortean
 * del banco en cada partida (p. ej. 8 de 10 tarjetas), así que «hice la
 * actividad» no basta: una tarjeta que no le salió no se le pregunta.
 *
 * NI UNA COPIA DE CONTENIDO. Cada ítem se arma leyendo los textos de la Hacer
 * (los textos-c*.js que pinta la partida): el enunciado, los destinos, la
 * clave y la retro son los mismos. Si alguien corrige un texto, el repaso lo
 * enseña corregido.
 *
 * QUÉ ENTRA: los pasos «decidir» —una tarjeta que va a uno de dos o más
 * destinos, con su clave—, que son casi todo el material de las 141 Hacer.
 * Quedan fuera, a propósito: ordenar (no es una elección de un toque),
 * casillas (escribir cifras), emparejar, memorando, dilema y dial (otras
 * mecánicas), y las apuestas (predecir sin puntaje).
 *
 * LA CLAVE: `${actividad}:${idDelPaso}`. Es exactamente lo que la Hacer manda
 * en su detalle (motores/Decidir.jsx: `item: paso.id`), así lo visto en la
 * actividad y lo visto en el repaso son un solo historial.
 * ═══════════════════════════════════════════════════════════════════════════
 */
import { PIEZAS_TEXTO_GP } from "../etiquetas.js";
import { registrarPool } from "../../repaso/repasos.js";
import { ID_REPASO_GP, TEMAS_DEL_POOL_GP } from "./alta.js";
/* Cómo se arma un ítem desde los textos de una Hacer: común con Logística (items.js). */
import { pasosDecidir, poolDePiezas } from "./items.js";

export { ID_REPASO_GP, TEMAS_DEL_POOL_GP, pasosDecidir };

/* Solo las Hacer publicadas (las que el catálogo ubica en un módulo). */
export const POOL_GP = poolDePiezas(PIEZAS_TEXTO_GP, TEMAS_DEL_POOL_GP);

/* Al importarse, el pool queda en el alta del repaso (src/repaso/repasos.js). */
registrarPool(ID_REPASO_GP, POOL_GP);
