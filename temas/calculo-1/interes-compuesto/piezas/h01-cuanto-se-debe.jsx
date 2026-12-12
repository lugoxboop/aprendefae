/*
 * c1-int-h01 · ¿CUÁNTO SE DEBE EN 10 AÑOS? (Gen) — I2 la fórmula A = P(1 + r/n)ⁿᵗ. Medio, 25 FP. (M1)
 *
 * Ingenio: Teo, el tesorero, trae la ficha de una deuda del país (P, r, n, t, cada dato con su
 * letra y su color). El analista escribe el monto a 10 años. La pizarra muestra la ESCALERA DE
 * CAPITALIZACIONES: cada escalón es una capitalización (n·t escalones) y en cada uno la deuda se
 * multiplica por (1 + r/n). Al acertar, el fajo de billetes sube por la escalera hasta A y se
 * planta en la meta; si se equivoca, su monto queda marcado con un rombo coral en el eje, lejos
 * o cerca del final real. Con más capitalizaciones por año, la escalera se ve cada vez más lisa
 * (puente visual a la capitalización continua de I3).
 * Errores del plan: E-I1 r = 8 en vez de 0,08 (c1), E-I2 (1 + r)/n (c2); además n·t mal (c2,
 * c3) y el interés simple (c1, c3), los de la fila I1 del plan.
 * Ejemplo que se retira (M4): c1 trae la fórmula con los números puestos, c2 solo con letras,
 * c3 y c4 solo la ficha.
 * Progresión: anual → semestral → mensual → trimestral con capital no redondo.
 * Hilo: la deuda pública (plan §1), cifras inventadas; el analista siempre es el mismo.
 * Respaldo: práctica de recuperación con respuesta abierta (Karpicke y Roediger, 2008);
 * desvanecimiento de ejemplos resueltos (Renkl y Atkinson, 2003); principio de señalización de
 * Mayer (el color y la letra de cada dato son los mismos del Aprender I2).
 */
import { useEffect, useRef, useState } from "react";
import Formula from "../../../../src/mate/Formula.jsx";
import { BotonSeguir, CSS_DG, CSS_EA, CSS_EO, CSS_FL, CSS_IC, CSS_OF, CSS_PR, EscenaM, FichaPrestamo, PAPEL, Pizarra, Portada, PreguntaAprox, Progreso, Teo, d, leerDecimal, monto, OTRO, rutaIlustradoM, texMonto, useRonda } from "./comun-hacer.jsx";

const ENORME = { valor: 1e15, tol: 1e15 - 2e4 }; // montos disparatados, de 20 mil a 2·10¹⁵ (r sin pasar a decimal)

export const CASOS = [
  { id: "c1", P: 100, tasa: 8, n: 1, t: 10, y: [0, 260], marcasY: 50,
    guia: texMonto({ P: 100, r: 0.08, n: 1, t: 10 }),
    tipicos: [{ ...ENORME, retro: "Usaste r = 8. El 8 % es 0,08: 1 + 0,08 = 1,08." }, { valor: 180, retro: "Eso es interés simple (8 cada año). Aquí el 8 % es sobre lo que ya se debe." }, { valor: 100 * Math.exp(0.8), retro: "Eso es capitalización continua. Aquí es anual: (1,08)¹⁰." }],
    bien: "A = 100 · 1,08¹⁰ ≈ 215,9: más del doble en 10 años." },
  { id: "c2", P: 100, tasa: 6, n: 2, t: 10, y: [0, 220], marcasY: 50,
    guia: texMonto({}),
    tipicos: [{ valor: 100 * (1.06 / 2) ** 20, tol: 1, retro: "Dividiste (1 + r) entre n. Es 1 + r/n = 1 + 0,03." }, { valor: 100 * 1.03 ** 10, retro: "El exponente es n·t = 2 · 10 = 20 semestres, no 10." }, { valor: 100 * 1.06 ** 10, retro: "Eso es anual. Semestral: 0,06/2 = 0,03, veinte veces." }, { ...ENORME, retro: "Usaste r = 6. El 6 % es 0,06." }],
    bien: "A = 100 · 1,03²⁰ ≈ 180,6 miles de millones." },
  { id: "c3", P: 250, tasa: 9, n: 12, t: 10, y: [0, 700], marcasY: 100,
    guia: null,
    tipicos: [{ valor: 250 * 1.09 ** 10, retro: "Eso es anual. Mensual: 0,09/12 = 0,0075, 120 veces." }, { valor: 250 * 1.0075 ** 10, retro: "El exponente es n·t = 12 · 10 = 120 meses." }, { valor: 250 * 1.0075 ** 12, retro: "Eso es un solo año. Son 10: exponente 120." }, { valor: 475, retro: "Eso es interés simple. Compuesto: (1,0075)¹²⁰." }],
    bien: "A = 250 · 1,0075¹²⁰ ≈ 612,8 miles de millones." },
  { id: "c4", P: 80, tasa: 5, n: 4, t: 10, y: [0, 160], marcasY: 40,
    guia: null,
    tipicos: [{ valor: 80 * 1.0125 ** 10, retro: "El exponente es n·t = 4 · 10 = 40 trimestres." }, { valor: 80 * (1.05 / 4) ** 40, tol: 1, retro: "Dividiste (1 + r) entre n. Es 1 + 0,05/4 = 1,0125." }, { valor: 80 * 1.05 ** 10, retro: "Eso es anual. Trimestral: 0,05/4, cuarenta veces." }, { ...ENORME, retro: "Usaste r = 5. El 5 % es 0,05." }],
    bien: "A = 80 · 1,0125⁴⁰ ≈ 131,5 miles de millones." },
];

/* El fajo sube por la escalera (sin animación si se pide menos movimiento). */
function useSube(activo, hasta) {
  const [x, setX] = useState(0);
  const raf = useRef(0);
  useEffect(() => {
    if (!activo) { setX(0); return undefined; }
    if (window.matchMedia?.("(prefers-reduced-motion: reduce)").matches) { setX(hasta); return undefined; }
    const ini = performance.now();
    const paso = (ahora) => { const p = Math.min(1, (ahora - ini) / 1400); setX(hasta * (1 - (1 - p) ** 2)); if (p < 1) raf.current = requestAnimationFrame(paso); };
    raf.current = requestAnimationFrame(paso);
    return () => cancelAnimationFrame(raf.current);
  }, [activo, hasta]);
  return x;
}

export default function H01CuantoSeDebe({ pieza, terminar, onFallo }) {
  const id = pieza?.id ?? "c1-int-h01-cuanto-se-debe";
  const [empezado, setEmpezado] = useState(false);
  const ronda = useRonda(CASOS.length, terminar);
  const c = CASOS[ronda.paso];
  const [intento, setIntento] = useState(null);
  const listo = ronda.resuelto;
  const xs = useSube(listo, c.t);
  const css = CSS_OF + CSS_EA + CSS_PR + CSS_DG + CSS_FL + CSS_EO + CSS_IC;

  if (!empezado) {
    return (
      <Portada id={id} css={css} onEmpezar={() => setEmpezado(true)}
        escena={<EscenaM izq={{ id: "edificio-gobierno", alto: 96 }} mascota={<Teo tamano={160} style={{ flex: "none", margin: "0 -4px" }} />} der={{ id: "fajo-pesos", alto: 66 }} alto={214} />}
        papel={PAPEL}
        contexto="El país tiene varias deudas con interés compuesto. Teo, el tesorero, trae la ficha de cada una. Cifras de ejemplo."
        reto="Calcula cuánto se deberá en 10 años." />
    );
  }

  const r = c.tasa / 100;
  const A = monto(c.P, r, c.n, c.t);
  const escalera = (x) => c.P * (1 + r / c.n) ** Math.floor(c.n * x + 1e-9);
  const marca = intento != null && Number.isFinite(intento) && intento > 0 && intento <= c.y[1] && !listo
    ? [{ id: "i", x: c.t, y: intento, color: "e", etiqueta: `tu A = ${d(intento, 1)}`, dx: -96, dy: 4 }] : [];
  function resuelta({ ok, respuesta }) { ronda.anotar(c.id, ok, respuesta); }
  function seguir() { setIntento(null); ronda.seguir(); }

  return (
    <div className="of" data-pieza={id}>
      <style>{css}</style>
      <Progreso total={CASOS.length} resultados={ronda.resultados} />
      <div className="of-cae" key={c.id}>
        <FichaPrestamo P={c.P} tasa={c.tasa} n={c.n} t={c.t} titulo={`Deuda ${ronda.paso + 1} de ${CASOS.length} · en miles de millones`}
          mascota={<Teo tamano={78} animo={listo ? "feliz" : "tranquila"} style={{ flex: "none", marginTop: -30 }} />} />
      </div>
      <Pizarra x={[0, c.t]} y={c.y} marcas={2} marcasY={c.marcasY} alto={220} margenIzq={38} rotuloX="años" rotuloY=""
        titulo={`Escalera de capitalizaciones: ${c.n * c.t} escalones, de ${c.P} hasta ${listo ? d(A, 1) : "?"}`}
        curvas={[{ f: escalera, color: "s", ancho: 3, desde: 0, hasta: c.t }]}
        rectas={listo && xs >= c.t * 0.999 ? [{ m: 0, b: A, color: "s", guion: true, ancho: 2 }] : []}
        puntos={[{ id: "p", x: 0, y: c.P, color: "k", etiqueta: `P = ${c.P}`, dx: 8, dy: -10 }, ...(listo ? [{ id: "a", x: xs, y: escalera(xs), color: "s", etiqueta: xs >= c.t * 0.999 ? `A ≈ ${d(A, 1)}` : null, dx: -150, dy: -14 }] : []), ...marca]}
        hijos={listo ? ({ X, Y }) => <image href={rutaIlustradoM("fajo-pesos")} x={X(xs) - 46} y={Y(escalera(xs)) - 38} width="40" height="29" aria-hidden="true" /> : undefined}
        leyenda={[{ texto: `${c.n * c.t} capitalizaciones`, color: "#B9A4FF" }, { texto: "capital inicial P", color: "#F2C14E" }]} />
      {c.guia && !listo && <div className="eo-formula"><Formula tex={c.guia} /><small>{ronda.paso === 0 ? "ya con los números puestos" : "pon cada dato en su letra"}</small></div>}
      {!listo && <h2 className="of-consigna">¿Cuánto se deberá? Una cifra decimal.</h2>}
      <div onChange={(e) => { const v = leerDecimal(e.target.value); setIntento(Number.isFinite(v) ? v : null); }}>
        <PreguntaAprox key={c.id + "q"} pedida={A} tol={0.06} mostrar={d(A, 1)} tipicos={[...c.tipicos, OTRO("Revisa: r en decimal, 1 + r/n adentro y exponente n·t.")]} retroBien={c.bien} onResuelta={resuelta} onFallo={() => onFallo?.({ item: c.id })}
          prefijo="A =" sufijo="mil mill." etiqueta="Monto A, en miles de millones" />
      </div>
      <BotonSeguir ronda={{ ...ronda, seguir }} />
    </div>
  );
}
