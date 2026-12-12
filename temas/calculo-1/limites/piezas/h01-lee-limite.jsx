/*
 * c1-lim-h01 · LEE EL LÍMITE (Gen) — M1 límite (forma gráfica) y M2 límites laterales. Fácil, 10 FP.
 *
 * Ingenio: la pizarra de la campaña muestra la APROBACIÓN de la candidata día a día. Hay días
 * raros: uno sin encuesta (hueco), uno con un dato mal registrado (punto suelto) y el día del
 * escándalo (salto). El analista escribe a qué valor se acerca la aprobación, o toca «No existe».
 * Al acertar, el gato «se acerca» con números: un punto cian llega por la izquierda y uno rosa
 * (cuadrado, a guiones) por la derecha, cada uno con su guía hasta el eje; el nivel al que llegan
 * es el límite. En el salto los dos puntos se quedan en niveles distintos: por eso no existe.
 * Errores del plan: E-M1 lím = f(a) (l2: el 60 mal registrado); creer que falta el límite si
 * falta f(a) (l1); creer que existe con un solo lado (l5) o que es el promedio de los lados (l5).
 * Progresión: hueco → punto suelto → un lado → el otro lado → los dos (no existe).
 * Respaldo: práctica de recuperación con retro inmediata y específica; señalización (Mayer) con
 * dos formas y dos colores por lado; contraste de casos (Schwartz y Bransford, 1998).
 * Fidelidad (Stewart §2.2): «x cerca de a pero distinto de a»; los puntos nunca llegan a a.
 * Cifras distintas de las de M1 (f(2) = 5, va a 3) y M2 (58 y 44 en t = 4).
 */
import { useState } from "react";
import Formula from "../../../../src/mate/Formula.jsx";
import { BotonSeguir, CSS_DG, Gato, CSS_EA, CSS_EO, CSS_FL, CSS_LIM, CSS_OF, CSS_PR, Escena, Ilustrado, MAS, MENOS, NO, PAPEL, Pizarra, Portada, PreguntaLimite, Progreso, Teo, acercamiento, hueco, puntoLleno, useAcerca, useRonda, vL } from "./comun-hacer.jsx";

const curva1 = (t) => 30 + 6 * t - 0.5 * t * t;            // A(2) = 40, sin encuesta ese día
const curva2 = (t) => 50 - ((t - 4) ** 2) / 2;              // va a 48 en t = 6; registraron 60
const antes = (t) => 40 + 2.6 * t;                          // hasta el escándalo: va a 53 en t = 5
const despues = (t) => 41 - 0.9 * (t - 5);                  // desde el escándalo: 41 en t = 5
const salto = (t) => (t < 5 ? antes(t) : despues(t));

export const ITEMS = [
  { id: "l1", ilustrado: "celular", dato: "Día 2: la encuesta no salió. No hay dato ese día.", lim: "\\lim_{t \\to 2} A(t)",
    f: curva1, a: 2, lados: "ambos", pedida: 40, huecos: [[2, 40]], llenos: [],
    tipicos: [{ valor: NO, retro: "Que falte A(2) no importa: el límite mira cerca de 2, y ahí va a 40." }, { valor: 2, retro: "2 es el día (t). Te piden la aprobación: mira el eje vertical." }],
    bien: "Por los dos lados la aprobación se acerca a 40 %, aunque ese día no hubo dato." },
  { id: "l2", ilustrado: "termometro-pared", dato: "Día 6: alguien registró 60 %, pero la curva va a otro nivel.", lim: "\\lim_{t \\to 6} A(t)",
    f: curva2, a: 6, lados: "ambos", pedida: 48, huecos: [[6, 48]], llenos: [[6, 60, "A(6) = 60"]],
    tipicos: [{ valor: 60, retro: "60 es A(6), el dato registrado. El límite mira cerca de 6, no en 6." }, { valor: 6, retro: "6 es el día. Te piden a qué aprobación se acerca la curva." }, { valor: NO, retro: "Sí existe: por los dos lados la curva va al mismo nivel." }],
    bien: "El límite es 48 %, aunque A(6) = 60. El límite no mira el valor en 6." },
  { id: "l3", ilustrado: "megafono", dato: "Día 5, el escándalo: la aprobación cae de golpe. Primero, antes del escándalo.", lim: "\\lim_{t \\to 5^{-}} A(t)",
    f: salto, fi: antes, fd: despues, a: 5, lados: "izq", pedida: 53, huecos: [[5, 53]], llenos: [[5, 41]],
    tipicos: [{ valor: 41, retro: "41 es por la derecha, después del escándalo. 5⁻ es por la izquierda." }, { valor: NO, retro: "Por un solo lado sí existe: por la izquierda la curva llega a 53." }, { valor: 47, retro: "No se promedia: por la izquierda la curva va a un solo nivel." }],
    bien: "Por la izquierda (antes del escándalo) la aprobación se acerca a 53 %." },
  { id: "l4", ilustrado: "megafono", dato: "El mismo día 5. Ahora, después del escándalo.", lim: "\\lim_{t \\to 5^{+}} A(t)",
    f: salto, fi: antes, fd: despues, a: 5, lados: "der", pedida: 41, huecos: [[5, 53]], llenos: [[5, 41]],
    tipicos: [{ valor: 53, retro: "53 es por la izquierda. 5⁺ es por la derecha: después del escándalo." }, { valor: NO, retro: "Por un solo lado sí existe: por la derecha la curva llega a 41." }],
    bien: "Por la derecha la aprobación se acerca a 41 %, que además es A(5)." },
  { id: "l5", ilustrado: "pancarta", dato: "El informe pide el límite en el día 5, sin lado.", lim: "\\lim_{t \\to 5} A(t)",
    f: salto, fi: antes, fd: despues, a: 5, lados: "ambos", pedida: NO, huecos: [[5, 53]], llenos: [[5, 41]],
    tipicos: [{ valor: 53, retro: "Ese es solo el lado izquierdo. El límite pide que los dos lados coincidan." }, { valor: 41, retro: "Ese es solo el lado derecho (y A(5)). Los lados no coinciden." }, { valor: 47, retro: "El promedio de los lados no es un límite. Como no coinciden, no existe." }],
    bien: "53 por la izquierda y 41 por la derecha: no coinciden, el límite no existe." },
];

/* El gato se acerca con números: dos o tres x a cada lado (nunca x = a). */
function TablaGato({ it, fi, fd }) {
  const hs = [0.1, 0.01, 0.001];
  const f = (y) => vL(Math.round(y * 100) / 100);
  const col = (lado) => hs.map((h) => (lado === "i" ? [it.a - h, fi(it.a - h)] : [it.a + h, fd(it.a + h)]));
  const lados = it.lados === "ambos" ? ["i", "d"] : it.lados === "izq" ? ["i"] : ["d"];
  return (
    <div className="eo-gato of-cae" data-gato>
      <Gato tamano={66} animo="feliz" />
      <div style={{ minWidth: 0 }}>
        <p className="of-rotulo" style={{ marginBottom: 4 }}>El gato se acerca a t = {it.a} con números</p>
        {lados.map((l) => (
          <p key={l} className="of-texto" style={{ fontSize: 14.5, margin: "2px 0", color: l === "i" ? "#4FC9E0" : "#F592CF" }}>
            {l === "i" ? "● izq.: " : "■ der.: "}{col(l).map(([x, y]) => `A(${vL(x, 3)}) ≈ ${f(y)}`).join(" · ")}
          </p>
        ))}
      </div>
    </div>
  );
}

export default function H01LeeLimite({ pieza, terminar, onFallo }) {
  const id = pieza?.id ?? "c1-lim-h01-lee-limite";
  const [empezado, setEmpezado] = useState(false);
  const ronda = useRonda(ITEMS.length, terminar);
  const it = ITEMS[ronda.paso];
  const listo = ronda.resuelto;
  const p = useAcerca(listo);
  const css = CSS_OF + CSS_EA + CSS_PR + CSS_DG + CSS_FL + CSS_EO + CSS_LIM;

  if (!empezado) {
    return (
      <Portada id={id} css={css} onEmpezar={() => setEmpezado(true)}
        escena={<Escena izq={{ id: "termometro-pared", alto: 100 }} mascota={<Teo tamano={165} style={{ flex: "none", margin: "0 -4px" }} />} der={{ id: "megafono", alto: 80 }} alto={216} />}
        papel={PAPEL}
        contexto="Semana del escándalo: la campaña mira la aprobación de la candidata día a día. Algunos días la encuesta falló. Cifras de ejemplo."
        reto="Lee a qué valor se acerca la aprobación." />
    );
  }

  const fi = it.fi ?? it.f; const fd = it.fd ?? it.f;
  const curvas = it.fi
    ? [{ f: it.fi, color: "s", ancho: 3.5, desde: 0, hasta: 4.999 }, { f: it.fd, color: "s", ancho: 3.5, desde: 5, hasta: 9 }]
    : [{ f: it.f, color: "s", ancho: 3.5, desde: 0, hasta: 9 }];
  const nivel = listo && typeof it.pedida === "number";
  return (
    <div className="of" data-pieza={id}>
      <style>{css}</style>
      <Progreso total={ITEMS.length} resultados={ronda.resultados} />
      <div className="eo-dato of-cae" key={it.id}>
        <Ilustrado id={it.ilustrado} alto={56} style={{ flex: "none" }} />
        <div style={{ minWidth: 0 }}>
          <p className="of-rotulo">Lectura {ronda.paso + 1} de {ITEMS.length}</p>
          <p className="eo-frase">{it.dato}</p>
        </div>
      </div>
      <Pizarra x={[0, 9]} y={[20, 70]} marcas={1} marcasY={10} alto={250} margenIzq={30} rotuloX="t (días)" rotuloY="A (%)"
        titulo={`Aprobación A(t) en porcentaje, día t. ${listo ? it.bien : ""}`}
        curvas={curvas}
        rectas={nivel ? [{ m: 0, b: it.pedida, color: "k", guion: true, ancho: 2 }] : []}
        hijos={(ej) => (
          <>
            {it.huecos.map(([x, y]) => hueco(ej, x, y))}
            {it.llenos.map(([x, y, et]) => puntoLleno(ej, x, y, et ? "#F2C14E" : "var(--t-cuad)", et, 10, -8))}
            {listo && acercamiento(ej, { a: it.a, fi, fd, p, desde: 2, lados: it.lados, x0: 0 })}
          </>
        )} />
      <p className="lm-ley" aria-hidden="true">
        <span><i />por la izquierda</span><span><i data-forma="cuadro" />por la derecha</span><span><i data-forma="hueco" />sin ese valor</span>
        {nivel && <span><i data-forma="nivel" />límite: {vL(it.pedida)}</span>}
      </p>
      {listo && <TablaGato it={it} fi={fi} fd={fd} />}
      <div className="lm-expr"><Formula tex={`${it.lim} = \\;?`} /><small>A en %, t en días</small></div>
      {!listo && <h2 className="of-consigna">¿A qué valor se acerca? Escríbelo o toca «No existe».</h2>}
      <PreguntaLimite key={it.id + "q"} pedida={it.pedida} tol={0.6} mostrar={vL(it.pedida)} tipicos={it.tipicos} retroBien={it.bien}
        botones={[NO, MAS, MENOS]} prefijo="L =" etiqueta="El límite, en porcentaje"
        retroOtro="Ese no es. Sigue la curva hacia el día pedido y mira el eje vertical."
        onResuelta={({ ok, respuesta }) => ronda.anotar(it.id, ok, respuesta)} onFallo={() => onFallo?.({ item: it.id })} />
      <BotonSeguir ronda={ronda} />
    </div>
  );
}
