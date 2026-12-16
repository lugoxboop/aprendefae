/*
 * pc-ec-h10 · PLANTEA Y RESUELVE (Gen) — Q13 plantear una ecuación desde un problema. Difícil.
 *
 * Ingenio: estilo Saber Pro. Teo trae cuatro problemas de la cumbre (los del
 * plan: presupuesto, interés, salón, mezcla). Con la incógnita ya nombrada, el
 * analista ARMA la ecuación llevando fichas a los dos platos de la balanza del
 * panda (izquierda y derecha); cada ficha equivocada tiene su retro (la mala
 * traducción típica: «2(x + 15)», «x + (x + 3)», «20x + 30x»). Con la ecuación
 * bien armada, la resuelve y RESPONDE EN EL CONTEXTO (con unidad); en el salón,
 * −8 resuelve la ecuación pero no es un ancho (E-Q9).
 * Retirada (M4): p1 trae la pista «lo que se gasta = lo que hay»; p2–p4 sin pista.
 * Respaldo: traducir antes de calcular (plan Q13); Renkl y Atkinson (2003);
 * la balanza da continuidad al modelo de igualdad del tema (B0).
 */
import { useState } from "react";
import Formula from "../../../../src/mate/Formula.jsx";
import { CSS_OF, Ilustrado, Portada, PreguntaNumero, Progreso, RetroOF, Teo, barajar } from "./comun/oficina.jsx";
import { BotonSeguir, CSS_EA, useRonda } from "./comun/presupuesto.jsx";
import { Balanza, CSS_BZ } from "./comun/balanza.jsx";

/* fichas: { id, tex, lado: "izq"|"der"|null (null = no va), retro }. */
export const PROBLEMAS = [
  { id: "p1", titulo: "¿Cuántos días alcanza?", objeto: "bolsa-dinero",
    texto: "La oficina tiene 47 millones para la cumbre. Ya gastó 15 en tiquetes y cada día cuesta 2 millones. ¿Cuántos días alcanza?",
    incognita: "x = número de días", pista: "Pista: lo que se gasta = lo que hay.",
    fichas: [
      { id: "a", tex: "2x+15", lado: "izq" },
      { id: "b", tex: "2(x+15)", retro: "Los 15 de tiquetes se pagan una vez; no se multiplican por días." },
      { id: "c", tex: "15x+2", retro: "Al revés: 2 es por día (2x) y 15 es fijo." },
      { id: "d", tex: "47", lado: "der" },
      { id: "e", tex: "2x", retro: "2x es solo lo de los días; faltan los 15 ya gastados." },
    ],
    pregunta: "¿Cuántos días alcanza?", unidad: "días", resp: 16,
    tipicos: [{ resp: "17/2", retro: "Ese sale de 2(x + 15) = 47. Los 15 no van por día." }, { resp: "31/2", retro: "47 − 15 = 32, no 31." }],
    bien: "16 días: 2 · 16 + 15 = 47." },
  { id: "p2", titulo: "¿Qué tasa hace falta?", objeto: "caja-fuerte",
    texto: "Teo invierte 60 millones a interés simple durante 3 años y quiere ganar 9 millones de interés. ¿Qué tasa anual necesita?",
    incognita: "x = tasa anual (en decimal)",
    fichas: [
      { id: "a", tex: "60\\cdot 3\\cdot x", lado: "izq" },
      { id: "b", tex: "60+3x", retro: "El interés simple multiplica: I = P · r · t." },
      { id: "c", tex: "9\\cdot 3\\cdot x", retro: "9 es el interés que se busca; lo invertido es 60." },
      { id: "d", tex: "9", lado: "der" },
      { id: "e", tex: "60", retro: "60 es lo invertido; el interés que se quiere es 9." },
    ],
    pregunta: "¿Qué tasa necesita? (en decimal)", unidad: "", resp: "1/20",
    tipicos: [{ resp: "20", retro: "Al revés: 9 ÷ 180, no 180 ÷ 9." }, { resp: "3", retro: "Se divide entre 60 · 3 = 180." }],
    bien: "0,05, es decir 5 % anual: 60 · 3 · 0,05 = 9." },
  { id: "p3", titulo: "El ancho del salón", objeto: "plano-planta",
    texto: "El salón de la cumbre es un rectángulo de 40 m². El largo mide 3 m más que el ancho. ¿Cuánto mide el ancho?",
    incognita: "x = ancho del salón (m)",
    fichas: [
      { id: "a", tex: "x(x+3)", lado: "izq" },
      { id: "b", tex: "x+(x+3)", retro: "Sumar es para el borde; el área es largo × ancho." },
      { id: "c", tex: "2x+2(x+3)", retro: "Ese es el perímetro; 40 m² es área: largo × ancho." },
      { id: "d", tex: "40", lado: "der" },
      { id: "e", tex: "20", retro: "20 sería la mitad; el área completa es 40." },
    ],
    pregunta: "¿Cuánto mide el ancho? (m)", unidad: "m", resp: 5,
    tipicos: [{ resp: "-8", retro: "−8 resuelve x² + 3x = 40, pero un ancho no es negativo." }, { resp: "8", retro: "8 · 11 = 88. Revisa: (x + 8)(x − 5) = 0." }],
    bien: "5 m: 5 · 8 = 40. El −8 se descarta: no hay anchos negativos." },
  { id: "p4", titulo: "La mezcla de café", objeto: "granos-cafe",
    texto: "Para la cumbre se mezclan 10 kg de café: uno de 20 mil pesos el kilo y otro de 30 mil. La mezcla vale 240 mil. ¿Cuántos kilos del de 20 mil?",
    incognita: "x = kilos del café de 20 mil",
    fichas: [
      { id: "a", tex: "20x+30(10-x)", lado: "izq" },
      { id: "b", tex: "20x+30x", retro: "Si x es del de 20, del otro hay 10 − x kilos." },
      { id: "c", tex: "20x+30\\cdot 10", retro: "Del de 30 no hay 10 kilos: hay 10 − x." },
      { id: "d", tex: "240", lado: "der" },
      { id: "e", tex: "24", retro: "240 mil es el valor de toda la mezcla; 24 es el precio por kilo." },
    ],
    pregunta: "¿Cuántos kilos del de 20 mil?", unidad: "kg", resp: 6,
    tipicos: [{ resp: "4", retro: "4 kg es del de 30 mil (10 − 6). Pide el de 20." }, { resp: "12", retro: "12 kg pasa de los 10 kg de la mezcla." }],
    bien: "6 kg del de 20 mil y 4 del de 30: 120 + 120 = 240." },
];

const CSS = `
.h10-prob { margin: 0; padding: 12px 14px; border-radius: 12px; background: #F6F1E7; color: #121418; font-size: 16px; line-height: 1.45; box-shadow: 0 8px 18px rgba(0,0,0,.3); }
.h10-inc { display: inline-block; margin-top: 8px; padding: 3px 10px; border-radius: 8px; border: 2px solid #0b7d93; color: #0b7d93; font: 700 14px/1.3 Geist, sans-serif; background: #e2f6fa; }
.h10-fichas { display: flex; flex-wrap: wrap; justify-content: center; gap: 8px; }
.h10-ficha { min-height: 50px; min-width: 64px; padding: 6px 12px; border-radius: 12px; border: 2px solid #F2C14E; background: #2a2417; color: #F4F5F7; cursor: pointer; font-size: 18px; touch-action: manipulation; }
.h10-ficha .katex { color: #FBE3A1; }
.h10-ficha:disabled { opacity: .35; cursor: default; }
.h10-ficha[data-mala="1"] { border-color: #F28B6A; border-style: dashed; }
`;

export default function H10PlanteaResuelve({ pieza, terminar, onFallo }) {
  const [empezado, setEmpezado] = useState(false);
  const ronda = useRonda(PROBLEMAS.length, terminar);
  const id = pieza?.id ?? "pc-ec-h10-plantea-resuelve";
  const [platos, setPlatos] = useState({ izq: null, der: null });
  const [malas, setMalas] = useState([]);
  const [armada, setArmada] = useState(false);
  const [retro, setRetro] = useState(null);
  const [fichas, setFichas] = useState(() => barajar(PROBLEMAS[0].fichas));

  if (!empezado) {
    return (
      <Portada id={id} css={CSS_EA + CSS_BZ + CSS} onEmpezar={() => setEmpezado(true)}
        escena={
          <div className="of-escena of-escena--piso" data-escena style={{ display: "flex", alignItems: "flex-end", justifyContent: "center", padding: "12px 6px 0", minHeight: 210 }}>
            <Ilustrado id="carpeta-documento" alto={80} style={{ flex: "none", marginBottom: 22 }} />
            <Teo tamano={165} style={{ flex: "none", margin: "0 -4px" }} />
            <Ilustrado id="granos-cafe" alto={70} style={{ flex: "none", marginBottom: 24 }} />
          </div>
        }
        papel="analista de presupuestos de la cumbre"
        contexto="Teo trae cuatro problemas de la cumbre en palabras. Cinco pasos: leer, nombrar la incógnita con x, traducir a una ecuación, resolver y responder con unidad."
        reto="Arma la ecuación en la balanza y responde." />
    );
  }

  const pr = PROBLEMAS[ronda.paso];
  const tex = (fid) => pr.fichas.find((f) => f.id === fid)?.tex;

  function poner(f) {
    if (armada) return;
    if (!f.lado) {
      setMalas((m) => [...m, f.id]); onFallo?.({ item: pr.id, ficha: f.id });
      setRetro({ estado: "mal", texto: f.retro }); return;
    }
    const nuevos = { ...platos, [f.lado]: f.id };
    setPlatos(nuevos);
    setRetro({ estado: "bien", texto: f.lado === "izq" ? "Esa traduce lo que se calcula con x." : "Ese es el total que da el problema." });
    if (nuevos.izq && nuevos.der) { setArmada(true); setRetro({ estado: "bien", texto: "Ecuación armada. Ahora resuelve y responde." }); }
  }
  function seguir() {
    const sig = PROBLEMAS[ronda.paso + 1];
    if (sig) setFichas(barajar(sig.fichas));
    setPlatos({ izq: null, der: null }); setMalas([]); setArmada(false); setRetro(null); ronda.seguir();
  }

  return (
    <div className="of" data-pieza={id}>
      <style>{CSS_OF}{CSS_EA}{CSS_BZ}{CSS}</style>
      <Progreso total={PROBLEMAS.length} resultados={ronda.resultados} />
      <div className="of-escena" data-escena style={{ display: "flex", alignItems: "flex-end", gap: 6, padding: "8px 10px 0" }} key={pr.id}>
        <Teo tamano={92} animo={ronda.resuelto ? "feliz" : "tranquila"} style={{ flex: "none" }} />
        <div style={{ paddingBottom: 14, flex: 1, minWidth: 0 }}><p className="of-rotulo">Problema {ronda.paso + 1} de {PROBLEMAS.length}</p><p className="of-texto" style={{ fontSize: 15, marginTop: 4 }}>{pr.titulo} (cifras inventadas)</p></div>
        <Ilustrado id={pr.objeto} alto={70} style={{ flex: "none", marginBottom: 14 }} />
      </div>
      <div className="h10-prob">
        {pr.texto}
        <div><span className="h10-inc">Nombrar: {pr.incognita}</span></div>
      </div>
      <div className="of-escena" style={{ padding: "10px 6px 4px" }}>
        <Balanza izq={platos.izq ? tex(platos.izq) : "\\square"} der={platos.der ? tex(platos.der) : "\\square"} nivel={armada ? true : null}
          etiqueta={`Plato izquierdo: ${platos.izq ? tex(platos.izq) : "vacío"}. Plato derecho: ${platos.der ? tex(platos.der) : "vacío"}.`} />
      </div>
      {!armada && (
        <>
          <h2 className="of-consigna">Traducir: lleva una ficha a cada plato.</h2>
          {pr.pista && <p className="of-texto--2" style={{ margin: 0 }}>{pr.pista}</p>}
          <div className="h10-fichas" role="group" aria-label="Fichas">
            {fichas.map((f) => (
              <button key={f.id} type="button" className="h10-ficha" data-ficha={f.id} data-mala={malas.includes(f.id) ? "1" : undefined}
                disabled={malas.includes(f.id) || platos.izq === f.id || platos.der === f.id} onClick={() => poner(f)}>
                <Formula tex={f.tex} />
              </button>
            ))}
          </div>
        </>
      )}
      <RetroOF estado={retro?.estado}>{retro?.texto}</RetroOF>
      {armada && (
        <>
          {!ronda.resuelto && <h2 className="of-consigna">{pr.pregunta}</h2>}
          <PreguntaNumero key={"q" + pr.id} pedida={pr.resp} tipicos={pr.tipicos} retroBien={pr.bien} etiqueta={pr.pregunta}
            prefijo={pr.unidad ? null : <span style={{ font: "700 20px/1 Geist Mono, monospace", color: "#4FC9E0", whiteSpace: "nowrap" }}>x =</span>}
            onResuelta={({ ok, respuesta }) => ronda.anotar(pr.id, ok && malas.length === 0, `${respuesta} ${pr.unidad}`.trim())} onFallo={() => onFallo?.({ item: pr.id, paso: "respuesta" })} />
          {pr.unidad && !ronda.resuelto && <p className="of-texto--2" style={{ margin: 0, textAlign: "center" }}>Escribe solo el número; la unidad es {pr.unidad}.</p>}
        </>
      )}
      <BotonSeguir ronda={{ ...ronda, seguir }} />
    </div>
  );
}
