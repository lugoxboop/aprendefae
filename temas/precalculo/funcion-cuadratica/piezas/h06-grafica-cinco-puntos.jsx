/*
 * pc-fc-h06 · GRAFICA CON CINCO PUNTOS (Gen) — C6 graficar a mano. Medio, 25 FP.
 *
 * Ingenio: el comité pide para el informe la gráfica del costo hecha a mano, con solo
 * cinco puntos bien elegidos. En la cuadrícula hay UN punto que se arrastra (o se mueve con
 * las flechas); el coordinador lo lleva, en orden, al vértice, al corte con el eje y, a su
 * punto espejo, y a los dos cortes con el eje x. Cada punto acertado queda clavado con su
 * rótulo; al clavar el vértice aparece el eje de simetría a guiones rosa, y el punto
 * espejo se une al corte con y con un puente punteado que cruza el eje (regla 7 del plan:
 * el espejo SALTA al otro lado). Con los cinco, la parábola se traza por ellos.
 * Dos curvas: f abre hacia arriba, g hacia abajo (dificultad progresiva).
 * Errores del plan: calcular puntos sin orden (aquí el orden lo da la secuencia); no usar la
 * simetría para el espejo (retro del paso E); signo de h; corte con y fuera del eje y.
 * Respaldo: andamiaje por pasos que luego se retira en el Aprender (Renkl y Atkinson,
 * 2003); manipulación directa con retro inmediata (principio de interactividad, Mayer).
 */
import { useState } from "react";
import BarraAccion from "../../../../src/materias/BarraAccion.jsx";
import Formula from "../../../../src/mate/Formula.jsx";
import { BotonSeguir, CF, CSS_DG, CSS_EA, CSS_FC, CSS_FL, CSS_OF, CSS_PR, Escena, Pizarra, Portada, Progreso, RetroOF, Teo, cortesX, cuad, texCuad, useRonda, vertice } from "./comun/parabolas.jsx";

const m = (v) => String(v).replace("-", "−");
const VISTA = { x: [-2, 5], y: [-2, 5] };
const INICIO = { x: 5, y: 5 };
export const CURVAS = [
  { id: "f", nombre: "costo de la imprenta", q: { a: 1, b: -4, c: 3 } },
  { id: "g", nombre: "ingreso de la feria", q: { a: -1, b: 2, c: 3 } },
];
const PASOS = [
  { id: "v", consigna: "Arrastra el punto al vértice.", rotulo: "V" },
  { id: "y", consigna: "Arrastra el punto al corte con el eje y.", rotulo: "C" },
  { id: "e", consigna: "Ahora el espejo del corte con y.", rotulo: "E" },
  { id: "x1", consigna: "Lleva el punto a un corte con el eje x.", rotulo: "R₁" },
  { id: "x2", consigna: "Y al otro corte con el eje x.", rotulo: "R₂" },
];

/* La meta de cada paso y la retro según dónde quedó el punto. */
function revisar(paso, q, p, clavados) {
  const { h, k } = vertice(q); const f = cuad(q); const r = cortesX(q);
  const ya = (pt) => clavados.some((c) => c.x === pt.x && c.y === pt.y);
  switch (paso) {
    case "v":
      if (p.x === h && p.y === k) return { ok: true, texto: `h = −b/(2a) = ${h}; k = f(${h}) = ${k}.` };
      if (p.x === -h && h !== 0) return { texto: `Signo de h: −(${q.b})/(2 · ${q.a}) = ${h}.` };
      if (p.x === h) return { texto: `x = ${h} bien; la altura es k = f(${h}).` };
      return { texto: "Vértice: h = −b/(2a); luego k = f(h)." };
    case "y":
      if (p.x === 0 && p.y === q.c) return { ok: true, texto: `En x = 0 queda f(0) = c = ${q.c}.` };
      if (p.x !== 0) return { texto: "El corte con el eje y está sobre el eje y: x = 0." };
      return { texto: "En x = 0 todo se anula menos c: f(0) = c." };
    case "e":
      if (p.x === 2 * h && p.y === q.c) return { ok: true, texto: `Misma altura, al otro lado del eje x = ${h}: (${2 * h}, ${q.c}).` };
      if (p.y !== q.c) return { texto: "El espejo queda a la misma altura que el corte con y." };
      return { texto: `Mismo y, a la misma distancia del eje x = ${h}, del otro lado.` };
    default: {
      if (p.y !== 0) return { texto: "Un corte con el eje x tiene y = 0." };
      if (!r.includes(p.x)) return { texto: `f(${p.x}) = ${f(p.x)}, no 0: ahí no corta.` };
      if (ya(p)) return { texto: "Ese corte ya está; el otro queda simétrico al eje." };
      return { ok: true, texto: `f(${p.x}) = 0: corte en (${p.x}, 0).` };
    }
  }
}

const CSS = `
.h06-hoja { padding: 10px 12px; border-radius: 12px; background: #232733; border: 1px solid #3A3F49; flex: 1; min-width: 0; margin-bottom: 16px; }
.h06-hoja p { margin: 0; font: 600 14px/1.3 Geist, Inter, sans-serif; color: #B6BBC5; }
.h06-hoja .fc-ec { text-align: left; font-size: 19px; padding: 2px 0 0; white-space: nowrap; }
.h06-lista { display: flex; flex-wrap: wrap; gap: 6px; justify-content: center; margin: 8px 0 0; padding: 0; list-style: none; }
.h06-lista li { min-width: 38px; padding: 4px 6px; border-radius: 8px; border: 1.5px dashed #3A3F49; text-align: center; font: 700 13px/1.2 "Geist Mono", monospace; color: #8E94A0; }
.h06-lista li[data-estado="ya"] { border-style: solid; border-color: #4FC2B2; color: #4FC2B2; }
.h06-lista li[data-estado="ahora"] { border-style: solid; border-color: #6F86FF; color: #F4F5F7; }
.h06-donde { margin: 6px 0 0; text-align: center; font: 600 14px/1.3 "Geist Mono", monospace; color: #B6BBC5; }
`;

export default function H06GraficaCincoPuntos({ pieza, terminar, onFallo }) {
  const id = pieza?.id ?? "pc-fc-h06-grafica-cinco-puntos";
  const [empezado, setEmpezado] = useState(false);
  const total = CURVAS.length * PASOS.length;
  const ronda = useRonda(total, terminar);
  const cv = CURVAS[Math.floor(ronda.paso / PASOS.length)];
  const pa = PASOS[ronda.paso % PASOS.length];
  const [punto, setPunto] = useState(INICIO);
  const [clavados, setClavados] = useState([]);
  const [retro, setRetro] = useState(null);
  const [fallos, setFallos] = useState(0);
  const css = CSS_EA + CSS_PR + CSS_DG + CSS_FL + CSS_FC + CSS;

  if (!empezado) {
    return (
      <Portada id={id} css={css} onEmpezar={() => setEmpezado(true)}
        escena={<Escena izq={{ id: "papel-milimetrado", alto: 84 }} mascota={<Teo tamano={160} style={{ flex: "none", margin: "0 -4px" }} />} der={{ id: "regla-madera", alto: 40 }} alto={214} />}
        papel="coordinador de logística de la delegación"
        contexto="El comité pide para el informe dos gráficas hechas a mano, cada una con solo cinco puntos bien elegidos."
        reto="Arrastra el punto a cada lugar clave de la parábola." />
    );
  }
  const { h } = vertice(cv.q);
  const ultimoDeCurva = ronda.paso % PASOS.length === PASOS.length - 1;
  function comprobar() {
    if (ronda.resuelto) return;
    const r = revisar(pa.id, cv.q, punto, clavados);
    if (r.ok) {
      setClavados((c) => [...c, { ...punto, rotulo: pa.rotulo, paso: pa.id }]);
      setRetro({ estado: "bien", texto: r.texto });
      ronda.anotar(`${cv.id}-${pa.id}`, fallos === 0, `(${punto.x}, ${punto.y})`);
      return;
    }
    setFallos((f) => f + 1); onFallo?.({ item: `${cv.id}-${pa.id}` });
    setRetro({ estado: "mal", texto: r.texto });
  }
  function seguir() {
    if (ultimoDeCurva) setClavados([]);
    setPunto(INICIO); setRetro(null); setFallos(0); ronda.seguir();
  }
  const conEje = clavados.some((c) => c.paso === "v");
  const espejo = clavados.find((c) => c.paso === "e");
  const completa = clavados.length === PASOS.length;
  const puntos = [
    ...clavados.map((c) => ({ id: c.paso, x: c.x, y: c.y, color: c.paso === "v" ? "k" : c.paso === "x1" || c.paso === "x2" ? "e" : "s", etiqueta: c.rotulo, dx: c.paso === "x1" || c.paso === "x2" ? -20 : 8, dy: c.paso === "v" && cv.q.a > 0 ? 18 : -10 })),
    ...(!ronda.resuelto ? [{ id: "mov", x: punto.x, y: punto.y, color: "#6F86FF", nombre: "Punto que se arrastra" }] : []),
  ];

  return (
    <div className="of" data-pieza={id}>
      <style>{CSS_OF}{css}</style>
      <Progreso total={total} resultados={ronda.resultados} />
      <Escena mascota={<Teo tamano={66} animo={completa ? "feliz" : "tranquila"} style={{ flex: "none" }} />} alto={112} style={{ justifyContent: "flex-start" }}>
        <div className="h06-hoja of-cae" key={cv.id} data-escena>
          <p className="of-rotulo" style={{ margin: 0 }}>Gráfica {CURVAS.indexOf(cv) + 1} de {CURVAS.length}</p>
          <p>La curva del {cv.nombre}</p>
          <div className="fc-ec"><Formula tex={texCuad(cv.q)} /></div>
        </div>
      </Escena>
      <Pizarra x={VISTA.x} y={VISTA.y} marcas={1} alto={300} igual titulo={`Cuadrícula de la curva del ${cv.nombre}; el punto azul se arrastra con el dedo o con las flechas`}
        arrastrables={!ronda.resuelto ? ["mov"] : []} onMover={(_, p) => { setPunto(p); setRetro(null); }} puntos={puntos}
        curvas={completa ? [{ f: cuad(cv.q), color: "s" }] : []}
        segmentos={[
          ...(conEje ? [{ x1: h, y1: VISTA.y[0], x2: h, y2: VISTA.y[1], color: "p", guion: true, ancho: 2 }] : []),
          ...(espejo ? [{ x1: 0, y1: cv.q.c, x2: espejo.x, y2: espejo.y, color: CF.h, guion: true, ancho: 2}] : []),
        ]} />
      <ol className="h06-lista" aria-label="Los cinco puntos">
        {PASOS.map((p, k) => { const c = clavados.find((d) => d.paso === p.id); return <li key={p.id} data-estado={c ? "ya" : k === ronda.paso % PASOS.length ? "ahora" : undefined}>{p.rotulo}{c && <><br />({m(c.x)}, {m(c.y)})</>}</li>; })}
      </ol>
      {!ronda.resuelto && <p className="h06-donde" aria-live="polite">Tu punto: ({m(punto.x)}, {m(punto.y)})</p>}
      <h2 className="of-consigna">{pa.consigna}</h2>
      <RetroOF estado={retro?.estado}>{retro?.texto}</RetroOF>
      {!ronda.resuelto && <BarraAccion><button type="button" className="of-boton of-boton--primario" onClick={comprobar} data-comprobar>Comprobar</button></BarraAccion>}
      <BotonSeguir ronda={{ ...ronda, seguir }} />
    </div>
  );
}
