/*
 * pc-fac-h06 · EL PISO CUADRADO (Gen) — F5, trinomio cuadrado perfecto. Medio.
 *
 * Ataca el error más famoso del tema, E-a: (a+b)² = a² + b². El cliente pide
 * un piso cuadrado de lado x + a; Teo ya puso el x² y los a² cuadritos. El
 * inspector agrega tiras x con un contador y ve en vivo los huecos: el piso solo
 * cierra con 2a tiras (las dos franjas ab «que faltaban», plan F5). Luego
 * escribe el término del medio. En el último pedido va al revés (factorizar):
 * recibe x² + 8x + 16, ajusta el lado x + □ hasta que el piso calce y escribe (x+4)².
 */
import { useRef, useState } from "react";
import BarraAccion from "../../../../src/materias/BarraAccion.jsx";
import { CSS_TALLER, Expr, Ilustrado, RetroTT, Teo } from "./comun/taller.jsx";
import EntradaMate from "./comun/entrada.jsx";
import { revisar } from "./comun/revisor.js";

export const PEDIDOS = [
  { id: "c1", a: 3, mini: "El cliente pidió un piso cuadrado de lado x\u00a0+\u00a03." },
  { id: "c2", a: 2, mini: "Mismo cliente, otro cuarto: ahora el lado es x\u00a0+\u00a02." },
  { id: "c3", a: 5, mini: "La sala grande: lado x\u00a0+\u00a05." },
  { id: "c4", a: 4, alReves: true, mini: "Ahora llega solo la etiqueta x²\u00a0+\u00a08x\u00a0+\u00a016. ¿De qué lado es el piso?" },
];

const CSS = `
.h06-escena { display: grid; justify-items: center; align-content: center; gap: 8px; padding: 12px 8px; min-height: 270px; }
.h06-cont { display: grid; grid-template-columns: 52px 1fr 52px; align-items: center; gap: 10px; }
.h06-cont button { height: 52px; border-radius: 12px; border: 1.5px solid #3A3F49; background: #262A32; color: #F4F5F7; font: 700 24px/1 Geist, Inter, sans-serif; cursor: pointer; touch-action: manipulation; }
.h06-cont button:focus-visible { outline: 3px solid #F2C14E; outline-offset: 2px; }
.h06-cont output { text-align: center; font: 600 17px/1.2 Geist, Inter, sans-serif; }
.h06-cont output b { font: 700 24px/1 "Geist Mono", monospace; color: #4FC9E0; }
.h06-hueco { position: absolute; border: 1.5px dashed rgba(244,245,247,.45); border-radius: 3px; }
.h06-sobra { position: relative; display: inline-block; margin: 2px; }
.h06-etq { padding: 6px 12px; border-radius: 10px; background: #F4EBD6; color: #121418; }
.h06-etq .tt-t-cuad { color: #5B3FC4; } .h06-etq .tt-t-lin { color: #0B6E80; } .h06-etq .tt-t-cte { color: #8A5A00; }
.h06-barra { display: flex; gap: 5px; } .h06-barra span { flex: 1; height: 6px; border-radius: 999px; background: #262A32; }
.h06-barra span[data-hecho="1"] { background: #4FC2B2; } .h06-barra span[data-hecho="0"] { background: #F28B6A; }
`;

/* El piso de lado x + a con n tiras puestas (alternan derecha y abajo) y los huecos que quedan. */
function PisoAbierto({ a, n, unos, anchoMax = 260 }) {
  const U = Math.max(10, Math.min(24, Math.floor((anchoMax - 30) / (3.25 + a))));
  const X = Math.round(U * 3.25);
  const der = Math.min(a, Math.ceil(n / 2)), aba = Math.min(a, Math.floor(n / 2));
  const extra = Math.max(0, n - der - aba);
  /* Si n es impar y la derecha ya está llena, la tira va abajo. */
  const derF = Math.min(a, n - Math.min(a, Math.floor(n / 2))), abaF = Math.min(a, n - derF);
  const lado = X + a * U;
  const cel = [];
  cel.push(<span key="x2" className="tt-baldosa" data-p="cuad" style={{ left: 0, top: 0, width: X, height: X }} />);
  for (let k = 0; k < a; k++) {
    cel.push(k < derF ? <span key={`d${k}`} className="tt-baldosa tt-cae" data-p="lin" style={{ left: X + k * U, top: 0, width: U, height: X }} />
      : <span key={`dh${k}`} className="h06-hueco" style={{ left: X + k * U, top: 0, width: U, height: X }} />);
    cel.push(k < abaF ? <span key={`b${k}`} className="tt-baldosa tt-cae" data-p="lin" style={{ left: 0, top: X + k * U, width: X, height: U }} />
      : <span key={`bh${k}`} className="h06-hueco" style={{ left: 0, top: X + k * U, width: X, height: U }} />);
  }
  for (let i = 0; i < unos; i++) {
    const fx = i % a, fy = Math.floor(i / a);
    if (fy < a) cel.push(<span key={`u${i}`} className="tt-baldosa" data-p="cte" style={{ left: X + fx * U, top: X + fy * U, width: U, height: U }} />);
  }
  const cerrado = derF === a && abaF === a && extra === 0;
  return (
    <div style={{ display: "grid", justifyItems: "center", gap: 6 }}>
      <div role="img" aria-label={`Piso de lado x + ${a}: ${n} tiras x puestas de ${2 * a}${cerrado ? ", cerrado" : ""}`}
        style={{ position: "relative", width: lado, height: lado, outline: cerrado ? "3px solid #4FC2B2" : "2px dashed rgba(244,245,247,.35)", outlineOffset: 4, borderRadius: 4 }}>
        {cel}
      </div>
      {extra > 0 && (
        <div aria-label={`${extra} tiras sobran`} style={{ display: "flex", flexWrap: "wrap", justifyContent: "center", alignItems: "center", gap: 2 }}>
          <span className="tt-rotulo" style={{ color: "#F28B6A" }}>Sobran:</span>
          {Array.from({ length: extra }, (_, k) => <span key={k} className="tt-baldosa h06-sobra" data-p="lin" style={{ width: X, height: U }} />)}
        </div>
      )}
    </div>
  );
}

export default function H06PisoCuadrado({ pieza, terminar, onFallo }) {
  const [empezado, setEmpezado] = useState(false);
  const [i, setI] = useState(0);
  const [n, setN] = useState(0); // tiras puestas (o, al revés, el número del lado)
  const [fase, setFase] = useState("armar"); // armar → escribir → listo
  const [texto, setTexto] = useState("");
  const [fallos, setFallos] = useState(0);
  const [retro, setRetro] = useState(null);
  const [resultados, setResultados] = useState([]);
  const limpio = useRef(true);
  const detalle = useRef([]);
  const inicio = useRef(Date.now());
  const pd = PEDIDOS[i];
  const a = pd.a;
  const id = pieza?.id ?? "pc-fac-h06-piso-cuadrado";

  function anotar(ok, respuesta) {
    setResultados((r) => [...r, ok]);
    detalle.current.push({ item: pd.id, ok, respuesta, orden: i + 1 });
    if (!ok) onFallo?.({ item: pd.id });
  }

  function cerrar() {
    if (pd.alReves) {
      if (n === a) { setRetro({ estado: "bien", texto: `Lado x + ${a}: 16 cuadritos y 8 tiras, justo la etiqueta.` }); setFase("escribir"); return; }
      limpio.current = false;
      setRetro({ estado: "mal", texto: n === 0 ? "Elige un lado: x + 1, x + 2…" : n * n < 16 ? `Con x + ${n} caben ${n * n} cuadritos y ${2 * n} tiras: faltan.` : `Con x + ${n} harían falta ${n * n} cuadritos y ${2 * n} tiras: sobran.` });
      return;
    }
    if (n === 2 * a) { setRetro({ estado: "bien", texto: `Cerrado: ${2 * a} tiras, ${a} a la derecha y ${a} abajo.` }); setFase("escribir"); return; }
    limpio.current = false;
    let t;
    if (n === 0) t = `Sin tiras no cierra: (x+${a})² no es x² + ${a * a}.`;
    else if (n === a) t = `Con ${a} queda una franja vacía: son dos franjas de ${a}.`;
    else if (n < 2 * a) t = "Aún hay huecos. Cuenta los de la derecha y los de abajo.";
    else t = `Sobran tiras: el lado x + ${a} solo tiene sitio para ${2 * a}.`;
    setRetro({ estado: "mal", texto: t });
  }

  function comprobar() {
    const r = pd.alReves
      ? revisar(texto, { pedida: "x^2+8x+16", forma: "producto", tipicos: [{ resp: "(x+8)^2", retro: "(x+8)² daría 64 cuadritos. El lado sale de √16 = 4." }, { resp: "(x+16)^2", retro: "El 16 es el área de la esquina; su lado es 4." }] })
      : revisar(texto, { pedida: String(2 * a), forma: "libre", tipicos: [{ resp: String(a), retro: `Cuenta ambas franjas: ${a} a la derecha y ${a} abajo.` }, { resp: String(a * a), retro: `${a * a} son los cuadritos. Las tiras x son ${2 * a}.` }] });
    if (r.motivo === "vacio" || r.motivo === "ilegible") { setRetro({ estado: "mal", texto: r.motivo === "vacio" ? "Escribe tu respuesta en el campo." : "No logro leerlo. Revisa paréntesis y signos." }); return; }
    if (r.ok) {
      anotar(limpio.current && fallos === 0, texto);
      setRetro({ estado: "bien", texto: pd.alReves ? "x² + 8x + 16 = (x + 4)²: trinomio cuadrado perfecto, factorizado." : `(x + ${a})² = x² + ${2 * a}x + ${a * a}. El ${2 * a}x es el doble producto.` });
      setFase("listo"); return;
    }
    setFallos((f) => f + 1);
    setRetro({ estado: "mal", texto: r.retro ?? (r.motivo === "suma" ? "Escríbelo como producto: el lado al cuadrado." : "No da. Cuenta las tiras del piso cerrado.") });
  }

  function verRespuesta() { anotar(false, "vio la respuesta"); setRetro({ estado: "bien", texto: pd.alReves ? "La respuesta: (x + 4)²." : `La respuesta: ${2 * a}, el doble de ${a}.` }); setFase("listo"); }

  function seguir() {
    if (i + 1 < PEDIDOS.length) { setI(i + 1); setN(0); setFase("armar"); setTexto(""); setFallos(0); setRetro(null); limpio.current = true; return; }
    const aciertos = resultados.filter(Boolean).length;
    terminar?.({ pct: Math.round((aciertos / PEDIDOS.length) * 100), duracionMs: Date.now() - inicio.current, detalle: detalle.current });
  }

  if (!empezado) {
    return (
      <div className="tt" data-pieza={id} data-inicio-hacer>
        <style>{CSS_TALLER}{CSS}</style>
        <div className="tt-escena" style={{ display: "flex", alignItems: "flex-end", justifyContent: "center", gap: 4, padding: "10px 6px 8px" }}>
          <Teo tamano={180} animo="tranquila" style={{ flex: "none" }} />
          <div style={{ display: "grid", justifyItems: "center", gap: 6, flex: "none", paddingBottom: 6 }}>
            <Ilustrado id="patio-cuadricula" alto={70} />
            <Ilustrado id="cinta-metrica" alto={48} />
          </div>
        </div>
        <p className="tt-papel">Tu papel: inspector del taller de Teo</p>
        <p className="tt-texto">Un cliente quiere pisos cuadrados. Teo ya puso el x² y los cuadritos de la esquina; faltan las tiras x.</p>
        <h2 className="tt-consigna">Agrega las tiras que faltan para cerrar el cuadrado.</h2>
        <BarraAccion><button type="button" className="tt-boton tt-boton--primario" onClick={() => setEmpezado(true)} data-empezar>Empezar</button></BarraAccion>
      </div>
    );
  }

  const ladoVis = pd.alReves ? Math.max(1, n) : a;
  return (
    <div className="tt" data-pieza={id}>
      <style>{CSS_TALLER}{CSS}</style>
      <div className="h06-barra" aria-label={`Pedido ${i + 1} de ${PEDIDOS.length}`}>
        {PEDIDOS.map((x, k) => <span key={x.id} data-hecho={k < resultados.length ? (resultados[k] ? "1" : "0") : undefined} />)}
      </div>
      <div className="tt-pizarra h06-escena" data-escena>
        {pd.alReves ? (
          <>
            <div className="h06-etq"><Expr partes={[["x^2", "cuad"], ["+"], ["8x", "lin"], ["+"], ["16", "cte"]]} etiqueta="x al cuadrado más 8 x más 16" /></div>
            <PisoAbierto a={ladoVis} n={2 * ladoVis} unos={ladoVis * ladoVis} anchoMax={250} />
            <p className="tt-rotulo">{n === 0 ? "Elige el lado" : `Lado x + ${n}: ${n * n} cuadritos · ${2 * n} tiras`}</p>
          </>
        ) : (
          <>
            <p className="tt-rotulo">Lado x + {a}</p>
            <PisoAbierto a={a} n={n} unos={a * a} />
          </>
        )}
      </div>
      <p className="tt-texto--2" style={{ margin: 0, fontSize: 15 }}>{pd.mini}</p>
      {fase === "armar" && (
        <>
          <h2 className="tt-consigna">{pd.alReves ? "Ajusta el lado hasta que el piso calce." : "Agrega tiras x hasta cerrar el cuadrado."}</h2>
          <div className="h06-cont">
            <button type="button" aria-label={pd.alReves ? "Lado más corto" : "Quitar una tira"} onClick={() => { setN((v) => Math.max(0, v - 1)); setRetro(null); }} data-menos>−</button>
            <output aria-live="polite">{pd.alReves ? <>lado x + <b>{n}</b></> : <><b>{n}</b> tiras x</>}</output>
            <button type="button" aria-label={pd.alReves ? "Lado más largo" : "Poner una tira"} onClick={() => { setN((v) => Math.min(pd.alReves ? 6 : 2 * a + 4, v + 1)); setRetro(null); }} data-mas>+</button>
          </div>
        </>
      )}
      {(fase === "escribir" || fase === "listo") && (
        <>
          <h2 className="tt-consigna">{pd.alReves ? "Escribe la etiqueta factorizada." : "Escribe el término del medio."}</h2>
          <EntradaMate valor={texto} onCambio={setTexto} onEnviar={() => fase === "escribir" && comprobar()} disabled={fase === "listo"} estado={retro?.estado}
            etiqueta={pd.alReves ? "La etiqueta factorizada" : "El coeficiente del término del medio"}
            prefijo={pd.alReves ? null : <span style={{ font: '600 17px/1 "Geist Mono", monospace', whiteSpace: "nowrap" }}>{`(x+${a})²=x²+`}</span>}
            sufijo={pd.alReves ? null : <span style={{ font: '600 17px/1 "Geist Mono", monospace', whiteSpace: "nowrap" }}>{`x+${a * a}`}</span>} />
        </>
      )}
      {retro && <RetroTT estado={retro.estado}>{retro.texto}</RetroTT>}
      <BarraAccion>
        {fase === "armar" ? (
          <button type="button" className="tt-boton tt-boton--primario" onClick={cerrar} data-cerrar>{pd.alReves ? "Probar este lado" : "Cerrar el piso"}</button>
        ) : fase === "listo" ? (
          <button type="button" className="tt-boton tt-boton--primario" onClick={seguir} data-siguiente>{i + 1 < PEDIDOS.length ? "Siguiente pedido" : "Terminar"}</button>
        ) : fallos >= 2 ? (
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 8 }}>
            <button type="button" className="tt-boton" onClick={verRespuesta} data-ver>Ver respuesta</button>
            <button type="button" className="tt-boton tt-boton--primario" onClick={comprobar} data-comprobar>Comprobar</button>
          </div>
        ) : <button type="button" className="tt-boton tt-boton--primario" onClick={comprobar} data-comprobar>Comprobar</button>}
      </BarraAccion>
    </div>
  );
}
