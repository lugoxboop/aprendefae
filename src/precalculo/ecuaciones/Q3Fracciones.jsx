import { useEffect, useRef, useState } from "react";
import Aprender from "../comun/Aprender.jsx";
import Mascota from "../../components/Mascota.jsx";
import PasoAPaso from "../comun/PasoAPaso.jsx";
import { Banda, EntradaMate, Enunciado, Ficha, M, Q } from "../comun/piezas.jsx";
import { AlaVista } from "../numeros-reales/N4Jerarquia.jsx";
import { AlaVistaTras } from "../polinomios/P2MonomioPolinomio.jsx";
import { PrediccionVista } from "../expresiones-racionales/R3Multiplicar.jsx";
import { CTE, FinTras, LIN, TECLAS_MENOS, ex, pintar, suave, verAhora } from "./Q2Lineales.jsx";
import "../numeros-reales/numeros-reales.css";
import "./ecuaciones.css";

/*
 * Q3 · Ecuaciones lineales con fracciones   concepto: precalculo/lineal-con-fracciones
 *   id: pc-ec-a03-fracciones
 * Plan: temas/precalculo/ecuaciones/plan.md (Q3). Subtema: lineales (sesión 24).
 * Bases: ecuaciones lineales (Q2) y m. c. m. (T1 N7); el nombre «mínimo común denominador» es el de T5 R6.
 * Idea: si una ecuación lineal tiene fracciones, se multiplican los dos lados por el mínimo común
 *   denominador; se multiplica CADA término, también los que no tienen fracción. Queda una ecuación
 *   equivalente sin fracciones, que se resuelve como en Q2.
 * Lo que confunde (plan, E-Q3): multiplicar solo las fracciones y no los enteros (x/2 + 3 = 5 → x + 3 = 10).
 * Formato (plan): EJEMPLO RESUELTO + PREDICE Y REVELA con comprobación:
 *   P1 problema antes: el fondo de la oficina (un tercio a viajes y un cuarto a talleres suman 7
 *      millones, x/3 + x/4 = 7). El estudiante prueba por cuál número multiplicar (3, 4, 7 = la suma de
 *      denominadores, 12); solo con 12 no queda fracción. La barra del fondo se parte en doceavos: el
 *      tercio son 4 y el cuarto 3 (concreto → dibujo → símbolos, la misma pantalla).
 *   P2 predice y revela E-Q3 (ec3-q1): multiplicar el plato x/4 + 2 por 4 es tener 4 copias del plato:
 *      los cuatro cuartos de x forman una x y las unidades se vuelven 8 (x + 8, no x + 2).
 *   P3 ejemplo completo x/2 + 1/3 = x/6 + 3 con autoexplicación al elegir el número (ec3-q2): el 6
 *      rosa multiplica los cuatro términos y cada producto viaja a su resultado.
 *   P4 falta un paso: x/5 − 2 = x/2 + 1; el estudiante escribe en qué se vuelve el −2 (ec3-q3). Se
 *      resta 2x para que la x quede a la derecha con coeficiente positivo (da igual el lado).
 *   P5 tú solo: 2x/3 − 1 = x/2 + 2 (ec3-q4) + camino y ficha.
 * Colores (plan §6): x cian (también x/3), constante ámbar (también 1/3), la operación a los dos lados
 *   rosa con su signo escrito (· 6).
 * Mascotas (plan §6, fieles): el gato que comprueba con números (P1). Teo es el pasante (P2).
 * Números distintos de Q1, Q2 y de los Hacer de Gen (h01: x/4 + 1 = 3; h02: x/2 + 3 = 5).
 * Respaldo: problema antes de la explicación (Kapur, 2008); ejemplo resuelto que se retira (Renkl y
 *   Atkinson, 2003); autoexplicación en el paso clave (Chi y otros, 1994); refutación con predice y
 *   revela (Tippett, 2010); representaciones múltiples en la misma pantalla (Ainsworth, 2006); términos
 *   que se mueven (señalización, Mayer, 2009).
 * Fuente: Stewart, Redlin y Watson, Precálculo 6.ª ed., §1.5 («Ecuaciones lineales»: se multiplica por
 *   el mínimo común denominador para eliminar las fracciones); sílabo FIGO201I, sesión 24. Cifras inventadas.
 */

/* «x/3», «2x/3» en cian y «1/3» en ámbar como fracciones; el resto como en pintar(). */
const pf = (t) => t.split(" ").map((w) => {
  let m = w.match(/^(-?)(\d*x)\/(\d+)$/);
  if (m) return `${m[1]}\\color{${LIN}}{\\dfrac{${m[2]}}{${m[3]}}}`;
  m = w.match(/^(-?)(\d+)\/(\d+)$/);
  if (m) return `${m[1]}\\color{${CTE}}{\\dfrac{${m[2]}}{${m[3]}}}`;
  return pintar(w);
}).join(" ");
const FAC = "#F592CF";
/* El signo de la operación que se aplica a los dos lados también va en rosa (no solo el número). */
const rosa = (partes, ks) => partes.map((p) => (ks.includes(p.k) ? { ...p, rol: "fac" } : p));

/* ── P1 · El fondo: ¿por cuál número multiplicar? (problema antes) ─────── */
const PRUEBAS = [
  { n: 3, tex: "x + \\dfrac{3x}{4} = 21", nota: "Queda una fracción: 3 · x/4 = 3x/4. El 4 no divide a 3." },
  { n: 7, tex: "\\dfrac{7x}{3} + \\dfrac{7x}{4} = 49", nota: "Quedan las dos fracciones: ni 3 ni 4 dividen a 7. Sumar los denominadores no sirve." },
  { n: 4, tex: "\\dfrac{4x}{3} + x = 28", nota: "Queda una fracción: 4 · x/3 = 4x/3. El 3 no divide a 4." },
  { n: 12, tex: "4x + 3x = 84", nota: null },
];
/* Pinta las fracciones de x en cian y los números sueltos en ámbar, para las líneas de PRUEBAS. */
const pintaPrueba = (tex) => tex
  .replace(/\\dfrac\{(\d*x)\}\{(\d+)\}/g, `\\color{${LIN}}{\\dfrac{$1}{$2}}`)
  .replace(/(^|\s)(\d*x)(?=\s)/g, `$1\\color{${LIN}}{$2}`)
  .replace(/= (\d+)$/, `= \\color{${CTE}}{$1}`);

function Barra({ partida }) {
  return (
    <div className="ec-fondo" role="img"
      aria-label={partida
        ? "La barra del fondo partida en 12 cuadros iguales: el tercio de viajes son 4 cuadros y el cuarto de talleres son 3; juntos, 7 cuadros."
        : "La barra del fondo: un tercio para viajes y un cuarto para talleres; juntos son 7 millones."}>
      <div className="ec-fondo-barra">
        <span className="ec-fondo-viajes" />
        <span className="ec-fondo-talleres" />
        {Array.from({ length: 11 }, (_, i) => <span key={i} className="ec-fondo-raya" data-ve={partida ? "1" : undefined} style={{ left: `${((i + 1) * 100) / 12}%`, transitionDelay: `${i * 60}ms` }} />)}
      </div>
      <div className="ec-fondo-rot">
        <span><span className="t-lin ec-fondo-fr">x/3</span> viajes{partida && <b> = 4</b>}</span>
        <span><span className="t-lin ec-fondo-fr">x/4</span> talleres{partida && <b> = 3</b>}</span>
      </div>
      <p className="ec-fondo-total">Viajes y talleres juntos: <strong className="t-cte">7 millones</strong>{partida && <> = 7 cuadros</>}</p>
    </div>
  );
}

function P1Fondo({ listo }) {
  const [probados, setProbados] = useState([]);
  const ultimo = PRUEBAS.find((p) => p.n === probados[probados.length - 1]);
  const bien = ultimo?.n === 12;
  const res = useRef(null);
  const gato = useRef(null);
  useEffect(() => { if (ultimo) { const t = verAhora(res.current, "nearest", 120); return () => clearTimeout(t); } return undefined; }, [probados.length]); // eslint-disable-line react-hooks/exhaustive-deps
  useEffect(() => { if (bien) { const t = verAhora(gato.current, "nearest", suave() ? 1200 : 60); return () => clearTimeout(t); } return undefined; }, [bien]);
  return (
    <>
      <p className="pc-contexto">La oficina reparte un fondo: un <strong>tercio</strong> va a viajes y un <strong>cuarto</strong> a talleres. Juntos son <strong>7 millones</strong>. ¿De cuánto es el fondo?</p>
      <div className="pc-pizarra ec-sim">
        <span className="pc-rotulo">El fondo, en millones</span>
        <Barra partida={false} />
        <p className="ec-centro ec-grande"><span className="ec-sin-corte"><M t={pf("x/3 + x/4 = 7")} /></span></p>
        <p className="ec-tarea">¿Por cuál número multiplicas los dos lados para que no quede <strong>ninguna</strong> fracción? Prueba.</p>
        <div className="ec-ops" role="group" aria-label="Multiplicar los dos lados por">
          {PRUEBAS.map((p) => (
            <button key={p.n} type="button" className="ec-op" disabled={probados.includes(p.n) || bien}
              aria-label={`Multiplicar los dos lados por ${p.n}`}
              onClick={() => setProbados((v) => [...v, p.n])}><M t={`\\cdot\\,${p.n}`} /></button>
          ))}
        </div>
      </div>
      <div ref={res} style={{ scrollMarginBottom: 96 }} aria-live="polite">
        {ultimo && (
          <div className="pc-pizarra ec-lista" key={ultimo.n}>
            <span className="pc-rotulo">Los dos lados por {ultimo.n}</span>
            <ol>
              <li><span className="ec-sin-corte"><M t={pintaPrueba(ultimo.tex)} /></span><span className="ec-op-chica"><M t={`\\cdot\\,${ultimo.n}`} /> a los dos</span></li>
              {bien && <>
                <li><span className="ec-sin-corte"><M t={pintar("7x = 84")} /></span></li>
                <li><span className="ec-sin-corte"><M t={pintar("x = 12")} /></span><span className="ec-op-chica"><M t="\div 7" /> a los dos</span></li>
              </>}
            </ol>
            {bien && <Barra partida />}
            {bien ? <Banda tipo="bien">Con 12 no queda ninguna fracción. El fondo es de <strong>12 millones</strong>.</Banda>
              : <Banda tipo="casi">{ultimo.nota} Prueba otro.</Banda>}
          </div>
        )}
      </div>
      <div ref={gato} style={{ scrollMarginBottom: 96 }}>
        {bien && (
          <AlaVistaTras ms={1100}>
            <div className="pc-fila-mascota ec-gato">
              <Mascota especie="gato" puestos={["gafas"]} tamano={56} animo="tranquila" titulo="El gato, que comprueba con números" />
              <p className="ec-nota">Con 12: <span className="ec-sin-corte"><M t={`${pf("12/3 + 12/4")} = \\color{${CTE}}{4} + \\color{${CTE}}{3} = \\color{${CTE}}{7}`} /></span></p>
            </div>
            <p className="pc-porque">12 es el número más pequeño que 3 y 4 dividen: el <strong>mínimo común denominador</strong>. Multiplicar por 12 es contar en doceavos: el tercio son 4 cuadros y el cuarto, 3.</p>
            <FinTras ms={1200} listo={listo} />
          </AlaVistaTras>
        )}
      </div>
    </>
  );
}

/* ── P2 · Multiplicar es copiar todo el plato (predice y revela, E-Q3) ── */
/* Un cuarto de x y 2 unidades. Fase 0: un plato; 1: cuatro copias; 2: los cuartos forman una x. */
const PIEZAS = [0, 1, 2, 3].flatMap((r) => [
  { k: `q${r}`, q: true, r, f: [{ l: 30, t: 54 }, { l: 6, t: 6 + r * 34 }, { l: 6 + r * 11, t: 54 }] },
  ...[0, 1].map((j) => ({ k: `u${r}${j}`, r, f: [{ l: 48 + j * 8, t: 59 }, { l: 22 + j * 7, t: 11 + r * 34 }, { l: 64 + ((r * 2 + j) % 4) * 8, t: 46 + Math.floor((r * 2 + j) / 4) * 24 }] })),
]);
function Copias({ fase }) {
  return (
    <div className="ec-cop" data-fase={fase} role="img"
      aria-label={["El plato izquierdo: un cuarto de x y dos unidades.", "Cuatro copias del plato: cuatro cuartos de x y ocho unidades.", "Los cuatro cuartos de x forman una x entera; las unidades son 8: x + 8."][fase]}>
      {PIEZAS.map((p) => {
        const pos = p.f[fase];
        return (
          <span key={p.k} className={p.q ? "ec-cop-q" : "ec-cop-u"} aria-hidden="true"
            style={{ left: `${pos.l}%`, top: pos.t, opacity: fase === 0 && p.r > 0 ? 0 : 1 }}>{p.q && fase < 2 ? "x/4" : ""}</span>
        );
      })}
      {fase === 1 && <span className="ec-cop-x4">4 copias</span>}
      {fase === 2 && <><span className="ec-cop-xl">x</span><span className="ec-cop-tot"><M t={`\\color{${LIN}}{x} + \\color{${CTE}}{8}`} /></span></>}
    </div>
  );
}
function P2Copias({ listo }) {
  const q = Q("ec3-q1");
  const [op, setOp] = useState(null);
  const [fase, setFase] = useState(0);
  const [ver, setVer] = useState(false);
  const [toques, setToques] = useState(0);
  const piz = useRef(null);
  const boton = useRef(null);
  const res = useRef(null);
  useEffect(() => { if (toques > 1 && !fase) { const t = verAhora(boton.current, "nearest", suave() ? 900 : 30); return () => clearTimeout(t); } return undefined; }, [toques]); // eslint-disable-line react-hooks/exhaustive-deps
  useEffect(() => { if (op) { const t = verAhora(piz.current, "start", suave() ? 900 : 30); return () => clearTimeout(t); } return undefined; }, [op]);
  useEffect(() => {
    if (fase !== 1) return undefined;
    const t = setTimeout(() => setFase(2), suave() ? 1500 : 30);
    return () => clearTimeout(t);
  }, [fase]);
  useEffect(() => {
    if (fase !== 2) return undefined;
    const t = setTimeout(() => setVer(true), suave() ? 1300 : 30);
    return () => clearTimeout(t);
  }, [fase]);
  useEffect(() => { if (ver) { const t = verAhora(res.current, "nearest", 120); return () => clearTimeout(t); } return undefined; }, [ver]);
  return (
    <>
      <Enunciado q={q} datos={false} />
      <PrediccionVista q={q} onElegir={(o) => { setOp((x) => x || o); setToques((n) => n + 1); }} />
      {op && (
        <div className="pc-pizarra ec-sim" ref={piz} style={{ scrollMarginTop: 12, scrollMarginBottom: 96 }}>
          <span className="pc-rotulo">{fase ? "Por 4: cuatro copias del plato" : "El plato izquierdo"}</span>
          <p className="ec-centro"><M t={`${fase ? "\\color{#F592CF}{4}\\cdot\\Big(" : ""}${pf("x/4")} + \\color{${CTE}}{2}${fase ? "\\Big)" : ""}`} /></p>
          <Copias fase={fase} />
          {!fase && <button ref={boton} style={{ scrollMarginBottom: 96 }} type="button" className="pc-boton pc-boton-2 ec-boton-op" onClick={() => setFase(1)}>Multiplicar el plato por 4</button>}
        </div>
      )}
      <div ref={res} style={{ scrollMarginBottom: 96 }}>
        {ver && (
          <div className="pc-pizarra ec-lista">
            <span className="pc-rotulo">Los dos platos por 4</span>
            <ol>
              <li><span className="ec-sin-corte"><M t={pf("x/4 + 2 = 5")} /></span></li>
              <li><span className="ec-sin-corte"><M t={pintar("x + 8 = 20")} /></span><span className="ec-op-chica"><M t="\cdot\,4" /> a los dos</span></li>
              <li><span className="ec-sin-corte"><M t={pintar("x = 12")} /></span><span className="ec-op-chica"><M t="-\,8" /> a los dos</span></li>
            </ol>
            <p className="ec-nota">Teo había escrito <span className="ec-sin-corte"><M t={pintar("x + 2 = 20")} /></span>, que da <span className="ec-sin-corte"><M t={pintar("x = 18")} /></span>. Pero <span className="ec-sin-corte"><M t={`${pf("18/4")} + \\color{${CTE}}{2} = \\color{${CTE}}{6{,}5}`} /></span>, no 5.</p>
          </div>
        )}
      </div>
      {ver && (
        <AlaVistaTras ms={1400}>
          <p className="pc-porque">Multiplicar un lado por 4 es tener <strong>4 copias de todo</strong> el plato: el 2 también se copia. Se multiplica <strong>cada término</strong>, también los que no tienen fracción.</p>
          <FinTras ms={1200} listo={listo} />
        </AlaVistaTras>
      )}
    </>
  );
}

/* ── P3 · Ejemplo completo: el 6 multiplica los cuatro términos ───────── */
const P3_PASOS = [
  { partes: ex("\\dfrac{x}{2}:lin#a|+#o1|\\dfrac{1}{3}:cte#b|=#eq|\\dfrac{x}{6}:lin#c|+#o2|3:cte#d", "s0"),
    lectura: "x sobre 2 más un tercio igual a x sobre 6 más 3",
    porque: "Tres denominadores: 2, 3 y 6. Primero se quitan las fracciones.", pregunta: Q("ec3-q2") },
  { partes: ex("6:fac#m1|·#p1|\\dfrac{x}{2}:lin#a|+#o1|6:fac#m2|·#p2|\\dfrac{1}{3}:cte#b|=#eq|BR#br|6:fac#m3|·#p3|\\dfrac{x}{6}:lin#c|+#o2|6:fac#m4|·#p4|3:cte#d", "s1",
    { hacia: { a: "a2", m1: "a2", b: "b2", m2: "b2", c: "c2", m3: "c2", d: "d2", m4: "d2" } }),
    lectura: "6 por x sobre 2, más 6 por un tercio, igual a 6 por x sobre 6, más 6 por 3",
    porque: "Los dos lados por 6, el mínimo común denominador. El 6 va a cada término: también al 3, que no tiene fracción." },
  { partes: ex("3x:lin#a2|+#o1|2:cte#b2|=#eq|x:lin#c2|+#o2|18:cte#d2", "s2"), lectura: "3x más 2 igual a x más 18",
    porque: "6 ÷ 2 = 3, 6 ÷ 3 = 2, 6 ÷ 6 = 1 y 6 · 3 = 18. Sin fracciones, se sigue como antes." },
  { partes: rosa(ex("3x:lin#a2|+#o1|2:cte#b2|−#o3|x:fac#l1|=#eq|x:lin#c2|+#o2|18:cte#d2|−#o4|x:fac#r1", "s3", { desde: { l1: "c2" }, hacia: { a2: "f", l1: "f" } }), ["o3","o4"]),
    lectura: "3x más 2 menos x igual a x más 18 menos x", porque: "Se resta x a los dos lados." },
  { partes: ex("2x:lin#f|+#o1|2:cte#b2|=#eq|18:cte#d2", "s4"), lectura: "2x más 2 igual a 18",
    porque: "3x − x = 2x, y a la derecha x − x = 0." },
  { partes: rosa(ex("2x:lin#f|+#o1|2:cte#b2|−#o5|2:fac#l2|=#eq|18:cte#d2|−#o6|2:fac#r2", "s5", { desde: { r2: "b2" }, hacia: { d2: "g", r2: "g" } }), ["o5","o6"]),
    lectura: "2x más 2 menos 2 igual a 18 menos 2", porque: "Se resta 2 a los dos lados." },
  { partes: ex("2x:lin#f|=#eq|16:cte#g", "s6"), lectura: "2x igual a 16", porque: "18 − 2 = 16. Falta dividir." },
  { partes: ex("x:lin#h|=#eq|8:cte#i", "s7"), lectura: "x igual a 8",
    porque: "Los dos lados entre 2: x = 8. Comprobación: 4 + ⅓ a la izquierda y 1⅓ + 3 a la derecha; los dos dan 4⅓." },
];
function P3Completo({ listo }) {
  return (
    <>
      <p className="pc-contexto">Mira cómo el <strong className="t-fac">6</strong> llega a <strong>cada</strong> término.</p>
      <div className="ec-pasos-largos"><PasoAPaso pasos={P3_PASOS} onFin={listo} /></div>
    </>
  );
}

/* ── P4 · Falta un paso: en qué se vuelve el −2 ──────────────────────── */
const P4_RES = {
  respuesta: "-20", pideFactorizada: false,
  alAcertar: "Eso: 10 · (−2) = −20. El 10 multiplica todos los términos.",
  errores: [
    { expresion: "-2", codigo: "E-Q3", mensaje: "Así el −2 quedó igual: solo se multiplicaron las fracciones. El 10 va a cada término: 10 · (−2)." },
    { expresion: "20", codigo: "E-Q3b", mensaje: "Va con su signo: era −2, así que 10 · (−2) es negativo." },
    { expresion: "-10", codigo: "E-Q3c", mensaje: "Así se multiplicó por 5. Los dos lados van por 10, el mínimo común denominador: 10 · (−2)." },
    { expresion: "-12", codigo: "E-Q3d", mensaje: "Así se restó 10. Es multiplicar: 10 · (−2)." },
  ],
};
const P4_PASOS = [
  { partes: ex("\\dfrac{x}{5}:lin#a|−#o1|2:cte#b|=#eq|\\dfrac{x}{2}:lin#c|+#o2|1:cte#d", "t0"), lectura: "x sobre 5 menos 2 igual a x sobre 2 más 1",
    porque: "Denominadores 5 y 2: el mínimo común denominador es 10. Falta un paso, y lo escribes tú." },
  { partes: ex("10:fac#m1|·#p1|\\dfrac{x}{5}:lin#a|+#o1|10:fac#m2|·#p2|(#pa|-2:cte#b|)#pc|=#eq|BR#br|10:fac#m3|·#p3|\\dfrac{x}{2}:lin#c|+#o2|10:fac#m4|·#p4|1:cte#d", "t1",
    { hacia: { a: "a2", m1: "a2", b: "b2", m2: "b2", pa: "b2", pc: "b2", c: "c2", m3: "c2", d: "d2", m4: "d2" } }),
    lectura: "10 por x sobre 5, más 10 por menos 2, igual a 10 por x sobre 2, más 10 por 1", porque: "Los dos lados por 10, término por término. El −2 va con su signo." },
  { partes: ex("2x:lin#a2|−#o1|20:cte#b2|=#eq|5x:lin#c2|+#o2|10:cte#d2", "t2"), lectura: "2x menos 20 igual a 5x más 10",
    hueco: { q: Q("ec3-q3"), teclas: TECLAS_MENOS, placeholder: "Un número", ejercicio: P4_RES },
    porque: "10 ÷ 5 = 2, así que queda 2x. Y 10 · (−2) = −20: también el entero se multiplica." },
  { partes: rosa(ex("2x:lin#a2|−#o1|20:cte#b2|−#o3|2x:fac#l1|=#eq|5x:lin#c2|+#o2|10:cte#d2|−#o4|2x:fac#r1", "t3", { desde: { r1: "a2" }, hacia: { c2: "f", r1: "f" } }), ["o3","o4"]),
    lectura: "2x menos 20 menos 2x igual a 5x más 10 menos 2x", porque: "Se resta 2x a los dos lados: así la x queda a la derecha y con coeficiente positivo." },
  { partes: ex("-20:cte#b2|=#eq|3x:lin#f|+#o2|10:cte#d2", "t4"), lectura: "menos 20 igual a 3x más 10",
    porque: "A la izquierda 2x − 2x = 0; a la derecha 5x − 2x = 3x. La x puede quedar en cualquier lado." },
  { partes: rosa(ex("-20:cte#b2|−#o5|10:fac#l2|=#eq|3x:lin#f|+#o2|10:cte#d2|−#o6|10:fac#r2", "t5", { desde: { l2: "d2" }, hacia: { b2: "g", l2: "g" } }), ["o5","o6"]),
    lectura: "menos 20 menos 10 igual a 3x más 10 menos 10", porque: "Se resta 10 a los dos lados." },
  { partes: ex("-30:cte#g|=#eq|3x:lin#f", "t6"), lectura: "menos 30 igual a 3x", porque: "−20 − 10 = −30. Falta dividir entre 3." },
  { partes: ex("-10:cte#i|=#eq|x:lin#h", "t7"), lectura: "menos 10 igual a x",
    porque: "Los dos lados entre 3: x = −10. Comprobación: −10/5 − 2 = −4 y −10/2 + 1 = −4." },
];
function P4FaltaUno({ listo }) {
  return (
    <>
      <p className="pc-contexto">Otro ejemplo, al que le falta un paso.</p>
      <div className="ec-pasos-largos"><PasoAPaso pasos={P4_PASOS} onFin={listo} /></div>
    </>
  );
}

/* ── P5 · Tú solo + ficha ─────────────────────────────────────────────── */
const P5_RES = {
  respuesta: "18", pideFactorizada: false,
  alAcertar: "Eso: x = 18. Comprobación: 12 − 1 = 11 y 9 + 2 = 11.",
  errores: [
    { expresion: "3", codigo: "E-Q3", mensaje: "Con 3 la izquierda da 1 y la derecha 3,5. Se multiplicaron solo las fracciones: el −1 y el 2 también van por 6." },
    { expresion: "-18", codigo: "E-Q3e", mensaje: "Con −18 la izquierda da −13 y la derecha −7. Revisa 6 · 2x/3: 6 ÷ 3 = 2, y 2 · 2x = 4x." },
    { expresion: "6", codigo: "E-Q2", mensaje: "Con 6 la izquierda da 3 y la derecha 5. Ojo con el −6: para quitarlo se suma 6 a los dos lados (12 + 6)." },
  ],
};
const P5_LINEAS = [
  ["2x/3 - 1 = x/2 + 2", null], ["4x - 6 = 3x + 12", "\\cdot\\,6"], ["x - 6 = 12", "-\\,3x"], ["x = 18", "+\\,6"],
];
function P5Solo({ listo }) {
  const [bien, setBien] = useState(false);
  return (
    <>
      <div className="pc-pizarra ec-sim">
        <span className="pc-rotulo">Tu ecuación</span>
        <p className="ec-centro ec-grande"><span className="ec-sin-corte"><M t={pf("2x/3 - 1 = x/2 + 2")} /></span></p>
      </div>
      <EntradaMate q={Q("ec3-q4")} etiqueta="Tu respuesta" teclas={TECLAS_MENOS} placeholder="Un número" ejercicio={P5_RES} onBien={() => { setBien(true); listo(); }} />
      {bien && (
        <AlaVista>
          <div className="pc-pizarra ec-lista">
            <span className="pc-rotulo">Un camino</span>
            <ol>
              {P5_LINEAS.map(([t, op]) => (
                <li key={t}><span className="ec-sin-corte"><M t={pf(t)} /></span>{op && <span className="ec-op-chica"><M t={op} /> a los dos</span>}</li>
              ))}
            </ol>
          </div>
          <Ficha titulo="Ecuación lineal con fracciones" boton="Ver la ficha: ecuación con fracciones"
            definicion={<>Si una ecuación lineal tiene fracciones, se multiplican los dos lados por el
              <strong> mínimo común denominador</strong> (el m. c. m. de los denominadores):
              <span className="ec-sin-corte ec-def-f"><M t={`A = B \\iff \\color{${FAC}}{C}A = \\color{${FAC}}{C}B`} /></span>
              con C ≠ 0. Se multiplica <strong>cada término</strong>, también los que no tienen fracción. Queda una ecuación equivalente sin fracciones.</>}
            ejemplos={[
              { tex: "\\dfrac{x}{3} + \\dfrac{x}{4} = 7", nota: "Por 12 (3 y 4 dividen a 12): 4x + 3x = 84, x = 12." },
              { tex: "\\dfrac{x}{2} + \\dfrac{1}{3} = \\dfrac{x}{6} + 3", nota: "Por 6 (múltiplo de 2, 3 y 6): 3x + 2 = x + 18, x = 8." },
            ]}
            contraejemplos={[
              { tex: "\\dfrac{x}{4} + 2 = 5 \\to x + 2 = 20", nota: "Mal: el 2 también va por 4 (x + 8 = 20)." },
              { tex: "\\dfrac{x}{3} + \\dfrac{x}{4} = 7 \\;\\;(\\cdot\\,7)", nota: "Por 7 no sirve: queda 7x/3 + 7x/4 = 49. 7 es la suma de los denominadores, no un múltiplo de 3 y de 4." },
            ]} />
        </AlaVista>
      )}
    </>
  );
}

export const Q3 = {
  id: "pc-ec-a03-fracciones",
  etiqueta: "precalculo/lineal-con-fracciones",
  titulo: "Ecuaciones lineales con fracciones",
  pantallas: [
    { C: P1Fondo, titulo: "¿De cuánto es el fondo?" },
    { C: P2Copias, titulo: "Multiplicar los dos platos por 4" },
    { C: P3Completo, titulo: "Un ejemplo completo" },
    { C: P4FaltaUno, titulo: "Te falta un paso" },
    { C: P5Solo, titulo: "Ahora tú solo" },
  ],
};

export default function Q3Fracciones(props) {
  return <Aprender rotulo="Ecuaciones · Q3" titulo={Q3.titulo} etiqueta={Q3.etiqueta} pantallas={Q3.pantallas} {...props} />;
}
