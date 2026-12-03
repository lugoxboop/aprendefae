import { FAE } from "../../theme.js";

/*
 * ═══════════════════════════════════════════════════════════════════════════
 * EL ESTILO DEL JUEGO (clases jg-*): el Caso del Día y los parches.
 *
 * Lo que se toma de playus (pedido de Mateo, 3-dic): pocas cosas por pantalla,
 * una tarjeta grande con UNA acción, títulos gordos («HOY»), pastillas con
 * lo que importa (cuánto falta, en qué puesto vas), caritas apiladas de los
 * amigos y un podio de barras altas. Botones «de juego»: gruesos, con canto
 * abajo, que se hunden al tocarlos.
 *
 * Lo que es de la casa: el navy de noche, el teal, el ámbar y el coral de la
 * marca, Sora para títulos e Inter para leer, y las mascotas.
 *
 * Movimiento: solo transform y opacity; con «reducir movimiento», quieto.
 * ═══════════════════════════════════════════════════════════════════════════
 */

export const CSS_JUEGO = `
.jg, .jg * { box-sizing: border-box; }
.jg-marco { position: relative; z-index: 1; width: 100%; max-width: 1040px; margin: 0 auto;
  padding: clamp(14px, 3vh, 26px) clamp(16px, 3vw, 28px) 40px; display: flex; flex-direction: column; gap: 18px; }
.jg-h1 { margin: 0; font-family: Sora, sans-serif; font-weight: 800; letter-spacing: -0.035em; line-height: .98; color: ${FAE.text}; text-wrap: balance; }
.jg-hoy { font-size: clamp(44px, 11vw, 76px); text-transform: uppercase; letter-spacing: -0.04em; }
.jg-cejilla { font-family: Sora, sans-serif; font-size: 11.5px; font-weight: 800; letter-spacing: .14em; text-transform: uppercase; color: #9FB4FF; margin: 0; }
.jg-nota { margin: 0; font-size: 14px; line-height: 1.5; color: rgba(248,249,250,.72); }
.jg-h2 { margin: 0; font-family: Sora, sans-serif; font-weight: 800; font-size: 20px; letter-spacing: -0.02em; color: ${FAE.text}; }

/* ── Rejilla de la portada: una columna en el teléfono, dos en escritorio ── */
.jg-rejilla { display: grid; gap: 18px; grid-template-columns: minmax(0, 1fr); align-items: start; }
@media (min-width: 900px) { .jg-rejilla { grid-template-columns: minmax(0, 1.25fr) minmax(0, 1fr); } }
.jg-col { display: flex; flex-direction: column; gap: 18px; min-width: 0; }

/* ── Tarjetas ─────────────────────────────────────────────────────────── */
.jg-tarjeta { position: relative; border-radius: 28px; padding: clamp(16px, 3vw, 24px);
  background: linear-gradient(180deg, rgba(248,249,250,.085), rgba(248,249,250,.035));
  border: 1px solid rgba(248,249,250,.13); box-shadow: 0 6px 0 rgba(3,8,16,.45), 0 24px 44px -26px rgba(0,0,0,.7); }
.jg-hoy-tarjeta { overflow: hidden; isolation: isolate; padding: clamp(18px, 3.4vw, 28px);
  background:
    radial-gradient(120% 80% at 100% 0%, rgba(var(--m), .42), transparent 60%),
    radial-gradient(90% 70% at 0% 100%, rgba(42,157,143,.28), transparent 65%),
    linear-gradient(180deg, #1B2C55, #12203F 60%, #0F1C34);
  border: 1.5px solid rgba(var(--m), .55); }
.jg-hoy-tarjeta::after { content: ""; position: absolute; inset: 0; z-index: -1; opacity: .35; pointer-events: none;
  background-image: radial-gradient(rgba(255,255,255,.22) 1px, transparent 1.4px); background-size: 18px 18px;
  -webkit-mask-image: linear-gradient(200deg, #000, transparent 55%); mask-image: linear-gradient(200deg, #000, transparent 55%); }

/* ── Las materias (pestañas gordas) ───────────────────────────────────── */
.jg-materias { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 8px; }
.jg-materia { all: unset; box-sizing: border-box; cursor: pointer; display: inline-flex; align-items: center; justify-content: center; gap: 6px; min-width: 0; white-space: nowrap;
  min-height: 42px; padding: 0 10px; border-radius: 999px; font-family: Sora, sans-serif; font-weight: 700; font-size: 13.5px;
  color: rgba(248,249,250,.82); background: rgba(6,12,22,.35); border: 1.5px solid rgba(248,249,250,.14);
  transition: transform .15s ease, background .2s ease, border-color .2s ease; }
.jg-materia:hover { border-color: rgba(var(--m), .7); }
.jg-materia[aria-pressed="true"] { color: #0E1B2E; background: rgb(var(--m)); border-color: rgb(var(--m)); box-shadow: 0 4px 0 rgba(var(--m), .45); }
.jg-materia:focus-visible { outline: 3px solid #9FB4FF; outline-offset: 2px; }
.jg-materia i { font-style: normal; }
@media (max-width: 400px) { .jg-materia { font-size: 13px; padding: 0 6px; } .jg-materia i { display: none; } }
.jg-hoy-mascota { width: 96px; flex-shrink: 0; }
@media (max-width: 360px) { .jg-hoy-mascota { width: 72px; } }

/* ── Pastillas ────────────────────────────────────────────────────────── */
.jg-pastillas { display: flex; gap: 8px; flex-wrap: wrap; align-items: center; }
.jg-pastilla { display: inline-flex; align-items: center; gap: 6px; min-height: 30px; padding: 0 12px; border-radius: 999px;
  font-family: Sora, sans-serif; font-size: 12.5px; font-weight: 700; color: ${FAE.text}; white-space: nowrap;
  background: rgba(6,12,22,.55); border: 1px solid rgba(248,249,250,.14); font-variant-numeric: tabular-nums; }
.jg-pastilla--oro { color: #2A1A00; background: linear-gradient(180deg, #FFE08A, #E9B949); border-color: transparent; }
.jg-pastilla--teal { color: #06202A; background: linear-gradient(180deg, #5BD3C3, ${FAE.teal}); border-color: transparent; }

/* ── Botón de juego: grueso, con canto, se hunde ─────────────────────── */
.jg-boton { all: unset; box-sizing: border-box; cursor: pointer; display: inline-flex; align-items: center; justify-content: center; gap: 8px;
  min-height: 54px; padding: 0 26px; border-radius: 18px; font-family: Sora, sans-serif; font-weight: 800; font-size: 16px; letter-spacing: -0.01em;
  color: #2A1A00; background: linear-gradient(180deg, #FFE08A, #E9B949); box-shadow: 0 5px 0 #A9791C, 0 14px 26px -10px rgba(233,185,73,.7);
  transition: transform .12s ease, box-shadow .12s ease; text-align: center; }
.jg-boton:hover { transform: translateY(-1px); }
.jg-boton:active { transform: translateY(4px); box-shadow: 0 1px 0 #A9791C, 0 6px 14px -8px rgba(233,185,73,.6); }
.jg-boton:focus-visible { outline: 3px solid #9FB4FF; outline-offset: 3px; }
.jg-boton[disabled] { cursor: default; opacity: .55; transform: none; }
.jg-boton--teal { color: #06202A; background: linear-gradient(180deg, #5BD3C3, ${FAE.teal}); box-shadow: 0 5px 0 #17665C, 0 14px 26px -10px rgba(42,157,143,.7); }
.jg-boton--teal:active { box-shadow: 0 1px 0 #17665C; }
.jg-boton--suave { color: ${FAE.text}; background: rgba(248,249,250,.08); box-shadow: 0 4px 0 rgba(3,8,16,.55); border: 1px solid rgba(248,249,250,.16); }
.jg-boton--suave:active { box-shadow: 0 1px 0 rgba(3,8,16,.55); }
.jg-boton--chico { min-height: 44px; padding: 0 16px; font-size: 14px; border-radius: 14px; }
.jg-boton--ancho { width: 100%; }
.jg-enlace { all: unset; cursor: pointer; font-family: Sora, sans-serif; font-weight: 700; font-size: 13.5px; color: #9FB4FF; display: inline-flex; align-items: center; gap: 4px; min-height: 44px; }
.jg-enlace:hover { color: #C7D3FF; }
.jg-enlace:focus-visible { outline: 3px solid #9FB4FF; outline-offset: 2px; border-radius: 6px; }

/* ── Caritas apiladas ─────────────────────────────────────────────────── */
.jg-pila { display: inline-flex; align-items: center; }
.jg-pila > * + * { margin-left: -12px; }
.jg-pila .amg-carita { box-shadow: 0 0 0 2.5px #12203F, 0 0 0 4px rgba(var(--tono), .6); }

/* ── El podio de barras ───────────────────────────────────────────────── */
.jg-podio { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); align-items: end; gap: clamp(6px, 2vw, 14px); padding-top: 8px; }
.jg-barra-col { display: flex; flex-direction: column; align-items: center; min-width: 0; }
.jg-barra { position: relative; width: 100%; border-radius: 22px 22px 10px 10px; display: flex; justify-content: center;
  padding-top: 10px; transform-origin: 50% 100%; animation: jg-sube .7s cubic-bezier(.3,.9,.4,1) both; }
.jg-barra b { font-family: Sora, sans-serif; font-weight: 800; font-size: clamp(22px, 6vw, 34px); color: rgba(14,27,46,.85); line-height: 1; }
.jg-barra--1 { background: linear-gradient(180deg, #FFE08A, #E9B949); box-shadow: inset 0 -10px 0 rgba(0,0,0,.08); }
.jg-barra--2 { background: linear-gradient(180deg, #E3ECF8, ${FAE.node}); box-shadow: inset 0 -10px 0 rgba(0,0,0,.08); }
.jg-barra--3 { background: linear-gradient(180deg, #5BD3C3, ${FAE.teal}); box-shadow: inset 0 -10px 0 rgba(0,0,0,.08); }
.jg-barra-nombre { margin: 6px 0 2px; max-width: 100%; font-family: Sora, sans-serif; font-weight: 800; font-size: 13.5px; color: ${FAE.text};
  overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.jg-barra-col .jg-pastilla { margin-bottom: 8px; }
@keyframes jg-sube { from { transform: scaleY(.15); opacity: 0; } to { transform: none; opacity: 1; } }

/* ── Filas de una tabla ───────────────────────────────────────────────── */
.jg-filas { list-style: none; margin: 0; padding: 0; display: flex; flex-direction: column; gap: 8px; }
.jg-fila { display: flex; align-items: center; gap: 12px; padding: 10px 12px; border-radius: 18px;
  background: rgba(6,12,22,.38); border: 1px solid rgba(248,249,250,.1); }
.jg-fila--yo { background: linear-gradient(90deg, rgba(42,157,143,.32), rgba(42,157,143,.12)); border-color: rgba(91,211,195,.55); }
.jg-pos { width: 30px; flex-shrink: 0; text-align: center; font-family: Sora, sans-serif; font-weight: 800; font-size: 15px; color: rgba(248,249,250,.6); font-variant-numeric: tabular-nums; }
.jg-fila-nombre { flex: 1 1 auto; min-width: 0; }
.jg-fila-nombre b { display: block; font-family: Sora, sans-serif; font-size: 14.5px; color: ${FAE.text}; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.jg-fila-nombre > span { display: block; font-size: 12.5px; color: rgba(248,249,250,.62); overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.jg-fila-cara { flex-shrink: 0; display: inline-flex; }
@media (max-width: 400px) {
  .jg-fila { gap: 8px; padding: 9px 10px; }
  .jg-pos { width: 18px; font-size: 14px; }
  .jg-fila-cara { transform: scale(.85); margin: 0 -3px; }
  .jg-fila .jg-pastilla { padding-left: 9px; padding-right: 9px; font-size: 12px; }
}
@media (max-width: 360px) { .jg-fila-cara { display: none; } }
.jg-yo { display: inline-block; margin-left: 6px; padding: 1px 7px; border-radius: 999px; font-size: 10.5px; font-weight: 800; letter-spacing: .06em;
  color: #06202A; background: #5BD3C3; vertical-align: 2px; }

/* ── Tarjeta de parche (como las de playus) ───────────────────────────── */
.jg-parche { all: unset; box-sizing: border-box; cursor: pointer; display: flex; flex-direction: column; gap: 12px; width: 100%;
  padding: 16px; border-radius: 22px; background: linear-gradient(135deg, rgba(111,134,255,.22), rgba(248,249,250,.04));
  border: 1.5px solid rgba(159,180,255,.3); box-shadow: 0 5px 0 rgba(3,8,16,.5); transition: transform .14s ease, box-shadow .14s ease; }
.jg-parche:hover { transform: translateY(-2px); }
.jg-parche:active { transform: translateY(3px); box-shadow: 0 2px 0 rgba(3,8,16,.5); }
.jg-parche:focus-visible { outline: 3px solid #9FB4FF; outline-offset: 3px; }
.jg-parche-nombre { margin: 0; font-family: Sora, sans-serif; font-weight: 800; font-size: 17px; color: ${FAE.text}; overflow-wrap: anywhere; }

/* ── Campos ───────────────────────────────────────────────────────────── */
.jg-campo { width: 100%; min-height: 52px; padding: 0 16px; border-radius: 16px; border: 1.5px solid rgba(248,249,250,.2);
  background: rgba(6,12,22,.45); color: ${FAE.text}; font-family: Sora, sans-serif; font-weight: 700; font-size: 16px; }
.jg-campo:focus { outline: none; border-color: #9FB4FF; box-shadow: 0 0 0 3px rgba(159,180,255,.25); }
.jg-campo--codigo { letter-spacing: .22em; text-align: center; font-size: 22px; font-variant-numeric: tabular-nums; }

/* ── El caso en juego ─────────────────────────────────────────────────── */
.jg-progreso { display: flex; gap: 6px; }
.jg-progreso span { flex: 1; height: 8px; border-radius: 999px; background: rgba(248,249,250,.14); }
.jg-progreso span[data-e="bien"] { background: ${FAE.teal}; }
.jg-progreso span[data-e="mal"] { background: ${FAE.coral}; }
.jg-progreso span[data-e="actual"] { background: #9FB4FF; }
.jg-cuadros { font-size: 26px; letter-spacing: 4px; }
.jg-puntos-grandes { font-family: Sora, sans-serif; font-weight: 800; font-size: clamp(56px, 16vw, 88px); line-height: .9; letter-spacing: -0.04em;
  background: linear-gradient(180deg, #FFE9A8, #E9B949); -webkit-background-clip: text; background-clip: text; color: transparent; }
.jg-sube-pts { display: inline-block; font-family: Sora, sans-serif; font-weight: 800; font-size: 20px; animation: jg-pop .45s cubic-bezier(.3,.9,.4,1) both; }
@keyframes jg-pop { from { transform: scale(.6) translateY(6px); opacity: 0; } to { transform: none; opacity: 1; } }
.jg-entra { animation: jg-entra .38s cubic-bezier(.3,.9,.4,1) both; }
@keyframes jg-entra { from { transform: translateY(10px); opacity: 0; } to { transform: none; opacity: 1; } }

/* ── Laureles de la temporada ─────────────────────────────────────────── */
.jg-temporada { display: flex; align-items: center; justify-content: center; gap: 10px; text-align: center; }
.jg-temporada svg { flex-shrink: 0; }

@media (prefers-reduced-motion: reduce) {
  .jg-barra, .jg-sube-pts, .jg-entra { animation: none; }
  .jg-boton, .jg-parche, .jg-materia { transition: none; }
}
`;
