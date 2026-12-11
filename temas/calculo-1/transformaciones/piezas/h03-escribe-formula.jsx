/*
 * c1-tra-h03 · ESCRIBE LA FÓRMULA (Gen) — X3 reflexiones, X4 alargamiento vertical, X5
 * horizontal. Medio, 25 FP.
 *
 * Ingenio (M1, respuesta abierta con teclado + revisor por función): en el tablero de la
 * campaña alguien borró las fórmulas de las curvas, todas hechas a partir de √x. Cada curva
 * trae DOS puntos marcados para leer. El analista escribe la fórmula; cada intento que se
 * lee se DIBUJA encima (coral a guiones), así el error se ve antes de leer la retro. Se
 * corrige por función: √(4x) y 2√x valen igual (lo son).
 * Errores del plan: E-X2 (−f(x) vs f(−x)) en t1 y t2; E-X3 (f(2x) «más ancha») en t5; «×2
 * adentro = ×2 afuera» en t3 y t5.
 * Progresión: espejo de la salida → espejo de la entrada → alarga vertical → contrae
 * vertical → contrae horizontal (la trampa).
 * Respaldo: producir la fórmula (práctica de recuperación, Roediger y Karpicke, 2006);
 * retroalimentación visual inmediata sobre la misma gráfica (Mayer, contigüidad); los dos
 * puntos son los «datos completos» de preguntas-claras (nada que adivinar).
 */
import { useState } from "react";
import { BotonSeguir, CSS_DG, CSS_EA, CSS_FL, CSS_OF, CSS_PR, CSS_TR, Escena, PAPEL, Pizarra, Portada, PreguntaFormula, Progreso, Teo, raiz, useRonda, v } from "./comun-hacer.jsx";

const q = (x) => raiz(x);
export const TABLERO = [
  { id: "t1", titulo: "Indicador de rechazo", pedida: (x) => -q(x), mostrar: "y = −√x", pts: [[1, -1], [4, -2]],
    tipicos: [{ g: (x) => q(-x), retro: "√(−x) refleja en el eje y. Aquí la curva quedó abajo." }, { g: (x) => q(x) - 1, retro: "√x − 1 solo baja 1. Aquí (4, 2) pasó a (4, −2)." }],
    bien: "El menos afuera voltea la salida: espejo en el eje x." },
  { id: "t2", titulo: "Semanas antes de la elección", pedida: (x) => q(-x), mostrar: "y = √(−x)", pts: [[-1, 1], [-4, 2]], xr: [-6, 2],
    tipicos: [{ g: (x) => -q(x), retro: "−√x refleja en el eje x. Aquí sigue arriba, pero a la izquierda." }, { g: (x) => -q(-x), retro: "Con dos menos refleja dos veces. Aquí sigue arriba del eje." }],
    bien: "El menos adentro voltea la entrada: espejo en el eje y." },
  { id: "t3", titulo: "Aprobación en dos regiones", pedida: (x) => 2 * q(x), mostrar: "y = 2√x", pts: [[1, 2], [4, 4]],
    tipicos: [{ g: (x) => q(x) + 2, retro: "√x + 2 sube 2. Aquí arranca en (0, 0) y cada altura se duplica." }, { g: (x) => q(2 * x), retro: "√(2x) es horizontal. En x = 4 daría 2,8, no 4." }],
    bien: "Cada altura × 2: lo de afuera alarga en vertical." },
  { id: "t4", titulo: "Aprobación en la mitad del país", pedida: (x) => 0.5 * q(x), mostrar: "y = √x / 2", pts: [[1, 0.5], [4, 1]],
    tipicos: [{ g: (x) => 2 * q(x), retro: "2√x duplica. Aquí cada altura quedó en la mitad." }, { g: (x) => q(x / 2), retro: "√(x/2) estira en horizontal. En x = 4 daría 1,4, no 1." }],
    bien: "Cada altura × ½: c entre 0 y 1 contrae en vertical." },
  { id: "t5", titulo: "Una campaña que va al doble de ritmo", pedida: (x) => q(2 * x), mostrar: "y = √(2x)", pts: [[0.5, 1, 12, 20], [2, 2]],
    tipicos: [{ g: (x) => q(x / 2), retro: "√(x/2) se ve más ancha. Esta llega antes: en x = 2 ya da 2." }, { g: (x) => 2 * q(x), retro: "2√x en x = 2 da 2,8. Aquí da 2: el 2 va adentro." }],
    bien: "f(2x) llega al doble de rápido: la curva se contrae en horizontal." },
];

export default function H03EscribeFormula({ pieza, terminar, onFallo }) {
  const id = pieza?.id ?? "c1-tra-h03-escribe-formula";
  const [empezado, setEmpezado] = useState(false);
  const ronda = useRonda(TABLERO.length, terminar);
  const t = TABLERO[ronda.paso];
  const [intento, setIntento] = useState(null);
  const css = CSS_OF + CSS_EA + CSS_PR + CSS_DG + CSS_FL + CSS_TR;

  if (!empezado) {
    return (
      <Portada id={id} css={css} onEmpezar={() => setEmpezado(true)}
        escena={<Escena izq={{ id: "tablero-magnetico", alto: 96 }} mascota={<Teo tamano={160} style={{ flex: "none", margin: "0 -4px" }} />} der={{ id: "marcador", alto: 70 }} alto={214} />}
        papel={PAPEL}
        contexto="El tablero de la campaña dibuja cada indicador moviendo o estirando √x (cifras de ejemplo). Alguien borró las fórmulas."
        reto="Escribe la fórmula de cada curva." />
    );
  }

  const listo = ronda.resuelto;
  const curvas = [{ f: raiz, color: "tenue", guion: true, ancho: 2.5 }, { f: t.pedida, color: "s", ancho: 3.5 }];
  if (intento && !listo) curvas.push({ f: intento, color: "#F28B6A", guion: true, ancho: 2.5 });
  const ley = [{ texto: "√x", color: "#8E94A0", guion: true }, { texto: "la curva del tablero", color: "#B9A4FF" }, ...(intento && !listo ? [{ texto: "lo que escribiste", color: "#F28B6A", guion: true }] : [])];

  return (
    <div className="of" data-pieza={id}>
      <style>{css}</style>
      <Progreso total={TABLERO.length} resultados={ronda.resultados} />
      <Escena mascota={<Teo tamano={92} animo={listo ? "feliz" : "tranquila"} style={{ flex: "none" }} />} der={{ id: "tablero-magnetico", alto: 66, abajo: 22 }} alto={112} style={{ justifyContent: "flex-start" }}>
        <div style={{ paddingBottom: 30, minWidth: 0, flex: 1 }}>
          <p className="of-rotulo">Curva {ronda.paso + 1} · {t.titulo}</p>
          <p className="of-texto" style={{ fontSize: 14.5, marginTop: 4 }}>Hecha a partir de √x.</p>
        </div>
      </Escena>
      <Pizarra x={t.xr ?? [-1, 6]} y={[-3, 4]} alto={270} rotuloX="x" rotuloY="y" titulo={`Curva del tablero; pasa por ${t.pts.map(([a, b]) => `(${v(a)}, ${v(b)})`).join(" y ")}`}
        curvas={curvas} leyenda={ley}
        puntos={t.pts.map(([a, b, ex, ey], k) => ({ id: "p" + k, x: a, y: b, color: "s", etiqueta: `(${v(a)}, ${v(b)})`, dx: ex ?? (a < 0 ? -64 : 8), dy: ey ?? (b < 0 ? 22 : -12) }))} />
      <h2 className="of-consigna">Escribe la fórmula de la curva llena.</h2>
      <PreguntaFormula key={t.id} pedida={t.pedida} mostrar={t.mostrar} tipicos={t.tipicos} retroBien={t.bien} etiqueta={`Fórmula de la curva ${ronda.paso + 1}`}
        onIntento={(fn) => setIntento(() => fn)}
        onResuelta={({ ok, respuesta }) => { setIntento(null); ronda.anotar(t.id, ok, respuesta); }} onFallo={() => onFallo?.({ item: t.id })} />
      <BotonSeguir ronda={{ ...ronda, seguir: () => { setIntento(null); ronda.seguir(); } }} />
    </div>
  );
}
