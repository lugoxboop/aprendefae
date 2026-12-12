import { useEffect, useRef, useState } from "react";
import Aprender from "../comun/Aprender.jsx";
import Expresion from "../comun/Expresion.jsx";
import PasoAPaso from "../comun/PasoAPaso.jsx";
import { Autoexplicacion, EntradaMate, Enunciado, Ficha, M, Q, Stepper } from "../comun/piezas.jsx";
import { Banda } from "./N1Enteros.jsx";
import { AlaVista, Prediccion } from "./N4Jerarquia.jsx";
import "./numeros-reales.css";

/*
 * N14 · Propiedades de los reales   concepto: precalculo/propiedades-reales   id: pc-nre-a14-propiedades
 * Plan: temas/precalculo/numeros-reales/plan.md (N14). Subtema: irracionales-y-reales. Base: N2
 * (precalculo/operaciones-con-signos).
 * Idea: conmutativa y asociativa (en + y ·, no en − ni ÷) y la DISTRIBUTIVA, la que sostiene la
 * factorización: el de afuera multiplica a CADA término de adentro.
 * Lo que confunde (plan): −(a − b) = −a − b (E-N11) y repartir sobre un producto, 2(3 · 4) = 6 · 8.
 * Formato (plan): FICHA con contraejemplos (la resta no es conmutativa ni asociativa) + PREDICE Y
 * REVELA del signo que reparte. Cada propiedad llega con su porqué y su dibujo:
 *   P1 conmutativa: predices y compruebas en un simulador de las cuatro operaciones (barras, rejilla
 *      que gira, recta, barra repartida): el orden se cambia y los números VIAJAN (regla 7).
 *   P2 asociativa: predice y revela con saltos en la recta; el porqué es N2 (restar = sumar el opuesto).
 *   P3 distributiva: las sillas de la cumbre, problema antes de la explicación (el reparto a medias
 *      de Teo) y luego simulador a · (b + c) = a · b + a · c con el mismo color por término.
 *   P4 E-N11: predice y revela + ejemplo resuelto donde el −1 viaja a cada término, con autoexplicación.
 *   P5 2 · (4 · 5) ≠ 8 · 10: predice y revela con rejillas (dos bloques contra cuatro).
 *   P6 la distributiva como herramienta (6 · 99) + la ficha.
 * Colores (plan §6 + sistema visual): el factor de afuera en rosa (.t-fac), el mismo rosa del factor
 * común de factorización, a propósito: es la misma propiedad leída al revés. Primer término cian
 * (.t-lin), segundo violeta (.t-cuad; en N1–N2 violeta es lo negativo: el −3 de P4 sigue en violeta).
 * Sin mascota (plan §6: N12–N14 son abstractos): rectas, rejillas y barras.
 * Historia: Teo, el pasante de la oficina, y sus «atajos», como el Hacer h11 de Gen («El sello de las
 * reglas»), con números distintos de los suyos (3 + 8, 9 − 4, (2 + 5) + 1, 4(5 + 2), (8 − 3) − 1,
 * 2(3 · 4), −(7 − 2), 3(x + 4)): aquí 7 y 2, (9 − 4) − 2, 3 · (6 + 2), −(10 − 3), 2 · (4 · 5), 6 · 99.
 * Respaldo: predecir y ver refutada la intuición (Kowalski y Taylor, 2009); contraejemplos para
 * delimitar un concepto (Tennyson y Cocchiarella, 1986); modelo de área para la distributiva
 * (Fyfe, McNeil y Borjas, 2014, concreto → abstracto); problema antes de la explicación (Kapur, 2014);
 * autoexplicación con menú (Aleven y Koedinger, 2002).
 * Fidelidad: Stewart, Precálculo 6.ª ed., §1.1 (propiedades de los números reales y de los
 * negativos: −(a − b) = b − a; sílabo FIGO201I).
 */

const suave = () => window.matchMedia?.("(prefers-reduced-motion: no-preference)").matches;
const traer = (el, bloque = "nearest") => el?.scrollIntoView({ block: bloque, behavior: suave() ? "smooth" : "auto" });
const t = (k, tex, extra = {}) => ({ k, tex, ...extra });
const op = (k, o, extra = {}) => ({ k, op: o, ...extra });
const F = (x) => `\\htmlClass{t-fac}{${x}}`;
const L = (x) => `\\htmlClass{t-lin}{${x}}`;
const V = (x) => `\\htmlClass{t-cuad}{${x}}`;

/* ── P1 · ¿Importa el orden? (conmutativa) ─────────────────────────── */
/* Con 7 y 2: a la izquierda el primero (cian), a la derecha el segundo (violeta). */
const OPS = [
  { id: "+", s: "+", nombre: "Suma", r: ["9", "9"], igual: true },
  { id: "·", s: "\\cdot", nombre: "Multiplicación", r: ["14", "14"], igual: true },
  { id: "−", s: "-", nombre: "Resta", r: ["5", "-5"], igual: false },
  { id: "÷", s: "\\div", nombre: "División", r: ["3{,}5", "0{,}285\\ldots"], igual: false },
];

/* Suma: dos barras que cambian de lugar; el largo total no cambia. */
function DibSuma({ inv }) {
  const E = 26, X = 33, Y = 30, H = 30;
  return (
    <svg className="nr-recta nr14-dib" viewBox="0 0 300 100" role="img" aria-label={inv ? "Barra de 2 y luego barra de 7: largo total 9" : "Barra de 7 y luego barra de 2: largo total 9"}>
      <g className="nr14-viaja" style={{ transform: `translate(${inv ? X + 2 * E : X}px, ${Y}px)` }}>
        <rect width={7 * E - 2} height={H} rx="5" className="nr14-b-lin" />
        <text x={(7 * E) / 2} y={H / 2 + 6} textAnchor="middle" className="nr14-b-txt">7</text>
      </g>
      <g className="nr14-viaja" style={{ transform: `translate(${inv ? X : X + 7 * E}px, ${Y}px)` }}>
        <rect width={2 * E - 2} height={H} rx="5" className="nr14-b-cuad" />
        <text x={E} y={H / 2 + 6} textAnchor="middle" className="nr14-b-txt">2</text>
      </g>
      <line x1={X} x2={X + 9 * E - 2} y1={Y + H + 12} y2={Y + H + 12} className="nr14-llave" />
      <text x={X + (9 * E) / 2} y={Y + H + 30} textAnchor="middle" className="nr14-total">9</text>
    </svg>
  );
}

/* Multiplicación: la rejilla de 7 por 2 gira y queda de 2 por 7; los cuadritos son los mismos. */
function DibProducto({ inv }) {
  const s = 20, cols = 7, filas = 2, w = cols * s, h = filas * s;
  return (
    <svg className="nr-recta nr14-dib" viewBox="0 0 300 160" role="img" aria-label={inv ? "La rejilla girada: 2 columnas de 7, 14 cuadritos" : "Rejilla de 7 columnas por 2 filas: 14 cuadritos"}>
      <g transform="translate(150 80)">
        <g className="nr14-gira" style={{ transform: `rotate(${inv ? 90 : 0}deg)` }}>
          {Array.from({ length: cols * filas }, (_, k) => (
            <rect key={k} x={-w / 2 + (k % cols) * s + 1} y={-h / 2 + Math.floor(k / cols) * s + 1} width={s - 2} height={s - 2} rx="3" className="nr14-celda" />
          ))}
        </g>
      </g>
      <text x={inv ? 196 : 150} y={inv ? 84 : 56} textAnchor={inv ? "start" : "middle"} className="nr14-total">14</text>
    </svg>
  );
}

/* Resta: el punto en la recta cae en 5 o en −5. */
function DibResta({ inv }) {
  const x = (v) => 150 + v * 16;
  const r = inv ? -5 : 5;
  return (
    <svg className="nr-recta nr14-dib" viewBox="0 0 300 90" role="img" aria-label={`Recta de −8 a 8: el resultado cae en ${inv ? "−5" : "5"}`}>
      <line x1={x(-8.5)} x2={x(8.5)} y1="46" y2="46" className="nr-marca" />
      {Array.from({ length: 17 }, (_, k) => k - 8).map((v) => (
        <line key={v} x1={x(v)} x2={x(v)} y1={v % 5 === 0 ? 39 : 42} y2={v % 5 === 0 ? 53 : 50} className="nr-marca" />
      ))}
      {[-5, 0, 5].map((v) => <text key={v} x={x(v)} y="72" textAnchor="middle" className="nr-num">{v === -5 ? "−5" : v}</text>)}
      <g className="nr14-viaja" style={{ transform: `translate(${x(r)}px, 46px)` }}>
        <circle r="8" className="nr14-punto" />
        <text y="-14" textAnchor="middle" className="nr14-total">{inv ? "−5" : "5"}</text>
      </g>
    </svg>
  );
}

/* División: una barra del largo del primero, partida en tantas partes como dice el segundo. */
function DibDivision({ inv }) {
  const X = 31, Y = 28, H = 30;
  const largo = inv ? 2 : 7, partes = inv ? 7 : 2;
  const E = inv ? 112 : 34;
  const w = largo * E, p = w / partes;
  return (
    <svg className="nr-recta nr14-dib" viewBox="0 0 300 100" role="img" aria-label={inv ? "Barra de 2 partida en 7: cada parte mide 0,285…" : "Barra de 7 partida en 2: cada parte mide 3,5"}>
      <g key={inv ? "i" : "d"} className="nr14-aparece">
        <rect x={X} y={Y} width={w} height={H} rx="5" className={inv ? "nr14-b-cuad" : "nr14-b-lin"} opacity=".45" />
        <rect x={X} y={Y} width={p} height={H} rx="5" className={inv ? "nr14-b-cuad" : "nr14-b-lin"} />
        {Array.from({ length: partes - 1 }, (_, k) => <line key={k} x1={X + (k + 1) * p} x2={X + (k + 1) * p} y1={Y} y2={Y + H} className="nr14-corte" />)}
        <text x={X} y={Y - 8} className="nr14-rot">{inv ? "una barra de 2, en 7 partes" : "una barra de 7, en 2 partes"}</text>
        <text x={X} y={Y + H + 24} className="nr14-total">{inv ? "cada parte: 0,285…" : "cada parte: 3,5"}</text>
      </g>
    </svg>
  );
}
const DIBUJO = { "+": DibSuma, "·": DibProducto, "−": DibResta, "÷": DibDivision };

function P1Orden({ listo }) {
  const q = Q("n14-q1");
  const [predijo, setPredijo] = useState(false);
  const [o, setO] = useState(OPS[0]);
  const [inv, setInv] = useState(false);
  const [vistas, setVistas] = useState(() => new Set());
  const sim = useRef(null);
  const tabla = useRef(null);
  useEffect(() => { if (predijo) { const k = setTimeout(() => traer(sim.current, "start"), 900); return () => clearTimeout(k); } return undefined; }, [predijo]);
  const todas = vistas.size === OPS.length;
  /* La fila nueva del registro aparece bajo el botón: se trae a la vista, que no quede bajo la barra fija. */
  useEffect(() => { if (vistas.size) { const k = setTimeout(() => traer(tabla.current), 700); return () => clearTimeout(k); } return undefined; }, [vistas.size]);
  useEffect(() => { if (todas) { listo(); const k = setTimeout(() => traer(tabla.current), 700); return () => clearTimeout(k); } return undefined; }, [todas]); // eslint-disable-line react-hooks/exhaustive-deps
  const elegir = (x) => { setO(x); setInv(false); };
  const cambiar = () => { setInv((v) => !v); setVistas((s) => new Set(s).add(o.id)); };
  const D = DIBUJO[o.id];
  const partes = inv
    ? [t("b", "2", { rol: "cuad" }), op("o", o.s === "\\cdot" ? "·" : o.s === "\\div" ? "÷" : o.s === "-" ? "−" : "+"), t("a", "7", { rol: "lin" }), op("=", "="), t(`r-${o.id}-1`, o.r[1])]
    : [t("a", "7", { rol: "lin" }), op("o", o.s === "\\cdot" ? "·" : o.s === "\\div" ? "÷" : o.s === "-" ? "−" : "+"), t("b", "2", { rol: "cuad" }), op("=", "="), t(`r-${o.id}-0`, o.r[0])];
  return (
    <>
      <Enunciado q={q} datos={false} />
      <Prediccion q={q} onElegir={() => setPredijo(true)} />
      {predijo && (
        <div ref={sim} className="nr14-sim nr-hojas">
          <p className="pc-contexto">Compruébalo: elige una operación y pulsa «Cambiar el orden». Para seguir, prueba las cuatro.</p>
          <div className="nr14-ops" role="group" aria-label="Operación">
            {OPS.map((x) => (
              <button key={x.id} type="button" className="pc-opcion nr-ficha" aria-pressed={o.id === x.id} aria-label={x.nombre} onClick={() => elegir(x)}>
                <M t={x.s} />{vistas.has(x.id) && <span className="nr14-visto" aria-hidden="true"> ✓</span>}
              </button>
            ))}
          </div>
          <div className="pc-pizarra nr-escena">
            <div className="pc-expr nr14-expr"><Expresion partes={partes} lectura={inv ? `2 ${o.nombre.toLowerCase()} 7` : `7 ${o.nombre.toLowerCase()} 2`} /></div>
            <D inv={inv} />
          </div>
          <button type="button" className="pc-boton pc-boton-chico nr-hojas" onClick={cambiar}>Cambiar el orden</button>
          {vistas.size > 0 && (
            <div ref={tabla} className="nr14-tabla nr-hojas" aria-live="polite">
              {OPS.filter((x) => vistas.has(x.id)).map((x) => (
                <p key={x.id} className="nr14-fila" data-igual={x.igual ? "1" : "0"}>
                  <span><M t={`${L(7)} ${x.s} ${V(2)}`} /> <span className="nr14-rel">{x.igual ? "=" : "≠"}</span> <M t={`${V(2)} ${x.s} ${L(7)}`} /></span>
                  <span className="nr14-veredicto">{x.igual ? "igual" : "cambia"}</span>
                </p>
              ))}
            </div>
          )}
          {todas && (
            <AlaVista>
              <Banda tipo="bien">Conmutativa: <span className="nr-sin-corte">a + b = b + a</span> y <span className="nr-sin-corte">a · b = b · a</span>. Juntar 7 y 2 o girar la rejilla no cambia cuánto hay. Restar y dividir no la cumplen: <span className="nr-sin-corte">2 − 7</span> cae al otro lado del 0.</Banda>
            </AlaVista>
          )}
        </div>
      )}
    </>
  );
}

/* ── P2 · ¿Importa cómo agrupas? (asociativa) ──────────────────────── */
/* Los saltos en la recta: arriba (cian) (9 − 4) − 2; abajo (violeta) 9 − (4 − 2). */
function Saltos() {
  const x = (v) => 18 + v * 26.4;
  const recta = (y) => (
    <>
      <line x1={x(0) - 6} x2={x(10) + 6} y1={y} y2={y} className="nr-marca" />
      {Array.from({ length: 11 }, (_, v) => (
        <g key={v}><line x1={x(v)} x2={x(v)} y1={y - 6} y2={y + 6} className="nr-marca" /><text x={x(v)} y={y + 22} textAnchor="middle" className="nr-num">{v}</text></g>
      ))}
    </>
  );
  const arco = (a, b, y, alto) => `M ${x(a)} ${y} Q ${(x(a) + x(b)) / 2} ${y - alto * 2} ${x(b)} ${y}`;
  return (
    <svg className="nr-recta nr14-dib" viewBox="0 0 300 186" role="img"
      aria-label="Arriba: de 9 se baja 4 hasta 5 y luego 2 hasta 3. Abajo: primero 4 − 2 = 2, y de 9 se baja 2 hasta 7.">
      {recta(64)}
      <path d={arco(9, 5, 64, 24)} className="nr14-arco nr14-arco-lin" />
      <path d={arco(5, 3, 64, 16)} className="nr14-arco nr14-arco-lin nr14-arco-2" />
      <text x={x(7)} y="12" textAnchor="middle" className="nr14-rot t-lin">−4</text>
      <text x={x(4)} y="28" textAnchor="middle" className="nr14-rot t-lin nr14-rot-2">−2</text>
      <circle cx={x(3)} cy="64" r="7" className="nr14-punto-lin nr14-rot-2" />
      {recta(158)}
      <text x={x(2.3)} y="124" textAnchor="middle" className="nr14-rot t-cuad nr14-rot-3">4 − 2 = 2</text>
      <path d={arco(9, 7, 158, 18)} className="nr14-arco nr14-arco-cuad nr14-arco-3" />
      <text x={x(8)} y="114" textAnchor="middle" className="nr14-rot t-cuad nr14-rot-3">−2</text>
      <circle cx={x(7)} cy="158" r="7" className="nr14-punto-cuad nr14-rot-3" />
    </svg>
  );
}

function P2Agrupar({ listo }) {
  const q = Q("n14-q2");
  const [ver, setVer] = useState(false);
  const rev = useRef(null);
  useEffect(() => {
    if (!ver) return undefined;
    const a = setTimeout(() => traer(rev.current, "end"), 60);
    const b = setTimeout(listo, suave() ? 1800 : 0);
    return () => { clearTimeout(a); clearTimeout(b); };
  }, [ver]); // eslint-disable-line react-hooks/exhaustive-deps
  return (
    <>
      <Enunciado q={q} datos={false}>
        <div className="pc-pizarra pc-datos nr14-pares">
          <span className="nr14-rot-txt">Sumas:</span>
          <M t="(9 + 4) + 2 = 13 + 2 = 15" />
          <M t="9 + (4 + 2) = 9 + 6 = 15" />
          <span className="nr14-rot-txt">Restas de Teo:</span>
          <M t={"(9 - 4) - 2 \\quad\\text{y}\\quad 9 - (4 - 2)"} />
        </div>
      </Enunciado>
      <Prediccion q={q} onElegir={() => setVer(true)} />
      {ver && (
        <div ref={rev} className="nr-cj-revela">
          <div className="pc-pizarra nr-escena">
            <Saltos />
            <div className="nr14-pares">
              <M t={`\\htmlClass{t-lin}{(9 - 4) - 2 = 5 - 2 = 3}`} />
              <M t={`\\htmlClass{t-cuad}{9 - (4 - 2) = 9 - 2 = 7}`} />
            </div>
          </div>
          <Banda tipo="bien">La resta no es asociativa: en 9 − (4 − 2) el 2 ya no se resta del 9. Con sumas sí da igual. Por eso conviene leer 9 − 4 − 2 como 9 + (−4) + (−2), puras sumas (N2).</Banda>
        </div>
      )}
    </>
  );
}

/* ── P3 · Repartir (distributiva) ──────────────────────────────────── */
/* Las sillas: a filas; en cada una, b de delegados (cian) y c de prensa (violeta). */
function Sillas({ a, b, c, falta = false }) {
  const n = b + c;
  const s = Math.min(26, 252 / n, 120 / a);
  const X = 34, Y = 26;
  const w = n * s, h = a * s;
  return (
    <svg className="nr-recta nr14-dib nr14-sillas" viewBox={`0 0 300 ${Y + h + 10}`} role="img"
      aria-label={`${a} filas de sillas; en cada fila ${b} de delegados y ${c} de prensa: ${a * n} sillas`}>
      <text x={X + (b * s) / 2} y={16} textAnchor="middle" className="nr14-rot t-lin">{b}</text>
      <text x={X + b * s + (c * s) / 2} y={16} textAnchor="middle" className="nr14-rot t-cuad">{c}</text>
      <line x1={X + 1} x2={X + b * s - 1} y1={21} y2={21} className="nr14-llave nr14-llave-lin" />
      <line x1={X + b * s + 1} x2={X + w - 1} y1={21} y2={21} className="nr14-llave nr14-llave-cuad" />
      <line x1={X - 8} x2={X - 8} y1={Y + 1} y2={Y + h - 1} className="nr14-llave nr14-llave-fac" />
      <text x={X - 16} y={Y + h / 2 + 6} textAnchor="end" className="nr14-rot t-fac">{a}</text>
      <g key={`${a}-${b}-${c}`}>
        {Array.from({ length: a * n }, (_, k) => {
          const f = Math.floor(k / n), col = k % n, prensa = col >= b;
          return (
            <rect key={k} x={X + col * s + 1.5} y={Y + f * s + 1.5} width={s - 3} height={s - 3} rx={Math.min(5, s / 4)}
              className={`nr14-silla ${prensa ? "nr14-b-cuad" : "nr14-b-lin"}`} data-falta={falta && prensa && f > 0 ? "1" : undefined}
              style={{ animationDelay: `${Math.min(k * 12, 300)}ms` }} />
          );
        })}
      </g>
    </svg>
  );
}

function Cuentas({ a, b, c }) {
  return (
    <div className="nr14-pares" aria-live="polite">
      <M t={`${F(a)} \\cdot (${L(b)} + ${V(c)}) = ${F(a)} \\cdot ${L(b)} + ${F(a)} \\cdot ${V(c)}`} />
      <M t={`${F(a)} \\cdot ${b + c} = ${L(a * b)} + ${V(a * c)} = ${a * (b + c)}`} />
    </div>
  );
}

function P3Repartir({ listo }) {
  const q = Q("n14-q3");
  const [entendio, setEntendio] = useState(false);
  const [v, setV] = useState({ a: 3, b: 6, c: 2 });
  const [movio, setMovio] = useState(false);
  const sim = useRef(null);
  useEffect(() => { if (entendio) { const k = setTimeout(() => traer(sim.current, "start"), 1600); return () => clearTimeout(k); } return undefined; }, [entendio]);
  const meta = v.a === 4 && v.c === 3;
  useEffect(() => { if (meta) setMovio(true); }, [meta]);
  useEffect(() => { if (movio) listo(); }, [movio]); // eslint-disable-line react-hooks/exhaustive-deps
  const poner = (k, x) => setV((y) => ({ ...y, [k]: x }));
  return (
    <>
      <div className="pc-pizarra nr-escena">
        <Sillas a={3} b={6} c={2} falta={entendio} />
      </div>
      <Autoexplicacion q={q} onBien={() => setEntendio(true)} />
      {entendio && (
        <div ref={sim} className="nr14-sim nr-hojas">
          <p className="pc-contexto">Ahora tú: con los botones, pon <strong className="t-fac">4 filas</strong> y <strong className="t-cuad">3 sillas de prensa</strong> por fila. Mira las dos cuentas debajo del dibujo.</p>
          <div className="pc-pizarra nr-escena">
            <Sillas {...v} />
            <Cuentas {...v} />
          </div>
          <div className="nr14-controles">
            <Stepper etiqueta={<span className="t-fac">Filas</span>} nombre="filas" valor={v.a} min={1} max={5} onCambio={(x) => poner("a", x)} />
            <Stepper etiqueta={<span className="t-lin">Delegados</span>} nombre="delegados" valor={v.b} min={1} max={7} onCambio={(x) => poner("b", x)} />
            <Stepper etiqueta={<span className="t-cuad">Prensa</span>} nombre="prensa" valor={v.c} min={1} max={4} onCambio={(x) => poner("c", x)} />
          </div>
          {movio && (
            <AlaVista>
              <Banda tipo="bien">Con 4 filas también coinciden, y con cualquier número: contar el rectángulo entero o sus dos partes da lo mismo. Es la distributiva, <span className="nr-sin-corte">a · (b + c) = a · b + a · c</span>: el de afuera multiplica a cada término.</Banda>
            </AlaVista>
          )}
        </div>
      )}
    </>
  );
}

/* ── P4 · El menos que reparte (E-N11) ─────────────────────────────── */
const PASOS_MENOS = [
  { lectura: "menos, entre paréntesis, 10 menos 3",
    partes: [t("m", "-", { rol: "fac", marca: 1, hacia: "m1" }), t("p", "(\\htmlClass{t-lin}{10} - \\htmlClass{t-cuad}{3})")],
    porque: "El menos de afuera es multiplicar por −1: −7 es (−1) · 7." },
  { lectura: "menos 1 por, entre paréntesis, 10 más menos 3",
    partes: [t("m1", "(-1)", { rol: "fac", marca: 1, desde: "m" }), op("x", "·"), t("p", "(\\htmlClass{t-lin}{10} + (\\htmlClass{t-cuad}{-3}))")],
    porque: "Restar 3 es sumar −3 (N2). Ahora adentro hay dos términos, 10 y −3, y la distributiva reparte el −1 a cada uno." },
  { lectura: "menos 1 por 10, más menos 1 por menos 3",
    partes: [t("m1", "(-1)", { rol: "fac" }), op("x", "·"), t("d", "10", { rol: "lin", desde: "p" }), op("s", "+"), t("m2", "(-1)", { rol: "fac", desde: "m1" }), op("x2", "·"), t("e", "(-3)", { rol: "cuad", desde: "p" })],
    porque: "El −1 viaja a los dos términos.", pregunta: Q("n14-q5") },
  { lectura: "menos 10 más 3",
    partes: [t("r1", "-10", { rol: "lin", desde: "d" }), op("s", "+"), t("r2", "3", { rol: "cuad", desde: "e" })],
    porque: "(−1) · 10 = −10 y (−1) · (−3) = +3." },
  { lectura: "menos 7",
    partes: [t("f", "-7", { desde: "r1" })],
    porque: "Comprueba: 10 − 3 = 7, y su opuesto es −7. Teo multiplicó el 10 por −1, pero no el −3: por eso le dio −13." },
];

function P4Menos({ listo }) {
  const q = Q("n14-q4");
  const [ver, setVer] = useState(false);
  const [fin, setFin] = useState(false);
  return (
    <>
      <Enunciado q={q} datos={false}>
        <div className="pc-pizarra pc-datos nr14-pares"><M t={`-(${L(10)} - ${V(3)})`} /><M t="= -10 - 3 = -13" /></div>
      </Enunciado>
      <Prediccion q={q} onElegir={() => setVer(true)} />
      {ver && <AlaVista bloque="start"><PasoAPaso pasos={PASOS_MENOS} onFin={() => { setFin(true); listo(); }} /></AlaVista>}
      {fin && (
        <AlaVista>
          <Banda tipo="bien">El menos de afuera cambia el signo de cada término de adentro: <span className="nr-sin-corte">−(a − b) = −a + b</span>. Lo correcto es <span className="nr-sin-corte">−(10 − 3) = −10 + 3 = −7</span>.</Banda>
        </AlaVista>
      )}
    </>
  );
}

/* ── P5 · ¿Se reparte sobre una multiplicación? ────────────────────── */
function Rejillas() {
  const s = 11;
  const bloque = (x0, y0, filas, cols, cls, k0) => Array.from({ length: filas * cols }, (_, k) => (
    <rect key={k0 + k} x={x0 + (k % cols) * s + 0.8} y={y0 + Math.floor(k / cols) * s + 0.8} width={s - 1.6} height={s - 1.6} rx="1.6" className={cls} />
  ));
  return (
    <svg className="nr-recta nr14-dib" viewBox="0 0 300 140" role="img"
      aria-label="Izquierda: 2 · (4 · 5) son dos bloques de 4 por 5, 40 cuadritos. Derecha: 8 · 10 son cuatro bloques de 4 por 5, 80 cuadritos.">
      <text x="60" y="12" textAnchor="middle" className="nr14-rot"><tspan className="nr14-fac">2</tspan> · (4 · 5)</text>
      <g className="nr14-aparece">{bloque(2, 22, 4, 5, "nr14-b-lin", 0)}{bloque(63, 22, 4, 5, "nr14-b-lin", 100)}</g>
      <text x="60" y="88" textAnchor="middle" className="nr14-total">40</text>
      <text x="238" y="12" textAnchor="middle" className="nr14-rot">8 · 10</text>
      <g className="nr14-aparece nr14-tarde">
        {bloque(180, 22, 4, 5, "nr14-b-lin", 200)}{bloque(184 + 5 * s, 22, 4, 5, "nr14-b-lin", 300)}
        {bloque(180, 26 + 4 * s, 4, 5, "nr14-b-cuad", 400)}{bloque(184 + 5 * s, 26 + 4 * s, 4, 5, "nr14-b-cuad", 500)}
      </g>
      <text x="238" y="132" textAnchor="middle" className="nr14-total nr14-tarde">80</text>
    </svg>
  );
}

function P5Producto({ listo }) {
  const q = Q("n14-q6");
  const [ver, setVer] = useState(false);
  const rev = useRef(null);
  useEffect(() => {
    if (!ver) return undefined;
    const a = setTimeout(() => traer(rev.current, "end"), 60);
    const b = setTimeout(listo, suave() ? 1600 : 0);
    return () => { clearTimeout(a); clearTimeout(b); };
  }, [ver]); // eslint-disable-line react-hooks/exhaustive-deps
  return (
    <>
      <Enunciado q={q} datos={false} />
      <Prediccion q={q} onElegir={() => setVer(true)} />
      {ver && (
        <div ref={rev} className="nr-cj-revela">
          <div className="pc-pizarra nr-escena">
            <Rejillas />
            <p className="nr-cuenta">Doblar 4 · 5 son dos bloques (cian). Doblar los dos lados son cuatro: dos más (violeta).</p>
          </div>
          <Banda tipo="bien">La distributiva reparte sobre una suma, no sobre una multiplicación. En un producto el 2 entra en un solo factor: <span className="nr-sin-corte">2 · (4 · 5) = (2 · 4) · 5</span> <span className="nr-sin-corte">= 8 · 5 = 40</span> (asociativa).</Banda>
        </div>
      )}
    </>
  );
}

/* ── P6 · La distributiva como herramienta + la ficha ──────────────── */
const SOLO_NUMERO = "[+*/^()]|.-";
const NOVENTA = {
  respuesta: "594", pideFactorizada: false, sinOperar: SOLO_NUMERO, mensajeSinOperar: "Es equivalente, pero aún quedan operaciones: escribe un solo número.",
  errores: [
    { expresion: "599", codigo: "E-N14a", mensaje: "Repartiste a medias: el 6 multiplica al 100 y también al 1. Queda 600 − 6." },
    { expresion: "606", codigo: "E-N14b", mensaje: "El 1 se resta, no se suma: 6 · (100 − 1) = 600 − 6." },
    { expresion: "600", codigo: "E-N14c", mensaje: "Ese es 6 · 100. Falta restar 6 · 1." },
  ],
  alAcertar: "Bien: 6 · (100 − 1) = 600 − 6 = 594.",
};

function P6Usar({ listo }) {
  const q = Q("n14-q7");
  const [bien, setBien] = useState(false);
  return (
    <>
      <EntradaMate q={q} ejercicio={NOVENTA} teclas={false} etiqueta="El resultado" onBien={() => { setBien(true); listo(); }} />
      {bien && (
        <AlaVista>
          <div className="pc-pizarra nr14-pares">
            <M t={`${F(6)} \\cdot (${L(100)} - ${V(1)})`} />
            <M t={`= ${L(600)} - ${V(6)} = 594`} />
          </div>
          <Ficha titulo="Propiedades de los números reales" boton="Ver la ficha de las propiedades"
            definicion={<span className="nr14-def">Para todos los reales a, b y c:
              <span><strong>Conmutativa</strong> <M t="a + b = b + a" /> y <M t={"a \\cdot b = b \\cdot a"} /></span>
              <span><strong>Asociativa</strong> <M t="(a + b) + c = a + (b + c)" /> y <M t={"(a \\cdot b) \\cdot c = a \\cdot (b \\cdot c)"} /></span>
              <span><strong>Distributiva</strong> <M t={"a \\cdot (b + c) = a \\cdot b + a \\cdot c"} /></span>
              <span><strong>De los negativos</strong> <M t="-(a - b) = -a + b = b - a" /></span></span>}
            ejemplos={[
              { tex: "7 \\cdot 2 = 2 \\cdot 7 = 14", nota: "Conmutativa: la rejilla girada tiene los mismos cuadritos." },
              { tex: "(9 + 4) + 2 = 9 + (4 + 2)", nota: "Asociativa: con sumas, el paréntesis se mueve sin cambiar nada." },
              { tex: `${F(3)} \\cdot (${L(6)} + ${V(2)}) = ${L(18)} + ${V(6)}`, nota: "Distributiva: el 3 multiplica a cada término." },
              { tex: "-(10 - 3) = -10 + 3 = -7", nota: "El menos de afuera cambia el signo de cada término." },
            ]}
            contraejemplos={[
              { tex: "7 - 2 = 2 - 7", nota: "Falso: 5 y −5. La resta no es conmutativa." },
              { tex: "(9 - 4) - 2 = 9 - (4 - 2)", nota: "Falso: 3 y 7. La resta no es asociativa." },
              { tex: "-(10 - 3) = -10 - 3", nota: "Falso: el −3 también cambia de signo; da −7, no −13." },
              { tex: "2 \\cdot (4 \\cdot 5) = 8 \\cdot 10", nota: "Falso: 40 y 80. Sobre un producto no se reparte." },
            ]} />
        </AlaVista>
      )}
    </>
  );
}

export const N14 = {
  id: "pc-nre-a14-propiedades",
  etiqueta: "precalculo/propiedades-reales",
  titulo: "Propiedades de los reales",
  pantallas: [
    { C: P1Orden, titulo: "¿Importa el orden?" },
    { C: P2Agrupar, titulo: "¿Importa cómo agrupas?" },
    { C: P3Repartir, titulo: "Repartir: la distributiva" },
    { C: P4Menos, titulo: "El menos que reparte" },
    { C: P5Producto, titulo: "¿Se reparte en un producto?" },
    { C: P6Usar, titulo: "La distributiva como atajo" },
  ],
};

export default function N14Propiedades(props) {
  return <Aprender rotulo="Números reales · N14" titulo={N14.titulo} etiqueta={N14.etiqueta} pantallas={N14.pantallas} {...props} />;
}
