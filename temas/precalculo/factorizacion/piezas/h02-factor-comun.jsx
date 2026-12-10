/*
 * pc-fac-h02 · LO QUE SE REPITE EN TODOS (Gen) — F2, factor común. Medio.
 *
 * Ejemplos que se retiran (Renkl y Atkinson): en el pedido 1 ya está el factor
 * común y falta lo de adentro; en el 2 falta el factor; del 3 al 5 se escribe
 * todo. Las baldosas llegan sueltas (la suma) y, al acertar, se arman en filas
 * iguales: el factor común es el lado rosa. Revisor: equivalencia + producto +
 * nada común adentro (detecta E-b «se pierde el 1» y F2 «factor incompleto»).
 */
import { useRef, useState } from "react";
import BarraAccion from "../../../../src/materias/BarraAccion.jsx";
import { CSS_TALLER, Expr, Ilustrado, Piso, RetroTT, Sueltas, Teo } from "./comun/taller.jsx";
import EntradaMate from "./comun/entrada.jsx";
import { revisar } from "./comun/revisor.js";

export const ITEMS = [
  { id: "p1", mini: "Teo ya sabe que este piso tiene 4 filas iguales.", consigna: "Completa lo que va en cada fila.",
    etiqueta: [["4x", "lin"], ["+"], ["8", "cte"]], lee: "4 x más 8", sueltas: [0, 4, 8],
    pre: "4(", suf: ")", pedida: "x+2", forma: "libre", final: [["4", "fac"], ["(x+2)"]],
    piso: { arriba: [1, 2], izq: [0, 4], ra: "x + 2", ri: "4" },
    tipicos: [{ resp: "x+8", retro: "4 por 8 da 32. ¿Qué número por 4 da 8?" }, { resp: "x", retro: "4 por x da 4x. ¿Y el 8? Falta su parte." }],
    bien: "4(x+2): cuatro filas de x + 2. Multiplica y vuelve a 4x + 8." },
  { id: "p2", mini: "Ahora Teo sabe qué va en cada fila: 2x + 3.", consigna: "Completa el factor común.",
    etiqueta: [["4x^2", "cuad"], ["+"], ["6x", "lin"]], lee: "4 x al cuadrado más 6 x", sueltas: [4, 6, 0],
    pre: null, suf: "(2x+3)", pedida: "2x", forma: "libre", final: [["2x", "fac"], ["(2x+3)"]],
    piso: { arriba: [2, 3], izq: [2, 0], ra: "2x + 3", ri: "2x" },
    tipicos: [{ resp: "2", retro: "2(2x+3) da 4x + 6. Al factor común le falta la x." }, { resp: "x", retro: "x(2x+3) da 2x² + 3x. Al factor común le falta el 2." }],
    bien: "2x: el mayor número y la mayor potencia de x que comparten." },
  { id: "p3", mini: "Este pedido llega sin pista.", consigna: "Factoriza sacando el factor común.",
    etiqueta: [["5x^2", "cuad"], ["+"], ["10x", "lin"]], lee: "5 x al cuadrado más 10 x", sueltas: [5, 10, 0],
    pre: null, suf: null, pedida: "5x^2+10x", forma: "factor-comun", final: [["5x", "fac"], ["(x+2)"]],
    piso: { arriba: [1, 2], izq: [5, 0], ra: "x + 2", ri: "5x" },
    tipicos: [{ resp: "5x(x+10)", retro: "Adentro va 10x ÷ 5x, que es 2, no 10." }, { resp: "5(x+2)", retro: "5(x+2) da 5x + 10. Al factor común le falta la x." }],
    bien: "5x(x + 2): cinco filas de x por x + 2." },
  { id: "p4", mini: "Pedido pequeño: tres tiras y tres cuadritos.", consigna: "Factoriza sacando el factor común.",
    etiqueta: [["3x", "lin"], ["+"], ["3", "cte"]], lee: "3 x más 3", sueltas: [0, 3, 3],
    pre: null, suf: null, pedida: "3x+3", forma: "factor-comun", final: [["3", "fac"], ["(x+1)"]],
    piso: { arriba: [1, 1], izq: [0, 3], ra: "x + 1", ri: "3" },
    tipicos: [{ resp: "3x", retro: "3·x da 3x. ¿Y el +3? Al sacar todo el 3, queda 1." }, { resp: "3(x+3)", retro: "3(x+3) da 3x + 9. El 3 ÷ 3 deja un 1." }],
    bien: "3(x + 1): del 3 sacado entero queda un 1, no nada." },
  { id: "p5", mini: "El último pedido es el más grande.", consigna: "Factoriza sacando el factor común.",
    etiqueta: [["12x^2", "cuad"], ["+"], ["8x", "lin"]], lee: "12 x al cuadrado más 8 x", sueltas: [12, 8, 0],
    pre: null, suf: null, pedida: "12x^2+8x", forma: "factor-comun", final: [["4x", "fac"], ["(3x+2)"]],
    piso: { arriba: [3, 2], izq: [4, 0], ra: "3x + 2", ri: "4x" },
    tipicos: [{ resp: "4x(3x+8)", retro: "8x ÷ 4x es 2, no 8. Divide cada término." }, { resp: "4x(3x)", retro: "4x·3x da 12x². ¿Y el 8x? Falta su término." }],
    bien: "4x(3x + 2): 4 es el mayor común de 12 y 8, y x de ambos." },
];

const MOTIVO = {
  incompleto: "Es equivalente, pero adentro aún hay algo común. Sácalo también.",
  suma: "Es equivalente, pero sigue siendo una suma. Escríbela como producto.",
  distinta: "Multiplica lo que escribiste: no da la etiqueta. Revisa cada término.",
  ilegible: "No logro leerlo. Revisa paréntesis y signos.",
  vacio: "Escribe tu respuesta en el campo.",
};

const CSS = `
.h02-escena { display: grid; justify-items: center; gap: 10px; padding: 12px; min-height: 220px; align-content: center; }
.h02-etiqueta { padding: 8px 14px; border-radius: 10px; background: #F4EBD6; color: #121418; box-shadow: 0 4px 12px rgba(0,0,0,.3); }
.h02-etiqueta .tt-t-cuad { color: #5B3FC4; } .h02-etiqueta .tt-t-lin { color: #0B6E80; } .h02-etiqueta .tt-t-cte { color: #8A5A00; } .h02-etiqueta .tt-t-fac { color: #A3236F; }
.h02-mini { margin: 0; font-size: 15px; line-height: 1.4; color: #B6BBC5; }
.h02-fijo { flex: none; font: 600 19px/1 "Geist Mono", ui-monospace, monospace; color: #F592CF; white-space: nowrap; }
.h02-fijo--suf { color: #F4F5F7; }
.h02-barra { display: flex; gap: 5px; } .h02-barra span { flex: 1; height: 6px; border-radius: 999px; background: #262A32; }
.h02-barra span[data-hecho="1"] { background: #4FC2B2; } .h02-barra span[data-hecho="0"] { background: #F28B6A; }
.h02-inicio { display: flex; align-items: flex-end; justify-content: center; gap: 0; padding: 10px 8px 0; }
.h02-acciones { display: grid; grid-template-columns: 1fr; gap: 8px; }
`;

export default function H02FactorComun({ pieza, terminar, onFallo }) {
  const [empezado, setEmpezado] = useState(false);
  const [i, setI] = useState(0);
  const [texto, setTexto] = useState("");
  const [fallos, setFallos] = useState(0);
  const [retro, setRetro] = useState(null); // { estado, texto }
  const [listo, setListo] = useState(false);
  const [resultados, setResultados] = useState([]);
  const detalle = useRef([]);
  const inicio = useRef(Date.now());
  const it = ITEMS[i];
  const id = pieza?.id ?? "pc-fac-h02-factor-comun";

  function anotar(ok, respuesta) {
    if (resultados.length > i) return;
    setResultados((r) => [...r, ok]);
    detalle.current.push({ item: it.id, ok, respuesta, orden: i + 1 });
    if (!ok) onFallo?.({ item: it.id });
  }

  function comprobar() {
    const r = revisar(texto, { pedida: it.pedida, forma: it.forma, tipicos: it.tipicos });
    if (r.motivo === "vacio" || r.motivo === "ilegible") { setRetro({ estado: "mal", texto: MOTIVO[r.motivo] }); return; }
    if (r.ok) { anotar(fallos === 0, texto); setRetro({ estado: "bien", texto: it.bien }); setListo(true); return; }
    anotar(false, texto);
    setFallos((f) => f + 1);
    setRetro({ estado: "mal", texto: r.retro ?? MOTIVO[r.motivo] });
  }

  function verRespuesta() {
    setRetro({ estado: "bien", texto: `La respuesta: ${it.final.map(([t]) => t).join("")}. ${it.bien}` });
    setListo(true);
  }

  function seguir() {
    if (i + 1 < ITEMS.length) { setI(i + 1); setTexto(""); setFallos(0); setRetro(null); setListo(false); return; }
    const aciertos = resultados.filter(Boolean).length;
    terminar?.({ pct: Math.round((aciertos / ITEMS.length) * 100), duracionMs: Date.now() - inicio.current, detalle: detalle.current });
  }

  if (!empezado) {
    return (
      <div className="tt" data-pieza={id} data-inicio-hacer>
        <style>{CSS_TALLER}{CSS}</style>
        <div className="tt-escena">
          <div className="h02-inicio">
            <Teo tamano={180} animo="tranquila" />
            <div style={{ display: "grid", justifyItems: "center", gap: 6, paddingBottom: 10 }}>
              <Ilustrado id="cinta-metrica" alto={70} />
              <Sueltas n2={1} n1={3} n0={0} U={11} etiqueta="Baldosas sueltas" />
            </div>
          </div>
        </div>
        <p className="tt-papel">Tu papel: inspector del taller de Teo</p>
        <p className="tt-texto">Teo quiere cada piso en filas iguales. Lo que se repite en todas las filas va afuera del paréntesis: es el factor común.</p>
        <h2 className="tt-consigna">Escribe lo que falta para factorizar.</h2>
        <BarraAccion><button type="button" className="tt-boton tt-boton--primario" onClick={() => setEmpezado(true)} data-empezar>Empezar</button></BarraAccion>
      </div>
    );
  }

  return (
    <div className="tt" data-pieza={id}>
      <style>{CSS_TALLER}{CSS}</style>
      <div className="h02-barra" aria-label={`Pedido ${i + 1} de ${ITEMS.length}`}>
        {ITEMS.map((x, k) => <span key={x.id} data-hecho={k < resultados.length ? (resultados[k] ? "1" : "0") : undefined} />)}
      </div>
      <div className="tt-pizarra h02-escena" data-escena>
        {listo ? (
          <Piso arriba={it.piso.arriba} izquierda={it.piso.izq} rotuloArriba={it.piso.ra} rotuloIzq={<span style={{ color: "#F592CF" }}>{it.piso.ri}</span>} anchoMax={270}
            etiqueta={`Piso en filas iguales: lados ${it.piso.ri} y ${it.piso.ra}`} />
        ) : (
          <Sueltas n2={it.sueltas[0]} n1={it.sueltas[1]} n0={it.sueltas[2]} U={it.sueltas[0] > 6 || it.sueltas[1] > 6 ? 10 : 13} etiqueta="Las baldosas del pedido, sueltas" />
        )}
        <div className="h02-etiqueta">
          <Expr partes={listo ? [...it.etiqueta, ["="], ...it.final] : it.etiqueta} etiqueta={it.lee} />
        </div>
      </div>
      <p className="h02-mini">{it.mini}</p>
      <h2 className="tt-consigna">{it.consigna}</h2>
      <EntradaMate valor={texto} onCambio={(v) => { setTexto(v); if (retro?.estado === "mal") setRetro(null); }} onEnviar={() => !listo && comprobar()} disabled={listo}
        estado={retro?.estado} etiqueta={it.consigna}
        prefijo={it.pre ? <span className="h02-fijo">{it.pre}</span> : null}
        sufijo={it.suf ? <span className="h02-fijo h02-fijo--suf">{it.suf}</span> : null} />
      {retro && <RetroTT estado={retro.estado}>{retro.texto}</RetroTT>}
      <BarraAccion>
        {listo ? (
          <button type="button" className="tt-boton tt-boton--primario" onClick={seguir} data-siguiente>{i + 1 < ITEMS.length ? "Siguiente pedido" : "Terminar"}</button>
        ) : fallos >= 2 ? (
          <div className="h02-acciones" style={{ gridTemplateColumns: "1fr 1fr" }}>
            <button type="button" className="tt-boton" onClick={verRespuesta} data-ver>Ver respuesta</button>
            <button type="button" className="tt-boton tt-boton--primario" onClick={comprobar} data-comprobar>Comprobar</button>
          </div>
        ) : (
          <button type="button" className="tt-boton tt-boton--primario" onClick={comprobar} data-comprobar>Comprobar</button>
        )}
      </BarraAccion>
    </div>
  );
}
