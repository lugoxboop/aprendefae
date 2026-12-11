/*
 * La LIBRETA DEL PASANTE de T9 (encuentra el error, M2): tocar la PRIMERA línea mala (o
 * «No hay error»), escribir lo correcto y ver la comprobación del gato. Sin cuento: las
 * páginas, la portada y la pista entran por props. La corrección puede ser un número, una
 * recta (revisor de rectas) o un par (x, y).
 *   paginas: [{ id, titulo, tarea, enun (TeX), lineas (TeX), mala (índice o null), porLinea,
 *              pregunta, bien, prueba (TeX), y una de: pedida + tipicos | recta + m, b o
 *              vertical + tiposRecta + mostrar | par: [x, y] + tiposPar }]
 * Orden: la primera página fija, las del medio al azar, la última fija.
 */
import { useState } from "react";
import BarraAccion from "../../../../../src/materias/BarraAccion.jsx";
import Formula from "../../../../../src/mate/Formula.jsx";
import { BotonSeguir, CSS_EA, CSS_FL, CSS_LIB, CSS_OF, CSS_PR, Conejo, Escena, Gato, Portada, PreguntaNumero, PreguntaPar, PreguntaRecta, Progreso, RetroOF, barajar, useRonda } from "./rectas.jsx";

const CSS_LF = `
.h07-enun { margin: 0 0 6px; font-size: 19px; color: #1c2a5c; }
.h07-libreta { min-width: 0; }
.h07-libreta .katex { color: #1c2a5c; }
.h07-libreta .h05-linea { font-size: 18px; overflow-x: auto; }
.h07-tarea { margin: 0 0 2px; font: 600 14px/1.3 Geist, Inter, sans-serif; color: #565C66; }
`;

export function LibretaFL({ id, paginas, portada, pistaNoError, terminar, onFallo, papel = "coordinador de logística de la delegación" }) {
  const [empezado, setEmpezado] = useState(false);
  const [orden] = useState(() => [paginas[0], ...barajar(paginas.slice(1, -1)), paginas[paginas.length - 1]]);
  const ronda = useRonda(orden.length, terminar);
  const [hallada, setHallada] = useState(false);
  const [marcas, setMarcas] = useState({});
  const [fallos, setFallos] = useState(0);
  const [retro, setRetro] = useState(null);
  const css = CSS_OF + CSS_EA + CSS_PR + CSS_FL + CSS_LIB + CSS_LF;

  if (!empezado) {
    return (
      <Portada id={id} css={css} onEmpezar={() => setEmpezado(true)}
        escena={<Escena izq={{ id: portada.objetos[0], alto: 84 }} mascota={<Conejo tamano={160} style={{ flex: "none", margin: "0 -4px" }} />} der={{ id: portada.objetos[1], alto: 88 }} alto={210} />}
        papel={papel} contexto={portada.contexto} reto={portada.reto} />
    );
  }
  const pg = orden[ronda.paso];
  const escribir = hallada && pg.mala !== null && !ronda.resuelto;
  function tocar(k) {
    if (hallada || ronda.resuelto) return;
    if (k === pg.mala) { setMarcas((m) => ({ ...m, [k]: "mala" })); setHallada(true); setRetro({ estado: "bien", texto: pg.porLinea[k] }); return; }
    if (k === "no-error") {
      if (pg.mala === null) { setMarcas(Object.fromEntries(pg.lineas.map((_, i) => [i, "bien"]))); setHallada(true); setRetro({ estado: "bien", texto: pg.bien }); ronda.anotar(pg.id, fallos === 0, "no hay error"); return; }
      setFallos((f) => f + 1); onFallo?.({ item: pg.id }); setRetro({ estado: "mal", texto: pistaNoError }); return;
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
      <Escena mascota={<Conejo tamano={110} animo={hallada && pg.mala !== null ? "triste" : "tranquila"} style={{ flex: "none" }} />} der={{ id: "libreta-anillada", alto: 52, abajo: 24 }} alto={132} style={{ justifyContent: "flex-start", overflow: "hidden" }}>
        <div style={{ paddingBottom: 30, minWidth: 0, flex: 1 }}>
          <p className="of-rotulo">Página {ronda.paso + 1} · {pg.titulo}</p>
          <p className="of-texto" style={{ fontSize: 14.5, marginTop: 4 }}>La libreta del pasante.</p>
        </div>
      </Escena>
      <div className="h05-libreta h07-libreta of-cae" key={pg.id} data-escena>
        <p className="h07-tarea">{pg.tarea}</p>
        {pg.enun.split(",\\quad").map((e, k) => <div className="h07-enun" key={k}><Formula tex={e} /></div>)}
        {pg.lineas.map((l, k) => (
          <button key={k} type="button" className="h05-linea" data-linea={k} data-marca={marcas[k]} disabled={hallada || ronda.resuelto} onClick={() => tocar(k)} aria-label={`Línea ${k + 1}`}><Formula tex={l} /></button>
        ))}
      </div>
      {!hallada && <h2 className="of-consigna">Toca la primera línea con error.</h2>}
      <RetroOF estado={retro?.estado}>{retro?.texto}</RetroOF>
      {escribir && (
        <>
          <h2 className="of-consigna">{pg.pregunta}</h2>
          {pg.par
            ? <PreguntaPar key={"q" + pg.id} x={pg.par[0]} y={pg.par[1]} tipicos={pg.tiposPar} retroBien={pg.bien} etiqueta="El par correcto" onResuelta={anotar} onFallo={() => onFallo?.({ item: pg.id })} />
            : pg.recta
            ? <PreguntaRecta key={"q" + pg.id} m={pg.m ?? null} b={pg.b ?? null} vertical={pg.vertical ?? null} tipicos={pg.tiposRecta} retroBien={pg.bien} etiqueta="La recta correcta" mostrar={pg.mostrar} onResuelta={anotar} onFallo={() => onFallo?.({ item: pg.id })} />
            : <PreguntaNumero key={"q" + pg.id} pedida={pg.pedida} tipicos={pg.tipicos} retroBien={pg.bien} etiqueta="La respuesta correcta" onResuelta={anotar} onFallo={() => onFallo?.({ item: pg.id })} />}
        </>
      )}
      {ronda.resuelto && (
        <div className="ea-comprueba of-cae" data-comprueba>
          <Gato tamano={74} animo="feliz" />
          <div>
            <p className="of-rotulo" style={{ marginBottom: 4 }}>El gato comprueba</p>
            {pg.prueba.split("\\quad").map((e, k) => <div style={{ fontSize: 17 }} key={k}><Formula tex={e} /></div>)}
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
