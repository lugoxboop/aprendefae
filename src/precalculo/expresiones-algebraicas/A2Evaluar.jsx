import { useEffect, useState } from "react";
import Aprender from "../comun/Aprender.jsx";
import Mascota from "../../components/Mascota.jsx";
import { Autoexplicacion, EntradaMate, Enunciado, Ficha, M, Q, Stepper } from "../comun/piezas.jsx";
import { AlaVista } from "../numeros-reales/N4Jerarquia.jsx";
import { Prediccion } from "./A1Expresion.jsx";
import "../numeros-reales/numeros-reales.css";
import "./expresiones-algebraicas.css";

/*
 * A2 · Evaluar una expresión   concepto: precalculo/evaluar-expresion   id: pc-ea-a02-evaluar
 * Plan: temas/precalculo/expresiones-algebraicas/plan.md (A2). Subtema: expresiones (sesión 7).
 * Bases: A1 (precalculo/expresion-algebraica), T1 N2 (operaciones con signos), T1 N4 (jerarquía).
 * Idea: evaluar es poner el número en el hueco de la letra, CON PARÉNTESIS, y hacer la cuenta con la jerarquía.
 * Lo que confunde (plan, E-A2): −x² con x = −3 da 9; 2x con x = 5 da 25 (el número pegado se lee como cifra);
 *   el menos de un número negativo se lee como resta si entra sin paréntesis.
 * Formato (plan): SIMULADOR con d y p: el número entra al hueco (se mueve, regla 7) y el costo se recalcula.
 *   P1 simulador: costo de una salida de campo = 60d + 90p + 200; el número cae en su hueco, con paréntesis.
 *   P2 predice y revela: 4x − 1 con x = −2 escrito sin paréntesis («4 − 2 − 1») y, con x = 5, pegado («45 − 1»).
 *   P3 predice y revela de E-A2: −x² con x = −4; la potencia va antes que el menos de afuera; contraste (−x)².
 *   P4 ejemplo resuelto que se retira (regla 3): 2x² − 3x + 1 completo con x = 3, falta el último paso con
 *      x = −1, solo con x = −2 + la ficha.
 * Concreto (la salida de campo de la oficina) → dibujo (los huecos) → símbolos, con el mismo color:
 *   x² violeta (.t-cuad), término con x cian (.t-lin), constante ámbar (.t-cte) — plan §6. En P1, d cian y
 *   p violeta, como en el Hacer h01 de Gen (no hay x² en esa pantalla).
 * Mascota (plan §6): el zorro arma el presupuesto (P1). Es fiel: solo anota la cuenta.
 * Historia común con Gen (oficina de cooperación, cifras inventadas). Números distintos de h01
 * (850d + 1 200p + 3 000; 2x² con 5; −x² con −3) y de h10 (3x² − x con −2), para no adelantar respuestas.
 * Respaldo: simulación con manipulación directa (de Jong y van Joolingen, 1998); predecir y ver refutada la
 * intuición (Kowalski y Taylor, 2009); efecto del ejemplo resuelto y su retirada gradual (Sweller y Cooper,
 * 1985; Renkl y Atkinson, 2003); autoexplicación con menú (Aleven y Koedinger, 2002); señalización con el
 * mismo color (Mayer, 2009).
 * Fidelidad: Stewart, Redlin y Watson, Precálculo 6.ª ed., §1.3 (valor de una expresión: se sustituye la
 * variable por el número); §1.2 (−3² = −9 y (−3)² = 9); sílabo FIGO201I, sesión 7.
 */

const miles = (n) => (n >= 1000 ? `${Math.floor(n / 1000)} ${String(n % 1000).padStart(3, "0")}` : String(n));
const neg = (n) => (n < 0 ? `-${-n}` : String(n));
const txt = (n) => (n < 0 ? `−${-n}` : String(n));

/* ── P1 · El número entra al hueco (simulador) ────────────────────── */
function Hueco({ valor, rol, letra }) {
  return <span key={valor} className={`ea-hueco ea-hueco-num t-${rol}`} data-rol={rol} aria-label={`${letra} vale ${valor}`}>({valor})</span>;
}
function P1Salida({ listo }) {
  const [d, setD] = useState(3);
  const [p, setP] = useState(2);
  const [cambios, setCambios] = useState(0);
  const preguntar = cambios >= 3;
  const cd = 60 * d, cp = 90 * p, total = cd + cp + 200;
  return (
    <>
      <div className="pc-fila-mascota">
        <Mascota especie="zorro" puestos={["gorra"]} tamano={110} animo="tranquila" titulo="Teo, el zorro que lleva las cuentas de la oficina" />
        <p className="pc-globo">Salida de campo: 60 mil por día de bus, 90 mil por persona y 200 mil del permiso. Cifras inventadas.</p>
      </div>
      <div className="pc-pizarra ea-cuenta" aria-live="polite">
        <span className="pc-rotulo">Costo, en miles de pesos</span>
        <p className="ea-linea ea-receta">
          <span className="t-lin">60<span className="ea-hueco ea-x">d</span></span><span>+</span>
          <span className="t-cuad">90<span className="ea-hueco ea-x ea-x-p">p</span></span><span>+</span>
          <span className="t-cte">200</span>
        </p>
        <p className="ea-linea">
          <span className="t-lin">60·<Hueco valor={d} rol="lin" letra="d" /></span><span>+</span>
          <span className="t-cuad">90·<Hueco valor={p} rol="cuad" letra="p" /></span><span>+</span>
          <span className="t-cte">200</span>
        </p>
        <p className="ea-linea ea-res" key={`${d}-${p}`}>
          <span>=</span><span className="t-lin">{miles(cd)}</span><span>+</span><span className="t-cuad">{miles(cp)}</span><span>+</span><span className="t-cte">200</span>
          <span>=</span><strong>{miles(total)}</strong>
        </p>
      </div>
      <div className="ea-dos-controles">
        <Stepper nombre="días" etiqueta={<>Días, <M t="d" /></>} valor={d} min={1} max={6} onCambio={(v) => { setD(v); setCambios((c) => c + 1); }} />
        <Stepper nombre="personas" etiqueta={<>Personas, <M t="p" /></>} valor={p} min={1} max={8} onCambio={(v) => { setP(v); setCambios((c) => c + 1); }} />
      </div>
      {!preguntar && <p className="pc-texto-2">Cambia los días y las personas con los botones y mira cómo entra cada número a su hueco.</p>}
      {preguntar && (
        <AlaVista>
          <p className="pc-porque"><strong>Evaluar</strong> es poner cada número en el hueco de su letra, entre paréntesis, y hacer la cuenta: primero los productos, después las sumas.</p>
          <EntradaMate q={Q("ea2-q1")} datos={false} teclas={false} etiqueta="El costo, en miles" placeholder="Escribe el número" ejercicio={COSTO} onBien={listo} />
        </AlaVista>
      )}
    </>
  );
}
const COSTO = {
  respuesta: "1580", pideFactorizada: false, sinOperar: "[+*/^()]|.-",
  mensajeSinOperar: "Es la cuenta bien armada. Termínala: escribe solo el número.",
  alAcertar: "Eso. Con d = 8 y p = 10: 480 + 900 + 200 = 1 580 mil pesos.",
  errores: [
    { expresion: "1520", codigo: "E-A2c", mensaje: "Cambiaste los huecos: el 8 va en d (días) y el 10 en p (personas). 60 · (8) + 90 · (10) + 200." },
    { expresion: "1380", codigo: "E-A2d", mensaje: "Te faltan los 200 del permiso: van en toda salida, también en esta." },
    { expresion: "1.58", codigo: "E-A2e", mensaje: "Escribe el número sin punto de miles: 1580." },
  ],
};

/* ── P2 · ¿Para qué el paréntesis? (predice y revela) ─────────────── */
/* Lectura «sin paréntesis ni ·»: el número se pega al 4. Negativo → su menos se lee como resta; positivo → cifra. */
const pegado = (x) => (x < 0 ? { tex: `4 - ${-x} - 1`, val: 4 - -x - 1 } : { tex: `4${x} - 1`, val: Number(`4${x}`) - 1 });
function P2Parentesis({ listo }) {
  const q = Q("ea2-q2");
  const [op, setOp] = useState(null);
  const [x, setX] = useState(-2);
  const [vistos, setVistos] = useState(() => new Set([-2]));
  const mal = pegado(x), bien = 4 * x - 1;
  useEffect(() => { if (op && vistos.size >= 3 && [...vistos].some((v) => v > 0)) listo(); }, [op, vistos]); // eslint-disable-line react-hooks/exhaustive-deps
  return (
    <>
      <Enunciado q={q} datos={false} />
      <Prediccion q={q} onElegir={setOp} />
      {op && (
        <AlaVista>
          <div className="pc-pizarra ea-compara" aria-live="polite">
            <div className="ea-fila-comp ea-fila-mal">
              <span className="pc-rotulo">Sin paréntesis ni ·</span>
              <span className="ea-linea"><M t={mal.tex} /> <span className="ea-igual">=</span> <strong>{txt(mal.val)}</strong> <span className="ea-tache" aria-label="mal">✗</span></span>
            </div>
            <div className="ea-fila-comp" data-cumple="1">
              <span className="pc-rotulo">Con paréntesis y ·</span>
              <span className="ea-linea"><span className="t-lin">4·<Hueco valor={txt(x)} rol="lin" letra="x" /></span> − <span className="t-cte">1</span> <span className="ea-igual">=</span> <strong>{txt(bien)}</strong> <span className="ea-veredicto">✓</span></span>
            </div>
          </div>
          <Stepper nombre="x" etiqueta={<>Valor de <M t="x" /></>} valor={x} min={-3} max={5} formato={txt} onCambio={(v) => { setX(v); setVistos((s) => new Set(s).add(v)); }} />
          {!(vistos.size >= 3 && [...vistos].some((v) => v > 0)) && <p className="pc-texto-2">Sube x hasta un número positivo, como 5, y mira la primera fila.</p>}
          <p className="pc-porque">El número entra con su paréntesis y con el ·: <M t="4\cdot(-2)" />. Sin paréntesis, el menos se lee como resta; sin el ·, el 4 y el 5 se leen como 45.</p>
        </AlaVista>
      )}
    </>
  );
}

/* ── P3 · −x² con x = −4 (predice y revela, E-A2) ─────────────────── */
const PASOS_P3 = [
  { tex: "-x^2", nota: "La receta: menos x al cuadrado." },
  { tex: "-(-4)^2", nota: "El −4 entra al hueco con su paréntesis." },
  { tex: "-(16)", nota: "Primero la potencia: (−4)² = (−4)(−4) = 16." },
  { tex: "-16", nota: "Después, el menos de afuera: −16." },
];
function P3MenosCuadrado({ listo }) {
  const q = Q("ea2-q3");
  const [op, setOp] = useState(null);
  const [ver, setVer] = useState(false);
  useEffect(() => { if (!op) return undefined; const t = setTimeout(() => setVer(true), 1900); return () => clearTimeout(t); }, [op]);
  return (
    <>
      <Enunciado q={q} datos={false} />
      <Prediccion q={q} onElegir={setOp} />
      {op && (
        <div className="pc-pizarra ea-escalera" aria-label="Evaluación paso a paso">
          {PASOS_P3.map((s, i) => (
            <div key={i} className="ea-escalon" style={{ animationDelay: `${i * 380}ms` }}>
              <span className="ea-escalon-tex t-cuad"><M t={s.tex} /></span>
              <small>{s.nota}</small>
            </div>
          ))}
          <div className="ea-escalon ea-contraste" style={{ animationDelay: "1600ms" }}>
            <span className="ea-escalon-tex"><M t="(-x)^2 \;\to\; (4)^2 = 16" /></span>
            <small>Distinta receta: aquí el menos está dentro del paréntesis.</small>
          </div>
        </div>
      )}
      {ver && <AlaVista><Autoexplicacion q={Q("ea2-q4")} datos={false} onBien={listo} /></AlaVista>}
    </>
  );
}

/* ── P4 · Ejemplo que se retira + ficha ───────────────────────────── */
/* 2x² − 3x + 1: x² violeta, x cian, constante ámbar. */
const FILA1 = [
  "\\htmlClass{t-cuad}{2\\cdot(3)^2} - \\htmlClass{t-lin}{3\\cdot(3)} + \\htmlClass{t-cte}{1}",
  "= \\htmlClass{t-cuad}{2\\cdot 9} - \\htmlClass{t-lin}{9} + \\htmlClass{t-cte}{1}",
  "= \\htmlClass{t-cuad}{18} - \\htmlClass{t-lin}{9} + \\htmlClass{t-cte}{1} = 10",
];
const FILA2 = [
  "\\htmlClass{t-cuad}{2\\cdot(-1)^2} - \\htmlClass{t-lin}{3\\cdot(-1)} + \\htmlClass{t-cte}{1}",
  "= \\htmlClass{t-cuad}{2\\cdot 1} - \\htmlClass{t-lin}{(-3)} + \\htmlClass{t-cte}{1}",
  "= \\htmlClass{t-cuad}{2} + \\htmlClass{t-lin}{3} + \\htmlClass{t-cte}{1} = \\;?",
];
const SEGUNDO = {
  respuesta: "6", pideFactorizada: false, sinOperar: "[+*/^()x]|.-",
  alAcertar: "Eso: 2 + 3 + 1 = 6. Restar −3 es sumar 3.",
  errores: [
    { expresion: "0", codigo: "E-A2f", mensaje: "−3 · (−1) es menos por menos: +3. Mira la segunda línea: 2 − (−3) + 1 = 2 + 3 + 1." },
    { expresion: "2", codigo: "E-A2", mensaje: "(−1)² = (−1)(−1) = 1, positivo: el primer término vale 2 · 1 = 2, no −2." },
  ],
};
const TERCERO = {
  respuesta: "15", pideFactorizada: false, sinOperar: "[+*/^()x]|.-",
  alAcertar: "Eso. (−2)² = 4 y −3 · (−2) = +6. Queda 8 + 6 + 1 = 15.",
  errores: [
    { expresion: "-1", codigo: "E-A2", mensaje: "(−2)² es (−2)(−2) = 4, positivo. Así 2 · (−2)² = 8, no −8." },
    { expresion: "3", codigo: "E-A2f", mensaje: "−3 · (−2) es menos por menos: +6, no −6." },
    { expresion: "23", codigo: "E-A2g", mensaje: "El cuadrado es solo de x: 2 · (−2)² = 2 · 4 = 8. No se eleva el 2 · (−2)." },
  ],
};
function P4Retira({ listo }) {
  const [paso, setPaso] = useState(0); /* 0: falta la fila 2 · 1: falta la fila 3 · 2: listo */
  useEffect(() => { if (paso === 2) listo(); }, [paso]); // eslint-disable-line react-hooks/exhaustive-deps
  return (
    <>
      <p className="pc-texto">La misma receta, <M t="\htmlClass{t-cuad}{2x^2} - \htmlClass{t-lin}{3x} + \htmlClass{t-cte}{1}" />, con tres valores de <M t="x" />. Cada vez se resuelve menos y haces más tú.</p>
      <div className="pc-pizarra ea-ejemplo">
        <span className="pc-rotulo">1 · Resuelto, con <span className="ea-simb"><M t="x = 3" /></span></span>
        {FILA1.map((t, i) => <div key={i} className="ea-ej-linea"><M t={t} /></div>)}
      </div>
      <div className="pc-pizarra ea-ejemplo">
        <span className="pc-rotulo">2 · Falta el último paso, con <span className="ea-simb"><M t="x = -1" /></span></span>
        {FILA2.map((t, i) => <div key={i} className="ea-ej-linea"><M t={t} /></div>)}
        <EntradaMate q={Q("ea2-q5")} datos={false} teclas={false} etiqueta="El valor" placeholder="Escribe el número" ejercicio={SEGUNDO} onBien={() => setTimeout(() => setPaso((p) => Math.max(p, 1)), 900)} />
      </div>
      {paso >= 1 && (
        <AlaVista>
          <div className="pc-pizarra ea-ejemplo">
            <span className="pc-rotulo">3 · Tú solo, con <span className="ea-simb"><M t="x = -2" /></span></span>
            <EntradaMate q={Q("ea2-q6")} datos={false} teclas={false} etiqueta="El valor" placeholder="Escribe el número" ejercicio={TERCERO} onBien={() => setTimeout(() => setPaso(2), 900)} />
          </div>
        </AlaVista>
      )}
      {paso === 2 && (
        <AlaVista>
          <Ficha titulo="Evaluar una expresión" boton="Ver la ficha: evaluar una expresión"
            definicion={<>El <strong>valor</strong> de una expresión algebraica para un número es lo que da la cuenta al <strong>sustituir</strong> la variable por ese número. Se sustituye entre paréntesis y se opera con la jerarquía: potencias, luego productos y cocientes, luego sumas y restas.</>}
            ejemplos={[
              { tex: "60d + 90p + 200,\\; d = 3,\\; p = 2", nota: "60 · (3) + 90 · (2) + 200 = 560." },
              { tex: "-x^2,\\; x = -4", nota: "−(−4)² = −16: la potencia va antes que el menos de afuera." },
              { tex: "(-x)^2,\\; x = -4", nota: "(4)² = 16: aquí el menos está dentro del paréntesis." },
            ]}
            contraejemplos={[
              { tex: "4x - 1,\\; x = -2 \\;\\to\\; 4 - 2 - 1", nota: "Sin paréntesis, el menos se lee como resta. Es 4 · (−2) − 1 = −9." },
              { tex: "2x,\\; x = 5 \\;\\to\\; 25", nota: "Pegado, el 5 se lee como cifra. Es 2 · (5) = 10." },
            ]} />
        </AlaVista>
      )}
    </>
  );
}

export const A2 = {
  id: "pc-ea-a02-evaluar",
  etiqueta: "precalculo/evaluar-expresion",
  titulo: "Evaluar una expresión",
  pantallas: [
    { C: P1Salida, titulo: "El número entra al hueco" },
    { C: P2Parentesis, titulo: "¿Para qué el paréntesis?" },
    { C: P3MenosCuadrado, titulo: "−x² con x = −4" },
    { C: P4Retira, titulo: "Ahora evalúas tú" },
  ],
};

export default function A2Evaluar(props) {
  return <Aprender rotulo="Expresiones algebraicas · A2" titulo={A2.titulo} etiqueta={A2.etiqueta} pantallas={A2.pantallas} {...props} />;
}
