/*
 * c1-opt-h07 · REPASO FINAL (Gen) — repaso mezclado de todo el curso (T1–T11). Difícil, 50 FP.
 *
 * Ingenio: antes de ir al concejo, el informe anual de Hacienda tiene ocho cifras que el analista
 * debe verificar, cada una de un tema distinto del curso. El estudiante escribe cada cifra; al
 * acertar, el gato la pone en la pizarra (la recta, el conjunto, la curva o la tangente que la
 * prueba) y el SELLO ilustrado cae sobre el expediente (gancho visual: el expediente que se va
 * sellando renglón a renglón; sin trofeos, solo el visto bueno del documento).
 * Ítems y temas: v1 pendiente (T2) · v2 valor absoluto (T1) · v3 ecuación exponencial (T5) ·
 * v4 interés compuesto (T6) · v5 límite que se factoriza (T7) · v6 derivada (T8–T9) · v7 costo
 * marginal (T10) · v8 máximo (T11). Cada uno con sus errores típicos de su tema.
 * Progresión: en el orden del curso, de lo más básico a la optimización.
 * Respaldo: práctica mezclada y espaciada (interleaving, Rohrer y Taylor 2007; M3 de la skill):
 * distinguir QUÉ herramienta usa cada cifra es parte de lo que se aprende.
 * Fidelidad: cada cifra se apoya en un Aprender del curso; cifras de ejemplo, se dice.
 */
import { useState } from "react";
import Formula from "../../../../src/mate/Formula.jsx";
import { RectaConjunto } from "../../../precalculo/desigualdades/piezas/comun/intervalos.jsx";
import { BotonSeguir, CSS_DER, CSS_DG, CSS_EA, CSS_EO, CSS_FL, CSS_OF, CSS_OT, CSS_PR, Escena, Gato, Ilustrado, PAPEL_T11, Pizarra, Portada, PreguntaNumero, Progreso, Teo, tangenteSeg, useRonda } from "./comun-hacer.jsx";

export const ITEMS = [
  { id: "v1", tema: "Rectas", frase: "Con 2 mil carros el peaje recauda 10 millones; con 6 mil, 30. Es lineal.", tex: "(2,\\ 10),\\ (6,\\ 30)", pide: "¿Cuál es la pendiente m de la recta?", prefijo: "m =", pedida: 5,
    tipicos: [{ valor: 0.2, retro: "Al revés: m = Δy/Δx = 20/4, no 4/20." }, { valor: 20, retro: "20 es Δy. Falta dividir entre Δx = 4." }, { valor: -5, retro: "Sube de 10 a 30: la pendiente es positiva." }],
    bien: "m = (30 − 10)/(6 − 2) = 20/4 = 5 millones por cada mil carros.",
    plano: { x: [0, 8], y: [0, 40], marcas: 1, marcasY: 10, rotX: "mil carros", rotY: "millones", curvas: [{ f: (x) => 5 * x, color: "s", ancho: 3.5 }], puntos: [{ id: "a", x: 2, y: 10, color: "k", etiqueta: "(2, 10)", dx: 8, dy: -8 }, { id: "b", x: 6, y: 30, color: "k", etiqueta: "(6, 30)", dx: -60, dy: -8 }] } },
  { id: "v2", tema: "Desigualdades", frase: "El presupuesto P de un programa, en miles de millones, debe cumplir esta regla.", tex: "|P - 50| \\le 8", pide: "¿Cuál es el P más alto permitido?", prefijo: "P =", pedida: 58,
    tipicos: [{ valor: 42, retro: "42 es el más bajo. El más alto es 50 + 8." }, { valor: 8, retro: "8 es la distancia máxima a 50, no el presupuesto." }, { valor: 50, retro: "50 es el centro. Puede alejarse hasta 8 de él." }],
    bien: "|P − 50| ≤ 8 ⇔ 42 ≤ P ≤ 58: el más alto es 58.", recta: { min: 36, max: 64, partes: [{ a: 42, b: 58, ac: true, bc: true }] } },
  { id: "v3", tema: "Exponenciales", frase: "Los pagos por la app de Hacienda se duplican cada año: hoy hay 1 mil y se espera llegar a 32 mil.", tex: "2^n = 32", pide: "¿En cuántos años n?", prefijo: "n =", pedida: 5,
    tipicos: [{ valor: 16, retro: "32 ÷ 2 = 16 es la mitad, no los años." }, { valor: 6, retro: "2⁶ = 64. Cuenta: 2, 4, 8, 16, 32." }, { valor: 4, retro: "2⁴ = 16. Falta una duplicación más." }],
    bien: "2⁵ = 32: n = log₂ 32 = 5 años.",
    plano: { x: [0, 6], y: [0, 40], marcas: 1, marcasY: 10, rotX: "n", rotY: "miles", curvas: [{ f: (x) => 2 ** x, color: "s", ancho: 3.5 }], puntos: [{ id: "a", x: 5, y: 32, color: "k", etiqueta: "(5, 32)", dx: -60, dy: -6 }] } },
  { id: "v4", tema: "Interés compuesto", frase: "Hacienda invierte 1000 millones al 10 % anual, con interés compuesto cada año.", tex: "A = 1000(1 + 0{,}1)^2", pide: "¿Cuánto hay a los 2 años?", prefijo: "A =", pedida: 1210,
    tipicos: [{ valor: 1200, retro: "1200 es interés simple. Compuesto: el 2.º año gana sobre 1100." }, { valor: 1100, retro: "1100 es a 1 año. Falta el segundo." }, { valor: 210, retro: "210 es solo el interés. Te piden el total." }],
    bien: "1000 · 1,1² = 1000 · 1,21 = 1210 millones." },
  { id: "v5", tema: "Límites", frase: "El costo por trámite cerca de 3 sedes sigue este cociente.", tex: "\\lim_{x \\to 3} \\dfrac{x^2 - 9}{x - 3}", pide: "¿Cuánto vale el límite?", prefijo: "L =", pedida: 6,
    tipicos: [{ valor: 0, retro: "0/0 no es el resultado: factoriza (x − 3)(x + 3)." }, { valor: 3, retro: "Queda x + 3 y se evalúa en 3: 3 + 3." }],
    bien: "(x − 3)(x + 3)/(x − 3) = x + 3 → 6.",
    plano: { x: [0, 6], y: [0, 10], marcas: 1, marcasY: 2, rotX: "x", rotY: "y", curvas: [{ f: (x) => x + 3, color: "s", ancho: 3.5, huecos: [3] }], puntos: [] } },
  { id: "v6", tema: "Derivada", frase: "La deuda del municipio crece como D(t) = t³ (miles de millones, t en años).", tex: "D(t) = t^3", pide: "¿Cuánto vale D′(2)?", prefijo: "D′(2) =", pedida: 12,
    tipicos: [{ valor: 8, retro: "8 es D(2). La derivada es 3t²." }, { valor: 6, retro: "3t² en t = 2 es 3 · 4, no 3 · 2." }, { valor: 4, retro: "Falta el 3 que baja: D′(t) = 3t²." }],
    bien: "D′(t) = 3t²; D′(2) = 12 mil millones por año.",
    plano: { x: [0, 3], y: [0, 27], marcas: 1, marcasY: 5, rotX: "t", rotY: "D", curvas: [{ f: (x) => x ** 3, color: "s", ancho: 3.5 }], tangente: { f: (x) => x ** 3, m: 12, a: 2 }, puntos: [{ id: "a", x: 2, y: 8, color: "k", etiqueta: "pendiente 12", dx: -104, dy: -8 }] } },
  { id: "v7", tema: "Marginalidad", frase: "Atender q mil contribuyentes cuesta C(q) = 50 + 4q + q² millones.", tex: "C(q) = 50 + 4q + q^2", pide: "¿Cuál es el costo marginal en q = 5?", prefijo: "C′(5) =", pedida: 14,
    tipicos: [{ valor: 95, retro: "95 es C(5), el costo total. El marginal es C′(5)." }, { valor: 19, retro: "19 es C(5)/5, el promedio. El marginal es la derivada." }, { valor: 9, retro: "q² se deriva a 2q: C′(q) = 4 + 2q." }],
    bien: "C′(q) = 4 + 2q; C′(5) = 14 millones por cada mil más." },
  { id: "v8", tema: "Optimización", frase: "La satisfacción con un servicio, según las horas t de atención, es S(t) = 6t − t².", tex: "S(t) = 6t - t^2", pide: "¿Con cuántas horas t es máxima?", prefijo: "t =", pedida: 3,
    tipicos: [{ valor: 9, retro: "9 es S(3), la satisfacción. Te piden las horas." }, { valor: 6, retro: "En t = 6, S = 0. Iguala S′(t) = 6 − 2t a 0." }, { valor: 0, retro: "En t = 0, S = 0. Busca donde S′ = 0." }],
    bien: "S′(t) = 6 − 2t = 0 ⇒ t = 3; S″ = −2 < 0: máximo.",
    plano: { x: [0, 6], y: [0, 10], marcas: 1, marcasY: 2, rotX: "t", rotY: "S", curvas: [{ f: (x) => 6 * x - x * x, color: "s", ancho: 3.5 }], tangente: { f: (x) => 6 * x - x * x, m: 0, a: 3 }, puntos: [{ id: "a", x: 3, y: 9, color: "k", etiqueta: "▲ (3, 9)", dx: 8, dy: 22 }] } },
];

export default function H07RepasoFinal({ pieza, terminar, onFallo }) {
  const id = pieza?.id ?? "c1-opt-h07-repaso-final";
  const [empezado, setEmpezado] = useState(false);
  const ronda = useRonda(ITEMS.length, terminar);
  const it = ITEMS[ronda.paso];
  const listo = ronda.resuelto;
  const css = CSS_OF + CSS_EA + CSS_PR + CSS_DG + CSS_FL + CSS_EO + CSS_DER + CSS_OT + CSS_H07;

  if (!empezado) {
    return (
      <Portada id={id} css={css} onEmpezar={() => setEmpezado(true)}
        escena={<Escena izq={{ id: "carpeta-documento", alto: 90 }} mascota={<Teo tamano={165} style={{ flex: "none", margin: "0 -4px" }} />} der={{ id: "sello-goma", alto: 84 }} alto={216} />}
        papel={PAPEL_T11}
        contexto="Mañana el informe anual de Hacienda va al concejo. Trae ocho cifras, cada una de un tema del curso. Hay que verificarlas. Cifras de ejemplo."
        reto="Calcula cada cifra para sellar el informe." />
    );
  }

  const p = it.plano;
  const segs = p?.tangente && listo ? [tangenteSeg(p.tangente.f, p.tangente.m, p.tangente.a, { medio: (p.x[1] - p.x[0]) / 6 })] : [];
  return (
    <div className="of" data-pieza={id}>
      <style>{css}</style>
      <Progreso total={ITEMS.length} resultados={ronda.resultados} />
      <div className="h07-exp of-cae" key={it.id}>
        <div className="h07-sello-caja">
          <Ilustrado id="carpeta-documento" alto={64} style={{ flex: "none" }} />
          {listo && <span className="h07-sello" aria-hidden="true"><Ilustrado id="sello-goma" alto={38} /></span>}
        </div>
        <div style={{ minWidth: 0 }}>
          <p className="of-rotulo">Cifra {ronda.paso + 1} de {ITEMS.length} · {it.tema}</p>
          <p className="h07-frase">{it.frase}</p>
          <div className="h07-dato"><Formula tex={it.tex} /></div>
        </div>
      </div>
      {p && (listo || it.id === "v1") && (
        <Pizarra x={p.x} y={p.y} marcas={p.marcas} marcasY={p.marcasY} alto={190} rotuloX={p.rotX} rotuloY={p.rotY}
          titulo={`${it.tema}: ${it.bien}`} curvas={listo ? p.curvas : []} segmentos={segs} puntos={p.puntos} />
      )}
      {it.recta && listo && (
        <div className="h07-recta of-cae"><RectaConjunto min={it.recta.min} max={it.recta.max} partes={it.recta.partes} marcas={2} titulo="Presupuestos permitidos: de 42 a 58" /></div>
      )}
      {listo && <p className="eo-gato of-cae" style={{ margin: 0 }}><Gato tamano={48} animo="feliz" /><span className="of-texto" style={{ fontSize: 15 }}>Cifra verificada y sellada.</span></p>}
      {!listo && <h2 className="of-consigna">{it.pide}</h2>}
      <PreguntaNumero key={it.id + "q"} pedida={it.pedida} tipicos={it.tipicos} retroBien={it.bien} conFraccion={false} etiqueta={it.pide}
        prefijo={<span className="eo-prefijo">{it.prefijo}</span>}
        onResuelta={({ ok, respuesta }) => ronda.anotar(it.id, ok, respuesta)} onFallo={() => onFallo?.({ item: it.id })} />
      <BotonSeguir ronda={ronda} />
    </div>
  );
}

const CSS_H07 = `
.h07-exp { display: grid; grid-template-columns: auto 1fr; gap: 10px; align-items: center; padding: 10px 12px; border-radius: 14px;
  background: #F6F1E7; color: #1c2a5c; box-shadow: 0 8px 18px rgba(0,0,0,.35); }
.h07-exp p { margin: 0; }
.h07-exp .of-rotulo { color: #555c6b; }
.h07-frase { font: 700 15px/1.35 Geist, sans-serif; color: #1c2a5c; }
.h07-dato { margin-top: 6px; font-size: 19px; overflow-x: auto; }
.h07-sello-caja { position: relative; }
.h07-sello { position: absolute; right: -10px; bottom: -8px; animation: h07-sella 500ms cubic-bezier(.3,1.4,.5,1) both; }
@keyframes h07-sella { from { transform: translateY(-26px) scale(1.4); opacity: 0; } to { transform: none; opacity: 1; } }
.h07-recta { padding: 8px; border-radius: 14px; background: #141925; border: 1.5px solid #3a4560; }
@media (prefers-reduced-motion: reduce) { .h07-sello { animation: none; } }
`;
