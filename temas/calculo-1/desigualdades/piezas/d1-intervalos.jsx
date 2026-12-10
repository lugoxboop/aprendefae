import { useState } from "react";
import { Aprender, T, F, K, E, Opciones, Respuesta, Ficha, Enunciado, Seg } from "../../comun/base.jsx";
import { Recta } from "../../comun/graficos.jsx";

/* D1 · Intervalos (FI + recta numérica). Plan: desigualdades/plan.md §2. */

function P1({ listo }) {
  const [p, setP] = useState(1);
  const [vistos, setVistos] = useState({ si: false, no: false });
  const conserva = p >= 3;
  const mover = (_, v) => {
    setP(v);
    const n = { ...vistos, [v >= 3 ? "si" : "no"]: true };
    setVistos(n);
    if (n.si && n.no) listo();
  };
  return (
    <>
      <T>Un partido conserva su personería si saca <b>al menos el 3 %</b> de los votos (cifra de ejemplo). Arrastra el resultado <F t={E("p")} />.</T>
      <div className="c1-pizarra">
        <Recta min={0} max={8} marcas={1} paso={0.5} arrastrables={["p"]} onMover={mover}
          tramos={vistos.si && vistos.no ? [{ a: 3, b: 8, ac: true, sigue: true, color: "e" }] : []}
          puntos={[{ id: "k", x: 3, color: "k", etiqueta: "3 %", arriba: false }, { id: "p", x: p, color: "e", etiqueta: `p = ${String(p).replace(".", ",")} %`, nombre: "resultado del partido" }]} />
        <p className="c1-estado" style={{ color: conserva ? "var(--c1-ok)" : "var(--c1-ink2)" }}>{conserva ? "Conserva la personería" : "No la conserva"}</p>
      </div>
      {vistos.si && vistos.no
        ? <T dos>La respuesta no es un número: son <b>todos</b> los resultados desde 3 en adelante. Eso es un <b>intervalo</b>.</T>
        : <T dos>Prueba un resultado que sirva y uno que no.</T>}
    </>
  );
}

function P2({ listo }) {
  const [modo, setModo] = useState("cerrado");
  const [vistos, setVistos] = useState({ cerrado: true });
  const cambiar = (m) => { setModo(m); const n = { ...vistos, [m]: true }; setVistos(n); if (n.cerrado && n.abierto) listo(); };
  const c = modo === "cerrado";
  return (
    <>
      <Seg etiqueta="Condición" valor={modo} onCambio={cambiar} opciones={[{ v: "cerrado", l: "Al menos 3" }, { v: "abierto", l: "Más de 3" }]} />
      <div className="c1-pizarra">
        <Recta min={0} max={8} tramos={[{ a: 3, b: 8, ac: c, sigue: true, color: "e" }]} />
        <p className="c1-texto-2" style={{ textAlign: "right", margin: "-6px 0 4px" }}>… sigue hasta 100</p>
        <F t={c ? `${K("3")} \\le ${E("p")} \\le 100` : `${K("3")} < ${E("p")} \\le 100`} bloque chica />
        <F t={c ? `${E("p")} \\in [${K("3")},\\ 100]` : `${E("p")} \\in (${K("3")},\\ 100]`} bloque />
      </div>
      <T>{c ? <>«Al menos» <b>incluye</b> el 3: punto lleno y <b>corchete</b> [.</> : <>«Más de» <b>no incluye</b> el 3: punto vacío y <b>paréntesis</b> (.</>}</T>
      <Ficha titulo="Intervalos" definicion={<>Un intervalo es el conjunto de todos los números entre dos extremos. El corchete incluye el extremo; el paréntesis no. El símbolo ∞ no es un número: siempre va con paréntesis.</>}
        ejemplos={[{ tex: "[a,\\ b] = \\{x : a \\le x \\le b\\}", nota: "cerrado: incluye a y b" }, { tex: "(a,\\ b) = \\{x : a < x < b\\}", nota: "abierto: no incluye a ni b" }, { tex: "[a,\\ \\infty) = \\{x : x \\ge a\\}", nota: "sin techo" }]}
        contraejemplos={[{ tex: "[3,\\ \\infty]", nota: "∞ no se alcanza: no puede llevar corchete" }, { tex: "(2,\\ 5) \\ne \\text{el punto } (2,\\ 5)", nota: "en una recta, (2, 5) es un intervalo" }]} />
    </>
  );
}

function P3({ listo }) {
  return (
    <>
      <T>Un ministerio revisa todo contrato <b>mayor que 2</b> mil millones. No hay techo.</T>
      <div className="c1-pizarra"><Recta min={0} max={8} tramos={[{ a: 2, b: Infinity, ac: false, bc: false, color: "e" }]} /></div>
      <Opciones compromiso pregunta="¿Cómo se escribe ese conjunto?" onBien={listo} opciones={[
        { tex: "[2,\\ \\infty]", bien: false, devolucion: "Casi: el 2 no se incluye (es «mayor que»), y ∞ nunca lleva corchete porque no es un número que se alcance. Es (2, ∞)." },
        { tex: "(2,\\ \\infty)", bien: true, devolucion: "Eso es: el 2 no entra (paréntesis) y ∞ siempre va con paréntesis, porque ningún número llega a él." },
        { tex: "(2,\\ \\infty]", bien: false, devolucion: "El 2 está bien, pero ∞ no es un número: no se alcanza, así que va con paréntesis. Es (2, ∞)." },
      ]} />
    </>
  );
}

function P4({ listo, onFallo }) {
  return (
    <>
      <Enunciado rol="Eres analista de una campaña." situacion="Para pasar a segunda vuelta, el candidato necesita más del 40 % de los votos. Un resultado p va de 0 a 100."
        pregunta="Escribe como intervalo los p que le sirven." />
      <Respuesta tipo="intervalo" correcta="(40, 100]" onBien={listo} onFallo={onFallo}
        alAcertar="Exacto: (40, 100]. El 40 no sirve (es «más del») y el 100 sí es posible."
        tipicos={[
          { resp: "[40, 100]", mensaje: "«Más del 40 %» no incluye el 40: ese extremo va con paréntesis." },
          { resp: "(40, ∞)", mensaje: "El conjunto empieza bien, pero un porcentaje no pasa de 100: el techo es 100, incluido." },
          { resp: "(40, 100)", mensaje: "El 40 está bien. ¿Y el 100? Sacar el 100 % sí cuenta: va con corchete." },
        ]} />
    </>
  );
}

export default function D1Intervalos({ terminar, onFallo }) {
  return (
    <Aprender rotulo="Desigualdades · D1" titulo="Intervalos" etiqueta="calculo-1/intervalos" terminar={terminar} onFallo={onFallo}
      pantallas={[
        { titulo: "¿Qué resultados sirven?", C: P1 },
        { titulo: "¿Entra el 3 o no entra?", C: P2 },
        { titulo: "Cuando no hay techo", C: P3 },
        { titulo: "Ahora tú", C: P4 },
      ]} />
  );
}
