import { useEffect, useRef, useState } from "react";
import Aprender from "../comun/Aprender.jsx";
import Mascota from "../../components/Mascota.jsx";
import Expresion, { e } from "../comun/Expresion.jsx";
import PasoAPaso from "../comun/PasoAPaso.jsx";
import { Banda, EntradaMate, Enunciado, Ficha, M, Q } from "../comun/piezas.jsx";
import { AlaVista } from "../numeros-reales/N4Jerarquia.jsx";
import { AlaVistaTras } from "../polinomios/P2MonomioPolinomio.jsx";
import { PrediccionVista } from "../expresiones-racionales/R3Multiplicar.jsx";
import "../numeros-reales/numeros-reales.css";
import "./ecuaciones.css";

/*
 * Q2 · Ecuaciones lineales   concepto: precalculo/ecuacion-lineal   id: pc-ec-a02-lineales
 * Plan: temas/precalculo/ecuaciones/plan.md (Q2). Subtema: lineales (sesión 24).
 * Bases: qué es resolver (Q1) y términos semejantes (T2 A4).
 * Idea: una ecuación lineal se resuelve DESHACIENDO en orden inverso lo que le pasó a la x, siempre a
 *   los dos lados: primero se juntan las x, luego se quita la constante, al final se divide.
 * Lo que confunde (plan): 2x + 6 = 10 → x + 6 = 5 (dividir un solo término, E-Q1); el signo al
 *   «pasar» (3x − 4 = 8 → 3x = 4, E-Q2).
 * Formato (plan): EJEMPLO RESUELTO QUE SE RETIRA; cada término se MUEVE de lado y el signo cambia en el
 *   movimiento, con su porqué (se sumó el opuesto a los dos lados):
 *   P1 problema antes: una máquina «× 4 y + 7» dio 31; el estudiante deshace en el orden que quiera; el
 *      gato mete el resultado en la máquina: solo el orden inverso vuelve a dar 31 (medias y zapatos).
 *   P2 predice y revela E-Q1 (ec2-q1): dividir entre 3 el plato 3x + 12 → se REPARTE todo en tres
 *      montones iguales: x + 4 en cada uno, no x + 12.
 *   P3 ejemplo completo 5x − 8 = 2x + 13 (la −2x y el +8 rosa caen en los dos lados y el término viaja),
 *      con autoexplicación del paso del −8 (ec2-q2).
 *   P4 falta un paso: 7x + 4 = 3x − 16; el estudiante escribe el lado derecho tras quitar el +4 (ec2-q3).
 *   P5 tú solo: 6x − 9 = 2x + 23 (ec2-q4), los pasos aparecen después y la ficha.
 * Colores (plan §6): x cian, constante ámbar, la operación a los dos lados rosa (siempre con su signo
 *   escrito: nunca solo color).
 * Mascotas (plan §6, fieles): el gato que comprueba con números (P1, P5). Teo es el pasante (P2).
 * Números distintos de Q1 y de los Hacer de Gen (h01: 2x + 6 = 10, 3x − 4 = 11, 5x + 3 = 2x + 15,
 *   x/4 + 1 = 3, 4x − 7 = 2x + 5; h02: 4x + 8 = 20, 3x − 4 = 8, x/2 + 3 = 5, 5x − 2 = 3x + 6).
 * Respaldo: problema antes de la explicación (Kapur, 2008); ejemplo resuelto que se retira (Renkl y
 *   Atkinson, 2003); autoexplicación en el paso clave (Chi y otros, 1994); refutación de una intuición
 *   falsa con predice y revela (Tippett, 2010); animación que muestra el movimiento del término
 *   (principio de señalización, Mayer, 2009).
 * Fuente: Stewart, Redlin y Watson, Precálculo 6.ª ed., §1.5 («Ecuaciones lineales», ejemplos 1 y 2);
 *   sílabo FIGO201I, sesión 24. Cifras inventadas.
 */

export const suave = () => window.matchMedia?.("(prefers-reduced-motion: no-preference)").matches;
export const verAhora = (el, block = "nearest", ms = 80) => setTimeout(() => el?.scrollIntoView({ block, behavior: suave() ? "smooth" : "auto" }), ms);
export const coma = (v) => (Number.isInteger(v) ? String(v) : String(Math.round(v * 100) / 100).replace(".", ",")).replace(/-/g, "−");
/* Coma decimal dentro de KaTeX sin espacio: 0{,}75. */
export const comaTex = (v) => coma(v).replace(",", "{,}").replace(/−/g, "-");
export const LIN = "#4FC9E0", CTE = "#F2C14E";
/* x en cian y números en ámbar (plan §6), para las líneas escritas a mano: «6x - 9 = 2x + 23». */
export const pintar = (t) => t.split(" ").map((w) => (/x$/.test(w) ? `\\color{${LIN}}{${w}}` : /^-?[\d{},]+$/.test(w) ? `\\color{${CTE}}{${w}}` : w)).join(" ");
export const TECLAS_MENOS = [{ v: "−", l: "−", a: "Menos" }, { v: "⌫", l: "⌫", a: "Borrar" }];

export function FinTras({ ms, listo }) {
  useEffect(() => { const t = setTimeout(listo, ms); return () => clearTimeout(t); }, []); // eslint-disable-line react-hooks/exhaustive-deps
  return null;
}

/*
 * Pasos de Expresion con movimiento: `desde` en la parte que nace (viaja desde ese término) y `hacia`
 * en la que se va (su fantasma viaja hasta allá). «÷» se escribe como operador propio.
 */
export const ex = (cad, pref, { desde = {}, hacia = {} } = {}) => cad.split("|").flatMap((t, i) => {
  if (t.startsWith("÷")) return [{ k: t.split("#")[1] || `${pref}d${i}`, op: "÷" }];
  return e(t, `${pref}${i}-`).map((p) => ({ ...p, ...(desde[p.k] ? { desde: desde[p.k] } : {}), ...(hacia[p.k] ? { hacia: hacia[p.k] } : {}) }));
});

/* ── P1 · La máquina: deshacer al revés (problema antes) ──────────────── */
const DESHACER = [
  { k: "m7", texto: "Restar 7", f: (v) => v - 7, tex: "-\\,7" },
  { k: "d4", texto: "Dividir entre\u00A04", f: (v) => v / 4, tex: "\\div 4" },
];
function P1Maquina({ listo }) {
  const [hechos, setHechos] = useState([]);
  const [intentos, setIntentos] = useState(0);
  const valores = hechos.reduce((acc, k) => [...acc, DESHACER.find((d) => d.k === k).f(acc[acc.length - 1])], [31]);
  const entrada = valores[valores.length - 1];
  const listos = hechos.length === 2;
  const vuelve = entrada * 4 + 7;
  const bien = listos && vuelve === 31;
  const gato = useRef(null);
  useEffect(() => { if (listos) { const t = verAhora(gato.current, "nearest", 200); return () => clearTimeout(t); } return undefined; }, [listos, intentos]);
  return (
    <>
      <p className="pc-contexto">Una máquina toma un número, lo <strong>multiplica por 4</strong> y después le <strong>suma 7</strong>. Salió <strong>31</strong>. ¿Qué número entró?</p>
      <div className="pc-pizarra ec-sim">
        <span className="pc-rotulo">La máquina</span>
        <div className="ec-maq" role="img" aria-label="Entra un número, se multiplica por 4, se le suma 7 y sale 31.">
          <span className="ec-maq-caja t-lin">{bien ? "6" : "?"}</span>
          <span className="ec-maq-op">× 4 →</span>
          <span className="ec-maq-caja ec-maq-mid">{bien ? "24" : ""}</span>
          <span className="ec-maq-op">+ 7 →</span>
          <span className="ec-maq-caja t-cte">31</span>
        </div>
        <p className="ec-tarea">Deshaz las dos operaciones desde la salida, en el orden que quieras.</p>
        <div className="ec-ops" role="group" aria-label="Deshacer">
          {DESHACER.map((d) => (
            <button key={d.k} type="button" className="ec-op" disabled={hechos.includes(d.k) || listos} onClick={() => setHechos((h) => [...h, d.k])}>{d.texto}</button>
          ))}
        </div>
        <ol className="ec-cadena" aria-live="polite">
          <li><M t={`\\color{${CTE}}{31}`} /></li>
          {hechos.map((k, i) => (
            <li key={k}><span className="ec-op-chica"><M t={DESHACER.find((d) => d.k === k).tex} /></span><M t={`\\to \\color{${CTE}}{${comaTex(valores[i + 1])}}`} /></li>
          ))}
        </ol>
      </div>
      <div ref={gato} style={{ scrollMarginBottom: 96 }}>
        {listos && (
          <div className="pc-pizarra ec-lista">
            <div className="pc-fila-mascota ec-gato">
              <Mascota especie="gato" puestos={["gafas"]} tamano={56} animo="tranquila" titulo="El gato, que comprueba con números" />
              <p className="ec-nota">Meto {coma(entrada)} en la máquina: <span className="ec-sin-corte"><M t={pintar(`${comaTex(entrada)} \\times 4 + 7 = ${comaTex(vuelve)}`)} /></span></p>
            </div>
            {bien
              ? <Banda tipo="bien">Sale 31: entró el <strong>6</strong>.</Banda>
              : <Banda tipo="casi">Sale {coma(vuelve)}, no 31. Prueba en el otro orden.</Banda>}
            {!bien && <button type="button" className="pc-boton pc-boton-2 pc-boton-chico ec-reinicio" onClick={() => { setHechos([]); setIntentos((n) => n + 1); }}>Empezar de nuevo</button>}
          </div>
        )}
      </div>
      {bien && (
        <AlaVistaTras ms={1100}>
          <p className="pc-porque">Se deshace <strong>al revés</strong>: lo último que se hizo (+ 7) es lo primero que se quita. Como medias y zapatos: te pones primero las medias; para quitártelas, primero los zapatos. <span className="ec-sin-corte"><M t={pintar("4x + 7 = 31")} /></span> es esta máquina: <span className="ec-sin-corte"><M t={pintar("x = 6")} /></span>.</p>
          <FinTras ms={1200} listo={listo} />
        </AlaVistaTras>
      )}
    </>
  );
}

/* ── P2 · Dividir es repartir todo el plato (predice y revela, E-Q1) ─── */
/* 3 fichas x y 12 unidades. Fase 0: juntas; fase 1: repartidas en tres montones iguales. */
const FICHAS = [
  ...[0, 1, 2].map((i) => ({ k: `x${i}`, x: true, a: { l: 4 + i * 15, t: 8 }, b: { l: 4.5 + i * 33.3, t: 8 } })),
  ...Array.from({ length: 12 }, (_, j) => {
    const g = Math.floor(j / 4), r = j % 4;
    return { k: `u${j}`, a: { l: 51 + (j % 6) * 8, t: j < 6 ? 8 : 34 }, b: { l: 6 + g * 33.3 + (r % 2) * 10, t: 52 + Math.floor(r / 2) * 26 } };
  }),
];
function Reparto({ fase }) {
  return (
    <div className="ec-rep" data-fase={fase} role="img"
      aria-label={fase ? "El plato 3x + 12 repartido en tres montones iguales: en cada uno una x y cuatro unidades, x + 4." : "El plato izquierdo: tres fichas x y doce unidades, 3x + 12."}>
      {fase === 1 && <><span className="ec-rep-raya" style={{ left: "33.3%" }} /><span className="ec-rep-raya" style={{ left: "66.6%" }} /></>}
      {FICHAS.map((f) => {
        const p = fase ? f.b : f.a;
        return <span key={f.k} className={f.x ? "ec-rep-x" : "ec-rep-u"} style={{ left: `${p.l}%`, top: p.t }} aria-hidden="true">{f.x ? "x" : ""}</span>;
      })}
      {fase === 1 && [0, 1, 2].map((g) => <span key={g} className="ec-rep-tot" style={{ left: `${g * 33.3}%` }}><M t="x + 4" /></span>)}
    </div>
  );
}
function P2Repartir({ listo }) {
  const q = Q("ec2-q1");
  const [op, setOp] = useState(null);
  const [fase, setFase] = useState(0);
  const [ver, setVer] = useState(false);
  const [toques, setToques] = useState(0);
  const piz = useRef(null);
  const boton = useRef(null);
  /* Tras cada opción (también tras un error), el botón rosa se trae a la vista: la devolución lo nombra. */
  useEffect(() => { if (toques > 1 && !fase) { const t = verAhora(boton.current, "nearest", suave() ? 900 : 30); return () => clearTimeout(t); } return undefined; }, [toques]); // eslint-disable-line react-hooks/exhaustive-deps
  const res = useRef(null);
  useEffect(() => { if (op) { const t = verAhora(piz.current, "start", suave() ? 900 : 30); return () => clearTimeout(t); } return undefined; }, [op]);
  useEffect(() => {
    if (!fase) return undefined;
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
          <span className="pc-rotulo">{fase ? "Entre 3: tres montones iguales" : "El plato izquierdo"}</span>
          <p className="ec-centro"><M t={`${fase ? "(" : ""}\\color{#4FC9E0}{3x} + \\color{#F2C14E}{12}${fase ? ")\\;\\color{#F592CF}{\\div 3}" : ""}`} /></p>
          <Reparto fase={fase} />
          {!fase && <button ref={boton} style={{ scrollMarginBottom: 96 }} type="button" className="pc-boton pc-boton-2 ec-boton-op" onClick={() => setFase(1)}>Repartir el plato entre 3</button>}
        </div>
      )}
      <div ref={res} style={{ scrollMarginBottom: 96 }}>
        {ver && (
          <div className="pc-pizarra ec-lista">
            <span className="pc-rotulo">Los dos platos entre 3</span>
            <ol>
              <li><span className="ec-sin-corte"><M t="\color{#4FC9E0}{3x} + \color{#F2C14E}{12} = \color{#F2C14E}{27}" /></span></li>
              <li><span className="ec-sin-corte"><M t="\color{#4FC9E0}{x} + \color{#F2C14E}{4} = \color{#F2C14E}{9}" /></span><span className="ec-op-chica"><M t="\div 3" /> a los dos</span></li>
              <li><span className="ec-sin-corte"><M t="\color{#4FC9E0}{x} = \color{#F2C14E}{5}" /></span><span className="ec-op-chica"><M t="-\,4" /> a los dos</span></li>
            </ol>
            <p className="ec-nota">Teo había escrito <span className="ec-sin-corte"><M t={pintar("x + 12 = 9")} /></span>, que da <span className="ec-sin-corte"><M t={pintar("x = -3")} /></span>. Pero <span className="ec-sin-corte"><M t={`3(\\color{${CTE}}{-3}) + \\color{${CTE}}{12} = \\color{${CTE}}{3}`} /></span>, no 27.</p>
          </div>
        )}
      </div>
      {ver && (
        <AlaVistaTras ms={1400}>
          <p className="pc-porque">Dividir un lado es repartirlo <strong>todo</strong>: se divide <strong>cada término</strong>, el 3x y también el 12. Con el orden inverso se evita: primero se resta 12 y al final se divide.</p>
          <FinTras ms={1200} listo={listo} />
        </AlaVistaTras>
      )}
    </>
  );
}

/* ── P3 · Ejemplo completo: cada término se mueve y el signo cambia en el viaje ── */
const P3_PASOS = [
  { partes: ex("5x:lin#a|−#o1|8:cte#b|=#eq|2x:lin#c|+#o2|13:cte#d", "s0"), lectura: "5x menos 8 igual a 2x más 13",
    porque: "Hay x en los dos lados. Primero se juntan en uno solo." },
  { partes: ex("5x:lin#a|−#o1|8:cte#b|−#o3|2x:fac#l2|=#eq|2x:lin#c|+#o2|13:cte#d|−#o4|2x:fac#r2", "s1", { desde: { l2: "c" }, hacia: { a: "f", l2: "f", c: "c0", r2: "c0" } }),
    lectura: "5x menos 8 menos 2x igual a 2x más 13 menos 2x", porque: "Se resta 2x a los dos lados (en rosa). Así el 2x de la derecha «pasa» a la izquierda como −2x." },
  { partes: ex("3x:lin#f|−#o1|8:cte#b|=#eq|13:cte#d", "s2"), lectura: "3x menos 8 igual a 13",
    porque: "5x − 2x = 3x, y a la derecha 2x − 2x = 0. Ahora, el 8 de la izquierda.", pregunta: Q("ec2-q2") },
  { partes: ex("3x:lin#f|−#o1|8:cte#b|+#o5|8:fac#l8|=#eq|13:cte#d|+#o6|8:fac#r8", "s3", { desde: { r8: "b" }, hacia: { d: "g", r8: "g" } }),
    lectura: "3x menos 8 más 8 igual a 13 más 8", porque: "Se suma 8 a los dos lados. A la izquierda, −8 + 8 = 0." },
  { partes: ex("3x:lin#f|=#eq|21:cte#g", "s4"), lectura: "3x igual a 21",
    porque: "13 + 8 = 21. El 8 llegó a la derecha con el signo cambiado porque se sumó 8 a los dos lados." },
  { partes: ex("3x:lin#f|÷#o7|3:fac#l3|=#eq|21:cte#g|÷#o8|3:fac#r3", "s5", { hacia: { f: "h", l3: "h", g: "i", r3: "i" } }),
    lectura: "3x entre 3 igual a 21 entre 3", porque: "Al final se deshace el × 3: los dos lados entre 3." },
  { partes: ex("x:lin#h|=#eq|7:cte#i", "s6"), lectura: "x igual a 7",
    porque: "x = 7. Comprobación: 5 · 7 − 8 = 27 y 2 · 7 + 13 = 27." },
];
function P3Completo({ listo }) {
  return (
    <>
      <p className="pc-contexto">Un ejemplo completo. Mira cómo cada término <strong>viaja</strong> de un lado al otro.</p>
      <div className="ec-pasos-largos"><PasoAPaso pasos={P3_PASOS} onFin={listo} /></div>
    </>
  );
}

/* ── P4 · Falta un paso: lo escribe el estudiante ─────────────────────── */
const P4_RES = {
  respuesta: "-20", pideFactorizada: false,
  alAcertar: "Eso: −16 − 4 = −20. Se restó 4 a los dos lados.",
  errores: [
    { expresion: "-12", codigo: "E-Q2", mensaje: "Así se sumó 4 a la derecha: −16 + 4. Para quitar el +4 de la izquierda se resta 4 a los dos lados." },
    { expresion: "20", codigo: "E-Q2b", mensaje: "Va con signo: −16 − 4 está más abajo de −16, así que es negativo." },
    { expresion: "-4", codigo: "E-Q1", mensaje: "Así se dividió −16 entre 4. Todavía no: primero se quita el +4 (orden inverso)." },
  ],
};
const P4_PASOS = [
  { partes: ex("7x:lin#a|+#o1|4:cte#b|=#eq|3x:lin#c|−#o2|16:cte#d", "t0"), lectura: "7x más 4 igual a 3x menos 16",
    porque: "Ahora falta un paso, y lo escribes tú." },
  { partes: ex("7x:lin#a|+#o1|4:cte#b|−#o3|3x:fac#l3|=#eq|3x:lin#c|−#o2|16:cte#d|−#o4|3x:fac#r3", "t1", { desde: { l3: "c" }, hacia: { a: "f", l3: "f", c: "c0", r3: "c0" } }),
    lectura: "7x más 4 menos 3x igual a 3x menos 16 menos 3x", porque: "Se resta 3x a los dos lados." },
  { partes: ex("4x:lin#f|+#o1|4:cte#b|=#eq|-16:cte#d", "t2"), lectura: "4x más 4 igual a menos 16",
    porque: "7x − 3x = 4x, y a la derecha no queda x." },
  { partes: ex("4x:lin#f|=#eq|-20:cte#g", "t3"), lectura: "4x igual a menos 20",
    hueco: { q: Q("ec2-q3"), teclas: TECLAS_MENOS, placeholder: "Un número", ejercicio: P4_RES },
    porque: "Se restó 4 a los dos lados: a la izquierda 4 − 4 = 0, a la derecha −16 − 4 = −20." },
  { partes: ex("4x:lin#f|÷#o7|4:fac#l4|=#eq|-20:cte#g|÷#o8|4:fac#r4", "t4", { hacia: { f: "h", l4: "h", g: "i", r4: "i" } }),
    lectura: "4x entre 4 igual a menos 20 entre 4", porque: "Al final, los dos lados entre 4." },
  { partes: ex("x:lin#h|=#eq|-5:cte#i", "t5"), lectura: "x igual a menos 5",
    porque: "x = −5. Comprobación: 7(−5) + 4 = −31 y 3(−5) − 16 = −31." },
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
  respuesta: "8", pideFactorizada: false,
  alAcertar: "Eso: x = 8. Comprobación: 6 · 8 − 9 = 39 y 2 · 8 + 23 = 39.",
  errores: [
    { expresion: "3.5", codigo: "E-Q2", mensaje: "Con 3,5 la izquierda da 12 y la derecha 30. Ojo con el −9: para quitarlo se suma 9 a los dos lados (23 + 9)." },
    { expresion: "4", codigo: "E-Q2c", mensaje: "Con 4 la izquierda da 15 y la derecha 31. Para quitar el 2x de la derecha se resta 2x a los dos lados: 6x − 2x." },
    { expresion: "32", codigo: "E-Q1", mensaje: "Con 32 no cuadra (183 contra 87). Llegaste a 4x = 32: falta dividir los dos lados entre 4." },
  ],
};
const P5_LINEAS = [
  ["6x - 9 = 2x + 23", null], ["4x - 9 = 23", "-\\,2x"], ["4x = 32", "+\\,9"], ["x = 8", "\\div 4"],
];
function P5Solo({ listo }) {
  const [bien, setBien] = useState(false);
  return (
    <>
      <div className="pc-pizarra ec-sim">
        <span className="pc-rotulo">Tu ecuación</span>
        <p className="ec-centro ec-grande"><span className="ec-sin-corte"><M t={pintar("6x - 9 = 2x + 23")} /></span></p>
      </div>
      <EntradaMate q={Q("ec2-q4")} etiqueta="Tu respuesta" teclas={TECLAS_MENOS} placeholder="Un número" ejercicio={P5_RES} onBien={() => { setBien(true); listo(); }} />
      {bien && (
        <AlaVista>
          <div className="pc-pizarra ec-lista">
            <span className="pc-rotulo">Un camino, en orden inverso</span>
            <ol>
              {P5_LINEAS.map(([t, op]) => (
                <li key={t}><span className="ec-sin-corte"><M t={pintar(t)} /></span>{op && <span className="ec-op-chica"><M t={op} /> a los dos</span>}</li>
              ))}
            </ol>
          </div>
          <Ficha titulo="Ecuación lineal" boton="Ver la ficha: ecuación lineal"
            definicion={<>Una <strong>ecuación lineal</strong> en x es una que se puede escribir como
              <span className="ec-sin-corte ec-def-f"><M t="ax + b = 0,\quad a \neq 0" /></span>
              Se resuelve con ecuaciones equivalentes, en <strong>orden inverso</strong>: se juntan las x en un lado, se quita la constante y se divide entre el coeficiente de x. Cada operación se hace a <strong>todos los términos</strong> de los dos lados.</>}
            ejemplos={[
              { tex: "5x - 8 = 2x + 13", nota: "Lineal: la x tiene exponente 1. Su solución es x = 7." },
              { tex: "\\dfrac{x}{2} + 3 = 7", nota: "También lineal: x/2 es ½ por x." },
              { tex: "4(x - 1) = 12", nota: "Lineal: al repartir queda 4x − 4 = 12." },
            ]}
            contraejemplos={[
              { tex: "x^2 + 3 = 7", nota: "No es lineal: la x va al cuadrado (cuadráticas, más adelante)." },
              { tex: "3x + 12 = 27 \\to x + 12 = 9", nota: "Mal: el 12 también se divide entre 3 (x + 4 = 9)." },
              { tex: "3x - 4 = 8 \\to 3x = 4", nota: "Mal: para quitar el −4 se suma 4 a los dos lados (3x = 12)." },
            ]} />
        </AlaVista>
      )}
    </>
  );
}

export const Q2 = {
  id: "pc-ec-a02-lineales",
  etiqueta: "precalculo/ecuacion-lineal",
  titulo: "Ecuaciones lineales: deshacer al revés",
  pantallas: [
    { C: P1Maquina, titulo: "¿Qué número entró?" },
    { C: P2Repartir, titulo: "Dividir los dos platos entre 3" },
    { C: P3Completo, titulo: "Un ejemplo completo" },
    { C: P4FaltaUno, titulo: "Te falta un paso" },
    { C: P5Solo, titulo: "Ahora tú solo" },
  ],
};

export default function Q2Lineales(props) {
  return <Aprender rotulo="Ecuaciones · Q2" titulo={Q2.titulo} etiqueta={Q2.etiqueta} pantallas={Q2.pantallas} {...props} />;
}
