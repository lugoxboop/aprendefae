/*
 * pro-de-h07 · REPASO MEZCLADO T5–T8 (Gen). Medio, 25 FP. Sin A-B-C-D como mecánica principal.
 *
 * Ingenio: antes de lanzar su mini-Delphi, el comité de Altomira repasa el camino con seis
 * microdesafíos, CADA UNO CON SU PROPIA MECÁNICA: leer una fila del ábaco de Régnier (T5), ubicar
 * una variable en el plano MICMAC (T6), descartar lo que no es actor (T7), decidir si una consulta es
 * Delphi (T8), marcar los hechos que pasan el umbral (T8) y encontrar el error de un informe (T8,
 * E-DE4). Cada acierto mete una hoja en la carpeta del comité.
 * Gancho visual: la carpeta del comité que se llena y seis interfaces distintas en una sola ronda.
 * Respaldo: práctica intercalada y espaciada (Rohrer, 2012; Cepeda y otros, 2006).
 * Fidelidad: planes T5 (el ábaco muestra la divergencia, no busca consenso), T6 (zonas del plano),
 * T7 (JA1: una variable no es actor, E-JA1) y T8 (DE1, DE4, E-DE4). Datos de juguete de Altomira,
 * coherentes con h01–h06 y dichos como inventados.
 * Palabras: contexto 25, reto 7; situaciones ≤ 22; retros ≤ 15.
 */
import { useEffect, useState } from "react";
import { BotonSeguir, CSS_PF, CSS_PH6, CSS_PH7, Documento, Elige, Escena, Gerente, Img, Mosaico, PAPEL_PF, PlanoMicmac, Portada, Progreso, RetroOF, ZONAS_MICMAC, barajar, useRonda } from "../../comun/hacer.jsx";
import { Barras, CSS_DE, Panel } from "../../comun/delphi.jsx";

const ABACO = {
  divergencia: { nombre: "Divergencia", sub: "hay que debatirlo", img: "megafono" },
  favor: { nombre: "Consenso a favor", sub: "casi todo verde", img: "apreton-manos" },
  contra: { nombre: "Consenso en contra", sub: "casi todo rojo", img: "puerta-aviso" },
};
const DELPHI = {
  delphi: { nombre: "Es Delphi", sub: "rondas, anónimo, a distancia", img: "sobre-carta" },
  no: { nombre: "No es Delphi", sub: "le falta algo clave", img: "mesa-conferencias" },
};

export const ITEMS = [
  { id: "r1-abaco", tema: "T5", tipo: "cajon", cajones: ABACO, va: "divergencia",
    situacion: "En el ábaco de Régnier, tres expertos ponen «muy en desacuerdo» y dos «muy de acuerdo» al relevo generacional.",
    pregunta: "¿Qué muestra esa fila?",
    retro: { favor: "Tres de cinco están en rojo: no hay consenso a favor.", contra: "Dos están en verde oscuro: tampoco hay consenso en contra." },
    bien: "Divergencia: el ábaco no busca acuerdo; muestra dónde debatir." },
  { id: "r2-plano", tema: "T6", tipo: "zona", va: "entrada", punto: { id: "pre", corto: "Precio", inf: 9, dep: 2 },
    situacion: "El precio internacional suma 9 de influencia y 2 de dependencia. Los cortes están en 6.",
    pregunta: "¿En qué zona del plano cae?",
    retro: { enlace: "Depende solo 2: está a la izquierda del corte.", resultado: "Al revés: influye 9 y depende 2.", excluidas: "Influye 9: está arriba del corte.", peloton: "9 y 2 están lejos del cruce." },
    bien: "Entrada: mueve mucho y casi nada lo mueve." },
  { id: "r3-actor", tema: "T7", tipo: "elige", va: "precio",
    situacion: "Para el juego de actores, el pasante listó: el comprador internacional, el gobierno local y «el precio del café».",
    pregunta: "¿Cuál no es actor?",
    opciones: [
      { id: "precio", texto: "El precio del café", retro: "Es una variable: no tiene objetivos ni medios de acción." },
      { id: "gobierno", texto: "El gobierno local", retro: "Decide normas y apoyos: influye en las variables, es actor." },
      { id: "comprador", texto: "El comprador internacional", retro: "Exige calidad y fija condiciones: controla variables, es actor." },
    ] },
  { id: "r4-delphi", tema: "T8", tipo: "cajon", cajones: DELPHI, va: "no",
    situacion: "Otra cooperativa reunió a 12 expertos por videollamada y votaron a mano alzada, en una sola sesión.",
    pregunta: "¿Esa consulta es un Delphi?",
    retro: { delphi: "Se ven y votan a la vista, una vez: sin anonimato ni rondas." },
    bien: "No: sin anonimato y sin segunda ronda, el más fuerte arrastra." },
  { id: "r5-umbral", tema: "T8", tipo: "barras", umbral: 75,
    situacion: "El mini-Delphi de Altomira (inventado) ya volvió. La regla es la de Acero: 75 % de consenso o más.",
    pregunta: "Toca los hechos que quedan dentro.",
    hechos: [
      { id: "jovenes", nombre: "Jóvenes en las fincas", v: 72, dir: "disminuye", si: "72 % no llega a 75 %: queda fuera." },
      { id: "riego", nombre: "Fincas con riego por goteo", v: 81, dir: "aumenta", no: "81 % pasa el 75 %: entra." },
      { id: "sello", nombre: "Café con sello de calidad", v: 76, dir: "aumenta", no: "76 % pasa, por poco: entra." },
    ],
    bien: "Entran el riego (81 %) y el sello (76 %); los jóvenes (72 %) no." },
  { id: "r6-informe", tema: "T8", tipo: "doc", error: "b", titulo: "Resultados del mini-Delphi", autor: "Borrador del pasante · para la asamblea",
    situacion: "El pasante resumió los resultados del mini-Delphi para la asamblea de socios.",
    pregunta: "Toca el renglón equivocado.",
    lineas: [
      { id: "a", texto: "El riego por goteo tuvo 81 % de consenso." },
      { id: "b", texto: "Eso significa que el riego llegará casi seguro." },
      { id: "c", texto: "Los expertos respondieron sin verse." },
      { id: "d", texto: "Hubo dos rondas, con la síntesis en la segunda." },
    ],
    retros: { a: "Bien: así se reporta, como consenso.", c: "Bien: anónimo y a distancia.", d: "Bien: la segunda ronda llevó la síntesis." },
    bien: "El 81 % es acuerdo entre expertos, no certeza ni probabilidad." },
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
      <div className="ph-cajones" role="group" aria-label="Cajones" style={{ gridTemplateColumns: `repeat(${ids.length}, minmax(0, 1fr))` }}>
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
  function tocar(k) {
    if (st.fin || st.fallos >= 2) return;
    if (k === it.va) { setSt({ ...st, fin: true, marcas: { [k]: "bien" }, retro: { estado: "bien", texto: it.bien } }); onFin(st.fallos === 0, k); return; }
    const f = st.fallos + 1; onFallo(k);
    setSt({ ...st, fallos: f, marcas: { ...st.marcas, [k]: "mal" }, retro: { estado: "mal", texto: it.retro[k] } });
    if (f >= 2) setTimeout(() => { setSt((s) => ({ ...s, fin: true, marcas: { ...s.marcas, [it.va]: "bien" }, retro: { estado: "bien", texto: `Va en «${ZONAS_MICMAC[it.va].nombre}». ${it.bien}` } })); onFin(false, k); }, 1100);
  }
  return (
    <div style={{ display: "grid", gap: 10 }}>
      <div className="ph-escena" style={{ padding: "10px 8px 8px 4px" }}>
        <PlanoMicmac puntos={st.fin ? [{ ...it.punto, ok: true }] : []} marcas={st.marcas} onTocar={tocar} deshabilitado={st.fin || st.fallos >= 2} />
      </div>
      <RetroOF estado={st.retro?.estado}>{st.retro?.texto}</RetroOF>
    </div>
  );
}

function Umbral({ it, onFallo, onFin }) {
  const [st, setSt] = useState({ elegidos: [], fallos: 0, marcas: {}, retro: null, revela: false });
  const ok = it.hechos.filter((h) => h.v >= it.umbral).map((h) => h.id);
  function tocar(h) { if (st.revela || st.fallos >= 2) return; setSt((s) => ({ ...s, marcas: {}, retro: null, elegidos: s.elegidos.includes(h) ? s.elegidos.filter((x) => x !== h) : [...s.elegidos, h] })); }
  function comprobar() {
    const malos = it.hechos.filter((h) => st.elegidos.includes(h.id) !== ok.includes(h.id));
    if (!malos.length) { setSt((s) => ({ ...s, revela: true, retro: { estado: "bien", texto: it.bien } })); onFin(st.fallos === 0, st.elegidos.join(",")); return; }
    const f = st.fallos + 1; onFallo(st.elegidos.join(","));
    const p = malos[0]; const texto = st.elegidos.includes(p.id) ? p.si : p.no;
    const marcas = Object.fromEntries(malos.map((h) => [h.id, "mal"]));
    setSt((s) => ({ ...s, fallos: f, marcas, retro: { estado: "mal", texto } }));
    if (f >= 2) setTimeout(() => { setSt((s) => ({ ...s, elegidos: ok, marcas: {}, revela: true, retro: { estado: "bien", texto: `Así queda. ${it.bien}` } })); onFin(false, st.elegidos.join(",")); }, 1300);
  }
  return (
    <div style={{ display: "grid", gap: 10 }}>
      <div className="ph-escena" style={{ padding: "8px 8px 10px" }}>
        <p className="h07-umbral">Umbral: <b>{it.umbral} %</b></p>
        <Barras hechos={it.hechos} umbral={it.umbral} elegidos={st.elegidos} onTocar={tocar} revela={st.revela} marcas={st.marcas} deshabilitado={st.revela || st.fallos >= 2} />
      </div>
      {!st.revela && <button type="button" className="of-boton of-boton--primario" data-comprobar onClick={comprobar} disabled={st.fallos >= 2}>Comprobar</button>}
      <RetroOF estado={st.retro?.estado}>{st.retro?.texto}</RetroOF>
    </div>
  );
}

export default function H07Repaso({ pieza, terminar, onFallo }) {
  const id = pieza?.id ?? "pro-de-h07-repaso";
  const [empezado, setEmpezado] = useState(false);
  const ronda = useRonda(ITEMS.length, terminar);
  const [docBien, setDocBien] = useState(false);
  const [opc, setOpc] = useState(() => barajar(ITEMS[2].opciones));
  useEffect(() => { setDocBien(false); }, [ronda.paso]);
  if (!empezado) {
    return (
      <Portada id={id} css={CSS_DE} onEmpezar={() => { setOpc(barajar(ITEMS[2].opciones)); setEmpezado(true); }}
        escena={<Escena izq={{ id: "carpeta-argollas", alto: 70 }} mascota={<Gerente tamano={160} style={{ flex: "none", margin: "0 -4px" }} />} der={{ id: "sobre-carta", alto: 54 }} alto={210} />}
        papel={PAPEL_PF}
        contexto="Antes de lanzar su mini-Delphi, el comité de Altomira repasa el camino: factores de cambio, variables estratégicas, juego de actores y Delphi."
        reto="Resuelve los seis desafíos del comité." />
    );
  }
  const it = ITEMS[ronda.paso];
  const hojas = ronda.resultados.filter(Boolean).length;
  const temaN = { T5: "Factores de cambio", T6: "Variables estratégicas", T7: "Juego de actores", T8: "Delphi" }[it.tema];
  const fallo = (x) => onFallo?.({ item: it.id, eleccion: x });
  const fin = (ok, x) => ronda.anotar(it.id, ok, x);
  return (
    <div className="of" data-pieza={id}>
      <style>{CSS_PF + CSS_PH6 + CSS_PH7 + CSS_DE + CSS_H07}</style>
      <Progreso total={ITEMS.length} resultados={ronda.resultados} />
      <div className="h07-comite">
        <Gerente tamano={70} animo={ronda.resuelto ? "feliz" : "tranquila"} style={{ flex: "none" }} />
        <span className="h07-carpeta"><Img id="carpeta-argollas" alto={48} /><b>{hojas}/6</b><small>hojas</small></span>
        <p className="h07-tema">{temaN}</p>
      </div>
      <p className="of-caso" key={"caso-" + it.id}>{it.situacion}</p>
      {it.id === "r1-abaco" && (
        <div className="ph-escena" style={{ padding: 8 }}>
          <Mosaico filas={[{ id: "relevo", nombre: "Relevo generacional", votos: ["rr", "vv", "rr", "vv", "rr"] }]} deshabilitado ordenada={ronda.resuelto ? ["relevo"] : []} />
        </div>
      )}
      {it.id === "r4-delphi" && <Panel viaje={ronda.resuelto ? "sala" : "espera"} rotulo={ronda.resuelto ? "Así fue la consulta" : "¿Cómo fue la consulta?"} clave={ronda.paso} />}
      <h2 className="of-consigna">{it.pregunta}</h2>
      {it.tipo === "cajon" && <Cajones key={it.id} it={it} onFallo={fallo} onFin={fin} />}
      {it.tipo === "zona" && <Plano key={it.id} it={it} onFallo={fallo} onFin={fin} />}
      {it.tipo === "barras" && <Umbral key={it.id} it={it} onFallo={fallo} onFin={fin} />}
      {it.tipo === "elige" && (
        <Elige key={it.id} opciones={opc} correcta={it.va} etiqueta="Opciones"
          onResuelta={({ ok, eleccion }) => fin(ok, eleccion)} onFallo={fallo} />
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
.h07-tema { margin: 0 0 0 auto; padding: 4px 8px; border-radius: 8px; border: 1.5px solid #4FC9E0; color: #4FC9E0; font: 700 12px/1.2 "Geist Mono", monospace; text-align: right; max-width: 40%; }
.h07-cajon { min-height: 0; padding: 8px 4px; }
.h07-cajon .ph-cajon-nombre { font-size: 14px; }
.h07-cajon .ph-cajon-sub { font-size: 11px; }
.h07-umbral { margin: 0 0 6px; font: 600 13px/1.2 Geist, Inter, sans-serif; color: #B6BBC5; }
.h07-umbral b { color: #F4F5F7; font-family: "Geist Mono", monospace; }
`;
