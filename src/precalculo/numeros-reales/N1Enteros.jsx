import { useEffect, useRef, useState } from "react";
import Aprender from "../comun/Aprender.jsx";
import Mascota from "../../components/Mascota.jsx";
import { Banda as BandaBase, Enunciado, Ficha, M, Q, Stepper } from "../comun/piezas.jsx";
import "./numeros-reales.css";

/*
 * N1 · Números enteros y la recta numérica     concepto: precalculo/enteros   id: pc-nre-a01-enteros
 * Plan: temas/precalculo/numeros-reales/plan.md (N1). Subtema: enteros-y-jerarquia.
 * Lo que confunde: «−8 > −2 porque 8 es más grande» (E-N1) y el valor absoluto
 * como «quitar el signo» sin sentido de distancia.
 * Formato: predice y revela → simulador de la recta con el saldo de la oficina
 * (relación entre variables: mueves el saldo y ves lado, orden y distancia al 0).
 * Concreto (el saldo de la cuenta) → dibujo (la recta) → símbolos (−8 < −2) en la
 * misma pantalla, con el mismo color: a favor cian (.t-lin), en contra violeta
 * (.t-cuad), nunca coral (coral es solo error). Plan §6.
 * Respaldo: la recta numérica como representación del orden y la magnitud
 * (Siegler y Booth, 2004); problema antes de la explicación (Kapur, 2014);
 * concreto → dibujo → símbolos (Fyfe, McNeil y Borjas, 2014).
 * Fidelidad: el saldo es fiel para orden, signo y distancia al 0 (no se usa aquí
 * para multiplicar).
 */

const MIN = -10, MAX = 10;

/* La banda de respuesta se trae a la vista al aparecer (la barra de botones es fija abajo). */
export function Banda(props) {
  const ref = useRef(null);
  useEffect(() => {
    const suave = window.matchMedia?.("(prefers-reduced-motion: no-preference)").matches;
    ref.current?.scrollIntoView({ block: "nearest", behavior: suave ? "smooth" : "auto" });
  }, [typeof props.children === "string" ? props.children : "", props.tipo]);
  return <div ref={ref} className="nr-banda"><BandaBase {...props} /></div>;
}
export const rol = (v) => (v > 0 ? "lin" : v < 0 ? "cuad" : "cero");
export const millones = (v) => `${v < 0 ? "−" : ""}${Math.abs(v)}`;
const unidad = (v) => (Math.abs(v) === 1 ? "millón" : "millones");
export const tex = (v) => (v < 0 ? `\\htmlClass{t-cuad}{-${-v}}` : v > 0 ? `\\htmlClass{t-lin}{${v}}` : "0");

/* Dos rótulos a menos de 3 unidades (≈ 37 px) se pisan, también mientras el punto viaja: el de la derecha sube un nivel. */
function conNivel(puntos) {
  const orden = [...puntos].sort((a, b) => a.v - b.v);
  const nivel = {};
  orden.forEach((p, i) => { nivel[p.id] = i > 0 && p.v - orden[i - 1].v < 3 && nivel[orden[i - 1].id] === 0 ? 1 : 0; });
  return puntos.map((p) => ({ ...p, nivel: nivel[p.id] }));
}

/* ── La recta (SVG). Los puntos viajan por transform (nunca saltan). ── */
/* `flecha` (opcional, la usa N2): { desde, hasta, rotulo } — el movimiento de una suma, bajo la recta. */
export function Recta({ puntos = [], distancia = null, flecha = null, titulo }) {
  const W = 270, H = 116, pad = 12, y = 44;
  const px = (v) => pad + ((v - MIN) / (MAX - MIN)) * (W - 2 * pad);
  const marcas = [];
  for (let v = MIN; v <= MAX; v++) marcas.push(v);
  return (
    <svg className="nr-recta" viewBox={`0 0 ${W} ${H}`} role="img" aria-label={titulo}>
      {/* lado en contra y lado a favor, en sus colores */}
      <line x1={pad} y1={y} x2={px(0)} y2={y} className="nr-lado nr-lado-cuad" />
      <line x1={px(0)} y1={y} x2={W - pad} y2={y} className="nr-lado nr-lado-lin" />
      <text x={pad} y={y + 70} className="nr-lado-txt nr-cuad">← en contra</text>
      <text x={W - pad} y={y + 70} textAnchor="end" className="nr-lado-txt nr-lin">a favor →</text>
      {marcas.map((v) => (
        <g key={v}>
          <line x1={px(v)} x2={px(v)} y1={y - (v % 5 === 0 ? 7 : 4)} y2={y + (v % 5 === 0 ? 7 : 4)} className="nr-marca" />
          {v % 5 === 0 && <text x={px(v)} y={y + 22} textAnchor="middle" className="nr-num">{millones(v)}</text>}
        </g>
      ))}
      {distancia != null && distancia !== 0 && (
        <g className="nr-dist">
          <line x1={px(0)} x2={px(distancia)} y1={y + 34} y2={y + 34} />
          <line x1={px(0)} x2={px(0)} y1={y + 29} y2={y + 39} />
          <line x1={px(distancia)} x2={px(distancia)} y1={y + 29} y2={y + 39} />
          <text x={Math.min(Math.max((px(0) + px(distancia)) / 2, 40), W - 40)} y={y + 54} textAnchor="middle">a {Math.abs(distancia)} del 0</text>
        </g>
      )}
      {flecha && flecha.desde !== flecha.hasta && (
        <g className="nr-flecha" data-rol={rol(flecha.hasta - flecha.desde)}>
          <line x1={px(flecha.desde)} x2={px(flecha.hasta) + (flecha.hasta > flecha.desde ? -6 : 6)} y1={y + 34} y2={y + 34} />
          <path d={flecha.hasta > flecha.desde
            ? `M${px(flecha.hasta)},${y + 34} l-8,-5 v10 z`
            : `M${px(flecha.hasta)},${y + 34} l8,-5 v10 z`} />
          {flecha.rotulo && <text x={Math.min(Math.max((px(flecha.desde) + px(flecha.hasta)) / 2, 30), W - 30)} y={y + 54} textAnchor="middle">{flecha.rotulo}</text>}
        </g>
      )}
      {conNivel(puntos).map((p) => (
        <g key={p.id} className="nr-punto" data-rol={rol(p.v)} style={{ transform: `translateX(${px(p.v)}px)` }}>
          <circle cx={0} cy={y} r={8} />
          {p.rotulo && <text x={0} y={y - 14 - p.nivel * 17} textAnchor="middle" className="nr-punto-txt">{p.rotulo}</text>}
        </g>
      ))}
    </svg>
  );
}

/* Deslizador nativo (teclado y lector de pantalla gratis) + botones − / + para el dedo. */
function Saldo({ valor, onCambio }) {
  return (
    <div className="nr-control">
      <input type="range" min={MIN} max={MAX} step={1} value={valor} className="nr-rango" data-rol={rol(valor)}
        aria-label="Saldo de la cuenta, en millones" aria-valuetext={`${millones(valor)} millones`}
        onChange={(e) => onCambio(Number(e.target.value))} />
      <Stepper nombre="el saldo" etiqueta="Saldo (millones)" valor={valor} min={MIN} max={MAX} onCambio={onCambio} formato={millones} />
    </div>
  );
}

/* Lo concreto: una tarjeta de la cuenta, con el color de su lado. */
function Cuenta({ v }) {
  const r = rol(v);
  return (
    <p className="nr-cuenta" data-rol={r}>
      Saldo <strong className={r === "cero" ? undefined : `t-${r}`}>{millones(v)} {unidad(v)}</strong>
      <span>{v < 0 ? ` · la oficina debe ${-v}` : v > 0 ? ` · la oficina tiene ${v}` : " · en cero"}</span>
    </p>
  );
}

/* ── P1 · Predice (problema antes de la explicación) ─────────────── */
function P1Predice({ listo }) {
  const q = Q("n1-q1");
  const [elegida, setElegida] = useState(null);
  const op = elegida != null ? q.opciones[elegida] : null;
  return (
    <>
      <div className="pc-fila-mascota">
        <Mascota especie="zorro" puestos={["gorra"]} tamano={104} animo={op?.bien ? "celebra" : "tranquila"} titulo="El zorro, que lleva las cuentas de la oficina" />
        <div className="pc-globo"><Enunciado q={q} datos={false} /></div>
      </div>
      <div className="pc-opciones" role="group" aria-label={q.pregunta}>
        {q.opciones.map((o, i) => (
          <button key={i} type="button" className="pc-opcion" aria-pressed={elegida === i} data-bien={o.bien ? "1" : "0"}
            onClick={() => { setElegida(i); listo(); }}>{o.texto}</button>
        ))}
      </div>
      {op && <Banda tipo={op.bien ? "bien" : "casi"}>{op.devolucion}</Banda>}
    </>
  );
}

/* ── P2 · El saldo en la recta (simulador) ───────────────────────── */
function P2Recta({ listo }) {
  const [v, setV] = useState(0);
  const [vistos, setVistos] = useState(() => new Set());
  const mover = (n) => {
    setV(n);
    const s = new Set(vistos);
    if (n === -8 || (n === -2 && s.has(-8))) s.add(n);
    setVistos(s);
    if (s.has(-8) && s.has(-2)) listo();
  };
  const hecho = vistos.has(-8) && vistos.has(-2);
  const fantasmas = [...vistos].filter((x) => x !== v).map((x) => ({ id: `f${x}`, v: x, rotulo: millones(x) }));
  return (
    <>
      <Enunciado q={Q("n1-q2")} datos={false} />
      <div className="pc-pizarra nr-escena">
        <Cuenta v={v} />
        <Recta puntos={[...fantasmas, { id: "s", v, rotulo: millones(v) }]} distancia={v} titulo={`Recta numérica con el saldo en ${millones(v)}`} />
        <div className="pc-expr pc-chica"><M t={v === 0 ? "0 = 0" : v < 0 ? `${tex(v)} < 0` : `${tex(v)} > 0`} /></div>
      </div>
      {!hecho && <p className="pc-texto-2 nr-pista">{vistos.has(-8) ? "Ahora llévalo a −2 y mira hacia dónde se mueve." : "Primero llévalo a −8."}</p>}
      <Saldo valor={v} onCambio={mover} />
      {hecho && <Banda tipo="bien">−2 queda a la derecha de −8. En la recta, <strong>más a la derecha es mayor</strong>: <M t={`${tex(-2)} > ${tex(-8)}`} />.</Banda>}
    </>
  );
}

/* ── P3 · Ordena los saldos ──────────────────────────────────────── */
const SALDOS = [3, -8, 5, -2];
const ORDEN = [...SALDOS].sort((a, b) => a - b);

function P3Orden({ listo }) {
  const [puestos, setPuestos] = useState([]);
  const [aviso, setAviso] = useState(null);
  const tocar = (s) => {
    const toca = ORDEN[puestos.length];
    if (s === toca) {
      const n = [...puestos, s];
      setPuestos(n); setAviso(null);
      if (n.length === ORDEN.length) listo();
    } else {
      setAviso(s < 0 && toca < 0
        ? `${millones(s)} todavía no: ${millones(toca)} está más a la izquierda, porque esa cuenta debe más.`
        : `${millones(s)} todavía no: queda a la derecha de ${millones(toca)}.`);
    }
  };
  const listoTodo = puestos.length === ORDEN.length;
  return (
    <>
      <Enunciado q={Q("n1-q3")} datos={false} />
      <div className="nr-fichas" role="group" aria-label="Saldos por ordenar">
        {SALDOS.map((s) => {
          const usado = puestos.includes(s);
          return (
            <button key={s} type="button" className="pc-opcion nr-ficha" data-rol={rol(s)} disabled={usado} aria-pressed={usado}
              onClick={() => tocar(s)}>{millones(s)}</button>
          );
        })}
      </div>
      <div className="pc-pizarra nr-escena">
        <Recta puntos={puestos.map((s) => ({ id: `p${s}`, v: s, rotulo: millones(s) }))} titulo={`Saldos puestos en la recta: ${puestos.map(millones).join(", ") || "ninguno"}`} />
        <div className="pc-expr"><M t={puestos.length ? puestos.map(tex).join(" < ") : "\\phantom{0}"} /></div>
      </div>
      {aviso && <Banda tipo="error">{aviso}</Banda>}
      {listoTodo && (
        <>
          <Banda tipo="bien">De izquierda a derecha, de menor a mayor. −8 es el menor aunque 8 sea la cifra más grande: la deuda más grande es el saldo más bajo.</Banda>
          <Ficha titulo="Orden en los enteros"
            definicion={<>Los enteros son <M t="\dots,-2,-1,0,1,2,\dots" /><br /><M t="a < b" /> significa que <M t="a" /> queda a la izquierda de <M t="b" /> en la recta.</>}
            ejemplos={[
              { tex: `${tex(-8)} < ${tex(-2)}`, nota: "−8 queda a la izquierda de −2." },
              { tex: `${tex(-1)} < 0 < ${tex(1)}`, nota: "Todo negativo es menor que 0, y 0 es menor que todo positivo." },
            ]}
            contraejemplos={[{ tex: `${tex(-8)} > ${tex(-2)}`, nota: "Falso: 8 es más que 2, pero −8 queda más a la izquierda." }]} />
        </>
      )}
    </>
  );
}

/* ── P4 · Valor absoluto: la distancia al 0 ─────────────────────── */
function P4Absoluto({ listo }) {
  const [v, setV] = useState(0);
  const [marcas, setMarcas] = useState([]);
  const [aviso, setAviso] = useState(null);
  const marcar = () => {
    if (Math.abs(v) !== 5) { setAviso(`${millones(v)} está a ${Math.abs(v)} del 0, no a 5.`); return; }
    if (marcas.includes(v)) { setAviso(`${millones(v)} ya está marcado. Falta la otra cuenta.`); return; }
    const n = [...marcas, v];
    setMarcas(n); setAviso(null);
    if (n.length === 2) listo();
  };
  const hecho = marcas.length === 2;
  return (
    <>
      <Enunciado q={Q("n1-q4")} datos={false} />
      <div className="pc-pizarra nr-escena">
        <Recta puntos={[...marcas.map((m) => ({ id: `m${m}`, v: m, rotulo: millones(m) })), ...(hecho || marcas.includes(v) ? [] : [{ id: "s", v, rotulo: millones(v) }])]}
          distancia={hecho ? null : v} titulo={`Recta con el saldo en ${millones(v)} y ${marcas.length} cuentas marcadas`} />
        <div className="pc-expr pc-chica"><M t={hecho ? `\\lvert ${tex(-5)} \\rvert = \\lvert ${tex(5)} \\rvert = 5` : `\\lvert ${tex(v)} \\rvert = ${Math.abs(v)}`} /></div>
      </div>
      {!hecho && (
        <>
          <div className="nr-fila-marcar">
            <Stepper nombre="el saldo" etiqueta="Saldo" valor={v} min={MIN} max={MAX} onCambio={(n) => { setV(n); setAviso(null); }} formato={millones} />
            <button type="button" className="pc-boton pc-boton-chico" onClick={marcar}>Marcar este saldo</button>
          </div>
        </>
      )}
      {aviso && <Banda tipo="error">{aviso}</Banda>}
      {hecho && (
        <>
          <p className="pc-texto">El <strong>valor absoluto</strong> mide la distancia al 0, sin importar el lado. Por eso <span className="nr-nowrap"><M t="\lvert -5 \rvert = 5" /></span>: esa cuenta está a 5 millones del cero, en contra.</p>
          <Ficha titulo="Valor absoluto"
            definicion={<><M t="\lvert a \rvert" /> es la distancia de <M t="a" /> al 0 en la recta. Si <M t="a \ge 0" />, <M t="\lvert a \rvert = a" />; si <M t="a < 0" />, <M t="\lvert a \rvert = -a" />.</>}
            ejemplos={[
              { tex: `\\lvert ${tex(-5)} \\rvert = 5`, nota: "−5 está a 5 del 0." },
              { tex: "\\lvert 3-7 \\rvert = \\lvert -4 \\rvert = 4", nota: "Primero la cuenta de adentro; después, la distancia." },
            ]}
            contraejemplos={[
              { tex: "\\lvert 3-7 \\rvert = 3+7", nota: "«Quitar los signos» de adentro da 10, pero 3\u00A0−\u00A07\u00A0=\u00A0−4 está a 4 del 0." },
              { tex: "\\lvert a \\rvert = a", nota: "Solo si a ≥ 0. Con a = −4: |−4| = 4, no\u00A0−4." },
            ]} />
        </>
      )}
    </>
  );
}

export const N1 = {
  id: "pc-nre-a01-enteros",
  etiqueta: "precalculo/enteros",
  titulo: "Números enteros y la recta numérica",
  pantallas: [
    { C: P1Predice, titulo: "Predice" },
    { C: P2Recta, titulo: "El saldo en la recta" },
    { C: P3Orden, titulo: "Más a la derecha, mayor" },
    { C: P4Absoluto, titulo: "Valor absoluto: distancia al 0" },
  ],
};

export default function N1Enteros(props) {
  return <Aprender rotulo="Números reales · N1" titulo={N1.titulo} etiqueta={N1.etiqueta} pantallas={N1.pantallas} {...props} />;
}
