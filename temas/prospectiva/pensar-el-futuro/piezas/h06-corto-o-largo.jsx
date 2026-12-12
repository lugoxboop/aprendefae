/*
 * pro-pfu-h06 · ¿CORTO O LARGO PLAZO? (Gen) — PF7 pensamiento de largo plazo contra
 * cortoplacismo (Barnett). Medio, 25 FP. Es la ÚNICA pieza A-B-C-D del tema (plan §4), y con
 * componente animado. Error del plan: E-PF7 («pensar a largo plazo es renunciar a la utilidad de
 * este año»).
 *
 * Ingenio: tres decisiones de la gerente, cada una con tres caminos. El analista elige y el
 * visual muestra el efecto en el tiempo: la REGLA de horizontes (tienda contra cafetal), el
 * REPARTO de la utilidad entre hoy y el futuro, y las COSECHAS de diez años de cada camino
 * (gancho visual: las barras de diez cosechas que se levantan según la decisión).
 * Progresión: el horizonte cambia por sector (concepto) → repartir la utilidad entre hoy y mañana →
 * la roya: tres caminos con su efecto a diez años (el más difícil: dos respuestas «extremas»).
 * Respaldo: predecir y ver el efecto (retroalimentación elaborada, Shute, 2008); doble
 * codificación texto + gráfica (Mayer, 2009). A-B-C-D por decisión del plan.
 * Fidelidad (Barnett et al., 2017, en el plan §2 PF7): orientación de largo plazo = diferir éxitos
 * de corto plazo para preparar el futuro; el horizonte cambia por sector; Senge: corto y largo
 * plazo son dos componentes de la misma unidad. Las cosechas y repartos son ILUSTRATIVOS (sin
 * cifras reales) y se dice en pantalla. Un cafeto nuevo tarda entre dos y tres años en producir.
 * Palabras: contexto 22, reto 9; retros ≤ 15.
 */
import { useState } from "react";
import { BotonSeguir, CSS_PF, CSS_PH, Elige, Escena, Gerente, Img, PAPEL_PF, Portada, Progreso, TONO, barajar, useRonda } from "../../comun/hacer.jsx";

const ANIOS = ["26", "27", "28", "29", "30", "31", "32", "33", "34", "35"];

export const ITEMS = [
  { id: "p1", visual: "regla", img: "calendario-pared", situacion: "Una tienda de ropa planea a un año. La gerente pregunta qué horizonte necesita Altomira.",
    pregunta: "¿Qué horizonte necesita el plan de Altomira?",
    opciones: [
      { id: "ok", texto: "Más largo: un cafeto nuevo tarda dos o tres años en producir.", retro: "Eso: el horizonte cambia por sector, y el café es de ciclo largo." },
      { id: "igual", texto: "Un año, igual que la tienda: el horizonte es igual en todo sector.", retro: "Barnett: el horizonte cambia por sector. Un cafeto no produce en un año." },
      { id: "nada", texto: "Ninguno: el café siempre se vende, no hace falta planear.", retro: "Eso es el avestruz: no mirar lo que viene." },
    ] },
  { id: "p2", visual: "reparto", img: "m:pila-monedas", situacion: "Altomira tuvo un año de buen precio y le quedó una utilidad grande.",
    pregunta: "¿Qué hace la cooperativa con la utilidad?",
    opciones: [
      { id: "ok", texto: "Reparte una parte y guarda otra para renovar cafetales.", hoy: 70, retro: "Difiere parte del éxito de hoy sin renunciar a él: largo plazo." },
      { id: "todo", texto: "Reparte toda la utilidad entre los socios este año.", hoy: 100, retro: "Todo para hoy y nada para mañana: cortoplacismo." },
      { id: "nada", texto: "No reparte nada: todo va a un proyecto para 2035.", hoy: 0, retro: "Largo plazo no es renunciar a la utilidad de hoy (Senge)." },
    ] },
  { id: "p3", visual: "cosechas", img: "rama-cafeto", situacion: "La roya ataca los cafetales más viejos, casi un tercio de la finca.",
    pregunta: "¿Qué hace la cooperativa con los cafetales viejos?",
    opciones: [
      { id: "ok", texto: "Renovar un tercio de los cafetales viejos cada año.", serie: [7, 6.5, 6.5, 7, 8, 8.5, 9, 9, 9, 9], retro: "Cuida la cosecha de hoy y la de 2035: dos partes de lo mismo." },
      { id: "nada", texto: "No tocar nada y sacar la mayor cosecha de este año.", serie: [8, 7, 6, 5, 4.5, 4, 3.5, 3, 3, 3], retro: "Gana este año y pierde los siguientes: cortoplacismo." },
      { id: "todo", texto: "Renovar todos los cafetales viejos este mismo año.", serie: [3, 3, 5, 8, 9, 9, 9, 9, 9, 9], retro: "Prepara 2030, pero deja a los socios sin ingreso dos años." },
    ] },
];

function Regla({ visto }) {
  const X = (a) => 18 + (a / 10) * 284;
  return (
    <figure className="h06-fig of-cae" role="img" aria-label={visto ? "Regla de 10 años: la tienda planea a 1 año; el cafeto da su primera cosecha entre los años 2 y 3." : "Regla de 10 años, de hoy a dentro de 10."}>
      <svg viewBox="0 0 320 120" aria-hidden="true">
        <rect x="14" y="54" width="292" height="26" rx="5" fill="#C9A26A" stroke="#8a6a3c" />
        {Array.from({ length: 11 }, (_, a) => <g key={a}><line x1={X(a)} y1="54" x2={X(a)} y2={a % 5 === 0 ? 70 : 64} stroke="#3b2c18" strokeWidth="1.5" /><text x={X(a)} y="96" textAnchor="middle" fill="#B6BBC5" style={{ font: "600 11px Geist Mono, monospace" }}>{a}</text></g>)}
        <text x="306" y="112" textAnchor="end" fill="#B6BBC5" style={{ font: "500 10px Geist, sans-serif" }}>años</text>
        <path d={`M${X(0)} 44 H${X(1)}`} stroke={TONO.per} strokeWidth="5" strokeLinecap="round" />
        <text x={X(1) + 8} y="48" textAnchor="start" fill={TONO.per} style={{ font: "700 12px Geist, sans-serif" }}>tienda</text>
        {visto && <g className="of-cae">
          <path d={`M${X(0)} 18 H${X(2.5)}`} stroke={TONO.ant} strokeWidth="5" strokeLinecap="round" strokeDasharray="2 6" />
          <circle cx={X(2.5)} cy="18" r="6" fill={TONO.ant} />
          <text x={X(2.5) + 10} y="22" fill={TONO.ant} style={{ font: "700 12px Geist, sans-serif" }}>cafeto: 1.ª cosecha</text>
        </g>}
      </svg>
    </figure>
  );
}

function Reparto({ hoy }) {
  const h = hoy ?? 50;
  return (
    <figure className="h06-fig of-cae" role="img" aria-label={hoy == null ? "Barra de la utilidad, aún sin repartir." : `Reparto: ${hoy} % para hoy y ${100 - hoy} % para el futuro (ilustrativo).`}>
      <div className="h06-reparto">
        <span style={{ flexBasis: `${h}%`, background: TONO.per, opacity: hoy == null ? 0.25 : 1 }}>{hoy != null && hoy > 15 ? "hoy" : ""}</span>
        <span style={{ flexBasis: `${100 - h}%`, background: TONO.ant, opacity: hoy == null ? 0.25 : 1 }}>{hoy != null && 100 - hoy > 15 ? "futuro" : ""}</span>
      </div>
      <figcaption className="of-texto of-texto--2" style={{ fontSize: 13 }}>Utilidad del año: {hoy == null ? "¿cómo se reparte?" : `${hoy} % hoy · ${100 - hoy} % futuro (ilustrativo)`}</figcaption>
    </figure>
  );
}

function Cosechas({ serie, otra }) {
  const W = 320, H = 130, b = (W - 30) / 10;
  return (
    <figure className="h06-fig of-cae" role="img" aria-label={serie ? `Cosechas de 2026 a 2035 con tu decisión (ilustrativo): ${serie[0] > serie[9] ? "bajan con los años" : serie[0] < 5 ? "caen dos años y luego suben" : "se sostienen y suben"}.` : "Cosechas de 2026 a 2035, aún sin decisión."}>
      <svg viewBox={`0 0 ${W} ${H}`} aria-hidden="true">
        <line x1="14" y1={H - 22} x2={W - 6} y2={H - 22} stroke="#8E94A0" />
        {ANIOS.map((a, k) => {
          const v = serie ? serie[k] : 5; const alto = (v / 10) * (H - 36);
          return (
            <g key={a}>
              <rect x={16 + k * b} y={H - 22 - alto} width={b - 6} height={alto} rx="3" fill={serie ? TONO.ant : "#2b303a"} className="h06-barra" style={{ transitionDelay: `${k * 60}ms` }} />
              {otra && <circle cx={16 + k * b + (b - 6) / 2} cy={H - 22 - (otra[k] / 10) * (H - 36)} r="3.5" fill="#F4F5F7" />}
              <text x={16 + k * b + (b - 6) / 2} y={H - 8} textAnchor="middle" fill="#B6BBC5" style={{ font: "600 10px Geist Mono, monospace" }}>{a}</text>
            </g>
          );
        })}
      </svg>
      <figcaption className="of-texto of-texto--2" style={{ fontSize: 13 }}>{serie ? "Barras: tu camino. " : ""}{otra ? "Puntos: el camino que cuida los dos plazos. " : ""}Ilustrativo, sin cifras.</figcaption>
    </figure>
  );
}

export default function H06CortoOLargo({ pieza, terminar, onFallo }) {
  const id = pieza?.id ?? "pro-pfu-h06-corto-o-largo";
  const [empezado, setEmpezado] = useState(false);
  const ronda = useRonda(ITEMS.length, terminar);
  const [orden, setOrden] = useState(() => ITEMS.map((x) => barajar(x.opciones)));
  const [eleccion, setEleccion] = useState({});
  const it = ITEMS[ronda.paso];
  if (!empezado) {
    return (
      <Portada id={id} css={CSS_PH + CSS_H06} onEmpezar={() => { setOrden(ITEMS.map((x) => barajar(x.opciones))); setEmpezado(true); }}
        escena={<Escena izq={{ id: "calendario-pared", alto: 96 }} mascota={<Gerente tamano={165} style={{ flex: "none", margin: "0 -4px" }} />} der={{ id: "rama-cafeto", alto: 104 }} alto={214} />}
        papel={PAPEL_PF}
        contexto="La gerente debe tomar tres decisiones que pesan en el presente y en 2035. Te pide ver el efecto de cada camino en el tiempo."
        reto="Elige el camino que cuida el hoy y el mañana." />
    );
  }
  const elegida = eleccion[it.id];
  const opElegida = it.opciones.find((o) => o.id === elegida);
  const opBuena = it.opciones.find((o) => o.id === "ok");
  return (
    <div className="of" data-pieza={id}>
      <style>{CSS_PF + CSS_H06}</style>
      <Progreso total={ITEMS.length} resultados={ronda.resultados} />
      <div className="ph-escena ph-cafetal h06-escena" key={"e" + it.id}>
        <Gerente tamano={104} animo={ronda.resuelto ? "feliz" : "tranquila"} />
        <Img id={it.img} alto={70} style={{ marginBottom: 10, maxWidth: 76, height: "auto", flex: "none" }} />
      </div>
      <p className="of-caso" key={"s" + it.id}>{it.situacion}</p>
      {it.visual === "regla" && <Regla visto={ronda.resuelto} />}
      {it.visual === "reparto" && <Reparto hoy={opElegida?.hoy ?? null} />}
      {it.visual === "cosechas" && <Cosechas serie={opElegida?.serie ?? null} otra={elegida && elegida !== "ok" ? opBuena.serie : null} />}
      <h2 className="of-consigna">{it.pregunta}</h2>
      <Elige key={it.id} opciones={orden[ronda.paso]} correcta="ok" etiqueta="Caminos"
        onFallo={(x) => { setEleccion((e) => ({ ...e, [it.id]: x })); onFallo?.({ item: it.id, eleccion: x }); }}
        onResuelta={({ ok, eleccion: x }) => { setEleccion((e) => ({ ...e, [it.id]: "ok" })); ronda.anotar(it.id, ok, x); }} />
      <BotonSeguir ronda={ronda} />
    </div>
  );
}

const CSS_H06 = `
.h06-escena { display: flex; align-items: flex-end; justify-content: center; gap: 14px; padding: 14px 10px 0; min-height: 124px; }
.h06-fig { margin: 0; display: grid; gap: 4px; }
.h06-fig svg { display: block; width: 100%; height: auto; background: #151a26; border: 1px solid #3A3F49; border-radius: 12px; }
.h06-reparto { display: flex; height: 46px; border-radius: 10px; overflow: hidden; border: 1px solid #3A3F49; }
.h06-reparto span { display: grid; place-items: center; color: #0d1220; font: 700 14px/1 Geist, Inter, sans-serif; transition: flex-basis 600ms cubic-bezier(.3,.9,.4,1); }
.h06-barra { transition: y 600ms cubic-bezier(.3,.9,.4,1), height 600ms cubic-bezier(.3,.9,.4,1); }
@media (prefers-reduced-motion: reduce) { .h06-reparto span, .h06-barra { transition: none; } }
`;
