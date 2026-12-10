/*
 * pc-fac-h07 · EL PAR QUE CUADRA (Gen) — F6, trinomio x² + bx + c. Medio.
 *
 * Simulador con controles: dos ruedas (− / +) eligen los números p y q. En vivo
 * se ven su PRODUCTO (contra c) y su SUMA (contra b), y el piso (x+p)(x+q) se
 * arma con esos lados; solo «cuadra» —borde verde— cuando producto = c y
 * suma = b. Con números negativos el piso se cambia por la tabla de productos
 * (no hay área negativa, regla 10). Después se escribe la forma factorizada.
 * Errores del plan: E-c (buscar dos que SUMEN c), F6 y F7 (signos del par).
 */
import { useRef, useState } from "react";
import BarraAccion from "../../../../src/materias/BarraAccion.jsx";
import Formula from "../../../../src/mate/Formula.jsx";
import { CSS_TALLER, Expr, Ilustrado, Piso, RetroTT, Teo } from "./comun/taller.jsx";
import EntradaMate from "./comun/entrada.jsx";
import { revisar } from "./comun/revisor.js";

const num = (n) => (n < 0 ? `−${-n}` : `${n}`);
const term = (n) => (n < 0 ? `-${-n}` : `+${n}`);
const termTxt = (n) => (n < 0 ? `− ${-n}` : `+ ${n}`);

export const ETIQUETAS = [
  { id: "t1", b: 5, c: 6, mini: "Primera etiqueta: todo positivo." },
  { id: "t2", b: 7, c: 12, mini: "Más baldosas, mismo truco." },
  { id: "t3", b: 1, c: -6, mini: "Ahora c es negativo: un número de cada signo." },
  { id: "t4", b: -7, c: 10, mini: "c positivo pero b negativo: ¿qué signos?" },
  { id: "t5", b: -1, c: -12, mini: "La última: los dos signos en juego." },
];
const texEtq = ({ b, c }) => `x^2${b === 1 ? "+x" : b === -1 ? "-x" : term(b) + "x"}${term(c)}`;
const partesEtq = ({ b, c }) => [["x^2", "cuad"], [b < 0 ? "-" : "+"], [`${Math.abs(b) === 1 ? "" : Math.abs(b)}x`, "lin"], [c < 0 ? "-" : "+"], [`${Math.abs(c)}`, "cte"]];
const factor = (p) => `(x${term(p)})`;

const CSS = `
.h07-escena { display: grid; justify-items: center; align-content: center; gap: 10px; padding: 12px 8px; min-height: 280px; }
.h07-etq { padding: 8px 14px; border-radius: 10px; background: #F4EBD6; color: #121418; box-shadow: 0 4px 12px rgba(0,0,0,.3); }
.h07-etq .tt-t-cuad { color: #5B3FC4; } .h07-etq .tt-t-lin { color: #0B6E80; } .h07-etq .tt-t-cte { color: #8A5A00; }
.h07-ruedas { display: grid; grid-template-columns: 1fr 1fr; gap: 10px; }
.h07-rueda { display: grid; justify-items: center; gap: 6px; padding: 10px 6px; border-radius: 14px; background: #1B1E24; border: 1px solid #3A3F49; }
.h07-disco { width: 76px; height: 76px; border-radius: 50%; display: grid; place-items: center; font: 700 28px/1 "Geist Mono", monospace; color: #F2C14E;
  background: radial-gradient(circle at 35% 30%, #3a3f49, #1b1e24 70%); border: 3px solid #565C66; box-shadow: inset 0 -4px 0 rgba(0,0,0,.35); transition: transform 280ms cubic-bezier(.3,.9,.4,1); }
.h07-botones { display: grid; grid-template-columns: 1fr 1fr; gap: 6px; width: 100%; }
.h07-botones button { height: 46px; border-radius: 10px; border: 1.5px solid #3A3F49; background: #262A32; color: #F4F5F7; font: 700 22px/1 Geist, Inter, sans-serif; cursor: pointer; touch-action: manipulation; }
.h07-botones button:focus-visible { outline: 3px solid #F2C14E; outline-offset: 1px; }
.h07-medidor { display: grid; grid-template-columns: auto 1fr auto; gap: 6px 10px; align-items: center; width: 100%; max-width: 300px; font-size: 15px; }
.h07-medidor b { font: 700 17px/1 "Geist Mono", monospace; text-align: right; }
.h07-medidor i { font-style: normal; font: 700 13px/1 Geist, Inter, sans-serif; padding: 4px 8px; border-radius: 999px; }
.h07-medidor i[data-ok="1"] { background: rgba(79,194,178,.18); color: #4FC2B2; } .h07-medidor i[data-ok="0"] { background: #262A32; color: #B6BBC5; }
.h07-tabla { display: grid; grid-template-columns: auto 1fr 1fr; gap: 4px; }
.h07-tabla > span { display: grid; place-items: center; min-width: 62px; min-height: 44px; border-radius: 8px; background: #262A32; }
.h07-tabla > span[data-cab] { background: transparent; min-height: 30px; }
.h07-cuadra { outline: 3px solid #4FC2B2; outline-offset: 6px; border-radius: 6px; }
.h07-barra { display: flex; gap: 5px; } .h07-barra span { flex: 1; height: 6px; border-radius: 999px; background: #262A32; }
.h07-barra span[data-hecho="1"] { background: #4FC2B2; } .h07-barra span[data-hecho="0"] { background: #F28B6A; }
`;

function Tabla({ p, q }) {
  return (
    <div className="h07-tabla" role="img" aria-label={`Tabla de productos de x ${termTxt(p)} por x ${termTxt(q)}`}>
      <span data-cab /><span data-cab><Formula tex="x" /></span><span data-cab><Formula tex={num(p).replace("−", "-")} /></span>
      <span data-cab><Formula tex="x" /></span><span className="tt-t-cuad"><Formula tex="x^2" /></span><span className="tt-t-lin"><Formula tex={`${p < 0 ? "-" : ""}${Math.abs(p) === 1 ? "" : Math.abs(p)}x`} /></span>
      <span data-cab><Formula tex={num(q).replace("−", "-")} /></span><span className="tt-t-lin"><Formula tex={`${q < 0 ? "-" : ""}${Math.abs(q) === 1 ? "" : Math.abs(q)}x`} /></span><span className="tt-t-cte"><Formula tex={`${p * q}`} /></span>
    </div>
  );
}

export default function H07ParQueCuadra({ pieza, terminar, onFallo }) {
  const [empezado, setEmpezado] = useState(false);
  const [i, setI] = useState(0);
  const [p, setP] = useState(1);
  const [q, setQ] = useState(1);
  const [fase, setFase] = useState("girar"); // girar → escribir → listo
  const [texto, setTexto] = useState("");
  const [fallos, setFallos] = useState(0);
  const [retro, setRetro] = useState(null);
  const [resultados, setResultados] = useState([]);
  const limpio = useRef(true);
  const detalle = useRef([]);
  const inicio = useRef(Date.now());
  const e = ETIQUETAS[i];
  const id = pieza?.id ?? "pc-fac-h07-par-que-cuadra";
  const prodOk = p * q === e.c, sumaOk = p + q === e.b, cuadra = prodOk && sumaOk;
  const positivo = p > 0 && q > 0;

  function anotar(ok, respuesta) {
    setResultados((r) => [...r, ok]);
    detalle.current.push({ item: e.id, ok, respuesta, orden: i + 1 });
    if (!ok) onFallo?.({ item: e.id });
  }
  const mover = (set, v, d) => { let n = v + d; if (n === 0) n += d; set(Math.max(-12, Math.min(12, n))); setRetro(null); };

  function probar() {
    if (cuadra) { setRetro({ estado: "bien", texto: `${num(p)} y ${num(q)}: multiplican ${num(e.c)} y suman ${num(e.b)}. ¡Cuadra!` }); setFase("escribir"); return; }
    limpio.current = false;
    let t;
    if (p + q === e.c) t = `Ese par suma ${num(e.c)}, pero c se busca con el producto.`;
    else if (prodOk && p + q === -e.b) t = `Casi: tu par suma ${num(p + q)}. Cambia los dos signos.`;
    else if (prodOk) t = `Multiplican ${num(e.c)}, bien, pero suman ${num(p + q)}, no ${num(e.b)}.`;
    else if (sumaOk) t = `Suman ${num(e.b)}, bien, pero multiplican ${num(p * q)}, no ${num(e.c)}.`;
    else t = `Multiplican ${num(p * q)} y suman ${num(p + q)}. Busca producto ${num(e.c)}.`;
    setRetro({ estado: "mal", texto: t });
  }

  function comprobar() {
    const r = revisar(texto, { pedida: texEtq(e), forma: "producto" });
    if (r.motivo === "vacio" || r.motivo === "ilegible") { setRetro({ estado: "mal", texto: r.motivo === "vacio" ? "Escribe tu respuesta en el campo." : "No logro leerlo. Revisa paréntesis y signos." }); return; }
    if (r.ok) { anotar(limpio.current && fallos === 0, texto); setRetro({ estado: "bien", texto: `Eso es: ${factor(p)}${factor(q)}. Multiplícalo y vuelve a la etiqueta.`.replace(/-/g, "−") }); setFase("listo"); return; }
    setFallos((f) => f + 1);
    setRetro({ estado: "mal", texto: r.motivo === "suma" ? "Eso aún es una suma. Escribe los dos paréntesis." : `Usa el par que cuadró: ${num(p)} y ${num(q)}, cada uno con su x.` });
  }

  function verRespuesta() { anotar(false, "vio la respuesta"); setRetro({ estado: "bien", texto: `La respuesta: ${factor(p)}${factor(q)}.`.replace(/-/g, "−") }); setFase("listo"); }

  function seguir() {
    if (i + 1 < ETIQUETAS.length) { setI(i + 1); setP(1); setQ(1); setFase("girar"); setTexto(""); setFallos(0); setRetro(null); limpio.current = true; return; }
    const aciertos = resultados.filter(Boolean).length;
    terminar?.({ pct: Math.round((aciertos / ETIQUETAS.length) * 100), duracionMs: Date.now() - inicio.current, detalle: detalle.current });
  }

  if (!empezado) {
    return (
      <div className="tt" data-pieza={id} data-inicio-hacer>
        <style>{CSS_TALLER}{CSS}</style>
        <div className="tt-escena" style={{ display: "flex", alignItems: "flex-end", justifyContent: "center", gap: 4, padding: "10px 6px 8px" }}>
          <Teo tamano={180} animo="tranquila" style={{ flex: "none" }} />
          <div style={{ display: "grid", justifyItems: "center", gap: 6, flex: "none", paddingBottom: 6 }}>
            <Ilustrado id="dial-radio" alto={64} />
            <Ilustrado id="patio-cuadricula" alto={60} />
          </div>
        </div>
        <p className="tt-papel">Tu papel: inspector del taller de Teo</p>
        <p className="tt-texto">Para armar x² + bx + c, Teo necesita dos números: que multipliquen c y que sumen b.</p>
        <h2 className="tt-consigna">Gira las ruedas hasta encontrar el par que cuadra.</h2>
        <BarraAccion><button type="button" className="tt-boton tt-boton--primario" onClick={() => setEmpezado(true)} data-empezar>Empezar</button></BarraAccion>
      </div>
    );
  }

  return (
    <div className="tt" data-pieza={id}>
      <style>{CSS_TALLER}{CSS}</style>
      <div className="h07-barra" aria-label={`Etiqueta ${i + 1} de ${ETIQUETAS.length}`}>
        {ETIQUETAS.map((x, k) => <span key={x.id} data-hecho={k < resultados.length ? (resultados[k] ? "1" : "0") : undefined} />)}
      </div>
      <div className="tt-pizarra h07-escena" data-escena>
        <div className="h07-etq"><Expr partes={partesEtq(e)} etiqueta={texEtq(e)} /></div>
        <div className={cuadra ? "h07-cuadra" : undefined}>
          {positivo
            ? <Piso arriba={[1, p]} izquierda={[1, q]} rotuloArriba={`x + ${p}`} rotuloIzq={`x + ${q}`} anchoMax={240} etiqueta={`Piso de lados x más ${p} y x más ${q}`} key={`${p}-${q}`} />
            : <Tabla p={p} q={q} />}
        </div>
        <div className="h07-medidor" aria-live="polite">
          <span>Producto p·q</span><b>{num(p * q)}</b><i data-ok={prodOk ? "1" : "0"}>{prodOk ? "✓ = c" : `c = ${num(e.c)}`}</i>
          <span>Suma p + q</span><b>{num(p + q)}</b><i data-ok={sumaOk ? "1" : "0"}>{sumaOk ? "✓ = b" : `b = ${num(e.b)}`}</i>
        </div>
      </div>
      <p className="tt-texto--2" style={{ margin: 0, fontSize: 15 }}>{e.mini}</p>
      {fase === "girar" ? (
        <>
          <h2 className="tt-consigna">Busca p y q: producto c, suma b.</h2>
          <div className="h07-ruedas">
            {[["p", p, setP], ["q", q, setQ]].map(([nom, v, set]) => (
              <div key={nom} className="h07-rueda">
                <span className="tt-rotulo">Rueda {nom}</span>
                <div className="h07-disco" aria-live="polite" aria-label={`${nom} vale ${v}`} style={{ transform: `rotate(${v * 24}deg)` }}><span style={{ transform: `rotate(${-v * 24}deg)` }}>{num(v)}</span></div>
                <div className="h07-botones">
                  <button type="button" aria-label={`Bajar ${nom}`} onClick={() => mover(set, v, -1)} data-menos={nom}>−</button>
                  <button type="button" aria-label={`Subir ${nom}`} onClick={() => mover(set, v, 1)} data-mas={nom}>+</button>
                </div>
              </div>
            ))}
          </div>
        </>
      ) : (
        <>
          <h2 className="tt-consigna">Escribe la etiqueta factorizada.</h2>
          <EntradaMate valor={texto} onCambio={setTexto} onEnviar={() => fase === "escribir" && comprobar()} disabled={fase === "listo"} estado={retro?.estado} etiqueta="La etiqueta factorizada" />
        </>
      )}
      {retro && <RetroTT estado={retro.estado}>{retro.texto}</RetroTT>}
      <BarraAccion>
        {fase === "girar" ? <button type="button" className="tt-boton tt-boton--primario" onClick={probar} data-probar>Probar este par</button>
          : fase === "listo" ? <button type="button" className="tt-boton tt-boton--primario" onClick={seguir} data-siguiente>{i + 1 < ETIQUETAS.length ? "Siguiente etiqueta" : "Terminar"}</button>
          : fallos >= 2 ? (
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 8 }}>
              <button type="button" className="tt-boton" onClick={verRespuesta} data-ver>Ver respuesta</button>
              <button type="button" className="tt-boton tt-boton--primario" onClick={comprobar} data-comprobar>Comprobar</button>
            </div>
          ) : <button type="button" className="tt-boton tt-boton--primario" onClick={comprobar} data-comprobar>Comprobar</button>}
      </BarraAccion>
    </div>
  );
}
