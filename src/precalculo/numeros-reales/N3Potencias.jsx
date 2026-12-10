import { useEffect, useRef, useState } from "react";
import Aprender from "../comun/Aprender.jsx";
import PasoAPaso from "../comun/PasoAPaso.jsx";
import { Enunciado, Ficha, M, Q, Stepper } from "../comun/piezas.jsx";
import { Banda } from "./N1Enteros.jsx";
import "./numeros-reales.css";

/*
 * N3 · Potenciación y radicación   concepto: precalculo/potencias-y-raices   id: pc-nre-a03-potencias
 * Plan: temas/precalculo/numeros-reales/plan.md (N3). Subtema: enteros-y-jerarquia.
 * Lo que confunde: 2³ = 6 (base por exponente), −3² = 9 (E-N3) y √(9 + 16) = 3 + 4 (E-N4).
 * Formato: predice y revela (2³) → simulador de rondas (la potencia es multiplicación
 * repetida) → ejemplo paso a paso de −3² con el término que se mueve (regla 7) →
 * simulador del cuadrado de baldosas (la raíz deshace el cuadrado) → predice y revela
 * de √(9 + 16) con las baldosas que VIAJAN al cuadrado de lado 5 + ficha.
 * Concreto (rumor que se reenvía; baldosas) → dibujo (rondas de puntos; cuadrado) →
 * símbolos, con el mismo color: base y lado cian (.t-lin), exponente ámbar (.t-cte),
 * el signo menos violeta (.t-cuad, como en N1–N2). Coral solo para error.
 * Respaldo: refutación de intuiciones falsas antes de la regla (Kowalski y Taylor,
 * 2009); problema antes de la explicación (Kapur, 2014); el error −3² con la
 * convención del exponente (Cangelosi et al., 2013, sobre los errores con el signo
 * menos); modelo de área para el cuadrado y la raíz (Fyfe, McNeil y Borjas, 2014).
 * Fidelidad: el rumor sale de UNA persona y cada quien reenvía a b personas NUEVAS:
 * en la ronda k lo reciben exactamente b^k. Las baldosas son fieles para cuadrados
 * de enteros positivos; la ficha da la definición general (raíz n-ésima, negativos).
 */

const B = (v) => `\\htmlClass{t-lin}{${v}}`; /* base / lado */
const X = (v) => `\\htmlClass{t-cte}{${v}}`; /* exponente */

function AlaVista({ children, bloque = "nearest" }) {
  const ref = useRef(null);
  useEffect(() => {
    const suave = window.matchMedia?.("(prefers-reduced-motion: no-preference)").matches;
    const t = setTimeout(() => ref.current?.scrollIntoView({ block: bloque, behavior: suave ? "smooth" : "auto" }), 60);
    return () => clearTimeout(t);
  }, [bloque]);
  return <div ref={ref} className="nr-banda nr-cierre">{children}</div>;
}

function Prediccion({ q, onElegir }) {
  const [elegida, setElegida] = useState(null);
  const op = elegida != null ? q.opciones[elegida] : null;
  return (
    <>
      <div className="pc-opciones" role="group" aria-label={q.pregunta}>
        {q.opciones.map((o, i) => (
          <button key={i} type="button" className="pc-opcion" aria-pressed={elegida === i} data-bien={o.bien ? "1" : "0"}
            onClick={() => { setElegida(i); onElegir?.(o); }}>{o.texto}</button>
        ))}
      </div>
      {op && <Banda tipo={op.bien ? "bien" : "casi"}>{op.devolucion}</Banda>}
    </>
  );
}

/* ── El dibujo de las rondas: una fila de puntos por ronda (b^k puntos en la ronda k) ── */
function Rondas({ base, rondas }) {
  const POR_LINEA = 14, D = 13, X0 = 66, R = 4.6, NUM = 30; /* NUM: columna aparte para la cifra */
  const filas = [{ k: 0, n: 1 }];
  for (let k = 1; k <= rondas; k++) filas.push({ k, n: base ** k });
  let y = 12;
  const pos = filas.map((f) => {
    const lineas = Math.ceil(f.n / POR_LINEA);
    const out = { ...f, y };
    y += lineas * D + 10;
    return out;
  });
  const H = y - 4;
  return (
    <svg className="nr-recta nr-rondas" viewBox={`0 0 ${X0 + POR_LINEA * D + NUM} ${H}`} role="img"
      aria-label={`Rondas del rumor: ${pos.slice(1).map((f) => `ronda ${f.k}, ${f.n} personas`).join("; ")}`}>
      {pos.map((f) => (
        <g key={f.k} className="nr-ronda" data-nueva={f.k === rondas && f.k > 0 ? "1" : undefined}>
          <text x="0" y={f.y + 4} className="nr-ronda-txt">{f.k === 0 ? "Publica" : `Ronda ${f.k}`}</text>
          {Array.from({ length: f.n }, (_, i) => (
            <circle key={i} cx={X0 + (i % POR_LINEA) * D + R} cy={f.y + Math.floor(i / POR_LINEA) * D} r={R}
              className={f.k === 0 ? "nr-persona-0" : "nr-persona"} />
          ))}
          {f.k > 0 && <text x={X0 + POR_LINEA * D + NUM} y={f.y + 4} textAnchor="end" className="nr-ronda-n">{f.n}</text>}
        </g>
      ))}
    </svg>
  );
}

/* ── P1 · Predice 2³ (problema antes de la explicación) ──────────── */
function P1Predice({ listo }) {
  const q = Q("n3-q1");
  return (
    <>
      <Enunciado q={q} datos={false} />
      <Prediccion q={q} onElegir={(o) => { if (o.bien) listo(); }} />
    </>
  );
}

/* ── P2 · La potencia es multiplicación repetida (simulador) ────── */
function P2Rondas({ listo }) {
  const [base, setBase] = useState(2);
  const [n, setN] = useState(1);
  const [visto, setVisto] = useState(false);
  const max = base === 2 ? 4 : 3;
  const cambiarN = (v) => { setN(v); if (base === 2 && v >= 3 && !visto) { setVisto(true); listo(); } };
  const cambiarBase = (v) => { setBase(v); if (n > (v === 2 ? 4 : 3)) setN(3); };
  const factores = Array.from({ length: n }, () => B(base)).join(" \\cdot ");
  const desarrollo = n === 1 ? "" : ` = \\underbrace{${factores}}_{${X(`${n}\\text{ factores}`)}}`;
  return (
    <>
      <p className="pc-contexto">Cada quien reenvía el rumor a {base} personas nuevas. Sube las rondas y mira cuántas lo reciben.</p>
      <div className="pc-pizarra nr-escena">
        <Rondas base={base} rondas={n} />
        <div className="pc-expr nr-potencia"><M t={`${B(base)}^{${X(n)}}${desarrollo} = ${base ** n}`} /></div>
      </div>
      <div className="nr-dos-controles">
        <Stepper nombre="las rondas" etiqueta={<>Rondas <span className="t-cte">(exponente)</span></>} valor={n} min={1} max={max} onCambio={cambiarN} />
        <Stepper nombre="los reenvíos" etiqueta={<>Reenvía a <span className="t-lin">(base)</span></>} valor={base} min={2} max={3} onCambio={cambiarBase} />
      </div>
      {!visto && <p className="pc-texto-2 nr-pista">Con base 2, sube las rondas hasta 3.</p>}
      {visto && (
        <Banda tipo="bien">
          El exponente cuenta cuántas veces se multiplica la base: <span className="nr-nowrap"><M t={`${B(base)}^{${X(3)}} = ${B(base)} \\cdot ${B(base)} \\cdot ${B(base)} = ${base ** 3}`} /></span>, no <span className="nr-nowrap"><M t={`${B(base)} \\cdot ${X(3)} = ${base * 3}`} /></span>.
        </Banda>
      )}
    </>
  );
}

/* ── P3 · ¿A quién toca el exponente? −3² (el término se mueve) ─── */
const POT = (v) => `${B(v)}^{${X(2)}}`;
const PASOS_MENOS = [
  { partes: [{ k: "m", op: "-", rol: "cuad" }, { k: "b", tex: POT(3) }], lectura: "menos tres al cuadrado",
    porque: "El exponente eleva solo lo que tiene pegado: el 3. El menos queda por fuera, esperando." },
  { partes: [{ k: "m", op: "-", rol: "cuad" }, { k: "pa", op: "(" }, { k: "b", tex: B(3) }, { k: "x", op: "·" }, { k: "b2", tex: B(3), desde: "b" }, { k: "pc", op: ")" }],
    lectura: "menos, tres por tres", porque: "El cuadrado de 3 es 3 · 3. El menos sigue afuera del producto." },
  { partes: [{ k: "m", op: "-", rol: "cuad" }, { k: "r", tex: "9" }], lectura: "menos nueve",
    porque: "3 · 3 = 9 y el menos se pone al final: −3² = −9.", pregunta: Q("n3-q3") },
];

function P3Signo({ listo }) {
  const q = Q("n3-q2");
  const [elegida, setElegida] = useState(false);
  const [fin, setFin] = useState(false);
  return (
    <>
      <Enunciado q={q} datos={false}>
        <div className="pc-pizarra pc-datos"><div className="pc-expr"><M t={`\\htmlClass{t-cuad}{-}${POT(3)}`} /></div></div>
      </Enunciado>
      <Prediccion q={q} onElegir={() => setElegida(true)} />
      {elegida && <AlaVista bloque="end"><PasoAPaso key="menos" pasos={PASOS_MENOS} onFin={() => { setFin(true); listo(); }} /></AlaVista>}
      {fin && (
        <AlaVista>
          <div className="pc-pizarra nr-comparar">
            <div><M t={`\\htmlClass{t-cuad}{-}${POT(3)} = \\htmlClass{t-cuad}{-}(${B(3)} \\cdot ${B(3)}) = -9`} /></div>
            <div><M t={`(\\htmlClass{t-cuad}{-3})^{${X(2)}} = (\\htmlClass{t-cuad}{-3}) \\cdot (\\htmlClass{t-cuad}{-3}) = 9`} /></div>
          </div>
          <Banda tipo="bien">El paréntesis decide qué es la base. Sin paréntesis, el exponente eleva solo el número; con paréntesis, eleva también el signo.</Banda>
        </AlaVista>
      )}
    </>
  );
}

/* ── Un cuadrado de baldosas (lado × lado) ─────────────────────── */
function Cuadrado({ lado }) {
  const T = 150, u = T / 7, G = 1.5, ox = (T - lado * u) / 2;
  return (
    <svg className="nr-recta nr-cuadrado" viewBox={`-26 -24 ${T + 34} ${T + 30}`} role="img"
      aria-label={`Cuadrado de lado ${lado}: ${lado * lado} baldosas`}>
      <line x1={ox} x2={ox + lado * u} y1={-10} y2={-10} className="nr-lado nr-lado-lin" />
      <text x={ox + (lado * u) / 2} y={-16} textAnchor="middle" className="nr-lado-txt nr-lin">{lado}</text>
      <line x1={ox - 10} x2={ox - 10} y1={0} y2={lado * u} className="nr-lado nr-lado-lin" />
      <text x={ox - 16} y={(lado * u) / 2 + 5} textAnchor="end" className="nr-lado-txt nr-lin">{lado}</text>
      {Array.from({ length: lado * lado }, (_, i) => (
        <rect key={`${lado}-${i}`} className="nr-baldosa" x={ox + (i % lado) * u + G / 2} y={Math.floor(i / lado) * u + G / 2} width={u - G} height={u - G} rx="2" />
      ))}
    </svg>
  );
}

/* ── P4 · La raíz deshace el cuadrado (simulador) ──────────────── */
function P4Raiz({ listo }) {
  const q = Q("n3-q5");
  const [lado, setLado] = useState(2);
  const [visto, setVisto] = useState(false);
  const cambiar = (v) => { setLado(v); if (v === 5 && !visto) { setVisto(true); listo(); } };
  const A = lado * lado;
  return (
    <>
      <Enunciado q={q} datos={false} />
      <Stepper nombre="el lado" etiqueta={<>Lado <span className="t-lin">(base)</span></>} valor={lado} min={1} max={7} onCambio={cambiar} />
      {!visto && <p className="pc-texto-2 nr-pista">Busca el lado con el que se usan las 25 baldosas.</p>}
      <div className="pc-pizarra nr-escena">
        <Cuadrado lado={lado} />
        <div className="pc-expr nr-potencia"><M t={`${B(lado)}^{${X(2)}} = ${A} \\quad\\Longleftrightarrow\\quad \\sqrt{${A}} = ${B(lado)}`} /></div>
      </div>
      {visto && (
        <Banda tipo="bien">
          Elevar al cuadrado va del lado a las baldosas; la raíz cuadrada va de las baldosas al lado. <span className="nr-nowrap"><M t={`\\sqrt{25} = ${B(5)}`} /></span> porque <span className="nr-nowrap"><M t={`${B(5)}^{${X(2)}} = 25`} /></span>.
        </Banda>
      )}
    </>
  );
}

/* ── Las baldosas de 9 y 16 viajan a un solo cuadrado de lado 5 ─── */
/* Antes: un cuadrado de 3 × 3 (cian) + uno de 4 × 4 (ámbar). Después: el de 4 × 4
 * queda en la esquina y las 9 cian forman la «L» que lo completa a 5 × 5. */
const U = 15;
function Juntar({ junto }) {
  const cian = [], ambar = [];
  for (let i = 0; i < 9; i++) cian.push({ antes: [6 + (i % 3) * U, 22 + Math.floor(i / 3) * U] });
  for (let i = 0; i < 16; i++) ambar.push({ antes: [86 + (i % 4) * U, 7 + Math.floor(i / 4) * U] });
  /* después: 5 × 5 centrado; ámbar en la esquina 4 × 4, cian en la columna 5 y la fila 5 */
  const ox = 42, oy = 0; /* centrado en el ancho de 160 */
  ambar.forEach((t, i) => { t.despues = [ox + (i % 4) * U, oy + Math.floor(i / 4) * U]; });
  const L = [];
  for (let f = 0; f < 5; f++) L.push([ox + 4 * U, oy + f * U]);
  for (let c = 0; c < 4; c++) L.push([ox + c * U, oy + 4 * U]);
  cian.forEach((t, i) => { t.despues = L[i]; });
  const tesela = (t, i, cls) => {
    const [x, y] = junto ? t.despues : t.antes;
    return (
      <g key={cls + i} className="nr-tesela" style={{ transform: `translate(${x}px, ${y}px)`, transitionDelay: `${i * 22}ms` }}>
        <rect className={cls} width={U - 1.5} height={U - 1.5} rx="2" />
      </g>
    );
  };
  return (
    <svg className="nr-recta nr-juntar" viewBox="0 -18 160 96" role="img"
      aria-label={junto ? "Las 9 y las 16 baldosas forman un solo cuadrado de lado 5" : "Un cuadrado de 9 baldosas (lado 3) y otro de 16 (lado 4)"}>
      <text x="72" y="45" textAnchor="middle" className="nr-mas" style={{ opacity: junto ? 0 : 1 }}>+</text>
      {!junto && <text x="28" y="14" textAnchor="middle" className="nr-lado-txt nr-lin">3</text>}
      {!junto && <text x="115" y="0" textAnchor="middle" className="nr-lado-txt nr-ink">4</text>}
      {junto && <text x={42 + 2.5 * U} y="-6" textAnchor="middle" className="nr-lado-txt nr-ink">5</text>}
      {cian.map((t, i) => tesela(t, i, "nr-b-lin"))}
      {ambar.map((t, i) => tesela(t, i, "nr-b-gris"))}
    </svg>
  );
}

/* ── P5 · √(9 + 16): predice y revela, con las baldosas que viajan ── */
function P5Suma({ listo }) {
  const q = Q("n3-q4");
  const [elegida, setElegida] = useState(false);
  const [junto, setJunto] = useState(false);
  return (
    <>
      <Enunciado q={q} datos={false}>
        <div className="pc-pizarra pc-datos"><div className="pc-expr"><M t="\sqrt{\htmlClass{t-lin}{9} + 16}" /></div></div>
      </Enunciado>
      <Prediccion q={q} onElegir={() => setElegida(true)} />
      {elegida && (
        <AlaVista>
          <div className="pc-pizarra nr-escena">
            <Juntar junto={junto} />
            <div className="pc-expr nr-potencia">
              <M t={junto ? `\\sqrt{\\htmlClass{t-lin}{9} + 16} = \\sqrt{25} = 5` : `\\htmlClass{t-lin}{9} + 16 = 25 \\text{ baldosas}`} />
            </div>
          </div>
          {!junto && <button type="button" className="pc-boton pc-boton-chico" onClick={() => { setJunto(true); setTimeout(listo, 900); }}>Juntar las baldosas</button>}
        </AlaVista>
      )}
      {junto && (
        <AlaVista>
          <Banda tipo="bien">Las 25 baldosas arman un cuadrado de lado 5, no de 7: uno de lado 7 tendría 49. La raíz no se reparte en una suma: primero se suma lo de adentro.</Banda>
          <Ficha titulo="Potenciación y radicación"
            definicion={<>Si <M t="n" /> es un entero positivo, <M t={`${B("a")}^{${X("n")}} = ${B("a")} \\cdot ${B("a")} \\cdots ${B("a")}`} /> (<M t={X("n")} /> factores): <M t={B("a")} /> es la base y <M t={X("n")} /> el exponente. <M t="\sqrt{a} = b" /> significa <M t="b^2 = a" /> con <M t="b \geq 0" />; <M t="\sqrt[n]{a} = b" /> significa <M t="b^n = a" />.</>}
            ejemplos={[
              { tex: `${B(2)}^{${X(3)}} = 2 \\cdot 2 \\cdot 2 = 8`, nota: "Tres factores iguales a 2." },
              { tex: `(-3)^{${X(2)}} = (-3)(-3) = 9`, nota: "Con paréntesis, la base es −3." },
              { tex: `\\sqrt{25} = 5`, nota: "Porque 5² = 25 y 5 ≥ 0." },
              { tex: `\\sqrt[3]{-8} = -2`, nota: "Porque (−2)³ = −8: la raíz cúbica sí acepta negativos." },
            ]}
            contraejemplos={[
              { tex: `${B(2)}^{${X(3)}} = 6`, nota: "Falso: eso es 2 · 3." },
              { tex: `-3^{${X(2)}} = 9`, nota: "Falso: sin paréntesis el exponente eleva solo el 3; −3² = −9." },
              { tex: `\\sqrt{9 + 16} = 3 + 4`, nota: "Falso: la raíz no se reparte en una suma; √25 = 5." },
              { tex: `\\sqrt{-4}`, nota: "No es un número real: ningún real al cuadrado da negativo." },
            ]} />
        </AlaVista>
      )}
    </>
  );
}

export const N3 = {
  id: "pc-nre-a03-potencias",
  etiqueta: "precalculo/potencias-y-raices",
  titulo: "Potenciación y radicación",
  pantallas: [
    { C: P1Predice, titulo: "Predice" },
    { C: P2Rondas, titulo: "Potencia: multiplicar varias veces" },
    { C: P3Signo, titulo: "¿Qué eleva el exponente?" },
    { C: P4Raiz, titulo: "La raíz deshace el cuadrado" },
    { C: P5Suma, titulo: "La raíz de una suma" },
  ],
};

export default function N3Potencias(props) {
  return <Aprender rotulo="Números reales · N3" titulo={N3.titulo} etiqueta={N3.etiqueta} pantallas={N3.pantallas} {...props} />;
}
