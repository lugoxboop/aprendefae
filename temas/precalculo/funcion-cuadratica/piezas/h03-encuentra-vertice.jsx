/*
 * pc-fc-h03 · ENCUENTRA EL VÉRTICE (Gen) — C3 vértice y eje · C4 forma canónica. Medio, 25 FP.
 *
 * Ingenio: el informe de la delegación trae cinco curvas de ingreso y costo, y el comité
 * quiere el punto donde cada una gira. El coordinador escribe (h, k) y su punto aparece en
 * la pizarra vacía; si está mal, queda en coral con su porqué. Al acertar, la parábola SE
 * TRAZA pasando por el vértice, con el eje de simetría x = h a guiones rosa. Primero se lee
 * en forma canónica (v1, v2: h dentro del paréntesis con el signo cambiado, k afuera),
 * luego se calcula con h = −b/(2a) y k = f(h) (v3 a v5, la última con fracciones).
 * Errores del plan: E-C4 leer (x − 3)² como h = −3 (v1, v2); E-C3 olvidar el menos de −b
 * (v3); dar solo la x del vértice (PreguntaPunto, «solo un número»); −x² mal evaluado (v4).
 * Respaldo: práctica de recuperación con retro inmediata y específica (Hattie y Timperley,
 * 2007); el punto escrito se ve en la gráfica (representaciones enlazadas, Ainsworth).
 */
import { useState } from "react";
import Formula from "../../../../src/mate/Formula.jsx";
import { BotonSeguir, CF, CSS_DG, CSS_EA, CSS_FC, CSS_FL, CSS_OF, CSS_PR, Escena, Pizarra, Portada, PreguntaPunto, Progreso, RetroOF, Teo, cuad, texCuad, useRonda } from "./comun/parabolas.jsx";

const H = (s) => `\\textcolor{${CF.h}}{${s}}`; const K = (s) => `\\textcolor{${CF.c}}{${s}}`; const A = (s) => `\\textcolor{${CF.a}}{${s}}`;
const num = (v) => (Number.isInteger(v) ? String(v) : `${v < 0 ? "−" : ""}${Math.round(Math.abs(v) * 2)}/2`).replace("-", "−");
const CANON = { soloUno: "Falta k: el vértice es un punto, (h, k).", nada: "Lee h dentro del paréntesis y k afuera.", xBien: "h está bien; k es el número de afuera, con su signo." };
const GENERAL = { soloUno: "Falta k = f(h): el vértice es un punto, (h, k).", nada: "Empieza por h = −b/(2a); luego k = f(h)." };

export const CURVAS = [
  { id: "v1", que: "Costo de la imprenta", tex: `C(x) = (x - ${H(3)})^2 + ${K(2)}`, q: { a: 1, b: -6, c: 11 }, vista: { x: [-4, 7], y: [-1, 10], my: 1 },
    tipicos: [{ x: -3, y: 2, retro: "x − 3 se hace 0 con x = 3: h = 3, positivo (E-C4)." }, { x: 2, y: 3, retro: "Al revés: h va primero; k = 2 es el de afuera." }],
    pistas: { ...CANON, signo: "x − 3 se hace 0 con x = 3: h = 3 (E-C4)." }, bien: "x = 3 anula el paréntesis; queda 2. Vértice (3, 2)." },
  { id: "v2", que: "Costo de los pasajes", tex: `P(x) = ${A(2)}(x + ${H(1)})^2 - ${K(5)}`, q: { a: 2, b: 4, c: -3 }, vista: { x: [-5, 3], y: [-6, 4], my: 2 },
    tipicos: [{ x: 1, y: -5, retro: "x + 1 se hace 0 con x = −1: h = −1 (E-C4)." }, { x: -1, y: 5, retro: "k lleva su signo: − 5." }, { x: 2, y: -5, retro: "El 2 de adelante es a: abre o cierra, no mueve h." }],
    pistas: { ...CANON, signo: "x + 1 se hace 0 con x = −1: h = −1 (E-C4)." }, bien: "x = −1 anula el paréntesis; queda −5. Vértice (−1, −5)." },
  { id: "v3", que: "Saldo del fondo de viaje", tex: texCuad({ a: 1, b: -6, c: 1 }, "S(x)"), q: { a: 1, b: -6, c: 1 }, vista: { x: [-2, 8], y: [-10, 6], my: 2 },
    tipicos: [{ x: -3, y: 28, retro: "−b/(2a) = −(−6)/2 = 3, positivo (E-C3)." }, { x: 3, y: 1, retro: "1 es c. k = f(3) = 9 − 18 + 1." }],
    pistas: { ...GENERAL, signo: "b = −6, así que −b = 6: h = 6/2 = 3 (E-C3).", xBien: "h = 3 bien. k = f(3) = 3² − 6 · 3 + 1." }, bien: "h = 6/2 = 3; k = 9 − 18 + 1 = −8. Vértice (3, −8)." },
  { id: "v4", que: "Ingreso del puesto de la feria", tex: texCuad({ a: -1, b: 4, c: 1 }, "I(x)"), q: { a: -1, b: 4, c: 1 }, vista: { x: [-2, 6], y: [-4, 7], my: 1 },
    tipicos: [{ x: -2, y: -11, retro: "a = −1: h = −4/(2 · (−1)) = 2." }, { x: 2, y: 13, retro: "−x² con x = 2 es −4, no 4: k = −4 + 8 + 1." }],
    pistas: { ...GENERAL, signo: "a = −1: h = −4/(−2) = 2, positivo.", xBien: "h = 2 bien. k = −(2)² + 4 · 2 + 1." }, bien: "h = −4/(−2) = 2; k = −4 + 8 + 1 = 5. Vértice (2, 5)." },
  { id: "v5", que: "Costo de los refrigerios", tex: texCuad({ a: 2, b: 6, c: -1 }, "R(x)"), q: { a: 2, b: 6, c: -1 }, vista: { x: [-5, 2], y: [-7, 5], my: 1 },
    tipicos: [{ x: -3, y: -1, retro: "Se divide entre 2a = 4, no entre 2: h = −6/4." }, { x: 1.5, y: 12.5, retro: "−b/(2a) = −6/4 = −3/2, negativo." }],
    pistas: { ...GENERAL, signo: "−b/(2a) = −6/4 = −3/2: negativo.", xBien: "h = −3/2 bien. k = 2(−3/2)² + 6(−3/2) − 1 = 9/2 − 9 − 1." }, bien: "h = −6/4 = −3/2; k = 9/2 − 9 − 1 = −11/2." },
];

const CSS = `
.h03-pedido { display: grid; grid-template-columns: 1fr; gap: 2px; padding: 10px 12px; border-radius: 12px; background: #232733; border: 1px solid #3A3F49; }
.h03-pedido .of-rotulo { margin: 0; }
.h03-pedido .fc-ec { font-size: 17px; text-align: left; padding: 2px 0 0; white-space: nowrap; overflow-x: auto; }
.h03-que { margin: 0; font: 600 14px/1.3 Geist, Inter, sans-serif; color: #B6BBC5; }
`;

export default function H03EncuentraVertice({ pieza, terminar, onFallo }) {
  const id = pieza?.id ?? "pc-fc-h03-encuentra-vertice";
  const [empezado, setEmpezado] = useState(false);
  const ronda = useRonda(CURVAS.length, terminar);
  const cv = CURVAS[ronda.paso];
  const [intento, setIntento] = useState(null);
  const css = CSS_EA + CSS_PR + CSS_DG + CSS_FL + CSS_FC + CSS;

  if (!empezado) {
    return (
      <Portada id={id} css={css} onEmpezar={() => setEmpezado(true)}
        escena={<Escena izq={{ id: "carpeta-documento", alto: 76 }} mascota={<Teo tamano={160} style={{ flex: "none", margin: "0 -4px" }} />} der={{ id: "telescopio", alto: 96 }} alto={214} />}
        papel="coordinador de logística de la delegación"
        contexto="El informe trae cinco curvas de ingreso y costo de la delegación. El comité quiere el punto donde cada curva gira: su vértice."
        reto="Escribe el vértice (h, k) de cada parábola." />
    );
  }
  const f = cuad(cv.q);
  const h = -cv.q.b / (2 * cv.q.a); const k = f(h);
  const ok = ronda.resuelto;
  const v = cv.vista;
  const dentro = (p) => p && p.x >= v.x[0] && p.x <= v.x[1] && p.y >= v.y[0] && p.y <= v.y[1];
  const puntos = [
    ...(!ok && dentro(intento) ? [{ id: "tu", x: intento.x, y: intento.y, color: CF.mal, etiqueta: "tu punto", dx: 8, dy: -10 }] : []),
    ...(ok ? [{ id: "v", x: h, y: k, color: "k", etiqueta: `(${num(h)}, ${num(k)})`, dx: 10, dy: cv.q.a > 0 ? 18 : -12 }] : []),
  ];
  function seguir() { setIntento(null); ronda.seguir(); }

  return (
    <div className="of" data-pieza={id}>
      <style>{CSS_OF}{css}</style>
      <Progreso total={CURVAS.length} resultados={ronda.resultados} />
      <Escena mascota={<Teo tamano={66} animo={ok ? "feliz" : "tranquila"} style={{ flex: "none" }} />} alto={112} style={{ justifyContent: "flex-start" }}>
        <div className="h03-pedido of-cae" key={cv.id} style={{ flex: 1, minWidth: 0, marginBottom: 16 }} data-escena>
          <p className="of-rotulo">Curva {ronda.paso + 1} de {CURVAS.length}</p>
          <p className="h03-que">{cv.que}</p>
          <div className="fc-ec fc-ec--chica"><Formula tex={cv.tex} /></div>
        </div>
      </Escena>
      <Pizarra key={cv.id} x={v.x} y={v.y} marcas={1} marcasY={v.my} alto={230} titulo={ok ? `La parábola y su vértice (${num(h)}, ${num(k)}), con el eje x = ${num(h)}` : "Pizarra vacía: tu punto aparece al comprobar"}
        curvas={ok ? [{ f, color: "s" }] : []} segmentos={ok ? [{ x1: h, y1: v.y[0], x2: h, y2: v.y[1], color: "p", guion: true, ancho: 2 }] : []} puntos={puntos} />
      {ok && <p className="fl-ley" style={{ marginTop: 6 }}><span><i style={{ borderColor: CF.h }} data-guion="1" />eje x = {num(h)}</span><span><i style={{ borderColor: CF.c }} />vértice (h, k)</span></p>}
      {!ok && (
        <>
          <h2 className="of-consigna">Escribe el vértice (h, k).</h2>
          <PreguntaPunto key={"q" + cv.id} x={h} y={k} tipicos={cv.tipicos} pistas={cv.pistas} retroBien={cv.bien} onIntento={setIntento}
            onResuelta={({ ok: limpio, respuesta }) => ronda.anotar(cv.id, limpio, respuesta)} onFallo={() => onFallo?.({ item: cv.id })} />
        </>
      )}
      {ok && <RetroOF estado="bien">{cv.bien}</RetroOF>}
      <BotonSeguir ronda={{ ...ronda, seguir }} />
    </div>
  );
}
