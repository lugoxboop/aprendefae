/*
 * pc-tr-h10 · COMPLETA LA IDENTIDAD (Gen) — R9 comprobar una identidad sencilla. Difícil, 50 FP.
 *
 * Ingenio: el informe de la sede lleva las identidades del curso demostradas. El gato las
 * arma en el tablero magnético, pero se le cayeron fichas. El coordinador toca la ficha
 * que va en el hueco que parpadea; al acertar, la ficha se pega y la línea sigue. Al
 * cerrar cada identidad, la autoexplicación del plan R9: «¿qué identidad usaste?».
 * Siempre se transforma UN lado hasta llegar al otro (nunca los dos a la vez: E-R7 de
 * otra forma). Va de menos a más: un hueco con tan = sen/cos → la recíproca → la
 * pitagórica despejada → dos huecos (tan² + 1 = sec²) → dos huecos con tres identidades.
 * Decisión (gen-hacer.md, 7): fichas en vez de escribir, porque el teclado de expresiones y
 * el revisor simbólico (issue #849) no existen aún. Las fichas incluyen los errores
 * típicos: la recíproca al revés (cos/sen), 1 − sen θ (E-R6) y el cuadrado mal puesto.
 * Respaldo: ejemplo resuelto que se retira con autoexplicación (Renkl y Atkinson, 2003;
 * Chi et al., 1994); M4 de la skill (ejemplos que se retiran).
 */
import { useState } from "react";
import Formula from "../../../../src/mate/Formula.jsx";
import { BotonSeguir, CSS_EA, CSS_GM, CSS_OF, CSS_PR, CSS_TR, Elige, Escena, Gato, Ilustrado, Portada, Progreso, RetroOF, TH, barajar, useRonda } from "./comun/triangulos.jsx";

const s = "\\operatorname{sen}";
export const FICHAS = {
  tan: { tex: `\\dfrac{${s}\\theta}{\\cos\\theta}`, nombre: "sen θ entre cos θ" },
  cot: { tex: `\\dfrac{\\cos\\theta}{${s}\\theta}`, nombre: "cos θ entre sen θ" },
  csc: { tex: `\\dfrac{1}{${s}\\theta}`, nombre: "1 entre sen θ" },
  sec: { tex: "\\dfrac{1}{\\cos\\theta}", nombre: "1 entre cos θ" },
  s2: { tex: `${s}^2\\theta`, nombre: "sen cuadrado de θ" },
  c2: { tex: "\\cos^2\\theta", nombre: "cos cuadrado de θ" },
  t2: { tex: `\\dfrac{${s}^2\\theta}{\\cos^2\\theta}`, nombre: "sen cuadrado entre cos cuadrado" },
  suma: { tex: `${s}^2\\theta + \\cos^2\\theta`, nombre: "sen cuadrado más cos cuadrado" },
  unoMenos: { tex: `1 - ${s}\\theta`, nombre: "1 menos sen θ" },
};
/* lineas: TeX con «@0», «@1»… donde van los huecos. huecos: [{ ficha, mal: { ficha: retro } }]. */
export const IDENTIDADES = [
  { id: "i1", meta: `\\tan\\theta \\cdot \\cos\\theta = ${s}\\theta`, lineas: ["\\tan\\theta \\cdot \\cos\\theta = @0 \\cdot \\cos\\theta", `= ${s}\\theta`],
    huecos: [{ ficha: "tan", mal: { cot: "Al revés: tan θ es seno sobre coseno.", s2: "Ahí va tan θ escrita con seno y coseno." } }],
    pregunta: "¿Qué identidad usaste?", correcta: "tan", opciones: { tan: "Sí: cambiaste tan θ por sen θ / cos θ.", pit: "No hubo cuadrados: fue tan = sen/cos.", rec: "No apareció csc θ: fue tan = sen/cos." } },
  { id: "i2", meta: `${s}\\theta \\cdot \\csc\\theta = 1`, lineas: [`${s}\\theta \\cdot \\csc\\theta = ${s}\\theta \\cdot @0`, "= 1"],
    huecos: [{ ficha: "csc", mal: { sec: "Esa es sec θ. La cosecante va con el seno.", cot: "Esa es cot θ. csc θ es 1 / sen θ." } }],
    pregunta: "¿Qué identidad usaste?", correcta: "rec", opciones: { rec: "Sí: la recíproca, csc θ = 1 / sen θ.", tan: "No apareció tan θ: fue la recíproca.", pit: "No hubo cuadrados: fue la recíproca." } },
  { id: "i3", meta: `1 - \\cos^2\\theta = ${s}^2\\theta`, lineas: [`${s}^2\\theta + \\cos^2\\theta = 1`, "1 - \\cos^2\\theta = @0"],
    huecos: [{ ficha: "s2", mal: { unoMenos: "Sin cuadrados no vale: sen θ + cos θ ≠ 1.", c2: "cos²θ pasó restando; queda el otro cuadrado." } }],
    pregunta: "¿Qué identidad usaste?", correcta: "pit", opciones: { pit: "Sí: la pitagórica, despejada.", tan: "No hubo cociente: fue la pitagórica.", rec: "No apareció csc θ: fue la pitagórica." } },
  { id: "i4", meta: "\\tan^2\\theta + 1 = \\sec^2\\theta", lineas: ["\\tan^2\\theta + 1 = @0 + \\dfrac{\\cos^2\\theta}{\\cos^2\\theta}", "= \\dfrac{@1}{\\cos^2\\theta}", "= \\dfrac{1}{\\cos^2\\theta} = \\sec^2\\theta"],
    huecos: [{ ficha: "t2", mal: { tan: "Falta el cuadrado: tan²θ = sen²θ / cos²θ.", s2: "Falta dividir entre cos²θ." } }, { ficha: "suma", mal: { s2: "Se suman los dos numeradores: sen²θ + cos²θ.", c2: "Se suman los dos numeradores: sen²θ + cos²θ." } }],
    pregunta: "¿Qué identidad volvió 1 el numerador?", correcta: "pit", opciones: { pit: "Sí: sen²θ + cos²θ = 1.", tan: "tan = sen/cos se usó antes; el 1 sale de Pitágoras.", rec: "La recíproca da sec²θ al final; el 1 sale de Pitágoras." } },
  { id: "i5", meta: "\\cos\\theta \\cdot \\tan\\theta \\cdot \\csc\\theta = 1", lineas: ["\\cos\\theta \\cdot \\tan\\theta \\cdot \\csc\\theta", "= \\cos\\theta \\cdot @0 \\cdot @1", "= 1"],
    huecos: [{ ficha: "tan", mal: { cot: "Al revés: tan θ es seno sobre coseno.", sec: "Esa es sec θ. Aquí va tan θ." } }, { ficha: "csc", mal: { sec: "Esa es sec θ. csc θ va con el seno.", cot: "Esa es cot θ. csc θ es 1 / sen θ." } }],
    pregunta: "¿Qué identidades usaste?", correcta: "tanrec", opciones: { tanrec: "Sí: tan = sen/cos y la recíproca; todo se cancela.", pit: "No hubo cuadrados: fueron tan = sen/cos y la recíproca.", tan: "Falta una: csc θ = 1 / sen θ también se usó." } },
];
const NOMBRES = { tan: "tan θ = sen θ / cos θ", pit: "sen²θ + cos²θ = 1", rec: "csc θ = 1 / sen θ", tanrec: "tan = sen/cos y csc = 1/sen" };
const RETRO_GENERICA = "Esa ficha no deja igual la expresión. Mira qué se reemplaza.";

const CSS = `
.h10-tablero { padding: 12px 12px 10px; border-radius: 14px; background: linear-gradient(#e9edf2, #d9dfe7); border: 6px solid #8a6a4b; box-shadow: inset 0 2px 8px rgba(0,0,0,.18), 0 10px 24px rgba(0,0,0,.35); color: ${TH.tinta}; }
.h10-tablero .katex { color: ${TH.tinta}; }
.h10-meta { margin: 0 0 6px; font-size: 17px; overflow-x: auto; overflow-y: hidden; }
.h10-linea { margin: 4px 0; padding: 6px 4px; font-size: 18px; overflow-x: auto; overflow-y: hidden; border-top: 1px dashed rgba(28,42,92,.2); }
.h10-fichas { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 8px; }
.h10-ficha { min-height: 58px; padding: 4px; border-radius: 12px; border: 2px solid #3A3F49; background: #F6F1E7; color: ${TH.tinta}; cursor: pointer; touch-action: manipulation;
  box-shadow: 0 4px 0 #b9ad98; font-size: 15px; display: grid; place-items: center; overflow: hidden; }
.h10-ficha .katex { color: ${TH.tinta}; }
.h10-ficha { position: relative; }
.h10-ficha[data-marca="mal"] { border-color: #F28B6A; background: #fbe3da; }
.h10-ficha[data-marca="mal"]::before { content: "✗"; position: absolute; top: 3px; left: 7px; color: #b0402a; font: 800 14px/1 Geist, Inter, sans-serif; }
.h10-ficha:disabled { opacity: .45; cursor: default; }
.h10-ficha:focus-visible { outline: 3px solid #F2C14E; outline-offset: 2px; }
.h10-ficha:active { transform: translateY(2px); box-shadow: 0 2px 0 #b9ad98; }
`;
const hueco = (k, activo, puesta) => puesta ? `\\colorbox{#cdeee8}{$\\displaystyle ${FICHAS[puesta].tex}$}` : `\\boxed{\\color{${activo ? TH.ang : TH.tenue}}{\\;?_{${k + 1}}\\;}}`;

export default function H10CompletaIdentidad({ pieza, terminar, onFallo }) {
  const id = pieza?.id ?? "pc-tr-h10-completa-identidad";
  const [empezado, setEmpezado] = useState(false);
  const ronda = useRonda(IDENTIDADES.length, terminar);
  const [puestas, setPuestas] = useState([]);
  const [marcas, setMarcas] = useState({});
  const [retro, setRetro] = useState(null);
  const [fallo, setFallo] = useState(false);
  const [fallosHueco, setFallosHueco] = useState(0);
  const [fichas, setFichas] = useState(() => barajar(Object.keys(FICHAS)));
  const [opc, setOpc] = useState(() => barajar(Object.keys(IDENTIDADES[0].opciones)));
  const css = CSS_EA + CSS_PR + CSS_GM + CSS_TR + CSS;

  if (!empezado) {
    return (
      <Portada id={id} css={css} onEmpezar={() => setEmpezado(true)}
        escena={<Escena izq={{ id: "ficha-iman", alto: 54 }} mascota={<Gato tamano={150} style={{ flex: "none", margin: "0 -4px" }} />} der={{ id: "tablero-magnetico", alto: 104 }} alto={214} />}
        papel="coordinador de logística de la delegación"
        contexto="El informe de la sede lleva las identidades del curso demostradas. El gato las arma en el tablero, pero se le cayeron fichas."
        reto="Toca la ficha que va en cada hueco." />
    );
  }
  const it = IDENTIDADES[ronda.paso];
  const activo = puestas.length;
  const completo = activo >= it.huecos.length;
  function poner(f) {
    if (completo) return;
    const h = it.huecos[activo];
    if (f === h.ficha) {
      setPuestas((p) => [...p, f]); setMarcas({}); setFallosHueco(0);
      setRetro({ estado: "bien", texto: activo + 1 < it.huecos.length ? "Pegada. Falta otro hueco." : "Pegada: un lado llegó al otro." });
      return;
    }
    setFallo(true); onFallo?.({ item: it.id, hueco: activo });
    setMarcas((m) => ({ ...m, [f]: "mal" }));
    const n = fallosHueco + 1; setFallosHueco(n);
    setRetro({ estado: "mal", texto: h.mal[f] ?? RETRO_GENERICA });
    if (n >= 2) setTimeout(() => { setPuestas((p) => [...p, h.ficha]); setMarcas({}); setFallosHueco(0); setRetro({ estado: "bien", texto: `Iba ${FICHAS[h.ficha].nombre}.` }); }, 1200);
  }
  function seguir() {
    const sig = IDENTIDADES[ronda.paso + 1];
    setPuestas([]); setMarcas({}); setRetro(null); setFallo(false); setFallosHueco(0); setFichas(barajar(Object.keys(FICHAS)));
    if (sig) setOpc(barajar(Object.keys(sig.opciones)));
    ronda.seguir();
  }
  const pintar = (l) => l.replace(/@(\d)/g, (_, k) => hueco(Number(k), Number(k) === activo, puestas[Number(k)]));
  return (
    <div className="of" data-pieza={id}>
      <style>{CSS_OF}{css}</style>
      <Progreso total={IDENTIDADES.length} resultados={ronda.resultados} />
      <Escena mascota={<Gato tamano={70} animo={ronda.resuelto ? "feliz" : "quieta"} style={{ flex: "none" }} />} alto={96} style={{ justifyContent: "flex-start", gap: 6 }}>
        <div className="tr-ficha of-cae" key={it.id} data-escena>
          <p className="of-rotulo">Identidad {ronda.paso + 1} de {IDENTIDADES.length}</p>
          <p>{it.huecos.length === 1 ? "Falta una ficha." : `Faltan ${it.huecos.length} fichas.`}</p>
        </div>
        <Ilustrado id="tablero-magnetico" alto={56} className="gm-escena-obj" style={{ flex: "none", marginBottom: 20, maxWidth: 70, height: "auto" }} />
      </Escena>
      <div className="h10-tablero of-cae" key={"t" + it.id} role="group" aria-label={`Demostración de ${it.meta}`}>
        <p className="of-rotulo" style={{ color: TH.tenue }}>Demostrar</p>
        <div className="h10-meta"><Formula tex={it.meta} /></div>
        {it.lineas.map((l, k) => <div className="h10-linea" key={k} data-linea={k}><Formula tex={pintar(l)} /></div>)}
      </div>
      {!completo && (
        <>
          <h2 className="of-consigna">¿Qué ficha va en el hueco {activo + 1}?</h2>
          <div className="h10-fichas" role="group" aria-label="Fichas">
            {fichas.map((f) => (
              <button key={f} type="button" className="h10-ficha" data-ficha={f} data-marca={marcas[f]} disabled={fallosHueco >= 2} aria-label={FICHAS[f].nombre} onClick={() => poner(f)}><Formula tex={FICHAS[f].tex} /></button>
            ))}
          </div>
        </>
      )}
      <RetroOF estado={retro?.estado}>{retro?.texto}</RetroOF>
      {completo && (
        <>
          <h2 className="of-consigna">{it.pregunta}</h2>
          <div className="tr-elige tr-elige--1">
            <Elige key={"q" + it.id} etiqueta={it.pregunta} correcta={it.correcta} opciones={opc.map((k) => ({ id: k, texto: NOMBRES[k], retro: it.opciones[k] }))}
              onFallo={() => { setFallo(true); onFallo?.({ item: it.id, paso: "cual" }); }} onResuelta={({ ok, eleccion }) => ronda.anotar(it.id, ok && !fallo, eleccion)} />
          </div>
        </>
      )}
      <BotonSeguir ronda={{ ...ronda, seguir }} />
    </div>
  );
}
