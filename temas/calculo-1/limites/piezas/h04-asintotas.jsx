/*
 * c1-lim-h04 · ASÍNTOTAS DEL COSTO PROMEDIO (Gen) — M3 límites infinitos, M7 al infinito, M8 grados.
 * Medio, 25 FP.
 *
 * Ingenio: la pizarra tiene un control de ALEJAR (x hasta 20, 200, 2000). En los límites al
 * infinito, al acertar, el analista aleja la gráfica y ve la curva pegarse al nivel ámbar: el
 * límite es ese nivel. En los límites infinitos, la recta vertical a guiones aparece y los dos
 * puntos (cian por la izquierda, cuadro rosa por la derecha) se disparan en sentidos opuestos:
 * el signo depende del lado. En a5 la curva CRUZA su asíntota en x = 15 y se ve.
 * Errores del plan: E-M3 ∞/∞ = 1 (a1, a4); E-M5 el signo sin mirar el lado (a2, a3); E-M4 «la
 * curva nunca cruza su asíntota horizontal» (a5); el atajo de grados al revés (a6).
 * Progresión: dividir entre q (a1) → los dos lados de una vertical (a2, a3) → grados iguales
 * (a4) → el cruce (a5) → grado mayor abajo (a6).
 * Respaldo: manipular la escala para ver el comportamiento a largo plazo (simulación, de Jong,
 * 2006); refutar una creencia con una predicción que falla (Kowalski y Taylor, 2009).
 * Cifras distintas de M3 (1/(x − 3), 500/(q + 4)), M7 ((2x² + x)/(x² + 1)) y M8.
 */
import { useState } from "react";
import Formula from "../../../../src/mate/Formula.jsx";
import { BotonSeguir, CSS_DG, CSS_EA, CSS_EO, CSS_FL, CSS_LIM, CSS_OF, CSS_PR, Escena, Gato, Ilustrado, MAS, MENOS, NO, PAPEL, Pizarra, Portada, PreguntaLimite, Progreso, Teo, acercamiento, useAcerca, useRonda, vL } from "./comun-hacer.jsx";

const cProm = (q) => (3 * q + 200) / q;
const sat = (x) => 6 / (x - 10);
const r4 = (x) => (6 * x * x + x) / (2 * x * x + 5);
const r6 = (x) => (4 * x + 1) / (x * x + 3);

export const ITEMS = [
  { id: "a1", tipo: "inf", ilustrado: "bolsa-dinero", dato: "Costo promedio por votante (miles de pesos), con q miles de votantes.", tex: "\\lim_{q\\to\\infty}\\dfrac{3q+200}{q}", f: cProm, nivel: 3, pedida: 3, y: [0, 12], my: 3, v: "q",
    tipicos: [{ valor: 1, retro: "∞/∞ no es 1. Divide entre q: 3 + 200/q." }, { valor: 0, retro: "200/q sí va a 0, pero queda el 3." }, { valor: MAS, retro: "El costo baja, no crece: 3 + 200/q se acerca a 3." }],
    bien: "3 + 200/q → 3: el costo promedio se acerca a 3 mil pesos." },
  { id: "a2", tipo: "vert", ilustrado: "turnero", dato: "Modelo de la fila de votación: S(x) = 6/(x − 10). Cerca de x = 10, por la derecha.", tex: "\\lim_{x\\to 10^{+}}\\dfrac{6}{x-10}", f: sat, a: 10, lados: "der", pedida: MAS,
    tipicos: [{ valor: MENOS, retro: "Por la derecha x − 10 es positivo y pequeño: 6 entre (+) es +∞." }, { valor: NO, retro: "Crece sin fin: eso se escribe +∞, un límite infinito." }, { valor: 0, retro: "Abajo va a 0, arriba queda 6: el cociente se dispara." }],
    bien: "x = 10,01 da 6/0,01 = 600: crece sin fin, +∞." },
  { id: "a3", tipo: "vert", ilustrado: "turnero", dato: "El mismo modelo S(x) = 6/(x − 10). Ahora por la izquierda de 10.", tex: "\\lim_{x\\to 10^{-}}\\dfrac{6}{x-10}", f: sat, a: 10, lados: "izq", pedida: MENOS,
    tipicos: [{ valor: MAS, retro: "Mira el signo: con x = 9,99, x − 10 = −0,01. Da −600." }, { valor: NO, retro: "Por la izquierda baja sin fin: eso es −∞." }],
    bien: "x = 9,99 da 6/(−0,01) = −600: baja sin fin, −∞. Asíntota vertical en x = 10." },
  { id: "a4", tipo: "inf", ilustrado: "pantalla-proyeccion", dato: "Votos por cada anuncio visto, con x miles de anuncios.", tex: "\\lim_{x\\to\\infty}\\dfrac{6x^{2}+x}{2x^{2}+5}", f: r4, nivel: 3, pedida: 3, y: [0, 6], my: 1, v: "x",
    tipicos: [{ valor: 1, retro: "∞/∞ no es 1. Divide entre x²: queda 6/2." }, { valor: 6, retro: "Falta el 2 de abajo: los dos se dividen entre x², 6/2." }, { valor: MAS, retro: "Mismo grado arriba y abajo: va a un número, 6/2." }],
    bien: "Mismo grado: 6/2 = 3. Asíntota horizontal y = 3." },
  { id: "a5", tipo: "cruce", ilustrado: "pantalla-proyeccion", dato: "La misma curva. ¿Toca alguna vez su asíntota y = 3?", tex: "\\dfrac{6x^{2}+x}{2x^{2}+5} = 3\\quad x = \\;?", f: r4, nivel: 3, pedida: 15, y: [2, 3.4], my: 0.2, v: "x", zoom: [0, 40],
    tipicos: [{ valor: NO, retro: "Sí la toca: iguala a 3 y despeja. 6x² + x = 6x² + 15." }, { valor: 3, retro: "3 es la altura. Te piden la x: 6x² + x = 6x² + 15." }, { valor: 5, retro: "Multiplica bien: 3(2x² + 5) = 6x² + 15." }],
    bien: "x = 15: la curva cruza su asíntota y luego se le pega desde arriba." },
  { id: "a6", tipo: "inf", ilustrado: "bolsa-dinero", dato: "Donación por visitante de la página, con x miles de visitas.", tex: "\\lim_{x\\to\\infty}\\dfrac{4x+1}{x^{2}+3}", f: r6, nivel: 0, pedida: 0, y: [-0.5, 2.5], my: 0.5, v: "x",
    tipicos: [{ valor: 4, retro: "Arriba grado 1, abajo grado 2: abajo crece más rápido. Va a 0." }, { valor: MAS, retro: "Al revés: el grado mayor está abajo, así que va a 0." }, { valor: 1, retro: "∞/∞ no es 1. Divide entre x²: 4/x + 1/x² → 0." }],
    bien: "Grado mayor abajo: va a 0. La asíntota horizontal es y = 0." },
];
const ZOOMS = [20, 200, 2000];
const r = (v) => vL(Math.round(v * 1000) / 1000, 3);
function gato(it) {
  if (it.tipo === "cruce") return "Con x = 15 da 1365/455 = 3. Una asíntota horizontal sí se puede cruzar.";
  if (it.tipo === "vert") {
    const xs = it.lados === "der" ? [10.1, 10.01, 10.001] : [9.9, 9.99, 9.999];
    return `Me acerqué a 10: ${xs.map((x) => `S(${vL(x, 3)}) = ${vL(Math.round(it.f(x)))}`).join(" · ")}.`;
  }
  return `Me alejé: ${[10, 100, 1000].map((x) => `${it.v} = ${x} da ${r(it.f(x))}`).join(" · ")}.`;
}

export default function H04Asintotas({ pieza, terminar, onFallo }) {
  const id = pieza?.id ?? "c1-lim-h04-asintotas";
  const [empezado, setEmpezado] = useState(false);
  const ronda = useRonda(ITEMS.length, terminar);
  const it = ITEMS[ronda.paso];
  const [zoom, setZoom] = useState(0);
  const listo = ronda.resuelto;
  const p = useAcerca(listo);
  const css = CSS_OF + CSS_EA + CSS_PR + CSS_DG + CSS_FL + CSS_EO + CSS_LIM;

  if (!empezado) {
    return (
      <Portada id={id} css={css} onEmpezar={() => setEmpezado(true)}
        escena={<Escena izq={{ id: "bolsa-dinero", alto: 84 }} mascota={<Teo tamano={165} style={{ flex: "none", margin: "0 -4px" }} />} der={{ id: "pantalla-proyeccion", alto: 92 }} alto={214} />}
        papel={PAPEL}
        contexto="Teo quiere saber a qué nivel se estabilizan las cifras de la campaña cuando crecen, y dónde se disparan. Cifras de ejemplo."
        reto="Escribe cada límite y aleja la gráfica para comprobarlo." />
    );
  }

  function seguir() { setZoom(0); ronda.seguir(); }
  let grafica;
  if (it.tipo === "vert") {
    grafica = (
      <Pizarra x={[5, 15]} y={[-24, 24]} marcas={1} marcasY={8} alto={230} margenIzq={30} rotuloX="x" rotuloY=""
        titulo={`S(x) = 6/(x − 10) cerca de x = 10${listo ? `: ${it.bien}` : ""}`}
        curvas={[{ f: it.f, color: "s", ancho: 3.5, desde: 5, hasta: 9.999 }, { f: it.f, color: "s", ancho: 3.5, desde: 10.001, hasta: 15 }]}
        segmentos={listo ? [{ x1: 10, y1: -24, x2: 10, y2: 24, color: "k", guion: true, ancho: 2, rotulo: "x = 10", dx: -36, dy: -50 }] : []}
        hijos={(ej) => (listo ? acercamiento(ej, { a: 10, fi: it.f, p: p * 0.88, desde: 3, lados: it.lados, x0: 5 }) : null)} />
    );
  } else {
    const xMax = it.zoom ? it.zoom[1] : ZOOMS[zoom];
    grafica = (
      <Pizarra x={[0, xMax]} y={it.y} marcas={xMax / 10} marcasY={it.my} alto={230} margenIzq={34} rotuloX={it.v} rotuloY=""
        titulo={`Curva y nivel y = ${vL(it.nivel)}, con ${it.v} hasta ${xMax}`}
        curvas={[{ f: it.f, color: "s", ancho: 3.5, desde: xMax / 400, hasta: xMax }]}
        rectas={listo || it.tipo === "cruce" ? [{ m: 0, b: it.nivel, color: "k", guion: true, ancho: 2 }] : []}
        puntos={listo && it.tipo === "cruce" ? [{ id: "c", x: 15, y: 3, color: "p", etiqueta: "x = 15", dx: 8, dy: -12 }] : []} />
    );
  }

  return (
    <div className="of" data-pieza={id}>
      <style>{css}</style>
      <Progreso total={ITEMS.length} resultados={ronda.resultados} />
      <div className="eo-dato of-cae" key={it.id}>
        <Ilustrado id={it.ilustrado} alto={54} style={{ flex: "none" }} />
        <div style={{ minWidth: 0 }}>
          <p className="of-rotulo">Cifra {ronda.paso + 1} de {ITEMS.length}</p>
          <p className="eo-frase">{it.dato}</p>
        </div>
      </div>
      {grafica}
      {it.tipo === "inf" && listo && (
        <div className="lm-botones" role="group" aria-label="Alejar la gráfica">
          {ZOOMS.map((z, k) => <button key={z} type="button" className="lm-boton" aria-pressed={zoom === k} data-zoom={k} onClick={() => setZoom(k)}
            style={zoom === k ? { borderColor: "#F2C14E", color: "#F2C14E" } : null}>{it.v} hasta {z}</button>)}
        </div>
      )}
      {it.tipo === "inf" && listo && <p className="lm-ley"><span><i data-forma="nivel" />nivel y = {vL(it.nivel)}: aleja y mira cómo la curva se le pega</span></p>}
      <div className="lm-expr"><Formula tex={it.tipo === "cruce" ? it.tex : `${it.tex} = \\;?`} /></div>
      {!listo && <h2 className="of-consigna">{it.tipo === "cruce" ? "Escribe la x donde la curva toca y = 3." : "Escribe el límite: un número, +∞ o −∞."}</h2>}
      <PreguntaLimite key={it.id + "q"} pedida={it.pedida} tol={0.011} mostrar={vL(it.pedida)} tipicos={it.tipicos} retroBien={it.bien}
        botones={[NO, MAS, MENOS]} prefijo={it.tipo === "cruce" ? "x =" : "L ="}
        retroOtro={it.tipo === "vert" ? "Ese no es. Prueba con un x muy cerca de 10, de ese lado." : "Ese no es. Divide arriba y abajo entre la mayor potencia."}
        onResuelta={({ ok, respuesta }) => ronda.anotar(it.id, ok, respuesta)} onFallo={() => onFallo?.({ item: it.id })} />
      {listo && (
        <div className="eo-gato of-cae" data-gato>
          <Gato tamano={62} animo="feliz" />
          <p className="of-texto" style={{ fontSize: 15, margin: 0 }}>{gato(it)}</p>
        </div>
      )}
      <BotonSeguir ronda={{ ...ronda, seguir }} />
    </div>
  );
}
