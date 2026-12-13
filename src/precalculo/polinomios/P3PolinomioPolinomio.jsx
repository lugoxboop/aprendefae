import { useEffect, useRef, useState } from "react";
import Aprender from "../comun/Aprender.jsx";
import PasoAPaso from "../comun/PasoAPaso.jsx";
import Expresion from "../comun/Expresion.jsx";
import Mascota from "../../components/Mascota.jsx";
import { Baldosas } from "../comun/escenas.jsx";
import { texAHtml } from "../comun/Formula.jsx";
import { Autoexplicacion, EntradaMate, Enunciado, Ficha, M, Q, Stepper } from "../comun/piezas.jsx";
import { AlaVista } from "../numeros-reales/N4Jerarquia.jsx";
import { PrediccionAVista } from "../expresiones-algebraicas/A8Cero.jsx";
import { AlaVistaTras } from "./P2MonomioPolinomio.jsx";
import "../numeros-reales/numeros-reales.css";
import "../expresiones-algebraicas/expresiones-algebraicas.css";
import "./polinomios.css";

/*
 * P3 · Polinomio por polinomio   concepto: precalculo/producto-polinomios   id: pc-po-a03-polinomio-por-polinomio
 * Plan: temas/precalculo/polinomios/plan.md (P3). Subtema: multiplicacion (sesiones 10 y 11 del sílabo).
 * Bases: P2 (monomio por polinomio) y T2 A4 (términos semejantes). Reutiliza B6 del piloto (las Baldosas
 *   de (x + a)(x + b) y la tabla de productos de escenas.jsx).
 * Idea: cada término de un polinomio multiplica a cada término del otro; luego se juntan los semejantes.
 * Lo que confunde (plan, E-P3): (x + 2)(x + 3) = x² + 6 (solo primero por primero y último por último);
 *   perder términos con trinomios.
 * Formato (plan): SIMULADOR de la tabla de productos: llenas las casillas y los semejantes se MUEVEN a juntarse.
 *   P1 concreto (problema antes): la pista de baile del evento mide x + 5 por x + 3; predice el área
 *      (rejilla 2×2: x² + 15, x² + 8, x² + 8x + 15, x² + 15x + 8). El piso se llena por productos:
 *      x · x, x · 3, 5 · x, 5 · 3, y los dos grupos de tiras (3x y 5x) VIAJAN a juntarse en 8x.
 *   P2 simulador: la tabla de (x + a)(x + b) con a, b de −4 a 4 (sin 0); tocas cada casilla y se llena
 *      con su producto; «Juntar semejantes» mueve los dos términos en x a uno solo. Con signos ya no hay
 *      área: la pantalla lo dice (plan §1). Tras dos pares, autoexplicación fuera del simulador:
 *      (x − 2)(x + 6), término en x (4x, −4x, 8x, −8x).
 *   P3 ejemplo completo binomio por trinomio: (2x + 1)(x² − 3x + 4) = 2x³ − 5x² + 5x + 4, como dos
 *      repartos de P2; autoexplicación de por qué −6x² y x² se juntan.
 *   P4 falta el último paso: (x − 3)(x² + 2x − 5) → el estudiante junta: x³ − x² − 11x + 15.
 *   P5 tú solo: (3x − 2)(2x + 5) = 6x² + 11x − 10 escrito (revisor nombra E-P3, signos, E-P1) + ficha.
 * Colores (plan §6): x² violeta, término con x cian, constante ámbar; x³ en tinta (máximo 4 por pantalla).
 * Mascota: Teo organiza el evento (P1, la historia común con los Hacer de Gen). En P2–P5, sin mascota.
 * Números distintos de los Hacer de Gen (h02: (x + 2)(x + 3), (20 + x)(300 − 5x), (2x − 1)(x + 4),
 *   (x + 1)(x² + 2x + 3); h03: (x + 4)(x − 1), (x + 1)(x² − x + 2)) y de B6 ((x + 4)(x + 1)).
 * Respaldo: concreto → dibujo → símbolo (Fyfe, McNeil y Borjas, 2014); problema antes de la explicación
 *   (Kapur, 2008); predecir y ver refutada la intuición (Kowalski y Taylor, 2009); ejemplos que se retiran
 *   (Renkl y Atkinson, 2003); autoexplicación con menú (Aleven y Koedinger, 2002); manipular la tabla en
 *   vez de leerla (aprendizaje activo, Freeman et al., 2014); movimiento continuo (regla 7, criterio).
 * Fidelidad: Stewart, Redlin y Watson, Precálculo 6.ª ed., §1.3 (multiplicación de expresiones algebraicas:
 *   «multiplicar cada término de un polinomio por cada término del otro»); sílabo FIGO201I, sesiones 10 y 11.
 *   El área es fiel solo con lados positivos (plan §1): con signos, la tabla sin baldosas.
 */

const suave = () => window.matchMedia?.("(prefers-reduced-motion: no-preference)").matches;
const lin = (s) => `\\htmlClass{t-lin}{${s}}`;
const cte = (s) => `\\htmlClass{t-cte}{${s}}`;
const cuad = (s) => `\\htmlClass{t-cuad}{${s}}`;

/* Avanza fases con pausas; arranca cuando `corre` pasa a true. */
function useFases(hasta, corre, pausa = 1400) {
  const [f, setF] = useState(0);
  useEffect(() => {
    if (!corre || f >= hasta) return undefined;
    const tt = setTimeout(() => setF(f + 1), f === 0 ? 300 : suave() ? pausa : 60);
    return () => clearTimeout(tt);
  }, [corre, f, hasta, pausa]);
  return f;
}

/* ── P1 · La pista de baile (concreto, problema antes) ───────────────── */
/* Baldosas: arriba x + 5 (columnas), a la izquierda x + 3 (filas). Ids «fila-columna». */
const ids = (filas, cols) => filas.flatMap((r) => cols.map((k) => `${r}-${k}`));
const G_X2 = ids([0], [0]);
const G_3X = ids([1, 2, 3], [0]);
const G_5X = ids([0], [1, 2, 3, 4, 5]);
const G_15 = ids([1, 2, 3], [1, 2, 3, 4, 5]);
function ocultasPista(fase) {
  const vistos = [fase >= 2 && G_X2, fase >= 3 && G_3X, fase >= 4 && G_5X, fase >= 5 && G_15].filter(Boolean).flat();
  return [...G_X2, ...G_3X, ...G_5X, ...G_15].filter((id) => !vistos.includes(id));
}
function partesPista(fase) {
  if (fase === 0) return [
    { k: "x1", tex: `(${lin("x")}` }, { k: "o1", op: "+" }, { k: "c5", tex: `${cte("5")})` },
    { k: "x2", tex: `(${lin("x")}` }, { k: "o2", op: "+" }, { k: "c3", tex: `${cte("3")})` },
  ];
  const t1 = fase >= 2 ? { k: "r1", tex: cuad("x^2"), desde: "p1" } : { k: "p1", tex: "x\\cdot x", desde: "x1" };
  const t2 = fase >= 3 ? { k: "r2", tex: lin("3x"), desde: "p2", hacia: fase >= 6 ? "r8" : undefined } : { k: "p2", tex: `x\\cdot ${cte("3")}`, desde: "x1" };
  const t3 = fase >= 4 ? { k: "r3", tex: lin("5x"), desde: "p3", hacia: fase >= 6 ? "r8" : undefined } : { k: "p3", tex: `${cte("5")}\\cdot x`, desde: "c5" };
  const t4 = fase >= 5 ? { k: "r4", tex: cte("15"), desde: "p4" } : { k: "p4", tex: `${cte("5")}\\cdot ${cte("3")}`, desde: "c5" };
  if (fase >= 6) return [t1, { k: "o1", op: "+" }, { k: "r8", tex: lin("8x"), desde: "r3" }, { k: "o3", op: "+" }, t4];
  return [t1, { k: "o1", op: "+" }, t2, { k: "o2", op: "+" }, t3, { k: "o3", op: "+" }, t4];
}
/* Sin variables en el rótulo: .pc-rotulo va en mayúsculas (x → X), lección de P2. */
const ROTULO_P1 = ["La pista y sus medidas", "Cada término por cada término", "Primero por primero: un cuadrado", "Primero por el 3: tres tiras", "El 5 por el primero: cinco tiras", "El 5 por el 3: quince cuadritos", "Las tiras se juntan"];
function P1Pista({ listo }) {
  const q = Q("po3-q1");
  const [op, setOp] = useState(null);
  const [corre, setCorre] = useState(false);
  const pizarra = useRef(null);
  const fase = useFases(6, corre, 1600);
  /* Primero se lee la devolución; luego sube la pizarra y corre el llenado. */
  useEffect(() => {
    if (!op) return undefined;
    const t1 = setTimeout(() => pizarra.current?.scrollIntoView({ block: "end", behavior: suave() ? "smooth" : "auto" }), suave() ? 1500 : 30);
    const t2 = setTimeout(() => setCorre(true), suave() ? 2200 : 60);
    return () => { clearTimeout(t1); clearTimeout(t2); };
  }, [op]);
  const fin = fase >= 6;
  useEffect(() => { if (fin) { const tt = setTimeout(listo, 1800); return () => clearTimeout(tt); } return undefined; }, [fin]); // eslint-disable-line react-hooks/exhaustive-deps
  return (
    <>
      <div className="pc-fila-mascota">
        <Mascota especie="zorro" puestos={["gorra"]} tamano={80} animo="tranquila" titulo="Teo, el zorro que organiza el evento de la oficina" />
        <p className="pc-globo">Aún no lo vimos: predice.</p>
      </div>
      <Enunciado q={q} datos={false} />
      <PrediccionAVista q={q} tex={["x^2 + 15", "x^2 + 8", "x^2 + 8x + 15", "x^2 + 15x + 8"].map((s) => s.replace("x^2", cuad("x^2")))} onElegir={(o) => setOp((e) => e || o)} />
      <div className="pc-pizarra po2-pizarra" ref={pizarra} style={{ scrollMarginBottom: 96 }} aria-live="polite">
        <span className="pc-rotulo">{ROTULO_P1[fase]}</span>
        <div className="po2-reparto" role="img" aria-label={fin ? "La pista de x más 5 por x más 3 se llena con 1 cuadrado x², 8 tiras x y 15 cuadritos: área x² + 8x + 15" : "Pista rectangular de x más 5 de largo por x más 3 de ancho"}>
          <Baldosas filas={["x", "1", "1", "1"]} cols={["x", "1", "1", "1", "1", "1"]} rotuloArriba="x + 5" rotuloIzq="x + 3"
            ocultar={ocultasPista(fase)} ancho={260} titulo="" />
          <div className="po2-expr" aria-hidden="true"><Expresion partes={partesPista(fase)} lectura="" sinCorte /></div>
          {fin && <p className="po2-cuenta" style={{ animationDelay: "500ms" }}><span className="t-cuad">1 cuadrado x²</span>, <span className="t-lin">8 tiras x</span> y <span className="t-cte">15 cuadritos</span></p>}
        </div>
      </div>
      {fin && (
        <AlaVistaTras ms={900}>
          <p className="pc-porque">Cada término del largo multiplica a <strong>cada término</strong> del ancho: cuatro productos. Quedarse en x² + 15 deja fuera las 8 tiras de los bordes.</p>
        </AlaVistaTras>
      )}
    </>
  );
}

/* ── P2 · Simulador: la tabla de productos ───────────────────────────── */
const VALORES = [-4, -3, -2, -1, 1, 2, 3, 4];
const conSigno = (n) => (n < 0 ? `− ${-n}` : `+ ${n}`);
const monoX = (c) => (c === 1 ? "x" : c === -1 ? "-x" : `${c}x`);

/* La tabla: arriba los términos de (x + a), a la izquierda los de (x + b); cada casilla se toca y se llena. */
export function TablaTocar({ a, b, llenas, onTocar }) {
  const menos = (n) => `${n}`.replace("-", "−");
  const arriba = [{ tex: "x", rol: "lin", txt: "x" }, { tex: `${a}`, rol: "cte", txt: menos(a) }];
  const izq = [{ tex: "x", rol: "lin", txt: "x" }, { tex: `${b}`, rol: "cte", txt: menos(b) }];
  const prod = (r, k) => {
    if (r === 0 && k === 0) return { tex: "x^2", rol: "cuad" };
    if (r === 1 && k === 1) return { tex: `${a * b}`, rol: "cte" };
    return { tex: monoX(r === 0 ? a : b), rol: "lin" };
  };
  const h = (t) => <span dangerouslySetInnerHTML={{ __html: texAHtml(t) }} />;
  return (
    <table className="pc-tabla po3-tabla">
      <thead><tr><th aria-hidden="true">×</th>{arriba.map((c, k) => <th key={k} scope="col" className={`t-${c.rol}`}>{h(c.tex)}</th>)}</tr></thead>
      <tbody>
        {izq.map((f, r) => (
          <tr key={r}>
            <th scope="row" className={`t-${f.rol}`}>{h(f.tex)}</th>
            {arriba.map((c, k) => {
              const id = `${r}-${k}`, p = prod(r, k), llena = llenas.includes(id);
              return (
                <td key={k} className={llena ? `t-${p.rol}` : "po3-vacia"}>
                  {llena
                    ? <span className="po3-prod" data-desde={r === 0 ? "arriba" : "abajo"}>{h(p.tex)}</span>
                    : <button type="button" className="po3-casilla" aria-label={`Multiplicar ${f.txt} por ${c.txt}`} onClick={() => onTocar(id)}>?</button>}
                </td>
              );
            })}
          </tr>
        ))}
      </tbody>
    </table>
  );
}

function partesTabla(a, b, juntas) {
  const s = a + b;
  const term = (k, c, tex, rol, extra = {}) => [{ k: `o${k}`, op: c < 0 ? "-" : "+" }, { k, tex: tex(Math.abs(c)), rol, ...extra }];
  const xs = (n) => (n === 1 ? "x" : `${n}x`);
  if (!juntas) return [
    { k: "x2", tex: "x^2", rol: "cuad" },
    ...term("ax", a, xs, "lin", { hacia: "sx" }), ...term("bx", b, xs, "lin"), ...term("ab", a * b, (n) => `${n}`, "cte"),
  ];
  return [
    { k: "x2", tex: "x^2", rol: "cuad" },
    ...(s !== 0 ? term("sx", s, xs, "lin", { desde: "bx" }) : []),
    ...term("ab", a * b, (n) => `${n}`, "cte"),
  ];
}

function P2Simulador({ listo }) {
  const [ia, setIa] = useState(6); /* a = 3 */
  const [ib, setIb] = useState(2); /* b = −2 */
  const a = VALORES[ia], b = VALORES[ib];
  const [llenas, setLlenas] = useState([]);
  const [juntas, setJuntas] = useState(false);
  const [vistos, setVistos] = useState(() => new Set());
  const [pregunta, setPregunta] = useState(false);
  const preg = useRef(null);
  const juntarRef = useRef(null);
  function cambiar(fn) { fn(); setLlenas([]); setJuntas(false); }
  function tocar(id) { setLlenas((l) => (l.includes(id) ? l : [...l, id])); }
  const todas = llenas.length === 4;
  useEffect(() => { if (todas) { const t = setTimeout(() => juntarRef.current?.scrollIntoView({ block: "end", behavior: suave() ? "smooth" : "auto" }), suave() ? 450 : 20); return () => clearTimeout(t); } return undefined; }, [todas]);
  function juntar() { setJuntas(true); setVistos((s) => new Set(s).add(`${a},${b}`)); }
  const listos = vistos.size >= 2;
  useEffect(() => { if (listos && juntas && !pregunta) { const t = setTimeout(() => setPregunta(true), suave() ? 1500 : 40); return () => clearTimeout(t); } return undefined; }, [listos, juntas, pregunta]);
  useEffect(() => { if (pregunta) { const t = setTimeout(() => preg.current?.scrollIntoView({ block: "start", behavior: suave() ? "smooth" : "auto" }), 120); return () => clearTimeout(t); } return undefined; }, [pregunta]);
  return (
    <>
      <p className="pc-texto">Toca cada casilla: se llena con su fila por su columna. Con las cuatro llenas, junta los semejantes. Prueba dos pares de números.</p>
      <div className="pc-pizarra po3-pizarra" aria-live="polite">
        <span className="pc-rotulo">Tabla de productos</span>
        <p className="po3-factores"><M t={`(${lin("x")} ${cte(conSigno(a))})(${lin("x")} ${cte(conSigno(b))})`} /></p>
        <TablaTocar key={`${a},${b}`} a={a} b={b} llenas={llenas} onTocar={tocar} />
        <div className="po2-expr po3-linea">
          {todas ? <Expresion partes={partesTabla(a, b, juntas)} lectura="" sinCorte /> : <small className="po3-faltan">{4 - llenas.length} {4 - llenas.length === 1 ? "casilla por llenar" : "casillas por llenar"}</small>}
        </div>
        <button type="button" ref={juntarRef} style={{ scrollMarginBottom: 96 }} className="pc-boton po3-juntar" disabled={!todas || juntas} onClick={juntar}>Juntar semejantes</button>
        {juntas && a + b === 0 && <p className="po2-cuenta">{monoX(a).replace("-", "−")} y {monoX(b).replace("-", "−")} se cancelan: no queda término en x.</p>}
      </div>
      <p className="po3-nota">Con números negativos no hay área que dibujar: por eso es una tabla, no baldosas.</p>
      <div className="po2-controles">
        <Stepper nombre="número del primer factor" etiqueta={<>Primero <M t={`x ${conSigno(a)}`} /></>} valor={ia} min={0} max={7} formato={(i) => `${VALORES[i]}`.replace("-", "−")} onCambio={(v) => cambiar(() => setIa(v))} />
        <Stepper nombre="número del segundo factor" etiqueta={<>Segundo <M t={`x ${conSigno(b)}`} /></>} valor={ib} min={0} max={7} formato={(i) => `${VALORES[i]}`.replace("-", "−")} onCambio={(v) => cambiar(() => setIb(v))} />
        <small className="po2-vistos">{Math.min(vistos.size, 2)} de 2 pares terminados</small>
      </div>
      {pregunta && (
        <div ref={preg} style={{ scrollMarginTop: 12, scrollMarginBottom: 96 }}>
          <Autoexplicacion q={Q("po3-q2")} datos={false} onBien={listo} />
        </div>
      )}
    </>
  );
}

/* ── P3 · Ejemplo completo: (2x + 1)(x² − 3x + 4) ──────────────────── */
const TRI3 = `(${cuad("x^2")} - ${lin("3x")} + ${cte("4")})`;
const PASOS_P3 = [
  { lectura: "2 x más 1, por x al cuadrado menos 3 x más 4",
    partes: [{ k: "a", tex: `(${lin("2x")}` }, { k: "o", op: "+" }, { k: "b", tex: `${cte("1")})` }, { k: "q", tex: TRI3 }],
    porque: "Un binomio por un trinomio. Sin áreas: la regla es la misma, cada término con su signo." },
  { lectura: "2 x por el trinomio, más 1 por el trinomio",
    partes: [{ k: "a", tex: lin("2x") }, { k: "q", tex: TRI3 }, { k: "br", br: true }, { k: "o", op: "+" }, { k: "b", tex: cte("1") }, { k: "q2", tex: TRI3, desde: "q" }],
    porque: "Cada término del primero multiplica a todo el segundo: dos repartos, como en P2." },
  { lectura: "2 x al cubo menos 6 x al cuadrado más 8 x, más x al cuadrado menos 3 x más 4",
    partes: [
      { k: "r1", tex: "2x^3", desde: "a" }, { k: "o1", op: "-" }, { k: "r2", tex: cuad("6x^2"), desde: "a" }, { k: "o2", op: "+" }, { k: "r3", tex: lin("8x"), desde: "a" },
      { k: "br", br: true }, { k: "o", op: "+" },
      { k: "r4", tex: cuad("x^2"), desde: "b" }, { k: "o4", op: "-" }, { k: "r5", tex: lin("3x"), desde: "b" }, { k: "o5", op: "+" }, { k: "r6", tex: cte("4"), desde: "b" },
    ],
    pregunta: Q("po3-q3"),
    porque: "Dos por tres: seis productos de monomios, cada uno con su signo." },
  { lectura: "2 x al cubo menos 5 x al cuadrado más 5 x más 4",
    partes: [
      { k: "r1", tex: "2x^3" }, { k: "o1", op: "-" }, { k: "s2", tex: cuad("5x^2"), desde: "r2" }, { k: "o2", op: "+" }, { k: "s3", tex: lin("5x"), desde: "r3" },
      { k: "o5", op: "+" }, { k: "r6", tex: cte("4") },
    ],
    porque: "Se juntan los semejantes: −6x² + x² = −5x² y 8x − 3x = 5x. Seis productos, cuatro términos." },
];
function P3Ejemplo({ listo }) {
  const [fin, setFin] = useState(false);
  return (
    <div className="nr-n9-pasos po1-pasos">
      <p className="pc-contexto">Ejemplo resuelto: un binomio por un trinomio.</p>
      <PasoAPaso pasos={PASOS_P3} onFin={() => { setFin(true); listo(); }} />
      {fin && (
        <AlaVista>
          <p className="pc-porque">Siempre igual: <strong>cada término por cada término</strong>, y al final se juntan los semejantes. Ningún producto se queda por fuera.</p>
        </AlaVista>
      )}
    </div>
  );
}

/* ── P4 · Falta el último paso: (x − 3)(x² + 2x − 5) ─────────────────── */
const TECLAS_POLI = [
  { v: "x", l: "x" }, { v: "^", l: "^" }, { v: "+", l: "+" }, { v: "−", l: "−" }, { v: "⌫", l: "⌫", a: "Borrar" },
];
/* Equivalente pero sin juntar: dos términos del mismo grado, o paréntesis o productos aún escritos. */
const SIN_JUNTAR = "x\\^3.*x\\^3|x\\^2.*x\\^2|x(?!\\^).*x(?!\\^)|\\(|\\*";
const MSJ_SIN_JUNTAR = "Es el mismo polinomio, pero aún quedan semejantes por juntar o algo por operar. Deja un solo término de cada grado.";
const P4_RES = {
  respuesta: "x^3-x^2-11x+15", pideFactorizada: false, sinOperar: SIN_JUNTAR, mensajeSinOperar: MSJ_SIN_JUNTAR,
  alAcertar: "Eso: 2x² − 3x² = −x² y −5x − 6x = −11x.",
  errores: [
    { expresion: "x^3+15", codigo: "E-P3", mensaje: "Solo multiplicaste primero por primero y último por último. Los seis productos cuentan." },
    { expresion: "x^3-x^2-11x-15", codigo: "E-P3s", mensaje: "Revisa el último: −3 · (−5) es menos por menos, +15." },
    { expresion: "x^3-x^2+x+15", codigo: "E-P3j", mensaje: "Revisa los términos en x: −5x − 6x = −11x." },
    { expresion: "x^3+5x^2+x+15", codigo: "E-P3m", mensaje: "El −3 trae su signo a cada producto: −3 · x² = −3x² y −3 · 2x = −6x." },
  ],
};
const TRI4 = `(${cuad("x^2")} + ${lin("2x")} - ${cte("5")})`;
const PASOS_P4 = [
  { lectura: "x menos 3, por x al cuadrado más 2 x menos 5",
    partes: [{ k: "a", tex: `(${lin("x")}` }, { k: "o", op: "-" }, { k: "b", tex: `${cte("3")})` }, { k: "q", tex: TRI4 }],
    porque: "Binomio por trinomio otra vez. El último paso te toca." },
  { lectura: "x por el trinomio, menos 3 por el trinomio",
    partes: [{ k: "a", tex: lin("x") }, { k: "q", tex: TRI4 }, { k: "br", br: true }, { k: "o", op: "-" }, { k: "b", tex: cte("3") }, { k: "q2", tex: TRI4, desde: "q" }],
    porque: "Cada término del primero, con su signo, multiplica a todo el segundo." },
  { lectura: "x al cubo más 2 x al cuadrado menos 5 x, menos 3 x al cuadrado menos 6 x más 15",
    partes: [
      { k: "r1", tex: "x^3", desde: "a" }, { k: "o1", op: "+" }, { k: "r2", tex: cuad("2x^2"), desde: "a" }, { k: "o2", op: "-" }, { k: "r3", tex: lin("5x"), desde: "a" },
      { k: "br", br: true }, { k: "o", op: "-" },
      { k: "r4", tex: cuad("3x^2"), desde: "b" }, { k: "o4", op: "-" }, { k: "r5", tex: lin("6x"), desde: "b" }, { k: "o5", op: "+" }, { k: "r6", tex: cte("15"), desde: "b" },
    ],
    porque: "Seis productos. Ahora faltan los semejantes." },
  { lectura: "x al cubo menos x al cuadrado menos 11 x más 15",
    partes: [
      { k: "r1", tex: "x^3" }, { k: "o1", op: "-" }, { k: "s2", tex: cuad("x^2"), desde: "r2" }, { k: "o2", op: "-" }, { k: "s3", tex: lin("11x"), desde: "r3" },
      { k: "o5", op: "+" }, { k: "r6", tex: cte("15") },
    ],
    hueco: { q: Q("po3-q4"), teclas: TECLAS_POLI, placeholder: "Escribe aquí", ejercicio: P4_RES },
    porque: "Un solo término de cada grado." },
];
function P4UnPaso({ listo }) {
  return (
    <div className="nr-n9-pasos po1-pasos">
      <p className="pc-contexto">Ejemplo resuelto con un paso que te toca a ti.</p>
      <PasoAPaso pasos={PASOS_P4} onFin={listo} />
    </div>
  );
}

/* ── P5 · Tú solo: (3x − 2)(2x + 5) + la ficha ───────────────────────── */
const P5_RES = {
  respuesta: "6x^2+11x-10", pideFactorizada: false, sinOperar: SIN_JUNTAR, mensajeSinOperar: MSJ_SIN_JUNTAR,
  alAcertar: "Eso: los productos cruzados 15x y −4x se juntan en 11x.",
  errores: [
    { expresion: "6x^2-10", codigo: "E-P3", mensaje: "Faltan los productos cruzados: 3x · 5 = 15x y −2 · 2x = −4x." },
    { expresion: "6x^2+19x-10", codigo: "E-P3s", mensaje: "Revisa −2 · 2x: el −2 trae su signo, −4x. Entonces 15x − 4x = 11x." },
    { expresion: "6x^2+11x+10", codigo: "E-P3c", mensaje: "Revisa el último: −2 · 5 es menos por más, −10." },
    { expresion: "5x^2+11x-10", codigo: "E-P1", mensaje: "3x · 2x: los coeficientes se multiplican, 3 · 2 = 6. Da 6x²." },
  ],
};
function P5Solo({ listo }) {
  const [bien, setBien] = useState(false);
  return (
    <>
      <div className="pc-pizarra ea6-pizarra">
        <span className="pc-rotulo">Tú solo · polinomio por polinomio</span>
        <p className="ea-linea ea-grande"><M t={`(${lin("3x")} - ${cte("2")})(${lin("2x")} + ${cte("5")})`} /></p>
      </div>
      <EntradaMate q={Q("po3-q5")} datos={false} etiqueta="Sin paréntesis" placeholder="Escribe aquí" teclas={TECLAS_POLI} ejercicio={P5_RES} onBien={() => { setBien(true); listo(); }} />
      {bien && (
        <AlaVista>
          <Ficha titulo="Polinomio por polinomio" boton="Ver la ficha: polinomio por polinomio"
            definicion={<>Para multiplicar dos polinomios, <strong>cada término del primero multiplica a cada término del segundo</strong> (la propiedad distributiva, varias veces), y luego se <strong>juntan los términos semejantes</strong>. Un binomio por un binomio da 2 · 2 = 4 productos; por un trinomio, 2 · 3 = 6.</>}
            ejemplos={[
              { tex: "\\begin{aligned}&(x + 4)(x + 2) \\\\ &= x^2 + 6x + 8\\end{aligned}", nota: "2x + 4x = 6x y 4 · 2 = 8." },
              { tex: "(x - 1)(x + 1) = x^2 - 1", nota: "−x + x = 0: el término en x se cancela." },
              { tex: "\\begin{aligned}&(x + 2)(x^2 - x + 1) \\\\ &= x^3 + x^2 - x + 2\\end{aligned}", nota: "Seis productos, cuatro términos." },
            ]}
            contraejemplos={[
              { tex: "(x + 4)(x + 2)", nota: "No da x² + 8: faltan 2x y 4x." },
              { tex: "(x - 3)(x + 5)", nota: "No da x² + 2x + 15: −3 · 5 = −15." },
              { tex: "(2x + 1)(x + 3)", nota: "No da 3x² + 7x + 3: 2x · x = 2x²." },
            ]} />
        </AlaVista>
      )}
    </>
  );
}

export const P3 = {
  id: "pc-po-a03-polinomio-por-polinomio",
  etiqueta: "precalculo/producto-polinomios",
  titulo: "Polinomio por polinomio",
  pantallas: [
    { C: P1Pista, titulo: "¿Cuánta área tiene la pista?" },
    { C: P2Simulador, titulo: "La tabla de productos" },
    { C: P3Ejemplo, titulo: "Un binomio por un trinomio" },
    { C: P4UnPaso, titulo: "El último paso te toca" },
    { C: P5Solo, titulo: "Ahora multiplicas tú" },
  ],
};

export default function P3PolinomioPolinomio(props) {
  return <Aprender rotulo="Operaciones con polinomios · P3" titulo={P3.titulo} etiqueta={P3.etiqueta} pantallas={P3.pantallas} {...props} />;
}
