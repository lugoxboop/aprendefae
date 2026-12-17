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
 * T7 · P9 · Aumentos y descuentos   concepto: precalculo/aumento-descuento   id: pc-pr-a09-aumentos-descuentos
 * Plan: temas/precalculo/proporciones/plan.md (P9). Subtema: porcentajes (sesión 32).
 * Bases: porcentaje (P8).
 * Idea: subir p % es multiplicar por el multiplicador 1 + p/100; bajar p %, por 1 − p/100. Los cambios
 *   sucesivos se MULTIPLICAN, porque cada porcentaje se calcula sobre el valor que hay en ese momento.
 * Lo que confunde (plan, E-P6 y E-P7): subir 20 % y bajar 20 % «vuelve al precio»; 10 % + 10 % = 20 %.
 * Formato (plan): PREDICE Y REVELA «¿vuelve a 100?» → 96 (el video del pasaje mes a mes es de Jane, en pausa).
 *   P1 predice y revela (pr9-q1): la noche de hotel 100 → +20 % → 120 → −20 % → 96. Dos tramos de barra a la
 *      MISMA escala: las cintas del segundo valen 12, no 10; el 96 queda visiblemente más corto que el 100.
 *   P2 simulador: dos cambios sucesivos (−50 % a +50 %) sobre 100; los multiplicadores en ámbar se
 *      multiplican; «suma de los %» contra «cambio total». Transferencia abierta (pr9-q2): 300, +10 %, +10 % → 363.
 *   P3 autoexplicación con Teo (pr9-q3): 15 % de descuento a 240; Teo multiplica por 0,15 (saca lo que se
 *      quita, 36). ¿Qué número multiplica? 0,85.
 *   P4 tú solo (pr9-q4): 80, −25 % y luego −10 % → 54 (no 52) + ficha.
 * Colores (plan §6): el valor de partida de cada tramo en cian (.t-lin), el valor que queda en violeta con
 *   rayas (.t-cuad), el multiplicador en ámbar (.t-cte), lo que se suma o se quita en rosa (.t-fac, la
 *   operación que se aplica). Nunca solo color: cada tramo lleva su rótulo.
 * Mascota (plan §6): sin mascota en la barra; Teo solo en P3, donde es el que se equivoca.
 * Números distintos de h07–h09 de Gen (500 ± 20 %; 200 − 10 % − 10 %; × 1,1 de 40; IVA de 595).
 * Fidelidad: los anchos son proporcionales al valor con una escala común por pantalla; las cintas son de
 *   10 % de la base de CADA tramo (por eso cambian de tamaño entre tramos).
 * Respaldo: predice y revela contra la intuición aditiva (Tippett, 2010); diagramas de barras para
 *   porcentajes (Ng y Lee, 2009); simulación para relaciones entre variables (de Jong y van Joolingen, 1998);
 *   autoexplicación (Aleven y Koedinger, 2002).
 * Fuente: sílabo FIGO201I, sesión 32 (porcentajes); Haeussler y Paul, §1.6. Cifras inventadas.
 */

const LIN = "#4FC9E0", CUAD = "#B9A4FF", CTE = "#F2C14E", FAC = "#F592CF";
const c = (col, t) => `\\textcolor{${col}}{${t}}`;
const ant = (t) => c(LIN, t), des = (t) => c(CUAD, t), mul = (t) => c(CTE, t), cam = (t) => c(FAC, t);
const r2 = (v) => Math.round(v * 100) / 100;
const fmt = (v) => String(r2(v)).replace(".", ",");
const fmtTex = (v) => String(r2(v)).replace(".", "{,}");
const firmado = (p) => (p > 0 ? `+${fmt(p)}` : p < 0 ? `−${fmt(-p)}` : "0");
export const multiplicador = (p) => r2(1 + p / 100);

/*
 * Un tramo de cambio porcentual (exportado para P10 y P11). Arriba, la base (borde cian, 10 cintas de 10 %
 * de ESA base) y lo que se suma (rosa, a la derecha) o se quita (rosa con rayas cruzadas, encima del final
 * de la base). Abajo, lo que queda (violeta con rayas), que se estira o se encoge desde el largo de la base.
 * Todos los anchos son valor ÷ escala: dos tramos con la misma escala se comparan a ojo.
 * numeros: escribir el valor de cada cinta (solo si caben: cintas ≥ ~20 px a 320).
 */
export function TramoCambio({ base, p, escala, numeros = true, etiqueta, rotulos = true }) {
  const raiz = useRef(null);
  const [quieta, setQuieta] = useState(typeof IntersectionObserver !== "undefined");
  useEffect(() => {
    const el = raiz.current;
    if (!el || typeof IntersectionObserver === "undefined") return undefined;
    const io = new IntersectionObserver((es) => { if (es.some((e) => e.isIntersecting)) { setQuieta(false); io.disconnect(); } }, { threshold: 1, rootMargin: "0px 0px -72px 0px" });
    io.observe(el);
    return () => io.disconnect();
  }, []);
  const queda = base * (1 + p / 100), delta = Math.abs(base * p / 100);
  const w = (v) => `${(v / escala) * 100}%`;
  return (
    <div ref={raiz} className={`p9-tramo${quieta ? " p9-quieta" : ""}`} role="img" aria-label={etiqueta}>
      {rotulos && (
        <p className="p9-chips" aria-hidden="true">
          <span className="p9-chip p9-chip-a">antes {fmt(base)}</span>
          <span className="p9-chip p9-chip-c">{p >= 0 ? "+" : "−"}{fmt(Math.abs(p))} %: {p >= 0 ? "+" : "−"}{fmt(delta)}</span>
          <span className="p9-chip p9-chip-d">queda {fmt(queda)}</span>
        </p>
      )}
      <div className="p9-pista" aria-hidden="true">
        <div className="p9-base" style={{ width: w(base) }}>
          {Array.from({ length: 10 }, (_, k) => (
            <span key={k} className="p9-celda">{numeros && <span className="p9-v">{fmt(base / 10)}</span>}</span>
          ))}
        </div>
        <div className="p9-mas" style={{ left: w(base), width: p > 0 ? w(delta) : "0%" }} />
        <div className="p9-menos" style={{ left: w(p < 0 ? queda : base), width: p < 0 ? w(delta) : "0%" }} />
      </div>
      <div className="p9-pista p9-pista-res" aria-hidden="true">
        <div className="p9-res" style={{ width: w(queda), "--p9-desde": w(base) }} />
      </div>
    </div>
  );
}

/* ── P1 · ¿Vuelve a 100? (predice y revela) ─────────────────────────────── */
function P1Vuelve({ listo }) {
  const q = Q("pr9-q1");
  const [op, setOp] = useState(null);
  const [paso, setPaso] = useState(0);
  const piz = useRef(null);
  const segundo = useRef(null);
  useEffect(() => {
    if (!op) return undefined;
    const lento = suave();
    const t0 = verAhora(piz.current, "start", lento ? 1400 : 30);
    const t1 = setTimeout(() => setPaso(1), lento ? 3600 : 40);
    return () => { clearTimeout(t0); clearTimeout(t1); };
  }, [op]);
  useEffect(() => { if (paso >= 1) { const t = verAhora(segundo.current, "nearest", suave() ? 300 : 30); return () => clearTimeout(t); } return undefined; }, [paso]);
  return (
    <>
      <Enunciado q={q} />
      <div className="pp-pred"><PrediccionVista q={q} onElegir={(o) => setOp((e) => e || o)} /></div>
      {op && (
        <div ref={piz} className="pc-pizarra pp-sim p9-piz" style={{ scrollMarginTop: 12, scrollMarginBottom: 96 }}>
          <span className="pc-rotulo">Primero sube el 20 % de 250</span>
          <TramoCambio base={250} p={20} escala={312} etiqueta="Tramo 1: la base es 250, en 10 cintas de 25. Sube el 20 %, dos cintas: 50. Quedan 300." />
          <div className="pp-cuentas pp-entra"><p><span className="pp-lado">Sube</span><span className="pp-sin-corte"><M t={`${ant("250")} \\cdot ${mul("1{,}2")} = ${des("300")}`} /></span></p></div>
          {paso >= 1 && (
            <div ref={segundo} className="p9-segundo pp-entra" style={{ scrollMarginBottom: 96 }}>
              <span className="pc-rotulo">Luego baja 20 %, pero de 300</span>
              <TramoCambio base={300} p={-20} escala={312} etiqueta="Tramo 2: la base ahora es 300, en 10 cintas de 30. Baja el 20 %, dos cintas: 60. Quedan 240, menos que 250." />
              <div className="pp-cuentas pp-entra"><p><span className="pp-lado">Baja</span><span className="pp-sin-corte"><M t={`${ant("300")} \\cdot ${mul("0{,}8")} = ${des("240")}`} /></span></p></div>
            </div>
          )}
        </div>
      )}
      {paso >= 1 && (
        <AlaVistaTras ms={3000}>
          <p className="pc-porque">El 20 % que sube es de 250: <strong>50</strong>. El que baja es de 300: <strong>60</strong>. Se quita más de lo que se sumó: queda <strong>240</strong>. Cada porcentaje se calcula sobre el valor de ese momento.</p>
          <FinTras ms={1200} listo={listo} />
        </AlaVistaTras>
      )}
    </>
  );
}

/* ── P2 · Dos cambios seguidos (simulador) ─────────────────────────────── */
function Mando({ nombre, valor, onCambio, tex }) {
  const MIN = -50, MAX = 50, PASO = 10;
  return (
    <div className="pp-ctrl p9-ctrl">
      <span className="pp-ctrl-n" aria-hidden="true"><M t={tex} /></span>
      <button type="button" className="pc-paso-btn" aria-label={`Bajar ${nombre}`} disabled={valor <= MIN} onClick={() => onCambio(valor - PASO)}>−</button>
      <input type="range" min={MIN} max={MAX} step={PASO} value={valor} className="pp-rango" style={{ accentColor: FAC }}
        aria-label={nombre} aria-valuetext={`${firmado(valor)} %`} onChange={(e) => onCambio(Number(e.target.value))} />
      <button type="button" className="pc-paso-btn" aria-label={`Subir ${nombre}`} disabled={valor >= MAX} onClick={() => onCambio(valor + PASO)}>+</button>
      <span className="p9-ctrl-v">{firmado(valor)} %</span>
    </div>
  );
}
const P2_RES = {
  respuesta: "363", pideFactorizada: false,
  alAcertar: "Eso: 300 · 1,1 = 330 y 330 · 1,1 = 363. El segundo 10 % es de 330: 33, no 30.",
  errores: [
    { expresion: "360", codigo: "E-P7", mensaje: "360 suma 10 % + 10 % = 20 % de 300. Pero el segundo 10 % es de 330, no de 300." },
    { expresion: "330", codigo: "E-P7", mensaje: "330 es después de enero. Falta febrero: otro 10 %, ahora de 330." },
    { expresion: "63", codigo: "E-P7", mensaje: "63 es cuánto subió en total. Se pide cuánto cuesta ahora: 300 + 63." },
    { expresion: "60", codigo: "E-P7", mensaje: "60 suma 30 + 30. Se pide el precio, y el segundo 10 % es de 330: 33." },
    { expresion: "320", codigo: "E-P7", mensaje: "10 % no son 10 dólares: son 10 de cada 100. 10 % de 300 son 30." },
  ],
  mensajes: { error: "Aplica un multiplicador por mes: 300 · 1,1 y luego ese resultado · 1,1." },
};
function P2Simulador({ listo }) {
  const [p1, setP1] = useState(10);
  const [p2, setP2] = useState(10);
  const [vistas, setVistas] = useState(["10,10"]);
  const [bien, setBien] = useState(false);
  const preg = useRef(null);
  const cambia = (a, b) => { setP1(a); setP2(b); setVistas((v) => (v.includes(`${a},${b}`) ? v : [...v, `${a},${b}`])); };
  const listos = vistas.length >= 4;
  useEffect(() => { if (listos) { const t = verAhora(preg.current, "start", suave() ? 1600 : 30); return () => clearTimeout(t); } return undefined; }, [listos]);
  const m1 = multiplicador(p1), m2 = multiplicador(p2), v1 = 100 * m1, v2 = r2(v1 * m2);
  const total = r2(v2 - 100), suma = p1 + p2;
  const igual = Math.abs(total - suma) < 1e-9;
  /* Una escala común a los dos tramos (se ajusta al mayor valor que se dibuja): se comparan a ojo. */
  const escala = Math.max(100 * Math.max(m1, 1), v1 * Math.max(m2, 1)) * 1.06;
  return (
    <>
      <p className="pc-contexto">Un precio de <span className="t-lin">100</span> cambia dos veces. Mueve los dos cambios y compara la <strong>suma de los %</strong> con el <strong>cambio total</strong>.</p>
      <div className="pc-pizarra pp-sim p9-piz">
        <span className="pc-rotulo">Cambio 1 · 100 → {fmt(v1)}</span>
        <TramoCambio base={100} p={p1} escala={escala} numeros={100 / escala >= 0.65} rotulos={false} etiqueta={`Cambio 1: 100 ${firmado(p1)} % queda ${fmt(v1)}.`} />
        <span className="pc-rotulo p9-rot2">Cambio 2 · {fmt(v1)} → {fmt(v2)}</span>
        <TramoCambio base={v1} p={p2} escala={escala} numeros={v1 / escala >= 0.65} rotulos={false} etiqueta={`Cambio 2: ${fmt(v1)} ${firmado(p2)} % queda ${fmt(v2)}.`} />
        {!listos && <p className="pp-nota">Prueba 3 combinaciones distintas ({vistas.length - 1} de 3), entre ellas +20 y −20.</p>}
        <div className="pp-mandos">
          <Mando nombre="Cambio 1, en %" valor={p1} tex={cam("1")} onCambio={(v) => cambia(v, p2)} />
          <Mando nombre="Cambio 2, en %" valor={p2} tex={cam("2")} onCambio={(v) => cambia(p1, v)} />
        </div>
        <div className="pp-cuentas" aria-live="polite">
          <p><span className="pp-lado">Se multiplica</span><span className="pp-sin-corte"><M t={`${ant("100")} \\cdot ${mul(fmtTex(m1))} \\cdot ${mul(fmtTex(m2))} = ${des(fmtTex(v2))}`} /></span></p>
        </div>
        <p className="pp-veredicto p9-veredicto" data-ok={igual ? "1" : "0"} aria-live="polite">
          Suma de los %: <strong>{firmado(suma)} %</strong> · cambio total: <strong>{firmado(total)} %</strong>.{" "}
          {igual ? "Coinciden solo si uno de los cambios es 0." : `No coinciden: el cambio 2 se calcula sobre ${fmt(v1)}, no sobre 100.`}
        </p>
      </div>
      <div ref={preg} style={{ scrollMarginTop: 12, scrollMarginBottom: 96 }}>
        {listos && (
          <>
            <div className="pp-aire"><Banda tipo="bien">Subir p % es <strong className="pp-sin-corte">× (1 + p/100)</strong>; bajar, <strong className="pp-sin-corte">× (1 − p/100)</strong>. Dos cambios seguidos <strong>multiplican</strong> sus multiplicadores: los % no se suman.</Banda></div>
            <EntradaMate q={Q("pr9-q2")} ejercicio={P2_RES} teclas={false} placeholder="Un número" onBien={() => { setBien(true); listo(); }} />
          </>
        )}
      </div>
      {bien && (
        <AlaVistaTras ms={1300}>
          <div className="pc-pizarra pp-sim p9-piz">
            <span className="pc-rotulo">Enero · sobre 300</span>
            <TramoCambio base={300} p={10} escala={380} etiqueta="Enero: la base es 300, cintas de 30; sube 10 %: 30. Quedan 330." />
            <span className="pc-rotulo p9-rot2">Febrero · sobre 330</span>
            <TramoCambio base={330} p={10} escala={380} etiqueta="Febrero: la base es 330, cintas de 33; sube 10 %: 33. Quedan 363." />
          </div>
        </AlaVistaTras>
      )}
    </>
  );
}

/* ── P3 · ¿Qué número multiplica? (autoexplicación con Teo) ─────────────── */
function P3Teo({ listo }) {
  const q = Q("pr9-q3");
  const [bien, setBien] = useState(false);
  const piz = useRef(null);
  useEffect(() => { if (bien) { const t = verAhora(piz.current, "start", suave() ? 1400 : 30); return () => clearTimeout(t); } return undefined; }, [bien]);
  return (
    <>
      <p className="pc-contexto">{pegar(`${q.rol} ${q.situacion}`)}</p>
      <div className="pc-fila-mascota pp-teo">
        <Teo tamano={60} titulo="Teo, el pasante" />
        <div className="pc-pizarra pp-razon-grande" aria-label="La libreta de Teo: 240 por 0,15 igual a 36. Precio con descuento: 36 dólares.">
          <span className="pc-rotulo">La libreta de Teo</span>
          <p className="pp-centro p9-libreta"><M t="240 \cdot 0{,}15 = 36" /></p>
          <p className="pp-leyenda">«El vuelo queda en 36 dólares».</p>
        </div>
      </div>
      <Autoexplicacion pregunta={q.pregunta} opciones={q.opciones} onBien={() => setBien(true)} />
      <div ref={piz} style={{ scrollMarginTop: 12, scrollMarginBottom: 96 }}>
        {bien && (
          <div className="pc-pizarra pp-sim p9-piz">
            <span className="pc-rotulo">Quitar el 15 % deja el 85 %</span>
            <TramoCambio base={240} p={-15} escala={250} etiqueta="La base es 240, en 10 cintas de 24. Se quita el 15 %, cinta y media: 36. Quedan 204, el 85 %." />
            <div className="pp-cuentas pp-entra">
              <p><span className="pp-lado">Lo que queda</span><span className="pp-sin-corte"><M t={`${ant("240")} \\cdot ${mul("0{,}85")} = ${des("204")}`} /></span></p>
              <p><span className="pp-lado">La de Teo</span><span className="pp-sin-corte"><M t={`${ant("240")} \\cdot 0{,}15 = ${cam("36")}`} /></span></p>
            </div>
          </div>
        )}
      </div>
      {bien && (
        <AlaVistaTras ms={2600}>
          <p className="pc-porque">Teo calculó lo que se quita, <strong>36</strong>, no el precio. Si se quita el 15 %, queda el 85 %: <span className="pp-sin-corte"><M t={`1 - 0{,}15 = ${mul("0{,}85")}`} /></span>. Multiplicar por 0,85 da el precio de una vez: <strong>204</strong>.</p>
          <FinTras ms={1200} listo={listo} />
        </AlaVistaTras>
      )}
    </>
  );
}

/* ── P4 · Tú solo + ficha ─────────────────────────────────────────────── */
const P4_RES = {
  respuesta: "54", pideFactorizada: false,
  alAcertar: "Eso: 80 · 0,75 = 60 y 60 · 0,9 = 54. El 10 % es de 60: 6, no 8.",
  errores: [
    { expresion: "52", codigo: "E-P7", mensaje: "52 quita 25 % + 10 % = 35 % de 80. Pero el 10 % es del precio rebajado, 60: 6." },
    { expresion: "28", codigo: "E-P7", mensaje: "28 es el 35 % de 80: lo que se quitaría, y los % no se suman. Multiplica: 80 · 0,75 · 0,9." },
    { expresion: "26", codigo: "E-P7", mensaje: "26 es lo que se descuenta en total. Se pide lo que cuesta: 80 − 26." },
    { expresion: "60", codigo: "E-P7", mensaje: "60 es después del 25 %. Falta el otro 10 %, sobre 60." },
    { expresion: "72", codigo: "E-P7", mensaje: "72 solo quita el 10 % de 80. Primero va el 25 %: 80 · 0,75 = 60, y luego · 0,9." },
    { expresion: "6", codigo: "E-P7", mensaje: "6 es el segundo descuento. Se pide el precio final: 60 − 6." },
  ],
  mensajes: { error: "Un multiplicador por descuento: 80 · (1 − 0,25) y luego ese resultado · (1 − 0,10)." },
};
function P4Solo({ listo }) {
  const [bien, setBien] = useState(false);
  return (
    <>
      <EntradaMate q={Q("pr9-q4")} ejercicio={P4_RES} teclas={false} placeholder="Un número" onBien={() => { setBien(true); listo(); }} />
      {bien && (
        <AlaVista>
          <div className="pc-pizarra pp-sim p9-piz">
            <span className="pc-rotulo">Descuento 1 · sobre 80</span>
            <TramoCambio base={80} p={-25} escala={85} etiqueta="La base es 80, cintas de 8; se quita el 25 %: 20. Quedan 60." />
            <span className="pc-rotulo p9-rot2">Descuento 2 · sobre 60</span>
            <TramoCambio base={60} p={-10} escala={85} etiqueta="La base es 60, cintas de 6; se quita el 10 %: 6. Quedan 54." />
            <div className="pp-cuentas"><p><span className="pp-lado">Junto</span><span className="pp-sin-corte"><M t={`${ant("80")} \\cdot ${mul("0{,}75")} \\cdot ${mul("0{,}9")} = ${des("54")}`} /></span></p></div>
          </div>
          <Ficha titulo="Aumentos y descuentos" boton="Ver la ficha: aumentos y descuentos"
            definicion={<>Subir el <M t="p\,\%" /> es multiplicar por el <strong>multiplicador</strong> <span className="pp-sin-corte"><M t={mul("1 + p/100")} /></span>; bajarlo, por <span className="pp-sin-corte"><M t={mul("1 - p/100")} /></span>. En cambios <strong>sucesivos</strong>, cada % se calcula sobre el valor de ese momento: los multiplicadores se multiplican y los % no se suman.</>}
            ejemplos={[
              { tex: `${ant("100")} \\cdot ${mul("1{,}2")} = ${des("120")}`, nota: "Subir 20 %." },
              { tex: `${ant("240")} \\cdot ${mul("0{,}85")} = ${des("204")}`, nota: "Bajar 15 %: queda el 85 %." },
              { tex: `${ant("80")} \\cdot ${mul("0{,}75")} \\cdot ${mul("0{,}9")} = ${des("54")}`, nota: "−25 % y luego −10 %: en total −32,5 %." },
            ]}
            contraejemplos={[
              { tex: "+20\\,\\%\\ \\text{y}\\ -20\\,\\% = 0\\,\\%", nota: "Mal: 1,2 · 0,8 = 0,96. Baja 4 %." },
              { tex: "-25\\,\\%\\ \\text{y}\\ -10\\,\\% = -35\\,\\%", nota: "Mal: 0,75 · 0,9 = 0,675. Baja 32,5 %." },
              { tex: "240 \\cdot 0{,}15 = 36", nota: "Mal como precio: 36 es lo que se quita. El precio es 240 · 0,85." },
            ]} />
        </AlaVista>
      )}
    </>
  );
}

export const PR9 = {
  id: "pc-pr-a09-aumentos-descuentos",
  etiqueta: "precalculo/aumento-descuento",
  titulo: "Aumentos y descuentos",
  pantallas: [
    { C: P1Vuelve, titulo: "¿Vuelve a 250?" },
    { C: P2Simulador, titulo: "Dos cambios seguidos" },
    { C: P3Teo, titulo: "La libreta de Teo" },
    { C: P4Solo, titulo: "Tú solo: la camioneta" },
  ],
};

export default function PR9AumentosDescuentos(props) {
  return <Aprender rotulo="Proporciones · P9" titulo={PR9.titulo} etiqueta={PR9.etiqueta} pantallas={PR9.pantallas} {...props} />;
}
