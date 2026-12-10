import { useEffect, useRef, useState } from "react";
import Aprender from "../comun/Aprender.jsx";
import PasoAPaso from "../comun/PasoAPaso.jsx";
import { e } from "../comun/Expresion.jsx";
import Mascota from "../../components/Mascota.jsx";
import { Enunciado, Ficha, M, Q, Stepper } from "../comun/piezas.jsx";
import { Banda, Recta, millones, rol, tex } from "./N1Enteros.jsx";
import "./numeros-reales.css";

/*
 * N2 · Operaciones con signos     concepto: precalculo/operaciones-con-signos   id: pc-nre-a02-signos
 * Plan: temas/precalculo/numeros-reales/plan.md (N2). Subtema: enteros-y-jerarquia.
 * Lo que confunde: 5 − (−3) = 2 (E-N2) y −3 · −2 = −6; «menos por menos es más»
 * como regla sin porqué.
 * Formato: predice y revela → simulador de movimientos en la recta (sumar es
 * moverse) → restar es sumar el opuesto, con el signo que se mueve (regla 7) →
 * el producto por el patrón de la tabla (predice y revela). Cada regla con su porqué.
 * Concreto (el saldo de la oficina) → dibujo (recta, flecha, tabla) → símbolos,
 * con el mismo color: a favor cian (.t-lin), en contra violeta (.t-cuad); el
 * salto del patrón en ámbar (.t-cte). Coral solo para error.
 * Respaldo: la recta como modelo de la suma de enteros (Vig, Murray y Star, 2014);
 * problema antes de la explicación (Kapur, 2014); explicar la regla de signos con
 * patrones y no como dogma (NCTM; Bofferding, 2014, sobre los errores con el signo menos).
 * Fidelidad: el saldo y la recta son fieles para sumar y restar. Para el producto
 * NO se usa «el enemigo de mi enemigo»: solo el patrón, que es exacto (la
 * distributiva lo obliga; B5 lo muestra con álgebra).
 */

/* El cierre de una pantalla (banda + ficha) se trae entero a la vista: la barra de botones es fija abajo. */
function AlaVista({ children, clase = "nr-banda nr-cierre" }) {
  const ref = useRef(null);
  useEffect(() => {
    const suave = window.matchMedia?.("(prefers-reduced-motion: no-preference)").matches;
    const t = setTimeout(() => ref.current?.scrollIntoView({ block: "start", behavior: suave ? "smooth" : "auto" }), 60);
    return () => clearTimeout(t);
  }, []);
  return <div ref={ref} className={clase}>{children}</div>;
}
function Cierre({ children }) {
  const ref = useRef(null);
  useEffect(() => {
    const suave = window.matchMedia?.("(prefers-reduced-motion: no-preference)").matches;
    const t = setTimeout(() => ref.current?.scrollIntoView({ block: "nearest", behavior: suave ? "smooth" : "auto" }), 60);
    return () => clearTimeout(t);
  }, []);
  return <div ref={ref} className="nr-banda nr-cierre">{children}</div>;
}

/* ── P1 · Predice (problema antes de la explicación) ─────────────── */
function P1Predice({ listo }) {
  const q = Q("n2-q1");
  const [elegida, setElegida] = useState(null);
  const op = elegida != null ? q.opciones[elegida] : null;
  return (
    <>
      <div className="pc-fila-mascota">
        <Mascota especie="zorro" puestos={["gorra"]} tamano={104} animo={op?.bien ? "celebra" : "tranquila"} titulo="El zorro, que lleva las cuentas de la oficina" />
        <div className="pc-globo"><Enunciado q={q} datos={false} /></div>
      </div>
      <div className="pc-opciones" role="group" aria-label={q.pregunta}>
        {q.opciones.map((o, i) => (
          <button key={i} type="button" className="pc-opcion" aria-pressed={elegida === i} data-bien={o.bien ? "1" : "0"}
            onClick={() => { setElegida(i); listo(); }}>{o.texto}</button>
        ))}
      </div>
      {op && <Banda tipo={op.bien ? "bien" : "casi"}>{op.devolucion}</Banda>}
    </>
  );
}

/* ── P2 · Sumar es moverse (simulador) ───────────────────────────── */
const INICIO = 3;
function P2Sumar({ listo }) {
  const [b, setB] = useState(0);
  const [visto, setVisto] = useState(false);
  const r = INICIO + b;
  const cambiar = (n) => { setB(n); if (n === -5) { setVisto(true); listo(); } };
  const signoB = b < 0 ? `(${tex(b)})` : tex(b);
  return (
    <>
      <Enunciado q={Q("n2-q2")} datos={false} />
      <div className="pc-pizarra nr-escena">
        <Recta puntos={[{ id: "ini", v: INICIO, rotulo: b === 0 ? null : "3" }, { id: "s", v: r, rotulo: millones(r) }].filter((p, i) => i === 1 || b !== 0)}
          flecha={{ desde: INICIO, hasta: r, rotulo: b > 0 ? `+${b}` : b < 0 ? `+(${millones(b)})` : null }}
          titulo={`Recta: el saldo parte de 3, se le suma ${millones(b)} y queda en ${millones(r)}`} />
        <div className="pc-expr"><M t={`${tex(INICIO)} + ${signoB} = ${tex(r)}`} /></div>
      </div>
      <Stepper nombre="lo que se suma" etiqueta="Se suma (millones)" valor={b} min={-8} max={6} onCambio={cambiar} formato={millones} />
      {!visto && <p className="pc-texto-2 nr-pista">Baja lo que se suma hasta −5.</p>}
      {visto && (
        <Banda tipo="bien">
          Sumar un positivo mueve el saldo a la derecha; sumar un <strong>negativo</strong> lo mueve a la izquierda. Por eso <span className="nr-nowrap"><M t={`3 + (${tex(-5)}) = ${tex(-2)}`} /></span>.
        </Banda>
      )}
    </>
  );
}

/* ── P3 · Restar es sumar el opuesto (el signo se mueve, regla 7) ── */
const PASOS_RESTA = [
  { partes: e("5:lin#a|−#r|(#p1|-3:cuad#b|)#p2"), lectura: "cinco menos, menos tres",
    porque: "Al saldo de 5 se le quita una deuda de 3 millones." },
  { partes: e("5:lin#a|+#r|3:lin#b"), lectura: "cinco más tres",
    porque: "Quitar una deuda deja a la oficina igual que si recibiera esa plata: restar −3 es sumar 3, el opuesto." },
  { partes: e("8:lin#c"), lectura: "ocho",
    porque: "En la recta: desde 5, tres pasos a la derecha. El saldo queda en 8 millones." },
];

function P3Restar({ listo }) {
  const [caso, setCaso] = useState(null); /* "3" | "-3" */
  const [vistos, setVistos] = useState(() => new Set());
  const [fin, setFin] = useState(false);
  const elegir = (c) => {
    setCaso(c);
    const s = new Set(vistos); s.add(c); setVistos(s);
    if (c === "3" && s.has("-3") && fin) listo();
  };
  const terminarResta = () => { setFin(true); if (vistos.has("3")) listo(); };
  const hecho = vistos.has("3") && fin;
  return (
    <>
      <Enunciado q={Q("n2-q3")} datos={false} />
      <div className="nr-fichas" role="group" aria-label="Elige qué restar">
        <button type="button" className="pc-opcion nr-ficha" aria-pressed={caso === "3"} onClick={() => elegir("3")}>Restar 3</button>
        <button type="button" className="pc-opcion nr-ficha" aria-pressed={caso === "-3"} onClick={() => elegir("-3")}>Restar −3</button>
      </div>
      {caso === "3" && (
        <div className="pc-pizarra nr-escena">
          <Recta puntos={[{ id: "ini", v: 5, rotulo: "5" }, { id: "s", v: 2, rotulo: "2" }]} flecha={{ desde: 5, hasta: 2, rotulo: "−3" }}
            titulo="Recta: desde 5, restar 3 lleva el saldo a 2" />
          <div className="pc-expr"><M t={`${tex(5)} - ${tex(3)} = ${tex(2)}`} /></div>
          <p className="pc-porque">Restar 3: tres pasos a la izquierda.{vistos.has("-3") ? "" : " Ahora prueba restar −3."}</p>
        </div>
      )}
      {caso === "-3" && (
        <>
          {fin && (
            <AlaVista>
              <div className="pc-pizarra nr-escena">
                <Recta puntos={[{ id: "ini", v: 5, rotulo: "5" }, { id: "s", v: 8, rotulo: "8" }]} flecha={{ desde: 5, hasta: 8, rotulo: "+3" }}
                  titulo="Recta: desde 5, restar −3 lleva el saldo a 8" />
                <div className="pc-expr"><M t={`${tex(5)} - (${tex(-3)}) = ${tex(8)}`} /></div>
              </div>
              {!vistos.has("3") && <p className="pc-texto-2 nr-pista">Ahora prueba restar 3 y compara.</p>}
            </AlaVista>
          )}
          <PasoAPaso key="resta" pasos={PASOS_RESTA} onPaso={(k) => { if (k === PASOS_RESTA.length - 1) terminarResta(); }} />
        </>
      )}
      {hecho && (
        <Cierre>
          <Banda tipo="bien">Restar es sumar el opuesto: <span className="nr-nowrap"><M t="a - b = a + (-b)" /></span>. Restar 3 va a la izquierda; restar −3 va a la derecha.</Banda>
          <Ficha titulo="Suma y resta de enteros"
            definicion={<>Sumar <M t="b" /> es moverse <M t="\lvert b \rvert" /> pasos: a la derecha si <M t="b > 0" />, a la izquierda si <M t="b < 0" />. Restar es sumar el opuesto: <span className="nr-nowrap"><M t="a - b = a + (-b)" /></span>.</>}
            ejemplos={[
              { tex: `${tex(3)} + (${tex(-5)}) = ${tex(-2)}`, nota: "Desde 3, cinco pasos a la izquierda." },
              { tex: `${tex(5)} - (${tex(-3)}) = 5 + 3 = ${tex(8)}`, nota: "Restar −3 es sumar 3." },
              { tex: `${tex(-4)} - ${tex(2)} = ${tex(-4)} + (${tex(-2)}) = ${tex(-6)}`, nota: "Restar 2 es sumar −2." },
            ]}
            contraejemplos={[{ tex: `${tex(5)} - (${tex(-3)}) = ${tex(2)}`, nota: "Falso: eso sería restar 3. Quitar una deuda sube el saldo." }]} />
        </Cierre>
      )}
    </>
  );
}

/* Predicción con su devolución traída a la vista (la barra de botones es fija abajo). */
function Prediccion({ opciones, onBien }) {
  const [elegida, setElegida] = useState(null);
  const op = elegida != null ? opciones[elegida] : null;
  return (
    <div className="pc-opciones" role="group" aria-label="Predice antes de bajar la fila">
      <p className="pc-pregunta">Predice antes de bajar la fila:</p>
      {opciones.map((o, i) => (
        <button key={i} type="button" className="pc-opcion" aria-pressed={elegida === i} data-bien={o.bien ? "1" : "0"}
          onClick={() => { setElegida(i); if (o.bien) setTimeout(onBien, 900); }}>{o.texto}</button>
      ))}
      {op && <Banda tipo={op.bien ? "bien" : "error"}>{op.devolucion}</Banda>}
    </div>
  );
}

/* ── P4 · El signo del producto sale del patrón (predice y revela) ── */
const FILAS = [3, 2, 1, 0, -1, -2];
const prod = (a) => a * -2;

function P4Producto({ listo }) {
  const q = Q("n2-q4");
  const [n, setN] = useState(1); /* filas visibles */
  const [predicho, setPredicho] = useState(false);
  const enPregunta = n === 4 && !predicho; /* la fila de (−1)·(−2) espera la predicción */
  const visibles = FILAS.slice(0, predicho ? Math.max(n, 5) : n);
  const todas = visibles.length === FILAS.length;
  const izq = (a) => (a < 0 ? `(${tex(a)})` : a > 0 ? tex(a) : "0");
  return (
    <>
      <Enunciado q={q} datos={false} />
      <div className="pc-pizarra">
        <table className="nr-tabla" aria-label="Tabla de productos por −2">
          <tbody>
            {visibles.map((a, k) => (
              <tr key={a} data-nueva={k === visibles.length - 1 ? "1" : undefined}>
                <td><M t={`${izq(a)} \\cdot (${tex(-2)}) = ${prod(a) === 0 ? "0" : tex(prod(a))}`} /></td>
                <td className="nr-salto">{k > 0 ? "sube 2" : a === 3 ? "tres deudas de 2" : ""}</td>
              </tr>
            ))}
            {enPregunta && (
              <tr><td><M t={`(${tex(-1)}) \\cdot (${tex(-2)}) = \\;?`} /></td><td className="nr-salto">¿?</td></tr>
            )}
          </tbody>
        </table>
      </div>
      {!enPregunta && !predicho && (
        <button type="button" className="pc-boton pc-boton-chico" onClick={() => setN(n + 1)}>Bajar una fila</button>
      )}
      {enPregunta && (
        <Prediccion opciones={q.opciones} onBien={() => { setPredicho(true); setN(5); }} />
      )}
      {predicho && !todas && <Banda tipo="bien">{q.opciones.find((o) => o.bien).devolucion}</Banda>}
      {predicho && !todas && (
        <button type="button" className="pc-boton pc-boton-chico" onClick={() => { setN(6); listo(); }}>Bajar una fila más</button>
      )}
      {todas && (
        <Cierre>
          <Banda tipo="bien">El patrón no se rompe en el 0: <strong>negativo por negativo da positivo</strong>. No es un capricho; si diera negativo, la tabla dejaría de subir de 2 en 2.</Banda>
          <Ficha titulo="Signos en la multiplicación y la división"
            definicion={<>Si los dos factores tienen el mismo signo, el producto es positivo; si tienen signos distintos, es negativo. La división sigue la misma regla, porque <M t="a \div b = c" /> significa <M t="b \cdot c = a" />.</>}
            ejemplos={[
              { tex: `(${tex(-3)}) \\cdot (${tex(-2)}) = ${tex(6)}`, nota: "Mismo signo: positivo." },
              { tex: `${tex(4)} \\cdot (${tex(-5)}) = ${tex(-20)}`, nota: "Signos distintos: negativo." },
              { tex: `(${tex(-12)}) \\div (${tex(-3)}) = ${tex(4)}`, nota: "Porque (−3) · 4 = −12." },
            ]}
            contraejemplos={[
              { tex: `(${tex(-3)}) \\cdot (${tex(-2)}) = ${tex(-6)}`, nota: "Falso: rompe el patrón de la tabla." },
              { tex: `${tex(-3)} + (${tex(-2)}) = ${tex(5)}`, nota: "«Menos por menos da más» es para multiplicar. Sumar dos deudas da más deuda: −5." },
            ]} />
        </Cierre>
      )}
    </>
  );
}

export const N2 = {
  id: "pc-nre-a02-signos",
  etiqueta: "precalculo/operaciones-con-signos",
  titulo: "Operaciones con signos",
  pantallas: [
    { C: P1Predice, titulo: "Predice" },
    { C: P2Sumar, titulo: "Sumar es moverse" },
    { C: P3Restar, titulo: "Restar es sumar el opuesto" },
    { C: P4Producto, titulo: "El signo del producto" },
  ],
};

export default function N2Signos(props) {
  return <Aprender rotulo="Números reales · N2" titulo={N2.titulo} etiqueta={N2.etiqueta} pantallas={N2.pantallas} {...props} />;
}
