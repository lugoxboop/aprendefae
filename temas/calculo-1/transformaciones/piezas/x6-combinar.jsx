import { Aprender, T, F, E, S, P, K, PasoAPaso, Opciones } from "../../comun/base.jsx";
import { Plano } from "../../comun/graficos.jsx";
import { f } from "./comun-curva.js";

/* X6 · Combinar transformaciones: de adentro hacia afuera. La curva cambia paso a paso, con el paso anterior punteado. */

const ETAPAS = [
  (x) => f(x),
  (x) => f(x - 1),
  (x) => 2 * f(x - 1),
  (x) => 2 * f(x - 1) + 3,
];

const Lienzo = ({ k }) => (
  <Plano x={[-1, 9]} y={[-1, 8]} igual alto={220}
    curvas={[...(k > 0 ? [{ f: ETAPAS[k - 1], color: "tenue", guion: true }] : []), { f: ETAPAS[k], color: "s" }]} />
);

function P1({ listo, onFallo }) {
  return (
    <>
      <T>Vamos de <F t={`\\sqrt{${E("x")}}`} /> a <F t={`${S("y")} = ${P("2")}\\sqrt{${E("x")} - ${P("1")}} + ${P("3")}`} />, un cambio a la vez.</T>
      <PasoAPaso onFallo={onFallo} onFin={listo} pasos={[
        { nodo: <><F t={`\\sqrt{${E("x")}}`} bloque chica /><Lienzo k={0} /></>, resumen: "√x", porque: "Empezamos por la función vieja." },
        { nodo: <><F t={`\\sqrt{${E("x")} - 1}`} bloque chica /><Lienzo k={1} /></>, resumen: "√(x − 1)", porque: "Primero lo de adentro, junto a x: 1 a la derecha.",
          pregunta: { texto: "¿Por qué empezar por lo de adentro?", opciones: [
            { texto: "Porque es lo primero que le pasa a la entrada en la máquina.", bien: true, devolucion: "Exacto: la x entra, se le resta 1, se saca raíz, se multiplica por 2 y se suma 3. Ese es el orden." },
            { texto: "Porque está escrito primero.", bien: false, devolucion: "No es por cómo se lee: es por el orden en que la máquina hace las operaciones con x." },
          ] } },
        { nodo: <><F t={`2\\sqrt{${E("x")} - 1}`} bloque chica /><Lienzo k={2} /></>, resumen: "2√(x − 1)", porque: "Luego el 2 que multiplica: alargamiento vertical." },
        { nodo: <><F t={`2\\sqrt{${E("x")} - 1} + ${K("3")}`} bloque chica /><Lienzo k={3} /></>, resumen: "2√(x − 1) + 3", porque: "Al final lo que se suma afuera: 3 hacia arriba." },
      ]} />
    </>
  );
}

function P2({ listo }) {
  return (
    <Opciones compromiso onBien={listo} pregunta="Para y = −√(x + 2), ¿en qué orden se transforma √x?" opciones={[
      { texto: "Primero 2 a la izquierda y luego reflejar en el eje x.", bien: true, devolucion: "Exacto: lo de adentro (x + 2) primero; el signo de afuera después." },
      { texto: "Primero reflejar en el eje x y luego 2 a la derecha.", bien: false, devolucion: "x + 2 mueve a la izquierda, y va primero porque está junto a x." },
      { texto: "Primero reflejar en el eje y y luego 2 a la izquierda.", bien: false, devolucion: "El signo está afuera de la raíz: refleja en el eje x, no en el y." },
    ]} />
  );
}

export default function X6Combinar({ terminar, onFallo }) {
  return (
    <Aprender rotulo="Transformaciones · X6" titulo="Combinar transformaciones" etiqueta="calculo-1/combinar-transformaciones" terminar={terminar} onFallo={onFallo}
      pantallas={[{ titulo: "Paso a paso", C: P1 }, { titulo: "¿En qué orden?", C: P2 }]} />
  );
}
