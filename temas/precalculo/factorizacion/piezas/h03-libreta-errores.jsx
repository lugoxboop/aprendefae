/*
 * pc-fac-h03 · LA LIBRETA DEL APRENDIZ (Gen) — F2, factor común. Medio.
 *
 * Encuentra el error (M2 de la skill): el aprendiz de Teo factorizó en su
 * libreta. El inspector toca la PRIMERA línea mala (o «No hay error») y escribe
 * la factorización correcta. Luego el gato con gafas comprueba con x = 2:
 * original, libreta y la tuya. Página 2 enseña lo fino: una factorización a
 * medias da el mismo número (es equivalente) y aun así no está terminada.
 * Errores del plan: E-b (se pierde el 1), F2 (factor incompleto), E-i (signos
 * al sacar un negativo). Sin baldosas: con negativos no hay área (regla 10).
 */
import { useRef, useState } from "react";
import BarraAccion from "../../../../src/materias/BarraAccion.jsx";
import Mascota from "../../../../src/components/Mascota.jsx";
import Formula from "../../../../src/mate/Formula.jsx";
import { CSS_TALLER, Ilustrado, RetroTT, Teo } from "./comun/taller.jsx";
import EntradaMate from "./comun/entrada.jsx";
import { revisar, valorEn } from "./comun/revisor.js";

/* lineas[0] es la etiqueta original; mala = índice de la primera línea con error (null = no hay). */
export const PAGINAS = [
  { id: "l1", lineas: ["3x+3", "=3\\cdot x+3\\cdot 1", "=3(x)"], mala: 2, libreta: "3(x)", pedida: "3x+3", correcta: "3(x+1)",
    retroLinea: { 1: "Esa está bien: 3·x + 3·1 sigue siendo 3x + 3.", ok: "Ahí: el 3·1 desapareció. Al sacar el 3 queda un 1." },
    tipicos: [{ resp: "3x", retro: "Ese es el error de la libreta: falta el +1 adentro." }] },
  { id: "l2", lineas: ["6x^2+9x", "=3\\cdot 2x^2+3\\cdot 3x", "=3(2x^2+3x)"], mala: 2, libreta: "3(2x^2+3x)", pedida: "6x^2+9x", correcta: "3x(2x+3)",
    retroLinea: { 1: "Esa está bien: 3·2x² + 3·3x es 6x² + 9x.", ok: "Ahí: adentro aún sale x. Faltó sacar la x." },
    tipicos: [] },
  { id: "l3", lineas: ["-x^2+4x", "=-x\\cdot x+(-x)(-4)", "=-x(x+4)"], mala: 2, libreta: "-x(x+4)", pedida: "-x^2+4x", correcta: "-x(x-4)",
    retroLinea: { 1: "Esa está bien: (−x)(−4) da +4x.", ok: "Ahí: el −4 de la línea anterior se volvió +4." },
    tipicos: [{ resp: "-x(x+4)", retro: "Ese es el error de la libreta: el signo de adentro cambia." }] },
  { id: "l4", lineas: ["10x^2-5x", "=5x\\cdot 2x-5x\\cdot 1", "=5x(2x-1)"], mala: null, libreta: "5x(2x-1)", pedida: "10x^2-5x", correcta: "5x(2x-1)",
    retroLinea: { 1: "Esa está bien: 5x·2x − 5x·1 es 10x² − 5x.", 2: "Esa está bien: 5x(2x − 1) da 10x² − 5x." , ok: "Correcto: esta página no tiene error." },
    tipicos: [] },
  { id: "l5", lineas: ["-2x-8", "=-2\\cdot x-2\\cdot(-4)", "=-2(x-4)"], mala: 1, libreta: "-2(x-4)", pedida: "-2x-8", correcta: "-2(x+4)",
    retroLinea: { 2: "Esa sigue a la anterior, pero el error ya venía de antes.", ok: "Ahí: −2·(−4) da +8, y la etiqueta dice −8." },
    tipicos: [{ resp: "-2(x-4)", retro: "Ese es el error de la libreta: −2(x − 4) da −2x + 8." }] },
];

const leer = (tex) => tex.replace(/\\cdot/g, "·").replace(/[{}\\]/g, "");
const MOTIVO = {
  incompleto: "Equivalente, pero adentro aún hay algo común. Sácalo también.",
  suma: "Es equivalente, pero sigue siendo suma. Escríbela como producto.",
  distinta: "Multiplica lo que escribiste: no da la etiqueta. Mira los signos.",
  ilegible: "No logro leerlo. Revisa paréntesis y signos.",
  vacio: "Escribe tu respuesta en el campo.",
};

const CSS = `
.h03-hoja { position: relative; padding: 0; min-height: 250px; }
.h03-fondo { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: fill; border-radius: 6px; }
.h03-lineas { position: relative; display: grid; gap: 12px; padding: 58px 22px 26px; }
.h03-linea { position: relative; display: flex; align-items: center; gap: 8px; min-height: 48px; padding: 4px 10px; border-radius: 8px; border: 2px dashed transparent; background: rgba(255,255,255,.72);
  color: #121418; cursor: pointer; touch-action: manipulation; text-align: left; font: inherit; width: 100%; }
.h03-linea[disabled] { cursor: default; }
.h03-linea:focus-visible { outline: 3px solid #2747F5; outline-offset: 1px; }
.h03-linea[data-orig="1"] { background: rgba(255,255,255,.9); border-color: rgba(18,20,24,.25); border-style: solid; }
.h03-linea[data-estado="mala"] { border-color: #B8471F; border-style: solid; background: rgba(255,226,214,.95); }
.h03-linea[data-estado="arrastra"] { border-color: #565C66; border-style: solid; }
.h03-linea[data-estado="bien"] { border-color: #1F7A6E; border-style: solid; background: rgba(214,245,239,.95); }
.h03-linea .fae-formula .katex { font-size: 1.25em; }
.h03-marca { position: absolute; top: -10px; right: 8px; padding: 3px 7px; border-radius: 999px; background: #FFFFFF; border: 1px solid currentColor; font: 700 12px/1 Geist, Inter, sans-serif; white-space: nowrap; }
.h03-linea .katex { white-space: nowrap; }
.h03-num { flex: none; width: 20px; font: 600 12px/1 "Geist Mono", monospace; color: #565C66; }
.h03-gato { display: grid; grid-template-columns: auto 1fr; gap: 10px; align-items: center; padding: 10px 12px; border-radius: 12px; background: #1B1E24; border: 1px solid #3A3F49; }
.h03-tabla { display: grid; grid-template-columns: 1fr auto; gap: 4px 10px; font-size: 15px; }
.h03-tabla b { font: 700 16px/1.2 "Geist Mono", monospace; text-align: right; }
.h03-barra { display: flex; gap: 5px; } .h03-barra span { flex: 1; height: 6px; border-radius: 999px; background: #262A32; }
.h03-barra span[data-hecho="1"] { background: #4FC2B2; } .h03-barra span[data-hecho="0"] { background: #F28B6A; }
`;

export default function H03LibretaErrores({ pieza, terminar, onFallo }) {
  const [empezado, setEmpezado] = useState(false);
  const [i, setI] = useState(0);
  const [toques, setToques] = useState([]); // índices tocados ("no" = no hay error)
  const [fase, setFase] = useState("tocar"); // tocar → escribir → gato
  const [texto, setTexto] = useState("");
  const [fallosEsc, setFallosEsc] = useState(0);
  const [retro, setRetro] = useState(null);
  const [resultados, setResultados] = useState([]);
  const primerToqueOk = useRef(true);
  const detalle = useRef([]);
  const inicio = useRef(Date.now());
  const pg = PAGINAS[i];
  const id = pieza?.id ?? "pc-fac-h03-libreta-errores";

  function anotar(ok, respuesta) {
    setResultados((r) => [...r, ok]);
    detalle.current.push({ item: pg.id, ok, respuesta, orden: i + 1 });
    if (!ok) onFallo?.({ item: pg.id });
  }

  function tocar(k) {
    if (fase !== "tocar" || toques.includes(k)) return;
    setToques((t) => [...t, k]);
    const acierto = k === (pg.mala ?? "no");
    if (!acierto) {
      primerToqueOk.current = false;
      setRetro({ estado: "mal", texto: k === "no" ? "Sí hay un error. Multiplica cada línea y compárala." : pg.retroLinea[k] ?? "Esa línea está bien. Busca otra." });
      return;
    }
    setRetro({ estado: "bien", texto: pg.retroLinea.ok });
    if (pg.mala === null) { anotar(primerToqueOk.current, "sin error"); setFase("gato"); }
    else setFase("escribir");
  }

  function comprobar() {
    const r = revisar(texto, { pedida: pg.pedida, forma: "factor-comun", tipicos: pg.tipicos });
    if (r.motivo === "vacio" || r.motivo === "ilegible") { setRetro({ estado: "mal", texto: MOTIVO[r.motivo] }); return; }
    if (r.ok) { anotar(primerToqueOk.current && fallosEsc === 0, texto); setRetro({ estado: "bien", texto: "Bien corregida. El gato lo comprueba con x = 2." }); setFase("gato"); return; }
    setFallosEsc((f) => f + 1);
    setRetro({ estado: "mal", texto: r.retro ?? MOTIVO[r.motivo] });
  }

  function verRespuesta() { setTexto(leer(pg.correcta)); anotar(false, "vio la respuesta"); setRetro({ estado: "bien", texto: `La correcta: ${pg.correcta.replace(/-/g, "−")}.` }); setFase("gato"); }

  function seguir() {
    if (i + 1 < PAGINAS.length) { setI(i + 1); setToques([]); setFase("tocar"); setTexto(""); setFallosEsc(0); setRetro(null); primerToqueOk.current = true; return; }
    const aciertos = resultados.filter(Boolean).length;
    terminar?.({ pct: Math.round((aciertos / PAGINAS.length) * 100), duracionMs: Date.now() - inicio.current, detalle: detalle.current });
  }

  if (!empezado) {
    return (
      <div className="tt" data-pieza={id} data-inicio-hacer>
        <style>{CSS_TALLER}{CSS}</style>
        <div className="tt-escena" style={{ display: "flex", alignItems: "flex-end", justifyContent: "center", padding: "10px 6px 0" }}>
          <Teo tamano={140} animo="tranquila" style={{ flex: "none" }} />
          <Ilustrado id="libreta-anillada" alto={112} style={{ flex: "none", margin: "0 -12px 14px", transform: "rotate(6deg)", position: "relative", zIndex: 1 }} />
          <Mascota especie="gato" puestos={["gafas"]} tamano={104} style={{ flex: "none" }} animo="quieta" titulo="El gato con gafas, que comprueba con números" />
        </div>
        <p className="tt-papel">Tu papel: inspector del taller de Teo</p>
        <p className="tt-texto">El aprendiz de Teo factorizó cinco etiquetas en su libreta. Antes de cortar baldosas, revisas cada página.</p>
        <h2 className="tt-consigna">Toca la primera línea con error y corrígela.</h2>
        <BarraAccion><button type="button" className="tt-boton tt-boton--primario" onClick={() => setEmpezado(true)} data-empezar>Empezar</button></BarraAccion>
      </div>
    );
  }

  const estadoLinea = (k) => (toques.includes(k) ? (k === pg.mala ? "mala" : pg.mala !== null && k > pg.mala ? "arrastra" : "bien") : fase !== "tocar" && pg.mala === null && k > 0 ? "bien" : undefined);
  const vOrig = valorEn(leer(pg.lineas[0]), 2), vLib = valorEn(pg.libreta, 2), vTuya = valorEn(texto || pg.correcta, 2);
  return (
    <div className="tt" data-pieza={id}>
      <style>{CSS_TALLER}{CSS}</style>
      <div className="h03-barra" aria-label={`Página ${i + 1} de ${PAGINAS.length}`}>
        {PAGINAS.map((x, k) => <span key={x.id} data-hecho={k < resultados.length ? (resultados[k] ? "1" : "0") : undefined} />)}
      </div>
      <div className="h03-hoja" data-escena>
        <Ilustrado id="bloc-cuadriculado" alto={300} className="h03-fondo" style={{ display: "block" }} />
        <div className="h03-lineas" role="group" aria-label="Las líneas de la libreta">
          {pg.lineas.map((tex, k) => (
            <button key={`${i}-${k}`} type="button" className="h03-linea tt-cae" style={{ animationDelay: `${k * 80}ms` }} data-linea={k} data-orig={k === 0 ? "1" : undefined}
              data-estado={estadoLinea(k)} disabled={k === 0 || fase !== "tocar"} onClick={() => tocar(k)} aria-label={`Línea ${k + 1}: ${leer(tex)}`}>
              <span className="h03-num" aria-hidden="true">{k === 0 ? "ETQ" : k}</span>
              <Formula tex={tex} />
              {estadoLinea(k) === "mala" && <span className="h03-marca" style={{ color: "#B8471F" }}>✗ error</span>}
              {estadoLinea(k) === "arrastra" && <span className="h03-marca" style={{ color: "#565C66" }}>↳ arrastra el error</span>}
              {estadoLinea(k) === "bien" && k > 0 && <span className="h03-marca" style={{ color: "#1F7A6E" }}>✓ bien</span>}
            </button>
          ))}
        </div>
      </div>
      <p className="tt-rotulo" style={{ marginBottom: -6 }}>Página {i + 1} de {PAGINAS.length}</p>
      {fase === "tocar" && (
        <>
          <h2 className="tt-consigna">Toca la primera línea con error.</h2>
          <button type="button" className="tt-boton" onClick={() => tocar("no")} disabled={toques.includes("no")} data-linea="no">No hay error en esta página</button>
        </>
      )}
      {fase === "escribir" && (
        <>
          <h2 className="tt-consigna">Escribe la factorización correcta.</h2>
          <EntradaMate valor={texto} onCambio={(v) => { setTexto(v); }} onEnviar={comprobar} estado={retro?.estado} etiqueta="La factorización correcta" />
        </>
      )}
      {retro && <RetroTT estado={retro.estado}>{retro.texto}</RetroTT>}
      {fase === "gato" && (
        <div className="h03-gato tt-cae" data-gato>
          <Mascota especie="gato" puestos={["gafas"]} tamano={96} animo="feliz" titulo="El gato con gafas comprueba" />
          <div>
            <p className="tt-rotulo" style={{ marginBottom: 6 }}>Probemos x = 2</p>
            <div className="h03-tabla">
              <span>Etiqueta</span><b>{vOrig}</b>
              {pg.mala !== null && <><span>Libreta</span><b style={{ color: vLib === vOrig ? "#4FC2B2" : "#F28B6A" }}>{vLib} {vLib === vOrig ? "✓" : "✗"}</b></>}
              <span>{pg.mala === null ? "Libreta" : "Tu corrección"}</span><b style={{ color: "#4FC2B2" }}>{vTuya} ✓</b>
            </div>
            {pg.mala !== null && vLib === vOrig && <p className="tt-texto--2" style={{ margin: "6px 0 0", fontSize: 14 }}>Mismo número: era equivalente, pero no estaba terminada.</p>}
          </div>
        </div>
      )}
      <BarraAccion>
        {fase === "gato" ? (
          <button type="button" className="tt-boton tt-boton--primario" onClick={seguir} data-siguiente>{i + 1 < PAGINAS.length ? "Siguiente página" : "Terminar"}</button>
        ) : fase === "escribir" ? (
          fallosEsc >= 2 ? (
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 8 }}>
              <button type="button" className="tt-boton" onClick={verRespuesta} data-ver>Ver respuesta</button>
              <button type="button" className="tt-boton tt-boton--primario" onClick={comprobar} data-comprobar>Comprobar</button>
            </div>
          ) : <button type="button" className="tt-boton tt-boton--primario" onClick={comprobar} data-comprobar>Comprobar</button>
        ) : <span />}
      </BarraAccion>
    </div>
  );
}
