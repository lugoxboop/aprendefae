/*
 * c1-fun-h02 · DE LA TABLA A LA GRÁFICA (Gen) — U2 las cuatro maneras de representar una
 * función. Fácil, 10 FP.
 *
 * Ingenio: la campaña mide su VENTAJA sobre el rival (puntos de diferencia, cifras de
 * ejemplo) semana a semana. Arriba hay cuatro VENTANAS (verbal, tabla, gráfica, fórmula): se
 * enciende la que Teo trae y la que el analista arma. En s1–s3 el analista ARRASTRA tres
 * puntos al plano desde la tabla, desde la frase y desde la fórmula; al quedar bien, la
 * gráfica se completa (la recta o la curva de la regla pasa por sus puntos). En s4 va al
 * revés: la gráfica está y falta una casilla de la tabla.
 * Errores del plan: «función = fórmula» (s1 y s2 no tienen fórmula y son funciones); ubicar
 * (y, x) (retro propia); leer la salida en el eje horizontal (s4, E-U3).
 * Progresión: tabla → frase con negativos → fórmula con cuadrado → gráfica a tabla.
 * Respaldo: traducir entre representaciones conectadas (Ainsworth, 2006); generar el punto
 * antes de verlo (Slamecka y Graf, 1978); señalización por color entrada/salida (Mayer).
 */
import { useState } from "react";
import BarraAccion from "../../../../src/materias/BarraAccion.jsx";
import Formula from "../../../../src/mate/Formula.jsx";
import { BotonSeguir, CSS_C1F, CSS_DG, CSS_EA, CSS_FL, CSS_OF, CSS_PR, Escena, PAPEL, Pizarra, Portada, PreguntaNumero, Progreso, RetroOF, TablaFn, Teo, useRonda, v } from "./comun-hacer.jsx";

const INI = { P1: { x: 6, y: -4 }, P2: { x: 5, y: -4 }, P3: { x: 4, y: -4 } };
export const DATOS = [
  { id: "s1", dada: "tabla", titulo: "La tabla de la encuestadora", pts: [{ x: 1, y: 2 }, { x: 2, y: 4 }, { x: 4, y: 5 }],
    linea: null, bien: "Tres semanas, tres puntos: la tabla y la gráfica dicen lo mismo." },
  { id: "s2", dada: "verbal", titulo: "Lo que dijo el jefe de campaña", frase: "«Empezamos 4 puntos abajo y recuperamos 2 por semana.» Ubica las semanas 0, 1 y 3.",
    pts: [{ x: 0, y: -4 }, { x: 1, y: -2 }, { x: 3, y: 2 }], linea: (t) => -4 + 2 * t,
    bien: "La frase también es la función: −4, −2, … y en la semana 3, 2." },
  { id: "s3", dada: "formula", titulo: "El modelo del equipo de datos", tex: "V(t) = t^2 - 2", frase: "Ubica las semanas 0, 1 y 2.",
    pts: [{ x: 0, y: -2 }, { x: 1, y: -1 }, { x: 2, y: 2 }], linea: (t) => t * t - 2,
    bien: "V(0) = −2, V(1) = −1, V(2) = 2: la curva pasa por los tres." },
];
const S4 = { id: "s4", titulo: "La gráfica del informe", pts: [{ x: 0, y: 1 }, { x: 1, y: 4 }, { x: 2, y: 5 }, { x: 3, y: 4 }, { x: 4, y: 1 }], pedida: 4,
  tipicos: [{ resp: "3", retro: "3 es la semana (entrada). La ventaja se lee en el eje vertical." }, { resp: "5", retro: "5 es la semana 2. Sube por t = 3 hasta la curva." }],
  bien: "En t = 3 la gráfica está a la altura 4: V(3) = 4." };
const VENT = [["verbal", "Verbal"], ["tabla", "Tabla"], ["grafica", "Gráfica"], ["formula", "Fórmula"]];
const TOTAL = DATOS.length + 1;

const CSS = `
.h02f-vent { display: grid; grid-template-columns: repeat(4, minmax(0,1fr)); gap: 5px; }
.h02f-vent span { text-align: center; padding: 6px 2px; border-radius: 10px; border: 1.5px solid #3A3F49; font: 700 12.5px/1.2 Geist, Inter, sans-serif; color: #8E94A0; background: #1B1E24; overflow-wrap: anywhere; }
.h02f-vent span[data-papel="dada"] { color: #0d1220; background: #F2C14E; border-color: #F2C14E; }
.h02f-vent span[data-papel="dada"]::before { content: "▶ "; }
.h02f-vent span[data-papel="armas"] { color: #F4F5F7; border: 2px dashed #6F86FF; }
.h02f-vent span[data-papel="armas"]::before { content: "✎ "; }
.h02f-tex { font-size: 22px; color: #F2C14E; margin: 2px 0; }
`;

const par = (p) => `(${v(p.x)}, ${v(p.y)})`;

export default function H02TablaGrafica({ pieza, terminar, onFallo }) {
  const id = pieza?.id ?? "c1-fun-h02-tabla-grafica";
  const [empezado, setEmpezado] = useState(false);
  const ronda = useRonda(TOTAL, terminar);
  const d = DATOS[ronda.paso] ?? null;
  const [pos, setPos] = useState(INI);
  const [ubicados, setUbicados] = useState(false);
  const [fallos, setFallos] = useState(0);
  const [retro, setRetro] = useState(null);
  const css = CSS_OF + CSS_EA + CSS_PR + CSS_DG + CSS_FL + CSS_C1F + CSS;

  if (!empezado) {
    return (
      <Portada id={id} css={css} onEmpezar={() => setEmpezado(true)}
        escena={<Escena izq={{ id: "rotafolio", alto: 96 }} mascota={<Teo tamano={160} style={{ flex: "none", margin: "0 -4px" }} />} der={{ id: "papel-milimetrado", alto: 84 }} alto={214} />}
        papel={PAPEL}
        contexto="La campaña mide su ventaja sobre el rival, en puntos, cada semana (cifras de ejemplo). Teo la trae en tabla, en frase o en fórmula."
        reto="Pasa cada función a la gráfica." />
    );
  }

  const ventanas = (dada, armas) => (
    <div className="h02f-vent" aria-label={`Te dan la ${dada}; armas la ${armas}`}>
      {VENT.map(([k, t]) => <span key={k} data-papel={k === dada ? "dada" : k === armas ? "armas" : undefined}>{t}</span>)}
    </div>
  );

  if (!d) {
    return (
      <div className="of" data-pieza={id}>
        <style>{css}</style>
        <Progreso total={TOTAL} resultados={ronda.resultados} />
        {ventanas("grafica", "tabla")}
        <Escena mascota={<Teo tamano={92} animo={ronda.resuelto ? "feliz" : "tranquila"} style={{ flex: "none" }} />} alto={112} style={{ justifyContent: "flex-start" }}>
          <div style={{ paddingBottom: 30, minWidth: 0, flex: 1 }}>
            <p className="of-rotulo">Semana a semana · {S4.titulo}</p>
            <p className="of-texto" style={{ fontSize: 14.5, marginTop: 4 }}>Ahora al revés: de la gráfica a la tabla.</p>
          </div>
        </Escena>
        <Pizarra x={[0, 6]} y={[-4, 8]} alto={250} rotuloX="t semanas" rotuloY="V" titulo="Gráfica de la ventaja V por semana t"
          curvas={[{ f: (t) => 1 + 4 * t - t * t, desde: 0, hasta: 4, color: "s", ancho: 2.5, guion: true }]}
          puntos={S4.pts.map((p, k) => ({ id: "q" + k, ...p, color: "s" }))}
          rectas={ronda.resuelto ? [{ vertical: 3, color: "#4FC9E0", ancho: 2, guion: true }] : []} />
        <div className="c1f-tarjeta" style={{ padding: "6px 10px" }}>
          <TablaFn rotX="t" rotY="V(t)" filas={[[0, 1], [1, 4], [2, 5], [3, ronda.resuelto ? 4 : "?"]]} titulo="Tabla de la ventaja con una casilla vacía en t = 3" />
        </div>
        <h2 className="of-consigna">¿Qué va en la casilla de t = 3?</h2>
        <PreguntaNumero pedida={S4.pedida} tipicos={S4.tipicos} retroBien={S4.bien} etiqueta="V(3)"
          onResuelta={({ ok, respuesta }) => ronda.anotar(S4.id, ok, respuesta)} onFallo={() => onFallo?.({ item: S4.id })} />
        <BotonSeguir ronda={ronda} />
      </div>
    );
  }

  function mover(k, p) { if (ubicados) return; setRetro(null); setPos((s) => ({ ...s, [k]: p })); }
  function comprobar() {
    const usados = new Set();
    for (const k of ["P1", "P2", "P3"]) {
      const p = pos[k];
      const meta = d.pts.findIndex((m, i) => !usados.has(i) && m.x === p.x && m.y === p.y);
      if (meta >= 0) { usados.add(meta); continue; }
      setFallos((f) => f + 1); onFallo?.({ item: d.id });
      const al = d.pts.find((m, i) => !usados.has(i) && m.x === p.y && m.y === p.x);
      if (al) { setRetro({ estado: "mal", texto: `${k} quedó en (salida, entrada). Primero la semana: ${par(al)}.` }); return; }
      const falta = d.pts.find((m, i) => !usados.has(i) && !["P1", "P2", "P3"].some((q) => pos[q].x === m.x && pos[q].y === m.y));
      setRetro({ estado: "mal", texto: falta ? `${k} está en ${par(p)}. Falta el punto de la semana ${v(falta.x)}.` : `${k} está en ${par(p)}: ese punto no es de la función.` });
      return;
    }
    setUbicados(true); setRetro({ estado: "bien", texto: d.bien });
    ronda.anotar(d.id, fallos === 0, "puntos");
  }
  function seguir() { setPos(INI); setUbicados(false); setFallos(0); setRetro(null); ronda.seguir(); }

  return (
    <div className="of" data-pieza={id}>
      <style>{css}</style>
      <Progreso total={TOTAL} resultados={ronda.resultados} />
      {ventanas(d.dada, "grafica")}
      <div className="c1f-dato of-cae" key={d.id}>
        <Teo tamano={70} animo={ubicados ? "feliz" : "tranquila"} style={{ flex: "none" }} />
        <div style={{ minWidth: 0 }}>
          <p className="of-rotulo">Semana a semana · {d.titulo}</p>
          {d.dada === "tabla" && <div className="c1f-tarjeta" style={{ padding: "2px 6px", marginTop: 6 }}><TablaFn rotX="t" rotY="V" filas={d.pts.map((p) => [p.x, p.y])} titulo="Tabla de la ventaja" /></div>}
          {d.tex && <p className="h02f-tex" aria-label={d.tex}><Formula tex={d.tex} /></p>}
          {d.frase && <p className="c1f-frase">{d.frase}</p>}
        </div>
      </div>
      <Pizarra x={[0, 6]} y={[-4, 8]} alto={270} rotuloX="t semanas" rotuloY="V"
        titulo={ubicados ? `Gráfica con los puntos ${d.pts.map(par).join(", ")}` : `Plano: arrastra P1, P2 y P3. Están en ${["P1", "P2", "P3"].map((k) => par(pos[k])).join(", ")}`}
        puntos={ubicados ? d.pts.map((p, k) => ({ id: "P" + (k + 1), ...p, color: "s", etiqueta: par(p), dx: 8, dy: -10 }))
          : ["P1", "P2", "P3"].map((k) => ({ id: k, ...pos[k], color: "k", etiqueta: k, nombre: "Punto " + k }))}
        arrastrables={ubicados ? [] : ["P1", "P2", "P3"]} onMover={mover}
        curvas={ubicados && d.linea ? [{ f: d.linea, desde: 0, hasta: 6, color: "s", ancho: 2.5, guion: true }] : []} />
      {!ubicados && (
        <>
          <h2 className="of-consigna">Arrastra P1, P2 y P3 a sus puntos.</h2>
          <RetroOF estado={retro?.estado}>{retro?.texto}</RetroOF>
          <BarraAccion><button type="button" className="of-boton of-boton--primario" onClick={comprobar} data-comprobar-puntos>Comprobar los puntos</button></BarraAccion>
        </>
      )}
      {ubicados && <RetroOF estado="bien">{retro?.texto}</RetroOF>}
      <BotonSeguir ronda={{ ...ronda, seguir }} />
    </div>
  );
}
