/*
 * pc-num-h03 · LA TIRA DE LA SUMADORA (Gen) — N3 y N4, potencias, raíces y
 * jerarquía. Medio.
 *
 * Encuentra el error (M2 de la skill): el pasante de la oficina pasó cuentas por
 * la sumadora y la tira salió con pasos escritos a mano. El analista toca la
 * PRIMERA línea mala (o «No hay error») y escribe el resultado correcto. La línea
 * mala se tacha; las de abajo quedan marcadas como «arrastra el error».
 * Errores del plan: E-N3 (−3² = 9), E-N4 (√(9 + 16) = 3 + 4), E-N5 (12 ÷ 3 · 2 = 2),
 * restar antes de multiplicar, 8 − 3 + 2 = 3 (izquierda a derecha).
 * Respaldo: ejemplos con errores + autoexplicación (Große y Renkl, 2007): ver el
 * error ajeno obliga a nombrar la regla.
 */
import { useRef, useState } from "react";
import BarraAccion from "../../../../src/materias/BarraAccion.jsx";
import Formula from "../../../../src/mate/Formula.jsx";
import Mascota from "../../../../src/components/Mascota.jsx";
import { CSS_OF, Gato, Ilustrado, Portada, PreguntaNumero, Progreso, RetroOF } from "./comun/oficina.jsx";

/* lineas[0] = la cuenta; mala = índice de la primera línea con error (null = no hay). */
export const TIRAS = [
  { id: "t1", regla: "El exponente solo toca al 3; el signo va aparte.", lineas: ["-3^2+10", "=9+10", "=19"], mala: 1, res: 1,
    retroLinea: { 2: "9 + 10 = 19 está bien sumado; el error viene de antes.", ok: "Ahí: −3² es −(3·3) = −9. El cuadrado no toca el signo." },
    tipicos: [{ resp: "19", retro: "Ese es el error de la tira: −3² vale −9, no 9." }], bien: "−3² + 10 = −9 + 10 = 1." },
  { id: "t2", regla: "· y ÷ tienen el mismo turno: de izquierda a derecha.", lineas: ["12\\div 3\\cdot 2", "=12\\div 6", "=2"], mala: 1, res: 8,
    retroLinea: { 2: "12 ÷ 6 = 2 está bien dividido; el error viene de antes.", ok: "Ahí: ÷ y · van de izquierda a derecha. Primero 12 ÷ 3." },
    tipicos: [{ resp: "2", retro: "Ese es el error de la tira: primero 12 ÷ 3 = 4." }], bien: "12 ÷ 3 · 2 = 4 · 2 = 8." },
  { id: "t3", regla: "La raíz de una suma no se reparte: primero la suma.", lineas: ["\\sqrt{9+16}-2", "=3+4-2", "=5"], mala: 1, res: 3,
    retroLinea: { 2: "3 + 4 − 2 = 5 está bien; el error viene de antes.", ok: "Ahí: la raíz de una suma no se reparte. Primero 9 + 16." },
    tipicos: [{ resp: "5", retro: "Ese es el error de la tira: √(9 + 16) = √25 = 5." }], bien: "√(9 + 16) − 2 = √25 − 2 = 5 − 2 = 3." },
  { id: "t4", regla: "Potencia antes que producto: la tira lo hizo bien.", lineas: ["2\\cdot 5^2", "=2\\cdot 25", "=50"], mala: null, res: 50,
    retroLinea: { 1: "Esa está bien: primero la potencia, 5² = 25.", 2: "Esa está bien: 2 · 25 = 50.", ok: "Correcto: esta tira no tiene error." },
    tipicos: [], bien: "2 · 5² = 2 · 25 = 50." },
  { id: "t5", regla: "Potencia, luego ·, y la resta de último.", lineas: ["20-2^3\\cdot 2", "=20-8\\cdot 2", "=12\\cdot 2", "=24"], mala: 2, res: 4,
    retroLinea: { 1: "Esa está bien: primero la potencia, 2³ = 8.", 3: "12 · 2 = 24 está bien; el error viene de antes.", ok: "Ahí: se restó antes de multiplicar. Primero 8 · 2." },
    tipicos: [{ resp: "24", retro: "Ese es el error de la tira: primero 8 · 2 = 16." }], bien: "20 − 2³ · 2 = 20 − 16 = 4." },
  { id: "t6", regla: "+ y − tienen el mismo turno: de izquierda a derecha.", lineas: ["8-3+2", "=8-5", "=3"], mala: 1, res: 7,
    retroLinea: { 2: "8 − 5 = 3 está bien; el error viene de antes.", ok: "Ahí: + y − van de izquierda a derecha. Primero 8 − 3." },
    tipicos: [{ resp: "3", retro: "Ese es el error de la tira: 8 − 3 = 5, y luego + 2." }], bien: "8 − 3 + 2 = 5 + 2 = 7." },
];

const leer = (tex) => tex.replace(/\\cdot/g, "·").replace(/\\div/g, "÷").replace(/\\sqrt\{([^}]*)\}/g, "√($1)").replace(/[{}\\]/g, "");

const CSS = `
.h03-maquina { display: grid; justify-items: center; padding-top: 8px; }
.h03-tira { position: relative; width: min(100%, 300px); margin: -18px auto 0; padding: 22px 12px 26px; background: #FBF8F0; color: #121418;
  box-shadow: 0 10px 24px rgba(0,0,0,.35); clip-path: polygon(0 0, 100% 0, 100% calc(100% - 10px), 92% 100%, 84% calc(100% - 10px), 76% 100%, 68% calc(100% - 10px), 60% 100%, 52% calc(100% - 10px), 44% 100%, 36% calc(100% - 10px), 28% 100%, 20% calc(100% - 10px), 12% 100%, 4% calc(100% - 10px), 0 100%);
  background-image: repeating-linear-gradient(#FBF8F0 0 47px, #E7E0CF 47px 48px); }
@keyframes h03-imprime { from { clip-path: inset(0 0 100% 0); } to { clip-path: inset(0 0 0 0); } }
.h03-sale { animation: h03-imprime 600ms steps(6) both; }
@media (prefers-reduced-motion: reduce) { .h03-sale { animation: none; } }
.h03-linea { position: relative; display: flex; align-items: center; gap: 8px; width: 100%; min-height: 48px; padding: 4px 8px; border-radius: 6px; border: 2px dashed transparent;
  background: transparent; color: #121418; cursor: pointer; touch-action: manipulation; text-align: left; font: inherit; }
.h03-linea .fae-formula .katex { font-size: 1.3em; }
.h03-linea[disabled] { cursor: default; }
.h03-linea:focus-visible { outline: 3px solid #2747F5; outline-offset: 1px; }
.h03-linea[data-orig="1"] { border-bottom: 2px solid #121418; border-radius: 0; }
.h03-linea[data-estado="mala"] { border-color: #B8471F; border-style: solid; background: rgba(255,226,214,.9); }
.h03-linea[data-estado="mala"] .fae-formula { text-decoration: line-through 2px #B8471F; }
.h03-linea[data-estado="arrastra"] { border-color: #565C66; border-style: solid; }
.h03-linea[data-estado="bien"] { border-color: #1F7A6E; border-style: solid; background: rgba(214,245,239,.9); }
.h03-marca { margin-left: auto; padding: 3px 7px; border-radius: 999px; background: #FFFFFF; border: 1px solid currentColor; font: 700 12px/1 Geist, Inter, sans-serif; white-space: nowrap; }
.h03-num { flex: none; width: 22px; font: 600 11px/1 "Geist Mono", monospace; color: #565C66; }
`;

export default function H03TiraSumadora({ pieza, terminar, onFallo }) {
  const [empezado, setEmpezado] = useState(false);
  const [i, setI] = useState(0);
  const [toques, setToques] = useState([]);
  const [fase, setFase] = useState("tocar"); // tocar → escribir → listo
  const [retro, setRetro] = useState(null);
  const [resultados, setResultados] = useState([]);
  const primerToqueOk = useRef(true);
  const detalle = useRef([]);
  const inicio = useRef(Date.now());
  const t = TIRAS[i];
  const id = pieza?.id ?? "pc-num-h03-tira-sumadora";

  if (!empezado) {
    return (
      <Portada id={id} css={CSS} onEmpezar={() => setEmpezado(true)}
        escena={
          <div className="of-escena of-escena--piso" data-escena style={{ display: "flex", alignItems: "flex-end", justifyContent: "center", padding: "12px 6px 0", minHeight: 210 }}>
            <Mascota especie="conejo" tamano={150} animo="tranquila" titulo="El pasante de la oficina" style={{ flex: "none" }} />
            <Ilustrado id="sumadora" alto={110} style={{ flex: "none", margin: "0 -10px 18px", position: "relative", zIndex: 1 }} />
            <Gato tamano={110} style={{ flex: "none" }} />
          </div>
        }
        papel="analista financiero de la oficina de cooperación"
        contexto="El pasante pasó seis cuentas por la sumadora y anotó los pasos en la tira. Antes del informe, tú las revisas."
        reto="Toca la primera línea con error y corrígela." />
    );
  }

  function anotar(ok, respuesta) {
    setResultados((r) => [...r, ok]);
    detalle.current.push({ item: t.id, ok, respuesta, orden: i + 1 });
  }
  function tocar(k) {
    if (fase !== "tocar" || toques.includes(k)) return;
    setToques((x) => [...x, k]);
    const acierto = k === (t.mala ?? "no");
    if (!acierto) {
      primerToqueOk.current = false; onFallo?.({ item: t.id });
      setRetro({ estado: "mal", texto: k === "no" ? "Sí hay un error. Rehaz cada paso con la jerarquía." : t.retroLinea[k] ?? "Esa línea está bien. Busca otra." });
      return;
    }
    setRetro({ estado: "bien", texto: t.retroLinea.ok });
    if (t.mala === null) { anotar(primerToqueOk.current, "sin error"); setFase("listo"); }
    else setFase("escribir");
  }
  function resolver({ ok, respuesta }) { anotar(primerToqueOk.current && ok, respuesta); setFase("listo"); }
  function seguir() {
    if (i + 1 < TIRAS.length) { setI(i + 1); setToques([]); setFase("tocar"); setRetro(null); primerToqueOk.current = true; return; }
    const aciertos = resultados.filter(Boolean).length;
    terminar?.({ pct: Math.round((aciertos / TIRAS.length) * 100), duracionMs: Date.now() - inicio.current, detalle: detalle.current });
  }

  const estado = (k) => (toques.includes(k) ? (k === t.mala ? "mala" : t.mala !== null && k > t.mala ? "arrastra" : "bien")
    : fase !== "tocar" && t.mala !== null && k > t.mala ? "arrastra" : fase !== "tocar" && t.mala === null && k > 0 ? "bien" : undefined);

  return (
    <div className="of" data-pieza={id}>
      <style>{CSS_OF}{CSS}</style>
      <Progreso total={TIRAS.length} resultados={resultados} etiqueta={`Cuenta ${i + 1} de ${TIRAS.length}`} />
      <div className="h03-maquina" data-escena>
        <Ilustrado id="sumadora" alto={96} style={{ position: "relative", zIndex: 2 }} />
        <div className="h03-tira h03-sale" key={t.id} role="group" aria-label="La tira de la sumadora">
          {t.lineas.map((tex, k) => (
            <button key={k} type="button" className="h03-linea" data-linea={k} data-orig={k === 0 ? "1" : undefined} data-estado={estado(k)}
              disabled={k === 0 || fase !== "tocar"} onClick={() => tocar(k)} aria-label={`Línea ${k + 1}: ${leer(tex)}`}>
              <span className="h03-num" aria-hidden="true">{k === 0 ? "CTA" : k}</span>
              <Formula tex={tex} />
              {estado(k) === "mala" && <span className="h03-marca" style={{ color: "#B8471F" }}>✗ error</span>}
              {estado(k) === "arrastra" && <span className="h03-marca" style={{ color: "#565C66" }}>↳ arrastra</span>}
              {estado(k) === "bien" && k > 0 && <span className="h03-marca" style={{ color: "#1F7A6E" }}>✓ bien</span>}
            </button>
          ))}
        </div>
      </div>
      {fase === "tocar" && (
        <>
          <h2 className="of-consigna">Toca la primera línea con error.</h2>
          <button type="button" className="of-boton" onClick={() => tocar("no")} disabled={toques.includes("no")} data-linea="no">No hay error en esta cuenta</button>
        </>
      )}
      <RetroOF estado={retro?.estado}>{retro?.texto}</RetroOF>
      {fase !== "tocar" && t.mala !== null && (
        <>
          <h2 className="of-consigna">¿Cuál es el resultado correcto?</h2>
          <PreguntaNumero key={"q" + t.id} pedida={t.res} tipicos={t.tipicos} conFraccion={false} retroBien={t.bien} etiqueta="Resultado correcto"
            retroDistinto="Rehaz desde la línea mala: potencias y raíces, luego · y ÷, luego + y −." onResuelta={resolver} onFallo={() => onFallo?.({ item: t.id })} />
        </>
      )}
      {fase === "listo" && (
        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
          <Gato tamano={84} animo="feliz" style={{ flex: "none" }} />
          <p className="of-texto of-texto--2">La regla: {t.regla}</p>
        </div>
      )}
      {fase === "listo" && (
        <BarraAccion><button type="button" className="of-boton of-boton--primario" onClick={seguir} data-siguiente>{i + 1 < TIRAS.length ? "Siguiente cuenta" : "Terminar"}</button></BarraAccion>
      )}
    </div>
  );
}
