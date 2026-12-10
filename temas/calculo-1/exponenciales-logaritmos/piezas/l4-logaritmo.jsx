import { useState } from "react";
import { Aprender, T, F, E, S, P, K, Respuesta, Enunciado, Ficha, PasoAPaso } from "../../comun/base.jsx";
import { Plano } from "../../comun/graficos.jsx";

/* L4 · El logaritmo es la pregunta al revés: log_a x = y significa a^y = x («¿cuántas veces multiplico?»). */

const VECES = [2, 4, 8, 16, 32];

function P1({ listo }) {
  const [v, setV] = useState(null);
  const [usados, setUsados] = useState(new Set());
  const elegir = (m) => { setV(m); const n = new Set(usados); n.add(m); setUsados(n); if (n.size >= 3) listo(); };
  const h = v ? Math.log2(v) : null;
  return (
    <>
      <T>Una noticia falsa se duplica cada hora. La pregunta al revés: ¿cuántas <b>horas</b> tarda en multiplicarse por…?</T>
      <div className="c1-rejilla-3" role="group" aria-label="Multiplicar por">
        {VECES.map((m) => <button key={m} type="button" className="c1-boton c1-boton-2" aria-pressed={v === m} onClick={() => elegir(m)}>× {m}</button>)}
      </div>
      <div className="c1-pizarra" style={{ minHeight: 120 }}>
        {v ? (
          <>
            <F t={`${P("2")}^{${E(h)}} = ${S(v)}`} bloque chica /><p className="c1-texto-2" style={{ textAlign: "center" }}>se escribe</p><F t={`\\log_{${P("2")}} ${S(v)} = ${E(h)}`} bloque chica />
            <p className="c1-estado">{"●".repeat(h)} {h} {h === 1 ? "hora" : "horas"}</p>
          </>
        ) : <p className="c1-texto-2" style={{ textAlign: "center" }}>Toca un número.</p>}
      </div>
      <T dos>{usados.size >= 3 ? "El logaritmo responde «¿a qué exponente?». Es la exponencial leída al revés." : "Prueba tres."}</T>
    </>
  );
}

function P2({ listo, onFallo }) {
  return (
    <>
      <T>Traducir es la herramienta: <F t={`\\log_{${P("a")}} ${S("x")} = ${E("y")} \\iff ${P("a")}^{${E("y")}} = ${S("x")}`} />.</T>
      <PasoAPaso onFallo={onFallo} onFin={listo} pasos={[
        { tex: `\\log_{${P("3")}} ${S("81")} = ${E("y")}`, porque: "Queremos el exponente." },
        { tex: `${P("3")}^{${E("y")}} = ${S("81")}`, porque: "Traducimos a forma exponencial.",
          pregunta: { texto: "¿Por qué ayuda traducir?", opciones: [
            { texto: "Porque «3 a la qué da 81» se puede probar: 3, 9, 27, 81.", bien: true, devolucion: "Eso es: la forma exponencial se calcula multiplicando." },
            { texto: "Porque así desaparece el 3.", bien: false, devolucion: "El 3 sigue ahí como base. Lo que gana es que se puede probar multiplicando." },
          ] } },
        { tex: `${E("y")} = ${E("4")}`, porque: "3·3·3·3 = 81." },
        { tex: `\\log_{${P("10")}} ${S("1000")} = ${E("3")}`, hueco: { tipo: "numero", pide: "calcula log₁₀ 1000.", correcta: 3,
          tipicos: [{ resp: 100, mensaje: "Eso es 1000 / 10. Busca el exponente: 10 a la qué da 1000." }], alAcertar: "Bien: 10³ = 1000." } },
      ]} />
    </>
  );
}

function P3({ listo }) {
  return (
    <>
      <div className="c1-pizarra">
        <Plano x={[-3, 6]} y={[-3, 6]} igual alto={250} rectas={[{ m: 1, b: 0, color: "tenue", guion: true }]}
          curvas={[{ f: (x) => 2 ** x, color: "s" }, { f: (x) => (x > 0 ? Math.log2(x) : NaN), color: "p" }]}
          puntos={[{ id: "a", x: 0, y: 1, color: "s", etiqueta: "(0, 1)", dx: -50 }, { id: "b", x: 1, y: 0, color: "p", etiqueta: "(1, 0)", dx: 4, dy: 18 }]} />
        <p className="c1-texto-2" style={{ textAlign: "center" }}>2ˣ en violeta; log₂ x en rosa es su reflejo en y = x.</p>
      </div>
      <T dos>Como 2ʸ nunca es negativo ni 0, el logaritmo de un negativo o de 0 no existe: la curva rosa solo vive en x &gt; 0.</T>
      <Ficha titulo="Logaritmo" definicion={<>Si a &gt; 0 y a ≠ 1, la función <b>logarítmica con base a</b> es la inversa de aˣ: <F t="\log_a x = y \iff a^y = x" />. Su dominio es (0, ∞).</>}
        ejemplos={[{ tex: "\\log_2 8 = 3", nota: "porque 2³ = 8" }, { tex: "\\log_{10} 0{,}01 = -2", nota: "porque 10⁻² = 0,01" }]}
        contraejemplos={[{ tex: "\\log_a x = a\\cdot x", nota: "no es un producto" }, { tex: "\\log_2(-4)", nota: "no existe" }]} />
      <button type="button" className="c1-boton c1-boton-2" style={{ flex: "0 0 auto" }} onClick={listo}>Entendido</button>
    </>
  );
}

function P4({ listo, onFallo }) {
  return (
    <>
      <Enunciado rol="Eres analista de datos de un ministerio." situacion="Un programa empezó en 1 municipio y cada año se quintuplica: 5, 25, 125… Hoy cubre 125."
        datos={`\\log_{${P("5")}} ${S("125")}`} pregunta="¿Cuánto vale log₅ 125?" />
      <Respuesta tipo="numero" correcta={3} onBien={listo} onFallo={onFallo} alAcertar="Exacto: 5³ = 125. Son los años: 3 veces multiplicado por 5."
        tipicos={[{ resp: 625, mensaje: "Multiplicaste 5·125. El logaritmo es un exponente: 5 a la qué da 125." }, { resp: 25, mensaje: "Dividiste 125/5. Busca el exponente." }]} />
    </>
  );
}

export default function L4Logaritmo({ terminar, onFallo }) {
  return (
    <Aprender rotulo="Exponenciales · L4" titulo="El logaritmo" etiqueta="calculo-1/logaritmo" terminar={terminar} onFallo={onFallo}
      pantallas={[{ titulo: "La pregunta al revés", C: P1 }, { titulo: "Traducir", C: P2 }, { titulo: "La gráfica", C: P3 }, { titulo: "Ahora tú", C: P4 }]} />
  );
}
