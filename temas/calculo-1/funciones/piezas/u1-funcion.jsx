import { useState } from "react";
import { Aprender, T, F, E, S, Opciones, Ficha, Dice } from "../../comun/base.jsx";
import { Maquina } from "../../comun/escenas.jsx";

/* U1 · Qué es una función: una regla que a cada entrada le asigna exactamente una salida (la máquina). */

function P1({ listo }) {
  const [x, setX] = useState(null);
  const [fase, setFase] = useState("quieta");
  const [usadas, setUsadas] = useState(new Set());
  const meter = (v) => {
    setX(v); setFase("quieta");
    requestAnimationFrame(() => requestAnimationFrame(() => setFase("dentro")));
    setTimeout(() => setFase("fuera"), 450);
    const n = new Set(usadas); n.add(v); setUsadas(n); if (n.size >= 2) listo();
  };
  return (
    <>
      <T>Una encuesta semanal: la máquina <b>f</b> recibe la <b>semana</b> y devuelve la <b>aprobación</b> (%) del gobierno, con la regla del ejemplo <F t={`${S("f")}(${E("t")}) = 40 + 2${E("t")}`} />.</T>
      <div className="c1-pizarra"><Maquina regla="40 + 2t" entrada={x} salida={x == null ? null : 40 + 2 * x} fase={fase} /></div>
      <div className="c1-rejilla-3">{[1, 3, 5].map((v) => <button key={v} type="button" className="c1-boton c1-boton-2" onClick={() => meter(v)}>Semana {v}</button>)}</div>
      <T dos>{usadas.size >= 2 ? "Cada semana entra y sale una sola aprobación. Eso es una función." : "Mete dos semanas distintas."}</T>
    </>
  );
}

function P2({ listo }) {
  const [hechas, setHechas] = useState({});
  const ok = (k) => { const n = { ...hechas, [k]: true }; setHechas(n); if (n.a && n.b) listo(); };
  return (
    <>
      <Opciones pregunta="A cada votante, el candidato por el que votó (cada uno vota una vez). ¿Es función?" onBien={() => ok("a")} opciones={[
        { texto: "Sí: cada votante tiene una sola salida.", bien: true, devolucion: "Exacto. Que muchos votantes den el mismo candidato no importa: dos entradas pueden compartir salida." },
        { texto: "No: muchos votantes dan el mismo candidato.", bien: false, devolucion: "Eso está permitido. Lo que no se permite es que UNA entrada dé dos salidas." },
      ]} />
      {hechas.a && <Opciones pregunta="Al revés: a cada candidato, la persona que votó por él. ¿Es función?" onBien={() => ok("b")} opciones={[
        { texto: "Sí, porque es la misma relación al revés.", bien: false, devolucion: "Al revés cambia todo: un candidato recibe muchos votos, y la máquina no sabría qué votante devolver." },
        { texto: "No: un candidato tiene muchos votantes, no una sola salida.", bien: true, devolucion: "Exacto. Una entrada con varias salidas posibles no es función." },
      ]} />}
    </>
  );
}

function P3({ listo }) {
  return (
    <>
      <Dice quien="zorro">La regla de oro: a cada entrada, <b>una y solo una</b> salida. Repetir salidas sí se vale.</Dice>
      <Ficha titulo="Función" definicion={<>Una <b>función</b> f es una regla que asigna a cada elemento x de un conjunto D (el <b>dominio</b>) exactamente un elemento f(x) de un conjunto E.</>}
        ejemplos={[{ tex: "f(t) = 40 + 2t", nota: "semana → aprobación" }, { tex: "\\text{votante} \\mapsto \\text{su candidato}", nota: "varias entradas, misma salida: sí vale" }]}
        contraejemplos={[{ tex: "\\text{candidato} \\mapsto \\text{un votante}", nota: "una entrada, muchas salidas" }, { tex: "x \\mapsto \\pm\\sqrt{x}", nota: "a 4 le tocarían 2 y −2" }]} />
      <button type="button" className="c1-boton c1-boton-2" style={{ flex: "0 0 auto" }} onClick={listo}>Entendido</button>
    </>
  );
}

export default function U1Funcion({ terminar, onFallo }) {
  return (
    <Aprender rotulo="Funciones · U1" titulo="¿Qué es una función?" etiqueta="calculo-1/funcion" terminar={terminar} onFallo={onFallo}
      pantallas={[{ titulo: "La máquina", C: P1 }, { titulo: "¿Es función?", C: P2 }, { titulo: "La regla de oro", C: P3 }]} />
  );
}
