/*
 * pro-de-h06 · ARREGLA LA PREGUNTA (Gen) — DE6 límites y cuidados, con E-DE6. Difícil, 50 FP.
 *
 * Ingenio: Altomira arma su mini-Delphi sobre el café al 2035 y el pasante redactó el cuestionario.
 * Godet pide preguntas precisas, cuantificables e independientes. En la MISMA hoja hay tres preguntas
 * malas. En cada ronda el analista 1) toca la mala que se pide y 2) la rehace eligiendo fichas; la
 * pregunta nueva se escribe en la hoja (borde violeta, ✎) y se enciende la regla que cumple. Cuando
 * las tres están arregladas, el cuestionario sale por fin hacia los cubículos de los expertos.
 * Gancho visual: la hoja del cuestionario que se reescribe en su sitio y despega hacia el panel.
 * Progresión: la doble (se ve) → la vaga (hay que pensar qué es medible) → la dependiente (la más
 * sutil: una pregunta que solo se responde sabiendo otra respuesta).
 * Respaldo: encontrar y corregir el error (Große y Renkl, 2007) y generación de la versión correcta
 * entre opciones cercanas (Slamecka y Graf, 1978).
 * Fidelidad: plan T8 DE6 y E-DE6 (pregunta doble o vaga; tres reglas de Godet: precisas,
 * cuantificables e independientes; el campo bien definido para que todos entiendan lo mismo).
 * Se arma con fichas, no con texto libre: no hay revisor de palabras clave (issue #849). Si Erwin lo
 * construye, la pieza puede pasar a texto libre sin cambiar sus datos.
 * Palabras: contexto 23, reto 6; consignas ≤ 12; retros ≤ 15.
 */
import { useEffect, useState } from "react";
import { BotonSeguir, CSS_PF, Escena, Gerente, Img, PAPEL_PF, Pasante, Portada, Progreso, RetroOF, barajar, useRonda } from "../../comun/hacer.jsx";
import { CSS_DE, Panel, SIN } from "../../comun/delphi.jsx";

export const HOJA = [
  { id: "p1", texto: "¿En qué año la mitad de las fincas tendrá riego por goteo?" },
  { id: "p2", texto: "¿Subirán el precio del café y el costo del fertilizante antes de 2035?" },
  { id: "p3", texto: "¿Mejorará el futuro del café en la región?" },
  { id: "p4", texto: "¿En qué año llegará a la región una variedad resistente a la roya?" },
  { id: "p5", texto: "Si la variedad llega en 2028, ¿en qué año la tendrá la mitad de las fincas?" },
];

export const BUENAS = {
  p1: "Esta está bien: una sola cosa y se responde con un año.",
  p4: "Está bien: un solo hecho y se responde con un año.",
};

export const RONDAS_H06 = [
  { id: "r1-doble", malo: "p2", regla: "una", busca: "Toca la pregunta que pide dos cosas a la vez.",
    otras: { p3: "Es mala, pero por otra razón: es vaga. Busca la que pide dos.", p5: "Es mala por otra razón: depende de otra respuesta. Busca la doble." },
    arma: "Elige las dos preguntas que la reemplazan.", pide: 2,
    fichas: [
      { id: "f1", texto: "¿Subirá el precio del café antes de 2035?", ok: true },
      { id: "f2", texto: "¿Subirá el costo del fertilizante antes de 2035?", ok: true },
      { id: "f3", texto: "¿Subirán precio y costos antes de 2035?", retro: "Sigue juntando dos cosas: no se puede decir sí a una y no a otra." },
      { id: "f4", texto: "¿Le irá mejor al café antes de 2035?", retro: "Es vaga: cada experto entendería algo distinto." },
    ],
    bien: "Dos preguntas, un hecho cada una: el experto puede responder distinto a cada una." },
  { id: "r2-vaga", malo: "p3", regla: "precisa", busca: "Toca la pregunta que no se responde con un año ni cifra.",
    otras: { p5: "Esa sí se responde con un año, pero depende de otra. Busca la vaga." },
    arma: "Elige la versión precisa y cuantificable.", pide: 1,
    fichas: [
      { id: "g1", texto: "¿En qué año la mitad de los socios venderá café con sello de calidad?", ok: true },
      { id: "g2", texto: "¿Mejorará mucho el café de la región?", retro: "Sigue vaga: «mucho» no se puede medir ni comparar." },
      { id: "g3", texto: "¿Mejorarán la calidad, el precio y el clima del café?", retro: "Ahora pide tres cosas a la vez: es triple." },
    ],
    bien: "Precisa y cuantificable: todos entienden lo mismo y se responde con un año." },
  { id: "r3-dependiente", malo: "p5", regla: "independiente", busca: "Toca la pregunta que depende de la respuesta de otra.",
    otras: {},
    arma: "Elige la versión que se responde sola.", pide: 1,
    fichas: [
      { id: "k1", texto: "¿En qué año la mitad de las fincas tendrá una variedad resistente a la roya?", ok: true },
      { id: "k2", texto: "Si la variedad llega en 2030, ¿cuándo la tendrá la mitad?", retro: "Sigue atada a otra respuesta: solo cambió el año." },
      { id: "k3", texto: "¿Llegará la variedad y la sembrarán todos?", retro: "Es doble y vaga: dos cosas, y «todos» es impreciso." },
    ],
    bien: "Independiente: se responde sin conocer la respuesta de otra pregunta." },
];

const REGLAS = [
  { id: "una", nombre: "Una sola cosa" },
  { id: "precisa", nombre: "Precisa y cuantificable" },
  { id: "independiente", nombre: "Independiente" },
];

export default function H06ArreglaLaPregunta({ pieza, terminar, onFallo }) {
  const id = pieza?.id ?? "pro-de-h06-arregla-la-pregunta";
  const [empezado, setEmpezado] = useState(false);
  const ronda = useRonda(RONDAS_H06.length, terminar);
  const [hoja, setHoja] = useState(HOJA);
  const [hechas, setHechas] = useState([]);
  const [mazos, setMazos] = useState(() => RONDAS_H06.map((r) => barajar(r.fichas)));
  const [st, setSt] = useState({ fase: "busca", fallosB: 0, fallosA: 0, marcas: {}, elegidas: [], fmarcas: {}, retro: null });
  useEffect(() => { setSt({ fase: "busca", fallosB: 0, fallosA: 0, marcas: {}, elegidas: [], fmarcas: {}, retro: null }); }, [ronda.paso]);
  if (!empezado) {
    return (
      <Portada id={id} css={CSS_DE} onEmpezar={() => { setMazos(RONDAS_H06.map((r) => barajar(r.fichas))); setEmpezado(true); }}
        escena={<Escena izq={{ id: "portapapeles", alto: 70 }} mascota={<Pasante tamano={150} style={{ flex: "none", margin: "0 -4px" }} />} der={{ id: "sobre-carta", alto: 52 }} alto={206} />}
        papel={PAPEL_PF}
        contexto="Altomira arma su mini-Delphi sobre el café al 2035. El pasante redactó el cuestionario, pero Godet pide preguntas precisas, cuantificables e independientes."
        reto="Encuentra cada pregunta mala y arréglala." />
    );
  }
  const r = RONDAS_H06[ronda.paso];
  const mazo = mazos[ronda.paso];
  const correctas = r.fichas.filter((f) => f.ok).map((f) => f.id);
  const ultimaLista = ronda.ultimo && st.fase === "listo";

  function arreglar(textos) {
    setHoja((h) => h.flatMap((l) => (l.id === r.malo ? textos.map((t, k) => ({ id: `${r.malo}-${k}`, texto: t, arreglada: true })) : [l])));
    setHechas((x) => [...x, r.regla]);
  }
  function tocarRenglon(l) {
    if (st.fase !== "busca" || l.arreglada) return;
    if (l.id === r.malo) { setSt((s) => ({ ...s, fase: "arma", marcas: { [l.id]: "error" }, retro: { estado: "bien", texto: "Esa es. Ahora rehazla." } })); return; }
    const f = st.fallosB + 1; onFallo?.({ item: r.id, eleccion: l.id });
    const texto = BUENAS[l.id] ?? r.otras[l.id] ?? "Esa no es la que se pide. Busca otra.";
    if (f >= 2) {
      setSt((s) => ({ ...s, fallosB: f, marcas: { ...s.marcas, [l.id]: "mal" }, retro: { estado: "mal", texto } }));
      setTimeout(() => setSt((s) => ({ ...s, fase: "arma", marcas: { [r.malo]: "error" }, retro: { estado: "bien", texto: "Era esta. Ahora rehazla." } })), 1200);
      return;
    }
    setSt((s) => ({ ...s, fallosB: f, marcas: { ...s.marcas, [l.id]: "mal" }, retro: { estado: "mal", texto } }));
  }
  function tocarFicha(f) {
    if (st.fase !== "arma") return;
    setSt((s) => {
      const ya = s.elegidas.includes(f.id);
      let el = ya ? s.elegidas.filter((x) => x !== f.id) : [...s.elegidas, f.id];
      if (el.length > r.pide) el = el.slice(-r.pide);
      return { ...s, elegidas: el, fmarcas: {}, retro: null };
    });
  }
  function comprobar() {
    const malas = st.elegidas.filter((x) => !correctas.includes(x));
    const bien = malas.length === 0 && st.elegidas.length === correctas.length;
    if (bien) {
      arreglar(correctas.map((x) => r.fichas.find((f) => f.id === x).texto));
      setSt((s) => ({ ...s, fase: "listo", fmarcas: Object.fromEntries(correctas.map((x) => [x, "bien"])), retro: { estado: "bien", texto: r.bien } }));
      ronda.anotar(r.id, st.fallosB === 0 && st.fallosA === 0, st.elegidas.join(",")); return;
    }
    const f = st.fallosA + 1; onFallo?.({ item: r.id, eleccion: st.elegidas.join(",") });
    const texto = malas.length ? r.fichas.find((x) => x.id === malas[0]).retro : `Faltan fichas: elige ${r.pide}.`;
    const fm = Object.fromEntries(malas.map((x) => [x, "mal"]));
    if (f >= 2) {
      setSt((s) => ({ ...s, fallosA: f, fmarcas: fm, retro: { estado: "mal", texto } }));
      setTimeout(() => {
        arreglar(correctas.map((x) => r.fichas.find((ff) => ff.id === x).texto));
        setSt((s) => ({ ...s, fase: "listo", elegidas: correctas, fmarcas: Object.fromEntries(correctas.map((x) => [x, "bien"])), retro: { estado: "bien", texto: `Así queda. ${r.bien}` } }));
        ronda.anotar(r.id, false, st.elegidas.join(","));
      }, 1300);
      return;
    }
    setSt((s) => ({ ...s, fallosA: f, fmarcas: fm, retro: { estado: "mal", texto } }));
  }
  return (
    <div className="of" data-pieza={id}>
      <style>{CSS_PF + CSS_DE + CSS_H06}</style>
      <Progreso total={RONDAS_H06.length} resultados={ronda.resultados} />
      <ul className="h06-reglas" aria-label="Las reglas de Godet">
        {REGLAS.map((g) => <li key={g.id} data-ok={hechas.includes(g.id) ? "1" : undefined}><span aria-hidden="true">{hechas.includes(g.id) ? "✓" : "○"}</span>{g.nombre}</li>)}
      </ul>
      {ultimaLista ? (
        <Panel viaje="ida" mesa="sobre-carta" rotulo="Cuestionario listo" fecha="sale hacia los expertos" clave={9}
          investigador={<Gerente tamano={48} animo="feliz" style={{ flex: "none" }} />} />
      ) : (
        <div className="h06-quien">
          <Pasante tamano={58} animo={st.fase === "listo" ? "feliz" : "quieta"} style={{ flex: "none" }} />
          <Img id="portapapeles" alto={46} />
          <p>{st.fase === "busca" ? `Pregunta mala ${ronda.paso + 1} de 3` : st.fase === "arma" ? "Reescríbela con fichas" : "Arreglada en la hoja"}</p>
        </div>
      )}
      <div className="ph-doc h06-hoja" data-documento>
        <h3><small>Cuestionario del mini-Delphi · borrador</small>El café de Altomira al 2035</h3>
        {hoja.map((l, k) => (
          <button key={l.id} type="button" className="ph-renglon h06-renglon" data-renglon={l.id} data-marca={st.marcas[l.id]} data-arreglada={l.arreglada ? "1" : undefined}
            disabled={st.fase !== "busca" || l.arreglada} onClick={() => tocarRenglon(l)}>
            <b>{k + 1}.</b> {l.texto}
          </button>
        ))}
      </div>
      <h2 className="of-consigna">{st.fase === "busca" ? r.busca : r.arma}</h2>
      {st.fase !== "busca" && (
        <div className="h06-fichas" role="group" aria-label="Fichas para reescribir">
          {mazo.map((f) => (
            <button key={f.id} type="button" className="h06-ficha" data-ficha={f.id} data-elegida={st.elegidas.includes(f.id) ? "1" : undefined} data-marca={st.fmarcas[f.id]}
              disabled={st.fase !== "arma" || st.fallosA >= 2} aria-pressed={st.elegidas.includes(f.id)} onClick={() => tocarFicha(f)}>{f.texto}</button>
          ))}
        </div>
      )}
      {st.fase === "arma" && (
        <button type="button" className="of-boton of-boton--primario" data-comprobar onClick={comprobar} disabled={st.elegidas.length === 0 || st.fallosA >= 2}>
          Poner en la hoja ({st.elegidas.length}/{r.pide})
        </button>
      )}
      <RetroOF estado={st.retro?.estado}>{st.retro?.texto}</RetroOF>
      <BotonSeguir ronda={ronda} />
    </div>
  );
}

const CSS_H06 = `
.h06-reglas { list-style: none; margin: 0; padding: 0; display: flex; flex-wrap: wrap; gap: 6px; }
.h06-reglas li { display: inline-flex; align-items: center; gap: 5px; padding: 4px 9px; border-radius: 999px; border: 1.5px dashed #4a5262; font: 650 12.5px/1.2 Geist, Inter, sans-serif; color: #B6BBC5; }
.h06-reglas li[data-ok] { border-style: solid; border-color: ${SIN}; color: #F4F5F7; background: rgba(185,164,255,.14); }
.h06-reglas li span { font-weight: 800; color: ${SIN}; }
.h06-quien { display: flex; align-items: center; gap: 8px; padding: 6px 10px; border-radius: 14px; border: 1px solid #3A3F49; background: radial-gradient(130% 100% at 50% 0%, #22344a 0%, #141a26 70%); }
.h06-quien p { margin: 0; font: 700 14px/1.3 Geist, Inter, sans-serif; }
.h06-renglon b { font-family: "Geist Mono", monospace; }
.h06-renglon[data-arreglada] { border-color: ${SIN}; background: #efe9ff; animation: ph-cae 320ms cubic-bezier(.3,.9,.4,1) both; }
.h06-renglon[data-arreglada]::before { content: "✎ "; color: #6a4fd1; font-weight: 800; }
.h06-renglon[data-marca="error"] { text-decoration-thickness: 2px; }
.h06-fichas { display: grid; gap: 8px; }
.h06-ficha { padding: 10px 12px; border-radius: 12px; border: 2px solid #3A3F49; background: #F6EFD9; color: #1c1a16; text-align: left; font: 650 15px/1.35 Geist, Inter, sans-serif; cursor: pointer; touch-action: manipulation; }
.h06-ficha:focus-visible { outline: 3px solid #F2C14E; outline-offset: 2px; }
.h06-ficha[data-elegida] { border-color: ${SIN}; box-shadow: 0 0 0 2px ${SIN} inset; }
.h06-ficha[data-elegida]::before { content: "✓ "; color: #6a4fd1; font-weight: 800; }
.h06-ficha[data-marca="mal"] { border-color: #b0402a; background: #fbe3db; }
.h06-ficha[data-marca="mal"]::before { content: "✗ "; color: #b0402a; }
.h06-ficha[data-marca="bien"] { border-color: #0e7f70; background: #dcf3ef; }
.h06-ficha:disabled { cursor: default; }
@media (prefers-reduced-motion: reduce) { .h06-renglon[data-arreglada] { animation: none; } }
`;
