/*
 * pc-fc-h02 · EMPAREJA LA PARÁBOLA (Gen) — C2 qué hace cada coeficiente. Fácil, 10 FP.
 *
 * Ingenio: Teo pegó en el tablero tres parábolas del informe de ventas y se le cayeron las
 * etiquetas. El coordinador toca una fórmula y luego la curva (A, B o C) donde va; al
 * acertar, la etiqueta se pega junto a la letra. Tres tableros, uno por coeficiente:
 * r1 el SIGNO de a y el valor de c (corte con el eje y), r2 el TAMAÑO de |a| (angosta o
 * ancha), r3 el papel de b (corre el vértice de lado) con c fijo: las tres cortan en (0, 1).
 * Cada pareja equivocada tiene su porqué, leído en la gráfica (dónde corta, hacia dónde
 * abre, cuánto vale en x = 1).
 * Errores del plan: creer que c mueve la parábola de lado (E-C2, r3); creer que b sola sube
 * el vértice (r3).
 * Respaldo: representaciones enlazadas con el mismo color por coeficiente (Ainsworth,
 * 2006); comparar casos que difieren en un solo rasgo (variación contrastada, Marton).
 */
import { useState } from "react";
import Formula from "../../../../src/mate/Formula.jsx";
import { BotonSeguir, CSS_DG, CSS_EA, CSS_FC, CSS_FL, CSS_OF, CSS_PR, Escena, Pizarra, Portada, Progreso, RetroOF, Teo, barajar, cuad, texCuad, useRonda } from "./comun/parabolas.jsx";

/* Estilo de cada curva: color + trazo (nunca solo color) */
const ESTILO = {
  A: { color: "#B9A4FF", ancho: 3, guion: false, muestra: "continua" },
  B: { color: "#F4F5F7", ancho: 3, guion: true, muestra: "a guiones" },
  C: { color: "#7FD3B8", ancho: 7, guion: false, opacidad: 0.6, muestra: "gruesa" },
};
export const TABLEROS = [
  { id: "r1", tema: "signo de a y valor de c", vista: { x: [-3, 3], y: [-4, 6], my: 2 },
    curvas: [
      { letra: "A", q: { a: 1, b: 0, c: 2 }, en: 1.6, retro: { B: "x² + 2 abre hacia arriba: a = 1 es positivo.", C: "Esa corta el eje y en −2; con c = 2 corta en 2." } },
      { letra: "B", q: { a: -1, b: 0, c: 3 }, en: -1.5, retro: { A: "a = −1: abre hacia abajo. Solo una curva lo hace.", C: "a = −1: abre hacia abajo. Solo una curva lo hace." } },
      { letra: "C", q: { a: 1, b: 0, c: -2 }, en: 2.2, retro: { A: "Esa corta el eje y en 2; con c = −2 corta en −2.", B: "x² − 2 abre hacia arriba: a = 1 es positivo." } },
    ], cierre: "a decide hacia dónde abre; c, dónde corta el eje y." },
  { id: "r2", tema: "tamaño de a", vista: { x: [-3, 3], y: [-1, 9], my: 1 },
    curvas: [
      { letra: "A", q: { a: 3, b: 0, c: 0 }, en: 1.4, retro: { B: "|a| = 3 es grande: sube rápido, la curva es angosta.", C: "Mira x = 1: 3x² vale 3, no 1." } },
      { letra: "B", q: { a: 1 / 3, b: 0, c: 0 }, en: 2.7, retro: { A: "|a| = ⅓ es pequeño: sube despacio, la curva es ancha.", C: "Mira x = 3: ⅓x² vale 3, no 9." } },
      { letra: "C", q: { a: 1, b: 0, c: 0 }, en: -2.2, retro: { A: "En x = 1, x² vale 1; esa curva vale 3.", B: "En x = 3, x² vale 9; esa curva vale 3." } },
    ], cierre: "Mientras más grande |a|, más angosta la parábola." },
  { id: "r3", tema: "qué hace b", vista: { x: [-5, 5], y: [-4, 6], my: 2 },
    curvas: [
      { letra: "A", q: { a: 1, b: 0, c: 1 }, en: 1.9, retro: { B: "Sin b, el vértice queda sobre el eje y, en x = 0.", C: "Sin b, el vértice queda sobre el eje y, en x = 0." } },
      { letra: "B", q: { a: 1, b: -4, c: 1 }, en: 4.2, retro: { A: "Con b = −4 el vértice se corre: h = 4/2 = 2.", C: "h = −(−4)/2 = 2: el vértice va a la derecha." } },
      { letra: "C", q: { a: 1, b: 4, c: 1 }, en: -4.2, retro: { A: "Con b = 4 el vértice se corre: h = −4/2 = −2.", B: "h = −4/2 = −2: el vértice va a la izquierda." } },
    ], cierre: "Las tres cortan en (0, 1): c no corre la curva de lado; b sí (E-C2)." },
];

const CSS = `
.h02-fichas { display: flex; flex-wrap: wrap; gap: 8px; justify-content: center; margin: 8px 0 6px; }
.h02-ficha { min-height: 48px; padding: 6px 12px; border-radius: 10px; border: 2px solid #565C66; background: #232733; color: #F4F5F7; font-size: 18px; cursor: pointer; touch-action: manipulation; box-shadow: 0 4px 0 #0b0e16; transition: transform 160ms, box-shadow 160ms; }
.h02-ficha[aria-pressed="true"] { border-color: #6F86FF; transform: translateY(-3px); box-shadow: 0 7px 0 #6F86FF; }
.h02-ficha:disabled { opacity: .35; cursor: default; box-shadow: none; }
.h02-letras { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 8px; }
.h02-letra { display: grid; gap: 4px; justify-items: center; min-height: 74px; padding: 6px 4px; border-radius: 12px; border: 2px dashed #3A3F49; background: #1B1E24; color: #F4F5F7; cursor: pointer; touch-action: manipulation; font: 800 20px/1 "Geist Mono", monospace; }
.h02-letra:disabled { cursor: default; }
.h02-letra[data-pegada="1"] { border-style: solid; border-color: #4FC2B2; background: rgba(79,194,178,.1); }
.h02-letra[data-mal="1"] { border-color: #F28B6A; animation: fl-tiembla 120ms linear 4; }
.h02-letra small { font: 600 11px/1.2 "Geist Mono", monospace; color: #B6BBC5; }
.h02-letra .h02-pegada { font-size: 13px; font-weight: 400; white-space: nowrap; background: #232733; border-radius: 6px; padding: 2px 4px; }
.h02-tema { display: inline-block; padding: 2px 8px; border-radius: 6px; background: #1c2a5c; color: #F6F1E7; font: 700 11.5px/1.3 "Geist Mono", monospace; text-transform: uppercase; letter-spacing: .05em; }
`;

function Muestra({ letra }) {
  const e = ESTILO[letra];
  return <svg width="46" height="10" aria-hidden="true"><line x1="2" y1="5" x2="44" y2="5" stroke={e.color} strokeWidth={Math.min(e.ancho, 6)} strokeDasharray={e.guion ? "6 5" : undefined} opacity={e.opacidad ?? 1} strokeLinecap="round" /></svg>;
}

export default function H02EmparejaParabola({ pieza, terminar, onFallo }) {
  const id = pieza?.id ?? "pc-fc-h02-empareja-parabola";
  const [empezado, setEmpezado] = useState(false);
  const ronda = useRonda(TABLEROS.length, terminar);
  const tb = TABLEROS[ronda.paso];
  const [fichas, setFichas] = useState(() => barajar(TABLEROS[0].curvas.map((c) => c.letra)));
  const [elegida, setElegida] = useState(null);
  const [pegadas, setPegadas] = useState({});
  const [mal, setMal] = useState(null);
  const [retro, setRetro] = useState(null);
  const [limpio, setLimpio] = useState(true);
  const css = CSS_EA + CSS_PR + CSS_DG + CSS_FL + CSS_FC + CSS;

  if (!empezado) {
    return (
      <Portada id={id} css={css} onEmpezar={() => setEmpezado(true)}
        escena={<Escena izq={{ id: "tablero-corcho", alto: 92 }} mascota={<Teo tamano={160} style={{ flex: "none", margin: "0 -4px" }} />} der={{ id: "chinche", alto: 44 }} alto={214} />}
        papel="coordinador de logística de la delegación"
        contexto="Teo pegó en el tablero tres parábolas del informe de ventas y se le cayeron las etiquetas con sus fórmulas."
        reto="Devuelve cada fórmula a su curva." />
    );
  }
  const curva = (l) => tb.curvas.find((c) => c.letra === l);
  function pegar(letra) {
    if (!elegida || pegadas[letra] || ronda.resuelto) return;
    if (letra === elegida) {
      const nuevas = { ...pegadas, [letra]: elegida };
      setPegadas(nuevas); setElegida(null); setMal(null);
      const listo = Object.keys(nuevas).length === tb.curvas.length;
      setRetro({ estado: "bien", texto: listo ? tb.cierre : "Esa es. Sigue con otra fórmula." });
      if (listo) ronda.anotar(tb.id, limpio, "emparejó las tres");
      return;
    }
    setLimpio(false); onFallo?.({ item: tb.id });
    setMal(letra); setTimeout(() => setMal(null), 600);
    setRetro({ estado: "mal", texto: curva(elegida).retro[letra] });
  }
  function seguir() {
    const sig = TABLEROS[ronda.paso + 1];
    if (sig) setFichas(barajar(sig.curvas.map((c) => c.letra)));
    setElegida(null); setPegadas({}); setRetro(null); setLimpio(true); ronda.seguir();
  }
  const v = tb.vista;
  const curvas = tb.curvas.map((c) => ({ f: cuad(c.q), color: ESTILO[c.letra].color, guion: ESTILO[c.letra].guion, ancho: ESTILO[c.letra].ancho, opacidad: ESTILO[c.letra].opacidad }));
  const puntos = tb.curvas.map((c) => ({ id: c.letra, x: c.en, y: cuad(c.q)(c.en), color: ESTILO[c.letra].color, etiqueta: c.letra, dx: c.en > 0 ? 10 : -22, dy: 4 }));

  return (
    <div className="of" data-pieza={id}>
      <style>{CSS_OF}{css}</style>
      <Progreso total={TABLEROS.length} resultados={ronda.resultados} />
      <Escena mascota={<Teo tamano={92} animo={ronda.resuelto ? "feliz" : "tranquila"} style={{ flex: "none" }} />} alto={112} style={{ justifyContent: "flex-start" }}>
        <div style={{ paddingBottom: 26, minWidth: 0, flex: 1 }}>
          <p className="of-rotulo">Tablero {ronda.paso + 1} de {TABLEROS.length}</p>
          <span className="h02-tema">{tb.tema}</span>
        </div>
      </Escena>
      <Pizarra key={tb.id} x={v.x} y={v.y} marcas={1} marcasY={v.my} alto={240} titulo={`Tres parábolas: A continua, B a guiones, C gruesa (${tb.tema})`} curvas={curvas} puntos={puntos} />
      <h2 className="of-consigna">{elegida ? "Ahora toca su curva: A, B o C." : "Toca una fórmula."}</h2>
      <div className="h02-fichas" role="group" aria-label="Fórmulas sueltas">
        {fichas.map((l) => (
          <button key={tb.id + l} type="button" className="h02-ficha" aria-pressed={elegida === l} disabled={!!pegadas[l] || ronda.resuelto} data-ficha={l}
            onClick={() => { setElegida(elegida === l ? null : l); setRetro(null); }}>
            <Formula tex={texCuad(curva(l).q, "")} />
          </button>
        ))}
      </div>
      <div className="h02-letras" role="group" aria-label="Curvas del tablero">
        {tb.curvas.map((c) => (
          <button key={tb.id + "l" + c.letra} type="button" className="h02-letra" disabled={!elegida || !!pegadas[c.letra] || ronda.resuelto}
            data-pegada={pegadas[c.letra] ? "1" : undefined} data-mal={mal === c.letra ? "1" : undefined} data-curva={c.letra} onClick={() => pegar(c.letra)}
            aria-label={`Curva ${c.letra}, ${ESTILO[c.letra].muestra}${pegadas[c.letra] ? ": ya tiene su fórmula" : ""}`}>
            {c.letra}
            <Muestra letra={c.letra} />
            {pegadas[c.letra] ? <span className="h02-pegada"><Formula tex={texCuad(c.q, "")} /></span> : <small>{ESTILO[c.letra].muestra}</small>}
          </button>
        ))}
      </div>
      <RetroOF estado={retro?.estado}>{retro?.texto}</RetroOF>
      <BotonSeguir ronda={{ ...ronda, seguir }} />
    </div>
  );
}
