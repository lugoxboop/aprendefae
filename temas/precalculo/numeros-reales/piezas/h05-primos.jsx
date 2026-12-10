/*
 * pc-num-h05 · LAS MESAS Y EL ÁRBOL (Gen) — N5 y N6, primos y factores primos. Fácil.
 *
 * Parte 1 (simulador + clasificar): Teo sienta N delegados en mesas iguales.
 * El deslizador cambia el número de mesas y los puestos se reacomodan; si sobra
 * alguien, se ve. N es COMPUESTO si existe un reparto con 2 o más mesas y 2 o más
 * por mesa; PRIMO si solo cabe en 1 mesa o en N mesas de 1 (dos divisores); el 1
 * no es ninguno de los dos (un solo divisor). Es la definición del plan hecha
 * visible: «a es divisible por b si b cabe exacto».
 * Parte 2 (escribir): el árbol de factores de 60, 84 y 60 otra vez por otro camino:
 * dos árboles distintos terminan en los mismos primos (descomposición única).
 * Errores del plan: E-N6 (1 es primo), 51 parece primo (51 = 3 · 17), dejar
 * factores compuestos en el árbol.
 * Respaldo: exploración guiada con retro (aprendizaje por descubrimiento guiado,
 * Alfieri y otros, 2011) y recuperación al completar el árbol.
 */
import { useRef, useState } from "react";
import BarraAccion from "../../../../src/materias/BarraAccion.jsx";
import { CSS_OF, COLOR, Gato, Ilustrado, Portada, PreguntaNumero, Progreso, RetroOF, Teo } from "./comun/oficina.jsx";

export const DELEGACIONES = [
  { id: "c1", n: 9, tipo: "compuesto", retro: { primo: "9 cabe en 3 mesas de 3: tiene más de dos divisores.", ni: "9 tiene divisores 1, 3 y 9: es compuesto.", compuesto: "Sí: 3 mesas de 3. Divisores 1, 3 y 9." } },
  { id: "c2", n: 7, tipo: "primo", retro: { compuesto: "Prueba cada número de mesas: siempre sobra alguien. 7 es primo.", ni: "7 tiene dos divisores, 1 y 7: es primo.", primo: "Sí: solo 1 mesa de 7 o 7 mesas de 1." } },
  { id: "c3", n: 51, tipo: "compuesto", retro: { primo: "Prueba 3 mesas: 3 · 17 = 51. Es compuesto.", ni: "51 tiene divisores 1, 3, 17 y 51: es compuesto.", compuesto: "Sí: 3 mesas de 17. Parecía primo, y no lo es." } },
  { id: "c4", n: 1, tipo: "ni", retro: { primo: "Un primo tiene dos divisores; el 1 tiene uno solo.", compuesto: "El 1 no se reparte en mesas: tiene un solo divisor.", ni: "Exacto: el 1 tiene un solo divisor. No es primo ni compuesto." } },
  { id: "c5", n: 29, tipo: "primo", retro: { compuesto: "Prueba 2, 3, 4, 5: siempre sobra alguien. 29 es primo.", ni: "29 tiene dos divisores, 1 y 29: es primo.", primo: "Sí: ningún reparto en mesas iguales funciona." } },
];
/* Árboles: [raíz, izq, der, ii, id, di, dd]; huecos = índices que escribe el analista. */
export const ARBOLES = [
  { id: "a1", nodos: [60, 6, 10, 2, 3, 2, 5], huecos: [4, 5], cierre: "60 = 2 · 2 · 3 · 5 = 2² · 3 · 5." },
  { id: "a2", nodos: [84, 4, 21, 2, 2, 3, 7], huecos: [2, 5], cierre: "84 = 2 · 2 · 3 · 7 = 2² · 3 · 7." },
  { id: "a3", nodos: [60, 4, 15, 2, 2, 3, 5], huecos: [1, 6], cierre: "Otro camino, los mismos primos: 60 = 2² · 3 · 5." },
];
const TIPOS = [["primo", "Primo"], ["compuesto", "Compuesto"], ["ni", "Ni primo ni compuesto"]];
const retroHueco = (a, k) => {
  const padre = k <= 2 ? a.nodos[0] : a.nodos[k <= 4 ? 1 : 2];
  const hermano = { 1: 2, 2: 1, 3: 4, 4: 3, 5: 6, 6: 5 }[k];
  return `Busca el número que por ${a.nodos[hermano]} da ${padre}.`;
};

const CSS = `
.h05-sala { padding: 12px 10px; border-radius: 14px; border: 1px solid #3A3F49; background: #1B1E24; display: grid; gap: 10px; }
.h05-mesas { display: flex; flex-wrap: wrap; gap: 8px; justify-content: center; min-height: 120px; align-content: center; }
.h05-mesa { display: flex; flex-wrap: wrap; gap: 3px; padding: 6px; border-radius: 10px; background: #6b4a33; border: 2px solid #8a6446; box-shadow: 0 3px 0 #3d2a1d; max-width: 132px; justify-content: center; }
.h05-silla { width: 11px; height: 11px; border-radius: 50%; background: ${COLOR.pos}; border: 1.5px solid #0d1220; }
.h05-sobra { display: flex; gap: 3px; flex-wrap: wrap; padding: 6px; border-radius: 10px; border: 2px dashed ${COLOR.mal}; max-width: 132px; }
.h05-sobra .h05-silla { background: transparent; border-color: ${COLOR.mal}; }
.h05-deslizador { display: grid; grid-template-columns: auto 1fr auto; gap: 10px; align-items: center; }
.h05-deslizador input { width: 100%; height: 44px; accent-color: #6F86FF; }
.h05-bandejas { display: grid; grid-template-columns: 1fr 1fr; gap: 8px; }
.h05-bandejas .of-boton:last-child { grid-column: 1 / -1; }
.h05-arbol svg { display: block; width: 100%; max-width: 340px; margin: 0 auto; height: auto; }
`;

function Arbol({ a, llenos }) {
  const P = [[170, 34], [90, 110], [250, 110], [50, 190], [130, 190], [210, 190], [290, 190]];
  const hojas = [3, 4, 5, 6];
  return (
    <div className="h05-arbol" role="img" aria-label={`Árbol de factores de ${a.nodos[0]}`}>
      <svg viewBox="0 0 340 226" aria-hidden="true">
        {[[0, 1], [0, 2], [1, 3], [1, 4], [2, 5], [2, 6]].map(([u, v]) => (
          <line key={`${u}${v}`} x1={P[u][0]} y1={P[u][1] + 22} x2={P[v][0]} y2={P[v][1] - 22} stroke="#B6BBC5" strokeWidth="2.5" />
        ))}
        {[["×", 170, 82], ["×", 90, 162], ["×", 250, 162]].map(([t, x, y]) => <text key={x + "" + y} x={x} y={y} textAnchor="middle" fill="#B6BBC5" style={{ font: "700 16px Geist, sans-serif" }}>{t}</text>)}
        {P.map(([x, y], k) => {
          const hueco = a.huecos.includes(k) && !llenos.includes(k);
          const primo = hojas.includes(k);
          return (
            <g key={k} className={llenos.includes(k) ? "of-cae" : undefined}>
              {primo && !hueco && <circle cx={x} cy={y} r="26" fill="none" stroke={COLOR.fac} strokeWidth="2" strokeDasharray="4 3" />}
              <circle cx={x} cy={y} r="21" fill={hueco ? "#151a26" : primo ? COLOR.fac : "#262A32"} stroke={hueco ? "#6F86FF" : primo ? "#0d1220" : "#B6BBC5"} strokeWidth={hueco ? 2.5 : 2} strokeDasharray={hueco ? "5 4" : undefined} />
              <text x={x} y={y + 7} textAnchor="middle" fill={hueco ? "#C9D2FF" : primo ? "#0d1220" : "#F4F5F7"} style={{ font: "800 19px Geist Mono, monospace" }}>{hueco ? "?" : a.nodos[k]}</text>
            </g>
          );
        })}
        <text x="6" y="18" textAnchor="start" fill={COLOR.fac} style={{ font: "600 11px Geist, sans-serif" }}>◌ = factor primo</text>
      </svg>
    </div>
  );
}

export default function H05Primos({ pieza, terminar, onFallo }) {
  const [empezado, setEmpezado] = useState(false);
  const [paso, setPaso] = useState(0);
  const [mesas, setMesas] = useState(2);
  const [elegida, setElegida] = useState(null);
  const [retro, setRetro] = useState(null);
  const [hueco, setHueco] = useState(0);
  const [llenos, setLlenos] = useState([]);
  const [okArbol, setOkArbol] = useState(true);
  const [listo, setListo] = useState(false);
  const [resultados, setResultados] = useState([]);
  const detalle = useRef([]);
  const inicio = useRef(Date.now());
  const id = pieza?.id ?? "pc-num-h05-primos";
  const total = DELEGACIONES.length + ARBOLES.length;

  if (!empezado) {
    return (
      <Portada id={id} css={CSS} onEmpezar={() => setEmpezado(true)}
        escena={
          <div className="of-escena of-escena--piso" data-escena style={{ display: "flex", alignItems: "flex-end", justifyContent: "center", padding: "12px 6px 0", minHeight: 210 }}>
            <Teo tamano={160} style={{ flex: "none" }} />
            <Ilustrado id="mesa-redonda" alto={100} style={{ flex: "none", marginBottom: 16 }} />
          </div>
        }
        papel="analista de la oficina de cooperación"
        contexto="Llegan delegaciones a una cumbre. Teo quiere sentar cada una en mesas iguales: más de una mesa y más de un delegado por mesa."
        reto="Mueve las mesas y clasifica cada número." />
    );
  }

  const enMesas = paso < DELEGACIONES.length;
  const del = enMesas ? DELEGACIONES[paso] : null;
  const arbol = enMesas ? null : ARBOLES[paso - DELEGACIONES.length];

  function anotar(ok, item, respuesta) {
    setResultados((r) => [...r, ok]);
    detalle.current.push({ item, ok, respuesta, orden: detalle.current.length + 1 });
  }
  function clasificar(t) {
    if (listo) return;
    setElegida(t); setListo(true);
    const ok = t === del.tipo;
    if (!ok) onFallo?.({ item: del.id });
    anotar(ok, del.id, t);
    setRetro({ estado: ok ? "bien" : "mal", texto: del.retro[t] });
  }
  function llenarHueco({ ok, respuesta }) {
    const k = arbol.huecos[hueco];
    const okTotal = okArbol && ok;
    setLlenos((l) => [...l, k]);
    if (hueco + 1 < arbol.huecos.length) { setOkArbol(okTotal); setHueco(hueco + 1); return; }
    anotar(okTotal, arbol.id, respuesta); setListo(true);
  }
  function seguir() {
    if (paso + 1 < total) { setPaso(paso + 1); setMesas(2); setElegida(null); setRetro(null); setListo(false); setHueco(0); setLlenos([]); setOkArbol(true); return; }
    const aciertos = resultados.filter(Boolean).length;
    terminar?.({ pct: Math.round((aciertos / total) * 100), duracionMs: Date.now() - inicio.current, detalle: detalle.current });
  }

  /* Reparto en mesas: k mesas, q por mesa, r sobran. */
  const n = del?.n ?? 0;
  const k = Math.min(mesas, Math.max(1, n));
  const q = Math.floor(n / k), r = n % k;
  const maxMesas = Math.max(2, Math.min(n, 12));

  return (
    <div className="of" data-pieza={id}>
      <style>{CSS_OF}{CSS}</style>
      <Progreso total={total} resultados={resultados} />
      {enMesas ? (
        <>
          <div style={{ display: "flex", alignItems: "flex-end", gap: 6 }}>
            <Teo tamano={92} animo={listo && elegida === del.tipo ? "feliz" : "tranquila"} style={{ flex: "none" }} />
            <p className="of-texto" style={{ paddingBottom: 8 }}>Llega una delegación de <b style={{ fontSize: 22 }}>{n}</b> {n === 1 ? "persona" : "personas"}.</p>
          </div>
          <div className="h05-sala" data-escena>
            {n > 1 ? (
              <>
                <div className="h05-mesas" aria-live="polite" aria-label={`${k} mesas de ${q}${r ? `, sobran ${r}` : ", no sobra nadie"}`}>
                  {Array.from({ length: k }, (_, m) => <div key={m} className="h05-mesa">{Array.from({ length: q }, (_, s) => <span key={s} className="h05-silla" />)}</div>)}
                  {r > 0 && <div className="h05-sobra" title="Sobran">{Array.from({ length: r }, (_, s) => <span key={s} className="h05-silla" />)}</div>}
                </div>
                <p className="of-texto" style={{ textAlign: "center", fontSize: 15 }}>
                  {k} mesas de {q} {r ? <b style={{ color: COLOR.mal }}>· sobran {r} ✗</b> : <b style={{ color: COLOR.bien }}>· no sobra nadie ✓</b>}
                </p>
                <label className="h05-deslizador">
                  <span className="of-rotulo">Mesas</span>
                  <input type="range" min="2" max={maxMesas} value={k} onChange={(e) => setMesas(Number(e.target.value))} data-mesas aria-label="Número de mesas" />
                  <b style={{ font: "800 20px Geist Mono, monospace", minWidth: 26, textAlign: "right" }}>{k}</b>
                </label>
              </>
            ) : (
              <div className="h05-mesas"><div className="h05-mesa"><span className="h05-silla" /></div><p className="of-texto of-texto--2" style={{ flexBasis: "100%", textAlign: "center" }}>Una sola persona: no hay nada que repartir.</p></div>
            )}
          </div>
          <h2 className="of-consigna">¿{n} es primo o compuesto?</h2>
          <div className="h05-bandejas" role="group" aria-label="Clasificación">
            {TIPOS.map(([t, rot]) => (
              <button key={t} type="button" className="of-boton" data-tipo={t} disabled={listo && elegida !== t} onClick={() => clasificar(t)}
                style={listo && elegida === t ? { borderColor: t === del.tipo ? COLOR.bien : COLOR.mal } : null}>{listo && elegida === t ? (t === del.tipo ? "✓ " : "✗ ") : ""}{rot}</button>
            ))}
          </div>
        </>
      ) : (
        <>
          {paso === DELEGACIONES.length && !llenos.length && <p className="of-caso">Para el informe, Teo descompone cada número en sus factores primos: un árbol que se abre hasta que solo quedan primos.</p>}
          <div className="h05-sala" data-escena><Arbol a={arbol} llenos={llenos} /></div>
          {!listo ? (
            <>
              <h2 className="of-consigna">¿Qué número va en el círculo «?»?</h2>
              <PreguntaNumero key={`${arbol.id}-${hueco}`} pedida={arbol.nodos[arbol.huecos[hueco]]} conFraccion={false} etiqueta="Número del círculo"
                retroDistinto={retroHueco(arbol, arbol.huecos[hueco])} retroBien="Correcto." onResuelta={llenarHueco} onFallo={() => onFallo?.({ item: arbol.id })} />
            </>
          ) : <p className="of-caso of-cae">{arbol.cierre}</p>}
        </>
      )}
      <RetroOF estado={retro?.estado}>{retro?.texto}</RetroOF>
      {listo && (
        <>
          <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
            <Gato tamano={80} animo="feliz" style={{ flex: "none" }} />
            <p className="of-texto of-texto--2">{enMesas ? "Primo: dos divisores. Compuesto: más de dos. El 1: uno solo." : "Las hojas del árbol son todas primas."}</p>
          </div>
          <BarraAccion><button type="button" className="of-boton of-boton--primario" onClick={seguir} data-siguiente>{paso + 1 < total ? "Siguiente" : "Terminar"}</button></BarraAccion>
        </>
      )}
    </div>
  );
}
