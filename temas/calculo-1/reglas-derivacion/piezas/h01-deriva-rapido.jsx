/*
 * c1-reg-h01 · DERIVA RÁPIDO (Gen) — G1 potencia, múltiplo constante, suma; G2 exponencial. Fácil, 10 FP.
 *
 * Ingenio: el TABLERO de la campaña tiene cinco luces apagadas: cinco fórmulas sin velocímetro.
 * En T8 cada derivada salió con la definición (lento); ahora el analista la escribe con las
 * reglas. Un reloj de arena cuenta los segundos de cada fórmula (contrarreloj SUAVE: el reloj no
 * quita puntos, solo deja ver que con las reglas se tarda segundos). Al acertar: la regla del gato
 * (la tangente) se apoya en la curva, la aguja del velocímetro marca f′ en ese punto y la luz del
 * tablero se enciende con su tiempo. Lo que escribió es la pendiente que se ve.
 * Errores del plan: d/dx(x⁵) = 5x⁵ (r1: 4x⁴); derivar la constante como 1 (r2: 15x² − 1) o
 * dejarla (r2: 15x² + 6); aplicar potencia a eˣ, E-G4 (r4, r5: x·eˣ⁻¹); el signo del exponente
 * negativo (r5: 3/x = 3x⁻¹); no restar 1 a un exponente fraccionario (r3: x^(3/2)/2).
 * Progresión: una potencia → polinomio con constante → raíz (exponente ½) → eˣ con suma →
 * múltiplo de eˣ con exponente negativo.
 * Respaldo: práctica de recuperación con retro específica por error (Roediger y Karpicke, 2006);
 * respuesta abierta con revisor por equivalencia (M1); doble codificación: fórmula + pendiente
 * que se ve (Mayer). El reloj sin castigo es criterio propio: la presión de tiempo con castigo
 * sube la ansiedad y baja el rendimiento en matemáticas (Ashcraft, 2002).
 * Fidelidad (Stewart §3.1): (xⁿ)′ = n·xⁿ⁻¹ para n real; (c·f)′ = c·f′; (f ± g)′ = f′ ± g′;
 * (c)′ = 0; (eˣ)′ = eˣ. Fórmulas distintas de las de G1 y G2 (3x⁵ − 2x + 7, x^½ y eˣ solo).
 */
import { useEffect, useState } from "react";
import Formula from "../../../../src/mate/Formula.jsx";
import { BotonSeguir, CSS_DER, CSS_DG, CSS_EA, CSS_EO, CSS_FL, CSS_OF, CSS_PR, CSS_RD, Escena, Gato, Ilustrado, PAPEL, Pizarra, Portada, PreguntaFuncion, Progreso, Teo, Velocimetro, n, tangenteSeg, teclas, texMate, useRonda } from "./comun-hacer.jsx";

const E = Math.exp;
const TECLAS = teclas(["x", "^", "+", "−", "/", "(", ")", "√", "eˣ"]);

export const ITEMS = [
  { id: "r1", ilustrado: "megafono", dato: "Luz 1: el alcance del megáfono en la plaza.", ftex: "f(x) = x^{4}",
    f: (x) => x ** 4, g: (x) => 4 * x ** 3, mostrar: "4x^3", a: 1, plano: { x: [-2, 2], y: [-2, 10], marcas: 1, marcasY: 2 }, medio: 0.6,
    tipicos: [{ g: (x) => 4 * x ** 4, retro: "El 4 baja, y al exponente se le resta 1: 4x³." }, { g: (x) => x ** 3, retro: "Falta el 4 que baja a multiplicar." }, { g: (x) => 3 * x ** 3, retro: "Baja el 4 tal cual; el que queda arriba es 3." }],
    bien: "(x⁴)′ = 4x³. En x = 1 la tangente sube 4 por cada 1." },
  { id: "r2", ilustrado: "pendon", dato: "Luz 2: el costo de los pendones, con una cuota fija de 8.", ftex: "f(x) = 5x^{3} - 2x + 8",
    f: (x) => 5 * x ** 3 - 2 * x + 8, g: (x) => 15 * x * x - 2, mostrar: "15x^2 − 2", a: 1, plano: { x: [-2, 2], y: [-10, 40], marcas: 1, marcasY: 10 }, medio: 0.7,
    tipicos: [{ g: (x) => 15 * x * x + 6, retro: "El 8 es constante: no cambia, su derivada es 0." }, { g: (x) => 15 * x * x - 1, retro: "Una constante deriva en 0, no en 1." }, { g: (x) => 15 * x ** 3 - 2, retro: "A 5x³ le falta restar 1 al exponente: 15x²." }, { g: (x) => 15 * x * x, retro: "−2x deriva en −2: no desaparece." }],
    bien: "Término a término: 15x² − 2 + 0. En x = 1: 13." },
  { id: "r3", ilustrado: "antena", dato: "Luz 3: la señal de la antena, que crece como una raíz.", ftex: "f(x) = \\sqrt{x}",
    f: Math.sqrt, g: (x) => 1 / (2 * Math.sqrt(x)), mostrar: "1/(2√(x))", a: 4, plano: { x: [0, 9], y: [0, 4], marcas: 1, marcasY: 1 }, medio: 2.5, desde: 0,
    tipicos: [{ g: (x) => 0.5 * x ** 1.5, retro: "√x = x^½. Al exponente se le RESTA 1: queda x^(−½)." }, { g: (x) => 1 / Math.sqrt(x), retro: "Falta el ½ que baja a multiplicar." }, { g: (x) => 2 * Math.sqrt(x), retro: "El ½ baja multiplicando, no dividiendo." }],
    bien: "√x = x^½, así que ½·x^(−½) = 1/(2√x). En x = 4: 0,25." },
  { id: "r4", ilustrado: "celular", dato: "Luz 4: las vistas del video, que crecen como eˣ, más un extra.", ftex: "f(x) = e^{x} + x^{2}",
    f: (x) => E(x) + x * x, g: (x) => E(x) + 2 * x, mostrar: "e^(x) + 2x", a: 0, plano: { x: [-2, 2], y: [0, 8], marcas: 1, marcasY: 2 }, medio: 1,
    tipicos: [{ g: (x) => x * E(x - 1) + 2 * x, retro: "eˣ no es una potencia: la x está arriba. (eˣ)′ = eˣ." }, { g: (x) => 2 * x, retro: "eˣ no se va: su derivada es ella misma." }, { g: (x) => E(x) + x * x, retro: "Esa es f. Te piden f′." }],
    bien: "(eˣ)′ = eˣ y (x²)′ = 2x. En x = 0: 1 + 0 = 1." },
  { id: "r5", ilustrado: "letrero-luminoso", dato: "Luz 5: el letrero luminoso. Ojo: 3/x es 3x⁻¹.", ftex: "f(x) = 4e^{x} - \\dfrac{3}{x}",
    f: (x) => 4 * E(x) - 3 / x, g: (x) => 4 * E(x) + 3 / (x * x), mostrar: "4e^(x) + 3/x^2", a: 1, plano: { x: [0, 2], y: [-5, 30], marcas: 1, marcasY: 5 }, medio: 0.35, desde: 0.45,
    tipicos: [{ g: (x) => 4 * E(x) - 3 / (x * x), retro: "El −1 que baja cambia el signo: −3·(−1)x⁻² = +3/x²." }, { g: (x) => 4 * x * E(x - 1) + 3 / (x * x), retro: "4eˣ no es potencia: su derivada es 4eˣ." }, { g: (x) => 4 * E(x), retro: "−3/x sí cambia: es −3x⁻¹, y deriva en 3/x²." }],
    bien: "4eˣ + 3x⁻² = 4eˣ + 3/x². En x = 1: 4e + 3 ≈ 13,87." },
];

export default function H01DerivaRapido({ pieza, terminar, onFallo }) {
  const id = pieza?.id ?? "c1-reg-h01-deriva-rapido";
  const [empezado, setEmpezado] = useState(false);
  const ronda = useRonda(ITEMS.length, terminar);
  const it = ITEMS[ronda.paso];
  const listo = ronda.resuelto;
  const [seg, setSeg] = useState(0);
  const [tiempos, setTiempos] = useState({});
  const css = CSS_OF + CSS_EA + CSS_PR + CSS_DG + CSS_FL + CSS_EO + CSS_DER + CSS_RD + CSS_H01;

  useEffect(() => { setSeg(0); }, [ronda.paso]);
  useEffect(() => {
    if (!empezado || listo) return undefined;
    const t = setInterval(() => setSeg((s) => s + 1), 1000);
    return () => clearInterval(t);
  }, [empezado, listo, ronda.paso]);

  if (!empezado) {
    return (
      <Portada id={id} css={css} onEmpezar={() => setEmpezado(true)}
        escena={<Escena izq={{ id: "reloj-arena", alto: 92 }} mascota={<Teo tamano={165} style={{ flex: "none", margin: "0 -4px" }} />} der={{ id: "tablero-magnetico", alto: 92 }} alto={216} />}
        papel={PAPEL}
        contexto="El tablero de la campaña tiene cinco fórmulas sin velocímetro. Con la definición tardarías horas; con las reglas, segundos. Fórmulas de ejemplo."
        reto="Deriva cada fórmula con las reglas básicas." />
    );
  }

  const m = it.g(it.a);
  return (
    <div className="of" data-pieza={id}>
      <style>{css}</style>
      <Progreso total={ITEMS.length} resultados={ronda.resultados} />
      <div className="h01-tablero" role="list" aria-label="Tablero de la campaña: cinco luces">
        {ITEMS.map((x, k) => {
          const enc = ronda.resultados[k] != null || (k === ronda.paso && listo);
          return (
            <div key={x.id} role="listitem" className="h01-luz" data-encendida={enc ? "1" : "0"} data-actual={k === ronda.paso ? "1" : "0"}>
              <span className="h01-foco" aria-hidden="true">{enc ? "●" : "○"}</span>
              <span className="h01-num">{k + 1}</span>
              <span className="h01-t">{enc ? `${tiempos[x.id] ?? seg} s` : k === ronda.paso ? "ahora" : "apagada"}</span>
            </div>
          );
        })}
      </div>
      <div className="eo-dato h01-dato of-cae" key={it.id}>
        <Ilustrado id={it.ilustrado} alto={56} style={{ flex: "none" }} />
        <div style={{ minWidth: 0 }}>
          <p className="of-rotulo">Fórmula {ronda.paso + 1} de {ITEMS.length}</p>
          <p className="eo-frase">{it.dato}</p>
        </div>
        <div className="h01-reloj" aria-live="off" aria-label={`Llevas ${seg} segundos; el reloj no quita puntos`}>
          <Ilustrado id="reloj-arena" alto={34} />
          <b>{seg} s</b>
        </div>
      </div>
      <div className="rd-modelo"><Formula tex={it.ftex} /></div>
      <Pizarra {...it.plano} alto={200} rotuloX="x" rotuloY="f"
        titulo={`Curva de f. ${listo ? `Tangente en x = ${it.a}, pendiente ${n(m)}.` : ""}`}
        curvas={[{ f: it.f, color: "s", ancho: 3.5, desde: it.desde ?? it.plano.x[0], hasta: it.plano.x[1] }]}
        segmentos={listo ? [tangenteSeg(it.f, m, it.a, { medio: it.medio })] : []}
        puntos={listo ? [{ id: "t", x: it.a, y: it.f(it.a), color: "p", etiqueta: `x = ${it.a}`, dx: 10, dy: 18 }] : []}
        leyenda={listo ? [{ texto: "tangente: la regla del gato", color: "#F592CF" }] : null} />
      {listo && (
        <div className="eo-gato h01-gato of-cae" data-gato>
          <Gato tamano={64} animo="feliz" />
          <div style={{ minWidth: 0, display: "grid", gap: 4, justifyItems: "center" }}>
            <p className="of-rotulo" style={{ margin: 0 }}>Luz {ronda.paso + 1} encendida</p>
            <Formula tex={`f'(${it.a}) = ${n(m).replace(",", "{,}")}`} />
            <Velocimetro valor={m} min={-15} max={15} unidad="por cada 1 de x" rotulo={`f′(${it.a})`} tamano={120} />
            {ronda.paso === ITEMS.length - 1 && <p className="h01-cierre">Cinco derivadas en {Object.values(tiempos).reduce((a, b) => a + b, 0)} s. Con la definición, cada una era una página.</p>}
          </div>
        </div>
      )}
      {!listo && <h2 className="of-consigna">Escribe f′(x).</h2>}
      <PreguntaFuncion key={it.id + "q"} g={it.g} mostrar={it.mostrar} tipicos={it.tipicos} retroBien={it.bien}
        prefijo="f′(x) =" etiqueta="La derivada f′(x)" placeholder="3x^2 + 1" teclas={TECLAS} aTex={texMate}
        retroOtro="Esa no es. Deriva término a término: el exponente baja y se le resta 1."
        onResuelta={({ ok, respuesta }) => { setTiempos((t) => ({ ...t, [it.id]: seg })); ronda.anotar(it.id, ok, respuesta); }}
        onFallo={() => onFallo?.({ item: it.id })} />
      <BotonSeguir ronda={ronda} />
    </div>
  );
}

const CSS_H01 = `
.h01-tablero { display: grid; grid-template-columns: repeat(5, minmax(0, 1fr)); gap: 6px; padding: 8px; border-radius: 16px;
  background: linear-gradient(180deg, #2a2f3a, #1b1f28); border: 2px solid #3a4560; box-shadow: inset 0 -4px 0 #0b0e15; }
.h01-luz { display: grid; justify-items: center; gap: 1px; padding: 6px 2px; border-radius: 10px; background: #12161e; border: 2px solid #2a3142; }
.h01-luz[data-actual="1"] { border-color: #6F86FF; }
.h01-luz[data-encendida="1"] { background: #173a35; border-color: #4FC2B2; }
.h01-foco { font-size: 18px; line-height: 1; color: #565C66; }
.h01-luz[data-encendida="1"] .h01-foco { color: #4FC2B2; text-shadow: 0 0 10px #4FC2B2; }
.h01-num { font: 800 15px/1 "Geist Mono", monospace; color: #F4F5F7; }
.h01-t { font: 600 11px/1.2 Geist, sans-serif; color: #C9CDD4; text-align: center; }
.h01-dato { grid-template-columns: auto 1fr auto; }
.h01-reloj { display: grid; justify-items: center; gap: 0; flex: none; margin-left: auto; font: 800 15px/1 "Geist Mono", monospace; color: #F2C14E; }
.h01-gato { grid-template-columns: auto 1fr; }
.h01-gato .katex { font-size: 20px; color: #F4F5F7; }
.h01-cierre { margin: 0; text-align: center; font: 700 16px/1.35 Geist, sans-serif; color: #4FC2B2; }
`;
