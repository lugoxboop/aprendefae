/*
 * pc-de-h07 · ¿AL MENOS O A LO SUMO? (Gen) — D7 traducir frases. Fácil, 10 FP.
 * La ÚNICA pieza A-B-C-D del tema (1 de 12), y la que va al caso del día y a la sala.
 *
 * Ingenio: cinco reglas del reglamento de la cumbre, cada una con una frase de tope.
 * El coordinador elige la desigualdad; la recta la DIBUJA en el acto (franja violeta a
 * trazos si es la equivocada, cian si es la buena) y el gato prueba justo el número de la
 * frontera («¿80 personas cumple?»): ahí se decide ≤ contra <. Incluye las frases con
 * negación del plan («no más de» = ≤, «no menos de» = ≥).
 * Error del plan: E-D8 («al menos 12» como ≤ 12).
 * Respaldo: práctica de recuperación con retro inmediata y específica (Shute, 2008);
 * contraejemplos en la frontera (plan D7, FI con contraejemplos).
 */
import { useState } from "react";
import Formula from "../../../../src/mate/Formula.jsx";
import { BotonSeguir, CSS_DG, CSS_EA, CSS_OF, CSS_PR, Elige, Escena, Portada, Progreso, RectaConjunto, T, Teo, barajar, leer, useRonda } from "./comun/intervalos.jsx";

const opc = (v, k) => [
  { id: "≤", tex: `${v} \\le ${k}`, txt: `${v} ≤ ${k}`, int: `(-∞,${k}]` }, { id: "≥", tex: `${v} \\ge ${k}`, txt: `${v} ≥ ${k}`, int: `[${k},∞)` },
  { id: "<", tex: `${v} < ${k}`, txt: `${v} < ${k}`, int: `(-∞,${k})` }, { id: ">", tex: `${v} > ${k}`, txt: `${v} > ${k}`, int: `(${k},∞)` },
];
export const REGLAS = [
  { id: "a1", objeto: "salon-comunal", titulo: "Aforo del salón", regla: "El salón admite", frase: "a lo sumo", resto: "80 personas.", v: "p", k: 80, ok: "≤", min: 60, max: 100, rot: [60, 70, 80, 90, 100],
    retro: { "≤": "80 personas sí caben; 81 ya no.", "≥": "«A lo sumo» es un techo, no un piso.", "<": "Con 80 justas se cumple: lleva el igual.", ">": "Eso sería más de 80: al revés." },
    frontera: "¿80 personas cumple? Sí: «a lo sumo 80» incluye el 80." },
  { id: "a2", objeto: "urna-vidrio", titulo: "Votos para aprobar", regla: "Una propuesta pasa con", frase: "al menos", resto: "12 votos.", v: "v", k: 12, ok: "≥", min: 0, max: 24, rot: [0, 4, 8, 12, 16, 20, 24],
    retro: { "≥": "12 votos alcanzan, y más también.", "≤": "«Al menos 12» es un piso: 12 o más.", ">": "Con 12 justos ya pasa: lleva el igual.", "<": "Con menos de 12 no pasa: al revés." },
    frontera: "¿12 votos cumple? Sí: «al menos 12» incluye el 12." },
  { id: "a3", objeto: "pantalla-salidas", titulo: "Retraso del vuelo", regla: "El seguro paga si el vuelo se retrasa", frase: "más de", resto: "3 horas.", v: "r", k: 3, ok: ">", min: 0, max: 6, rot: [0, 1, 2, 3, 4, 5, 6],
    retro: { ">": "3 horas justas no bastan; cualquier retraso mayor, sí.", "≥": "«Más de 3» no incluye el 3.", "<": "Paga con retrasos grandes, no pequeños.", "≤": "Al revés, y sin el igual." },
    frontera: "¿3 horas justas cumple? No: «más de 3» deja fuera el 3." },
  { id: "a4", objeto: "credencial", titulo: "Edad de los delegados", regla: "Cada delegado debe tener", frase: "no menos de", resto: "18 años.", v: "e", k: 18, ok: "≥", min: 10, max: 26, rot: [10, 14, 18, 22, 26],
    retro: { "≥": "«No menos de 18» = 18 o más.", "<": "«No menos de» niega el «menos»: es ≥.", "≤": "Eso es «no más de». Aquí es un piso.", ">": "Con 18 justos se cumple: lleva el igual." },
    frontera: "¿18 años cumple? Sí: «no menos de 18» incluye el 18." },
  { id: "a5", objeto: "maleta", titulo: "Peso de la maleta", regla: "La maleta de mano debe pesar", frase: "no más de", resto: "10 kg.", v: "m", k: 10, ok: "≤", min: 4, max: 16, rot: [4, 6, 8, 10, 12, 14, 16],
    retro: { "≤": "«No más de 10» = 10 o menos.", ">": "«No más de» niega el «más»: es ≤.", "≥": "Eso es «no menos de». Aquí es un techo.", "<": "Con 10 justos se cumple: lleva el igual." },
    frontera: "¿10 kg cumple? Sí: «no más de 10» incluye el 10." },
];

const CSS = `
.h07-regla { margin: 0; font-size: 17px; line-height: 1.45; }
.h07-regla mark { background: rgba(242,193,78,.22); color: #F2C14E; border-radius: 5px; padding: 0 4px; font-weight: 700; }
.h07-ops .pr-elige { grid-template-columns: 1fr 1fr; }
.h07-ops .pr-elige button { text-align: center; font-size: 20px; min-height: 56px; }
.h07-ops .pr-elige .of-retro, .h07-ops .pr-elige [role="status"] { grid-column: 1 / -1; }
.h07-elegida { font: 600 13px/1.2 "Geist Mono", monospace; color: #B6BBC5; margin: 0 6px; }
`;

export default function H07AlMenosALoSumo({ pieza, terminar, onFallo }) {
  const id = pieza?.id ?? "pc-de-h07-al-menos-a-lo-sumo";
  const [empezado, setEmpezado] = useState(false);
  const ronda = useRonda(REGLAS.length, terminar);
  const r = REGLAS[ronda.paso];
  const [vista, setVista] = useState(null);
  const [opciones, setOpciones] = useState(() => barajar(opc(REGLAS[0].v, REGLAS[0].k)));

  if (!empezado) {
    return (
      <Portada id={id} css={CSS_EA + CSS_PR + CSS_DG + CSS} onEmpezar={() => setEmpezado(true)}
        escena={<Escena izq={{ id: "salon-comunal", alto: 90 }} mascota={<Teo tamano={160} style={{ flex: "none", margin: "0 -4px" }} />} der={{ id: "maleta", alto: 80 }} alto={214} />}
        papel="coordinador de logística de la delegación"
        contexto="El reglamento de la cumbre pone topes con frases: «a lo sumo», «al menos», «más de», «no menos de». Cada frase es un signo."
        reto="Elige la desigualdad que dice cada regla." />
    );
  }
  function seguir() { const sig = REGLAS[ronda.paso + 1]; if (sig) setOpciones(barajar(opc(sig.v, sig.k))); setVista(null); ronda.seguir(); }
  const elegida = vista ? opc(r.v, r.k).find((o) => o.id === vista) : null;
  const buena = opc(r.v, r.k).find((o) => o.id === r.ok);

  return (
    <div className="of" data-pieza={id}>
      <style>{CSS_OF}{CSS_EA}{CSS_PR}{CSS_DG}{CSS}</style>
      <Progreso total={REGLAS.length} resultados={ronda.resultados} />
      <Escena mascota={<Teo tamano={100} animo={ronda.resuelto ? "feliz" : "tranquila"} style={{ flex: "none" }} />} der={{ id: r.objeto, alto: 70, abajo: 24 }} alto={124} style={{ justifyContent: "flex-start" }}>
        <div style={{ paddingBottom: 30, flex: 1 }}><p className="of-rotulo">Regla {ronda.paso + 1} · {r.titulo}</p><p className="of-texto" style={{ fontSize: 14.5, marginTop: 4 }}>Cifras inventadas.</p></div>
      </Escena>
      <div className="dg-pizarra of-cae" key={r.id} data-escena style={{ display: "grid", gap: 6, padding: 12 }}>
        <p className="h07-regla">{r.regla} <mark>{r.frase}</mark> {r.resto}</p>
        <p className="h07-elegida">{elegida ? <>Dibujo de <Formula tex={elegida.tex} />{elegida.id === r.ok ? " ✓" : " ✗"}</> : "Elige y la recta la dibuja."}</p>
        <RectaConjunto min={r.min} max={r.max} rotulos={r.rot}
          partes={ronda.resuelto ? leer(buena.int).partes : []}
          extra={elegida && elegida.id !== r.ok && !ronda.resuelto ? leer(elegida.int).partes : []} />
      </div>
      {!ronda.resuelto && <h2 className="of-consigna">¿Qué desigualdad dice la regla?</h2>}
      <div className="h07-ops">
        <Elige key={r.id} etiqueta="Las desigualdades" correcta={r.ok}
          opciones={opciones.map((o) => ({ id: o.id, texto: o.txt, retro: r.retro[o.id] }))}
          onResuelta={({ ok, eleccion }) => { setVista(r.ok); ronda.anotar(r.id, ok, eleccion); }}
          onFallo={(eleccion) => { setVista(eleccion); onFallo?.({ item: r.id }); }} />
      </div>
      {ronda.resuelto && (
        <div className="ea-comprueba of-cae" data-comprueba>
          <span aria-hidden="true" style={{ font: "800 26px/1 Geist Mono, monospace", color: T.cte, padding: "0 6px" }}>{r.k}</span>
          <p className="of-texto" style={{ fontSize: 15 }}>{r.frontera}</p>
        </div>
      )}
      <BotonSeguir ronda={{ ...ronda, seguir }} />
    </div>
  );
}
