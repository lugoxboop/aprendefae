/*
 * pc-pr-h06 · LA COMISIÓN QUE CRECE (Gen) — P7 regla de tres compuesta: cada magnitud se
 * compara con la INCÓGNITA por separado (las demás quietas). Difícil.
 *
 * Ingenio: la comisión crece y Teo trae casos con tres o cuatro magnitudes. Sobre la tabla
 * (antes / ahora) el coordinador pone una flecha a cada magnitud: «directa» o «inversa»
 * respecto de la columna con «?». Cada decisión hace caer su fracción en la cuenta, ya
 * orientada (directa: nuevo/viejo; inversa: viejo/nuevo, como P7); con todas puestas, escribe el
 * número. Progresión: k1 dos directas; k2 una inversa y una directa; k3 inversa que baja;
 * k4 tres magnitudes, dos inversas. Error del plan: comparar las magnitudes entre sí y no
 * con la incógnita (retro propia en cada flecha).
 * Respaldo: ejemplo resuelto con tabla de flechas (plan P7); una magnitud a la vez
 * (carga cognitiva, Sweller, 1988).
 */
import { useState } from "react";
import Formula from "../../../../src/mate/Formula.jsx";
import { BotonSeguir, CSS_EA, CSS_OF, CSS_PR, Elige, Escena, Hoja, Portada, PreguntaNumero, Progreso, Teo, useRonda } from "./comun/delegacion.jsx";

export const ITEMS = [
  { id: "k1", titulo: "La comida de la comisión", objeto: "alacena", caso: "6 delegados gastan 480 mil pesos en comida en 4 días.",
    inc: { nombre: "miles de pesos", que: "el gasto", antes: 480 }, pedida: 800,
    mags: [
      { nombre: "delegados", antes: 6, ahora: 8, tipo: "directa", pregunta: "Con más delegados (mismos días), ¿más o menos gasto?" },
      { nombre: "días", antes: 4, ahora: 5, tipo: "directa", pregunta: "Con más días (mismos delegados), ¿más o menos gasto?" }],
    pregunta: "¿Cuánto gastan 8 delegados en 5 días?",
    tipicos: [{ resp: "640", retro: "Faltó la fracción de los días: también × 5/4." }, { resp: "600", retro: "Faltó la fracción de los delegados: también × 8/6." }],
    bien: "480 · 8/6 · 5/4 = 800 mil pesos." },
  { id: "k2", titulo: "Traducir el informe", objeto: "maquina-escribir", caso: "4 traductores traducen 120 páginas en 3 días.",
    inc: { nombre: "días", que: "los días", antes: 3 }, pedida: 4,
    mags: [
      { nombre: "traductores", antes: 4, ahora: 5, tipo: "inversa", pregunta: "Con más traductores (mismas páginas), ¿más o menos días?" },
      { nombre: "páginas", antes: 120, ahora: 200, tipo: "directa", pregunta: "Con más páginas (mismos traductores), ¿más o menos días?" }],
    pregunta: "¿Cuántos días para 200 páginas con 5 traductores?",
    tipicos: [{ resp: "25/4", retro: "Los traductores van al revés: más traductores, menos días (× 4/5)." }, { resp: "6,25", retro: "Los traductores van al revés: más traductores, menos días (× 4/5)." }],
    bien: "3 · 4/5 · 200/120 = 4 días." },
  { id: "k3", titulo: "Los buses del aeropuerto", objeto: "senal-vial", caso: "5 buses llevan a 200 delegados en 4 viajes.",
    inc: { nombre: "viajes", que: "los viajes", antes: 4 }, pedida: 8,
    mags: [
      { nombre: "buses", antes: 5, ahora: 2, tipo: "inversa", pregunta: "Con menos buses (mismos delegados), ¿más o menos viajes?", alReves: true },
      { nombre: "delegados", antes: 200, ahora: 160, tipo: "directa", pregunta: "Con menos delegados (mismos buses), ¿más o menos viajes?", alReves: true }],
    pregunta: "¿Cuántos viajes harán 2 buses con 160 delegados?",
    tipicos: [{ resp: "32/25", retro: "Los buses van al revés: menos buses, MÁS viajes (× 5/2)." }, { resp: "1,28", retro: "Los buses van al revés: menos buses, MÁS viajes (× 5/2)." }, { resp: "10", retro: "Faltó la fracción de los delegados: × 160/200." }],
    bien: "4 · 5/2 · 160/200 = 8 viajes." },
  { id: "k4", titulo: "Las cabinas de traducción", objeto: "tarima-armando", caso: "3 técnicos, 8 horas al día, montan 6 cabinas en 4 días.",
    inc: { nombre: "días", que: "los días", antes: 4 }, pedida: 8,
    mags: [
      { nombre: "técnicos", antes: 3, ahora: 4, tipo: "inversa", pregunta: "Con más técnicos (lo demás igual), ¿más o menos días?" },
      { nombre: "horas al día", antes: 8, ahora: 6, tipo: "inversa", pregunta: "Con menos horas al día (lo demás igual), ¿más o menos días?", alReves: true },
      { nombre: "cabinas", antes: 6, ahora: 12, tipo: "directa", pregunta: "Con más cabinas (lo demás igual), ¿más o menos días?" }],
    pregunta: "¿Cuántos días con 4 técnicos, 6 horas, 12 cabinas?",
    tipicos: [{ resp: "9/2", retro: "Las horas al día van al revés: menos horas, MÁS días (× 8/6)." }, { resp: "4,5", retro: "Las horas al día van al revés: menos horas, MÁS días (× 8/6)." }, { resp: "6", retro: "Faltó la fracción de las horas al día: × 8/6." }],
    bien: "4 · 3/4 · 8/6 · 12/6 = 8 días." },
];

const CSS = `
.h06-tabla { border-collapse: collapse; width: 100%; font: 700 17px/1.1 "Geist Mono", ui-monospace, monospace; table-layout: fixed; }
.h06-tabla th { font: 600 12.5px/1.2 Geist, Inter, sans-serif; color: #565C66; padding: 0 3px 6px; text-align: center; vertical-align: bottom; }
.h06-tabla th.inc { color: #6b4fd8; }
.h06-tabla td { text-align: center; padding: 7px 2px; border-top: 1px solid #d9cfbd; color: #0b7d93; }
.h06-tabla td.inc { color: #6b4fd8; background: rgba(185,164,255,.16); }
.h06-tabla td.lado { font: 600 12.5px/1 Geist, Inter, sans-serif; color: #565C66; text-align: left; width: 46px; }
.h06-flecha { display: inline-block; min-width: 30px; padding: 2px 4px; border-radius: 7px; font: 800 13px/1.1 Geist, Inter, sans-serif; }
.h06-flecha[data-tipo="directa"] { color: #0b7d93; border: 2px solid #0b7d93; }
.h06-flecha[data-tipo="inversa"] { color: #6b4fd8; border: 2px dashed #6b4fd8; }
.h06-flecha[data-tipo="?"] { color: #565C66; border: 2px dotted #9aa0aa; }
.h06-cuenta { margin-top: 10px; font-size: 21px; text-align: center; min-height: 48px; }
`;
const VER = (t) => (t === "directa" ? "↑ D" : t === "inversa" ? "↓ I" : "?");

export default function H06ComisionCrece({ pieza, terminar, onFallo }) {
  const [empezado, setEmpezado] = useState(false);
  const ronda = useRonda(ITEMS.length, terminar);
  const id = pieza?.id ?? "pc-pr-h06-comision-crece";
  const [m, setM] = useState(0);
  const [okFlechas, setOkFlechas] = useState(true);

  if (!empezado) {
    return (
      <Portada id={id} css={CSS_EA + CSS_PR + CSS} onEmpezar={() => setEmpezado(true)}
        escena={<Escena izq={{ id: "tablero-organigrama", alto: 96 }} mascota={<Teo tamano={165} style={{ flex: "none", margin: "0 -4px" }} />} der={{ id: "tarima-armando", alto: 84 }} alto={210} />}
        papel="coordinador de logística de la delegación"
        contexto="La comisión crece: cambian a la vez los delegados, los días y el trabajo. Cada magnitud se compara con la incógnita, una a la vez, con las demás fijas."
        reto="Pon la flecha a cada magnitud y calcula." />
    );
  }

  const it = ITEMS[ronda.paso];
  const listas = ronda.resuelto ? it.mags.length : m;
  const mag = it.mags[m];
  const frac = (g) => (g.tipo === "directa" ? `\\tfrac{${g.ahora}}{${g.antes}}` : `\\tfrac{${g.antes}}{${g.ahora}}`);
  const cuenta = `x = ${it.inc.antes}${it.mags.slice(0, listas).map((g) => `\\cdot ${frac(g)}`).join("")}${ronda.resuelto ? ` = ${it.pedida}` : ""}`;
  const opciones = [
    { id: "directa", texto: "Más → más (directa)" },
    { id: "inversa", texto: "Más → menos (inversa)" },
  ].map((o) => {
    const textoA = mag?.alReves ? { directa: "Menos → menos (directa)", inversa: "Menos → más (inversa)" }[o.id] : o.texto;
    const ok = o.id === mag?.tipo;
    return { ...o, texto: textoA, retro: ok ? `${mag?.nombre}: ${mag?.tipo}. Su fracción entra ${mag?.tipo === "directa" ? "nuevo/viejo" : "viejo/nuevo"}.` : `Piensa solo en ${mag?.nombre} y ${it.inc.que}, con lo demás fijo.` };
  });

  function flecha({ ok }) {
    if (!ok) setOkFlechas(false);
    setTimeout(() => setM((x) => x + 1), 900);
  }
  function seguir() { setM(0); setOkFlechas(true); ronda.seguir(); }

  return (
    <div className="of" data-pieza={id}>
      <style>{CSS_OF}{CSS_EA}{CSS_PR}{CSS}</style>
      <Progreso total={ITEMS.length} resultados={ronda.resultados} />
      <Escena izq={{ id: it.objeto, alto: 76, abajo: 24 }} mascota={<Teo tamano={104} animo={ronda.resuelto ? "feliz" : "tranquila"} style={{ flex: "none" }} />} alto={126} style={{ justifyContent: "flex-start" }}>
        <div style={{ paddingBottom: 30, minWidth: 0, flex: 1 }}>
          <p className="of-rotulo">{it.titulo}</p>
          <p className="of-texto" style={{ fontSize: 14.5, marginTop: 4 }}>Cifras inventadas.</p>
        </div>
      </Escena>
      <p className="of-caso" key={it.id}>{it.caso}</p>
      <Hoja rotulo="La tabla de flechas">
        <table className="h06-tabla" aria-label="Tabla antes y ahora">
          <thead>
            <tr><th aria-hidden="true" style={{ width: 46 }} />{it.mags.map((g) => <th key={g.nombre}>{g.nombre}</th>)}<th className="inc">{it.inc.nombre}</th></tr>
            <tr><th />{it.mags.map((g, k) => <th key={g.nombre}><span className="h06-flecha of-cae" data-tipo={k < listas ? g.tipo : "?"}>{k < listas ? VER(g.tipo) : "?"}</span></th>)}<th /></tr>
          </thead>
          <tbody>
            <tr><td className="lado">viejo</td>{it.mags.map((g) => <td key={g.nombre}>{g.antes}</td>)}<td className="inc">{it.inc.antes}</td></tr>
            <tr><td className="lado">nuevo</td>{it.mags.map((g) => <td key={g.nombre}>{g.ahora}</td>)}<td className="inc">{ronda.resuelto ? it.pedida : "x"}</td></tr>
          </tbody>
        </table>
        <div className="h06-cuenta" aria-live="polite"><Formula tex={cuenta} /></div>
      </Hoja>
      {m < it.mags.length && !ronda.resuelto ? (
        <>
          <h2 className="of-consigna">{mag.pregunta}</h2>
          <Elige key={it.id + m} opciones={opciones} correcta={mag.tipo} etiqueta={`Flecha de ${mag.nombre}`} onResuelta={flecha} onFallo={() => onFallo?.({ item: it.id, magnitud: mag.nombre })} />
        </>
      ) : (
        <>
          {!ronda.resuelto && <h2 className="of-consigna">{it.pregunta}</h2>}
          <PreguntaNumero key={"n" + it.id} pedida={it.pedida} tipicos={it.tipicos} retroBien={it.bien} etiqueta={it.pregunta}
            prefijo={<span style={{ font: "700 20px/1 Geist Mono, monospace", color: "#B9A4FF", whiteSpace: "nowrap" }}>x =</span>}
            onResuelta={({ ok, respuesta }) => ronda.anotar(it.id, ok && okFlechas, respuesta)} onFallo={() => onFallo?.({ item: it.id, paso: "numero" })} />
        </>
      )}
      <BotonSeguir ronda={{ ...ronda, seguir }} />
    </div>
  );
}
