import { useEffect, useRef, useState } from "react";
import Aprender from "../comun/Aprender.jsx";
import { Autoexplicacion, Banda, EntradaMate, Enunciado, Ficha, M, Q, Stepper, TECLAS_FRAC, pegar } from "../comun/piezas.jsx";
import { AlaVista } from "../numeros-reales/N4Jerarquia.jsx";
import { AlaVistaTras } from "../polinomios/P2MonomioPolinomio.jsx";
import { PrediccionVista } from "../expresiones-racionales/R3Multiplicar.jsx";
import { FinTras, suave, verAhora } from "../ecuaciones/Q2Lineales.jsx";
import { BarraCintas, CSS_PR, Teo } from "../../../temas/precalculo/proporciones/piezas/comun/delegacion.jsx";
import "../numeros-reales/numeros-reales.css";
import "./proporciones.css";

/*
 * T7 · P1 · Razón   concepto: precalculo/razon   id: pc-pr-a01-razon
 * Plan: temas/precalculo/proporciones/plan.md (P1). Subtema: razones-y-proporciones (sesión 30).
 * Bases: racionales (T1 N8), M. C. D. (T1 N7, simplificar una razón).
 * Idea: una razón compara dos cantidades POR COCIENTE: a : b = a/b. El orden importa (el que se nombra
 *   primero va primero). Una razón parte : parte NO es la fracción del todo: con a : b la primera
 *   parte es a/(a + b) del todo.
 * Lo que confunde (plan, E-P1): 3 : 2 → «3/2 son hombres»; invertir el orden.
 * Formato (plan): FICHA con ejemplos y contraejemplos + BARRA DE CINTAS (cintas iguales), con
 *   problema antes de la explicación:
 *   P1 predice y revela (pr1-q1): negociadores : asesores = 4 : 3 → ¿qué fracción de la delegación son
 *      negociadores? La barra se arma: 4 cintas cian + 3 violeta = 7 iguales → 4/7, no 4/3 (más que 1).
 *   P2 simulador: personas por cinta (1 a 5); la delegación crece y la razón sigue 4 : 3 y 4/7.
 *      Transferencia abierta (pr1-q2): 42 personas (fuera del simulador) → 18 asesores.
 *   P3 el orden (pr1-q3): Teo escribe asesores : negociadores = 4 : 3 con 16 y 12; los grupos se
 *      cambian de lugar en la barra (se mueven, regla 7) → 3 : 4 = 0,75 asesores por negociador.
 *   P4 tú solo (pr1-q4): periodistas : fotógrafos = 5 : 3 → fotógrafos 3/8 del equipo + ficha.
 * Colores (plan §6): primera magnitud cian (.t-lin), segunda violeta con rayas (.t-cuad, nunca solo
 *   color: también el rótulo), lo que vale una cinta ámbar (.t-cte). La barra es la de Gen
 *   (BarraCintas de delegacion.jsx): Aprender y Hacer se ven igual.
 * Mascota (plan §6): sin mascota en la barra; Teo (zorro con gorra, el de los Hacer) solo en P3, donde
 *   es el personaje que se equivoca.
 * Números distintos de los Hacer de Gen (h01: 3 : 2 con 30 y 20 personas, 5 : 2 diplomáticos :
 *   periodistas, 2 : 1).
 * Fidelidad (regla 10): la barra de cintas es exacta para razones de enteros positivos (plan §1).
 * Respaldo: diagramas de barras para razones (Ng y Lee, 2009); problema antes de la explicación (Kapur,
 *   2014); predice y revela contra el error típico (Tippett, 2010); autoexplicación (Aleven y Koedinger,
 *   2002); simulador con retroalimentación inmediata (de Jong y van Joolingen, 1998).
 * Fuente: sílabo FIGO201I, sesión 30 (razones y proporciones); Haeussler y Paul, Matemáticas para
 *   Administración y Economía (razón como cociente). Cifras inventadas.
 */

const LIN = "#4FC9E0", CUAD = "#B9A4FF", CTE = "#F2C14E";
const c = (col, t) => `\\textcolor{${col}}{${t}}`;
const neg = (t) => c(LIN, t), ase = (t) => c(CUAD, t), cte = (t) => c(CTE, t);

/* La barra de Gen, con su CSS (va una sola vez por pantalla). */
function Barra({ a, b, rotA, rotB, valor = null, total = null, etiqueta, claseExtra = "" }) {
  return (
    <div className={`pp-barra ${claseExtra}`}>
      <style>{CSS_PR}</style>
      <BarraCintas etiqueta={etiqueta} total={total}
        grupos={[{ n: a, papel: "a", rotulo: rotA, valor }, { n: b, papel: "b", rotulo: rotB, valor }]} />
    </div>
  );
}

/* ── P1 · ¿Qué fracción son negociadores? (predice y revela) ───────────── */
function P1Fraccion({ listo }) {
  const q = Q("pr1-q1");
  const [op, setOp] = useState(null);
  const piz = useRef(null);
  useEffect(() => { if (op) { const t = verAhora(piz.current, "start", suave() ? 1400 : 30); return () => clearTimeout(t); } return undefined; }, [op]);
  return (
    <>
      <div className="pc-pizarra pp-razon-grande" aria-label="Razón negociadores a asesores: 4 a 3">
        <span className="pc-rotulo">La razón de la delegación</span>
        <p className="pp-centro"><M t={`${neg("4")} : ${ase("3")}`} /></p>
        <p className="pp-leyenda"><span className="t-lin">negociadores</span> : <span className="t-cuad pp-raya">asesores</span></p>
      </div>
      <Enunciado q={q} datos={false} />
      <div className="pp-pred"><PrediccionVista q={q} onElegir={(o) => setOp((e) => e || o)} /></div>
      {op && (
        <div ref={piz} className="pc-pizarra pp-sim" style={{ scrollMarginTop: 12, scrollMarginBottom: 96 }}>
          <span className="pc-rotulo">En cintas iguales</span>
          <Barra a={4} b={3} rotA="4 negociadores" rotB="3 asesores" total="toda la delegación: 7 cintas"
            etiqueta="Barra de 7 cintas iguales: 4 cian de negociadores y 3 violeta con rayas de asesores." />
          <div className="pp-cuentas pp-entra">
            <p><span className="pp-lado">Parte : parte</span><span className="pp-sin-corte"><M t={`${neg("4")} : ${ase("3")} = \\dfrac{${neg("4")}}{${ase("3")}}`} /></span></p>
            <p><span className="pp-lado">Parte del todo</span><span className="pp-sin-corte"><M t={`\\dfrac{${neg("4")}}{${neg("4")} + ${ase("3")}} = \\dfrac{${neg("4")}}{7}`} /></span></p>
          </div>
        </div>
      )}
      {op && (
        <AlaVistaTras ms={2600}>
          <p className="pc-porque">4 : 3 compara una parte con la otra. La fracción de la delegación compara una parte con el <strong>todo</strong>: 4 de 7 cintas iguales, <strong>4/7</strong>. Y 4/3 es más que 1: más negociadores que personas.</p>
          <FinTras ms={1200} listo={listo} />
        </AlaVistaTras>
      )}
    </>
  );
}

/* ── P2 · Cada cinta vale lo mismo (simulador) ─────────────────────────── */
const P2_RES = {
  respuesta: "18", pideFactorizada: false,
  alAcertar: "Eso: 42 ÷ 7 = 6 personas por cinta, y los asesores son 3 cintas: 3 · 6 = 18.",
  errores: [
    { expresion: "24", codigo: "E-P1", mensaje: "24 son los negociadores: 4 cintas de 6. Los asesores son las otras 3 cintas." },
    { expresion: "14", codigo: "E-P1", mensaje: "42 ÷ 3 reparte en 3 cintas, pero la delegación tiene 4 + 3 = 7 cintas iguales." },
    { expresion: "6", codigo: "E-P1", mensaje: "6 es lo que vale UNA cinta (42 ÷ 7). Los asesores son 3 cintas." },
  ],
  mensajes: { error: "Parte las 42 personas en 4 + 3 = 7 cintas iguales y cuenta las cintas de asesores." },
};
function P2Cintas({ listo }) {
  const [v, setV] = useState(2);
  const [probados, setProbados] = useState([2]);
  const [bien, setBien] = useState(false);
  const preg = useRef(null);
  const mover = (n) => { setV(n); setProbados((p) => (p.includes(n) ? p : [...p, n])); };
  const listos = probados.length >= 3;
  useEffect(() => { if (listos) { const t = verAhora(preg.current, "start", suave() ? 900 : 30); return () => clearTimeout(t); } return undefined; }, [listos]);
  return (
    <>
      <p className="pc-contexto">La delegación puede crecer. Cambia cuántas personas caben en <strong>una</strong> cinta y mira la razón.</p>
      <div className="pc-pizarra pp-sim">
        <span className="pc-rotulo">Delegación de {7 * v} personas</span>
        <Barra a={4} b={3} valor={v} rotA={`${4 * v} negociadores`} rotB={`${3 * v} asesores`}
          etiqueta={`Cada una de las 7 cintas vale ${v}: ${4 * v} negociadores y ${3 * v} asesores.`} />
        <div className="pp-cuentas" aria-live="polite">
          <p><span className="pp-lado">Razón</span><span className="pp-sin-corte"><M t={`${neg(4 * v)} : ${ase(3 * v)} = ${neg("4")} : ${ase("3")}`} /></span></p>
          <p><span className="pp-lado">Negociadores</span><span className="pp-sin-corte"><M t={`\\dfrac{${neg(4 * v)}}{${7 * v}} = \\dfrac{${neg("4")}}{7}`} /></span></p>
        </div>
        <Stepper etiqueta={<>Personas por cinta</>} nombre="personas por cinta" valor={v} min={1} max={5} onCambio={mover} formato={(n) => <span className="t-cte">{n}</span>} />
        {!listos && <p className="pp-nota">Prueba al menos tres valores.</p>}
      </div>
      <div ref={preg} style={{ scrollMarginTop: 12, scrollMarginBottom: 96 }}>
        {listos && (
          <>
            <div className="pp-aire"><Banda tipo="bien">Crece la delegación, no la razón: siempre <strong>4 : 3</strong> y siempre <strong>4/7</strong> de negociadores. Cada cinta vale lo mismo.</Banda></div>
            <EntradaMate q={Q("pr1-q2")} ejercicio={P2_RES} teclas={false} placeholder="Un número" onBien={() => { setBien(true); listo(); }} />
          </>
        )}
      </div>
      {bien && (
        <AlaVistaTras ms={1300}>
          <div className="pc-pizarra pp-sim">
            <span className="pc-rotulo">42 personas en 7 cintas</span>
            <Barra a={4} b={3} valor={6} rotA="24 negociadores" rotB="18 asesores" etiqueta="Cada una de las 7 cintas vale 6: 24 negociadores y 18 asesores." />
          </div>
        </AlaVistaTras>
      )}
    </>
  );
}

/* ── P3 · El orden importa (autoexplicación) ───────────────────────────── */
/* Los dos grupos son bloques que se MUEVEN a su lugar nuevo (regla 7), no se redibujan. */
function BarraOrden({ invertida }) {
  const a = 4, b = 3, n = a + b;
  return (
    <div className="pp-orden" data-invertida={invertida ? "1" : "0"} role="img"
      aria-label={invertida ? "Primero 3 cintas de asesores y luego 4 de negociadores." : "Primero 4 cintas de negociadores y luego 3 de asesores."}>
      <div className="pp-bloque pp-bloque-a" style={{ width: `${(a / n) * 100}%`, transform: `translateX(${invertida ? (b / a) * 100 : 0}%)` }}>
        <span className="pp-cintas">{Array.from({ length: a }, (_, i) => <span key={i} className="pp-cinta" data-papel="a">4</span>)}</span>
        <span className="pp-bloque-rot">16<br />negociadores</span>
      </div>
      <div className="pp-bloque pp-bloque-b" style={{ width: `${(b / n) * 100}%`, transform: `translateX(${invertida ? -(a / b) * 100 : 0}%)` }}>
        <span className="pp-cintas">{Array.from({ length: b }, (_, i) => <span key={i} className="pp-cinta" data-papel="b">4</span>)}</span>
        <span className="pp-bloque-rot">12<br />asesores</span>
      </div>
    </div>
  );
}
function P3Orden({ listo }) {
  const q = Q("pr1-q3");
  const [bien, setBien] = useState(false);
  const [mov, setMov] = useState(false);
  const piz = useRef(null);
  useEffect(() => {
    if (!bien) return undefined;
    const t1 = verAhora(piz.current, "start", suave() ? 1400 : 30);
    const t2 = setTimeout(() => setMov(true), suave() ? 2300 : 60);
    return () => { clearTimeout(t1); clearTimeout(t2); };
  }, [bien]);
  return (
    <>
      <p className="pc-contexto">{pegar(`${q.rol} Viajan 16 negociadores y 12 asesores.`)}</p>
      <div className="pc-fila-mascota pp-teo">
        <Teo tamano={60} titulo="Teo, el pasante" />
        <div className="pc-pizarra pp-razon-grande" aria-label="Lo que escribió Teo: asesores a negociadores igual a 4 a 3">
          <span className="pc-rotulo">El informe de Teo</span>
          <p className="pp-leyenda pp-informe"><span className="t-cuad pp-raya">asesores</span>&nbsp;:&nbsp;<span className="t-lin">negociadores</span> <span className="pp-sin-corte">= 4&nbsp;:&nbsp;3</span></p>
        </div>
      </div>
      <Autoexplicacion pregunta={q.pregunta} opciones={q.opciones} onBien={() => setBien(true)} />
      <div ref={piz} style={{ scrollMarginTop: 12, scrollMarginBottom: 96 }}>
        {bien && (
          <div className="pc-pizarra pp-sim">
            <span className="pc-rotulo">{mov ? "Primero los asesores" : "Como está en la barra"}</span>
            <BarraOrden invertida={mov} />
            {mov && (
              <div className="pp-cuentas pp-entra">
                <p><span className="pp-lado">Bien escrita</span><span className="pp-sin-corte"><M t={`${ase("12")} : ${neg("16")} = ${ase("3")} : ${neg("4")} = 0{,}75`} /></span></p>
                <p><span className="pp-lado">La de Teo</span><span className="pp-sin-corte"><M t={`4 : 3 \\approx 1{,}33`} /></span></p>
              </div>
            )}
          </div>
        )}
      </div>
      {mov && (
        <AlaVistaTras ms={1600}>
          <p className="pc-porque">El orden de la razón es el orden de las palabras. <strong>3 : 4</strong> dice 0,75 asesores por negociador. El 4 : 3 de Teo diría 1,33: más asesores que negociadores, y es al revés.</p>
          <FinTras ms={1200} listo={listo} />
        </AlaVistaTras>
      )}
    </>
  );
}

/* ── P4 · Tú solo + ficha ─────────────────────────────────────────────── */
const P4_RES = {
  respuesta: "3/8", pideFactorizada: false,
  alAcertar: "Eso: 5 + 3 = 8 cintas iguales y los fotógrafos son 3 de ellas: 3/8 del equipo.",
  errores: [
    { expresion: "3/5", codigo: "E-P1", mensaje: "3/5 compara fotógrafos con periodistas: parte con parte. El todo son 5 + 3 = 8 cintas." },
    { expresion: "5/8", codigo: "E-P1", mensaje: "5/8 es la fracción de periodistas. Se piden los fotógrafos." },
    { expresion: "5/3", codigo: "E-P1", mensaje: "5 : 3 compara los dos grupos; no es una parte del todo. Cuenta las cintas de todo el equipo." },
  ],
  mensajes: { error: "Arma la barra: 5 cintas de periodistas y 3 de fotógrafos. ¿Qué parte de todas son de fotógrafos?" },
};
function P4Solo({ listo }) {
  const [bien, setBien] = useState(false);
  return (
    <>
      <div className="pc-pizarra pp-razon-grande" aria-label="Razón periodistas a fotógrafos: 5 a 3">
        <span className="pc-rotulo">El equipo de prensa</span>
        <p className="pp-centro"><M t={`${neg("5")} : ${ase("3")}`} /></p>
        <p className="pp-leyenda"><span className="t-lin">periodistas</span> : <span className="t-cuad pp-raya">fotógrafos</span></p>
      </div>
      <EntradaMate q={Q("pr1-q4")} ejercicio={P4_RES} teclas={TECLAS_FRAC} fraccion placeholder="Ej.: 2/9" onBien={() => { setBien(true); listo(); }} />
      {bien && (
        <AlaVista>
          <div className="pc-pizarra pp-sim">
            <Barra a={5} b={3} rotA="5 periodistas" rotB="3 fotógrafos" total="todo el equipo: 8 cintas"
              etiqueta="Barra de 8 cintas iguales: 5 de periodistas y 3 de fotógrafos." />
          </div>
          <Ficha titulo="Razón" boton="Ver la ficha: razón"
            definicion={<>La <strong>razón</strong> de <M t="a" /> a <M t="b" /> (con <M t="b \neq 0" />) compara las dos cantidades <strong>por cociente</strong>: <span className="pp-sin-corte"><M t="a : b = \dfrac{a}{b}" /></span>. Se lee «<M t="a" /> es a <M t="b" />». El orden importa. Si <M t="a" /> y <M t="b" /> son dos partes de un todo, la primera es <span className="pp-sin-corte"><M t="\dfrac{a}{a + b}" /></span> del todo.</>}
            ejemplos={[
              { tex: `${neg("4")} : ${ase("3")}`, nota: "Por cada 4 negociadores van 3 asesores." },
              { tex: `${neg("16")} : ${ase("12")} = ${neg("4")} : ${ase("3")}`, nota: "Se simplifica como una fracción: ÷ 4 arriba y abajo." },
              { tex: `\\dfrac{${neg("4")}}{${neg("4")} + ${ase("3")}} = \\dfrac{4}{7}`, nota: "Los negociadores son 4/7 de la delegación." },
            ]}
            contraejemplos={[
              { tex: "4 : 3 \\to \\dfrac{4}{3}\\ \\text{del total}", nota: "Mal: 4 : 3 compara parte con parte. Del total son 4/7." },
              { tex: "4 : 3 = 3 : 4", nota: "Mal: el orden cambia el cociente (1,33 contra 0,75)." },
              { tex: "16 : 12 = 20 : 16", nota: "Mal: sumar 4 a los dos no conserva la razón (1,33 contra 1,25)." },
            ]} />
        </AlaVista>
      )}
    </>
  );
}

export const PR1 = {
  id: "pc-pr-a01-razon",
  etiqueta: "precalculo/razon",
  titulo: "Razón",
  pantallas: [
    { C: P1Fraccion, titulo: "Por cada 4, van 3" },
    { C: P2Cintas, titulo: "Cada cinta vale lo mismo" },
    { C: P3Orden, titulo: "El informe de Teo" },
    { C: P4Solo, titulo: "Tú solo: el equipo de prensa" },
  ],
};

export default function PR1Razon(props) {
  return <Aprender rotulo="Proporciones · P1" titulo={PR1.titulo} etiqueta={PR1.etiqueta} pantallas={PR1.pantallas} {...props} />;
}
