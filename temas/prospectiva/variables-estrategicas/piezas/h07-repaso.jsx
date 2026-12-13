/*
 * pro-ve-h07 · REPASO MEZCLADO T4–T6 (Gen). Medio, 25 FP. Sin A-B-C-D como mecánica principal.
 *
 * Ingenio: antes de pasar los retos al juego de actores (T7), el comité de Altomira revisa el
 * camino con seis microdesafíos, CADA UNO CON SU PROPIA MECÁNICA: clasificar una relación (T6),
 * sumar una fila (T6), ubicar un punto en el plano (T6), ubicar un factor en el IGO (T5), clasificar
 * un hallazgo del estado del arte (T4) y encontrar el error en las conclusiones (T6, E-VE7).
 * Cada acierto mete una hoja en la carpeta del comité.
 * Gancho visual: la carpeta del comité que se llena, y seis interfaces distintas en una sola ronda.
 * Respaldo: práctica intercalada y espaciada (Rohrer, 2012; Cepeda y otros, 2006).
 * Fidelidad: planes T4 (cinco análisis), T5 (IGO, nombres provisionales) y T6 (VE2, VE3, VE4, VE7).
 * Datos de juguete, coherentes con h01–h06.
 * Palabras: contexto 26, reto 8; situaciones ≤ 20; retros ≤ 15.
 */
import { useEffect, useState } from "react";
import { ANALISIS, BotonSeguir, CSS_PF, CSS_PH, CSS_PH6, CSS_PH7, CUADRANTES, DEP, Documento, Escena, Gerente, INF, Img, Matriz, PAPEL_PF, PlanoIGO, PlanoMicmac, Portada, PreguntaNumero, Progreso, RetroOF, ZONAS_MICMAC, useRonda } from "../../comun/hacer.jsx";

const RELACION = {
  directa: { nombre: "Directa", sub: "va a la matriz", img: "palanca-hierro" },
  indirecta: { nombre: "Indirecta", sub: "pasa por otra", img: "ficha-domino" },
  ninguna: { nombre: "No hay", sub: "no existe", img: "piedra" },
};

export const ITEMS = [
  { id: "r1", tema: "T6", tipo: "cajon", cajones: RELACION, va: "indirecta",
    situacion: "Las lluvias irregulares hacen que los jóvenes dejen las fincas… porque bajan el ingreso.", pregunta: "¿Qué relación es: lluvias → relevo?",
    retro: { directa: "Pasa por el ingreso: es un camino de dos pasos.", ninguna: "Sí hay efecto, pero llega a través del ingreso." },
    bien: "Indirecta: lluvias → ingreso → relevo. En la matriz directa vale 0." },
  { id: "r2", tema: "T6", tipo: "num", pedida: 4,
    situacion: "El taller llenó la fila del secado: 3 sobre la calidad, 1 sobre la prima, 0 sobre el ingreso.", pregunta: "¿Cuál es la influencia del secado?",
    tipicos: [{ resp: "3", retro: "Ese es solo su número mayor. Suma toda la fila." }, { resp: "2", retro: "Se suman las fuerzas, no se cuentan casillas." }],
    bien: "Influencia 4: 3 + 1 + 0, la suma de su fila." },
  { id: "r3", tema: "T6", tipo: "zona", va: "resultado", punto: { id: "pri", corto: "Prima", inf: 3, dep: 9 },
    situacion: "La prima por calidad suma 3 de influencia y 9 de dependencia. Los cortes están en 6.", pregunta: "¿En qué zona del plano cae?",
    retro: { entrada: "Al revés: depende 9 e influye 3.", enlace: "Influye 3: está abajo del corte.", excluidas: "Depende 9: está a la derecha.", peloton: "3 y 9 están lejos del cruce." },
    bien: "Resultado: recibe mucho y mueve poco. Ahí se ven los efectos." },
  { id: "r4", tema: "T5", tipo: "igo", va: "exito",
    situacion: "Certificarse como café orgánico sube mucho el precio, y Altomira decide si lo tramita.", pregunta: "¿En qué cuadrante del IGO cae?",
    retro: { retos: "Altomira decide el trámite: sí lo controla.", urgentes: "Sube mucho el precio: es importante.", innecesarios: "Pesa mucho y es gobernable: es lo contrario." },
    bien: "Elemento de éxito: importante y gobernable. Actuar ya." },
  { id: "r5", tema: "T4", tipo: "cajon", cajones: ANALISIS, va: "cienciometrico",
    situacion: "Contaste cuántos artículos científicos sobre café resistente a la roya se publicaron cada año.", pregunta: "¿Qué análisis del estado del arte es?",
    retro: { conceptual: "No define términos: cuenta publicaciones.", contextual: "No mira el país ni las normas: mira la ciencia.", competitividad: "No mira rivales: mide cuánto se investiga.", tendencias: "No es una fuerza larga del mundo: es la producción científica." },
    bien: "Cienciométrico: cuánto y qué se investiga sobre el tema." },
  { id: "r6", tema: "T6", tipo: "doc", error: "c1", titulo: "Conclusiones del análisis estructural", autor: "Borrador del pasante · conclusiones",
    situacion: "El pasante resumió el análisis estructural para la asamblea.", pregunta: "Toca la conclusión equivocada.",
    lineas: [
      { id: "c1", texto: "El MICMAC demuestra cuál será el futuro de Altomira." },
      { id: "c2", texto: "El plano muestra cómo percibe el grupo el sistema." },
      { id: "c3", texto: "Lo más valioso es lo que sorprende al grupo." },
      { id: "c4", texto: "La calidad es de enlace: se vigila de cerca." },
    ],
    retros: { c2: "Bien: es la percepción del grupo, no la realidad.", c3: "Bien: el valor está en lo contraintuitivo.", c4: "Bien: las de enlace son inestables y se vigilan." },
    bien: "El MICMAC no es la realidad: muestra cómo la percibe el grupo." },
];

function Cajones({ it, onFallo, onFin }) {
  const [st, setSt] = useState({ fallos: 0, marcas: {}, retro: null, fin: false });
  function tocar(c) {
    if (st.fin || st.fallos >= 2) return;
    if (c === it.va) { setSt({ ...st, fin: true, marcas: { [c]: "bien" }, retro: { estado: "bien", texto: it.bien } }); onFin(st.fallos === 0, c); return; }
    const f = st.fallos + 1; onFallo(c);
    setSt({ ...st, fallos: f, marcas: { ...st.marcas, [c]: "mal" }, retro: { estado: "mal", texto: it.retro[c] } });
    if (f >= 2) setTimeout(() => { setSt((s) => ({ ...s, fin: true, marcas: { ...s.marcas, [it.va]: "bien" }, retro: { estado: "bien", texto: `Era «${it.cajones[it.va].nombre}». ${it.bien}` } })); onFin(false, c); }, 1100);
  }
  const ids = Object.keys(it.cajones);
  return (
    <div style={{ display: "grid", gap: 10 }}>
      <div className="ph-cajones" role="group" aria-label="Cajones" style={{ gridTemplateColumns: `repeat(${ids.length > 3 ? 2 : 3}, minmax(0, 1fr))` }}>
        {ids.map((k) => (
          <button key={k} type="button" className="ph-cajon h07-cajon" data-cajon={k} data-marca={st.marcas[k]} disabled={st.fin || st.fallos >= 2} onClick={() => tocar(k)}>
            <Img id={it.cajones[k].img} alto={38} />
            <span><span className="ph-cajon-nombre">{it.cajones[k].nombre}</span><span className="ph-cajon-sub" style={{ display: "block" }}>{it.cajones[k].sub}</span></span>
          </button>
        ))}
      </div>
      <RetroOF estado={st.retro?.estado}>{st.retro?.texto}</RetroOF>
    </div>
  );
}

function Plano({ it, onFallo, onFin }) {
  const [st, setSt] = useState({ fallos: 0, marcas: {}, retro: null, fin: false });
  const nombre = (k) => (it.tipo === "zona" ? ZONAS_MICMAC[k].nombre : CUADRANTES[k].nombre);
  function tocar(k) {
    if (st.fin || st.fallos >= 2) return;
    if (k === it.va) { setSt({ ...st, fin: true, marcas: { [k]: "bien" }, retro: { estado: "bien", texto: it.bien } }); onFin(st.fallos === 0, k); return; }
    const f = st.fallos + 1; onFallo(k);
    setSt({ ...st, fallos: f, marcas: { ...st.marcas, [k]: "mal" }, retro: { estado: "mal", texto: it.retro[k] } });
    if (f >= 2) setTimeout(() => { setSt((s) => ({ ...s, fin: true, marcas: { ...s.marcas, [it.va]: "bien" }, retro: { estado: "bien", texto: `Va en «${nombre(it.va)}». ${it.bien}` } })); onFin(false, k); }, 1100);
  }
  return (
    <div style={{ display: "grid", gap: 10 }}>
      <div className="ph-escena" style={{ padding: "10px 8px 8px 4px" }}>
        {it.tipo === "zona"
          ? <PlanoMicmac puntos={st.fin ? [{ ...it.punto, ok: true }] : []} marcas={st.marcas} onTocar={tocar} deshabilitado={st.fin || st.fallos >= 2} />
          : <PlanoIGO puestos={st.fin ? [{ id: "org", corto: "orgánico", cuad: it.va, ok: true }] : []} marcas={st.marcas} onTocar={tocar} deshabilitado={st.fin || st.fallos >= 2} />}
      </div>
      <RetroOF estado={st.retro?.estado}>{st.retro?.texto}</RetroOF>
    </div>
  );
}

export default function H07Repaso({ pieza, terminar, onFallo }) {
  const id = pieza?.id ?? "pro-ve-h07-repaso";
  const [empezado, setEmpezado] = useState(false);
  const ronda = useRonda(ITEMS.length, terminar);
  const [docBien, setDocBien] = useState(false);
  useEffect(() => { setDocBien(false); }, [ronda.paso]);
  if (!empezado) {
    return (
      <Portada id={id} css={CSS_PH} onEmpezar={() => setEmpezado(true)}
        escena={<Escena izq={{ id: "carpeta-argollas", alto: 70 }} mascota={<Gerente tamano={160} style={{ flex: "none", margin: "0 -4px" }} />} der={{ id: "mesa-redonda", alto: 74 }} alto={210} />}
        papel={PAPEL_PF}
        contexto="Antes de pasar los retos al juego de actores, el comité de Altomira repasa el camino: estado del arte, factores de cambio y variables estratégicas."
        reto="Resuelve los seis desafíos del comité." />
    );
  }
  const it = ITEMS[ronda.paso];
  const hojas = ronda.resultados.filter(Boolean).length;
  const temaN = { T4: "Estado del arte", T5: "Factores de cambio", T6: "Variables estratégicas" }[it.tema];
  const fallo = (x) => onFallo?.({ item: it.id, eleccion: x });
  const fin = (ok, x) => ronda.anotar(it.id, ok, x);
  return (
    <div className="of" data-pieza={id}>
      <style>{CSS_PF + CSS_PH6 + CSS_PH7 + CSS_H07}</style>
      <Progreso total={ITEMS.length} resultados={ronda.resultados} />
      <div className="h07-comite">
        <Gerente tamano={70} animo={ronda.resuelto ? "feliz" : "tranquila"} style={{ flex: "none" }} />
        <span className="h07-carpeta"><Img id="carpeta-argollas" alto={48} /><b>{hojas}/6</b><small>hojas</small></span>
        <p className="h07-tema">{temaN}</p>
      </div>
      <p className="of-caso">{it.situacion}</p>
      {it.tipo === "num" && (
        <div className="ph-escena" style={{ padding: "8px" }}>
          <Matriz ids={["sec", "cal", "pri", "ing"]} m={[[null, 3, 1, 0], [null, null, null, null], [null, null, null, null], [null, null, null, null]]} conFila sumasOcultas={{ f: [0, 1, 2, 3], c: [] }} filaVer={0} viaja={ronda.resuelto ? { tipo: "f", i: 0 } : null} />
        </div>
      )}
      <h2 className="of-consigna">{it.pregunta}</h2>
      {it.tipo === "cajon" && <Cajones key={it.id} it={it} onFallo={fallo} onFin={fin} />}
      {(it.tipo === "zona" || it.tipo === "igo") && <Plano key={it.id} it={it} onFallo={fallo} onFin={fin} />}
      {it.tipo === "num" && (
        <PreguntaNumero key={it.id} pedida={it.pedida} tipicos={it.tipicos} conFraccion={false} etiqueta={it.pregunta} retroBien={it.bien}
          retroDistinto="Suma las tres casillas de la fila del secado." onFallo={() => fallo(null)} onResuelta={({ ok, respuesta }) => fin(ok, respuesta)} />
      )}
      {it.tipo === "doc" && <>
        <Documento key={it.id} titulo={it.titulo} autor={it.autor} lineas={it.lineas} error={it.error} retros={it.retros} onFallo={fallo}
          onHallado={(ok) => { setDocBien(true); fin(ok, it.error); }} />
        {docBien && <RetroOF estado="bien">{it.bien}</RetroOF>}
      </>}
      <BotonSeguir ronda={ronda} />
    </div>
  );
}

const CSS_H07 = `
.h07-comite { display: flex; align-items: center; gap: 8px; padding: 6px 10px; border-radius: 14px; background: radial-gradient(130% 100% at 50% 0%, #22344a 0%, #141a26 70%); border: 1px solid #3A3F49; }
.h07-carpeta { display: grid; grid-template-columns: auto auto; grid-template-rows: auto auto; column-gap: 6px; align-items: center; }
.h07-carpeta img { grid-row: 1 / 3; }
.h07-carpeta b { font: 800 18px/1 "Geist Mono", monospace; color: #F2C14E; }
.h07-carpeta small { font: 600 11px/1 Geist, Inter, sans-serif; color: #B6BBC5; }
.h07-tema { margin: 0 0 0 auto; padding: 4px 8px; border-radius: 8px; border: 1.5px solid ${INF}; color: ${INF}; font: 700 12px/1.2 "Geist Mono", monospace; text-align: right; max-width: 40%; }
.h07-cajon { min-height: 0; padding: 8px 4px; }
.h07-cajon .ph-cajon-nombre { font-size: 14px; }
.h07-cajon .ph-cajon-sub { font-size: 11px; }
`;
