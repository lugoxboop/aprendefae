import { useEffect, useRef, useState } from "react";
import Aprender from "../comun/Aprender.jsx";
import { Autoexplicacion, Banda, Enunciado, Ficha, M, Q, pegar } from "../comun/piezas.jsx";
import { AlaVista } from "../numeros-reales/N4Jerarquia.jsx";
import { AlaVistaTras } from "../polinomios/P2MonomioPolinomio.jsx";
import { PrediccionVista } from "../expresiones-racionales/R3Multiplicar.jsx";
import { FinTras, suave, verAhora } from "../ecuaciones/Q2Lineales.jsx";
import { Teo } from "../../../temas/precalculo/proporciones/piezas/comun/delegacion.jsx";
import { num } from "../../../temas/precalculo/desigualdades/piezas/comun/intervalos.jsx";
import { EntradaIntervalo, TECLAS_INT, texInt } from "./D1Intervalos.jsx";
import "../numeros-reales/numeros-reales.css";
import "./desigualdades.css";

/*
 * T8 · D2 · Unión e intersección de intervalos   concepto: precalculo/operaciones-intervalos
 * id: pc-de-a02-union-interseccion. Plan: temas/precalculo/desigualdades/plan.md (D2). Subtema:
 *   intervalos (sesión 35). Bases: intervalos (D1), conjuntos numéricos (T1 N13: ∪, ∩, ∅).
 * Idea: A ∪ B = lo que está en A o en B (basta uno); A ∩ B = lo que está en A y en B a la vez.
 * Lo que confunde (plan, E-D3): la unión como «lo que queda en medio»; no ver que la intersección
 *   puede ser ∅; los extremos al cruzar abierto con cerrado.
 * Formato (plan): SIMULADOR de dos franjas con interruptor ∪ / ∩ que pinta el resultado y lo escribe,
 *   con problema antes y el error de Teo:
 *   P1 predice y revela (de2-q1): intérpretes [8, 12) y (10, 15]: ¿cuándo están las dos? Aparecen las
 *      dos franjas, las guías en 10 y 12 y el pedazo común CAE a la recta (regla 7): (10, 12).
 *   P2 simulador: A = (−4, 1] fija; B = (c, c + 3] se desliza; ∪ / ∩ pinta y escribe el resultado.
 *      Retos: dejar A ∩ B vacía y dejar A ∪ B en dos pedazos.
 *   P3 ¿cuándo suena la alarma? (de2-q2, E-D3): ¿qué temperatura está en (−∞, 2) ∪ (8, ∞)? Caen los dos
 *      pedazos y después aparece Teo, que la anotó como [2, 8] (el hueco del medio), tachado.
 *   P4 tú solo (de2-q3): [−5, 3] ∩ (3, 7) = ∅ (se tocan en 3, pero 3 no está en B) + ficha.
 * Colores (plan §6 y los Hacer de Gen, h02): las dos franjas de partida violeta (.t-cuad), A con línea
 *   llena y B a trazos (no solo color); el resultado cian (.t-lin) en la recta; extremos y guías ámbar
 *   (.t-cte). Abierto/cerrado por la FORMA (hueco/lleno).
 * Mascota (plan §6): sin mascota en la recta; Teo solo en P3, donde es quien se equivoca.
 * Números distintos de los Hacer de Gen (h02: [2, 8] ∩ [5, 11], (−∞, 2] ∪ [4, ∞), (2, 6] ∩ [4, 9),
 *   [1, 3] ∩ (5, 8], [−2, 3) ∪ [1, 6]).
 * Fidelidad (regla 10): franjas exactas; «caer» a la recta es solo el gesto de quedarse con un pedazo.
 * Respaldo: problema antes de la explicación (Kapur, 2014); varias representaciones enlazadas con el
 *   mismo color (Ainsworth, 2006; Mayer, contigüidad); contraste ∪ / ∩ sobre el mismo par
 *   (Schwartz et al., 2011); simulador con retroalimentación inmediata (de Jong y van Joolingen,
 *   1998); autoexplicación con errores reales (Aleven y Koedinger, 2002).
 * Fuente: sílabo FIGO201I, sesión 35; Stewart, Redlin y Watson, Precálculo, §1.1. Cifras inventadas.
 */

const CUAD = "#B9A4FF";
const vio = (t) => `\\textcolor{${CUAD}}{${t}}`;

/* ── Operaciones entre dos intervalos { a, b, ac, bc } (exactas, sin redondeo) ── */
const vacio = (p) => p.a > p.b || (p.a === p.b && !(p.ac && p.bc));
export function interseccion(A, B) {
  const a = Math.max(A.a, B.a), b = Math.min(A.b, B.b);
  const ac = A.a === B.a ? A.ac && B.ac : A.a > B.a ? A.ac : B.ac;
  const bc = A.b === B.b ? A.bc && B.bc : A.b < B.b ? A.bc : B.bc;
  const p = { a, b, ac: a !== -Infinity && ac, bc: b !== Infinity && bc };
  return vacio(p) ? [] : [p];
}
export function union(A, B) {
  const [P, R] = A.a < B.a || (A.a === B.a && A.ac) ? [A, B] : [B, A];
  const pegan = R.a < P.b || (R.a === P.b && (P.bc || R.ac));
  if (!pegan) return [P, R];
  const b = Math.max(P.b, R.b);
  const bc = P.b === R.b ? P.bc || R.bc : P.b > R.b ? P.bc : R.bc;
  return [{ a: P.a, b, ac: P.ac, bc: b !== Infinity && bc }];
}
/* El resultado escrito, mismo color por papel: intervalos cian con extremos ámbar; ∅ cian. */
export const texConjunto = (partes) => (!partes.length ? "\\textcolor{#4FC9E0}{\\varnothing}" : partes.map(texInt).join(" \\cup "));
const texVio = (p) => `${vio(p.a !== -Infinity && p.ac ? "[" : "(")}${vio(p.a === -Infinity ? "-\\infty" : num(p.a).replace("−", "-"))},\\ ${vio(p.b === Infinity ? "\\infty" : num(p.b).replace("−", "-"))}${vio(p.b !== Infinity && p.bc ? "]" : ")")}`;

/*
 * La recta con dos franjas: A (llena) y B (a trazos) en violeta sobre dos carriles; debajo, la recta
 * con el resultado en cian. `cae`: el resultado baja desde los carriles (regla 7). `guias`: valores
 * donde va una línea ámbar vertical, para ver qué carril manda en cada extremo.
 */
const W = 320, ML = 36, MR = 18, YA = 20, YB = 46, Y = 84;
function Carril({ p, y, X, guion }) {
  const x1 = p.a === -Infinity ? ML - 6 : X(p.a), x2 = p.b === Infinity ? W - MR + 6 : X(p.b);
  return (
    <g>
      <line x1={x1} x2={x2} y1={y} y2={y} stroke={CUAD} strokeWidth="6" strokeLinecap={guion ? "butt" : "round"} strokeDasharray={guion ? "8 5" : undefined} />
      {p.a === -Infinity && <path d={`M${ML - 12} ${y} l8 -6 v12 z`} fill={CUAD} />}
      {p.b === Infinity && <path d={`M${W - MR + 12} ${y} l-8 -6 v12 z`} fill={CUAD} />}
      {p.a !== -Infinity && <circle cx={X(p.a)} cy={y} r="6.5" fill={p.ac ? CUAD : "var(--pc-s1, #151a26)"} stroke={CUAD} strokeWidth="3" />}
      {p.b !== Infinity && <circle cx={X(p.b)} cy={y} r="6.5" fill={p.bc ? CUAD : "var(--pc-s1, #151a26)"} stroke={CUAD} strokeWidth="3" />}
    </g>
  );
}
export function RectaDos({ min, max, rotulos, A, B, res = null, cae = true, guias = [], carriles = true, vacioTexto = "Vacía: ningún número", titulo }) {
  const X = (v) => ML + ((Math.max(min, Math.min(max, v)) - min) / (max - min)) * (W - ML - MR);
  const extremos = [...new Set([...(res ?? []).flatMap((p) => [p.a, p.b]), ...guias].filter((v) => isFinite(v)))];
  const rot = rotulos.filter((v) => !extremos.some((e) => Math.abs(e - v) <= (max - min) / 14 + 1e-9));
  const clave = JSON.stringify(res);
  return (
    <svg className="de2-svg" viewBox={`0 0 ${W} 118`} role="img" aria-label={titulo}>
      {carriles && (
        <>
          <text x="6" y={YA + 6} className="de2-carril">A</text>
          <text x="6" y={YB + 6} className="de2-carril">B</text>
          <Carril p={A} y={YA} X={X} />
          <Carril p={B} y={YB} X={X} guion />
        </>
      )}
      {guias.map((e, k) => <line key={"g" + k} className="de2-guia" x1={X(e)} x2={X(e)} y1={YA - 12} y2={Y} />)}
      <line x1={ML - 14} x2={W - MR + 10} y1={Y} y2={Y} stroke="#8E94A0" strokeWidth="1.6" />
      <path d={`M${W - MR + 12} ${Y} l-8 -5 v10 z`} fill="#8E94A0" /><path d={`M${ML - 16} ${Y} l8 -5 v10 z`} fill="#8E94A0" />
      {rotulos.map((v) => <line key={"m" + v} x1={X(v)} x2={X(v)} y1={Y - 5} y2={Y + 5} stroke="#8E94A0" strokeWidth="1.4" />)}
      {rot.map((v) => <text key={"r" + v} x={X(v)} y={Y + 26} textAnchor="middle" className="de2-rot">{num(v)}</text>)}
      {res && (
        <g key={clave} className={cae ? "de2-cae" : undefined}>
          {!res.length && <text x={(ML + W - MR) / 2} y={Y - 12} textAnchor="middle" className="de2-vacio">{vacioTexto}</text>}
          {res.map((p, k) => {
            const x1 = p.a === -Infinity ? ML - 6 : X(p.a), x2 = p.b === Infinity ? W - MR + 6 : X(p.b);
            return (
              <g key={k}>
                <line x1={x1} x2={x2} y1={Y} y2={Y} stroke="#4FC9E0" strokeWidth="7" strokeLinecap="round" />
                {p.a !== -Infinity && <circle cx={X(p.a)} cy={Y} r="7.5" fill={p.ac ? "#F2C14E" : "var(--pc-s1, #151a26)"} stroke="#F2C14E" strokeWidth="3" />}
                {p.b !== Infinity && <circle cx={X(p.b)} cy={Y} r="7.5" fill={p.bc ? "#F2C14E" : "var(--pc-s1, #151a26)"} stroke="#F2C14E" strokeWidth="3" />}
              </g>
            );
          })}
        </g>
      )}
      {extremos.map((e, k) => <text key={"e" + k} x={X(e)} y={Y + 26} textAnchor="middle" className="de2-rot de2-rot-ext">{num(e)}</text>)}
    </svg>
  );
}

/* Leyenda de los dos conjuntos de partida, con el mismo trazo que su carril. */
function Leyenda({ A, B, nombreA, nombreB }) {
  return (
    <div className="de2-leyenda">
      <p><span className="de2-trazo" aria-hidden="true" /><span>{nombreA ? `A · ${nombreA}` : "A"}</span><span className="de-sin-corte"><M t={texVio(A)} /></span></p>
      <p><span className="de2-trazo de2-trazo-b" aria-hidden="true" /><span>{nombreB ? `B · ${nombreB}` : "B"}</span><span className="de-sin-corte"><M t={texVio(B)} /></span></p>
    </div>
  );
}

/* ── P1 · ¿Cuándo trabajan las dos? (predice y revela) ─────────────────── */
const FR = { a: 8, b: 12, ac: true, bc: false }, AR = { a: 10, b: 15, ac: false, bc: true };
const ROT_P1 = [6, 8, 10, 12, 14, 16];
function P1Dos({ listo }) {
  const q = Q("de2-q1");
  const [op, setOp] = useState(null);
  const [fase, setFase] = useState(0);
  const piz = useRef(null);
  useEffect(() => {
    if (!op) return undefined;
    const t0 = verAhora(piz.current, "start", suave() ? 1400 : 30);
    const ts = [1, 2, 3].map((k) => setTimeout(() => setFase(k), suave() ? 1700 + (k - 1) * 1500 : 30 + k * 20));
    return () => { clearTimeout(t0); ts.forEach(clearTimeout); };
  }, [op]);
  useEffect(() => {
    if (fase < 2) return undefined;
    const t = verAhora(piz.current, "end", 40);
    return () => clearTimeout(t);
  }, [fase]);
  const res = interseccion(FR, AR);
  return (
    <>
      <Enunciado q={q} datos={false} />
      <div className="de-pred"><PrediccionVista q={q} onElegir={(o) => setOp((e) => e || o)} /></div>
      {op && (
        <div ref={piz} className="pc-pizarra de-sim" style={{ scrollMarginTop: 12, scrollMarginBottom: 96 }}>
          <span className="pc-rotulo">{fase >= 3 ? "Las dos a la vez" : "Las dos franjas"}</span>
          {fase >= 1 && <Leyenda A={FR} B={AR} nombreA="francés" nombreB="árabe" />}
          {fase >= 1 && (
            <RectaDos min={6} max={16} rotulos={ROT_P1} A={FR} B={AR} res={fase >= 3 ? res : null} guias={fase >= 2 ? [10, 12] : []} titulo={fase >= 3 ? "A de 8 a 12 y B de 10 a 15; abajo, lo común: de 10 a 12, sin el 10 ni el 12" : "A de 8, lleno, a 12, hueco; B de 10, hueco, a 15, lleno"} />
          )}
          {fase === 2 && <p className="de-nota de-entra">Guías en 10 y 12: ahí empieza y termina lo que comparten.</p>}
          {fase >= 3 && <p className="de2-escrito de-entra"><M t={`${vio("A")} \\cap ${vio("B")} = ${texConjunto(res)}`} /></p>}
        </div>
      )}
      {fase >= 3 && (
        <AlaVistaTras ms={1800}>
          <p className="pc-porque">Esto es la <strong>intersección</strong>, <M t="A \cap B" />: lo que está en A <strong>y</strong> en B a la vez. A las 10 en punto la de árabe aún no empieza (hueco); a las 12 la de francés ya salió (hueco).</p>
          <FinTras ms={1200} listo={listo} />
        </AlaVistaTras>
      )}
    </>
  );
}

/* ── P2 · Desliza B (simulador ∪ / ∩) ─────────────────────────────────── */
const A2 = { a: -4, b: 1, ac: false, bc: true };
const ROT_P2 = [-8, -6, -4, -2, 0, 2, 4, 6, 8];
function P2Simulador({ listo }) {
  const [c, setC] = useState(-1);
  const [op, setOp] = useState("∩");
  const [hecho, setHecho] = useState({ vacio: false, dos: false });
  const fin = useRef(null);
  const B = { a: c, b: c + 3, ac: false, bc: true };
  const res = op === "∩" ? interseccion(A2, B) : union(A2, B);
  useEffect(() => {
    setHecho((h) => ({ vacio: h.vacio || (op === "∩" && !res.length), dos: h.dos || (op === "∪" && res.length === 2) }));
  }, [c, op]); // eslint-disable-line react-hooks/exhaustive-deps
  const listos = hecho.vacio && hecho.dos;
  useEffect(() => {
    if (!listos) return undefined;
    listo();
    const t = verAhora(fin.current, "end", suave() ? 900 : 30);
    return () => clearTimeout(t);
  }, [listos]); // eslint-disable-line react-hooks/exhaustive-deps
  const faltan = [!hecho.vacio && "con Intersección, déjala vacía", !hecho.dos && "con Unión, déjala en dos pedazos"].filter(Boolean);
  return (
    <>
      <p className="pc-contexto">A está fija. Desliza B y cambia entre <M t="\cup" /> (unión: en A <strong>o</strong> en B) y <M t="\cap" /> (intersección: en A <strong>y</strong> en B).</p>
      <div className="pc-pizarra de-sim">
        <span className="pc-rotulo">Dos franjas</span>
        {!listos && <p className="de-nota">{pegar(`Te falta: ${faltan.join("; ")}.`)}</p>}
        <Leyenda A={A2} B={B} />
        <RectaDos min={-8} max={8} rotulos={ROT_P2} A={A2} B={B} res={res} cae={false}
          titulo={`A de −4, hueco, a 1, lleno; B de ${num(c)}, hueco, a ${num(c + 3)}, lleno; ${op === "∩" ? "intersección" : "unión"} pintada abajo`} />
        <label className="de2-desliza">
          <span className="pc-rotulo">Mueve B</span>
          <input type="range" min={-8} max={4} step={1} value={c} onChange={(e) => setC(Number(e.target.value))}
            aria-label="Posición de B" aria-valuetext={`B de ${num(c)} a ${num(c + 3)}`} />
        </label>
        <div className="de2-ops" role="group" aria-label="Operación">
          {[["∪", "\\cup", "Unión"], ["∩", "\\cap", "Intersección"]].map(([s, t, n]) => (
            <button key={s} type="button" className="pc-boton pc-boton-2 de2-op" aria-pressed={op === s} onClick={() => setOp(s)}>
              <span className="de2-op-s" aria-hidden="true"><M t={t} /></span><span>{n}</span>
            </button>
          ))}
        </div>
        <p className="de2-escrito" aria-live="polite"><M t={`${vio("A")} ${op === "∩" ? "\\cap" : "\\cup"} ${vio("B")} = ${texConjunto(res)}`} /></p>
      </div>
      <div ref={fin} style={{ scrollMarginBottom: 96 }}>
        {listos && (
          <div className="de-aire"><Banda tipo="bien">La intersección puede quedar vacía: <M t={texConjunto([])} />. La unión puede quedar en dos pedazos: se escribe con <M t="\cup" />, sin rellenar el hueco.</Banda></div>
        )}
      </div>
    </>
  );
}

/* ── P3 · La nota de Teo (autoexplicación, E-D3) ──────────────────────── */
const FRIO = { a: -Infinity, b: 2, ac: false, bc: false }, CALOR = { a: 8, b: Infinity, ac: false, bc: false };
function P3Teo({ listo }) {
  const q = Q("de2-q2");
  const [bien, setBien] = useState(false);
  const [cae, setCae] = useState(false);
  const piz = useRef(null);
  useEffect(() => {
    if (!bien) return undefined;
    const t1 = verAhora(piz.current, "start", suave() ? 1400 : 30);
    const t2 = setTimeout(() => setCae(true), suave() ? 2400 : 60);
    return () => { clearTimeout(t1); clearTimeout(t2); };
  }, [bien]);
  useEffect(() => {
    if (!cae) return undefined;
    const t = verAhora(piz.current, "end", 500);
    return () => clearTimeout(t);
  }, [cae]);
  return (
    <>
      <p className="pc-contexto de2-texto">{pegar(`${q.rol} ${q.situacion}`)}</p>
      <div className="de2-campo"><Autoexplicacion pregunta={q.pregunta} opciones={q.opciones} onBien={() => setBien(true)} /></div>
      <div ref={piz} style={{ scrollMarginTop: 12, scrollMarginBottom: 96 }}>
        {bien && (
          <div className="pc-pizarra de-sim">
            <span className="pc-rotulo">{cae ? "La unión: dos pedazos" : "Cuándo hay alarma"}</span>
            <Leyenda A={FRIO} B={CALOR} nombreA="menos de 2 °C" nombreB="más de 8 °C" />
            <RectaDos min={-2} max={12} rotulos={[-2, 0, 2, 4, 6, 8, 10, 12]} A={FRIO} B={CALOR} res={cae ? union(FRIO, CALOR) : null} guias={cae ? [2, 8] : []}
              titulo={cae ? "Abajo, la unión: todo lo menor que 2 y todo lo mayor que 8; entre 2 y 8, nada" : "A: menos de 2; B: más de 8"} />
            {cae && <p className="de2-escrito de-entra"><M t={`${vio("A")} \\cup ${vio("B")} = ${texConjunto(union(FRIO, CALOR))}`} /></p>}
          </div>
        )}
      </div>
      {cae && (
        <AlaVistaTras ms={1900}>
          <div className="pc-fila-mascota de-teo">
            <Teo tamano={60} titulo="Teo, el pasante" />
            <div className="pc-pizarra" aria-label="La nota de Teo, tachada: la unión anotada como el intervalo de 2 a 8">
              <span className="pc-rotulo">Teo anotó esta unión así</span>
              <p className="de-teo-int"><span className="de2-tachado"><M t={`[${"\\textcolor{#F2C14E}{2}"},\\ ${"\\textcolor{#F2C14E}{8}"}]`} /></span></p>
            </div>
          </div>
          <p className="pc-porque">Teo anotó justo el hueco del medio, donde no hay alarma. La <strong>unión</strong> <span className="de-sin-corte"><M t="A \cup B" /></span> es «o»: basta estar en un pedazo. Entre 2 y 8 °C no hay ninguno: quedan <strong>dos pedazos</strong>, unidos con <M t="\cup" />.</p>
          <FinTras ms={1200} listo={listo} />
        </AlaVistaTras>
      )}
    </>
  );
}

/* ── P4 · Tú solo + ficha ─────────────────────────────────────────────── */
const VAC = { a: -5, b: 3, ac: true, bc: true }, JAR = { a: 3, b: 7, ac: false, bc: false };
const TECLAS_D2 = [...TECLAS_INT.slice(0, 7), ["∪", " ∪ "], ["∅", "∅"], TECLAS_INT[7]];
const soloTres = (s) => /^\{?\s*3\s*\}?$|^\[\s*3\s*[,;]\s*3\s*\]$/.test(s.replace(/\s+/g, ""));
function P4Solo({ listo }) {
  const [bien, setBien] = useState(false);
  return (
    <>
      <div className="pc-pizarra de-regla" aria-label="Vacuna de menos 5 a 3, cerrado; jarabe de 3 a 7, abierto">
        <span className="pc-rotulo">Tú solo · la vacuna y el jarabe</span>
        <Leyenda A={VAC} B={JAR} nombreA="vacuna" nombreB="jarabe" />
      </div>
      <div className="de2-campo"><EntradaIntervalo q={Q("de2-q3")} pedida="∅" onBien={() => { setBien(true); listo(); }} etiqueta="Tu respuesta"
        teclas={TECLAS_D2} claseTeclas="de2-teclas"
        antes={(s) => (soloTres(s) ? { tipo: "error", texto: "El 3 sirve para la vacuna, pero el jarabe pide MÁS de 3: el 3 no sirve para los dos." } : null)}
        alAcertar="Eso: se tocan en 3, pero el 3 no está en (3, 7). No hay ninguna temperatura común: la intersección es vacía."
        tipicos={[
          { resp: "[-5,7)", retro: "Esa es la unión: sirve para al menos uno. Se pide para los dos a la vez." },
          { resp: "(3,3]", retro: "El 3 sirve para la vacuna, pero el jarabe pide MÁS de 3: el 3 no sirve para los dos." },
          { resp: "(-5,7)", retro: "Esa franja junta las dos. Se pide solo lo que sirve para las dos a la vez." },
        ]} /></div>
      {bien && (
        <AlaVista>
          <div className="pc-pizarra de-sim">
            <RectaDos min={-6} max={8} rotulos={[-6, -4, -2, 0, 2, 4, 6, 8]} A={VAC} B={JAR} res={interseccion(VAC, JAR)} guias={[3]}
              vacioTexto="Vacía" titulo="A de −5 a 3, cerrado; B de 3 a 7, abierto; se tocan en 3 pero el 3 no está en B: intersección vacía" />
            <p className="de2-escrito"><M t={`${vio("A")} \\cap ${vio("B")} = ${texConjunto([])}`} /></p>
          </div>
          <Ficha titulo="Unión e intersección" boton="Ver la ficha: unión e intersección"
            definicion={<>La <strong>unión</strong> <span className="de-sin-corte"><M t="A \cup B" /></span> son los números que están en A <strong>o</strong> en B (en al menos uno). La <strong>intersección</strong> <span className="de-sin-corte"><M t="A \cap B" /></span> son los que están en A <strong>y</strong> en B a la vez. Si no hay ninguno, <span className="de-sin-corte"><M t="A \cap B = \varnothing" /></span> (vacío).</>}
            ejemplos={[
              { tex: `${texInt(FR)} \\cap ${texInt(AR)} = ${texConjunto(interseccion(FR, AR))}`, nota: "Lo común: después de 10 y antes de 12." },
              { tex: `${texInt({ a: -4, b: 1, ac: false, bc: true })} \\cup ${texInt({ a: 0, b: 3, ac: false, bc: true })} = ${texConjunto(union({ a: -4, b: 1, ac: false, bc: true }, { a: 0, b: 3, ac: false, bc: true }))}`, nota: "Se solapan: queda un solo pedazo." },
              { tex: `${texInt(FRIO)} \\cup ${texInt(CALOR)}`, nota: "Separados: la unión se queda en dos pedazos." },
            ]}
            contraejemplos={[
              { tex: "(-\\infty,\\ 2) \\cup (8,\\ \\infty) = [2,\\ 8]", nota: "Mal: entre 2 y 8 no está ni en uno ni en otro." },
              { tex: "[-5,\\ 3] \\cap (3,\\ 7) = \\{3\\}", nota: "Mal: el 3 no está en (3, 7). Es vacía." },
              { tex: "[8,\\ 12) \\cap (10,\\ 15] = [8,\\ 15]", nota: "Mal: esa es la unión, no lo común." },
            ]} />
        </AlaVista>
      )}
    </>
  );
}

export const D2 = {
  id: "pc-de-a02-union-interseccion",
  etiqueta: "precalculo/operaciones-intervalos",
  titulo: "Unión e intersección",
  pantallas: [
    { C: P1Dos, titulo: "¿Cuándo trabajan las dos?" },
    { C: P2Simulador, titulo: "Desliza B: unión o intersección" },
    { C: P3Teo, titulo: "¿Cuándo suena la alarma?" },
    { C: P4Solo, titulo: "Tú solo: la vacuna y el jarabe" },
  ],
};

export default function D2UnionInterseccion(props) {
  return <Aprender rotulo="Desigualdades · D2" titulo={D2.titulo} etiqueta={D2.etiqueta} pantallas={D2.pantallas} {...props} />;
}
