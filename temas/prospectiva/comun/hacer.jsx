/*
 * PROSPECTIVA · LO COMÚN DE LOS HACER DE GEN (T1 en adelante).
 *
 * Hilo de historia del curso (plan-curso.md §5 y plan de T1 §1): la Cooperativa Cafetera
 * Altomira (inventada y dicha como tal) piensa su 2035. El estudiante es el ANALISTA DE
 * PROSPECTIVA de la cooperativa. La gerente (perra con corbata) trae los encargos; el gato con
 * gafas comprueba; el conejo es el pasante que redacta borradores con errores.
 *
 * Lo genérico (Portada, Escena, Progreso, useRonda, BotonSeguir, RetroOF, Elige, barajar) NO se
 * copia: se importa del común de Precálculo (proporciones → ecuaciones), igual que Cálculo 1.
 * Aquí solo lo de Prospectiva:
 *   <Img id>            objeto ilustrado de Gemini ya revisado (catálogo de GP o de Macro: «m:id»).
 *   <Gerente>, <Gato>, <Pasante>   las marionetas de la cooperativa.
 *   <Clasificador>      una tarjeta a la vez y N cajones ilustrados; la tarjeta cae en su cajón.
 *   <Documento>         un borrador con renglones tocables (encuentra el error).
 *   <Ciclo>             diagrama causal con polaridades (+ en tinta, − en rosa Y en cuadrado).
 *   <Producto>          la cuenta de signos de un ciclo, signo por signo.
 *   <Curva>             gráfica chica de un comportamiento en el tiempo (forma, sin cifras).
 * Colores por papel (plan T1 §6): cian anticipación, ámbar personas/apropiación, violeta acción,
 * rosa polaridad negativa y ciclo B. Coral solo error. Ningún color va solo.
 * Objetos: del catálogo ilustrado (Gemini, revisado uno a uno). Las cuatro figuras de Godet aún
 * no tienen imagen propia: van como tarjeta con su objeto (arena, manguera, caja fuerte, plano)
 * y su nombre; cuando haya generador de Gemini se cambian por las figuras (anotado en la orden).
 */
import { useEffect, useState } from "react";
import Mascota from "../../../src/components/Mascota.jsx";
import { ILUSTRADOS_GP, rutaIlustradoGP } from "../../../src/gestion-proyectos/comun/ilustrados.js";
import { ILUSTRADOS, rutaIlustrado } from "../../../src/macro2026/comun/ilustrados.jsx";
import { COLOR, CSS_OF, CSS_PR, RetroOF } from "../../precalculo/proporciones/piezas/comun/delegacion.jsx";

export { BotonSeguir, COLOR, CSS_OF, CSS_PR, Elige, Escena, Portada, Progreso, RetroOF, barajar, useRonda } from "../../precalculo/proporciones/piezas/comun/delegacion.jsx";

export const PAPEL_PF = "analista de prospectiva de la Cooperativa Altomira (inventada)";
export const TONO = { ant: "#4FC9E0", per: "#F2C14E", acc: "#B9A4FF", neg: "#F592CF", bien: COLOR.bien, mal: COLOR.mal, tinta: "#F4F5F7", tenue: "#B6BBC5" };

/* ─── Objetos ilustrados (paso 6) ─── */
export function Img({ id, alto = 64, style = null, ...resto }) {
  const macro = id.startsWith("m:");
  const k = macro ? id.slice(2) : id;
  const [w, h] = (macro ? ILUSTRADOS[k] : ILUSTRADOS_GP[k]) ?? [100, 100];
  const src = macro ? rutaIlustrado(k) : rutaIlustradoGP(k);
  return <img src={src} alt="" aria-hidden="true" width={Math.round((w * alto) / h)} height={alto} loading="lazy" decoding="async" style={{ display: "block", ...style }} {...resto} />;
}

/* ─── Personajes (su nombre dice qué son, nunca qué opinan) ─── */
export function Gerente({ tamano = 150, animo = "tranquila", ...resto }) {
  return <Mascota especie="perro" puestos={["corbata"]} tamano={tamano} animo={animo} titulo="La gerente de la cooperativa" {...resto} />;
}
export function Gato({ tamano = 96, animo = "quieta", ...resto }) {
  return <Mascota especie="gato" puestos={["gafas"]} tamano={tamano} animo={animo} titulo="El gato con gafas, que comprueba" {...resto} />;
}
export function Pasante({ tamano = 110, animo = "quieta", ...resto }) {
  return <Mascota especie="conejo" tamano={tamano} animo={animo} titulo="El pasante de la cooperativa" {...resto} />;
}

/* Las cuatro figuras de Godet (de Ozbekhan). Objeto + nombre; la actitud, escrita. */
export const FIGURAS = {
  avestruz: { nombre: "El avestruz", actitud: "pasivo", img: "saco-arena", nota: "no mira lo que viene" },
  bombero: { nombre: "El bombero", actitud: "reactivo", img: "m:manguera", nota: "actúa cuando ya pasó" },
  asegurador: { nombre: "El asegurador", actitud: "preactivo", img: "caja-fuerte", nota: "se prepara para lo previsible" },
  conspirador: { nombre: "El conspirador", actitud: "proactivo", img: "plano-enrollado", nota: "provoca el cambio que desea" },
};

export const CSS_PH = `
.ph-escena { border-radius: 16px; border: 1px solid #3A3F49; overflow: hidden; position: relative;
  background: radial-gradient(130% 100% at 50% 0%, #22344a 0%, #141a26 70%); }
.ph-cafetal { background: radial-gradient(120% 90% at 50% 0%, #1f3a35 0%, #121b1f 75%); }
.ph-tarjeta { position: relative; display: grid; grid-template-columns: auto 1fr; gap: 10px; align-items: center; padding: 12px 14px; border-radius: 12px;
  background: #F6EFD9; color: #1c1a16; box-shadow: 0 6px 0 rgba(0,0,0,.25); font: 600 16.5px/1.38 Geist, Inter, sans-serif; }
.ph-tarjeta small { display: block; font: 600 11.5px/1.2 "Geist Mono", ui-monospace, monospace; letter-spacing: .08em; text-transform: uppercase; color: #6b5f45; margin-bottom: 3px; }
.ph-tarjeta[data-sin-img] { grid-template-columns: 1fr; }
.ph-cajones { display: grid; gap: 8px; }
.ph-cajon { display: grid; grid-template-rows: auto auto 1fr; justify-items: center; gap: 2px; min-height: 120px; padding: 8px 6px 8px; border-radius: 14px;
  border: 2px dashed #4a5262; background: #1B1E24; color: #F4F5F7; cursor: pointer; touch-action: manipulation; font: inherit; text-align: center; }
.ph-cajon:focus-visible { outline: 3px solid #F2C14E; outline-offset: 2px; }
.ph-cajon[data-marca="mal"] { border-style: solid; border-color: ${COLOR.mal}; background: rgba(242,139,106,.10); }
.ph-cajon[data-marca="bien"] { border-style: solid; border-color: ${COLOR.bien}; background: rgba(79,194,178,.12); }
.ph-cajon[data-marca="mal"] .ph-cajon-nombre::before { content: "✗ "; color: ${COLOR.mal}; }
.ph-cajon[data-marca="bien"] .ph-cajon-nombre::before { content: "✓ "; color: ${COLOR.bien}; }
.ph-cajon:disabled { cursor: default; }
.ph-cajon-nombre { font: 700 15px/1.2 Geist, Inter, sans-serif; }
.ph-cajon-sub { font: 500 12.5px/1.25 Geist, Inter, sans-serif; color: #B6BBC5; }
.ph-chips { display: flex; flex-wrap: wrap; gap: 3px; justify-content: center; align-content: flex-start; margin-top: 4px; }
.ph-chip { padding: 2px 6px; border-radius: 6px; background: #F6EFD9; color: #1c1a16; font: 600 11px/1.3 Geist, Inter, sans-serif; }
.ph-chip[data-ok="0"] { outline: 2px solid ${COLOR.mal}; }
@keyframes ph-cae { from { opacity: 0; transform: translateY(-18px) rotate(-2deg); } to { opacity: 1; transform: none; } }
.ph-cae { animation: ph-cae 320ms cubic-bezier(.3,.9,.4,1) both; }
@keyframes ph-entra { from { opacity: 0; transform: scale(.6); } to { opacity: 1; transform: none; } }
.ph-chip:last-child { animation: ph-entra 360ms cubic-bezier(.3,1.4,.5,1) both; }
.ph-doc { display: grid; gap: 0; padding: 12px 12px 14px; border-radius: 6px; background: #FBF7EC; color: #1c1a16; box-shadow: 0 8px 0 rgba(0,0,0,.25);
  background-image: repeating-linear-gradient(#FBF7EC 0 33px, #e6dcc4 33px 34px); }
.ph-doc h3 { margin: 0 0 6px; font: 700 15px/1.25 Geist, Inter, sans-serif; }
.ph-doc h3 small { display: block; font: 600 11.5px/1.3 "Geist Mono", monospace; color: #6b5f45; text-transform: uppercase; letter-spacing: .06em; }
.ph-renglon { display: block; width: 100%; text-align: left; padding: 8px 8px; margin: 2px 0; border: 2px solid transparent; border-radius: 8px; background: transparent; color: #1c1a16;
  font: 500 15.5px/1.4 Geist, Inter, sans-serif; cursor: pointer; touch-action: manipulation; }
.ph-renglon:hover:not(:disabled) { background: rgba(111,134,255,.10); }
.ph-renglon:focus-visible { outline: 3px solid #6F86FF; }
.ph-renglon[data-marca="mal"] { border-color: #b0402a; background: #fbe3db; }
.ph-renglon[data-marca="mal"]::before { content: "✗ "; color: #b0402a; font-weight: 800; }
.ph-renglon[data-marca="error"] { border-color: #0e7f70; background: #dcf3ef; text-decoration: line-through; text-decoration-color: #b0402a; }
.ph-renglon[data-marca="error"]::before { content: "✎ "; color: #0e7f70; font-weight: 800; }
.ph-renglon:disabled { cursor: default; }
.ph-ciclo svg { display: block; width: 100%; height: auto; }
.ph-producto { display: flex; flex-wrap: wrap; gap: 6px; align-items: center; justify-content: center; font: 700 20px/1 "Geist Mono", monospace; }
.ph-signo { display: inline-grid; place-items: center; width: 34px; height: 34px; border: 2px solid #F4F5F7; border-radius: 50%; }
.ph-signo[data-s="-"] { border-color: ${TONO.neg}; color: ${TONO.neg}; border-radius: 6px; }
.ph-res { padding: 6px 10px; border-radius: 10px; border: 2px solid; font-size: 18px; }
@media (prefers-reduced-motion: reduce) { .ph-cae, .ph-chip:last-child { animation: none; } }
`;

/*
 * CLASIFICADOR — una tarjeta por ítem y N cajones ilustrados.
 * items: [{ id, texto, corto, va, retro: { [cajon]: "≤15 palabras" }, bien, img? , rotulo? }]
 * cajones: [{ id, nombre, sub?, img, alto?, extra? }] (extra: un nodo propio, p. ej. una barra con su cifra) · ronda: useRonda(items.length, terminar).
 * Dos fallos: la tarjeta cae sola en su cajón y se anota como no acertada.
 * cabeza(it): lo que va encima de la tarjeta (contexto del ítem, opcional).
 */
export function Clasificador({ items, cajones, ronda, onFallo, columnas, pregunta, cabeza = null, rotulo = "Tarjeta" }) {
  const it = items[ronda.paso];
  const [fallos, setFallos] = useState(0);
  const [marcas, setMarcas] = useState({});
  const [retro, setRetro] = useState(null);
  const [puestos, setPuestos] = useState([]);
  useEffect(() => { setFallos(0); setMarcas({}); setRetro(null); }, [ronda.paso]);
  const cols = columnas ?? Math.min(cajones.length, 2);
  function poner(cajon, ok) { setPuestos((p) => [...p, { id: it.id, corto: it.corto, cajon, ok }]); }
  function tocar(c) {
    if (ronda.resuelto || fallos >= 2) return;
    if (c.id === it.va) {
      setMarcas((m) => ({ ...m, [c.id]: "bien" })); setRetro({ estado: "bien", texto: it.bien });
      poner(c.id, fallos === 0); ronda.anotar(it.id, fallos === 0, c.id); return;
    }
    const f = fallos + 1; setFallos(f); onFallo?.({ item: it.id, eleccion: c.id });
    setMarcas((m) => ({ ...m, [c.id]: "mal" })); setRetro({ estado: "mal", texto: it.retro?.[c.id] ?? "Ese cajón no es. Relee la tarjeta." });
    if (f >= 2) {
      const bueno = cajones.find((x) => x.id === it.va);
      setTimeout(() => { setMarcas((m) => ({ ...m, [it.va]: "bien" })); setRetro({ estado: "bien", texto: `Va en «${bueno.nombre}». ${it.bien}` }); poner(it.va, false); ronda.anotar(it.id, false, c.id); }, 1100);
    }
  }
  return (
    <div style={{ display: "grid", gap: 10 }}>
      {cabeza && <div style={{ display: "contents" }}>{cabeza(it)}</div>}
      <div className="ph-tarjeta ph-cae" key={it.id} data-tarjeta data-sin-img={it.img ? undefined : "1"}>
        {it.img && <Img id={it.img} alto={54} />}
        <div><small>{rotulo} {ronda.paso + 1} de {items.length}</small>{it.texto}</div>
      </div>
      {pregunta && <h2 className="of-consigna">{pregunta}</h2>}
      <div className="ph-cajones" role="group" aria-label="Cajones" style={{ gridTemplateColumns: `repeat(${cols}, minmax(0, 1fr))` }}>
        {cajones.map((c) => (
          <button key={c.id} type="button" className="ph-cajon" data-cajon={c.id} data-marca={marcas[c.id]} disabled={ronda.resuelto || fallos >= 2} onClick={() => tocar(c)}>
            <Img id={c.img} alto={c.alto ?? 52} />
            <span><span className="ph-cajon-nombre">{c.nombre}</span>{c.sub && <span className="ph-cajon-sub" style={{ display: "block" }}>{c.sub}</span>}</span>
            {c.extra}
            <span className="ph-chips" aria-label={`En ${c.nombre}: ${puestos.filter((p) => p.cajon === c.id).map((p) => p.corto).join(", ") || "nada aún"}`}>
              {puestos.filter((p) => p.cajon === c.id).map((p) => <span key={p.id} className="ph-chip" data-ok={p.ok ? "1" : "0"}>{p.corto}</span>)}
            </span>
          </button>
        ))}
      </div>
      <RetroOF estado={retro?.estado}>{retro?.texto}</RetroOF>
    </div>
  );
}

/*
 * DOCUMENTO — un borrador con renglones tocables. lineas: [{ id, texto }]; error: id del renglón malo.
 * retros: { [id]: "por qué ese renglón está bien" }. onHallado() al tocar el malo; tras 2 fallos se señala solo.
 */
export function Documento({ titulo, autor, lineas, error, retros = {}, onHallado, onFallo }) {
  const [marcas, setMarcas] = useState({});
  const [retro, setRetro] = useState(null);
  const [fallos, setFallos] = useState(0);
  const [hallado, setHallado] = useState(false);
  function tocar(l) {
    if (hallado || fallos >= 2) return;
    if (l.id === error) { setMarcas((m) => ({ ...m, [l.id]: "error" })); setHallado(true); setRetro(null); onHallado?.(fallos === 0); return; }
    const f = fallos + 1; setFallos(f); onFallo?.(l.id);
    setMarcas((m) => ({ ...m, [l.id]: "mal" })); setRetro({ estado: "mal", texto: retros[l.id] ?? "Ese renglón está bien. Busca otro." });
    if (f >= 2) setTimeout(() => { setMarcas((m) => ({ ...m, [error]: "error" })); setHallado(true); setRetro(null); onHallado?.(false); }, 1100);
  }
  return (
    <div style={{ display: "grid", gap: 8 }}>
      <div className="ph-doc ph-cae" data-documento>
        <h3><small>{autor}</small>{titulo}</h3>
        {lineas.map((l) => (
          <button key={l.id} type="button" className="ph-renglon" data-renglon={l.id} data-marca={marcas[l.id]} disabled={hallado || fallos >= 2} onClick={() => tocar(l)}>{l.texto}</button>
        ))}
      </div>
      <RetroOF estado={retro?.estado}>{retro?.texto}</RetroOF>
    </div>
  );
}

/*
 * CICLO — diagrama causal. nodos: [{ l1, l2? }] en círculo, flechas de cada nodo al siguiente.
 * signos: ["+" | "-" | "?"] (uno por flecha). centro: "R" | "B" | "?" | null.
 * El «−» va en rosa y en CUADRADO; el «+» en tinta y en círculo: no depende solo del color.
 */
export function Ciclo({ nodos, signos, centro = "?", titulo, resalta = null, alto = 230 }) {
  const W = 320, H = alto, cx = W / 2, cy = H / 2 - 2, rx = 104, ry = H / 2 - 40;
  const n = nodos.length;
  const ang = (k) => -Math.PI / 2 + (2 * Math.PI * k) / n;
  const P = (k, f = 1) => [cx + rx * f * Math.cos(ang(k)), cy + ry * f * Math.sin(ang(k))];
  const arcos = nodos.map((_, k) => {
    const a0 = ang(k) + 0.42, a1 = ang(k + 1) - 0.42, am = (a0 + a1) / 2;
    const p0 = [cx + rx * Math.cos(a0), cy + ry * Math.sin(a0)], p1 = [cx + rx * Math.cos(a1), cy + ry * Math.sin(a1)];
    const c = [cx + rx * 1.22 * Math.cos(am), cy + ry * 1.22 * Math.sin(am)];
    const m = [cx + rx * 1.11 * Math.cos(am), cy + ry * 1.11 * Math.sin(am)];
    return { d: `M${p0[0].toFixed(1)} ${p0[1].toFixed(1)} Q${c[0].toFixed(1)} ${c[1].toFixed(1)} ${p1[0].toFixed(1)} ${p1[1].toFixed(1)}`, m };
  });
  const colorC = centro === "B" ? TONO.neg : centro === "R" ? TONO.ant : TONO.tenue;
  return (
    <figure className="ph-ciclo" style={{ margin: 0 }} role="img" aria-label={titulo}>
      <svg viewBox={`0 0 ${W} ${H}`} aria-hidden="true">
        <defs>
          <marker id="ph-punta" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 0 L10 5 L0 10 z" fill="#D7DAE0" /></marker>
        </defs>
        {arcos.map((a, k) => <path key={"a" + k} d={a.d} fill="none" stroke={resalta === k ? "#F2C14E" : "#D7DAE0"} strokeWidth={resalta === k ? 3 : 2} strokeDasharray={signos[k] === "?" ? "5 5" : undefined} markerEnd="url(#ph-punta)" />)}
        {arcos.map((a, k) => {
          const s = signos[k]; const neg = s === "-";
          return (
            <g key={"s" + k} transform={`translate(${a.m[0].toFixed(1)} ${a.m[1].toFixed(1)})`}>
              {neg ? <rect x="-12" y="-12" width="24" height="24" rx="4" fill="#2a1c28" stroke={TONO.neg} strokeWidth="2" />
                : <circle r="12" fill="#151a26" stroke={s === "?" ? "#F2C14E" : "#F4F5F7"} strokeWidth="2" strokeDasharray={s === "?" ? "3 3" : undefined} />}
              <text y="5.5" textAnchor="middle" fill={neg ? TONO.neg : s === "?" ? "#F2C14E" : "#F4F5F7"} style={{ font: "800 16px Geist, Inter, sans-serif" }}>{neg ? "−" : s}</text>
            </g>
          );
        })}
        {nodos.map((nd, k) => {
          const [x, y] = P(k);
          const w = Math.max(nd.l1.length, (nd.l2 ?? "").length) * 7.4 + 16;
          return (
            <g key={"n" + k} transform={`translate(${x.toFixed(1)} ${y.toFixed(1)})`}>
              <rect x={-w / 2} y={nd.l2 ? -19 : -13} width={w} height={nd.l2 ? 38 : 26} rx="8" fill="#F6EFD9" />
              <text y={nd.l2 ? -3 : 5} textAnchor="middle" fill="#1c1a16" style={{ font: "700 13px Geist, Inter, sans-serif" }}>{nd.l1}</text>
              {nd.l2 && <text y="13" textAnchor="middle" fill="#1c1a16" style={{ font: "700 13px Geist, Inter, sans-serif" }}>{nd.l2}</text>}
            </g>
          );
        })}
        {centro && (
          <g transform={`translate(${cx} ${cy})`}>
            <path d="M -20 -8 A 22 22 0 1 1 -8 20" fill="none" stroke={colorC} strokeWidth="2.5" markerEnd="url(#ph-punta)" />
            <text y="9" textAnchor="middle" fill={colorC} style={{ font: "800 26px Geist, Inter, sans-serif" }}>{centro}</text>
          </g>
        )}
      </svg>
    </figure>
  );
}

/* La cuenta de un ciclo: los signos multiplicados, uno a uno, y el resultado. */
export function Producto({ signos, resultado = true }) {
  const neg = signos.filter((s) => s === "-").length;
  const r = neg % 2 === 0 ? "+" : "-";
  return (
    <div className="ph-producto of-cae" data-producto aria-label={`Producto de signos: ${signos.map((s) => (s === "-" ? "menos" : "más")).join(" por ")}${resultado ? ` da ${r === "+" ? "más: refuerzo, R" : "menos: balance, B"}` : ", por calcular"}`}>
      {signos.map((s, k) => <span key={k} style={{ display: "contents" }}>{k > 0 && <span aria-hidden="true">·</span>}<span className="ph-signo" data-s={s}>{s === "-" ? "−" : "+"}</span></span>)}
      <span aria-hidden="true">=</span>
      {!resultado ? <span className="ph-signo" style={{ borderStyle: "dashed", borderColor: "#F2C14E", color: "#F2C14E" }}>?</span> : <>
      <span className="ph-signo" data-s={r}>{r === "-" ? "−" : "+"}</span>
      <span className="ph-res" style={{ borderColor: r === "+" ? TONO.ant : TONO.neg, color: r === "+" ? TONO.ant : TONO.neg }}>{r === "+" ? "R · refuerzo" : "B · balance"}</span></>}
    </div>
  );
}

/*
 * CURVA — un comportamiento en el tiempo, sin cifras (forma). forma: lista de alturas 0..1, una por cosecha.
 * Dibujada a mano porque es exacta (paso 6); va sobre la tarjeta ilustrada que la contiene.
 */
export function Curva({ forma, color = TONO.ant, rotulo, ancho = 140, alto = 74, rotuloX = "cosechas" }) {
  const n = forma.length, x = (k) => 10 + (k * (ancho - 20)) / (n - 1), y = (v) => alto - 14 - v * (alto - 26);
  const d = forma.map((v, k) => `${k ? "L" : "M"}${x(k).toFixed(1)} ${y(v).toFixed(1)}`).join(" ");
  return (
    <svg viewBox={`0 0 ${ancho} ${alto}`} width="100%" style={{ display: "block", maxWidth: ancho * 1.6 }} role="img" aria-label={rotulo}>
      <line x1="8" y1={alto - 12} x2={ancho - 4} y2={alto - 12} stroke="#8E94A0" strokeWidth="1" />
      <line x1="8" y1="6" x2="8" y2={alto - 12} stroke="#8E94A0" strokeWidth="1" />
      <path d={d} fill="none" stroke={color} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
      {forma.map((v, k) => <circle key={k} cx={x(k)} cy={y(v)} r="2.6" fill={color} />)}
      <text x={ancho - 4} y={alto - 1} textAnchor="end" fill="#B6BBC5" style={{ font: "500 10px Geist, Inter, sans-serif" }}>{rotuloX}</text>
    </svg>
  );
}

/* Todo el estilo de una pieza: el de la oficina (botones, retro, progreso, Elige) + el de Prospectiva. */
export const CSS_PF = CSS_OF + CSS_PR + CSS_PH;

/*
 * ELIGE CON IMAGEN — como Elige, pero cada opción es un cajón ilustrado (o con un dibujo propio).
 * opciones: [{ id, texto, sub?, img?, alto?, dibujo?, retro }] · correcta: id · columnas.
 * onResuelta({ ok, eleccion }) al acertar (ok = al primer intento) o tras 2 fallos.
 */
export function EligeImagen({ opciones, correcta, columnas = 2, etiqueta, onResuelta, onFallo }) {
  const [marcas, setMarcas] = useState({});
  const [retro, setRetro] = useState(null);
  const [fallos, setFallos] = useState(0);
  const [hecha, setHecha] = useState(false);
  function tocar(o) {
    if (hecha || fallos >= 2) return;
    if (o.id === correcta) { setMarcas((m) => ({ ...m, [o.id]: "bien" })); setHecha(true); setRetro({ estado: "bien", texto: o.retro }); onResuelta?.({ ok: fallos === 0, eleccion: o.id }); return; }
    const f = fallos + 1; setFallos(f); onFallo?.(o.id);
    setMarcas((m) => ({ ...m, [o.id]: "mal" })); setRetro({ estado: "mal", texto: o.retro });
    if (f >= 2) {
      const c = opciones.find((x) => x.id === correcta);
      setTimeout(() => { setMarcas((m) => ({ ...m, [correcta]: "bien" })); setHecha(true); setRetro({ estado: "bien", texto: `Era «${c.texto}». ${c.retro ?? ""}`.trim() }); onResuelta?.({ ok: false, eleccion: o.id }); }, 1100);
    }
  }
  return (
    <div style={{ display: "grid", gap: 10 }}>
      <div className="ph-cajones" role="group" aria-label={etiqueta} style={{ gridTemplateColumns: `repeat(${columnas}, minmax(0, 1fr))` }}>
        {opciones.map((o) => (
          <button key={o.id} type="button" className="ph-cajon" style={{ minHeight: 0 }} data-opcion={o.id} data-marca={marcas[o.id]} disabled={hecha || fallos >= 2} onClick={() => tocar(o)}>
            {o.img ? <Img id={o.img} alto={o.alto ?? 48} /> : (o.dibujo ?? <span />)}
            <span><span className="ph-cajon-nombre">{o.texto}</span>{o.sub && <span className="ph-cajon-sub" style={{ display: "block" }}>{o.sub}</span>}</span>
          </button>
        ))}
      </div>
      <RetroOF estado={retro?.estado}>{retro?.texto}</RetroOF>
    </div>
  );
}

/* ═══════════════ T2 · Estrategia (Mintzberg y Godet) ═══════════════ */

/*
 * LAS CINCO P (Mintzberg, 1987) como cinco LENTES sobre la misma cooperativa (plan T2 §1 y §6):
 * no son etapas ni tipos excluyentes. Cada una con su objeto ilustrado y su nombre (nunca solo color).
 */
export const LENTES = {
  plan: { nombre: "Plan", sub: "acción pensada antes", img: "plano-enrollado" },
  pauta: { nombre: "Pauta de acción", sub: "maniobra ante un rival", img: "megafono" },
  patron: { nombre: "Patrón", sub: "lo que se repite al actuar", img: "calendario-pared" },
  posicion: { nombre: "Posición", sub: "su lugar en el entorno", img: "mapa-plegable" },
  perspectiva: { nombre: "Perspectiva", sub: "su manera de ver el mundo", img: "espejo-pie" },
};
export const cajonesLentes = (ids = Object.keys(LENTES)) => ids.map((id) => ({ id, ...LENTES[id], alto: 48 }));

/*
 * MINTZBERG — el diagrama de estrategias deliberadas y emergentes (Mintzberg, 1987).
 * Intencional (plano, borde rosa) → deliberada → realizada (libro de lo hecho);
 * intencional → no realizada (caneca); emergente (cafeto que brota) → realizada.
 * resalta: "deliberada" | "emergente" | "no-realizada" | null. Cada camino lleva su nombre escrito.
 * Las flechas son exactas (a mano, paso 6) y van sobre objetos ilustrados.
 */
export function Mintzberg({ resalta = null, rotulo = null }) {
  const ruta = (k) => ({ stroke: resalta === k ? "#F2C14E" : "#8E94A0", strokeWidth: resalta === k ? 4 : 2, className: resalta === k ? "ph-mz-viva" : undefined, opacity: resalta && resalta !== k ? 0.45 : 1 });
  const im = (k, x, y, h) => { const [w0, h0] = ILUSTRADOS_GP[k] ?? [100, 100]; const w = (w0 * h) / h0; return <image href={rutaIlustradoGP(k)} x={x - w / 2} y={y - h / 2} width={w} height={h} />; };
  const txt = (x, y, t, c = "#F4F5F7", peso = 700, tam = 13) => <text x={x} y={y} textAnchor="middle" fill={c} style={{ font: `${peso} ${tam}px Geist, Inter, sans-serif` }}>{t}</text>;
  const nombres = { deliberada: "deliberada", emergente: "emergente", "no-realizada": "no realizada" };
  return (
    <figure className="ph-mz" style={{ margin: 0 }} role="img" data-mintzberg={resalta ?? ""}
      aria-label={`Diagrama de Mintzberg: la estrategia intencional se vuelve deliberada o no realizada; la emergente llega a realizada sin intención previa.${resalta ? ` Resaltado: ${nombres[resalta]}.` : ""}${rotulo ? ` ${rotulo}` : ""}`}>
      <svg viewBox="0 0 320 236" aria-hidden="true">
        <defs><marker id="ph-mz-punta" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0 0 L10 5 L0 10 z" fill="#D7DAE0" /></marker></defs>
        <rect x="8" y="22" width="96" height="88" rx="12" fill="rgba(245,146,207,.08)" stroke={TONO.neg} strokeWidth="2" strokeDasharray="6 4" />
        {im("plano-enrollado", 56, 60, 50)}
        {txt(56, 102, "Intencional", TONO.neg)}
        <rect x="216" y="22" width="96" height="88" rx="12" fill="rgba(244,245,247,.06)" stroke="#F4F5F7" strokeWidth="2" />
        {im("libro-registro", 264, 60, 42)}
        {txt(264, 102, "Realizada")}
        <path d="M106 52 L212 52" fill="none" markerEnd="url(#ph-mz-punta)" {...ruta("deliberada")} />
        {txt(160, 44, "Deliberada", resalta === "deliberada" ? "#F2C14E" : "#D7DAE0")}
        <path d="M44 112 Q40 150 52 172" fill="none" markerEnd="url(#ph-mz-punta)" {...ruta("no-realizada")} />
        {im("caneca", 62, 200, 46)}
        {txt(118, 206, "No realizada", resalta === "no-realizada" ? "#F2C14E" : "#D7DAE0", 700, 12.5)}
        {im("rama-cafeto", 214, 196, 58)}
        <path d="M232 168 Q252 140 258 114" fill="none" markerEnd="url(#ph-mz-punta)" {...ruta("emergente")} />
        {txt(278, 206, "Emergente", resalta === "emergente" ? "#F2C14E" : "#D7DAE0", 700, 12.5)}
      </svg>
      {rotulo && <figcaption className="ph-mz-rotulo">{rotulo}</figcaption>}
    </figure>
  );
}

export const CSS_PH2 = `
.ph-mz svg { display: block; width: 100%; height: auto; max-height: 300px; }
.ph-mz-viva { stroke-dasharray: 8 6; animation: ph-mz-fluye 900ms linear infinite; }
@keyframes ph-mz-fluye { to { stroke-dashoffset: -28; } }
.ph-mz-rotulo { margin: 2px 0 0; text-align: center; font: 600 14px/1.3 Geist, Inter, sans-serif; color: #F2C14E; }
@media (prefers-reduced-motion: reduce) { .ph-mz-viva { animation: none; } }
`;

/*
 * UNIR — situaciones (tarjetas, a lo ancho) y un banco de fichas. Se toca una situación y luego una
 * ficha: si es su pareja, la ficha vuela a la ranura de la tarjeta con su nombre (no solo color).
 * pares: [{ id, texto, va, pista }] · fichas: [{ id, nombre, rasgo, img? }]
 * Error: «<Ficha> es <rasgo>. Aquí: <pista>.» (retro específica de esa pareja, ≤ 15 palabras).
 * Dos fallos en una tarjeta: la ficha correcta entra sola y se anota como no acertada.
 * onPar({ id, ok, eleccion }) por tarjeta resuelta; onFin() cuando están todas.
 */
export function Unir({ pares, fichas, onPar, onFallo, onFin }) {
  const [activa, setActiva] = useState(pares[0]?.id ?? null);
  const [puestos, setPuestos] = useState({});
  const [fallos, setFallos] = useState({});
  const [retro, setRetro] = useState(null);
  const [malFicha, setMalFicha] = useState(null);
  const usadas = new Set(Object.values(puestos).map((p) => p.ficha));
  const siguienteLibre = (pu) => pares.find((p) => !pu[p.id])?.id ?? null;
  function resolver(p, ok, eleccion) {
    const pu = { ...puestos, [p.id]: { ficha: p.va, ok } };
    setPuestos(pu); onPar?.({ id: p.id, ok, eleccion });
    const sig = siguienteLibre(pu); setActiva(sig);
    if (!sig) onFin?.();
  }
  function tocarFicha(f) {
    const p = pares.find((x) => x.id === activa);
    if (!p || puestos[p.id] || (fallos[p.id] ?? 0) >= 2) return;
    if (f.id === p.va) { setRetro({ estado: "bien", texto: `${f.nombre}: ${f.rasgo}.` }); setMalFicha(null); resolver(p, (fallos[p.id] ?? 0) === 0, f.id); return; }
    const n = (fallos[p.id] ?? 0) + 1; setFallos((x) => ({ ...x, [p.id]: n })); onFallo?.({ item: p.id, eleccion: f.id });
    setMalFicha(f.id); setRetro({ estado: "mal", texto: `«${f.nombre}» es ${f.rasgo}. Aquí: ${p.pista}.` });
    if (n >= 2) setTimeout(() => { const b = fichas.find((x) => x.id === p.va); setMalFicha(null); setRetro({ estado: "bien", texto: `Era «${b.nombre}»: ${b.rasgo}.` }); resolver(p, false, f.id); }, 1200);
  }
  return (
    <div style={{ display: "grid", gap: 10 }}>
      <div style={{ display: "grid", gap: 8 }} role="group" aria-label="Situaciones">
        {pares.map((p, k) => {
          const pu = puestos[p.id]; const f = pu && fichas.find((x) => x.id === pu.ficha);
          return (
            <button key={"par-" + p.id} type="button" className="ph-par" data-par={p.id} data-activa={activa === p.id ? "1" : undefined} data-puesta={pu ? (pu.ok ? "bien" : "tarde") : undefined}
              disabled={!!pu} onClick={() => { setActiva(p.id); setRetro(null); setMalFicha(null); }} aria-pressed={activa === p.id}>
              <span className="ph-par-num" aria-hidden="true">{k + 1}</span>
              <span className="ph-par-texto">{p.texto}</span>
              <span className="ph-ranura" aria-label={f ? `Unida con ${f.nombre}` : "Sin unir"}>{f ? <span className="ph-ficha-puesta">{pu.ok ? "✓ " : ""}{f.nombre}</span> : "?"}</span>
            </button>
          );
        })}
      </div>
      {activa ? (
      <div className="ph-banco" role="group" aria-label="Fichas para unir">
        <div style={{ flexBasis: "100%" }}><RetroOF estado={retro?.estado}>{retro?.texto}</RetroOF></div>
        {fichas.map((f) => (
          <button key={"ficha-" + f.id} type="button" className="ph-ficha" data-ficha={f.id} data-marca={malFicha === f.id ? "mal" : undefined} disabled={usadas.has(f.id) || !activa} onClick={() => tocarFicha(f)}>
            {f.img && <Img id={f.img} alto={34} />}<span>{f.nombre}</span>
          </button>
        ))}
      </div>
      ) : <RetroOF estado={retro?.estado}>{retro?.texto}</RetroOF>}
    </div>
  );
}

/*
 * ESPECTRO — de lo más deliberado a lo más emergente, sobre una regla de madera ilustrada.
 * marcas: [{ id, nombre, pos (0..1), nuevo? }]. Las marcas se apilan en cuatro alturas para no chocar.
 */
export function Espectro({ marcas, izq = "Más deliberada", der = "Más emergente" }) {
  return (
    <figure className="ph-espectro" style={{ margin: 0 }} role="img" aria-label={`Espectro de ${izq.toLowerCase()} a ${der.toLowerCase()}: ${marcas.map((m) => m.nombre).join(", ") || "vacío"}.`}>
      <div className="ph-esp-marcas" aria-hidden="true">
        {marcas.map((m, k) => (
          <span key={"m-" + m.id} className="ph-esp-marca" style={{ left: `${2 + m.pos * 96}%`, transform: `translateX(-${m.pos * 100}%)`, top: (k % 4) * 28, "--palo": `${94 - (k % 4) * 28}px`, "--x": `${m.pos * 100}%` }}><span className={m.nuevo ? "of-cae" : undefined} style={{ display: "inline-block" }}>{m.nombre}</span></span>
        ))}
      </div>
      <Img id="regla-madera" alto={30} style={{ width: "100%", maxWidth: "100%", height: 30, objectFit: "fill" }} />
      <div className="ph-esp-ejes" aria-hidden="true"><span style={{ color: TONO.neg }}>◀ {izq}</span><span>{der} ▶</span></div>
    </figure>
  );
}

export const CSS_PH3 = `
.ph-par { display: grid; grid-template-columns: auto 1fr; grid-template-areas: "n t" "n r"; gap: 6px 10px; align-items: start; width: 100%; text-align: left;
  padding: 10px 12px; border-radius: 12px; border: 2px solid #3A3F49; background: #F6EFD9; color: #1c1a16; cursor: pointer; touch-action: manipulation;
  font: 600 15px/1.35 Geist, Inter, sans-serif; }
.ph-par[data-activa] { border-color: #F2C14E; box-shadow: 0 0 0 3px rgba(242,193,78,.35); }
.ph-par:disabled { cursor: default; opacity: .92; }
.ph-par:focus-visible { outline: 3px solid #6F86FF; outline-offset: 2px; }
.ph-par-num { grid-area: n; display: grid; place-items: center; width: 26px; height: 26px; border-radius: 50%; background: #1c1a16; color: #F6EFD9; font: 800 13px/1 Geist, Inter, sans-serif; }
.ph-par-texto { grid-area: t; }
.ph-ranura { grid-area: r; justify-self: start; min-width: 92px; padding: 3px 10px; border-radius: 8px; border: 2px dashed #a89a77; color: #6b5f45; font: 700 13px/1.3 Geist, Inter, sans-serif; }
.ph-par[data-puesta] .ph-ranura { border-style: solid; }
.ph-par[data-puesta="bien"] .ph-ranura { border-color: #0e7f70; background: #dcf3ef; color: #0b5a50; }
.ph-par[data-puesta="tarde"] .ph-ranura { border-color: #b0402a; background: #fbe3db; color: #7a2a1a; }
.ph-ficha-puesta { animation: ph-entra 360ms cubic-bezier(.3,1.4,.5,1) both; display: inline-block; }
.ph-banco { position: sticky; bottom: 88px; z-index: 2; display: flex; flex-wrap: wrap; gap: 6px; justify-content: center; padding: 8px; border-radius: 14px; background: #141820; border: 1px solid #3A3F49; box-shadow: 0 -8px 18px rgba(0,0,0,.45); }
.ph-ficha { display: inline-flex; align-items: center; gap: 6px; min-height: 44px; padding: 4px 10px; border-radius: 10px; border: 2px solid #4a5262; background: #262A32; color: #F4F5F7;
  font: 700 14px/1.2 Geist, Inter, sans-serif; cursor: pointer; touch-action: manipulation; }
.ph-ficha:disabled { opacity: .3; cursor: default; }
.ph-ficha[data-marca="mal"] { border-color: ${COLOR.mal}; }
.ph-ficha[data-marca="mal"]::before { content: "✗"; color: ${COLOR.mal}; }
.ph-ficha:focus-visible { outline: 3px solid #F2C14E; }
.ph-espectro { display: grid; gap: 4px; }
.ph-esp-marcas { position: relative; height: 114px; }
.ph-esp-marca { position: absolute; padding: 3px 7px; border-radius: 7px; background: #F6EFD9; color: #1c1a16; white-space: nowrap; font: 700 11.5px/1.2 Geist, Inter, sans-serif; }
.ph-esp-marca::after { content: ""; position: absolute; left: calc(var(--x, 50%) - 1px); top: 100%; width: 2px; height: var(--palo, 8px); background: #F6EFD9; }
.ph-esp-ejes { display: flex; justify-content: space-between; font: 600 12px/1.2 Geist, Inter, sans-serif; color: #D7DAE0; }
`;

/* Las cinco lentes, con las que aplican encendidas (✓ y borde, no solo color). */
export function LentesEncendidas({ encendidas }) {
  return (
    <div className="ph-lentes of-cae" role="img" aria-label={`Lentes encendidas: ${encendidas.map((k) => LENTES[k].nombre).join(", ")}.`}>
      {Object.entries(LENTES).map(([k, l]) => (
        <span key={k} className="ph-lente" data-on={encendidas.includes(k) ? "1" : "0"} aria-hidden="true">
          <Img id={l.img} alto={40} />
          <span>{encendidas.includes(k) ? "✓ " : ""}{l.nombre}</span>
        </span>
      ))}
    </div>
  );
}

export const CSS_LENTES = `
.ph-lentes { display: grid; grid-template-columns: repeat(5, minmax(0, 1fr)); gap: 4px; }
.ph-lente { display: grid; justify-items: center; gap: 2px; padding: 6px 2px; border-radius: 10px; border: 2px dashed #3A3F49; text-align: center; font: 700 10.5px/1.15 Geist, Inter, sans-serif; color: #8E94A0; min-width: 0; }
@media (max-width: 359px) { .ph-lentes { grid-template-columns: repeat(3, minmax(0, 1fr)); } }
.ph-lente[data-on="0"] img { opacity: .3; filter: grayscale(1); }
.ph-lente[data-on="1"] { border-style: solid; border-color: #F2C14E; color: #F4F5F7; background: rgba(242,193,78,.10); }
`;

/* ═══════════════ T3 · El modelo prospectivo voluntarista (Mojica 2005; Vargas-Villarraga 2020) ═══════════════ */

/*
 * LOS SIETE PASOS del modelo, en orden (plan-curso §2). fase = color por papel (plan T3 §6): cian
 * anticipación (1–3), ámbar actores (4), violeta acción (5–7); la fase también va escrita.
 * pregunta: la pregunta guía de cada paso — paráfrasis didáctica de Noether (plan T3 §1), no del material.
 * producto: lo que el paso le entrega al siguiente (sub-pasos de la presentación, en palabras propias).
 * cifra: conteo DE JUGUETE de la pasada de Altomira por el modelo (plan T3, MV3: «cifras de juguete»).
 */
export const FASES = {
  ant: { nombre: "Anticipación", color: "#4FC9E0" },
  per: { nombre: "Actores", color: "#F2C14E" },
  acc: { nombre: "Acción", color: "#B9A4FF" },
};
export const PASOS = [
  { id: "estado", n: 1, nombre: "Estado del arte", fase: "ant", img: "estante-archivo", pregunta: "¿Qué se sabe hoy?",
    producto: "Diagnóstico del sector", rasgo: "conceptos, contexto, competitividad y tendencias", cifra: "1 diagnóstico" },
  { id: "factores", n: 2, nombre: "Factores de cambio", fase: "ant", img: "monton-hojas", pregunta: "¿Qué puede cambiar?",
    producto: "Listado y familias de factores", rasgo: "todo lo que podría cambiar, agrupado", cifra: "30 factores" },
  { id: "variables", n: 3, nombre: "Variables estratégicas", fase: "ant", img: "m:lupa", pregunta: "¿Qué factores mandan?",
    producto: "Pocas variables y sus retos", rasgo: "los factores que más influyen", cifra: "6 variables" },
  { id: "actores", n: 4, nombre: "Juego de actores", fase: "per", img: "mesa-redonda", pregunta: "¿Quién puede moverlas?",
    producto: "Retos y poder de cada actor", rasgo: "quién mueve las variables y con cuánto poder", cifra: "8 actores" },
  { id: "escenarios", n: 5, nombre: "Escenarios", fase: "acc", img: "telescopio", pregunta: "¿Qué futuros pueden darse?",
    producto: "Escenarios y el escenario apuesta", rasgo: "los futuros posibles y el que se elige", cifra: "4 escenarios, 1 apuesta" },
  { id: "vigia", n: 6, nombre: "Plan vigía", fase: "acc", img: "playa-faro", pregunta: "¿Qué tan probable es cada uno?",
    producto: "Probabilidad de los escenarios", rasgo: "vigila cuán probable es cada escenario", cifra: "4 probabilidades" },
  { id: "estrategias", n: 7, nombre: "Estrategias", fase: "acc", img: "letrero-meta", pregunta: "¿Cómo llegamos?",
    producto: "Objetivos, metas y acciones", rasgo: "las acciones priorizadas hacia la apuesta", cifra: "5 acciones" },
];
export const paso = (id) => PASOS.find((p) => p.id === id);

/*
 * EMBUDO — el modelo como embudo con propósito (plan T3 §1): siete franjas de arriba abajo, cada
 * una más angosta. Gancho de T3: el embudo ilustrado arriba y las franjas que se llenan.
 * llenos: cuántas franjas están puestas (en orden) o un Set de ids · ver: "pregunta" | "producto" | "cifra" | null.
 * nuevo: id de la franja que acaba de entrar (cae animada). Cada franja: número, objeto, nombre y fase escrita.
 */
export function Embudo({ llenos = 7, ver = "pregunta", nuevo = null, resalta = null, compacto = false }) {
  const puesto = (p, k) => (typeof llenos === "number" ? k < llenos : llenos.has(p.id));
  const n = PASOS.filter(puesto).length;
  return (
    <figure className="ph-embudo" data-compacto={compacto ? "1" : undefined} style={{ margin: 0 }} role="img"
      aria-label={`Embudo del modelo voluntarista: ${n} de 7 pasos puestos${n ? `: ${PASOS.filter(puesto).map((p) => p.nombre).join(", ")}` : ""}.`}>
      <Img id="embudo" alto={compacto ? 40 : 54} style={{ margin: "0 auto 2px" }} />
      <ol aria-hidden="true">
        {PASOS.map((p, k) => {
          const on = puesto(p, k);
          const f = FASES[p.fase];
          return (
            <li key={"f-" + p.id} className="ph-franja" data-paso={p.id} data-on={on ? "1" : undefined} data-resalta={resalta === p.id ? "1" : undefined}
              style={{ width: `${100 - k * 5.5}%`, "--fase": f.color }}>
              <span className={on && nuevo === p.id ? "ph-franja-in of-cae" : "ph-franja-in"}>
                <span className="ph-franja-n">{on ? p.n : "?"}</span>
                {on ? <>
                  {!compacto && <Img id={p.img} alto={28} style={{ flex: "none" }} />}
                  <span className="ph-franja-txt"><b>{p.nombre}</b>{ver && !compacto && <small>{ver === "fase" ? f.nombre : p[ver]}</small>}</span>
                </> : <span className="ph-franja-txt ph-franja-vacia">paso {p.n}</span>}
              </span>
            </li>
          );
        })}
      </ol>
    </figure>
  );
}

export const CSS_PH4 = `
.ph-embudo ol { list-style: none; margin: 0; padding: 0; display: grid; justify-items: center; gap: 4px; }
.ph-franja { min-height: 44px; border-radius: 10px; border: 2px dashed #4a5262; background: rgba(255,255,255,.03); display: flex; }
.ph-embudo[data-compacto] .ph-franja { min-height: 30px; }
.ph-franja[data-on] { border-style: solid; border-color: #3A3F49; border-left: 7px solid var(--fase); background: #F6EFD9; color: #1c1a16; }
.ph-franja[data-resalta] { box-shadow: 0 0 0 3px #F2C14E; }
.ph-franja-in { display: flex; align-items: center; gap: 6px; padding: 4px 8px; width: 100%; min-width: 0; }
.ph-franja-n { flex: none; display: grid; place-items: center; width: 24px; height: 24px; border-radius: 50%; background: #1c1a16; color: #F6EFD9; font: 800 12px/1 "Geist Mono", monospace; }
.ph-franja:not([data-on]) .ph-franja-n { background: transparent; border: 2px dashed #6b7282; color: #8E94A0; }
.ph-franja-txt { display: grid; min-width: 0; font: 700 14px/1.2 Geist, Inter, sans-serif; }
.ph-franja-txt small { font: 600 12px/1.2 Geist, Inter, sans-serif; color: #5b5240; }
.ph-franja-vacia { color: #8E94A0; font-weight: 600; font-size: 13px; }
.ph-fases { display: flex; flex-wrap: wrap; gap: 4px 10px; justify-content: center; font: 600 12px/1.2 Geist, Inter, sans-serif; color: #D7DAE0; }
.ph-fases span::before { content: ""; display: inline-block; width: 10px; height: 10px; margin-right: 4px; border-radius: 2px; background: var(--fase); vertical-align: -1px; }
`;

/* La leyenda de fases, escrita (el color nunca va solo). */
export function Fases() {
  return <p className="ph-fases" aria-label="Fases: anticipación, pasos 1 a 3; actores, paso 4; acción, pasos 5 a 7.">{Object.entries(FASES).map(([k, f]) => <span key={k} style={{ "--fase": f.color }}>{f.nombre} {k === "ant" ? "1–3" : k === "per" ? "4" : "5–7"}</span>)}</p>;
}

/* ═══════════════ T4 · Estado del arte y tendencias (presentación base; Bitar, 2014) ═══════════════ */

/*
 * LOS CINCO ANÁLISIS del estado del arte, con los nombres tal cual la presentación (plan T4, EA2).
 * def: paráfrasis de Noether (plan T4 §8.1). Cada uno con su objeto ilustrado y su nombre escrito.
 */
export const ANALISIS = {
  conceptual: { nombre: "Conceptual", sub: "qué es el tema y sus términos", img: "m:marco-pizarra" },
  contextual: { nombre: "Contextual", sub: "el entorno: país, sector, normas", img: "m:edificio-gobierno" },
  competitividad: { nombre: "Competitividad", sub: "los rivales y sus capacidades", img: "binoculares" },
  tendencias: { nombre: "Tendencias", sub: "y megatendencias: fuerzas largas", img: "m:globo" },
  cienciometrico: { nombre: "Cienciométrico", sub: "cuánto y qué se investiga", img: "universidad" },
};
export const cajonesAnalisis = (ids = Object.keys(ANALISIS)) => ids.map((id) => ({ id, ...ANALISIS[id], alto: 44 }));

/*
 * LAS SEIS TENDENCIAS MUNDIALES de Bitar (2014), cada una con UNA cifra real y su fuente
 * (plan T4 §9; proyecciones publicadas hasta 2013, dichas con su año, sin actualizar: §8.2).
 * Se dibujan como CORRIENTES de un río que empujan a todos (plan §1, regla 10), nunca como
 * flechas que llegan a un punto.
 */
export const TENDENCIAS = {
  tecnologias: { nombre: "Tecnologías disruptivas", img: "antena", cifra: "Cinco esferas; se acorta el paso del invento a la venta", fuente: "Bitar, 2014" },
  recursos: { nombre: "Recursos naturales", img: "m:grifo", cifra: "El 70 % del agua va a la agricultura", fuente: "Bitar, 2014" },
  demografia: { nombre: "Demografía", img: "anden-metro", cifra: "Clase media: 1.845 → 4.884 millones (2009–2030)", fuente: "Kharas, 2010" },
  urbanizacion: { nombre: "Urbanización", img: "edificio-oficinas", cifra: "Más del 90 % de América Latina en ciudades hacia 2030", fuente: "Bitar, 2014" },
  clima: { nombre: "Cambio climático", img: "m:nube-tormenta", cifra: "Lluvias que cambian y afectan las cosechas", fuente: "Bitar, 2014" },
  ciudadania: { nombre: "Empoderamiento ciudadano", img: "urna-vidrio", cifra: "Alfabetización: 84 % (2010) → 90 % (2030)", fuente: "UNESCO" },
};

/*
 * CADENA — de la tendencia al impacto (plan T4, EA6): cinco eslabones en orden.
 * valores: { [eslabon]: texto } · roto: id del eslabón mal hecho (borde coral punteado + «✗», no solo color)
 * · arreglado: id que ya se corrigió (✓). Los eslabones son de un objeto ilustrado (cadena) + su nombre.
 */
export const ESLABONES = [
  { id: "tendencia", nombre: "Tendencia" },
  { id: "cambia", nombre: "Qué cambia" },
  { id: "significa", nombre: "Qué significa para Altomira" },
  { id: "signo", nombre: "Oportunidad o riesgo" },
  { id: "vigilar", nombre: "Qué vigilar" },
];
export function Cadena({ valores, roto = null, arreglado = null, marcas = null, onTocar = null, deshabilitado = false }) {
  return (
    <ol className="ph-cadena" aria-label={`Cadena de impacto: ${ESLABONES.map((e) => `${e.nombre}: ${valores[e.id] ?? "vacío"}${e.id === roto ? " (mal hecho)" : ""}`).join("; ")}.`}>
      {ESLABONES.map((e, k) => {
        const m = marcas?.[e.id] ?? (e.id === arreglado ? "bien" : e.id === roto ? "mal" : undefined);
        const dentro = <><span className="ph-eslabon-n">{k + 1}</span>
          <span className="ph-eslabon-txt"><small>{m === "mal" ? "✗ " : m === "bien" ? "✓ " : ""}{e.nombre}</small>{valores[e.id] ?? "…"}</span></>;
        return (
          <li key={"e-" + e.id} className="ph-eslabon" data-eslabon={e.id} data-marca={m} aria-hidden={onTocar ? undefined : "true"}>
            {onTocar ? <button type="button" className="ph-eslabon-boton" data-renglon={e.id} disabled={deshabilitado} onClick={() => onTocar(e.id)}>{dentro}</button> : dentro}
          </li>
        );
      })}
    </ol>
  );
}

export const CSS_PH5 = `
.ph-cadena { list-style: none; margin: 0; padding: 0; display: grid; gap: 0; }
.ph-eslabon { position: relative; display: flex; gap: 8px; align-items: flex-start; padding: 7px 10px; margin-left: 10px; border-left: 3px solid #8E94A0; }
.ph-eslabon::before { content: ""; position: absolute; left: -10px; top: 12px; width: 14px; height: 9px; border: 3px solid #C9CDD5; border-radius: 6px; background: #141a26; }
.ph-eslabon-boton { all: unset; box-sizing: border-box; display: flex; gap: 8px; align-items: flex-start; width: 100%; min-height: 44px; cursor: pointer; touch-action: manipulation; border-radius: 8px; }
.ph-eslabon-boton:focus-visible { outline: 3px solid #6F86FF; }
.ph-eslabon-boton:disabled { cursor: default; }
.ph-eslabon-n { flex: none; display: grid; place-items: center; width: 22px; height: 22px; border-radius: 50%; background: #F6EFD9; color: #1c1a16; font: 800 12px/1 "Geist Mono", monospace; }
.ph-eslabon-txt { display: grid; gap: 1px; font: 600 14.5px/1.3 Geist, Inter, sans-serif; color: #F4F5F7; min-width: 0; }
.ph-eslabon-txt small { font: 700 11.5px/1.2 "Geist Mono", monospace; letter-spacing: .05em; text-transform: uppercase; color: #B6BBC5; }
.ph-eslabon[data-marca="mal"] { border-left: 3px dashed ${COLOR.mal}; background: rgba(242,139,106,.08); border-radius: 0 10px 10px 0; }
.ph-eslabon[data-marca="mal"] small { color: ${COLOR.mal}; }
.ph-eslabon[data-marca="bien"] { border-left-color: ${COLOR.bien}; background: rgba(79,194,178,.10); border-radius: 0 10px 10px 0; }
.ph-eslabon[data-marca="bien"] small { color: ${COLOR.bien}; }
.ph-rio { position: relative; overflow: hidden; border-radius: 14px; border: 1px solid #2f4a5c; background: linear-gradient(180deg, #17303d 0%, #12222c 100%); }
.ph-rio-agua { position: absolute; inset: auto 0 0 0; opacity: .9; }
.ph-corriente { stroke: ${TONO.ant}; stroke-width: 3; fill: none; stroke-linecap: round; stroke-dasharray: 10 12; animation: ph-fluye 1.6s linear infinite; }
@keyframes ph-fluye { to { stroke-dashoffset: -44; } }
@media (prefers-reduced-motion: reduce) { .ph-corriente { animation: none; } }
@keyframes ph-boya { 0%,100% { transform: translateY(0); } 50% { transform: translateY(-8px); } }
.ph-boya { animation: ph-boya 1.8s ease-in-out infinite; }
@media (prefers-reduced-motion: reduce) { .ph-boya { animation: none; } }
`;

/*
 * RÍO — la escena de las tendencias (plan T4 §1): corrientes cian que empujan al barco de Altomira
 * (y a todos), una roca cuando hay imponderable y una boya que sube y baja (lo pasajero).
 * Las corrientes son trazos exactos sobre el agua ilustrada (paso 6).
 * con: lista de lo que se muestra: "corriente" | "megacorriente" | "roca" | "boya".
 */
export function Rio({ con = ["corriente"], alto = 150, rotulo = null }) {
  const has = (k) => con.includes(k);
  return (
    <figure className="ph-rio" style={{ margin: 0, height: alto }} role="img"
      aria-label={`Río de tendencias: el barco de Altomira${has("megacorriente") ? ", una corriente que cruza todo el río" : has("corriente") ? ", una corriente por un carril" : ""}${has("roca") ? ", una roca que aparece de golpe" : ""}${has("boya") ? ", una boya que sube y baja sin mover el barco" : ""}.${rotulo ? ` ${rotulo}` : ""}`}>
      <Img id="mar-ondas" alto={Math.round(alto * 0.55)} className="ph-rio-agua" style={{ position: "absolute", left: 0, right: 0, bottom: 0, width: "100%", objectFit: "cover" }} />
      <svg viewBox="0 0 320 150" preserveAspectRatio="none" style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }} aria-hidden="true">
        {has("megacorriente") && [30, 62, 94, 126].map((y) => <path key={y} className="ph-corriente" d={`M0 ${y} Q80 ${y - 10} 160 ${y} T320 ${y}`} />)}
        {has("corriente") && !has("megacorriente") && <path className="ph-corriente" d="M0 96 Q80 86 160 96 T320 96" />}
      </svg>
      <span style={{ position: "absolute", left: "40%", bottom: "18%" }}><Img id="barco-pesca" alto={Math.round(alto * 0.42)} /></span>
      {has("roca") && <span className="of-cae" style={{ position: "absolute", right: "8%", bottom: "14%" }}><Img id="piedra" alto={Math.round(alto * 0.36)} /></span>}
      {has("boya") && <span className="ph-boya" style={{ position: "absolute", left: "10%", bottom: "22%" }}><Img id="boya" alto={Math.round(alto * 0.34)} /></span>}
      {rotulo && <figcaption style={{ position: "absolute", left: 8, top: 6, right: 8, font: "700 13px/1.25 Geist, Inter, sans-serif", color: "#F4F5F7", textShadow: "0 1px 3px #000" }}>{rotulo}</figcaption>}
    </figure>
  );
}

/* ═══════════════ T5 · Factores de cambio (presentación base; Godet, 2000) ═══════════════ */

/*
 * ÁRBOL DE COMPETENCIAS (Giget, en Godet 2000, ficha 3): la metáfora es del autor, así que el
 * árbol ilustrado es fiel. Tres zonas CON TRONCO (si no, sería un árbol tecnológico):
 * raíces = competencias técnicas y saber-hacer; tronco = capacidad de producción; ramas =
 * productos y mercados. Cada zona: su nombre escrito, su rasgo y las tarjetas que le cayeron.
 * puestos: [{ id, corto, zona, ok }] · marcas: { [zona]: "bien" | "mal" } · onTocar(zona).
 */
export const ZONAS_ARBOL = [
  { id: "ramas", nombre: "Ramas", sub: "productos y mercados", desde: 0, hasta: 0.57 },
  { id: "tronco", nombre: "Tronco", sub: "capacidad de producción", desde: 0.57, hasta: 0.74 },
  { id: "raices", nombre: "Raíces", sub: "competencias y saber-hacer", desde: 0.74, hasta: 1 },
];
/* El árbol «en tres pisos»: cada zona lleva su tajada del mismo árbol ilustrado, así crece con sus tarjetas sin despegarse del dibujo. */
export function Arbol({ puestos = [], marcas = {}, onTocar = null, deshabilitado = false, ancho = 118 }) {
  const [w0, h0] = ILUSTRADOS["arbol-raices"];
  const altoImg = (ancho * h0) / w0;
  return (
    <div className="ph-arbol" role="group" aria-label="Árbol de competencias: ramas, tronco y raíces">
      {ZONAS_ARBOL.map((z) => {
        const aqui = puestos.filter((p) => p.zona === z.id);
        const h = (z.hasta - z.desde) * altoImg;
        return (
          <button key={"z-" + z.id} type="button" className="ph-zona" data-cajon={z.id} data-marca={marcas[z.id]}
            disabled={deshabilitado || !onTocar} onClick={() => onTocar?.(z.id)}
            aria-label={`${z.nombre}: ${z.sub}. ${aqui.length ? `Tiene: ${aqui.map((p) => p.corto).join(", ")}` : "Vacía"}`}>
            <span className="ph-tajada" aria-hidden="true" style={{ width: ancho, height: h, backgroundImage: `url(${rutaIlustrado("arbol-raices")})`, backgroundSize: `${ancho}px ${altoImg}px`, backgroundPosition: `0 ${-z.desde * altoImg}px` }} />
            <span className="ph-zona-txt">
              <span className="ph-cajon-nombre">{z.nombre}</span>
              <span className="ph-cajon-sub">{z.sub}</span>
              <span className="ph-chips" aria-hidden="true">{aqui.map((p) => <span key={"c-" + p.id} className="ph-chip" data-ok={p.ok ? "1" : "0"}>{p.corto}</span>)}</span>
            </span>
          </button>
        );
      })}
    </div>
  );
}

/*
 * MATRIZ DEL CAMBIO (Godet, caso Axa; presentación: «anhelados», Godet: «deseables»).
 * Las columnas van por la ACTITUD de la organización, no por si el cambio es bueno o malo (E-FC4).
 */
export const CAMBIOS = {
  esperados: { nombre: "Esperados", sub: "llegarán", pregunta: "¿Qué hacer si llega?", img: "calendario-pared" },
  temidos: { nombre: "Temidos", sub: "se quieren evitar", pregunta: "¿Qué hacer para evitarlo?", img: "m:nube-tormenta" },
  anhelados: { nombre: "Anhelados", sub: "se quieren lograr", pregunta: "¿Qué hacer para lograrlo?", img: "letrero-meta" },
};

/*
 * DOFA con el árbol (Godet, ficha 5): lo interno sale del árbol, lo externo del entorno.
 * dentro/fuera va ESCRITO en cada cajón (no solo el color ámbar o cian).
 */
export const DOFA = {
  fortaleza: { nombre: "Fortaleza", sub: "dentro · del árbol", img: "muro-contencion", lado: "dentro" },
  debilidad: { nombre: "Debilidad", sub: "dentro · del árbol", img: "puente-grietas", lado: "dentro" },
  oportunidad: { nombre: "Oportunidad", sub: "fuera · del entorno", img: "puerta-embarque", lado: "fuera" },
  amenaza: { nombre: "Amenaza", sub: "fuera · del entorno", img: "m:nube-tormenta", lado: "fuera" },
};
export const cajonesDofa = () => Object.entries(DOFA).map(([id, d]) => ({ id, ...d, alto: 42 }));

/*
 * ÁBACO DE RÉGNIER (Godet, ficha 10): colores del semáforo SOLO dentro del mosaico (plan T5 §6),
 * con su leyenda siempre a la vista y un signo en cada cuadro (no depende del color); blanco y
 * negro llevan además rayas. El ábaco no busca consenso: muestra dónde está la divergencia.
 */
export const REGNIER = {
  vv: { nombre: "Muy de acuerdo", c: "#2E9E4F", t: "#fff", s: "++" },
  v: { nombre: "De acuerdo", c: "#9AD68F", t: "#10301a", s: "+" },
  n: { nombre: "Dudoso", c: "#F0A43A", t: "#3a2405", s: "?" },
  r: { nombre: "En desacuerdo", c: "#F4AAA4", t: "#4a1410", s: "−" },
  rr: { nombre: "Muy en desacuerdo", c: "#D9433B", t: "#fff", s: "−−" },
  b: { nombre: "Voto en blanco", c: "#FFFFFF", t: "#222", s: "B", rayas: true },
  x: { nombre: "Abstención", c: "#15171C", t: "#fff", s: "A", rayas: true },
};
const ORDEN_REGNIER = ["vv", "v", "n", "r", "rr", "b", "x"];
export function Leyenda() {
  return (
    <ul className="ph-leyenda" aria-label="Leyenda del ábaco">
      {ORDEN_REGNIER.map((k) => <li key={"l-" + k}><Cuadro k={k} />{REGNIER[k].nombre}</li>)}
    </ul>
  );
}
function Cuadro({ k, chico = true }) {
  const r = REGNIER[k];
  return <span className="ph-cuadro" data-k={k} data-rayas={r.rayas ? "1" : undefined} data-chico={chico ? "1" : undefined} style={{ "--c": r.c, color: r.t }} aria-hidden="true">{r.s}</span>;
}
/*
 * MOSAICO — filas = factores, columnas = expertos. Cada fila es un botón (se toca la fila).
 * filas: [{ id, nombre, votos: ["vv"|"v"|"n"|"r"|"rr"|"b"|"x", …] }] · ordenada: ids de filas
 * cuyos cuadros se reordenan por color (para ver el reparto) · marcas: { [fila]: "bien"|"mal" }.
 */
export function Mosaico({ filas, onFila = null, marcas = {}, ordenada = [], deshabilitado = false, resalta = null }) {
  const n = filas[0]?.votos.length ?? 0;
  return (
    <div className="ph-mosaico" role="group" aria-label="Mosaico del ábaco: factores por expertos">
      <div className="ph-mos-exp" aria-hidden="true"><span>Experto</span>{Array.from({ length: n }, (_, k) => <b key={k}>{k + 1}</b>)}</div>
      {filas.map((f) => {
        const votos = ordenada.includes(f.id) ? [...f.votos].sort((a, b) => ORDEN_REGNIER.indexOf(a) - ORDEN_REGNIER.indexOf(b)) : f.votos;
        return (
          <button key={"f-" + f.id} type="button" className="ph-mos-fila" data-fila={f.id} data-marca={marcas[f.id]} data-resalta={resalta === f.id ? "1" : undefined}
            disabled={deshabilitado || !onFila} onClick={() => onFila?.(f.id)}
            aria-label={`${f.nombre}: ${f.votos.map((v, k) => `experto ${k + 1} ${REGNIER[v].nombre.toLowerCase()}`).join(", ")}`}>
            <span className="ph-mos-nombre">{marcas[f.id] === "bien" ? "✓ " : marcas[f.id] === "mal" ? "✗ " : ""}{f.nombre}{ordenada.includes(f.id) && <small className="ph-mos-orden"> · ordenados por color</small>}</span>
            <span className="ph-mos-cuadros" data-ordenada={ordenada.includes(f.id) ? "1" : undefined}>{votos.map((v, k) => <Cuadro key={k + v} k={v} chico={false} />)}</span>
          </button>
        );
      })}
    </div>
  );
}

/*
 * PLANO IGO — importancia (vertical) × gobernabilidad (horizontal). Cuatro cuadrantes tocables;
 * nombres PROVISIONALES de Noether (plan T5 §8.1): éxito, retos, menos urgentes, innecesarios.
 * puestos: [{ id, corto, cuad, ok }] · marcas: { [cuad]: "bien"|"mal" } · revela: muestra qué hacer.
 */
export const CUADRANTES = {
  retos: { nombre: "Retos", que: "vigilar y buscar aliados", imp: "alta", gob: "baja", img: "binoculares" },
  exito: { nombre: "Elementos de éxito", que: "actuar ya", imp: "alta", gob: "alta", img: "letrero-meta" },
  innecesarios: { nombre: "Innecesarios", que: "dejar de lado", imp: "baja", gob: "baja", img: "caneca" },
  urgentes: { nombre: "Menos urgentes", que: "atender después", imp: "baja", gob: "alta", img: "reloj-arena" },
};
export function PlanoIGO({ puestos = [], marcas = {}, onTocar = null, deshabilitado = false, revela = true }) {
  return (
    <figure className="ph-igo" style={{ margin: 0 }}>
      <span className="ph-igo-y" aria-hidden="true"><b>▲</b><span>Importancia</span></span>
      <div className="ph-igo-plano" role="group" aria-label="Plano IGO: importancia arriba, gobernabilidad a la derecha">
        {Object.entries(CUADRANTES).map(([id, q]) => {
          const aqui = puestos.filter((p) => p.cuad === id);
          return (
            <button key={"q-" + id} type="button" className="ph-cuad" data-cajon={id} data-marca={marcas[id]} disabled={deshabilitado || !onTocar} onClick={() => onTocar?.(id)}
              aria-label={`Importancia ${q.imp}, gobernabilidad ${q.gob}${revela ? `: ${q.nombre}, ${q.que}` : ""}. ${aqui.map((p) => p.corto).join(", ")}`}>
              <span className="ph-cuad-ejes" aria-hidden="true">I {q.imp} · G {q.gob}</span>
              <Img id={q.img} alto={30} style={{ opacity: revela ? 1 : 0.35 }} />
              {revela ? <span className="ph-cajon-nombre">{q.nombre}<small>{q.que}</small></span> : <span className="ph-cajon-nombre" style={{ color: "#8E94A0" }}>?</span>}
              <span className="ph-chips" aria-hidden="true">{aqui.map((p) => <span key={"p-" + p.id} className="ph-chip" data-ok={p.ok ? "1" : "0"}>● {p.corto}</span>)}</span>
            </button>
          );
        })}
      </div>
      <span className="ph-igo-x" aria-hidden="true">Gobernabilidad ▶</span>
    </figure>
  );
}

/* Familias de factores POR SU NATURALEZA (plan T5 §8.3: ejemplo, el material no da lista fija). */
export const FAMILIAS = {
  economica: { nombre: "Económica", img: "bolsa-dinero" },
  social: { nombre: "Social", img: "anden-metro" },
  ambiental: { nombre: "Ambiental", img: "m:montana" },
  tecnologica: { nombre: "Tecnológica", img: "antena" },
  politica: { nombre: "Político-institucional", img: "m:edificio-gobierno" },
  organizacional: { nombre: "Organizacional", img: "tablero-organigrama" },
};

export const CSS_PH6 = `
.ph-arbol { display: grid; gap: 3px; }
.ph-zona { display: grid; grid-template-columns: auto minmax(0, 1fr); gap: 8px; align-items: center; width: 100%; padding: 4px 8px 4px 4px; border-radius: 12px; border: 2px dashed #5a6272; background: rgba(27,30,36,.7); color: #F4F5F7;
  text-align: left; cursor: pointer; touch-action: manipulation; font: inherit; }
.ph-tajada { display: block; background-repeat: no-repeat; }
.ph-zona-txt { display: grid; gap: 1px; align-content: center; min-width: 0; }
.ph-zona .ph-chips { justify-content: flex-start; }
.ph-zona .ph-chip { font-size: 11.5px; }
.ph-zona:focus-visible { outline: 3px solid #F2C14E; outline-offset: 2px; }
.ph-zona:disabled { cursor: default; }
.ph-zona[data-marca="mal"] { border-style: solid; border-color: ${COLOR.mal}; background: rgba(242,139,106,.10); }
.ph-zona[data-marca="bien"] { border-style: solid; border-color: ${COLOR.bien}; background: rgba(79,194,178,.12); }
.ph-zona[data-marca="mal"] .ph-cajon-nombre::before { content: "✗ "; color: ${COLOR.mal}; }
.ph-zona[data-marca="bien"] .ph-cajon-nombre::before { content: "✓ "; color: ${COLOR.bien}; }
.ph-leyenda { list-style: none; margin: 0; padding: 6px 8px; display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 4px 8px; border-radius: 10px; background: #141820; border: 1px solid #3A3F49;
  font: 600 12px/1.2 Geist, Inter, sans-serif; color: #D7DAE0; }
.ph-leyenda li { display: flex; align-items: center; gap: 6px; }
.ph-cuadro { display: inline-grid; place-items: center; flex: none; background: var(--c); border: 1.5px solid rgba(0,0,0,.35); border-radius: 4px; font: 800 12px/1 "Geist Mono", monospace; }
.ph-cuadro[data-chico] { width: 22px; height: 18px; font-size: 10.5px; }
.ph-cuadro[data-rayas] { background-image: repeating-linear-gradient(45deg, transparent 0 4px, rgba(128,128,128,.55) 4px 5.5px); }
.ph-cuadro[data-k="x"] { border-color: #8E94A0; }
.ph-mosaico { display: grid; gap: 6px; }
.ph-mos-exp { display: grid; grid-template-columns: repeat(7, minmax(0, 1fr)); gap: 3px; padding: 0 8px; font: 700 11px/1 "Geist Mono", monospace; color: #B6BBC5; text-align: center; }
.ph-mos-exp span { grid-column: 1 / -1; text-align: left; font-family: Geist, Inter, sans-serif; }
.ph-mos-fila { display: grid; gap: 4px; width: 100%; padding: 6px 8px 8px; border-radius: 12px; border: 2px solid #3A3F49; background: #F6EFD9; color: #1c1a16; text-align: left;
  cursor: pointer; touch-action: manipulation; font: 700 14px/1.25 Geist, Inter, sans-serif; }
.ph-mos-fila:disabled { cursor: default; }
.ph-mos-fila:focus-visible { outline: 3px solid #6F86FF; outline-offset: 2px; }
.ph-mos-fila[data-marca="bien"] { border-color: #0e7f70; box-shadow: 0 0 0 3px rgba(79,194,178,.45); }
.ph-mos-fila[data-marca="mal"] { border-color: #b0402a; border-style: dashed; }
.ph-mos-fila[data-resalta] { box-shadow: 0 0 0 3px #F2C14E; }
.ph-mos-orden { font: 600 11.5px/1.2 Geist, Inter, sans-serif; color: #6b5f45; }
.ph-mos-cuadros { display: grid; grid-template-columns: repeat(7, minmax(0, 1fr)); gap: 3px; }
.ph-mos-cuadros .ph-cuadro { height: 30px; width: 100%; }
.ph-mos-cuadros[data-ordenada] .ph-cuadro { animation: ph-entra 420ms cubic-bezier(.3,1.4,.5,1) both; }
.ph-mos-cuadros[data-ordenada] .ph-cuadro:nth-child(2) { animation-delay: 50ms; } .ph-mos-cuadros[data-ordenada] .ph-cuadro:nth-child(3) { animation-delay: 100ms; }
.ph-mos-cuadros[data-ordenada] .ph-cuadro:nth-child(4) { animation-delay: 150ms; } .ph-mos-cuadros[data-ordenada] .ph-cuadro:nth-child(5) { animation-delay: 200ms; }
.ph-mos-cuadros[data-ordenada] .ph-cuadro:nth-child(6) { animation-delay: 250ms; } .ph-mos-cuadros[data-ordenada] .ph-cuadro:nth-child(7) { animation-delay: 300ms; }
.ph-igo { display: grid; grid-template-columns: 18px minmax(0, 1fr); grid-template-rows: auto auto; gap: 4px; }
.ph-igo-y { grid-row: 1; grid-column: 1; display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 4px; font: 700 12px/1 Geist, Inter, sans-serif; color: #D7DAE0; }
.ph-igo-y span { writing-mode: vertical-rl; transform: rotate(180deg); }
.ph-igo-x { grid-row: 2; grid-column: 2; text-align: right; font: 700 12px/1 Geist, Inter, sans-serif; color: #D7DAE0; }
.ph-igo-plano { grid-row: 1; grid-column: 2; display: grid; grid-template-columns: 1fr 1fr; gap: 0; border-left: 3px solid #D7DAE0; border-bottom: 3px solid #D7DAE0; border-radius: 0 12px 0 0; overflow: hidden;
  background: linear-gradient(180deg, rgba(79,201,224,.08), rgba(79,201,224,0)); }
.ph-cuad { display: grid; justify-items: center; align-content: start; gap: 2px; min-height: 124px; padding: 6px 4px; border: 1px dashed #4a5262; background: transparent; color: #F4F5F7; text-align: center;
  cursor: pointer; touch-action: manipulation; font: inherit; }
.ph-cuad .ph-cajon-nombre { font-size: 13.5px; }
.ph-cuad .ph-cajon-nombre small { display: block; font: 500 11.5px/1.2 Geist, Inter, sans-serif; color: #B6BBC5; }
.ph-cuad-ejes { font: 600 10px/1 "Geist Mono", monospace; color: #8E94A0; }
.ph-cuad:focus-visible { outline: 3px solid #F2C14E; outline-offset: -3px; }
.ph-cuad:disabled { cursor: default; }
.ph-cuad[data-marca="mal"] { border: 2px solid ${COLOR.mal}; background: rgba(242,139,106,.10); }
.ph-cuad[data-marca="bien"] { border: 2px solid ${COLOR.bien}; background: rgba(79,194,178,.12); }
.ph-cuad[data-marca="mal"] .ph-cajon-nombre::before { content: "✗ "; color: ${COLOR.mal}; }
.ph-cuad[data-marca="bien"] .ph-cajon-nombre::before { content: "✓ "; color: ${COLOR.bien}; }
@media (prefers-reduced-motion: reduce) { .ph-mos-cuadros[data-ordenada] .ph-cuadro { animation: none; } }
`;

/* ═══════════════ T6 · Variables estratégicas (Godet, 2000, ficha 6: análisis estructural) ═══════════════ */

export { PreguntaNumero } from "../../precalculo/proporciones/piezas/comun/delegacion.jsx";

/*
 * LAS VARIABLES DE JUGUETE DE ALTOMIRA (plan T6 §1: del listado de T5, reducidas y dichas así).
 * Colores por papel (plan T6 §6): cian = influencia (filas, eje vertical), violeta = dependencia
 * (columnas, eje horizontal). Nunca solo color: la fila dice «influye →» y la columna «recibe ↓».
 */
export const INF = "#4FC9E0";
export const DEP = "#B9A4FF";
export const VARIABLES = {
  for: { corto: "Forma\u00ADción", nombre: "Formación en catación", img: "hoja-catacion" },
  cli: { corto: "Lluvias", nombre: "Lluvias irregulares", img: "m:nube-tormenta" },
  cal: { corto: "Calidad", nombre: "Calidad del café", img: "taza-cata" },
  ing: { corto: "Ingreso", nombre: "Ingreso de los socios", img: "m:billetera" },
  pre: { corto: "Precio", nombre: "Precio internacional", img: "m:billete-usd" },
  pri: { corto: "Prima", nombre: "Prima por calidad", img: "m:pila-monedas" },
  sec: { corto: "Secado", nombre: "Planta de secado", img: "tanque-beneficio" },
  rel: { corto: "Relevo", nombre: "Relevo generacional", img: "testigo-relevos" },
  fer: { corto: "Feria", nombre: "Feria del pueblo", img: "recinto-ferial" },
};
export const sumaFila = (m, i) => m[i].reduce((s, v, j) => s + (j === i || v == null ? 0 : v), 0);
export const sumaCol = (m, j) => m.reduce((s, f, i) => s + (i === j || f[j] == null ? 0 : f[j]), 0);

/*
 * MATRIZ DE INFLUENCIAS DIRECTAS — «¿la variable de la FILA influye directamente en la de la COLUMNA?».
 * ids: variables en orden · m: n×n (null = casilla aún vacía, se pinta «·») · ocultas: ["i,j"] con «?».
 * conFila / conCol: muestra la columna de influencia (suma de fila) / la fila de dependencia (suma de columna).
 * sumasOcultas: { f: [i], c: [j] } se pintan «?» · filaVer / colVer: resaltadas · nueva: "i,j" entra con salto.
 * viaja: { tipo: "f"|"c", i } los números de esa fila o columna saltan uno a uno hacia su suma.
 */
export function Matriz({ ids, m, ocultas = [], conFila = false, conCol = false, sumasOcultas = { f: [], c: [] }, filaVer = null, colVer = null, nueva = null, viaja = null, unos = false }) {
  const n = ids.length;
  const celda = (i, j) => {
    if (i === j) return <td key={j} className="ph-mz-diag" aria-label="misma variable">—</td>;
    const k = `${i},${j}`;
    const v = m[i][j];
    const oculta = ocultas.includes(k);
    const enViaje = viaja && ((viaja.tipo === "f" && viaja.i === i) || (viaja.tipo === "c" && viaja.i === j));
    const orden = enViaje ? (viaja.tipo === "f" ? j : i) : 0;
    return (
      <td key={j + (enViaje ? "v" : "")} className="ph-mz-celda" data-celda={k} data-vacia={v == null ? "1" : undefined} data-cero={v === 0 ? "1" : undefined}
        data-fila={filaVer === i ? "1" : undefined} data-col={colVer === j ? "1" : undefined} data-nueva={nueva === k ? "1" : undefined}
        data-viaja={enViaje ? viaja.tipo : undefined} style={enViaje ? { animationDelay: `${orden * 220}ms` } : undefined}
        aria-label={`${VARIABLES[ids[i]].corto} sobre ${VARIABLES[ids[j]].corto}: ${oculta ? "por hallar" : v == null ? "vacía" : v}`}>
        {oculta ? "?" : v == null ? "·" : v}
      </td>
    );
  };
  return (
    <div className="ph-mz" role="group" aria-label="Matriz de influencias directas: la fila influye en la columna">
      <table className="ph-mz-tabla" data-sumas={conFila ? "1" : undefined}>
        <thead>
          <tr>
            <th className="ph-mz-esq" scope="col"><span style={{ color: INF }}>fila influye →</span><span style={{ color: DEP }}>↓ columna recibe</span></th>
            {ids.map((v, j) => (
              <th key={v} scope="col" className="ph-mz-col" data-col={colVer === j ? "1" : undefined}><Img id={VARIABLES[v].img} alto={22} style={{ margin: "0 auto" }} /><span>{VARIABLES[v].corto}</span></th>
            ))}
            {conFila && <th scope="col" className="ph-mz-suma ph-mz-suma-f"><span>Influencia</span><small>suma fila</small></th>}
          </tr>
        </thead>
        <tbody>
          {ids.map((v, i) => (
            <tr key={v}>
              <th scope="row" className="ph-mz-fil" data-fila={filaVer === i ? "1" : undefined}>{!conFila && <Img id={VARIABLES[v].img} alto={20} style={{ maxWidth: 24, objectFit: "contain" }} />}<span>{VARIABLES[v].corto}</span></th>
              {ids.map((_, j) => celda(i, j))}
              {conFila && <td className="ph-mz-suma ph-mz-suma-f" data-suma-f={i} data-fila={filaVer === i ? "1" : undefined}>{sumasOcultas.f.includes(i) ? "?" : sumaFila(m, i)}</td>}
            </tr>
          ))}
          {conCol && (
            <tr>
              <th scope="row" className="ph-mz-suma ph-mz-suma-c"><span>Dependencia</span><small>suma columna</small></th>
              {ids.map((_, j) => <td key={j} className="ph-mz-suma ph-mz-suma-c" data-suma-c={j} data-col={colVer === j ? "1" : undefined}>{sumasOcultas.c.includes(j) ? "?" : sumaCol(m, j)}</td>)}
              {conFila && <td className="ph-mz-suma" aria-hidden="true" />}
            </tr>
          )}
        </tbody>
      </table>
      <p className="ph-mz-escala">{unos ? "1 = hay influencia directa · 0 = no hay" : "0 nula · 1 débil · 2 mediana · 3 fuerte"}</p>
    </div>
  );
}

/*
 * PLANO INFLUENCIA-DEPENDENCIA (Godet): DEPENDENCIA en las abscisas, INFLUENCIA en las ordenadas.
 * Cortes en el promedio de las sumas; el pelotón es el centro. Zonas tocables; los puntos caen en su
 * coordenada exacta (datos exactos: con código, sobre la escena ilustrada).
 * puntos: [{ id, corto, inf, dep, ok }] · max: tope de los ejes · corte: { inf, dep } · radio: semiancho del pelotón.
 * cambiados: el pasante puso los ejes al revés (h04): rótulos y coordenadas intercambiados.
 */
export const ZONAS_MICMAC = {
  entrada: { nombre: "Entrada", sub: "mucha influencia, poca dependencia", img: "compuerta" },
  enlace: { nombre: "Enlace", sub: "mucha y mucha: inestables", img: "apreton-manos" },
  excluidas: { nombre: "Excluidas", sub: "poca y poca", img: "boya" },
  resultado: { nombre: "Resultado", sub: "poca influencia, mucha dependencia", img: "embudo" },
  peloton: { nombre: "Pelotón", sub: "en medio", img: null },
};
export function zonaDe({ inf, dep }, corte, radio) {
  if (Math.abs(inf - corte.inf) <= radio && Math.abs(dep - corte.dep) <= radio) return "peloton";
  if (inf > corte.inf) return dep > corte.dep ? "enlace" : "entrada";
  return dep > corte.dep ? "resultado" : "excluidas";
}
export function PlanoMicmac({ puntos = [], max = 12, corte = { inf: 6, dep: 6 }, radio = 1.5, marcas = {}, onTocar = null, deshabilitado = false, revela = true, cambiados = false, resalta = null }) {
  const W = 300, H = 250, x0 = 26, y0 = 12, w = W - x0 - 8, h = H - y0 - 30;
  const X = (v) => x0 + (v / max) * w, Y = (v) => y0 + h - (v / max) * h;
  const cx = X(corte.dep), cy = Y(corte.inf);
  const px = (p) => (cambiados ? X(p.inf) : X(p.dep)), py = (p) => (cambiados ? Y(p.dep) : Y(p.inf));
  const pct = (v, t) => `${(v / t) * 100}%`;
  const caja = {
    entrada: { left: pct(x0, W), top: pct(y0, H), width: pct(cx - x0, W), height: pct(cy - y0, H) },
    enlace: { left: pct(cx, W), top: pct(y0, H), width: pct(x0 + w - cx, W), height: pct(cy - y0, H) },
    excluidas: { left: pct(x0, W), top: pct(cy, H), width: pct(cx - x0, W), height: pct(y0 + h - cy, H) },
    resultado: { left: pct(cx, W), top: pct(cy, H), width: pct(x0 + w - cx, W), height: pct(y0 + h - cy, H) },
  };
  const rx = (radio / max) * w, ry = (radio / max) * h;
  caja.peloton = { left: pct(cx - rx - 6, W), top: pct(cy - ry - 6, H), width: pct(2 * rx + 12, W), height: pct(2 * ry + 12, H) };
  const ejeX = cambiados ? "Influencia" : "Dependencia", ejeY = cambiados ? "Dependencia" : "Influencia";
  return (
    <figure className="ph-micmac" style={{ margin: 0 }} data-cambiados={cambiados ? "1" : undefined}>
      <div className="ph-mm-lienzo" style={{ aspectRatio: `${W} / ${H}` }}>
        <svg viewBox={`0 0 ${W} ${H}`} className="ph-mm-svg" aria-hidden="true">
          <line x1={x0} y1={y0 + h} x2={x0 + w} y2={y0 + h} stroke={cambiados ? INF : DEP} strokeWidth="3" />
          <line x1={x0} y1={y0} x2={x0} y2={y0 + h} stroke={cambiados ? DEP : INF} strokeWidth="3" />
          <path d={`M${x0 + w} ${y0 + h} l-7 -4 v8 z`} fill={cambiados ? INF : DEP} />
          <path d={`M${x0} ${y0} l-4 7 h8 z`} fill={cambiados ? DEP : INF} />
          <line x1={cx} y1={y0} x2={cx} y2={y0 + h} stroke="#6b7385" strokeDasharray="5 4" />
          <line x1={x0} y1={cy} x2={x0 + w} y2={cy} stroke="#6b7385" strokeDasharray="5 4" />
          <ellipse cx={cx} cy={cy} rx={rx + 4} ry={ry + 4} fill="rgba(242,193,78,.10)" stroke="#F2C14E" strokeDasharray="3 3" />
          {[0, max / 2, max].map((t) => <text key={"x" + t} x={X(t)} y={y0 + h + 13} textAnchor="middle" className="ph-mm-num">{t}</text>)}
          {[max / 2, max].map((t) => <text key={"y" + t} x={x0 - 5} y={Y(t) + 4} textAnchor="end" className="ph-mm-num">{t}</text>)}
          {puntos.map((p) => (
            <g key={"p-" + p.id} className="ph-mm-punto" style={{ transform: `translate(${px(p)}px, ${py(p)}px)` }} data-punto={p.id}>
              <circle r={resalta === p.id ? 9 : 7} fill={p.ok === false ? "#F2C14E" : "#F4F5F7"} stroke="#141a26" strokeWidth="2" />
              {p.ok === false && <path d="M-3 -3 L3 3 M3 -3 L-3 3" stroke="#141a26" strokeWidth="1.8" />}
              <text x="10" y="-8" className="ph-mm-et">{p.corto}</text>
            </g>
          ))}
        </svg>
        {Object.entries(caja).map(([id, st]) => {
          const z = ZONAS_MICMAC[id];
          return (
            <button key={"z-" + id} type="button" className="ph-mm-zona" data-cajon={id} data-zona={id} data-marca={marcas[id]} style={st}
              disabled={deshabilitado || !onTocar} onClick={() => onTocar?.(id)} aria-label={revela ? `${z.nombre}: ${z.sub}` : `Zona ${id === "peloton" ? "del centro" : ""}`}>
              {id !== "peloton" && revela && <span className="ph-mm-nombre">{z.img && <Img id={z.img} alto={22} style={{ display: "inline-block", verticalAlign: "middle", marginRight: 3 }} />}{z.nombre}</span>}
              {id === "peloton" && revela && <span className="ph-mm-nombre ph-mm-pel">Pelotón</span>}
            </button>
          );
        })}
      </div>
      <figcaption className="ph-mm-ejes"><span style={{ color: cambiados ? DEP : INF }}>▲ {ejeY} (vertical)</span><span style={{ color: cambiados ? INF : DEP }}>{ejeX} (horizontal) ▶</span></figcaption>
    </figure>
  );
}

export const CSS_PH7 = `
.ph-mz { display: grid; gap: 4px; }
.ph-mz-tabla { width: 100%; border-collapse: separate; border-spacing: 3px; table-layout: fixed; font: 700 16px/1 "Geist Mono", ui-monospace, monospace; }
.ph-mz-esq { width: 84px; vertical-align: bottom; text-align: left; font: 700 9.5px/1.25 Geist, Inter, sans-serif; }
.ph-mz-esq span { display: block; }
.ph-mz-col { padding: 2px 0 4px; border-bottom: 3px solid ${DEP}; font: 600 10px/1.1 Geist, Inter, sans-serif; letter-spacing: -.02em; color: #E7E9EE; text-align: center; overflow: hidden; }
.ph-mz-col span { display: block; margin-top: 2px; }
.ph-mz-fil { display: flex; align-items: center; gap: 3px; padding: 4px 3px 4px 0; border-right: 3px solid ${INF}; font: 600 11px/1.1 Geist, Inter, sans-serif; letter-spacing: -.02em; color: #E7E9EE; text-align: left; height: 36px; box-sizing: border-box; }
.ph-mz-fil img { flex: none; }
.ph-mz-fil span { min-width: 0; white-space: nowrap; }
.ph-mz-celda, .ph-mz-diag { height: 36px; text-align: center; border-radius: 7px; background: #F6EFD9; color: #1c1a16; }
.ph-mz-diag { background: #2a2f3a; color: #6b7385; }
.ph-mz-celda[data-vacia] { background: #222733; color: #6b7385; border: 1.5px dashed #4a5262; }
.ph-mz-celda[data-cero] { color: #8a7f68; }
.ph-mz-celda[data-fila], .ph-mz-fil[data-fila] { box-shadow: inset 0 0 0 3px ${INF}; }
.ph-mz-celda[data-col], .ph-mz-col[data-col] { box-shadow: inset 0 0 0 3px ${DEP}; }
.ph-mz-celda[data-fila][data-col] { box-shadow: inset 0 0 0 3px ${INF}, 0 0 0 3px ${DEP}; }
.ph-mz-suma { height: 36px; text-align: center; border-radius: 7px; font: 800 16px/1 "Geist Mono", monospace; }
.ph-mz-suma-f { background: rgba(79,201,224,.16); color: ${INF}; border: 2px solid ${INF}; }
.ph-mz-suma-c { background: rgba(185,164,255,.16); color: ${DEP}; border: 2px solid ${DEP}; }
th.ph-mz-suma { font: 700 10px/1.15 Geist, Inter, sans-serif; padding: 2px; }
th.ph-mz-suma span { display: block; } th.ph-mz-suma small { display: block; font-size: 9px; font-weight: 600; opacity: .85; }
th.ph-mz-suma-f { width: 48px; } .ph-mz-tabla[data-sumas] .ph-mz-esq { width: 64px; } th.ph-mz-suma { font-size: 9.5px; letter-spacing: -.02em; } th.ph-mz-suma-c { text-align: left; }
.ph-mz-escala { margin: 0; text-align: center; font: 600 11.5px/1.3 Geist, Inter, sans-serif; color: #B6BBC5; }
@keyframes ph-mz-nueva { 0% { transform: scale(.4); background: #F2C14E; } 60% { transform: scale(1.15); } 100% { transform: none; } }
.ph-mz-celda[data-nueva] { animation: ph-mz-nueva 520ms cubic-bezier(.3,1.4,.5,1) both; }
@keyframes ph-mz-viaja-f { 0% { transform: none; } 45% { transform: translateX(14px) scale(1.18); background: ${INF}; } 100% { transform: none; } }
@keyframes ph-mz-viaja-c { 0% { transform: none; } 45% { transform: translateY(12px) scale(1.18); background: ${DEP}; } 100% { transform: none; } }
.ph-mz-celda[data-viaja="f"] { animation: ph-mz-viaja-f 600ms ease-in-out both; }
.ph-mz-celda[data-viaja="c"] { animation: ph-mz-viaja-c 600ms ease-in-out both; }
.ph-micmac { display: grid; gap: 4px; }
.ph-mm-lienzo { position: relative; width: 100%; }
.ph-mm-svg { position: absolute; inset: 0; width: 100%; height: 100%; pointer-events: none; z-index: 2; overflow: visible; }
.ph-mm-num { font: 600 10px "Geist Mono", monospace; fill: #8E94A0; }
.ph-mm-et { font: 700 11.5px Geist, Inter, sans-serif; fill: #F4F5F7; paint-order: stroke; stroke: #141a26; stroke-width: 3px; }
.ph-mm-punto { transition: transform 900ms cubic-bezier(.5,0,.3,1); }
.ph-mm-zona { position: absolute; display: grid; place-items: start center; padding: 4px 2px; border: 1px dashed #4a5262; background: transparent; color: #F4F5F7; cursor: pointer; touch-action: manipulation; font: inherit; z-index: 1; }
.ph-mm-zona[data-zona="peloton"] { border-radius: 50%; border: none; place-items: center; z-index: 3; }
.ph-mm-zona[data-zona="entrada"] { place-items: start end; }
.ph-mm-zona[data-zona="enlace"] { place-items: start end; }
.ph-mm-zona[data-zona="excluidas"] { place-items: start start; }
.ph-mm-zona[data-zona="resultado"] { place-items: start end; }
.ph-mm-zona:focus-visible { outline: 3px solid #F2C14E; outline-offset: -3px; }
.ph-mm-zona:disabled { cursor: default; }
.ph-mm-zona[data-marca="mal"] { border: 2px solid ${COLOR.mal}; background: rgba(242,139,106,.14); }
.ph-mm-zona[data-marca="bien"] { border: 2px solid ${COLOR.bien}; background: rgba(79,194,178,.16); }
.ph-mm-zona[data-zona="peloton"][data-marca] { border-radius: 50%; }
.ph-mm-zona[data-marca="mal"] .ph-mm-nombre::before { content: "✗ "; color: ${COLOR.mal}; }
.ph-mm-zona[data-marca="bien"] .ph-mm-nombre::before { content: "✓ "; color: ${COLOR.bien}; }
.ph-mm-nombre { font: 700 12px/1.1 Geist, Inter, sans-serif; color: #E7E9EE; background: rgba(20,26,38,.7); padding: 2px 4px; border-radius: 6px; }
.ph-mm-pel { font-size: 10.5px; color: #F2C14E; }
.ph-mm-ejes { display: flex; justify-content: space-between; gap: 6px; font: 700 12px/1.2 Geist, Inter, sans-serif; }
@media (prefers-reduced-motion: reduce) { .ph-mz-celda[data-nueva], .ph-mz-celda[data-viaja] { animation: none; } .ph-mm-punto { transition: none; } }
`;
