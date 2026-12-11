/*
 * pc-fl-h11 · RESUELVE EL SISTEMA (Gen) — L12 a L14 sistemas 2 × 2. Medio, 25 FP.
 *
 * Ingenio: dos condiciones de la logística a la vez (dos ecuaciones). El coordinador
 * escribe el par (x, y) que cumple las DOS. Tras cada intento leído, la pizarra dibuja las
 * dos rectas y SU punto: se ve si cae en el cruce o solo sobre una recta. Al acertar, el
 * cruce se marca en ámbar y el gato prueba el par en las dos ecuaciones. El último sistema
 * no tiene par: se elige cuántas soluciones hay y se ven las dos paralelas.
 * Errores del plan: E-L12 (responder solo x; lo detecta el revisor del par), probar el par
 * en una sola ecuación (s1: (3, 0) cumple solo la primera), par al revés (s3), «siempre
 * hay una solución» (s6).
 * Progresión: probar con el cruce a la vista de las ecuaciones → sustitución → eliminación
 * directa → igualación → eliminación multiplicando → sin solución.
 * Respaldo: problema antes de la explicación (Kapur, 2014: s1); varias representaciones
 * enlazadas, ecuación y gráfica con el mismo color por recta (Ainsworth, 2006).
 */
import { useState } from "react";
import Formula from "../../../../src/mate/Formula.jsx";
import { BotonSeguir, CSS_DG, CSS_EA, CSS_FL, CSS_OF, CSS_PR, Elige, Escena, Gato, Pizarra, Portada, PreguntaPar, Progreso, RetroOF, Teo, barajar, useRonda } from "./comun/rectas.jsx";

/* Cada ecuación: tex y la recta que dibuja ({ m, b }) y la función que la prueba. */
export const SISTEMAS = [
  { id: "s1", titulo: "Sillas y mesas", metodo: "prueba", e1: { tex: "x + y = 3", m: -1, b: 3, f: (x, y) => x + y === 3 }, e2: { tex: "x - y = 1", m: 1, b: -1, f: (x, y) => x - y === 1 }, sol: [2, 1],
    tipicos: [{ x: 3, y: 0, retro: "(3, 0) cumple x + y = 3, pero 3 − 0 = 3, no 1." }, { x: 1, y: 2, retro: "1 + 2 = 3 sí; 1 − 2 = −1, no 1." }], bien: "2 + 1 = 3 y 2 − 1 = 1: (2, 1) cumple las dos." },
  { id: "s2", titulo: "Dos tarifas", metodo: "sustitución", e1: { tex: "y = 2x - 1", m: 2, b: -1 }, e2: { tex: "3x + y = 9", m: -3, b: 9 }, sol: [2, 3],
    tipicos: [{ x: 2, y: 1, retro: "x = 2 bien; y sale de y = 2(2) − 1 = 3." }], bien: "3x + (2x − 1) = 9 → x = 2; y = 3." },
  { id: "s3", titulo: "Folletos y carpetas", metodo: "eliminación", e1: { tex: "2x + 3y = 12", m: -2 / 3, b: 4 }, e2: { tex: "2x - y = 4", m: 2, b: -4 }, sol: [3, 2],
    tipicos: [{ x: 3, y: 6, retro: "Restando: 4y = 8, y = 2 (no 6)." }], bien: "Restando: 4y = 8, y = 2; 2x − 2 = 4, x = 3." },
  { id: "s4", titulo: "Dos buses", metodo: "igualación", e1: { tex: "y = x + 4", m: 1, b: 4 }, e2: { tex: "y = -2x + 1", m: -2, b: 1 }, sol: [-1, 3],
    tipicos: [{ x: 1, y: 5, retro: "x + 4 = −2x + 1 → 3x = −3: x = −1." }], bien: "x + 4 = −2x + 1 → x = −1; y = 3." },
  { id: "s5", titulo: "Bonos de transporte", metodo: "eliminación", e1: { tex: "3x + 2y = 7", m: -1.5, b: 3.5 }, e2: { tex: "x - 4y = -7", m: 0.25, b: 1.75 }, sol: [1, 2],
    tipicos: [{ x: 1, y: 1, retro: "x = 1 bien: 1 − 4y = −7 da y = 2." }, { x: 7, y: 0, retro: "Multiplica TODA la primera por 2: 6x + 4y = 14." }], bien: "(×2) 6x + 4y = 14; sumando, 7x = 7: x = 1, y = 2." },
];
export const SIN_SOLUCION = { id: "s6", titulo: "Dos ofertas raras", e1: { tex: "x + y = 3", m: -1, b: 3 }, e2: { tex: "2x + 2y = 8", m: -1, b: 4 }, correcta: "ninguna",
  opciones: [
    { id: "ninguna", texto: "Ninguna solución", retro: "Divide la segunda entre 2: x + y = 4. No puede valer 3 y 4: paralelas." },
    { id: "una", texto: "Una solución", retro: "Prueba eliminar: queda 0 = 2. Imposible: no se cruzan." },
    { id: "infinitas", texto: "Infinitas soluciones", retro: "Serían la misma recta, pero x + y = 3 y x + y = 4 no." },
  ] };

const CSS = `
.h11-ecs { display: grid; gap: 6px; }
.h11-ec { display: flex; align-items: center; gap: 10px; padding: 8px 12px; border-radius: 10px; background: #F6F1E7; color: #1c2a5c; font-size: 20px; border-left: 6px solid; }
.h11-ec .katex { color: #1c2a5c; }
.h11-ec[data-r="2"] { border-left-style: dashed; }
.h11-ec small { font: 700 11px/1.2 "Geist Mono", monospace; letter-spacing: .06em; text-transform: uppercase; color: #565C66; }
.h11-metodo { font: 600 13px/1.3 "Geist Mono", monospace; color: #B6BBC5; }
`;

const fmt = (v) => (Number.isInteger(v) ? String(v) : String(Math.round(v * 100) / 100).replace(".", ",")).replace("-", "−");

export default function H11Resuelve({ pieza, terminar, onFallo }) {
  const id = pieza?.id ?? "pc-fl-h11-resuelve";
  const [empezado, setEmpezado] = useState(false);
  const todos = [...SISTEMAS, SIN_SOLUCION];
  const ronda = useRonda(todos.length, terminar);
  const s = todos[ronda.paso];
  const [intento, setIntento] = useState(null);
  const [ops] = useState(() => barajar(SIN_SOLUCION.opciones));

  if (!empezado) {
    return (
      <Portada id={id} css={CSS_EA + CSS_PR + CSS_DG + CSS_FL + CSS} onEmpezar={() => setEmpezado(true)}
        escena={<Escena izq={{ id: "estacion-tranvia", alto: 80 }} mascota={<Teo tamano={160} style={{ flex: "none", margin: "0 -4px" }} />} der={{ id: "camion-cafe", alto: 70 }} alto={214} />}
        papel="coordinador de logística de la delegación"
        contexto="Teo trae dos condiciones a la vez. La solución es el par (x, y) que cumple las dos: el punto donde se cruzan las rectas."
        reto="Escribe el par que cumple las dos ecuaciones." />
    );
  }
  const esPar = !!s.sol;
  const ver = ronda.resuelto || intento;
  function seguir() { setIntento(null); ronda.seguir(); }
  const puntos = [
    ...(intento && !ronda.resuelto ? [{ id: "i", x: intento.x, y: intento.y, color: "#F28B6A", etiqueta: `tu par (${fmt(intento.x)}, ${fmt(intento.y)})`, dx: 8, dy: -10 }] : []),
    ...(ronda.resuelto && esPar ? [{ id: "c", x: s.sol[0], y: s.sol[1], color: "k", etiqueta: `(${fmt(s.sol[0])}, ${fmt(s.sol[1])})`, dx: 10, dy: -12 }] : []),
  ];

  return (
    <div className="of" data-pieza={id}>
      <style>{CSS_OF}{CSS_EA}{CSS_PR}{CSS_DG}{CSS_FL}{CSS}</style>
      <Progreso total={todos.length} resultados={ronda.resultados} />
      <p className="of-rotulo" style={{ margin: "2px 2px 6px" }}>Sistema {ronda.paso + 1} · {s.titulo} {s.metodo && s.metodo !== "prueba" && <span className="h11-metodo">· sugerencia: {s.metodo}</span>}</p>
      <div className="h11-ecs of-cae" key={s.id} data-escena>
        <div className="h11-ec" data-r="1" style={{ borderColor: "#4FC9E0" }}><small>1</small><Formula tex={s.e1.tex} /></div>
        <div className="h11-ec" data-r="2" style={{ borderColor: "#B9A4FF" }}><small>2</small><Formula tex={s.e2.tex} /></div>
      </div>
      {ver && (
        <div style={{ marginTop: 8 }}>
          <Pizarra x={[-5, 5]} y={[-5, 6]} igual alto={240} titulo="Las dos rectas del sistema" rectas={[{ m: s.e1.m, b: s.e1.b, color: "e" }, { m: s.e2.m, b: s.e2.b, color: "s", guion: true }]} puntos={puntos}
            leyenda={[{ texto: "ecuación 1", color: "#4FC9E0" }, { texto: "ecuación 2", color: "#B9A4FF", guion: true }]} />
        </div>
      )}
      {esPar && !ronda.resuelto && (
        <>
          <h2 className="of-consigna">¿Qué par (x, y) cumple las dos?</h2>
          <PreguntaPar key={"q" + s.id} x={s.sol[0]} y={s.sol[1]} tipicos={s.tipicos} retroBien={s.bien} onIntento={setIntento}
            onResuelta={({ ok, respuesta }) => ronda.anotar(s.id, ok, respuesta)} onFallo={() => onFallo?.({ item: s.id })} />
        </>
      )}
      {esPar && ronda.resuelto && (
        <>
          <RetroOF estado="bien">{s.bien}</RetroOF>
          <div className="ea-comprueba of-cae" data-comprueba>
            <Gato tamano={74} animo="feliz" />
            <div>
              <p className="of-rotulo" style={{ marginBottom: 4 }}>El gato prueba ({fmt(s.sol[0])}, {fmt(s.sol[1])}) en las dos</p>
              <div style={{ fontSize: 17 }}><Formula tex={`${s.e1.tex.replace(/x/g, `(${s.sol[0]})`).replace(/y/g, `(${s.sol[1]})`)}\\ \\checkmark`} /></div>
              <div style={{ fontSize: 17 }}><Formula tex={`${s.e2.tex.replace(/x/g, `(${s.sol[0]})`).replace(/y/g, `(${s.sol[1]})`)}\\ \\checkmark`} /></div>
            </div>
          </div>
        </>
      )}
      {!esPar && (
        <>
          {!ronda.resuelto && <h2 className="of-consigna">¿Cuántas soluciones tiene este sistema?</h2>}
          <Elige key={"e" + s.id} etiqueta="Cuántas soluciones" correcta={s.correcta} opciones={ops}
            onResuelta={({ ok, eleccion }) => { setIntento(null); ronda.anotar(s.id, ok, eleccion); }} onFallo={() => onFallo?.({ item: s.id })} />
        </>
      )}
      <BotonSeguir ronda={{ ...ronda, seguir }} />
    </div>
  );
}
