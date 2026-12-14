/*
 * pc-po-h05 · EL CUADRADO DEL STAND (Gen) — P4 (y P5 como contraste). Medio.
 *
 * Ingenio: encuentra el error con el dibujo. El pasante calculó el piso de un
 * stand cuadrado de lado x + 3 y escribió x² + 9 (E-P4): en la tabla del
 * cuadrado solo puso sus dos pedazos (x² y 9). Los otros quedan como huecos
 * punteados; el analista los toca y aparecen: dos rectángulos 3x. Luego
 * escribe el área completa. c3 es (x − 4)² = x² − 16 (E-P5): con signos la
 * tabla no es área (lo dice) y el pasante además se equivocó en (−4)(−4).
 * Respaldo: predecir y revelar contra la intuición falsa (plan P4); la figura
 * del cuadrado da el porqué del 2ab (concreto → símbolo, Fyfe et al., 2014).
 */
import { useState } from "react";
import Formula from "../../../../src/mate/Formula.jsx";
import { CSS_OF, Conejo, Ilustrado, Portada, Progreso, Teo } from "./comun/oficina.jsx";
import { BotonSeguir, CSS_EA, PreguntaExpresion, useRonda } from "./comun/presupuesto.jsx";
import { CSS_EV, Semejantes, TablaProductos, mul, productos, texP, textoP } from "./comun/evento.jsx";

export const ITEMS = [
  { id: "c1", lado: [[1, 1], [3, 0]], pasante: "x^2+9", titulo: "El stand de la entrada",
    retro: "x² + 6x + 9: los dos rectángulos 3x son el 2ab.",
    tipicos: [{ resp: "x^2+9", retro: "Esa es la del pasante: faltan los dos rectángulos 3x." }, { resp: "x^2+3x+9", retro: "Son DOS rectángulos 3x: 3x + 3x = 6x." }] },
  { id: "c2", lado: [[1, 1], [5, 0]], pasante: "x^2+25", titulo: "El stand de comidas",
    retro: "x² + 10x + 25: 2 · x · 5 = 10x.",
    tipicos: [{ resp: "x^2+25", retro: "Faltan los dos rectángulos 5x." }, { resp: "x^2+5x+25", retro: "Son dos rectángulos 5x: 10x." }] },
  { id: "c3", lado: [[1, 1], [-4, 0]], pasante: "x^2-16", titulo: "El stand recortado",
    retro: "x² − 8x + 16: −4x dos veces y (−4)(−4) = +16.",
    tipicos: [{ resp: "x^2-16", retro: "Faltan −4x dos veces, y (−4)(−4) = +16." }, { resp: "x^2+16", retro: "Falta −8x: las casillas cruzadas son −4x y −4x." }, { resp: "x^2-8x-16", retro: "(−4)(−4) = +16: menos por menos da más." }, { resp: "x^2+8x+16", retro: "x · (−4) = −4x: el término del medio es −8x." }] },
  { id: "c4", lado: [[2, 1], [1, 0]], pasante: "4x^2+1", titulo: "El stand doble",
    retro: "4x² + 4x + 1: (2x)² = 4x² y 2 · 2x · 1 = 4x.",
    tipicos: [{ resp: "4x^2+1", retro: "Faltan los dos rectángulos 2x." }, { resp: "2x^2+4x+1", retro: "(2x)² = 2x · 2x = 4x²." }, { resp: "4x^2+2x+1", retro: "Son dos rectángulos 2x: 4x." }] },
];
const PASANTE = new Set(["0-0", "1-1"]);
const CSS = `
.h05-nota { display: flex; align-items: center; gap: 8px; padding: 8px 10px; border-radius: 12px; background: #fffbe9; color: #121418; box-shadow: 0 8px 18px rgba(0,0,0,.3); font-size: 17px; white-space: nowrap; }
.h05-nota .katex { color: #121418; }
.h05-nota { flex-direction: column; align-items: flex-start; gap: 0; }
.h05-linea { display: block; }
.h05-nota .cancel-pad { color: #c2410c; }
`;

export default function H05CuadradoStand({ pieza, terminar, onFallo }) {
  const [empezado, setEmpezado] = useState(false);
  const ronda = useRonda(ITEMS.length, terminar);
  const id = pieza?.id ?? "pc-po-h05-cuadrado-stand";
  const [vistas, setVistas] = useState(() => new Set(PASANTE));

  if (!empezado) {
    return (
      <Portada id={id} css={CSS_EA + CSS_EV + CSS} onEmpezar={() => setEmpezado(true)}
        escena={
          <div className="of-escena of-escena--piso" data-escena style={{ display: "flex", alignItems: "flex-end", justifyContent: "center", padding: "12px 6px 0", minHeight: 210 }}>
            <Teo tamano={140} animo="tranquila" style={{ flex: "none" }} />
            <Ilustrado id="plano-cuadriculado" alto={86} style={{ flex: "none", marginBottom: 22 }} />
            <Conejo tamano={130} style={{ flex: "none" }} />
          </div>
        }
        papel="analista de presupuestos de la oficina de cooperación"
        contexto="El pasante calculó el piso de un stand cuadrado de lado x + 3 y escribió x² + 9. Teo no está seguro."
        reto="Encuentra los pedazos que faltan y corrige el área." />
    );
  }

  const it = ITEMS[ronda.paso];
  const faltan = 4 - vistas.size;
  const pedida = textoP(mul(it.lado, it.lado));
  const lado = texP(it.lado);
  function tocar(i, j) { setVistas((v) => new Set(v).add(`${i}-${j}`)); }
  function seguir() { setVistas(new Set(PASANTE)); ronda.seguir(); }

  return (
    <div className="of" data-pieza={id}>
      <style>{CSS_OF}{CSS_EA}{CSS_EV}{CSS}</style>
      <Progreso total={ITEMS.length} resultados={ronda.resultados} />
      <div className="of-escena" data-escena style={{ display: "flex", alignItems: "flex-end", gap: 4, padding: "8px 10px 0" }}>
        <Conejo tamano={96} animo={faltan === 0 ? "triste" : "tranquila"} style={{ flex: "none" }} />
        <div style={{ paddingBottom: 12, minWidth: 0 }}>
          <p className="of-rotulo">{it.titulo}</p>
          <div className="h05-nota" style={{ marginTop: 4 }}>
            <span className="h05-linea"><Formula tex={`(${lado})^2`} /></span><span className="h05-linea"><Formula tex={`=${faltan === 0 ? `\\cancel{${it.pasante}}` : it.pasante}`} /></span>
          </div>
        </div>
      </div>
      <TablaProductos key={"t" + it.id} filas={it.lado} cols={it.lado} visibles={ronda.resuelto ? null : vistas} onTocar={tocar}
        etiqueta={`El cuadrado de lado ${textoP(it.lado)}: el pasante solo puso dos pedazos`} />
      {faltan > 0 ? (
        <>
          <h2 className="of-consigna">Toca los pedazos que el pasante no puso.</h2>
          <p className="of-caso">El pasante solo sumó las dos esquinas. Faltan {faltan}.</p>
        </>
      ) : (
        <>
          <Semejantes key={"s" + it.id} terminos={productos(it.lado, it.lado).flat()} />
          <h2 className="of-consigna">Escribe el área correcta, ya reducida.</h2>
          <PreguntaExpresion key={"q" + it.id} pedida={pedida} mostrar={pedida} tipicos={it.tipicos} retroBien={it.retro}
            teclas={["x", "²", "^", "+", "−", "⌫"]} etiqueta="Área correcta"
            onResuelta={({ ok, respuesta }) => ronda.anotar(it.id, ok, respuesta)} onFallo={() => onFallo?.({ item: it.id })} />
        </>
      )}
      <BotonSeguir ronda={{ ...ronda, seguir }} />
    </div>
  );
}
