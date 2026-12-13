/*
 * pro-ea-h02 · ¿PROYECTIVO O PROSPECTIVO? (Gen) — EA3, con E-EA3. Medio, 25 FP.
 *
 * Ingenio: llegaron a Altomira seis frases de informes sobre el café de 2035. Bitar (2014) avisa que
 * los estudios de la región son «más proyectivo[s] que prospectivo[s]». El analista revisa cada frase
 * y la pone en uno de dos cajones: la REGLA (proyectivo: prolonga en línea recta la línea del pasado)
 * o el TELESCOPIO (prospectivo: explora varios futuros, con rupturas). Cada cajón lleva su gráfica:
 * la línea que sigue recta o el abanico de futuros que se abre.
 * Gancho visual: las dos gráficas que se dibujan dentro de los cajones (recta vs abanico) y la
 * frase que cae en la que le toca.
 * Progresión: lo obvio (doble en línea recta; tres futuros) → frases de Bitar (conectividad «lineal»,
 * China como ola) → lo sutil (seguir como los últimos dos años; rupturas que hoy no se ven).
 * Respaldo: categorías por contraste (Schwartz y Bransford, 1998); práctica de recuperación.
 * Fidelidad: plan T4, EA3 y §9 (Bitar: Corea vs «otros […] pensaron que las cosas ocurrirían
 * linealmente»; «se adapta[n] a tendencias cortas»). Las cifras de Altomira son de juguete.
 * Palabras: contexto 26, reto 9; retros ≤ 15.
 */
import { useState } from "react";
import { BotonSeguir, CSS_PF, CSS_PH, Clasificador, Escena, Gerente, Img, PAPEL_PF, Portada, Progreso, TONO, useRonda } from "../../comun/hacer.jsx";

/* Gráficas exactas (paso 6), dentro del cajón ilustrado: pasado en tinta, futuro en cian. */
function Recta() {
  return (
    <svg viewBox="0 0 120 54" width="100%" style={{ maxWidth: 130, display: "block" }} aria-hidden="true">
      <line x1="4" y1="50" x2="116" y2="50" stroke="#8E94A0" /><line x1="60" y1="4" x2="60" y2="50" stroke="#8E94A0" strokeDasharray="2 3" />
      <path d="M6 44 L22 40 L38 35 L58 30" stroke="#F4F5F7" strokeWidth="3" fill="none" strokeLinecap="round" />
      <path d="M58 30 L114 14" stroke={TONO.ant} strokeWidth="3" fill="none" strokeDasharray="6 4" strokeLinecap="round" />
    </svg>
  );
}
function Abanico() {
  return (
    <svg viewBox="0 0 120 54" width="100%" style={{ maxWidth: 130, display: "block" }} aria-hidden="true">
      <line x1="4" y1="50" x2="116" y2="50" stroke="#8E94A0" /><line x1="60" y1="4" x2="60" y2="50" stroke="#8E94A0" strokeDasharray="2 3" />
      <path d="M6 44 L22 40 L38 35 L58 30" stroke="#F4F5F7" strokeWidth="3" fill="none" strokeLinecap="round" />
      <path d="M58 30 Q86 26 114 6" stroke={TONO.ant} strokeWidth="3" fill="none" strokeLinecap="round" />
      <path d="M58 30 Q86 32 114 28" stroke={TONO.acc} strokeWidth="3" fill="none" strokeDasharray="6 4" strokeLinecap="round" />
      <path d="M58 30 Q80 36 114 46" stroke={TONO.neg} strokeWidth="3" fill="none" strokeDasharray="2 4" strokeLinecap="round" />
    </svg>
  );
}

const CAJONES = [
  { id: "proyectivo", nombre: "Proyectivo", sub: "prolonga la línea del pasado", img: "regla-madera", alto: 26, extra: <Recta /> },
  { id: "prospectivo", nombre: "Prospectivo", sub: "explora futuros con rupturas", img: "telescopio", alto: 44, extra: <Abanico /> },
];

export const ITEMS = [
  { id: "p1", va: "proyectivo", corto: "el doble",
    texto: "«Si vendimos 10 % más cada año, en 2035 venderemos el doble» (cifra de juguete).",
    bien: "Proyectivo: alarga la línea del pasado, sin rupturas.",
    retro: { prospectivo: "No explora otros futuros: solo alarga el crecimiento de antes." } },
  { id: "p2", va: "prospectivo", corto: "tres futuros",
    texto: "«Exploremos tres futuros: con roya, con marca propia y con sequía».",
    bien: "Prospectivo: abre varios futuros posibles, no una sola línea.",
    retro: { proyectivo: "No prolonga nada: compara tres futuros distintos." } },
  { id: "p3", va: "proyectivo", corto: "conectividad",
    texto: "«Internet crecerá como en los noventa: poco a poco, igual que siempre».",
    bien: "Proyectivo: así pensaron quienes no vieron venir Internet (Bitar).",
    retro: { prospectivo: "Supone que todo sigue igual: eso es prolongar, no explorar." } },
  { id: "p4", va: "prospectivo", corto: "comprador Asia",
    texto: "«¿Y si un gran comprador de Asia cambia todo el mercado del café?».",
    bien: "Prospectivo: explora una ruptura, como la ola de China.",
    retro: { proyectivo: "No alarga la línea: imagina un cambio que la rompe." } },
  { id: "p5", va: "proyectivo", corto: "precio igual",
    texto: "«El precio seguirá como en los últimos dos años».",
    bien: "Proyectivo: se adapta a una tendencia corta y la alarga.",
    retro: { prospectivo: "Solo copia lo de dos años: ningún futuro distinto." } },
  { id: "p6", va: "prospectivo", corto: "rupturas",
    texto: "«Pensemos qué rupturas podrían cambiar el café, aunque hoy no se vean».",
    bien: "Prospectivo: busca lo que rompería la línea del pasado.",
    retro: { proyectivo: "Busca rupturas: es lo contrario de prolongar." } },
];

export default function H02ProyectivoProspectivo({ pieza, terminar, onFallo }) {
  const id = pieza?.id ?? "pro-ea-h02-proyectivo-prospectivo";
  const [empezado, setEmpezado] = useState(false);
  const ronda = useRonda(ITEMS.length, terminar);
  if (!empezado) {
    return (
      <Portada id={id} css={CSS_PH} onEmpezar={() => setEmpezado(true)}
        escena={<Escena izq={{ id: "regla-madera", alto: 34, abajo: 40 }} mascota={<Gerente tamano={165} style={{ flex: "none", margin: "0 -4px" }} />} der={{ id: "telescopio", alto: 92 }} alto={214} />}
        papel={PAPEL_PF}
        contexto="A Altomira llegaron seis frases de informes sobre el café de 2035. Unas solo alargan el pasado; otras exploran futuros distintos."
        reto="¿Cada frase es proyectiva o prospectiva?" />
    );
  }
  return (
    <div className="of" data-pieza={id}>
      <style>{CSS_PF + CSS_H02}</style>
      <Progreso total={ITEMS.length} resultados={ronda.resultados} />
      <div className="ph-escena h02-escena">
        <Img id="memorando-clip" alto={60} style={{ marginBottom: 12 }} />
        <Gerente tamano={110} animo={ronda.resuelto ? "feliz" : "tranquila"} />
        <Img id="telescopio" alto={74} style={{ marginBottom: 8 }} />
      </div>
      <Clasificador items={ITEMS} cajones={CAJONES} ronda={ronda} rotulo="Frase" columnas={2}
        pregunta="¿Esta frase proyecta o hace prospectiva?"
        onFallo={(x) => onFallo?.(x)} />
      <BotonSeguir ronda={ronda} />
    </div>
  );
}

const CSS_H02 = `
.h02-escena { display: flex; align-items: flex-end; justify-content: center; gap: 10px; padding: 14px 8px 0; min-height: 124px; }
.of[data-pieza^="pro-ea-h02"] .ph-cajon { grid-template-rows: auto auto auto 1fr; gap: 4px; min-height: 176px; }
.of[data-pieza^="pro-ea-h02"] .ph-cajon img { align-self: end; }
`;
