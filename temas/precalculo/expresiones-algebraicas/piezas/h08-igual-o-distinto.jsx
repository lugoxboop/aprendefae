/*
 * pc-ea-h08 · ¿IGUAL O DISTINTO? (Gen) — A9, la potencia no reparte sobre una suma.
 * Medio. La ÚNICA pieza A-B-C-D del tema (1 de 10), con componente animado.
 *
 * Ingenio: la oficina amplía su salón cuadrado: el lado pasa de x a x + y. El
 * pasante cree que el piso nuevo mide x² + y². El cuadrado de lado x + y se
 * dibuja a escala (área fiel, todo positivo, plan §1): al responder, se
 * pintan x², y² y las DOS franjas xy que el pasante olvidó. Primero con
 * números (3 + 2 = 5 m, baldosas de 1 m²), luego en general, y al final el
 * mismo error con raíz (√(x² + 9) ≠ x + 3), refutado por el gato con x = 4.
 * Respaldo: refutación con un contraejemplo y modelo de área (doble
 * codificación, Mayer).
 */
import { useMemo, useState } from "react";
import Formula from "../../../../src/mate/Formula.jsx";
import { COLOR, CSS_OF, Conejo, Ilustrado, Portada, Progreso, RetroOF, Teo, barajar } from "./comun/oficina.jsx";
import { BotonSeguir, CSS_EA, Comprueba, useRonda } from "./comun/presupuesto.jsx";

export const PREGUNTAS = [
  { id: "i1", contexto: "El salón medía 3 m de lado. Tras ampliarlo, el lado mide 3 + 2 metros.", pregunta: "¿Cuántas baldosas de 1 m² cubren el piso nuevo?",
    opciones: [{ t: "25", ok: true, r: "5 × 5 = 25: el lado nuevo es 3 + 2 = 5." }, { t: "13", r: "3² + 2² = 13 deja dos franjas sin baldosa." },
      { t: "20", r: "El piso es 5 por 5, no 5 por 4." }, { t: "10", r: "10 es lo que mide el borde de dos lados, no el piso." }], fig: "num", pintar: true },
  { id: "i2", contexto: "El pasante pidió 3² + 2² = 13 baldosas para el salón de 5 × 5.", pregunta: "¿Cuántas baldosas le faltan?",
    opciones: [{ t: "12", ok: true, r: "Faltan las dos franjas de 3 × 2: 6 + 6 = 12." }, { t: "6", r: "Son dos franjas de 3 × 2, no una." },
      { t: "0", r: "13 no cubre 25: quedan dos franjas vacías." }, { t: "5", r: "Cuenta las baldosas de las dos franjas: 3 × 2 cada una." }], fig: "num", pintar: true },
  { id: "i3", contexto: "Ahora en general: el lado pasa de x a x + y.", pregunta: "¿Cuánto mide el piso nuevo?",
    opciones: [{ t: "x^2+2xy+y^2", ok: true, r: "x², y² y las dos franjas xy: (x + y)² = x² + 2xy + y²." }, { t: "x^2+y^2", r: "Ese es el error del pasante: faltan las dos franjas xy." },
      { t: "x^2+xy+y^2", r: "Hay dos franjas xy, una a cada lado del cuadrado x²." }, { t: "2x+2y", r: "Eso mide el borde de dos lados, no el área." }], fig: "letras", pintar: true, tex: true },
  { id: "i4", contexto: "Misma falla con una raíz. Prueba poniendo x = 4 en los dos lados.", pregunta: "¿Vale lo que escribió el pasante?",
    opciones: [{ t: "No: da 5 a un lado y 7 al otro", ok: true, r: "√(16 + 9) = √25 = 5, pero 4 + 3 = 7. La raíz no reparte." },
      { t: "Sí: los dos lados dan 7", r: "√(16 + 9) es √25 = 5, no 7." }, { t: "Sí: los dos lados dan 5", r: "4 + 3 es 7: el lado derecho no da 5." },
      { t: "No se puede probar con números", r: "Un solo número que falle basta para refutar." }], fig: "gato" },
];

const CSS = `
.h08-piso { display: grid; justify-items: center; gap: 6px; padding: 10px; border-radius: 14px; background: radial-gradient(120% 90% at 50% 0%, #26304a 0%, #151a26 72%); border: 1px solid #3A3F49; }
.h08-piso svg { width: min(100%, 230px); height: auto; display: block; }
.h08-leyenda { display: flex; flex-wrap: wrap; gap: 6px 10px; justify-content: center; font: 600 12.5px/1.2 Geist, Inter, sans-serif; color: #D7DAE0; }
.h08-leyenda span { display: inline-flex; align-items: center; gap: 4px; }
.h08-leyenda i { width: 14px; height: 14px; border-radius: 3px; border: 1.5px solid rgba(13,18,32,.6); }
.h08-op { min-height: 52px; text-align: left; display: flex; align-items: center; gap: 10px; }
.h08-op b { flex: none; width: 26px; height: 26px; border-radius: 50%; display: grid; place-items: center; background: #1B1E24; font-size: 13px; }
.h08-op[data-estado="bien"] { border-color: ${COLOR.bien}; } .h08-op[data-estado="mal"] { border-color: ${COLOR.mal}; }
`;

/* Cuadrado de lado a + b (a = 3, b = 2 en números; a = 3, b = 2 a escala también para letras). */
function Piso({ letras, pintado }) {
  const a = 3, b = 2, u = 40, L = (a + b) * u, pad = 22;
  const zonas = [
    { x: 0, y: 0, w: a, h: a, c: COLOR.neg, t: letras ? "x²" : "3²", p: "patron-a" },
    { x: a, y: 0, w: b, h: a, c: COLOR.pos, t: letras ? "xy" : "3·2", falta: true },
    { x: 0, y: a, w: a, h: b, c: COLOR.pos, t: letras ? "xy" : "3·2", falta: true },
    { x: a, y: a, w: b, h: b, c: COLOR.fac, t: letras ? "y²" : "2²" },
  ];
  return (
    <svg viewBox={`${-pad} ${-pad} ${L + pad * 2} ${L + pad * 2}`} role="img" aria-label={`Piso cuadrado de lado ${letras ? "x + y" : "3 + 2"}${pintado ? ": x², y² y dos franjas xy" : ""}`}>
      <rect x="0" y="0" width={L} height={L} fill="#F6F1E7" stroke="#D7DAE0" strokeWidth="2" />
      {!letras && Array.from({ length: (a + b) ** 2 }, (_, k) => <rect key={k} x={(k % 5) * u} y={Math.floor(k / 5) * u} width={u} height={u} fill="none" stroke="#c9bfae" strokeWidth="1" />)}
      {pintado && zonas.map((z, k) => (
        <g key={k} className="of-cae" style={{ animationDelay: `${k * 220}ms` }}>
          <rect x={z.x * u + 2} y={z.y * u + 2} width={z.w * u - 4} height={z.h * u - 4} rx="4" fill={z.c} opacity=".85" stroke="#0d1220" strokeWidth="1.5"
            strokeDasharray={z.falta ? "6 4" : undefined} />
          <text x={(z.x + z.w / 2) * u} y={(z.y + z.h / 2) * u + 6} textAnchor="middle" fill="#0d1220" style={{ font: "800 17px Geist Mono, monospace" }}>{z.t}</text>
        </g>
      ))}
      <g fill="#F4F5F7" style={{ font: "700 14px Geist Mono, monospace" }} textAnchor="middle">
        <text x={(a * u) / 2} y={-7}>{letras ? "x" : "3"}</text><text x={a * u + (b * u) / 2} y={-7}>{letras ? "y" : "2"}</text>
        <text x={-11} y={(a * u) / 2 + 5}>{letras ? "x" : "3"}</text><text x={-11} y={a * u + (b * u) / 2 + 5}>{letras ? "y" : "2"}</text>
      </g>
      <line x1={a * u} y1={-16} x2={a * u} y2={-2} stroke="#F4F5F7" /><line x1={-18} y1={a * u} x2={-4} y2={a * u} stroke="#F4F5F7" />
    </svg>
  );
}

export default function H08IgualODistinto({ pieza, terminar, onFallo }) {
  const [empezado, setEmpezado] = useState(false);
  const ronda = useRonda(PREGUNTAS.length, terminar);
  const id = pieza?.id ?? "pc-ea-h08-igual-o-distinto";
  const [elegida, setElegida] = useState(null);
  const q = PREGUNTAS[ronda.paso];
  const opciones = useMemo(() => barajar(q.opciones), [q]);

  if (!empezado) {
    return (
      <Portada id={id} css={CSS_EA + CSS} onEmpezar={() => setEmpezado(true)}
        escena={
          <div className="of-escena of-escena--piso" data-escena style={{ display: "flex", alignItems: "flex-end", justifyContent: "center", padding: "12px 6px 0", minHeight: 210 }}>
            <Ilustrado id="plano-planta" alto={92} style={{ flex: "none", marginBottom: 24 }} />
            <Teo tamano={170} style={{ flex: "none", margin: "0 -6px" }} />
            <Ilustrado id="baldosa" alto={60} style={{ flex: "none", marginBottom: 24 }} />
          </div>
        }
        papel="analista de presupuestos de la oficina de cooperación"
        contexto="La oficina amplía su salón cuadrado y hay que comprar baldosas. El pasante hizo la cuenta del piso nuevo."
        reto="Revisa la cuenta del pasante antes de comprar." />
    );
  }

  function elegir(o) {
    if (elegida) return;
    setElegida(o);
    if (!o.ok) onFallo?.({ item: q.id });
    ronda.anotar(q.id, !!o.ok, o.t);
  }
  function seguir() { setElegida(null); ronda.seguir(); }

  return (
    <div className="of" data-pieza={id}>
      <style>{CSS_OF}{CSS_EA}{CSS}</style>
      <Progreso total={PREGUNTAS.length} resultados={ronda.resultados} />
      {q.fig === "gato" ? (
        <div className="of-escena" data-escena style={{ display: "flex", alignItems: "flex-end", gap: 6, padding: "8px 10px 0" }}>
          <Conejo tamano={110} animo={elegida ? "triste" : "tranquila"} style={{ flex: "none" }} />
          <div className="ea-hoja" style={{ flex: 1, marginBottom: 12, fontSize: 20, textAlign: "center" }}>
            <p className="of-rotulo">Nota del pasante</p><Formula tex="\sqrt{x^2+9}=x+3" />
          </div>
        </div>
      ) : (
        <div className="h08-piso" data-escena key={q.id}>
          <Piso letras={q.fig === "letras"} pintado={!!elegida} />
          {elegida && (
            <div className="h08-leyenda of-cae">
              <span><i style={{ background: COLOR.neg }} />{q.fig === "letras" ? "x²" : "3² = 9"}</span>
              <span><i style={{ background: COLOR.fac }} />{q.fig === "letras" ? "y²" : "2² = 4"}</span>
              <span><i style={{ background: COLOR.pos, outline: "1.5px dashed #F4F5F7" }} />{q.fig === "letras" ? "dos franjas xy (punteadas)" : "dos franjas 3·2 = 6 (punteadas)"}</span>
            </div>
          )}
        </div>
      )}
      <p className="of-caso">{q.contexto}</p>
      <h2 className="of-consigna">{q.pregunta}</h2>
      <div style={{ display: "grid", gap: 8 }} role="group" aria-label="Opciones">
        {opciones.map((o, k) => (
          <button key={o.t} type="button" className="of-boton h08-op" data-op={o.ok ? "ok" : "no"} disabled={!!elegida}
            data-estado={elegida ? (o.ok ? "bien" : o === elegida ? "mal" : undefined) : undefined} onClick={() => elegir(o)}>
            <b>{elegida && o.ok ? "✓" : elegida === o ? "✗" : "ABCD"[k]}</b>{q.tex ? <Formula tex={o.t} /> : o.t}
          </button>
        ))}
      </div>
      {elegida && q.fig === "gato" && <Comprueba con="x = 4" coinciden={false} filas={[{ tex: "\\sqrt{4^2+9}", valor: 5 }, { tex: "4+3", valor: 7 }]} />}
      <RetroOF estado={elegida ? (elegida.ok ? "bien" : "mal") : null}>{elegida && (elegida.ok ? elegida.r : `${elegida.r} ${q.opciones.find((o) => o.ok).r}`)}</RetroOF>
      <BotonSeguir ronda={{ ...ronda, seguir }} />
    </div>
  );
}
