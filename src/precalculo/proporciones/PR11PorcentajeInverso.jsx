import { useEffect, useRef, useState } from "react";
import Aprender from "../comun/Aprender.jsx";
import { Autoexplicacion, Banda, EntradaMate, Enunciado, Ficha, M, Q, pegar } from "../comun/piezas.jsx";
import { AlaVista } from "../numeros-reales/N4Jerarquia.jsx";
import { AlaVistaTras } from "../polinomios/P2MonomioPolinomio.jsx";
import { PrediccionVista } from "../expresiones-racionales/R3Multiplicar.jsx";
import { FinTras, suave, verAhora } from "../ecuaciones/Q2Lineales.jsx";
import { TramoCambio } from "./PR9AumentosDescuentos.jsx";
import { Teo } from "../../../temas/precalculo/proporciones/piezas/comun/delegacion.jsx";
import "../numeros-reales/numeros-reales.css";
import "./proporciones.css";

/*
 * T7 · P11 · Porcentaje al revés (quitar el IVA)   concepto: precalculo/porcentaje-inverso
 * id: pc-pr-a11-porcentaje-inverso. Plan: temas/precalculo/proporciones/plan.md (P11). Subtema: porcentajes
 * (sesión 32). Bases: aumentos y descuentos (P9).
 * Idea: un total que YA trae sumado un p % es la base · (1 + p/100). Para volver a la base se deshace esa
 *   multiplicación: base = total ÷ (1 + p/100). Con el IVA de 19 %: base = total ÷ 1,19.
 * Lo que confunde (plan, E-P9): restar el 19 % del total. Ese 19 % se calcula sobre el total, que es más
 *   grande que la base, así que se quita de más y el resultado queda por debajo del precio sin IVA.
 * Formato (plan): PREDICE Y REVELA «¿cuánto valía sin IVA?» → la cinta muestra que el 19 % se calculó
 *   sobre la base, no sobre el total.
 *   P1 predice y revela (pr11-q1): la cena, 714 mil con IVA. Si le quitas el 19 % a 714, ¿qué obtienes?
 *      Menor que el precio sin IVA. La pregunta no lleva números en las opciones: con IVA de 19 %
 *      la cuenta mala nunca da redondo y un número «raro» delataría la correcta (lección P9).
 *      Dos tramos con la misma escala: arriba cómo se armó (cintas de 60, +114 → 714); abajo cómo se
 *      quita mal (cintas de 71,4, −135,66 → 578,34, por debajo de la marca de 600).
 *   P2 simulador «ida y vuelta»: un precio de 100 sube p % (5 a 50). De vuelta, ÷ (1 + p/100) da 100;
 *      quitar el p % del total da 100 − p²/100: cuanto más grande el p, más se aleja. Transferencia
 *      abierta (pr11-q2): tiquete de 270 dólares con 8 % de impuesto incluido → 250 (8 no está en los pasos
 *      del simulador y la base no es 100).
 *   P3 autoexplicación con Teo (pr11-q3): hotel, 952 mil con IVA; Teo hace 952 · 0,81 = 771,12.
 *      ¿Por qué falla? Sacó el 19 % de 952; el IVA era el 19 % del precio sin IVA, que es menor. Frío 1.ª: la
 *      versión «¿entre qué número dividir?» se delataba (1,19 era la única opción mayor que 1).
 *   P4 tú solo (pr11-q4): el salón, 833 mil con IVA → 700 + ficha.
 * Colores (plan §6, los de P9 y P10): la base (sin IVA) en cian (.t-lin), el total (con IVA) en violeta
 *   (.t-cuad), el IVA que se suma o se quita en rosa (.t-fac) y el multiplicador 1,19 en ámbar (.t-cte).
 *   Nunca solo color: todo lleva su rótulo.
 * Mascota: sin mascota en la barra; Teo solo en P3, donde es el que se equivoca.
 * Números distintos de los de Gen (h07 200 → 238; h08 595 → 500; h11 238 → 200; h12 300 → 357).
 * Fidelidad: anchos proporcionales con UNA escala común por pizarra; las cintas son el 10 % del valor
 *   sobre el que se calcula el porcentaje (la base arriba, el total abajo). IVA de 19 %: real (Colombia);
 *   precios inventados.
 * Respaldo: predice y revela contra la intuición (Tippett, 2010); diagramas de barras para porcentajes
 *   (Ng y Lee, 2009); simulación para relaciones entre variables (de Jong y van Joolingen, 1998);
 *   autoexplicación (Aleven y Koedinger, 2002); la operación inversa conectada con la directa de P9
 *   (Rittle-Johnson y Star, 2007).
 * Fuente: sílabo FIGO201I, sesión 32 (porcentajes); Haeussler y Paul, §1.6. Cifras inventadas.
 */

const LIN = "#4FC9E0", CUAD = "#B9A4FF", CTE = "#F2C14E", FAC = "#F592CF";
const c = (col, t) => `\\textcolor{${col}}{${t}}`;
const sin = (t) => c(LIN, t), con = (t) => c(CUAD, t), imp = (t) => c(FAC, t), mul = (t) => c(CTE, t);
const r2 = (v) => Math.round(v * 100) / 100;
const fmt = (v) => {
  const [e, d] = String(r2(Math.abs(v))).split(".");
  const ent = e.length > 4 ? e.replace(/\B(?=(\d{3})+(?!\d))/g, "\u00A0") : e;
  return (v < 0 ? "−" : "") + ent + (d ? `,${d}` : "");
};
const fmtTex = (v) => fmt(v).replace(",", "{,}").replace(/\u00A0/g, "\\,");
/* Base que, con p % sumado, da el total. */
export const sinPorcentaje = (total, p) => total / (1 + p / 100);

/*
 * Ida: cómo se armó el total. La base en cian con 10 cintas del 10 % de la base; el p % de la base en
 * rosa; el total en violeta. Exportado para P14.
 */
export function Ida({ base, p, escala, nombre = "IVA", numeros = false, etiqueta }) {
  const d = (base * p) / 100;
  return (
    <div className="p11-tramo">
      <p className="p9-chips" aria-hidden="true">
        <span className="p9-chip p9-chip-a">sin {nombre} {fmt(base)}</span>
        <span className="p9-chip p9-chip-c">+{p} % de {fmt(base)}: +{fmt(d)}</span>
        <span className="p9-chip p9-chip-d">con {nombre} {fmt(base + d)}</span>
      </p>
      <TramoCambio base={base} p={p} escala={escala} numeros={numeros} rotulos={false} etiqueta={etiqueta} />
    </div>
  );
}

/*
 * Mal: quitar el p % del total. Las cintas son el 10 % del TOTAL (más largas que las de la base), así que
 * se quita de más; una marca discontinua cian señala dónde estaba la base. Exportado para P14.
 */
export function Mal({ base, p, escala, nombre = "IVA", etiqueta }) {
  const total = base * (1 + p / 100), d = (total * p) / 100, queda = total - d;
  return (
    <div className="p11-tramo">
      <p className="p9-chips" aria-hidden="true">
        <span className="p9-chip p9-chip-d">con {nombre} {fmt(total)}</span>
        <span className="p9-chip p9-chip-c">−{p} % de {fmt(total)}: −{fmt(d)}</span>
        <span className="p9-chip p11-chip-mal">queda {fmt(queda)}</span>
      </p>
      <div className="p11-marcado">
        <TramoCambio base={total} p={-p} escala={escala} numeros={false} rotulos={false} etiqueta={etiqueta} />
        <span className="p11-marca" style={{ "--p11-x": base / escala }} aria-hidden="true">
          <span className="p11-marca-t">sin {nombre} {fmt(base)}</span>
        </span>
      </div>
    </div>
  );
}

/* ── P1 · ¿Cuánto valía sin IVA? (predice y revela) ───────────────────── */
function P1Cena({ listo }) {
  const q = Q("pr11-q1");
  const [op, setOp] = useState(null);
  const piz = useRef(null);
  useEffect(() => {
    if (!op) return undefined;
    const t = verAhora(piz.current, "start", suave() ? 1400 : 30);
    return () => clearTimeout(t);
  }, [op]);
  return (
    <>
      <Enunciado q={q} />
      <div className="pp-pred"><PrediccionVista q={q} onElegir={(o) => setOp((e) => e || o)} /></div>
      <div ref={piz} style={{ scrollMarginTop: 12, scrollMarginBottom: 96 }}>
        {op && (
          <div className="pc-pizarra pp-sim p9-piz">
            <span className="pc-rotulo">Así se armó: cintas de 60</span>
            <Ida base={600} p={19} escala={760} numeros etiqueta="Sin IVA 600, en 10 cintas de 60. El IVA es el 19 % de 600: 114. Con IVA 714." />
            <span className="pc-rotulo p9-rot2">Se quita mal: cintas de 71,4</span>
            <Mal base={600} p={19} escala={760} etiqueta="Con IVA 714, en 10 cintas de 71,4. Quitar el 19 % de 714 quita 135,66 y deja 578,34, por debajo de la marca de 600." />
          </div>
        )}
      </div>
      {op && (
        <AlaVistaTras ms={3800}>
          <p className="pc-porque">El IVA se calculó sobre el precio <strong>sin IVA</strong>: 19 % de 600 = 114. El 19 % de 714 es más grande, 135,66: se quita de más y quedan <strong>578,34</strong>, no 600.</p>
          <FinTras ms={1200} listo={listo} />
        </AlaVistaTras>
      )}
    </>
  );
}

/* ── P2 · Ida y vuelta (simulador) ───────────────────────────────────── */
const PASOS = [5, 10, 15, 20, 25, 30, 35, 40, 45, 50];
function Mando({ valor, onCambio }) {
  const i = PASOS.indexOf(valor);
  return (
    <div className="pp-ctrl p9-ctrl">
      <span className="pp-ctrl-n" aria-hidden="true"><M t={`${imp("p")}`} /></span>
      <button type="button" className="pc-paso-btn" aria-label="Bajar el porcentaje" disabled={i <= 0} onClick={() => onCambio(PASOS[i - 1])}>−</button>
      <input type="range" min={5} max={50} step={5} value={valor} className="pp-rango" style={{ accentColor: FAC }}
        aria-label="Porcentaje que se suma" aria-valuetext={`${valor} %`} onChange={(e) => onCambio(Number(e.target.value))} />
      <button type="button" className="pc-paso-btn" aria-label="Subir el porcentaje" disabled={i >= PASOS.length - 1} onClick={() => onCambio(PASOS[i + 1])}>+</button>
      <span className="p9-ctrl-v">{valor} %</span>
    </div>
  );
}
const P2_RES = {
  respuesta: "250", pideFactorizada: false,
  alAcertar: "Eso: 270 ÷ 1,08 = 250. Y de ida: 250 · 1,08 = 270.",
  errores: [
    { expresion: "248.4", codigo: "E-P9", mensaje: "Le quitaste el 8 % a 270. Ese 8 % se calculó sobre el precio sin impuesto: divide 270 entre 1,08." },
    { expresion: "248", codigo: "E-P9", mensaje: "Le quitaste el 8 % a 270. Ese 8 % se calculó sobre el precio sin impuesto: divide 270 entre 1,08." },
    { expresion: "262", codigo: "E-P9", mensaje: "Restaste 8 dólares; el impuesto es un 8 %. Divide 270 entre 1,08." },
    { expresion: "291.6", codigo: "E-P9", mensaje: "Multiplicaste por 1,08: eso le suma otro 8 %. Para quitarlo, divide 270 entre 1,08." },
    { expresion: "20", codigo: "E-P9", mensaje: "20 es el impuesto. Piden el precio sin impuesto: 270 − 20." },
    { expresion: "21.6", codigo: "E-P9", mensaje: "21,6 es el 8 % de 270, y el 8 % se calculó sobre el precio sin impuesto. Divide 270 entre 1,08." },
  ],
  mensajes: { error: "270 ya trae el 8 % sumado: es el precio sin impuesto · 1,08. Deshaz esa multiplicación: 270 ÷ 1,08." },
};
function P2Simulador({ listo }) {
  const [p, setP] = useState(20);
  const [vistos, setVistos] = useState([20]);
  const [bien, setBien] = useState(false);
  const preg = useRef(null);
  const cambia = (v) => { setP(v); setVistos((s) => (s.includes(v) ? s : [...s, v])); };
  const listos = vistos.length >= 3;
  useEffect(() => { if (listos) { const t = verAhora(preg.current, "start", suave() ? 1600 : 30); return () => clearTimeout(t); } return undefined; }, [listos]);
  const total = 100 + p, malo = total * (1 - p / 100), falta = 100 - malo;
  return (
    <>
      <p className="pc-contexto">Un precio <span className="t-lin">sin recargo</span> de 100 sube un <span className="t-fac">p&nbsp;%</span>. Mueve <strong>p</strong> y mira las dos formas de volver: <strong>dividir entre el multiplicador</strong> o <strong>quitar el p&nbsp;% del total</strong>.</p>
      <div className="pc-pizarra pp-sim p9-piz">
        <span className="pc-rotulo">Ida: cintas de 10</span>
        <Ida base={100} p={p} escala={155} nombre="recargo" etiqueta={`Sin recargo 100, más el ${p} %: con recargo ${total}.`} />
        <div className="pp-cuentas p11-vuelta"><p><span className="pp-lado">Vuelta bien</span><span className="pp-sin-corte"><M t={`${con(fmtTex(total))} \\div ${mul(fmtTex(1 + p / 100))} = ${sin("100")}`} /></span></p></div>
        <span className="pc-rotulo p9-rot2">Vuelta mal: cintas de {fmt(total / 10)}</span>
        <Mal base={100} p={p} escala={155} nombre="recargo" etiqueta={`Con recargo ${total}. Quitar el ${p} % de ${total} deja ${fmt(malo)}, ${fmt(falta)} por debajo de 100.`} />
        <div className="pp-mandos"><Mando valor={p} onCambio={cambia} /></div>
        <p className="pp-veredicto p11-veredicto" aria-live="polite">Quitar el {p}&nbsp;% de {total} deja <span className="p11-mal">{fmt(malo)}</span>: le faltan {fmt(falta)}.</p>
        {!listos && <p className="pp-nota">Porcentajes probados: {vistos.length} de 3.</p>}
      </div>
      <div ref={preg} style={{ scrollMarginTop: 12, scrollMarginBottom: 96 }}>
        {listos && (
          <>
            <div className="pp-aire"><Banda tipo="bien">Subir un p&nbsp;% es multiplicar por <strong className="pp-sin-corte">1&nbsp;+&nbsp;p/100</strong>. Para volver, se <strong>divide</strong> entre ese mismo número. Quitar el p&nbsp;% del total siempre se queda corto, y más cuanto más grande es p.</Banda></div>
            <EntradaMate q={Q("pr11-q2")} ejercicio={P2_RES} teclas={false} placeholder="Número" onBien={() => { setBien(true); listo(); }} />
          </>
        )}
      </div>
      {bien && (
        <AlaVistaTras ms={1300}>
          <div className="pc-pizarra pp-sim p9-piz">
            <span className="pc-rotulo">El tiquete: cintas de 25</span>
            <Ida base={250} p={8} escala={290} nombre="impuesto" etiqueta="Sin impuesto 250, en 10 cintas de 25. El 8 % de 250 es 20. Con impuesto 270." />
            <div className="pp-cuentas"><p><span className="pp-sin-corte"><M t={`${con("270")} \\div ${mul("1{,}08")} = ${sin("250")}`} /></span></p></div>
          </div>
        </AlaVistaTras>
      )}
    </>
  );
}

/* ── P3 · La factura de Teo (autoexplicación) ──────────────────────────── */
function P3Teo({ listo }) {
  const q = Q("pr11-q3");
  const [bien, setBien] = useState(false);
  const piz = useRef(null);
  useEffect(() => { if (bien) { const t = verAhora(piz.current, "start", suave() ? 1400 : 30); return () => clearTimeout(t); } return undefined; }, [bien]);
  return (
    <>
      <p className="pc-contexto">{pegar(`${q.rol} ${q.situacion}`)}</p>
      <div className="pc-fila-mascota pp-teo">
        <Teo tamano={60} titulo="Teo, el pasante" />
        <div className="pc-pizarra pp-razon-grande" aria-label="La cuenta de Teo: 952 por 0,81 igual a 771,12 sin IVA.">
          <span className="pc-rotulo">La cuenta de Teo</span>
          <p className="pp-centro p9-libreta p11-libreta"><M t="952 \cdot 0{,}81 = 771{,}12" /></p>
          <p className="pp-leyenda">«Sin IVA: 771,12».</p>
        </div>
      </div>
      <Autoexplicacion pregunta={q.pregunta} opciones={q.opciones} onBien={() => setBien(true)} />
      <div ref={piz} style={{ scrollMarginTop: 12, scrollMarginBottom: 96 }}>
        {bien && (
          <div className="pc-pizarra pp-sim p9-piz">
            <span className="pc-rotulo">Cintas de 80: el 10 % de 800</span>
            <Ida base={800} p={19} escala={1000} etiqueta="Sin IVA 800, en 10 cintas de 80. El IVA es el 19 % de 800: 152. Con IVA 952." />
            <div className="pp-cuentas"><p><span className="pp-sin-corte"><M t={`${con("952")} \\div ${mul("1{,}19")} = ${sin("800")}`} /></span></p></div>
          </div>
        )}
      </div>
      {bien && (
        <AlaVistaTras ms={2800}>
          <p className="pc-porque">952 es el 119 % del precio sin IVA: 800 · 1,19 = 952. Dividir entre 1,19 deshace esa multiplicación. Teo quitó el 19 % de 952, que es más que el IVA de verdad, 152.</p>
          <FinTras ms={1200} listo={listo} />
        </AlaVistaTras>
      )}
    </>
  );
}

/* ── P4 · Tú solo + ficha ─────────────────────────────────────────────── */
const P4_RES = {
  respuesta: "700", pideFactorizada: false,
  alAcertar: "Eso: 833 ÷ 1,19 = 700. Y de ida: 700 · 1,19 = 833.",
  errores: [
    { expresion: "674.73", codigo: "E-P9", mensaje: "Le quitaste el 19 % a 833. El IVA se calculó sobre el precio sin IVA: divide 833 entre 1,19." },
    { expresion: "674.7", codigo: "E-P9", mensaje: "Le quitaste el 19 % a 833. El IVA se calculó sobre el precio sin IVA: divide 833 entre 1,19." },
    { expresion: "675", codigo: "E-P9", mensaje: "Le quitaste el 19 % a 833. El IVA se calculó sobre el precio sin IVA: divide 833 entre 1,19." },
    { expresion: "814", codigo: "E-P9", mensaje: "Restaste 19 mil; el IVA es un 19 %. Divide 833 entre 1,19." },
    { expresion: "991.27", codigo: "E-P9", mensaje: "Multiplicaste por 1,19: eso suma otro IVA. Para quitarlo, divide entre 1,19." },
    { expresion: "700000", codigo: "E-P9", mensaje: "Bien dividido, pero va en miles de pesos: escribe 700." },
    { expresion: "133", codigo: "E-P9", mensaje: "133 es el IVA. Piden el salón sin IVA: 833 − 133." },
    { expresion: "4384.21", codigo: "E-P9", mensaje: "Dividiste entre 0,19. Se divide entre 1,19: el precio sin IVA más su 19 %." },
  ],
  mensajes: { error: "833 ya trae el IVA: es el precio sin IVA · 1,19. Divide 833 entre 1,19." },
};
function P4Solo({ listo }) {
  const [bien, setBien] = useState(false);
  return (
    <>
      <EntradaMate q={Q("pr11-q4")} ejercicio={P4_RES} teclas={false} placeholder="Número" onBien={() => { setBien(true); listo(); }} />
      {bien && (
        <AlaVista>
          <div className="pc-pizarra pp-sim p9-piz">
            <span className="pc-rotulo">Cintas de 70: el 10 % de 700</span>
            <Ida base={700} p={19} escala={880} etiqueta="Sin IVA 700, en 10 cintas de 70. El IVA es el 19 % de 700: 133. Con IVA 833." />
            <div className="pp-cuentas"><p><span className="pp-sin-corte"><M t={`${con("833")} \\div ${mul("1{,}19")} = ${sin("700")}`} /></span></p></div>
          </div>
          <Ficha titulo="Porcentaje al revés" boton="Ver la ficha: porcentaje al revés"
            definicion={<>Si un <span className="t-cuad">total</span> ya trae sumado un p&nbsp;% de la <span className="t-lin">base</span>, entonces <span className="pp-sin-corte"><span className="t-cuad">total</span> = <span className="t-lin">base</span> · <span className="t-cte">(1 + p/100)</span></span>. La base sale <strong>dividiendo</strong>: <span className="pp-sin-corte"><span className="t-lin">base</span> = <span className="t-cuad">total</span> ÷ <span className="t-cte">(1 + p/100)</span></span>.</>}
            ejemplos={[
              { tex: `${con("714")} \\div ${mul("1{,}19")} = ${sin("600")}`, nota: "La cena sin IVA de 19 %." },
              { tex: `${con("270")} \\div ${mul("1{,}08")} = ${sin("250")}`, nota: "El tiquete sin el impuesto de 8 %." },
              { tex: `${sin("600")} \\cdot ${mul("1{,}19")} = ${con("714")}`, nota: "La prueba: de ida, la base por el multiplicador da el total." },
            ]}
            contraejemplos={[
              { tex: "714 - 19\\,\\%\\ \\text{de}\\ 714", nota: "Mal: el 19 % era de 600, no de 714. Da 578,34." },
              { tex: "714 \\cdot 0{,}81", nota: "Mal: × 0,81 no deshace × 1,19. Da lo mismo que restar el 19 % del total." },
              { tex: "714 \\div 0{,}19", nota: "Mal: el total es el 119 % de la base, no el 19 %." },
            ]} />
        </AlaVista>
      )}
    </>
  );
}

export const PR11 = {
  id: "pc-pr-a11-porcentaje-inverso",
  etiqueta: "precalculo/porcentaje-inverso",
  titulo: "Porcentaje al revés",
  pantallas: [
    { C: P1Cena, titulo: "¿Cuánto valía sin IVA?" },
    { C: P2Simulador, titulo: "Ida y vuelta" },
    { C: P3Teo, titulo: "La factura de Teo" },
    { C: P4Solo, titulo: "Tú solo: el salón" },
  ],
};

export default function PR11PorcentajeInverso(props) {
  return <Aprender rotulo="Proporciones · P11" titulo={PR11.titulo} etiqueta={PR11.etiqueta} pantallas={PR11.pantallas} {...props} />;
}
