import { Aprender, T, F, E, S, P, K, Opciones, Respuesta, Enunciado, Ficha } from "../../comun/base.jsx";

/* V4 · La derivada como razón de cambio instantánea, con unidades: (unidades de f) por (unidad de x). */

function P1({ listo }) {
  return (
    <>
      <div className="c1-pizarra"><F t={`${S("A")}'(${E("10")}) = ${P("3{,}5")}`} bloque /><p className="c1-texto-2" style={{ textAlign: "center" }}>A: aprobación en %; t: semanas.</p></div>
      <Opciones compromiso onBien={listo} pregunta="¿Qué dice A′(10) = 3,5?" opciones={[
        { texto: "Que en la semana 10 la aprobación es 3,5 %.", bien: false, devolucion: "Eso sería A(10) = 3,5. La derivada no es el valor: es qué tan rápido cambia." },
        { texto: "Que en la semana 10 sube a razón de 3,5 puntos por semana.", bien: true, devolucion: "Exacto: es una velocidad, en puntos por semana." },
      ]} />
    </>
  );
}

function P2({ listo }) {
  return (
    <>
      <T>Las unidades de <F t={`${S("f")}'`} /> son las de <F t={S("f")} /> <b>por</b> unidad de <F t={E("x")} />.</T>
      <Opciones onBien={listo} pregunta="C(q) es el costo en millones y q las vacunas en miles. ¿Unidades de C′(q)?" opciones={[
        { texto: "Millones por mil vacunas.", bien: true, devolucion: "Exacto: cuánto sube el costo por cada mil vacunas más." },
        { texto: "Millones.", bien: false, devolucion: "Esas son las unidades de C. La derivada es por cada unidad de q." },
        { texto: "Miles de vacunas por millón.", bien: false, devolucion: "Al revés: arriba va la salida (millones), abajo la entrada (miles de vacunas)." },
      ]} />
      <Ficha titulo="Razón de cambio instantánea" definicion={<>f′(a) es la <b>razón de cambio instantánea</b> de y = f(x) respecto a x en x = a. Se mide en (unidades de y) por (unidad de x).</>}
        ejemplos={[{ tex: "D'(t)\\ \\text{en}\\ \\tfrac{\\text{miles de millones}}{\\text{año}}", nota: "deuda" }]}
        contraejemplos={[{ tex: "A'(10) = A(10)", nota: "no es el valor" }]} />
    </>
  );
}

function P3({ listo, onFallo }) {
  return (
    <>
      <Enunciado rol="Eres asesor de una campaña." situacion="En la semana 10, la aprobación es A(10) = 48 % y A′(10) = 3,5 puntos por semana."
        pregunta="Estima la aprobación en la semana 11, en %." />
      <Respuesta tipo="numero" correcta={51.5} onBien={listo} onFallo={onFallo} alAcertar="Exacto: 48 + 3,5·1 ≈ 51,5 %. Es una estimación: la tasa puede cambiar en la semana."
        tipicos={[{ resp: 3.5, mensaje: "Ese es el ritmo. Súmalo a lo que ya había: 48." }, { resp: 52, mensaje: "Casi: 48 + 3,5 = 51,5." }]} />
    </>
  );
}

export default function V4Interpretacion({ terminar, onFallo }) {
  return (
    <Aprender rotulo="La derivada · V4" titulo="La derivada como razón de cambio" etiqueta="calculo-1/razon-instantanea" terminar={terminar} onFallo={onFallo}
      pantallas={[{ titulo: "Predice", C: P1 }, { titulo: "Unidades", C: P2 }, { titulo: "Ahora tú", C: P3 }]} />
  );
}
