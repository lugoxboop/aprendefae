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
 * T7 · P10 · Cambio porcentual y puntos porcentuales   concepto: precalculo/cambio-porcentual
 * id: pc-pr-a10-cambio-porcentual. Plan: temas/precalculo/proporciones/plan.md (P10). Subtema: porcentajes
 * (sesión 32). Bases: porcentaje (P8).
 * Idea: entre dos porcentajes hay DOS medidas del mismo salto. La resta (nuevo − anterior) se dice en
 *   PUNTOS PORCENTUALES; el CAMBIO PORCENTUAL compara esa resta con el valor ANTERIOR:
 *   (nuevo − anterior) ÷ anterior · 100 %. 8 % → 10 % es +2 puntos y +25 %.
 * Lo que confunde (plan, E-P8): decir «subió 2 %»; dividir entre el valor nuevo.
 * Formato (plan): PREDICE Y REVELA con el desempleo (cifras inventadas) + FICHA «punto porcentual» con
 *   contraejemplos.
 *   P1 predice y revela (pr10-q1): desempleo 8 % → 10 %. ¿En qué porcentaje subió? 25 % (2 % = E-P8;
 *      20 % = dividir entre el nuevo; 10 % = el nivel). El tramo de P9: 10 cintas del 10 % de 8 y los
 *      2 puntos que se suman ocupan dos cintas y media = 25 %.
 *   P2 simulador «los mismos 2 puntos»: anterior y nuevo de 1 % a 20 %; con 2 puntos de diferencia en
 *      tres niveles distintos, el cambio porcentual cambia (2 → 4: +100 %; 10 → 12: +20 %). Transferencia
 *      abierta (pr10-q2): inflación 2,5 % → 3,5 % → 40 % (fuera de los pasos del simulador y de su lista).
 *   P3 autoexplicación con Teo (pr10-q3): 12 % → 8 %, Teo escribe «bajó 4 %». ¿En qué porcentaje bajó?
 *      33,3 %, porque 4 ÷ 12 (no 4 ÷ 8 ni 8 ÷ 12). La opción de Teo NO está (lección P9).
 *   P4 tú solo (pr10-q4): pobreza 15 % → 12 % → bajó 20 % + ficha.
 * Colores (plan §6, los de P9): el valor anterior en cian (.t-lin), el nuevo en violeta (.t-cuad), la
 *   resta en puntos en rosa (.t-fac, lo que se suma o se quita) y el cambio porcentual en ámbar (.t-cte,
 *   la razón que compara, como el multiplicador de P9). Nunca solo color: todo lleva su rótulo.
 * Mascota: sin mascota en la barra; Teo solo en P3, donde es el que se equivoca.
 * Números distintos de h09 de Gen (10 → 12, 5 → 4, 40 → 50).
 * Fidelidad: anchos proporcionales con una escala común por pizarra (el cierre de P2 es un acercamiento rotulado); las cintas son el 10 % del
 *   valor ANTERIOR (por eso el cambio porcentual se lee en cintas).
 * Respaldo: predice y revela contra la intuición aditiva (Tippett, 2010); diagramas de barras para
 *   porcentajes (Ng y Lee, 2009); simulación para relaciones entre variables (de Jong y van Joolingen,
 *   1998); contraejemplos en la ficha (plan P10); autoexplicación (Aleven y Koedinger, 2002).
 * Fuente: sílabo FIGO201I, sesión 32 (porcentajes); Haeussler y Paul, §1.6. Cifras inventadas.
 */

const LIN = "#4FC9E0", CUAD = "#B9A4FF", CTE = "#F2C14E", FAC = "#F592CF";
const c = (col, t) => `\\textcolor{${col}}{${t}}`;
const ant = (t) => c(LIN, t), nue = (t) => c(CUAD, t), pts = (t) => c(FAC, t), rel = (t) => c(CTE, t);
const r1 = (v) => Math.round(v * 10) / 10;
const fmt = (v) => String(r1(v)).replace(".", ",").replace("-", "−");
const fmtTex = (v) => String(r1(v)).replace(".", "{,}");
const firmado = (v) => (v > 0 ? `+${fmt(v)}` : v < 0 ? fmt(v) : "0");
/* Cambio porcentual de a a b, en %. */
export const cambioPct = (a, b) => ((b - a) / a) * 100;

/*
 * Salto: los dos valores (anterior y nuevo, en %) y sus dos medidas. Arriba, chips con la lectura; en
 * medio, el tramo de P9 (10 cintas del 10 % del anterior, la resta en rosa, el nuevo en violeta); abajo,
 * las dos cuentas. Exportado para P11.
 */
export function Salto({ a, b, escala, cuentas = true, etiqueta }) {
  const d = b - a, p = cambioPct(a, b);
  return (
    <div className="p10-salto">
      <p className="p9-chips" aria-hidden="true">
        <span className="p9-chip p9-chip-a">antes {fmt(a)} %</span>
        <span className="p9-chip p9-chip-c">{firmado(d)} {Math.abs(d) === 1 ? "punto" : "puntos"}</span>
        <span className="p9-chip p9-chip-d">ahora {fmt(b)} %</span>
      </p>
      <TramoCambio base={a} p={p} escala={escala} numeros={false} rotulos={false} etiqueta={etiqueta} />
      {cuentas && (
        <div className="pp-cuentas pp-entra">
          <p><span className="pp-lado">En puntos</span><span className="pp-sin-corte"><M t={`${nue(fmtTex(b))} - ${ant(fmtTex(a))} = ${pts(fmtTex(d))}`} /></span></p>
          <p><span className="pp-lado">En por ciento</span><span className="pp-sin-corte"><M t={`${pts(fmtTex(d))} \\div ${ant(fmtTex(a))} = ${rel(`${fmtTex(p)}\\,\\%`)}`} /></span></p>
        </div>
      )}
    </div>
  );
}

/* ── P1 · ¿En qué porcentaje subió? (predice y revela) ───────────────────── */
function P1Desempleo({ listo }) {
  const q = Q("pr10-q1");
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
            <span className="pc-rotulo">Cada cinta es el 10 % de 8</span>
            <Salto a={8} b={10} escala={10.6} etiqueta="Antes 8 %, en 10 cintas de 0,8. Se suman 2 puntos: dos cintas y media, el 25 % de 8. Ahora 10 %." />
          </div>
        )}
      </div>
      {op && (
        <AlaVistaTras ms={3600}>
          <p className="pc-porque">La resta da <strong>2 puntos porcentuales</strong>. El cambio porcentual compara esos 2 con el valor de antes: 2 de 8 es la cuarta parte, <strong>25 %</strong>. Subir un 2 % de 8 apenas llevaría a 8,16 %.</p>
          <FinTras ms={1200} listo={listo} />
        </AlaVistaTras>
      )}
    </>
  );
}

/* ── P2 · Los mismos 2 puntos (simulador) ────────────────────────────── */
function Mando({ nombre, valor, onCambio, color }) {
  const MIN = 1, MAX = 20;
  return (
    <div className="pp-ctrl p10-ctrl">
      <span className="p10-ctrl-n" style={{ color }} aria-hidden="true">{nombre}</span>
      <button type="button" className="pc-paso-btn" aria-label={`Bajar ${nombre}`} disabled={valor <= MIN} onClick={() => onCambio(valor - 1)}>−</button>
      <input type="range" min={MIN} max={MAX} step={1} value={valor} className="pp-rango" style={{ accentColor: color }}
        aria-label={`${nombre}, en %`} aria-valuetext={`${valor} %`} onChange={(e) => onCambio(Number(e.target.value))} />
      <button type="button" className="pc-paso-btn" aria-label={`Subir ${nombre}`} disabled={valor >= MAX} onClick={() => onCambio(valor + 1)}>+</button>
    </div>
  );
}
const P2_RES = {
  respuesta: "40", pideFactorizada: false,
  alAcertar: "Eso: subió 1 punto, y 1 ÷ 2,5 = 0,4 = 40 %.",
  errores: [
    { expresion: "1", codigo: "E-P8", mensaje: "1 es la resta: 1 punto porcentual. En por ciento: 1 ÷ 2,5." },
    { expresion: "28.6", codigo: "E-P8", mensaje: "Dividiste entre 3,5, el valor nuevo. Se divide entre el de antes: 1 ÷ 2,5." },
    { expresion: "28.57", codigo: "E-P8", mensaje: "Dividiste entre 3,5, el valor nuevo. Se divide entre el de antes: 1 ÷ 2,5." },
    { expresion: "28", codigo: "E-P8", mensaje: "Dividiste entre 3,5, el valor nuevo. Se divide entre el de antes: 1 ÷ 2,5." },
    { expresion: "29", codigo: "E-P8", mensaje: "Dividiste entre 3,5, el valor nuevo. Se divide entre el de antes: 1 ÷ 2,5." },
    { expresion: "3.5", codigo: "E-P8", mensaje: "3,5 % es la inflación de ahora, no el cambio. Resta y divide entre 2,5." },
    { expresion: "140", codigo: "E-P8", mensaje: "3,5 es el 140 % de 2,5: falta quitar el 100 % de partida. El cambio es 40 %." },
    { expresion: "0.4", codigo: "E-P8", mensaje: "0,4 es la razón; en por ciento es 0,4 · 100." },
  ],
  mensajes: { error: "Resta para los puntos (3,5 − 2,5) y divide esa resta entre el valor de antes, 2,5." },
};
function P2Simulador({ listo }) {
  const [a, setA] = useState(2);
  const [b, setB] = useState(4);
  const [vistas, setVistas] = useState([2]);
  const [bien, setBien] = useState(false);
  const preg = useRef(null);
  const cambia = (x, y) => { setA(x); setB(y); if (y - x === 2) setVistas((v) => (v.includes(x) ? v : [...v, x])); };
  const listos = vistas.length >= 3;
  useEffect(() => { if (listos) { const t = verAhora(preg.current, "start", suave() ? 1600 : 30); return () => clearTimeout(t); } return undefined; }, [listos]);
  const d = b - a, p = cambioPct(a, b);
  return (
    <>
      <p className="pc-contexto">Un porcentaje pasa de <span className="t-lin">antes</span> a <span className="t-cuad">ahora</span>. Deja <strong>2 puntos</strong> de diferencia y prueba tres niveles distintos: mira qué pasa con el <strong>cambio porcentual</strong>.</p>
      <div className="pc-pizarra pp-sim p9-piz">
        <span className="pc-rotulo">Las cintas son el 10 % de antes</span>
        <Salto a={a} b={b} escala={21.2} cuentas={false} etiqueta={`Antes ${a} %, ahora ${b} %: ${firmado(d)} puntos, ${firmado(p)} %.`} />
        <div className="pp-mandos">
          <Mando nombre="antes" valor={a} color={LIN} onCambio={(v) => cambia(v, b)} />
          <Mando nombre="ahora" valor={b} color={CUAD} onCambio={(v) => cambia(a, v)} />
        </div>
        <p className="pp-veredicto p10-veredicto" aria-live="polite">
          <span className="p10-pts">{firmado(d)} {Math.abs(d) === 1 ? "punto" : "puntos"}</span> · <span className="p10-rel">{firmado(p)} %</span>
        </p>
        <ul className="p10-lista" aria-label="Parejas con 2 puntos de diferencia">
          {vistas.map((x) => (
            <li key={x}><span className="t-lin">{x} %</span> → <span className="t-cuad">{x + 2} %</span>: <span className="p10-pts">+2 puntos</span>, <span className="p10-rel">+{fmt(cambioPct(x, x + 2))} %</span></li>
          ))}
        </ul>
        {!listos && <p className="pp-nota">Parejas con 2 puntos de diferencia: {vistas.length} de 3.</p>}
      </div>
      <div ref={preg} style={{ scrollMarginTop: 12, scrollMarginBottom: 96 }}>
        {listos && (
          <>
            <div className="pp-aire"><Banda tipo="bien">La resta se dice en <strong>puntos porcentuales</strong>. El <strong>cambio porcentual</strong> divide esa resta entre el valor de <strong>antes</strong>: los mismos 2 puntos pesan más sobre 2 % que sobre 18 %.</Banda></div>
            <EntradaMate q={Q("pr10-q2")} ejercicio={P2_RES} teclas={false} placeholder="Número sin %" onBien={() => { setBien(true); listo(); }} />
          </>
        )}
      </div>
      {bien && (
        <AlaVistaTras ms={1300}>
          <div className="pc-pizarra pp-sim p9-piz">
            <span className="pc-rotulo">Acercamiento · cintas de 0,25</span>
            <Salto a={2.5} b={3.5} escala={3.7} etiqueta="Acercamiento con otra escala. Antes 2,5 %, en 10 cintas de 0,25. Se suma 1 punto: cuatro cintas, el 40 %. Ahora 3,5 %." />
          </div>
        </AlaVistaTras>
      )}
    </>
  );
}

/* ── P3 · El informe de Teo (autoexplicación) ───────────────────────────── */
function P3Teo({ listo }) {
  const q = Q("pr10-q3");
  const [bien, setBien] = useState(false);
  const piz = useRef(null);
  useEffect(() => { if (bien) { const t = verAhora(piz.current, "start", suave() ? 1400 : 30); return () => clearTimeout(t); } return undefined; }, [bien]);
  return (
    <>
      <p className="pc-contexto">{pegar(`${q.rol} ${q.situacion}`)}</p>
      <div className="pc-fila-mascota pp-teo">
        <Teo tamano={60} titulo="Teo, el pasante" />
        <div className="pc-pizarra pp-razon-grande" aria-label="El informe de Teo: desempleo, de 12 % a 8 %. Bajó 4 %.">
          <span className="pc-rotulo">El informe de Teo</span>
          <p className="pp-centro p9-libreta"><M t="12\,\% \to 8\,\%" /></p>
          <p className="pp-leyenda">«El desempleo bajó 4 %».</p>
        </div>
      </div>
      <Autoexplicacion pregunta={q.pregunta} opciones={q.opciones} onBien={() => setBien(true)} />
      <div ref={piz} style={{ scrollMarginTop: 12, scrollMarginBottom: 96 }}>
        {bien && (
          <div className="pc-pizarra pp-sim p9-piz">
            <span className="pc-rotulo">Cada cinta es el 10 % de 12</span>
            <Salto a={12} b={8} escala={12.6} etiqueta="Antes 12 %, en 10 cintas de 1,2. Se quitan 4 puntos: tres cintas y un tercio, el 33,3 % de 12. Ahora 8 %." />
          </div>
        )}
      </div>
      {bien && (
        <AlaVistaTras ms={2800}>
          <p className="pc-porque">Teo mezcló las dos medidas. 4 es la resta: <strong>4 puntos porcentuales</strong>. En por ciento, 4 de 12 es un tercio: <strong>33,3 %</strong>. «Bajó 4 %» diría que quedó en 11,52 %.</p>
          <FinTras ms={1200} listo={listo} />
        </AlaVistaTras>
      )}
    </>
  );
}

/* ── P4 · Tú solo + ficha ─────────────────────────────────────────────── */
const P4_RES = {
  respuestas: ["20", "-20"], respuesta: "20", pideFactorizada: false,
  alAcertar: "Eso: bajó 3 puntos, y 3 ÷ 15 = 0,2 = 20 %.",
  errores: [
    { expresion: "3", codigo: "E-P8", mensaje: "3 son los puntos porcentuales (15 − 12). En por ciento: 3 ÷ 15." },
    { expresion: "-3", codigo: "E-P8", mensaje: "3 son los puntos porcentuales (15 − 12). En por ciento: 3 ÷ 15." },
    { expresion: "25", codigo: "E-P8", mensaje: "Dividiste entre 12, el valor nuevo. Se divide entre el de antes: 3 ÷ 15." },
    { expresion: "-25", codigo: "E-P8", mensaje: "Dividiste entre 12, el valor nuevo. Se divide entre el de antes: 3 ÷ 15." },
    { expresion: "80", codigo: "E-P8", mensaje: "12 es el 80 % de 15: eso es lo que queda. Bajó el resto: 100 % − 80 %." },
    { expresion: "12", codigo: "E-P8", mensaje: "12 % es la pobreza de ahora, no el cambio. Resta y divide entre 15." },
    { expresion: "0.2", codigo: "E-P8", mensaje: "0,2 es la razón; en por ciento es 0,2 · 100." },
  ],
  mensajes: { error: "Resta para los puntos (15 − 12) y divide esa resta entre el valor de antes, 15." },
};
function P4Solo({ listo }) {
  const [bien, setBien] = useState(false);
  return (
    <>
      <EntradaMate q={Q("pr10-q4")} ejercicio={P4_RES} teclas={false} placeholder="Número sin %" onBien={() => { setBien(true); listo(); }} />
      {bien && (
        <AlaVista>
          <div className="pc-pizarra pp-sim p9-piz">
            <span className="pc-rotulo">Cada cinta es el 10 % de 15</span>
            <Salto a={15} b={12} escala={15.8} etiqueta="Antes 15 %, en 10 cintas de 1,5. Se quitan 3 puntos: dos cintas, el 20 % de 15. Ahora 12 %." />
          </div>
          <Ficha titulo="Puntos porcentuales y cambio porcentual" boton="Ver la ficha: puntos porcentuales"
            definicion={<>Entre dos porcentajes, la resta <span className="t-cuad">nuevo</span> − <span className="t-lin">anterior</span> se mide en <strong>puntos porcentuales</strong>. El <strong>cambio porcentual</strong> divide esa resta entre el valor <span className="t-lin">anterior</span> y la pasa a por ciento: <span className="pp-sin-corte">(<span className="t-cuad">nuevo</span> − <span className="t-lin">anterior</span>) ÷ <span className="t-lin">anterior</span> · 100 %</span>.</>}
            ejemplos={[
              { tex: `${ant("8\\,\\%")} \\to ${nue("10\\,\\%")}`, nota: "Subió 2 puntos porcentuales: 10 − 8 = 2." },
              { tex: `${pts("2")} \\div ${ant("8")} = ${rel("25\\,\\%")}`, nota: "El mismo salto, en por ciento: sobre el de antes." },
              { tex: `${pts("-10")} \\div ${ant("40")} = ${rel("-25\\,\\%")}`, nota: "De 40 a 30 personas: el cambio porcentual sirve para cualquier cantidad." },
            ]}
            contraejemplos={[
              { tex: "8\\,\\% \\to 10\\,\\%", nota: "Mal decir «subió 2 %»: subió 2 puntos. Subir 2 % de 8 da 8,16 %." },
              { tex: "2 \\div 10 = 20\\,\\%", nota: "Mal: se divide entre el de antes, 8, no entre 10." },
              { tex: "12\\,\\% \\to 8\\,\\%", nota: "Mal decir «bajó 4 %»: bajó 4 puntos; en por ciento bajó 33,3 %." },
            ]} />
        </AlaVista>
      )}
    </>
  );
}

export const PR10 = {
  id: "pc-pr-a10-cambio-porcentual",
  etiqueta: "precalculo/cambio-porcentual",
  titulo: "Cambio porcentual y puntos porcentuales",
  pantallas: [
    { C: P1Desempleo, titulo: "¿En qué porcentaje subió?" },
    { C: P2Simulador, titulo: "Los mismos 2 puntos" },
    { C: P3Teo, titulo: "El informe de Teo" },
    { C: P4Solo, titulo: "Tú solo: la pobreza" },
  ],
};

export default function PR10CambioPorcentual(props) {
  return <Aprender rotulo="Proporciones · P10" titulo={PR10.titulo} etiqueta={PR10.etiqueta} pantallas={PR10.pantallas} {...props} />;
}
