/*
 * pc-num-h11 · EL SELLO DE LAS REGLAS (Gen) — N14, propiedades de los reales. Medio.
 *
 * Ingenio: el pasante clavó en el tablero de corcho sus «reglas de atajo» para
 * hacer cuentas rápido. El analista las sella: VALE o NO VALE. Después del sello,
 * el gato COMPRUEBA con números los dos lados (un contraejemplo basta para que no
 * valga); en la distributiva aparece el rectángulo partido (la escena de B3 del
 * piloto: a·(b + c) = a·b + a·c como área).
 * Errores del plan: E-N11 −(a − b) = −a − b; 2(3 · 4) = 6 · 8; la resta no es
 * conmutativa ni asociativa; repartir a medias 3(x + 4) = 3x + 4.
 * Respaldo: contraejemplos (refutación, Kowalski y Taylor, 2009) + recuperación.
 */
import { useRef, useState } from "react";
import BarraAccion from "../../../../src/materias/BarraAccion.jsx";
import Formula from "../../../../src/mate/Formula.jsx";
import Mascota from "../../../../src/components/Mascota.jsx";
import { CSS_OF, COLOR, Gato, Ilustrado, Portada, Progreso, RetroOF } from "./comun/oficina.jsx";

/* izq, der: TeX de cada lado; vi, vd: su valor (con x = 2 si hay x). area: [a, b, c] si va el rectángulo. */
export const REGLAS = [
  { id: "r1", izq: "3+8", der: "8+3", vi: 11, vd: 11, vale: true, prop: "Conmutativa de la suma.", retro: { vale: "Sí: el orden de los sumandos no cambia la suma.", no: "Prueba: 3 + 8 = 11 y 8 + 3 = 11. Vale." } },
  { id: "r2", izq: "9-4", der: "4-9", vi: 5, vd: -5, vale: false, prop: "La resta no es conmutativa.", retro: { vale: "9 − 4 = 5, pero 4 − 9 = −5. El orden importa.", no: "Bien: 5 contra −5. La resta no es conmutativa." } },
  { id: "r3", izq: "(2+5)+1", der: "2+(5+1)", vi: 8, vd: 8, vale: true, prop: "Asociativa de la suma.", retro: { vale: "Sí: al sumar, agrupar distinto no cambia nada.", no: "Prueba: los dos lados dan 8. Vale." } },
  { id: "r4", izq: "4\\cdot(5+2)", der: "4\\cdot 5+4\\cdot 2", vi: 28, vd: 28, vale: true, area: [4, 5, 2], prop: "Distributiva: el 4 multiplica a cada sumando.", retro: { vale: "Sí: 4 · 7 = 28 y 20 + 8 = 28. Es la distributiva.", no: "Mira el rectángulo: 4 · 7 = 20 + 8. Vale." } },
  { id: "r5", izq: "(8-3)-1", der: "8-(3-1)", vi: 4, vd: 6, vale: false, prop: "La resta no es asociativa.", retro: { vale: "(8 − 3) − 1 = 4, pero 8 − (3 − 1) = 6.", no: "Bien: 4 contra 6. Agrupar distinto cambia la resta." } },
  { id: "r6", izq: "2\\cdot(3\\cdot 4)", der: "(2\\cdot 3)\\cdot(2\\cdot 4)", vi: 24, vd: 48, vale: false, prop: "En un producto el 2 entra una sola vez: 2·(3·4) = (2·3)·4.", retro: { vale: "24 contra 48: el 2 no se reparte en un producto.", no: "Bien: solo la suma reparte. 2·(3·4) = (2·3)·4 = 24." } },
  { id: "r7", izq: "-(7-2)", der: "-7-2", vi: -5, vd: -9, vale: false, prop: "El signo menos cambia CADA signo de adentro: −(7 − 2) = −7 + 2.", retro: { vale: "−(7 − 2) = −5, pero −7 − 2 = −9. Falta cambiar el segundo signo.", no: "Bien: −5 contra −9. Lo correcto es −7 + 2." } },
  { id: "r8", izq: "3(x+4)", der: "3x+4", vi: 18, vd: 10, vale: false, area: [3, "x", 4], conX: true, prop: "El 3 multiplica a los dos: 3(x + 4) = 3x + 12.", retro: { vale: "Con x = 2: 18 contra 10. Al 4 también le toca el 3.", no: "Bien: el 4 se quedó sin multiplicar. Es 3x + 12." } },
];

const CSS = `
.h11-tablero { position: relative; border-radius: 14px; overflow: hidden; min-height: 230px; display: grid; place-items: center; padding: 18px 10px; border: 1px solid #3A3F49; }
.h11-corcho { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; opacity: .9; }
.h11-tarjeta { position: relative; width: min(100%, 290px); padding: 22px 14px 40px; border-radius: 6px; background: #FFFDF6; color: #121418; box-shadow: 0 8px 18px rgba(0,0,0,.35); transform: rotate(-1.5deg); text-align: center; }
.h11-tarjeta::before { content: ""; position: absolute; top: 8px; left: 50%; width: 14px; height: 14px; margin-left: -7px; border-radius: 50%; background: #d6453a; box-shadow: 0 2px 0 #8c2a22; }
.h11-tarjeta .fae-formula .katex { font-size: 1.45em; }
.h11-sello { position: absolute; right: 8px; bottom: 6px; padding: 4px 10px; border: 3px solid; border-radius: 8px; font: 900 18px/1 Geist, Inter, sans-serif; letter-spacing: .06em;
  transform: rotate(-12deg); background: rgba(255,253,246,.85); animation: h11-golpe 320ms cubic-bezier(.3,1.6,.5,1) both; }
@keyframes h11-golpe { from { transform: rotate(-12deg) scale(2.2); opacity: 0; } to { transform: rotate(-12deg) scale(1); opacity: 1; } }
@media (prefers-reduced-motion: reduce) { .h11-sello { animation: none; } }
.h11-botones { display: grid; grid-template-columns: 1fr 1fr; gap: 8px; }
.h11-comp { display: grid; grid-template-columns: auto 1fr; gap: 10px; align-items: center; padding: 10px 12px; border-radius: 12px; background: #1B1E24; border: 1px solid #3A3F49; }
.h11-tabla { display: grid; grid-template-columns: 1fr auto; gap: 4px 10px; font-size: 15px; align-items: center; }
.h11-tabla b { font: 800 17px/1 "Geist Mono", monospace; text-align: right; }
.h11-area svg { display: block; width: 100%; max-width: 320px; margin: 0 auto; height: auto; }
`;

function Area({ a, b, c, mal }) {
  const U = 18, alto = a * U, wb = (b === "x" ? 3.25 : b) * U, wc = c * U, x0 = 30;
  return (
    <div className="h11-area" role="img" aria-label={`Rectángulo de alto ${a} y ancho ${b} más ${c}, partido en dos`}>
      <svg viewBox={`0 0 ${x0 + wb + wc + 20} ${alto + 44}`}>
        <rect x={x0} y="22" width={wb} height={alto} fill={COLOR.pos} opacity=".85" stroke="#0d1220" strokeWidth="2" />
        <rect x={x0 + wb} y="22" width={wc} height={alto} fill={COLOR.den} opacity={mal ? ".25" : ".85"} stroke="#0d1220" strokeWidth="2" strokeDasharray={mal ? "5 3" : undefined} />
        <text x={x0 + wb / 2} y="16" textAnchor="middle" fill="#F4F5F7" style={{ font: "700 13px Geist Mono, monospace" }}>{b}</text>
        <text x={x0 + wb + wc / 2} y="16" textAnchor="middle" fill="#F4F5F7" style={{ font: "700 13px Geist Mono, monospace" }}>{c}</text>
        <text x={x0 - 8} y={22 + alto / 2 + 5} textAnchor="end" fill="#F4F5F7" style={{ font: "700 13px Geist Mono, monospace" }}>{a}</text>
        <text x={x0 + wb / 2} y={22 + alto / 2 + 5} textAnchor="middle" fill="#0d1220" style={{ font: "800 13px Geist Mono, monospace" }}>{a}·{b}</text>
        <text x={x0 + wb + wc / 2} y={22 + alto / 2 + 5} textAnchor="middle" fill={mal ? "#F28B6A" : "#0d1220"} style={{ font: "800 13px Geist Mono, monospace" }}>{mal ? "¿y este?" : `${a}·${c}`}</text>
        <text x={x0 + (wb + wc) / 2} y={alto + 40} textAnchor="middle" fill="#B6BBC5" style={{ font: "600 11px Geist, sans-serif" }}>área = {a}·{b} + {a}·{c}</text>
      </svg>
    </div>
  );
}

export default function H11Sello({ pieza, terminar, onFallo }) {
  const [empezado, setEmpezado] = useState(false);
  const [i, setI] = useState(0);
  const [sello, setSello] = useState(null);
  const [resultados, setResultados] = useState([]);
  const detalle = useRef([]);
  const inicio = useRef(Date.now());
  const id = pieza?.id ?? "pc-num-h11-sello";

  if (!empezado) {
    return (
      <Portada id={id} css={CSS} onEmpezar={() => setEmpezado(true)}
        escena={
          <div className="of-escena of-escena--piso" data-escena style={{ display: "flex", alignItems: "flex-end", justifyContent: "center", padding: "12px 6px 0", minHeight: 210 }}>
            <Mascota especie="conejo" tamano={140} titulo="El pasante de la oficina" style={{ flex: "none" }} />
            <Ilustrado id="tablero-corcho" alto={120} style={{ flex: "none", marginBottom: 40 }} />
            <Ilustrado id="sello-goma" alto={70} style={{ flex: "none", marginBottom: 16, marginLeft: -8 }} />
          </div>
        }
        papel="analista de la oficina de cooperación"
        contexto="El pasante clavó en el tablero sus atajos para hacer cuentas rápido. Algunos son propiedades de los reales; otros, errores."
        reto="Sella cada atajo: vale o no vale." />
    );
  }

  const r = REGLAS[i];
  function sellar(v) {
    if (sello) return;
    setSello(v);
    const ok = (v === "vale") === r.vale;
    if (!ok) onFallo?.({ item: r.id });
    setResultados((x) => [...x, ok]);
    detalle.current.push({ item: r.id, ok, respuesta: v, orden: i + 1 });
  }
  function seguir() {
    if (i + 1 < REGLAS.length) { setI(i + 1); setSello(null); return; }
    const aciertos = resultados.filter(Boolean).length;
    terminar?.({ pct: Math.round((aciertos / REGLAS.length) * 100), duracionMs: Date.now() - inicio.current, detalle: detalle.current });
  }
  const ok = sello && (sello === "vale") === r.vale;
  const sig = (v) => (v < 0 ? `−${-v}` : `${v}`);

  return (
    <div className="of" data-pieza={id}>
      <style>{CSS_OF}{CSS}</style>
      <Progreso total={REGLAS.length} resultados={resultados} etiqueta={`Atajo ${i + 1} de ${REGLAS.length}`} />
      <div style={{ display: "flex", alignItems: "flex-end", gap: 6 }}>
        <Mascota especie="conejo" tamano={86} animo={sello ? (ok ? "feliz" : "tranquila") : "tranquila"} titulo="El pasante de la oficina" style={{ flex: "none" }} />
        <p className="of-texto of-texto--2" style={{ paddingBottom: 8 }}>Atajo {i + 1} de {REGLAS.length} del pasante. Antes de usarlo, se sella.</p>
      </div>
      <div className="h11-tablero" data-escena>
        <Ilustrado id="tablero-corcho" alto={260} className="h11-corcho" style={{ display: "block" }} />
        <div className="h11-tarjeta of-cae" key={r.id}>
          <p className="of-rotulo" style={{ color: "#565C66", margin: "0 0 8px" }}>Atajo {i + 1}{r.conX ? " · para todo x" : ""}</p>
          <Formula tex={`${r.izq}=${r.der}`} />
          {sello && (
            <span className="h11-sello" style={{ color: sello === "vale" ? "#1F7A6E" : "#B8471F", borderColor: "currentColor" }} aria-hidden="true">
              {sello === "vale" ? "✓ VALE" : "✗ NO VALE"}
            </span>
          )}
        </div>
      </div>
      {!sello && <h2 className="of-consigna">¿Este atajo vale siempre?</h2>}
      <div className="h11-botones" role="group" aria-label="Sello">
        <button type="button" className="of-boton" data-sello="vale" disabled={!!sello} onClick={() => sellar("vale")}>✓ Vale</button>
        <button type="button" className="of-boton" data-sello="no" disabled={!!sello} onClick={() => sellar("no")}>✗ No vale</button>
      </div>
      {sello && <RetroOF estado={ok ? "bien" : "mal"}>{r.retro[sello]}</RetroOF>}
      {sello && (
        <div className="h11-comp of-cae">
          <Gato tamano={80} animo="feliz" />
          <div>
            <p className="of-rotulo" style={{ marginBottom: 6 }}>{r.conX ? "Pruebo con x = 2" : "Lo compruebo"}</p>
            <div className="h11-tabla">
              <span>Lado izquierdo</span><b>{sig(r.vi)}</b>
              <span>Lado derecho</span><b style={{ color: r.vi === r.vd ? COLOR.bien : COLOR.mal }}>{sig(r.vd)} {r.vi === r.vd ? "✓" : "✗"}</b>
            </div>
            <p className="of-texto--2" style={{ margin: "6px 0 0", fontSize: 14 }}>{r.prop}</p>
          </div>
        </div>
      )}
      {sello && r.area && <Area a={r.area[0]} b={r.area[1]} c={r.area[2]} mal={!r.vale} />}
      {sello && <BarraAccion><button type="button" className="of-boton of-boton--primario" onClick={seguir} data-siguiente>{i + 1 < REGLAS.length ? "Siguiente atajo" : "Terminar"}</button></BarraAccion>}
    </div>
  );
}
