/*
 * c1-opt-h05 · LA TASA QUE MÁS RECAUDA (Gen) — O8 optimización: plantear, derivar, verificar (E-O5). Difícil, 50 FP.
 *
 * Ingenio: Teo trae el modelo del impuesto: si la tasa sube, la gente compra menos y la base
 * gravable baja, B(t) = 800 − 20t. El paso de plantear VIENE DADO (efecto del ejemplo resuelto
 * que se retira, plan O8): R(t) = (t/100)·B(t) = 8t − 0,2t². El analista resuelve el resto:
 * la tasa del máximo, el recaudo ahí, y la VERIFICACIÓN con R″. Al acertar la tasa, se abre el
 * simulador: un deslizador mueve t y la URNA ilustrada se llena hasta R(t) (indicador exacto sobre
 * un objeto ilustrado; gancho visual). Cierra con un segundo encargo del mismo despacho: cuántos
 * fiscalizadores minimizan el costo por cada mil millones recaudados, C(f) = 2f + 200/f.
 * Errores del plan: E-O5 no verificar que es máximo (s3); optimizar la variable equivocada (s2
 * pide R(20), no t ni B); en s4, la raíz negativa y olvidar la raíz.
 * Progresión: derivar e igualar (s1) → evaluar (s2) → verificar con R″ (s3) → problema nuevo con
 * cociente, mínimo (s4).
 * Respaldo: ejemplo resuelto que se retira (Sweller, efecto del problema completado; Renkl
 * 2002); predecir antes de explorar el simulador (generación, Slamecka y Graf 1978).
 * Fidelidad (Stewart §4.7, ej. 57–62): plantear la función objetivo, hallar críticos, verificar con
 * la prueba de la segunda derivada o los bordes. Modelo inventado, se dice. Cifras distintas de
 * O8 (R(t) = 100t(1 − t), g + 400/g).
 */
import { useState } from "react";
import Formula from "../../../../src/mate/Formula.jsx";
import { BotonSeguir, CSS_DER, CSS_DG, CSS_EA, CSS_EO, CSS_FL, CSS_OF, CSS_OT, CSS_PR, Cf, Deslizador, Elige, Escena, Gato, Ilustrado, PAPEL_T11, Pizarra, Portada, PreguntaNumero, Progreso, R, Teo, barajar, nn, tangenteSeg, useRonda } from "./comun-hacer.jsx";

export const ITEMS = [
  { id: "s1", tipo: "num", pregunta: "¿Qué tasa t hace R′(t) = 0?", prefijo: "t =", pedida: 20,
    tipicos: [{ valor: 40, retro: "−0,2t² se deriva a −0,4t: 8 − 0,4t = 0 da t = 20." }, { valor: 0, retro: "Con t = 0 no se cobra: R(0) = 0. Iguala R′(t) a 0." }, { valor: 10, retro: "R′(t) = 8 − 0,4t; 8 ÷ 0,4 = 20, no 10." }],
    bien: "R′(t) = 8 − 0,4t = 0 ⇒ t = 20 %." },
  { id: "s2", tipo: "num", pregunta: "¿Cuánto recauda con t = 20?", prefijo: "R(20) =", pedida: 80,
    tipicos: [{ valor: 20, retro: "20 es la tasa. Te piden el recaudo, R(20)." }, { valor: 0, retro: "0 es R′(20). Te piden R(20)." }, { valor: 400, retro: "400 es la base B(20). El recaudo es el 20 % de ella." }, { valor: 160, retro: "Falta restar 0,2 · 20² = 80: 160 − 80." }],
    bien: "R(20) = 160 − 80 = 80 mil millones (el 20 % de B(20) = 400)." },
  { id: "s3", tipo: "elige", pregunta: "¿Cómo sabes que t = 20 da un máximo?", correcta: "a",
    opciones: [
      { id: "a", texto: "R″(t) = −0,4 < 0: cóncava hacia abajo, es un pico.", retro: "Eso: prueba de la segunda derivada. Es el máximo." },
      { id: "b", texto: "R′(20) = 0 basta: todo crítico es máximo.", retro: "No basta: un crítico también puede ser valle o nada." },
      { id: "c", texto: "R″(t) = −0,4 < 0: es un mínimo.", retro: "f″ < 0 es arco ∩: el crítico es la cima, no el fondo." },
    ] },
  { id: "s4", tipo: "num", pregunta: "¿Cuántos fiscalizadores minimizan C(f)?", prefijo: "f =", pedida: 10, nuevo: true,
    tipicos: [{ valor: 100, retro: "f² = 100 da f = 10: falta la raíz." }, { valor: -10, retro: "No hay fiscalizadores negativos: solo f = 10 sirve." }, { valor: 40, retro: "40 es el costo C(10). Te piden cuántos fiscalizadores." }],
    bien: "C′(f) = 2 − 200/f² = 0 ⇒ f = 10; C″ > 0: mínimo, C(10) = 40." },
];

export default function H05TasaRecaudo({ pieza, terminar, onFallo }) {
  const id = pieza?.id ?? "c1-opt-h05-tasa-recaudo";
  const [empezado, setEmpezado] = useState(false);
  const ronda = useRonda(ITEMS.length, terminar);
  const it = ITEMS[ronda.paso];
  const [t, setT] = useState(10);
  const [ops] = useState(() => barajar(ITEMS[2].opciones));
  const listo = ronda.resuelto;
  const css = CSS_OF + CSS_EA + CSS_PR + CSS_DG + CSS_FL + CSS_EO + CSS_DER + CSS_OT + CSS_H05;

  if (!empezado) {
    return (
      <Portada id={id} css={css} onEmpezar={() => setEmpezado(true)}
        escena={<Escena izq={{ id: "urna-vidrio", alto: 92 }} mascota={<Teo tamano={165} style={{ flex: "none", margin: "0 -4px" }} />} der={{ id: "edificio-banco", alto: 84 }} alto={216} />}
        papel={PAPEL_T11}
        contexto="Si la tasa del impuesto sube, la gente compra menos y la base gravable baja. Teo quiere la tasa que más recauda. Modelo de ejemplo."
        reto="Halla la tasa óptima y demuestra que es máximo." />
    );
  }

  const simulador = ronda.paso > 0 || listo;
  const fiscal = !!it.nuevo;
  const nivel = Math.max(0, R(t)) / 80;
  return (
    <div className="of" data-pieza={id}>
      <style>{css}</style>
      <Progreso total={ITEMS.length} resultados={ronda.resultados} />
      {!fiscal ? (
        <div className="h05-modelo of-cae">
          <p className="of-rotulo">Paso dado: plantear</p>
          <div className="h05-pasos">
            <Formula tex="B(t) = 800 - 20t" />
            <Formula tex="R(t) = \tfrac{t}{100}\,B(t) = 8t - 0{,}2t^2" />
          </div>
          <p className="ot-nota">B: base gravable · R: recaudo, en miles de millones · t: tasa en %</p>
        </div>
      ) : (
        <div className="ot-escena of-cae" key="fiscal">
          <Ilustrado id="portafolio" alto={56} style={{ flex: "none" }} />
          <div style={{ minWidth: 0 }}>
            <p className="of-rotulo">Segundo encargo: cobrarlo</p>
            <div className="ot-dato"><Formula tex="C(f) = 2f + \dfrac{200}{f}" /></div>
            <p className="ot-nota">C: costo por cada mil millones recaudados · f: fiscalizadores</p>
          </div>
        </div>
      )}
      {!fiscal && simulador && (
        <div className="h05-sim of-cae" data-simulador>
          <div className="h05-urna" role="img" aria-label={`Urna del recaudo: R(${t}) = ${nn(R(t))} de 80 posibles`}>
            <Ilustrado id="urna-vidrio" alto={120} style={{ position: "relative", zIndex: 1 }} />
            <span className="h05-nivel" style={{ "--n": `${Math.round(nivel * 100)}%` }} aria-hidden="true" />
            <b className="h05-cifra">R = {nn(R(t))}</b>
          </div>
          <Pizarra x={[0, 40]} y={[0, 90]} marcas={5} marcasY={20} alto={170} rotuloX="t (%)" rotuloY="R"
            titulo={`Recaudo R(t). En t = ${t}: ${nn(R(t))}.`}
            curvas={[{ f: R, color: "s", ancho: 3.5 }]}
            segmentos={t === 20 ? [tangenteSeg(R, 0, 20, { medio: 7 })] : []}
            puntos={[{ id: "t", x: t, y: R(t), color: "k", etiqueta: `R = ${nn(R(t))}`, dx: t > 24 ? -64 : 8, dy: -10 }]} />
        </div>
      )}
      {!fiscal && simulador && <Deslizador etiqueta="Tasa t" valor={t} min={0} max={40} paso={5} onCambio={setT} formato={(v) => `${v} %`} />}
      {fiscal && listo && (
        <Pizarra x={[0, 30]} y={[0, 110]} marcas={5} marcasY={20} alto={190} rotuloX="f" rotuloY="C"
          titulo="Costo C(f), con mínimo en f = 10: C(10) = 40." curvas={[{ f: Cf, color: "s", ancho: 3.5, desde: 2 }]}
          segmentos={[tangenteSeg(Cf, 0, 10, { medio: 5 })]} puntos={[{ id: "m", x: 10, y: 40, color: "k", etiqueta: "▼ C(10) = 40", dx: 8, dy: 22 }]} />
      )}
      {listo && <p className="eo-gato of-cae" style={{ margin: 0 }}><Gato tamano={50} animo="feliz" /><span className="of-texto" style={{ fontSize: 15 }}>{fiscal ? "Plana en 10 y cóncava hacia arriba: el fondo del valle." : ronda.paso === 0 ? "Mueve la tasa: la urna se llena hasta R(t)." : "La tangente es plana en t = 20, la cima."}</span></p>}
      {!listo && <h2 className="of-consigna">{it.pregunta}</h2>}
      {it.tipo === "num" ? (
        <PreguntaNumero key={it.id} pedida={it.pedida} tipicos={it.tipicos} retroBien={it.bien} conFraccion={false} etiqueta={it.pregunta}
          prefijo={<span className="eo-prefijo">{it.prefijo}</span>}
          onResuelta={({ ok, respuesta }) => { if (it.id === "s1") setT(20); ronda.anotar(it.id, ok, respuesta); }} onFallo={() => onFallo?.({ item: it.id })} />
      ) : (
        <Elige key={it.id} opciones={ops} correcta={it.correcta} etiqueta="Verificación"
          onResuelta={({ ok, eleccion }) => ronda.anotar(it.id, ok, eleccion)} onFallo={(o) => onFallo?.({ item: it.id, eleccion: o })} />
      )}
      <BotonSeguir ronda={ronda} />
    </div>
  );
}

const CSS_H05 = `
.h05-modelo { display: grid; gap: 6px; padding: 10px 12px; border-radius: 14px; background: #F6F1E7; color: #1c2a5c; box-shadow: 0 8px 18px rgba(0,0,0,.35); }
.h05-modelo p { margin: 0; }
.h05-modelo .of-rotulo { color: #555c6b; }
.h05-modelo .ot-nota { color: #555c6b; }
.h05-pasos { display: grid; gap: 4px; font-size: 18px; overflow-x: auto; }
.h05-sim { display: grid; grid-template-columns: auto 1fr; gap: 8px; align-items: center; padding: 8px; border-radius: 16px; background: #141925; border: 1.5px solid #3a4560; }
.h05-urna { position: relative; display: grid; justify-items: center; }
.h05-nivel { position: absolute; left: 22%; right: 22%; bottom: 14%; height: calc(var(--n) * .62); border-radius: 4px; z-index: 2; opacity: .85;
  background: repeating-linear-gradient(0deg, #F2C14E 0 6px, #d9a72f 6px 9px); transition: height 500ms ease; }
.h05-cifra { position: absolute; top: 4px; right: 0; z-index: 3; padding: 2px 8px; border-radius: 8px; background: #F6F1E7; color: #1c2a5c; font: 800 15px/1.2 "Geist Mono", monospace; }
@media (max-width: 360px) { .h05-sim { grid-template-columns: 1fr; } .h05-urna img { height: 90px; width: auto; } }
@media (prefers-reduced-motion: reduce) { .h05-nivel { transition: none; } }
`;
