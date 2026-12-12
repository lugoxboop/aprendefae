/*
 * c1-tra-h06 · ¿QUÉ LE PASÓ A LA CURVA? (Gen) — repaso X1–X6. Difícil, 50 FP.
 * La ÚNICA A-B-C-D del tema (1 de 6), con animación. Caso del día y sala.
 *
 * Ingenio (predecir y revelar): Teo aplica una fórmula a la curva de aprobación √x. El
 * analista elige, EN PALABRAS, qué le pasó a la curva (sin ver la nueva). Al acertar, tres
 * puntos de √x —(0, 0), (1, 1) y (4, 2)— VIAJAN a su nuevo lugar dejando su rastro, y la
 * curva nueva aparece por ellos. Así se ve que la transformación mueve cada punto, no una
 * forma suelta (nada falso: cada punto llega exactamente a su imagen).
 * Errores del plan: E-X1 (e1, e4), E-X2 (e2), E-X3 (e3), el orden de X6 (e4); además
 * adentro leído como vertical (e1, e3) y afuera como horizontal (e4).
 * Progresión: un desplazamiento → un espejo → una contracción → tres pasos con orden.
 * Respaldo: predecir antes de ver (Brod, 2021; predicción y revelación), práctica mezclada
 * de todo el tema (Rohrer y Taylor, 2007), revelación sobre la misma gráfica (Mayer).
 */
import { useEffect, useState } from "react";
import Formula from "../../../../src/mate/Formula.jsx";
import { BotonSeguir, CSS_DG, CSS_EA, CSS_FL, CSS_OF, CSS_PR, CSS_TR, Elige, Escena, PAPEL, Pizarra, Portada, Progreso, Teo, barajar, raiz, transformar, useRonda, v } from "./comun-hacer.jsx";

const BASE = [[0, 0], [1, 1], [4, 2]];
function imagen([a, b], pasos) {
  return pasos.reduce(([x, y], { tipo, v: c }) => (
    tipo === "h" ? [x + c, y] : tipo === "k" ? [x, y + c] : tipo === "c" ? [x, c * y] : tipo === "cx" ? [x / c, y] : tipo === "neg" ? [x, -y] : tipo === "negx" ? [-x, y] : [x, y]
  ), [a, b]);
}

export const CURVAS = [
  { id: "e1", tex: "y = \\sqrt{x + 3}", pasos: [{ tipo: "h", v: -3 }], x: [-4, 5], y: [-1, 3],
    opciones: [
      { id: "ok", texto: "Se corrió 3 a la izquierda", retro: "Exacto: x + 3 recibe 0 en x = −3." },
      { id: "der", texto: "Se corrió 3 a la derecha", retro: "x + 3 recibe 0 en x = −3: va a la izquierda." },
      { id: "sube", texto: "Subió 3", retro: "El 3 está adentro, con x: el cambio es horizontal." },
      { id: "baja", texto: "Bajó 3", retro: "Lo de adentro no mueve la salida: el cambio es horizontal." }] },
  { id: "e2", tex: "y = -\\sqrt{x}", pasos: [{ tipo: "neg" }], x: [-5, 5], y: [-3, 3],
    opciones: [
      { id: "ok", texto: "Se reflejó en el eje x", retro: "Exacto: el menos de afuera voltea la salida." },
      { id: "ejey", texto: "Se reflejó en el eje y", retro: "El menos está afuera: voltea la salida, no la entrada." },
      { id: "baja", texto: "Bajó 1", retro: "Bajar 1 sería √x − 1. Aquí cada altura cambia de signo." },
      { id: "izq", texto: "Se corrió a la izquierda", retro: "Nada cambió adentro: x entra igual. Cambió la salida." }] },
  { id: "e3", tex: "y = \\sqrt{3x}", pasos: [{ tipo: "cx", v: 3 }], x: [-1, 5], y: [-1, 4],
    opciones: [
      { id: "ok", texto: "Se contrajo en horizontal", retro: "Exacto: llega a cada altura 3 veces antes." },
      { id: "ancha", texto: "Se estiró en horizontal", retro: "f(3x) llega antes, no después: se contrae en horizontal." },
      { id: "vert", texto: "Se estiró en vertical × 3", retro: "El 3 está adentro: cambia la entrada, horizontal." },
      { id: "der", texto: "Se corrió 3 a la derecha", retro: "3x no es x − 3: multiplica la entrada, no la resta." }] },
  { id: "e4", tex: "y = 2\\sqrt{x - 1} - 3", pasos: [{ tipo: "h", v: 1 }, { tipo: "c", v: 2 }, { tipo: "k", v: -3 }], x: [-1, 6], y: [-4, 3],
    opciones: [
      { id: "ok", texto: "1 a la derecha, × 2 en vertical y 3 abajo", retro: "Exacto: adentro primero, luego × 2, y al final − 3." },
      { id: "izq", texto: "1 a la izquierda, × 2 en vertical y 3 abajo", retro: "x − 1 recibe 0 en x = 1: va a la derecha." },
      { id: "orden", texto: "1 a la derecha, 3 abajo y después × 2", retro: "Bajar antes de × 2 duplica la bajada: quedaría − 6." },
      { id: "ancho", texto: "1 a la derecha, × 2 en horizontal y 3 abajo", retro: "El 2 está afuera: alarga en vertical, no en horizontal." }] },
];

function useViaje(activo, clave) {
  const [s, setS] = useState(0);
  useEffect(() => {
    if (!activo) { setS(0); return undefined; }
    if (window.matchMedia?.("(prefers-reduced-motion: reduce)").matches) { setS(1); return undefined; }
    let raf; const t0 = performance.now();
    const paso = (t) => { const k = Math.min(1, (t - t0) / 1500); setS(1 - (1 - k) ** 3); if (k < 1) raf = requestAnimationFrame(paso); };
    raf = requestAnimationFrame(paso);
    return () => cancelAnimationFrame(raf);
  }, [activo, clave]);
  return s;
}

export default function H06QuePaso({ pieza, terminar, onFallo }) {
  const id = pieza?.id ?? "c1-tra-h06-que-paso";
  const [empezado, setEmpezado] = useState(false);
  const ronda = useRonda(CURVAS.length, terminar);
  const e = CURVAS[ronda.paso];
  const [ops] = useState(() => CURVAS.map((x) => barajar(x.opciones)));
  const s = useViaje(ronda.resuelto, e.id);
  const css = CSS_OF + CSS_EA + CSS_PR + CSS_DG + CSS_FL + CSS_TR;

  if (!empezado) {
    return (
      <Portada id={id} css={css} onEmpezar={() => setEmpezado(true)}
        escena={<Escena izq={{ id: "pantalla-proyeccion", alto: 96 }} mascota={<Teo tamano={160} style={{ flex: "none", margin: "0 -4px" }} />} der={{ id: "proyector", alto: 80 }} alto={214} />}
        papel={PAPEL}
        contexto="La aprobación de la campaña sigue √x (cifras de ejemplo). Teo le aplica una fórmula y la curva cambia."
        reto="Di qué le pasó a la curva, sin verla." />
    );
  }

  const rev = ronda.resuelto;
  const destinos = BASE.map((p) => imagen(p, e.pasos));
  const puntos = BASE.map(([a, b], k) => {
    const [c, d] = destinos[k];
    const x = a + (c - a) * s; const etiqueta = rev && s === 1 ? `(${v(c)}, ${v(d)})` : `(${a}, ${b})`;
    /* La etiqueta va a la izquierda del punto si a la derecha chocaría con el eje y (x entre −3 y 0). */
    const izq = k === 0 || (x < 0 && x > -3);
    return { id: "p" + k, x, y: b + (d - b) * s, color: rev ? "#F2C14E" : "tenue", etiqueta, dx: izq ? -(etiqueta.length * 8 + 4) : 8, dy: -12 };
  });
  const rastros = rev ? BASE.map(([a, b], k) => ({ x1: a, y1: b, x2: a + (destinos[k][0] - a) * s, y2: b + (destinos[k][1] - b) * s, color: "#F2C14E", guion: true, ancho: 2 })) : [];
  const curvas = [{ f: raiz, color: "tenue", guion: !rev, ancho: 2.5, opacidad: rev ? 0.5 : 1 }, ...(rev && s === 1 ? [{ f: transformar(raiz, e.pasos), color: "s", ancho: 3.5 }] : [])];

  return (
    <div className="of" data-pieza={id}>
      <style>{css}</style>
      <Progreso total={CURVAS.length} resultados={ronda.resultados} />
      <Escena mascota={<Teo tamano={92} animo={rev ? "feliz" : "tranquila"} style={{ flex: "none" }} />} der={{ id: "pantalla-proyeccion", alto: 66, abajo: 22 }} alto={112} style={{ justifyContent: "flex-start" }}>
        <div style={{ paddingBottom: 30, minWidth: 0, flex: 1 }}>
          <p className="of-rotulo">Fórmula {ronda.paso + 1} · La curva de aprobación</p>
          <p className="of-texto" style={{ fontSize: 14.5, marginTop: 4 }}>Teo aplica esta fórmula a √x:</p>
        </div>
      </Escena>
      <div className="tr-formula of-cae" key={e.id}><Formula tex={e.tex} /></div>
      <Pizarra x={e.x} y={e.y} alto={240} rotuloX="x" rotuloY="y" titulo={rev ? `Los puntos de √x viajan a ${destinos.map(([a, b]) => `(${v(a)}, ${v(b)})`).join(", ")}` : "La curva √x con tres puntos marcados"}
        curvas={curvas} segmentos={rastros} puntos={puntos}
        leyenda={rev ? [{ texto: "√x", color: "#8E94A0" }, { texto: "la nueva", color: "#B9A4FF" }, { texto: "rastro de cada punto", color: "#F2C14E", guion: true }] : [{ texto: "√x", color: "#8E94A0", guion: true }]} />
      <h2 className="of-consigna">¿Qué le pasó a la curva √x?</h2>
      <Elige key={"e" + e.id} etiqueta="¿Qué le pasó a la curva?" opciones={ops[ronda.paso]} correcta="ok"
        onResuelta={({ ok, eleccion }) => ronda.anotar(e.id, ok, eleccion)} onFallo={() => onFallo?.({ item: e.id })} />
      <BotonSeguir ronda={ronda} />
    </div>
  );
}
