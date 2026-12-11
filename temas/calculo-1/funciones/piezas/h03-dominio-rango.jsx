/*
 * c1-fun-h03 · DOMINIO Y RANGO (Gen) — U3 dominio y rango. Medio, 25 FP.
 *
 * Ingenio: LA SOMBRA. Teo enciende un foco sobre la gráfica: la sombra que la curva echa
 * sobre el eje de entrada (cian) es el DOMINIO; la que echa sobre el eje de salida
 * (violeta) es el RANGO. El analista escribe el intervalo y, al acertar, la sombra aparece
 * pintada sobre su eje, con punto lleno o hueco en cada borde. En d3 y d4 la función llega
 * como fórmula en la sumadora del equipo (¿qué no puede entrar a la máquina?, plan U3) y,
 * al acertar, se dibuja la gráfica con su sombra: el hueco de 1/(x − 3) se ve.
 * Distinto de Precálculo T9 h03 (allí se prueban fichas en la sumadora antes de escribir):
 * aquí el dominio y el rango se LEEN en la gráfica de la encuesta y las fórmulas se
 * comprueban con la sombra.
 * Errores del plan: E-U3 (rango leído en el eje x) en d2; E-U2 (dominio de 1/(x − 3) = ℝ)
 * en d4; borde de la raíz (√0 sí existe) en d3; dominio dado en y (d1).
 * Progresión: dominio en la gráfica → rango en la misma gráfica → raíz → división.
 * Respaldo: la sombra como proyección es fiel (dominio = proyección sobre el eje x;
 * Stewart §1.1); señalización por color del eje (Mayer); ejemplo que se retira: el foco
 * guía en d1–d2 y en d3–d4 el alumno razona sin gráfica (Renkl y Atkinson, 2003).
 */
import { useState } from "react";
import { BotonSeguir, CSS_C1F, CSS_DG, CSS_EA, CSS_FL, CSS_OF, CSS_PR, Escena, Ilustrado, PAPEL, Pizarra, Portada, PreguntaConjunto, Progreso, Sumadora, Teo, useRonda } from "./comun-hacer.jsx";

const A = (t) => 30 + 3 * t;
const raiz = (x) => (x >= 2 ? Math.sqrt(x - 2) : NaN);
const inv = (x) => 1 / (x - 3);
/* sombra: [{ a, b, ac, bc }] en el eje «x» o «y». */
export const DATOS = [
  { id: "d1", titulo: "Las semanas de la encuesta", frase: "Aprobación A por semana t, del primer al último sondeo.", pide: "dominio", consigna: "Escribe el dominio: ¿qué semanas entran?",
    plano: { x: [0, 10], y: [20, 60], marcasY: 10, rotuloX: "t", rotuloY: "A" }, curva: { f: A, desde: 0, hasta: 8 }, pedida: "[0, 8]",
    tipicos: [{ resp: "[30, 54]", retro: "Esas son aprobaciones: el rango. El dominio va en el eje t." }, { resp: "(0, 8)", retro: "Las semanas 0 y 8 sí se midieron: van con corchete." }],
    bien: "La sombra sobre el eje t va de 0 a 8: [0, 8].", eje: "x", sombra: [{ a: 0, b: 8, ac: true, bc: true }] },
  { id: "d2", titulo: "Las semanas de la encuesta", frase: "La misma gráfica. Ahora mira el eje de la aprobación.", pide: "rango", consigna: "Escribe el rango: ¿qué aprobaciones salen?",
    plano: { x: [0, 10], y: [20, 60], marcasY: 10, rotuloX: "t", rotuloY: "A" }, curva: { f: A, desde: 0, hasta: 8 }, pedida: "[30, 54]",
    tipicos: [{ resp: "[0, 8]", retro: "Ese es el dominio, en el eje t. El rango se lee en el eje A." }, { resp: "[0, 54]", retro: "La aprobación nunca bajó de 30: el rango empieza en 30." }],
    bien: "La sombra sobre el eje A va de 30 a 54: [30, 54].", eje: "y", sombra: [{ a: 30, b: 54, ac: true, bc: true }] },
  { id: "d3", titulo: "Un modelo del equipo de datos", frase: "El equipo prueba esta regla en su máquina.", regla: "f(x) = \\sqrt{x-2}", pide: "dominio", consigna: "¿Qué x pueden entrar? Escribe el dominio.",
    plano: { x: [-1, 11], y: [-1, 4], rotuloX: "x", rotuloY: "y" }, curva: { f: raiz, desde: 2, hasta: 11 }, pedida: "[2, ∞)",
    tipicos: [{ resp: "(2, ∞)", retro: "x = 2 sí entra: √0 = 0." }, { resp: "(-∞, ∞)", retro: "Con x = 0 queda √(−2): no existe en los reales." }, { resp: "[0, ∞)", retro: "Con x = 1 queda √(−1). Debe cumplirse x − 2 ≥ 0." }],
    bien: "x − 2 ≥ 0, o sea x ≥ 2: [2, ∞).", eje: "x", sombra: [{ a: 2, b: 11, ac: true, bc: false, sigue: true }] },
  { id: "d4", titulo: "Otro modelo del equipo", frase: "Ahora prueban esta regla en la máquina.", regla: "g(x) = \\dfrac{1}{x-3}", pide: "dominio", consigna: "¿Qué x pueden entrar? Escribe el dominio.",
    plano: { x: [-3, 9], y: [-4, 4], rotuloX: "x", rotuloY: "y" }, curva: { f: inv, desde: -3, hasta: 9 }, pedida: "(-∞, 3) ∪ (3, ∞)",
    tipicos: [{ resp: "(-∞, ∞)", retro: "x = 3 deja 1/0: la máquina se traba. Sácalo." }, { resp: "(3, ∞)", retro: "x = 1 sí entra: 1/(1 − 3) = −0,5." }, { resp: "(-∞, 3)", retro: "x = 4 sí entra: 1/(4 − 3) = 1." }],
    bien: "Solo x = 3 no entra: (−∞, 3) ∪ (3, ∞).", eje: "x", sombra: [{ a: -3, b: 3, ac: false, bc: false, sigue: true }, { a: 3, b: 9, ac: false, bc: false, sigue: true }] },
];

function Sombra({ d, X, Y }) {
  const [x0] = d.plano.x, [y0] = d.plano.y;
  const ex = Y(Math.min(Math.max(0, y0), d.plano.y[1])) - (y0 >= 0 ? 6 : 0), ey = X(Math.min(Math.max(0, x0), d.plano.x[1])) + (x0 >= 0 ? 6 : 0);
  const col = d.eje === "x" ? "#4FC9E0" : "#B9A4FF";
  return (
    <g className="h03f-sombra">
      {d.sombra.map((s, k) => {
        const p1 = d.eje === "x" ? [X(s.a), ex] : [ey, Y(s.a)], p2 = d.eje === "x" ? [X(s.b), ex] : [ey, Y(s.b)];
        const bordes = [[p1, s.ac, s.a], [p2, s.bc, s.b]].filter(([, , val], i) => !(s.sigue && ((i === 0 && val === d.plano.x[0]) || (i === 1 && (val === d.plano.x[1] || val === d.plano.y[1])))));
        return (
          <g key={k}>
            <line x1={p1[0]} y1={p1[1]} x2={p2[0]} y2={p2[1]} stroke={col} strokeWidth="11" strokeOpacity=".55" strokeLinecap="butt" />
            {bordes.map(([p, lleno], i) => <circle key={i} cx={p[0]} cy={p[1]} r="6.5" fill={lleno ? col : "#151a26"} stroke={col} strokeWidth="3" />)}
          </g>
        );
      })}
      {d.eje === "y" && <line x1={X(d.curva.desde)} y1={Y(d.curva.f(d.curva.desde))} x2={ey} y2={Y(d.curva.f(d.curva.desde))} stroke={col} strokeDasharray="4 5" strokeWidth="1.5" />}
      {d.eje === "y" && <line x1={X(d.curva.hasta)} y1={Y(d.curva.f(d.curva.hasta))} x2={ey} y2={Y(d.curva.f(d.curva.hasta))} stroke={col} strokeDasharray="4 5" strokeWidth="1.5" />}
      {d.eje === "x" && d.id !== "d4" && <line x1={X(d.curva.hasta === d.plano.x[1] ? d.sombra[0].a : d.curva.hasta)} y1={Y(d.curva.f(d.curva.hasta === d.plano.x[1] ? d.sombra[0].a : d.curva.hasta))} x2={X(d.curva.hasta === d.plano.x[1] ? d.sombra[0].a : d.curva.hasta)} y2={ex} stroke={col} strokeDasharray="4 5" strokeWidth="1.5" />}
    </g>
  );
}

export default function H03DominioRango({ pieza, terminar, onFallo }) {
  const id = pieza?.id ?? "c1-fun-h03-dominio-rango";
  const [empezado, setEmpezado] = useState(false);
  const ronda = useRonda(DATOS.length, terminar);
  const d = DATOS[ronda.paso];
  const css = CSS_OF + CSS_EA + CSS_PR + CSS_DG + CSS_FL + CSS_C1F;

  if (!empezado) {
    return (
      <Portada id={id} css={css} onEmpezar={() => setEmpezado(true)}
        escena={<Escena izq={{ id: "foco-teatro", alto: 96 }} mascota={<Teo tamano={160} style={{ flex: "none", margin: "0 -4px" }} />} der={{ id: "pantalla-proyeccion", alto: 92 }} alto={214} />}
        papel={PAPEL}
        contexto="Teo ilumina cada gráfica de la campaña. La sombra sobre el eje de entrada es el dominio; sobre el de salida, el rango."
        reto="Escribe el dominio o el rango pedido." />
    );
  }

  const conGrafica = !d.regla || ronda.resuelto;
  return (
    <div className="of" data-pieza={id}>
      <style>{css}</style>
      <Progreso total={DATOS.length} resultados={ronda.resultados} />
      <Escena izq={{ id: "foco-teatro", alto: 60, abajo: 24 }} mascota={<Teo tamano={92} animo={ronda.resuelto ? "feliz" : "tranquila"} style={{ flex: "none" }} />} alto={116} style={{ justifyContent: "flex-start" }}>
        <div style={{ paddingBottom: 30, minWidth: 0, flex: 1 }}>
          <p className="of-rotulo">Gráfica {ronda.paso + 1} · {d.titulo}</p>
          <p className="of-texto" style={{ fontSize: 14.5, marginTop: 4 }}>{d.frase}</p>
        </div>
      </Escena>
      {d.regla && !ronda.resuelto && (
        <div className="fl-pizarra of-cae" key={"m" + d.id}>
          <Sumadora regla={d.regla} nombre={d.regla[0]} entrada="?" salidas={[]} fase="quieta" alto={110} />
        </div>
      )}
      {conGrafica && (
        <div className="of-cae" key={"g" + d.id}>
          <Pizarra {...d.plano} alto={250}
            titulo={ronda.resuelto ? `Gráfica con la sombra del ${d.pide}: ${d.pedida}` : `Gráfica: ${d.titulo}`}
            curvas={[{ ...d.curva, color: "s", ancho: 3 }]}
            puntos={d.id === "d3" && ronda.resuelto ? [{ id: "b", x: 2, y: 0, color: "s" }] : d.regla ? [] : [{ id: "i", x: 0, y: A(0), color: "s", etiqueta: "(0, 30)", dx: 8, dy: 22 }, { id: "f", x: 8, y: A(8), color: "s", etiqueta: "(8, 54)", dx: -40, dy: -14 }]}
            hijos={ronda.resuelto ? ({ X, Y }) => <Sombra d={d} X={X} Y={Y} /> : undefined}
            leyenda={ronda.resuelto ? [{ texto: d.eje === "x" ? "sombra en el eje de entrada: dominio" : "sombra en el eje de salida: rango", color: d.eje === "x" ? "#4FC9E0" : "#B9A4FF" }] : null} />
        </div>
      )}
      <h2 className="of-consigna">{d.consigna}</h2>
      <PreguntaConjunto key={"q" + d.id} pedida={d.pedida} tipicos={d.tipicos} retroBien={d.bien} variable={d.plano.rotuloX} soloIntervalo
        etiqueta={d.pide === "dominio" ? "El dominio" : "El rango"}
        onResuelta={({ ok, respuesta }) => ronda.anotar(d.id, ok, respuesta)} onFallo={() => onFallo?.({ item: d.id })} />
      <BotonSeguir ronda={ronda} />
    </div>
  );
}
