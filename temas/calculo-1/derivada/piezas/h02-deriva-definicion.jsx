/*
 * c1-der-h02 · DERIVA CON LA DEFINICIÓN (Gen) — V3 definición de derivada. Difícil, 50 FP.
 *
 * Ingenio: Teo quiere un VELOCÍMETRO para la campaña: una fórmula que diga, en cualquier mes, qué
 * tan rápido cambia la aprobación. Esa fórmula es f′, y se saca con la definición. La libreta
 * del analista trae la definición arriba y los pasos que ya están hechos; el analista escribe
 * f′(x). Al acertar, el gato apoya su REGLA (la tangente, rosa) en un punto de la curva y la
 * AGUJA del velocímetro marca f′ en ese punto: la fórmula que escribió es la pendiente de esa
 * regla. Mientras no acierta, la aguja marca «?».
 * Ejemplo que se retira (M4): d1 trae los tres pasos escritos; d2 solo el primero; d3 nada.
 * Errores del plan: E-V2 f(x + h) − f(x) = h (típico «1»); (x + h)² = x² + h² (d3: −3); dejar la
 * h al final (antes de leer: «quedó una h»); borrar el 4h/h o el 10h/h (d1: 2x; d2: −2t);
 * no cancelar la constante (d2: 40 − 2t; d3: 4x + 2); escribir f en vez de f′.
 * Progresión: práctica sin cuento (x² + 4x) → la encuesta B(t) → el costo de las vallas.
 * Respaldo: desvanecimiento de ejemplos resueltos (Renkl y Atkinson, 2003); respuesta abierta
 * con revisor por equivalencia (M1); el resultado se ve en otra representación (Mayer).
 * Fidelidad (Stewart §2.8): f′(x) = lím_{h→0} [f(x + h) − f(x)]/h; h ≠ 0 al dividir.
 * Cifras distintas de las de V3 (x², 3x y la aprobación A).
 */
import { useState } from "react";
import Formula from "../../../../src/mate/Formula.jsx";
import { B, BotonSeguir, CSS_DER, CSS_DG, CSS_EA, CSS_EO, CSS_FL, CSS_OF, CSS_PR, Escena, Gato, Ilustrado, PAPEL, Pizarra, Portada, PreguntaFuncion, Progreso, Teo, Velocimetro, n, tangenteSeg, useRonda } from "./comun-hacer.jsx";

const teclas = (v) => [[v, v], [`${v}²`, `${v}²`, `${v} al cuadrado`], ["+", "+"], ["−", "-", "Menos"], ["·", "*", "Por"], ["(", "(", "Abre paréntesis"], [")", ")", "Cierra paréntesis"], ["⌫", null, "Borrar"]];
const conH = (t) => (/h/i.test(t) ? "Falta el último paso: con h → 0, la h desaparece." : null);

export const ITEMS = [
  { id: "d1", ilustrado: "bloc-cuadriculado", v: "x", nombre: "f", dato: "Calentamiento en la libreta de Teo, sin cuento:", ftex: "f(x) = x^{2} + 4x",
    f: (x) => x * x + 4 * x, g: (x) => 2 * x + 4, mostrar: "2x + 4",
    pasos: ["f(x+h) - f(x) = 2xh + h^{2} + 4h", "\\dfrac{f(x+h) - f(x)}{h} = 2x + h + 4", "h \\to 0:\\quad f'(x) = \\;?"],
    tipicos: [{ g: (x) => 2 * x, retro: "4h/h es 4: no se va. Solo se va la h que queda sola." }, { g: (x) => x * x + 4 * x, retro: "Esa es f. Te piden f′, su pendiente." }, { g: () => 1, retro: "f(x + h) no es f(x) + h: se mete x + h en toda f." }],
    bien: "f′(x) = 2x + 4. En x = 1 la tangente sube 6 por cada 1.",
    punto: 1, plano: { x: [-5, 2], y: [-6, 14], marcas: 1, marcasY: 4 }, uni: "por cada 1 de x", velo: [-10, 10] },
  { id: "d2", ilustrado: "urna-vidrio", v: "t", nombre: "B", dato: "Ahora la encuesta. El pasante ya hizo el primer paso:", ftex: "B(t) = 30 + 10t - t^{2}",
    f: B, g: (x) => 10 - 2 * x, mostrar: "10 − 2t",
    pasos: ["B(t+h) - B(t) = 10h - 2th - h^{2}", "\\text{divide entre } h \\text{ y haz } h \\to 0"],
    tipicos: [{ g: (x) => 40 - 2 * x, retro: "El 30 se cancela al restar B(t): no queda." }, { g: (x) => 10 - x, retro: "(t + h)² da 2th: al dividir entre h queda 2t." }, { g: (x) => -2 * x, retro: "10h/h es 10: no se va." }, { g: B, retro: "Esa es B. Te piden B′, el velocímetro." }, { g: () => 1, retro: "B(t + h) no es B(t) + h: se mete t + h en toda B." }],
    bien: "B′(t) = 10 − 2t. En el mes 2: B′(2) = 6 puntos por mes.",
    punto: 2, plano: { x: [0, 9], y: [20, 60], marcas: 1, marcasY: 10 }, uni: "puntos por mes", velo: [-10, 10], rotX: "t (meses)", rotY: "B (%)" },
  { id: "d3", ilustrado: "cartel-obra", v: "x", nombre: "C", dato: "El costo de las vallas, en millones, con x vallas. Sin pasos:", ftex: "C(x) = 2x^{2} - 3x + 5",
    f: (x) => 2 * x * x - 3 * x + 5, g: (x) => 4 * x - 3, mostrar: "4x − 3",
    pasos: [],
    tipicos: [{ g: () => -3, retro: "(x + h)² no es x² + h²: falta el 2xh." }, { g: (x) => 4 * x + 2, retro: "El 5 se cancela al restar C(x): no queda." }, { g: (x) => 2 * x - 3, retro: "2(x + h)² da 4xh: al dividir queda 4x." }, { g: (x) => 2 * x * x - 3 * x + 5, retro: "Esa es C. Te piden C′, su pendiente." }, { g: () => 1, retro: "C(x + h) no es C(x) + h: se mete x + h en toda C." }],
    bien: "C′(x) = 4x − 3. Con 2 vallas: C′(2) = 5 millones por valla.",
    punto: 2, plano: { x: [0, 4], y: [0, 30], marcas: 1, marcasY: 5 }, uni: "millones por valla", velo: [-10, 10], rotX: "x (vallas)", rotY: "C" },
];

export default function H02DerivaDefinicion({ pieza, terminar, onFallo }) {
  const id = pieza?.id ?? "c1-der-h02-deriva-definicion";
  const [empezado, setEmpezado] = useState(false);
  const ronda = useRonda(ITEMS.length, terminar);
  const it = ITEMS[ronda.paso];
  const listo = ronda.resuelto;
  const css = CSS_OF + CSS_EA + CSS_PR + CSS_DG + CSS_FL + CSS_EO + CSS_DER + CSS_H02;

  if (!empezado) {
    return (
      <Portada id={id} css={css} onEmpezar={() => setEmpezado(true)}
        escena={<Escena izq={{ id: "regla-madera", alto: 70 }} mascota={<Teo tamano={165} style={{ flex: "none", margin: "0 -4px" }} />} der={{ id: "bloc-cuadriculado", alto: 86 }} alto={216} />}
        papel={PAPEL}
        contexto="Teo quiere un velocímetro: una fórmula que diga qué tan rápido cambia cada curva en cualquier punto. Esa fórmula es la derivada."
        reto="Saca la derivada con la definición." />
    );
  }

  const { v, nombre } = it;
  const a = it.punto; const m = it.g(a);
  const def = `${nombre}'(${v}) = \\lim\\limits_{h \\to 0} \\dfrac{${nombre}(${v}+h) - ${nombre}(${v})}{h}`;
  return (
    <div className="of" data-pieza={id}>
      <style>{css}</style>
      <Progreso total={ITEMS.length} resultados={ronda.resultados} />
      <div className="eo-dato of-cae" key={it.id}>
        <Ilustrado id={it.ilustrado} alto={56} style={{ flex: "none" }} />
        <div style={{ minWidth: 0 }}>
          <p className="of-rotulo">Fórmula {ronda.paso + 1} de {ITEMS.length}</p>
          <p className="eo-frase">{it.dato}</p>
        </div>
      </div>
      <div className="eo-formula h02-f"><Formula tex={it.ftex} /></div>
      <div className="h02-libreta" aria-label="Libreta: definición y pasos">
        <p className="of-rotulo h02-rot">La definición</p>
        <div className="h02-def"><Formula tex={def} /></div>
        {it.pasos.length > 0 && <p className="of-rotulo h02-rot">{it.pasos.length === 3 ? "Pasos ya hechos" : "El pasante hizo esto"}</p>}
        {it.pasos.map((p, k) => <div key={k} className="h02-paso"><span className="h02-num">{k + 1}</span><Formula tex={p} /></div>)}
        {it.pasos.length === 0 && <p className="h02-solo">Sin pasos: hazlos tú en tu hoja.</p>}
      </div>
      <Pizarra {...it.plano} alto={210} rotuloX={it.rotX ?? "x"} rotuloY={it.rotY ?? nombre}
        titulo={`Curva de ${nombre}. ${listo ? `Tangente en ${v} = ${a}, pendiente ${n(m)}.` : ""}`}
        curvas={[{ f: it.f, color: "s", ancho: 3.5 }]}
        segmentos={listo ? [tangenteSeg(it.f, m, a, { medio: (it.plano.x[1] - it.plano.x[0]) / 4 })] : []}
        puntos={listo ? [{ id: "t", x: a, y: it.f(a), color: "p", etiqueta: `${v} = ${a}`, dx: 10, dy: 18 }] : []}
        leyenda={listo ? [{ texto: "tangente: la regla del gato", color: "#F592CF" }] : null} />
      {listo && (
        <div className="eo-gato h02-gato of-cae" data-gato>
          <div className="h02-gato-izq">
            <Gato tamano={64} animo="feliz" />
            <Ilustrado id="regla-madera" alto={22} style={{ flex: "none" }} />
          </div>
          <div style={{ minWidth: 0, display: "grid", gap: 4, justifyItems: "center" }}>
            <p className="of-rotulo" style={{ margin: 0 }}>La regla, en {v} = {a}</p>
            <div className="h02-gato-f"><Formula tex={`${nombre}'(${a}) = ${n(m)}`} /></div>
            <Velocimetro valor={m} min={it.velo[0]} max={it.velo[1]} unidad={it.uni} rotulo={`${nombre}′(${a})`} tamano={130} />
          </div>
        </div>
      )}
      {!listo && <h2 className="of-consigna">Escribe {nombre}′({v}).</h2>}
      <PreguntaFuncion key={it.id + "q"} g={it.g} mostrar={it.mostrar} tipicos={it.tipicos} retroBien={it.bien}
        variable={v} prefijo={`${nombre}′(${v}) =`} etiqueta={`La derivada ${nombre}′(${v})`} placeholder={v === "t" ? "10 − 2t" : "2x + 1"} teclas={teclas(v)} antes={conH}
        retroOtro="Esa no es. Mete todo (x + h) en la fórmula, resta, divide entre h."
        onResuelta={({ ok, respuesta }) => ronda.anotar(it.id, ok, respuesta)} onFallo={() => onFallo?.({ item: it.id })} />
      <BotonSeguir ronda={ronda} />
    </div>
  );
}

const CSS_H02 = `
.h02-f { font-size: 22px; }
.h02-libreta { display: grid; gap: 4px; padding: 10px 12px 12px; border-radius: 14px; color: #1c2a5c;
  background: repeating-linear-gradient(180deg, #FBF7EE 0 39px, #c9d6ee 39px 40px); box-shadow: 0 10px 22px rgba(0,0,0,.45); overflow-x: auto; }
.h02-rot { color: #565C66 !important; margin: 2px 0 0 !important; }
.h02-def { font-size: clamp(15px, 4.6vw, 18px); white-space: nowrap; padding: 4px 6px; border-radius: 8px; background: #fff3d0; box-shadow: inset 0 0 0 2px #e0b24a; text-align: center; }
.h02-paso { display: flex; align-items: center; gap: 8px; font-size: clamp(13.5px, 4.3vw, 17px); min-height: 40px; white-space: nowrap; }
.h02-num { flex: none; width: 22px; height: 22px; display: grid; place-items: center; border-radius: 50%; background: #1c2a5c; color: #FBF7EE; font: 700 12px/1 "Geist Mono", monospace; }
.h02-solo { margin: 4px 0 0; font: 600 15px/1.35 Geist, sans-serif; color: #565C66; }
.h02-gato { grid-template-columns: auto 1fr; }
.h02-gato-izq { display: grid; justify-items: center; gap: 2px; }
.h02-gato-f { font-size: 20px; color: #F4F5F7; }
`;
