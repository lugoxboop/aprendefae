import { useState } from "react";
import { Aprender, T, F, E, S, P, K, Opciones, Deslizador, Respuesta, Enunciado, Dice } from "../../comun/base.jsx";
import { Plano } from "../../comun/graficos.jsx";
import { dec, tdec } from "../../comun/numeros.js";

/* L1 · La función exponencial f(x) = aˣ: la x está en el exponente. Cada paso multiplica por a. */

function P1({ listo }) {
  const [rev, setRev] = useState(false);
  return (
    <>
      <Opciones compromiso onElegir={() => { setRev(true); listo(); }} pregunta="A la larga, ¿cuál crece más: x² o 2ˣ?" opciones={[
        { texto: "x²: en x = 3 ya va ganando (9 contra 8).", bien: false, devolucion: "Al principio sí. Pero en x = 10: x² = 100 y 2ˣ = 1.024. La exponencial termina ganando siempre." },
        { texto: "2ˣ: al principio pierde, pero después gana por mucho.", bien: true, devolucion: "Exacto. En x = 10: 100 contra 1.024. Multiplicar por 2 en cada paso le gana a cualquier potencia." },
      ]} />
      {rev && (
        <div className="c1-pizarra c1-entra">
          <Plano x={[0, 10]} y={[0, 1100]} marcas={2} marcasY={250} alto={200} margenIzq={40}
            curvas={[{ f: (x) => x * x, color: "k" }, { f: (x) => 2 ** x, color: "s" }]}
            puntos={[{ id: "a", x: 10, y: 100, color: "k", etiqueta: "x² = 100", dx: -74, dy: -10 }, { id: "b", x: 10, y: 1024, color: "s", etiqueta: "2ˣ = 1.024", dx: -84, dy: 4 }]} />
        </div>
      )}
    </>
  );
}

function P2({ listo }) {
  const [a, setA] = useState(2);
  const [vistos, setVistos] = useState({ c: true });
  const mover = (v) => { setA(v); const n = { ...vistos, [v > 1 ? "c" : v < 1 ? "d" : "u"]: true }; setVistos(n); if (n.c && n.d) listo(); };
  const estado = a > 1 ? "Crecimiento: a > 1" : a < 1 ? "Decaimiento: 0 < a < 1" : "a = 1: queda constante (no se usa)";
  return (
    <>
      <T>Mueve la base <F t={P("a")} /> de <F t={`${S("f")}(${E("x")}) = ${P("a")}^{${E("x")}}`} />.</T>
      <div className="c1-pizarra">
        <Plano x={[-4, 4]} y={[-1, 8]} igual alto={230} curvas={[{ f: (x) => a ** x, color: "s" }]} puntos={[{ id: "c", x: 0, y: 1, color: "k", etiqueta: "(0, 1)", dx: 8, dy: -8 }]} />
        <F t={`${S("f")}(${E("x")}) = ${P(tdec(a))}^{${E("x")}}`} bloque chica />
        <p className="c1-estado" style={{ color: a === 1 ? "var(--c1-ink2)" : a > 1 ? "var(--c1-ok)" : "var(--t-fac)" }}>{estado}</p>
      </div>
      <Deslizador etiqueta="Base a" valor={a} min={0.25} max={3} paso={0.25} onCambio={mover} color="var(--t-fac)" formato={(v) => dec(v)} />
      <T dos>{vistos.c && vistos.d ? "Siempre pasa por (0, 1) y nunca toca el eje x: aˣ es siempre positiva." : "Prueba una base entre 0 y 1."}</T>
    </>
  );
}

function P3({ listo, onFallo }) {
  return (
    <>
      <Enunciado rol="Eres analista de medios." situacion="A las 0 h, 100 personas comparten una noticia falsa. Cada hora, el número se duplica."
        datos={`${S("N")}(${E("t")}) = ${K("100")}\\cdot ${P("2")}^{${E("t")}}`} pregunta="¿Cuántas la comparten a las 5 h?" />
      <Respuesta tipo="numero" correcta={3200} onBien={listo} onFallo={onFallo} alAcertar="Exacto: 100·2⁵ = 100·32 = 3.200."
        tipicos={[{ resp: 1000, mensaje: "Multiplicaste 100·2·5. Duplicar 5 veces es 2⁵ = 32, no 2·5." }, { resp: 2500, mensaje: "Eso es 100·5²: la x quedó en la base. Aquí va arriba: 2⁵." }]} />
      <Dice quien="gato">x² y 2ˣ no son la misma idea: en 2ˣ la x está arriba.</Dice>
    </>
  );
}

export default function L1Exponencial({ terminar, onFallo }) {
  return (
    <Aprender rotulo="Exponenciales · L1" titulo="La función exponencial" etiqueta="calculo-1/funcion-exponencial" terminar={terminar} onFallo={onFallo}
      pantallas={[{ titulo: "Predice", C: P1 }, { titulo: "Mueve la base", C: P2 }, { titulo: "Ahora tú", C: P3 }]} />
  );
}
