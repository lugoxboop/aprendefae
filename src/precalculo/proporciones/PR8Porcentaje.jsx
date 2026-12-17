import { useEffect, useRef, useState } from "react";
import Aprender from "../comun/Aprender.jsx";
import { Autoexplicacion, Banda, EntradaMate, Enunciado, Ficha, M, Q, pegar } from "../comun/piezas.jsx";
import { AlaVista } from "../numeros-reales/N4Jerarquia.jsx";
import { AlaVistaTras } from "../polinomios/P2MonomioPolinomio.jsx";
import { PrediccionVista } from "../expresiones-racionales/R3Multiplicar.jsx";
import { FinTras, suave, verAhora } from "../ecuaciones/Q2Lineales.jsx";
import { Teo } from "../../../temas/precalculo/proporciones/piezas/comun/delegacion.jsx";
import "../numeros-reales/numeros-reales.css";
import "./proporciones.css";

/*
 * T7 · P8 · Porcentaje   concepto: precalculo/porcentaje   id: pc-pr-a08-porcentaje
 * Plan: temas/precalculo/proporciones/plan.md (P8). Subtema: porcentajes (sesión 32).
 * Bases: proporción (P2), producto de fracciones (T1 N10).
 * Idea: p % = p/100, una razón con 100 abajo. Las tres preguntas del porcentaje (el p % de A; qué %
 *   es B de A; B es el p % de cuánto) son la MISMA proporción p/100 = B/A: solo cambia dónde está «?».
 * Lo que confunde (plan, P8): confundir la base. «20 es el 40 % de…» → sacar el 40 % de 20.
 * Formato (plan): FICHA + BARRA DE 100 (10 cintas de 10 %), problema antes de la explicación:
 *   P1 predice y revela (pr8-q1): 20 credenciales son el 40 % → ¿cuántos delegados? La barra: 4 cintas
 *      son 20, una cinta vale 5, las 10 valen 50 (no 8: eso es el 40 % de 20).
 *   P2 la misma barra, tres preguntas: 30 %, 36 y 120; el «?» viaja de lugar en la barra y en
 *      p/100 = B/A. Transferencia abierta (pr8-q2): 21 de 140 → 15 %.
 *   P3 autoexplicación con Teo (pr8-q3): el 25 % de 48, Teo pone 48 en B y saca 192 (más que todos).
 *      ¿Dónde va el 48? En A: el todo es lo que sigue a «de».
 *   P4 tú solo (pr8-q4): el 12 % de 250 dólares → 30 + ficha.
 * Colores (plan §6): el todo A cian (.t-lin), la parte B violeta con rayas (.t-cuad, nunca solo color:
 *   también el rótulo), el porcentaje p ámbar (.t-cte: es la constante p/100 que multiplica).
 * Mascota (plan §6): sin mascota en la barra; Teo solo en P3, donde es el que se equivoca.
 * Números distintos de h07 de Gen (19 % de 200; 45 de 180; 30 = 15 %; 54 = 30 %; 12,5 % de 64).
 * Fidelidad: la barra de 100 es exacta (la parte es p/100 del largo del todo); las cintas son de 10 %.
 * Respaldo: diagramas de barras para porcentajes (Ng y Lee, 2009); problema antes de la explicación
 *   (Kapur, 2014); predice y revela contra el error típico (Tippett, 2010); una sola relación para tres
 *   preguntas reduce carga (Sweller, 1988); autoexplicación (Aleven y Koedinger, 2002).
 * Fuente: sílabo FIGO201I, sesión 32 (porcentajes); Haeussler y Paul, §1.6 (problemas de porcentaje).
 *   Cifras inventadas.
 */

const LIN = "#4FC9E0", CUAD = "#B9A4FF", CTE = "#F2C14E";
const c = (col, t) => `\\textcolor{${col}}{${t}}`;
const todo = (t) => c(LIN, t), parte = (t) => c(CUAD, t), pct = (t) => c(CTE, t);
const fmt = (v) => String(v).replace(".", ",");

/*
 * Barra de 100 (exportada para P9–P11). El todo es la barra entera (cian, 100 %); la parte es el
 * relleno violeta con rayas, de largo p % (se ESTIRA al cambiar: no salta). Encima, el porcentaje en
 * ámbar sobre el borde del relleno; debajo, dos llaves: la parte y el todo. Un valor «?» se pinta como
 * hueco punteado. valor: lo que vale una cinta de 10 % (se escribe dentro; null = vacías).
 * llenas: cuántas cintas muestran su valor (para contarlas una a una).
 */
export function BarraCien({ p, verP = p, B, A, valor = null, llenas = 10, etiqueta }) {
  /* La parte se estira solo cuando el tubo ya se ve entero (encima de la barra fija de botones):
     si la pizarra aparece abajo y luego sube, el estiramiento no se pierde fuera de la vista. */
  const raiz = useRef(null);
  const [quieta, setQuieta] = useState(typeof IntersectionObserver !== "undefined");
  useEffect(() => {
    const tubo = raiz.current?.querySelector(".p8-tubo");
    if (!tubo || typeof IntersectionObserver === "undefined") return undefined;
    const io = new IntersectionObserver((es) => { if (es.some((e) => e.isIntersecting)) { setQuieta(false); io.disconnect(); } }, { threshold: 1, rootMargin: "0px 0px -72px 0px" });
    io.observe(tubo);
    return () => io.disconnect();
  }, []);
  const pos = Math.min(Math.max(p, 9), 91);
  const hueco = (v) => (v === "?" ? <span className="p8-hueco">?</span> : v);
  return (
    <div ref={raiz} className={`p8-barra${quieta ? " p8-quieta" : ""}`} role="img" aria-label={etiqueta}>
      <div className="p8-escala" aria-hidden="true">
        <span className="p8-pct" style={{ left: `${pos}%` }}>{hueco(verP === "?" ? "?" : fmt(verP))}&nbsp;%</span>
      </div>
      <div className="p8-tubo" aria-hidden="true">
        <div className="p8-relleno" style={{ width: `${p}%` }} />
        {Array.from({ length: 10 }, (_, k) => (
          <span key={k} className="p8-celda" data-dentro={(k + 1) * 10 <= p ? "1" : k * 10 < p ? "medio" : "0"}>
            {valor != null && k < llenas && <span key={`${valor}-${k}`} className="p8-v" style={{ animationDelay: `${(k % 10) * 90}ms` }}>{fmt(valor)}</span>}
          </span>
        ))}
      </div>
      <div className="p8-llaves" aria-hidden="true">
        <div className="p8-llave p8-llave-b" style={{ width: `${p}%` }}><span>parte: {hueco(B)}</span></div>
        <div className="p8-llave p8-llave-a"><span>todo (100&nbsp;%): {hueco(A)}</span></div>
      </div>
    </div>
  );
}

/* ── P1 · ¿Cuántos delegados? (predice y revela) ───────────────────────── */
function P1Base({ listo }) {
  const q = Q("pr8-q1");
  const [op, setOp] = useState(null);
  const [paso, setPaso] = useState(0);
  const piz = useRef(null);
  useEffect(() => {
    if (!op) return undefined;
    const lento = suave();
    const t0 = verAhora(piz.current, "start", lento ? 1400 : 30);
    const t1 = setTimeout(() => setPaso(1), lento ? 2200 : 40);
    const t2 = setTimeout(() => setPaso(2), lento ? 3800 : 60);
    return () => { clearTimeout(t0); clearTimeout(t1); clearTimeout(t2); };
  }, [op]);
  return (
    <>
      <Enunciado q={q} />
      <div className="pp-pred"><PrediccionVista q={q} onElegir={(o) => setOp((e) => e || o)} /></div>
      {op && (
        <div ref={piz} className="pc-pizarra pp-sim" style={{ scrollMarginTop: 12, scrollMarginBottom: 96 }}>
          <span className="pc-rotulo">{paso < 2 ? "El 40 % son 20" : "Las 10 cintas"}</span>
          <BarraCien p={40} B={20} A={paso < 2 ? "?" : 50} valor={paso >= 1 ? 5 : null} llenas={paso >= 2 ? 10 : 4}
            etiqueta={paso < 2 ? "Barra de 100 en 10 cintas de 10 %: el 40 %, 4 cintas, son 20 delegados." : "Cada cinta de 10 % vale 5: las 10 cintas, el 100 %, son 50 delegados."} />
          {paso >= 1 && (
            <div className="pp-cuentas pp-entra" aria-live="polite">
              <p><span className="pp-lado">Una cinta</span><span className="pp-sin-corte"><M t={`${pct("10\\,\\%")} \\to ${parte("20")} \\div 4 = 5`} /></span></p>
              {paso >= 2 && <p className="pp-entra"><span className="pp-lado">El todo</span><span className="pp-sin-corte"><M t={`${pct("100\\,\\%")} \\to 5 \\cdot 10 = ${todo("50")}`} /></span></p>}
            </div>
          )}
        </div>
      )}
      {paso >= 2 && (
        <AlaVistaTras ms={1600}>
          <p className="pc-porque">Los 20 son la <strong>parte</strong>, no el todo: 40 de cada 100. Si 4 cintas son 20, las 10 son <strong>50</strong>. El 8 saca el 40 % de 20: toma las credenciales como si fueran toda la delegación.</p>
          <FinTras ms={1200} listo={listo} />
        </AlaVistaTras>
      )}
    </>
  );
}

/* ── P2 · Una barra, tres preguntas ───────────────────────────────────── */
const TRES = [
  { k: "B", boton: "¿Cuánto es el 30 % de 120?", ec: `\\dfrac{${pct("30")}}{100} = \\dfrac{${parte("?")}}{${todo("120")}}`, sale: `${parte("B")} = \\dfrac{${pct("30")}}{100} \\cdot ${todo("120")} = ${parte("36")}` },
  { k: "p", boton: "¿Qué % de 120 es 36?", ec: `\\dfrac{${pct("?")}}{100} = \\dfrac{${parte("36")}}{${todo("120")}}`, sale: `${pct("p")} = \\dfrac{${parte("36")}}{${todo("120")}} \\cdot 100 = ${pct("30")}` },
  { k: "A", boton: "36 es el 30 % de ¿cuánto?", ec: `\\dfrac{${pct("30")}}{100} = \\dfrac{${parte("36")}}{${todo("?")}}`, sale: `${todo("A")} = ${parte("36")} \\cdot \\dfrac{100}{${pct("30")}} = ${todo("120")}` },
];
const P2_RES = {
  respuesta: "15", pideFactorizada: false,
  alAcertar: "Eso: 21/140 = 0,15, y en cada 100 son 15: el 15 %.",
  errores: [
    { expresion: "21", codigo: "E-base", mensaje: "21 son las personas, no el porcentaje. El porcentaje compara 21 con el todo, 140, y lo lleva a 100." },
    { expresion: "0.15", codigo: "E-base", mensaje: "0,15 es la fracción 21/140. En porcentaje es de cada 100: 0,15 · 100." },
    { expresion: "20/3", codigo: "E-base", mensaje: "Al revés: 140 ÷ 21. La parte va arriba: 21/140, y luego por 100." },
    { expresion: "2000/3", codigo: "E-base", mensaje: "Al revés: 140/21 · 100. La parte (21) va arriba y el todo (140) abajo." },
    { expresion: "6.67", codigo: "E-base", mensaje: "Al revés: 140 ÷ 21. La parte va arriba: 21/140, y luego por 100." },
    { expresion: "666.67", codigo: "E-base", mensaje: "Al revés: 140/21 · 100. La parte (21) va arriba y el todo (140) abajo." },
  ],
  mensajes: { error: "Pon los datos en p/100 = B/A: B = 21 (la parte), A = 140 (el todo). Despeja p." },
};
function P2Tres({ listo }) {
  const [k, setK] = useState(null);
  const [vistas, setVistas] = useState([]);
  const [bien, setBien] = useState(false);
  const preg = useRef(null);
  const piz = useRef(null);
  const elegir = (i) => { setK(i); setVistas((v) => (v.includes(i) ? v : [...v, i])); };
  const listos = vistas.length >= 3;
  useEffect(() => { if (k != null) { const t = verAhora(piz.current, "nearest", suave() ? 200 : 30); return () => clearTimeout(t); } return undefined; }, [k]);
  useEffect(() => { if (listos) { const t = verAhora(preg.current, "start", suave() ? 1800 : 30); return () => clearTimeout(t); } return undefined; }, [listos]);
  const t = k != null ? TRES[k] : null;
  return (
    <>
      <p className="pc-contexto">Una barra de 100: el <span className="t-cte">30 %</span> de <span className="t-lin">120</span> son <span className="t-cuad pp-raya">36</span>. Toca cada pregunta y mira dónde queda el «?».</p>
      <div className="p8-tres" role="group" aria-label="Las tres preguntas">
        {TRES.map((x, i) => (
          <button key={x.k} type="button" className="pc-opcion p8-tres-b" aria-pressed={k === i} data-vista={vistas.includes(i) ? "1" : "0"} onClick={() => elegir(i)}>{x.boton}</button>
        ))}
      </div>
      <div ref={piz} className="pc-pizarra pp-sim" style={{ scrollMarginTop: 12, scrollMarginBottom: 96 }}>
        <span className="pc-rotulo">{t ? "Falta: " + (t.k === "B" ? "la parte" : t.k === "p" ? "el porcentaje" : "el todo") : "Elige una pregunta"}</span>
        <BarraCien p={30} B={t?.k === "B" ? "?" : 36} A={t?.k === "A" ? "?" : 120} verP={t?.k === "p" ? "?" : 30}
          etiqueta={t ? `Barra de 100: ${t.k === "p" ? "? %" : "30 %"} es ${t.k === "B" ? "?" : 36} de ${t.k === "A" ? "?" : 120}.` : "Barra de 100: 30 % es 36 de 120."} />
        <div className="pp-cuentas" aria-live="polite">
          <p><span className="pp-lado">Proporción</span><span className="pp-sin-corte" key={"e" + (t?.k ?? "-")}>{t ? <span className="pp-entra"><M t={t.ec} /></span> : <M t={`\\dfrac{${pct("p")}}{100} = \\dfrac{${parte("B")}}{${todo("A")}}`} />}</span></p>
          <p><span className="pp-lado">Se despeja</span><span className="pp-sin-corte" key={"s" + (t?.k ?? "-")}>{t ? <span className="pp-entra"><M t={t.sale} /></span> : <span className="pp-nota">…</span>}</span></p>
        </div>
        {!listos && <p className="pp-nota">Toca las tres preguntas ({vistas.length} de 3).</p>}
      </div>
      <div ref={preg} style={{ scrollMarginTop: 12, scrollMarginBottom: 96 }}>
        {listos && (
          <>
            <div className="pp-aire"><Banda tipo="bien">La misma barra y la misma proporción <strong>p/100 = B/A</strong> para las tres: solo cambia dónde está el «?».</Banda></div>
            <EntradaMate q={Q("pr8-q2")} ejercicio={P2_RES} teclas={false} etiqueta="Tu respuesta, en %" placeholder="Número" onBien={() => { setBien(true); listo(); }} />
          </>
        )}
      </div>
      {bien && (
        <AlaVistaTras ms={1300}>
          <div className="pc-pizarra pp-sim">
            <span className="pc-rotulo">21 de 140</span>
            <BarraCien p={15} B={21} A={140} valor={14} etiqueta="Barra de 100: cada cinta de 10 % vale 14; el 15 % son 21 de 140." />
          </div>
        </AlaVistaTras>
      )}
    </>
  );
}
/* ── P3 · ¿Dónde va el 48? (autoexplicación con Teo) ───────────────────── */
function P3Teo({ listo }) {
  const q = Q("pr8-q3");
  const [bien, setBien] = useState(false);
  const piz = useRef(null);
  useEffect(() => { if (bien) { const t = verAhora(piz.current, "start", suave() ? 1400 : 30); return () => clearTimeout(t); } return undefined; }, [bien]);
  return (
    <>
      <p className="pc-contexto">{pegar(`${q.rol} El 25 % de los 48 asesores toma vuelo directo. Teo quiere saber cuántos son y escribió esto:`)}</p>
      <div className="pc-fila-mascota pp-teo">
        <Teo tamano={60} titulo="Teo, el pasante" />
        <div className="pc-pizarra pp-razon-grande" aria-label="La libreta de Teo: 25 sobre 100 igual a 48 sobre x; x igual a 192">
          <span className="pc-rotulo">La libreta de Teo</span>
          <p className="pp-centro p8-libreta"><M t={`\\dfrac{25}{100} = \\dfrac{48}{x}`} /></p>
          <p className="pp-leyenda"><M t="x = 192" /></p>
        </div>
      </div>
      <Autoexplicacion pregunta={q.pregunta} opciones={q.opciones} onBien={() => setBien(true)} />
      <div ref={piz} style={{ scrollMarginTop: 12, scrollMarginBottom: 96 }}>
        {bien && (
          <div className="pc-pizarra pp-sim">
            <span className="pc-rotulo">El todo es lo que sigue a «de»</span>
            <BarraCien p={25} B={12} A={48} etiqueta="Barra de 100: el todo, 48 asesores; el 25 % son 12." />
            <div className="pp-cuentas pp-entra">
              <p><span className="pp-lado">Bien escrita</span><span className="pp-sin-corte"><M t={`\\dfrac{${pct("25")}}{100} = \\dfrac{${parte("B")}}{${todo("48")}} \\Rightarrow ${parte("B")} = ${parte("12")}`} /></span></p>
              <p><span className="pp-lado">La de Teo</span><span className="pp-sin-corte"><M t={`x = 192 > ${todo("48")}`} /></span></p>
            </div>
          </div>
        )}
      </div>
      {bien && (
        <AlaVistaTras ms={2400}>
          <p className="pc-porque">«El 25 % <strong>de</strong> los 48»: el todo es lo que sigue a «de». Va abajo, en A. Teo lo puso en B y le salieron 192 con vuelo directo: más que todos los asesores.</p>
          <FinTras ms={1200} listo={listo} />
        </AlaVistaTras>
      )}
    </>
  );
}

/* ── P4 · Tú solo + ficha ─────────────────────────────────────────────── */
const P4_RES = {
  respuesta: "30", pideFactorizada: false,
  alAcertar: "Eso: 12/100 · 250 = 30 dólares. Cada cinta de 10 % vale 25.",
  errores: [
    { expresion: "3000", codigo: "E-base", mensaje: "Falta dividir entre 100: 12 % es 12/100, no 12. Así da 30." },
    { expresion: "262", codigo: "E-base", mensaje: "12 % no son 12 dólares: son 12 de cada 100. Calcula 12/100 · 250." },
    { expresion: "6250/3", codigo: "E-base", mensaje: "Ahí 250 quedó como la parte. Es el todo: el 12 % DE 250. B = 12/100 · 250." },
    { expresion: "2083.33", codigo: "E-base", mensaje: "Ahí 250 quedó como la parte. Es el todo: el 12 % DE 250. B = 12/100 · 250." },
    { expresion: "238", codigo: "E-base", mensaje: "12 % no son 12 dólares: son 12 de cada 100. Calcula 12/100 · 250." },
    { expresion: "220", codigo: "E-base", mensaje: "220 es lo que queda para lo demás. Se pide la parte del transporte: el 12 %." },
  ],
  mensajes: { error: "Pon los datos en p/100 = B/A: p = 12, A = 250 (el todo). Despeja B." },
};
function P4Solo({ listo }) {
  const [bien, setBien] = useState(false);
  return (
    <>
      <EntradaMate q={Q("pr8-q4")} ejercicio={P4_RES} teclas={false} placeholder="Un número" onBien={() => { setBien(true); listo(); }} />
      {bien && (
        <AlaVista>
          <div className="pc-pizarra pp-sim">
            <span className="pc-rotulo">El viático</span>
            <BarraCien p={12} B={30} A={250} valor={25} etiqueta="Barra de 100: cada cinta de 10 % vale 25 dólares; el 12 % son 30 de 250." />
          </div>
          <Ficha titulo="Porcentaje" boton="Ver la ficha: porcentaje"
            definicion={<>El <strong>porcentaje</strong> <M t="p\,\%" /> es la razón de <M t="p" /> a 100: <span className="pp-sin-corte"><M t="p\,\% = \dfrac{p}{100}" /></span>. Si la parte <M t="B" /> es el <M t="p\,\%" /> del todo <M t="A" />: <span className="pp-sin-corte"><M t={`\\dfrac{${pct("p")}}{100} = \\dfrac{${parte("B")}}{${todo("A")}}`} /></span>. Las tres preguntas son esta proporción; el todo es lo que sigue a «de».</>}
            ejemplos={[
              { tex: `${pct("12\\,\\%")} = \\dfrac{12}{100} = 0{,}12`, nota: "Una razón con 100 abajo." },
              { tex: `\\dfrac{${pct("25")}}{100} \\cdot ${todo("48")} = ${parte("12")}`, nota: "El 25 % de 48 (falta la parte)." },
              { tex: `\\dfrac{${parte("21")}}{${todo("140")}} \\cdot 100 = ${pct("15")}`, nota: "21 de 140 son el 15 % (falta p)." },
            ]}
            contraejemplos={[
              { tex: "40\\,\\%\\ \\text{de}\\ 20 = 8", nota: "Mal si 20 ES el 40 %: 20 es la parte, no el todo. El todo es 50." },
              { tex: "12\\,\\% \\cdot 250 = 3000", nota: "Mal: 12 % es 12/100. Es 30." },
              { tex: "6\\ \\text{de}\\ 40 = 6\\,\\%", nota: "Mal: se compara con 40 y se lleva a 100: 15 %." },
            ]} />
        </AlaVista>
      )}
    </>
  );
}

export const PR8 = {
  id: "pc-pr-a08-porcentaje",
  etiqueta: "precalculo/porcentaje",
  titulo: "Porcentaje",
  pantallas: [
    { C: P1Base, titulo: "20 son el 40 %" },
    { C: P2Tres, titulo: "Una barra, tres preguntas" },
    { C: P3Teo, titulo: "La libreta de Teo" },
    { C: P4Solo, titulo: "Tú solo: el viático" },
  ],
};

export default function PR8Porcentaje(props) {
  return <Aprender rotulo="Proporciones · P8" titulo={PR8.titulo} etiqueta={PR8.etiqueta} pantallas={PR8.pantallas} {...props} />;
}
