/*
 * PROSPECTIVA · T9 ESCENARIOS · lo común de los Hacer de Gen.
 *
 * Archivo propio (no en hacer.jsx) para que T9 salga de main sin depender de los PR de T8 (#995):
 * importa lo genérico de hacer.jsx tal como está en main y agrega solo lo de escenarios.
 *   CONDICIONES           las cinco condiciones de Godet (ficha 1) + «el camino».
 *   <Camino>              un escenario dibujado como carretera de hoy a 2035 con sus hitos; sin hitos,
 *                         la carretera queda vacía (E-EC1: escenario sin camino).
 *   <Conos>               el cono de futuros (posibles ⊃ plausibles ⊃ probables) con la línea del
 *                         tendencial; marca dónde cae cada escenario clasificado (plan T9 EC2).
 *   MORFO, <TablaMorfo>   la tabla morfológica de Altomira: componentes × configuraciones; un escenario
 *                         es UN camino que toca una casilla por fila (plan §1: nunca un árbol).
 *   cuenta(morfo, excl)   cuántos caminos hay, quitando los que pasan por un par excluido.
 *   EJES, <PlanoEjes>     los dos ejes de Schwartz cruzados: cuatro espacios de futuro, con su nombre;
 *                         una tendencia firme apaga medio plano, dos ejes dependientes vuelven
 *                         imposibles dos cuadrantes (E-EC4).
 * Colores (plan T9 §6): cian = futuros posibles y exploratorios, violeta = apuesta y normativo,
 * ámbar = Altomira, rosa = excluido o imposible. Coral solo error. Nada depende solo del color: lo
 * excluido va rayado y con «excluido» escrito; la apuesta, con banderín y nombre.
 * Imágenes: objetos del catálogo ilustrado de Gemini ya revisados. Las cuatro ilustraciones de
 * Altomira 2035 por cuadrante (plan §6) aún no existen: este turno no tiene generador (anotado en la
 * orden). Tabla, contador, cono y plano llevan datos exactos: van con código, sobre objetos ilustrados.
 */
import { useEffect, useState } from "react";
import { Img, TONO } from "./hacer.jsx";

export const CIAN = TONO.ant;
export const VIO = TONO.acc;
export const AMB = TONO.per;
export const ROSA = TONO.neg;

/* ─── EC1 · Qué es un escenario (Godet, ficha 1) ─── */
export const CONDICIONES = {
  pertinencia: { nombre: "Pertinencia", sub: "trata del problema", img: "m:lupa" },
  coherencia: { nombre: "Coherencia", sub: "no se contradice", img: "pieza-rompecabezas" },
  verosimilitud: { nombre: "Verosimilitud", sub: "podría pasar de verdad", img: "binoculares" },
  importancia: { nombre: "Importancia", sub: "cambia mucho el futuro", img: "megafono" },
  transparencia: { nombre: "Transparencia", sub: "se ve de dónde sale", img: "urna-vidrio" },
  camino: { nombre: "Le falta el camino", sub: "solo hay imagen final", img: "m:carretera" },
};

/*
 * CAMINO — hitos: [{ ano, texto }] · final: { texto, img } · sello: texto que se estampa (o null).
 * Sin hitos la vía queda punteada y vacía: así se VE que falta el camino.
 */
export function Camino({ titulo, hitos = [], final, sello = null, arreglo = null }) {
  const vacia = hitos.length === 0;
  return (
    <div className="es-camino of-cae" data-camino data-vacia={vacia ? "1" : undefined}>
      <p className="es-camino-tit"><small>Borrador del pasante</small>{titulo}</p>
      <div className="es-via" aria-label={vacia ? "Sin hitos entre hoy y 2035" : `Camino: ${hitos.map((h) => `${h.ano}, ${h.texto}`).join("; ")}`}>
        <span className="es-hito es-hito--hoy"><b>Hoy</b></span>
        {vacia
          ? <span className="es-hueco">¿Cómo se llega? Nada escrito.</span>
          : hitos.map((h) => <span key={h.ano} className="es-hito"><b>{h.ano}</b>{h.texto}</span>)}
        <span className="es-hito es-hito--fin">{final.img && <Img id={final.img} alto={34} />}<b>2035</b>{final.texto}</span>
      </div>
      {sello && <span className="es-sello" role="status">No cumple: {sello}</span>}
      {arreglo && <p className="es-arreglo of-cae"><b>Arreglado:</b> {arreglo}</p>}
    </div>
  );
}

/* ─── EC2 · Tipos de escenarios: el cono ─── */
/*
 * CONOS — marcas: [{ id, corto, tipo: "tendencial"|"contrastado"|"normativo", lado? }]
 * Tendencial: sobre la línea que prolonga hoy. Contrastado: contra un borde del cono (arriba o abajo).
 * Normativo: banderín violeta en 2035 con la flecha que vuelve hacia hoy (se construye hacia atrás).
 */
export function Conos({ marcas = [], resalta = null }) {
  const W = 320, H = 190, x0 = 22, x1 = 214, cy = 95;
  const borde = (f) => ({ arriba: cy - f, abajo: cy + f });
  const anillos = [
    { id: "posibles", f: 80, fill: "#4FC9E018", rot: "posibles" },
    { id: "plausibles", f: 54, fill: "#4FC9E022", rot: "plausibles" },
    { id: "probables", f: 28, fill: "#4FC9E033", rot: "probables" },
  ];
  const ten = marcas.filter((m) => m.tipo === "tendencial");
  const con = marcas.filter((m) => m.tipo === "contrastado");
  const nor = marcas.filter((m) => m.tipo === "normativo");
  const fBorde = (x) => ((x - x0) / (x1 - x0)) * 80;
  return (
    <svg className="es-conos" viewBox={`0 0 ${W} ${H}`} role="img"
      aria-label={`Cono de futuros. Tendenciales: ${ten.map((m) => m.corto).join(", ") || "ninguno"}. Contrastados: ${con.map((m) => m.corto).join(", ") || "ninguno"}. Normativos: ${nor.map((m) => m.corto).join(", ") || "ninguno"}.`}>
      <defs><marker id="es-flecha" viewBox="0 0 8 8" refX="4" refY="4" markerWidth="6" markerHeight="6" orient="auto"><path d="M8,0 L0,4 L8,8 Z" fill={VIO} /></marker></defs>
      {anillos.map((a) => {
        const b = borde(a.f);
        return (
          <g key={a.id}>
            <path d={`M${x0},${cy} L${x1},${b.arriba} L${x1},${b.abajo} Z`} fill={a.fill} stroke={CIAN} strokeWidth={resalta === a.id ? 2.4 : 1} strokeOpacity=".7" />
            <text x={x1 - 4} y={b.arriba + 11} textAnchor="end" className="es-cono-rot">{a.rot}</text>
          </g>
        );
      })}
      <line x1={x0} y1={cy} x2={x1} y2={cy} stroke={AMB} strokeWidth="2.4" strokeDasharray="6 4" />
      <text x={x0 + 26} y={cy - 6} className="es-cono-rot" style={{ fill: AMB }}>tendencial →</text>
      <circle cx={x0} cy={cy} r="5" fill={AMB} /><text x={x0 - 4} y={cy + 18} className="es-cono-rot">hoy</text>
      <text x={x1} y={H - 3} textAnchor="end" className="es-cono-rot">2035</text>
      <text x={274} y={16} textAnchor="middle" className="es-cono-rot" style={{ fill: VIO }}>normativos</text>
      {ten.map((m, k) => {
        const x = k % 2 === 0 ? 92 : 166; const abajo = true;
        return (
          <g key={m.id} className="es-marca" data-marca-tipo="tendencial">
            <circle cx={x} cy={cy} r="7" fill="#1B1E24" stroke={AMB} strokeWidth="2.4" />
            <text x={x} y={abajo ? cy + 21 : cy - 13} textAnchor="middle" className="es-cono-m">{m.corto}</text>
          </g>
        );
      })}
      {con.map((m, k) => {
        const arriba = k % 2 === 0; const x = 112 + Math.floor(k / 2) * 30; const f = fBorde(x) - 9;
        const y = arriba ? cy - f : cy + f;
        return (
          <g key={m.id} className="es-marca" data-marca-tipo="contrastado">
            <rect x={x - 7} y={y - 7} width="14" height="14" rx="2" fill="#1B1E24" stroke={CIAN} strokeWidth="2.4" />
            <text x={x} y={arriba ? y - 11 : y + 21} textAnchor="middle" className="es-cono-m">{m.corto}</text>
          </g>
        );
      })}
      {nor.map((m, k) => {
        const y = k % 2 === 0 ? cy - 34 : cy + 40;
        return (
          <g key={m.id} className="es-marca" data-marca-tipo="normativo">
            <path d={`M${244},${y} C ${190},${y} ${120},${cy - 3} ${x0 + 12},${cy - 2}`} fill="none" stroke={VIO} strokeWidth="1.6" strokeDasharray="3 3" markerEnd="url(#es-flecha)" />
            <path d={`M${248},${y + 8} L${248},${y - 18} L${266},${y - 12} L${248},${y - 6}`} fill={VIO} stroke={VIO} strokeWidth="1.6" strokeLinejoin="round" />
            <text x={274} y={y + 22} textAnchor="middle" className="es-cono-m">{m.corto}</text>
          </g>
        );
      })}
    </svg>
  );
}

/* ─── EC3 · Análisis morfológico ─── */
export const MORFO = [
  { id: "pre", nombre: "Precio del café", img: "m:billete-usd", conf: ["Bajo", "Estable", "Alto"] },
  { id: "cre", nombre: "Crecimiento", img: "silo", conf: ["Se achica", "Se mantiene", "Expansión agresiva"] },
  { id: "rel", nombre: "Relevo", img: "testigo-relevos", conf: ["Los jóvenes se van", "Algunos se quedan", "Los jóvenes vuelven"] },
  { id: "cli", nombre: "Clima", img: "m:nube-tormenta", conf: ["Lluvias regulares", "Lluvias irregulares", "Sequía larga"] },
];
/* Exclusión del plan T9 EC3: «precio bajo» + «expansión agresiva» no caben juntos. */
export const EXCLUSION = { a: ["pre", 0], b: ["cre", 2], texto: "Precio bajo + expansión agresiva" };

export function cuenta(morfo, exclusiones = []) {
  const total = morfo.reduce((p, f) => p * f.conf.length, 1);
  let quitar = 0;
  for (const e of exclusiones) {
    // caminos que pasan por las dos casillas: 1 · 1 · producto del resto de filas
    quitar += morfo.filter((f) => f.id !== e.a[0] && f.id !== e.b[0]).reduce((p, f) => p * f.conf.length, 1);
  }
  return total - quitar;
}
export const excluido = (camino, exclusiones = []) => exclusiones.some((e) => camino[e.a[0]] === e.a[1] && camino[e.b[0]] === e.b[1]);

/*
 * TABLA MORFOLÓGICA — morfo: filas · camino: { [fila]: índice } (una casilla por fila) ·
 * onTocar(fila, i) opcional (el estudiante arma su camino) · exclusiones · nueva: [fila, i] casilla recién
 * agregada · gira: si true y sin onTocar, el camino cambia solo cada 1,4 s (respeta reducir movimiento).
 */
export function TablaMorfo({ morfo = MORFO, camino: dado = null, onTocar = null, exclusiones = [], nueva = null, gira = false, compacta = false }) {
  const [auto, setAuto] = useState(() => Object.fromEntries(morfo.map((f) => [f.id, 0])));
  useEffect(() => {
    if (!gira || dado) return undefined;
    if (window.matchMedia?.("(prefers-reduced-motion: reduce)").matches) return undefined;
    const t = setInterval(() => setAuto(Object.fromEntries(morfo.map((f) => [f.id, Math.floor(Math.random() * f.conf.length)]))), 1400);
    return () => clearInterval(t);
  }, [gira, dado, morfo]);
  const camino = dado ?? auto;
  const fuera = excluido(camino, exclusiones);
  const esExcl = (f, i) => exclusiones.some((e) => (e.a[0] === f.id && e.a[1] === i) || (e.b[0] === f.id && e.b[1] === i));
  const frase = morfo.map((f) => `${f.nombre}: ${f.conf[camino[f.id]]}`).join("; ");
  return (
    <div className="es-morfo" data-compacta={compacta ? "1" : undefined}>
      <div className="es-morfo-filas" role="group" aria-label="Tabla morfológica de Altomira 2035">
        {morfo.map((f) => (
          <div key={f.id} className="es-fila" data-fila={f.id}>
            <span className="es-comp"><Img id={f.img} alto={compacta ? 20 : 26} /><b>{f.nombre}</b></span>
            <span className="es-confs" style={{ gridTemplateColumns: `repeat(${f.conf.length}, minmax(0, 1fr))` }}>
              {f.conf.map((c, i) => {
                const on = camino[f.id] === i;
                const props = { className: "es-conf", "data-conf": `${f.id}-${i}`, "data-on": on ? (fuera ? "fuera" : "1") : undefined,
                  "data-nueva": nueva && nueva[0] === f.id && nueva[1] === i ? "1" : undefined, "data-excl": esExcl(f, i) ? "1" : undefined };
                return onTocar
                  ? <button key={c} type="button" {...props} aria-pressed={on} onClick={() => onTocar(f.id, i)}>{c}</button>
                  : <span key={c} {...props}>{c}</span>;
              })}
            </span>
          </div>
        ))}
      </div>
      <p className={`es-escenario${fuera ? " es-escenario--fuera" : ""}`} aria-live="polite">
        <small>{fuera ? "Camino excluido (no es coherente)" : "Un escenario = un camino"}</small>{frase}
      </p>
    </div>
  );
}

/* ─── EC4 · Ejes de Peter Schwartz ─── */
export const EJES = {
  pre: { nombre: "Precio internacional del café", polos: ["Precio bajo", "Precio alto"], img: "m:billete-usd", tipo: "critica" },
  rel: { nombre: "¿Los jóvenes vuelven al campo?", polos: ["Los jóvenes se van", "Los jóvenes vuelven"], img: "testigo-relevos", tipo: "critica" },
  edad: { nombre: "La edad promedio de los socios sube", polos: ["La edad baja", "La edad sube"], img: "reloj-arena", tipo: "firme" },
  emp: { nombre: "El color de los sacos de exportación", polos: ["Sacos cafés", "Sacos verdes"], img: "etiqueta-tela", tipo: "menor" },
  tos: { nombre: "Precio que paga la tostadora nacional", polos: ["Paga poco", "Paga mucho"], img: "tostadora", tipo: "dependiente" },
};
/* Cuadrantes con x = pre, y = rel. Nombres y relatos de juguete (de Gen), dichos como tales. */
export const CUADRANTES_ES = {
  "1-1": { nombre: "Relevo con prima", relato: "Café bien pagado y jóvenes que vuelven a tostar y exportar.", img: "taza-marca-ambar" },
  "1-0": { nombre: "Prima sin manos", relato: "El café se paga bien, pero no hay quién lo recoja.", img: "canasta" },
  "0-1": { nombre: "Jóvenes sin prima", relato: "Vuelven los jóvenes, pero el café barato no da para vivir.", img: "granos-cafe" },
  "0-0": { nombre: "Campo vacío", relato: "Café barato y fincas sin relevo.", img: "lote-cerca" },
};

/*
 * PLANO DE EJES — x, y: ids de EJES (o null) · nombres: si true, cada cuadrante con su nombre e imagen ·
 * marca: clave "x-y" resaltada · prob: { "x-y": número 0–1 } medidor de probabilidad SMIC por cuadrante ·
 * bandera: clave con el banderín de la apuesta · revela: false esconde lo imposible hasta que se responda. Lo que no puede ser se raya en rosa y se dice.
 */
export function PlanoEjes({ x = null, y = null, revela = true, nombres = false, marca = null, prob = null, bandera = null, onTocar = null }) {
  const ex = x && EJES[x], ey = y && EJES[y];
  const apagado = (cx, cy) => {
    if (ex?.tipo === "firme" && cx === 0) return "Tendencia firme: este lado no va a pasar";
    if (ey?.tipo === "firme" && cy === 0) return "Tendencia firme: este lado no va a pasar";
    if (ex?.tipo === "menor" || ey?.tipo === "menor") return "Poco importante: no cambia el futuro del café";
    const dep = (x === "pre" && y === "tos") || (x === "tos" && y === "pre");
    if (dep && cx !== cy) return "Imposible: la tostadora sigue al precio internacional";
    return null;
  };
  const celdas = [[0, 1], [1, 1], [0, 0], [1, 0]];
  return (
    <div className="es-plano" data-plano>
      <span className="es-eje-y">{ey ? <><Img id={ey.img} alto={18} />{ey.nombre}</> : "Eje 2: sin elegir"}</span>
      <div className="es-plano-grid" role="group" aria-label="Cuatro espacios de futuro">
        {celdas.map(([cx, cy]) => {
          const k = `${cx}-${cy}`;
          const listo = ex && ey;
          const off = listo && revela ? apagado(cx, cy) : null;
          const q = CUADRANTES_ES[k];
          const P = prob?.[k];
          const Tag = onTocar && listo && !off ? "button" : "div";
          return (
            <Tag key={k} {...(Tag === "button" ? { type: "button", onClick: () => onTocar(k) } : {})} className="es-cuad" data-cuad={k}
              data-off={off ? "1" : undefined} data-marca={marca === k ? "1" : undefined} data-bandera={bandera === k ? "1" : undefined}>
              {listo && <small className="es-polos">{ex.polos[cx]} · {ey.polos[cy]}</small>}
              {off && <span className="es-off">{off}</span>}
              {!off && listo && nombres && <><Img id={q.img} alto={34} /><b>{q.nombre}</b></>}
              {!off && listo && !nombres && <span className="es-espacio">Espacio de futuro</span>}
              {P != null && (
                <span className="es-prob" role="img" aria-label={`Probabilidad según los expertos: ${Math.round(P * 100)} %`}>
                  <i style={{ width: `${P * 100}%` }} /><em>{Math.round(P * 100)} %</em>
                </span>
              )}
              {bandera === k && <span className="es-bandera of-cae"><Img id="mastil-banderas" alto={30} />Apuesta</span>}
              {!listo && <span className="es-espacio">?</span>}
            </Tag>
          );
        })}
      </div>
      <span className="es-eje-x">{ex ? <><Img id={ex.img} alto={18} />{ex.nombre}</> : "Eje 1: sin elegir"}</span>
    </div>
  );
}

export const CSS_ES = `
.es-camino { position: relative; display: grid; gap: 8px; padding: 10px; border-radius: 16px; background: #F6F1E7; color: #1B1E24; border: 2px solid ${AMB}; }
.es-camino-tit { margin: 0; font: 700 15px/1.3 Geist, Inter, sans-serif; }
.es-camino-tit small { display: block; font: 700 11px/1.2 "Geist Mono", monospace; color: #6A4A00; text-transform: uppercase; letter-spacing: .04em; }
.es-via { position: relative; display: grid; gap: 6px; padding-left: 18px; }
.es-via::before { content: ""; position: absolute; left: 6px; top: 6px; bottom: 6px; width: 4px; border-radius: 4px; background: #5A5F6A; }
.es-camino[data-vacia="1"] .es-via::before { background: repeating-linear-gradient(#B6BBC5 0 6px, transparent 6px 12px); }
.es-hito { position: relative; display: flex; flex-wrap: wrap; align-items: center; gap: 4px 6px; font: 600 13.5px/1.3 Geist, Inter, sans-serif; }
.es-hito::before { content: ""; position: absolute; left: -17px; top: 4px; width: 10px; height: 10px; border-radius: 50%; background: #F6F1E7; border: 2px solid #5A5F6A; }
.es-hito b { font: 700 12px/1 "Geist Mono", monospace; padding: 2px 5px; border-radius: 6px; background: #1B1E24; color: #F4F5F7; }
.es-hito--fin::before { border-color: ${VIO}; background: ${VIO}; }
.es-hueco { font: italic 600 13px/1.3 Geist, Inter, sans-serif; color: #7A6A4A; padding: 6px 0; }
.es-sello { justify-self: end; margin: -2px 4px 0 0; transform: rotate(-8deg); padding: 4px 8px; border: 3px solid #E5484D; border-radius: 6px; color: #B42318; background: #F6F1E7EE; font: 800 12px/1.1 Geist, Inter, sans-serif; text-transform: uppercase; animation: es-sella .35s ease-out; }
@keyframes es-sella { from { transform: rotate(-8deg) scale(1.8); opacity: 0; } to { transform: rotate(-8deg) scale(1); opacity: 1; } }
.es-arreglo { margin: 0; padding: 6px 8px; border-radius: 10px; background: #EDE7FF; border-left: 4px solid ${VIO}; font: 600 13px/1.35 Geist, Inter, sans-serif; color: #2A2140; }
.es-conos { width: 100%; height: auto; display: block; border-radius: 16px; background: radial-gradient(circle at 10% 50%, #22324A 0%, #14171D 75%); border: 1px solid #2E3340; }
.es-cono-rot { font: 700 10.5px/1 "Geist Mono", monospace; fill: #B6BBC5; }
.es-cono-m { font: 700 10.5px/1 Geist, Inter, sans-serif; fill: #F4F5F7; paint-order: stroke; stroke: #14171D; stroke-width: 3px; }
.es-marca { animation: es-entra .45s ease-out; }
@keyframes es-entra { from { opacity: 0; transform: translateY(-6px); } to { opacity: 1; transform: none; } }
.es-morfo { display: grid; gap: 8px; }
.es-morfo-filas { display: grid; gap: 6px; padding: 8px; border-radius: 16px; background: #1B1E24; border: 1px solid #3A3F49; }
.es-fila { display: grid; gap: 4px; }
.es-comp { display: flex; align-items: center; gap: 5px; font: 700 12.5px/1.1 Geist, Inter, sans-serif; color: ${AMB}; }
.es-confs { display: grid; gap: 4px; }
.es-conf { min-height: 38px; display: grid; place-items: center; padding: 4px 3px; border-radius: 9px; border: 2px solid #3A3F49; background: #22262E; color: #F4F5F7; font: 600 12px/1.15 Geist, Inter, sans-serif; text-align: center; transition: background .25s, border-color .25s; }
button.es-conf { cursor: pointer; }
.es-conf[data-on="1"] { background: #4FC9E033; border-color: ${CIAN}; box-shadow: inset 0 0 0 1px ${CIAN}; }
.es-conf[data-on="1"]::before { content: "● "; color: ${CIAN}; }
.es-conf[data-on="fuera"] { background: repeating-linear-gradient(135deg, #F592CF33 0 6px, transparent 6px 12px); border-color: ${ROSA}; }
.es-conf[data-on="fuera"]::before { content: "✕ "; color: ${ROSA}; }
.es-conf[data-excl="1"] { border-style: dashed; border-color: ${ROSA}; }
.es-conf[data-nueva="1"] { animation: es-entra .5s ease-out; border-color: ${AMB}; }
.es-morfo[data-compacta="1"] .es-conf { min-height: 30px; font-size: 11px; }
.es-escenario { margin: 0; padding: 7px 9px; border-radius: 12px; background: #22262E; border-left: 4px solid ${CIAN}; font: 600 12.5px/1.35 Geist, Inter, sans-serif; color: #F4F5F7; }
.es-escenario small { display: block; font: 700 10.5px/1.2 "Geist Mono", monospace; color: #B6BBC5; text-transform: uppercase; letter-spacing: .04em; }
.es-escenario--fuera { border-left-color: ${ROSA}; }
.es-plano { display: grid; grid-template-columns: 22px 1fr; grid-template-rows: 1fr auto; gap: 4px; padding: 8px 8px 6px 4px; border-radius: 16px; background: #14171D; border: 1px solid #2E3340; }
.es-eje-y { writing-mode: vertical-rl; transform: rotate(180deg); display: flex; align-items: center; justify-content: center; gap: 4px; font: 700 11.5px/1.1 Geist, Inter, sans-serif; color: ${CIAN}; }
.es-eje-y img { transform: rotate(90deg); }
.es-eje-x { grid-column: 2; display: flex; align-items: center; justify-content: center; gap: 4px; font: 700 11.5px/1.1 Geist, Inter, sans-serif; color: ${CIAN}; text-align: center; }
.es-plano-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 4px; }
.es-cuad { position: relative; min-height: 104px; display: grid; justify-items: center; align-content: center; gap: 3px; padding: 6px 4px; border-radius: 10px; border: 2px solid #3A3F49; background: #1E2230; color: #F4F5F7; font: 600 12px/1.2 Geist, Inter, sans-serif; text-align: center; transition: background .3s, border-color .3s; }
button.es-cuad { cursor: pointer; }
.es-cuad b { font: 700 13px/1.15 Geist, Inter, sans-serif; }
.es-polos { font: 600 10px/1.15 "Geist Mono", monospace; color: #B6BBC5; }
.es-espacio { font: 600 12px/1.2 Geist, Inter, sans-serif; color: #8A909C; }
.es-cuad[data-off="1"] { background: repeating-linear-gradient(135deg, #F592CF26 0 7px, transparent 7px 14px); border-color: ${ROSA}; border-style: dashed; }
.es-off { font: 700 11px/1.2 Geist, Inter, sans-serif; color: #FBD3EC; }
.es-cuad[data-marca="1"] { border-color: ${AMB}; box-shadow: 0 0 0 2px ${AMB}55; }
.es-cuad[data-bandera="1"] { border-color: ${VIO}; background: #B9A4FF22; }
.es-prob { position: relative; width: 92%; height: 16px; border-radius: 999px; background: #2E3340; overflow: hidden; }
.es-prob i { position: absolute; left: 0; top: 0; bottom: 0; background: ${CIAN}; transition: width .5s ease; }
.es-prob em { position: relative; font: 700 11px/16px "Geist Mono", monospace; font-style: normal; color: #F4F5F7; paint-order: stroke; }
.es-bandera { display: inline-flex; align-items: center; gap: 3px; font: 800 11px/1 Geist, Inter, sans-serif; color: ${VIO}; text-transform: uppercase; }
@media (prefers-reduced-motion: reduce) { .es-sello, .es-marca, .es-conf[data-nueva="1"] { animation: none; } .es-prob i, .es-conf, .es-cuad { transition: none; } }
`;
