/*
 * pc-fl-h07 · LA LIBRETA DE LAS RECTAS (Gen) — encuentra el error, L2 a L8. Medio, 25 FP.
 *
 * Ingenio: el conejo pasante hizo en su libreta las cuentas de las tarifas. El coordinador
 * toca la PRIMERA línea mala (o «No hay error») y escribe lo correcto; el gato comprueba
 * con un número. En la última página la corrección es una recta (x = 3), y se escribe
 * con el revisor de rectas.
 * Errores del plan: E-L2 (p1), E-L5 (p2), E-L6 (p3), E-L7 (p5), E-L8 (p6). p4 está bien a
 * propósito. p1 primero, p2–p5 al azar, p6 al final (la más difícil).
 * Respaldo: ejemplos erróneos con autoexplicación (Große y Renkl, 2007; Adams et al.,
 * 2014); M2 «encuentra el error» de la skill.
 */
import { useState } from "react";
import BarraAccion from "../../../../src/materias/BarraAccion.jsx";
import Formula from "../../../../src/mate/Formula.jsx";
import { BotonSeguir, CSS_EA, CSS_FL, CSS_LIB, CSS_OF, CSS_PR, Conejo, Escena, Gato, Portada, PreguntaNumero, PreguntaRecta, Progreso, RetroOF, barajar, useRonda } from "./comun/rectas.jsx";

export const PAGINAS = [
  { id: "p1", titulo: "La regla con cuadrado", enun: "f(x) = x^2 - 3x", tarea: "Calcular f(−2).", lineas: ["f(-2) = -2^2 - 3 \\cdot -2", "= -4 + 6", "= 2"], mala: 0,
    porLinea: ["Ahí: −2 entró sin paréntesis. Es (−2)² − 3(−2).", "Sale de la anterior: el error venía de antes.", "Sale de la anterior: el error venía de antes."],
    pregunta: "¿Cuánto vale f(−2)?", pedida: 10, tipicos: [{ resp: "2", retro: "Ese es el de la libreta: (−2)² es +4." }, { resp: "-2", retro: "−3 · (−2) es +6: 4 + 6." }],
    bien: "(−2)² − 3(−2) = 4 + 6 = 10.", prueba: "(-2)^2 - 3(-2) = 4 + 6 = 10" },
  { id: "p2", titulo: "Pendiente de la tarifa", enun: "(1, 2) \\text{ y } (3, 8)", tarea: "Pendiente entre los dos puntos.", lineas: ["m = \\dfrac{3 - 1}{8 - 2}", "= \\dfrac{2}{6}", "= \\dfrac{1}{3}"], mala: 0,
    porLinea: ["Ahí: puso avance sobre subida. Va (8 − 2)/(3 − 1).", "Sale de la anterior: el error venía de antes.", "Sale de la anterior: el error venía de antes."],
    pregunta: "¿Cuál es la pendiente m?", pedida: 3, tipicos: [{ resp: "1/3", retro: "Ese es el de la libreta: subida sobre avance, 6/2." }],
    bien: "m = (8 − 2)/(3 − 1) = 6/2 = 3.", prueba: "\\tfrac{8 - 2}{3 - 1} = \\tfrac{6}{2} = 3" },
  { id: "p3", titulo: "Pendiente de los folletos", enun: "(2, 5) \\text{ y } (6, 1)", tarea: "Pendiente entre los dos puntos.", lineas: ["m = \\dfrac{5 - 1}{6 - 2}", "= \\dfrac{4}{4}", "= 1"], mala: 0,
    porLinea: ["Ahí: arriba restó al revés que abajo. Va (1 − 5)/(6 − 2).", "Sale de la anterior: el error venía de antes.", "Sale de la anterior: el error venía de antes."],
    pregunta: "¿Cuál es la pendiente m?", pedida: -1, tipicos: [{ resp: "1", retro: "Ese es el de la libreta: de 5 baja a 1, m < 0." }],
    bien: "m = (1 − 5)/(6 − 2) = −4/4 = −1.", prueba: "\\tfrac{1 - 5}{6 - 2} = \\tfrac{-4}{4} = -1" },
  { id: "p4", titulo: "Los cortes de la tarifa", enun: "y = 2x - 6", tarea: "Pendiente y cortes con los ejes.", lineas: ["m = 2", "\\text{eje } y:\\ (0, -6)", "\\text{eje } x:\\ x = 3"], mala: null,
    porLinea: ["Esa está bien: m es el número que multiplica a x.", "Esa está bien: con x = 0, y = −6.", "Esa está bien: con y = 0, x = 3."],
    bien: "Correcto: no hay error. b es el corte con el eje y.", prueba: "x = 3:\\ 2(3) - 6 = 0\\ \\checkmark" },
  { id: "p5", titulo: "El corte del recargo", enun: "y = 3x - 4", tarea: "Pendiente y cortes con los ejes.", lineas: ["m = 3", "b = -4", "\\text{eje } x:\\ x = -4"], mala: 2,
    porLinea: ["Esa está bien: m = 3.", "Esa está bien: b = −4 es el corte con el eje y.", "Ahí: −4 es el corte con el eje y. Con y = 0, 3x = 4."],
    pregunta: "¿En qué x corta el eje x?", pedida: "4/3", tipicos: [{ resp: "-4", retro: "Ese es el de la libreta: −4 es el corte con el eje y." }, { resp: "-4/3", retro: "3x − 4 = 0 da 3x = 4: x = 4/3, positivo." }],
    bien: "3x − 4 = 0, x = 4/3.", prueba: "3 \\cdot \\tfrac{4}{3} - 4 = 4 - 4 = 0\\ \\checkmark" },
  { id: "p6", titulo: "La columna del salón", enun: "(3, 1) \\text{ y } (3, 5)", tarea: "Recta por los dos puntos.", lineas: ["m = \\dfrac{5 - 1}{3 - 3} = \\dfrac{4}{0}", "m = 0", "y = 1"], mala: 1, recta: true,
    porLinea: ["Esa está bien: el avance es 0.", "Ahí: 4/0 no es 0. No se divide entre 0: no hay pendiente.", "Sale de la anterior: el error venía de antes."],
    pregunta: "¿Cuál es la ecuación de la recta?", vertical: 3, tiposRecta: [{ m: 0, b: 1, retro: "Ese es el de la libreta: y = 1 no pasa por (3, 5)." }],
    bien: "Los dos puntos tienen x = 3: la recta es x = 3, vertical.", prueba: "x = 3:\\ (3, 1)\\ \\checkmark\\ \\ (3, 5)\\ \\checkmark" },
];

const CSS = `
.h07-enun { margin: 0 0 6px; font-size: 19px; color: #1c2a5c; }
.h07-libreta .katex { color: #1c2a5c; }
.h07-libreta .h05-linea { font-size: 18px; overflow-x: auto; }
.h07-tarea { margin: 0 0 2px; font: 600 14px/1.3 Geist, Inter, sans-serif; color: #565C66; }
`;

export default function H07LibretaRectas({ pieza, terminar, onFallo }) {
  const id = pieza?.id ?? "pc-fl-h07-libreta-rectas";
  const [empezado, setEmpezado] = useState(false);
  const [orden] = useState(() => [PAGINAS[0], ...barajar(PAGINAS.slice(1, -1)), PAGINAS[PAGINAS.length - 1]]);
  const ronda = useRonda(orden.length, terminar);
  const [hallada, setHallada] = useState(false);
  const [marcas, setMarcas] = useState({});
  const [fallos, setFallos] = useState(0);
  const [retro, setRetro] = useState(null);
  const css = CSS_OF + CSS_EA + CSS_PR + CSS_FL + CSS_LIB + CSS;

  if (!empezado) {
    return (
      <Portada id={id} css={css} onEmpezar={() => setEmpezado(true)}
        escena={<Escena izq={{ id: "libreta-anillada", alto: 84 }} mascota={<Conejo tamano={160} style={{ flex: "none", margin: "0 -4px" }} />} der={{ id: "escritorio-madera", alto: 88 }} alto={210} />}
        papel="coordinador de logística de la delegación"
        contexto="El pasante hizo en su libreta las cuentas de las tarifas: evaluar, pendientes y cortes. Algunas páginas tienen un error."
        reto="Toca la primera línea con error y corrígela." />
    );
  }
  const pg = orden[ronda.paso];
  const escribir = hallada && pg.mala !== null && !ronda.resuelto;
  function tocar(k) {
    if (hallada || ronda.resuelto) return;
    if (k === pg.mala) { setMarcas((m) => ({ ...m, [k]: "mala" })); setHallada(true); setRetro({ estado: "bien", texto: pg.porLinea[k] }); return; }
    if (k === "no-error") {
      if (pg.mala === null) { setMarcas(Object.fromEntries(pg.lineas.map((_, i) => [i, "bien"]))); setHallada(true); setRetro({ estado: "bien", texto: pg.bien }); ronda.anotar(pg.id, fallos === 0, "no hay error"); return; }
      setFallos((f) => f + 1); onFallo?.({ item: pg.id }); setRetro({ estado: "mal", texto: "Sí hay un error. Revisa paréntesis, el orden de la resta y los cortes." }); return;
    }
    setFallos((f) => f + 1); onFallo?.({ item: pg.id });
    setMarcas((m) => ({ ...m, [k]: "bien" }));
    setRetro({ estado: "mal", texto: pg.porLinea[k] });
  }
  function seguir() { setHallada(false); setMarcas({}); setFallos(0); setRetro(null); ronda.seguir(); }
  const anotar = ({ ok, respuesta }) => ronda.anotar(pg.id, ok && fallos === 0, respuesta);

  return (
    <div className="of" data-pieza={id}>
      <style>{css}</style>
      <Progreso total={orden.length} resultados={ronda.resultados} />
      <Escena mascota={<Conejo tamano={110} animo={hallada && pg.mala !== null ? "triste" : "tranquila"} style={{ flex: "none" }} />} der={{ id: "libreta-anillada", alto: 60, abajo: 24 }} alto={132} style={{ justifyContent: "flex-start" }}>
        <div style={{ paddingBottom: 30, minWidth: 0, flex: 1 }}>
          <p className="of-rotulo">Página {ronda.paso + 1} · {pg.titulo}</p>
          <p className="of-texto" style={{ fontSize: 14.5, marginTop: 4 }}>La libreta del pasante.</p>
        </div>
      </Escena>
      <div className="h05-libreta h07-libreta of-cae" key={pg.id} data-escena>
        <p className="h07-tarea">{pg.tarea}</p>
        <div className="h07-enun"><Formula tex={pg.enun} /></div>
        {pg.lineas.map((l, k) => (
          <button key={k} type="button" className="h05-linea" data-linea={k} data-marca={marcas[k]} disabled={hallada || ronda.resuelto} onClick={() => tocar(k)} aria-label={`Línea ${k + 1}`}><Formula tex={l} /></button>
        ))}
      </div>
      {!hallada && <h2 className="of-consigna">Toca la primera línea con error.</h2>}
      <RetroOF estado={retro?.estado}>{retro?.texto}</RetroOF>
      {escribir && (
        <>
          <h2 className="of-consigna">{pg.pregunta}</h2>
          {pg.recta
            ? <PreguntaRecta key={"q" + pg.id} vertical={pg.vertical} tipicos={pg.tiposRecta} retroBien={pg.bien} etiqueta="La recta correcta" mostrar="x = 3" onResuelta={anotar} onFallo={() => onFallo?.({ item: pg.id })} />
            : <PreguntaNumero key={"q" + pg.id} pedida={pg.pedida} tipicos={pg.tipicos} retroBien={pg.bien} etiqueta="La respuesta correcta" onResuelta={anotar} onFallo={() => onFallo?.({ item: pg.id })} />}
        </>
      )}
      {ronda.resuelto && (
        <div className="ea-comprueba of-cae" data-comprueba>
          <Gato tamano={74} animo="feliz" />
          <div>
            <p className="of-rotulo" style={{ marginBottom: 4 }}>El gato comprueba</p>
            <div style={{ fontSize: 17 }}><Formula tex={pg.prueba} /></div>
          </div>
        </div>
      )}
      {!hallada && !ronda.resuelto && (
        <BarraAccion><button type="button" className="of-boton" onClick={() => tocar("no-error")} data-no-error>No hay error en esta página</button></BarraAccion>
      )}
      <BotonSeguir ronda={{ ...ronda, seguir }} />
    </div>
  );
}
