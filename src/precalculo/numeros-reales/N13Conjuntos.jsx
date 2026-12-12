import { useEffect, useRef, useState } from "react";
import Aprender from "../comun/Aprender.jsx";
import { Autoexplicacion, Enunciado, Ficha, M, Q } from "../comun/piezas.jsx";
import { Banda } from "./N1Enteros.jsx";
import { AlaVista, Prediccion } from "./N4Jerarquia.jsx";
import "./numeros-reales.css";

/*
 * N13 · Los reales y sus conjuntos   concepto: precalculo/conjuntos-numericos   id: pc-nre-a13-conjuntos
 * Plan: temas/precalculo/numeros-reales/plan.md (N13). Subtema: irracionales-y-reales.
 * Bases: N1 (precalculo/enteros), N8 (precalculo/racionales), N12 (precalculo/irracionales).
 * Idea: ℕ ⊂ ℤ ⊂ ℚ ⊂ ℝ; ℚ e I no se cruzan y juntos forman ℝ; pertenencia (∈), unión (∪) e intersección (∩).
 * Lo que confunde (plan): creer que un entero no es racional; creer que ℚ ∩ I ≠ ∅.
 * Formato (plan): SIMULADOR clasificador (sueltas un número y cae en su anillo del diagrama de conjuntos
 * anidados) + FICHA de la notación. Antes del simulador, el diagrama se ARMA: cada conjunto nace de una
 * cuenta que el anterior no podía (2 − 5, 3 ÷ 4, d · d = 2; plan §7), con dos PREDICE Y REVELA para las
 * dos confusiones (¿dónde dibujo ℚ? ¿dónde va √2?). Luego ∪ e ∩ tocando regiones, y V o F con la notación.
 * Concreto (la cuenta que no se puede) → dibujo (el diagrama) → símbolos (∈, ⊂, ∪, ∩) en la misma pantalla.
 * Sin mascota (plan §6: N12–N14 son abstractos): el diagrama solo.
 * Colores: los mismos del Hacer h10 de Gen (una sola historia visual): ℕ rosa (.t-fac), ℤ ámbar (.t-cte),
 * ℚ cian (.t-lin), I violeta (.t-cuad, el irracional como en N12), ℝ en tinta. Cuatro colores, el máximo.
 * Naturales como en Stewart §1.1: 1, 2, 3, … (el 0 no se usa en pantalla, igual que en h10).
 * Números distintos de los del Hacer h10 de Gen (7, −4, 0,75, √2, √9, π, 0,333…, 22/7, −2/3,
 * 1,0100100010…): aquí 8, −6, 1,25, −3/8, √5, √16, 0,1616…, −√3, para no adelantar sus respuestas.
 * Respaldo: predecir y ver refutada la intuición (Kowalski y Taylor, 2009); construir el concepto desde
 * la necesidad que lo crea, problema antes de la definición (Kapur, 2014); representaciones múltiples con el
 * mismo color (Fyfe, McNeil y Borjas, 2014; principio de contigüidad de Mayer); autoexplicación con menú
 * (Aleven y Koedinger, 2002); ejemplos y contraejemplos (Tennyson y Cocchiarella, 1986).
 * Fidelidad: Stewart, Precálculo 6.ª ed., §1.1 (números reales, conjuntos e intervalos; sílabo FIGO201I).
 */

const suave = () => window.matchMedia?.("(prefers-reduced-motion: no-preference)").matches;
const traer = (el, bloque = "nearest") => el?.scrollIntoView({ block: bloque, behavior: suave() ? "smooth" : "auto" });

/* ── El diagrama de conjuntos anidados ────────────────────────────── */
/* Rectángulos redondeados (no óvalos): a 320 px dejan franjas rectas donde caben los números. */
const ANILLOS = {
  R: { x: 4, y: 4, w: 292, h: 282, sim: "ℝ", nombre: "reales", clase: "nr-cj-R", lx: 14, ly: 23 },
  Q: { x: 12, y: 32, w: 186, h: 246, sim: "ℚ", nombre: "racionales", clase: "nr-cj-Q", lx: 20, ly: 52 },
  Z: { x: 22, y: 120, w: 166, h: 150, sim: "ℤ", nombre: "enteros", clase: "nr-cj-Z", lx: 30, ly: 140 },
  N: { x: 32, y: 190, w: 146, h: 72, sim: "ℕ", nombre: "naturales", clase: "nr-cj-N", lx: 40, ly: 210 },
  I: { x: 206, y: 32, w: 86, h: 246, sim: "I", nombre: "irracionales", clase: "nr-cj-I", lx: 249, ly: 52 },
};
/* Dónde se dibuja cada número en su franja (centro del texto). */
const RANURAS = {
  N: [[70, 244], [118, 244], [158, 244]],
  Z: [[70, 172], [118, 172], [158, 172]],
  Q: [[64, 80], [148, 80], [64, 104], [148, 104]],
  I: [[249, 98], [249, 142], [249, 186], [249, 230]],
};
const ORDEN = ["R", "Q", "Z", "N", "I"];

/* El conjunto más pequeño de cada número y los conjuntos a los que pertenece. */
export const CONTIENE = { N: ["N", "Z", "Q", "R"], Z: ["Z", "Q", "R"], Q: ["Q", "R"], I: ["I", "R"] };
const SIM_TEX = { N: "\\mathbb{N}", Z: "\\mathbb{Z}", Q: "\\mathbb{Q}", I: "\\mathrm{I}", R: "\\mathbb{R}" };
const CLASE_T = { N: "t-fac", Z: "t-cte", Q: "t-lin", I: "t-cuad", R: "" };
export const conj = (k) => (CLASE_T[k] ? `\\htmlClass{${CLASE_T[k]}}{${SIM_TEX[k]}}` : SIM_TEX[k]);

/*
 * hasta: qué anillos se ven (en el orden en que nacen: N, Z, Q, I, R).
 * numeros: [{ t: "−3", en: "Z" }] se reparten en las ranuras de su franja, en orden de llegada.
 * relleno: anillos que se sombrean (para ∪ e ∩).
 */
export function Diagrama({ hasta = "R", numeros = [], relleno = [], vacio = false, titulo }) {
  const nacen = ["N", "Z", "Q", "I", "R"];
  const visibles = new Set(nacen.slice(0, nacen.indexOf(hasta) + 1));
  const usados = { N: 0, Z: 0, Q: 0, I: 0 };
  const puestos = numeros.map((n) => {
    const r = RANURAS[n.en][usados[n.en]++ % RANURAS[n.en].length];
    return { ...n, x: r[0], y: r[1] };
  });
  const etiqueta = titulo ?? `Diagrama de conjuntos: ${[...visibles].map((k) => `${ANILLOS[k].sim} ${ANILLOS[k].nombre}`).join(", ")}`;
  return (
    <svg className="nr-cj" viewBox="0 0 300 290" role="img" aria-label={etiqueta}>
      {ORDEN.filter((k) => visibles.has(k)).map((k) => {
        const a = ANILLOS[k];
        return (
          <g key={k} className={`nr-cj-anillo ${a.clase}`} data-relleno={relleno.includes(k) ? "1" : undefined}>
            <rect x={a.x} y={a.y} width={a.w} height={a.h} rx={14} />
            <text x={a.lx} y={a.ly} textAnchor={k === "I" ? "middle" : "start"} className="nr-cj-sim">{a.sim}</text>
            {k !== "R" && <text x={k === "I" ? a.lx : a.lx + 20} y={k === "I" ? a.ly + 16 : a.ly - 1} textAnchor={k === "I" ? "middle" : "start"} className="nr-cj-nombre">{a.nombre}</text>}
          </g>
        );
      })}
      {visibles.has("R") && <text x={40} y={22} className="nr-cj-nombre nr-cj-nombre-R">reales</text>}
      {vacio && (
        <g className="nr-cj-vacio">
          <circle cx={202} cy={160} r={11} />
          <text x={202} y={167} textAnchor="middle">∅</text>
        </g>
      )}
      {puestos.map((n, k) => (
        <text key={`${n.t}-${k}`} x={n.x} y={n.y} textAnchor="middle" className={`nr-cj-num ${CLASE_T[n.en]}`} data-ultimo={n.ultimo ? "1" : undefined}>{n.t}</text>
      ))}
    </svg>
  );
}

/* ── P1 · De ℕ a ℚ: cada conjunto nace de una cuenta que no se podía ─ */
/* Arriba, el diagrama crece con la cuenta (ℤ nace a la vista). La predicción va debajo; al elegir, la
   predicción sube al borde superior y el diagrama revelado (con ℚ) se dibuja justo debajo de la
   devolución, para que no se vaya nada por arriba (lección de N11). */
function P1Anillos({ listo }) {
  const q = Q("n13-q1");
  const [paso, setPaso] = useState(0); /* 0: solo ℕ · 1: nació ℤ · 2: pregunta a la vista · 3: nació ℚ */
  const pred = useRef(null);
  const rev = useRef(null);
  useEffect(() => {
    if (paso !== 1) return undefined;
    const t = setTimeout(() => setPaso(2), suave() ? 1500 : 0); /* ℤ se ve nacer antes de bajar */
    return () => clearTimeout(t);
  }, [paso]);
  useEffect(() => {
    if (paso !== 3) return undefined;
    const t = setTimeout(() => traer(rev.current, "end"), 60);
    listo();
    return () => clearTimeout(t);
  }, [paso]); // eslint-disable-line react-hooks/exhaustive-deps
  const base = [{ t: "7", en: "N" }, ...(paso >= 1 ? [{ t: "−3", en: "Z", ultimo: paso < 3 }] : [])];
  return (
    <>
      <p className="pc-contexto">Con los naturales 1, 2, 3, … siempre puedes sumar: 5 + 2 = 7. Pero no toda cuenta se puede.</p>
      <div className="pc-pizarra nr-escena nr-cj-marco">
        <Diagrama hasta={paso === 0 ? "N" : "Z"} numeros={base} />
        <p className="nr-cuenta nr-cj-cadena" aria-live="polite">
          {paso === 0 ? <M t={`5 + 2 = 7 \\in ${conj("N")}`} /> : <M t={`2 - 5 = -3 \\notin ${conj("N")}`} />}
        </p>
      </div>
      {paso === 0 && <button type="button" className="pc-boton pc-boton-chico nr-hojas" onClick={() => setPaso(1)}>Calcular 2 − 5</button>}
      {paso >= 2 && (
        <AlaVista>
          <Banda tipo="bien">−3 no es natural. Nacen los enteros, ℤ: los naturales, el 0 y los negativos.</Banda>
          <div ref={pred} className="nr-cj-marco">
            <Enunciado q={q} datos={false} />
            <Prediccion q={q} onElegir={() => setPaso(3)} />
          </div>
        </AlaVista>
      )}
      {paso === 3 && (
        <div ref={rev} className="pc-pizarra nr-escena nr-cj-revela">
          <Diagrama hasta="Q" numeros={[...base, { t: "3/4", en: "Q", ultimo: true }]} />
          <p className="nr-cuenta nr-cj-cadena"><M t={`${conj("N")} \\subset ${conj("Z")} \\subset ${conj("Q")}`} /></p>
        </div>
      )}
    </>
  );
}

/* ── P2 · √2 y los reales: ℚ e I no se cruzan ─────────────────────── */
function P2Reales({ listo }) {
  const q = Q("n13-q2");
  const [ver, setVer] = useState(false);
  const pred = useRef(null);
  const rev = useRef(null);
  useEffect(() => {
    if (!ver) return undefined;
    const t = setTimeout(() => traer(rev.current, "end"), 60);
    listo();
    return () => clearTimeout(t);
  }, [ver]); // eslint-disable-line react-hooks/exhaustive-deps
  const base = [{ t: "7", en: "N" }, { t: "−3", en: "Z" }, { t: "3/4", en: "Q" }];
  return (
    <>
      <div className="pc-pizarra nr-escena">
        <Diagrama hasta="Q" numeros={base} />
      </div>
      <div ref={pred} className="nr-cj-marco">
        <Enunciado q={q} datos={false} />
        <Prediccion q={q} onElegir={() => setVer(true)} />
      </div>
      {ver && (
        <div ref={rev} className="pc-pizarra nr-escena nr-cj-revela">
          <Diagrama hasta="R" numeros={[...base, { t: "√2", en: "I", ultimo: true }]} />
          <p className="nr-cuenta nr-cj-cadena"><M t={`${conj("Q")} \\cup ${conj("I")} = \\mathbb{R}`} /></p>
          <small className="pc-texto-2">ℚ e I no se cruzan: un número es fracción o no lo es. Juntos forman ℝ, todos los puntos de la recta.</small>
        </div>
      )}
    </>
  );
}

/* ── P3 · Simulador: suelta un número y cae en su conjunto ─────────── */
export const NUMEROS = [
  { t: "8", tex: "8", en: "N", nota: "natural" },
  { t: "−6", tex: "-6", en: "Z", nota: "entero negativo" },
  { t: "1,25", tex: "1{,}25", en: "Q", nota: "1,25 = 5/4" },
  { t: "√5", tex: "\\sqrt{5}", en: "I", nota: "5 no es cuadrado perfecto" },
  { t: "√16", tex: "\\sqrt{16}", en: "N", nota: "√16 = 4" },
  { t: "−3/8", tex: "-3/8", en: "Q", nota: "fracción, no entero" },
  { t: "0,1616…", tex: "0{,}\\overline{16}", en: "Q", nota: "0,1616… = 16/99" },
  { t: "−√3", tex: "-\\sqrt{3}", en: "I", nota: "√3 no es fracción" },
];

function Pertenencia({ n }) {
  const en = CONTIENE[n.en];
  return (
    <div className="nr-cj-fila" aria-label={`${n.t} pertenece a ${en.map((k) => ANILLOS[k].nombre).join(", ")}`}>
      {["N", "Z", "Q", "I", "R"].map((k) => (
        <span key={k} className="nr-cj-celda" data-si={en.includes(k) ? "1" : undefined}>
          <M t={`${en.includes(k) ? "\\in" : "\\notin"}\\, ${conj(k)}`} />
        </span>
      ))}
    </div>
  );
}

function P3Suelta({ listo }) {
  const q = Q("n13-q3");
  const [sueltos, setSueltos] = useState([]);
  const [pregunta, setPregunta] = useState(false);
  const [entendio, setEntendio] = useState(false);
  const fila = useRef(null);
  const dib = useRef(null);
  useEffect(() => { if (entendio) listo(); }, [entendio]); // eslint-disable-line react-hooks/exhaustive-deps
  useEffect(() => {
    if (!sueltos.length) return undefined;
    const t = setTimeout(() => traer(fila.current), 120);
    return () => clearTimeout(t);
  }, [sueltos.length]);
  const todos = sueltos.length === NUMEROS.length;
  /* Con el octavo, la última pertenencia se ve ~1,6 s; luego las fichas se retiran y la pregunta queda
     justo bajo el diagrama lleno, que sube al borde: diagrama y opciones a la vista a la vez. */
  useEffect(() => {
    if (!todos) return undefined;
    const t = setTimeout(() => setPregunta(true), suave() ? 1600 : 0);
    return () => clearTimeout(t);
  }, [todos]);
  useEffect(() => {
    if (!pregunta) return undefined;
    const t = setTimeout(() => traer(dib.current, "start"), 60);
    return () => clearTimeout(t);
  }, [pregunta]);
  const ultimo = sueltos.length ? NUMEROS[sueltos[sueltos.length - 1]] : null;
  return (
    <>
      <Enunciado q={Q("n13-q3a")} datos={false} />
      <div ref={dib} className="pc-pizarra nr-escena nr-cj-marco">
        <Diagrama numeros={sueltos.map((i, k) => ({ t: NUMEROS[i].t, en: NUMEROS[i].en, ultimo: k === sueltos.length - 1 }))} />
      </div>
      {!pregunta && (
        <>
          <div className="nr-fichas nr-cj-fichas" role="group" aria-label="Números por soltar">
            {NUMEROS.map((n, i) => (
              <button key={n.t} type="button" className="pc-opcion nr-ficha" disabled={sueltos.includes(i)} aria-label={`Soltar ${n.t}`}
                data-ultimo={ultimo === n ? "1" : undefined} onClick={() => setSueltos((s) => [...s, i])}><M t={n.tex} /></button>
            ))}
          </div>
          <div ref={fila} className="nr-cj-ultimo" aria-live="polite">
            {ultimo && (<><p className="nr-cuenta"><M t={ultimo.tex} />: {ultimo.nota}</p><Pertenencia n={ultimo} /></>)}
          </div>
        </>
      )}
      {pregunta && <Autoexplicacion q={q} onBien={() => setEntendio(true)} />}
    </>
  );
}

/* ── P4 · Unión e intersección: toca y mira la región ──────────────── */
const OPS = [
  { id: "ZQ", tex: `${conj("Z")} \\cap ${conj("Q")}`, relleno: ["Z"], res: conj("Z"), lee: "Lo que está en ℤ y también en ℚ: los enteros.", nombre: "ℤ intersección ℚ" },
  { id: "QI", tex: `${conj("Q")} \\cup ${conj("I")}`, relleno: ["Q", "I"], res: "\\mathbb{R}", lee: "Lo que está en ℚ o en I: todos los reales.", nombre: "ℚ unión I" },
];

function P4Operaciones({ listo }) {
  const q = Q("n13-q4");
  const [op, setOp] = useState(null);
  const [vistas, setVistas] = useState(() => new Set());
  const [vacio, setVacio] = useState(false);
  const dib = useRef(null);
  const ops = useRef(null);
  const pred = useRef(null);
  const rev = useRef(null);
  const tocar = (o) => { setOp(o); setVistas((s) => new Set(s).add(o.id)); setTimeout(() => traer(ops.current), 80); };
  /* Vistas las dos operaciones, la pregunta llega tras ~1,2 s y el diagrama sube al borde: diagrama y
     pregunta a la vista juntos (para responder hay que ver que ℚ e I no se tocan). */
  const [pregunta, setPregunta] = useState(false);
  const ambas = vistas.size === OPS.length;
  useEffect(() => {
    if (!ambas) return undefined;
    const t = setTimeout(() => { setPregunta(true); setTimeout(() => traer(dib.current, "start"), 60); }, suave() ? 1200 : 0);
    return () => clearTimeout(t);
  }, [ambas]);
  /* Al acertar, la pregunta sube al borde y el diagrama con ∅ se dibuja debajo de la devolución. */
  useEffect(() => {
    if (!vacio) return undefined;
    const t = setTimeout(() => traer(rev.current, "end"), 60);
    listo();
    return () => clearTimeout(t);
  }, [vacio]); // eslint-disable-line react-hooks/exhaustive-deps
  return (
    <>
      <p className="pc-contexto">A ∩ B (intersección): los números que están en A y en B. A ∪ B (unión): los que están en A o en B. Toca cada operación.</p>
      <div ref={dib} className="pc-pizarra nr-escena nr-cj-marco">
        <Diagrama relleno={op?.relleno ?? []} />
        <p className="nr-cuenta nr-cj-cadena" aria-live="polite">
          {op ? <M t={`${op.tex} = ${op.res}`} /> : "Toca una operación"}
        </p>
        {op && <small className="pc-texto-2">{op.lee}</small>}
      </div>
      <div ref={ops} className="nr-cj-ops nr-hojas" role="group" aria-label="Operaciones">
        {OPS.map((o) => (
          <button key={o.id} type="button" className="pc-opcion nr-ficha" aria-pressed={op?.id === o.id} aria-label={o.nombre} onClick={() => tocar(o)}><M t={o.tex} /></button>
        ))}
      </div>
      {pregunta && (
        <div ref={pred} className="nr-cj-marco">
          <Enunciado q={q} datos={false} />
          <Prediccion q={q} onElegir={(o) => { if (o.bien) setVacio(true); }} />
        </div>
      )}
      {vacio && (
        <div ref={rev} className="pc-pizarra nr-escena nr-cj-revela">
          <Diagrama vacio />
          <p className="nr-cuenta nr-cj-cadena"><M t={`${conj("Q")} \\cap ${conj("I")} = \\varnothing`} /></p>
        </div>
      )}
    </>
  );
}

/* ── P5 · ¿Verdadero o falso? La notación + la ficha ───────────────── */
export const AFIRMACIONES = [
  { tex: `-6 \\in ${conj("N")}`, v: false, por: "Los naturales son 1, 2, 3, …: −6 es entero, no natural." },
  { tex: `-6 \\in ${conj("Q")}`, v: true, por: "−6 = −6/1: todo entero es racional." },
  { tex: `\\sqrt{5} \\in ${conj("Q")}`, v: false, por: "5 no es cuadrado perfecto: √5 es irracional, está en I." },
  { tex: `${conj("Z")} \\subset ${conj("Q")}`, v: true, por: "Cada entero n es la fracción n/1: ℤ cabe en ℚ." },
  { tex: `${conj("N")} \\cup ${conj("Z")} = ${conj("Z")}`, v: true, por: "ℕ ya está dentro de ℤ: unirlos no agrega nada." },
  { tex: `0{,}\\overline{16} \\in ${conj("I")}`, v: false, por: "Repite el bloque 16 sin fin: es 16/99, racional." },
];

function P5Notacion({ listo }) {
  const q = Q("n13-q5");
  const [r, setR] = useState(() => AFIRMACIONES.map(() => null));
  const [res, setRes] = useState(null);
  const poner = (i, v) => { setR((x) => x.map((y, k) => (k === i ? v : y))); setRes(null); };
  const comprobar = () => {
    const mal = AFIRMACIONES.findIndex((a, i) => r[i] !== a.v);
    setRes(mal < 0 ? { ok: true } : { ok: false, i: mal });
  };
  useEffect(() => { if (res?.ok) listo(); }, [res]); // eslint-disable-line react-hooks/exhaustive-deps
  return (
    <>
      <Enunciado q={q} datos={false} />
      <div className="nr-cj-vf" role="group" aria-label="Afirmaciones">
        {AFIRMACIONES.map((a, i) => (
          <div key={i} className="nr-cj-vf-fila" data-mal={res && !res.ok && res.i === i ? "1" : undefined}>
            <span className="nr-cj-vf-expr"><M t={a.tex} /></span>
            <span className="nr-cj-vf-botones">
              {[true, false].map((v) => (
                <button key={String(v)} type="button" className="pc-opcion nr-cj-vf-b" aria-pressed={r[i] === v} aria-label={`${v ? "Verdadero" : "Falso"}, afirmación ${i + 1}`}
                  disabled={res?.ok} onClick={() => poner(i, v)}>{v ? "V" : "F"}</button>
              ))}
            </span>
          </div>
        ))}
      </div>
      {!res?.ok && <button type="button" className="pc-boton pc-boton-chico nr-hojas" disabled={r.some((x) => x === null)} onClick={comprobar}>Comprobar</button>}
      {res && !res.ok && <Banda tipo="casi">{`Revisa la afirmación ${res.i + 1}. ${AFIRMACIONES[res.i].por}`}</Banda>}
      {res?.ok && (
        <AlaVista>
          <Banda tipo="bien"><M t={`${conj("N")} \\subset ${conj("Z")} \\subset ${conj("Q")} \\subset \\mathbb{R}`} />; aparte, <M t={`${conj("I")} \\subset \\mathbb{R}`} />. Cada número está en su conjunto más pequeño y en todos los que lo envuelven.</Banda>
          <Ficha titulo="Los números reales y sus conjuntos" boton="Ver la ficha de la notación"
            definicion={<>ℕ = {"{"}1, 2, 3, …{"}"} naturales; ℤ enteros (naturales, 0 y negativos); ℚ racionales (a/b con a, b enteros, b ≠ 0); I irracionales; ℝ = ℚ ∪ I. Notación: x ∈ A, «x pertenece a A»; A ⊂ B, «A está contenido en B»; A ∪ B, en A o en B; A ∩ B, en A y en B; <M t={"\\varnothing"} />, el conjunto vacío.</>}
            ejemplos={[
              { tex: `-6 \\in ${conj("Z")},\\; -6 \\in ${conj("Q")}`, nota: "Todo entero es racional: −6 = −6/1." },
              { tex: `${conj("N")} \\subset ${conj("Z")} \\subset ${conj("Q")} \\subset \\mathbb{R}`, nota: "Cada conjunto cabe en el siguiente." },
              { tex: `${conj("Q")} \\cup ${conj("I")} = \\mathbb{R}`, nota: "Racionales e irracionales juntos: todos los reales." },
              { tex: `\\sqrt{16} = 4 \\in ${conj("N")}`, nota: "Raíz exacta: natural, no irracional." },
              { tex: `-6 \\notin ${conj("N")}`, nota: "Los naturales empiezan en 1 y no tienen negativos." },
            ]}
            contraejemplos={[
              { tex: `-6 \\in ${conj("N")}`, nota: "Falso: los naturales empiezan en 1 y no tienen negativos." },
              { tex: `${conj("Q")} \\cap ${conj("I")} \\neq \\varnothing`, nota: "Falso: ningún número es fracción e irracional a la vez." },
              { tex: `${conj("Q")} \\subset ${conj("Z")}`, nota: "Falso: 1,25 = 5/4 es racional y no es entero." },
            ]} />
        </AlaVista>
      )}
    </>
  );
}

export const N13 = {
  id: "pc-nre-a13-conjuntos",
  etiqueta: "precalculo/conjuntos-numericos",
  titulo: "Los reales y sus conjuntos",
  pantallas: [
    { C: P1Anillos, titulo: "Cada conjunto nace de una cuenta" },
    { C: P2Reales, titulo: "¿Dónde va √2?" },
    { C: P3Suelta, titulo: "¿Dónde cae cada número?" },
    { C: P4Operaciones, titulo: "Unión e intersección" },
    { C: P5Notacion, titulo: "¿Verdadero o falso?" },
  ],
};

export default function N13Conjuntos(props) {
  return <Aprender rotulo="Números reales · N13" titulo={N13.titulo} etiqueta={N13.etiqueta} pantallas={N13.pantallas} {...props} />;
}
