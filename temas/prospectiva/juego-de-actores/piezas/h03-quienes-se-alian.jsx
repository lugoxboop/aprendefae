/*
 * pro-ja-h03 · ¿QUIÉNES SE ALÍAN? (Gen) — JA3 (E-JA3). Medio, 25 FP.
 *
 * Ingenio: la matriz de posiciones de cinco actores ya está llena. La gerente quiere saber con quién
 * buscar alianza y de quién esperar conflicto. El analista LEE la matriz y une, en la red de
 * actores, el par que comparte más objetivos; la línea aparece con su número y luego se dibuja el
 * gráfico de convergencias completo, para comparar. Después, el par que más se enfrenta (gráfico de
 * divergencias, rosa y discontinuo). Cierra con dos trampas de conteo: el 0 no enfrenta (E-JA3) y dos
 * −1 al MISMO objetivo sí unen, pero a objetivos distintos no.
 * Gancho visual: la red de cinco actores donde la línea que tú trazas se compara con todas las demás.
 * Progresión: convergencia (par evidente) → divergencia (hay que mirar signos opuestos) → contar con
 * un 0 → contar con −1 compartidos.
 * Respaldo: práctica de recuperación con la matriz a la vista (Roediger y Karpicke, 2006); contraste
 * entre ejemplos que se parecen (variación, Marton, 2015).
 * Fidelidad: plan T7 JA3 (Godet, ficha 7, fase 3): convergencia = misma postura no nula frente a un
 * objetivo; divergencia = posturas opuestas. Matriz inventada para el caso Altomira.
 * Palabras: contexto 26, reto 10; retros ≤ 15.
 */
import { useEffect, useState } from "react";
import { BotonSeguir, CSS_PF, Elige, Escena, Gato, Gerente, PAPEL_PF, Portada, Progreso, RetroOF, barajar, useRonda } from "../../comun/hacer.jsx";
import { ACTORES, CSS_JA, Grafo, MatrizPosiciones, convergencias, divergencias } from "../../comun/actores.jsx";

export const OBJETIVOS = [
  { id: "min", corto: "Precio mínimo" }, { id: "sello", corto: "Sello" },
  { id: "tostar", corto: "Tostar aquí" }, { id: "via", corto: "Vía al puerto" },
];
export const ACT = ["caf", "ger", "com", "gob", "amb"];
export const M = [
  [1, 0, 1, 1], // caficultores
  [1, 1, 1, 1], // gerencia
  [-1, 1, -1, 0], // comprador
  [0, -1, 1, 1], // gobierno
  [1, 1, -1, -1], // ambiental
];
const IX = Object.fromEntries(ACT.map((a, i) => [a, i]));
const todos = (fn) => { const p = []; for (let i = 0; i < ACT.length; i++) for (let j = i + 1; j < ACT.length; j++) p.push({ a: ACT[i], b: ACT[j], valor: fn(M, i, j) }); return p; };
const nombre = (a) => ACTORES[a].corto.toLowerCase();

export const ITEMS = [
  { id: "conv", tipo: "par", modo: "conv", par: ["caf", "ger"], consigna: "Une el par que comparte más objetivos.",
    bien: "Caficultores y gerencia: 3 objetivos con el mismo signo. Aliados naturales." },
  { id: "div", tipo: "par", modo: "div", par: ["gob", "amb"], consigna: "Une el par que se enfrenta en más objetivos.",
    bien: "Gobierno y ambiental: signos opuestos en sello, tostar y vía. Conflicto probable." },
  { id: "cero", tipo: "num", modo: "div", par: ["caf", "ger"], consigna: "¿En cuántos objetivos se enfrentan caficultores y gerencia?", correcta: 0,
    retro: { 1: "El 0 de los caficultores en el sello es neutral: no enfrenta.", 2: "Mira los signos: no hay ningún +1 contra −1.", 3: "Comparten tres objetivos: no se enfrentan en ninguno." },
    bien: "Ninguno: el 0 en el sello no es desacuerdo." },
  { id: "menos", tipo: "elige", modo: "conv", par: ["com", "amb"], consigna: "¿Cuántas convergencias tienen comprador y ambiental?",
    correcta: "dos",
    opciones: [
      { id: "dos", texto: "2: sello (+1 y +1) y tostar aquí (−1 y −1)", retro: "Rechazar juntos el mismo objetivo también los une." },
      { id: "uno", texto: "1: solo el sello; dos −1 no unen", retro: "Los dos rechazan tostar aquí: eso también es convergencia." },
      { id: "tres", texto: "3: también sus −1 en precio y en vía", retro: "Esos −1 son a objetivos distintos: no los une." },
    ] },
];

export default function H03QuienesSeAlian({ pieza, terminar, onFallo }) {
  const id = pieza?.id ?? "pro-ja-h03-quienes-se-alian";
  const [empezado, setEmpezado] = useState(false);
  const ronda = useRonda(ITEMS.length, terminar);
  const [st, setSt] = useState({ fallos: 0, elegidos: [], intento: null, retro: null, marcas: {} });
  const [opc, setOpc] = useState(ITEMS[3].opciones);
  useEffect(() => { setSt({ fallos: 0, elegidos: [], intento: null, retro: null, marcas: {} }); }, [ronda.paso]);
  if (!empezado) {
    return (
      <Portada id={id} css={CSS_PF + CSS_JA} onEmpezar={() => { setOpc(barajar(ITEMS[3].opciones)); setEmpezado(true); }}
        escena={<Escena izq={{ id: "apreton-manos", alto: 62 }} mascota={<Gerente tamano={160} style={{ flex: "none", margin: "0 -4px" }} />} der={{ id: "mesa-conferencias", alto: 60 }} alto={206} />}
        papel={PAPEL_PF}
        contexto="La matriz de posiciones de cinco actores ya está llena (el sello es el ambiental obligatorio). La gerente quiere saber con quién aliarse y de quién esperar conflicto."
        reto="Lee la matriz y une a los actores en la red." />
    );
  }
  const it = ITEMS[ronda.paso];
  const modo = it.modo;
  const fn = modo === "conv" ? convergencias : divergencias;
  const parValor = (a, b) => fn(M, IX[a], IX[b]);
  function resolver(ok, resp) { ronda.anotar(it.id, ok, resp); }
  function tocarNodo(a) {
    if (it.tipo !== "par" || ronda.resuelto || st.fallos >= 2) return;
    if (st.elegidos.includes(a)) { setSt({ ...st, elegidos: st.elegidos.filter((x) => x !== a) }); return; }
    const el = [...st.elegidos, a];
    if (el.length < 2) { setSt({ ...st, elegidos: el, intento: null, retro: null }); return; }
    const [x, y] = el; const v = parValor(x, y);
    const ok = it.par.includes(x) && it.par.includes(y);
    const intento = { a: x, b: y, valor: v };
    if (ok) { setSt({ ...st, elegidos: el, intento, retro: { estado: "bien", texto: it.bien } }); resolver(st.fallos === 0, `${x}-${y}`); return; }
    const f = st.fallos + 1; onFallo?.({ item: it.id, eleccion: `${x}-${y}` });
    const max = parValor(...it.par);
    setSt({ ...st, fallos: f, elegidos: [], intento, retro: { estado: "mal", texto: `${ACTORES[x].corto} y ${nombre(y)}: ${v} ${modo === "conv" ? "compartido" : "enfrentado"}${v === 1 ? "" : "s"}. Hay un par con ${max}.` } });
    if (f >= 2) setTimeout(() => { setSt((s) => ({ ...s, elegidos: it.par, intento: { a: it.par[0], b: it.par[1], valor: max }, retro: { estado: "bien", texto: it.bien } })); resolver(false, `${x}-${y}`); }, 1300);
  }
  function tocarNum(n) {
    if (ronda.resuelto || st.fallos >= 2) return;
    if (n === it.correcta) { setSt({ ...st, marcas: { [n]: "bien" }, retro: { estado: "bien", texto: it.bien } }); resolver(st.fallos === 0, String(n)); return; }
    const f = st.fallos + 1; onFallo?.({ item: it.id, eleccion: String(n) });
    setSt({ ...st, fallos: f, marcas: { ...st.marcas, [n]: "mal" }, retro: { estado: "mal", texto: it.retro[n] } });
    if (f >= 2) setTimeout(() => { setSt((s) => ({ ...s, marcas: { ...s.marcas, [it.correcta]: "bien" }, retro: { estado: "bien", texto: it.bien } })); resolver(false, String(n)); }, 1100);
  }
  // Qué líneas se ven: mientras se busca, solo el intento; resuelto, todo el gráfico para comparar.
  const verTodo = ronda.resuelto && it.tipo === "par";
  const pares = verTodo ? todos(fn) : it.tipo === "par" ? (st.intento ? [st.intento] : []) : (ronda.resuelto ? [{ a: it.par[0], b: it.par[1], valor: parValor(...it.par) }] : []);
  return (
    <div className="of" data-pieza={id}>
      <style>{CSS_PF + CSS_JA + CSS_H03}</style>
      <Progreso total={ITEMS.length} resultados={ronda.resultados} />
      <MatrizPosiciones actores={ACT} objetivos={OBJETIVOS} m={M} />
      <h2 className="of-consigna" key={it.id}>{it.consigna}</h2>
      <div className="h03-red">
        <p className="h03-tit" data-modo={modo}><span aria-hidden="true" /> {modo === "conv" ? "Convergencias: objetivos con el mismo signo" : "Divergencias: objetivos con signos opuestos"}</p>
        <Grafo actores={ACT} pares={pares} tipo={modo} elegidos={it.tipo === "par" ? st.elegidos : it.par}
          marcaPar={verTodo ? { a: it.par[0], b: it.par[1] } : null} onTocar={it.tipo === "par" ? tocarNodo : null} deshabilitado={ronda.resuelto || st.fallos >= 2} alto={250} max={3} />
        {it.tipo === "par" && !ronda.resuelto && <p className="h03-ayuda">Toca dos actores. {st.elegidos.length === 1 ? `Elegiste ${nombre(st.elegidos[0])}.` : ""}</p>}
      </div>
      {it.tipo === "num" && (
        <div className="h03-nums" role="group" aria-label="Número de objetivos">
          {[0, 1, 2, 3].map((n) => <button key={n} type="button" className="of-boton h03-num" data-opcion={n} data-marca={st.marcas[n]} disabled={ronda.resuelto || st.fallos >= 2} onClick={() => tocarNum(n)}>{n}</button>)}
        </div>
      )}
      {it.tipo === "elige" ? (
        <Elige opciones={opc} correcta={it.correcta} etiqueta="Respuestas" onFallo={(x) => onFallo?.({ item: it.id, eleccion: x })} onResuelta={({ ok, eleccion }) => resolver(ok, eleccion)} />
      ) : <RetroOF estado={st.retro?.estado}>{st.retro?.texto}</RetroOF>}
      {ronda.resuelto && ronda.ultimo && <div className="h03-cierre of-cae"><Gato tamano={60} animo="feliz" /><p>Se cuenta objetivo por objetivo: mismo signo une, signo opuesto enfrenta, el 0 no cuenta.</p></div>}
      <BotonSeguir ronda={ronda} />
    </div>
  );
}

const CSS_H03 = `
.h03-red { display: grid; gap: 6px; }
.h03-tit { margin: 0; display: flex; align-items: center; gap: 6px; font: 700 13px/1.3 Geist, Inter, sans-serif; color: #D7DAE0; }
.h03-tit span { width: 22px; height: 0; border-top: 4px solid #B9A4FF; flex: none; }
.h03-tit[data-modo="div"] span { border-top: 4px dashed #F592CF; }
.h03-ayuda { margin: 0; text-align: center; font: 600 13px/1.3 Geist, Inter, sans-serif; color: #F2C14E; }
.h03-nums { display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 8px; }
.h03-num { font: 700 22px/1 "Geist Mono", monospace; min-height: 52px; }
.h03-num[data-marca="bien"] { border-color: #3CCB8F; }
.h03-num[data-marca="mal"] { border-color: #FF6B5A; }
.h03-cierre { display: flex; gap: 8px; align-items: center; padding: 8px 10px; border-radius: 12px; background: #1B1E24; border: 1px solid #3A3F49; }
.h03-cierre p { margin: 0; font: 600 14px/1.35 Geist, Inter, sans-serif; color: #F4F5F7; }
`;
