import { useState } from "react";
import { Aprender, T, F, E, S, P, K, Opciones, Respuesta, Enunciado, Deslizador, Dice } from "../../comun/base.jsx";
import { Plano } from "../../comun/graficos.jsx";
import { dec, miles } from "../../comun/numeros.js";

/* I1 · Interés simple (sumar lo mismo cada año) vs. compuesto (multiplicar por lo mismo): los intereses ganan intereses. */

const simple = (t) => 100 * (1 + 0.08 * t);
const comp = (t) => 100 * 1.08 ** t;

function P1({ listo }) {
  const [rev, setRev] = useState(false);
  return (
    <>
      <T>Un país debe 100 (mil millones de dólares, cifras de ejemplo) al 8 % anual y no paga nada durante 30 años.</T>
      <Opciones compromiso onElegir={() => { setRev(true); listo(); }} pregunta="Con interés compuesto, ¿cuánto debe frente al simple?" opciones={[
        { texto: "Casi lo mismo: unos 350 contra 340.", bien: false, devolucion: "Es la intuición más común. Pero el compuesto da unos 1.006: casi el triple de 340." },
        { texto: "Casi el triple: unos 1.006 contra 340.", bien: true, devolucion: "Exacto. Al principio se parecen; después, los intereses sobre intereses se disparan." },
      ]} />
      {rev && (
        <div className="c1-pizarra c1-entra">
          <Plano x={[0, 30]} y={[0, 1100]} marcas={5} marcasY={250} alto={200} margenIzq={40} rotuloX="años" rotuloY="deuda"
            curvas={[{ f: simple, color: "k", desde: 0, hasta: 30 }, { f: comp, color: "s", desde: 0, hasta: 30 }]}
            puntos={[{ id: "s", x: 30, y: simple(30), color: "k", etiqueta: "simple 340", dx: -88, dy: -10 }, { id: "c", x: 30, y: comp(30), color: "s", etiqueta: `compuesto ${miles(comp(30))}`, dx: -124, dy: 6 }]} />
        </div>
      )}
    </>
  );
}

function P2({ listo }) {
  const [t, setT] = useState(1);
  const mover = (v) => { setT(v); if (v >= 3) listo(); };
  const filas = Array.from({ length: t }, (_, i) => i + 1);
  return (
    <>
      <T>Año por año: ¿cuánto interés se cobra <b>ese</b> año?</T>
      <div className="c1-pizarra">
        <table className="c1-signos c1-signos--5" aria-label="Interés de cada año">
          <thead><tr><td>año</td><td>simple</td><td>compuesto</td></tr></thead>
          <tbody>
            {filas.map((a) => (
              <tr key={a}><th style={{ color: "var(--t-lin)" }}>{a}</th><td style={{ color: "var(--t-cte)" }}>+8</td><td style={{ color: "var(--t-cuad)" }}>+{dec(comp(a) - comp(a - 1))}</td></tr>
            ))}
          </tbody>
        </table>
      </div>
      <Deslizador etiqueta="Años" valor={t} min={1} max={6} onCambio={mover} color="var(--t-lin)" />
      <T dos>{t >= 3 ? "En el simple, siempre 8% de los 100 iniciales. En el compuesto, 8% de todo lo que ya se debe: sube cada año." : "Avanza los años."}</T>
    </>
  );
}

function P3({ listo, onFallo }) {
  return (
    <>
      <Enunciado rol="Eres tesorero de un municipio." situacion="Un fondo de 50 millones gana 10 % anual compuesto. No se retira nada."
        datos={`${S("A")} = ${K("50")}(1 + ${P("0{,}10")})^{${E("2")}}`} pregunta="¿Cuánto tiene a los 2 años, en millones?" />
      <Respuesta tipo="numero" correcta={60.5} onBien={listo} onFallo={onFallo} alAcertar="Exacto: 50 → 55 → 60,5. El segundo año gana 10 % de 55, no de 50."
        tipicos={[{ resp: 60, mensaje: "Eso es interés simple (5 + 5). El segundo año el 10 % es sobre 55." }]} />
      <Dice quien="zorro">Simple: sumar lo mismo. Compuesto: multiplicar por lo mismo.</Dice>
    </>
  );
}

export default function I1SimpleCompuesto({ terminar, onFallo }) {
  return (
    <Aprender rotulo="Interés compuesto · I1" titulo="Simple contra compuesto" etiqueta="calculo-1/interes-simple-compuesto" terminar={terminar} onFallo={onFallo}
      pantallas={[{ titulo: "Predice", C: P1 }, { titulo: "Año por año", C: P2 }, { titulo: "Ahora tú", C: P3 }]} />
  );
}
