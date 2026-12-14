import { useEffect, useRef, useState } from "react";
import Aprender from "../comun/Aprender.jsx";
import PasoAPaso from "../comun/PasoAPaso.jsx";
import Mascota from "../../components/Mascota.jsx";
import { Banda, Enunciado, Ficha, M, Q, Stepper, pegar } from "../comun/piezas.jsx";
import { AlaVista, Prediccion } from "../numeros-reales/N4Jerarquia.jsx";
import { AlaVistaTras } from "../polinomios/P2MonomioPolinomio.jsx";
import "../numeros-reales/numeros-reales.css";
import "../expresiones-algebraicas/expresiones-algebraicas.css";
import "../polinomios/polinomios.css";
import "./expresiones-racionales.css";

/*
 * R1 · Expresión racional y su dominio   concepto: precalculo/expresion-racional   id: pc-fr-a01-expresion-racional
 * Plan: temas/precalculo/expresiones-racionales/plan.md (R1). Subtema: multiplicacion-division (sesión 23).
 * Bases: T1 N8 (fracciones), F10 del piloto (un producto da 0 si un factor da 0) y factorización (T4).
 * Idea: una expresión racional es un cociente de polinomios; el DENOMINADOR no puede valer 0, así que
 *   los valores que lo anulan quedan fuera del dominio. El numerador en 0 no prohíbe nada (0/4 = 0).
 * Lo que confunde (plan, E-R1): olvidar las restricciones; creer que el numerador también las pone.
 * Formato (plan): FICHA + mini SIMULADOR (mueves x; donde el denominador se anula, hueco en la recta),
 *   precedidos de un problema concreto y seguidos de un ejemplo resuelto corto y un «tú solo»:
 *   P1 concreto (problema antes): la sala de la cumbre, 600 dólares entre los inscritos menos 2 invitados.
 *      Predice con cuántos inscritos la fórmula 600/(x − 2) deja de dar un costo; revela la tabla
 *      x = 5, 4, 3, 2 fila por fila: el denominador ámbar baja hasta 0 y la última fila «no existe».
 *      El porqué: dividir es la inversa de multiplicar; ningún número por 0 da 600.
 *   P2 simulador: (x − 3)/(x + 1). Primero se predice qué pasa con x = 3 (arriba da 0: E-R1); luego se
 *      mueve x de −4 a 4 y cada valor probado queda en la recta: punto lleno si existe, hueco si no.
 *      Tarea: encontrar el valor que no existe (x = −1).
 *   P3 ejemplo resuelto: dominio de (x + 2)/(x² − 2x − 15) → factorizar → x ≠ 5 y x ≠ −3, con
 *      autoexplicación de por qué se factoriza (F10). Cierre en la recta con dos huecos; el −2 sí vale.
 *   P4 tú solo: valores prohibidos de (x − 2)/(x² − 7x), escritos (0 y 7; el revisor nombra E-R1 si
 *      entra el 2, el factor x olvidado y el signo) + recta + ficha.
 * Colores (plan §6): numerador cian, denominador ámbar; la restricción va en tinta con un hueco, NUNCA
 *   coral (no es un error del estudiante). Máximo 4 colores por pantalla.
 * Mascota: Teo, el zorro que organiza la cumbre (P1). P2–P4 sin mascota (álgebra pura).
 * Números distintos de los Hacer de Gen (h01: (x−1)/(x+2), 7/(x(x−5)), (x+3)/(x²−9), (2x+1)/(x²+x−6),
 *   (x²−4)/(x²+4)).
 * Respaldo: problema antes de la explicación (Kapur, 2008); concreto → tabla → símbolo (Fyfe, McNeil y
 *   Borjas, 2014); predice y revela contra una intuición falsa (refutación: Tippett, 2010); simulador
 *   con una variable y retroalimentación inmediata (de Jong y van Joolingen, 1998); autoexplicación con
 *   menú (Aleven y Koedinger, 2002); ejemplos que se retiran (Renkl y Atkinson, 2003).
 * Fidelidad: Stewart, Redlin y Watson, Precálculo 6.ª ed., §1.4 (expresión fraccionaria, expresión
 *   racional y dominio de una expresión algebraica); sílabo FIGO201I, sesión 23. Cifras inventadas.
 */

const suave = () => window.matchMedia?.("(prefers-reduced-motion: no-preference)").matches;

/* Predicción en texto (las opciones son palabras: en KaTeX salían en serif) con la devolución traída a la vista. */
function PrediccionVista({ q, onElegir }) {
  const caja = useRef(null);
  const [n, setN] = useState(0);
  useEffect(() => {
    if (!n) return undefined;
    const t = setTimeout(() => caja.current?.scrollIntoView({ block: "end", behavior: suave() ? "smooth" : "auto" }), 80);
    return () => clearTimeout(t);
  }, [n]);
  return <div ref={caja} style={{ scrollMarginBottom: 96 }}><Prediccion q={q} onElegir={(o) => { setN((v) => v + 1); onElegir?.(o); }} /></div>;
}
const num = (s) => `\\htmlClass{t-lin}{${s}}`;
const den = (s) => `\\htmlClass{t-cte}{${s}}`;
const fr = (a, b) => `\\dfrac{${num(a)}}{${den(b)}}`;
const signo = (v) => (v < 0 ? `−${-v}` : `${v}`);
const tex = (v) => (v < 0 ? `-${-v}` : `${v}`);

/*
 * RectaDominio: la recta de x con cada valor probado. Con más de 9 marcas solo se rotulan los pares
 * (a 320 px los rótulos de 16 px se pegaban; verificador, 2.ª ronda). Punto lleno = la expresión existe; aro vacío
 * (hueco) con «x ≠ a» = el denominador se anula. Tinta, nunca coral. `actual` lleva un marcador.
 */
export function RectaDominio({ min = -5, max = 5, probados = [], prohibidos = [], actual = null, titulo }) {
  const W = 290, H = 84, pad = 16, y = 34;
  const px = (v) => pad + ((v - min) / (max - min)) * (W - 2 * pad);
  const marcas = [];
  for (let v = min; v <= max; v++) marcas.push(v);
  const huecos = probados.filter((v) => prohibidos.includes(v));
  const llenos = probados.filter((v) => !prohibidos.includes(v));
  return (
    <svg className="fr-recta" viewBox={`0 0 ${W} ${H}`} role="img" aria-label={titulo}>
      <line x1={pad - 6} x2={W - pad + 6} y1={y} y2={y} className="fr-recta-eje" />
      {marcas.map((v) => (
        <g key={v}>
          <line x1={px(v)} x2={px(v)} y1={y - 5} y2={y + 5} className="fr-recta-marca" />
          {(marcas.length <= 9 || v % 2 === 0) && <text x={px(v)} y={y + 22} textAnchor="middle" className="fr-recta-num">{signo(v)}</text>}
        </g>
      ))}
      {actual != null && <g className="fr-recta-actual" style={{ transform: `translateX(${px(actual)}px)` }}><path d={`M0,${y - 13} l-6,-8 h12 z`} /></g>}
      {llenos.map((v) => <circle key={`l${v}`} cx={px(v)} cy={y} r={5.5} className="fr-recta-lleno" />)}
      {huecos.map((v) => (
        <g key={`h${v}`} className="fr-recta-hueco">
          <circle cx={px(v)} cy={y} r={7} />
          <text x={Math.min(Math.max(px(v), 26), W - 26)} y={y + 44} textAnchor="middle">x ≠ {signo(v)}</text>
        </g>
      ))}
    </svg>
  );
}

/* ── P1 · La sala de la cumbre (concreto, problema antes) ─────────────── */
const FILAS_P1 = [5, 4, 3, 2];
function P1Sala({ listo }) {
  const q = Q("fr1-q1");
  const [op, setOp] = useState(null);
  const [filas, setFilas] = useState(0);
  const tabla = useRef(null);
  /* Primero se lee la devolución; luego sube la tabla y las filas entran una a una. */
  useEffect(() => {
    if (!op) return undefined;
    const t1 = setTimeout(() => tabla.current?.scrollIntoView({ block: "start", behavior: suave() ? "smooth" : "auto" }), suave() ? 1500 : 30);
    const t2 = setTimeout(() => setFilas(1), suave() ? 2100 : 60);
    return () => { clearTimeout(t1); clearTimeout(t2); };
  }, [op]);
  useEffect(() => {
    if (!filas || filas >= FILAS_P1.length) return undefined;
    const tt = setTimeout(() => setFilas(filas + 1), suave() ? 1300 : 60);
    return () => clearTimeout(tt);
  }, [filas]);
  useEffect(() => {
    if (!filas) return undefined;
    const tt = setTimeout(() => tabla.current?.scrollIntoView({ block: "nearest", behavior: suave() ? "smooth" : "auto" }), 80);
    return () => clearTimeout(tt);
  }, [filas]);
  const fin = filas >= FILAS_P1.length;
  return (
    <>
      <div className="pc-fila-mascota">
        <Mascota especie="zorro" puestos={["gorra"]} tamano={80} animo="tranquila" titulo="Teo, el zorro que organiza la cumbre de la oficina" />
        <p className="pc-globo">Antes de cobrar, mira la fórmula: predice.</p>
      </div>
      <Enunciado q={q} datos={false}>
        <div className="pc-pizarra fr-formula"><span className="pc-rotulo">Cada uno paga, en dólares</span><M t={fr("600", "x - 2")} /></div>
      </Enunciado>
      <PrediccionVista q={q} onElegir={(o) => setOp((e) => e || o)} />
      {op && (
        <div className="pc-pizarra fr-tabla" ref={tabla} style={{ scrollMarginTop: 12, scrollMarginBottom: 96 }} aria-live="polite">
          <span className="pc-rotulo">{fin ? "Con 2 inscritos, nadie paga" : "Cada fila, un inscrito menos"}</span>
          <div className="fr-tabla-cab" aria-hidden="true"><span>x</span><span className="t-cte">x − 2</span><span>cada uno paga</span></div>
          {FILAS_P1.slice(0, filas).map((x) => {
            const d = x - 2;
            return (
              <div key={x} className="fr-tabla-fila" data-cero={d === 0 ? "1" : undefined}>
                <span>{x}</span>
                <span className="t-cte">{d}</span>
                {d === 0
                  ? <span className="fr-noexiste"><span style={{ whiteSpace: "nowrap" }}><M t={`${num("600")} \\div ${den("0")}`} /></span> no existe</span>
                  : <span><M t={`${num("600")} \\div ${den(d)} = ${600 / d}`} /></span>}
              </div>
            );
          })}
        </div>
      )}
      {fin && (
        <AlaVistaTras ms={1000}>
          <p className="pc-porque">Dividir es la inversa de multiplicar: 600 ÷ 0 pediría un número que, <strong>por 0</strong>, dé 600. Todo número por 0 da 0: no hay ninguno. Por eso, con <strong>x = 2</strong>, la fórmula no da ningún número.</p>
          <FinTras ms={1400} listo={listo} />
        </AlaVistaTras>
      )}
    </>
  );
}
function FinTras({ ms, listo }) {
  useEffect(() => { const tt = setTimeout(listo, ms); return () => clearTimeout(tt); }, []); // eslint-disable-line react-hooks/exhaustive-deps
  return null;
}

/* ── P2 · Simulador: ¿arriba o abajo? ─────────────────────────────────── */
const P2_MIN = -4, P2_MAX = 4, P2_PROHIBIDO = -1;
function P2Simulador({ listo }) {
  const q = Q("fr1-q2");
  const [op, setOp] = useState(null);
  const [x, setX] = useState(0);
  const [probados, setProbados] = useState([]);
  const [hallado, setHallado] = useState(false);
  const sim = useRef(null);
  useEffect(() => {
    if (!op) return undefined;
    const t1 = setTimeout(() => sim.current?.scrollIntoView({ block: "start", behavior: suave() ? "smooth" : "auto" }), suave() ? 1500 : 30);
    return () => clearTimeout(t1);
  }, [op]);
  const mover = (v) => {
    setX(v);
    setProbados((p) => (p.includes(v) ? p : [...p, v]));
    if (v === P2_PROHIBIDO && !hallado) { setHallado(true); }
  };
  useEffect(() => { if (op) setProbados((p) => (p.includes(x) ? p : [...p, x])); }, [op]); // eslint-disable-line react-hooks/exhaustive-deps
  const a = x - 3, b = x + 1;
  const res = b === 0 ? null : a / b;
  const resTex = res == null ? "" : Number.isInteger(res) ? tex(res) : `${res < 0 ? "-" : ""}\\dfrac{${Math.abs(a)}}{${Math.abs(b)}}`;
  return (
    <>
      <Enunciado q={q} datos={false}>
        <div className="pc-pizarra fr-formula"><M t={fr("x - 3", "x + 1")} /></div>
      </Enunciado>
      <PrediccionVista q={q} onElegir={(o) => setOp((e) => e || o)} />
      {op && (
        <div className="pc-pizarra fr-sim" ref={sim} style={{ scrollMarginTop: 12, scrollMarginBottom: 96 }}>
          <span className="pc-rotulo">Mueve x</span>
          <p className="fr-tarea">Prueba valores de x hasta encontrar uno con el que la expresión no exista. Se responde con los botones.</p>
          <div className="fr-sim-cuenta" aria-live="polite">
            <M t={`\\dfrac{${num(`${tex(x)} - 3`)}}{${den(`${tex(x)} + 1`)}} = \\dfrac{${num(tex(a))}}{${den(tex(b))}}`} />
            {res == null
              ? <span className="fr-noexiste">no existe</span>
              : <M t={`= ${resTex}`} />}
          </div>
          <Stepper etiqueta="Valor de x" nombre="x" valor={x} min={P2_MIN} max={P2_MAX} onCambio={mover} formato={signo} />
          <RectaDominio min={P2_MIN} max={P2_MAX} probados={probados} prohibidos={[P2_PROHIBIDO]} actual={x}
            titulo={`Recta de x de −4 a 4. Probados: ${probados.map(signo).join(", ")}.${hallado ? " En −1 la expresión no existe." : ""}`} />
          <p className="fr-leyenda"><span className="fr-ley-lleno" aria-hidden="true" /> existe · <span className="fr-ley-hueco" aria-hidden="true" /> no existe</p>
        </div>
      )}
      {hallado && (
        <AlaVistaTras ms={900}>
          <p className="pc-porque">Con <strong>x = −1</strong> el denominador da 0: <span className="nr-sin-corte">−4 ÷ 0</span> no existe, y la recta queda con un hueco. Con x = 3 el que da 0 es el numerador: <span className="nr-sin-corte">0 ÷ 4 = 0</span>, que sí existe. <strong>Solo el denominador prohíbe valores.</strong></p>
          <FinTras ms={1200} listo={listo} />
        </AlaVistaTras>
      )}
    </>
  );
}

/* ── P3 · Ejemplo resuelto: dominio de (x + 2)/(x² − 2x − 15) ─────────── */
const tt = (k, t, extra = {}) => ({ k, tex: t, ...extra });
const PASOS_P3 = [
  { lectura: "x más 2, sobre x al cuadrado menos 2 x menos 15",
    partes: [tt("F", fr("x + 2", "x^2 - 2x - 15"))],
    porque: "Se busca el dominio: los valores de x con los que la expresión existe." },
  { lectura: "x al cuadrado menos 2 x menos 15, distinto de 0",
    partes: [tt("D", den("x^2 - 2x - 15"), { desde: "F" }), tt("n", "\\neq 0")],
    porque: "Solo se mira el denominador: el numerador puede dar 0 sin problema (como 0 ÷ 4 = 0)." },
  { lectura: "x menos 5, por x más 3, distinto de 0",
    partes: [tt("D1", den("(x - 5)"), { desde: "D" }), tt("D2", den("(x + 3)"), { desde: "D" }), tt("n", "\\neq 0")],
    porque: "Dos números que multiplican −15 y suman −2: −5 y 3.",
    pregunta: Q("fr1-q3") },
  { lectura: "x distinto de 5 y x distinto de menos 3",
    partes: [tt("r1", "x \\neq 5", { desde: "D1" }), tt("y", "\\text{ y }"), tt("r2", "x \\neq -3", { desde: "D2" })],
    porque: "x − 5 da 0 con x = 5; x + 3 da 0 con x = −3. Esos dos quedan fuera." },
];
function P3Ejemplo({ listo }) {
  const [fin, setFin] = useState(false);
  return (
    <div className="nr-n9-pasos po1-pasos">
      <p className="pc-contexto">Ejemplo resuelto: el dominio. <span className="fr-leyenda-in"><span className="t-lin">numerador</span> · <span className="t-cte">denominador</span></span></p>
      <PasoAPaso pasos={PASOS_P3} onFin={() => { setFin(true); listo(); }} />
      {fin && (
        <AlaVista>
          <div className="pc-pizarra fr-cierre-recta">
            <span className="pc-rotulo">El dominio en la recta</span>
            <RectaDominio min={-5} max={5} probados={[-5, -4, -3, -2, -1, 0, 1, 2, 3, 4, 5]} prohibidos={[-3, 5]}
              titulo="Recta de −5 a 5: todos los enteros llenos salvo huecos en −3 y en 5" />
            <p className="fr-dominio"><M t="\{x \mid x \neq 5,\ x \neq -3\}" /></p>
          </div>
          <p className="pc-porque">El −2, que anula el numerador, <strong>sí</strong> está en el dominio: con x = −2 la expresión vale 0.</p>
        </AlaVista>
      )}
    </div>
  );
}

/* ── P4 · Tú solo: valores prohibidos de (x − 2)/(x² − 7x) ────────────── */
const P4_BIEN = [0, 7];
/* Lee «0, 7», «7 y 0», «-7; 0»… → lista de enteros sin repetir; null si algo no se entiende. */
export function leerValores(s) {
  const limpio = s.replace(/[−–]/g, "-").replace(/\by\b/gi, ",").replace(/x\s*(≠|!=|=)?/gi, "");
  const trozos = limpio.split(/[,;\s]+/).filter(Boolean);
  if (!trozos.length) return null;
  const vals = [];
  for (const t of trozos) {
    if (!/^-?\d+$/.test(t)) return null;
    const v = Number(t);
    if (!vals.includes(v)) vals.push(v);
  }
  return vals;
}
export function revisarValores(vals, { bien, numerador = [], mensajes = {} }) {
  if (!vals) return { tipo: "error", texto: mensajes.ilegible || "No alcanzo a leerlo. Escribe los números separados por coma, como 1, 4." };
  const sobran = vals.filter((v) => !bien.includes(v));
  const faltan = bien.filter((v) => !vals.includes(v));
  if (!sobran.length && !faltan.length) return { tipo: "bien", texto: mensajes.bien };
  const delNum = sobran.find((v) => numerador.includes(v));
  if (delNum != null) return { tipo: "error", texto: (mensajes.numerador || "").replaceAll("{v}", signo(delNum)) };
  const opuesto = sobran.find((v) => bien.includes(-v));
  if (opuesto != null) return { tipo: "error", texto: (mensajes.signo || "").replaceAll("{v}", signo(opuesto)) };
  if (faltan.length && !sobran.length) return { tipo: "casi", texto: mensajes[`falta${faltan[0]}`] || mensajes.falta };
  return { tipo: "error", texto: mensajes.otro };
}
const P4_MSG = {
  bien: "Eso: x² − 7x = x(x − 7), y cada factor da 0 una vez: con x = 0 y con x = 7.",
  numerador: "El {v} anula el numerador: con x = {v} la expresión vale 0, y eso sí existe. Solo prohíbe el denominador.",
  signo: "Revisa el signo: x − 7 da 0 con x = 7, no con x = −7.",
  falta0: "Falta uno. x² − 7x = x(x − 7): el factor x también da 0, con x = 0.",
  falta7: "Falta uno. x² − 7x = x(x − 7): el factor x − 7 da 0 con x = 7.",
  falta: "Falta un valor: factoriza el denominador y busca el cero de cada factor.",
  otro: "Con ese valor el denominador no da 0. Factoriza x² − 7x y busca el cero de cada factor.",
};
const TECLAS_VAL = [{ v: "−", l: "−", a: "Menos" }, { v: ", ", l: ",", a: "Coma" }, { v: "⌫", l: "⌫", a: "Borrar" }];
function EntradaValores({ q, onBien }) {
  const [texto, setTexto] = useState("");
  const [res, setRes] = useState(null);
  const campo = useRef(null);
  const banda = useRef(null);
  const fin = res?.tipo === "bien";
  const comprobar = () => {
    const r = revisarValores(leerValores(texto), { bien: P4_BIEN, numerador: [2], mensajes: P4_MSG });
    setRes(r);
    if (r.tipo === "bien") onBien?.();
  };
  useEffect(() => {
    if (!res) return undefined;
    const t1 = setTimeout(() => banda.current?.scrollIntoView({ block: "nearest", behavior: suave() ? "smooth" : "auto" }), 60);
    return () => clearTimeout(t1);
  }, [res]);
  const poner = (t) => {
    if (t.v === "⌫") setTexto((s) => s.slice(0, -1).replace(/,\s?$/, ""));
    else setTexto((s) => s + t.v);
    setRes(null);
    campo.current?.focus({ preventScroll: true });
  };
  return (
    <div className="pc-entrada">
      <Enunciado q={q} datos={false} />
      <label htmlFor="fr1-valores" className="pc-rotulo">Los valores prohibidos</label>
      <div className="pc-campo-fila">
        <input id="fr1-valores" ref={campo} className="pc-campo" value={texto} readOnly={fin} placeholder="1, 4" inputMode="decimal"
          autoComplete="off" autoCorrect="off" autoCapitalize="off" spellCheck={false}
          onChange={(ev) => { setTexto(ev.target.value); setRes(null); }} onKeyDown={(ev) => { if (ev.key === "Enter" && texto) comprobar(); }} />
        <button type="button" className="pc-boton pc-boton-chico" onClick={comprobar} disabled={!texto || fin}>Comprobar</button>
      </div>
      <div className="pc-teclas" role="group" aria-label="Símbolos">
        {TECLAS_VAL.map((t) => <button key={t.l} type="button" className="pc-tecla" aria-label={t.a} onClick={() => poner(t)} disabled={fin}>{t.l}</button>)}
      </div>
      {res && <div ref={banda} style={{ scrollMarginBottom: 96 }}><Banda tipo={res.tipo}>{pegar(res.texto)}</Banda></div>}
    </div>
  );
}
function P4Solo({ listo }) {
  const [bien, setBien] = useState(false);
  return (
    <>
      <div className="pc-pizarra fr-formula">
        <span className="pc-rotulo">Tú solo · el dominio</span>
        <p className="ea-linea ea-grande"><M t={fr("x - 2", "x^2 - 7x")} /></p>
      </div>
      <EntradaValores q={Q("fr1-q4")} onBien={() => { setBien(true); listo(); }} />
      {bien && (
        <AlaVista>
          <div className="pc-pizarra fr-cierre-recta">
            <span className="pc-rotulo">El dominio en la recta</span>
            <RectaDominio min={-1} max={8} probados={[-1, 0, 1, 2, 3, 4, 5, 6, 7, 8]} prohibidos={[0, 7]}
              titulo="Recta de −1 a 8: todos llenos salvo huecos en 0 y en 7; el 2 está lleno" />
            <p className="fr-dominio"><M t="\{x \mid x \neq 0,\ x \neq 7\}" /></p>
          </div>
          <Ficha titulo="Expresión racional y su dominio" boton="Ver la ficha: expresión racional"
            definicion={<>Un cociente de dos expresiones algebraicas es una <strong>expresión fraccionaria</strong>. Si el numerador y el denominador son polinomios, es una <strong>expresión racional</strong>.
              <span className="nr-sin-corte po6-def-f"><M t={`${fr("P(x)", "Q(x)")},\\quad ${den("Q(x)")} \\neq 0`} /></span>
              Su <strong>dominio</strong> son los números reales que puede tomar x: todos, menos los que anulan el denominador. Se encuentran factorizando el denominador.</>}
            ejemplos={[
              { tex: "\\dfrac{x + 1}{x - 4}", nota: "Racional. Dominio: x ≠ 4." },
              { tex: "\\dfrac{5x}{x^2 + 1}", nota: "Racional. x² + 1 nunca da 0: el dominio son todos los reales." },
              { tex: "\\dfrac{x - 1}{x^2 - 1}", nota: "x ≠ 1 y x ≠ −1, aunque con x = 1 arriba también dé 0: 0 ÷ 0 tampoco existe." },
            ]}
            contraejemplos={[
              { tex: "\\dfrac{\\sqrt{x}}{x + 1}", nota: "No es racional: √x no es un polinomio (es fraccionaria)." },
              { tex: "\\dfrac{x - 4}{x}", nota: "El dominio no excluye el 4: con x = 4 vale 0. Excluye solo el 0." },
              { tex: "\\dfrac{x}{x + 2}", nota: "No es x ≠ 2: x + 2 da 0 con x = −2. El dominio es x ≠ −2." },
            ]} />
        </AlaVista>
      )}
    </>
  );
}

export const R1 = {
  id: "pc-fr-a01-expresion-racional",
  etiqueta: "precalculo/expresion-racional",
  titulo: "Expresión racional y su dominio",
  pantallas: [
    { C: P1Sala, titulo: "¿Cuánto paga cada uno?" },
    { C: P2Simulador, titulo: "¿Arriba o abajo?" },
    { C: P3Ejemplo, titulo: "Un ejemplo que se factoriza" },
    { C: P4Solo, titulo: "Ahora buscas tú" },
  ],
};

export default function R1ExpresionRacional(props) {
  return <Aprender rotulo="Fracciones algebraicas · R1" titulo={R1.titulo} etiqueta={R1.etiqueta} pantallas={R1.pantallas} {...props} />;
}
