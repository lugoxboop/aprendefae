import { FAE } from "../theme.js";

/*
 * Estilo de la portada nueva (prueba). Va como texto JS, igual que CSS_PERFIL y
 * CSS_RESUMEN, porque el cargador de pruebas no importa .css. Colores: solo los
 * de la plataforma — navy de fondo, el cristal de las tarjetas, el tono de
 * cada materia (--tono, de TarjetaTema) y el ámbar, el teal y el coral de FAE.
 */
const SUAVE = "#A8B6C8";
const CRISTAL = "rgba(248,249,250,0.055)";
const BORDE = "rgba(248,249,250,0.14)";

export const CSS_PORTADA_NUEVA = `
.pn { position: relative; min-height: 100vh; font-family: Inter, sans-serif; overflow: hidden; }
.pn-marco { position: relative; z-index: 2; max-width: 1240px; margin: 0 auto; padding: clamp(18px, 3vh, 30px) 16px 34px; }
.pn-logo { display: flex; justify-content: flex-end; min-height: 48px; align-items: center; }
.pn-ceja { margin: 0 0 6px; font-family: Sora, sans-serif; font-weight: 700; font-size: 11px; letter-spacing: .14em; text-transform: uppercase; color: ${SUAVE}; }
.pn-ceja--tono { color: var(--tono-claro); }
.pn-tarjeta { background: ${CRISTAL}; border: 1px solid ${BORDE}; border-radius: 20px; backdrop-filter: blur(10px); -webkit-backdrop-filter: blur(10px); padding: 18px; }

/* ── La rejilla: una columna en el teléfono, tres en el computador ── */
.pn-espera { min-height: 100vh; }
.pn-rejilla { display: grid; grid-template-columns: minmax(0, 1fr); gap: 16px; margin-top: 14px; }
.pn-saludo { order: 1; } .pn-materias { order: 2; } .pn-camino { order: 3; } .pn-lado { order: 4; }
.pn-lado { display: grid; gap: 16px; align-content: start; }
@media (max-width: 979px) { .pn-solo-pc { display: none !important; } }
@media (min-width: 680px) and (max-width: 979px) { .pn-lado { grid-template-columns: 1fr 1fr; } }
@media (min-width: 980px) {
  .pn-marco { padding-left: 24px; padding-right: 24px; }
  .pn-rejilla { grid-template-columns: 196px minmax(0, 1fr) 290px; grid-template-rows: auto 1fr; gap: 20px; margin-top: 22px; align-items: start; }
  .pn-materias { grid-column: 1; grid-row: 1 / span 2; position: sticky; top: 96px; }
  .pn-saludo { grid-column: 2; grid-row: 1; }
  .pn-camino { grid-column: 2; grid-row: 2; }
  .pn-lado { grid-column: 3; grid-row: 1 / span 2; }
  .pn-solo-movil { display: none !important; }
}

/* ── Materias: fichas que se deslizan (teléfono) / barra lateral (computador) ── */
.pn-fichas { display: flex; gap: 8px; overflow-x: auto; scrollbar-width: none; margin: 0 -16px; padding: 2px 16px 4px; }
.pn-fichas::-webkit-scrollbar { display: none; }
.pn-ficha { flex: 0 0 auto; display: inline-flex; align-items: center; gap: 8px; min-height: 44px; padding: 0 16px; border-radius: 999px; border: 1px solid ${BORDE}; background: ${CRISTAL}; color: ${FAE.text}; font: 600 14px Sora, sans-serif; cursor: pointer; transition: background .18s ease, border-color .18s ease, transform .18s ease; }
.pn-ficha:hover { border-color: rgba(var(--tono-rgb), .6); }
.pn-ficha[data-activa] { background: rgba(var(--tono-rgb), .16); border-color: var(--tono); box-shadow: 0 0 0 3px rgba(var(--tono-rgb), .14); }
.pn-ficha-punto { width: 9px; height: 9px; border-radius: 50%; background: var(--tono); box-shadow: 0 0 10px rgba(var(--tono-rgb), .8); }
.pn-ficha-cuenta { margin-left: auto; font: 600 12px Inter, sans-serif; color: ${SUAVE}; }
@media (max-width: 979px) {
  .pn-fichas { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 6px; margin: 0; padding: 0; overflow: visible; }
  .pn-ficha { justify-content: center; padding: 0 8px; min-width: 0; }
  .pn-ficha-nombre { overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
}
@media (max-width: 399px) { .pn-ficha { font-size: 13.5px; gap: 6px; padding: 0 4px; } .pn-ficha-punto { width: 7px; height: 7px; } }
@media (max-width: 339px) { .pn-ficha-punto { display: none; } }
.pn-fp { margin: 14px 4px 0; font: 700 13px Sora, sans-serif; color: ${SUAVE}; }
@media (min-width: 980px) {
  .pn-materias { background: ${CRISTAL}; border: 1px solid ${BORDE}; border-radius: 20px; padding: 16px 12px; backdrop-filter: blur(10px); -webkit-backdrop-filter: blur(10px); }
  .pn-materias .pn-ceja { padding: 0 6px; }
  .pn-fichas { flex-direction: column; margin: 0; padding: 0; overflow: visible; gap: 6px; }
  .pn-ficha { border-radius: 12px; width: 100%; padding: 0 12px; border-color: transparent; background: transparent; }
  .pn-ficha[data-activa] { box-shadow: none; }
}

/* ── Arriba: la mascota y su frase ── */
.pn-saludo { display: flex; flex-direction: column; align-items: center; text-align: center; gap: 4px; }
.pn-mascota { position: relative; width: 150px; height: 140px; display: grid; place-items: center; }
.pn-mascota-luz { position: absolute; inset: -18px -30px -6px; border-radius: 50%; background: radial-gradient(closest-side, rgba(var(--tono-rgb), .30), rgba(var(--tono-rgb), 0)); transition: background .4s ease; }
.pn-mascota > :not(.pn-mascota-luz) { position: relative; }
.pn-saludo-texto { display: flex; flex-direction: column; align-items: center; gap: 12px; width: 100%; max-width: 460px; }
.pn-globo { position: relative; margin: 6px 0 0; padding: 14px 18px; background: rgba(248,249,250,0.94); color: ${FAE.bg}; border-radius: 18px; font: 700 clamp(16px, 4.6vw, 19px)/1.3 Sora, sans-serif; letter-spacing: -.01em; box-shadow: 0 12px 30px rgba(0,0,0,.28); }
/* Alto fijo de 3 líneas en el teléfono: si la frase cambia de largo, nada de abajo salta. */
@media (max-width: 979px) { .pn-globo { box-sizing: border-box; width: 100%; min-height: calc(1.3em * 3 + 28px); display: flex; align-items: center; justify-content: center; } }
.pn-globo::before { content: ""; position: absolute; top: -8px; left: 50%; width: 16px; height: 16px; margin-left: -8px; background: inherit; border-radius: 3px; transform: rotate(45deg); }
.pn-botones { display: flex; flex-wrap: wrap; justify-content: center; gap: 10px; }
.pn-boton-vamos, .pn-boton-cristal, .pn-boton-sala, .pn-boton-continuar { display: inline-flex; align-items: center; justify-content: center; gap: 8px; min-height: 48px; padding: 0 22px; border-radius: 999px; font: 700 16px Sora, sans-serif; cursor: pointer; border: 0; transition: transform .18s ease, box-shadow .18s ease, background .18s ease; white-space: nowrap; }
.pn-boton-vamos { background: ${FAE.ambar}; color: ${FAE.bg}; box-shadow: 0 10px 26px rgba(233,196,106,.30); }
.pn-boton-vamos:hover { transform: translateY(-1px); box-shadow: 0 14px 30px rgba(233,196,106,.40); }
.pn-boton-vamos svg { transition: transform .18s ease; } .pn-boton-vamos:hover svg { transform: translateX(3px); }
.pn-boton-cristal { background: ${CRISTAL}; color: ${FAE.text}; border: 1px solid ${BORDE}; font-size: 15px; padding: 0 18px; }
.pn-boton-cristal:hover { background: rgba(248,249,250,.1); }
.pn-racha { display: flex; align-items: center; gap: 10px; font-size: 13px; color: ${SUAVE}; }
.pn-racha-puntos { display: inline-flex; gap: 5px; }
.pn-racha-puntos i { width: 11px; height: 11px; border-radius: 50%; border: 1.5px solid rgba(248,249,250,.28); }
.pn-racha-puntos i[data-lleno] { background: ${FAE.coral}; border-color: ${FAE.coral}; box-shadow: 0 0 8px rgba(231,111,81,.6); }
.pn-racha-texto { display: inline-flex; align-items: center; gap: 4px; }
.pn-racha-texto svg { color: ${FAE.coral}; }
@media (min-width: 980px) {
  .pn-saludo { flex-direction: row; text-align: left; gap: 22px; padding: 6px 8px 0; }
  .pn-saludo-texto { align-items: flex-start; max-width: none; }
  .pn-globo::before { top: 50%; left: -7px; margin: -8px 0 0; }
  .pn-globo { margin: 0; box-sizing: border-box; min-height: calc(1.3em * 2 + 28px); display: flex; align-items: center; }
  .pn-botones { justify-content: flex-start; }
}

/* ── Centro: el camino ── */
.pn-camino { background: ${CRISTAL}; border: 1px solid ${BORDE}; border-radius: 22px; backdrop-filter: blur(10px); -webkit-backdrop-filter: blur(10px); padding: 20px 18px 16px; box-shadow: inset 0 1px 0 rgba(var(--tono-rgb), .35); }
.pn-camino-cab { display: flex; flex-direction: column; gap: 12px; margin-bottom: 14px; }
.pn-titulo { margin: 0; font: 800 clamp(22px, 6vw, 30px)/1.12 Sora, sans-serif; letter-spacing: -.02em; color: ${FAE.text}; }
.pn-sub { margin: 4px 0 0; font-size: 14px; color: ${SUAVE}; }
.pn-avance { display: block; height: 6px; border-radius: 999px; background: rgba(248,249,250,.1); overflow: hidden; }
.pn-avance span { display: block; height: 100%; border-radius: inherit; background: linear-gradient(90deg, var(--tono), var(--tono-claro)); transition: width .5s cubic-bezier(.3,.9,.4,1); }

.pn-ruta { list-style: none; margin: 0; padding: 0; position: relative; }
.pn-ruta::before { content: ""; position: absolute; left: 17px; top: 18px; bottom: 18px; width: 2px; background: rgba(248,249,250,.14); }
.pn-paso { position: relative; }
.pn-nodo-boton { display: flex; align-items: center; gap: 12px; width: 100%; min-height: 48px; padding: 6px 0; background: none; border: 0; color: ${FAE.text}; font: inherit; text-align: left; cursor: pointer; }
.pn-nodo-boton--quieto { cursor: default; }
.pn-nodo { position: relative; flex: 0 0 auto; width: 36px; height: 36px; border-radius: 50%; display: grid; place-items: center; font: 700 14px Sora, sans-serif; color: ${SUAVE}; background: ${FAE.bg}; border: 2px solid rgba(248,249,250,.24); transition: transform .18s ease; }
.pn-nodo-boton:hover .pn-nodo { transform: scale(1.08); }
.pn-paso-nombre { font: 600 15px Sora, sans-serif; color: ${SUAVE}; }
.pn-paso[data-estado="hecho"] .pn-nodo { background: var(--tono); border-color: var(--tono); color: ${FAE.bg}; }
.pn-paso[data-estado="hecho"] .pn-paso-nombre { color: ${FAE.text}; }
.pn-paso[data-estado="hecho"]:not(.pn-meta)::after { content: ""; position: absolute; left: 17px; top: 42px; height: calc(100% - 30px); width: 2px; background: var(--tono); }
.pn-paso[data-sugerido] .pn-nodo { border-color: var(--tono); color: ${FAE.text}; border-width: 3px; box-shadow: 0 0 0 5px rgba(var(--tono-rgb), .18), 0 0 18px rgba(var(--tono-rgb), .55); animation: pn-late 2.4s ease-in-out infinite; }
.pn-paso[data-sugerido] .pn-paso-nombre { color: ${FAE.text}; }
.pn-nodo--meta { border-radius: 9px; transform: rotate(45deg) scale(.86); border-color: rgba(233,196,106,.6); color: ${FAE.ambar}; }
.pn-nodo--meta svg { transform: rotate(-45deg); }
.pn-meta[data-estado="hecho"] .pn-nodo--meta { background: ${FAE.ambar}; border-color: ${FAE.ambar}; color: ${FAE.bg}; }
.pn-nodo-boton:hover .pn-nodo--meta { transform: rotate(45deg) scale(.86); }
@keyframes pn-late { 0%, 100% { box-shadow: 0 0 0 5px rgba(var(--tono-rgb), .18), 0 0 18px rgba(var(--tono-rgb), .5); } 50% { box-shadow: 0 0 0 8px rgba(var(--tono-rgb), .10), 0 0 26px rgba(var(--tono-rgb), .7); } }

.pn-sigue { display: flex; flex-direction: column; gap: 14px; margin: 4px 0 10px 48px; padding: 16px; border-radius: 16px; background: linear-gradient(140deg, rgba(var(--tono-rgb), .16), rgba(var(--tono-rgb), .04)); border: 1px solid rgba(var(--tono-rgb), .45); }
.pn-sigue .pn-ceja { margin-bottom: 4px; }
.pn-sigue-titulo { margin: 0; font: 800 19px/1.2 Sora, sans-serif; color: ${FAE.text}; }
.pn-sigue-cuenta { margin: 6px 0 0; display: flex; flex-wrap: wrap; gap: 4px 14px; font-size: 13px; color: ${SUAVE}; }
.pn-boton-continuar { align-self: flex-start; background: var(--tono); color: ${FAE.bg}; min-height: 44px; font-size: 15px; padding: 0 18px; box-shadow: 0 8px 20px rgba(var(--tono-rgb), .3); }
.pn-boton-continuar:hover { transform: translateY(-1px); }
.pn-boton-continuar svg { transition: transform .18s ease; } .pn-boton-continuar:hover svg { transform: translateX(3px); }

@media (min-width: 980px) {
  .pn-camino { padding: 24px 24px 20px; }
  .pn-camino-cab { flex-direction: row; align-items: flex-end; justify-content: space-between; }
  .pn-avance { width: 180px; margin-bottom: 8px; }
  .pn-ruta { display: grid; grid-auto-flow: column; grid-auto-columns: minmax(0, 1fr); gap: 4px; margin-top: 8px; }
  .pn-ruta::before { left: 6%; right: 6%; top: 24px; bottom: auto; width: auto; height: 2px; }
  .pn-paso[data-estado="hecho"]:not(.pn-meta)::after { left: 50%; top: 24px; width: 100%; height: 2px; }
  .pn-nodo-boton { flex-direction: column; gap: 8px; text-align: center; padding: 6px 2px; }
  .pn-paso-nombre { font-size: 13px; line-height: 1.25; }
  .pn-sigue { flex-direction: row; align-items: center; justify-content: space-between; margin: 16px 0 0; padding: 18px 20px; }
  .pn-boton-continuar { align-self: center; }
}

/* ── A un lado: compañía y la prueba ── */
.pn-social { display: flex; flex-direction: column; gap: 12px; }
.pn-social-texto { margin: 0; font-size: 14px; line-height: 1.45; color: ${SUAVE}; }
.pn-amigos { display: flex; align-items: center; gap: 12px; }
.pn-amigos-caras { display: inline-flex; }
.pn-cara { width: 42px; height: 42px; border-radius: 50%; overflow: hidden; display: grid; place-items: center; background: rgba(248,249,250,.1); border: 2px solid ${FAE.bg}; margin-left: -10px; }
.pn-cara:first-child { margin-left: 0; }
.pn-amigos-texto { font-size: 14px; color: ${FAE.text}; line-height: 1.35; }
.pn-social-botones { display: flex; flex-wrap: wrap; gap: 8px; }
.pn-boton-sala { background: ${FAE.teal}; color: #fff; box-shadow: 0 10px 24px rgba(42,157,143,.3); flex: 1 1 auto; }
.pn-boton-sala:hover { transform: translateY(-1px); background: #31AE9F; }
.pn-social-botones .pn-boton-cristal { flex: 1 1 auto; }

.pn-tarjeta-boton-envoltura { display: grid; }
.pn-dato { display: block; width: 100%; text-align: left; color: ${FAE.text}; font: inherit; cursor: pointer; transition: border-color .18s ease, transform .18s ease; }
.pn-dato:hover { border-color: rgba(233,196,106,.55); transform: translateY(-1px); }
.pn-dato-fila { display: flex; align-items: flex-end; justify-content: space-between; gap: 12px; }
.pn-dato-cifra { display: block; font: 800 46px/1 Sora, sans-serif; letter-spacing: -.03em; color: ${FAE.ambar}; }
.pn-dato-texto { margin: 8px 0 0; font-size: 13px; line-height: 1.4; color: ${SUAVE}; }
.pn-barras { flex: 0 0 auto; display: flex; align-items: flex-end; gap: 5px; height: 62px; padding-bottom: 2px; border-bottom: 1px solid rgba(248,249,250,.2); }
.pn-barras i { width: 11px; border-radius: 3px 3px 0 0; background: rgba(248,249,250,.22); transform-origin: bottom; animation: pn-barra .7s cubic-bezier(.3,.9,.4,1) backwards; }
.pn-barras i:nth-child(2) { animation-delay: .08s; } .pn-barras i:nth-child(3) { animation-delay: .16s; } .pn-barras i:nth-child(4) { animation-delay: .24s; }
.pn-barras i[data-clave] { background: ${FAE.ambar}; box-shadow: 0 0 12px rgba(233,196,106,.5); }
@keyframes pn-barra { from { transform: scaleY(0); } to { transform: scaleY(1); } }
.pn-dato-ver { display: inline-flex; align-items: center; gap: 2px; margin-top: 12px; font: 600 13px Sora, sans-serif; color: ${FAE.ambar}; }

/* ── Pie ── */
.pn-pie { display: flex; flex-direction: column; align-items: center; gap: 14px; margin: 40px 0 24px; text-align: center; }
.pn-volver { border: 1px dashed rgba(248,249,250,.3); background: transparent; color: ${SUAVE}; font: 500 12.5px Inter, sans-serif; border-radius: 999px; padding: 10px 16px; min-height: 44px; cursor: pointer; }
.pn-volver:hover { color: ${FAE.text}; border-color: rgba(248,249,250,.6); }

.pn-camino-cambia { animation: pn-cambia .32s cubic-bezier(.3,.9,.4,1) backwards; }
.pn-globo { animation: pn-pop .26s cubic-bezier(.3,.9,.4,1) backwards; }
/* Nunca desde 0: al cambiar de materia el contenido se renueva sin que la tarjeta desaparezca. */
@keyframes pn-cambia { from { opacity: .45; transform: translateY(6px); } to { opacity: 1; transform: none; } }
@keyframes pn-pop { from { opacity: .55; transform: scale(.97); } to { opacity: 1; transform: none; } }

/* En el teléfono, sin desenfoque de fondo en las tarjetas: sobre el navy casi no
   se nota y es caro de pintar; con él, al bajar rápido a 320 px se veía un
   cuadro sin pintar donde va «En compañía» (verificador, 2.ª revisión). */
@media (max-width: 979px) {
  .pn-tarjeta, .pn-camino { backdrop-filter: none; -webkit-backdrop-filter: none; background: rgba(23,36,58,0.72); }
}

@media (prefers-reduced-motion: reduce) {
  .pn-paso[data-sugerido] .pn-nodo, .pn-barras i, .pn-camino-cambia, .pn-globo { animation: none; }
  .pn *, .pn *::before, .pn *::after { transition: none !important; }
}
`;
