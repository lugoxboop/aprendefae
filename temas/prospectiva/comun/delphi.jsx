/*
 * PROSPECTIVA · T8 DELPHI · lo común de los Hacer de Gen.
 *
 * Va en su propio archivo (no en hacer.jsx), como actores.jsx de T7: importa lo genérico de
 * hacer.jsx tal como está en main y agrega solo lo del Delphi.
 *   EXPERTOS / ROTULOS_ACERO   el panel: cuatro expertos (mascotas con su oficio) en cubículos.
 *   <Panel>                    la escena del Delphi: el investigador arriba, los expertos abajo,
 *                              cada uno en su cubículo (sin flechas ni líneas entre expertos). Los
 *                              cuestionarios VIAJAN del investigador a cada experto y vuelven; la
 *                              síntesis (violeta) baja en la 2.ª ronda. Otras escenas: «sala» (una
 *                              reunión cara a cara, con el que habla primero) y «encuesta» (una
 *                              sola vez, sin rondas).
 *   RONDAS                     los ocho pasos de Godet, con las fechas del estudio de Acero (2014).
 *   <Barras>                   consenso por hecho portador, con el umbral de aceptación. Cada barra
 *                              lleva su cifra y su palabra («aumenta» ▲ / «disminuye» ▼): nunca solo
 *                              color (plan T8 §6).
 *   <Medidor>                  qué mide el porcentaje: acuerdo entre expertos, no probabilidad.
 * Colores (plan T8 §6): cian = hecho portador y «aumenta»; rosa = «disminuye»; ámbar = expertos e
 * investigador; violeta = la síntesis que vuelve en la 2.ª ronda. Coral solo error.
 * Fidelidad (plan T8 §1): rondas = cuestionarios que van y vuelven entre expertos aislados; el
 * consenso es el porcentaje que reporta el estudio, no «la verdad»; los hallazgos de Acero son
 * percepciones de expertos en 2014.
 * Imágenes: mascotas-marioneta y objetos del catálogo ilustrado de Gemini ya revisados. La escena
 * propia del plan §6 (expertos recibiendo un sobre) aún no existe: el panel la arma con piezas
 * revisadas (anotado en la orden). Barras, umbral y cifras van con código (datos exactos de Acero).
 */
import Mascota from "../../../src/components/Mascota.jsx";
import { Img, TONO } from "./hacer.jsx";

export const AUM = "#4FC9E0"; // aumenta / hecho portador (cian)
export const DIS = "#F592CF"; // disminuye (rosa)
export const EXP = "#F2C14E"; // expertos e investigador (ámbar)
export const SIN = "#B9A4FF"; // síntesis (violeta)

/* Los cuatro expertos del panel de Altomira (su rótulo dice su oficio, no lo que opinan). */
export const EXPERTOS = [
  { especie: "zorro", puestos: ["bufanda"], corto: "Clima", titulo: "Experta en clima" },
  { especie: "hamster", puestos: ["vaquero"], corto: "Suelos", titulo: "Experto en suelos" },
  { especie: "huron", puestos: ["gorra"], corto: "Mercados", titulo: "Experta en mercados" },
  { especie: "panda", puestos: ["gafas"], corto: "Roya", titulo: "Experto en roya" },
];
/* Los grupos del panel real de Acero (2015), resumidos en cuatro cubículos. */
export const ROTULOS_ACERO = ["Inteligencia", "Directivos", "Oficiales", "Academia"];

/*
 * Los ocho pasos (Godet, ficha 9; Acero 2015, plan T8 DE2 y §9). `mesa` = lo que tiene el
 * investigador en ese paso; `viaje` = cómo se mueve el cuestionario en el panel.
 */
export const RONDAS = [
  { id: "tema", n: 1, nombre: "Definir el tema y recopilar fuentes", corto: "Tema y fuentes", mesa: "archivador-cajones", viaje: null },
  { id: "expertos", n: 2, nombre: "Elegir a los expertos", corto: "Expertos", mesa: "rolodex", viaje: "elige" },
  { id: "cuestionario", n: 3, nombre: "Cuestionario abierto, validado con una muestra de control", corto: "Cuestio\u00ADnario validado", mesa: "portapapeles", viaje: null },
  { id: "c1", n: 4, nombre: "Primera circulación", corto: "1.ª circulación", fecha: "junio de 2014", mesa: "sobre-carta", viaje: "idavuelta" },
  { id: "sintesis", n: 5, nombre: "Síntesis: moda y análisis cualitativo", corto: "Síntesis", mesa: "calculadora", viaje: null, violeta: true },
  { id: "cuestionario2", n: 6, nombre: "Segundo cuestionario: importancia, tiempo, restricciones y colaboración", corto: "2.º cuestio\u00ADnario", mesa: "fajo-formularios", viaje: null },
  { id: "c2", n: 7, nombre: "Segunda circulación, con la síntesis", corto: "2.ª circulación", fecha: "septiembre de 2014", mesa: "sobre-carta", viaje: "sintesis" },
  { id: "analisis", n: 8, nombre: "Análisis: media, moda y percentil; se acepta con 75 % a 100 %", corto: "Análisis y aceptación", mesa: "sumadora", viaje: null },
];
export const ronda = (id) => RONDAS.find((r) => r.id === id);

/* Cifra con coma decimal, como en el estudio (87,3 %). */
export const pct = (v) => `${String(v).replace(".", ",")} %`;

/*
 * PANEL — la escena del Delphi.
 * viaje: null | "elige" | "ida" | "idavuelta" | "sintesis" | "sala" | "encuesta" | "espera"
 * mesa: id del ilustrado del investigador · rotulo: lo que dice la mesa · fecha · rotulos: oficios.
 * clave: cambia para repetir la animación del viaje.
 */
export function Panel({ viaje = null, mesa = "escritorio-madera", rotulo = "Investigador", fecha = null, rotulos = null, clave = 0, pie = null, investigador = null }) {
  const sala = viaje === "sala";
  const encuesta = viaje === "encuesta";
  const espera = viaje === "espera";
  const viaja = viaje === "ida" || viaje === "idavuelta" || viaje === "sintesis";
  return (
    <div className="ph-escena de-panel" data-viaje={viaje ?? "quieto"} role="img"
      aria-label={sala ? "Reunión cara a cara: todos en la misma mesa" : encuesta ? "Encuesta de una sola vez a muchas personas" : "Panel Delphi: el investigador y los expertos, cada uno en su cubículo"}>
      <div className="de-mesa">
        {investigador}
        <Img id={sala ? "mesa-redonda" : encuesta ? "buzon" : mesa} alto={46} />
        <span className="de-mesa-rot"><b>{sala ? "Una sola mesa" : encuesta ? "Una sola vez" : rotulo}</b>{fecha && <small>{fecha}</small>}</span>
      </div>
      {encuesta ? (
        <div className="de-gente" key={"e" + clave} aria-hidden="true">
          {Array.from({ length: 10 }, (_, i) => <span key={i} className="de-voto" style={{ "--i": i }}><Img id="ficha-voto" alto={24} /></span>)}
          <p className="de-pie-int">500 clientes · ronda 1 de 1 · sin expertos</p>
        </div>
      ) : (
        <div className="de-cubiculos" data-sala={sala ? "1" : undefined}>
          {EXPERTOS.map((e, i) => (
            <div key={e.especie} className="de-cubiculo" data-on={viaje === "elige" ? "1" : undefined} style={{ "--i": i }}>
              {sala && i === 0 && <span className="de-bocadillo de-bocadillo--jefe">Yo opino…</span>}
              {sala && i > 0 && <span className="de-bocadillo">Lo mismo</span>}
              {espera && <span className="de-duda" aria-hidden="true">?</span>}
              <Mascota especie={e.especie} puestos={e.puestos} tamano={sala && i === 0 ? 64 : 50} animo={sala && i === 0 ? "celebra" : "quieta"} titulo={rotulos ? rotulos[i] : e.titulo} />
              <small>{rotulos ? rotulos[i] : e.corto}</small>
            </div>
          ))}
        </div>
      )}
      {viaja && (
        <div className="de-vuelos" key={viaje + clave} aria-hidden="true">
          {EXPERTOS.map((e, i) => (
            <span key={e.especie} className="de-sobre" data-modo={viaje} style={{ "--x": `${12.5 + i * 25}%`, "--i": i }}>
              {viaje === "sintesis" ? <span className="de-hoja-sin"><Img id="hoja-perforada" alto={24} /></span> : <Img id="sobre-carta" alto={22} />}
            </span>
          ))}
        </div>
      )}
      {pie && <p className="de-pie">{pie}</p>}
    </div>
  );
}

/* Rótulo de dirección: forma + palabra + color. */
export function Dir({ dir }) {
  if (!dir) return null;
  const sube = dir === "aumenta";
  return <span className="de-dir" data-dir={dir} style={{ color: sube ? AUM : DIS, borderColor: sube ? AUM : DIS }}>{sube ? "▲ aumenta" : "▼ disminuye"}</span>;
}

/*
 * BARRAS — consenso por hecho. hechos: [{ id, nombre, v, dir?, periodo? }] · umbral (%).
 * elegidos: ids marcados «dentro» · onTocar(id) · revela: pinta ✓ dentro / ✗ fuera según el umbral.
 * marcas: { [id]: "mal" } para señalar las mal marcadas tras comprobar.
 */
export function Barras({ hechos, umbral, elegidos = [], onTocar = null, revela = false, marcas = {}, deshabilitado = false }) {
  return (
    <div className="de-barras" role="group" aria-label={`Hechos y su consenso; umbral ${umbral} %`}>
      <div className="de-fila de-escala-fila" aria-hidden="true"><div className="de-escala"><span>0 %</span><span style={{ left: "50%" }}>50 %</span><span style={{ left: "100%" }}>100 %</span></div><span /></div>
      {hechos.map((h) => {
        const dentro = elegidos.includes(h.id);
        const pasa = h.v >= umbral;
        return (
          <button key={h.id} type="button" className="de-barra" data-hecho={h.id} data-elegido={dentro ? "1" : undefined} data-marca={marcas[h.id]}
            data-revela={revela ? (pasa ? "dentro" : "fuera") : undefined} disabled={deshabilitado || !onTocar} onClick={() => onTocar?.(h.id)}
            aria-pressed={dentro} aria-label={`${h.nombre}: ${pct(h.v)} de consenso${h.dir ? ", " + h.dir : ""}`}>
            <span className="de-barra-cab">
              <span className="de-check" aria-hidden="true">{revela ? (pasa ? "✓" : "✗") : dentro ? "✓" : ""}</span>
              <span className="de-barra-nom">{h.nombre}</span>
              {h.dir ? <Dir dir={h.dir} /> : h.periodo ? <span className="de-dir de-dir--per">{h.periodo}</span> : null}
            </span>
            <span className="de-fila">
              <span className="de-pista">
                <span className="de-relleno" style={{ width: `${h.v}%`, background: h.dir === "disminuye" ? DIS : AUM }} />
                <span className="de-linea" style={{ left: `${umbral}%` }} />
              </span>
              <b className="de-cifra">{pct(h.v)}</b>
            </span>
            {revela && <span className="de-veredicto">{pasa ? "dentro" : "fuera"}</span>}
          </button>
        );
      })}
    </div>
  );
}

/* MEDIDOR — qué mide el porcentaje (E-DE4): acuerdo entre los expertos, no probabilidad. */
export function Medidor({ v, hecho, dir = "aumenta" }) {
  return (
    <div className="de-medidor of-cae" role="img" aria-label={`${pct(v)} de los expertos coincidió en que ${hecho} ${dir}. No es una probabilidad.`}>
      <div className="de-medidor-barra"><span style={{ width: `${v}%`, background: dir === "disminuye" ? DIS : AUM }} /><b>{pct(v)}</b></div>
      <p className="de-si">✓ de los expertos coincidió en que <b>{hecho}</b> <Dir dir={dir} /></p>
      <p className="de-no">✗ <s>probabilidad de que ocurra</s></p>
    </div>
  );
}

export const CSS_DE = `
.de-panel { position: relative; display: grid; gap: 10px; padding: 10px 8px 10px; min-height: 196px; }
.de-mesa { position: relative; z-index: 2; display: flex; align-items: center; justify-content: center; gap: 8px; }
.de-mesa-rot { display: grid; gap: 1px; }
.de-mesa-rot b { font: 700 13px/1.15 Geist, Inter, sans-serif; color: ${EXP}; }
.de-mesa-rot small { font: 600 11.5px/1.1 "Geist Mono", monospace; color: #B6BBC5; }
.de-cubiculos { display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 0; align-items: end; }
.de-cubiculo { position: relative; display: grid; justify-items: center; gap: 2px; padding: 16px 2px 4px; border-left: 3px solid #4a5262; border-right: 3px solid #4a5262; background: linear-gradient(#1e2533, #161b26); }
.de-cubiculo + .de-cubiculo { border-left-width: 0; }
.de-cubiculo small { font: 700 clamp(9.5px, 2.9vw, 11px)/1.1 Geist, Inter, sans-serif; color: ${EXP}; text-align: center; overflow-wrap: anywhere; }
.de-cubiculo[data-on] { animation: de-luz 600ms ease-out both; animation-delay: calc(var(--i) * 160ms); }
@keyframes de-luz { from { background: linear-gradient(#1e2533, #161b26); } 50% { background: linear-gradient(#4a3d17, #2a2414); } to { background: linear-gradient(#3a3018, #1e1b14); } }
.de-cubiculos[data-sala] { border-radius: 40px 40px 12px 12px; background: radial-gradient(90% 80% at 50% 0%, #3a2f22 0%, #1c1916 80%); }
.de-cubiculos[data-sala] .de-cubiculo { border: 0; background: none; }
.de-bocadillo { position: absolute; top: -6px; padding: 2px 5px; border-radius: 8px; background: #F6EFD9; color: #1c1a16; font: 700 10.5px/1.1 Geist, Inter, sans-serif; white-space: nowrap; }
.de-bocadillo--jefe { background: ${EXP}; top: -14px; font-size: 12px; }
.de-duda { position: absolute; top: 0; font: 800 15px/1 "Geist Mono", monospace; color: #B6BBC5; }
.de-vuelos { position: absolute; inset: 0; pointer-events: none; z-index: 3; }
.de-sobre { position: absolute; left: var(--x); top: 60%; transform: translate(-50%, -50%); opacity: 0; filter: drop-shadow(0 3px 0 rgba(0,0,0,.35)); }
.de-sobre[data-modo="ida"] { animation: de-ida 1000ms cubic-bezier(.4,.1,.3,1) both; animation-delay: calc(var(--i) * 130ms); }
.de-sobre[data-modo="sintesis"] { animation: de-ida 1100ms cubic-bezier(.4,.1,.3,1) both; animation-delay: calc(var(--i) * 130ms); }
.de-sobre[data-modo="idavuelta"] { animation: de-idavuelta 2200ms cubic-bezier(.4,.1,.3,1) both; animation-delay: calc(var(--i) * 130ms); }
@keyframes de-ida { 0% { left: 50%; top: 30px; opacity: 0; } 12% { opacity: 1; } 100% { left: var(--x); top: 60%; opacity: 1; } }
@keyframes de-idavuelta { 0% { left: 50%; top: 30px; opacity: 0; } 8% { opacity: 1; } 42%, 58% { left: var(--x); top: 60%; opacity: 1; } 92% { opacity: 1; } 100% { left: 50%; top: 30px; opacity: 0; } }
.de-hoja-sin { display: block; padding: 2px; border-radius: 6px; outline: 3px solid ${SIN}; background: rgba(185,164,255,.25); }
.de-gente { position: relative; display: flex; flex-wrap: wrap; justify-content: center; gap: 4px; padding: 8px 4px 2px; }
.de-voto { animation: de-voto 900ms ease-in both; animation-delay: calc(var(--i) * 70ms); }
@keyframes de-voto { from { transform: translateY(-40px) scale(.5); opacity: 0; } to { transform: none; opacity: 1; } }
.de-pie-int { flex-basis: 100%; margin: 4px 0 0; text-align: center; font: 600 12.5px/1.3 Geist, Inter, sans-serif; color: #B6BBC5; }
.de-pie { margin: 0; text-align: center; font: 600 13px/1.35 Geist, Inter, sans-serif; color: #F4F5F7; }
.de-dir { display: inline-block; padding: 1px 5px; border: 1.5px solid; border-radius: 6px; font: 700 11px/1.2 "Geist Mono", monospace; white-space: nowrap; }
.de-dir--per { color: #B6BBC5; border-color: #4a5262; }
.de-barras { position: relative; display: grid; gap: 6px; }
.de-fila { display: grid; grid-template-columns: 1fr 64px; align-items: center; gap: 6px; }
.de-escala-fila { padding: 0 10px; }
.de-escala { position: relative; height: 14px; font: 600 10.5px/1 "Geist Mono", monospace; color: #B6BBC5; }
.de-escala span { position: absolute; top: 2px; transform: translateX(-50%); white-space: nowrap; }
.de-escala span:first-child { transform: none; left: 0; }
.de-escala span:last-child { transform: translateX(-100%); }
.de-barra { display: grid; gap: 4px; width: 100%; padding: 7px 8px 8px; border-radius: 12px; border: 2px solid #3A3F49; background: #1B1E24; color: #F4F5F7; text-align: left; font: inherit; cursor: pointer; touch-action: manipulation; }
.de-barra:disabled { cursor: default; }
.de-barra:focus-visible { outline: 3px solid ${EXP}; outline-offset: 2px; }
.de-barra[data-elegido] { border-color: ${AUM}; background: #18303a; }
.de-barra[data-marca="mal"] { border-color: ${TONO.mal}; background: rgba(242,139,106,.12); }
.de-barra[data-revela="dentro"] { border-style: solid; }
.de-barra[data-revela="fuera"] { opacity: .78; }
.de-barra-cab { display: grid; grid-template-columns: 22px 1fr auto; align-items: center; gap: 6px; }
.de-check { display: inline-grid; place-items: center; width: 22px; height: 22px; border-radius: 6px; border: 2px solid #6b7280; font: 800 14px/1 Geist, Inter, sans-serif; color: ${AUM}; }
.de-barra[data-elegido] .de-check { border-color: ${AUM}; }
.de-barra[data-revela="fuera"] .de-check { color: #B6BBC5; border-color: #6b7280; }
.de-barra-nom { font: 650 14px/1.25 Geist, Inter, sans-serif; }
.de-pista { position: relative; height: 18px; border-radius: 6px; background: #2a2f3a; overflow: visible; }
.de-relleno { position: absolute; left: 0; top: 0; bottom: 0; border-radius: 6px; opacity: .9; transform-origin: left; animation: de-crece 700ms cubic-bezier(.3,.9,.4,1) both; }
@keyframes de-crece { from { transform: scaleX(0); } to { transform: none; } }
.de-linea { position: absolute; top: -4px; bottom: -4px; width: 0; border-left: 3px dashed #F4F5F7; }
.de-cifra { text-align: right; font: 800 13px/1 "Geist Mono", monospace; color: #F4F5F7; white-space: nowrap; }
.de-veredicto { justify-self: end; font: 800 11px/1 "Geist Mono", monospace; text-transform: uppercase; letter-spacing: .06em; }
.de-barra[data-revela="dentro"] .de-veredicto { color: ${AUM}; }
.de-barra[data-revela="fuera"] .de-veredicto { color: #B6BBC5; }
.de-medidor { display: grid; gap: 6px; padding: 10px 12px; border-radius: 12px; background: #1B1E24; border: 1px solid #3A3F49; }
.de-medidor-barra { position: relative; height: 22px; border-radius: 7px; background: #2a2f3a; }
.de-medidor-barra span { position: absolute; left: 0; top: 0; bottom: 0; border-radius: 7px; transform-origin: left; animation: de-crece 800ms cubic-bezier(.3,.9,.4,1) both; }
.de-medidor-barra b { position: absolute; right: 8px; top: 50%; transform: translateY(-50%); font: 800 14px/1 "Geist Mono", monospace; text-shadow: 0 1px 2px #000; }
.de-si, .de-no { margin: 0; font: 600 13.5px/1.35 Geist, Inter, sans-serif; }
.de-si { color: #F4F5F7; }
.de-no { color: #B6BBC5; }
@media (prefers-reduced-motion: reduce) {
  .de-sobre, .de-voto, .de-relleno, .de-medidor-barra span, .de-cubiculo[data-on] { animation-duration: 1ms !important; animation-delay: 0ms !important; }
}
`;
