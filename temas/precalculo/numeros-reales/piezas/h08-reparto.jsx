/*
 * pc-num-h08 · EL REPARTO DEL PASANTE (Gen) — N9 y N10, operaciones con
 * fracciones. Medio.
 *
 * Hilo: el pasante (conejo) armó el reparto de los aportes de dos donantes.
 *  1. Predice y revela (E-N8): escribió ½ + ⅓ = 2/5. ¿Cuadra? Las barras muestran
 *     que 2/5 es MENOS que ½ sola: imposible. Luego el analista escribe 5/6, y las
 *     dos barras se recortan en sextos (común denominador = m. c. m.).
 *  2. Resta con común denominador: 3/4 − 1/6.
 *  3. Multiplicar = «parte de una parte» (área): 2/3 de 3/4, el rectángulo.
 *  4. Dividir = «cuántas caben»: 3/4 ÷ 1/8 y 2 ÷ 2/5; la barra se llena de porciones.
 * Respaldo: refutación (Kowalski y Taylor, 2009) + modelos de área y de medida
 * (Fyfe, McNeil y Borjas, 2014: concreto → dibujo → símbolo).
 */
import { useRef, useState } from "react";
import BarraAccion from "../../../../src/materias/BarraAccion.jsx";
import Formula from "../../../../src/mate/Formula.jsx";
import Mascota from "../../../../src/components/Mascota.jsx";
import { CSS_OF, COLOR, Gato, Ilustrado, Portada, PreguntaNumero, Progreso, RetroOF, Teo } from "./comun/oficina.jsx";

export const ITEMS = [
  { id: "a1", tipo: "suma", tex: "\\tfrac12+\\tfrac13", partes: [[1, 2], [1, 3]], res: "5/6", comun: 6, caso: "Un donante aporta ½ del fondo y otro ⅓. El pasante anotó: juntos, 2/5.",
    pyr: true, pregunta: "¿Qué fracción del fondo aportan juntos?",
    tipicos: [{ resp: "2/5", retro: "Ese es el error del pasante: sumó arriba con arriba y abajo con abajo." }, { resp: "2/6", retro: "Pasaste a sextos solo abajo: ½ = 3/6 y ⅓ = 2/6." }],
    bien: "½ + ⅓ = 3/6 + 2/6 = 5/6: partes del mismo tamaño." },
  { id: "a2", tipo: "resta", tex: "\\tfrac34-\\tfrac16", partes: [[3, 4], [1, 6]], res: "7/12", comun: 12, caso: "Del fondo quedaba ¾ y se gastó 1/6 en pasajes.",
    pregunta: "¿Qué fracción del fondo queda?",
    tipicos: [{ resp: "2/-2", retro: "Restar abajo no tiene sentido: pasa todo a doceavos." }, { resp: "2/2", retro: "Restar arriba y abajo no vale: pasa todo a doceavos." }, { resp: "1/2", retro: "Revisa: ¾ = 9/12 y 1/6 = 2/12." }],
    bien: "¾ − 1/6 = 9/12 − 2/12 = 7/12." },
  { id: "m1", tipo: "area", tex: "\\tfrac23\\cdot\\tfrac34", f: [2, 3], g: [3, 4], res: "1/2", caso: "Salud recibe ¾ del fondo y gasta ⅔ de eso en vacunas.",
    pregunta: "¿Qué fracción de todo el fondo va a vacunas?",
    tipicos: [{ resp: "5/7", retro: "«De» es multiplicar, no sumar." }, { resp: "17/12", retro: "«De» es multiplicar: ⅔ · ¾, no ⅔ + ¾." }],
    bien: "⅔ de ¾ = 6/12 = 1/2: la mitad del fondo." },
  { id: "d1", tipo: "cabe", tex: "\\tfrac34\\div\\tfrac18", total: [3, 4], porcion: [1, 8], res: "6", caso: "Quedan ¾ del fondo y cada beca cuesta 1/8 del fondo.",
    pregunta: "¿Cuántas becas caben?",
    tipicos: [{ resp: "3/32", retro: "Eso es multiplicar. Dividir es contar cuántas porciones caben." }, { resp: "1/6", retro: "Invertiste la primera. Se invierte la segunda: ¾ · 8/1." }],
    bien: "¾ ÷ 1/8 = ¾ · 8 = 6 becas." },
  { id: "d2", tipo: "cabe", tex: "2\\div\\tfrac25", total: [2, 1], porcion: [2, 5], res: "5", caso: "Hay 2 fondos completos y cada proyecto nuevo usa 2/5 de un fondo.",
    pregunta: "¿Cuántos proyectos alcanzan?",
    tipicos: [{ resp: "4/5", retro: "Eso es multiplicar. Cuenta cuántos 2/5 caben en 2." }, { resp: "1/5", retro: "Invertiste la primera. Es 2 · 5/2." }],
    bien: "2 ÷ 2/5 = 2 · 5/2 = 5 proyectos." },
];

const CSS = `
.h08-pizarra { padding: 12px 10px; border-radius: 14px; background: #1B1E24; border: 1px solid #3A3F49; display: grid; gap: 10px; }
.h08-pizarra svg { display: block; width: 100%; height: auto; }
.h08-expr { text-align: center; font-size: 22px; }
.h08-pyr { display: grid; grid-template-columns: 1fr 1fr; gap: 8px; }
`;

/* Barras del mismo ancho: cada fila [n, d]; corte = común denominador (si revela). */
function Barras({ filas, rotulos, comun = null, colores }) {
  const W = 320, h = 28, gap = 22;
  return (
    <svg viewBox={`0 0 ${W} ${filas.length * (h + gap) + 4}`} role="img" aria-label={filas.map(([n, d], k) => `${rotulos[k]}: ${n}/${d}`).join(", ")}>
      {filas.map(([n, d], k) => {
        const y = k * (h + gap) + 18;
        const cortes = comun ?? d;
        return (
          <g key={k}>
            <text x="2" y={y - 5} fill="#D7DAE0" style={{ font: "600 13px Geist, sans-serif" }}>{rotulos[k]}</text>
            <rect x="2" y={y} width={((W - 4) * n) / d} height={h} fill={colores[k]} opacity=".9" style={{ transition: "width 500ms" }} />
            <rect x="2" y={y} width={W - 4} height={h} fill="none" stroke="#D7DAE0" strokeWidth="2" rx="3" />
            {Array.from({ length: cortes - 1 }, (_, i) => <line key={i} x1={2 + ((i + 1) * (W - 4)) / cortes} y1={y} x2={2 + ((i + 1) * (W - 4)) / cortes} y2={y + h} stroke={comun ? "#0d1220" : "rgba(215,218,224,.7)"} strokeWidth={comun ? 2 : 1.5} />)}
          </g>
        );
      })}
    </svg>
  );
}

/* Área: columnas g (ancho), filas f (alto). */
function Area({ f, g, revelado }) {
  const S = 220, x0 = 50, y0 = 8;
  const cw = S / g[1], rh = S / f[1];
  return (
    <svg viewBox={`0 0 320 ${S + 34}`} role="img" aria-label={`Rectángulo: ${g[0]}/${g[1]} de ancho por ${f[0]}/${f[1]} de alto`}>
      <rect x={x0} y={y0} width={g[0] * cw} height={S} fill={COLOR.den} opacity=".35" />
      {revelado && <rect className="of-cae" x={x0} y={y0} width={g[0] * cw} height={f[0] * rh} fill={COLOR.num} opacity=".9" />}
      {Array.from({ length: g[1] - 1 }, (_, i) => <line key={"c" + i} x1={x0 + (i + 1) * cw} y1={y0} x2={x0 + (i + 1) * cw} y2={y0 + S} stroke="#D7DAE0" strokeWidth="1.5" />)}
      {Array.from({ length: f[1] - 1 }, (_, i) => <line key={"f" + i} x1={x0} y1={y0 + (i + 1) * rh} x2={x0 + S} y2={y0 + (i + 1) * rh} stroke="#D7DAE0" strokeWidth="1.5" strokeDasharray="5 3" />)}
      <rect x={x0} y={y0} width={S} height={S} fill="none" stroke="#F4F5F7" strokeWidth="2.5" />
      <text x={x0 + (g[0] * cw) / 2} y={y0 + S + 14} textAnchor="middle" fill={COLOR.den} style={{ font: "700 12px Geist Mono, monospace" }}>{g[0]}/{g[1]} del fondo</text>
      <text x={x0 - 6} y={y0 + (f[0] * rh) / 2} textAnchor="end" fill={COLOR.num} style={{ font: "700 12px Geist Mono, monospace" }}>{f[0]}/{f[1]}</text>
      {revelado && <text x={x0 + S + 8} y={y0 + 16} fill="#F4F5F7" style={{ font: "700 12px Geist Mono, monospace" }}>{f[0] * g[0]}/{f[1] * g[1]}</text>}
    </svg>
  );
}

/* Cuántas caben: total (puede ser > 1 fondo) llenado con porciones. */
function Caben({ total, porcion, revelado }) {
  const W = 320, unidades = Math.ceil(total[0] / total[1]);
  const uw = (W - 4) / Math.max(1, unidades);
  const largo = (total[0] / total[1]) * uw, p = (porcion[0] / porcion[1]) * uw;
  const n = Math.round(largo / p);
  return (
    <svg viewBox={`0 0 ${W} 74`} role="img" aria-label={revelado ? `Caben ${n} porciones` : "La barra del total, sin repartir"}>
      {Array.from({ length: unidades }, (_, u) => <rect key={u} x={2 + u * uw} y="10" width={uw} height="28" fill="none" stroke="#D7DAE0" strokeWidth="2" rx="3" />)}
      <rect x="2" y="10" width={largo} height="28" fill={COLOR.den} opacity=".35" />
      {revelado && Array.from({ length: n }, (_, i) => (
        <g key={i} className="of-cae" style={{ animationDelay: `${i * 120}ms` }}>
          <rect x={2 + i * p + 1.5} y="12" width={p - 3} height="24" rx="3" fill={COLOR.num} />
          <text x={2 + i * p + p / 2} y="58" textAnchor="middle" fill="#F4F5F7" style={{ font: "700 12px Geist Mono, monospace" }}>{i + 1}</text>
        </g>
      ))}
      <text x={W - 2} y="72" textAnchor="end" fill="#B6BBC5" style={{ font: "600 10px Geist, sans-serif" }}>cada bloque = {porcion[0]}/{porcion[1]} del fondo</text>
    </svg>
  );
}

export default function H08Reparto({ pieza, terminar, onFallo }) {
  const [empezado, setEmpezado] = useState(false);
  const [i, setI] = useState(0);
  const [apuesta, setApuesta] = useState(null);
  const [retro, setRetro] = useState(null);
  const [hecho, setHecho] = useState(false);
  const [resultados, setResultados] = useState([]);
  const detalle = useRef([]);
  const inicio = useRef(Date.now());
  const id = pieza?.id ?? "pc-num-h08-reparto";

  if (!empezado) {
    return (
      <Portada id={id} css={CSS} onEmpezar={() => setEmpezado(true)}
        escena={
          <div className="of-escena of-escena--piso" data-escena style={{ display: "flex", alignItems: "flex-end", justifyContent: "center", padding: "12px 6px 0", minHeight: 210 }}>
            <Mascota especie="conejo" tamano={150} titulo="El pasante de la oficina" style={{ flex: "none" }} />
            <Ilustrado id="carpeta-documento" alto={100} style={{ flex: "none", marginBottom: 18, transform: "rotate(-6deg)" }} />
            <Teo tamano={130} style={{ flex: "none" }} />
          </div>
        }
        papel="analista de la oficina de cooperación"
        contexto="El pasante armó el reparto del fondo entre donantes y proyectos. Todo va en fracciones del fondo. Revisas cada cuenta."
        reto="Calcula cada fracción y compárala con el pasante." />
    );
  }

  const it = ITEMS[i];
  const enPyr = it.pyr && apuesta === null;
  function apostar(op) {
    setApuesta(op);
    if (op !== "no") onFallo?.({ item: it.id });
    setRetro({ estado: op === "no" ? "bien" : "mal", texto: op === "no" ? "Bien visto: 2/5 es menos que ½, y ya había ½ solo." : "Mira las barras: 2/5 es menos que ½ sola. No puede ser." });
  }
  function resolver({ ok, respuesta }) {
    const okTotal = ok && (!it.pyr || apuesta === "no");
    setResultados((r) => [...r, okTotal]);
    detalle.current.push({ item: it.id, ok: okTotal, respuesta, orden: i + 1 });
    setHecho(true);
  }
  function seguir() {
    if (i + 1 < ITEMS.length) { setI(i + 1); setApuesta(null); setRetro(null); setHecho(false); return; }
    const aciertos = resultados.filter(Boolean).length;
    terminar?.({ pct: Math.round((aciertos / ITEMS.length) * 100), duracionMs: Date.now() - inicio.current, detalle: detalle.current });
  }

  let visual = null;
  if (it.tipo === "suma" || it.tipo === "resta") {
    const filas = it.pyr && apuesta !== null && !hecho ? [...it.partes, [2, 5]] : it.partes;
    const rot = it.pyr && apuesta !== null && !hecho ? ["Donante 1: ½", "Donante 2: ⅓", "Lo del pasante: 2/5"] : it.tipo === "resta" ? ["Quedaba ¾", "Pasajes 1/6"] : ["Donante 1: ½", "Donante 2: ⅓"];
    visual = <Barras filas={filas} rotulos={rot} comun={hecho ? it.comun : null} colores={[COLOR.num, COLOR.den, COLOR.mal]} />;
  } else if (it.tipo === "area") visual = <Area f={it.f} g={it.g} revelado={hecho} />;
  else visual = <Caben total={it.total} porcion={it.porcion} revelado={hecho} />;

  return (
    <div className="of" data-pieza={id}>
      <style>{CSS_OF}{CSS}</style>
      <Progreso total={ITEMS.length} resultados={resultados} etiqueta={`Cuenta ${i + 1} de ${ITEMS.length}`} />
      <div style={{ display: "flex", alignItems: "flex-end", gap: 6 }}>
        <Mascota especie="conejo" tamano={86} animo={hecho ? "feliz" : "tranquila"} titulo="El pasante de la oficina" style={{ flex: "none" }} />
        <p className="of-caso" style={{ flex: 1 }} key={it.id}>{it.caso}</p>
      </div>
      <div className="h08-pizarra" data-escena>
        <div className="h08-expr"><Formula tex={`${it.tex}=\\,?`} /></div>
        {visual}
      </div>
      {enPyr ? (
        <>
          <h2 className="of-consigna">¿Cuadra la cuenta del pasante?</h2>
          <div className="h08-pyr" role="group" aria-label="¿Cuadra?">
            <button type="button" className="of-boton" data-pyr="si" onClick={() => apostar("si")}>Sí, cuadra</button>
            <button type="button" className="of-boton" data-pyr="no" onClick={() => apostar("no")}>No cuadra</button>
          </div>
        </>
      ) : (
        <>
          <RetroOF estado={retro?.estado}>{it.pyr ? retro?.texto : null}</RetroOF>
          <h2 className="of-consigna">{it.pregunta}</h2>
          <PreguntaNumero key={"q" + it.id} pedida={it.res} simplificada tipicos={it.tipicos} retroBien={it.bien} etiqueta="Fracción del fondo"
            retroDistinto="Revisa: para sumar o restar, partes del mismo tamaño; «de» multiplica; «caben» divide." onResuelta={resolver} onFallo={() => onFallo?.({ item: it.id })} />
        </>
      )}
      {hecho && (
        <>
          <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
            <Gato tamano={80} animo="feliz" style={{ flex: "none" }} />
            <p className="of-texto of-texto--2">{{ suma: "Sumar: primero partes del mismo tamaño (el m. c. m.).", resta: "Restar: igual que sumar, con común denominador.", area: "Multiplicar: parte de una parte, el área.", cabe: "Dividir: cuántas porciones caben, por el recíproco." }[it.tipo]}</p>
          </div>
          <BarraAccion><button type="button" className="of-boton of-boton--primario" onClick={seguir} data-siguiente>{i + 1 < ITEMS.length ? "Siguiente cuenta" : "Terminar"}</button></BarraAccion>
        </>
      )}
    </div>
  );
}
