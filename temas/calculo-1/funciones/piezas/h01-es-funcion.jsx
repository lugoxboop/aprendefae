/*
 * c1-fun-h01 · ¿ES FUNCIÓN? (Gen) — U1 qué es una función y U5 prueba de la recta vertical.
 * Fácil, 10 FP.
 *
 * Ingenio: a la mesa del analista llegan, una a una, las TARJETAS del equipo de la campaña:
 * tablas (semana → aprobación, votante → candidato…) y gráficas que trazó el pasante. El
 * analista manda cada tarjeta a uno de dos cajones: «Es función» o «No es función». La
 * tarjeta VUELA al cajón y luego se revela la prueba: en una tabla se rayan las filas con la
 * entrada que pide dos salidas; en una gráfica baja una recta vertical ámbar a la x que lo
 * demuestra y marca cada corte («1 salida» o «2 salidas»).
 * Distinto de Precálculo T9 h01 y h04 (los mismos alumnos de GRI los ven): allí la sumadora
 * y una recta que arrastra el alumno; aquí se clasifica deslizando a cajones tablas Y
 * gráficas mezcladas, y la recta vertical es la prueba que revela, no el control.
 * Errores del plan: «dos entradas no pueden dar la misma salida» (r2, votantes que votan
 * igual); usar la recta horizontal (r6: y = 40 SÍ es función); toda curva es función (r5).
 * Progresión: tabla obvia → salida repetida → entrada repetida → curva de datos → curva
 * acostada → recta horizontal.
 * Respaldo: clasificar ejemplos y contraejemplos mezclados (interleaving, Rohrer y Taylor,
 * 2007); la prueba se revela sobre la misma tarjeta (Mayer, contigüidad).
 */
import { useState } from "react";
import { BotonSeguir, CSS_C1F, CSS_DG, CSS_EA, CSS_FL, CSS_OF, CSS_PR, Cajones, Escena, PAPEL, Pizarra, Portada, Progreso, RetroOF, TablaFn, Teo, cortesVert, useRonda, v } from "./comun-hacer.jsx";

const parab = (t) => 30 + 8 * t - t * t;
export const DATOS = [
  { id: "r1", titulo: "Encuesta semanal", frase: "Aprobación de cada semana (cifras de ejemplo).", tipo: "tabla", rotX: "Semana", rotY: "Aprobación %",
    filas: [[0, 30], [1, 33], [2, 36], [3, 39]], es: true, resaltar: [],
    retroMal: "Cada semana tiene una sola aprobación: sí es función.", retroBien: "Cada semana da una sola aprobación: es función." },
  { id: "r2", titulo: "¿A quién vota cada uno?", frase: "Cada votante de la muestra y su candidato.", tipo: "tabla", rotX: "Votante", rotY: "Candidato",
    filas: [["Ana", "Ríos"], ["Beto", "Ríos"], ["Caro", "Vega"]], es: true, resaltar: [],
    retroMal: "Ana y Beto votan igual, y vale: cada votante tiene un solo candidato.", retroBien: "Dos entradas con la misma salida sí es función." },
  { id: "r3", titulo: "¿Quién vota por cada uno?", frase: "La misma muestra, al revés: candidato → votante.", tipo: "tabla", rotX: "Candidato", rotY: "Votante",
    filas: [["Ríos", "Ana"], ["Ríos", "Beto"], ["Vega", "Caro"]], es: false, resaltar: [0, 1],
    retroMal: "Ríos da dos salidas, Ana y Beto: no es función.", retroBien: "Ríos pide dos salidas a la vez: no es función." },
  { id: "r4", titulo: "Curva de la encuesta", frase: "Aprobación por semana, trazada con los datos.", tipo: "grafica", x: [0, 8], y: [20, 50], marcasY: 10,
    curvas: [{ f: parab, desde: 0, hasta: 7.5 }], prueba: 3, es: true,
    retroMal: "Ninguna vertical la corta dos veces: sí es función.", retroBien: "Cada vertical la corta una vez: es función." },
  { id: "r5", titulo: "Curva del pasante", frase: "El pasante unió dos encuestas distintas en una sola curva.", tipo: "grafica", x: [0, 8], y: [20, 60], marcasY: 10,
    curvas: [{ f: (t) => 40 + Math.sqrt(50 * (t - 1)), desde: 1, hasta: 8 }, { f: (t) => 40 - Math.sqrt(50 * (t - 1)), desde: 1, hasta: 8 }], prueba: 3, es: false,
    retroMal: "La semana 3 daría dos aprobaciones, 30 y 50: no es función.", retroBien: "La vertical t = 3 la corta dos veces: no es función." },
  { id: "r6", titulo: "La meta de la campaña", frase: "La meta: 40 % de aprobación todas las semanas.", tipo: "grafica", x: [0, 8], y: [20, 50], marcasY: 10,
    curvas: [{ f: () => 40, desde: 0, hasta: 8 }], prueba: 5, es: true,
    retroMal: "La prueba es con la vertical, no la horizontal: cada semana da 40.", retroBien: "Recta horizontal: cada semana, una sola salida. Es función." },
];

const OPC = [{ id: "si", texto: "Es función", icono: "✓" }, { id: "no", texto: "No es función", icono: "✗" }];

export default function H01EsFuncion({ pieza, terminar, onFallo }) {
  const id = pieza?.id ?? "c1-fun-h01-es-funcion";
  const [empezado, setEmpezado] = useState(false);
  const ronda = useRonda(DATOS.length, terminar);
  const d = DATOS[ronda.paso];
  const [elegido, setElegido] = useState(null);
  const [fallos, setFallos] = useState(0);
  const [retro, setRetro] = useState(null);
  const css = CSS_OF + CSS_EA + CSS_PR + CSS_DG + CSS_FL + CSS_C1F;

  if (!empezado) {
    return (
      <Portada id={id} css={css} onEmpezar={() => setEmpezado(true)}
        escena={<Escena izq={{ id: "urna-vidrio", alto: 92 }} mascota={<Teo tamano={160} style={{ flex: "none", margin: "0 -4px" }} />} der={{ id: "tablero-corcho", alto: 92 }} alto={214} />}
        papel={PAPEL}
        contexto="Teo trae tablas y gráficas de la encuesta (cifras de ejemplo). Solo una función sirve: a cada entrada, una sola salida."
        reto="Manda cada tarjeta a su cajón." />
    );
  }

  const correcta = d.es ? "si" : "no";
  const revelado = ronda.resuelto;
  function elegir(o) {
    if (revelado) return;
    setElegido(o);
    if (o === correcta) { setRetro({ estado: "bien", texto: d.retroBien }); ronda.anotar(d.id, fallos === 0, o); return; }
    const f = fallos + 1; setFallos(f); onFallo?.({ item: d.id });
    setRetro({ estado: "mal", texto: d.retroMal });
    if (f >= 2) setTimeout(() => { setElegido(correcta); setRetro({ estado: "bien", texto: d.retroBien }); ronda.anotar(d.id, false, o); }, 1100);
  }
  function seguir() { setElegido(null); setFallos(0); setRetro(null); ronda.seguir(); }

  const cortes = d.tipo === "grafica" ? cortesVert(d.curvas, d.prueba) : [];
  const va = revelado ? (correcta === "si" ? "izq" : "der") : undefined;

  return (
    <div className="of" data-pieza={id}>
      <style>{css}</style>
      <Progreso total={DATOS.length} resultados={ronda.resultados} />
      <Escena mascota={<Teo tamano={96} animo={revelado ? "feliz" : "tranquila"} style={{ flex: "none" }} />} der={{ id: "urna-vidrio", alto: 62, abajo: 24 }} alto={122} style={{ justifyContent: "flex-start" }}>
        <div style={{ paddingBottom: 30, minWidth: 0, flex: 1 }}>
          <p className="of-rotulo">Tarjeta {ronda.paso + 1} · {d.titulo}</p>
          <p className="of-texto" style={{ fontSize: 14.5, marginTop: 4 }}>{d.frase}</p>
        </div>
      </Escena>
      <div className="of-cae" key={d.id}><div className="c1f-tarjeta" data-va={va} data-tarjeta>
        <p className="of-rotulo">{d.tipo === "tabla" ? "Tabla" : "Gráfica"} · {d.titulo}</p>
        {d.tipo === "tabla" ? (
          <TablaFn rotX={d.rotX} rotY={d.rotY} filas={d.filas} resaltar={revelado ? d.resaltar : []} titulo={`Tabla ${d.rotX} a ${d.rotY}`} />
        ) : (
          <Pizarra x={d.x} y={d.y} marcasY={d.marcasY} alto={210} rotuloX="t" rotuloY="A"
            titulo={revelado ? `Gráfica; la recta vertical t = ${d.prueba} la corta ${cortes.length === 1 ? "una vez" : `${cortes.length} veces`}` : `Gráfica: ${d.titulo}`}
            curvas={d.curvas.map((c) => ({ ...c, color: "s", ancho: 3 }))}
            rectas={revelado ? [{ vertical: d.prueba, color: "#F2C14E", ancho: 2.5, guion: true }] : []}
            puntos={revelado ? cortes.map((y, k) => ({ id: "c" + k, x: d.prueba, y, color: cortes.length > 1 ? "#F28B6A" : "#4FC2B2", etiqueta: v(y), dx: 10, dy: k === 0 ? -12 : 20 })) : []}
            leyenda={revelado ? [{ texto: `vertical t = ${d.prueba}: ${cortes.length === 1 ? "1 salida" : `${cortes.length} salidas`}`, color: "#F2C14E", guion: true }] : null} />
        )}
      </div></div>
      {!revelado && <h2 className="of-consigna">¿A qué cajón va esta tarjeta?</h2>}
      <Cajones opciones={OPC} elegido={elegido} marca={elegido === correcta ? "bien" : "mal"} onElegir={elegir} deshabilitado={revelado || fallos >= 2} etiqueta="Cajones: es función o no es función" />
      <RetroOF estado={retro?.estado}>{retro?.texto}</RetroOF>
      <BotonSeguir ronda={{ ...ronda, seguir }} />
    </div>
  );
}
