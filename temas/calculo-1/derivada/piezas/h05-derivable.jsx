/*
 * c1-der-h05 · ¿DERIVABLE AQUÍ? (Gen) — V6 dónde no hay derivada; derivable ⇒ continua. Medio, 25 FP.
 *
 * Ingenio: Teo quiere leer el velocímetro en cuatro momentos marcados de una curva. En algunos no
 * se puede: no hay UNA tangente. El analista toca los puntos sin derivada y comprueba. Entonces el
 * gato prueba su REGLA en cada punto: donde hay derivada, la regla se asienta (tangente rosa, con
 * su pendiente); en un PICO aparecen dos medias reglas cian con pendientes distintas (a guiones
 * por la izquierda, continua por la derecha); en un SALTO la curva se rompe (hueco y punto lleno); con
 * TANGENTE VERTICAL la regla queda de pie (pendiente infinita). Cada punto lleva su letra y su
 * forma, y el veredicto va en texto (✓ / ✗), no solo en color.
 * Errores del plan: E-V4 continua ⇒ derivable (el pico del debate y el pico de g en x = −1: la
 * curva no se corta y aun así no hay derivada); «en el fondo / la cima no hay derivada» (el fondo
 * del mes 6 sí la tiene: 0); el salto del escándalo (sin continuidad no hay derivada).
 * Progresión: tablero 1 de la campaña (pico, fondo suave, salto) → tablero 2 sin cuento
 * (pico continuo, tangente vertical, puntos suaves).
 * Respaldo: contraste de casos (Schwartz y Bransford, 1998); retro por punto con la causa;
 * señalización con forma + color (Mayer).
 * Fidelidad (Stewart §2.8): f no es derivable en a si hay pico, discontinuidad o tangente
 * vertical; si f es derivable en a, es continua en a (no al revés). Curvas distintas de las de
 * V6 (|x| y las de su galería).
 */
import { useState } from "react";
import { BotonSeguir, CSS_DER, CSS_DG, CSS_EA, CSS_EO, CSS_FL, CSS_OF, CSS_PR, Escena, Gato, Ilustrado, PAPEL, Pizarra, Portada, Progreso, RetroOF, Teo, n, useRonda } from "./comun-hacer.jsx";
import BarraAccion from "../../../../src/materias/BarraAccion.jsx";

/* Tablero 1: la aprobación del año (cifras de ejemplo). Pico en t = 4 (el debate), salto en t = 8. */
const r1 = (t) => 30 + 5 * t - 0.25 * t * t;                  /* [0, 4]: llega a 46 con pendiente 3 */
const r2 = (t) => 46 - 4 * (t - 4) + (t - 4) ** 2;            /* [4, 8): sale con pendiente −4; fondo en t = 6 */
const r3 = (t) => 34 + 1.5 * (t - 8);                         /* [8, 10]: después del escándalo */
/* Tablero 2: g(x) = 2∛(x − 1) + |x + 1|: pico en −1, tangente vertical en 1. */
const g = (x) => 2 * Math.cbrt(x - 1) + Math.abs(x + 1);
const dcb = (x) => 2 / (3 * Math.cbrt((x - 1) ** 2));

export const TABLEROS = [
  { id: "c1", ilustrado: "tarima-microfonos", dato: "La aprobación del año, R(t), con t en meses. Cuatro momentos marcados.",
    x: [0, 10], y: [20, 60], marcas: 1, marcasY: 10, rotX: "t (meses)", rotY: "R (%)",
    curvas: [{ f: r1, desde: 0, hasta: 4 }, { f: r2, desde: 4, hasta: 7.999 }, { f: r3, desde: 8, hasta: 10 }],
    huecos: [[8, 46]], llenos: [[8, 34]],
    puntos: [
      { id: "A", x: 2, y: r1(2), tipo: "suave", m: 4, nombre: "mes 2: la campaña arranca",
        si: "En el mes 2 la curva es suave: una sola tangente, pendiente 4." },
      { id: "B", x: 4, y: 46, tipo: "pico", mL: 3, mR: -4, nombre: "mes 4: el debate",
        no: "Pico: por la izquierda la pendiente es 3; por la derecha, −4. No hay una sola." },
      { id: "C", x: 6, y: r2(6), tipo: "suave", m: 0, nombre: "mes 6: el fondo",
        si: "En el fondo la curva es suave: la tangente es plana, R′(6) = 0." },
      { id: "D", x: 8, y: 34, tipo: "salto", nombre: "mes 8: el escándalo",
        no: "Salto: la curva se rompe. Sin continuidad no hay derivada." },
    ] },
  { id: "c2", ilustrado: "tablero-magnetico", dato: "Ahora sin cuento: g(x) = 2∛(x − 1) + |x + 1|.",
    x: [-3, 3], y: [-4, 7], marcas: 1, marcasY: 1, rotX: "x", rotY: "g",
    curvas: [{ f: g, desde: -3, hasta: 3 }], huecos: [], llenos: [],
    puntos: [
      { id: "A", x: -2, y: g(-2), tipo: "suave", m: dcb(-2) - 1, nombre: "x = −2",
        si: "En x = −2 la curva es suave: hay una sola tangente." },
      { id: "B", x: -1, y: g(-1), tipo: "pico", mL: dcb(-1) - 1, mR: dcb(-1) + 1, nombre: "x = −1",
        no: "Es continua, pero hace pico: pendiente −0,6 a la izquierda y 1,4 a la derecha." },
      { id: "C", x: 1, y: g(1), tipo: "vertical", nombre: "x = 1",
        no: "La tangente es vertical: pendiente infinita, no hay número para f′." },
      { id: "D", x: 2, y: g(2), tipo: "suave", m: dcb(2) + 1, nombre: "x = 2",
        si: "En x = 2 la curva es suave: hay una sola tangente." },
    ] },
];
const sinDerivada = (p) => p.tipo !== "suave";

function dibujo(tb, revelar) {
  return ({ X, Y }) => {
    const L = (tb.x[1] - tb.x[0]) / 9;
    return (
      <>
        {tb.huecos.map(([x, y]) => <circle key={"h" + x} cx={X(x)} cy={Y(y)} r="6" fill="var(--c1-s1)" stroke="var(--t-cuad)" strokeWidth="2.5" />)}
        {tb.llenos.map(([x, y]) => <circle key={"l" + x} cx={X(x)} cy={Y(y)} r="6" fill="var(--t-cuad)" />)}
        {revelar && tb.puntos.map((p) => {
          if (p.tipo === "suave") return <line key={"t" + p.id} x1={X(p.x - L)} y1={Y(p.y - p.m * L)} x2={X(p.x + L)} y2={Y(p.y + p.m * L)} stroke="#F592CF" strokeWidth="4" strokeLinecap="round" className="h05-regla" />;
          if (p.tipo === "pico") return (
            <g key={"t" + p.id} className="h05-bambolea">
              <line x1={X(p.x - L)} y1={Y(p.y - p.mL * L)} x2={X(p.x)} y2={Y(p.y)} stroke="#4FC9E0" strokeWidth="4" strokeDasharray="6 4" strokeLinecap="round" />
              <line x1={X(p.x)} y1={Y(p.y)} x2={X(p.x + L)} y2={Y(p.y + p.mR * L)} stroke="#4FC9E0" strokeWidth="4" strokeLinecap="round" />
            </g>
          );
          if (p.tipo === "vertical") return <line key={"t" + p.id} x1={X(p.x)} y1={Y(p.y) - 34} x2={X(p.x)} y2={Y(p.y) + 34} stroke="#F592CF" strokeWidth="4" strokeDasharray="7 5" strokeLinecap="round" className="h05-regla" />;
          return null;
        })}
      </>
    );
  };
}

export default function H05Derivable({ pieza, terminar, onFallo }) {
  const id = pieza?.id ?? "c1-der-h05-derivable";
  const [empezado, setEmpezado] = useState(false);
  const ronda = useRonda(TABLEROS.length, terminar);
  const tb = TABLEROS[ronda.paso];
  const [sel, setSel] = useState({});
  const [intentos, setIntentos] = useState(0);
  const [marcas, setMarcas] = useState({});
  const [retro, setRetro] = useState(null);
  const listo = ronda.resuelto;
  const css = CSS_OF + CSS_EA + CSS_PR + CSS_DG + CSS_FL + CSS_EO + CSS_DER + CSS_H05;

  if (!empezado) {
    return (
      <Portada id={id} css={css} onEmpezar={() => setEmpezado(true)}
        escena={<Escena izq={{ id: "tarima-microfonos", alto: 96 }} mascota={<Teo tamano={165} style={{ flex: "none", margin: "0 -4px" }} />} der={{ id: "regla-madera", alto: 60 }} alto={216} />}
        papel={PAPEL}
        contexto="Teo quiere leer el velocímetro en cuatro momentos de la curva. En algunos no se puede: ahí no hay una sola tangente."
        reto="Toca los puntos donde no hay derivada." />
    );
  }

  function tocar(p) { if (listo) return; setSel((s) => ({ ...s, [p.id]: !s[p.id] })); setMarcas({}); setRetro(null); }
  function comprobar() {
    if (listo) return;
    const malos = tb.puntos.filter((p) => !!sel[p.id] !== sinDerivada(p));
    const nuevas = {}; tb.puntos.forEach((p) => { nuevas[p.id] = malos.includes(p) ? "mal" : "bien"; });
    if (!malos.length) {
      setMarcas(nuevas); setRetro({ estado: "bien", texto: "Justo esos. Mira la regla del gato en cada punto." });
      ronda.anotar(tb.id, intentos === 0, tb.puntos.filter((p) => sel[p.id]).map((p) => p.id).join(""));
      return;
    }
    const k = intentos + 1; setIntentos(k); onFallo?.({ item: tb.id, malos: malos.map((p) => p.id) });
    const texto = malos.map((p) => `${p.id}: ${sel[p.id] ? p.si : p.no}`).join(" ");
    if (k >= 2) {
      const bien = {}; tb.puntos.forEach((p) => { bien[p.id] = sinDerivada(p); });
      setSel(bien); setMarcas(nuevas); setRetro({ estado: "mal", texto: `${texto} Te marco los correctos.` });
      ronda.anotar(tb.id, false, "vio la respuesta");
      return;
    }
    setMarcas(nuevas); setRetro({ estado: "mal", texto });
  }
  function seguir() { setSel({}); setIntentos(0); setMarcas({}); setRetro(null); ronda.seguir(); }

  const hayPico = tb.puntos.some((p) => p.tipo === "pico");
  return (
    <div className="of" data-pieza={id}>
      <style>{css}</style>
      <Progreso total={TABLEROS.length} resultados={ronda.resultados} />
      <div className="eo-dato of-cae" key={tb.id}>
        <Ilustrado id={tb.ilustrado} alto={52} style={{ flex: "none" }} />
        <div style={{ minWidth: 0 }}>
          <p className="of-rotulo">Curva {ronda.paso + 1} de {TABLEROS.length}</p>
          <p className="eo-frase">{tb.dato}</p>
        </div>
      </div>
      <Pizarra x={tb.x} y={tb.y} marcas={tb.marcas} marcasY={tb.marcasY} alto={250} rotuloX={tb.rotX} rotuloY={tb.rotY}
        titulo={`Curva con los puntos ${tb.puntos.map((p) => `${p.id} (${p.nombre})`).join(", ")}.`}
        curvas={tb.curvas.map((c) => ({ ...c, color: "s", ancho: 3.5 }))}
        puntos={tb.puntos.map((p) => ({ id: p.id, x: p.x, y: p.y, color: sel[p.id] ? "#F28B6A" : "#F2C14E", etiqueta: p.id, dx: -5, dy: p.tipo === "salto" || p.id === "C" && tb.id === "c1" ? 24 : -14 }))}
        hijos={dibujo(tb, listo)}
        leyenda={listo ? [{ texto: "una sola tangente", color: "#F592CF" }, ...(hayPico ? [{ texto: "pico: dos pendientes", color: "#4FC9E0", guion: true }] : [])] : null} />
      {!listo && <h2 className="of-consigna">¿Dónde no hay derivada? Toca esos puntos.</h2>}
      <div className="h05-puntos" role="group" aria-label="Puntos de la curva">
        {tb.puntos.map((p) => (
          <button key={p.id} type="button" className="h05-punto" data-punto={p.id} aria-pressed={!!sel[p.id]} data-sel={sel[p.id] ? "1" : undefined}
            data-marca={marcas[p.id]} disabled={listo} onClick={() => tocar(p)}>
            <b>{p.id}</b><span>{p.nombre}</span>
            <i aria-hidden="true">{sel[p.id] ? "✗ sin derivada" : "toca si no hay"}</i>
            {marcas[p.id] && <em className="h05-sello">{marcas[p.id] === "bien" ? "✓" : "✗"}</em>}
          </button>
        ))}
      </div>
      {listo && (
        <div className="eo-gato of-cae" data-gato>
          <Gato tamano={62} animo="feliz" />
          <p className="of-texto" style={{ margin: 0, fontSize: 15 }}>
            {tb.puntos.map((p) => `${p.id}: ${p.tipo === "suave" ? `la regla se asienta (${n(p.m, 1)})` : p.tipo === "pico" ? "dos pendientes" : p.tipo === "salto" ? "la curva se rompe" : "regla de pie"}`).join(" · ")}
          </p>
        </div>
      )}
      <RetroOF estado={retro?.estado}>{retro?.texto}</RetroOF>
      {!listo && <BarraAccion><button type="button" className="of-boton of-boton--primario" onClick={comprobar} data-comprobar>Comprobar</button></BarraAccion>}
      <BotonSeguir ronda={{ ...ronda, seguir }} />
    </div>
  );
}

const CSS_H05 = `
.h05-puntos { display: grid; grid-template-columns: 1fr 1fr; gap: 8px; }
.h05-punto { position: relative; display: grid; gap: 2px; justify-items: start; min-height: 68px; padding: 8px 10px; border-radius: 12px; border: 2px solid #3A3F49;
  background: linear-gradient(180deg, #2a2f3a, #1d2129); color: #F4F5F7; text-align: left; cursor: pointer; touch-action: manipulation; }
.h05-punto b { font: 800 18px/1 "Geist Mono", monospace; color: #F2C14E; }
.h05-punto span { font: 600 13.5px/1.25 Geist, sans-serif; }
.h05-punto i { font: 700 12px/1.2 Geist, sans-serif; font-style: normal; color: #8E94A0; }
.h05-punto[data-sel="1"] { border-color: #F28B6A; background: repeating-linear-gradient(135deg, #3a2520 0 6px, #2e1f1b 6px 12px); }
.h05-punto[data-sel="1"] b, .h05-punto[data-sel="1"] i { color: #F7A98F; }
.h05-punto[data-marca="bien"] { box-shadow: 0 0 0 3px #4FC2B2; }
.h05-punto[data-marca="mal"] { box-shadow: 0 0 0 3px #F28B6A; }
.h05-sello { position: absolute; top: 6px; right: 8px; font: 800 18px/1 Geist, sans-serif; font-style: normal; }
.h05-punto[data-marca="bien"] .h05-sello { color: #4FC2B2; } .h05-punto[data-marca="mal"] .h05-sello { color: #F28B6A; }
.h05-punto:focus-visible { outline: 3px solid #F2C14E; outline-offset: 2px; }
.h05-punto:disabled { cursor: default; }
@keyframes h05-asienta { from { opacity: 0; transform: translateY(-10px); } to { opacity: 1; transform: none; } }
@keyframes h05-bambolea { 0%, 100% { transform: rotate(0deg); } 25% { transform: rotate(-4deg); } 75% { transform: rotate(4deg); } }
.h05-regla { animation: h05-asienta 600ms cubic-bezier(.3,1.4,.5,1) both; transform-box: fill-box; }
.h05-bambolea { animation: h05-bambolea 900ms ease-in-out 2; transform-box: fill-box; transform-origin: center; }
@media (prefers-reduced-motion: reduce) { .h05-regla, .h05-bambolea { animation: none; } }
`;
