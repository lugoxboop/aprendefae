/*
 * pc-ec-h06 · LA ESQUINA QUE FALTA (Gen) — Q8 completar el cuadrado y Q9 fórmula cuadrática. Medio.
 *
 * Ingenio: Teo embaldosa el piso del salón de la cumbre. x² + 6x es un
 * cuadrado de lado x (violeta) y dos tiras de 3 por x (cian): le falta una
 * ESQUINA para ser un cuadrado. El analista elige el tamaño de la esquina con
 * − n + y la prueba: solo la de 3 × 3 cierra (las tiras miden 3); entonces cae
 * la ficha rosa «+ 9 a los dos lados» y el piso queda (x + 3)² = 25. Luego
 * escribe TODAS las soluciones (el ± de la raíz, E-Q6). Modelo de área exacto
 * con términos positivos (plan Q8), dibujado a mano porque son medidas exactas.
 * c4 pasa a la fórmula (a ≠ 1), que sale de completar el cuadrado (Q9), con su
 * ficha; típicos E-Q7 (dividir solo la raíz entre 2a) y el signo de −b.
 * Retirada (M4): c1 muestra los dos pasos tras cerrar; c2 solo el cuadrado; c3 nada.
 * Respaldo: modelo de área (representación concreta → simbólica, Mayer);
 * Renkl y Atkinson (2003).
 */
import { useState } from "react";
import BarraAccion from "../../../../src/materias/BarraAccion.jsx";
import Formula from "../../../../src/mate/Formula.jsx";
import { CSS_OF, Ilustrado, Portada, Progreso, RetroOF, Teo } from "./comun/oficina.jsx";
import { BotonSeguir, CSS_EA, Hoja, useRonda } from "./comun/presupuesto.jsx";
import { CSS_SO, PreguntaSoluciones } from "./comun/soluciones.jsx";

export const ITEMS = [
  { id: "c1", titulo: "Piso del salón A", b: 6, c: 16, pedida: [2, -8], pasos: ["(x+3)^2=25", "x+3=\\pm 5"],
    tipicos: [{ resp: [2], retro: "Falta la otra: x + 3 = −5 también." }, { resp: [2, 8], retro: "x + 3 = −5 da x = −8, no 8." }],
    falta: { "-8": "Falta x = −8: x + 3 = −5 también.", 2: "Falta x = 2: x + 3 = 5." }, bien: "2 y −8: x + 3 = 5 o x + 3 = −5." },
  { id: "c2", titulo: "Piso del salón B", b: 4, c: 12, pedida: [2, -6], pasos: ["(x+2)^2=16"],
    tipicos: [{ resp: [2], retro: "Falta la otra: x + 2 = −4 también." }, { resp: [2, 6], retro: "x + 2 = −4 da x = −6." }],
    falta: { "-6": "Falta x = −6: x + 2 = −4.", 2: "Falta x = 2: x + 2 = 4." }, bien: "2 y −6: x + 2 = ±4." },
  { id: "c3", titulo: "El pasillo", b: 10, c: -9, pedida: [-1, -9], pasos: [],
    tipicos: [{ resp: [-1], retro: "Falta la otra: x + 5 = −4 también." }, { resp: [1, 9], retro: "x + 5 = 4 da x = −1, no 1." }],
    falta: { "-9": "Falta x = −9: x + 5 = −4.", "-1": "Falta x = −1: x + 5 = 4." }, bien: "−1 y −9: (x + 5)² = 16." },
  { id: "c4", titulo: "La rampa de acceso", formula: true, a: 2, b: 3, c: -2, pedida: ["1/2", -2],
    tipicos: [{ resp: ["-7/4", "-17/4"], retro: "La raya de 2a va bajo TODO −b ± √: (−3 ± 5)/4." }, { resp: [2, "-1/2"], retro: "−b es −3, no 3." }],
    falta: { "1/2": "Falta 1/2: (−3 + 5)/4.", "-2": "Falta −2: (−3 − 5)/4." }, bien: "1/2 y −2: (−3 ± 5)/4, con b² − 4ac = 25." },
];

const K = 15; // px por unidad (modelo exacto)
const CSS = `
.h06-hoja { display: grid; gap: 6px; }
.h06-svg { display: block; width: 100%; max-width: 300px; height: auto; margin: 0 auto; overflow: visible; }
.h06-ctrl { display: grid; grid-template-columns: 54px 1fr 54px; gap: 8px; align-items: center; }
.h06-ctrl output { text-align: center; font: 700 20px/1 "Geist Mono", monospace; color: #F2C14E; }
.h06-ctrl button { min-height: 50px; font-size: 22px; }
.h06-pasos { font-size: 19px; display: grid; gap: 4px; text-align: center; }
.h06-ficha { justify-self: center; padding: 3px 10px; border-radius: 9px; border: 2px dashed #b3277f; background: #FDE3F3; font-size: 16px; animation: of-cae 400ms both; }
.h06-ficha .katex { color: #7d1356; }
.h06-fi { padding: 12px; border-radius: 12px; background: #F6F1E7; color: #121418; text-align: center; font-size: 20px; }
.h06-fi .katex { color: #121418; }
`;

function Modelo({ b, n, cerrado }) {
  const h = b / 2, X = 120, ox = 20, oy = 18;
  const tira = h * K, esq = n * K;
  const encaja = n === h;
  const grid = [];
  for (let i = 1; i < n; i++) {
    grid.push(<line key={`v${i}`} x1={ox + X + i * K} y1={oy + X} x2={ox + X + i * K} y2={oy + X + esq} stroke="#9a6b00" strokeWidth=".8" opacity=".6" />);
    grid.push(<line key={`h${i}`} x1={ox + X} y1={oy + X + i * K} x2={ox + X + esq} y2={oy + X + i * K} stroke="#9a6b00" strokeWidth=".8" opacity=".6" />);
  }
  return (
    <svg className="h06-svg" viewBox={`0 0 ${ox + X + Math.max(h, n) * K + 24} ${oy + X + Math.max(h, n) * K + 30}`} role="img"
      aria-label={`Cuadrado x² con dos tiras de ${h} por x. Esquina de ${n} por ${n}: ${encaja ? "cierra el cuadrado" : "no cierra"}.`}>
      <rect x={ox} y={oy} width={X} height={X} fill="#e6defe" stroke="#6b4fd8" strokeWidth="2" />
      <text x={ox + X / 2} y={oy + X / 2 + 7} textAnchor="middle" style={{ font: "700 22px Geist, sans-serif", fill: "#6b4fd8" }}>x²</text>
      <rect x={ox + X} y={oy} width={tira} height={X} fill="#d6f3f8" stroke="#0b7d93" strokeWidth="2" />
      <rect x={ox} y={oy + X} width={X} height={tira} fill="#d6f3f8" stroke="#0b7d93" strokeWidth="2" />
      <text x={ox + X + tira / 2} y={oy + X / 2 + 6} textAnchor="middle" style={{ font: "700 15px Geist, sans-serif", fill: "#0b7d93" }}>{h}x</text>
      <text x={ox + X / 2} y={oy + X + tira / 2 + 6} textAnchor="middle" style={{ font: "700 15px Geist, sans-serif", fill: "#0b7d93" }}>{h}x</text>
      <text x={ox + X / 2} y={oy - 5} textAnchor="middle" style={{ font: "600 13px Geist Mono, monospace", fill: "#565C66" }}>x</text>
      <text x={ox + X + tira / 2} y={oy - 5} textAnchor="middle" style={{ font: "600 13px Geist Mono, monospace", fill: "#0b7d93" }}>{h}</text>
      <rect x={ox + X} y={oy + X} width={tira} height={tira} fill="none" stroke="#565C66" strokeWidth="1.5" strokeDasharray="5 4" />
      <rect x={ox + X} y={oy + X} width={esq} height={esq} fill={encaja ? "#fbe6b3" : "rgba(251,230,179,.55)"} stroke={encaja ? "#9a6b00" : "#b0402a"} strokeWidth="2.2" strokeDasharray={encaja ? "none" : "4 3"} style={{ transition: "width 300ms, height 300ms" }} />
      {grid}
      <text x={ox + X + esq / 2} y={oy + X + esq / 2 + 5} textAnchor="middle" style={{ font: "700 13px Geist Mono, monospace", fill: "#7a5300" }}>{n * n}</text>
      {cerrado && <rect x={ox - 4} y={oy - 4} width={X + tira + 8} height={X + tira + 8} fill="none" stroke="#1f7f72" strokeWidth="3" rx="3" />}
      {cerrado && <text x={ox + (X + tira) / 2} y={oy + X + tira + 22} textAnchor="middle" style={{ font: "700 14px Geist, sans-serif", fill: "#1f7f72" }}>✓ un cuadrado de lado x + {h}</text>}
    </svg>
  );
}

export default function H06EsquinaQueFalta({ pieza, terminar, onFallo }) {
  const [empezado, setEmpezado] = useState(false);
  const ronda = useRonda(ITEMS.length, terminar);
  const id = pieza?.id ?? "pc-ec-h06-esquina-que-falta";
  const [n, setN] = useState(1);
  const [cerrado, setCerrado] = useState(false);
  const [okEsq, setOkEsq] = useState(true);
  const [retro, setRetro] = useState(null);

  if (!empezado) {
    return (
      <Portada id={id} css={CSS_EA + CSS_SO + CSS} onEmpezar={() => setEmpezado(true)}
        escena={
          <div className="of-escena of-escena--piso" data-escena style={{ display: "flex", alignItems: "flex-end", justifyContent: "center", padding: "12px 6px 0", minHeight: 210 }}>
            <Ilustrado id="patio-cuadricula" alto={86} style={{ flex: "none", marginBottom: 22 }} />
            <Teo tamano={165} style={{ flex: "none", margin: "0 -4px" }} />
            <Ilustrado id="regla-madera" alto={60} style={{ flex: "none", marginBottom: 24 }} />
          </div>
        }
        papel="analista de presupuestos de la cumbre"
        contexto="Teo embaldosa los salones de la cumbre. x² + 6x = 16 es un piso: un cuadrado y dos tiras. Le falta una esquina para ser un cuadrado completo."
        reto="Completa el cuadrado y halla todos los x." />
    );
  }

  const it = ITEMS[ronda.paso];
  const h = it.b / 2;
  const ec = it.formula ? `${it.a}x^2+${it.b}x-${-it.c}=0` : `x^2+${it.b}x=${it.c}`;

  function poner() {
    if (n === h) { setCerrado(true); setRetro({ estado: "bien", texto: `Cierra: las tiras miden ${h}, la esquina ${h} × ${h} = ${h * h}.` }); return; }
    setOkEsq(false); onFallo?.({ item: it.id, esquina: n });
    setRetro({ estado: "mal", texto: n < h ? `Queda un hueco: las tiras miden ${h}, la esquina ${n}.` : `Se sale: las tiras miden ${h}, no ${n}.` });
  }
  function seguir() { setN(1); setCerrado(false); setOkEsq(true); setRetro(null); ronda.seguir(); }

  return (
    <div className="of" data-pieza={id}>
      <style>{CSS_OF}{CSS_EA}{CSS_SO}{CSS}</style>
      <Progreso total={ITEMS.length} resultados={ronda.resultados} />
      <div className="of-escena" data-escena style={{ display: "flex", alignItems: "flex-end", gap: 6, padding: "8px 10px 0" }} key={it.id}>
        <Teo tamano={96} animo={ronda.resuelto ? "feliz" : "tranquila"} style={{ flex: "none" }} />
        <div style={{ paddingBottom: 12, minWidth: 0 }}>
          <p className="of-rotulo">{it.titulo} · cifras inventadas</p>
          <div className="of-ec-cab" style={{ fontSize: 21, marginTop: 4 }}><Formula tex={ec} /></div>
        </div>
      </div>

      {!it.formula ? (
        <Hoja rotulo="El piso, en baldosas">
          <div className="h06-hoja">
            <Modelo b={it.b} n={n} cerrado={cerrado} />
            {cerrado && (
              <div className="h06-pasos of-cae">
                <span className="h06-ficha"><Formula tex={`+\\,${h * h}\\ \\text{a los dos lados}`} /></span>
                <Formula tex={`x^2+${it.b}x+${h * h}=${it.c}+${h * h}`} />
                {it.pasos.map((p) => <Formula key={p} tex={p} />)}
              </div>
            )}
          </div>
        </Hoja>
      ) : (
        <div className="h06-fi" data-escena>
          <p className="of-rotulo" style={{ color: "#565C66", marginBottom: 6 }}>Completar el cuadrado en <span className="of-mate">ax² + bx + c = 0</span> da</p>
          <Formula tex="x=\dfrac{-b\pm\sqrt{b^2-4ac}}{2a}" />
          <p className="of-rotulo" style={{ color: "#565C66", margin: "8px 0 0" }}>Aquí <span className="of-mate">a = 2 · b = 3 · c = −2</span></p>
        </div>
      )}

      {!it.formula && !cerrado && (
        <>
          <h2 className="of-consigna">¿De qué tamaño es la esquina?</h2>
          <div className="h06-ctrl" role="group" aria-label="Tamaño de la esquina">
            <button type="button" className="of-boton" onClick={() => setN((v) => Math.max(1, v - 1))} aria-label="Esquina más pequeña" data-menos>−</button>
            <output aria-live="polite">{n} × {n}</output>
            <button type="button" className="of-boton" onClick={() => setN((v) => Math.min(7, v + 1))} aria-label="Esquina más grande" data-mas>+</button>
          </div>
          <RetroOF estado={retro?.estado}>{retro?.texto}</RetroOF>
          <BarraAccion><button type="button" className="of-boton of-boton--primario" onClick={poner} data-poner>Poner esta esquina</button></BarraAccion>
        </>
      )}
      {(it.formula || cerrado) && (
        <>
          {cerrado && <RetroOF estado={retro?.estado}>{retro?.texto}</RetroOF>}
          {!ronda.resuelto && <h2 className="of-consigna">Escribe todas las soluciones.</h2>}
          <PreguntaSoluciones key={"q" + it.id} pedida={it.pedida} tipicos={it.tipicos} falta={it.falta} retroBien={it.bien} permitirNinguna={false}
            onResuelta={({ ok, respuesta }) => ronda.anotar(it.id, ok && okEsq, respuesta)} onFallo={() => onFallo?.({ item: it.id })} />
        </>
      )}
      <BotonSeguir ronda={{ ...ronda, seguir }} />
    </div>
  );
}
