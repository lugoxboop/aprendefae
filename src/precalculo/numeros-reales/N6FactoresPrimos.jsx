import { useEffect, useRef, useState } from "react";
import Aprender from "../comun/Aprender.jsx";
import PasoAPaso from "../comun/PasoAPaso.jsx";
import Expresion from "../comun/Expresion.jsx";
import { EntradaMate, Enunciado, Ficha, M, Q } from "../comun/piezas.jsx";
import { Banda } from "./N1Enteros.jsx";
import { AlaVista, Prediccion } from "./N4Jerarquia.jsx";
import { Kits } from "./N5Divisibilidad.jsx";
import "./numeros-reales.css";

/*
 * N6 · Descomposición en factores primos   concepto: precalculo/factores-primos   id: pc-nre-a06-factores-primos
 * Plan: temas/precalculo/numeros-reales/plan.md (N6). Subtema: divisibilidad. Bases: N5 (precalculo/divisibilidad).
 * Lo que confunde: dejar factores compuestos (60 = 4 · 15 «ya está»); creer que el árbol cambia el
 * resultado según cómo se empiece.
 * Formato: EJEMPLO RESUELTO QUE SE RETIRA con el árbol de factores (plan): primero un predice y
 * revela del error típico (problema antes de la explicación), luego el ejemplo completo de 60 con
 * autoexplicación, un simulador corto (cinco formas de empezar el árbol de 60, las mismas hojas:
 * la unicidad se VE), el ejemplo de 90 al que le falta un paso, el de 72 al que le faltan dos y
 * 150 solo.
 * Concreto (los 60 delegados de N5 en 4 mesas de 15) → dibujo (el árbol) → símbolos (60 = 2² · 3 · 5).
 * Los primos en rosa (.t-fac, plan §6: «factor primo / divisor»); los compuestos, en tinta neutra.
 * Regla 7: cada hijo del árbol SALE del nudo que lo contiene y viaja a su sitio; en la expresión, los
 * primos salen del número que partieron y los repetidos viajan a juntarse en la potencia.
 * El porqué de detenerse: un primo solo es 1 · él mismo; partirlo no da nada nuevo. El 1 no se escribe.
 * Respaldo: efecto del ejemplo resuelto (Sweller y Cooper, 1985) y su retirada gradual (Renkl y
 * Atkinson, 2003); autoexplicación (Chi y otros, 1994; Aleven y Koedinger, 2002); problema antes de la
 * explicación (Kapur, 2014); refutación del error típico (Kowalski y Taylor, 2009); varias rutas al
 * mismo resultado como prueba visual de unicidad (Zazkis y Campbell, 1996, documentan que los
 * estudiantes dudan de la unicidad de la descomposición).
 * Fidelidad: teorema fundamental de la aritmética, como en Gobran (sílabo FIGO201I). La revisión de lo
 * que se escribe la hace revisarPrimos (src/precalculo/comun/algebra.js), reutilizable en N7.
 */

/* Teclas para escribir productos de primos (abre el teclado numérico del celular). */
export const TECLAS_PRIMOS = [
  { v: "·", l: "·", a: "Por" }, { v: "²", l: "a²", a: "Al cuadrado" }, { v: "³", l: "a³", a: "Al cubo" },
  { v: "^", l: "aⁿ", a: "Elevado a" }, { v: "⌫", l: "⌫", a: "Borrar" },
];

const esPrimo = (n) => { if (n < 2) return false; for (let d = 2; d * d <= n; d++) if (n % d === 0) return false; return true; };

/* ── El árbol de factores. Datos: número (hoja) o [valor, izquierda, derecha]. ── */
function armar(d, prof = 0, k = "r") {
  if (typeof d === "number") return { v: d, prof, k, h: null };
  return { v: d[0], prof, k, h: [armar(d[1], prof + 1, k + "0"), armar(d[2], prof + 1, k + "1")] };
}
function hojas(n) { return n.h ? [...hojas(n.h[0]), ...hojas(n.h[1])] : [n]; }
function todos(n, padre = null) { return [{ n, padre }, ...(n.h ? [...todos(n.h[0], n), ...todos(n.h[1], n)] : [])]; }
export const profundidad = (d) => (typeof d === "number" ? 0 : 1 + Math.max(profundidad(d[1]), profundidad(d[2])));

export function Arbol({ datos, nivel, ancho = 300, titulo }) {
  const raiz = armar(datos);
  const H = hojas(raiz), D = profundidad(datos);
  const fila = D >= 3 ? 46 : 54, arriba = 24, R = 17;
  const pos = new Map();
  H.forEach((h, i) => pos.set(h.k, [((i + 0.5) * ancho) / H.length, arriba + h.prof * fila]));
  const ubicar = (n) => {
    if (!n.h) return pos.get(n.k);
    const a = ubicar(n.h[0]), b = ubicar(n.h[1]);
    const p = [(a[0] + b[0]) / 2, arriba + n.prof * fila]; pos.set(n.k, p); return p;
  };
  ubicar(raiz);
  const lista = todos(raiz);
  const visible = (n) => n.prof <= nivel;
  /* Un nudo escondido espera en el sitio de su padre visible más cercano: de ahí sale. */
  const donde = (k) => {
    const e = lista.find((x) => x.n.k === k);
    if (visible(e.n) || !e.padre) return pos.get(k);
    return donde(e.padre.k);
  };
  const hv = H.filter(visible);
  const terminado = nivel >= D;
  const alto = arriba + D * fila + R + 6;
  return (
    <svg className="nr-recta nr-arbol" viewBox={`0 0 ${ancho} ${alto}`} role="img"
      aria-label={titulo ?? `Árbol de factores de ${raiz.v}${terminado ? `: las hojas son ${H.map((h) => h.v).join(", ")}` : ""}`}>
      <g aria-hidden="true">
        {lista.filter((x) => x.padre).map(({ n, padre }) => {
          const [x1, y1] = pos.get(padre.k), [x2, y2] = pos.get(n.k);
          return <line key={"l" + n.k} x1={x1} y1={y1} x2={x2} y2={y2} className="nr-rama" data-ver={visible(n) ? "1" : "0"} />;
        })}
        {lista.map(({ n }) => {
          const [x, y] = donde(n.k);
          const primo = esPrimo(n.v);
          const hoja = !n.h || n.prof === nivel;
          return (
            <g key={n.k} className="nr-tesela nr-nudo" data-ver={visible(n) ? "1" : "0"} data-primo={primo ? "1" : "0"}
              data-abierto={hoja && !primo && visible(n) ? "1" : "0"} style={{ transform: `translate(${x}px, ${y}px)` }}>
              <circle r={R} />
              <text y="5" textAnchor="middle">{n.v}</text>
            </g>
          );
        })}
      </g>
      {terminado && hv.length > 0 && <desc>Todas las hojas son primas.</desc>}
    </svg>
  );
}

/* Partes de una expresión (claves estables: los términos viajan, no cambian de golpe). */
const t = (k, tex, extra = {}) => ({ k, tex, ...extra });
const op = (k, o) => ({ k, op: o });
const F = "fac";

/* ── P1 · ¿Ya terminó? (predice y revela el error típico: dejar compuestos) ── */
const P1_A = [t("n", "60"), op("eq", "="), t("a", "4"), op("x1", "·"), t("b", "15")];
const P1_B = [t("n", "60"), op("eq", "="), t("p1", "2", { rol: F, desde: "a" }), op("x1", "·"), t("p2", "2", { rol: F, desde: "a" }), op("x2", "·"), t("p3", "3", { rol: F, desde: "b" }), op("x3", "·"), t("p4", "5", { rol: F, desde: "b" })];

function P1Terminar({ listo }) {
  const q = Q("n6-q1");
  const [elegida, setElegida] = useState(false);
  const [partido, setPartido] = useState(false);
  return (
    <>
      <Enunciado q={q} />
      <Prediccion q={q} onElegir={() => setElegida(true)} />
      {elegida && (
        <AlaVista>
          <div className="pc-pizarra nr-escena">
            <Kits n={60} grupos={4} alto={74} titulo="60 delegados en 4 mesas de 15" />
            <p className="nr-cuenta">Como en N5: 60 = 4 · 15 es sentar 60 delegados en 4 mesas de 15.</p>
            <Arbol datos={[60, [4, 2, 2], [15, 3, 5]]} nivel={partido ? 2 : 1} />
            <Expresion partes={partido ? P1_B : P1_A} lectura={partido ? "60 igual a 2 por 2 por 3 por 5" : "60 igual a 4 por 15"} />
          </div>
          {!partido && <button type="button" className="pc-boton pc-boton-chico" onClick={() => { setPartido(true); setTimeout(listo, 900); }}>Partir el 4 y el 15</button>}
        </AlaVista>
      )}
      {partido && (
        <AlaVista>
          <Banda tipo="bien">Ahora todas las hojas son primas: 60 = 2 · 2 · 3 · 5. La descomposición termina cuando ningún factor se puede partir.</Banda>
        </AlaVista>
      )}
    </>
  );
}

/* ── P2 · El ejemplo completo: 60 empezando por 6 · 10 ──────────────── */
const PASOS_60 = [
  { nivel: 1, lectura: "60 igual a 6 por 10",
    partes: [t("n", "60"), op("eq", "="), t("a", "6"), op("x1", "·"), t("b", "10")],
    porque: "Se empieza con cualquier par que dé 60. Aquí, 6 · 10." },
  { nivel: 2, lectura: "60 igual a 2 por 3 por 2 por 5",
    partes: [t("n", "60"), op("eq", "="), t("p1", "2", { rol: F, desde: "a" }), op("x1", "·"), t("p2", "3", { rol: F, desde: "a" }), op("x2", "·"), t("p3", "2", { rol: F, desde: "b" }), op("x3", "·"), t("p4", "5", { rol: F, desde: "b" })],
    porque: "El 6 y el 10 se parten otra vez: 6 = 2 · 3 y 10 = 2 · 5.",
    pregunta: Q("n6-q2") },
  { nivel: 2, lectura: "60 igual a 2 por 2 por 3 por 5",
    partes: [t("n", "60"), op("eq", "="), t("p1", "2", { rol: F }), op("x1", "·"), t("p3", "2", { rol: F, hacia: "p1" }), op("x2", "·"), t("p2", "3", { rol: F }), op("x3", "·"), t("p4", "5", { rol: F })],
    porque: "Se ordenan de menor a mayor: así se leen y se comparan rápido." },
  { nivel: 2, lectura: "60 igual a 2 al cuadrado por 3 por 5",
    partes: [t("n", "60"), op("eq", "="), t("p1", "2^{2}", { rol: F }), op("x2", "·"), t("p2", "3", { rol: F }), op("x3", "·"), t("p4", "5", { rol: F })],
    porque: "El 2 aparece dos veces: 2 · 2 = 2². Esa es la descomposición de 60 en factores primos." },
];

function P2Ejemplo({ listo }) {
  const [i, setI] = useState(0);
  return (
    <>
      <p className="pc-contexto">Ejemplo resuelto: descomponer 60 en factores primos, empezando por otro par.</p>
      <div className="pc-pizarra nr-escena"><Arbol datos={[60, [6, 2, 3], [10, 2, 5]]} nivel={PASOS_60[i].nivel} /></div>
      <PasoAPaso pasos={PASOS_60} onPaso={setI} onFin={listo} />
    </>
  );
}

/* ── P3 · ¿Cambia si empiezo distinto? (simulador: cinco caminos, las mismas hojas) ── */
const INICIOS = [
  { id: "2·30", d: [60, 2, [30, 2, [15, 3, 5]]] },
  { id: "3·20", d: [60, 3, [20, [4, 2, 2], 5]] },
  { id: "4·15", d: [60, [4, 2, 2], [15, 3, 5]] },
  { id: "5·12", d: [60, 5, [12, 3, [4, 2, 2]]] },
  { id: "6·10", d: [60, [6, 2, 3], [10, 2, 5]] },
];

function P3Caminos({ listo }) {
  const q = Q("n6-q3");
  const [sel, setSel] = useState(null);
  const [predijo, setPredijo] = useState(false);
  const [nivel, setNivel] = useState(0);
  const [vistos, setVistos] = useState(() => new Set());
  const ini = INICIOS[sel ?? 0];
  const D = profundidad(ini.d);
  useEffect(() => {
    setNivel(0);
    if (sel == null) return undefined;
    const ts = Array.from({ length: D }, (_, k) => setTimeout(() => setNivel(k + 1), 250 + k * 750));
    const fin = setTimeout(() => setVistos((v) => { const s = new Set(v); s.add(sel); return s; }), 250 + D * 750);
    return () => { ts.forEach(clearTimeout); clearTimeout(fin); };
  }, [sel]); // eslint-disable-line react-hooks/exhaustive-deps
  useEffect(() => { if (vistos.size >= 3) listo(); }, [vistos.size >= 3]); // eslint-disable-line react-hooks/exhaustive-deps
  const hojasOrden = hojas(armar(ini.d)).map((h) => h.v).sort((a, b) => a - b);
  const completo = sel != null && nivel >= D;
  /* Las hojas quedan bajo la barra fija a 320: al completarse el árbol, se traen a la vista. */
  const hojasRef = useRef(null);
  useEffect(() => {
    if (!completo) return;
    const suave = window.matchMedia?.("(prefers-reduced-motion: no-preference)").matches;
    hojasRef.current?.scrollIntoView({ block: "nearest", behavior: suave ? "smooth" : "auto" });
  }, [completo, sel]);
  return (
    <>
      <Enunciado q={q} />
      <Prediccion q={q} onElegir={() => setPredijo(true)} />
      {predijo && <>
      <div className="nr-fichas nr-fichas-3" role="group" aria-label="Primer par">
        {INICIOS.map((x, k) => (
          <button key={x.id} type="button" className="pc-opcion nr-ficha" aria-pressed={sel === k} aria-label={`Empezar con ${x.id.replace("·", " por ")}`}
            onClick={() => setSel(k)}>{x.id.replace("·", " · ")}</button>
        ))}
      </div>
      <div className="pc-pizarra nr-escena" aria-live="polite">
        {sel == null ? <p className="nr-cuenta">Toca un par para empezar el árbol.</p> : <Arbol key={ini.id} datos={ini.d} nivel={nivel} />}
        <p ref={hojasRef} className="nr-cuenta nr-hojas" data-listo={completo ? "1" : "0"}>Hojas: <strong className="t-fac">{completo ? hojasOrden.join(" · ") : "…"}</strong></p>
      </div>
      <p className="pc-texto-2 pc-dato">Caminos probados: {vistos.size} de 5</p>
      </>}
      {vistos.size >= 3 && (
        <AlaVista>
          <Banda tipo="bien">Distinto camino, las mismas hojas: 60 = 2² · 3 · 5 siempre. Por eso se habla de «la» descomposición de 60: es única.</Banda>
          <Ficha titulo="Descomposición en factores primos"
            definicion={<>Teorema fundamental de la aritmética: todo entero mayor que 1 es primo o se escribe como producto de números primos, y esa descomposición es única, salvo el orden de los factores. Los primos que se repiten se escriben como potencia.</>}
            ejemplos={[
              { tex: "60 = \\htmlClass{t-fac}{2^2} \\cdot \\htmlClass{t-fac}{3} \\cdot \\htmlClass{t-fac}{5}", nota: "Con cualquier árbol sale lo mismo." },
              { tex: "45 = \\htmlClass{t-fac}{3^2} \\cdot \\htmlClass{t-fac}{5}", nota: "El 3 se repite: 3²." },
              { tex: "13 = \\htmlClass{t-fac}{13}", nota: "Un primo ya es su propia descomposición." },
            ]}
            contraejemplos={[
              { tex: "60 = 4 \\cdot 15", nota: "Da 60, pero 4 y 15 no son primos." },
              { tex: "60 = 1 \\cdot 2^2 \\cdot 3 \\cdot 5", nota: "El 1 no es primo: no se escribe." },
              { tex: "60 = 2 \\cdot 3 \\cdot 10", nota: "El 10 todavía se parte: 10 = 2 · 5." },
            ]} />
        </AlaVista>
      )}
    </>
  );
}

/* ── P4 · Te falta un paso: 90 = 9 · 10 ─────────────────────────────── */
const PASOS_90 = [
  { nivel: 1, lectura: "90 igual a 9 por 10",
    partes: [t("n", "90"), op("eq", "="), t("a", "9"), op("x1", "·"), t("b", "10")],
    porque: "Se empieza con un par que dé 90: 9 · 10. El paso que sigue te toca." },
  { nivel: 2, lectura: "90 igual a 2 por 3 por 3 por 5",
    partes: [t("n", "90"), op("eq", "="), t("p1", "2", { rol: F, desde: "b" }), op("x1", "·"), t("p2", "3", { rol: F, desde: "a" }), op("x2", "·"), t("p3", "3", { rol: F, desde: "a", hacia: "p2" }), op("x3", "·"), t("p4", "5", { rol: F, desde: "b" })],
    hueco: { q: Q("n6-q4"), teclas: TECLAS_PRIMOS, ejercicio: { primos: 90, alAcertar: "Bien: 9 = 3 · 3 y 10 = 2 · 5. Todas las hojas son primas." } },
    porque: "9 = 3 · 3 y 10 = 2 · 5. Ordenados de menor a mayor: 2 · 3 · 3 · 5." },
  { nivel: 2, lectura: "90 igual a 2 por 3 al cuadrado por 5",
    partes: [t("n", "90"), op("eq", "="), t("p1", "2", { rol: F }), op("x1", "·"), t("p2", "3^{2}", { rol: F }), op("x3", "·"), t("p4", "5", { rol: F })],
    porque: "El 3 aparece dos veces: 3 · 3 = 3²." },
];

const nivelDe = (pasos, e) => (e.hueco ? pasos[e.i - 1].nivel : pasos[e.i].nivel);

function P4UnPaso({ listo }) {
  const [e, setE] = useState({ i: 0, hueco: false });
  return (
    <>
      <div className="pc-pizarra nr-escena"><Arbol datos={[90, [9, 3, 3], [10, 2, 5]]} nivel={nivelDe(PASOS_90, e)} /></div>
      <PasoAPaso pasos={PASOS_90} onEstado={setE} onFin={listo} />
    </>
  );
}

/* ── P5 · Te faltan dos: 72 = 8 · 9 ─────────────────────────────────── */
const PASOS_72 = [
  { nivel: 1, lectura: "72 igual a 8 por 9",
    partes: [t("n", "72"), op("eq", "="), t("a", "8"), op("x1", "·"), t("b", "9")],
    porque: "72 = 8 · 9. Los dos pasos que siguen te tocan a ti." },
  { nivel: 3, lectura: "72 igual a 2 por 2 por 2 por 3 por 3",
    partes: [t("n", "72"), op("eq", "="), t("p1", "2", { rol: F, desde: "a" }), op("x1", "·"), t("p2", "2", { rol: F, desde: "a", hacia: "p1" }), op("x2", "·"), t("p3", "2", { rol: F, desde: "a", hacia: "p1" }), op("x3", "·"), t("p4", "3", { rol: F, desde: "b" }), op("x4", "·"), t("p5", "3", { rol: F, desde: "b", hacia: "p4" })],
    hueco: { q: Q("n6-q5"), teclas: TECLAS_PRIMOS, ejercicio: { primos: 72, alAcertar: "Bien: 8 = 2 · 4 = 2 · 2 · 2 y 9 = 3 · 3." } },
    porque: "El 8 se parte dos veces: 8 = 2 · 4 y 4 = 2 · 2. El 9, una: 9 = 3 · 3." },
  { nivel: 3, lectura: "72 igual a 2 al cubo por 3 al cuadrado",
    partes: [t("n", "72"), op("eq", "="), t("p1", "2^{3}", { rol: F }), op("x3", "·"), t("p4", "3^{2}", { rol: F })],
    hueco: { q: Q("n6-q6"), teclas: TECLAS_PRIMOS, ejercicio: { primos: 72, conPotencias: true, alAcertar: "Bien: tres veces el 2 es 2³ y dos veces el 3 es 3²." } },
    porque: "72 = 2³ · 3². El exponente cuenta cuántas veces está cada primo." },
];

function P5DosPasos({ listo }) {
  const [e, setE] = useState({ i: 0, hueco: false });
  return (
    <>
      <div className="pc-pizarra nr-escena"><Arbol datos={[72, [8, 2, [4, 2, 2]], [9, 3, 3]]} nivel={nivelDe(PASOS_72, e)} /></div>
      <PasoAPaso pasos={PASOS_72} onEstado={setE} onFin={listo} />
    </>
  );
}

/* ── P6 · Ahora tú solo: 150 ─────────────────────────────────────────── */
const SOLO = { primos: 150, conPotencias: true, alAcertar: "Bien: 150 = 2 · 3 · 5². Con cualquier árbol sale lo mismo." };

function P6Solo({ listo }) {
  const q = Q("n6-q7");
  const [bien, setBien] = useState(false);
  return (
    <>
      <EntradaMate q={q} ejercicio={SOLO} teclas={TECLAS_PRIMOS} etiqueta="La descomposición" placeholder="Ej.: 2 · 3²" onBien={() => { setBien(true); listo(); }} />
      {bien && (
        <AlaVista>
          <div className="pc-pizarra nr-escena">
            <Arbol datos={[150, [10, 2, 5], [15, 3, 5]]} nivel={2} titulo="Un árbol de 150: 10 por 15; las hojas son 2, 5, 3 y 5" />
            <div className="pc-expr"><M t="150 = \htmlClass{t-fac}{2} \cdot \htmlClass{t-fac}{3} \cdot \htmlClass{t-fac}{5^{2}}" /></div>
          </div>
        </AlaVista>
      )}
    </>
  );
}

export const N6 = {
  id: "pc-nre-a06-factores-primos",
  etiqueta: "precalculo/factores-primos",
  titulo: "Descomposición en factores primos",
  pantallas: [
    { C: P1Terminar, titulo: "¿Ya terminó?" },
    { C: P2Ejemplo, titulo: "El árbol de 60, paso a paso" },
    { C: P3Caminos, titulo: "¿Importa cómo empiezas?" },
    { C: P4UnPaso, titulo: "Te falta un paso" },
    { C: P5DosPasos, titulo: "Te faltan dos" },
    { C: P6Solo, titulo: "Ahora tú solo" },
  ],
};

export default function N6FactoresPrimos(props) {
  return <Aprender rotulo="Números reales · N6" titulo={N6.titulo} etiqueta={N6.etiqueta} pantallas={N6.pantallas} {...props} />;
}
