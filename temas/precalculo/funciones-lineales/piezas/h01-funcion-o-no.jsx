/*
 * pc-fl-h01 · ¿FUNCIÓN O NO? (Gen) — L1 qué es una función. Fácil, 10 FP.
 *
 * Ingenio: la sumadora de la oficina es la MÁQUINA de entrada y salida (plan L1, metáfora
 * fiel). Cada tabla de la logística sale impresa en su tira de papel. El coordinador
 * decide si la tabla es una función. Si dice «no», además toca la entrada que pide dos
 * salidas. Al final la máquina se echa a andar con la entrada clave: si es función, saca
 * una sola salida (aunque se repita con otra entrada); si no, se TRABA con dos salidas.
 * Errores del plan: E-L1 (dos entradas con la misma salida «no es función») en t2 y t4;
 * «toda tabla es función» en t3 y t5.
 * Progresión: costo que crece → salida repetida → entrada repetida → diagrama de flechas
 * → regla abstracta (x con y² = x).
 * Respaldo: ejemplos y contraejemplos de la definición (Vinner y Dreyfus, 1989; plan L1);
 * modelo visual + palabra en el mismo sitio (Mayer, contigüidad).
 */
import { useState } from "react";
import { BotonSeguir, CSS_EA, CSS_FL, CSS_OF, CSS_PR, Elige, Escena, Portada, Progreso, RetroOF, Sumadora, Teo, barajar, useRonda } from "./comun/rectas.jsx";

export const TABLAS = [
  { id: "t1", titulo: "Imprenta", entrada: "ejemplares", salida: "costo (miles)", filas: [[1, 12], [2, 14], [3, 16], [4, 18]], funcion: true, clave: 0,
    retroSi: "Cada número de ejemplares da un solo costo: es función.", retroNo: "Ningún número de ejemplares se repite: cada uno da un costo." },
  { id: "t2", titulo: "Temperatura de la sede", entrada: "día", salida: "°C", filas: [[1, 18], [2, 21], [3, 18], [4, 20]], funcion: true, clave: 2,
    retroSi: "Dos días con 18 °C no importa: cada día da una sola temperatura.", retroNo: "Se repite la salida (18), no la entrada. Eso sí se vale." },
  { id: "t3", titulo: "Estatura de los delegados", entrada: "edad (años)", salida: "estatura (m)", filas: [[24, "1,70"], [31, "1,65"], [24, "1,82"], [28, "1,75"]], funcion: false, clave: 0, repetidas: [0, 2],
    retroSi: "Mira las edades: 24 aparece con dos estaturas distintas.", retroNo: "Bien: la entrada 24 da dos salidas." },
  { id: "t4", titulo: "Vuelos de la delegación", entrada: "vuelo", salida: "hora de salida", filas: [["AV10", "6:00"], ["LA22", "9:30"], ["AV15", "6:00"], ["CM07", "14:00"]], funcion: true, clave: 2,
    retroSi: "Cada vuelo sale a una sola hora; dos vuelos a las 6:00 se vale.", retroNo: "Dos vuelos salen a las 6:00, pero cada vuelo tiene UNA hora." },
  { id: "t5", titulo: "La regla del gato", entrada: "x", salida: "y, con y² = x", filas: [[4, 2], [9, 3], [4, -2], [0, 0]], funcion: false, clave: 0, repetidas: [0, 2],
    retroSi: "Con x = 4, y puede ser 2 o −2: dos salidas.", retroNo: "Bien: x = 4 da y = 2 y y = −2." },
];

const CSS = `
.h01-tira { position: relative; margin: 0 auto; width: min(100%, 330px); padding: 10px 12px 14px; background: #F6F1E7; color: #1c2a5c; border-radius: 4px 4px 0 0;
  box-shadow: 0 10px 22px rgba(0,0,0,.35); clip-path: polygon(0 0, 100% 0, 100% calc(100% - 8px), 95% 100%, 90% calc(100% - 8px), 85% 100%, 80% calc(100% - 8px), 75% 100%, 70% calc(100% - 8px), 65% 100%, 60% calc(100% - 8px), 55% 100%, 50% calc(100% - 8px), 45% 100%, 40% calc(100% - 8px), 35% 100%, 30% calc(100% - 8px), 25% 100%, 20% calc(100% - 8px), 15% 100%, 10% calc(100% - 8px), 5% 100%, 0 calc(100% - 8px)); }
.h01-cab { display: grid; grid-template-columns: 1fr 26px 1fr; font: 700 12px/1.2 "Geist Mono", monospace; text-transform: uppercase; letter-spacing: .04em; padding-bottom: 6px; border-bottom: 1.5px dashed #b9b0a0; }
.h01-cab span:first-child { color: #0b6e80; } .h01-cab span:last-child { color: #5b3fc4; text-align: right; }
.h01-fila { display: grid; grid-template-columns: 1fr 26px 1fr; align-items: center; width: 100%; min-height: 44px; margin: 3px 0; padding: 4px 8px; border-radius: 8px; border: 2px solid transparent; background: transparent;
  font: 700 19px/1 "Geist Mono", monospace; color: #1c2a5c; text-align: left; touch-action: manipulation; }
.h01-fila span:first-child { color: #0b6e80; } .h01-fila span:last-child { color: #5b3fc4; text-align: right; }
.h01-fila[data-toca="1"] { cursor: pointer; border-color: #c9bfae; border-style: dashed; }
.h01-fila[data-marca="bien"] { border: 2px solid #1f7f72; background: rgba(79,194,178,.16); }
.h01-fila[data-marca="mal"] { border: 2px solid #b0402a; background: rgba(242,139,106,.14); }
.h01-fila[data-marca="bien"]::after { content: "✓"; position: absolute; right: 6px; color: #1f7f72; }
.h01-dos { display: grid; grid-template-columns: 1fr 1fr; gap: 8px; }
.h01-dos .pr-elige { grid-template-columns: 1fr 1fr; }
.h01-dos .pr-elige button { text-align: center; min-height: 64px; font-size: 16px; }
.h01-dos .pr-elige [role="status"], .h01-dos .pr-elige .of-retro { grid-column: 1 / -1; }
`;

function Tira({ t, marcas = {}, tocar = null }) {
  return (
    <div className="h01-tira of-cae" key={t.id} data-escena>
      <div className="h01-cab"><span>{t.entrada}</span><span aria-hidden="true">→</span><span>{t.salida}</span></div>
      {t.filas.map(([e, s], k) => (
        <button key={k} type="button" className="h01-fila" data-linea={tocar ? k : undefined} data-toca={tocar ? "1" : undefined} data-marca={marcas[k]} disabled={!tocar}
          onClick={() => tocar?.(k)} aria-label={`Entrada ${e}, salida ${String(s).replace("-", "menos ")}`}>
          <span>{e}</span><span aria-hidden="true">→</span><span>{typeof s === "number" ? String(s).replace("-", "−") : s}</span>
        </button>
      ))}
    </div>
  );
}

export default function H01FuncionONo({ pieza, terminar, onFallo }) {
  const id = pieza?.id ?? "pc-fl-h01-funcion-o-no";
  const [empezado, setEmpezado] = useState(false);
  const ronda = useRonda(TABLAS.length, terminar);
  const t = TABLAS[ronda.paso];
  const [fase, setFase] = useState("decidir"); // decidir · tocar · maquina
  const [limpio, setLimpio] = useState(true);
  const [marcas, setMarcas] = useState({});
  const [retro, setRetro] = useState(null);
  const [maq, setMaq] = useState("quieta");
  const [orden, setOrden] = useState(() => barajar(["si", "no"]));

  if (!empezado) {
    return (
      <Portada id={id} css={CSS_EA + CSS_PR + CSS_FL + CSS} onEmpezar={() => setEmpezado(true)}
        escena={<Escena izq={{ id: "sumadora", alto: 92 }} mascota={<Teo tamano={160} style={{ flex: "none", margin: "0 -4px" }} />} der={{ id: "rollo-plotter", alto: 70 }} alto={214} />}
        papel="coordinador de logística de la delegación"
        contexto="La sumadora de la oficina imprime tablas: entra un dato, sale otro. Una función da UNA sola salida por cada entrada."
        reto="Decide si cada tabla es una función." />
    );
  }

  function arrancar() {
    setFase("maquina"); setMaq("quieta");
    setTimeout(() => setMaq("dentro"), 350);
    setTimeout(() => setMaq(t.funcion ? "fuera" : "trabada"), 1000);
  }
  function decidir({ ok, eleccion }) {
    if (!ok) setLimpio(false);
    if (t.funcion || eleccion !== "no") { ronda.anotar(t.id, ok, eleccion); setTimeout(arrancar, 600); return; }
    setTimeout(() => setFase("tocar"), 600);
  }
  function tocar(k) {
    if (fase !== "tocar") return;
    if (t.repetidas.includes(k)) {
      setMarcas(Object.fromEntries(t.repetidas.map((i) => [i, "mal"])));
      setRetro({ estado: "bien", texto: `La entrada ${t.filas[k][0]} pide dos salidas: la máquina se traba.` });
      ronda.anotar(t.id, limpio, `no · fila ${k + 1}`); setTimeout(arrancar, 500); return;
    }
    setLimpio(false); onFallo?.({ item: t.id });
    setMarcas((m) => ({ ...m, [k]: "bien" }));
    setRetro({ estado: "mal", texto: `${t.filas[k][0]} da una sola salida. Busca una entrada repetida.` });
  }
  function seguir() { setFase("decidir"); setLimpio(true); setMarcas({}); setRetro(null); setMaq("quieta"); setOrden(barajar(["si", "no"])); ronda.seguir(); }
  const clave = t.filas[t.clave];
  const salidas = t.funcion ? [clave[1]] : t.repetidas.map((i) => t.filas[i][1]);
  const fmt = (s) => (typeof s === "number" ? s : String(s));

  return (
    <div className="of" data-pieza={id}>
      <style>{CSS_OF}{CSS_EA}{CSS_PR}{CSS_FL}{CSS}</style>
      <Progreso total={TABLAS.length} resultados={ronda.resultados} />
      <p className="of-rotulo" style={{ margin: "2px 2px 6px" }}>Tabla {ronda.paso + 1} · {t.titulo} <span style={{ textTransform: "none", letterSpacing: 0 }}>(cifras inventadas)</span></p>
      <Tira t={t} marcas={marcas} tocar={fase === "tocar" ? tocar : null} />
      {fase === "decidir" && <h2 className="of-consigna">¿Esta tabla es una función?</h2>}
      {fase === "decidir" && (
        <div className="h01-dos" style={{ display: "block" }}>
          <Elige key={t.id} etiqueta="¿Es función?" correcta={t.funcion ? "si" : "no"} onResuelta={decidir} onFallo={() => { setLimpio(false); onFallo?.({ item: t.id }); }}
            opciones={orden.map((o) => ({ id: o, texto: o === "si" ? "Sí es función" : "No es función", retro: o === "si" ? t.retroSi : t.retroNo }))} />
        </div>
      )}
      {fase === "tocar" && <><RetroOF estado="bien">No es función. ¿Qué entrada tiene dos salidas?</RetroOF><h2 className="of-consigna">Toca una fila de la entrada problemática.</h2></>}
      <RetroOF estado={retro?.estado}>{retro?.texto}</RetroOF>
      {fase === "maquina" && (
        <div className="dg-pizarra of-cae" data-comprueba style={{ padding: "8px 6px" }}>
          <Sumadora entrada={fmt(clave[0])} salidas={salidas.map(fmt)} fase={maq} nombre="f" />
          <p className="of-texto" style={{ fontSize: 14.5, margin: "2px 6px 4px", textAlign: "center" }}>
            {t.funcion ? `Entra ${clave[0]}: sale una sola salida, ${String(clave[1]).replace("-", "−")}.` : `Entra ${clave[0]}: pide ${salidas.map((s) => String(s).replace("-", "−")).join(" y ")}. Se traba.`}
          </p>
        </div>
      )}
      <BotonSeguir ronda={{ ...ronda, seguir }} />
    </div>
  );
}
