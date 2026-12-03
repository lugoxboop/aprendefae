import { BookOpen, Briefcase, Target } from "lucide-react";
import { casoDe } from "../../entreno/banco-salas.js";

/*
 * ═══════════════════════════════════════════════════════════════════════════
 * UNA PREGUNTA DE SALA, COMO EN LA ACTIVIDAD (pedido de Mateo, 2-dic-2026).
 *
 *   [Tema: …]  [Actividad: …]          ← de qué te preguntan
 *   ┌ El caso ───────────────────────┐
 *   │ Tu papel: …                    │  ← quién eres
 *   │ Contexto de la actividad…      │  ← la situación
 *   └────────────────────────────────┘
 *   La pregunta (la consigna)
 *   ┌ la tarjeta que se decide ──────┐
 *
 * `compacta` (en los resultados): solo la pregunta y la tarjeta; el caso ya
 * se leyó.
 * ═══════════════════════════════════════════════════════════════════════════
 */
export default function CasoPregunta({ pregunta, compacta = false }) {
  if (!pregunta) return null;
  const { parrafos, papel } = casoDe(pregunta);
  const hayCaso = !compacta && (parrafos.length > 0 || papel);
  return (
    <div className="sal-caso" data-sal-caso>
      {!compacta && (pregunta.subtema || pregunta.rotulo) && (
        <div className="sal-caso-chips">
          {pregunta.subtema && <span className="sal-chip sal-chip--tema" data-sal-tema-pregunta><Target size={13} aria-hidden="true" /> <span><b>Tema:</b> {pregunta.subtema}</span></span>}
          {pregunta.rotulo && <span className="sal-chip"><BookOpen size={13} aria-hidden="true" /> <span>{pregunta.rotulo}</span></span>}
        </div>
      )}
      {hayCaso && (
        <section className="sal-caso-escena" aria-label="El caso">
          <span className="sal-caso-sello" aria-hidden="true"><Briefcase size={16} /></span>
          <div style={{ minWidth: 0 }}>
            <p className="sal-caso-titulo">El caso</p>
            {papel && <p className="sal-caso-papel"><b>Tu papel:</b> {papel}</p>}
            {parrafos.map((p, k) => <p key={k} className="sal-caso-texto">{p}</p>)}
          </div>
        </section>
      )}
      {pregunta.pregunta && <p className="sal-caso-pregunta" data-sal-consigna>{pregunta.pregunta}</p>}
      <div className="sal-caso-ficha">
        <h2 data-vivo-enunciado>{pregunta.enunciado}</h2>
      </div>
    </div>
  );
}
