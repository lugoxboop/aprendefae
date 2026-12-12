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
 * A4 · Términos semejantes   concepto: precalculo/terminos-semejantes   id: pc-ea-a04-semejantes
 * Plan: temas/precalculo/expresiones-algebraicas/plan.md (A4). Subtema: suma-resta-polinomios (sesión 8).
 * Bases: A3 (precalculo/polinomio); T1 N14 (distributiva) para el porqué de P3.
 * Idea: dos términos son semejantes si tienen la misma parte con letras (las mismas letras con los mismos
 *   exponentes); solo esos se juntan, sumando los coeficientes y copiando la parte con letras.
 * Lo que confunde (plan): 3x + 2x² = 5x³ (E-A4); 2x + 3y = 5xy (E-A3).
 * Formato (plan): PREDICE Y REVELA + SIMULADOR de fichas; la prueba de equivalencia separa las expresiones
 *   si se mezclan piezas distintas.
 *   P1 simulador: las fichas de 2x² + 3 + x + 2x² + 2x VIAJAN a su grupo (regla 7); solo se juntan las de
 *      la misma forma. Autoexplicación: ¿por qué 2x² y 2x van a grupos distintos?
 *   P2 predice y revela de E-A4 (3x + 2x²) con la prueba de equivalencia en vivo: con x = 1 coinciden por
 *      casualidad; con cualquier otro x se separan.
 *   P3 el porqué: 5x² + 2x² son 7 piezas x² → (5 + 2)x² = 7x² (distributiva de T1); 7x⁴ se separa en la
 *      prueba. Autoexplicación: ¿por qué el exponente no cambia?
 *   P4 clasificar: ¿cuáles son semejantes a 6x²? (incluye 6x, 6y², x²/3, x³).
 *   P5 simplificar 5x² − 2x + 7 − 3x² + 6x: los términos viajan CON SU SIGNO a su grupo; respuesta abierta
 *      (el revisor acepta equivalentes ya simplificados y nombra el error de signo) + la ficha.
 * Concreto (Teo junta cajas con cajas y sobres con sobres) → dibujo (fichas x² cuadrado violeta, x tira cian,
 *   1 cuadrito ámbar: exactas mientras todo es positivo, plan §1) → símbolos, con el mismo color por término.
 *   Con signos (P5) ya no se dibujan fichas: se pasa a símbolos que se mueven (plan §1, nada de «baldosas
 *   negativas»).
 * Mascota: el zorro Teo (P1). Fiel: cajas con cajas es contar objetos iguales, igual que juntar x² con x².
 * Números distintos de los Hacer de Gen (h03: 2x² + 3x + 1 + x² + 2x + 4; 2x + 3y + 4x + y; 3x + 2x² con x = 2).
 * Respaldo: predecir y ver refutada la intuición (Kowalski y Taylor, 2009); concreto → abstracto con
 *   manipulativos fieles (Fyfe, McNeil, Son y Goldstone, 2014); autoexplicación con menú (Aleven y Koedinger,
 *   2002); señalización por color (Mayer, 2009); movimiento continuo de los términos (regla 7, criterio).
 * Fidelidad: Stewart, Redlin y Watson, Precálculo 6.ª ed., §1.3 (suma y resta de polinomios: «se combinan
 *   los términos semejantes, los que tienen las mismas variables elevadas a las mismas potencias, con la
 *   propiedad distributiva»); sílabo FIGO201I, sesión 8.
 */

const suave = () => window.matchMedia?.("(prefers-reduced-motion: no-preference)").matches;
const num = (n) => (n < 0 ? `−${-n}` : String(n));

/* ── Fichas: cada término trae sus piezas; con `juntas` viajan a su grupo ── */
const S = 40, T = 12, G = 4; /* cuadrado x², grosor de la tira x y del cuadrito 1; hueco */
const ROL = { x2: "cuad", x: "lin", 1: "cte" };
const TEX = { x2: "x^2", x: "x", 1: "" };
const W = 300;

function bloque(forma, n) {
  /* posiciones de n piezas de una forma, relativas a su esquina; devuelve { pos, w, h } */
  const pos = [];
  if (forma === "x2") {
    const cols = n <= 2 ? n : n <= 4 ? 2 : 4;
    for (let k = 0; k < n; k++) pos.push({ x: (k % cols) * (S + G), y: Math.floor(k / cols) * (S + G), w: S, h: S });
    return { pos, w: cols * (S + G) - G, h: Math.ceil(n / cols) * (S + G) - G };
  }
  if (forma === "x") {
    for (let k = 0; k < n; k++) pos.push({ x: 0, y: k * (T + G), w: S, h: T });
    return { pos, w: S, h: n * (T + G) - G };
  }
  const cols = Math.min(n, 4);
  for (let k = 0; k < n; k++) pos.push({ x: (k % cols) * (T + G), y: Math.floor(k / cols) * (T + G), w: T, h: T });
  return { pos, w: cols * (T + G) - G, h: Math.ceil(n / cols) * (T + G) - G };
}

function disponer(terminos) {
  /* «Mesa»: cada término en el orden de la fórmula, en filas de ancho W. */
  const mesa = {};
  let x = 0, y = 0, alto = 0;
  terminos.forEach((t) => {
    const b = bloque(t.forma, t.n);
    if (x > 0 && x + b.w > W) { x = 0; y += alto + 18; alto = 0; }
    b.pos.forEach((p, k) => { mesa[`${t.id}-${k}`] = { ...p, x: p.x + x, y: p.y + y }; });
    x += b.w + 22; alto = Math.max(alto, b.h);
  });
  const altoMesa = y + alto;
  /* «Juntas»: un grupo por forma (x², x, 1), centrados. */
  const formas = ["x2", "x", "1"].filter((f) => terminos.some((t) => t.forma === f));
  const grupos = formas.map((f) => {
    const n = terminos.filter((t) => t.forma === f).reduce((s, t) => s + t.n, 0);
    return { forma: f, n, b: bloque(f, n) };
  });
  const ancho = grupos.reduce((s, g) => s + Math.max(g.b.w, 36), 0) + (grupos.length - 1) * 34;
  let gx = (W - ancho) / 2;
  const juntas = {};
  const rotulos = [];
  grupos.forEach((g) => {
    const w = Math.max(g.b.w, 36);
    const ox = gx + (w - g.b.w) / 2;
    let k = 0;
    terminos.filter((t) => t.forma === g.forma).forEach((t) => {
      for (let j = 0; j < t.n; j++, k++) { const p = g.b.pos[k]; juntas[`${t.id}-${j}`] = { ...p, x: p.x + ox, y: p.y }; }
    });
    rotulos.push({ forma: g.forma, n: g.n, x: gx + w / 2, y: g.b.h });
    gx += w + 34;
  });
  const altoJuntas = Math.max(...grupos.map((g) => g.b.h)) + 30;
  return { mesa, juntas, rotulos, alto: Math.max(altoMesa, altoJuntas) };
}

export function Fichas({ terminos, juntas, titulo, rotular = true }) {
  const d = disponer(terminos);
  const piezas = terminos.flatMap((t) => Array.from({ length: t.n }, (_, k) => ({ key: `${t.id}-${k}`, rol: ROL[t.forma] })));
  return (
    <svg className="pc-bald ea-fichas" viewBox={`-6 -6 ${W + 12} ${d.alto + 12}`} role="img" aria-label={titulo}>
      <g aria-hidden="true">
        {piezas.map((p, i) => {
          const q = (juntas ? d.juntas : d.mesa)[p.key];
          return (
            <g key={p.key} className="pc-pieza" style={{ transform: `translate(${q.x}px, ${q.y}px)`, transitionDelay: `${i * 30}ms` }}>
              <rect className={`b-${p.rol}`} width={q.w} height={q.h} rx="3" />
            </g>
          );
        })}
        {rotular && d.rotulos.map((r) => (
          <text key={r.forma} className={`ea-fichas-rot t-${ROL[r.forma]}`} x={r.x} y={r.y + 22} textAnchor="middle" style={{ opacity: juntas ? 1 : 0 }}>
            {r.forma === "1" ? r.n : `${r.n === 1 ? "" : r.n}x`}{r.forma === "x2" && <tspan dy="-9" fontSize="15">2</tspan>}
          </text>
        ))}
      </g>
    </svg>
  );
}

/* Una fórmula con cada término en su color (todo positivo, para las fichas). */
function Coloreada({ terminos }) {
  return (
    <p className="ea-linea ea-col">
      {terminos.map((t, i) => (
        <span key={t.id} className="ea-col-t">
          {i > 0 && <span className="ea-op">+</span>}
          <span className={`t-${ROL[t.forma]}`}><M t={t.forma === "1" ? String(t.n) : `${t.n === 1 ? "" : t.n}${TEX[t.forma]}`} /></span>
        </span>
      ))}
    </p>
  );
}

/* ── P1 · Solo se juntan las fichas de la misma forma (simulador) ───── */
const MESA_P1 = [
  { id: "a", forma: "x2", n: 2 }, { id: "b", forma: "1", n: 3 }, { id: "c", forma: "x", n: 1 },
  { id: "d", forma: "x2", n: 2 }, { id: "e", forma: "x", n: 2 },
];
function P1Fichas({ listo }) {
  const [juntas, setJuntas] = useState(false);
  const [quieto, setQuieto] = useState(false);
  const juntar = () => { setJuntas(true); setTimeout(() => setQuieto(true), suave() ? 1300 : 50); };
  return (
    <>
      <div className="pc-fila-mascota">
        <Mascota especie="zorro" puestos={["gorra"]} tamano={88} animo="tranquila" titulo="Teo, el zorro que lleva las cuentas de la oficina" />
        <p className="pc-globo">2 cajas y 3 cajas son 5 cajas. Pero 2 cajas y 3 sobres no son 5 de nada: se cuentan aparte.</p>
      </div>
      <div className="pc-pizarra ea-mesa" aria-live="polite">
        <span className="pc-rotulo">{juntas ? "Juntas por forma" : "Una fórmula larga de Teo"}</span>
        <Coloreada terminos={MESA_P1} />
        <Fichas terminos={MESA_P1} juntas={juntas} titulo={juntas ? "Cuatro cuadrados x², tres tiras x y tres cuadritos 1, cada forma en su grupo" : "Las fichas de cada término, en el orden de la fórmula"} />
        {quieto && <p className="ea-linea ea-junto" key="r"><span className="t-cuad"><M t="4x^2" /></span><span className="ea-op">+</span><span className="t-lin"><M t="3x" /></span><span className="ea-op">+</span><span className="t-cte"><M t="3" /></span></p>}
      </div>
      {!juntas && <button type="button" className="pc-boton pc-boton-chico" onClick={juntar}>Juntar las fichas iguales</button>}
      {quieto && (
        <AlaVista>
          <p className="pc-texto-2">Cuadrados con cuadrados, tiras con tiras, cuadritos con cuadritos.</p>
          <Autoexplicacion q={Q("ea4-q1")} onBien={listo} />
        </AlaVista>
      )}
    </>
  );
}

/* ── P2 · ¿3x + 2x² = 5x³? (predice y revela + prueba de equivalencia) ── */
const P2_FICHAS = [{ id: "a", forma: "x", n: 3 }, { id: "b", forma: "x2", n: 2 }];
function P2Mezcla({ listo }) {
  const q = Q("ea4-q2");
  const [op, setOp] = useState(null);
  const [x, setX] = useState(1);
  const [vistos, setVistos] = useState(() => new Set([1]));
  const ya = vistos.size >= 3;
  useEffect(() => { if (op && ya) listo(); }, [op, ya]); // eslint-disable-line react-hooks/exhaustive-deps
  const orig = 3 * x + 2 * x * x;
  const filas = [
    { tex: "5x^3", v: 5 * x ** 3, rol: "cuad" },
    { tex: "5x^2", v: 5 * x * x, rol: "cuad" },
  ];
  return (
    <>
      <Enunciado q={q} datos={false} />
      <Prediccion q={q} onElegir={setOp} />
      {op && (
        <AlaVista>
          <div className="pc-pizarra ea-prueba" aria-live="polite">
            <Fichas terminos={P2_FICHAS} juntas titulo="Tres tiras x y dos cuadrados x²: dos grupos que no se funden" />
            <span className="pc-rotulo">Prueba con <span className="ea-simb"><M t={`x = ${num(x)}`} /></span></span>
            <div className="ea-prueba-fila" data-base="1"><span><span className="t-lin"><M t="3x" /></span> + <span className="t-cuad"><M t="2x^2" /></span></span><strong>{num(orig)}</strong></div>
            {filas.map((f) => (
              <div key={f.tex} className="ea-prueba-fila" data-igual={f.v === orig ? "1" : "0"}>
                <span className={`t-${f.rol}`}><M t={f.tex} /></span><strong>{num(f.v)}</strong>
                <small>{f.v === orig ? "coincide" : "✗ distinto"}</small>
              </div>
            ))}
          </div>
          <Stepper nombre="x" etiqueta={<>Valor de <M t="x" /></>} valor={x} min={-2} max={4} formato={num} onCambio={(v) => { setX(v); setVistos((s) => new Set(s).add(v)); }} />
          {!ya && <p className="pc-texto-2">Con <M t="x = 1" /> todo da 5. Cambia <M t="x" /> con los botones.</p>}
          {ya && <p className="pc-porque">Dos expresiones son la misma solo si dan igual con <strong>todo</strong> <M t="x" />. Basta un <M t="x" /> donde no coinciden para descartarla. <M t="3x" /> y <M t="2x^2" /> no se juntan: <M t="2x^2 + 3x" /> ya está simplificada.</p>}
        </AlaVista>
      )}
    </>
  );
}

/* ── P3 · ¿Por qué se suman los coeficientes y el exponente se queda? ── */
const P3_FICHAS = [{ id: "a", forma: "x2", n: 5 }, { id: "b", forma: "x2", n: 2 }];
function P3Porque({ listo }) {
  const [juntas, setJuntas] = useState(false);
  const [x, setX] = useState(2);
  const [vistos, setVistos] = useState(() => new Set([2]));
  const [listoQ, setListoQ] = useState(false);
  const ya = juntas && vistos.size >= 2;
  return (
    <>
      <p className="pc-texto">Teo junta <span className="t-cuad"><M t="5x^2 + 2x^2" /></span>. Cuenta las piezas.</p>
      <div className="pc-pizarra ea-mesa" aria-live="polite">
        <Fichas terminos={P3_FICHAS} juntas={juntas} titulo={juntas ? "Siete cuadrados x² en un solo grupo" : "Cinco cuadrados x² y dos cuadrados x²"} />
        {juntas && (
          <p className="ea-linea ea-dist">
            <span className="t-cuad"><M t="5x^2 + 2x^2" /></span><span className="ea-igual">=</span>
            <span><M t="(5 + 2)" /><span className="t-cuad"><M t="x^2" /></span></span><span className="ea-igual">=</span>
            <strong className="t-cuad"><M t="7x^2" /></strong>
          </p>
        )}
      </div>
      {!juntas && <button type="button" className="pc-boton pc-boton-chico" onClick={() => setJuntas(true)}>Juntar las piezas</button>}
      {juntas && (
        <AlaVista>
          <p className="pc-texto-2">Es la distributiva de números reales, al revés: <M t="5a + 2a = (5 + 2)a" />.</p>
          <div className="pc-pizarra ea-prueba" aria-live="polite">
            <span className="pc-rotulo">Prueba con <span className="ea-simb"><M t={`x = ${num(x)}`} /></span></span>
            <div className="ea-prueba-fila" data-base="1"><span className="t-cuad"><M t="5x^2 + 2x^2" /></span><strong>{num(7 * x * x)}</strong></div>
            <div className="ea-prueba-fila" data-igual="1"><span className="t-cuad"><M t="7x^2" /></span><strong>{num(7 * x * x)}</strong><small>coincide</small></div>
            <div className="ea-prueba-fila" data-igual={7 * x ** 4 === 7 * x * x ? "1" : "0"}><span className="t-cuad"><M t="7x^4" /></span><strong>{num(7 * x ** 4)}</strong><small>{7 * x ** 4 === 7 * x * x ? "coincide" : "✗ distinto"}</small></div>
          </div>
          <Stepper nombre="x" etiqueta={<>Valor de <M t="x" /></>} valor={x} min={-2} max={4} formato={num} onCambio={(v) => { setX(v); setVistos((s) => new Set(s).add(v)); }} />
          {!ya && <p className="pc-texto-2">Cambia <M t="x" /> con los botones y compara las tres filas.</p>}
          {ya && <AlaVista><Autoexplicacion q={Q("ea4-q3")} onBien={() => { setListoQ(true); listo(); }} /></AlaVista>}
          {listoQ && <AlaVista><p className="pc-porque">Se suman los <strong>coeficientes</strong>; la parte con letras se copia tal cual. Sumar no cambia la forma de la pieza.</p></AlaVista>}
        </AlaVista>
      )}
    </>
  );
}

/* ── P4 · ¿Cuáles son semejantes a 6x²? ──────────────────────────────── */
const CANDIDATOS = [
  { tex: "-x^2", si: true, por: "−x² es −1 · x²: la misma parte x². Sí es semejante." },
  { tex: "6x", si: false, por: "Mismo 6, pero x tiene exponente 1, no 2. No es semejante." },
  { tex: "\\dfrac{x^2}{3}", si: true, por: "x²/3 es ⅓ · x²: el número cambia, la parte x² es la misma. Sí es semejante." },
  { tex: "6y^2", si: false, por: "Otra letra: y² no es x². No es semejante." },
  { tex: "x^3", si: false, por: "Misma letra, otro exponente: x³ no es x². No es semejante." },
];
function P4Clasifica({ listo }) {
  const q = Q("ea4-q4");
  const [r, setR] = useState(() => CANDIDATOS.map(() => null));
  const [res, setRes] = useState(null);
  const boton = useRef(null);
  const poner = (i, v) => { setR((x) => x.map((y, k) => (k === i ? v : y))); setRes(null); };
  const comprobar = () => {
    const mal = CANDIDATOS.findIndex((a, i) => r[i] !== a.si);
    setRes(mal < 0 ? { ok: true } : { ok: false, i: mal });
  };
  useEffect(() => { if (res?.ok) listo(); }, [res]); // eslint-disable-line react-hooks/exhaustive-deps
  useEffect(() => {
    if (r.every((x) => x !== null) && !res) boton.current?.scrollIntoView({ block: "nearest", behavior: suave() ? "smooth" : "auto" });
  }, [r]); // eslint-disable-line react-hooks/exhaustive-deps
  return (
    <>
      <p className="pc-texto"><strong>Semejantes</strong>: la misma parte con letras, con los mismos exponentes. Solo puede cambiar el número de adelante.</p>
      <Enunciado q={q} datos={false} />
      <div className="nr-cj-vf" role="group" aria-label="Términos para comparar con 6x²">
        {CANDIDATOS.map((a, i) => (
          <div key={i} className="nr-cj-vf-fila ea-clasif" data-mal={res && !res.ok && res.i === i ? "1" : undefined}>
            <span className="nr-cj-vf-expr"><M t={a.tex} /></span>
            <span className="nr-cj-vf-botones">
              {[true, false].map((v) => (
                <button key={String(v)} type="button" className="pc-opcion ea-clasif-b" aria-pressed={r[i] === v} aria-label={`${v ? "Sí es semejante" : "No es semejante"}, término ${i + 1}`}
                  disabled={res?.ok} onClick={() => poner(i, v)}>{v ? "Semejante" : "No"}</button>
              ))}
            </span>
          </div>
        ))}
      </div>
      {!res?.ok && <button ref={boton} type="button" className="pc-boton pc-boton-chico nr-hojas" disabled={r.some((x) => x === null)} onClick={comprobar}>Comprobar</button>}
      {res && !res.ok && <Banda tipo="error">{`Revisa el término ${res.i + 1}. ${CANDIDATOS[res.i].por}`}</Banda>}
      {res?.ok && (
        <AlaVista>
          <Banda tipo="bien">Eso. Con 6x² se juntan −x² y x²/3: 6x² − x² + x²/3 tiene un solo término al final.</Banda>
        </AlaVista>
      )}
    </>
  );
}

/* ── P5 · Con signos: cada término viaja con su signo a su grupo ─────── */
const P5_DESORDEN = [
  { id: "a", tex: "5x^2", s: 1, rol: "cuad" }, { id: "b", tex: "2x", s: -1, rol: "lin" }, { id: "c", tex: "7", s: 1, rol: "cte" },
  { id: "d", tex: "3x^2", s: -1, rol: "cuad" }, { id: "e", tex: "6x", s: 1, rol: "lin" },
];
const P5_GRUPOS = ["a", "d", "b", "e", "c"].map((id) => P5_DESORDEN.find((t) => t.id === id));
function P5Signos({ listo }) {
  const [agrupado, setAgrupado] = useState(false);
  const [quieto, setQuieto] = useState(false);
  const [bien, setBien] = useState(false);
  const caja = useRef(null);
  const antes = useRef(null);
  const lista = agrupado ? P5_GRUPOS : P5_DESORDEN;
  const agrupar = () => {
    const pos = {};
    caja.current?.querySelectorAll("[data-term]").forEach((el) => { pos[el.dataset.term] = el.getBoundingClientRect(); });
    antes.current = pos;
    setAgrupado(true);
  };
  /* FLIP: cada término (con su signo) sale de donde estaba y viaja a su grupo (regla 7). */
  useLayoutEffect(() => {
    if (!agrupado || !antes.current) return undefined;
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
  }, [agrupado]);
  return (
    <>
      <p className="pc-texto">Con restas, cada término lleva <strong>su signo</strong> pegado: el signo de adelante viaja con él.</p>
      <div className="pc-pizarra ea-ordena" aria-live="polite">
        <span className="pc-rotulo">{agrupado ? "Los semejantes, juntos" : "La fórmula de Teo"}</span>
        <p className="ea-linea" ref={caja}>
          {lista.map((t, i) => {
            const signo = t.s < 0 ? "−" : i === 0 ? "" : "+";
            const nuevoGrupo = agrupado && i > 0 && lista[i - 1].rol !== t.rol;
            return (
              <span key={t.id} data-term={t.id} className={`ea-term-mueve ea-signado t-${t.rol}${nuevoGrupo ? " ea-grupo-ini" : ""}`}>
                {signo && <span className="ea-signo">{signo}</span>}<M t={t.tex} />
              </span>
            );
          })}
        </p>
      </div>
      {!agrupado && <button type="button" className="pc-boton pc-boton-chico" onClick={agrupar}>Agrupar los semejantes</button>}
      {quieto && (
        <AlaVista>
          <EntradaMate q={Q("ea4-q5")} datos={false} etiqueta="La fórmula simplificada" ejercicio={SIMPLIFICA} onBien={() => { setBien(true); listo(); }} />
        </AlaVista>
      )}
      {bien && (
        <AlaVista>
          <Ficha titulo="Términos semejantes" boton="Ver la ficha: términos semejantes"
            definicion={<>Dos términos son <strong>semejantes</strong> si tienen las mismas variables elevadas a las mismas potencias; solo pueden diferir en el coeficiente. Para sumarlos o restarlos se suman o restan los coeficientes y la parte con variables se copia. Es la propiedad distributiva: <span className="nr-sin-corte"><M t="ax^n + bx^n = (a + b)x^n" /></span>.</>}
            ejemplos={[
              { tex: "5x^2 - 3x^2 = 2x^2", nota: "Semejantes: se restan los coeficientes; x² se copia." },
              { tex: "-2x + 6x = 4x", nota: "El signo va con su término: −2 + 6 = 4." },
              { tex: "4xy + xy = 5xy", nota: "Misma parte xy: 4 + 1 = 5." },
            ]}
            contraejemplos={[
              { tex: "3x + 2x^2 \\neq 5x^3", nota: "x y x² no son semejantes: queda 2x² + 3x." },
              { tex: "2x + 3y \\neq 5xy", nota: "Letras distintas: quedan dos términos." },
            ]} />
        </AlaVista>
      )}
    </>
  );
}
const SIMPLIFICA = {
  respuesta: "2x^2+4x+7", pideFactorizada: false,
  /* equivalente pero sin terminar: dos términos con x², dos con x sola, o paréntesis */
  sinOperar: "x\\^2.*x\\^2|x(?!\\^).*x(?!\\^)|\\(",
  mensajeSinOperar: "Es equivalente, pero aún quedan semejantes por juntar: deja un solo término de cada forma.",
  alAcertar: "Eso: 5 − 3 = 2, −2 + 6 = 4 y el 7 se queda. Queda 2x² + 4x + 7.",
  errores: [
    { expresion: "8x^2+4x+7", codigo: "E-A4a", mensaje: "El 3x² lleva un menos delante: es 5x² − 3x², no 5x² + 3x²." },
    { expresion: "2x^2+8x+7", codigo: "E-A4b", mensaje: "El 2x lleva un menos delante: es −2x + 6x, no 2x + 6x." },
    { expresion: "2x^2-8x+7", codigo: "E-A4c", mensaje: "−2x + 6x: tienes 6 y quitas 2, quedan 4 positivos." },
    { expresion: "6x^4+7", codigo: "E-A4d", mensaje: "x² y x no son semejantes: cada forma da su propio término." },
  ],
};

export const A4 = {
  id: "pc-ea-a04-semejantes",
  etiqueta: "precalculo/terminos-semejantes",
  titulo: "Términos semejantes",
  pantallas: [
    { C: P1Fichas, titulo: "Se juntan las fichas iguales" },
    { C: P2Mezcla, titulo: "¿3x + 2x² da 5x³?" },
    { C: P3Porque, titulo: "¿Por qué se suman los coeficientes?" },
    { C: P4Clasifica, titulo: "¿Semejante a 6x²?" },
    { C: P5Signos, titulo: "Con signos: cada término con el suyo" },
  ],
};

export default function A4Semejantes(props) {
  return <Aprender rotulo="Expresiones algebraicas · A4" titulo={A4.titulo} etiqueta={A4.etiqueta} pantallas={A4.pantallas} {...props} />;
}
