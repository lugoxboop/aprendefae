import { Aprender, T, F, E, S, P, K, Opciones, Respuesta, Enunciado, PasoAPaso, Dice } from "../../comun/base.jsx";

/* L8 · Ecuaciones logarítmicas: juntar logs, pasar a exponencial, resolver y COMPROBAR (el argumento debe ser positivo). */

function P1({ listo, onFallo }) {
  const x = E("x");
  return (
    <>
      <PasoAPaso onFallo={onFallo} onFin={listo} pasos={[
        { tex: `\\log_2 ${x} + \\log_2(${x} - 2) = ${S("3")}`, porque: "Dos logs con la misma base." },
        { tex: `\\log_2\\big(${x}(${x} - 2)\\big) = ${S("3")}`, porque: "Ley del producto: se juntan en uno." },
        { tex: `${x}(${x} - 2) = 2^{${S("3")}} = 8`, porque: "Forma exponencial." },
        { tex: `${x}^2 - 2${x} - 8 = 0`, porque: "Pasamos todo a un lado." },
        { tex: `(${x} - 4)(${x} + 2) = 0`, porque: "Factorizamos: x = 4 o x = −2." },
        { tex: `${x} = ${E("4")}`, porque: "Con x = −2 quedaría log₂(−2): no existe. Se descarta.",
          pregunta: { texto: "¿Por qué se descarta x = −2?", opciones: [
            { texto: "Porque el log de un negativo no existe.", bien: true, devolucion: "Exacto. Es una solución extraña: salió del álgebra, pero no sirve en la ecuación original." },
            { texto: "Porque las soluciones negativas nunca valen.", bien: false, devolucion: "No siempre: lo que importa es que el argumento de cada log quede positivo." },
          ] } },
      ]} />
    </>
  );
}

function P2({ listo }) {
  return (
    <>
      <Dice quien="gato">Al final, comprueba siempre en la ecuación original: cada argumento de un log debe ser positivo.</Dice>
      <div className="c1-pizarra"><F t={`\\log ${E("x")} + \\log(${E("x")} - 3) = 1`} bloque chica /><p className="c1-texto-2" style={{ textAlign: "center" }}>El álgebra da x = 5 o x = −2.</p></div>
      <Opciones onBien={listo} pregunta="¿Cuáles son soluciones?" opciones={[
        { texto: "Solo x = 5.", bien: true, devolucion: "Exacto: log 5 + log 2 = log 10 = 1. Con −2, log(−2) no existe." },
        { texto: "x = 5 y x = −2.", bien: false, devolucion: "Prueba x = −2: queda log(−2). No existe, así que se descarta." },
        { texto: "Solo x = −2.", bien: false, devolucion: "Al revés: −2 hace negativo el argumento. La que sirve es 5." },
      ]} />
    </>
  );
}

function P3({ listo, onFallo }) {
  return (
    <>
      <Enunciado rol="Eres economista de planeación." situacion="Un índice cumple ln x = 2, donde x es el número de proyectos (en cientos)."
        datos={`\\ln ${E("x")} = ${S("2")}`} pregunta="¿Cuánto vale x? (dos decimales; e² ≈ 7,389)" />
      <Respuesta tipo="numero" correcta={Math.exp(2)} tolerancia={0.006} onBien={listo} onFallo={onFallo} alAcertar="Exacto: ln x = 2 significa e² = x ≈ 7,39. Y es positivo: sí sirve."
        tipicos={[{ resp: Math.log(2), mensaje: "Eso es ln 2. Al revés: ln x = 2 significa x = e²." }, { resp: 2 * Math.E, mensaje: "Eso es 2·e. La forma exponencial es e elevado a 2." }]} />
    </>
  );
}

export default function L8EcuacionLogaritmica({ terminar, onFallo }) {
  return (
    <Aprender rotulo="Exponenciales · L8" titulo="Ecuaciones logarítmicas" etiqueta="calculo-1/ecuacion-logaritmica" terminar={terminar} onFallo={onFallo}
      pantallas={[{ titulo: "Paso a paso", C: P1 }, { titulo: "Comprueba", C: P2 }, { titulo: "Ahora tú", C: P3 }]} />
  );
}
