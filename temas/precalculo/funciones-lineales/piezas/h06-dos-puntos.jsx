/*
 * pc-fl-h06 · DE DOS PUNTOS A y = mx + b (Gen) — L6 ecuaciones de la recta y L7 función
 * lineal. Medio, 25 FP.
 *
 * Ingenio: Teo trae dos datos de una tarifa (dos puntos). El coordinador escribe la recta
 * en la forma que quiera (punto-pendiente, pendiente-intersección o general: el revisor
 * las acepta todas, plan decisión 3). Cada intento se DIBUJA en la pizarra a guiones
 * coral: se ve si pasa o no por los dos puntos. Al acertar, la recta queda en violeta, la
 * intersección b en ámbar sobre el eje y y la pendiente m en rosa.
 * Errores del plan: tomar −b o un punto cualquiera como b (r2); pendiente al revés (r3);
 * «toda recta pasa por el origen» (r4, modelo con costo fijo); horizontal escrita como
 * x = b (r5).
 * Progresión: b se ve en el eje → hay que calcular b → pendiente fraccionaria → modelo de
 * costo de la imprenta → horizontal.
 * Respaldo: respuesta abierta con revisor por equivalencia (M1 de la skill); ver la
 * propia respuesta graficada da retroalimentación informativa, no solo «mal» (Shute, 2008).
 */
import { useState } from "react";
import Formula from "../../../../src/mate/Formula.jsx";
import { BotonSeguir, CSS_DG, CSS_EA, CSS_FL, CSS_OF, CSS_PR, Escena, Pizarra, Portada, PreguntaRecta, Progreso, RetroOF, Teo, useRonda } from "./comun/rectas.jsx";

export const PARES = [
  { id: "r1", titulo: "Tarifa del taxi", P: [0, 3], Q: [2, 7], m: 2, b: 3, vista: { x: [-5, 5], y: [-2, 8] },
    texto: "Sin recorrer, el taxi marca 3; con 2 km, marca 7.", tipicos: [{ m: 4, retro: "Subida 4 en avance 2: m = 4/2 = 2." }, { m: 2, b: 0, retro: "Falta b: en x = 0 vale 3, no 0." }],
    bien: "m = 2 y b = 3: y = 2x + 3." },
  { id: "r2", titulo: "Folletos en bodega", P: [1, 5], Q: [3, 1], m: -2, b: 7, vista: { x: [-2, 6], y: [-1, 8] },
    texto: "El día 1 quedan 5 cajas de folletos; el día 3 quedan 1.", tipicos: [{ m: 2, retro: "La recta baja: subida −4 en avance 2, m = −2." }, { m: -2, b: 5, retro: "(1, 5) no está en el eje y: b no es 5." }, { m: -2, b: -7, retro: "Revisa el signo de b: 5 = −2(1) + b da b = 7." }],
    bien: "m = −2; 5 = −2(1) + b, b = 7: y = −2x + 7." },
  { id: "r3", titulo: "Cambio de moneda", P: [-2, 1], Q: [4, 4], m: 1 / 2, b: 2, vista: { x: [-4, 6], y: [-2, 6] },
    texto: "Dos lecturas de la casa de cambio: (−2, 1) y (4, 4).", tipicos: [{ m: 2, retro: "Al revés: subida 3 sobre avance 6 = 1/2." }, { m: 1 / 2, b: 1, retro: "Con x = 0 no vale 1: b = 1 − ½(−2) = 2." }],
    bien: "m = 3/6 = 1/2 y b = 2: y = x/2 + 2." },
  { id: "r4", titulo: "La imprenta", P: [10, 40], Q: [25, 70], m: 2, b: 20, vista: { x: [0, 30], y: [0, 80] }, marcas: 5, marcasY: 10,
    texto: "10 ejemplares cuestan 40 mil; 25 cuestan 70 mil. x: ejemplares, y: costo.", tipicos: [{ m: 4, b: 0, retro: "No pasa por el origen: hay un costo fijo." }, { m: 2, b: 0, retro: "m = 2 va bien, pero hay costo fijo: b = 20." }, { m: 1 / 2, retro: "Al revés: subida 30 sobre avance 15 = 2." }],
    bien: "m = 30/15 = 2 y b = 20: y = 2x + 20." },
  { id: "r5", titulo: "Cuota plana del salón", P: [-3, 2], Q: [1, 2], m: 0, b: 2, vista: { x: [-5, 5], y: [-3, 5] },
    texto: "Por 3 horas menos o 1 hora más, el salón cobra lo mismo: (−3, 2) y (1, 2).", tipicos: [{ vertical: 2, retro: "x = 2 es vertical. Aquí y vale siempre 2: y = 2." }, { vertical: -3, retro: "Es horizontal: y no cambia. Se escribe y = 2." }],
    bien: "Subida 0: m = 0. La recta es y = 2." },
];

const CSS = `
.h06-dato { margin: 0 0 6px; padding: 8px 10px; border-radius: 10px; background: #F6F1E7; color: #1c2a5c; font: 600 15px/1.4 Geist, Inter, sans-serif; }
.h06-mb { display: flex; justify-content: center; gap: 14px; font-size: 18px; padding: 2px 4px 6px; flex-wrap: wrap; }
`;

const fmt = (v) => (Number.isInteger(v) ? String(v) : String(Math.round(v * 100) / 100).replace(".", ",")).replace("-", "−");

export default function H06DosPuntos({ pieza, terminar, onFallo }) {
  const id = pieza?.id ?? "pc-fl-h06-dos-puntos";
  const [empezado, setEmpezado] = useState(false);
  const ronda = useRonda(PARES.length, terminar);
  const p = PARES[ronda.paso];
  const [suya, setSuya] = useState(null);

  if (!empezado) {
    return (
      <Portada id={id} css={CSS_EA + CSS_PR + CSS_DG + CSS_FL + CSS} onEmpezar={() => setEmpezado(true)}
        escena={<Escena izq={{ id: "papel-milimetrado", alto: 96 }} mascota={<Teo tamano={160} style={{ flex: "none", margin: "0 -4px" }} />} der={{ id: "tranvia", alto: 64 }} alto={214} />}
        papel="coordinador de logística de la delegación"
        contexto="Dos puntos bastan para una recta: con ellos sale la pendiente m, y con un punto, b. Cualquier forma de la ecuación vale."
        reto="Escribe la ecuación de la recta." />
    );
  }
  function seguir() { setSuya(null); ronda.seguir(); }
  const { x: vx, y: vy } = p.vista;
  const rectas = [
    ...(suya && !suya.ok && !ronda.resuelto ? [{ m: suya.m, b: suya.b, color: "#F28B6A", guion: true, ancho: 2.5 }] : []),
    ...(ronda.resuelto ? [{ m: p.m, b: p.b, color: "s", ancho: 3 }] : []),
  ];
  const puntos = [
    { id: "P", x: p.P[0], y: p.P[1], color: "e", etiqueta: `(${fmt(p.P[0])}, ${fmt(p.P[1])})`, dx: 8, dy: p.m < 0 ? -12 : 20 },
    { id: "Q", x: p.Q[0], y: p.Q[1], color: "e", etiqueta: `(${fmt(p.Q[0])}, ${fmt(p.Q[1])})`, dx: p.Q[0] > vx[1] - (vx[1] - vx[0]) * 0.25 ? -60 : 10, dy: -14 },
    ...(ronda.resuelto && vx[0] <= 0 ? [{ id: "b", x: 0, y: p.b, color: "k", etiqueta: `b = ${fmt(p.b)}`, dx: 10, dy: 22 }] : []),
  ];

  return (
    <div className="of" data-pieza={id}>
      <style>{CSS_OF}{CSS_EA}{CSS_PR}{CSS_DG}{CSS_FL}{CSS}</style>
      <Progreso total={PARES.length} resultados={ronda.resultados} />
      <p className="of-rotulo" style={{ margin: "2px 2px 6px" }}>Tarifa {ronda.paso + 1} · {p.titulo} <span style={{ textTransform: "none", letterSpacing: 0 }}>(cifras inventadas)</span></p>
      <p className="h06-dato of-cae" key={p.id}>{p.texto}</p>
      <Pizarra x={vx} y={vy} marcas={p.marcas ?? 1} marcasY={p.marcasY} igual={!p.marcas} alto={250} titulo={`Los puntos (${p.P.join(", ")}) y (${p.Q.join(", ")})`}
        rectas={rectas} puntos={puntos}
        leyenda={suya && !suya.ok && !ronda.resuelto ? [{ texto: "tu recta", color: "#F28B6A", guion: true }] : ronda.resuelto ? [{ texto: "la recta", color: "#B9A4FF" }, { texto: "b", color: "#F2C14E" }] : null}>
        {ronda.resuelto && <div className="h06-mb"><Formula tex={`y = \\textcolor{#F592CF}{${fmt(p.m) === "0" ? "0" : p.m === 0.5 ? "\\tfrac{1}{2}" : fmt(p.m).replace("−", "-")}}x + \\textcolor{#F2C14E}{${fmt(p.b)}}`} /></div>}
      </Pizarra>
      {!ronda.resuelto && (
        <>
          <h2 className="of-consigna">¿Cuál es la ecuación de esta recta?</h2>
          <PreguntaRecta key={p.id} m={p.m} b={p.b} tipicos={p.tipicos} retroBien={p.bien} onIntento={setSuya}
            mostrar={p.m === 0 ? `y = ${p.b}` : `y = ${p.m === 0.5 ? "x/2" : `${p.m}x`} + ${p.b}`}
            onResuelta={({ ok, respuesta }) => ronda.anotar(p.id, ok, respuesta)} onFallo={() => onFallo?.({ item: p.id })} />
        </>
      )}
      {ronda.resuelto && <RetroOF estado="bien">{p.bien}</RetroOF>}
      <BotonSeguir ronda={{ ...ronda, seguir }} />
    </div>
  );
}
