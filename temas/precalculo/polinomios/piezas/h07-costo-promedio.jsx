/*
 * pc-po-h07 · COSTO PROMEDIO (Gen) — P8 (polinomio entre monomio). Fácil.
 *
 * Ingenio: costo promedio = costo total ÷ asistentes (plan §1). La fracción
 * del costo SE PARTE: cada término del dividendo baja con su propia copia del
 * divisor (rosa) y se resuelve solo; el que no se parte es el error E-P7
 * (dividir solo el primero). q1 guiado: el analista toca «Partir la fracción»
 * y lo ve; q2–q4 escribe primero y la fracción se parte para confirmar (M4).
 * Al acertar, el gato multiplica de vuelta: divisor · cociente = dividendo.
 * Respaldo: ejemplo que se retira (Renkl y Atkinson, 2003); comprobar
 * multiplicando de vuelta (plan P8).
 */
import { useState } from "react";
import Formula from "../../../../src/mate/Formula.jsx";
import { CSS_OF, Gato, Ilustrado, Portada, Progreso, Teo } from "./comun/oficina.jsx";
import { BotonSeguir, CSS_EA, PreguntaExpresion, useRonda } from "./comun/presupuesto.jsx";
import { texP, texT, textoP } from "./comun/evento.jsx";

export const ITEMS = [
  { id: "q1", titulo: "Las delegaciones de la mañana", num: [[6, 3], [3, 1]], den: [3, 1], guia: true,
    retro: "2x² + 1: 6x³ ÷ 3x = 2x² y 3x ÷ 3x = 1.",
    tipicos: [{ resp: "2x^2+3x", retro: "Solo dividiste el primero: 3x también va entre 3x." }, { resp: "2x^3+1", retro: "x³ ÷ x = x²: los exponentes se restan." }, { resp: "2x^2", retro: "3x ÷ 3x = 1, no 0: no desaparece." }] },
  { id: "q2", titulo: "Las delegaciones de la tarde", num: [[10, 2], [5, 1]], den: [5, 1], guia: false,
    retro: "2x + 1: 10x² ÷ 5x = 2x y 5x ÷ 5x = 1.",
    tipicos: [{ resp: "2x+5x", retro: "Solo dividiste el primero: 5x ÷ 5x = 1." }, { resp: "2x", retro: "5x ÷ 5x = 1: el 1 se queda." }, { resp: "2x^2+1", retro: "x² ÷ x = x: 2 − 1 = 1." }] },
  { id: "q3", titulo: "El taller de tres días", num: [[8, 4], [-4, 3], [12, 2]], den: [4, 2], guia: false,
    retro: "2x² − x + 3: los tres términos entre 4x².",
    tipicos: [{ resp: "2x^2-4x^3+12x^2", retro: "Solo dividiste el primero: los tres van entre 4x²." }, { resp: "2x^2+x+3", retro: "−4x³ ÷ 4x² = −x: el signo se queda." }, { resp: "2x^2-x+12", retro: "12x² ÷ 4x² = 3." }] },
  { id: "q4", titulo: "La hoja de cálculo de Teo", nota: "Teo prueba la regla con un divisor negativo.", num: [[9, 3], [-6, 1]], den: [-3, 1], guia: false,
    retro: "−3x² + 2: entre −3x, cada signo cambia.",
    tipicos: [{ resp: "-3x^2-2", retro: "−6x ÷ (−3x) = +2: menos entre menos da más." }, { resp: "3x^2-2", retro: "9x³ ÷ (−3x) = −3x²: más entre menos da menos." }, { resp: "-3x^2-6x", retro: "Solo dividiste el primero: −6x también va entre −3x." }] },
];
const ROSA = "#b3277f", CIAN = "#0b7d93";
const colorT = (t, c, primero) => `\\color{${c}}{${texT(t, primero)}}`;
const cocTerm = ([c, e], [dc, de]) => [c / dc, e - de];

const CSS = `
.h07-hoja { display: grid; gap: 6px; padding: 14px 8px; border-radius: 14px; background: #F6F1E7; color: #121418; font-size: 21px; text-align: center; box-shadow: 0 10px 24px rgba(0,0,0,.35); overflow-x: auto; }
.h07-hoja .katex { color: #121418; }
.h07-ley { display: flex; gap: 12px; justify-content: center; font: 600 12px/1.2 Geist, Inter, sans-serif; color: #565C66; }
.h07-ley i { font-style: normal; font-weight: 800; }
.h07-linea { display: block; }
.h07-linea .katex-html { white-space: nowrap; }
.h07-vuelta { display: grid; grid-template-columns: auto 1fr; gap: 8px; align-items: center; padding: 8px 10px; border-radius: 12px; background: #1B1E24; border: 1px solid #3A3F49; font-size: 16px; }
`;

export default function H07CostoPromedio({ pieza, terminar, onFallo }) {
  const [empezado, setEmpezado] = useState(false);
  const ronda = useRonda(ITEMS.length, terminar);
  const id = pieza?.id ?? "pc-po-h07-costo-promedio";
  const [partida, setPartida] = useState(false);

  if (!empezado) {
    return (
      <Portada id={id} css={CSS_EA + CSS} onEmpezar={() => setEmpezado(true)}
        escena={
          <div className="of-escena of-escena--piso" data-escena style={{ display: "flex", alignItems: "flex-end", justifyContent: "center", padding: "12px 6px 0", minHeight: 210 }}>
            <Ilustrado id="estiba-sillas" alto={90} style={{ flex: "none", marginBottom: 22 }} />
            <Teo tamano={165} style={{ flex: "none", margin: "0 -6px" }} />
            <Ilustrado id="bolsa-dinero" alto={78} style={{ flex: "none", marginBottom: 22 }} />
          </div>
        }
        papel="analista de presupuestos de la oficina de cooperación"
        contexto="La oficina cobra el evento a las delegaciones. Costo promedio = costo total ÷ número de asistentes (miles de pesos, cifras inventadas)."
        reto="Divide cada término del costo entre el divisor." />
    );
  }

  const it = ITEMS[ronda.paso];
  const coc = it.num.map((t) => cocTerm(t, it.den));
  const pedida = textoP(coc);
  const abierta = partida || ronda.resuelto;
  const denTex = `\\color{${ROSA}}{${texT(it.den, true)}}`;
  const entera = `\\dfrac{${texP(it.num)}}{${denTex}}`;
  const partes = it.num.map((t, k) => `${k > 0 ? (t[0] < 0 ? "-" : "+") : t[0] < 0 ? "-" : ""}\\dfrac{${texT([Math.abs(t[0]), t[1]], true)}}{${denTex}}`).join("");
  function seguir() { setPartida(false); ronda.seguir(); }

  return (
    <div className="of" data-pieza={id}>
      <style>{CSS_OF}{CSS_EA}{CSS}</style>
      <Progreso total={ITEMS.length} resultados={ronda.resultados} />
      <div className="of-escena" data-escena style={{ display: "flex", alignItems: "flex-end", gap: 4, padding: "8px 10px 0" }}>
        <Teo tamano={100} animo={ronda.resuelto ? "feliz" : "tranquila"} style={{ flex: "none" }} />
        <div style={{ paddingBottom: 12 }}>
          <p className="of-rotulo">{it.titulo}</p>
          <p className="of-texto" style={{ fontSize: 15, marginTop: 4 }}>{it.nota ?? "Costo total arriba; asistentes abajo."}</p>
        </div>
      </div>
      <div className="h07-hoja" key={it.id} data-escena aria-label={`Costo promedio: (${textoP(it.num)}) entre ${textoP([it.den])}`}>
        <p className="h07-ley"><span><i style={{ color: ROSA }}>■</i> divisor</span><span><i style={{ color: CIAN }}>■</i> cociente</span></p>
        <Formula tex={entera} />
        {abierta && (
          <div className="of-cae" key={"p" + it.id}>
            <Formula tex={`=${partes}`} />
            {ronda.resuelto && <div className="of-cae"><Formula tex={`=${coc.map((t, k) => colorT(t, CIAN, k === 0)).join("")}`} /></div>}
          </div>
        )}
      </div>
      {it.guia && !partida && !ronda.resuelto ? (
        <>
          <h2 className="of-consigna">Primero, parte la fracción: un término por pedazo.</h2>
          <button type="button" className="of-boton of-boton--primario" data-partir onClick={() => setPartida(true)}>Partir la fracción</button>
        </>
      ) : (
        <>
          {it.guia && <p className="of-caso">Cada término tiene su propio {textoP([it.den])} abajo. Resuelve cada pedazo.</p>}
          <h2 className="of-consigna">¿Cuál es el costo promedio por asistente?</h2>
          <PreguntaExpresion key={"q" + it.id} pedida={pedida} mostrar={pedida} tipicos={it.tipicos} retroBien={it.retro}
            teclas={["x", "²", "^", "+", "−", "⌫"]} etiqueta="Costo promedio"
            onResuelta={({ ok, respuesta }) => ronda.anotar(it.id, ok, respuesta)} onFallo={() => onFallo?.({ item: it.id })} />
        </>
      )}
      {ronda.resuelto && (
        <div className="h07-vuelta of-cae" data-comprueba>
          <Gato tamano={70} animo="feliz" />
          <div>
            <p className="of-rotulo">El gato multiplica de vuelta</p>
            <span className="h07-linea"><Formula tex={`${texT(it.den, true)}\\,(${texP(coc)})`} /></span>
            <span className="h07-linea"><Formula tex={`=${texP(it.num)}\\ \\checkmark`} /></span>
          </div>
        </div>
      )}
      <BotonSeguir ronda={{ ...ronda, seguir }} />
    </div>
  );
}
