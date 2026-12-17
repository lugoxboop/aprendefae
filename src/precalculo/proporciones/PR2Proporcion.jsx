import { useEffect, useRef, useState } from "react";
import Aprender from "../comun/Aprender.jsx";
import PasoAPaso from "../comun/PasoAPaso.jsx";
import { Autoexplicacion, Banda, EntradaMate, Enunciado, Ficha, M, Q, pegar } from "../comun/piezas.jsx";
import { AlaVista } from "../numeros-reales/N4Jerarquia.jsx";
import { AlaVistaTras } from "../polinomios/P2MonomioPolinomio.jsx";
import { PrediccionVista } from "../expresiones-racionales/R3Multiplicar.jsx";
import { FinTras, suave, verAhora } from "../ecuaciones/Q2Lineales.jsx";
import { CSS_EA, CSS_OF, CSS_PR, Hoja, TablaRazones, Teo } from "../../../temas/precalculo/proporciones/piezas/comun/delegacion.jsx";
import "../numeros-reales/numeros-reales.css";
import "./proporciones.css";

/*
 * T7 · P2 · Proporción   concepto: precalculo/proporcion   id: pc-pr-a02-proporcion
 * Plan: temas/precalculo/proporciones/plan.md (P2). Subtema: razones-y-proporciones (sesión 30).
 * Bases: P1 razón; T6 Q2 (lo mismo a los dos lados conserva la igualdad).
 * Idea: una proporción dice que dos razones son la MISMA: a/b = c/d. La razón se conserva
 *   MULTIPLICANDO (o dividiendo) las dos columnas por lo mismo, no sumando. Productos cruzados:
 *   a/b = c/d ⇔ a · d = b · c, porque se multiplican los dos lados por b · d.
 * Lo que confunde (plan, E-P2): pensar aditivo, «4/6 = 6/8 porque se sumó 2 arriba y abajo».
 * Formato (plan): PyR (problema antes de la explicación) + TABLA DE RAZONES (la de Gen: la misma
 *   operación rosa en las dos columnas) + ejemplo resuelto del porqué de los productos cruzados.
 *   P1 predice y revela (pr2-q1): 3 termos para 8 delegados → ¿9 termos? La tabla × 3 → 24 (no 14).
 *   P2 simulador: aplica × 2, × 4, + 2 o + 6 a las dos columnas; el medidor «delegados por termo»
 *      (la constante, ámbar) se queda en 8/3 solo al multiplicar. Transferencia (pr2-q2): 40
 *      delegados → 15 termos (× 5, fuera del simulador).
 *   P3 ejemplo resuelto: 3/8 = 9/24 → × (8 · 24) a los dos lados → 24 · 3 = 8 · 9 → 72 = 72; los
 *      términos viajan (Expresion). Luego la libreta de Teo (pr2-q3): ¿cuál es proporción?
 *      4/6 = 6/8 y 4/6 = 8/10 (aditivas), 4/6 = 6/4 (volteada), 4/6 = 10/15 (sí).
 *   P4 tú solo (pr2-q4): 6 intérpretes por 15 delegados → 40 delegados → 16 + ficha.
 * Colores (plan §6): primera magnitud cian (termos, intérpretes), segunda violeta (delegados), la
 *   constante ámbar (delegados por termo), la operación de las dos columnas rosa (.t-fac).
 * Mascota (plan §6): Teo solo en P3, como el que anota en la libreta; la tabla y el medidor sin mascota.
 * Números distintos de los Hacer de Gen (h02: 2 mesas 6 delegados, 4 → 12, 3 cajas 45, 4 delegados
 *   6 maletas; h05: 2 mesas 6; h12: 5/4 = x/12).
 * Fidelidad (regla 10): la tabla de razones es exacta para la proporcionalidad directa (plan §1);
 *   el medidor es el cociente exacto (8/3), no un redondeo.
 * Respaldo: problema antes de la explicación (Kapur, 2014); razonamiento aditivo contra
 *   multiplicativo (Lamon, 2007); tabla de razones; ejemplo resuelto con autoexplicación (Renkl,
 *   2014; Aleven y Koedinger, 2002); simulador con retroalimentación inmediata (de Jong y van
 *   Joolingen, 1998).
 * Fuente: sílabo FIGO201I, sesión 30 (razones y proporciones). Cifras inventadas.
 */

const LIN = "#4FC9E0", CUAD = "#B9A4FF", CTE = "#F2C14E", FAC = "#F592CF";
const c = (col, t) => `\\textcolor{${col}}{${t}}`;
const ter = (t) => c(LIN, t), del = (t) => c(CUAD, t), fac = (t) => c(FAC, t);
const fr = (a, b) => `\\dfrac{${ter(a)}}{${del(b)}}`;

/* La tabla de razones de Gen, sobre su hoja de papel (como en los Hacer). */
export function Tabla({ filas, ops = [], colA = "termos", colB = "delegados", rotulo = "La tabla de razones", etiqueta }) {
  return (
    <div className="pp-hoja">
      <style>{CSS_OF}{CSS_EA}{CSS_PR}</style>
      <Hoja rotulo={rotulo}>
        <TablaRazones colA={colA} colB={colB} filas={filas} ops={ops} etiqueta={etiqueta} />
      </Hoja>
    </div>
  );
}

/* Medidor de la constante: cuántos delegados atiende UN termo. La marca ámbar es 8/3. */
const K = 8 / 3, TOPE = 3;
const dec = (v) => (Math.round(v * 100) / 100).toString().replace(".", ",");
function Medidor({ t, d }) {
  const v = d / t, igual = Math.abs(v - K) < 1e-9;
  return (
    <div className="pp-medidor" role="img" aria-label={`Delegados por termo: ${d} entre ${t}, ${igual ? "igual a 8/3: la misma razón" : `${dec(v)}, distinto de 8/3: otra razón`}.`}>
      <span className="pp-medidor-rot" aria-hidden="true">Delegados por termo</span>
      <div className="pp-medidor-pista" aria-hidden="true">
        <span className="pp-medidor-barra" data-igual={igual ? "1" : "0"} style={{ transform: `scaleX(${Math.min(v, TOPE) / TOPE})` }} />
        <span className="pp-medidor-marca" style={{ left: `${(K / TOPE) * 100}%` }} />
      </div>
      <p className="pp-medidor-valor" aria-hidden="true">
        <span className="pp-sin-corte"><M t={`\\dfrac{${del(d)}}{${ter(t)}} ${igual ? "=" : "\\neq"} ${c(CTE, "\\dfrac{8}{3}")}`} /></span>
        <span className={igual ? "pp-ok" : "pp-mal"}>{igual ? "misma razón" : "otra razón"}</span>
      </p>
    </div>
  );
}

/* ── P1 · ¿Para cuántos delegados alcanzan 9 termos? (predice y revela) ── */
function P1Termos({ listo }) {
  const q = Q("pr2-q1");
  const [op, setOp] = useState(null);
  const piz = useRef(null);
  useEffect(() => { if (op) { const t = verAhora(piz.current, "start", suave() ? 1400 : 30); return () => clearTimeout(t); } return undefined; }, [op]);
  return (
    <>
      <Tabla filas={[{ a: 3, b: 8 }, { a: 9, b: null }]} rotulo="El café de la mañana" etiqueta="Tabla: 3 termos para 8 delegados; 9 termos para cuántos delegados." />
      <Enunciado q={q} datos={false} />
      <div className="pp-pred"><PrediccionVista q={q} onElegir={(o) => setOp((e) => e || o)} /></div>
      {op && (
        <div ref={piz} className="pp-sim" style={{ scrollMarginTop: 12, scrollMarginBottom: 96 }}>
          <Tabla filas={[{ a: 3, b: 8 }, { a: 9, b: 24 }]} ops={[{ texto: "× 3" }]} rotulo="Lo mismo a las dos"
            etiqueta="Tabla: de 3 a 9 termos es por 3; de 8 a 24 delegados también es por 3." />
        </div>
      )}
      {op && (
        <AlaVistaTras ms={2400}>
          <p className="pc-porque">9 termos son <strong>3 veces</strong> 3 termos: atienden 3 veces 8 delegados, <strong>24</strong>. La razón se conserva <strong>multiplicando</strong> las dos columnas por lo mismo, no sumando.</p>
          <FinTras ms={1200} listo={listo} />
        </AlaVistaTras>
      )}
    </>
  );
}

/* ── P2 · ¿Multiplicar o sumar? (simulador) ──────────────────────────── */
const OPS = [
  { k: "m2", texto: "× 2", f: (x) => x * 2, mult: true },
  { k: "m4", texto: "× 4", f: (x) => x * 4, mult: true },
  { k: "s2", texto: "+ 2", f: (x) => x + 2, mult: false },
  { k: "s6", texto: "+ 6", f: (x) => x + 6, mult: false },
];
const P2_RES = {
  respuesta: "15", pideFactorizada: false,
  alAcertar: "Eso: de 8 a 40 delegados es × 5, y los termos también: 3 · 5 = 15.",
  errores: [
    { expresion: "35", codigo: "E-P2", mensaje: "De 8 a 40 sumaste 32, y sumaste 32 termos. La razón se conserva multiplicando: ¿por cuánto se multiplicó 8 para llegar a 40?" },
    { expresion: "5", codigo: "E-P2", mensaje: "5 es la operación: de 8 a 40 es × 5. Ahora aplícala a los 3 termos." },
    { expresion: "120", codigo: "E-P5", mensaje: "120 multiplica los 3 termos por 40. De 8 a 40 delegados se multiplica por 5, no por 40." },
  ],
  mensajes: { error: "Busca qué operación lleva de 8 a 40 delegados y haz la misma con los 3 termos." },
};
function P2Simulador({ listo }) {
  const [sel, setSel] = useState(null);
  const [probados, setProbados] = useState([]);
  const [bien, setBien] = useState(false);
  const preg = useRef(null);
  const elegir = (o) => { setSel(o); setProbados((p) => (p.includes(o.k) ? p : [...p, o.k])); };
  const conMult = probados.some((k) => OPS.find((o) => o.k === k).mult);
  const conSuma = probados.some((k) => !OPS.find((o) => o.k === k).mult);
  const listos = probados.length >= 3 && conMult && conSuma;
  useEffect(() => { if (listos) { const t = verAhora(preg.current, "start", suave() ? 1100 : 30); return () => clearTimeout(t); } return undefined; }, [listos]);
  const fila = sel ? { a: sel.f(3), b: sel.f(8) } : { a: null, b: null };
  return (
    <>
      <p className="pc-contexto">Haz <strong>lo mismo</strong> a las dos columnas y mira si la razón se conserva.</p>
      <Tabla filas={[{ a: 3, b: 8 }, fila]} ops={sel ? [{ texto: sel.texto, roto: !sel.mult }] : []} rotulo="Prueba una operación"
        etiqueta={sel ? `Tabla: 3 termos para 8 delegados; ${sel.texto} a las dos columnas da ${fila.a} termos para ${fila.b} delegados.` : "Tabla: 3 termos para 8 delegados; la fila de abajo está vacía."} />
      <div className="pp-ops" role="group" aria-label="Operación para las dos columnas">
        {OPS.map((o) => (
          <button key={o.k} type="button" className="pc-boton pp-op" aria-pressed={sel?.k === o.k} onClick={() => elegir(o)}>
            <span className="pp-sin-corte">{o.texto}</span>
          </button>
        ))}
      </div>
      <div className="pc-pizarra pp-sim" aria-live="polite">
        <Medidor t={sel ? fila.a : 3} d={sel ? fila.b : 8} />
        {!listos && <p className="pp-nota">Prueba al menos tres: con × y con +.</p>}
      </div>
      <div ref={preg} style={{ scrollMarginTop: 12, scrollMarginBottom: 96 }}>
        {listos && (
          <>
            <div className="pp-aire"><Banda tipo="bien">Al multiplicar las dos columnas, cada termo sigue atendiendo <strong>8/3</strong>: unos 2,7 delegados por termo. Al sumar, la razón cambia: con + 6, cada termo atiende a menos gente.</Banda></div>
            <EntradaMate q={Q("pr2-q2")} ejercicio={P2_RES} teclas={false} placeholder="Un número" onBien={() => { setBien(true); listo(); }} />
          </>
        )}
      </div>
      {bien && (
        <AlaVistaTras ms={1300}>
          <Tabla filas={[{ a: 3, b: 8 }, { a: 15, b: 40 }]} ops={[{ texto: "× 5" }]} rotulo="40 delegados"
            etiqueta="Tabla: de 8 a 40 delegados es por 5; de 3 a 15 termos también." />
        </AlaVistaTras>
      )}
    </>
  );
}

/* ── P3 · Por qué funcionan los productos cruzados (ejemplo resuelto) ── */
const fL = (cancel) => ({ k: "fL", tex: `${fac(cancel ? "\\cancel{8}" : "8")} ${fac("\\cdot")} ${fac("24")} \\cdot\\,` });
const fR = (cancel) => ({ k: "fR", tex: `${fac("8")} ${fac("\\cdot")} ${fac(cancel ? "\\cancel{24}" : "24")} \\cdot\\,` });
const PASOS = [
  { partes: [{ k: "L", tex: fr(3, 8) }, { k: "e", op: "=" }, { k: "R", tex: fr(9, 24) }],
    lectura: "3 octavos igual a 9 veinticuatroavos",
    porque: "3 termos para 8 delegados y 9 para 24: la misma razón. Una igualdad de dos razones es una proporción." },
  { partes: [fL(false), { k: "L", tex: fr(3, 8) }, { k: "e", op: "=" }, fR(false), { k: "R", tex: fr(9, 24) }],
    lectura: "8 por 24 por 3 octavos igual a 8 por 24 por 9 veinticuatroavos",
    porque: "Se multiplican los dos lados por lo mismo, 8 · 24: la igualdad se mantiene, como en la balanza de T6." },
  { partes: [fL(true), { k: "L", tex: `\\dfrac{${ter(3)}}{\\cancel{${del(8)}}}` }, { k: "e", op: "=" }, fR(true), { k: "R", tex: `\\dfrac{${ter(9)}}{\\cancel{${del(24)}}}` }],
    lectura: "el 8 se cancela a la izquierda y el 24 a la derecha",
    porque: "A la izquierda, el 8 de afuera se cancela con el 8 de abajo. A la derecha, el 24 con el 24." },
  { partes: [{ k: "a3", tex: ter(3), desde: "L" }, { k: "p1", op: "·" }, { k: "a24", tex: del(24), desde: "fL" }, { k: "e", op: "=" }, { k: "b9", tex: ter(9), desde: "R" }, { k: "p2", op: "·" }, { k: "b8", tex: del(8), desde: "fR" }],
    lectura: "3 por 24 igual a 9 por 8",
    porque: "Quedan los productos cruzados: cada numerador por el denominador del otro lado." },
  { partes: [{ k: "a3", tex: "72", desde: "a3" }, { k: "e", op: "=" }, { k: "b9", tex: "72", desde: "b9" }],
    lectura: "72 igual a 72",
    porque: "72 = 72. En toda proporción los productos cruzados son iguales; si no lo son, no es proporción." },
];
const CRUCES = [
  { tex: "\\dfrac{4}{6} = \\dfrac{6}{8}", izq: "4 \\cdot 8 = 32", der: "6 \\cdot 6 = 36", ok: false },
  { tex: "\\dfrac{4}{6} = \\dfrac{10}{15}", izq: "4 \\cdot 15 = 60", der: "6 \\cdot 10 = 60", ok: true },
  { tex: "\\dfrac{4}{6} = \\dfrac{6}{4}", izq: "4 \\cdot 4 = 16", der: "6 \\cdot 6 = 36", ok: false },
  { tex: "\\dfrac{4}{6} = \\dfrac{8}{10}", izq: "4 \\cdot 10 = 40", der: "6 \\cdot 8 = 48", ok: false },
];
function P3Cruzados({ listo }) {
  const q = Q("pr2-q3");
  const [fin, setFin] = useState(false);
  const [bien, setBien] = useState(false);
  const libreta = useRef(null), cruces = useRef(null);
  useEffect(() => { if (fin) { const t = verAhora(libreta.current, "start", suave() ? 500 : 30); return () => clearTimeout(t); } return undefined; }, [fin]);
  useEffect(() => { if (bien) { const t = verAhora(cruces.current, "start", suave() ? 1500 : 30); return () => clearTimeout(t); } return undefined; }, [bien]);
  return (
    <>
      <p className="pc-contexto">¿Por qué sirve multiplicar en cruz? Míralo con la tabla del café.</p>
      <PasoAPaso pasos={PASOS} onFin={() => setFin(true)} />
      <div ref={libreta} style={{ scrollMarginTop: 12, scrollMarginBottom: 96 }}>
        {fin && (
          <>
            <div className="pc-fila-mascota pp-teo">
              <Teo tamano={60} titulo="Teo, el pasante" />
              <p className="pc-contexto pp-teo-dice">{pegar(q.situacion)}</p>
            </div>
            <Autoexplicacion pregunta={q.pregunta} opciones={q.opciones} onBien={() => setBien(true)} />
          </>
        )}
      </div>
      <div ref={cruces} style={{ scrollMarginTop: 12, scrollMarginBottom: 96 }}>
        {bien && (
          <div className="pc-pizarra pp-sim pp-entra">
            <span className="pc-rotulo">En cruz</span>
            <ul className="pp-cruces">
              {CRUCES.map((x) => (
                <li key={x.tex} data-ok={x.ok ? "1" : "0"}>
                  <span className="pp-sin-corte"><M t={x.tex} /></span>
                  <span className="pp-cruz-cuenta"><span className="pp-sin-corte"><M t={x.izq} /></span> <span className="pp-sin-corte"><M t={x.der} /></span></span>
                  <span className={x.ok ? "pp-ok" : "pp-mal"}>{x.ok ? "✓ sí" : "✗ no"}</span>
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
      {bien && (
        <AlaVistaTras ms={2600}>
          <p className="pc-porque">Sumar lo mismo arriba y abajo (6/8, 8/10) o voltear la razón (6/4) cambia el cociente. Solo 10/15 conserva la razón: es 4/6 con las dos partes × 2,5.</p>
          <FinTras ms={1200} listo={listo} />
        </AlaVistaTras>
      )}
    </>
  );
}

/* ── P4 · Tú solo + ficha ─────────────────────────────────────────────── */
const P4_RES = {
  respuesta: "16", pideFactorizada: false,
  alAcertar: "Eso: 6/15 = x/40, en cruz 6 · 40 = 15 · x, 240 = 15x, x = 16.",
  errores: [
    { expresion: "31", codigo: "E-P2", mensaje: "31 suma 25 intérpretes porque llegaron 25 delegados más. La razón se conserva multiplicando, no sumando." },
    { expresion: "100", codigo: "E-P5", mensaje: "100 sale de 15 · 40 ÷ 6: cruzaste mal. Arma 6/15 = x/40: intérpretes arriba, delegados abajo." },
    { expresion: "2.25", codigo: "E-P5", mensaje: "2,25 sale de 6 · 15 ÷ 40: multiplicaste los dos números de la misma fila. Cruza: 6 · 40 = 15 · x." },
  ],
  mensajes: { error: "Arma la proporción 6/15 = x/40 y multiplica en cruz." },
};
function P4Solo({ listo }) {
  const [bien, setBien] = useState(false);
  return (
    <>
      <Tabla filas={[{ a: 6, b: 15 }, { a: bien ? 16 : null, b: 40 }]} colA="intérpretes" colB="delegados" rotulo="Los intérpretes"
        etiqueta="Tabla: 6 intérpretes para 15 delegados; cuántos intérpretes para 40 delegados." />
      <EntradaMate q={Q("pr2-q4")} ejercicio={P4_RES} teclas={false} placeholder="Un número" onBien={() => { setBien(true); listo(); }} />
      {bien && (
        <AlaVista>
          <div className="pc-pizarra pp-sim">
            <span className="pc-rotulo">En cruz</span>
            <div className="pp-cuentas">
              <p><span className="pp-lado">Proporción</span><span className="pp-sin-corte"><M t={`\\dfrac{${ter(6)}}{${del(15)}} = \\dfrac{${ter("x")}}{${del(40)}}`} /></span></p>
              <p><span className="pp-lado">Productos</span><span className="pp-sin-corte"><M t={`${ter(6)} \\cdot ${del(40)} = ${del(15)} \\cdot ${ter("x")}`} /></span></p>
              <p><span className="pp-lado">Despejar</span><span className="pp-sin-corte"><M t={`240 = 15${ter("x")} \\;\\Rightarrow\\; ${ter("x")} = 16`} /></span></p>
            </div>
          </div>
          <Ficha titulo="Proporción" boton="Ver la ficha: proporción"
            definicion={<>Una <strong>proporción</strong> es una igualdad de dos razones: <span className="pp-sin-corte"><M t="\dfrac{a}{b} = \dfrac{c}{d}" /></span> (con <M t="b, d \neq 0" />). Se conserva multiplicando o dividiendo las dos partes por lo mismo. <strong>Productos cruzados</strong>: <span className="pp-sin-corte"><M t="\dfrac{a}{b} = \dfrac{c}{d} \iff a \cdot d = b \cdot c" /></span>, porque se multiplican los dos lados por <span className="pp-sin-corte"><M t="b \cdot d" /></span>.</>}
            ejemplos={[
              { tex: `${fr(3, 8)} = ${fr(9, 24)}`, nota: "× 3 en las dos partes: 3 · 24 = 8 · 9 = 72." },
              { tex: "\\dfrac{4}{6} = \\dfrac{10}{15}", nota: "× 2,5 en las dos partes: 4 · 15 = 6 · 10 = 60." },
              { tex: `\\dfrac{${ter(6)}}{${del(15)}} = \\dfrac{${ter("x")}}{${del(40)}} \\Rightarrow ${ter("x")} = 16`, nota: "La incógnita sale en cruz: 6 · 40 = 15x." },
            ]}
            contraejemplos={[
              { tex: "\\dfrac{4}{6} = \\dfrac{6}{8}", nota: "Mal: sumar 2 arriba y abajo cambia la razón (32 contra 36)." },
              { tex: "\\dfrac{4}{6} = \\dfrac{6}{4}", nota: "Mal: voltear una razón cambia el orden y el cociente." },
              { tex: "\\dfrac{3}{8} = \\dfrac{9}{14}", nota: "Mal: + 6 a las dos columnas no es lo mismo que × 3 (42 contra 72)." },
            ]} />
        </AlaVista>
      )}
    </>
  );
}

export const PR2 = {
  id: "pc-pr-a02-proporcion",
  etiqueta: "precalculo/proporcion",
  titulo: "Proporción",
  pantallas: [
    { C: P1Termos, titulo: "El café de la mañana" },
    { C: P2Simulador, titulo: "¿Multiplicar o sumar?" },
    { C: P3Cruzados, titulo: "Por qué se multiplica en cruz" },
    { C: P4Solo, titulo: "Tú solo: los intérpretes" },
  ],
};

export default function PR2Proporcion(props) {
  return <Aprender rotulo="Proporciones · P2" titulo={PR2.titulo} etiqueta={PR2.etiqueta} pantallas={PR2.pantallas} {...props} />;
}
