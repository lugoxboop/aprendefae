import { useEffect, useRef, useState } from "react";
import Aprender from "../comun/Aprender.jsx";
import { Autoexplicacion, EntradaMate, Enunciado, Ficha, M, Q, pegar } from "../comun/piezas.jsx";
import { AlaVista } from "../numeros-reales/N4Jerarquia.jsx";
import { PrediccionAVista } from "../expresiones-algebraicas/A8Cero.jsx";
import { AlaVistaTras } from "./P2MonomioPolinomio.jsx";
import "../numeros-reales/numeros-reales.css";
import "../expresiones-algebraicas/expresiones-algebraicas.css";
import "./polinomios.css";

/*
 * P9 · División larga de polinomios   concepto: precalculo/division-larga   id: pc-po-a09-division-larga
 * Plan: temas/precalculo/polinomios/plan.md (P9). Subtema: division (sesiones 12 y 16 del sílabo).
 * Bases: P3 (polinomio por polinomio: el «multiplica» de cada vuelta), P8 (dividir entre un monomio: el
 *   «divide» de cada vuelta) y T2 A5 (sumar y restar semejantes: el «resta» de cada vuelta).
 * Idea: dividir polinomios es la división larga de números con letras: DIVIDE el primer término, MULTIPLICA,
 *   RESTA (cambiando TODOS los signos del producto) y BAJA; se repite hasta que el residuo tenga grado menor
 *   que el divisor.
 * Lo que confunde (plan): E-P8 no dejar lugar al grado que falta (0x²); E-P9 al restar, cambiar solo el signo
 *   del primer término; parar antes (o creer que un residuo distinto de 0 es un error: eso lo cierra P10).
 * Formato (plan): EJEMPLO RESUELTO QUE SE RETIRA, con la división de números al lado, paso por paso; cada
 *   término BAJA moviéndose. El video corto de Jane (#894) usa (2x² + 5x − 1) ÷ (x + 3); aquí, otros números.
 *   P1 completo, con 1 573 ÷ 12 arriba: con x = 10, x³ + 5x² + 7x + 3 vale 1 573 y x + 2 vale 12, y las dos
 *      galeras avanzan juntas: 131 ↔ x² + 3x + 1, residuo 1 ↔ 1. Problema antes (predice el cociente,
 *      rejilla 2×2: grado del primer término × los otros coeficientes) y autoexplicación de por qué se para.
 *   P2 falta un paso: (x³ − 7x + 6) ÷ (x − 2). Autoexplicación del 0x² (E-P8) y el estudiante escribe el
 *      renglón con los signos cambiados (E-P9). Residuo 0.
 *   P3 tú solo: (2x³ + 3x² + 7) ÷ (x + 2) = 2x² − x + 2, residuo 3 (falta el grado 1: E-P8 sin aviso). El
 *      revisor nombra E-P9 y E-P8. Luego la galera resuelta y la ficha.
 * Disposición: la «galera» con que se divide en Colombia (dividendo | divisor, cociente debajo del divisor),
 *   la misma del video de Jane y del Hacer h08 de Gen; el producto se escribe primero tal cual y LUEGO sus
 *   signos giran (así el «cambia todos» se ve; E-P9). Mismo algoritmo de Stewart §3.2.
 * Colores (plan §6, la división): divisor rosa, cociente cian, residuo ámbar, dividendo en tinta. Sin mascota.
 * Números distintos de los Hacer de Gen (h08: (x² + 5x + 6) ÷ (x + 2), (2x² + 3x − 5) ÷ (x − 1), (x³ − 8) ÷
 *   (x − 2), (x² + 3x + 5) ÷ (x + 1)) y del video de Jane.
 * Respaldo: comparar con el procedimiento de números que ya dominan (Rittle-Johnson y Star, 2007); concreto →
 *   símbolo con el mismo color (Fyfe, McNeil y Borjas, 2014); problema antes de la explicación (Kapur, 2008);
 *   ejemplo que se retira (Renkl y Atkinson, 2003); autoexplicación con menú (Aleven y Koedinger, 2002);
 *   contigüidad espacial y segmentación (Mayer, 2009): un toque por pareja de verbos.
 * Fidelidad: Stewart, Redlin y Watson, Precálculo 6.ª ed., §3.2 (división larga de polinomios); sílabo
 *   FIGO201I, sesiones 12 y 16. Con x = 10 el paralelo con 1 573 ÷ 12 es exacto en este ejemplo porque
 *   ninguna resta «presta»; por eso solo se usa aquí.
 */

const suave = () => window.matchMedia?.("(prefers-reduced-motion: no-preference)").matches;

/* ── La división hecha: columnas por grado (0 = el de mayor grado) ───────── */
export function dividirLarga(D, d) {
  const n = D.length - 1, m = d.length - 1;
  const R = [...D];
  const vueltas = [];
  let ini = 0, fin = m;
  for (;;) {
    const c = R[ini] / d[0];
    const prod = d.map((dc) => c * dc);
    const suma = [];
    for (let j = 0; j <= m; j += 1) R[ini + j] -= prod[j];
    for (let col = ini + 1; col <= fin; col += 1) suma.push(R[col]);
    const baja = fin + 1 <= n ? fin + 1 : null;
    vueltas.push({ ini, fin, c, e: n - ini - m, prod, suma, baja });
    if (baja == null) break;
    ini += 1; fin += 1;
  }
  const ult = vueltas[vueltas.length - 1];
  return { n, m, vueltas, cociente: vueltas.map((v) => [v.c, v.e]), residuo: ult.suma };
}

/* Fases atómicas: 0 = el planteamiento; por vuelta: divide, multiplica, cambia, suma, baja (la última sin
   baja); al final, «fin» (el residuo en ámbar). */
export function fasesDe(div) {
  const f = [{ k: -1, tipo: "inicio" }];
  div.vueltas.forEach((v, k) => {
    ["divide", "multiplica", "cambia", "suma"].forEach((tipo) => f.push({ k, tipo }));
    if (v.baja != null) f.push({ k, tipo: "baja" });
  });
  f.push({ k: div.vueltas.length, tipo: "fin" });
  return f;
}
const ORDEN = { divide: 0, multiplica: 1, cambia: 2, suma: 3, baja: 4 };

const potencia = (g) => (g === 0 ? "" : g === 1 ? "x" : `x^{${g}}`);
function termino(c, g, conMas) {
  const a = Math.abs(c);
  const cuerpo = g === 0 ? `${a}` : `${a === 1 ? "" : a}${potencia(g)}`;
  const signo = c < 0 ? "-" : conMas ? "+" : "";
  return { signo, cuerpo };
}
export const texPoli = (dense) => {
  const n = dense.length - 1;
  let s = "";
  dense.forEach((c, i) => {
    if (c === 0) return;
    const t = termino(c, n - i, s !== "");
    s += `${t.signo === "+" ? " + " : t.signo === "-" ? (s ? " - " : "-") : ""}${t.cuerpo}`;
  });
  return s || "0";
};

/* Una celda de la galera. `num`: la versión de números (una cifra por columna). */
function Celda({ c, g, conMas, num, clase = "", estilo, signoClave, voltea, tacha = false }) {
  if (num) {
    return <span className={`po9-celda ${clase}`} style={estilo}><span className="po9-cifra">{Math.abs(c)}</span></span>;
  }
  const t = termino(c, g, conMas);
  return (
    <span className={`po9-celda ${clase}`} style={estilo}>
      {t.signo && <span key={signoClave} className={`po9-signo${voltea ? " po9-voltea" : ""}`}><M t={t.signo === "-" ? "-" : "+"} /></span>}
      <span className={tacha ? "po9-tacha" : undefined}><M t={t.cuerpo} /></span>
    </span>
  );
}

/*
 * Galera: dividendo | divisor, cociente debajo del divisor. `fase` es el índice en fasesDe(div).
 * `cero`: el índice de columna de un coeficiente 0 que aún no se escribe (P2: x³ − 7x + 6 antes del 0x²).
 */
export function Galera({ D, d, fase, num = false, cero = null, nuevo = null, titulo, resuelta = false }) {
  const div = dividirLarga(D, d);
  const fases = fasesDe(div);
  const f = resuelta ? fases.length - 1 : Math.min(fase, fases.length - 1);
  const actual = fases[f];
  const ve = (k, tipo) => {
    if (actual.tipo === "fin") return true;
    if (actual.k > k) return true;
    return actual.k === k && actual.tipo !== "inicio" && ORDEN[actual.tipo] >= ORDEN[tipo];
  };
  const es = (k, tipo) => actual.k === k && actual.tipo === tipo;
  const n = div.n;
  const col = (i) => ({ gridColumn: i + 1 });
  const filas = [];
  /* fila 1: el dividendo */
  const dividendo = D.map((c, i) => {
    if (c === 0 && cero === i) return <span key={`d${i}`} className="po9-celda po9-hueco" style={{ ...col(i), gridRow: 1 }} aria-hidden="true" />;
    const foco = div.vueltas.some((v, k) => v.baja === i && es(k, "baja")) || (i === 0 && es(0, "divide"));
    const primero = D.slice(0, i).every((x) => x === 0);
    return <Celda key={`d${i}`} c={c} g={n - i} conMas={!primero} num={num} clase={`${foco ? "po9-foco" : ""}${c === 0 ? " po9-cero" : ""}${nuevo === i ? " po9-entra" : ""}`} estilo={{ ...col(i), gridRow: 1 }} />;
  });
  filas.push(...dividendo);
  div.vueltas.forEach((v, k) => {
    const filaP = 2 + 2 * k, filaS = 3 + 2 * k;
    if (ve(k, "multiplica")) {
      const cambiado = ve(k, "cambia");
      v.prod.forEach((pc, j) => {
        const c = cambiado ? -pc : pc;
        filas.push(<Celda key={`p${k}-${j}`} c={num ? pc : c} g={n - v.ini - j} conMas num={num} signoClave={cambiado ? "c" : "o"} voltea={cambiado && !num}
          tacha={ve(k, "suma") && j === 0} clase={`po9-prod${es(k, "multiplica") ? " po9-sale" : ""}`} estilo={{ ...col(v.ini + j), gridRow: filaP }} />);
      });
      if (num && ve(k, "cambia")) filas.push(<span key={`m${k}`} className="po9-menos-num" style={{ gridColumn: v.ini + 1, gridRow: filaP }}>−</span>);
    }
    if (ve(k, "suma")) {
      const ultima = k === div.vueltas.length - 1;
      filas.push(<span key={`r${k}`} className={`po9-raya${es(k, "suma") ? " po9-traza" : ""}`} style={{ gridColumn: `${v.ini + 1} / ${v.fin + 2 + (v.baja != null && ve(k, "baja") ? 1 : 0)}`, gridRow: filaS }} aria-hidden="true" />);
      v.suma.forEach((sc, j) => {
        const fin = ultima;
        filas.push(<Celda key={`s${k}-${j}`} c={sc} g={n - v.ini - 1 - j} conMas={j > 0} num={num}
          clase={`${es(k, "suma") ? "po9-aparece" : ""}${fin ? " t-cte po9-residuo" : ""}${es(k + 1, "divide") && j === 0 ? " po9-foco" : ""}`} estilo={{ ...col(v.ini + 1 + j), gridRow: filaS }} />);
      });
      if (v.baja != null && ve(k, "baja")) {
        filas.push(<Celda key={`b${k}`} c={D[v.baja]} g={n - v.baja} conMas num={num} clase={`po9-bajada${es(k, "baja") ? " po9-baja" : ""}`}
          estilo={{ ...col(v.baja), gridRow: filaS, "--filas": filaS - 1 }} />);
      }
    }
  });
  const cocienteVisto = div.vueltas.filter((v, k) => ve(k, "divide"));
  const divisor = num ? `${d.join("")}` : texPoli(d);
  return (
    <div className={`po9-galera${num ? " po9-num" : ""}`} role="img" aria-label={titulo}>
      <div className="po9-izq" style={{ gridTemplateColumns: `repeat(${n + 1}, var(--po9-col))` }}>
        {filas}
      </div>
      <div className="po9-der">
        <span className={`po9-divisor t-fac${actual.tipo === "divide" ? " po9-foco" : ""}`}><M t={divisor} /></span>
        <span className="po9-cociente t-lin">
          {num
            ? cocienteVisto.map((v, k) => <span key={k} className={`po9-cifra${es(k, "divide") ? " po9-llega" : ""}`}>{v.c}</span>)
            : cocienteVisto.map((v, k) => {
              const t = termino(v.c, v.e, k > 0);
              return <span key={k} className={es(k, "divide") ? "po9-llega" : ""}><M t={`${t.signo === "+" ? "+" : t.signo === "-" ? "-" : ""}${t.cuerpo}`} /></span>;
            })}
        </span>
      </div>
    </div>
  );
}

/* Avanza la fase mostrada hacia `meta`, una fase atómica cada ~0,9 s (de golpe sin movimiento). */
function useHacia(meta, pausa = 900) {
  const [f, setF] = useState(meta);
  useEffect(() => {
    if (f >= meta) { if (f > meta) setF(meta); return undefined; }
    const tt = setTimeout(() => setF(f + 1), suave() ? pausa : 20);
    return () => clearTimeout(tt);
  }, [f, meta, pausa]);
  return f;
}

/*
 * Pasos de la galera: cada paso lleva la galera hasta la fase `hasta`, con su porqué (≤ 40 palabras), y puede
 * pedir una autoexplicación (`pregunta`) o un renglón escrito (`hueco`) ANTES de animarse.
 */
function PasosGalera({ pasos, galera, onFin, rotulo }) {
  const [i, setI] = useState(0);
  const [ok, setOk] = useState(() => pasos.map((p) => !p.pregunta && !p.hueco));
  const paso = pasos[i];
  const espera = paso.hueco && !ok[i];
  const meta = espera ? pasos[i - 1]?.hasta ?? 0 : paso.hasta;
  const f = useHacia(meta);
  const andando = f < meta;
  const boton = useRef(null);
  const preg = useRef(null);
  const piz = useRef(null);
  const hueco = useRef(null);
  useEffect(() => {
    if (!espera) return undefined;
    const tt = setTimeout(() => hueco.current?.scrollIntoView({ block: "end", behavior: suave() ? "smooth" : "auto" }), 300);
    return () => clearTimeout(tt);
  }, [espera, i]);
  useEffect(() => {
    if (i === 0) return undefined;
    const tt = setTimeout(() => piz.current?.scrollIntoView({ block: "nearest", behavior: suave() ? "smooth" : "auto" }), 60);
    return () => clearTimeout(tt);
  }, [i]);
  useEffect(() => {
    if (andando || (i === 0 && (!paso.pregunta || !ok[0]))) return undefined;
    const tt = setTimeout(() => (paso.pregunta && !ok[i] ? preg.current : boton.current)?.scrollIntoView({ block: "nearest", behavior: suave() ? "smooth" : "auto" }), 250);
    return () => clearTimeout(tt);
  }, [andando, i, ok]); // eslint-disable-line react-hooks/exhaustive-deps
  const marcar = () => setOk((r) => r.map((v, k) => (k === i ? true : v)));
  const ultimo = i === pasos.length - 1;
  return (
    <div className="po9-pasos">
      <div className="pc-pizarra po9-pizarra" ref={piz} style={{ scrollMarginTop: 8 }} aria-live="polite">
        <span className="pc-rotulo">{rotulo(i)}</span>
        {galera(f, i)}
        <p className="po9-leyenda"><span className="t-fac">divisor</span> · <span className="t-lin">cociente</span> · <span className="t-cte">residuo</span></p>
      </div>
      {espera ? (
        <div ref={hueco} style={{ scrollMarginBottom: 110 }}><EntradaMate q={paso.hueco.q} datos={false} ejercicio={paso.hueco.ejercicio} etiqueta="Tu respuesta" teclas={paso.hueco.teclas} placeholder={paso.hueco.placeholder} onBien={() => setTimeout(marcar, 1400)} /></div>
      ) : (
        <>
          <p className="pc-porque po9-porque" style={andando ? { visibility: "hidden" } : undefined}>{pegar(paso.porque)}</p>
          {!andando && paso.pregunta && (
            <div ref={preg} style={{ scrollMarginBottom: 96 }}>
              <Autoexplicacion key={i} pregunta={paso.pregunta.pregunta} opciones={paso.pregunta.opciones} onBien={marcar} />
            </div>
          )}
        </>
      )}
      <button ref={boton} type="button" className="pc-boton pc-a-la-vista" style={{ flex: "0 0 auto", scrollMarginBottom: 96 }} disabled={!ok[i] || andando}
        hidden={espera || Boolean(paso.pregunta && !ok[i])}
        onClick={() => (ultimo ? onFin?.() : setI(i + 1))}>
        {ultimo ? "Listo" : "Siguiente paso"}
      </button>
    </div>
  );
}

/* ── P1 · Como 1 573 ÷ 12 (ejemplo completo, con los números arriba) ─────── */
const D1 = [1, 5, 7, 3], d1 = [1, 2];
const F1 = fasesDe(dividirLarga(D1, d1));
const idx = (F, k, tipo) => F.findIndex((x) => x.k === k && x.tipo === tipo);
const ROT1 = ["Con x = 10: 1 573 ÷ 12", "Divide y multiplica", "Resta y baja", "Divide y multiplica", "Resta y baja", "Divide y multiplica", "Resta: ¿se sigue?", "Cociente y residuo"];
function P1Numeros({ listo }) {
  const q = Q("po9-q1");
  const [op1, setOp] = useState(null);
  const q2 = Q("po9-q2");
  const pasos = [
    { hasta: 0, porque: "Arriba, la división de siempre. Abajo, la de polinomios: columnas por grado, como cifras. Los dos se ordenan de mayor a menor." },
    { hasta: idx(F1, 0, "multiplica"), porque: "Divide el primer término entre el primero del divisor: x³ ÷ x = x². Multiplica: x²(x + 2) = x³ + 2x². Arriba: 15 ÷ 12 = 1 y 1 · 12 = 12." },
    { hasta: idx(F1, 0, "baja"), porque: "Restar es cambiar el signo a TODO el renglón y sumar: −x³ − 2x². Queda 3x² y baja el +7x. Arriba: 15 − 12 = 3 y baja el 7." },
    { hasta: idx(F1, 1, "multiplica"), porque: "Otra vuelta con 3x² + 7x: 3x² ÷ x = 3x, y 3x(x + 2) = 3x² + 6x. Arriba: 37 ÷ 12 = 3 y 3 · 12 = 36." },
    { hasta: idx(F1, 1, "baja"), porque: "Cambia los dos signos y suma: queda x. Baja el +3. Arriba: 37 − 36 = 1 y baja el 3." },
    { hasta: idx(F1, 2, "multiplica"), porque: "Con x + 3: x ÷ x = 1, y 1 · (x + 2) = x + 2. Arriba: 13 ÷ 12 = 1." },
    { hasta: idx(F1, 2, "suma"), porque: "Cambia los signos y suma: queda 1.", pregunta: q2 },
    { hasta: F1.length - 1, porque: "Cociente x² + 3x + 1, como 131; residuo 1, como el 1 que sobra. Con x = 10: 100 + 30 + 1 = 131." },
  ];
  return (
    <>
      <Enunciado q={q} datos={false} />
      <PrediccionAVista q={q} tex={q.opciones.map((o) => o.texto.replace(/x²/g, "x^2").replace(/x³/g, "x^3"))} onElegir={(o) => setOp((e) => e || o)} />
      {op1 && (
        <AlaVistaTras ms={1500}>
          <PasosGalera pasos={pasos} onFin={listo} rotulo={(i) => ROT1[i]}
            galera={(f) => (
              <div className="po9-dos">
                <Galera D={D1} d={[1, 2]} fase={f} num titulo="División de números: 1 573 entre 12" />
                <Galera D={D1} d={d1} fase={f} titulo="División larga: x³ + 5x² + 7x + 3 entre x + 2" />
              </div>
            )} />
        </AlaVistaTras>
      )}
    </>
  );
}

/* ── P2 · Falta un paso: (x³ − 7x + 6) ÷ (x − 2) ──────────────────────── */
const D2 = [1, 0, -7, 6], d2 = [1, -2];
const F2 = fasesDe(dividirLarga(D2, d2));
const TECLAS_POLI = [
  { v: "x", l: "x" }, { v: "^", l: "^" }, { v: "+", l: "+" }, { v: "−", l: "−" }, { v: "⌫", l: "⌫", a: "Borrar" },
];
const P2_RES = {
  respuesta: "-x^3+2x^2", pideFactorizada: false,
  sinOperar: "\\(",
  mensajeSinOperar: "Escribe el renglón ya con los signos cambiados, sin paréntesis.",
  alAcertar: "Eso: los dos cambian. −x³ + 2x² se suma al renglón de arriba.",
  errores: [
    { expresion: "-x^3-2x^2", codigo: "E-P9", mensaje: "Cambiaste solo el primero. El menos va a todo el renglón: −2x² pasa a +2x²." },
    { expresion: "x^3-2x^2", codigo: "E-P9o", mensaje: "Ese es el producto tal cual. Para restar, cambia el signo a los dos términos." },
    { expresion: "x^3+2x^2", codigo: "E-P9u", mensaje: "Cambiaste solo el segundo. x³ también cambia: −x³." },
  ],
};
const ROT2 = ["El dividendo, de mayor a menor", "Falta el grado 2", "Divide y multiplica", "Te toca: resta", "Divide y multiplica", "Resta y baja", "Divide y multiplica", "Resta: ¿se sigue?"];
function P2UnPaso({ listo }) {
  const pasos = [
    { hasta: 0, porque: "x³ − 7x + 6 salta del grado 3 al 1. El ejemplo lo escribe como x³ + 0x² − 7x + 6.", pregunta: Q("po9-q3") },
    { hasta: 0, porque: "Se escribe 0x²: el valor no cambia y cada grado tiene su columna." },
    { hasta: idx(F2, 0, "multiplica"), porque: "x³ ÷ x = x². Multiplica: x²(x − 2) = x³ − 2x². El −2x² cae en la columna del 0x²." },
    { hasta: idx(F2, 0, "baja"), porque: "Sumas 0x² + 2x² = 2x² y baja el −7x.", hueco: { q: Q("po9-q4"), teclas: TECLAS_POLI, placeholder: "Escribe aquí", ejercicio: P2_RES } },
    { hasta: idx(F2, 1, "multiplica"), porque: "2x² ÷ x = 2x, y 2x(x − 2) = 2x² − 4x." },
    { hasta: idx(F2, 1, "baja"), porque: "Cambia los dos signos: −2x² + 4x. Suma: −7x + 4x = −3x. Baja el +6." },
    { hasta: idx(F2, 2, "multiplica"), porque: "−3x ÷ x = −3, y −3(x − 2) = −3x + 6." },
    { hasta: F2.length - 1, porque: "Cambia los dos signos y suma: queda 0. Residuo 0: la división es exacta, x³ − 7x + 6 = (x − 2)⁠(x² + 2x − 3)." },
  ];
  return (
    <>
      <p className="pc-contexto">Ejemplo con un paso que te toca a ti.</p>
      <PasosGalera pasos={pasos} onFin={listo} rotulo={(i) => ROT2[i]}
        galera={(f, i) => <Galera D={D2} d={d2} fase={f} cero={i === 0 ? 1 : null} nuevo={i === 1 ? 1 : null} titulo="División larga: x³ − 7x + 6 entre x − 2" />} />
    </>
  );
}

/* ── P3 · Tú solo: (2x³ + 3x² + 7) ÷ (x + 2) ───────────────────────────── */
const D3 = [2, 3, 0, 7], d3 = [1, 2];
const P3_COC = {
  respuesta: "2x^2-x+2", pideFactorizada: false,
  sinOperar: "/|\\(",
  mensajeSinOperar: "Escribe solo el cociente, sin fracciones ni paréntesis. El residuo va aparte.",
  alAcertar: "Eso: 2x² − x + 2. Ahora, ¿cuánto sobra?",
  errores: [
    { expresion: "2x^2+7x+14", codigo: "E-P9", mensaje: "Al restar cambiaste solo el primer signo. El menos va a todo el renglón: −2x³ − 4x², y 3x² − 4x² = −x²." },
    { expresion: "2x^2-x+9", codigo: "E-P8", mensaje: "Falta el grado 1: escribe 2x³ + 3x² + 0x + 7. Sin el 0x, el 7 cae en la columna de la x." },
    { expresion: "2x^2+x+2", codigo: "E-P9s", mensaje: "Revisa el signo: 3x² − 4x² = −x², y −x² ÷ x = −x." },
    { expresion: "2x^2-x", codigo: "E-P10", mensaje: "Te paraste antes: 2x + 7 todavía tiene grado 1, como x + 2. Una vuelta más." },
  ],
};
const P3_RESIDUO = {
  respuesta: "3", pideFactorizada: false,
  alAcertar: "Eso: 2x + 7 − (2x + 4) = 3. Grado 0, menor que el de x + 2: se para.",
  errores: [
    { expresion: "11", codigo: "E-P9", mensaje: "En la última resta cambia los dos signos: −2x − 4. Así 7 − 4 = 3." },
    { expresion: "0", codigo: "E-P10", mensaje: "No siempre sobra 0. Haz la última resta: 2x + 7 − (2x + 4)." },
  ],
};
function P3Solo({ listo }) {
  const [coc, setCoc] = useState(false);
  const [res, setRes] = useState(false);
  return (
    <>
      <div className="pc-pizarra ea6-pizarra">
        <span className="pc-rotulo">Tú solo · división larga</span>
        <p className="ea-linea po9-enunciado"><M t="(2x^3 + 3x^2 + 7) \div (\htmlClass{t-fac}{x + 2})" /></p>
      </div>
      <EntradaMate q={Q("po9-q5")} datos={false} etiqueta="El cociente" placeholder="Escribe aquí" teclas={TECLAS_POLI} ejercicio={P3_COC} onBien={() => setCoc(true)} />
      {coc && (
        <AlaVista>
          <EntradaMate q={Q("po9-q6")} datos={false} etiqueta="El residuo" placeholder="Un número" teclas={false} ejercicio={P3_RESIDUO} onBien={() => { setRes(true); listo(); }} />
        </AlaVista>
      )}
      {res && (
        <AlaVistaTras ms={900}>
          <div className="pc-pizarra po9-pizarra">
            <span className="pc-rotulo">Tu división, en la galera</span>
            <Galera D={D3} d={d3} fase={0} resuelta titulo="División larga resuelta: 2x³ + 3x² + 0x + 7 entre x + 2 da 2x² − x + 2 y sobra 3" />
            <p className="po9-leyenda"><span className="t-fac">divisor</span> · <span className="t-lin">cociente</span> · <span className="t-cte">residuo</span></p>
          </div>
          <Ficha titulo="División larga de polinomios" boton="Ver la ficha: división larga"
            definicion={<>Se ordenan dividendo y divisor de mayor a menor grado, con <strong>0</strong> en los grados que faltan. Se repite:
              <strong> divide</strong> el primer término entre el primero del divisor, <strong>multiplica</strong>, <strong>resta</strong> (cambia el signo de <strong>todo</strong> el producto y suma) y <strong>baja</strong> el siguiente.
              Se para cuando el residuo tiene grado <strong>menor</strong> que el divisor.</>}
            ejemplos={[
              { tex: "(x^2 + 7x + 10) \\div (x + 5)", nota: "Da x + 2 y residuo 0: la división es exacta." },
              { tex: "(x^3 - 1) \\div (x - 1)", nota: "Se escribe x³ + 0x² + 0x − 1. Da x² + x + 1." },
              { tex: "(x^2 + 4x + 1) \\div (x + 3)", nota: "Da x + 1 y sobra −2: el residuo no es un error." },
            ]}
            contraejemplos={[
              { tex: "-(x^2 + 3x)", nota: "No da −x² + 3x: el menos va a los dos; da −x² − 3x." },
              { tex: "(x^3 + 2x) \\div (x - 1)", nota: "Sin escribir 0x² no se puede: cada grado necesita su columna." },
              { tex: "3x + 1", nota: "Como residuo de una división entre x + 2, aún no se para: tiene grado 1, como el divisor." },
            ]} />
        </AlaVistaTras>
      )}
    </>
  );
}

export const P9 = {
  id: "pc-po-a09-division-larga",
  etiqueta: "precalculo/division-larga",
  titulo: "División larga de polinomios",
  pantallas: [
    { C: P1Numeros, titulo: "Como 1 573 ÷ 12" },
    { C: P2UnPaso, titulo: "El grado que falta" },
    { C: P3Solo, titulo: "Ahora divides tú" },
  ],
};

export default function P9DivisionLarga(props) {
  return <Aprender rotulo="Operaciones con polinomios · P9" titulo={P9.titulo} etiqueta={P9.etiqueta} pantallas={P9.pantallas} {...props} />;
}
