/*
 * c1-exp-h05 · ¿CUÁNDO SE DUPLICA? (Gen) — L7 ecuaciones exponenciales (y el tiempo de L9). Medio, 25 FP.
 *
 * Ingenio: la pizarra muestra la curva del modelo y una LÍNEA DE META a guiones (5 mil, el doble
 * del padrón…). El analista escribe el tiempo. Al acertar, un punto CORRE por la curva desde
 * t = 0 hasta cruzar la meta y deja caer una guía vertical al eje con «t ≈ …»: el número que
 * escribió es el lugar donde la curva toca la meta. Mientras no acierta, su número se marca en
 * el eje con un rombo coral y se ve que la curva ahí no está en la meta.
 * Errores del plan: E-L4 eˣ = 5 → x = 5/e (c1); bajar el exponente sin ln (c2: 2/0,02 = 100);
 * aplicar ln antes de aislar (c3: ln 45/0,02); el signo de k en decaimiento (c4).
 * Ejemplo que se retira (M4): c1 trae los dos pasos escritos, c2 solo sus nombres, c3 y c4 nada.
 * Progresión: eˣ = 5 → padrón que se duplica → padrón a 1,5 veces → decaimiento.
 * Respaldo: desvanecimiento de ejemplos resueltos (Renkl y Atkinson, 2003); el resultado se
 * comprueba en otra representación (gráfica), principio de coherencia de Mayer.
 */
import { useEffect, useRef, useState } from "react";
import Formula from "../../../../src/mate/Formula.jsx";
import { BotonSeguir, CSS_DG, CSS_EA, CSS_EO, CSS_FL, CSS_OF, CSS_PR, Escena, Ilustrado, PAPEL, Pizarra, Portada, PreguntaAprox, Progreso, Teo, d, leerDecimal, useRonda } from "./comun-hacer.jsx";

export const CASOS = [
  { id: "c1", ilustrado: "celular", dato: ["La noticia falsa: la comparten ", "N(h) = e^{h}", " miles de personas tras h horas."], pide: "¿En cuántas horas llega a 5 mil?",
    tex: "e^{h} = 5", f: (t) => Math.exp(t), meta: 5, t: Math.log(5), unidad: "horas", x: [0, 3], y: [0, 10], marcasY: 2, marcas: 1,
    guia: ["h = \\ln 5", "h \\approx \\;?"],
    tipicos: [{ valor: 5 / Math.E, retro: "Dividir entre e no deshace eʰ. Aplica ln: h = ln 5." }, { valor: Math.log10(5), retro: "Ese es log 5, con base 10. Con e se usa ln." }, { valor: 5, tol: 0.01, retro: "5 es la meta, no el tiempo. ¿e a la qué da 5?" }],
    bien: "h = ln 5 ≈ 1,6 horas: ahí la curva cruza los 5 mil." },
  { id: "c2", ilustrado: "urna-vidrio", dato: ["El padrón: ", "P(t) = 30e^{0{,}02t}", " millones de votantes, t en años."], pide: "¿En cuántos años se duplica (60 millones)?",
    tex: "30e^{0{,}02t} = 60", f: (t) => 30 * Math.exp(0.02 * t), meta: 60, t: Math.log(2) / 0.02, unidad: "años", x: [0, 50], y: [0, 80], marcasY: 20, marcas: 10,
    guia: ["\\text{1. divide entre 30}", "\\text{2. aplica } \\ln"],
    tipicos: [{ valor: 100, retro: "Bajaste el exponente sin ln: 2/0,02. Primero ln 2." }, { valor: Math.log(2), retro: "Falta un paso: 0,02t = ln 2; divide entre 0,02." }, { valor: Math.log(60) / 0.02, tol: 0.5, retro: "Aísla primero: divide entre 30 antes de aplicar ln." }],
    bien: "t = ln 2 / 0,02 ≈ 34,7 años: el tiempo de duplicación." },
  { id: "c3", ilustrado: "urna-vidrio", dato: ["El mismo padrón: ", "P(t) = 30e^{0{,}02t}", " millones de votantes."], pide: "¿En cuántos años llega a 45 millones?",
    tex: "30e^{0{,}02t} = 45", f: (t) => 30 * Math.exp(0.02 * t), meta: 45, t: Math.log(1.5) / 0.02, unidad: "años", x: [0, 50], y: [0, 80], marcasY: 20, marcas: 10,
    guia: null,
    tipicos: [{ valor: Math.log(45) / 0.02, tol: 0.5, retro: "Aísla primero: 45/30 = 1,5; luego ln 1,5." }, { valor: 1.5 / 0.02, retro: "Bajaste el exponente sin ln: falta ln 1,5." }, { valor: Math.log(1.5), retro: "Falta dividir entre 0,02." }],
    bien: "t = ln 1,5 / 0,02 ≈ 20,3 años." },
  { id: "c4", ilustrado: "pancarta", dato: ["La tinta del cartel: ", "V(t) = 100e^{-0{,}1t}", " por ciento, t en semanas."], pide: "¿En cuántas semanas queda la mitad (50 %)?",
    tex: "100e^{-0{,}1t} = 50", f: (t) => 100 * Math.exp(-0.1 * t), meta: 50, t: Math.log(0.5) / -0.1, unidad: "semanas", x: [0, 20], y: [0, 110], marcasY: 25, marcas: 5,
    guia: null,
    tipicos: [{ valor: -Math.log(0.5) / -0.1, retro: "Ojo al signo: ln 0,5 es negativo y k también. Da positivo." }, { valor: 0.5 / 0.1, retro: "Bajaste el exponente sin ln: falta ln 0,5." }, { valor: Math.log(50) / 0.1, tol: 0.5, retro: "Aísla primero: 50/100 = 0,5; luego ln 0,5." }],
    bien: "t = ln 0,5 / (−0,1) ≈ 6,9 semanas: queda la mitad." },
];

/* El punto que corre por la curva hasta la meta (sin animación si se pide menos movimiento). */
function useCorre(activo, hasta) {
  const [t, setT] = useState(0);
  const raf = useRef(0);
  useEffect(() => {
    if (!activo) { setT(0); return undefined; }
    const quieto = window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
    if (quieto) { setT(hasta); return undefined; }
    const ini = performance.now();
    const paso = (ahora) => { const p = Math.min(1, (ahora - ini) / 1100); setT(hasta * (1 - (1 - p) ** 3)); if (p < 1) raf.current = requestAnimationFrame(paso); };
    raf.current = requestAnimationFrame(paso);
    return () => cancelAnimationFrame(raf.current);
  }, [activo, hasta]);
  return t;
}

export default function H05CuandoDuplica({ pieza, terminar, onFallo }) {
  const id = pieza?.id ?? "c1-exp-h05-cuando-duplica";
  const [empezado, setEmpezado] = useState(false);
  const ronda = useRonda(CASOS.length, terminar);
  const c = CASOS[ronda.paso];
  const [intento, setIntento] = useState(null);
  const listo = ronda.resuelto;
  const tc = useCorre(listo, c.t);
  const css = CSS_OF + CSS_EA + CSS_PR + CSS_DG + CSS_FL + CSS_EO;

  if (!empezado) {
    return (
      <Portada id={id} css={css} onEmpezar={() => setEmpezado(true)}
        escena={<Escena izq={{ id: "urna-vidrio", alto: 94 }} mascota={<Teo tamano={160} style={{ flex: "none", margin: "0 -4px" }} />} der={{ id: "reloj-arena", alto: 92 }} alto={214} />}
        papel={PAPEL}
        contexto="La campaña quiere saber cuándo cada cifra llega a su meta: la noticia, el padrón, la tinta. Cifras de ejemplo."
        reto="Escribe el tiempo en que la curva llega a la meta." />
    );
  }

  function resuelta({ ok, respuesta }) { ronda.anotar(c.id, ok, respuesta); }
  function fallo() { onFallo?.({ item: c.id }); }
  function seguir() { setIntento(null); ronda.seguir(); }
  const yt = c.f(tc);
  const marca = intento != null && Number.isFinite(intento) && intento >= c.x[0] && intento <= c.x[1] && !listo
    ? [{ id: "i", x: intento, y: c.f(intento), color: "e", etiqueta: `t = ${d(intento, 2)}`, dx: 8, dy: -10 }] : [];

  return (
    <div className="of" data-pieza={id}>
      <style>{css}</style>
      <Progreso total={CASOS.length} resultados={ronda.resultados} />
      <div className="eo-dato of-cae" key={c.id}>
        <Ilustrado id={c.ilustrado} alto={58} style={{ flex: "none" }} />
        <div style={{ minWidth: 0 }}>
          <p className="of-rotulo">Meta {ronda.paso + 1} de {CASOS.length}</p>
          <p className="eo-frase">{c.dato.map((p, k) => (k % 2 ? <Formula key={k} tex={p} /> : <span key={k}>{p}</span>))}</p>
        </div>
      </div>
      <Pizarra x={c.x} y={c.y} marcas={c.marcas} marcasY={c.marcasY} alto={230} margenIzq={34} rotuloX="t" rotuloY=""
        titulo={`Curva del modelo y meta en ${c.meta}${listo ? `; la cruza en t ≈ ${d(c.t, 1)}` : ""}`}
        curvas={[{ f: c.f, color: "s", ancho: 3.5, desde: c.x[0], hasta: c.x[1] }]}
        rectas={[{ m: 0, b: c.meta, color: "k", guion: true }]}
        segmentos={listo && tc >= c.t * 0.999 ? [{ x1: c.t, y1: 0, x2: c.t, y2: c.meta, color: "p", guion: true, ancho: 2 }] : []}
        puntos={[...(listo ? [{ id: "c", x: tc, y: yt, color: "p", etiqueta: tc >= c.t * 0.999 ? `t ≈ ${d(c.t, 1)}` : null, dx: c.t > (c.x[1] * 0.6) ? -60 : 10, dy: -12 }] : [{ id: "o", x: 0, y: c.f(0), color: "p" }]), ...marca]}
        leyenda={[{ texto: "modelo", color: "#B9A4FF" }, { texto: `meta: ${c.meta}`, color: "#F2C14E", guion: true }]} />
      <div className="eo-formula"><Formula tex={c.tex} /><small>{c.pide}</small></div>
      {c.guia && !listo && (
        <div className="ea-hoja" style={{ display: "flex", gap: 14, justifyContent: "center", flexWrap: "wrap" }} aria-label="Pasos de ayuda">
          {c.guia.map((g) => <span key={g} style={{ fontSize: 17 }}><Formula tex={g} /></span>)}
        </div>
      )}
      {!listo && <h2 className="of-consigna">Escribe el tiempo, con una cifra decimal.</h2>}
      <div onChange={(e) => { const n = leerDecimal(e.target.value); setIntento(Number.isFinite(n) ? n : null); }}>
        <PreguntaAprox key={c.id + "q"} pedida={c.t} tol={0.06} mostrar={d(c.t, 1)} tipicos={c.tipicos} retroBien={c.bien} onResuelta={resuelta} onFallo={fallo} sufijo={c.unidad} etiqueta={`Tiempo en ${c.unidad}`} />
      </div>
      <BotonSeguir ronda={{ ...ronda, seguir }} />
    </div>
  );
}
