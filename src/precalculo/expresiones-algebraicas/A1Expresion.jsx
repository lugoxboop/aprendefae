import { useEffect, useRef, useState } from "react";
import Aprender from "../comun/Aprender.jsx";
import Mascota from "../../components/Mascota.jsx";
import { Autoexplicacion, EntradaMate, Enunciado, Ficha, M, Q, Stepper } from "../comun/piezas.jsx";
import { Banda } from "../numeros-reales/N1Enteros.jsx";
import { AlaVista } from "../numeros-reales/N4Jerarquia.jsx";
import { pegar } from "../comun/piezas.jsx";
import "../numeros-reales/numeros-reales.css";
import "./expresiones-algebraicas.css";

/*
 * A1 · Qué es una expresión algebraica   concepto: precalculo/expresion-algebraica   id: pc-ea-a01-expresion
 * Plan: temas/precalculo/expresiones-algebraicas/plan.md (A1). Subtema: expresiones (sesión 7).
 * Bases: T1 N4 (precalculo/jerarquia-operaciones); el piloto B1 (fu-variable-expresion) es su base previa.
 * Idea: una expresión algebraica es una cuenta con huecos: la letra guarda un número que puede ser cualquiera.
 * Partes: variable, término, coeficiente (con su signo, y el 1 que no se escribe), constante.
 * Lo que confunde (plan, E-A1): 3x = 3 + x; creer que la letra es «un número fijo escondido»;
 * confundir la expresión con la ecuación (3x + 2 = 11).
 * Formato (plan): FICHA con la receta del presupuesto, ejemplos y contraejemplos. Antes de la ficha:
 *   P1 problema antes de la explicación: la misma cuenta para 10, 20… asistentes; ¿qué número cambia? → x.
 *   P2 predice y revela de E-A1 con el dibujo (3x = tres tiras x; 3 + x = una tira y tres cuadritos).
 *   P3 las partes en 5x² + x − 8 (el signo va con su término; x sola tiene coeficiente 1).
 *   P4 simulador expresión contra ecuación: la expresión da un valor para cada x; la ecuación solo se cumple en uno.
 *   P5 clasificar expresión o ecuación + la ficha (definición de Stewart, ejemplos y contraejemplos).
 * Concreto (el taller de la oficina) → dibujo (tiras y cuadritos) → símbolos, con el mismo color:
 *   término con x cian (.t-lin), constante ámbar (.t-cte), x² violeta (.t-cuad) — plan §6.
 * Mascota (plan §6): el zorro arma el presupuesto (P1). Es fiel: solo anota la cuenta.
 * Historia común con Gen (oficina de cooperación, cifras inventadas). Números distintos de los Hacer h01 y h02
 * (850d + 1 200p + 3 000, 4x² − x + 7): aquí 25x + 300 y 5x² + x − 8, para no adelantar sus respuestas.
 * Respaldo: problema antes de la instrucción (Kapur, 2014); predecir y ver refutada la intuición
 * (Kowalski y Taylor, 2009); representaciones múltiples con el mismo color (principio de señalización y de
 * contigüidad, Mayer, 2009); autoexplicación con menú (Aleven y Koedinger, 2002); ejemplos y contraejemplos
 * para un concepto (Tennyson y Cocchiarella, 1986).
 * Fidelidad: Stewart, Redlin y Watson, Precálculo 6.ª ed., §1.3 («una variable es una letra que puede
 * representar cualquier número de un conjunto dado»; términos, coeficientes); sílabo FIGO201I, sesión 7.
 */

const miles = (n) => (n >= 1000 ? `${Math.floor(n / 1000)}\u00A0${String(n % 1000).padStart(3, "0")}` : String(n));
const suave = () => window.matchMedia?.("(prefers-reduced-motion: no-preference)").matches;

/* ── P1 · La cuenta con un hueco ──────────────────────────────────── */
function P1Hueco({ listo }) {
  const [k, setK] = useState(1); /* asistentes = 10·k */
  const [cambios, setCambios] = useState(0);
  const [bien, setBien] = useState(false);
  const n = 10 * k;
  const preguntar = cambios >= 2;
  return (
    <>
      <div className="pc-fila-mascota">
        <Mascota especie="zorro" puestos={["gorra"]} tamano={120} animo={bien ? "celebra" : "tranquila"} titulo="Teo, el zorro que lleva las cuentas de la oficina" />
        <p className="pc-globo">Cada taller cuesta 25 mil por asistente (refrigerio) más 300 mil del salón. Cifras inventadas.</p>
      </div>
      <div className="pc-pizarra ea-cuenta" aria-live="polite">
        <span className="pc-rotulo">Costo, en miles de pesos</span>
        {!bien ? (
          <p className="ea-linea">
            <span className="t-lin">25 · <span key={n} className="ea-hueco" data-rol="lin">{n}</span></span>
            <span> + </span><span className="t-cte">300</span>
            <span> = </span><strong>{miles(25 * n + 300)}</strong>
          </p>
        ) : (
          <p className="ea-linea ea-grande">
            <span className="t-lin">25<span className="ea-hueco ea-x" data-rol="lin">x</span></span>
            <span> + </span><span className="t-cte">300</span>
          </p>
        )}
      </div>
      {!bien && <Stepper nombre="asistentes" etiqueta="Asistentes" valor={k} min={1} max={6} formato={(v) => 10 * v}
        onCambio={(v) => { setK(v); setCambios((c) => c + 1); }} />}
      {!preguntar && <p className="pc-texto-2">Cambia los asistentes con los botones y mira qué número de la cuenta se mueve.</p>}
      {preguntar && !bien && <AlaVista><Autoexplicacion q={Q("ea1-q1")} onBien={() => { setBien(true); listo(); }} /></AlaVista>}
      {bien && (
        <AlaVista>
          <p className="pc-porque">El número que cambia se escribe con una letra: <M t="x" />. La letra no esconde un número fijo: es un <strong>hueco</strong> donde cabe cualquier número de asistentes. <M t="25x + 300" /> es una <strong>expresión algebraica</strong>.</p>
        </AlaVista>
      )}
    </>
  );
}

/* ── P2 · 3x no es 3 + x (E-A1) ───────────────────────────────────── */
/* Dibujo fiel: x es el largo de una tira; 3x son tres tiras puestas una tras otra; 3 + x es una tira y tres cuadritos de 1. */
function Tiras({ x }) {
  const u = 9, h = 30, gap = 3, x0 = 58;
  const fila = (y, piezas) => {
    let cx = x0;
    return piezas.map((p, i) => {
      const w = p.l * u;
      const el = (
        <g key={i} className="ea-pieza" style={{ transform: `translateX(${cx}px)` }}>
          <rect x={0} y={y} width={w} height={h} rx={3} className={p.rol === "lin" ? "ea-tira" : "ea-cuadrito"} />
          {p.rol === "lin" && w >= 14 && <text x={w / 2} y={y + h / 2 + 5} textAnchor="middle" className="ea-tira-txt">x</text>}
        </g>
      );
      cx += w + gap;
      return el;
    });
  };
  return (
    <svg className="ea-tiras" viewBox="0 0 290 112" role="img" aria-label={`Con x = ${x}: 3x son tres tiras de largo ${x}, en total ${3 * x}; 3 + x es una tira de ${x} y tres cuadritos, en total ${3 + x}.`}>
      <text x={0} y={30} className="ea-fila-txt">3x</text>
      {fila(10, [{ l: x, rol: "lin" }, { l: x, rol: "lin" }, { l: x, rol: "lin" }])}
      <text x={0} y={89} className="ea-fila-txt">3 + x</text>
      {fila(70, [{ l: 1, rol: "cte" }, { l: 1, rol: "cte" }, { l: 1, rol: "cte" }, { l: x, rol: "lin" }])}
    </svg>
  );
}

/* Predicción con devolución: el error va en coral (✕), no en ámbar, que es el color de la constante (plan §6). */
export function Prediccion({ q, onElegir }) {
  const [elegida, setElegida] = useState(null);
  const op = elegida != null ? q.opciones[elegida] : null;
  return (
    <>
      <div className="pc-opciones" role="group" aria-label={q.pregunta}>
        {q.opciones.map((o, i) => (
          <button key={i} type="button" className="pc-opcion" aria-pressed={elegida === i} data-bien={o.bien ? "1" : "0"}
            onClick={() => { setElegida(i); onElegir?.(o); }}>{pegar(o.texto)}</button>
        ))}
      </div>
      {op && <Banda tipo={op.bien ? "bien" : "error"}>{pegar(op.devolucion)}</Banda>}
    </>
  );
}

function P2TresX({ listo }) {
  const q = Q("ea1-q2");
  const [op, setOp] = useState(null);
  const [x, setX] = useState(5);
  const [movio, setMovio] = useState(false);
  useEffect(() => { if (op && movio) listo(); }, [op, movio]); // eslint-disable-line react-hooks/exhaustive-deps
  return (
    <>
      <Enunciado q={q} datos={false} />
      <Prediccion q={q} onElegir={setOp} />
      {op && (
        <AlaVista>
          <div className="pc-pizarra ea-dibujo">
            <Tiras x={x} />
            <p className="ea-valores">
              <span><M t={`3x = 3\\cdot ${x} =`} /> <strong>{3 * x}</strong></span>
              <span><M t={`3 + x = 3 + ${x} =`} /> <strong>{3 + x}</strong></span>
            </p>
          </div>
          <Stepper nombre="x" etiqueta={<>Valor de <M t="x" /></>} valor={x} min={1} max={8} onCambio={(v) => { setX(v); setMovio(true); }} />
          <p className="pc-porque">Pegados, el número y la letra se <strong>multiplican</strong>: <M t="3x = 3\cdot x" />, la tira tres veces. Cambia <M t="x" /> y compara las filas: solo medirían lo mismo con <M t="x = 1{,}5" />.</p>
        </AlaVista>
      )}
    </>
  );
}

/* ── P3 · Las partes: término, coeficiente, constante ─────────────── */
const PARTES = { terminos: "Términos", coef: "Coeficientes", constante: "Constante" };
const TXT_P3 = {
  terminos: "Términos: las partes que se suman o restan. El signo de adelante va con su término: aquí son 5x², x y −8.",
  coef: "Coeficiente: el número que multiplica a la variable. En 5x² es 5. Si la letra va sola, el 1 no se escribe: x = 1 · x.",
  constante: "Constante: el término sin variable, con su signo. Aquí es −8: siempre vale lo mismo.",
};
function P3Partes({ listo }) {
  const [que, setQue] = useState(null);
  const [vistos, setVistos] = useState(() => new Set());
  const ver = (k) => { setQue(k); setVistos((s) => new Set(s).add(k)); };
  const marca = (rol) => (que === "terminos" || (que === "constante" && rol === "cte") || (que === "coef" && rol === "cuad") ? "1" : undefined);
  return (
    <>
      <div className="pc-pizarra ea-partes">
        <p className="ea-linea ea-grande" aria-label="cinco equis al cuadrado más equis menos ocho">
          <span className="ea-term t-cuad" data-marca={marca("cuad")}>{que === "coef" ? <><span className="ea-coef">5</span><M t="x^2" /></> : <M t="5x^2" />}</span>
          <span className="ea-op">+</span>
          <span className="ea-term t-lin" data-marca={que === "terminos" ? "1" : undefined}><M t="x" /></span>
          <span className="ea-op">{que === "terminos" || que === "constante" ? "" : "−"}</span>
          <span className="ea-term t-cte" data-marca={marca("cte")}><M t={que === "terminos" || que === "constante" ? "-8" : "8"} /></span>
        </p>
      </div>
      <div className="ea-pestanas" role="group" aria-label="Partes de la expresión">
        {Object.entries(PARTES).map(([k, l]) => (
          <button key={k} type="button" className="pc-boton pc-boton-2 pc-boton-chico" aria-pressed={que === k} onClick={() => ver(k)}>{l}</button>
        ))}
      </div>
      {que ? <p className="pc-porque" key={que}>{TXT_P3[que]}</p> : <p className="pc-texto-2">Toca cada botón para ver esa parte en la expresión.</p>}
      {vistos.size >= 3 && (
        <AlaVista>
          <EntradaMate q={Q("ea1-q3")} datos={false} teclas={false} etiqueta="El coeficiente" ejercicio={COEF} onBien={listo} />
        </AlaVista>
      )}
    </>
  );
}
const COEF = {
  respuesta: "1", pideFactorizada: false, sinOperar: "[+*/^()x]|.-",
  alAcertar: "Eso. x sola es 1 · x: el 1 no se escribe, pero ahí está. Con x = 7, el término vale 7.",
  errores: [
    { expresion: "0", codigo: "E-A1b", mensaje: "Si fuera 0, el término sería 0 · x = 0 y desaparecería. x sola es 1 · x." },
    { expresion: "5", codigo: "E-A1c", mensaje: "El 5 es el coeficiente de x², otro término. El término x no muestra número: es 1 · x." },
    { expresion: "-8", codigo: "E-A1d", mensaje: "−8 es la constante: no multiplica a ninguna variable. El término x es 1 · x." },
    { expresion: "8", codigo: "E-A1d", mensaje: "El 8 es la constante (con su signo, −8): no multiplica a ninguna variable. El término x es 1 · x." },
  ],
};

/* ── P4 · Expresión contra ecuación (simulador) ───────────────────── */
function P4Ecuacion({ listo }) {
  const [k, setK] = useState(1);
  const [movidas, setMovidas] = useState(() => new Set([1]));
  const [bien, setBien] = useState(false);
  const x = 10 * k, valor = 25 * x + 300, cumple = valor === 1050;
  const preguntar = movidas.size >= 4;
  return (
    <>
      <p className="pc-texto">Teo tiene 1 050 mil para el taller y anota dos líneas. Mueve <M t="x" /> y compáralas.</p>
      <div className="pc-pizarra ea-compara" aria-live="polite">
        <div className="ea-fila-comp">
          <span className="pc-rotulo">Expresión · <span className="ea-simb"><M t="25x + 300" /></span></span>
          <span className="ea-linea"><span className="t-lin"><M t={`25\\cdot ${x}`} /></span> + <span className="t-cte"><M t="300" /></span> <span className="ea-igual">=</span> <strong>{miles(valor)}</strong></span>
          <small>Da un valor para cada <M t="x" />.</small>
        </div>
        <div className="ea-fila-comp" data-cumple={cumple ? "1" : "0"}>
          <span className="pc-rotulo">Ecuación · <span className="ea-simb"><M t="25x + 300 = 1\,050" /></span></span>
          <span className="ea-linea"><span className="t-lin"><M t={`25\\cdot ${x}`} /></span> + <span className="t-cte"><M t="300" /></span> <M t="= 1\,050" /></span>
          <small className="ea-veredicto">{cumple ? "✓ Se cumple" : `✗ No se cumple: da ${miles(valor)}`}</small>
        </div>
      </div>
      <Stepper nombre="x" etiqueta={<>Asistentes, <M t="x" /></>} valor={k} min={1} max={6} formato={(v) => 10 * v}
        onCambio={(v) => { setK(v); setMovidas((s) => new Set(s).add(v)); }} />
      {!preguntar && <p className="pc-texto-2">Prueba al menos cuatro valores de x con los botones.</p>}
      {preguntar && (
        <AlaVista>
          <Autoexplicacion q={Q("ea1-q4")} onBien={() => { setBien(true); listo(); }} />
          {bien && <AlaVista><p className="pc-porque">La expresión es la <strong>receta</strong>: sirve para cualquier <M t="x" />. La ecuación <strong>afirma</strong> algo con un <M t="=" />, y resolverla es buscar la <M t="x" /> que la cumple. La ecuación tiene signo <M t="=" />; la expresión, no.</p></AlaVista>}
        </AlaVista>
      )}
    </>
  );
}

/* ── P5 · ¿Expresión o ecuación? + la ficha ───────────────────────── */
const NOTAS = [
  { tex: "7x - 2", ec: false, por: "No tiene =: es una receta que da un valor para cada x." },
  { tex: "4x = 20", ec: true, por: "Tiene = y afirma algo: solo se cumple con x = 5." },
  { tex: "x^2 + 3x", ec: false, por: "Dos términos y ningún =: es una expresión." },
  { tex: "2x + 9", ec: false, por: "No tiene =: es una receta que da un valor para cada x." },
  { tex: "x + 4 = 10", ec: true, por: "Tiene =: afirma que x + 4 vale 10, y solo se cumple con x = 6. Es una ecuación." },
];
function P5Clasifica({ listo }) {
  const q = Q("ea1-q5");
  const [r, setR] = useState(() => NOTAS.map(() => null));
  const [res, setRes] = useState(null);
  const boton = useRef(null);
  const poner = (i, v) => { setR((x) => x.map((y, k) => (k === i ? v : y))); setRes(null); };
  const comprobar = () => {
    const mal = NOTAS.findIndex((a, i) => r[i] !== a.ec);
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
              {[false, true].map((v) => (
                <button key={String(v)} type="button" className="pc-opcion ea-clasif-b" aria-pressed={r[i] === v} aria-label={`${v ? "Ecuación" : "Expresión"}, nota ${i + 1}`}
                  disabled={res?.ok} onClick={() => poner(i, v)}>{v ? "Ecuación" : "Expresión"}</button>
              ))}
            </span>
          </div>
        ))}
      </div>
      {!res?.ok && <button ref={boton} type="button" className="pc-boton pc-boton-chico nr-hojas" disabled={r.some((x) => x === null)} onClick={comprobar}>Comprobar</button>}
      {res && !res.ok && <Banda tipo="error">{`Revisa la nota ${res.i + 1}. ${NOTAS[res.i].por}`}</Banda>}
      {res?.ok && (
        <AlaVista>
          <Banda tipo="bien">Eso. El signo = separa las dos cosas: la expresión es la cuenta; la ecuación afirma que dos cuentas valen lo mismo.</Banda>
          <Ficha titulo="Expresión algebraica" boton="Ver la ficha: expresión algebraica"
            definicion={<>Una <strong>variable</strong> es una letra que puede representar cualquier número de un conjunto dado. Una <strong>expresión algebraica</strong> combina variables y números con sumas, restas, productos, cocientes, potencias y raíces. Sus <strong>términos</strong> son las partes que se suman o restan; el <strong>coeficiente</strong> es el número que multiplica a la variable, y la <strong>constante</strong>, el término sin variable.</>}
            ejemplos={[
              { tex: "25x + 300", nota: "Coeficiente 25; constante 300. Vale para cualquier x." },
              { tex: "5x^2 + x - 8", nota: "Tres términos; el de x tiene coeficiente 1; constante −8." },
              { tex: "3x", nota: "Es 3 · x: número y letra pegados se multiplican." },
              { tex: "3 + x", nota: "Suma, no producto: con x = 5 vale 8, y 3x vale 15." },
            ]}
            contraejemplos={[
                            { tex: "3x + 2 = 11", nota: "No es una expresión: es una ecuación (tiene =; se cumple solo con x = 3)." },
            ]} />
        </AlaVista>
      )}
    </>
  );
}

export const A1 = {
  id: "pc-ea-a01-expresion",
  etiqueta: "precalculo/expresion-algebraica",
  titulo: "Qué es una expresión algebraica",
  pantallas: [
    { C: P1Hueco, titulo: "Una cuenta con un hueco" },
    { C: P2TresX, titulo: "¿3x es lo mismo que 3\u00A0+\u00A0x?" },
    { C: P3Partes, titulo: "Las partes de una expresión" },
    { C: P4Ecuacion, titulo: "Expresión o ecuación" },
    { C: P5Clasifica, titulo: "¿Expresión o ecuación?" },
  ],
};

export default function A1Expresion(props) {
  return <Aprender rotulo="Expresiones algebraicas · A1" titulo={A1.titulo} etiqueta={A1.etiqueta} pantallas={A1.pantallas} {...props} />;
}
