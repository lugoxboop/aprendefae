import { useEffect, useRef, useState } from "react";
import Aprender from "../comun/Aprender.jsx";
import PasoAPaso from "../comun/PasoAPaso.jsx";
import { EntradaMate, Enunciado, Ficha, M, Q, TECLAS_ARIT, pegar } from "../comun/piezas.jsx";
import { Banda } from "./N1Enteros.jsx";
import "./numeros-reales.css";

/*
 * N4 · Jerarquía de las operaciones   concepto: precalculo/jerarquia-operaciones   id: pc-nre-a04-jerarquia
 * Plan: temas/precalculo/numeros-reales/plan.md (N4). Subtema: enteros-y-jerarquia.
 * Lo que confunde: 12 ÷ 3 · 2 = 2 (E-N5, «multiplicar antes que dividir»), 8 − 3 + 2 = 3
 * (sumar antes de restar) y el exponente que «se lleva» lo de al lado (2 · 3² = 36).
 * Formato: ejemplo resuelto que SE RETIRA (procedimiento): problema antes de la
 * explicación con el saldo de la oficina → ejemplo completo con autoexplicación →
 * predice y revela de 12 ÷ 3 · 2 → ejemplo al que le falta un paso → al que le faltan
 * dos → el estudiante solo + ficha.
 * Concreto (3 facturas que salen juntas del saldo) → dibujo (la barra del saldo; la
 * escalera de cuatro escalones) → símbolos. La operación que toca se ENMARCA y su
 * resultado sale de ella (regla 7): posición y movimiento, no color (plan §6). El
 * saldo es cian y las facturas violeta, como en N1–N2. Coral solo para error.
 * El porqué de cada escalón (regla 1): la potencia abrevia una multiplicación y la
 * multiplicación abrevia una suma; lo abreviado es UN número y se calcula antes.
 * En un mismo escalón, de izquierda a derecha: dividir es multiplicar por el inverso y
 * restar es sumar el opuesto (N2), y entonces el orden ya no importa.
 * Respaldo: problema antes de la explicación (Kapur, 2014); efecto del ejemplo
 * resuelto y su retirada gradual (Sweller y Cooper, 1985; Renkl y Atkinson, 2003);
 * autoexplicación con menú (Aleven y Koedinger, 2002); el error de leer «PEMDAS» como
 * multiplicar antes que dividir está documentado (Jeon, 2012; Dupree, 2016).
 * Fidelidad: la barra del saldo está a escala (5 px por millón).
 */

export function AlaVista({ children, bloque = "nearest" }) {
  const ref = useRef(null);
  useEffect(() => {
    const suave = window.matchMedia?.("(prefers-reduced-motion: no-preference)").matches;
    const t = setTimeout(() => ref.current?.scrollIntoView({ block: bloque, behavior: suave ? "smooth" : "auto" }), 60);
    return () => clearTimeout(t);
  }, [bloque]);
  return <div ref={ref} className="nr-banda nr-cierre">{children}</div>;
}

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
      {op && <Banda tipo={op.bien ? "bien" : "casi"}>{pegar(op.devolucion)}</Banda>}
    </>
  );
}

/* ── La escalera: cuatro escalones en una sola fila (cabe a 320 sin empujar los botones) ── */
const ESCALONES = [
  { s: "( )", n: "Paréntesis" },
  { s: "x² √", n: "Potencias y raíces" },
  { s: "· ÷", n: "Multiplicar y dividir" },
  { s: "+ −", n: "Sumar y restar" },
];
export function Escalera({ actual }) {
  return (
    <ol className="nr-escalera" aria-label="Orden de las operaciones">
      {ESCALONES.map((e, i) => (
        <li key={i} data-actual={[].concat(actual).includes(i) ? "1" : undefined} aria-current={[].concat(actual).includes(i) ? "step" : undefined}>
          <span className="nr-esc-s" aria-hidden="true">{e.s}</span>
          <span className="nr-esc-n">{i + 1}. {e.n}</span>
        </li>
      ))}
    </ol>
  );
}

/* Partes de una expresión: t = término (TeX), op = operador. `marca` enmarca lo que toca; `desde`/`hacia`: de dónde sale y adónde se va (Expresion). */
const t = (k, tex, extra = {}) => ({ k, tex, ...extra });
const op = (k, o, extra = {}) => ({ k, op: o, ...extra });

/* ── La barra del saldo: 50 millones; 3 facturas de 12 salen juntas ── */
function Saldo({ pagado }) {
  const E = 5, X0 = 8, Y = 18, H = 26; /* 5 px por millón */
  const fin = X0 + 50 * E;
  return (
    <svg className="nr-recta nr-saldo" viewBox="0 0 268 96" role="img"
      aria-label={pagado ? "De la barra de 50 millones salen juntas las 3 facturas de 12: quedan 14 millones" : "Saldo de 50 millones y 3 facturas de 12 millones"}>
      <text x={X0} y={Y - 6} className="nr-lado-txt nr-lin">Saldo: 50</text>
      <rect x={X0} y={Y} width={50 * E} height={H} rx="4" className="nr-saldo-barra" data-pagado={pagado ? "1" : undefined} />
      {pagado && <rect x={X0} y={Y} width={14 * E} height={H} rx="4" className="nr-b-lin" />}
      {[0, 1, 2].map((i) => {
        const x0 = X0 + i * (12 * E + 8), y0 = 62;
        const x1 = fin - (3 - i) * 12 * E, y1 = Y;
        return (
          <g key={i} className="nr-tesela" style={{ transform: `translate(${pagado ? x1 : x0}px, ${pagado ? y1 : y0}px)`, transitionDelay: `${i * 90}ms` }}>
            <rect width={12 * E - 1.5} height={H} rx="4" className="nr-factura" />
            <text x={(12 * E) / 2} y={H / 2 + 5} textAnchor="middle" className="nr-factura-txt">12</text>
          </g>
        );
      })}
      {pagado && <text x={X0 + 7 * E} y={Y + H / 2 + 5} textAnchor="middle" className="nr-quedan">14</text>}
      {pagado && <text x={fin - 18 * E} y={Y - 6} textAnchor="middle" className="nr-lado-txt nr-cuad">3 · 12 = 36</text>}
    </svg>
  );
}

/* ── P1 · El saldo (problema antes de la explicación) ─────────────── */
function P1Saldo({ listo }) {
  const q = Q("n4-q1");
  const [elegida, setElegida] = useState(false);
  const [pagado, setPagado] = useState(false);
  return (
    <>
      <Enunciado q={q} datos={false}>
        <div className="pc-pizarra pc-datos"><div className="pc-expr"><M t="\htmlClass{t-lin}{50} - \htmlClass{t-cuad}{3 \cdot 12}" /></div></div>
      </Enunciado>
      <Prediccion q={q} onElegir={() => setElegida(true)} />
      {elegida && (
        <AlaVista>
          <div className="pc-pizarra nr-escena">
            <Saldo pagado={pagado} />
            {pagado && <div className="pc-expr nr-potencia"><M t="\htmlClass{t-lin}{50} - \htmlClass{t-cuad}{3 \cdot 12} = \htmlClass{t-lin}{50} - \htmlClass{t-cuad}{36} = 14" /></div>}
          </div>
          {!pagado && <button type="button" className="pc-boton pc-boton-chico" onClick={() => { setPagado(true); setTimeout(listo, 900); }}>Pagar las facturas</button>}
        </AlaVista>
      )}
      {pagado && (
        <AlaVista>
          <Banda tipo="bien">3 · 12 es un solo monto: tres facturas de 12. Por eso la multiplicación se hace antes que la resta, aunque esté escrita a la derecha.</Banda>
        </AlaVista>
      )}
    </>
  );
}

/* ── P2 · Ejemplo completo: 50 − 2 · (1 + 3)² ─────────────────────── */
const PASOS_COMPLETO = [
  { esc: 0, lectura: "50 menos 2 por, entre paréntesis, 1 más 3, al cuadrado",
    partes: [t("a", "50"), op("m", "-"), t("b", "2"), op("x", "·"), t("g", "(1 + 3)", { marca: 1, hacia: "q" }), t("e", "{}^{2}", { hacia: "q" })],
    porque: "Primero el paréntesis: lo de adentro es un solo número, aunque esté escrito como suma. 1 + 3 = 4." },
  { esc: 1, lectura: "50 menos 2 por 4 al cuadrado",
    partes: [t("a", "50"), op("m", "-"), t("b", "2", { hacia: "g2" }), op("x", "·", { hacia: "g2" }), t("q", "4^{2}", { marca: 1, desde: "g", hacia: "g2" })],
    porque: "Después la potencia: 4² = 4 · 4 = 16. El exponente toca solo al 4, no al 2.", pregunta: Q("n4-q2") },
  { esc: 2, lectura: "50 menos 2 por 16",
    partes: [t("a", "50", { hacia: "g3" }), op("m", "-", { hacia: "g3" }), t("g2", "2 \\cdot 16", { marca: 1, desde: "q", hacia: "r" })],
    porque: "Luego la multiplicación: 2 · 16 = 32. Son dos veces 16: un solo monto que se resta." },
  { esc: 3, lectura: "50 menos 32",
    partes: [t("g3", "50 - 32", { marca: 1, desde: "g2" })],
    porque: "Al final, la resta: 50 − 32 = 18." },
  { esc: null, lectura: "18", partes: [t("f", "18", { desde: "g3" })],
    porque: "Resultado: 18. Cada paso hizo la operación del escalón más alto que quedaba." },
];

function P2Completo({ listo }) {
  const [i, setI] = useState(0);
  return (
    <>
      <p className="pc-contexto">En cada paso se enmarca la operación que toca, y su resultado sale de ella.</p>
      <Escalera actual={PASOS_COMPLETO[i].esc} />
      <PasoAPaso pasos={PASOS_COMPLETO} onPaso={setI} onFin={listo} />
    </>
  );
}

/* ── P3 · 12 ÷ 3 · 2: mismo escalón, de izquierda a derecha ────────── */
const PASOS_IZQ = [
  { lectura: "12 entre 3 por 2",
    partes: [t("g0", "12 \\div 3", { marca: 1, hacia: "g" }), op("x", "·"), t("e", "2")],
    porque: "Multiplicar y dividir están en el mismo escalón. Y dividir entre 3 es multiplicar por\u00A0⅓." },
  { lectura: "12 por un tercio por 2",
    partes: [t("g", "12 \\cdot \\tfrac{1}{3}", { marca: 1, desde: "g0" }), op("x", "·", { hacia: "g2" }), t("e", "2", { hacia: "g2" })],
    porque: "Ahora todo es multiplicación, y ahí el orden no cambia el resultado. De izquierda a derecha: 12 · ⅓ = 4." },
  { lectura: "4 por 2",
    partes: [t("g2", "4 \\cdot 2", { marca: 1, desde: "g" })],
    porque: "Y 4 · 2 = 8." },
  { lectura: "8", partes: [t("f", "8", { desde: "g2" })],
    porque: "12 ÷ 3 · 2 = 8. Para que diera 2, la cuenta tendría que llevar paréntesis: 12 ÷ (3 · 2)." },
];

function P3Izquierda({ listo }) {
  const q = Q("n4-q3");
  const [elegida, setElegida] = useState(false);
  const [fin, setFin] = useState(false);
  return (
    <>
      <Enunciado q={q} />
      <Prediccion q={q} onElegir={() => setElegida(true)} />
      {elegida && <AlaVista bloque="end"><PasoAPaso key="izq" pasos={PASOS_IZQ} onFin={() => { setFin(true); listo(); }} /></AlaVista>}
      {fin && (
        <AlaVista>
          <div className="pc-pizarra nr-comparar">
            <div><M t="12 \div 3 \cdot 2 = (12 \div 3) \cdot 2 = 8" /></div>
            <div><M t="8 - 3 + 2 = 8 + (\htmlClass{t-cuad}{-3}) + 2 = 7" /></div>
          </div>
          <Banda tipo="bien">En un mismo escalón se va de izquierda a derecha. Pasa igual con la resta y la suma: restar 3 es sumar −3, así que 8 − 3 + 2 = 7, no 3.</Banda>
        </AlaVista>
      )}
    </>
  );
}

/* ── P4 · Te falta un paso: 30 − 4 + 6 ÷ 2 ────────────────────────── */
const SOLO_NUMERO = "[+*/^()]|.-";
const PASOS_UNO = [
  { esc: 2, lectura: "30 menos 4 más 6 entre 2",
    partes: [t("a", "30", { hacia: "g2" }), op("m", "-", { hacia: "g2" }), t("b", "4", { hacia: "g2" }), op("s", "+", { hacia: "g2" }), t("g", "6 \\div 2", { marca: 1, hacia: "g2" })],
    porque: "El escalón más alto que hay es la división: 6 ÷ 2 = 3." },
  { esc: 3, lectura: "30 menos 4 más 3",
    partes: [t("g2", "30 - 4 + 3", { marca: 1 })],
    porque: "Ya no quedan multiplicaciones ni divisiones. Quedan una resta y una suma: el mismo escalón." },
  { esc: null, lectura: "29", partes: [t("f", "29", { desde: "g2" })],
    hueco: { q: Q("n4-q4"), teclas: false, ejercicio: {
      respuesta: "29", pideFactorizada: false, sinOperar: SOLO_NUMERO, mensajeSinOperar: "Es equivalente, pero aún quedan operaciones: escribe un solo número.",
      errores: [{ expresion: "23", codigo: "E-N4b", mensaje: "Hiciste 4 + 3 antes de restar. Resta y suma van en el mismo escalón: de izquierda a derecha, 30 − 4 = 26 y 26 + 3 = 29." }],
      alAcertar: "Bien: 30 − 4 = 26 y 26 + 3 = 29." } },
    porque: "Restar 4 es sumar −4: 30 + (−4) + 3. Entre sumas, el orden no cambia nada; por eso, de izquierda a derecha da lo correcto." },
];

/* El escalón enmarcado es el de lo que se ve: con un hueco abierto, el del paso anterior. */
const escDe = (pasos, e) => (e.hueco ? pasos[e.i - 1].esc : pasos[e.i].esc);

function P4UnPaso({ listo }) {
  const [i, setI] = useState({ i: 0, hueco: false });
  return (
    <>
      <p className="pc-contexto">Mismo método, pero el último paso lo haces tú.</p>
      <Escalera actual={escDe(PASOS_UNO, i)} />
      <PasoAPaso pasos={PASOS_UNO} onEstado={setI} onFin={listo} />
    </>
  );
}

/* ── P5 · Te faltan dos: 2 · 3² − (7 − 1) ÷ 2 ─────────────────────── */
const PASOS_DOS = [
  { esc: [0, 1], lectura: "2 por 3 al cuadrado menos, entre paréntesis, 7 menos 1, entre 2",
    partes: [t("a", "2", { hacia: "p1" }), op("x", "·", { hacia: "p1" }), t("b", "3^{2}", { marca: 1 }), op("m", "-"), t("g", "(7 - 1)", { marca: 1 }), op("d", "÷", { hacia: "p2" }), t("e", "2", { hacia: "p2" })],
    porque: "Esta cuenta tiene los cuatro escalones. Los dos primeros pasos te tocan a ti." },
  { esc: 2, lectura: "2 por 9 menos 6 entre 2",
    partes: [t("p1", "2 \\cdot 9", { marca: 1, desde: "b", hacia: "g3" }), op("m", "-"), t("p2", "6 \\div 2", { marca: 1, desde: "g", hacia: "g3" })],
    hueco: { q: Q("n4-q5"), teclas: TECLAS_ARIT, etiqueta: "La cuenta, con esos dos hechos", ejercicio: {
      respuesta: "2*9-6/2", pideFactorizada: false, sinOperar: "[\\^()]", mensajeSinOperar: "Es equivalente, pero aún quedan el paréntesis o la potencia: hazlos y escribe la cuenta que queda.",
      errores: [{ expresion: "36-6/2", codigo: "E-N4c", mensaje: "Elevaste 2 · 3 al cuadrado. El exponente toca solo al 3: 3² = 9, y queda 2 · 9." }],
      alAcertar: "Bien: (7 − 1) = 6 y 3² = 9. Queda 2 · 9 − 6 ÷ 2." } },
    porque: "Paréntesis y potencia no se tocan entre sí, por eso se hacen en el mismo paso." },
  { esc: 3, lectura: "18 menos 3",
    partes: [t("g3", "18 - 3", { marca: 1, desde: "m" })],
    hueco: { q: Q("n4-q6"), teclas: TECLAS_ARIT, etiqueta: "La cuenta, con ese paso hecho", ejercicio: {
      respuesta: "18-3", pideFactorizada: false, sinOperar: "[*/^()]", mensajeSinOperar: "Es equivalente, pero aún queda una multiplicación o una división por hacer.",
      errores: [{ expresion: "6", codigo: "E-N4d", mensaje: "Restaste 18 − 6 antes de dividir. La división está en un escalón más alto: 6 ÷ 2 = 3, y queda 18 − 3." }],
      alAcertar: "Bien: 2 · 9 = 18 y 6 ÷ 2 = 3. Queda 18 − 3." } },
    porque: "La multiplicación y la división quedan en un solo paso porque no se tocan." },
  { esc: null, lectura: "15", partes: [t("f", "15", { desde: "g3" })],
    porque: "Al final, la resta: 18 − 3 = 15." },
];

function P5DosPasos({ listo }) {
  const [i, setI] = useState({ i: 0, hueco: false });
  return (
    <>
      <Escalera actual={escDe(PASOS_DOS, i)} />
      <PasoAPaso pasos={PASOS_DOS} onEstado={setI} onFin={listo} />
    </>
  );
}

/* ── P6 · Solo: 40 − 3 · (2 + 2)² ÷ 6 + ficha ────────────────────── */
const SOLO = {
  respuesta: "32", pideFactorizada: false, sinOperar: SOLO_NUMERO, mensajeSinOperar: "Es equivalente, pero aún quedan operaciones: escribe un solo número.",
  errores: [
    { expresion: "16", codigo: "E-N4c", mensaje: "Elevaste 3 · 4 al cuadrado. El exponente toca solo al paréntesis: (2 + 2)² = 4² = 16." },
    { expresion: "36", codigo: "E-N4e", mensaje: "Escribiste (2 + 2)² como 2² + 2² = 8. Primero el paréntesis: 2 + 2 = 4, y 4² = 16." },
    { expresion: "296/3", codigo: "E-N4f", mensaje: "Restaste 40 − 3 al principio. La resta es el último escalón: primero 3 · 16 ÷ 6 = 8." },
  ],
  alAcertar: "Bien: 4² = 16; 3 · 16 = 48; 48 ÷ 6 = 8; 40 − 8 = 32.",
};

function P6Solo({ listo }) {
  const q = Q("n4-q7");
  const [bien, setBien] = useState(false);
  return (
    <>
      <EntradaMate q={q} ejercicio={SOLO} teclas={false} etiqueta="El resultado" onBien={() => { setBien(true); listo(); }} />
      {bien && (
        <AlaVista>
          <Ficha titulo="Jerarquía de las operaciones"
            definicion={<>Para calcular una expresión se opera en este orden: 1) lo que está entre paréntesis; 2) potencias y raíces; 3) multiplicaciones y divisiones, de izquierda a derecha; 4) sumas y restas, de izquierda a derecha.</>}
            ejemplos={[
              { tex: "50 - 3 \\cdot 12 = 50 - 36 = 14", nota: "La multiplicación antes que la resta." },
              { tex: "12 \\div 3 \\cdot 2 = 4 \\cdot 2 = 8", nota: "Mismo escalón: de izquierda a derecha." },
              { tex: "8 - 3 + 2 = 5 + 2 = 7", nota: "Mismo escalón: de izquierda a derecha." },
              { tex: "2 \\cdot 3^2 = 2 \\cdot 9 = 18", nota: "La potencia antes que la multiplicación." },
            ]}
            contraejemplos={[
              { tex: "12 \\div 3 \\cdot 2 = 2", nota: "Falso: eso sería 12 ÷ (3 · 2), con paréntesis." },
              { tex: "8 - 3 + 2 = 3", nota: "Falso: eso sería 8 − (3 + 2)." },
              { tex: "2 \\cdot 3^2 = 36", nota: "Falso: el exponente eleva solo el 3; (2 · 3)² sí es 36." },
              { tex: "-3^2 = 9", nota: "Falso: la potencia va antes que el signo; −3² = −9 (lo viste en N3)." },
            ]} />
        </AlaVista>
      )}
    </>
  );
}

export const N4 = {
  id: "pc-nre-a04-jerarquia",
  etiqueta: "precalculo/jerarquia-operaciones",
  titulo: "Jerarquía de las operaciones",
  pantallas: [
    { C: P1Saldo, titulo: "¿Qué se hace primero?" },
    { C: P2Completo, titulo: "Un ejemplo completo" },
    { C: P3Izquierda, titulo: "En el mismo escalón" },
    { C: P4UnPaso, titulo: "Te falta un paso" },
    { C: P5DosPasos, titulo: "Te faltan dos pasos" },
    { C: P6Solo, titulo: "Ahora tú solo" },
  ],
};

export default function N4Jerarquia(props) {
  return <Aprender rotulo="Números reales · N4" titulo={N4.titulo} etiqueta={N4.etiqueta} pantallas={N4.pantallas} {...props} />;
}
