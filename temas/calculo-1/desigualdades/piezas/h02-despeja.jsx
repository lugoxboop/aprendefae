/*
 * c1-des-h02 · DESPEJA EL TOPE (Gen) — D2 desigualdad lineal y D3 el signo. Fácil, 10 FP.
 *
 * Ingenio: el informe de gastos de la campaña trae desigualdades lineales (cifras de
 * ejemplo). Antes de despejar, el analista EXPLORA: mueve x con un deslizador y mira en
 * vivo las dos barras (lado izquierdo y lado derecho) y el veredicto «cumple / no cumple».
 * Cada x probado deja una HUELLA en la recta (● cumple, ○ no). Cuando ya vio de los dos,
 * escribe el conjunto solución; al acertar, la franja se pinta sobre sus huellas.
 * Idea del plan (D2–D3): se despeja como una ecuación, salvo una cosa: con coeficiente
 * negativo el lado izquierdo BAJA cuando x sube, y por eso la solución queda hacia la
 * izquierda (el sentido se invierte). Aquí se VE antes de aplicarse como regla.
 * Distinto de Precálculo h03/h04 (espejo y contraejemplo): aquí la regla sale de explorar.
 * Errores del plan: E-D1 (−2x < 6 → x < −3) en s3 y s5; tratar «<» como «=» (dar un número).
 * Progresión: coeficiente positivo → x en los dos lados → negativo → fracción → negativo con ≥.
 * Respaldo: exploración guiada antes de la regla (Schwartz y Martin, 2004, «preparación
 * para aprender»); representación dinámica ligada (Ainsworth, 2006).
 */
import { useState } from "react";
import Formula from "../../../../src/mate/Formula.jsx";
import { Deslizador } from "../../comun/base.jsx";
import { Recta } from "../../comun/graficos.jsx";
import { evaluar } from "../../comun/revisar.js";
import { BotonSeguir, CSS_C1H, CSS_DG, CSS_EA, CSS_OF, CSS_PR, Escena, Gato, Hoja, PAPEL, Portada, PreguntaConjunto, Progreso, RetroOF, cumple, num, pedidaDe, useRonda } from "./comun-hacer.jsx";

export const CUENTAS = [
  { id: "s1", titulo: "Cuñas de radio", nota: "Cada cuña cuesta 3; la producción, 12; el tope es 30 (millones).", des: { izq: "3x+12", op: "≤", der: "30" }, tex: "3x + 12 \\le 30",
    pedida: "(-∞,6]", min: -4, max: 10, inicio: 0, rango: [-6, 44],
    tipicos: [{ resp: "6", retro: "Un solo número no: todos los x hasta 6 cumplen." }, { resp: "(-∞,6)", retro: "En x = 6 el gasto es justo 30: ≤ lo incluye." }] },
  { id: "s2", titulo: "Dos imprentas", nota: "La imprenta A cobra 5x − 4; la B, 2x + 11. ¿Cuándo sale más cara A?", des: { izq: "5x-4", op: ">", der: "2x+11" }, tex: "5x - 4 > 2x + 11",
    pedida: "(5,∞)", min: -2, max: 10, inicio: 2, rango: [-14, 46],
    tipicos: [{ resp: "(-∞,5)", retro: "Mira las barras: A pasa a B cuando x crece, no al revés." }, { resp: "[5,∞)", retro: "En x = 5 cuestan igual (21): > no lo incluye." }] },
  { voltea: true, id: "s3", titulo: "Saldo de vallas", nota: "El saldo es 10 − 2x; debe quedar por encima de 4.", des: { izq: "-2x+10", op: ">", der: "4" }, tex: "-2x + 10 > 4",
    pedida: "(-∞,3)", min: -4, max: 8, inicio: 0, rango: [-8, 20],
    tipicos: [{ resp: "(3,∞)", retro: "Cuando x sube, el saldo BAJA: cumplen los de la izquierda." }, { resp: "(-∞,-3)", retro: "−2x > −6 da x < 3: dividir no cambia el 3 de signo." }] },
  { voltea: true, id: "s4", titulo: "Pauta en redes", nota: "Comparar dos planes: 8 − 3x contra 2 + x.", des: { izq: "8-3x", op: "≤", der: "2+x" }, tex: "8 - 3x \\le 2 + x",
    pedida: "[3/2,∞)", min: -2, max: 6, inicio: 0, rango: [-12, 16],
    tipicos: [{ resp: "(-∞,3/2]", retro: "Para x grandes 8 − 3x queda debajo: cumplen hacia la derecha." }, { resp: "[2/3,∞)", retro: "6 ≤ 4x: se divide 6 entre 4, no 4 entre 6." }] },
  { voltea: true, id: "s5", titulo: "Deuda de la sede", nota: "Una cuenta da −4x − 1; debe ser al menos 7.", des: { izq: "-4x-1", op: "≥", der: "7" }, tex: "-4x - 1 \\ge 7",
    pedida: "(-∞,-2]", min: -6, max: 4, inicio: 0, rango: [-20, 24],
    tipicos: [{ resp: "[-2,∞)", retro: "Al dividir entre −4 se voltea: x ≤ −2 (E-D1)." }, { resp: "(-∞,2]", retro: "−4x ≥ 8 da x ≤ −2: el 2 conserva el menos." }] },
];

const OPT = { "<": "<", "≤": "\\le", ">": ">", "≥": "\\ge" };
const CSS = `
.h02-barras { display: block; width: 100%; height: auto; }
.h02-veredicto { display: flex; align-items: center; justify-content: center; gap: 8px; margin: 2px 0 4px; font: 700 15px/1.2 Geist, Inter, sans-serif; }
.h02-veredicto .h02-badge { padding: 4px 12px; border-radius: 999px; border: 1.5px solid; }
.h02-nota { font-size: 14.5px; color: #B6BBC5; margin: 4px 0 0; line-height: 1.35; }
.h02-tex { font-size: 22px; text-align: center; }
`;

/* Las dos barras: lado izquierdo (cian, lleno) y lado derecho (violeta, rayado), con su valor. */
function Barras({ izq, der, rango: [lo, hi], texIzq, texDer }) {
  const W = 320, M = 12, X = (v) => M + ((Math.max(lo, Math.min(hi, v)) - lo) / (hi - lo)) * (W - 2 * M), x0 = X(0);
  const barra = (v, y, color, rayas) => (
    <g>
      <rect x={Math.min(x0, X(v))} y={y} width={Math.max(2, Math.abs(X(v) - x0))} height="22" rx="5" fill={rayas ? "url(#h02-rayas)" : color} stroke={color} strokeWidth="2" style={{ transition: "all 180ms ease-out" }} />
      <text x={v >= 0 ? Math.min(W - 40, X(v) + 6) : Math.max(4, X(v) - 6)} y={y + 16} textAnchor={v >= 0 ? "start" : "end"} fill={color} style={{ font: "700 14px Geist Mono, monospace" }}>{num(Math.round(v * 100) / 100)}</text>
    </g>
  );
  return (
    <svg className="h02-barras" viewBox={`0 0 ${W} 92`} role="img" aria-label={`Lado izquierdo ${texIzq} vale ${num(izq)}; lado derecho ${texDer} vale ${num(der)}`}>
      <defs><pattern id="h02-rayas" width="7" height="7" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><rect width="7" height="7" fill="rgba(185,164,255,.18)" /><line x1="0" y1="0" x2="0" y2="7" stroke="#B9A4FF" strokeWidth="3" /></pattern></defs>
      <text x={M} y="12" fill="#4FC9E0" style={{ font: "600 12px Geist Mono, monospace" }}>● izquierdo</text>
      {barra(izq, 18, "#4FC9E0", false)}
      <text x={M} y="58" fill="#B9A4FF" style={{ font: "600 12px Geist Mono, monospace" }}>▨ derecho</text>
      {barra(der, 64, "#B9A4FF", true)}
      <line x1={x0} x2={x0} y1="14" y2="90" stroke="#8E94A0" strokeDasharray="3 3" />
      <text x={x0 + 3} y="90" fill="#8E94A0" style={{ font: "500 10px Geist Mono, monospace" }}>0</text>
    </svg>
  );
}

export default function H02Despeja({ pieza, terminar, onFallo }) {
  const id = pieza?.id ?? "c1-des-h02-despeja";
  const [empezado, setEmpezado] = useState(false);
  const ronda = useRonda(CUENTAS.length, terminar);
  const c = CUENTAS[ronda.paso];
  const [x, setX] = useState(CUENTAS[0].inicio);
  const [huellas, setHuellas] = useState({});
  const [limpio, setLimpio] = useState(true);

  if (!empezado) {
    return (
      <Portada id={id} css={CSS_EA + CSS_PR + CSS_DG + CSS_C1H + CSS} onEmpezar={() => setEmpezado(true)}
        escena={<Escena izq={{ id: "pancarta", alto: 92 }} mascota={<Gato tamano={150} style={{ flex: "none", margin: "0 -4px" }} />} der={{ id: "bolsa-dinero", alto: 80 }} alto={214} />}
        papel={PAPEL}
        contexto="El informe de gastos de una campaña trae desigualdades (cifras de ejemplo). Primero mueve x y mira cuándo cumple."
        reto="Explora con el deslizador y escribe el conjunto solución." />
    );
  }

  const vi = evaluar(c.des.izq, { x }), vd = evaluar(c.des.der, { x }), ok = cumple(c.des, x);
  const lista = Object.entries(huellas).map(([k, v]) => ({ x: Number(k), v }));
  const vioAmbos = lista.some((h) => h.v) && lista.some((h) => !h.v);
  function mover(v) { setX(v); setHuellas((h) => ({ ...h, [v]: cumple(c.des, v) })); }
  function seguir() { const sig = CUENTAS[ronda.paso + 1]; if (sig) setX(sig.inicio); setHuellas({}); setLimpio(true); ronda.seguir(); }
  const meta = pedidaDe(c.pedida);

  return (
    <div className="of" data-pieza={id}>
      <style>{CSS_OF}{CSS_EA}{CSS_PR}{CSS_DG}{CSS_C1H}{CSS}</style>
      <Progreso total={CUENTAS.length} resultados={ronda.resultados} />
      <Escena mascota={<Gato tamano={96} animo={ok ? "feliz" : "quieta"} style={{ flex: "none" }} />} der={{ id: "bolsa-dinero", alto: 60, abajo: 24 }} alto={124} style={{ justifyContent: "flex-start" }}>
        <div style={{ paddingBottom: 30, minWidth: 0, flex: 1 }}>
          <p className="of-rotulo">Cuenta {ronda.paso + 1} · {c.titulo}</p>
          <p className="h02-nota">{c.nota}</p>
        </div>
      </Escena>
      <Hoja key={c.id}><p className="h02-tex"><Formula tex={c.tex} /></p></Hoja>
      <div className="dg-pizarra" data-escena>
        {!ronda.resuelto && (
          <>
            <div className="c1"><Deslizador etiqueta="Mueve x" valor={x} min={c.min} max={c.max} paso={0.5} onCambio={mover} formato={(v) => `x = ${num(v)}`} color="#4FC9E0" /></div>
            <Barras izq={vi} der={vd} rango={c.rango} texIzq={c.des.izq} texDer={c.des.der} />
            <p className="h02-veredicto" aria-live="polite"><Formula tex={`${num(vi).replace("−", "-")} ${OPT[c.des.op]} ${num(vd).replace("−", "-")}`} />
              <span className="h02-badge" style={{ color: ok ? "#4FC2B2" : "#F28B6A", borderColor: ok ? "#4FC2B2" : "#F28B6A" }}>{ok ? "✓ cumple" : "✗ no cumple"}</span></p>
          </>
        )}
        <div className="c1 dg-lienzo">
          <Recta min={c.min} max={c.max} marcas={1} alto={78} tramos={ronda.resuelto ? meta.map((p) => ({ ...p, color: "e" })) : []}
            puntos={lista.map((h) => ({ id: "h" + h.x, x: h.x, color: h.v ? "k" : "#8E94A0", lleno: h.v }))} titulo="Huellas: los x que probaste, lleno si cumple" />
        </div>
        <p className="of-texto" style={{ fontSize: 13.5, textAlign: "center", margin: 0, color: "#8E94A0" }}>Huellas: ● cumple · ○ no cumple</p>
      </div>
      {!vioAmbos && !ronda.resuelto && <h2 className="of-consigna">Mueve x hasta ver ✓ y ✗.</h2>}
      {vioAmbos && !ronda.resuelto && (
        <>
          <h2 className="of-consigna">¿Qué x cumplen? Escribe el conjunto.</h2>
          <PreguntaConjunto key={"q" + c.id} pedida={c.pedida} tipicos={c.tipicos}
            retroBien={`La frontera es ${num(meta[0].a === -Infinity ? meta[0].b : meta[0].a)}; tus huellas lo muestran.`}
            onIntento={() => {}} onFallo={() => { setLimpio(false); onFallo?.({ item: c.id }); }}
            onResuelta={({ ok: bien, respuesta }) => ronda.anotar(c.id, bien && limpio, respuesta)} />
        </>
      )}
      {ronda.resuelto && <RetroOF estado="bien">{c.voltea ? "Coeficiente negativo: al subir x, el lado baja. Por eso se voltea." : "Se despeja como una ecuación; la respuesta es un tramo."}</RetroOF>}
      <BotonSeguir ronda={{ ...ronda, seguir }} />
    </div>
  );
}
