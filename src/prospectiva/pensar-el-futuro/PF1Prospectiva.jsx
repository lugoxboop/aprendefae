import { useEffect, useRef, useState } from "react";
import Aprender from "../../precalculo/comun/Aprender.jsx";
import { Autoexplicacion, Banda } from "../../precalculo/comun/piezas.jsx";
import FichaTexto from "../comun/FichaTexto.jsx";
import "./pensar-el-futuro.css";

/*
 * PF1 · Prospectiva ≠ predicción   concepto: prospectiva/prospectiva   id: pro-pfu-a01-prospectiva
 * Plan: temas/prospectiva/pensar-el-futuro/plan.md (PF1). Subtema: prospectiva-y-futuro.
 * Lo que confunde: creer que la prospectiva pronostica «lo que va a pasar» (un número, una fecha).
 * Formato: PREDICE Y REVELA (problema antes de la explicación): el estudiante responde a la
 * gerente con una dirección del precio → se abre el ABANICO de futuros y su respuesta queda
 * como una rama entre varias → ¿qué hace entonces la prospectiva? → autoexplicación del
 * abanico + ficha con contraejemplos (pronóstico, proyección, corazonada).
 * Fidelidad (regla 10): el abanico es fiel a Godet (2000): el futuro es «múltiple,
 * indeterminado y abierto» y «toda forma de predicción es una impostura» (citas extraídas en
 * el plan, §1). El eje vertical NO tiene cifras: el precio y las ramas son ilustrativos y se
 * dice en pantalla. Las causas de cada rama son genéricas (no se afirma ningún hecho real).
 * La definición de la ficha es paráfrasis de Noether de Godet (anticipación al servicio de la
 * acción), marcada como tal.
 * Colores (plan §6): cian = anticipación/futuro (el abanico); ámbar = la cooperativa
 * (la respuesta del estudiante). Coral solo para error. Sin mascota (no hay metáfora fiel).
 * Respaldo: problema antes de la explicación (Kapur, 2014); ejemplos y contraejemplos para un
 * concepto (Tennyson y Cocchiarella, 1986); autoexplicación con menú (Aleven y Koedinger,
 * 2002); señalización y coherencia (Mayer, 2009).
 * Movimiento: las ramas se dibujan desde «hoy» hacia 2035 (stroke-dashoffset, Baseline);
 * con prefers-reduced-motion aparecen sin trazo.
 */

export const PF1 = {
  id: "pro-pfu-a01-prospectiva",
  titulo: "Prospectiva no es predicción",
  etiqueta: "prospectiva/prospectiva",
};

/* Las cinco ramas del abanico (ilustrativas). y = altura final en 2035 dentro del dibujo. */
const RAMAS = [
  { k: "A", y: 22, dir: "sube", texto: "Sequías largas en zonas cafeteras: el precio sube mucho" },
  { k: "B", y: 62, dir: "sube", texto: "Más personas toman café en el mundo: sube" },
  { k: "C", y: 104, dir: "igual", texto: "Nada cambia de fondo: se mantiene" },
  { k: "D", y: 146, dir: "baja", texto: "Más países siembran café: baja" },
  { k: "E", y: 184, dir: "baja", texto: "Sobreoferta y una crisis económica: baja mucho" },
];
const HOY = { x: 150, y: 104 };
const DIRS = [
  { id: "sube", texto: "Va a subir" },
  { id: "igual", texto: "Se va a mantener igual" },
  { id: "baja", texto: "Va a bajar" },
];

function ALaVista({ children, espera = 60 }) {
  const ref = useRef(null);
  useEffect(() => {
    const suave = window.matchMedia?.("(prefers-reduced-motion: no-preference)").matches;
    const t = setTimeout(() => ref.current?.scrollIntoView({ block: "nearest", behavior: suave ? "smooth" : "auto" }), suave ? espera : 60);
    return () => clearTimeout(t);
  }, [espera]);
  return <div ref={ref} className="pc-a-la-vista pf-cierre">{children}</div>;
}

/* El dibujo: el pasado (2015–2025) y, si `abierto`, las cinco ramas hacia 2035. */
function Abanico({ eleccion, abierto }) {
  const pasado = "M20 120 C40 100 55 132 75 112 S105 92 120 114 S140 110 150 104";
  return (
    <figure className="pf-abanico" aria-label={abierto
      ? "Gráfica: el precio de los últimos años es una sola línea; desde hoy se abre en cinco caminos hacia 2035, del que sube mucho al que baja mucho."
      : "Gráfica: el precio de los últimos años, una sola línea que llega a hoy."}>
      <svg viewBox="0 0 320 220" role="img" aria-hidden="true">
        <line x1="14" y1="200" x2="306" y2="200" className="pf-eje" />
        <line x1="14" y1="10" x2="14" y2="200" className="pf-eje" />
        <text x="18" y="18" className="pf-rot">precio</text>
        <text x="20" y="214" className="pf-rot">2015</text>
        <text x="150" y="214" className="pf-rot" textAnchor="middle">hoy</text>
        <text x="306" y="214" className="pf-rot" textAnchor="end">2035</text>
        <line x1={HOY.x} y1="20" x2={HOY.x} y2="200" className="pf-hoy" />
        <path d={pasado} className="pf-pasado" />
        {abierto && RAMAS.map((r, i) => {
          const tuya = eleccion && r.dir === eleccion;
          return (
            <g key={r.k} className="pf-rama-g" data-tuya={tuya ? "1" : undefined}>
              <path d={`M${HOY.x} ${HOY.y} Q ${HOY.x + 70} ${HOY.y} 296 ${r.y}`} pathLength="1"
                className="pf-rama" style={{ animationDelay: `${i * 140}ms` }} />
              <circle cx="296" cy={r.y} r="10" className="pf-nodo" style={{ animationDelay: `${i * 140 + 500}ms` }} />
              <text x="296" y={r.y + 4} textAnchor="middle" className="pf-letra" style={{ animationDelay: `${i * 140 + 500}ms` }}>{r.k}</text>
            </g>
          );
        })}
        {!abierto && eleccion && (
          <path d={`M${HOY.x} ${HOY.y} L 230 ${eleccion === "sube" ? 60 : eleccion === "baja" ? 150 : HOY.y}`} className="pf-tuya" markerEnd="url(#pf-punta)" />
        )}
        <defs>
          <marker id="pf-punta" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
            <path d="M0 0 L10 5 L0 10 z" className="pf-punta" />
          </marker>
        </defs>
      </svg>
      <figcaption className="pc-texto-2">Dibujo ilustrativo: sin cifras reales.</figcaption>
    </figure>
  );
}

/* P1 · El problema antes de la explicación. */
function P1({ listo }) {
  const [d, setD] = useState(null);
  return (
    <div className="pf-col">
      <p className="pc-contexto">Eres analista de la Cooperativa Cafetera Altomira (inventada). La gerente te pide un dato para el plan de 2035: el precio que recibe el caficultor, sin contar la inflación.</p>
      <p className="pc-pregunta">«¿Qué va a pasar con el precio del café de aquí a 2035?»</p>
      <p className="pc-texto-2">Responde con tu intuición: aquí no se califica.</p>
      <div className="pc-opciones" role="group" aria-label="Tu respuesta a la gerente">
        {DIRS.map((o) => (
          <button key={o.id} type="button" className="pc-opcion" aria-pressed={d === o.id}
            onClick={() => { setD(o.id); sessionStorage.setItem("pf1-dir", o.id); listo(); }}>{o.texto}</button>
        ))}
      </div>
      {d && <ALaVista><Abanico eleccion={d} abierto={false} /><p className="pc-texto-2">Esta es tu flecha desde hoy. Pulsa «Siguiente» para comprobarla.</p></ALaVista>}
    </div>
  );
}

/* P2 · Se revela el abanico. */
function P2({ listo }) {
  const d = typeof sessionStorage !== "undefined" ? sessionStorage.getItem("pf1-dir") : null;
  const [abierto, setAbierto] = useState(false);
  const tuyas = RAMAS.filter((r) => r.dir === d).map((r) => r.k).join(" y ");
  return (
    <div className="pf-col">
      <Abanico eleccion={d} abierto={abierto} />
      {!abierto && (
        <button type="button" className="pc-boton" onClick={() => { setAbierto(true); listo(); }}>Abrir el abanico de 2035</button>
      )}
      {abierto && (
        <ALaVista espera={1500}>
          <ul className="pf-ramas" aria-label="Los cinco caminos del dibujo">
            {RAMAS.map((r) => (
              <li key={r.k} data-tuya={r.dir === d ? "1" : undefined}><b>{r.k}</b><span>{r.texto}</span></li>
            ))}
          </ul>
          <Banda tipo="casi">{tuyas ? `Tu respuesta coincide con ${tuyas}, pero los demás caminos también pueden pasar. ` : ""}Cada camino depende de cosas que aún no han pasado. Cuanto más lejos, más se abre el abanico: nadie puede dar un número seguro.</Banda>
        </ALaVista>
      )}
    </div>
  );
}

/* P3 · Entonces, ¿qué hace la prospectiva? */
const OPC_P3 = [
  { texto: "Calcula con los datos de los últimos años el precio de 2035 y planea con esa cifra.", devolucion: "Eso es una proyección: supone que 2035 copia el pasado. Si pasa A, D o E, la cooperativa queda desarmada." },
  { texto: "Imagina distintos futuros del precio y prepara qué haría la cooperativa ante cada uno.", bien: true, devolucion: "Exacto. La prospectiva no adivina el número: anticipa los futuros posibles para decidir hoy qué hacer." },
  { texto: "Pregunta a varios expertos y promedia sus cifras para tener un precio confiable.", devolucion: "Los expertos ayudan a ver futuros posibles, pero su promedio sigue siendo un solo número: el futuro es múltiple." },
];
function P3({ listo }) {
  return (
    <div className="pf-col">
      <p className="pc-contexto">La gerente insiste en un solo número. Tú propones hacer un estudio de prospectiva.</p>
      <Autoexplicacion pregunta="¿Qué hace un estudio de prospectiva con su pregunta?" opciones={OPC_P3} onBien={listo} />
    </div>
  );
}

/* P4 · La idea en una frase + autoexplicación + ficha. */
const OPC_P4 = [
  { texto: "Hasta 2035 pueden pasar más sucesos y decisiones que cambien el rumbo del precio.", bien: true, devolucion: "Eso es. Por eso la prospectiva prepara opciones en vez de apostar a un solo número." },
  { texto: "Sobre 2035 hay menos datos históricos que sobre el año próximo.", devolucion: "No hay datos de ningún año futuro, tampoco del próximo. La diferencia es cuánto puede pasar en el camino." },
  { texto: "En 2035 el café será un producto más inestable que hoy.", devolucion: "Nada dice eso: el abanico mide lo que no sabemos de hoy a 2035, no cómo se comportará el café entonces." },
];
function P4({ listo }) {
  return (
    <div className="pf-col">
      <div className="pc-pizarra pf-frase">
        <p className="pc-texto"><b className="t-lin">La prospectiva no adivina el futuro:</b> explora los futuros posibles para decidir hoy.</p>
        <p className="pc-texto-2">Godet (2000): «El futuro no está escrito sino que queda por hacer».</p>
      </div>
      <FichaTexto
        titulo="Prospectiva"
        definicion="Anticipación al servicio de la acción: explorar los futuros posibles y deseables para decidir en el presente."
        fuente="Paráfrasis de Godet (2000), La caja de herramientas de la prospectiva estratégica."
        ejemplos={[
          { texto: "Altomira dibuja tres futuros del precio y decide qué haría en cada uno.", nota: "Explora y prepara la acción." },
        ]}
        contraejemplos={[
          { texto: "«En 2035 la libra costará tal cifra».", nota: "Pronóstico: un solo número." },
          { texto: "Prolongar la línea de los últimos 10 años.", nota: "Proyección: el futuro como copia del pasado." },
          { texto: "Confiar en la corazonada de la gerente.", nota: "Adivinación: sin método." },
        ]}
      />
      <Autoexplicacion pregunta="¿Por qué el abanico es más ancho en 2035 que el año próximo?" opciones={OPC_P4} onBien={listo} />
    </div>
  );
}

export default function PF1Prospectiva({ onFin, claro }) {
  return (
    <Aprender
      rotulo="Prospectiva · PF1"
      titulo={PF1.titulo}
      etiqueta={PF1.etiqueta}
      claro={claro}
      onFin={onFin}
      pantallas={[
        { C: P1, titulo: "¿Cuánto costará el café en 2035?" },
        { C: P2, titulo: "El abanico de futuros" },
        { C: P3, titulo: "¿Qué hace la prospectiva?" },
        { C: P4, titulo: "Prospectiva no es predicción" },
      ]}
    />
  );
}
