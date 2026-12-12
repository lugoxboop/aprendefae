import { useEffect, useLayoutEffect, useRef, useState } from "react";
import Aprender from "../comun/Aprender.jsx";
import Mascota from "../../components/Mascota.jsx";
import { Autoexplicacion, EntradaMate, Enunciado, Ficha, M, Q, Stepper } from "../comun/piezas.jsx";
import { Banda } from "../numeros-reales/N1Enteros.jsx";
import { AlaVista } from "../numeros-reales/N4Jerarquia.jsx";
import { Prediccion } from "./A1Expresion.jsx";
import "../numeros-reales/numeros-reales.css";
import "./expresiones-algebraicas.css";

/*
 * A3 · Polinomios: monomio, binomio, trinomio y grado   concepto: precalculo/polinomio   id: pc-ea-a03-polinomios
 * Plan: temas/precalculo/expresiones-algebraicas/plan.md (A3). Subtema: expresiones (sesión 7).
 * Bases: A1 (precalculo/expresion-algebraica); A2 (evaluar) para el porqué de P4.
 * Idea: un polinomio suma términos «número · potencia de x» con exponentes 0, 1, 2, 3…; por su número de
 *   términos se llama monomio, binomio o trinomio; su grado es el exponente MÁS ALTO de x.
 * Lo que confunde (plan): grado = número de términos; creer que x⁻¹ + 2 o √x + 1 son polinomios.
 * Formato (plan): FICHA de clasificación con contraejemplos, precedida por lo que la hace entendible:
 *   P1 simulador «arma la fórmula»: se prenden y apagan tres términos; el nombre sale del conteo
 *      (mono-, bi-, tri-, como monociclo, bicicleta, triciclo).
 *   P2 predice y revela del error «grado = número de términos» con x⁴ + 6; luego xⁿ + 6 con n en vivo:
 *      siempre dos términos, el grado cambia.
 *   P3 ordenar: los términos de 5 + 2x³ − x se MUEVEN a su sitio (regla 7) y el grado se lee en el primero;
 *      respuesta abierta con un polinomio desordenado.
 *   P4 el porqué de los contraejemplos: x + 2/x contra x² + 2x evaluados en vivo; con x = 0 el primero no
 *      da número (la x queda dividiendo). Autoexplicación.
 *   P5 clasificar cinco notas (polinomio sí/no) + la ficha.
 * Concreto (las fórmulas de costos de Teo; el monociclo) → dibujo (fichas de términos con su grado) →
 *   símbolos, con el mismo color: término de mayor grado violeta (.t-cuad), término con x cian (.t-lin),
 *   constante ámbar (.t-cte); el exponente/grado en rosa (.t-fac), como en las leyes (plan §6).
 * Mascota: el zorro Teo archiva las fórmulas (P1). Fiel: solo las ordena.
 * Números distintos de los Hacer de Gen (h02: 5x², x⁻¹ + 2, x⁵ + 2x, √x + 1, 2x⁴ − x + 9, 3/x).
 * Respaldo: conceptos por ejemplos y contraejemplos (Tennyson y Cocchiarella, 1986); predecir y ver
 *   refutada la intuición (Kowalski y Taylor, 2009); simulación con manipulación directa (de Jong y van
 *   Joolingen, 1998); autoexplicación con menú (Aleven y Koedinger, 2002); señalización por color (Mayer, 2009).
 * Fidelidad: Stewart, Redlin y Watson, Precálculo 6.ª ed., §1.3 (definición de polinomio de grado n,
 *   coeficiente principal; monomio, binomio, trinomio; ejemplos de lo que no es polinomio); sílabo FIGO201I, sesión 7.
 */

const NOMBRE = { 1: "monomio", 2: "binomio", 3: "trinomio" };
const suave = () => window.matchMedia?.("(prefers-reduced-motion: no-preference)").matches;

/* Un término: texto TeX sin signo, signo, rol de color y grado. */
function Termino({ t, primero, grado, rol, conGrado = true }) {
  const signo = t.s < 0 ? "−" : primero ? "" : "+";
  return (
    <span className={`ea-term-ficha t-${rol}`}>
      <span className="ea-term-tex">{signo && <span className="ea-term-signo">{signo}</span>}<M t={t.tex} /></span>
      {conGrado && <span className="ea-grado t-fac" aria-label={`grado ${grado}`}>grado {grado}</span>}
    </span>
  );
}

/* ── P1 · Arma la fórmula (simulador) ─────────────────────────────── */
const PIEZAS_P1 = [
  { tex: "3x^2", s: 1, rol: "cuad", grado: 2, lectura: "3x²" },
  { tex: "5x", s: -1, rol: "lin", grado: 1, lectura: "−5x" },
  { tex: "9", s: 1, rol: "cte", grado: 0, lectura: "9" },
];
function P1Arma({ listo }) {
  const [on, setOn] = useState([true, true, false]);
  const [cambios, setCambios] = useState(0);
  const preguntar = cambios >= 3;
  const activos = PIEZAS_P1.filter((_, i) => on[i]);
  const n = activos.length;
  const tocar = (i) => {
    if (on[i] && n === 1) return;
    setOn((o) => o.map((v, k) => (k === i ? !v : v)));
    setCambios((c) => c + 1);
  };
  return (
    <>
      <div className="pc-fila-mascota">
        <Mascota especie="zorro" puestos={["gorra"]} tamano={96} animo="tranquila" titulo="Teo, el zorro que lleva las cuentas de la oficina" />
        <p className="pc-globo">Archivo las fórmulas por su número de términos. Como monociclo, bicicleta y triciclo: una, dos o tres ruedas.</p>
      </div>
      <div className="pc-pizarra ea-arma" aria-live="polite">
        <span className="pc-rotulo">La fórmula</span>
        <p className="ea-linea ea-arma-expr">
          {activos.map((t, i) => <Termino key={t.lectura} t={t} primero={i === 0} rol={t.rol} conGrado={false} />)}
        </p>
        <p className="ea-arma-nombre" key={n}>
          <span className="ea-arma-cuenta">{n} {n === 1 ? "término" : "términos"}</span>
          <strong>{NOMBRE[n]}</strong>
        </p>
      </div>
      <div className="ea-interruptores" role="group" aria-label="Términos de la fórmula">
        {PIEZAS_P1.map((t, i) => (
          <button key={t.lectura} type="button" className={`pc-opcion ea-interruptor t-${t.rol}`} aria-pressed={on[i]}
            aria-label={`${on[i] ? "Quitar" : "Poner"} ${t.lectura}`} disabled={on[i] && n === 1} onClick={() => tocar(i)}>
            <M t={(t.s < 0 ? "-" : "") + t.tex} /> <span className="ea-interruptor-txt">{on[i] ? "quitar" : "poner"}</span>
          </button>
        ))}
      </div>
      {!preguntar && <p className="pc-texto-2">Pon y quita términos con los botones. Mira cómo cambia el nombre.</p>}
      {preguntar && (
        <AlaVista>
          <Autoexplicacion q={Q("ea3-q1")} onBien={listo} />
        </AlaVista>
      )}
    </>
  );
}

/* ── P2 · El grado no es contar términos (predice y revela) ───────── */
function P2Grado({ listo }) {
  const q = Q("ea3-q2");
  const [op, setOp] = useState(null);
  const [exp, setExp] = useState(4);
  const [vistos, setVistos] = useState(() => new Set([4]));
  const ya = vistos.size >= 3;
  useEffect(() => { if (op && ya) listo(); }, [op, ya]); // eslint-disable-line react-hooks/exhaustive-deps
  return (
    <>
      <Enunciado q={q} datos={false} />
      <Prediccion q={q} onElegir={setOp} />
      {op && (
        <AlaVista>
          <div className="pc-pizarra ea-grados" aria-live="polite">
            <p className="ea-linea">
              <Termino t={{ tex: exp === 1 ? "x" : `x^{${exp}}`, s: 1 }} primero rol="cuad" grado={exp} />
              <Termino t={{ tex: "6", s: 1 }} rol="cte" grado={0} />
            </p>
            <p className="ea-grados-res">
              <span>2 términos: <strong>binomio</strong></span>
              <span>Grado: <strong className="t-fac" key={exp}>{exp}</strong></span>
            </p>
          </div>
          <Stepper nombre="exponente" etiqueta={<>Exponente de <M t="x" /></>} valor={exp} min={1} max={7} onCambio={(v) => { setExp(v); setVistos((s) => new Set(s).add(v)); }} />
          {!ya && <p className="pc-texto-2">Cambia el exponente con los botones y mira las dos cuentas.</p>}
          <p className="pc-porque">El <strong>grado</strong> es el exponente más alto de <M t="x" />. La constante no tiene <M t="x" />: su grado es 0. Un número solo, como 6, también es un polinomio: monomio de grado 0.</p>
        </AlaVista>
      )}
    </>
  );
}

/* ── P3 · Ordenar: los términos se mueven a su sitio ──────────────── */
const DESORDEN = [
  { id: "c", tex: "5", s: 1, rol: "cte", grado: 0 },
  { id: "a", tex: "2x^3", s: 1, rol: "cuad", grado: 3 },
  { id: "b", tex: "x", s: -1, rol: "lin", grado: 1 },
];
const ORDEN = [...DESORDEN].sort((p, q) => q.grado - p.grado);
function P3Ordena({ listo }) {
  const [ordenado, setOrdenado] = useState(false);
  const [quieto, setQuieto] = useState(false);
  const caja = useRef(null);
  const antes = useRef(null);
  const lista = ordenado ? ORDEN : DESORDEN;
  const ordenar = () => {
    const pos = {};
    caja.current?.querySelectorAll("[data-term]").forEach((el) => { pos[el.dataset.term] = el.getBoundingClientRect(); });
    antes.current = pos;
    setOrdenado(true);
  };
  /* FLIP: cada término sale de donde estaba y viaja a su nuevo sitio (regla 7: se mueve, no cambia de golpe). */
  useLayoutEffect(() => {
    if (!ordenado || !antes.current) return undefined;
    const lento = suave();
    caja.current?.querySelectorAll("[data-term]").forEach((el) => {
      const a = antes.current[el.dataset.term];
      if (!a || !lento) return;
      const b = el.getBoundingClientRect();
      el.animate([{ transform: `translate(${a.left - b.left}px, ${a.top - b.top}px)` }, { transform: "translate(0, -14px)", offset: 0.5 }, { transform: "none" }],
        { duration: 1100, easing: "cubic-bezier(.2,.7,.2,1)" });
    });
    antes.current = null;
    const t = setTimeout(() => setQuieto(true), lento ? 1300 : 50);
    return () => clearTimeout(t);
  }, [ordenado]);
  return (
    <>
      <p className="pc-texto">Teo anotó <M t="5 + 2x^3 - x" /> en desorden. Se acostumbra escribir de mayor a menor grado.</p>
      <div className="pc-pizarra ea-ordena" aria-live="polite">
        <span className="pc-rotulo">{ordenado ? "De mayor a menor grado" : "Como lo anotó Teo"}</span>
        <p className="ea-linea" ref={caja}>
          {lista.map((t, i) => (
            <span key={t.id} data-term={t.id} className="ea-term-mueve"><Termino t={t} primero={i === 0} rol={t.rol} grado={t.grado} /></span>
          ))}
        </p>
      </div>
      {!ordenado && <button type="button" className="pc-boton pc-boton-chico" onClick={ordenar}>Ordenar de mayor a menor grado</button>}
      {quieto && (
        <AlaVista>
          <p className="pc-porque">Ordenado, el grado se lee en el primer término: <strong className="t-fac">3</strong>. El número que lo multiplica, <M t="2" />, es el <strong>coeficiente principal</strong>.</p>
          <EntradaMate q={Q("ea3-q3")} datos={false} teclas={false} etiqueta="El grado" placeholder="Número" ejercicio={GRADO} onBien={listo} />
        </AlaVista>
      )}
    </>
  );
}
const GRADO = {
  respuesta: "5", pideFactorizada: false, sinOperar: "[+*/^()x]|.-",
  alAcertar: "Eso. Ordenado queda x⁵ + 4x² − 3x − 9: el exponente más alto es 5.",
  errores: [
    { expresion: "4", codigo: "E-A3a", mensaje: "Cuatro es el número de términos. El grado es el exponente más alto de x." },
    { expresion: "2", codigo: "E-A3b", mensaje: "4x² va primero, pero el polinomio está desordenado. Busca el exponente más alto en todos los términos." },
    { expresion: "9", codigo: "E-A3c", mensaje: "9 es la constante, no un exponente. Mira los exponentes de x." },
  ],
};

/* ── P4 · ¿Por qué x + 2/x no es polinomio? (simulador + autoexplicación) ── */
const fr = (n) => (Number.isInteger(n) ? (n < 0 ? `−${-n}` : String(n)) : (n < 0 ? "−" : "") + String(Math.abs(n)).replace(".", ","));
function P4Porque({ listo }) {
  const [x, setX] = useState(2);
  const [cero, setCero] = useState(false);
  const [bien, setBien] = useState(false);
  const poli = x / 2 + 2;
  const otra = x === 0 ? null : x + 2 / x;
  const xs = x < 0 ? `(${fr(x)})` : fr(x);
  return (
    <>
      <p className="pc-texto">Las dos tienen una fracción. Evalúa las dos con el mismo <M t="x" />.</p>
      <div className="pc-pizarra ea-compara" aria-live="polite">
        <div className="ea-fila-comp" data-cumple="1">
          <span className="pc-rotulo">Polinomio · <span className="ea-simb"><M t="\dfrac{x}{2} + 2" /></span></span>
          <span className="ea-linea"><span className="t-lin">{xs}</span> ÷ 2 + <span className="t-cte">2</span> <span className="ea-igual">=</span> <strong>{fr(poli)}</strong></span>
        </div>
        <div className="ea-fila-comp">
          <span className="pc-rotulo">No es polinomio · <span className="ea-simb"><M t="x + \dfrac{2}{x}" /></span></span>
          <span className="ea-linea"><span className="t-lin">{xs}</span> + <span className="t-cte">2</span> ÷ <span className="t-lin">{xs}</span> <span className="ea-igual">=</span> {otra == null ? <strong className="ea-tache">no existe ✗</strong> : <strong>{Number.isInteger(otra) ? "" : "≈ "}{fr(Math.round(otra * 100) / 100)}</strong>}</span>
          {otra == null && <small>No se puede dividir entre 0.</small>}
        </div>
      </div>
      <Stepper nombre="x" etiqueta={<>Valor de <M t="x" /></>} valor={x} min={-2} max={4} formato={fr} onCambio={(v) => { setX(v); if (v === 0) setCero(true); }} />
      {!cero && <p className="pc-texto-2">Baja <M t="x" /> con los botones hasta 0.</p>}
      {cero && (
        <AlaVista>
          <Autoexplicacion q={Q("ea3-q4")} onBien={() => { setBien(true); listo(); }} />
          {bien && <AlaVista><p className="pc-porque">En un polinomio, <M t="x" /> solo se multiplica por sí misma (<M t="x,\ x^2,\ x^3\dots" />) y por números. En <M t="\dfrac{2}{x} = 2x^{-1}" />, la <M t="x" /> queda abajo; en <M t="\sqrt{x}" />, dentro de una raíz: ninguno es polinomio. <M t="\sqrt{5}" /> o ½ sí valen: son números.</p></AlaVista>}
        </AlaVista>
      )}
    </>
  );
}

/* ── P5 · ¿Polinomio o no? + la ficha ─────────────────────────────── */
const NOTAS = [
  { tex: "\\dfrac{x}{2} + 1", si: true, por: "Se divide entre un número, no entre x: es ½ · x + 1. Sí es polinomio, de grado 1." },
  { tex: "\\sqrt{x} + 7", si: false, por: "La raíz cae sobre x: √x no es x multiplicada por sí misma. No es polinomio." },
  { tex: "\\sqrt{5}\\,x - 1", si: true, por: "La raíz es de un número: √5 es solo el coeficiente de x. Sí es polinomio." },
  { tex: "8", si: true, por: "Un solo término, sin x: es un monomio de grado 0. Sí es polinomio." },
  { tex: "x^2 - \\dfrac{4}{x}", si: false, por: "En 4/x la x queda abajo: es 4x⁻¹. No es polinomio." },
];
function P5Clasifica({ listo }) {
  const q = Q("ea3-q5");
  const [r, setR] = useState(() => NOTAS.map(() => null));
  const [res, setRes] = useState(null);
  const boton = useRef(null);
  const poner = (i, v) => { setR((x) => x.map((y, k) => (k === i ? v : y))); setRes(null); };
  const comprobar = () => {
    const mal = NOTAS.findIndex((a, i) => r[i] !== a.si);
    setRes(mal < 0 ? { ok: true } : { ok: false, i: mal });
  };
  useEffect(() => { if (res?.ok) listo(); }, [res]); // eslint-disable-line react-hooks/exhaustive-deps
  useEffect(() => {
    if (r.every((x) => x !== null) && !res) boton.current?.scrollIntoView({ block: "nearest", behavior: suave() ? "smooth" : "auto" });
  }, [r]); // eslint-disable-line react-hooks/exhaustive-deps
  return (
    <>
      <Enunciado q={q} datos={false} />
      <div className="nr-cj-vf" role="group" aria-label="Notas de Teo">
        {NOTAS.map((a, i) => (
          <div key={i} className="nr-cj-vf-fila ea-clasif" data-mal={res && !res.ok && res.i === i ? "1" : undefined}>
            <span className="nr-cj-vf-expr"><M t={a.tex} /></span>
            <span className="nr-cj-vf-botones">
              {[true, false].map((v) => (
                <button key={String(v)} type="button" className="pc-opcion ea-clasif-b" aria-pressed={r[i] === v} aria-label={`${v ? "Sí es polinomio" : "No es polinomio"}, nota ${i + 1}`}
                  disabled={res?.ok} onClick={() => poner(i, v)}>{v ? "Sí es" : "No es"}</button>
              ))}
            </span>
          </div>
        ))}
      </div>
      {!res?.ok && <button ref={boton} type="button" className="pc-boton pc-boton-chico nr-hojas" disabled={r.some((x) => x === null)} onClick={comprobar}>Comprobar</button>}
      {res && !res.ok && <Banda tipo="error">{`Revisa la nota ${res.i + 1}. ${NOTAS[res.i].por}`}</Banda>}
      {res?.ok && (
        <AlaVista>
          <Banda tipo="bien">Eso. Los números pueden ser fracciones o raíces; la x no puede quedar abajo ni dentro de una raíz.</Banda>
          <Ficha titulo="Polinomio" boton="Ver la ficha: polinomio"
            definicion={<>Un <strong>polinomio</strong> en la variable <M t="x" /> es una expresión de la forma <span className="nr-sin-corte"><M t="a_n x^n + \dots + a_1 x + a_0" /></span>, donde <M t="a_0, \dots, a_n" /> son números reales y <M t="n" /> es un entero no negativo. Si <M t="a_n \neq 0" />, tiene <strong>grado</strong> <M t="n" />, y <M t="a_n" /> es el <strong>coeficiente principal</strong>. Con un término es <strong>monomio</strong>; con dos, <strong>binomio</strong>; con tres, <strong>trinomio</strong>.</>}
            ejemplos={[
              { tex: "4x^3 - x + 7", nota: "Trinomio de grado 3; coeficiente principal 4." },
              { tex: "\\dfrac{x}{2} + 1", nota: "Binomio de grado 1: ½ es el coeficiente de x." },
              { tex: "8", nota: "Monomio de grado 0: no tiene x." },
            ]}
            contraejemplos={[
              { tex: "x + \\dfrac{2}{x}", nota: "No es polinomio: la x queda dividiendo (2/x = 2x⁻¹)." },
              { tex: "\\sqrt{x} + 7", nota: "No es polinomio: la raíz cae sobre x." },
            ]} />
        </AlaVista>
      )}
    </>
  );
}

export const A3 = {
  id: "pc-ea-a03-polinomios",
  etiqueta: "precalculo/polinomio",
  titulo: "Polinomios: monomio, binomio, trinomio y grado",
  pantallas: [
    { C: P1Arma, titulo: "Uno, dos o tres términos" },
    { C: P2Grado, titulo: "¿Cuál es el grado?" },
    { C: P3Ordena, titulo: "De mayor a menor grado" },
    { C: P4Porque, titulo: "¿Por qué x + 2/x no es polinomio?" },
    { C: P5Clasifica, titulo: "¿Polinomio o no?" },
  ],
};

export default function A3Polinomios(props) {
  return <Aprender rotulo="Expresiones algebraicas · A3" titulo={A3.titulo} etiqueta={A3.etiqueta} pantallas={A3.pantallas} {...props} />;
}
