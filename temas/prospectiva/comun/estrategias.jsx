/*
 * PROSPECTIVA · T10 ESTRATEGIAS Y PLAN VIGÍA — lo común de los Hacer de Gen.
 *
 * Hilo del curso: Altomira 2035 (inventada). El estudiante es el analista de prospectiva; la
 * gerente encarga, el pasante trae borradores con errores, el gato comprueba (y vigila).
 * No toca `hacer.jsx`: importa de él lo que necesita (Img, colores, chips).
 *
 *   APUESTA                   el escenario apuesta de Altomira (de juguete, dicho así).
 *   NIVELES / <ArbolP>        árbol de pertinencia DE ARRIBA HACIA ABAJO (finalidad arriba, acciones
 *                             abajo; plan T10 §1, regla de fidelidad): al revés del árbol de
 *                             competencias de T5. Cada nivel es una franja con su número y su nombre
 *                             escritos; los nudos cuelgan de su padre. Sin nexos entre nudos del mismo
 *                             nivel: si un borrador trae uno, se dibuja como un puente tocable.
 *   CRITERIOS / ACCIONES / POLITICAS / puntaje()   el multicriterio (MULTIPOL de juguete):
 *                             puntaje = Σ nota × peso; una política es un juego de pesos.
 *   <Pesos>, <Ranking>        los pesos como barras con su % escrito; el orden de las acciones.
 *   SENALES / <Tablero>       el tablero del plan vigía: lámparas (señales del entorno) conectadas a
 *                             una hipótesis del escenario alterno, y su medidor. Encendida = cian con
 *                             «●» y la palabra «encendida» (no depende del color).
 * Colores (plan T10 §6): violeta = acción y estrategia; ámbar = Altomira; cian = señales y
 * anticipación; rosa = señal de riesgo. Coral solo error.
 */
import { COLOR, Img, TONO } from "./hacer.jsx";

export const APUESTA = "En 2035 Altomira vende café especial con marca propia, y los jóvenes relevan a los mayores.";

/* ─── Árbol de pertinencia ─── */
export const NIVELES = [
  { id: "finalidad", n: 1, nombre: "Finalidad", sub: "el escenario apuesta", img: "mastil-banderas" },
  { id: "objetivo", n: 2, nombre: "Objetivos", sub: "qué se quiere lograr", img: "letrero-meta" },
  { id: "medio", n: 3, nombre: "Medios", sub: "con qué se logra", img: "escalera" },
  { id: "accion", n: 4, nombre: "Acciones", sub: "lo que se hace", img: "m:caja-herramientas" },
];
export const nivel = (id) => NIVELES.find((v) => v.id === id);

/*
 * ARBOLP — nudos: [{ id, texto, nivel, padre?, fantasma? }] (fantasma = hueco punteado por llenar).
 * Se pinta por niveles, de arriba abajo; dentro de cada nivel, los nudos en el orden dado.
 * onNivel(nivelId): la franja entera es un botón (para soltar una tarjeta). onNudo(id): tocar un nudo.
 * marcasNivel / marcasNudo: { [id]: "bien" | "mal" | "error" }. nexo: { id, entre: [a, b] } (un puente
 * dibujado entre dos nudos del mismo nivel, tocable como un nudo más).
 */
export function ArbolP({ nudos, onNivel = null, onNudo = null, marcasNivel = {}, marcasNudo = {}, nexo = null, deshabilitado = false, recien = null }) {
  return (
    <div className="et-arbol" role="group" aria-label="Árbol de pertinencia: la finalidad arriba, las acciones abajo">
      {NIVELES.map((v) => {
        const aqui = nudos.filter((u) => u.nivel === v.id);
        const conNexo = nexo && aqui.some((u) => u.id === nexo.entre[0]);
        const cuerpo = (
          <>
            <span className="et-nivel-cab">
              <Img id={v.img} alto={26} />
              <span><b>{v.n} · {v.nombre}</b><small>{v.sub}</small></span>
            </span>
            <span className="et-nudos" data-n={Math.max(aqui.length, 1)}>
              {aqui.length === 0 && <span className="et-nudo" data-hueco="1">vacío</span>}
              {aqui.map((u, k) => {
                const tarjeta = (
                  <span className="et-nudo-txt">{u.fantasma ? "?" : u.texto}{u.padre && !u.fantasma && <small> ↑ de {nudos.find((p) => p.id === u.padre)?.corto ?? ""}</small>}</span>
                );
                const props = { className: "et-nudo" + (recien === u.id ? " ph-cae" : ""), "data-nudo": u.id, "data-marca": marcasNudo[u.id], "data-hueco": u.fantasma ? "1" : undefined };
                const nodo = onNudo && !u.fantasma
                  ? <button key={"n-" + u.id} type="button" {...props} disabled={deshabilitado} onClick={() => onNudo(u.id)}>{tarjeta}</button>
                  : <span key={"n-" + u.id} {...props}>{tarjeta}</span>;
                if (conNexo && k === 1) {
                  return [
                    onNudo
                      ? <button key="nexo" type="button" className="et-nexo" data-nudo={nexo.id} data-marca={marcasNudo[nexo.id]} disabled={deshabilitado} onClick={() => onNudo(nexo.id)} aria-label="Nexo entre los dos medios">⇄<small>nexo</small></button>
                      : <span key="nexo" className="et-nexo">⇄<small>nexo</small></span>,
                    nodo,
                  ];
                }
                return nodo;
              })}
            </span>
          </>
        );
        return onNivel
          ? <button key={v.id} type="button" className="et-nivel" data-nivel={v.id} data-marca={marcasNivel[v.id]} disabled={deshabilitado} onClick={() => onNivel(v.id)} aria-label={`Nivel ${v.n}, ${v.nombre}: ${aqui.filter((u) => !u.fantasma).map((u) => u.texto).join("; ") || "vacío"}`}>{cuerpo}</button>
          : <div key={v.id} className="et-nivel" data-nivel={v.id}>{cuerpo}</div>;
      })}
    </div>
  );
}

/* ─── Multicriterio (MULTIPOL de juguete) ─── */
export const CRITERIOS = [
  { id: "costo", nombre: "Bajo costo", img: "bolsa-dinero" },
  { id: "impacto", nombre: "Impacto en la apuesta", img: "letrero-meta" },
  { id: "rapidez", nombre: "Rapidez", img: "reloj-arena" },
];
/* Notas de 1 a 5 (5 = mejor en ese criterio). */
export const ACCIONES = [
  { id: "escuela", nombre: "Escuela de catación", corto: "Escuela", img: "taza-cata", notas: { costo: 4, impacto: 5, rapidez: 3 } },
  { id: "tostadora", nombre: "Tostadora propia", corto: "Tostadora", img: "tostadora", notas: { costo: 1, impacto: 5, rapidez: 2 } },
  { id: "feria", nombre: "Feria de café especial", corto: "Feria", img: "carpa-mesa", notas: { costo: 3, impacto: 3, rapidez: 5 } },
  { id: "sillas", nombre: "Dos sillas jóvenes en la junta", corto: "Sillas jóvenes", img: "estiba-sillas", notas: { costo: 5, impacto: 4, rapidez: 4 } },
];
export const POLITICAS = {
  apuesta: { nombre: "Apuesta primero", pesos: { costo: 20, impacto: 60, rapidez: 20 } },
  caja: { nombre: "Caja corta", pesos: { costo: 50, impacto: 20, rapidez: 30 } },
};
/* Puntaje exacto en décimas (enteros para no arrastrar coma flotante): Σ nota × peso% / 100. */
export const puntaje10 = (accion, pol) => CRITERIOS.reduce((s, c) => s + accion.notas[c.id] * POLITICAS[pol].pesos[c.id], 0) / 10;
export const verPuntaje = (accion, pol) => (puntaje10(accion, pol) / 10).toFixed(1).replace(".", ",");
export const ranking = (pol) => [...ACCIONES].sort((a, b) => puntaje10(b, pol) - puntaje10(a, pol));

export function Pesos({ pol }) {
  const p = POLITICAS[pol];
  return (
    <figure className="et-pesos" aria-label={`Política ${p.nombre}: ${CRITERIOS.map((c) => `${c.nombre} ${p.pesos[c.id]} %`).join(", ")}`}>
      <figcaption><Img id="m:balanza-brazo" alto={30} /><span><small>Política</small>{p.nombre}</span></figcaption>
      {CRITERIOS.map((c) => (
        <div key={c.id} className="et-peso" aria-hidden="true">
          <span>{c.nombre}</span>
          <span className="et-peso-barra"><i style={{ width: `${p.pesos[c.id]}%` }} /></span>
          <b>{p.pesos[c.id]} %</b>
        </div>
      ))}
    </figure>
  );
}

/* Tabla de notas: una fila por acción; la resaltada lleva borde ámbar y «▶». */
export function TablaNotas({ resalta = null, ver = ACCIONES.map((a) => a.id) }) {
  return (
    <div className="et-tabla" role="table" aria-label="Notas de cada acción, de 1 a 5">
      <div className="et-fila et-fila-cab" role="row">
        <span role="columnheader">Acción</span>
        {CRITERIOS.map((c) => <span key={c.id} role="columnheader"><Img id={c.img} alto={20} style={{ margin: "0 auto 2px" }} />{c.nombre}</span>)}
      </div>
      {ACCIONES.filter((a) => ver.includes(a.id)).map((a) => (
        <div key={a.id} className="et-fila" role="row" data-resalta={resalta === a.id ? "1" : undefined}>
          <span role="cell" className="et-accion">{resalta === a.id ? "▶ " : ""}{a.corto}</span>
          {CRITERIOS.map((c) => <span key={c.id} role="cell" className="et-nota">{a.notas[c.id]}</span>)}
        </div>
      ))}
    </div>
  );
}

/* Ranking: las acciones ordenadas por puntaje en una política; las no reveladas van con «?» al fondo. */
export function Ranking({ pol, revelados = [], clave = 0 }) {
  const orden = ranking(pol);
  const vistas = orden.filter((a) => revelados.includes(a.id));
  const ocultas = ACCIONES.filter((a) => !revelados.includes(a.id));
  return (
    <ol className="et-ranking" aria-label={`Orden con la política ${POLITICAS[pol].nombre}`} key={pol + clave}>
      {vistas.map((a, k) => (
        <li key={a.id} className="ph-cae" style={{ animationDelay: `${k * 90}ms` }} data-accion={a.id}>
          <b>{k + 1}.º</b><Img id={a.img} alto={30} /><span>{a.corto}</span><em>{verPuntaje(a, pol)}</em>
        </li>
      ))}
      {ocultas.map((a) => (
        <li key={a.id} data-oculta="1"><b>·</b><Img id={a.img} alto={30} style={{ opacity: 0.4 }} /><span>{a.corto}</span><em>?</em></li>
      ))}
    </ol>
  );
}

/* ─── Plan vigía: el tablero de señales ─── */
export const ALTERNO = "Campo vacío: la prima del café especial cae y los jóvenes se van.";
export function Tablero({ senales, medidor = 30, rotulo = "Probabilidad del escenario alterno", vigia = null }) {
  return (
    <figure className="et-tablero" aria-label={`Tablero del plan vigía. ${senales.map((s) => `${s.nombre}: ${s.encendida ? "encendida" : "apagada"}`).join(". ")}. ${rotulo}: ${medidor} %`}>
      <div className="et-tab-cab" aria-hidden="true"><Img id="binoculares" alto={34} /><span><small>Plan vigía de Altomira</small>{ALTERNO}</span>{vigia}</div>
      <ul className="et-lamparas" aria-hidden="true">
        {senales.map((s) => (
          <li key={s.id} data-encendida={s.encendida ? "1" : undefined} data-riesgo={s.riesgo ? "1" : undefined} data-senal={s.id}>
            <Img id={s.img} alto={30} />
            <span>{s.nombre}<small>{s.encendida ? "● encendida" : "○ apagada"}</small></span>
          </li>
        ))}
      </ul>
      <div className="et-medidor" aria-hidden="true">
        <span>{rotulo}</span>
        <span className="et-medidor-barra"><i style={{ width: `${medidor}%` }} /></span>
        <b>{medidor} %</b>
      </div>
    </figure>
  );
}

export const CSS_ET = `
.et-arbol { display: grid; gap: 0; padding: 6px; border-radius: 16px; background: radial-gradient(120% 90% at 50% 0%, #2a2346 0%, #141822 75%); border: 1px solid #3A3F49; }
.et-nivel { position: relative; display: grid; gap: 4px; width: 100%; padding: 6px 6px 8px; border: 2px dashed transparent; border-radius: 12px; background: transparent; color: #F4F5F7; text-align: left; font: inherit; touch-action: manipulation; }
.et-nivel + .et-nivel { margin-top: 10px; }
.et-nivel + .et-nivel::before { content: ""; position: absolute; left: 50%; top: -12px; width: 2px; height: 12px; background: ${TONO.acc}; }
button.et-nivel { cursor: pointer; border-color: #4a5262; background: rgba(27,30,36,.55); }
button.et-nivel:focus-visible { outline: 3px solid #F2C14E; outline-offset: 2px; }
button.et-nivel:disabled { cursor: default; }
.et-nivel[data-marca="bien"] { border-style: solid; border-color: ${COLOR.bien}; background: rgba(79,194,178,.12); }
.et-nivel[data-marca="mal"] { border-style: solid; border-color: ${COLOR.mal}; background: rgba(242,139,106,.10); }
.et-nivel[data-marca="mal"] .et-nivel-cab b::before { content: "✗ "; color: ${COLOR.mal}; }
.et-nivel[data-marca="bien"] .et-nivel-cab b::before { content: "✓ "; color: ${COLOR.bien}; }
.et-nivel-cab { display: flex; align-items: center; gap: 6px; }
.et-nivel-cab b { display: block; font: 700 13px/1.15 Geist, Inter, sans-serif; color: ${TONO.acc}; }
.et-nivel-cab small { display: block; font: 500 11.5px/1.2 Geist, Inter, sans-serif; color: #B6BBC5; }
.et-nudos { display: flex; gap: 6px; align-items: stretch; justify-content: center; flex-wrap: wrap; }
.et-nudo { flex: 1 1 0; min-width: 0; max-width: 100%; padding: 6px 8px; border-radius: 10px; border: 2px solid #c9bfa3; background: #F6EFD9; color: #1c1a16; text-align: center;
  font: 600 13.5px/1.3 Geist, Inter, sans-serif; touch-action: manipulation; }
.et-nivel[data-nivel="finalidad"] .et-nudo { background: #FFF3D1; border-color: ${TONO.per}; }
.et-nudo small { display: block; font: 500 10.5px/1.2 "Geist Mono", monospace; color: #6b5f45; margin-top: 2px; }
.et-nudo[data-hueco] { background: transparent; border: 2px dashed #5a6272; color: #8E94A0; font-weight: 700; }
button.et-nudo { cursor: pointer; }
button.et-nudo:focus-visible { outline: 3px solid #6F86FF; outline-offset: 2px; }
button.et-nudo:disabled { cursor: default; }
.et-nudo[data-marca="mal"] { border-color: #b0402a; background: #fbe3db; }
.et-nudo[data-marca="mal"] .et-nudo-txt::before { content: "✗ "; color: #b0402a; font-weight: 800; }
.et-nudo[data-marca="error"], .et-nexo[data-marca="error"] { border-color: #0e7f70; background: #dcf3ef; text-decoration: line-through; text-decoration-color: #b0402a; }
.et-nudo[data-marca="error"] .et-nudo-txt::before { content: "✎ "; color: #0e7f70; font-weight: 800; text-decoration: none; }
.et-nexo { flex: none; align-self: center; display: grid; place-items: center; padding: 4px 6px; border-radius: 8px; border: 2px dashed ${TONO.neg}; background: #2a1b28; color: ${TONO.neg};
  font: 800 18px/1 "Geist Mono", monospace; touch-action: manipulation; }
.et-nexo small { font: 700 10px/1 "Geist Mono", monospace; }
button.et-nexo { cursor: pointer; }
.et-nexo[data-marca="mal"] { border-color: #b0402a; }
.et-pesos { margin: 0; display: grid; gap: 5px; padding: 8px 10px; border-radius: 14px; background: #1B1E24; border: 2px solid ${TONO.acc}; }
.et-pesos figcaption { display: flex; align-items: center; gap: 8px; font: 700 15px/1.2 Geist, Inter, sans-serif; color: #F4F5F7; }
.et-pesos figcaption small { display: block; font: 700 10.5px/1.2 "Geist Mono", monospace; color: #B6BBC5; text-transform: uppercase; }
.et-peso { display: grid; grid-template-columns: minmax(0, 7.5em) minmax(0, 1fr) 3.2em; gap: 6px; align-items: center; font: 600 12.5px/1.2 Geist, Inter, sans-serif; color: #D7DAE0; }
.et-peso b { font: 800 13px/1 "Geist Mono", monospace; color: #F4F5F7; text-align: right; }
.et-peso-barra { height: 12px; border-radius: 6px; background: #2c313b; overflow: hidden; }
.et-peso-barra i { display: block; height: 100%; background: ${TONO.acc}; transition: width 500ms cubic-bezier(.3,.9,.4,1); }
.et-tabla { display: grid; gap: 3px; padding: 6px; border-radius: 12px; background: #F6EFD9; color: #1c1a16; box-shadow: 0 6px 0 rgba(0,0,0,.25); }
.et-fila { display: grid; grid-template-columns: minmax(0, 1.5fr) repeat(3, minmax(0, 1fr)); gap: 4px; align-items: center; padding: 4px 6px; border-radius: 8px; border: 2px solid transparent; }
.et-fila-cab { font: 700 11px/1.15 Geist, Inter, sans-serif; color: #6b5f45; text-align: center; }
.et-fila-cab span:first-child { text-align: left; align-self: end; }
.et-fila[data-resalta] { border-color: #c28a00; background: #fff3cf; }
.et-accion { font: 700 13.5px/1.2 Geist, Inter, sans-serif; }
.et-nota { text-align: center; font: 800 17px/1 "Geist Mono", monospace; }
.et-ranking { list-style: none; margin: 0; padding: 0; display: grid; gap: 4px; }
.et-ranking li { display: grid; grid-template-columns: 2.2em auto minmax(0, 1fr) auto; gap: 8px; align-items: center; padding: 4px 10px; border-radius: 10px; background: #22262E; border: 1px solid #3A3F49;
  font: 600 14px/1.2 Geist, Inter, sans-serif; color: #F4F5F7; }
.et-ranking li b { font: 800 14px/1 "Geist Mono", monospace; color: ${TONO.acc}; }
.et-ranking li em { font: 800 17px/1 "Geist Mono", monospace; font-style: normal; color: ${TONO.ant}; }
.et-ranking li[data-oculta] { opacity: .6; border-style: dashed; }
.et-tablero { margin: 0; display: grid; gap: 8px; padding: 10px; border-radius: 16px; background: radial-gradient(120% 90% at 50% 0%, #17323d 0%, #10161d 75%); border: 1px solid #2f4954; }
.et-tab-cab { display: flex; align-items: center; gap: 8px; font: 600 13.5px/1.3 Geist, Inter, sans-serif; color: #F4F5F7; }
.et-tab-cab > span { flex: 1; min-width: 0; }
.et-tab-cab small { display: block; font: 700 10.5px/1.2 "Geist Mono", monospace; color: ${TONO.ant}; text-transform: uppercase; letter-spacing: .04em; }
.et-lamparas { list-style: none; margin: 0; padding: 0; display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 6px; }
.et-lamparas li { display: flex; align-items: center; gap: 6px; padding: 6px; border-radius: 10px; background: #1B1E24; border: 2px solid #3A3F49; font: 600 12.5px/1.25 Geist, Inter, sans-serif; color: #D7DAE0; }
.et-lamparas li small { display: block; font: 700 10.5px/1.2 "Geist Mono", monospace; color: #8E94A0; }
.et-lamparas li[data-encendida] { border-color: ${TONO.ant}; box-shadow: 0 0 14px rgba(79,201,224,.35); color: #F4F5F7; }
.et-lamparas li[data-encendida] small { color: ${TONO.ant}; }
.et-lamparas li[data-encendida][data-riesgo] { border-color: ${TONO.neg}; box-shadow: 0 0 14px rgba(245,146,207,.35); }
.et-lamparas li[data-encendida][data-riesgo] small { color: ${TONO.neg}; }
.et-medidor { display: grid; grid-template-columns: minmax(0, 1fr) 3.4em; gap: 4px 8px; align-items: center; font: 600 12px/1.2 Geist, Inter, sans-serif; color: #D7DAE0; }
.et-medidor > span:first-child { grid-column: 1 / -1; }
.et-medidor-barra { height: 14px; border-radius: 7px; background: #2c313b; overflow: hidden; }
.et-medidor-barra i { display: block; height: 100%; background: repeating-linear-gradient(45deg, ${TONO.neg} 0 8px, #d873b3 8px 12px); transition: width 700ms cubic-bezier(.3,.9,.4,1); }
.et-medidor b { font: 800 15px/1 "Geist Mono", monospace; color: #F4F5F7; text-align: right; }
@media (prefers-reduced-motion: reduce) { .et-peso-barra i, .et-medidor-barra i { transition: none; } }
`;
