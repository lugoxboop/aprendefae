/*
 * pro-pfu-h01 · ¿PROSPECTIVA O PRONÓSTICO? (Gen) — PF1 prospectiva ≠ predicción y PF2 el futuro se
 * construye. Fácil, 10 FP. Errores del plan: E-PF1 (una cifra para 2035) y E-PF2 (las tendencias
 * deciden).
 *
 * Ingenio: la asamblea de Altomira deja frases de los socios para el plan 2035. El analista las
 * separa antes de la reunión en dos cajones ilustrados: el MAPA con varios caminos (prospectiva:
 * varios futuros, para decidir) y la CALCULADORA (pronóstico: un solo futuro, una cifra). Cada
 * frase cae como tarjeta en su cajón y queda a la vista, así al final se ven los dos montones
 * (gancho visual: el mapa de caminos contra la calculadora de un número).
 * Progresión: cifra exacta (obvia) → explorar tres futuros → proyección de tendencia (parece
 * técnica) → fatalismo de las tendencias (E-PF2, la más difícil) → futuro deseable → plan por
 * futuro.
 * Respaldo: práctica de recuperación con clasificación de ejemplos y contraejemplos (Tennyson y
 * Cocchiarella, 1986); retroalimentación inmediata y específica (Shute, 2008).
 * Fidelidad: Godet (2000): «toda forma de predicción es una impostura»; el futuro es múltiple y
 * depende más de las decisiones de los actores que de las tendencias (plan §1, PF1–PF2).
 * Palabras: contexto 26, reto 7; retros ≤ 15.
 */
import { useState } from "react";
import { BotonSeguir, CSS_PF, CSS_PH, Clasificador, Escena, Gerente, Img, PAPEL_PF, Portada, Progreso, useRonda } from "../../comun/hacer.jsx";

export const CAJONES = [
  { id: "prospectiva", nombre: "Prospectiva", sub: "varios futuros, para decidir", img: "mapa-plegable", alto: 56 },
  { id: "pronostico", nombre: "Pronóstico", sub: "un solo futuro, ya escrito", img: "calculadora", alto: 50 },
];

export const ITEMS = [
  { id: "f1", va: "pronostico", corto: "precio exacto", texto: "«En 2035 la libra costará exactamente lo de hoy más la inflación».",
    retro: { prospectiva: "Da una sola cifra para 2035: eso es pronosticar, no explorar." },
    bien: "Pronóstico: una cifra única, como si 2035 ya estuviera escrito." },
  { id: "f2", va: "prospectiva", corto: "tres futuros", texto: "«Dibujemos tres futuros del precio y qué haría la cooperativa en cada uno».",
    retro: { pronostico: "No da una cifra: explora varios futuros y prepara la acción." },
    bien: "Prospectiva: varios futuros posibles y una respuesta para cada uno." },
  { id: "f3", va: "pronostico", corto: "prolongar la línea", texto: "«Prolonguemos la línea de ventas de los últimos diez años hasta 2035».",
    retro: { prospectiva: "Copiar el pasado hacia adelante da un solo camino: es proyección." },
    bien: "Proyección de tendencia: supone que 2035 copia el pasado. Un solo futuro." },
  { id: "f4", va: "pronostico", corto: "las tendencias mandan", texto: "«Las tendencias del mercado deciden; la cooperativa solo puede adaptarse».",
    retro: { prospectiva: "Godet: el futuro depende más de las decisiones que de las tendencias." },
    bien: "Ve el futuro como ya escrito. Para Godet, lo deciden sobre todo los actores." },
  { id: "f5", va: "prospectiva", corto: "futuro deseable", texto: "«¿Qué cooperativa queremos en 2035 y qué tendríamos que decidir desde hoy?».",
    retro: { pronostico: "No adivina nada: busca el futuro deseable y la acción de hoy." },
    bien: "Prospectiva: anticipa el futuro deseable para decidir desde hoy." },
  { id: "f6", va: "prospectiva", corto: "si pasa…, hacemos…", texto: "«Si llueve menos, riego; si sube el precio, ampliamos; si cae, diversificamos».",
    retro: { pronostico: "Prepara una acción por cada futuro posible: no apuesta a uno solo." },
    bien: "Prospectiva: anticipación al servicio de la acción, con el futuro abierto." },
];

export default function H01ProspectivaOPronostico({ pieza, terminar, onFallo }) {
  const id = pieza?.id ?? "pro-pfu-h01-prospectiva-o-pronostico";
  const [empezado, setEmpezado] = useState(false);
  const ronda = useRonda(ITEMS.length, terminar);
  if (!empezado) {
    return (
      <Portada id={id} css={CSS_PH} onEmpezar={() => setEmpezado(true)}
        escena={<Escena izq={{ id: "mapa-plegable", alto: 92 }} mascota={<Gerente tamano={165} style={{ flex: "none", margin: "0 -4px" }} />} der={{ id: "calculadora", alto: 70 }} alto={214} />}
        papel={PAPEL_PF}
        contexto="La asamblea de Altomira prepara su plan a 2035. Los socios dejaron frases y la gerente quiere separarlas antes de la reunión."
        reto="¿Cada frase es prospectiva o pronóstico?" />
    );
  }
  return (
    <div className="of" data-pieza={id}>
      <style>{CSS_PF}</style>
      <Progreso total={ITEMS.length} resultados={ronda.resultados} />
      <div className="ph-escena" style={{ display: "flex", alignItems: "flex-end", justifyContent: "center", gap: 6, padding: "8px 8px 0", minHeight: 146, paddingTop: 16 }}>
        <Img id="pliego-acta" alto={78} style={{ marginBottom: 14 }} />
        <Gerente tamano={124} animo={ronda.resuelto ? "feliz" : "tranquila"} />
        <Img id="granos-cafe" alto={52} style={{ marginBottom: 14 }} />
      </div>
      <Clasificador items={ITEMS} cajones={CAJONES} ronda={ronda} rotulo="Frase"
        pregunta="¿Prospectiva o pronóstico?"
        onFallo={(x) => onFallo?.(x)} />
      <BotonSeguir ronda={ronda} />
    </div>
  );
}
