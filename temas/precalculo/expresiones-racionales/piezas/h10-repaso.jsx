/*
 * pc-fr-h10 · REPASO DE LA CUMBRE (Gen) — práctica mezclada T1 (fracciones) + factorización + T5. Medio.
 *
 * Ingenio: el cierre de la cumbre. Seis cuentas sueltas del informe final,
 * cada una de un tipo distinto (fracción numérica, simplificar, sumar,
 * dividir, restar, fracción compleja), en orden aleatorio: lo difícil del
 * repaso mezclado es DECIDIR qué se hace, no hacerlo (estilo Saber Pro: una
 * situación corta con todos los datos y una sola pregunta). Todas se
 * responden en la misma fracción de dos pisos, para que la interfaz no
 * delate el tipo. Retro propia por error típico de cada idea.
 * Respaldo: práctica intercalada (Rohrer y Taylor, 2007); recuperación
 * espaciada (M3; la plataforma lo repite a los 2 y 7 días, se pide a Erwin).
 */
import { useState } from "react";
import Formula from "../../../../src/mate/Formula.jsx";
import { CSS_OF, Ilustrado, Portada, Progreso, Teo, barajar } from "./comun/oficina.jsx";
import { BotonSeguir, CSS_EA, useRonda } from "./comun/presupuesto.jsx";
import { CSS_RA, PreguntaFraccion } from "./comun/racional.jsx";

export const ITEMS = [
  { id: "r1", idea: "T1 fracciones", caso: "Teo pagó 5/6 del café de la cumbre y la oficina, 1/4.", pregunta: "¿Cuánto más pagó Teo que la oficina?",
    tex: "\\dfrac{5}{6}-\\dfrac{1}{4}", pedida: { num: "7", den: "12" }, bien: "7/12: común 12, y 10/12 − 3/12.",
    tipicos: [{ num: "4", den: "2", retro: "Abajo no se resta: el común de 6 y 4 es 12." }, { num: "2", den: "12", retro: "5/6 = 10/12 y 1/4 = 3/12: arriba también se amplifica." }] },
  { id: "r2", idea: "R2 simplificar", caso: "Teo resume el costo por mesa con esta fracción.", pregunta: "Escríbela simplificada.",
    tex: "\\dfrac{x^2-5x+6}{x-3}", pedida: { num: "x-2", den: "1" }, bien: "x − 2: x² − 5x + 6 = (x − 2)(x − 3).",
    tipicos: [{ num: "x+2", den: "1", retro: "Los dos números son −2 y −3: queda x − 2." }] },
  { id: "r3", idea: "R7 sumar", caso: "Dos impresoras sacan el informe: una tarda x horas; la otra, x + 1.", pregunta: "¿Cuánto avanzan juntas en una hora?",
    tex: "\\dfrac{1}{x}+\\dfrac{1}{x+1}", pedida: { num: "2x+1", den: "x(x+1)" }, bien: "(2x + 1)/(x(x + 1)): arriba (x + 1) + x.",
    tipicos: [{ num: "2", den: "2x+1", retro: "Abajo no se suma: el común es x(x + 1)." }] },
  { id: "r4", idea: "R4 dividir", caso: "Teo divide el presupuesto de refrigerios entre el de almuerzos.", pregunta: "Escribe el cociente simplificado.",
    tex: "\\dfrac{x^2-1}{x}\\div\\dfrac{x+1}{x^2}", pedida: { num: "x(x-1)", den: "1" }, bien: "x(x − 1): se multiplica por x²/(x + 1).",
    tipicos: [{ num: "1", den: "x(x-1)", retro: "Invertiste la primera: se invierte solo la que divide." }] },
  { id: "r5", idea: "R5 restar", caso: "Del presupuesto de salas se resta lo ya pagado; los dos sobre x − 2.", pregunta: "Escribe lo que falta, simplificado.",
    tex: "\\dfrac{3x+1}{x-2}-\\dfrac{x+5}{x-2}", pedida: { num: "2", den: "1" }, bien: "2: arriba 3x + 1 − x − 5 = 2(x − 2).",
    tipicos: [{ num: "2x+6", den: "x-2", retro: "El +5 también cambia: −(x + 5) = −x − 5." }] },
  { id: "r6", idea: "R9 fracción compleja", caso: "Una cuenta del informe quedó con una fracción dentro de otra.", pregunta: "Escríbela como una sola fracción simplificada.",
    tex: "\\dfrac{1-\\dfrac{1}{x}}{x-1}", pedida: { num: "1", den: "x" }, bien: "1/x: arriba (x − 1)/x, y (x − 1) se cancela.",
    tipicos: [{ num: "1", den: "x-1", retro: "Arriba es (x − 1)/x: la x queda abajo." }] },
];

const CSS = `
.h10-caso { display: grid; gap: 8px; padding: 12px; border-radius: 14px; background: #F6F1E7; color: #121418; box-shadow: 0 10px 24px rgba(0,0,0,.35); }
.h10-caso .katex { color: #121418; }
.h10-caso p { margin: 0; font-size: 16px; line-height: 1.4; }
.h10-tex { text-align: center; font-size: 22px; overflow-x: auto; padding: 4px 0; }
`;

export default function H10Repaso({ pieza, terminar, onFallo }) {
  const [empezado, setEmpezado] = useState(false);
  const [orden] = useState(() => barajar(ITEMS));
  const ronda = useRonda(orden.length, terminar);
  const id = pieza?.id ?? "pc-fr-h10-repaso";

  if (!empezado) {
    return (
      <Portada id={id} css={CSS_EA + CSS_RA + CSS} onEmpezar={() => setEmpezado(true)}
        escena={
          <div className="of-escena of-escena--piso" data-escena style={{ display: "flex", alignItems: "flex-end", justifyContent: "center", padding: "12px 6px 0", minHeight: 210 }}>
            <Ilustrado id="pendon" alto={150} style={{ flex: "none", marginBottom: 18 }} />
            <Teo tamano={165} animo="feliz" style={{ flex: "none", margin: "0 -4px" }} />
            <Ilustrado id="carpeta-argollas" alto={80} style={{ flex: "none", marginBottom: 22 }} />
          </div>
        }
        papel="analista de presupuestos de la cumbre"
        contexto="Cierra la cumbre. Teo arma el informe final con seis cuentas sueltas, cada una de un tipo distinto. Mira bien qué te piden antes de operar."
        reto="Resuelve cada cuenta del informe final." />
    );
  }

  const it = orden[ronda.paso];
  return (
    <div className="of" data-pieza={id}>
      <style>{CSS_OF}{CSS_EA}{CSS_RA}{CSS}</style>
      <Progreso total={orden.length} resultados={ronda.resultados} />
      <div className="of-escena" data-escena style={{ display: "flex", alignItems: "flex-end", gap: 6, padding: "8px 10px 0" }}>
        <Teo tamano={100} animo={ronda.resuelto ? "feliz" : "tranquila"} style={{ flex: "none" }} />
        <div style={{ paddingBottom: 12, minWidth: 0 }}>
          <p className="of-rotulo">Informe final · cuenta {ronda.paso + 1} de {orden.length}</p>
        </div>
      </div>
      <div className="h10-caso of-cae" key={it.id} data-escena>
        <p>{it.caso}</p>
        <div className="h10-tex"><Formula tex={it.tex} /></div>
      </div>
      {!ronda.resuelto && <h2 className="of-consigna">{it.pregunta}</h2>}
      <PreguntaFraccion key={"q" + it.id} pedida={it.pedida} tipicos={it.tipicos} retroBien={it.bien} etiqueta="Tu respuesta"
        nota="Si abajo no queda nada, deja el denominador vacío."
        onResuelta={({ ok, respuesta }) => ronda.anotar(it.id, ok, respuesta)} onFallo={() => onFallo?.({ item: it.id })} />
      <BotonSeguir ronda={ronda} />
    </div>
  );
}
