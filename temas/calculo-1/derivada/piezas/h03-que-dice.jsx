/*
 * c1-der-h03 · ¿QUÉ DICE B′? (Gen) — V4 la derivada como razón de cambio instantánea. Medio, 25 FP.
 * La ÚNICA pieza A-B-C-D del tema (1 de 5), con componente animado; va al caso del día y a la sala.
 *
 * Ingenio: al informe de la campaña llegan datos sueltos como «B′(3) = 4». El analista elige la
 * frase que lo traduce. Al elegir la buena, la pizarra muestra la curva con la REGLA del gato
 * (tangente rosa) en ese mes y el VELOCÍMETRO gira hasta el número, con «sube / baja / quieta»:
 * B′ es lo que marca la aguja, no la altura de la curva. La altura B(t) se rotula aparte, para
 * que se vea que son dos números distintos.
 * Errores del plan: E-V1 leer f′(a) como f(a) (en cada ítem); cambio total de un tramo en vez de
 * razón en un instante (q1, q3, q4: este último con la tasa promedio, que da otro número);
 * cruzar los números (q1, q4); el signo (q2); B′ = 0 como «no hay dato» (q3). Las cuatro opciones
 * tienen la misma forma y largo parecido (preguntas claras: nada delata la correcta).
 * Progresión: sube → baja (signo) → cero (cima) → otra función con otras unidades.
 * Respaldo: práctica de recuperación con retro por opción; contraste de casos (Schwartz y
 * Bransford, 1998); doble codificación número + aguja (Mayer).
 * Fidelidad (Stewart §2.7): f′(a) es la razón de cambio instantánea de y respecto a x en x = a,
 * en unidades de y por unidad de x. Cifras distintas de las de V4 (A′(10) = 3,5).
 */
import { useState } from "react";
import Formula from "../../../../src/mate/Formula.jsx";
import { B, BotonSeguir, CSS_DER, CSS_DG, CSS_EA, CSS_EO, CSS_FL, CSS_OF, CSS_PR, Elige, Escena, Gato, Ilustrado, PAPEL, Pizarra, Portada, Progreso, Teo, Velocimetro, barajar, n, tangenteSeg, useRonda } from "./comun-hacer.jsx";

const C = (x) => 2 * x * x - 3 * x + 5;

export const ITEMS = [
  { id: "q1", ilustrado: "portapapeles", dato: "B(t): aprobación en %, t en meses. El informe dice:", tex: "B'(3) = 4",
    f: B, a: 3, m: 4, plano: { x: [0, 9], y: [20, 60], marcas: 1, marcasY: 10 }, rotX: "t (meses)", rotY: "B (%)", alto: "B(3) = 51 %", uni: "puntos por mes",
    opciones: {
      ok: ["En el mes 3, la aprobación sube a 4 puntos por mes.", "Eso: 4 es lo que marca el velocímetro en el mes 3."],
      valor: ["En el mes 3, la aprobación es del 4 %.", "Esa sería B(3), y es 51 %. B′ dice qué tan rápido cambia."],
      total: ["Del mes 0 al mes 3, la aprobación subió 4 puntos.", "Eso es un cambio en un tramo. B′(3) es en el mes 3."],
      cruce: ["En el mes 4, la aprobación es del 3 %.", "Se cruzaron los números: 3 es el mes y 4, la razón."],
    } },
  { id: "q2", ilustrado: "megafono", dato: "La misma encuesta, más adelante. El informe dice:", tex: "B'(7) = -4",
    f: B, a: 7, m: -4, plano: { x: [0, 9], y: [20, 60], marcas: 1, marcasY: 10 }, rotX: "t (meses)", rotY: "B (%)", alto: "B(7) = 51 %", uni: "puntos por mes",
    opciones: {
      ok: ["En el mes 7, la aprobación baja a 4 puntos por mes.", "Eso: el signo menos dice que baja, 4 puntos por mes."],
      valor: ["En el mes 7, la aprobación es del −4 %.", "Una aprobación no es negativa. −4 es la razón: baja."],
      signo: ["En el mes 7, la aprobación sube a 4 puntos por mes.", "El signo menos dice que baja, no que sube."],
      total: ["Del mes 7 al mes 11, la aprobación bajó 4 puntos.", "B′(7) es en el mes 7, no en un tramo de meses."],
    } },
  { id: "q3", ilustrado: "pancarta", dato: "Teo marca el mes 5 en el informe:", tex: "B'(5) = 0",
    f: B, a: 5, m: 0, plano: { x: [0, 9], y: [20, 60], marcas: 1, marcasY: 10 }, rotX: "t (meses)", rotY: "B (%)", alto: "B(5) = 55 %", uni: "puntos por mes",
    opciones: {
      ok: ["En el mes 5, la aprobación ni sube ni baja.", "Eso: la tangente queda plana; la aguja, en 0."],
      valor: ["En el mes 5, la aprobación es del 0 %.", "B(5) es 55 %. El 0 es la razón de cambio."],
      total: ["Del mes 0 al mes 5, la aprobación no cambió.", "Sí cambió: de 30 a 55. El 0 es solo en el mes 5."],
      dato: ["En el mes 5, la encuesta no tiene ningún dato.", "Sí hay dato: B(5) = 55. B′(5) = 0 dice que está quieta."],
    } },
  { id: "q4", ilustrado: "cartel-obra", dato: "Otra cuenta: C(x), costo en millones con x vallas. El informe dice:", tex: "C'(2) = 5",
    f: C, a: 2, m: 5, plano: { x: [0, 4], y: [0, 30], marcas: 1, marcasY: 5 }, rotX: "x (vallas)", rotY: "C", alto: "C(2) = 7 millones", uni: "millones por valla",
    opciones: {
      ok: ["Con 2 vallas, el costo crece a 5 millones por valla.", "Eso: millones (arriba) por valla (abajo), justo en 2 vallas."],
      valor: ["Con 2 vallas, el costo total es de 5 millones.", "Ese sería C(2), y es 7. C′(2) es millones por valla."],
      cruce: ["Con 5 vallas, el costo crece a 2 millones por valla.", "Se cruzaron: 2 son las vallas y 5, millones por valla."],
      total: ["La segunda valla cuesta 5 millones más que la primera.", "Esa es la tasa de cambio promedio de 1 a 2: da 3. C′(2) es en 2."],
    } },
];

export default function H03QueDice({ pieza, terminar, onFallo }) {
  const id = pieza?.id ?? "c1-der-h03-que-dice";
  const [empezado, setEmpezado] = useState(false);
  const ronda = useRonda(ITEMS.length, terminar);
  const it = ITEMS[ronda.paso];
  const [orden, setOrden] = useState(() => barajar(Object.keys(ITEMS[0].opciones)));
  const listo = ronda.resuelto;
  const css = CSS_OF + CSS_EA + CSS_PR + CSS_DG + CSS_FL + CSS_EO + CSS_DER + CSS_H03;

  if (!empezado) {
    return (
      <Portada id={id} css={css} onEmpezar={() => setEmpezado(true)}
        escena={<Escena izq={{ id: "portapapeles", alto: 92 }} mascota={<Teo tamano={165} style={{ flex: "none", margin: "0 -4px" }} />} der={{ id: "pliego-acta", alto: 84 }} alto={216} />}
        papel={PAPEL}
        contexto="Al informe de la campaña llegan derivadas sueltas, como «B′(3) = 4». La candidata no sabe leerlas: necesita frases claras. Cifras de ejemplo."
        reto="Elige la frase que dice lo mismo que el dato." />
    );
  }

  const opciones = orden.filter((k) => it.opciones[k]).map((k) => ({ id: k, texto: it.opciones[k][0], retro: it.opciones[k][1] }));
  function seguir() { const sig = ITEMS[ronda.paso + 1]; if (sig) setOrden(barajar(Object.keys(sig.opciones))); ronda.seguir(); }
  const nombre = it.tex[0];
  return (
    <div className="of" data-pieza={id}>
      <style>{css}</style>
      <Progreso total={ITEMS.length} resultados={ronda.resultados} />
      <div className="h03-informe of-cae" key={it.id}>
        <Ilustrado id={it.ilustrado} alto={52} style={{ flex: "none" }} />
        <div style={{ minWidth: 0 }}>
          <p className="of-rotulo">Dato {ronda.paso + 1} de {ITEMS.length}</p>
          <p className="eo-frase">{it.dato}</p>
          <div className="h03-dato"><Formula tex={it.tex} /></div>
        </div>
      </div>
      <Pizarra {...it.plano} alto={200} rotuloX={it.rotX} rotuloY={it.rotY}
            titulo={`Curva de ${nombre}. En ${it.a}: ${it.alto}.${listo ? ` Tangente de pendiente ${n(it.m)}.` : ""}`}
            curvas={[{ f: it.f, color: "s", ancho: 3.5 }]}
            segmentos={listo ? [tangenteSeg(it.f, it.m, it.a, { medio: (it.plano.x[1] - it.plano.x[0]) / 4.5 })] : []}
            puntos={[{ id: "a", x: it.a, y: it.f(it.a), color: "k", etiqueta: it.alto, dx: it.a > it.plano.x[1] * 0.6 ? -120 : 10, dy: 22 }]}
            leyenda={[{ texto: `altura: ${it.alto}`, color: "#F2C14E" }, ...(listo ? [{ texto: `tangente: ${nombre}′ = ${n(it.m)}`, color: "#F592CF" }] : [])]} />
      {listo && (
          <div className="eo-gato h03-gato of-cae" data-gato>
            <Gato tamano={64} animo="feliz" />
            <Velocimetro valor={it.m} min={-10} max={10} unidad={it.uni} rotulo={it.tex} tamano={128} />
          </div>
      )}
      {!listo && <h2 className="of-consigna">¿Qué frase dice lo mismo que el dato?</h2>}
      <Elige key={it.id + "e"} opciones={opciones} correcta="ok" etiqueta="Frases"
        onResuelta={({ ok, eleccion }) => ronda.anotar(it.id, ok, eleccion)} onFallo={(o) => onFallo?.({ item: it.id, eleccion: o })} />
      <BotonSeguir ronda={{ ...ronda, seguir }} />
    </div>
  );
}

const CSS_H03 = `
.h03-informe { display: grid; grid-template-columns: auto 1fr; gap: 10px; align-items: center; padding: 10px 12px; border-radius: 14px;
  background: linear-gradient(180deg, #1c2333, #161b27); border: 1.5px solid #34507a; }
.h03-informe p { margin: 0; }
.h03-dato { margin-top: 6px; display: inline-block; padding: 4px 14px; border-radius: 10px; background: #F6F1E7; color: #1c2a5c; font-size: 24px; box-shadow: 0 6px 14px rgba(0,0,0,.35); }
.h03-gato { grid-template-columns: auto 1fr; justify-items: center; }
`;
