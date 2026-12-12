/*
 * c1-exp-h03 · TRADUCE (Gen) — L4 logaritmo: log_a x = y ⟺ aʸ = x. Fácil, 10 FP.
 *
 * Ingenio: el analista tiene un TRADUCTOR (la máquina de escribir ilustrada): arriba llega una
 * cifra de la campaña en una forma; abajo está la otra forma con tres casillas vacías —base,
 * número, exponente— que se llenan tocando fichas. Las casillas llevan nombre y color (base
 * violeta, número ámbar, exponente cian), y el mismo color en la forma de arriba: se ve que son
 * las mismas tres cosas en otro orden. Si una casilla queda mal, se marca sola y su retro dice
 * qué papel juega ese número (no «incorrecto»).
 * Error del plan: «log_a x como a por x» y confundir base con número (t1, t3), el exponente
 * negativo (t5) y ln (t4). Fichas sobrantes que tientan: el producto (10 → 30, 3·4 = 12).
 * Progresión: exp → log con base 2 → base 10 (sin escribirla) → log → exp → ln → exponente
 * negativo.
 * Respaldo: traducir entre representaciones (Ainsworth, 2006); señalización por color y por
 * nombre (Mayer); recuperación de la definición del Aprender L4.
 */
import { useState } from "react";
import BarraAccion from "../../../../src/materias/BarraAccion.jsx";
import { BotonSeguir, CSS_DG, CSS_EA, CSS_EO, CSS_FL, CSS_OF, CSS_PR, Escena, FormaTex, Gato, Ilustrado, PAPEL, Portada, Progreso, ROL_CASILLA, RetroOF, Teo, barajar, useRonda } from "./comun-hacer.jsx";

export const FRASES = [
  { id: "t1", dato: "En 5 horas, la noticia falsa se multiplicó por 32.", de: "exp", vals: { base: "2", num: "32", exp: "5" }, fichas: ["2", "5", "32", "10"],
    bien: "2⁵ = 32 se lee log₂ 32 = 5: «¿2 a la qué da 32? A la 5»." },
  { id: "t2", dato: "La meta de la semana son mil votos nuevos: 10³ = 1000.", de: "exp", diez: true, vals: { base: "10", num: "1000", exp: "3" }, fichas: ["10", "3", "1000", "30"],
    bien: "log 1000 = 3: sin base escrita, la base es 10." },
  { id: "t3", dato: "Una cadena: cada persona reenvía a 3. Tras 4 rondas, 81 la tienen.", de: "log", vals: { base: "3", num: "81", exp: "4" }, fichas: ["3", "4", "81", "12"],
    bien: "log₃ 81 = 4 es lo mismo que 3⁴ = 81." },
  { id: "t4", dato: "A la hora 0 de un modelo con base e, hay 1 persona: e⁰ = 1.", de: "exp", nat: true, vals: { base: "e", num: "1", exp: "0" }, fichas: ["e", "0", "1", "10"],
    bien: "ln 1 = 0, porque e⁰ = 1. ln es el log con base e." },
  { id: "t5", dato: "A la tinta del cartel le queda 1/8 tras 3 lluvias que borran la mitad.", de: "log", vals: { base: "2", num: "1/8", exp: "-3" }, fichas: ["2", "-3", "1/8", "3", "8"],
    bien: "log₂(1/8) = −3 es 2⁻³ = 1/8: el exponente puede ser negativo." },
];
const ORDEN = ["base", "num", "exp"];
const ver = (v) => String(v).replace("-", "−");

function retroCasilla(k, dado, f) {
  const v = f.vals;
  if (k === "base" && dado === v.num) return "Cambiaste base y número: la base es la que se multiplica.";
  if (k === "num" && dado === v.base) return "Cambiaste número y base: el número es el resultado de la potencia.";
  if (k === "num" && dado === v.exp) return "El exponente es lo que responde el log; el número es el resultado.";
  if (k === "exp" && dado === v.num) return "El número va dentro del log; el exponente es la respuesta.";
  if (k === "exp" && dado === "3" && v.exp === "-3") return "1/8 es más pequeño que 1: el exponente es negativo.";
  if (k === "num" && dado === "8" && v.num === "1/8") return "Lo que queda es 1/8, no 8: ese es el número.";
  if ((dado === "30" || dado === "12")) return "No se multiplica base por exponente: el log cuenta pasos.";
  return { base: "La base es la misma en las dos formas.", num: "El número es el resultado de la potencia.", exp: "El exponente es lo que responde el log." }[k];
}

export default function H03Traduce({ pieza, terminar, onFallo }) {
  const id = pieza?.id ?? "c1-exp-h03-traduce";
  const [empezado, setEmpezado] = useState(false);
  const ronda = useRonda(FRASES.length, terminar);
  const f = FRASES[ronda.paso];
  const [vals, setVals] = useState({ base: null, num: null, exp: null });
  const [activa, setActiva] = useState("base");
  const [marcas, setMarcas] = useState({});
  const [fallos, setFallos] = useState(0);
  const [retro, setRetro] = useState(null);
  const [fichas, setFichas] = useState(() => barajar(FRASES[0].fichas));
  const css = CSS_OF + CSS_EA + CSS_PR + CSS_DG + CSS_FL + CSS_EO;

  if (!empezado) {
    return (
      <Portada id={id} css={css} onEmpezar={() => setEmpezado(true)}
        escena={<Escena izq={{ id: "maquina-escribir", alto: 96 }} mascota={<Teo tamano={160} style={{ flex: "none", margin: "0 -4px" }} />} der={{ id: "celular", alto: 86 }} alto={214} />}
        papel={PAPEL}
        contexto="Las cifras de la campaña llegan como potencia o como logaritmo. El informe necesita la otra forma. Cifras de ejemplo."
        reto="Llena las casillas de la otra forma con las fichas." />
    );
  }

  const listo = ronda.resuelto;
  const a = f.de === "exp" ? "log" : "exp";
  function poner(ficha) {
    if (listo) return;
    const nuevo = { ...vals, [activa]: ficha };
    setVals(nuevo); setMarcas((m) => ({ ...m, [activa]: undefined })); setRetro(null);
    const sig = ORDEN.find((k) => nuevo[k] == null);
    if (sig) setActiva(sig);
  }
  function tocarCasilla(k) { if (listo) return; setActiva(k); setVals((v) => ({ ...v, [k]: null })); setMarcas((m) => ({ ...m, [k]: undefined })); setRetro(null); }
  function comprobar() {
    if (ORDEN.some((k) => vals[k] == null)) { setRetro({ estado: "mal", texto: "Faltan casillas: toca una ficha para cada una." }); return; }
    const malas = ORDEN.filter((k) => vals[k] !== f.vals[k]);
    if (!malas.length) { setMarcas({ base: "bien", num: "bien", exp: "bien" }); setRetro({ estado: "bien", texto: f.bien }); ronda.anotar(f.id, fallos === 0, ORDEN.map((k) => vals[k]).join("|")); return; }
    const n = fallos + 1; setFallos(n); onFallo?.({ item: f.id });
    if (n >= 2) { setVals(f.vals); setMarcas({ base: "bien", num: "bien", exp: "bien" }); setRetro({ estado: "bien", texto: `Así queda. ${f.bien}` }); ronda.anotar(f.id, false, ORDEN.map((k) => vals[k]).join("|")); return; }
    const m = {}; ORDEN.forEach((k) => { m[k] = malas.includes(k) ? "mal" : "bien"; }); setMarcas(m);
    setRetro({ estado: "mal", texto: retroCasilla(malas[0], vals[malas[0]], f) });
    setActiva(malas[0]);
  }
  function seguir() {
    const sig = FRASES[ronda.paso + 1];
    setVals({ base: null, num: null, exp: null }); setActiva("base"); setMarcas({}); setFallos(0); setRetro(null);
    if (sig) setFichas(barajar(sig.fichas));
    ronda.seguir();
  }
  const usadas = new Set(Object.values(vals).filter(Boolean));

  return (
    <div className="of" data-pieza={id}>
      <style>{css}</style>
      <Progreso total={FRASES.length} resultados={ronda.resultados} />
      <div className="eo-dato of-cae" key={f.id}>
        <Ilustrado id="maquina-escribir" alto={58} style={{ flex: "none" }} />
        <div style={{ minWidth: 0 }}>
          <p className="of-rotulo">Cifra {ronda.paso + 1} de {FRASES.length}</p>
          <p className="eo-frase">{f.dato}</p>
        </div>
      </div>
      <div className="eo-traductor" data-traductor>
        <p className="eo-flecha" style={{ margin: 0 }}>{f.de === "exp" ? "llega en forma exponencial" : "llega como logaritmo"}</p>
        <div className="eo-forma"><FormaTex forma={f.de} vals={f.vals} nat={f.nat} diez={f.diez} /></div>
        <p className="eo-flecha" style={{ margin: 0 }}>↓ {a === "exp" ? "escríbela en forma exponencial" : "escríbela como logaritmo"}</p>
        <div className="eo-forma" key={f.id + (listo ? "ok" : "")}>
          <FormaTex forma={a} vals={vals} activa={listo ? null : activa} nat={f.nat} diez={f.diez} />
        </div>
        <div className="eo-casillas" role="group" aria-label="Casillas">
          {ORDEN.map((k) => (
            <button key={k} type="button" className="eo-casilla" data-casilla={k} data-activa={!listo && activa === k ? "1" : undefined} data-marca={marcas[k]} disabled={listo}
              onClick={() => tocarCasilla(k)} aria-label={`Casilla ${ROL_CASILLA[k]}: ${vals[k] ?? "vacía"}`}>
              <span style={{ color: { base: "#5b3fc4", num: "#9a6b00", exp: "#0b7d93" }[k] }}>{vals[k] == null ? "·" : ver(vals[k])}</span>
              <small>{ROL_CASILLA[k]}</small>
            </button>
          ))}
        </div>
      </div>
      {!listo && (
        <>
          <h2 className="of-consigna">Toca una ficha para la casilla marcada.</h2>
          <div className="eo-fichas" role="group" aria-label="Fichas">
            {fichas.map((x) => (
              <button key={x} type="button" className="eo-ficha" data-ficha={x} data-usada={usadas.has(x) ? "1" : undefined} onClick={() => poner(x)}>{ver(x)}</button>
            ))}
          </div>
        </>
      )}
      {listo && (
        <div className="eo-gato of-cae">
          <Gato tamano={62} animo="feliz" />
          <p className="of-texto" style={{ fontSize: 15 }}>Las mismas tres cifras: {ver(f.vals.base)} (base), {ver(f.vals.num)} (número), {ver(f.vals.exp)} (exponente).</p>
        </div>
      )}
      <RetroOF estado={retro?.estado}>{retro?.texto}</RetroOF>
      {!listo && <BarraAccion><button type="button" className="of-boton of-boton--primario" onClick={comprobar} data-comprobar>Comprobar</button></BarraAccion>}
      <BotonSeguir ronda={{ ...ronda, seguir }} />
    </div>
  );
}
