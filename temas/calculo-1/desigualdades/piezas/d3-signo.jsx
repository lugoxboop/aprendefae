import { useState } from "react";
import { Aprender, T, F, E, K, S, Opciones, PasoAPaso, Respuesta, Enunciado, Deslizador, Dice, Banda } from "../../comun/base.jsx";
import { Recta } from "../../comun/graficos.jsx";

/*
 * D3 · Multiplicar o dividir por un negativo invierte el sentido (predice y revela).
 * Fidelidad: la balanza no puede mostrar esto; la recta numérica sí (multiplicar
 * por −1 es reflejar la recta en el 0), y se dice en pantalla.
 */

const x = E("x");

function P1({ listo }) {
  const [revelado, setRevelado] = useState(false);
  const [elegida, setElegida] = useState(false);
  return (
    <>
      <div className="c1-pizarra"><F t={`${K("2")} < ${K("5")}`} bloque /></div>
      <Opciones compromiso pregunta="Multiplica los dos lados por −1. ¿Qué queda?" onElegir={() => setElegida(true)} opciones={[
        { tex: "-2 < -5", bien: false, devolucion: "Es lo que casi todos predicen. Mira la recta: −2 queda a la derecha de −5." },
        { tex: "-2 > -5", bien: true, devolucion: "Bien predicho. Mira por qué en la recta." },
      ]} />
      {elegida && !revelado && <button type="button" className="c1-boton" style={{ flex: "0 0 auto" }} onClick={() => { setRevelado(true); setTimeout(listo, 900); }}>Multiplicar por −1 en la recta</button>}
      <div className="c1-pizarra">
        <Recta min={-6} max={6} clasePunto="c1-mueve" puntos={[
          { id: "a", x: revelado ? -2 : 2, color: "e", etiqueta: revelado ? "−2" : "2" },
          { id: "b", x: revelado ? -5 : 5, color: "s", etiqueta: revelado ? "−5" : "5" },
        ]} />
      </div>
      {revelado && <T>Multiplicar por −1 <b>refleja</b> la recta en el 0. El que estaba a la izquierda queda a la derecha: <b>el orden se voltea</b>.</T>}
    </>
  );
}

function P2({ listo }) {
  const [k, setK] = useState(2);
  const [vio, setVio] = useState(false);
  const a = 2 * k; const b = 5 * k;
  const rel = a < b ? "<" : a > b ? ">" : "=";
  const cambiar = (v) => { setK(v); if (v < 0) { setVio(true); listo(); } };
  return (
    <>
      <T>Mueve el número <F t={`\\htmlClass{t-fac}{k}`} /> por el que multiplicas los dos lados de 2 &lt; 5.</T>
      <Deslizador etiqueta="Multiplicas por k" valor={k} min={-3} max={3} paso={0.5} onCambio={cambiar} color="var(--t-fac)" formato={(v) => String(v).replace(".", ",").replace("-", "−")} />
      <div className="c1-pizarra">
        <Recta min={-15} max={15} marcas={5} clasePunto="c1-mueve" puntos={[{ id: "a", x: a, color: "e", etiqueta: "2k" }, { id: "b", x: b, color: "s", etiqueta: "5k", arriba: false }]} />
        <F t={`${E(String(a).replace(".", "{,}"))} \\; \\htmlClass{t-fac}{${rel}} \\; ${S(String(b).replace(".", "{,}"))}`} bloque />
      </div>
      {vio ? <T dos>Con k positivo el sentido se queda; con k negativo se voltea; con k = 0 todo se vuelve 0.</T> : <T dos>Prueba con un k negativo.</T>}
    </>
  );
}

function P3({ listo, onFallo }) {
  return (
    <PasoAPaso onFallo={onFallo} onFin={listo} pasos={[
      { tex: `-2${x} < ${K("6")}` },
      { tex: `${x} > -3`, porque: "Dividimos entre −2. Como es negativo, < se vuelve >.",
        pregunta: { texto: "¿Por qué cambió < por >?", opciones: [
          { texto: "Porque dividir entre un negativo refleja la recta y voltea el orden.", bien: true, devolucion: "Exacto. Dividir entre −2 es multiplicar por −½: también refleja." },
          { texto: "Porque el 6 es positivo.", bien: false, devolucion: "No: lo que importa es el número entre el que divides (−2), no el 6." },
          { texto: "Porque hay un signo menos en algún lado.", bien: false, devolucion: "No basta con «un menos»: solo se voltea al multiplicar o dividir por un negativo. Restar no voltea." },
        ] } },
    ]} />
  );
}

function P4({ listo }) {
  return (
    <>
      <Dice quien="gato">Probemos x = 0. En la original: −2·0 = 0 &lt; 6, se cumple. Si hubieras escrito x &lt; −3, el 0 no estaría. Por eso se voltea.</Dice>
      <Banda tipo="error">Error típico: −2x &lt; 6 → x &lt; −3. El 0 cumple la original y no cumple esa respuesta.</Banda>
      <button type="button" className="c1-boton c1-boton-2" style={{ flex: "0 0 auto" }} onClick={listo}>Visto</button>
    </>
  );
}

function P5({ listo, onFallo }) {
  return (
    <>
      <Enunciado rol="Eres analista de finanzas públicas." situacion="Un fondo tiene 500 millones y gasta 20 millones al mes. Después de m meses le quedan 500 − 20m millones. Debe tener más de 100."
        datos={`500 - 20${E("m")} > ${K("100")}`} pregunta="¿Para qué meses m se cumple?" />
      <Respuesta tipo="intervalo" correcta="m<20" onBien={listo} onFallo={onFallo} placeholder="Ej.: m < 7"
        alAcertar="Exacto: −20m > −400, y al dividir entre −20 se voltea: m < 20."
        tipicos={[{ resp: "m>20", mensaje: "Dividiste entre −20 sin voltear el sentido. Prueba m = 0: cumple, y no está en m > 20." }, { resp: "m<30", mensaje: "Revisa 100 − 500: da −400, no −600." }]} />
    </>
  );
}

export default function D3Signo({ terminar, onFallo }) {
  return (
    <Aprender rotulo="Desigualdades · D3" titulo="El signo se voltea" etiqueta="calculo-1/desigualdad-signo" terminar={terminar} onFallo={onFallo}
      pantallas={[
        { titulo: "Predice", C: P1 },
        { titulo: "Multiplica por cualquier número", C: P2 },
        { titulo: "En una desigualdad", C: P3 },
        { titulo: "La prueba del cero", C: P4 },
        { titulo: "Ahora tú", C: P5 },
      ]} />
  );
}
