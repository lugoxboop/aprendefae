import { useEffect, useRef, useState } from "react";
import Aprender from "../comun/Aprender.jsx";
import Expresion from "../comun/Expresion.jsx";
import Mascota from "../../components/Mascota.jsx";
import { coeficientes, equivalentes, leer } from "../comun/algebra.js";
import { texAHtml } from "../comun/Formula.jsx";
import { Autoexplicacion, Banda, Enunciado, Ficha, M, Q, pegar } from "../comun/piezas.jsx";
import { AlaVista, Prediccion } from "../numeros-reales/N4Jerarquia.jsx";
import { AlaVistaTras } from "../polinomios/P2MonomioPolinomio.jsx";
import "../numeros-reales/numeros-reales.css";
import "../expresiones-algebraicas/expresiones-algebraicas.css";
import "../polinomios/polinomios.css";
import "./expresiones-racionales.css";

/*
 * R3 · Multiplicar fracciones algebraicas   concepto: precalculo/producto-racional   id: pc-fr-a03-multiplicar
 * Plan: temas/precalculo/expresiones-racionales/plan.md (R3). Subtema: multiplicacion-division (sesión 23).
 * Bases: R2 (= F11 del piloto: simplificar cancelando FACTORES), T1 N10 (producto de fracciones) y
 *   factorización (T4: factor común, diferencia de cuadrados, trinomio).
 * Idea: se multiplica como con números (numerador por numerador, denominador por denominador), pero
 *   ANTES de desarrollar se factoriza todo y se cancelan los factores que están arriba y abajo; solo
 *   entonces se multiplica lo que queda.
 * Lo que confunde (plan): multiplicar primero y quedar con un polinomio enorme que ya no se ve cómo
 *   simplificar (y la tentación de cancelar términos, E-R2).
 * Formato (plan): EJEMPLO RESUELTO QUE SE RETIRA en PANTALLA PARTIDA (⁴⁄₉ · ³⁄₈ junto a la algebraica):
 *   P1 problema antes: Teo multiplicó primero y le quedaron dos polinomios de grado 3. Predice qué puede
 *      cancelar (E-R2: el x³); revela que nada a la vista y que con números pasa igual (12/72).
 *   P2 ejemplo completo en pantalla partida: arriba los números en primos, abajo los polinomios en
 *      factores; los mismos cuatro pasos (una sola raya → factorizar → cancelar → lo que queda), el
 *      factor que se cancela en rosa en los dos lados. Autoexplicación en «cancelar» (fr3-q2).
 *   P3 ejemplo al que le falta el final: llega factorizado; el estudiante cancela y escribe la fracción
 *      que queda (fr3-q3); al acertar, los factores se tachan y se van.
 *   P4 tú solo: todo el procedimiento (fr3-q4) + ficha (Stewart §1.4).
 * Componentes nuevos (exportados para R4–R9): `FraccionPasos` (numerador y denominador como dos
 *   Expresion apiladas: cada factor VIAJA, regla 7), `EntradaFraccion` (dos campos apilados,
 *   numerador cian / denominador ámbar, teclas en el campo activo) y `revisarFraccion` (equivalencia,
 *   forma simplificada por grado y errores típicos).
 * Colores (plan §6): numerador cian, denominador ámbar, factor que se cancela rosa (el mismo rosa de
 *   los primos de T1 N6 y de factorización). Coral solo para el error del estudiante.
 * Mascota: Teo, el zorro que organiza la cumbre (P1). P2–P4 sin mascota (álgebra pura).
 * Números distintos de los Hacer de Gen (h03: (x+2)/(x−1)·(x−1)/(x+5), (x²−4)/(3x)·6x/(x+2),
 *   (x²+3x)/(x−2)·(x²−4)/(x²+5x+6), (x²−1)/(x²+2x)·x/(x−1)).
 * Respaldo: problema antes de la explicación (Kapur, 2008); comparación con un caso conocido en
 *   pantalla partida (Richland, Zur y Holyoak, 2007; Rittle-Johnson y Star, 2007); ejemplos que se
 *   retiran (Renkl y Atkinson, 2003); autoexplicación con menú (Aleven y Koedinger, 2002);
 *   señalización con color (Mayer, 2009).
 * Fidelidad: Stewart, Redlin y Watson, Precálculo 6.ª ed., §1.4 («Multiplicación y división de
 *   expresiones racionales»); sílabo FIGO201I, sesión 23. Cifras de la cumbre inventadas.
 */

const suave = () => window.matchMedia?.("(prefers-reduced-motion: no-preference)").matches;
const num = (s) => `\\htmlClass{t-lin}{${s}}`;
const den = (s) => `\\htmlClass{t-cte}{${s}}`;
const fac = (s) => `\\htmlClass{t-fac}{${s}}`;
const fr = (a, b) => `\\dfrac{${num(a)}}{${den(b)}}`;
const tac = (s) => `\\htmlClass{t-fac}{\\cancel{${s}}}`;

/* Predicción en texto, con la devolución traída a la vista (como en R1). */
export function PrediccionVista({ q, onElegir }) {
  const caja = useRef(null);
  const [n, setN] = useState(0);
  useEffect(() => {
    if (!n) return undefined;
    const t = setTimeout(() => caja.current?.scrollIntoView({ block: "end", behavior: suave() ? "smooth" : "auto" }), 80);
    return () => clearTimeout(t);
  }, [n]);
  return <div ref={caja} style={{ scrollMarginBottom: 96 }}><Prediccion q={q} onElegir={(o) => { setN((v) => v + 1); onElegir?.(o); }} /></div>;
}
function FinTras({ ms, listo }) {
  useEffect(() => { const tt = setTimeout(listo, ms); return () => clearTimeout(tt); }, []); // eslint-disable-line react-hooks/exhaustive-deps
  return null;
}

/*
 * FraccionPasos: una fracción cuyo numerador y denominador son dos Expresion apiladas, para que cada
 * factor viaje a su sitio nuevo al cambiar de paso (regla 7). `tachar` en una parte la cruza en rosa
 * (no coral: cancelar no es un error). `resto` va a la derecha de la raya (= …, restricciones).
 */
export function FraccionPasos({ numP, denP, resto, lecturaNum, lecturaDen }) {
  return (
    <div className="fr-fp">
      <div className="fr-fp-frac" role="group" aria-label={`fracción: ${lecturaNum}, sobre ${lecturaDen}`}>
        <Expresion partes={numP} lectura={lecturaNum} sinCorte marcar={false} />
        <div className="fr-fp-raya" />
        <Expresion partes={denP} lectura={lecturaDen} sinCorte marcar={false} />
      </div>
      {resto && <span className="fr-fp-resto" dangerouslySetInnerHTML={{ __html: texAHtml(resto) }} />}
    </div>
  );
}
/* Una parte: k = clave estable; papel n (numerador, cian), d (denominador, ámbar), f (factor común, rosa). */
const pt = (k, tex, papel, extra = {}) => ({ k, tex, rol: { n: "lin", d: "cte", f: "fac" }[papel], ...extra });
/* Un factor tachado que se va viaja hasta lo que queda en su piso (Expresion: `hacia`), sin saltar. */
const sale = (k, tex, hacia) => pt(k, tex, "f", { tachar: true, hacia });
const por = (k) => ({ k, op: "·" });

/* ── P1 · Teo multiplicó primero (problema antes) ─────────────────────── */
function P1Primero({ listo }) {
  const q = Q("fr3-q1");
  const [op, setOp] = useState(null);
  return (
    <>
      <div className="pc-fila-mascota">
        <Mascota especie="zorro" puestos={["gorra"]} tamano={80} animo="tranquila" titulo="Teo, el zorro que organiza la cumbre de la oficina" />
        <p className="pc-globo">Multipliqué todo de una. ¿Y ahora qué simplifico?</p>
      </div>
      <div className="pc-pizarra fr3-teo">
        <span className="pc-rotulo">El ejercicio</span>
        <p className="fr3-linea"><M t={`${fr("x^2 - 9", "x^2 + 2x")} \\cdot ${fr("x + 2", "x - 3")}`} /></p>
        <span className="pc-rotulo">Lo que obtuvo Teo</span>
        <p className="fr3-linea fr3-larga"><M t={fr("x^3 + 2x^2 - 9x - 18", "x^3 - x^2 - 6x")} /></p>
      </div>
      <Enunciado q={q} datos={false} />
      <PrediccionVista q={q} onElegir={(o) => setOp((e) => e || o)} />
      {op && (
        <AlaVistaTras ms={1500}>
          <div className="pc-pizarra fr3-numeros">
            <span className="pc-rotulo">Con números pasa igual</span>
            <p className="fr3-linea"><M t={`\\dfrac{4}{9} \\cdot \\dfrac{3}{8} = \\dfrac{12}{72}`} /></p>
          </div>
          <p className="pc-porque">En 12/72 no se ve a simple vista que es 1/6, y en lo de Teo tampoco: los términos sumados no se cancelan. Los factores comunes <strong>existen, pero quedaron escondidos</strong> al multiplicar.</p>
          <FinTras ms={1600} listo={listo} />
        </AlaVistaTras>
      )}
    </>
  );
}

/* ── P2 · Ejemplo completo en pantalla partida ──────────────────────────── */
const NUM_P2 = [
  `\\dfrac{4 \\cdot 3}{9 \\cdot 8}`,
  `\\dfrac{2 \\cdot 2 \\cdot 3}{3 \\cdot 3 \\cdot 2 \\cdot 2 \\cdot 2}`,
  `\\dfrac{${fac("2")} \\cdot ${fac("2")} \\cdot ${fac("3")}}{3 \\cdot ${fac("3")} \\cdot ${fac("2")} \\cdot ${fac("2")} \\cdot 2}`,
  `\\dfrac{${tac("2")} \\cdot ${tac("2")} \\cdot ${tac("3")}}{3 \\cdot ${tac("3")} \\cdot ${tac("2")} \\cdot ${tac("2")} \\cdot 2}`,
  `\\dfrac{1}{3 \\cdot 2} = \\dfrac{1}{6}`,
];
const PASOS_P2 = [
  { titulo: "Una sola raya",
    numP: [pt("A", "(x^2 - 9)", "n"), por("o1"), pt("B", "(x + 2)", "n")],
    denP: [pt("C", "(x^2 + 2x)", "d"), por("o2"), pt("D", "(x - 3)", "d")],
    ln: "x al cuadrado menos 9, por x más 2", ld: "x al cuadrado más 2 x, por x menos 3",
    porque: "Numerador por numerador y denominador por denominador, como con números. Todavía no se desarrolla nada." },
  { titulo: "Factorizar todo",
    numP: [pt("a1", "(x - 3)", "n", { desde: "A" }), pt("a2", "(x + 3)", "n", { desde: "A" }), pt("B", "(x + 2)", "n")],
    denP: [pt("c1", "x", "d", { desde: "C" }), pt("c2", "(x + 2)", "d", { desde: "C" }), pt("D", "(x - 3)", "d")],
    ln: "x menos 3, por x más 3, por x más 2", ld: "x, por x más 2, por x menos 3",
    porque: "x² − 9 es diferencia de cuadrados; x² + 2x tiene factor común x. Es lo que hacen los primos con los números." },
  { titulo: "Buscar los factores comunes",
    numP: [pt("a1", "(x - 3)", "f"), pt("a2", "(x + 3)", "n"), pt("B", "(x + 2)", "f")],
    denP: [pt("c1", "x", "d"), pt("c2", "(x + 2)", "f"), pt("D", "(x - 3)", "f")],
    ln: "x menos 3, por x más 3, por x más 2; en rosa x menos 3 y x más 2", ld: "x, por x más 2, por x menos 3; en rosa x más 2 y x menos 3",
    porque: "En rosa, los que van a cancelarse. Antes, piensa por qué se puede.",
    pregunta: "fr3-q2" },
  { titulo: "Cancelar los factores comunes",
    numP: [sale("a1", "(x - 3)", "a2"), pt("a2", "(x + 3)", "n"), sale("B", "(x + 2)", "a2")],
    denP: [pt("c1", "x", "d"), sale("c2", "(x + 2)", "c1"), sale("D", "(x - 3)", "c1")],
    ln: "x menos 3 tachado, por x más 3, por x más 2 tachado", ld: "x, por x más 2 tachado, por x menos 3 tachado",
    porque: "Cada factor que está arriba y abajo da 1: (x − 3)/(x − 3) = 1 y (x + 2)/(x + 2) = 1." },
  { titulo: "Multiplicar lo que queda",
    numP: [pt("a2", "x + 3", "n")],
    denP: [pt("c1", "x", "d")],
    resto: "\\quad x \\neq 0,\\ -2,\\ 3",
    ln: "x más 3", ld: "x",
    porque: "Queda (x + 3)/x. Los valores prohibidos son los del ejercicio original: x ≠ 0, −2 y 3." },
];

/* Un paso a la vez; con `pregunta`, el botón espera la autoexplicación. `numeros` = la pantalla partida. */
function Pasos({ pasos, numeros, onFin, hasta = pasos.length }) {
  const [i, setI] = useState(0);
  const [ok, setOk] = useState(false);
  const boton = useRef(null);
  const p = pasos[i];
  const espera = Boolean(p.pregunta) && !ok;
  const ultimo = i === hasta - 1;
  useEffect(() => {
    if (espera) return undefined;
    const t = setTimeout(() => boton.current?.scrollIntoView({ block: "nearest", behavior: suave() ? "smooth" : "auto" }), i === 0 ? 400 : 900);
    return () => clearTimeout(t);
  }, [i, espera]);
  const avanzar = () => {
    if (ultimo) { onFin?.(); return; }
    setOk(false);
    setI(i + 1);
  };
  return (
    <div className="fr3-pasos">
      <div className="pc-pizarra fr3-partida">
        {numeros && (
          <div className="fr3-lado fr3-lado-num">
            <span className="pc-rotulo">Con números</span>
            <p className="fr3-linea fr3-chica" aria-live="polite"><M t={numeros[i]} /></p>
          </div>
        )}
        <div className="fr3-lado">
          <span className="pc-rotulo"><span className="fr3-paso-n">{i + 1}</span> {p.titulo}</span>
          <FraccionPasos numP={p.numP} denP={p.denP} resto={p.resto} lecturaNum={p.ln} lecturaDen={p.ld} />
        </div>
      </div>
      <p className="pc-porque" key={`p${i}`}>{pegar(p.porque)}</p>
      {p.pregunta && (
        <div style={{ scrollMarginBottom: 96 }}>
          <Autoexplicacion key={`q${i}`} q={Q(p.pregunta)} datos={false} onBien={() => setTimeout(() => setOk(true), 1200)} />
        </div>
      )}
      <button ref={boton} type="button" className="pc-boton pc-a-la-vista" style={{ flex: "0 0 auto" }} hidden={espera || (ultimo && !onFin)} onClick={avanzar}>
        {ultimo ? "Listo" : "Siguiente paso"}
      </button>
    </div>
  );
}

function P2Ejemplo({ listo }) {
  const [fin, setFin] = useState(false);
  return (
    <>
      <div className="pc-pizarra fr3-ejercicio">
        <span className="pc-rotulo">Ejemplo resuelto · los dos lados a la vez</span>
        <p className="fr3-linea fr3-chica"><M t={`\\dfrac{4}{9} \\cdot \\dfrac{3}{8}`} /></p>
        <p className="fr3-linea"><M t={`${fr("x^2 - 9", "x^2 + 2x")} \\cdot ${fr("x + 2", "x - 3")}`} /></p>
        <p className="fr-leyenda-in fr3-ley"><span className="t-lin">numerador</span> · <span className="t-cte">denominador</span> · <span className="t-fac nr-sin-corte">factor común</span></p>
      </div>
      <Pasos pasos={PASOS_P2} numeros={NUM_P2} onFin={() => { setFin(true); listo(); }} />
      {fin && (
        <AlaVista>
          <p className="pc-porque">Es el mismo ejercicio que tenía Teo: su fracción enorme también vale <M t={fr("x + 3", "x")} />. Factorizar <strong>antes</strong> de multiplicar deja los factores comunes a la vista.</p>
        </AlaVista>
      )}
    </>
  );
}

/* ── Entrada de una fracción: dos campos apilados ───────────────────────── */
const grado = (s) => {
  try {
    const c = coeficientes(leer(s));
    if (!c) return null;
    let g = c.length - 1;
    while (g > 0 && c[g] === 0) g--;
    return g;
  } catch { return null; }
};
const LEE = (s) => (String(s ?? "").trim() ? s : "1");
/*
 * revisarFraccion({ num, den }, { bien: { num, den }, tipicos: [{ num, den, texto }], mensajes })
 *   "bien"  equivalente y simplificada (mismo grado arriba y abajo que la respuesta)
 *   "casi"  equivalente, pero aún queda un factor común (grado mayor)
 *   "error" un error típico (su texto) o no equivalente; "ilegible" si no se puede leer
 */
export function revisarFraccion(resp, { bien, tipicos = [], mensajes = {} }) {
  const n = LEE(resp.num), d = LEE(resp.den);
  try { leer(n); leer(d); } catch { return { tipo: "error", texto: mensajes.ilegible || "No alcanzo a leerla. Revisa que cada paréntesis abra y cierre." }; }
  const escrita = `(${n})/(${d})`;
  if (equivalentes(escrita, `(${bien.num})/(${LEE(bien.den)})`)) {
    const gd = grado(d), gn = grado(n);
    if (gd === grado(LEE(bien.den)) && gn === grado(bien.num)) return { tipo: "bien", texto: mensajes.bien };
    return { tipo: "casi", texto: mensajes.casi || "Da lo mismo, pero todavía queda un factor arriba y abajo: cancélalo." };
  }
  const t = tipicos.find((e) => equivalentes(escrita, `(${e.num})/(${LEE(e.den)})`));
  if (t) return { tipo: "error", texto: t.texto };
  return { tipo: "error", texto: mensajes.otro || "No da lo mismo. Factoriza todo, cancela solo factores que estén arriba y abajo, y multiplica lo que queda." };
}
const TECLAS_F = [
  { v: "x", l: "x" }, { v: "^2", l: "x²", a: "Al cuadrado", t: "²" }, { v: "(", l: "(" }, { v: ")", l: ")" },
  { v: "+", l: "+" }, { v: "−", l: "−", a: "Menos" }, { v: "⌫", l: "⌫", a: "Borrar" },
];
const aTexCampo = (s) => {
  /* Lo escrito por el estudiante no lleva comandos de TeX: se quitan \ { } antes de pintarlo. */
  const t = String(s).replace(/[\\{}]/g, "").replace(/[−–]/g, "-").replace(/²/g, "^2").replace(/\^(\d+)/g, "^{$1}").replace(/[·*]/g, "\\cdot ");
  return t.trim() ? t : "\\square";
};
export function EntradaFraccion({ q, revisar, onBien, idBase = "fr-ent" }) {
  const [v, setV] = useState({ num: "", den: "" });
  const [activo, setActivo] = useState("num");
  const [res, setRes] = useState(null);
  const refs = { num: useRef(null), den: useRef(null) };
  const banda = useRef(null);
  const fin = res?.tipo === "bien";
  const cambiar = (campo, texto) => { setV((s) => ({ ...s, [campo]: texto })); setRes(null); };
  const poner = (t) => {
    if (t.v === "⌫") cambiar(activo, v[activo].slice(0, -1));
    else cambiar(activo, v[activo] + (t.t || t.v));
    refs[activo].current?.focus({ preventScroll: true });
  };
  const comprobar = () => {
    const r = revisar(v);
    setRes(r);
    if (r.tipo === "bien") onBien?.();
  };
  useEffect(() => {
    if (!res) return undefined;
    const t = setTimeout(() => banda.current?.scrollIntoView({ block: "nearest", behavior: suave() ? "smooth" : "auto" }), 60);
    return () => clearTimeout(t);
  }, [res]);
  const campo = (c, etiqueta, clase) => (
    <div className={`fr-ef-piso ${clase}`}>
      <label htmlFor={`${idBase}-${c}`}>{etiqueta}</label>
      <input id={`${idBase}-${c}`} ref={refs[c]} className="pc-campo" value={v[c]} readOnly={fin} data-activo={activo === c ? "1" : undefined}
        placeholder={c === "num" ? "Arriba" : "Abajo"} autoComplete="off" autoCorrect="off" autoCapitalize="off" spellCheck={false}
        onFocus={() => setActivo(c)} onChange={(ev) => cambiar(c, ev.target.value)}
        onKeyDown={(ev) => { if (ev.key === "Enter" && v.num) comprobar(); }} />
    </div>
  );
  return (
    <div className="pc-entrada fr-ef">
      {q && <Enunciado q={q} datos={false} />}
      <div className="fr-ef-frac">
        {campo("num", "Numerador", "fr-ef-num")}
        <div className="fr-ef-raya" aria-hidden="true" />
        {campo("den", "Denominador", "fr-ef-den")}
      </div>
      <div className="pc-teclas" role="group" aria-label={`Símbolos: escriben en el ${activo === "num" ? "numerador" : "denominador"}`}>
        {TECLAS_F.map((t) => <button key={t.l} type="button" className="pc-tecla" aria-label={t.a || t.l} onClick={() => poner(t)} disabled={fin}>{t.l}</button>)}
      </div>
      <div className="fr-ef-pie">
        <div className="pc-vista fr-ef-vista" aria-hidden="true">
          {v.num || v.den
            ? <span dangerouslySetInnerHTML={{ __html: texAHtml(`\\dfrac{${num(aTexCampo(v.num))}}{${den(aTexCampo(v.den))}}`) }} />
            : <span className="pc-vista-vacia">Aquí ves tu fracción</span>}
        </div>
        <button type="button" className="pc-boton pc-boton-chico" onClick={comprobar} disabled={!v.num || fin}>Comprobar</button>
      </div>
      {res && <div ref={banda} style={{ scrollMarginBottom: 96 }}><Banda tipo={res.tipo}>{pegar(res.texto)}</Banda></div>}
    </div>
  );
}

/* ── P3 · Ejemplo al que le falta el final ─────────────────────────────── */
const PASOS_P3 = [
  { titulo: "Una sola raya",
    numP: [pt("A", "(x^2 + x - 6)", "n"), por("o1"), pt("B", "(x + 1)", "n")],
    denP: [pt("C", "(x^2 - 1)", "d"), por("o2"), pt("D", "(x + 3)", "d")],
    ln: "x al cuadrado más x menos 6, por x más 1", ld: "x al cuadrado menos 1, por x más 3",
    porque: "Numerador por numerador y denominador por denominador, sin desarrollar." },
  { titulo: "Factorizar todo",
    numP: [pt("a1", "(x + 3)", "n", { desde: "A" }), pt("a2", "(x - 2)", "n", { desde: "A" }), pt("B", "(x + 1)", "n")],
    denP: [pt("c1", "(x - 1)", "d", { desde: "C" }), pt("c2", "(x + 1)", "d", { desde: "C" }), pt("D", "(x + 3)", "d")],
    ln: "x más 3, por x menos 2, por x más 1", ld: "x menos 1, por x más 1, por x más 3",
    porque: "x² + x − 6: dos números que multiplican −6 y suman 1, 3 y −2. x² − 1 es diferencia de cuadrados." },
];
const FIN_P3 = [
  { numP: [sale("a1", "(x + 3)", "a2"), pt("a2", "(x - 2)", "n"), sale("B", "(x + 1)", "a2")],
    denP: [pt("c1", "(x - 1)", "d"), sale("c2", "(x + 1)", "c1"), sale("D", "(x + 3)", "c1")] },
  { numP: [pt("a2", "x - 2", "n")], denP: [pt("c1", "x - 1", "d")], resto: "\\quad x \\neq 1,\\ -1,\\ -3" },
];
const REV_P3 = {
  bien: { num: "x-2", den: "x-1" },
  tipicos: [
    { num: "x+2", den: "x-1", texto: "Revisa el signo: x² + x − 6 = (x + 3)(x − 2). Arriba queda (x − 2)." },
    { num: "x-2", den: "x+1", texto: "(x + 1) está arriba y abajo: se cancela. Abajo queda el otro factor de x² − 1, (x − 1)." },
    { num: "x-1", den: "x-2", texto: "Quedó volteada: (x − 2) sale del numerador y va arriba; (x − 1) va abajo." },
  ],
  mensajes: { bien: "Eso: se cancelan (x + 3) y (x + 1); queda (x − 2)/(x − 1)." },
};
function P3Falta({ listo }) {
  const [factorizado, setFactorizado] = useState(false);
  const [bien, setBien] = useState(false);
  const [fase, setFase] = useState(-1);
  const final = useRef(null);
  useEffect(() => {
    if (!bien) return undefined;
    const t0 = setTimeout(() => final.current?.scrollIntoView({ block: "start", behavior: suave() ? "smooth" : "auto" }), suave() ? 1400 : 30);
    const t1 = setTimeout(() => setFase(0), suave() ? 2200 : 60);
    const t2 = setTimeout(() => setFase(1), suave() ? 3600 : 90);
    return () => { clearTimeout(t0); clearTimeout(t1); clearTimeout(t2); };
  }, [bien]);
  const f = fase >= 0 ? FIN_P3[fase] : PASOS_P3[1];
  return (
    <>
      <div className="pc-pizarra fr3-ejercicio">
        <span className="pc-rotulo">Ejemplo · te falta el final</span>
        <p className="fr3-linea"><M t={`${fr("x^2 + x - 6", "x^2 - 1")} \\cdot ${fr("x + 1", "x + 3")}`} /></p>
      </div>
      {!factorizado && <Pasos pasos={PASOS_P3} onFin={() => setFactorizado(true)} />}
      {factorizado && (
        <>
          <div className="pc-pizarra fr3-lado" ref={final} style={{ scrollMarginTop: 12 }}>
            <span className="pc-rotulo">{fase < 0 ? "Ya factorizado" : fase === 0 ? "Se cancelan" : "Lo que queda"}</span>
            <FraccionPasos numP={f.numP} denP={f.denP} resto={f.resto} lecturaNum={fase === 1 ? "x menos 2" : "x más 3, por x menos 2, por x más 1"} lecturaDen={fase === 1 ? "x menos 1" : "x menos 1, por x más 1, por x más 3"} />
          </div>
          <AlaVista>
            <EntradaFraccion q={Q("fr3-q3")} idBase="fr3-p3" revisar={(v) => revisarFraccion(v, REV_P3)} onBien={() => setBien(true)} />
          </AlaVista>
        </>
      )}
      {fase === 1 && (
        <AlaVistaTras ms={1200}>
          <p className="pc-porque">{pegar("Los valores prohibidos vienen de los denominadores del ejercicio: x² − 1 y x + 3. Por eso x ≠ 1, −1 y −3, aunque (x + 1) y (x + 3) ya se cancelaron.")}</p>
          <FinTras ms={1200} listo={listo} />
        </AlaVistaTras>
      )}
    </>
  );
}

/* ── P4 · Tú solo ─────────────────────────────────────────────────────── */
const REV_P4 = {
  bien: { num: "x-4", den: "2x" },
  tipicos: [
    { num: "x+4", den: "2x", texto: "Se cancela (x + 4), que está arriba y abajo: arriba queda (x − 4)." },
    { num: "x-4", den: "2", texto: "x² + 4x = x(x + 4): (x + 4) se va, pero la x se queda abajo." },
    { num: "x-4", den: "x", texto: "2x + 6 = 2(x + 3): (x + 3) se va, pero el 2 se queda abajo." },
    { num: "2(x-4)", den: "x", texto: "El 2 sale de 2x + 6, que está abajo: va en el denominador." },
  ],
  mensajes: { bien: "Eso: (x − 4)(x + 4) · (x + 3) sobre 2(x + 3) · x(x + 4); se van (x + 4) y (x + 3)." },
};
function P4Solo({ listo }) {
  const [bien, setBien] = useState(false);
  return (
    <>
      <div className="pc-pizarra fr3-ejercicio">
        <span className="pc-rotulo">Tú solo · multiplica</span>
        <p className="fr3-linea"><M t={`${fr("x^2 - 16", "2x + 6")} \\cdot ${fr("x + 3", "x^2 + 4x")}`} /></p>
      </div>
      <EntradaFraccion q={Q("fr3-q4")} idBase="fr3-p4" revisar={(v) => revisarFraccion(v, REV_P4)} onBien={() => { setBien(true); listo(); }} />
      {bien && (
        <AlaVista>
          <div className="pc-pizarra fr3-lado">
            <span className="pc-rotulo">Con los factores a la vista</span>
            <p className="fr3-linea fr3-chica"><M t={`\\dfrac{${num("(x - 4)")}${tac("(x + 4)")}${tac("(x + 3)")}}{${den("2")}${tac("(x + 3)")}${den("x")}${tac("(x + 4)")}} = ${fr("x - 4", "2x")}`} /></p>
            <p className="fr-dominio fr3-chica"><M t="x \neq -4,\ -3,\ 0" /></p>
          </div>
          <Ficha titulo="Multiplicar fracciones algebraicas" boton="Ver la ficha: multiplicar"
            definicion={<>Para multiplicar expresiones racionales se multiplican los numeradores entre sí y los denominadores entre sí:
              <span className="nr-sin-corte po6-def-f"><M t={`\\dfrac{A}{B} \\cdot \\dfrac{C}{D} = \\dfrac{AC}{BD}`} /></span>
              Antes de desarrollar, se <strong>factoriza todo</strong> y se cancelan los <strong>factores</strong> comunes; los valores prohibidos son los de los denominadores originales.</>}
            ejemplos={[
              { tex: "\\dfrac{x}{x+1} \\cdot \\dfrac{x+1}{5} = \\dfrac{x}{5}", nota: "(x + 1) se cancela aunque esté en otra fracción. x ≠ −1." },
              { tex: "\\dfrac{3x}{x-2} \\cdot \\dfrac{x-2}{6} = \\dfrac{x}{2}", nota: "3x/6 = x/2: también se cancelan los números." },
            ]}
            contraejemplos={[
              { tex: "\\dfrac{x+2}{3} \\cdot \\dfrac{1}{x+5}", nota: "Ningún factor se repite: se deja como (x + 2)/(3(x + 5))." },
              { tex: "\\dfrac{x^3+x}{x^3-x}", nota: "Multiplicar primero esconde los factores: aquí el x³ no se cancela." },
            ]} />
        </AlaVista>
      )}
    </>
  );
}

export const R3 = {
  id: "pc-fr-a03-multiplicar",
  etiqueta: "precalculo/producto-racional",
  titulo: "Multiplicar fracciones algebraicas",
  pantallas: [
    { C: P1Primero, titulo: "¿Qué se puede cancelar?" },
    { C: P2Ejemplo, titulo: "Con números y con polinomios" },
    { C: P3Falta, titulo: "Te falta el final" },
    { C: P4Solo, titulo: "Ahora multiplicas tú" },
  ],
};

export default function R3Multiplicar(props) {
  return <Aprender rotulo="Fracciones algebraicas · R3" titulo={R3.titulo} etiqueta={R3.etiqueta} pantallas={R3.pantallas} {...props} />;
}
