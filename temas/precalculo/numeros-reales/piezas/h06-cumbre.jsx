/*
 * pc-num-h06 · LA CUMBRE Y LAS REUNIONES (Gen) — N7, M. C. D. y m. c. m. Medio.
 *
 * Ingenio: cada caso de la cumbre pide UNA de dos cosas: repartir en partes
 * iguales lo más grandes posible (M. C. D.) o hacer coincidir dos ciclos
 * (m. c. m.). Primero el analista DECIDE cuál (el error E-N7 es justo ese), luego
 * escribe el número, y el modelo lo muestra: dos barras cortadas en tramos
 * iguales (M. C. D.) o dos ritmos de saltos que caen juntos por primera vez (m. c. m.).
 * Casos estilo Saber Pro: situación real, todos los datos, una pregunta.
 * Respaldo: decidir el método antes de calcular = práctica intercalada
 * (Rohrer y Taylor, 2007); el modelo visual del resultado, Mayer.
 */
import { useRef, useState } from "react";
import BarraAccion from "../../../../src/materias/BarraAccion.jsx";
import { CSS_OF, COLOR, Gato, Ilustrado, Portada, PreguntaNumero, Progreso, RetroOF, Teo } from "./comun/oficina.jsx";
import { mcd, mcm } from "./comun/numeros.js";

export const CASOS = [
  { id: "s1", tipo: "mcd", contar: true, a: 24, b: 36, ilu: "caja-paquete", rotA: "cuadernos", rotB: "lapiceros",
    caso: "Hay 24 cuadernos y 36 lapiceros para armar kits iguales, sin que sobre nada.", pregunta: "¿Cuántos kits, como máximo?",
    tipicos: [{ resp: "72", retro: "72 es el m. c. m.: habría más kits que cuadernos." }, { resp: "6", retro: "6 kits funcionan, pero caben más: busca el mayor divisor común." }, { resp: "4", retro: "4 kits funcionan, pero caben más: busca el mayor divisor común." }],
    cierre: "12 kits, cada uno con 2 cuadernos y 3 lapiceros." },
  { id: "s2", tipo: "mcm", a: 6, b: 8, ilu: "calendario-pared", rotA: "comité A, cada 6 meses", rotB: "comité B, cada 8 meses",
    caso: "El comité A se reúne cada 6 meses y el B cada 8. Hoy coincidieron.", pregunta: "¿En cuántos meses vuelven a coincidir?",
    tipicos: [{ resp: "2", retro: "2 es el M. C. D.: en 2 meses no se reúne ninguno." }, { resp: "48", retro: "En 48 coinciden, pero antes ya coinciden: busca el menor múltiplo común." }],
    cierre: "En 24 meses: es el 4.º turno de A y el 3.º de B." },
  { id: "s3", tipo: "mcd", a: 45, b: 60, ilu: "pendon", rotA: "rollo de 45 m", rotB: "rollo de 60 m",
    caso: "Dos rollos de tela, de 45 m y 60 m, se cortan en pendones del mismo largo, sin sobrantes.", pregunta: "¿Cuánto mide cada pendón, como máximo?",
    tipicos: [{ resp: "180", retro: "180 m es el m. c. m.: más largo que los dos rollos." }, { resp: "5", retro: "5 m funciona, pero los pendones pueden ser más largos." }, { resp: "3", retro: "3 m funciona, pero los pendones pueden ser más largos." }],
    cierre: "Pendones de 15 m: 3 del primer rollo y 4 del segundo." },
  { id: "s4", tipo: "mcm", a: 4, b: 10, ilu: "maleta", rotA: "vuelo a Ginebra, cada 4 días", rotB: "vuelo a Nairobi, cada 10 días",
    caso: "Hay vuelo a Ginebra cada 4 días y a Nairobi cada 10. Hoy salen los dos.", pregunta: "¿En cuántos días vuelven a salir juntos?",
    tipicos: [{ resp: "2", retro: "2 es el M. C. D.: en 2 días no sale ningún vuelo." }, { resp: "40", retro: "En 40 coinciden, pero antes ya coinciden: el menor múltiplo común." }],
    cierre: "En 20 días: 5.º vuelo a Ginebra y 2.º a Nairobi." },
  { id: "s5", tipo: "mcd", a: 18, b: 30, ilu: "mesa-conferencias", rotA: "delegados de Perú", rotB: "delegados de Chile",
    caso: "18 delegados de Perú y 30 de Chile. Cada mesa, de un solo país, y todas con igual número de personas.", pregunta: "¿Cuántas personas por mesa, como máximo?",
    tipicos: [{ resp: "90", retro: "90 es el m. c. m.: más personas por mesa que delegados." }, { resp: "3", retro: "3 por mesa funciona, pero caben más: el mayor divisor común." }, { resp: "2", retro: "2 por mesa funciona, pero caben más: el mayor divisor común." }],
    cierre: "Mesas de 6: 3 mesas de Perú y 5 de Chile." },
];
const RETRO_DECIDE = {
  mcd: { mcm: "Aquí se reparte algo en partes iguales: eso es M. C. D." , mcd: "Sí: repartir en partes iguales, lo más grandes posible." },
  mcm: { mcd: "Aquí dos ciclos deben caer juntos: eso es m. c. m.", mcm: "Sí: dos ciclos que vuelven a coincidir." },
};

const CSS = `
.h06-decide { display: grid; grid-template-columns: 1fr 1fr; gap: 8px; }
.h06-carta { display: grid; gap: 6px; justify-items: center; padding: 12px 8px; border-radius: 14px; border: 2px solid #3A3F49; background: #1B1E24; color: #F4F5F7; cursor: pointer; font: inherit; touch-action: manipulation; text-align: center; }
.h06-carta b { font: 800 20px/1 Geist, Inter, sans-serif; }
.h06-carta small { font: 500 13px/1.3 Geist, Inter, sans-serif; color: #B6BBC5; }
.h06-carta:disabled { opacity: .45; cursor: default; }
.h06-carta[data-sel="bien"] { border-color: ${COLOR.bien}; opacity: 1; } .h06-carta[data-sel="mal"] { border-color: ${COLOR.mal}; opacity: 1; }
.h06-carta:focus-visible { outline: 3px solid #F2C14E; outline-offset: 2px; }
.h06-modelo { padding: 12px 10px; border-radius: 14px; background: #1B1E24; border: 1px solid #3A3F49; display: grid; gap: 8px; }
.h06-modelo svg { display: block; width: 100%; height: auto; }
`;

/* Iconos de las dos ideas (no dependen del color: forma distinta). */
const IconoMCD = () => (<svg width="58" height="30" viewBox="0 0 58 30" aria-hidden="true"><rect x="1" y="4" width="56" height="10" rx="2" fill="none" stroke="#F592CF" strokeWidth="2" /><path d="M15 2v14M29 2v14M43 2v14" stroke="#F4F5F7" strokeWidth="2" /><rect x="1" y="18" width="42" height="10" rx="2" fill="none" stroke="#F592CF" strokeWidth="2" /><path d="M15 16v14M29 16v14" stroke="#F4F5F7" strokeWidth="2" /></svg>);
const IconoMCM = () => (<svg width="58" height="30" viewBox="0 0 58 30" aria-hidden="true"><path d="M2 9q6-8 12 0t12 0t12 0t12 0" fill="none" stroke="#4FC9E0" strokeWidth="2" /><path d="M2 23q9-10 18 0t18 0t18 0" fill="none" stroke="#F2C14E" strokeWidth="2" strokeDasharray="4 2" /><circle cx="38" cy="16" r="4" fill="#F4F5F7" /></svg>);

function Modelo({ c, revelado }) {
  const W = 320;
  if (c.tipo === "mcd") {
    const g = mcd(c.a, c.b), max = Math.max(c.a, c.b);
    const fila = (n, y, color, rot) => {
      const w = (n / max) * (W - 10);
      /* contar: se reparte en g grupos (tramos de n/g); si no, tramos de tamaño g. */
      const paso = c.contar ? n / g : g;
      const cortes = revelado ? Array.from({ length: n / paso - 1 }, (_, k) => 5 + ((k + 1) * paso / max) * (W - 10)) : [];
      return (
        <g>
          <text x="5" y={y - 6} fill="#B6BBC5" style={{ font: "600 12px Geist, sans-serif" }}>{rot} · {n}</text>
          <rect x="5" y={y} width={w} height="22" rx="4" fill={color} opacity=".85" />
          {cortes.map((x) => <line key={x} className="of-cae" x1={x} y1={y - 3} x2={x} y2={y + 25} stroke="#0d1220" strokeWidth={c.contar ? 2 : 3} />)}
        </g>
      );
    };
    return (
      <svg viewBox={`0 0 ${W} 104`} role="img" aria-label={revelado ? (c.contar ? `Las dos cantidades repartidas en ${g} grupos` : `Las dos cantidades cortadas en tramos de ${g}`) : "Las dos cantidades sin cortar"}>
        {fila(c.a, 22, COLOR.pos, c.rotA)}{fila(c.b, 74, COLOR.den, c.rotB)}
      </svg>
    );
  }
  const L = mcm(c.a, c.b), H = L * 1.25;
  const X = (v) => 8 + (v / H) * (W - 16);
  const saltos = (k, y, color, rot) => (
    <g>
      <text x="8" y={y - 16} fill="#B6BBC5" style={{ font: "600 12px Geist, sans-serif" }}>{rot}</text>
      {Array.from({ length: Math.floor(H / k) }, (_, i) => (
        <path key={i} d={`M${X(i * k)} ${y} Q${(X(i * k) + X((i + 1) * k)) / 2} ${y - 14} ${X((i + 1) * k)} ${y}`} fill="none" stroke={color} strokeWidth="2.2" strokeDasharray={color === COLOR.den ? "5 3" : undefined} />
      ))}
    </g>
  );
  return (
    <svg viewBox={`0 0 ${W} 118`} role="img" aria-label={revelado ? `Los dos ciclos coinciden en ${L}` : "Los dos ciclos desde hoy"}>
      {saltos(c.a, 36, COLOR.pos, c.rotA)}{saltos(c.b, 84, COLOR.den, c.rotB)}
      <line x1="8" y1="100" x2={W - 8} y2="100" stroke="#3A3F49" strokeWidth="2" />
      <text x="8" y="114" fill="#F4F5F7" style={{ font: "600 11px Geist Mono, monospace" }}>hoy</text>
      {revelado && (
        <g className="of-cae">
          <line x1={X(L)} y1="14" x2={X(L)} y2="102" stroke="#F4F5F7" strokeWidth="2" strokeDasharray="3 3" />
          <circle cx={X(L)} cy="36" r="5" fill="#F4F5F7" /><circle cx={X(L)} cy="84" r="5" fill="#F4F5F7" />
          <text x={X(L)} y="114" textAnchor="middle" fill="#F4F5F7" style={{ font: "800 12px Geist Mono, monospace" }}>{L}</text>
        </g>
      )}
    </svg>
  );
}

export default function H06Cumbre({ pieza, terminar, onFallo }) {
  const [empezado, setEmpezado] = useState(false);
  const [i, setI] = useState(0);
  const [decision, setDecision] = useState(null);
  const [retro, setRetro] = useState(null);
  const [hecho, setHecho] = useState(false);
  const [resultados, setResultados] = useState([]);
  const detalle = useRef([]);
  const inicio = useRef(Date.now());
  const id = pieza?.id ?? "pc-num-h06-cumbre";

  if (!empezado) {
    return (
      <Portada id={id} css={CSS} onEmpezar={() => setEmpezado(true)}
        escena={
          <div className="of-escena of-escena--piso" data-escena style={{ display: "flex", alignItems: "flex-end", justifyContent: "center", padding: "12px 6px 0", minHeight: 210 }}>
            <Ilustrado id="calendario-pared" alto={104} style={{ flex: "none", marginBottom: 40 }} />
            <Teo tamano={160} style={{ flex: "none", margin: "0 -8px" }} />
            <Ilustrado id="caja-paquete" alto={78} style={{ flex: "none", marginBottom: 18 }} />
          </div>
        }
        papel="analista de la oficina de cooperación"
        contexto="La oficina organiza una cumbre. Unos casos piden repartir en partes iguales; otros, hacer coincidir fechas. Cifras inventadas."
        reto="Decide M. C. D. o m. c. m. y calcula." />
    );
  }

  const c = CASOS[i];
  const respuesta = c.tipo === "mcd" ? mcd(c.a, c.b) : mcm(c.a, c.b);
  function decidir(t) {
    if (decision) return;
    setDecision(t);
    if (t !== c.tipo) onFallo?.({ item: c.id });
    setRetro({ estado: t === c.tipo ? "bien" : "mal", texto: RETRO_DECIDE[c.tipo][t] });
  }
  function resolver({ ok, respuesta: r }) {
    const okTotal = ok && decision === c.tipo;
    setResultados((x) => [...x, okTotal]);
    detalle.current.push({ item: c.id, ok: okTotal, respuesta: `${decision} · ${r}`, orden: i + 1 });
    setHecho(true);
  }
  function seguir() {
    if (i + 1 < CASOS.length) { setI(i + 1); setDecision(null); setRetro(null); setHecho(false); return; }
    const aciertos = resultados.filter(Boolean).length;
    terminar?.({ pct: Math.round((aciertos / CASOS.length) * 100), duracionMs: Date.now() - inicio.current, detalle: detalle.current });
  }

  return (
    <div className="of" data-pieza={id}>
      <style>{CSS_OF}{CSS}</style>
      <Progreso total={CASOS.length} resultados={resultados} etiqueta={`Caso ${i + 1} de ${CASOS.length}`} />
      <div className="of-escena" data-escena style={{ display: "flex", alignItems: "flex-end", gap: 4, padding: "8px 10px 0" }}>
        <Teo tamano={100} animo={hecho ? "feliz" : "tranquila"} style={{ flex: "none" }} />
        <Ilustrado id={c.ilu} alto={70} style={{ flex: "none", marginBottom: 10 }} />
        <p className="of-texto" style={{ paddingBottom: 12, fontSize: 15 }}>Caso {i + 1} de {CASOS.length}</p>
      </div>
      <p className="of-caso" key={c.id}>{c.caso}</p>
      <div className="h06-modelo"><Modelo c={c} revelado={hecho} /></div>
      <h2 className="of-consigna">{decision ? c.pregunta : "¿Esto es M. C. D. o m. c. m.?"}</h2>
      <div className="h06-decide" role="group" aria-label="¿Qué se busca?">
        {[["mcd", "M. C. D.", "repartir en partes iguales, lo más grandes", <IconoMCD key="i" />], ["mcm", "m. c. m.", "hacer coincidir dos ciclos", <IconoMCM key="i" />]].map(([t, rot, sub, ico]) => (
          <button key={t} type="button" className="h06-carta" data-decide={t} disabled={!!decision && decision !== t} onClick={() => decidir(t)}
            data-sel={decision === t ? (t === c.tipo ? "bien" : "mal") : undefined}>
            {ico}<b>{decision === t ? (t === c.tipo ? "✓ " : "✗ ") : ""}{rot}</b><small>{sub}</small>
          </button>
        ))}
      </div>
      <RetroOF estado={retro?.estado}>{retro?.texto}</RetroOF>
      {decision && (
        <PreguntaNumero key={"q" + c.id} pedida={respuesta} tipicos={c.tipicos} conFraccion={false} retroBien={c.cierre} etiqueta="Tu respuesta"
          retroDistinto={c.tipo === "mcd" ? "Busca el mayor número que divide exacto a los dos." : "Lista los múltiplos de cada uno y busca el primero común."}
          onResuelta={resolver} onFallo={() => onFallo?.({ item: c.id })} />
      )}
      {hecho && (
        <>
          <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
            <Gato tamano={80} animo="feliz" style={{ flex: "none" }} />
            <p className="of-texto of-texto--2">{c.tipo === "mcd" ? `M. C. D.(${c.a}, ${c.b}) = ${respuesta}` : `m. c. m.(${c.a}, ${c.b}) = ${respuesta}`}</p>
          </div>
          <BarraAccion><button type="button" className="of-boton of-boton--primario" onClick={seguir} data-siguiente>{i + 1 < CASOS.length ? "Siguiente caso" : "Terminar"}</button></BarraAccion>
        </>
      )}
    </div>
  );
}
