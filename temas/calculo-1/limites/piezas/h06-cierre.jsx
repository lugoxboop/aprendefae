/*
 * c1-lim-h06 · EL CIERRE DE LA NOCHE (Gen) — repaso mezclado M1–M9. Difícil, 50 FP. (M3 de la skill)
 *
 * Ingenio: la noche del informe, el MARCADOR de la campaña tiene seis casillas apagadas, una por
 * límite. Cada límite es de un tipo distinto y llega sin pista de técnica: el analista decide qué
 * hacer y escribe el valor (número, fracción, +∞, −∞ o «No existe»). Al acertar, la casilla se
 * enciende con su valor y la pizarra muestra la gráfica del límite: los dos lados que se acercan,
 * o la curva que se aleja hacia su nivel.
 * Errores del plan mezclados: E-M1 (r1), E-M2 (r2, r3), E-M5 (r4: aquí los dos lados dan +∞),
 * E-M3 (r5) y el atajo de grados (r6: grado mayor arriba).
 * Progresión: leer → factorizar → conjugado → k/0 → al infinito con número → al infinito sin fin.
 * Respaldo: práctica mezclada e intercalada (Rohrer y Taylor, 2007; Brunmair y Richter, 2019);
 * recuperación sin pistas al final del tema (Roediger y Karpicke, 2006).
 */
import { useState } from "react";
import Formula from "../../../../src/mate/Formula.jsx";
import { BotonSeguir, CSS_DG, CSS_EA, CSS_EO, CSS_FL, CSS_LIM, CSS_OF, CSS_PR, Escena, Gato, MAS, MENOS, NO, PAPEL, Pizarra, Portada, PreguntaLimite, Teo, acercamiento, hueco, puntoLleno, useAcerca, useRonda, vL } from "./comun-hacer.jsx";

const G1 = (t) => 6 + 2 * t;
export const RETOS = [
  { id: "r1", cas: "Leer", dato: "Voluntarios G(t) (cientos), día t. El día 3 alguien anotó 20.", tex: "\\lim_{t\\to 3} G(t)", pedida: 12, ver: "12",
    graf: { x: [0, 6], y: [0, 24], my: 4, curvas: [{ f: G1 }], a: 3, f: G1, huecos: [[3, 12]], llenos: [[3, 20, "G(3) = 20"]], antes: true },
    tipicos: [{ valor: 20, retro: "20 es G(3). El límite mira cerca de 3: la recta va a 12." }, { valor: NO, retro: "Sí existe: los dos lados van al mismo nivel." }],
    bien: "Por los dos lados va a 12; G(3) = 20 no cuenta." },
  { id: "r2", cas: "0/0", dato: "Costo por kit de campaña, con x miles de kits.", tex: "\\lim_{x\\to 2}\\dfrac{x^{2}+3x-10}{x-2}", pedida: 7, ver: "7",
    graf: { x: [-1, 5], y: [0, 12], my: 3, curvas: [{ f: (x) => x + 5 }], a: 2, f: (x) => x + 5, huecos: [[2, 7]] },
    tipicos: [{ valor: 0, retro: "0/0 no es 0. Factoriza: (x − 2)(x + 5)." }, { valor: NO, retro: "0/0 pide simplificar, no rendirse: (x − 2)(x + 5)/(x − 2)." }, { valor: 2, retro: "2 es hacia donde va x. Sustituye en x + 5." }],
    bien: "(x − 2)(x + 5)/(x − 2) = x + 5 → 7." },
  { id: "r3", cas: "Raíz", dato: "Crecimiento de seguidores con x días de pauta.", tex: "\\lim_{x\\to 0}\\dfrac{\\sqrt{x+16}-4}{x}", pedida: 1 / 8, ver: "1/8",
    graf: { x: [-6, 6], y: [0, 0.25], my: 0.05, curvas: [{ f: (x) => 1 / (Math.sqrt(x + 16) + 4) }], a: 0, f: (x) => 1 / (Math.sqrt(x + 16) + 4), huecos: [[0, 0.125]] },
    tipicos: [{ valor: 0, retro: "0/0 no es 0. Multiplica por el conjugado √(x + 16) + 4." }, { valor: 8, retro: "El conjugado queda abajo: 1/(4 + 4) = 1/8, no 8." }, { valor: 1 / 4, retro: "Abajo queda √16 + 4 = 8, no solo 4." }, { valor: NO, retro: "0/0 pide simplificar: usa el conjugado." }],
    bien: "Por el conjugado queda 1/(√(x + 16) + 4) → 1/8." },
  { id: "r4", cas: "k/0", dato: "Índice de saturación del canal de mensajes cerca de x = −1.", tex: "\\lim_{x\\to -1}\\dfrac{5}{(x+1)^{2}}", pedida: MAS, ver: "+∞",
    graf: { x: [-4, 2], y: [-2, 30], my: 10, curvas: [{ f: (x) => 5 / (x + 1) ** 2, hasta: -1.001 }, { f: (x) => 5 / (x + 1) ** 2, desde: -0.999 }], a: -1, f: (x) => 5 / (x + 1) ** 2, vert: true },
    tipicos: [{ valor: NO, retro: "Los dos lados hacen lo mismo: (x + 1)² siempre es positivo. +∞." }, { valor: MENOS, retro: "(x + 1)² nunca es negativo: 5 entre algo positivo y pequeño es +∞." }, { valor: 0, retro: "Abajo va a 0 y arriba queda 5: se dispara." }],
    bien: "Por los dos lados 5/(positivo pequeño) → +∞: límite infinito." },
  { id: "r5", cas: "x→∞", dato: "Proporción de votos por mensaje, con x miles de mensajes.", tex: "\\lim_{x\\to\\infty}\\dfrac{2x^{2}-7}{5x^{2}+x}", pedida: 0.4, ver: "2/5",
    graf: { x: [0, 200], y: [-0.2, 0.8], my: 0.2, curvas: [{ f: (x) => (2 * x * x - 7) / (5 * x * x + x), desde: 0.5 }], nivel: 0.4 },
    tipicos: [{ valor: 1, retro: "∞/∞ no es 1. Divide entre x²: 2/5." }, { valor: 2, retro: "Falta el 5 de abajo: 2/5." }, { valor: MAS, retro: "Mismo grado: va a un número, 2/5." }],
    bien: "Mismo grado: 2/5 = 0,4. Asíntota horizontal y = 0,4." },
  { id: "r6", cas: "Grado", dato: "Alcance de la campaña, con x miles de pesos invertidos.", tex: "\\lim_{x\\to\\infty}\\dfrac{x^{3}+1}{x^{2}+4}", pedida: MAS, ver: "+∞",
    graf: { x: [0, 40], y: [0, 40], my: 10, curvas: [{ f: (x) => (x ** 3 + 1) / (x * x + 4) }] },
    tipicos: [{ valor: 1, retro: "∞/∞ no es 1. Arriba grado 3, abajo grado 2: crece sin fin." }, { valor: 0, retro: "Al revés: el grado mayor está arriba. Crece sin fin." }, { valor: NO, retro: "Crece sin fin: eso se escribe +∞." }],
    bien: "Grado mayor arriba: crece sin fin, +∞. No hay asíntota horizontal." },
];

function Marcador({ resultados, paso }) {
  return (
    <div className="h06-marcador" role="img" aria-label={`Marcador: ${resultados.length} de ${RETOS.length} límites listos`}>
      {RETOS.map((r, k) => (
        <div key={r.id} className="h06-casilla" data-estado={k < resultados.length ? (resultados[k] ? "bien" : "visto") : k === paso ? "actual" : undefined}>
          <small>{r.cas}</small>
          <b>{k < resultados.length ? r.ver : "?"}</b>
        </div>
      ))}
    </div>
  );
}

export default function H06Cierre({ pieza, terminar, onFallo }) {
  const id = pieza?.id ?? "c1-lim-h06-cierre";
  const [empezado, setEmpezado] = useState(false);
  const ronda = useRonda(RETOS.length, terminar);
  const r = RETOS[ronda.paso];
  const listo = ronda.resuelto;
  const p = useAcerca(listo);
  const css = CSS_OF + CSS_EA + CSS_PR + CSS_DG + CSS_FL + CSS_EO + CSS_LIM + CSS_H06;

  if (!empezado) {
    return (
      <Portada id={id} css={css} onEmpezar={() => setEmpezado(true)}
        escena={<Escena izq={{ id: "marcador-estadio", alto: 96 }} mascota={<Teo tamano={160} style={{ flex: "none", margin: "0 -4px" }} />} der={{ id: "microfono-mesa", alto: 84 }} alto={214} />}
        papel={PAPEL}
        contexto="Cierre de la noche: el marcador del informe tiene seis casillas apagadas. Cada una es un límite distinto, sin pistas. Cifras de ejemplo."
        reto="Calcula cada límite y enciende el marcador." />
    );
  }

  const g = r.graf;
  const mostrarGraf = g.antes || listo;
  return (
    <div className="of" data-pieza={id}>
      <style>{css}</style>
      <Marcador resultados={ronda.resultados} paso={ronda.paso} />
      <div className="lm-tablero of-cae" key={r.id}>
        <div style={{ display: "flex", gap: 10, alignItems: "center" }}>
          <Teo tamano={58} animo={listo ? "feliz" : "tranquila"} style={{ flex: "none" }} />
          <div style={{ minWidth: 0 }}>
            <p className="of-rotulo" style={{ margin: 0 }}>Casilla {ronda.paso + 1} de {RETOS.length}</p>
            <p className="eo-frase" style={{ margin: 0 }}>{r.dato}</p>
          </div>
        </div>
        <div className="lm-expr"><Formula tex={`${r.tex} = \\;?`} /></div>
      </div>
      {mostrarGraf && (
        <Pizarra x={g.x} y={g.y} marcas={(g.x[1] - g.x[0]) > 20 ? (g.x[1] - g.x[0]) / 10 : 1} marcasY={g.my} alto={200} margenIzq={34} rotuloX={r.id === "r1" ? "t" : "x"} rotuloY=""
          titulo={`Gráfica del límite ${ronda.paso + 1}`}
          curvas={g.curvas.map((c) => ({ ...c, color: "s", ancho: 3.5 }))}
          rectas={listo && (g.nivel != null || (typeof r.pedida === "number" && g.a != null)) ? [{ m: 0, b: g.nivel ?? r.pedida, color: "k", guion: true, ancho: 2 }] : []}
          segmentos={listo && g.vert ? [{ x1: g.a, y1: g.y[0], x2: g.a, y2: g.y[1], color: "k", guion: true, ancho: 2 }] : []}
          hijos={(ej) => (
            <>
              {(g.huecos ?? []).map(([x, y]) => hueco(ej, x, y))}
              {(g.llenos ?? []).map(([x, y, et]) => puntoLleno(ej, x, y, "#F2C14E", et, 10, -8))}
              {listo && g.a != null && acercamiento(ej, { a: g.a, fi: g.f, p: g.vert ? p * 0.6 : p, desde: (g.x[1] - g.x[0]) / 5, x0: g.x[0] })}
            </>
          )} />
      )}
      {!listo && <h2 className="of-consigna">Escribe el límite: número, fracción, ±∞ o «No existe».</h2>}
      <PreguntaLimite key={r.id + "q"} pedida={r.pedida} tol={0.006} mostrar={r.ver} tipicos={r.tipicos} retroBien={r.bien}
        botones={[NO, MAS, MENOS]} prefijo="L =" retroOtro="Ese no es. Sustituye primero: ¿qué da? Eso dice qué técnica usar."
        onResuelta={({ ok, respuesta }) => ronda.anotar(r.id, ok, respuesta)} onFallo={() => onFallo?.({ item: r.id })} />
      {listo && ronda.ultimo && (
        <div className="eo-gato of-cae" data-gato>
          <Gato tamano={66} animo="feliz" />
          <p className="of-texto" style={{ fontSize: 15, margin: 0 }}>Marcador completo. Primero sustituir; lo que da dice la técnica.</p>
        </div>
      )}
      <BotonSeguir ronda={ronda} />
    </div>
  );
}

const CSS_H06 = `
.h06-marcador { display: grid; grid-template-columns: repeat(6, minmax(0, 1fr)); gap: 5px; padding: 8px; border-radius: 14px;
  background: linear-gradient(180deg, #11161f, #0b0f15); border: 2px solid #2c3442; box-shadow: inset 0 0 18px #000a; }
.h06-casilla { display: grid; justify-items: center; gap: 2px; padding: 6px 2px; border-radius: 8px; background: #161c27; border: 1.5px solid #2c3442; min-width: 0; }
.h06-casilla small { font: 700 9.5px/1.1 Geist, sans-serif; letter-spacing: .03em; text-transform: uppercase; color: #8a93a3; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; max-width: 100%; }
.h06-casilla b { font: 800 16px/1.1 "Geist Mono", monospace; color: #565C66; }
.h06-casilla[data-estado="actual"] { border-color: #6F86FF; box-shadow: 0 0 0 2px #6F86FF55; }
.h06-casilla[data-estado="bien"] { border-color: #4FC2B2; background: #12302b; }
.h06-casilla[data-estado="bien"] b { color: #7CF0DA; text-shadow: 0 0 8px #4FC2B2; }
.h06-casilla[data-estado="visto"] { border-color: #F2C14E; border-style: dashed; }
.h06-casilla[data-estado="visto"] b { color: #F2C14E; }
`;
