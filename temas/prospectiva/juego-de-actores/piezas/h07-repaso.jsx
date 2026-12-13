/*
 * pro-ja-h07 · REPASO MEZCLADO T5–T7 (Gen) — práctica intercalada. Medio, 25 FP.
 *
 * Ingenio: el informe de cierre del análisis de Altomira tiene seis casillas que mezclan factores de
 * cambio (T5), variables estratégicas (T6) y juego de actores (T7), cada una con su mecánica: tarjeta
 * al cajón, plano IGO, elegir la zona de una variable, poner una postura, plano de poder y una
 * decisión sobre una declaración pública (límites de MACTOR). Cada casilla dice su tema (texto, no
 * solo color) y la tira del informe se llena con ✓ / ✗.
 * Gancho visual: la tira del informe de cierre que se va sellando casilla por casilla, con el objeto
 * de cada tema.
 * Progresión: intercalada a propósito (T7 → T5 → T6 → T7 → T7 → T7), de reconocer a decidir.
 * Respaldo: práctica intercalada y espaciada (Rohrer y Taylor, 2007); recuperación (Roediger y
 * Karpicke, 2006).
 * Fidelidad: T5 IGO (plan T5: importancia alta + gobernabilidad baja = retos), T6 VE4 (entrada = mucha
 * influencia, poca dependencia), T7 JA1, JA3, JA4 y JA6 (Godet: los actores pueden esconder su
 * proyecto; se contrastan fuentes). Va después de JA6 en el camino (plan §5).
 * Palabras: contexto 22, reto 7; consignas ≤ 12; retros ≤ 15.
 */
import { useEffect, useState } from "react";
import { BotonSeguir, CSS_PF, CSS_PH6, CUADRANTES, Elige, EligeImagen, Escena, Gato, Gerente, Img, PAPEL_PF, PlanoIGO, Portada, Progreso, RetroOF, barajar, useRonda } from "../../comun/hacer.jsx";
import { CSS_JA, Postura, PlanoActores, ZONAS_ACTORES } from "../../comun/actores.jsx";

export const ITEMS = [
  { id: "m1", tema: "T7 · Actores", img: "mesa-redonda", tipo: "cajon",
    caso: "Tarjeta: «La sequía que puede llegar en 2030».", consigna: "¿Va en la lista de actores?",
    correcta: "no",
    opciones: [
      { id: "no", texto: "No es actor", sub: "es una variable", img: "caneca", retro: "La sequía cambia el sistema, pero no quiere nada: es variable." },
      { id: "si", texto: "Actor del sistema", sub: "controla variables", img: "mesa-redonda", retro: "No tiene proyecto ni decide: es una variable." },
    ] },
  { id: "m2", tema: "T5 · Factores de cambio", img: "binoculares", tipo: "igo",
    caso: "El precio internacional: importancia alta y gobernabilidad baja para Altomira.", consigna: "¿En qué cuadrante del plano IGO va?",
    correcta: "retos",
    retro: { exito: "Gobernabilidad baja: Altomira no lo controla. No es para «actuar ya».", innecesarios: "Su importancia es alta: no se deja de lado.", urgentes: "Importancia alta y poco gobernable: no es «menos urgente»." },
    bien: "Reto: importa mucho y no se controla. Se vigila y se buscan aliados." },
  { id: "m3", tema: "T6 · Variables estratégicas", img: "plano-cuadriculado", tipo: "elige",
    caso: "La formación de los socios: influencia 10, dependencia 1 en el plano de variables.", consigna: "¿En qué zona del plano de variables cae?",
    correcta: "entrada",
    opciones: [
      { id: "entrada", texto: "Entrada", retro: "Mucha influencia, poca dependencia: variable de entrada." },
      { id: "dominantes", texto: "Dominantes", retro: "Ese nombre es del plano de actores." },
      { id: "resultado", texto: "Resultado", retro: "Al revés: resultado es poca influencia y mucha dependencia." },
    ] },
  { id: "m4", tema: "T7 · Matriz de posiciones", img: "microfono-mesa", tipo: "postura",
    caso: "El gobierno local, sobre «tostar en el país»: «Ni lo apoyamos ni lo frenamos».", consigna: "¿Qué postura va en su casilla?",
    correcta: 0,
    retro: { 1: "«Ni lo apoyamos»: no es acuerdo. Es neutral, 0.", "-1": "«Ni lo frenamos»: no es desacuerdo. Es neutral, 0." },
    bien: "0: neutral. No une ni enfrenta a nadie en ese objetivo." },
  { id: "m5", tema: "T7 · Grados de poder", img: "m:balanza-brazo", tipo: "poder",
    caso: "Una red de transportadores: influencia 2, dependencia 10 entre los actores (cortes en 6).", consigna: "¿En qué zona del plano de poder cae?",
    correcta: "dominados",
    retro: { dominantes: "Al revés: influye 2 y depende 10.", enlace: "Influye solo 2: está abajo del corte.", autonomos: "Depende 10: está a la derecha." },
    bien: "Dominados: poca influencia y mucha dependencia." },
  { id: "m6", tema: "T7 · Límites de MACTOR", img: "megafono", tipo: "elige",
    caso: "En una reunión pública, el gobierno local dijo +1 al precio mínimo. En privado, no ha movido nada.", consigna: "¿Qué pones en la matriz?",
    correcta: "contrasta",
    opciones: [
      { id: "contrasta", texto: "Contrasto fuentes antes de poner la postura", retro: "Los actores pueden esconder su proyecto: se contrasta." },
      { id: "mas", texto: "+1: lo dijo en público", retro: "Lo declarado no siempre es lo que se hace." },
      { id: "menos", texto: "−1: seguro miente", retro: "Tampoco se supone: se busca otra fuente." },
    ] },
];

export default function H07Repaso({ pieza, terminar, onFallo }) {
  const id = pieza?.id ?? "pro-ja-h07-repaso";
  const [empezado, setEmpezado] = useState(false);
  const ronda = useRonda(ITEMS.length, terminar);
  const [opcs, setOpcs] = useState(ITEMS.map((x) => x.opciones ?? []));
  const [st, setSt] = useState({ fallos: 0, marcas: {}, retro: null, puestos: [] });
  useEffect(() => { setSt({ fallos: 0, marcas: {}, retro: null, puestos: [] }); }, [ronda.paso]);
  if (!empezado) {
    return (
      <Portada id={id} css={CSS_PF + CSS_PH6 + CSS_JA + CSS_H07} onEmpezar={() => { setOpcs(ITEMS.map((x) => barajar(x.opciones ?? []))); setEmpezado(true); }}
        escena={<Escena izq={{ id: "carpeta-argollas", alto: 64 }} mascota={<Gerente tamano={158} style={{ flex: "none", margin: "0 -4px" }} />} der={{ id: "sello-goma", alto: 58 }} alto={204} />}
        papel={PAPEL_PF}
        contexto="El análisis de Altomira termina. El informe de cierre tiene seis casillas que mezclan factores de cambio, variables estratégicas y actores."
        reto="Llena las seis casillas del informe de cierre." />
    );
  }
  const it = ITEMS[ronda.paso];
  // Para las mecánicas propias (igo, postura, poder): un toque, retro, dos fallos y se revela.
  function tocar(eleccion, okFn, nombreBueno, extra = {}) {
    if (ronda.resuelto || st.fallos >= 2) return;
    if (okFn(eleccion)) { setSt({ ...st, ...extra.bien, marcas: { [eleccion]: "bien" }, retro: { estado: "bien", texto: it.bien } }); ronda.anotar(it.id, st.fallos === 0, String(eleccion)); return; }
    const f = st.fallos + 1; onFallo?.({ item: it.id, eleccion: String(eleccion) });
    setSt({ ...st, fallos: f, marcas: { ...st.marcas, [eleccion]: "mal" }, retro: { estado: "mal", texto: it.retro[String(eleccion)] } });
    if (f >= 2) setTimeout(() => { setSt((s) => ({ ...s, ...extra.bien, marcas: { ...s.marcas, [it.correcta]: "bien" }, retro: { estado: "bien", texto: `Era «${nombreBueno}». ${it.bien}` } })); ronda.anotar(it.id, false, String(eleccion)); }, 1100);
  }
  return (
    <div className="of" data-pieza={id}>
      <style>{CSS_PF + CSS_PH6 + CSS_JA + CSS_H07}</style>
      <Progreso total={ITEMS.length} resultados={ronda.resultados} />
      <ol className="h07-tira" aria-label="Informe de cierre">
        {ITEMS.map((x, k) => {
          const r = ronda.resultados[k];
          return <li key={x.id} data-estado={r === true ? "bien" : r === false ? "mal" : k === ronda.paso ? "ahora" : "falta"}>
            <Img id={x.img} alto={22} /><span>{r === true ? "✓" : r === false ? "✗" : k + 1}</span></li>;
        })}
      </ol>
      <div className="h07-caso ph-cae" key={"caso-" + it.id}>
        <small>{it.tema} · casilla {ronda.paso + 1} de 6</small>
        <p>{it.caso}</p>
      </div>
      <h2 className="of-consigna">{it.consigna}</h2>
      {it.tipo === "cajon" && (
        <EligeImagen key={"cajon-" + it.id} opciones={opcs[ronda.paso]} correcta={it.correcta} columnas={2} etiqueta="Cajones"
          onFallo={(x) => onFallo?.({ item: it.id, eleccion: x })} onResuelta={({ ok, eleccion }) => ronda.anotar(it.id, ok, eleccion)} />
      )}
      {it.tipo === "elige" && (
        <Elige key={"elige-" + it.id} opciones={opcs[ronda.paso]} correcta={it.correcta} etiqueta="Respuestas"
          onFallo={(x) => onFallo?.({ item: it.id, eleccion: x })} onResuelta={({ ok, eleccion }) => ronda.anotar(it.id, ok, eleccion)} />
      )}
      {it.tipo === "igo" && <>
        <PlanoIGO puestos={st.puestos} marcas={st.marcas} onTocar={(c) => tocar(c, (x) => x === it.correcta, CUADRANTES[it.correcta].nombre, { bien: { puestos: [{ id: "pre", corto: "Precio", cuad: it.correcta, ok: st.fallos === 0 }] } })}
          deshabilitado={ronda.resuelto || st.fallos >= 2} />
        <RetroOF estado={st.retro?.estado}>{st.retro?.texto}</RetroOF>
      </>}
      {it.tipo === "postura" && <>
        <div className="h07-posturas" role="group" aria-label="Postura">
          {[1, 0, -1].map((v) => (
            <button key={v} type="button" className="h07-postura" data-opcion={v} data-marca={st.marcas[v]} disabled={ronda.resuelto || st.fallos >= 2}
              onClick={() => tocar(v, (x) => x === it.correcta, "0")}>
              <Postura v={v} tam={34} /><small>{v === 1 ? "de acuerdo" : v === -1 ? "en desacuerdo" : "neutral"}</small>
            </button>
          ))}
        </div>
        <RetroOF estado={st.retro?.estado}>{st.retro?.texto}</RetroOF>
      </>}
      {it.tipo === "poder" && <>
        <div className="ph-escena h07-plano">
          <PlanoActores puntos={[]} marcas={st.marcas} onTocar={(z) => tocar(z, (x) => x === it.correcta, ZONAS_ACTORES[it.correcta].nombre)} deshabilitado={ronda.resuelto || st.fallos >= 2} />
        </div>
        <RetroOF estado={st.retro?.estado}>{st.retro?.texto}</RetroOF>
      </>}
      {ronda.resuelto && ronda.ultimo && <div className="h07-cierre of-cae"><Gato tamano={60} animo="feliz" /><p>Factores, variables y actores: el mapa completo de quién y qué mueve a Altomira.</p></div>}
      <BotonSeguir ronda={ronda} />
    </div>
  );
}

const CSS_H07 = `
.h07-tira { list-style: none; margin: 0; padding: 6px; display: grid; grid-template-columns: repeat(6, minmax(0, 1fr)); gap: 4px; border-radius: 12px; background: #F6F1E7; }
.h07-tira li { display: grid; justify-items: center; gap: 2px; padding: 4px 0; border-radius: 8px; border: 2px dashed #CFC3A8; font: 700 13px/1 "Geist Mono", monospace; color: #6A5A3A; }
.h07-tira li[data-estado="ahora"] { border: 2px solid #F2C14E; background: #FFF6DC; }
.h07-tira li[data-estado="bien"] { border: 2px solid #2BA676; color: #1C7A55; }
.h07-tira li[data-estado="mal"] { border: 2px solid #E0503F; color: #B33A2C; }
.h07-caso { display: grid; gap: 4px; padding: 10px 12px; border-radius: 14px; background: #1B1E24; border: 1px solid #3A3F49; border-left: 5px solid #F2C14E; }
.h07-caso small { font: 700 11px/1.2 "Geist Mono", monospace; color: #F2C14E; text-transform: uppercase; letter-spacing: .03em; }
.h07-caso p { margin: 0; font: 500 16px/1.4 Geist, Inter, sans-serif; color: #F4F5F7; }
.h07-posturas { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 8px; }
.h07-postura { display: grid; justify-items: center; gap: 4px; min-height: 72px; padding: 6px 4px; border-radius: 12px; border: 2px solid #3A3F49; background: #22262E; color: #D7DAE0; font: 600 12px/1.1 Geist, Inter, sans-serif; cursor: pointer; }
.h07-postura[data-marca="bien"] { border-color: #3CCB8F; }
.h07-postura[data-marca="mal"] { border-color: #FF6B5A; }
.h07-plano { padding: 10px 8px 8px; }
.h07-cierre { display: flex; gap: 8px; align-items: center; padding: 8px 10px; border-radius: 12px; background: #1B1E24; border: 1px solid #3A3F49; }
.h07-cierre p { margin: 0; font: 600 14px/1.35 Geist, Inter, sans-serif; color: #F4F5F7; }
`;
