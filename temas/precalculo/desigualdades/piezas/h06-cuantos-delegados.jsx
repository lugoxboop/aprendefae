/*
 * pc-de-h06 · ¿CUÁNTOS DELEGADOS CABEN? (Gen) — D7 plantear desde un problema. Medio, 25 FP.
 *
 * Ingenio: Teo trae cuatro topes reales de la logística (bus, recaudo, salón, maletas).
 * Paso 1: el coordinador traduce la FRASE («a lo sumo», «al menos», «más de», «menos de»)
 * eligiendo el signo que falta en la desigualdad ya armada. Paso 2: escribe el ENTERO
 * que pide la pregunta (son personas, maletas, entradas: nada de decimales). Al acertar,
 * el medidor pone dos barras contra el tope (ámbar): la del número y la del siguiente,
 * para VER por qué ese es el último que cabe (o el primero que alcanza).
 * Errores del plan: E-D8 («al menos» como ≤), responder con decimal cuando son personas.
 * Progresión: ≤ con máximo → ≥ con mínimo → > con «desde cuántas» → < con máximo.
 * Respaldo: traducción verbal-simbólica explícita (Koedinger y Nathan, 2004); comprobar el
 * entero en la desigualdad original (plan D7).
 */
import { useEffect, useState } from "react";
import Formula from "../../../../src/mate/Formula.jsx";
import { BotonSeguir, CSS_DG, CSS_EA, CSS_OF, CSS_PR, Elige, Escena, Portada, PreguntaNumero, Progreso, RetroOF, T, Teo, barajar, useRonda } from "./comun/intervalos.jsx";

export const TOPES = [
  { id: "c1", objeto: "tranvia", titulo: "El transporte de la delegación", frase: "a lo sumo", texto: "El transporte cobra 40 fijos más 15 por delegado. El presupuesto es a lo sumo 260.",
    izq: "40 + 15d", der: "260", signo: "≤", v: "d", f: (d) => 40 + 15 * d, tope: 260, pide: "¿Cuántos delegados, como máximo?", pedida: 14, sig: 15,
    retro: { "≥": "«A lo sumo 260» es un techo: no se puede pasar de 260.", "<": "«A lo sumo» deja llegar justo a 260: incluye el igual.", ">": "Al revés: el costo debe quedar por debajo del tope." },
    tipicos: [{ resp: "15", retro: "Con 15: 40 + 225 = 265, se pasa de 260." }, { resp: "14,67", retro: "Son personas: el mayor entero que cumple es 14." }],
    bien: "d ≤ 14,67: el mayor entero es 14." },
  { id: "c2", objeto: "sobre-boleto", titulo: "Entradas al foro", frase: "al menos", texto: "Hay 80 de patrocinio y cada entrada vale 35. Hay que reunir al menos 520.",
    izq: "35e + 80", der: "520", signo: "≥", v: "e", f: (e) => 35 * e + 80, tope: 520, pide: "¿Cuántas entradas, como mínimo?", pedida: 13, sig: 12, menor: true,
    retro: { "≤": "«Al menos 520» es un piso: 520 o más, no menos.", ">": "«Al menos» incluye llegar justo a 520.", "<": "Al revés: lo reunido debe quedar por encima del piso." },
    tipicos: [{ resp: "12", retro: "Con 12: 420 + 80 = 500, no llega a 520." }, { resp: "12,57", retro: "Son entradas enteras: la primera que alcanza es 13." }],
    bien: "e ≥ 12,57: el menor entero es 13." },
  { id: "c3", objeto: "salon-comunal", titulo: "Recargo del salón", frase: "más de", texto: "El salón cobra recargo con más de 60 personas. Hay 18 del equipo y cada delegación trae 4.",
    izq: "18 + 4n", der: "60", signo: ">", v: "n", f: (n) => 18 + 4 * n, tope: 60, pide: "¿Desde cuántas delegaciones hay recargo?", pedida: 11, sig: 10, menor: true,
    retro: { "≥": "Con 60 justos no hay recargo: «más de» no incluye el 60.", "<": "Al revés: hay recargo cuando se PASA de 60.", "≤": "Al revés, y además «más de» no incluye el igual." },
    tipicos: [{ resp: "10", retro: "Con 10: 18 + 40 = 58, no pasa de 60." }, { resp: "10,5", retro: "Son delegaciones enteras: la primera que pasa de 60 es 11." }],
    bien: "n > 10,5: la primera delegación entera es la 11." },
  { id: "c4", objeto: "maleta", titulo: "Maletas en el transporte", frase: "menos de", texto: "El maletero del transporte carga menos de 500 kg. El equipo pesa 140 y cada maleta 23.",
    izq: "140 + 23m", der: "500", signo: "<", v: "m", f: (m) => 140 + 23 * m, tope: 500, pide: "¿Cuántas maletas, como máximo?", pedida: 15, sig: 16,
    retro: { "≤": "«Menos de 500» no deja llegar a 500: sin igual.", ">": "Al revés: el peso debe quedar por debajo de 500.", "≥": "Al revés: es un techo, no un piso." },
    tipicos: [{ resp: "16", retro: "Con 16: 140 + 368 = 508, se pasa." }, { resp: "15,65", retro: "Son maletas: la mayor cantidad entera es 15." }],
    bien: "m < 15,65: el mayor entero es 15." },
];

const CSS = `
.h06-frase { margin: 0; font-size: 15.5px; line-height: 1.45; }
.h06-frase mark { background: rgba(242,193,78,.22); color: #F2C14E; border-radius: 5px; padding: 0 4px; font-weight: 700; }
.h06-des { display: flex; justify-content: center; align-items: center; gap: 8px; font-size: 24px; min-height: 56px; }
.h06-slot { display: inline-grid; place-items: center; min-width: 50px; height: 48px; border-radius: 10px; border: 2px dashed #6F86FF; color: #C9D2FF; font: 800 26px/1 "Geist Mono", monospace; }
.h06-slot[data-lleno="1"] { border-style: solid; border-color: #4FC2B2; color: #F4F5F7; }
.h06-signos .pr-elige { grid-template-columns: repeat(4, minmax(0, 1fr)); }
.h06-signos .pr-elige button { text-align: center; font: 800 26px/1 "Geist Mono", monospace; min-height: 58px; padding: 6px 0; }
.h06-signos .pr-elige .of-retro, .h06-signos .pr-elige [role="status"] { grid-column: 1 / -1; }
.h06-medidor { display: grid; gap: 10px; position: relative; padding: 8px 4px 4px; }
.h06-barra { display: grid; grid-template-columns: 64px 1fr; gap: 8px; align-items: center; font: 600 13px/1.2 "Geist Mono", monospace; color: #B6BBC5; }
.h06-pista { position: relative; height: 30px; border-radius: 8px; background: #1B1E24; }
.h06-relleno { position: absolute; left: 0; top: 0; bottom: 0; border-radius: 8px; display: flex; align-items: center; justify-content: flex-end; padding-right: 6px; color: #0d1220; font: 800 13px/1 "Geist Mono", monospace; transition: width 800ms cubic-bezier(.3,.9,.4,1); }
.h06-tope { position: absolute; top: -6px; bottom: -6px; width: 0; border-left: 3px dashed #F2C14E; }
.h06-tope span { position: absolute; top: -18px; left: -24px; width: 48px; text-align: center; color: #F2C14E; font: 700 12px/1 "Geist Mono", monospace; }
`;

function Medidor({ t }) {
  const [listo, setListo] = useState(false);
  useEffect(() => { const k = setTimeout(() => setListo(true), 80); return () => clearTimeout(k); }, []);
  const max = Math.max(t.f(t.sig), t.tope) * 1.08;
  const filas = [t.pedida, t.sig].sort((a, b) => a - b);
  const ok = (n) => ({ "≤": (a, b) => a <= b, "≥": (a, b) => a >= b, "<": (a, b) => a < b, ">": (a, b) => a > b })[t.signo](t.f(n), t.tope);
  return (
    <div className="dg-pizarra" data-comprueba>
      <p className="of-rotulo" style={{ margin: "2px 4px 18px" }}>El medidor contra el tope</p>
      <div className="h06-medidor">
        {filas.map((n) => (
          <div className="h06-barra" key={n}>
            <span>{t.v} = {n}</span>
            <div className="h06-pista">
              <div className="h06-relleno" style={{ width: listo ? `${(t.f(n) / max) * 100}%` : "0%", background: ok(n) ? T.sol : "transparent", border: ok(n) ? "none" : `2px dashed ${T.dos}`, color: ok(n) ? "#0d1220" : T.dos }}>{t.f(n)} {ok(n) ? "✓" : "✗"}</div>
              <div className="h06-tope" style={{ left: `${(t.tope / max) * 100}%` }}>{n === filas[0] && <span>{t.tope}</span>}</div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default function H06CuantosDelegados({ pieza, terminar, onFallo }) {
  const id = pieza?.id ?? "pc-de-h06-cuantos-delegados";
  const [empezado, setEmpezado] = useState(false);
  const ronda = useRonda(TOPES.length, terminar);
  const t = TOPES[ronda.paso];
  const [signo, setSigno] = useState(null);
  const [limpio, setLimpio] = useState(true);
  const [orden, setOrden] = useState(() => barajar(["≤", "≥", "<", ">"]));

  if (!empezado) {
    return (
      <Portada id={id} css={CSS_EA + CSS_PR + CSS_DG + CSS} onEmpezar={() => setEmpezado(true)}
        escena={<Escena izq={{ id: "maleta", alto: 80 }} mascota={<Teo tamano={160} style={{ flex: "none", margin: "0 -4px" }} />} der={{ id: "tranvia", alto: 86 }} alto={214} />}
        papel="coordinador de logística de la delegación"
        contexto="Teo trae los topes del viaje: «a lo sumo», «al menos», «más de», «menos de». Cada frase es un signo distinto."
        reto="Elige el signo y calcula cuántos caben." />
    );
  }
  function seguir() { setSigno(null); setLimpio(true); setOrden(barajar(["≤", "≥", "<", ">"])); ronda.seguir(); }
  const partes = t.texto.split(t.frase);

  return (
    <div className="of" data-pieza={id}>
      <style>{CSS_OF}{CSS_EA}{CSS_PR}{CSS_DG}{CSS}</style>
      <Progreso total={TOPES.length} resultados={ronda.resultados} />
      <Escena mascota={<Teo tamano={100} animo={ronda.resuelto ? "feliz" : "tranquila"} style={{ flex: "none" }} />} der={{ id: t.objeto, alto: 66, abajo: 24 }} alto={122} style={{ justifyContent: "flex-start" }}>
        <div style={{ paddingBottom: 30, flex: 1 }}><p className="of-rotulo">Tope {ronda.paso + 1} · {t.titulo}</p><p className="of-texto" style={{ fontSize: 14.5, marginTop: 4 }}>En miles y kg (cifras inventadas).</p></div>
      </Escena>
      <div className="dg-pizarra of-cae" key={t.id} data-escena style={{ display: "grid", gap: 8, padding: 12 }}>
        <p className="h06-frase">{partes[0]}<mark>{t.frase}</mark>{partes[1]}</p>
        <div className="h06-des"><Formula tex={t.izq} /><span className="h06-slot" data-lleno={signo ? "1" : undefined}>{signo ?? "?"}</span><Formula tex={t.der} /></div>
      </div>
      {!signo && <h2 className="of-consigna">¿Qué signo dice «{t.frase}»?</h2>}
      {!signo && (
        <div className="h06-signos">
          <Elige key={t.id} etiqueta="El signo" correcta={t.signo} opciones={orden.map((s) => ({ id: s, texto: s, retro: s === t.signo ? `«${t.frase[0].toUpperCase()}${t.frase.slice(1)}» es ${s}.` : t.retro[s] }))}
            onResuelta={({ ok }) => { if (!ok) setLimpio(false); setTimeout(() => setSigno(t.signo), ok ? 500 : 0); }} onFallo={() => { setLimpio(false); onFallo?.({ item: t.id }); }} />
        </div>
      )}
      {signo && !ronda.resuelto && (
        <>
          <RetroOF estado="bien">{`«${t.frase[0].toUpperCase()}${t.frase.slice(1)}» es ${t.signo}. Ahora despeja ${t.v}.`}</RetroOF>
          <h2 className="of-consigna">{t.pide}</h2>
          <PreguntaNumero key={"q" + t.id} pedida={t.pedida} tipicos={t.tipicos} retroBien={t.bien} conFraccion={false} etiqueta={t.pide}
            onResuelta={({ ok, respuesta }) => ronda.anotar(t.id, ok && limpio, `${t.signo} · ${respuesta}`)} onFallo={() => onFallo?.({ item: t.id })} />
        </>
      )}
      {ronda.resuelto && <RetroOF estado="bien">{t.bien}</RetroOF>}
      {ronda.resuelto && <Medidor key={"m" + t.id} t={t} />}
      <BotonSeguir ronda={{ ...ronda, seguir }} />
    </div>
  );
}
