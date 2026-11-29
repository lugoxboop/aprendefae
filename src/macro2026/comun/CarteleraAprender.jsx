/*
 * ═══════════════════════════════════════════════════════════════════════════
 * LA CARTELERA DE APRENDER (rediseño, Mateo 28-nov-2026)
 *
 * «Es una lista de videos; puede ser mucho mejor, más amena, sencilla y
 * dinámica, al estilo AprendeFAE.» La lista numerada de filas iguales («TODAS
 * LAS PIEZAS») se cambia por una cartelera tipo temporada, la misma para
 * Macroeconomía (IndiceAprender.jsx) y Gestión de Proyectos (TemaGP.jsx):
 *
 *   1. Cabecera: tema, cuántos episodios y cuánto duran, y un anillo de avance
 *      («3/19»). Es avance de lectura, no puntaje: sin FP, sin rachas.
 *   2. EL QUE SIGUE, en grande: la primera pieza sin ver, con su póster o su
 *      escena, el número de episodio y un botón de play que late tres veces.
 *   3. Los episodios en ESTANTES por capítulo: tarjetas verticales como las de
 *      un reel (póster, número, duración, ✓ Visto). En el celular el estante se
 *      desliza de lado y asoma la siguiente; desde 600 px es una cuadrícula.
 *      Lo que aún no llega va al final de su estante, con candado.
 *   4. Temporada completa: al verlo todo, una franja lo celebra.
 *   5. El puente a los retos: «Ahora, a practicar».
 *
 * Una pieza llega ya traducida (cada materia la arma a su manera):
 *   { id, nombre, grupo, tipo: "video"|"interactiva"|"simulador",
 *     poster?, foco?, segundos?, fondo?, mascota?, cielo?: [arriba, abajo],
 *     rol?, texto?, accion? }
 * El nombre «Concepto: Historia» (así se llaman las de Gestión) se parte en
 * dos: la historia es el título y el concepto va debajo, más pequeño.
 *
 * «Visto» se recuerda SOLO en este dispositivo (localStorage), bajo la clave
 * de cada materia: comodidad del estudiante, no dato suyo. No va al servidor,
 * no da FP, y si el navegador no deja guardar todo se ve pendiente y nada se
 * rompe.
 *
 * Movimiento (Modern Web Guidance): entrada escalonada de 280 ms, solo
 * transform y opacity, una vez; el play late 3 veces y para. El escalón va con
 * --i en línea (respaldo de sibling-index(), que no es Baseline amplio). Con
 * movimiento reducido, nada se mueve. scroll-snap y line-clamp: Baseline
 * ampliamente disponible.
 * ═══════════════════════════════════════════════════════════════════════════
 */
import { useEffect, useState } from "react";
import { BORDE, FONDO, INK, INK_2, SUPERFICIE, SUPERFICIE_2, TINTA_SOBRE_COLOR } from "./colores-da.js";

/* ─── «Visto», en este dispositivo ─── */
export function leerVistas(clave) {
  try {
    const v = JSON.parse(window.localStorage.getItem(clave) ?? "[]");
    return new Set(Array.isArray(v) ? v : []);
  } catch {
    return new Set();
  }
}

export function guardarVista(clave, id) {
  try {
    const v = leerVistas(clave);
    v.add(id);
    window.localStorage.setItem(clave, JSON.stringify([...v]));
  } catch { /* sin almacenamiento: no se recuerda y no pasa nada */ }
}

export const duracion = (s) => `${Math.floor(s / 60)}:${String(Math.round(s % 60)).padStart(2, "0")}`;
const dos = (n) => String(n).padStart(2, "0");

/* «Temporal no es corto: El puente que dura cien años» → concepto + historia. */
export function partirNombre(nombre) {
  const k = nombre.indexOf(": ");
  if (k < 4 || k > nombre.length - 6) return { titulo: nombre, concepto: null };
  const historia = nombre.slice(k + 2);
  return { titulo: historia.charAt(0).toUpperCase() + historia.slice(1), concepto: nombre.slice(0, k) };
}

const CURVA = "cubic-bezier(.3,.9,.4,1)";

const CSS = `
/* El margen de abajo deja «A practicar» por encima del botón flotante de ayuda. */
.cart { --cart-acento: #f2c14e; display: grid; gap: 16px; padding-bottom: 76px; }
.cart button { font: inherit; color: inherit; text-align: left; cursor: pointer; touch-action: manipulation; -webkit-tap-highlight-color: transparent; }
.cart button:focus-visible { outline: 2px solid ${INK}; outline-offset: 3px; }
.cart-mono { font-family: var(--planck-font-mono, ui-monospace, monospace); font-variant-numeric: tabular-nums; }

.cart-entra { animation: cart-entra 280ms ${CURVA} both 1; animation-delay: calc(var(--i, 0) * 55ms); }
@keyframes cart-entra { from { opacity: 0; transform: translateY(10px); } to { opacity: 1; transform: none; } }

/* ── Cabecera ── */
.cart-cabeza { display: grid; grid-template-columns: minmax(0, 1fr) auto; align-items: center; gap: 12px; padding: 2px 2px 0; }
.cart-cabeza-txt { display: grid; gap: 6px; min-width: 0; }
.cart-ceja { margin: 0; font: 600 12px/16px var(--planck-font-mono, ui-monospace, monospace); letter-spacing: .1em; color: var(--cart-acento); }
.cart-titulo { margin: 0; font: 800 28px/32px var(--planck-font-sans, system-ui, sans-serif); letter-spacing: -.02em; color: ${INK}; overflow-wrap: anywhere; }
.cart-resumen { margin: 0; font-size: 14px; line-height: 20px; color: ${INK_2}; }
.cart-anillo { position: relative; width: 64px; height: 64px; flex: none; }
.cart-anillo svg { display: block; transform: rotate(-90deg); }
.cart-anillo-num { position: absolute; inset: 0; display: grid; place-items: center; align-content: center; gap: 0; text-align: center; color: ${INK}; }
.cart-anillo-num b { font: 800 17px/18px var(--planck-font-sans, system-ui, sans-serif); }
.cart-anillo-num span { font: 600 10px/12px var(--planck-font-mono, ui-monospace, monospace); color: ${INK_2}; letter-spacing: .04em; }

/* ── El que sigue ── */
.cart-sigue { display: block; width: 100%; padding: 0; border-radius: 20px; border: 1.5px solid var(--cart-acento); background: ${SUPERFICIE}; overflow: hidden; box-shadow: 0 16px 36px rgba(4, 10, 20, .5); transition: transform 280ms ${CURVA}; }
.cart-sigue:active { transform: scale(.985); }
@media (hover: hover) { .cart-sigue:hover { transform: translateY(-2px); } }
.cart-lienzo { position: relative; isolation: isolate; overflow: hidden; height: 200px; display: block; }
@media (min-width: 400px) { .cart-lienzo { height: 228px; } }
.cart-lienzo-img { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; z-index: -3; }
.cart-lienzo-velo { position: absolute; inset: 0; z-index: -1; background: linear-gradient(0deg, rgba(8, 16, 30, .9) 0%, rgba(8, 16, 30, .2) 48%, rgba(8, 16, 30, 0) 72%); }
.cart-lienzo-mascota { position: absolute; left: 12px; bottom: 0; height: 156px; width: auto; max-width: 62%; object-fit: contain; object-position: left bottom; z-index: -2; filter: drop-shadow(0 6px 10px rgba(0, 0, 0, .45)); }
.cart-lienzo-mascota[data-lado="der"] { left: auto; right: 10px; height: 172px; }
@media (min-width: 400px) { .cart-lienzo-mascota { height: 178px; } .cart-lienzo-mascota[data-lado="der"] { height: 196px; } }
.cart-sello { position: absolute; top: 10px; left: 10px; padding: 4px 10px; border-radius: 999px; background: var(--cart-acento); color: ${TINTA_SOBRE_COLOR}; font: 700 12px/16px var(--planck-font-mono, ui-monospace, monospace); letter-spacing: .08em; }
.cart-chip { display: inline-flex; align-items: center; gap: 5px; padding: 3px 9px; border-radius: 999px; background: rgba(8, 16, 30, .82); border: 1px solid ${BORDE}; color: ${INK}; font: 600 12px/16px var(--planck-font-mono, ui-monospace, monospace); font-variant-numeric: tabular-nums; white-space: nowrap; }
.cart-lienzo .cart-chip { position: absolute; top: 10px; right: 10px; }
.cart-play { position: absolute; right: 16px; bottom: 16px; width: 60px; height: 60px; border-radius: 50%; display: grid; place-items: center; background: var(--cart-acento); color: ${TINTA_SOBRE_COLOR}; box-shadow: 0 8px 20px rgba(0, 0, 0, .45); }
.cart-play svg { margin-left: 4px; }
.cart-play::after { content: ""; position: absolute; inset: 0; border-radius: 50%; border: 2px solid var(--cart-acento); opacity: 0; animation: cart-late 1.6s ease-out 600ms 3; }
@keyframes cart-late { 0% { transform: scale(1); opacity: .9; } 100% { transform: scale(1.55); opacity: 0; } }
.cart-sigue-cuerpo { display: grid; gap: 6px; padding: 12px 16px 16px; }
.cart-num { font: 600 12px/16px var(--planck-font-mono, ui-monospace, monospace); letter-spacing: .08em; color: ${INK_2}; }
.cart-sigue-nombre { font: 800 22px/27px var(--planck-font-sans, system-ui, sans-serif); letter-spacing: -.01em; color: ${INK}; overflow-wrap: anywhere; }
.cart-concepto { font: 600 14px/19px var(--planck-font-sans, system-ui, sans-serif); color: var(--cart-acento); overflow-wrap: anywhere; }
.cart-papel { font-size: 15px; line-height: 21px; color: ${INK_2}; }
.cart-papel b { display: block; font: 700 11px/14px var(--planck-font-mono, ui-monospace, monospace); letter-spacing: .1em; color: var(--cart-acento); margin-bottom: 1px; }
.cart-accion { justify-self: start; display: inline-flex; align-items: center; gap: 8px; min-height: 44px; margin-top: 6px; padding: 10px 18px; border-radius: 999px; background: ${INK}; color: ${TINTA_SOBRE_COLOR}; font: 700 15px/20px var(--planck-font-sans, system-ui, sans-serif); }

/* ── Temporada completa ── */
.cart-completa { position: relative; isolation: isolate; overflow: hidden; display: grid; grid-template-columns: minmax(0, 1fr) auto; align-items: end; gap: 8px; min-height: 104px; padding: 14px 8px 0 16px; border-radius: 18px; border: 1.5px solid var(--cart-acento); background: radial-gradient(120% 140% at 100% 100%, color-mix(in srgb, var(--cart-acento) 34%, transparent), transparent 60%), ${SUPERFICIE_2}; }
@supports not (background: color-mix(in srgb, red 50%, blue)) { .cart-completa { background: ${SUPERFICIE_2}; } }
.cart-completa-txt { display: grid; gap: 4px; padding-bottom: 14px; }
.cart-completa-t { font: 800 19px/24px var(--planck-font-sans, system-ui, sans-serif); color: ${INK}; }
.cart-completa-s { font-size: 14px; line-height: 19px; color: ${INK_2}; }
.cart-completa img { height: 104px; width: auto; display: block; filter: drop-shadow(0 6px 10px rgba(0, 0, 0, .45)); }

/* ── Los estantes ── */
.cart-estante { display: grid; gap: 10px; min-width: 0; }
.cart-estante-cabeza { display: grid; grid-template-columns: minmax(0, 1fr) auto; align-items: end; gap: 10px; padding: 0 2px; }
.cart-estante-t { margin: 0; font: 800 17px/22px var(--planck-font-sans, system-ui, sans-serif); color: ${INK}; overflow-wrap: anywhere; }
.cart-estante-t small { display: block; font: 600 11px/14px var(--planck-font-mono, ui-monospace, monospace); letter-spacing: .1em; color: var(--cart-acento); margin-bottom: 2px; }
.cart-estante-cuenta { display: inline-flex; align-items: center; gap: 6px; font: 600 12px/16px var(--planck-font-mono, ui-monospace, monospace); color: ${INK_2}; white-space: nowrap; }
.cart-estante-cuenta[data-completo="1"] { color: ${INK}; }
.cart-estante-barra { height: 4px; border-radius: 2px; background: ${BORDE}; overflow: hidden; margin: 0 2px; }
.cart-estante-barra span { display: block; height: 100%; border-radius: 2px; background: var(--cart-acento); }

/* En el celular, el estante se desliza de lado y sale hasta el borde. */
.cart-fila { list-style: none; margin: 0 -16px; padding: 2px 16px 10px; display: flex; gap: 12px; overflow-x: auto; overscroll-behavior-x: contain; scroll-snap-type: x mandatory; scroll-padding-inline: 16px; scrollbar-width: none; }
.cart-fila::-webkit-scrollbar { display: none; }
.cart-fila > li { flex: none; width: 138px; scroll-snap-align: start; display: flex; }
@media (min-width: 375px) { .cart-fila > li { width: 146px; } }
/* Un solo estante: cuadrícula de dos, para ver todo sin deslizar. */
.cart-fila[data-forma="cuadricula"] { margin: 0; padding: 2px 0 4px; display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 16px 12px; overflow: visible; }
.cart-fila[data-forma="cuadricula"] > li { width: auto; }
@media (min-width: 600px) {
  .cart-fila, .cart-fila[data-forma="cuadricula"] { margin: 0; padding: 2px 0 4px; display: grid; grid-template-columns: repeat(auto-fill, minmax(144px, 1fr)); overflow: visible; }
  .cart-fila > li { width: auto; }
}

.cart-ep { position: relative; display: flex; flex-direction: column; gap: 8px; width: 100%; padding: 0; border: 0; background: none; transition: transform 240ms ${CURVA}; }
.cart-ep:active { transform: scale(.97); }
@media (hover: hover) { .cart-ep:hover { transform: translateY(-3px); } }
.cart-ep-arte { position: relative; isolation: isolate; display: block; width: 100%; aspect-ratio: 4 / 5; border-radius: 14px; overflow: hidden; background: ${FONDO}; border: 1px solid rgba(244, 245, 247, .14); box-shadow: 0 8px 18px rgba(4, 10, 20, .4); }
.cart-ep[data-sigue="1"] .cart-ep-arte { border: 2px solid var(--cart-acento); box-shadow: 0 0 0 4px color-mix(in srgb, var(--cart-acento) 22%, transparent), 0 8px 18px rgba(4, 10, 20, .4); }
.cart-ep-arte img { position: absolute; display: block; }
.cart-ep-poster { inset: 0; width: 100%; height: 100%; object-fit: cover; z-index: -3; }
.cart-ep-mascota { left: 50%; bottom: -6px; height: 84%; width: auto; max-width: none; transform: translateX(-50%); z-index: -2; filter: drop-shadow(0 4px 6px rgba(0, 0, 0, .5)); }
.cart-ep-velo { position: absolute; inset: 0; z-index: -1; background: linear-gradient(0deg, rgba(8, 16, 30, .7) 0%, rgba(8, 16, 30, 0) 40%), linear-gradient(180deg, rgba(8, 16, 30, .55) 0%, rgba(8, 16, 30, 0) 30%); }
.cart-ep-n { position: absolute; top: 7px; left: 8px; font: 800 20px/22px var(--planck-font-sans, system-ui, sans-serif); color: ${INK}; text-shadow: 0 2px 6px rgba(0, 0, 0, .6); font-variant-numeric: tabular-nums; }
.cart-ep-arte .cart-chip { position: absolute; left: 7px; bottom: 7px; padding: 2px 7px; font-size: 11px; }
.cart-ep-play { position: absolute; right: 7px; bottom: 7px; width: 30px; height: 30px; border-radius: 50%; display: grid; place-items: center; background: rgba(8, 16, 30, .78); border: 1.5px solid ${INK}; }
.cart-ep-play svg { margin-left: 2px; }
.cart-ep-sigue { position: absolute; top: 8px; right: 7px; padding: 2px 7px; border-radius: 999px; background: var(--cart-acento); color: ${TINTA_SOBRE_COLOR}; font: 700 10px/14px var(--planck-font-mono, ui-monospace, monospace); letter-spacing: .08em; }
.cart-ep-visto { position: absolute; top: 7px; right: 7px; width: 26px; height: 26px; border-radius: 50%; display: grid; place-items: center; background: ${INK}; color: ${TINTA_SOBRE_COLOR}; box-shadow: 0 2px 6px rgba(0, 0, 0, .4); }
.cart-ep[data-visto="1"] .cart-ep-poster, .cart-ep[data-visto="1"] .cart-ep-mascota { opacity: .55; }
.cart-ep-txt { display: grid; gap: 3px; padding: 0 2px; }
.cart-ep-nombre { font: 700 14px/18px var(--planck-font-sans, system-ui, sans-serif); color: ${INK}; display: -webkit-box; -webkit-box-orient: vertical; -webkit-line-clamp: 3; line-clamp: 3; overflow: hidden; overflow-wrap: anywhere; }
.cart-ep-concepto { font-size: 12px; line-height: 16px; color: ${INK_2}; display: -webkit-box; -webkit-box-orient: vertical; -webkit-line-clamp: 2; line-clamp: 2; overflow: hidden; overflow-wrap: anywhere; }

/* Lo que aún no llega: misma silueta, con candado. */
.cart-pronto { display: flex; flex-direction: column; gap: 8px; width: 100%; }
.cart-pronto-arte { position: relative; display: grid; place-items: center; align-content: center; gap: 6px; width: 100%; aspect-ratio: 4 / 5; border-radius: 14px; border: 1.5px dashed rgba(244, 245, 247, .22); background: repeating-linear-gradient(135deg, rgba(244, 245, 247, .03) 0 10px, transparent 10px 20px), rgba(22, 38, 61, .7); color: ${INK_2}; }
.cart-pronto-candado { width: 40px; height: 40px; border-radius: 50%; display: grid; place-items: center; background: ${SUPERFICIE_2}; border: 1px solid ${BORDE}; }
.cart-pronto-sec { font: 700 13px/16px var(--planck-font-mono, ui-monospace, monospace); color: var(--cart-acento); }
.cart-pronto .cart-ep-nombre { color: ${INK_2}; font-weight: 600; }
.cart-pronto-s { font: 600 11px/14px var(--planck-font-mono, ui-monospace, monospace); letter-spacing: .08em; color: ${INK_2}; opacity: .8; }

/* ── El puente a los retos ── */
.cart-puente { position: relative; display: grid; grid-template-columns: minmax(0, 1fr) auto; align-items: center; gap: 12px; width: 100%; min-height: 76px; margin-top: 2px; padding: 14px 16px; border-radius: 16px; border: 1.5px dashed var(--cart-acento); background: linear-gradient(135deg, ${SUPERFICIE_2}, ${SUPERFICIE}); transition: transform 240ms ${CURVA}; }
.cart-puente:active { transform: scale(.985); }
.cart-puente-t { font: 800 17px/22px var(--planck-font-sans, system-ui, sans-serif); color: ${INK}; }
.cart-puente-s { display: block; font-size: 13px; line-height: 18px; color: ${INK_2}; margin-top: 2px; }
.cart-flecha { display: grid; place-items: center; width: 46px; height: 46px; border-radius: 50%; background: var(--cart-acento); color: ${TINTA_SOBRE_COLOR}; }

.cart-solo-lector { position: absolute; width: 1px; height: 1px; padding: 0; margin: -1px; overflow: hidden; clip: rect(0 0 0 0); white-space: nowrap; border: 0; }

@media (prefers-reduced-motion: reduce) {
  .cart-entra, .cart-play::after { animation: none; }
  .cart-sigue, .cart-ep, .cart-puente { transition: none; }
}
`;

const Triangulo = ({ t = 22, color = "currentColor" }) => (
  <svg width={t} height={t} viewBox="0 0 24 24" aria-hidden="true"><path d="M7 4.5v15l12.5-7.5Z" fill={color} /></svg>
);
const Visto = ({ t = 16 }) => (
  <svg width={t} height={t} viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7.5" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" /></svg>
);
const Chevron = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" aria-hidden="true"><path d="M9 5l7 7-7 7" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" /></svg>
);
const Pantallas = () => (
  <svg width="12" height="12" viewBox="0 0 24 24" aria-hidden="true"><rect x="4" y="3" width="13" height="18" rx="2.5" fill="none" stroke="currentColor" strokeWidth="2.2" /><path d="M20 7v12" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" /></svg>
);
const Chispa = () => (
  <svg width="12" height="12" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2l2.4 7.6L22 12l-7.6 2.4L12 22l-2.4-7.6L2 12l7.6-2.4Z" fill="currentColor" /></svg>
);
const Candado = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" aria-hidden="true"><rect x="5" y="11" width="14" height="10" rx="2" fill="none" stroke="currentColor" strokeWidth="2" /><path d="M8 11V8a4 4 0 0 1 8 0v3" fill="none" stroke="currentColor" strokeWidth="2" /></svg>
);

const TIPO = { video: "MICROVIDEO", interactiva: "INTERACTIVA", simulador: "SIMULADOR CON IA" };

function Chip({ p }) {
  if (p.tipo === "video" && p.segundos) return <span className="cart-chip"><Triangulo t={10} />{duracion(p.segundos)}</span>;
  if (p.tipo === "simulador") return <span className="cart-chip"><Chispa />IA</span>;
  return <span className="cart-chip"><Pantallas />Juega</span>;
}

function Anillo({ hechas, total }) {
  const r = 27;
  const c = 2 * Math.PI * r;
  const f = total ? hechas / total : 0;
  return (
    <div className="cart-anillo" role="img" aria-label={`${hechas} de ${total} vistos`} data-anillo={`${hechas}/${total}`}>
      <svg width="64" height="64" viewBox="0 0 64 64" aria-hidden="true">
        <circle cx="32" cy="32" r={r} fill="none" stroke={BORDE} strokeWidth="6" />
        {hechas > 0 && <circle cx="32" cy="32" r={r} fill="none" stroke="var(--cart-acento)" strokeWidth="6" strokeLinecap="round" strokeDasharray={`${c * f} ${c}`} />}
      </svg>
      <span className="cart-anillo-num" aria-hidden="true"><b>{hechas}/{total}</b><span>VISTOS</span></span>
    </div>
  );
}

/* El arte de una pieza: el póster de su video o su escena (cielo + fondo + mascota). */
function Arte({ p, claseImg, claseMascota, lado, perezoso }) {
  const carga = perezoso ? "lazy" : undefined;
  if (p.poster) {
    return <img className={claseImg} style={{ objectPosition: `center ${p.foco ?? 40}%` }} src={p.poster} alt="" width="720" height="1280" loading={carga} decoding="async" />;
  }
  return (
    <>
      {p.fondo && <img className={claseImg} style={{ objectPosition: "78% center", opacity: .85 }} src={p.fondo} alt="" width="1280" height="714" loading={carga} decoding="async" />}
      {p.mascota && <img className={claseMascota} data-lado={lado} src={p.mascota} alt="" loading={carga} decoding="async" />}
    </>
  );
}

const cielo = (p) => (p.cielo ? `linear-gradient(180deg, ${p.cielo[0]}, ${p.cielo[1]})` : `linear-gradient(160deg, color-mix(in srgb, var(--cart-acento) 30%, ${SUPERFICIE_2}), ${SUPERFICIE} 75%)`);

function ElQueSigue({ p, numero, total, repaso, onAbrir }) {
  const { titulo, concepto } = partirNombre(p.nombre);
  const accion = p.accion ?? (p.tipo === "video" ? "Ver el video" : "Empezar");
  return (
    <button type="button" className="cart-sigue cart-entra" style={{ "--i": 1 }} data-abrir={p.id} data-la-que-sigue onClick={onAbrir}>
      <span className="cart-lienzo" style={{ background: cielo(p) }}>
        <Arte p={p} claseImg="cart-lienzo-img" claseMascota="cart-lienzo-mascota" lado={p.tipo === "simulador" ? "der" : undefined} />
        <span className="cart-lienzo-velo" aria-hidden="true" />
        <span className="cart-sello">{repaso ? "REPASA" : numero === 1 ? "EMPIEZA AQUÍ" : "SIGUE AQUÍ"}</span>
        {p.tipo === "video" && p.segundos && <span className="cart-chip"><Triangulo t={11} />{duracion(p.segundos)}</span>}
        <span className="cart-play" aria-hidden="true">{p.tipo === "video" ? <Triangulo t={26} /> : <Chevron />}</span>
      </span>
      <span className="cart-sigue-cuerpo">
        <span className="cart-num">EPISODIO {dos(numero)} DE {dos(total)} · {TIPO[p.tipo] ?? "PIEZA"}</span>
        <span className="cart-sigue-nombre">{titulo}</span>
        {concepto && <span className="cart-concepto">{concepto}</span>}
        {p.rol && <span className="cart-papel"><b>TU PAPEL</b>{p.rol}</span>}
        {!p.rol && p.texto && <span className="cart-papel">{p.texto}</span>}
        <span className="cart-accion">{p.tipo === "video" && <Triangulo t={16} />}{accion}{p.tipo !== "video" && <Chevron />}</span>
      </span>
    </button>
  );
}

function Episodio({ p, numero, visto, sigue, orden, onAbrir }) {
  const { titulo, concepto } = partirNombre(p.nombre);
  const tipoLeido = p.tipo === "video" && p.segundos ? `Video de ${duracion(p.segundos)}` : p.tipo === "simulador" ? "Simulador con IA" : "Interactiva";
  return (
    <li className="cart-entra" style={{ "--i": orden }}>
      <button type="button" className="cart-ep" data-abrir={p.id} data-visto={visto ? "1" : "0"} data-sigue={sigue ? "1" : "0"} onClick={onAbrir}
        aria-label={`Episodio ${numero}. ${p.nombre}. ${tipoLeido}${visto ? ". Visto" : ""}${sigue ? ". El que sigue" : ""}`}>
        <span className="cart-ep-arte" aria-hidden="true" style={{ background: cielo(p) }}>
          <Arte p={p} claseImg="cart-ep-poster" claseMascota="cart-ep-mascota" perezoso />
          <span className="cart-ep-velo" />
          <span className="cart-ep-n">{dos(numero)}</span>
          {visto ? <span className="cart-ep-visto"><Visto /></span> : sigue ? <span className="cart-ep-sigue">SIGUE</span> : null}
          <Chip p={p} />
          {p.tipo === "video" && <span className="cart-ep-play"><Triangulo t={13} /></span>}
        </span>
        <span className="cart-ep-txt" aria-hidden="true">
          <span className="cart-ep-nombre">{titulo}</span>
          {concepto && <span className="cart-ep-concepto">{concepto}</span>}
        </span>
      </button>
    </li>
  );
}

function Pronto({ pr, orden }) {
  return (
    <li className="cart-entra" style={{ "--i": orden }} data-proxima="1" data-subtema={pr.id}>
      <div className="cart-pronto" aria-label={`${pr.seccion ? `${pr.seccion} ` : ""}${pr.nombre}. Próximamente`} role="group">
        <span className="cart-pronto-arte" aria-hidden="true">
          <span className="cart-pronto-candado"><Candado /></span>
          {pr.seccion && <span className="cart-pronto-sec">{pr.seccion}</span>}
        </span>
        <span className="cart-ep-txt" aria-hidden="true">
          <span className="cart-ep-nombre">{pr.nombre}</span>
          <span className="cart-pronto-s">PRÓXIMAMENTE</span>
        </span>
      </div>
    </li>
  );
}

/**
 * ceja, titulo, acento: la cabecera. piezas: en orden (ver arriba). grupos:
 * [{ id, titulo, ceja? }] en orden; sin grupos, un solo estante «Episodios».
 * proximas: [{ id, nombre, seccion?, grupo }]. claveVistas: la clave de
 * localStorage de la materia. arriba: lo que va en lugar de «el que sigue»
 * cuando no hay ninguna pieza. mascotaFin: la imagen de la temporada completa.
 */
export default function CarteleraAprender({
  temaId, ceja, titulo, acento = "#f2c14e", piezas, grupos = null, proximas = [], claveVistas,
  arriba = null, bajoCabeza = null, mascotaFin = null, puente = null, onAbrir, datos = {},
}) {
  const [vistas, setVistas] = useState(() => new Set());
  useEffect(() => { setVistas(leerVistas(claveVistas)); }, [temaId, claveVistas]);

  const n = piezas.length;
  const nVistas = piezas.filter((p) => vistas.has(p.id)).length;
  const k = piezas.findIndex((p) => !vistas.has(p.id));
  const repaso = n > 0 && k === -1;
  const sigueIdx = repaso ? 0 : k;
  const sigue = piezas[sigueIdx];
  const segundos = piezas.reduce((s, p) => s + (p.tipo === "video" ? p.segundos ?? 0 : 0), 0);
  const nVideos = piezas.filter((p) => p.tipo === "video").length;

  const resumen = [
    n > 0 && `${n} ${n === 1 ? "episodio" : "episodios"}`,
    nVideos > 1 && segundos > 0 && `${Math.max(1, Math.round(segundos / 60))} min de video`,
    proximas.length > 0 && `${proximas.length} por llegar`,
  ].filter(Boolean).join(" · ");

  /* Los estantes: cada grupo con sus piezas (y su número de episodio) y lo que viene. */
  /* Muchos capítulos con una sola pieza dejan estantes medio vacíos: entonces va todo en uno. */
  const sueltos = grupos && grupos.length > 3 && grupos.some((g) => piezas.filter((p) => p.grupo === g.id).length + proximas.filter((p) => p.grupo === g.id).length < 2);
  const agrupado = Boolean(grupos) && !sueltos;
  const lista = agrupado ? grupos : [{ id: "_", titulo: "Todos los episodios" }];
  const estantes = lista.map((g) => ({
    ...g,
    piezas: piezas.map((p, i) => ({ p, numero: i + 1 })).filter(({ p }) => (agrupado ? p.grupo === g.id : true)),
    proximas: proximas.filter((pr) => (agrupado ? pr.grupo === g.id : true)),
  })).filter((g) => g.piezas.length + g.proximas.length > 0);

  let orden = 3;
  return (
    <div className="cart" data-tema-publicado={temaId} data-indice-aprender data-cartelera style={{ "--cart-acento": acento }} {...datos}>
      <style>{CSS}</style>
      <header className="cart-cabeza cart-entra" style={{ "--i": 0 }}>
        <div className="cart-cabeza-txt">
          <p className="cart-ceja">{ceja}</p>
          <h1 className="cart-titulo">{titulo}</h1>
          {resumen && <p className="cart-resumen" data-resumen>{resumen}</p>}
        </div>
        {n > 0 && <Anillo hechas={nVistas} total={n} />}
      </header>
      {bajoCabeza && <div className="cart-entra" style={{ "--i": 1 }}>{bajoCabeza}</div>}

      {repaso && (
        <div className="cart-completa cart-entra" style={{ "--i": 1 }} data-temporada-completa>
          <div className="cart-completa-txt">
            <span className="cart-completa-t">¡Temporada completa!</span>
            <span className="cart-completa-s">Viste {n === 1 ? "el episodio" : `los ${n} episodios`} de {titulo}. Repasa el que quieras o pasa a practicar.</span>
          </div>
          {mascotaFin && <img src={mascotaFin} alt="" decoding="async" />}
        </div>
      )}

      {sigue ? <ElQueSigue p={sigue} numero={sigueIdx + 1} total={n} repaso={repaso} onAbrir={() => onAbrir(sigue)} /> : arriba}

      {estantes.map((g) => {
        const hechas = g.piezas.filter(({ p }) => vistas.has(p.id)).length;
        const total = g.piezas.length + g.proximas.length;
        const completo = g.piezas.length > 0 && hechas === g.piezas.length && g.proximas.length === 0;
        return (
          <section key={g.id} className="cart-estante" data-estante={g.id} aria-label={g.titulo}>
            <div className="cart-estante-cabeza cart-entra" style={{ "--i": 2 }}>
              <h2 className="cart-estante-t">{g.ceja && <small>{g.ceja}</small>}{g.titulo}</h2>
              <span className="cart-estante-cuenta" data-completo={completo ? "1" : "0"}>
                {completo && <Visto t={14} />}
                {g.piezas.length > 0 ? `${hechas}/${g.piezas.length}` : `${g.proximas.length} en camino`}
              </span>
            </div>
            {g.piezas.length > 0 && (
              <div className="cart-estante-barra" aria-hidden="true"><span style={{ width: `${(hechas / total) * 100}%` }} /></div>
            )}
            <ul className="cart-fila" data-forma={agrupado ? "estante" : "cuadricula"}>
              {g.piezas.map(({ p, numero }) => (
                <Episodio key={p.id} p={p} numero={numero} visto={vistas.has(p.id)} sigue={!repaso && numero - 1 === sigueIdx}
                  orden={Math.min(orden++, 9)} onAbrir={() => onAbrir(p)} />
              ))}
              {g.proximas.map((pr) => <Pronto key={pr.id} pr={pr} orden={Math.min(orden++, 9)} />)}
            </ul>
          </section>
        );
      })}

      {puente && (
        <button type="button" className="cart-puente cart-entra" style={{ "--i": 9 }} onClick={puente.onClick} data-ir-retos>
          <span>
            <span className="cart-puente-t">{puente.titulo ?? "Ahora, a practicar"}</span>
            <span className="cart-puente-s">{puente.sub}</span>
          </span>
          <span className="cart-flecha" aria-hidden="true"><Chevron /></span>
        </button>
      )}
    </div>
  );
}
