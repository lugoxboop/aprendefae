import { useEffect, useRef, useState } from "react";
import Aprender from "../comun/Aprender.jsx";
import Mascota from "../../components/Mascota.jsx";
import Expresion from "../comun/Expresion.jsx";
import PasoAPaso from "../comun/PasoAPaso.jsx";
import { Banda, EntradaMate, Enunciado, Ficha, M, Q } from "../comun/piezas.jsx";
import { AlaVista } from "../numeros-reales/N4Jerarquia.jsx";
import { AlaVistaTras } from "../polinomios/P2MonomioPolinomio.jsx";
import { PrediccionVista } from "../expresiones-racionales/R3Multiplicar.jsx";
import { revisarExpresion } from "../../../temas/precalculo/ecuaciones/piezas/comun/algebra.js";
import { CTE, FinTras, LIN, ex, suave, verAhora } from "./Q2Lineales.jsx";
import "../numeros-reales/numeros-reales.css";
import "./ecuaciones.css";

/*
 * Q5 · Despejar una variable de una fórmula   concepto: precalculo/despejar-formula   id: pc-ec-a05-despejar
 * Plan: temas/precalculo/ecuaciones/plan.md (Q5). Subtema: lineales (sesión 24).
 * Bases: ecuaciones lineales (Q2).
 * Idea: en una fórmula, las letras que no se buscan son NÚMEROS que ya se conocen. Despejar una letra es
 *   resolver para ella con el mismo procedimiento de Q2: lo mismo a los dos lados, en orden inverso.
 * Lo que confunde (plan): despejar a medias (r = I/P: la t sigue pegada a r); dividir solo un factor o
 *   solo un término ((C − F)/v escrito C − F/v).
 * Formato (plan): EJEMPLO RESUELTO QUE SE RETIRA con el interés simple:
 *   P1 problema antes (cada letra es un número): el fondo A con números, 72 = 300 · r · 4; el estudiante
 *      elige las operaciones (restar 300 no quita un factor). Después, los MISMOS pasos con letras.
 *   P2 predice y revela (ec5-q1): Sofía divide I = P · r · t solo entre P; a la derecha queda r · t
 *      (despejada a medias). El gato lo comprueba con los números del fondo A.
 *   P3 ejemplo completo C = F + v · q → q, con autoexplicación de por qué se empieza por F (ec5-q2).
 *   P4 falta un paso: p = (a + b)/2 → b; el estudiante escribe 2p − a (ec5-q3).
 *   P5 tú solo: I = P · r · t → P (ec5-q4), el camino, la comprobación del gato y la ficha.
 * Colores (plan §6): la letra que se despeja en cian (es la incógnita); las letras conocidas y los números
 *   en ámbar (son constantes: «cada letra es un número»); la operación a los dos lados en rosa, con su
 *   signo escrito.
 * Mascotas (plan §6, fieles): el gato que comprueba con números (P2, P5). Teo y Sofía son los pasantes.
 * Números distintos de los Hacer de Gen (h04: I = 6, P = 40, t = 3; I = 9, P = 60, r = 0,05;
 *   P = 46, l = 15; F = 77) y de Q1–Q4.
 * Respuestas con varias letras: el revisor de Gen del tema (temas/…/comun/algebra.js, exacto, distingue
 *   mayúsculas), conectado a EntradaMate con `revisor` (mismo contrato { estado, mensaje }).
 * Respaldo: problema antes de la explicación (Kapur, 2008); ejemplo resuelto que se retira (Renkl y
 *   Atkinson, 2003); autoexplicación (Chi y otros, 1994); de lo concreto a lo abstracto con el mismo color
 *   por término (concreteness fading, Fyfe y otros, 2014); predice y revela (Tippett, 2010).
 * Fuente: Stewart, Redlin y Watson, Precálculo 6.ª ed., §1.5 («Resolver para una variable en términos de
 *   otras»); sílabo FIGO201I, sesión 24. Cifras inventadas.
 */

const L = (s) => `\\color{${LIN}}{${s}}`;
const K = (s) => `\\color{${CTE}}{${s}}`;
/* Las operaciones a los dos lados, en rosa también el signo (lección de Q3). */
const rosa = (partes, ks) => partes.map((p) => (ks.includes(p.k) ? { ...p, rol: "fac" } : p));

/* Respuesta abierta con letras: revisor exacto de Gen, con el contrato de EntradaMate. */
const conLetras = ({ pedida, tipicos, otro, alAcertar, arreglar = (s) => s }) => ({
  respuesta: pedida, pideFactorizada: false, alAcertar,
  revisor: (escrito) => {
    const r = revisarExpresion(arreglar(escrito), { pedida, tipicos, sinParentesis: false, reducida: false });
    if (r.ok) return { estado: "bien" };
    if (r.motivo === "vacio" || r.motivo === "ilegible") return { estado: "ilegible", mensaje: "No alcanzo a leerla. Usa las letras, los signos y los paréntesis de las teclas." };
    return { estado: "error", mensaje: r.retro || otro };
  },
});

/* ── P1 · Cada letra es un número (problema antes) ────────────────────── */
const OPS = [
  { k: "m300", texto: "Restar 300", tex: "-\\,300" },
  { k: "d300", texto: "Dividir entre 300", tex: "\\div 300", letra: "\\div P" },
  { k: "d4", texto: "Dividir entre 4", tex: "\\div 4", letra: "\\div t" },
];
const NUM = {
  "": `${K(72)} = ${K(300)} \\cdot ${L("r")} \\cdot ${K(4)}`,
  d300: `\\dfrac{${K(72)}}{${K(300)}} = ${L("r")} \\cdot ${K(4)}`,
  d4: `\\dfrac{${K(72)}}{${K(4)}} = ${K(300)} \\cdot ${L("r")}`,
  dos: `\\dfrac{${K(72)}}{${K(300)} \\cdot ${K(4)}} = ${L("r")}`,
};
const LET = {
  "": `${K("I")} = ${K("P")} \\cdot ${L("r")} \\cdot ${K("t")}`,
  d300: `\\dfrac{${K("I")}}{${K("P")}} = ${L("r")} \\cdot ${K("t")}`,
  d4: `\\dfrac{${K("I")}}{${K("t")}} = ${K("P")} \\cdot ${L("r")}`,
  dos: `\\dfrac{${K("I")}}{${K("P")} \\cdot ${K("t")}} = ${L("r")}`,
};
function P1Numeros({ listo }) {
  const [hechos, setHechos] = useState([]);
  const [aviso, setAviso] = useState(false);
  const [letras, setLetras] = useState(false);
  const listos = hechos.length === 2;
  const fin = useRef(null);
  const bloque = useRef(null);
  useEffect(() => { if (listos) { const t = verAhora(fin.current, "nearest", 300); return () => clearTimeout(t); } return undefined; }, [listos]);
  useEffect(() => { if (letras) { const t = verAhora(bloque.current, "start", suave() ? 400 : 30); return () => clearTimeout(t); } return undefined; }, [letras]);
  const tocar = (o) => {
    if (o.k === "m300") { setAviso(true); return; }
    setAviso(false);
    setHechos((h) => (h.includes(o.k) ? h : [...h, o.k]));
  };
  const linea = (i) => (i === 0 ? "" : i === 1 ? hechos[0] : "dos");
  return (
    <>
      <p className="pc-contexto">Teo busca la tasa <M t={L("r")} /> de un fondo. Usa el interés simple: <span className="ec-sin-corte"><M t={LET[""]} /></span></p>
      <p className="ec-nota ec-leyenda"><span><M t={K("I")} /> interés</span><span><M t={K("P")} /> lo invertido</span><span><M t={L("r")} /> tasa anual</span><span><M t={K("t")} /> años</span></p>
      <div className="pc-pizarra ec-sim">
        <span className="pc-rotulo">Fondo A, con números</span>
        <p className="ec-centro ec-grande"><span className="ec-sin-corte"><M t={NUM[""]} /></span></p>
        <p className="ec-tarea">Deja r sola: elige qué hacer a los dos lados.</p>
        <div className="ec-ops ec-ops-3" role="group" aria-label="Operación a los dos lados">
          {OPS.map((o) => (
            <button key={o.k} type="button" className="ec-op" disabled={hechos.includes(o.k) || listos} onClick={() => tocar(o)}>{o.texto}</button>
          ))}
        </div>
        {aviso && <Banda tipo="casi">El 300 <strong>multiplica</strong> a r, no le suma: restarlo no lo quita. Lo contrario de multiplicar es dividir.</Banda>}
        <ol className="ec-lista-ol" aria-live="polite">
          <li><span className="ec-sin-corte"><M t={NUM[""]} /></span></li>
          {hechos.map((k, i) => (
            <li key={k} className="ec-entra"><span className="ec-sin-corte"><M t={NUM[linea(i + 1)]} /></span><span className="ec-op-chica"><M t={OPS.find((o) => o.k === k).tex} /> a los dos</span></li>
          ))}
        </ol>
      </div>
      <div ref={fin} style={{ scrollMarginBottom: 96 }}>
        {listos && (
          <div className="pc-pizarra ec-lista">
            <p className="ec-centro"><span className="ec-sin-corte"><M t={`${L("r")} = \\dfrac{${K(72)}}{${K(1200)}} = ${K("0{,}06")}`} /></span></p>
            <Banda tipo="bien">El fondo A rinde <strong>6 % al año</strong>. Pero hay más fondos: ¿se repite todo con cada uno?</Banda>
            {!letras && <button type="button" className="pc-boton pc-boton-2 ec-boton-op" onClick={() => setLetras(true)}>Hacer los mismos pasos con letras</button>}
          </div>
        )}
      </div>
      <div ref={bloque} style={{ scrollMarginTop: 12, scrollMarginBottom: 96 }}>
        {letras && (
          <div className="pc-pizarra ec-lista ec-par">
            <span className="pc-rotulo">Los mismos pasos, con letras</span>
            <ol>
              {[0, 1, 2].map((i) => (
                <li key={i} className={i ? "ec-entra" : undefined} style={i ? { animationDelay: `${i * 0.6}s` } : undefined}>
                  <span className="ec-par-num"><M t={NUM[linea(i)]} /></span>
                  <span className="ec-par-let"><span className="ec-sin-corte"><M t={LET[linea(i)]} /></span>{i > 0 && <span className="ec-op-chica"><M t={OPS.find((o) => o.k === hechos[i - 1]).letra} /> a los dos</span>}</span>
                </li>
              ))}
            </ol>
          </div>
        )}
      </div>
      {letras && (
        <AlaVistaTras ms={2000}>
          <p className="pc-porque">Cada letra es un <strong>número que ya se conoce</strong>: se despeja igual, con lo mismo a los dos lados. Así sirve para todo fondo. Con <span className="ec-sin-corte"><M t={`${K("I")} = ${K(40)},\\ ${K("P")} = ${K(250)},\\ ${K("t")} = ${K(2)}`} /></span>: <span className="ec-sin-corte"><M t={`${L("r")} = \\dfrac{${K(40)}}{${K(500)}} = ${K("0{,}08")}`} /></span>.</p>
          <FinTras ms={1200} listo={listo} />
        </AlaVistaTras>
      )}
    </>
  );
}

/* ── P2 · Despejar a medias (predice y revela) ─────────────────────────── */
const P2_ANTES = ex("I:cte#i|=#eq|P:cte#p|·#m1|r:lin#r|·#m2|t:cte#t", "a");
const P2_DIV = rosa(ex("I:cte#i|÷#d1|P:fac#pl|=#eq|P:cte#p|·#m1|r:lin#r|·#m2|t:cte#t|÷#d2|P:fac#pr", "b", { desde: { pl: "p", pr: "p" } }), ["d1", "d2"]);
const P2_DESP = ex("\\dfrac{I}{P}:cte#ip|=#eq|r:lin#r|·#m2|t:cte#t", "c");
const conHacia = (partes, hacia) => partes.map((p) => (hacia[p.k] ? { ...p, hacia: hacia[p.k] } : p));
function P2Medias({ listo }) {
  const q = Q("ec5-q1");
  const [op, setOp] = useState(null);
  const [toques, setToques] = useState(0);
  const [fase, setFase] = useState(0);
  const piz = useRef(null);
  const gato = useRef(null);
  /* Tras cada opción (también tras un error) se trae la pizarra: la devolución dice «míralo en la pizarra». */
  useEffect(() => { if (toques && !fase) { const t = verAhora(piz.current, "start", suave() ? 1500 : 30); return () => clearTimeout(t); } return undefined; }, [toques]); // eslint-disable-line react-hooks/exhaustive-deps
  useEffect(() => {
    if (fase !== 1) return undefined;
    const t = setTimeout(() => setFase(2), suave() ? 1300 : 60);
    return () => clearTimeout(t);
  }, [fase]);
  useEffect(() => { if (fase === 2) { const t = verAhora(gato.current, "nearest", suave() ? 900 : 60); return () => clearTimeout(t); } return undefined; }, [fase]);
  const partes = fase === 0 ? P2_ANTES : fase === 1 ? conHacia(P2_DIV, { i: "ip", pl: "ip" }) : P2_DESP;
  return (
    <>
      <Enunciado q={q} datos={false} />
      <PrediccionVista q={q} onElegir={(o) => { setOp((x) => x || o); setToques((n) => n + 1); }} />
      {op && (
        <div className="pc-pizarra ec-sim" ref={piz} style={{ scrollMarginTop: 12, scrollMarginBottom: 96 }}>
          <span className="pc-rotulo">{fase ? "Los dos lados entre P" : "La fórmula de Sofía"}</span>
          <div className="ec-centro ec-grande ec-expr"><Expresion partes={partes} lectura={fase === 2 ? "I sobre P igual a r por t" : fase === 1 ? "I entre P igual a P por r por t, entre P" : "I igual a P por r por t"} /></div>
          {fase === 0 && <button type="button" className="pc-boton pc-boton-2 ec-boton-op" onClick={() => setFase(1)}>Dividir los dos lados entre P</button>}
          {fase === 2 && <p className="ec-nota ec-centro-txt">P ÷ P = 1 se va. La <strong>t</strong> sigue pegada a r.</p>}
        </div>
      )}
      <div ref={gato} style={{ scrollMarginBottom: 96 }}>
        {fase === 2 && (
          <div className="pc-pizarra ec-lista">
            <div className="pc-fila-mascota ec-gato">
              <Mascota especie="gato" puestos={["gafas"]} tamano={56} animo="tranquila" titulo="El gato, que comprueba con números" />
              <p className="ec-nota">Lo compruebo con el fondo A:<br /><span className="ec-sin-corte"><M t={`${K("I")} = ${K(72)},\\ ${K("P")} = ${K(300)},\\ ${K("t")} = ${K(4)}`} /></span></p>
            </div>
            <ol>
              <li><span className="ec-sin-corte"><M t={`\\dfrac{${K("I")}}{${K("P")}} = \\dfrac{${K(72)}}{${K(300)}} = ${K("0{,}24")}`} /></span></li>
              <li><span className="ec-sin-corte"><M t={`${L("r")} \\cdot ${K("t")} = ${K("0{,}06")} \\cdot ${K(4)} = ${K("0{,}24")}`} /></span><span className="ec-check">igual</span></li>
            </ol>
            <p className="ec-nota">Si Sofía escribe <M t={`${L("r")} = ${K("\\dfrac{I}{P}")}`} />, le da 24 % y no 6 %.</p>
          </div>
        )}
      </div>
      {fase === 2 && (
        <AlaVistaTras ms={1500}>
          <p className="pc-porque">Dividir entre P quita solo la P. Con la t todavía multiplicando, r está <strong>despejada a medias</strong>. Falta dividir los dos lados también entre t: <span className="ec-sin-corte"><M t={LET.dos} /></span>.</p>
          <FinTras ms={1200} listo={listo} />
        </AlaVistaTras>
      )}
    </>
  );
}

/* ── P3 · Ejemplo completo: C = F + v · q → q ─────────────────────────── */
const P3_PASOS = [
  { partes: ex("C:cte#c|=#eq|F:cte#f|+#o1|v:cte#v|·#m|q:lin#q", "s0"), lectura: "C igual a F más v por q",
    porque: "Se quiere q sola. C, F y v son números que ya se conocen. A q se le hizo · v y luego + F: lo último que se hizo se deshace primero." },
  { partes: rosa(ex("C:cte#c|−#o2|F:fac#fl|=#eq|F:cte#f|+#o1|v:cte#v|·#m|q:lin#q|−#o3|F:fac#fr", "s1", { desde: { fl: "f" } }), ["o2", "o3"]),
    lectura: "C menos F igual a F más v por q menos F", porque: "Se resta F a los dos lados (en rosa).", pregunta: Q("ec5-q2") },
  { partes: ex("C:cte#c|−#o2|F:cte#fl|=#eq|v:cte#v|·#m|q:lin#q", "s2"), lectura: "C menos F igual a v por q",
    porque: "A la derecha, F − F = 0. Queda v · q: v multiplica a q, así que se divide entre v." },
  { partes: rosa(ex("(#pa|C:cte#c|−#o2|F:cte#fl|)#pc|÷#d1|v:fac#vl|=#eq|v:cte#v|·#m|q:lin#q|÷#d2|v:fac#vr", "s3", { desde: { vl: "v", vr: "v" }, hacia: { pa: "res", c: "res", o2: "res", fl: "res", pc: "res", vl: "res" } }), ["d1", "d2"]),
    lectura: "C menos F, entre v, igual a v por q entre v", porque: "Se divide entre v TODO el lado izquierdo: por eso C − F va entre paréntesis, no solo la F." },
  { partes: ex("\\dfrac{C - F}{v}:cte#res|=#eq|q:lin#q", "s4"), lectura: "C menos F, sobre v, igual a q",
    porque: "A la derecha, v ÷ v = 1: q quedó sola." },
  { partes: ex("q:lin#q|=#eq|\\dfrac{C - F}{v}:cte#res", "s5"), lectura: "q igual a C menos F, sobre v",
    porque: <>Con números inventados: <span className="ec-sin-corte"><M t={`${K("C")} = ${K(900)},\\ ${K("F")} = ${K(300)},\\ ${K("v")} = ${K(20)}`} /></span> dan <span className="ec-sin-corte"><M t={`${L("q")} = ${K(600)} \\div ${K(20)} = ${K(30)}`} /></span> asistentes. Y <span className="ec-sin-corte"><M t={`${K(300)} + ${K(20)} \\cdot ${K(30)} = ${K(900)}`} /></span>.</> },
];
function P3Completo({ listo }) {
  return (
    <>
      <p className="pc-contexto">Costo de un taller: <span className="ec-sin-corte"><M t={`${K("C")} = ${K("F")} + ${K("v")} \\cdot ${L("q")}`} /></span></p>
      <p className="ec-nota ec-leyenda"><span><M t={K("C")} /> costo total</span><span><M t={K("F")} /> costo fijo</span><span><M t={K("v")} /> costo por asistente</span><span><M t={L("q")} /> asistentes</span></p>
      <p className="ec-tarea">Despeja q: déjala sola.</p>
      <div className="ec-pasos-largos"><PasoAPaso pasos={P3_PASOS} onFin={listo} /></div>
    </>
  );
}

/* ── P4 · Falta un paso: p = (a + b)/2 → b ────────────────────────────── */
const FR = `\\dfrac{\\color{${CTE}}{a} + \\color{${LIN}}{b}}{\\color{${CTE}}{2}}`;
const P4_RES = conLetras({
  pedida: "2p-a",
  tipicos: [
    { resp: "2p+a", retro: "Para quitar el + a de la derecha se resta la letra a en los dos lados: queda 2p − a." },
    { resp: "p-a", retro: "Falta el 2: el lado izquierdo ya es 2p, no p." },
    { resp: "2p-2a", retro: "Se resta a una sola vez: 2p − a. El 2 multiplica a p, no a a." },
    { resp: "a-2p", retro: "Al revés: se resta a, así que es 2p − a." },
  ],
  otro: "No da b. Resta a a los dos lados de 2p = a + b y mira qué queda a la izquierda.",
  alAcertar: "Eso: 2p − a. A la derecha, a − a = 0 y b queda sola.",
});
const TECLAS_P4 = [{ v: "2", l: "2" }, { v: "p", l: "p" }, { v: "a", l: "a" }, { v: "−", l: "−", a: "Menos" }, { v: "+", l: "+", a: "Más" }, { v: "(", l: "(" }, { v: ")", l: ")" }, { v: "⌫", l: "⌫", a: "Borrar" }];
const P4_PASOS = [
  { partes: [{ k: "p", tex: "p", rol: "cte" }, { k: "eq", op: "=" }, { k: "fr", tex: FR }], lectura: "p igual a a más b, sobre 2",
    porque: "Se quiere b sola. Lo último que se hizo fue dividir entre 2: se deshace primero. A este ejemplo le falta un paso." },
  { partes: [{ k: "dl", tex: "2", rol: "fac" }, { k: "x1", op: "·", rol: "fac" }, { k: "p", tex: "p", rol: "cte" }, { k: "eq", op: "=" }, { k: "fr", tex: FR }, { k: "x2", op: "·", rol: "fac" }, { k: "dr", tex: "2", rol: "fac" }],
    lectura: "2 por p igual a a más b, sobre 2, por 2", porque: "Se multiplica por 2 a los dos lados." },
  { partes: [{ k: "dl", tex: "2", rol: "cte" }, { k: "p", tex: "p", rol: "cte" }, { k: "eq", op: "=" }, { k: "a", tex: "a", rol: "cte" }, { k: "o1", op: "+" }, { k: "b", tex: "b", rol: "lin" }],
    lectura: "2p igual a a más b", porque: "A la derecha, ÷ 2 y · 2 se anulan: queda a + b." },
  { partes: [{ k: "dl", tex: "2", rol: "cte" }, { k: "p", tex: "p", rol: "cte" }, { k: "o2", op: "-", rol: "fac" }, { k: "a2", tex: "a", rol: "fac", desde: "a" }, { k: "eq", op: "=" }, { k: "a", tex: "a", rol: "cte" }, { k: "o1", op: "+" }, { k: "b", tex: "b", rol: "lin" }, { k: "o3", op: "-", rol: "fac" }, { k: "a3", tex: "a", rol: "fac", desde: "a" }],
    lectura: "2p menos a igual a a más b menos a", porque: "Se resta la letra a en los dos lados (en rosa). Ahora lo escribes tú." },
  { partes: [{ k: "dl", tex: "2", rol: "cte" }, { k: "p", tex: "p", rol: "cte" }, { k: "o2", op: "-" }, { k: "a2", tex: "a", rol: "cte", desde: "a" }, { k: "eq", op: "=" }, { k: "b", tex: "b", rol: "lin" }],
    lectura: "2p menos a igual a b",
    hueco: { q: Q("ec5-q3"), teclas: TECLAS_P4, placeholder: "Con p y a", ejercicio: P4_RES },
    porque: "A la derecha, a − a = 0 y b quedó sola." },
  { partes: [{ k: "b", tex: "b", rol: "lin" }, { k: "eq", op: "=" }, { k: "dl", tex: "2", rol: "cte" }, { k: "p", tex: "p", rol: "cte" }, { k: "o2", op: "-" }, { k: "a2", tex: "a", rol: "cte" }],
    lectura: "b igual a 2p menos a", porque: <>Comprobación con números inventados: <span className="ec-sin-corte"><M t={`${K("p")} = ${K(7)},\\ ${K("a")} = ${K(6)}`} /></span> dan <span className="ec-sin-corte"><M t={`${L("b")} = ${K(14)} - ${K(6)} = ${K(8)}`} /></span>. Y <span className="ec-sin-corte"><M t={`(${K(6)} + ${K(8)}) \\div ${K(2)} = ${K(7)}`} /></span>.</> },
];
function P4FaltaUno({ listo }) {
  return (
    <>
      <p className="pc-contexto">Promedio del gasto de dos meses: <span className="ec-sin-corte"><M t={`${K("p")} = ${FR}`} /></span>. Teo conoce el promedio <M t={K("p")} /> y el mes <M t={K("a")} />; busca el mes <M t={L("b")} />.</p>
      <div className="ec-pasos-largos"><PasoAPaso pasos={P4_PASOS} onFin={listo} /></div>
    </>
  );
}

/* ── P5 · Tú solo + ficha ─────────────────────────────────────────────── */
const P5_RES = conLetras({
  pedida: "I/(r*t)",
  arreglar: (s) => String(s).replace(/i/g, "I").replace(/[RT]/g, (c) => c.toLowerCase()),
  tipicos: [
    { resp: "I*r*t", retro: "r y t multiplican a P: para quitarlas se divide, no se multiplica." },
    { resp: "I/r", retro: "Despejada a medias: la t sigue multiplicando a P. Divide también entre t." },
    { resp: "I/t", retro: "Despejada a medias: la r sigue multiplicando a P. Divide también entre r." },
    { resp: "r*t/I", retro: "Al revés: I va arriba y r · t abajo." },
    { resp: "I-r-t", retro: "r y t multiplican a P, no suman: se quitan dividiendo." },
    { resp: "I/r*t", retro: "Sin paréntesis, solo la r queda dividiendo y la t multiplica. Divide entre todo r · t: I ÷ (r · t)." },
  ],
  otro: "No da P. Divide los dos lados de I = P · r · t entre lo que acompaña a P.",
  alAcertar: "Eso: P = I ÷ (r · t). Se dividieron los dos lados entre r y entre t.",
});
const TECLAS_P5 = [{ v: "I", l: "I" }, { v: "r", l: "r" }, { v: "t", l: "t" }, { v: "/", l: "÷", a: "Dividir" }, { v: "·", l: "·", a: "Por" }, { v: "(", l: "(" }, { v: ")", l: ")" }, { v: "⌫", l: "⌫", a: "Borrar" }];
function P5Solo({ listo }) {
  const [bien, setBien] = useState(false);
  return (
    <>
      <div className="pc-pizarra ec-sim">
        <span className="pc-rotulo">Tu fórmula</span>
        <p className="ec-centro ec-grande"><span className="ec-sin-corte"><M t={`${K("I")} = ${L("P")} \\cdot ${K("r")} \\cdot ${K("t")}`} /></span></p>
        <p className="ec-nota ec-centro-txt">Ahora se busca lo invertido, <M t={L("P")} />.</p>
      </div>
      <EntradaMate q={Q("ec5-q4")} etiqueta="Tu respuesta" teclas={TECLAS_P5} placeholder="I, r, t y ( )" ejercicio={P5_RES} onBien={() => { setBien(true); listo(); }} />
      {bien && (
        <AlaVista>
          <div className="pc-pizarra ec-lista">
            <span className="pc-rotulo">Un camino</span>
            <ol>
              <li><span className="ec-sin-corte"><M t={`${K("I")} = ${L("P")} \\cdot ${K("r")} \\cdot ${K("t")}`} /></span></li>
              <li><span className="ec-sin-corte"><M t={`\\dfrac{${K("I")}}{${K("r")} \\cdot ${K("t")}} = ${L("P")}`} /></span><span className="ec-op-chica"><M t="\div (r \cdot t)" /> a los dos</span></li>
            </ol>
            <div className="pc-fila-mascota ec-gato">
              <Mascota especie="gato" puestos={["gafas"]} tamano={56} animo="tranquila" titulo="El gato, que comprueba con números" />
              <p className="ec-nota">Lo compruebo con <span className="ec-sin-corte"><M t={`${K("I")} = ${K(36)},\\ ${K("r")} = ${K("0{,}04")},\\ ${K("t")} = ${K(3)}`} /></span>:</p>
            </div>
            <ol>
              <li><span className="ec-sin-corte"><M t={`${L("P")} = \\dfrac{${K(36)}}{${K("0{,}04")} \\cdot ${K(3)}}`} /></span> <span className="ec-sin-corte"><M t={`= \\dfrac{${K(36)}}{${K("0{,}12")}} = ${K(300)}`} /></span></li>
              <li><span className="ec-sin-corte"><M t={`${K(300)} \\cdot ${K("0{,}04")} \\cdot ${K(3)} = ${K(36)}`} /></span><span className="ec-check">da I</span></li>
            </ol>
          </div>
          <Ficha titulo="Despejar una variable de una fórmula" boton="Ver la ficha: despejar una variable"
            definicion={<><strong>Despejar</strong> una variable es resolver la fórmula para esa letra: dejarla sola a un lado del igual.
              Las demás letras se tratan como <strong>números conocidos</strong>. Se hacen las mismas operaciones de siempre, en <strong>orden inverso</strong>, con lo mismo a cada lado.</>}
            ejemplos={[
              { tex: `${L("r")} = \\dfrac{${K("I")}}{${K("Pt")}}`, nota: "De I = Prt: los dos lados entre P y entre t." },
              { tex: `${L("q")} = \\dfrac{${K("C")} - ${K("F")}}{${K("v")}}`, nota: "De C = F + vq: primero − F, luego ÷ v (todo C − F)." },
              { tex: `${L("b")} = ${K("2p")} - ${K("a")}`, nota: "De p = (a + b)/2: primero · 2, luego − a." },
            ]}
            contraejemplos={[
              { tex: `${L("r")} = \\dfrac{${K("I")}}{${K("P")}}`, nota: "De I = Prt: a medias, la t sigue multiplicando a r." },
              { tex: `${L("q")} = ${K("C")} - \\dfrac{${K("F")}}{${K("v")}}`, nota: "De C = F + vq: mal, se dividió solo la F. Va todo C − F entre v." },
              { tex: `${L("b")} = ${K("2p")} + ${K("a")}`, nota: "De 2p = a + b: mal, para quitar + a se resta la letra a." },
            ]} />
        </AlaVista>
      )}
    </>
  );
}

export const Q5 = {
  id: "pc-ec-a05-despejar",
  etiqueta: "precalculo/despejar-formula",
  titulo: "Despejar una variable de una fórmula",
  pantallas: [
    { C: P1Numeros, titulo: "Cada letra es un número" },
    { C: P2Medias, titulo: "Sofía divide entre P" },
    { C: P3Completo, titulo: "Un ejemplo completo" },
    { C: P4FaltaUno, titulo: "Te falta un paso" },
    { C: P5Solo, titulo: "Ahora tú solo" },
  ],
};

export default function Q5Despejar(props) {
  return <Aprender rotulo="Ecuaciones · Q5" titulo={Q5.titulo} etiqueta={Q5.etiqueta} pantallas={Q5.pantallas} {...props} />;
}
