/*
 * c1-raz-h04 · ESCRIBE LA FRASE (Gen) — Z5 leer la tasa: f′ en una frase con unidades y signo. Medio, 25 FP.
 *
 * Ingenio: la candidata a la alcaldía va a hablar del subsidio en la radio y no sabe leer
 * derivadas. El analista le arma la frase de cada dato del tablero en CINCO CASILLAS (las de Z5):
 * ¿dónde?, ¿qué cambia?, ¿sube o baja?, ¿qué tan rápido?, ¿en qué unidades? Cada casilla se llena
 * tocando una ficha; las fichas falsas son los errores típicos y cada una dice por qué no. Al
 * cerrar la frase, el velocímetro marca el número con «sube / baja» y la frase queda escrita en
 * el pliego crema, lista para leer al aire (gancho visual: la frase que se arma por colores).
 * Errores del plan: E-Z3 sin unidades o con la unidad de la salida (todas); cruzar entrada y
 * número (f1); confundir qué cambia con la entrada (f1, f3); signo doble «disminuye a razón de −2»
 * (f2, f3, como en Z5); leer K(q) en vez de K′(q) (f1: «a razón de 182»).
 * Progresión: positiva (costo) → negativa (aprobación) → negativa con otra entrada (rutas) →
 * gasto, con la unidad más fácil de perder.
 * Respaldo: completar una plantilla estructurada baja la carga extraña (Sweller, carga
 * cognitiva) y deja visible la estructura de la interpretación; retro por ficha.
 * Fidelidad (Stewart §2.7): f′(a) = m se lee «cuando la entrada vale a, la salida aumenta
 * (m > 0) o disminuye (m < 0) a razón de |m| unidades de salida por unidad de entrada».
 * Cifras distintas de las de Z5 (A′(2) = 4, D′(3) = −1,5, R′(4) = −2).
 */
import { useState } from "react";
import Formula from "../../../../src/mate/Formula.jsx";
import { BotonSeguir, CSS_DER, CSS_DG, CSS_EA, CSS_EO, CSS_FL, CSS_OF, CSS_PR, CSS_RZ, Escena, FraseTasa, Ilustrado, PAPEL_T10, Portada, Progreso, Teo, Velocimetro, barajar, useRonda } from "./comun-hacer.jsx";

const f = (id, texto, bien, retro) => ({ id, texto, bien, retro });

export const ITEMS = [
  { id: "f1", ilustrado: "bolsa-dinero", tex: "K'(10) = 16", m: 16, velo: [-30, 30], uni: "millones por mil",
    nota: "K: costo del subsidio en millones · q: miles de beneficiarios",
    fichas: {
      donde: [f("a", "Con 10 mil beneficiarios,", true), f("b", "Con 16 mil beneficiarios,", false, "Se cruzaron: 10 es q, la entrada; 16 es la derivada.")],
      que: [f("a", "el costo del subsidio", true), f("b", "el número de beneficiarios", false, "Los beneficiarios son la entrada. Lo que cambia es K, el costo.")],
      sentido: [f("a", "aumenta", true), f("b", "disminuye", false, "16 es positivo: el costo sube.")],
      cuanto: [f("a", "a razón de 16", true), f("b", "a razón de 182", false, "182 es K(10), el costo total. La razón es K′(10) = 16.")],
      unidad: [f("a", "millones por cada mil beneficiarios", true), f("b", "millones", false, "Falta el «por»: millones por cada mil beneficiarios más."), f("c", "miles de beneficiarios por millón", false, "Al revés: arriba la salida (millones), abajo la entrada.")],
    } },
  { id: "f2", ilustrado: "urna-vidrio", tex: "S'(6) = -2", m: -2, velo: [-6, 6], uni: "puntos por mes",
    nota: "S: aprobación del subsidio en % · t: meses",
    fichas: {
      donde: [f("a", "En el mes 6,", true), f("b", "Con 6 % de aprobación,", false, "6 es t, el mes. No es la aprobación.")],
      que: [f("a", "la aprobación del subsidio", true), f("b", "el tiempo", false, "El tiempo es la entrada. Lo que cambia es S, la aprobación.")],
      sentido: [f("a", "disminuye", true), f("b", "aumenta", false, "−2 es negativo: la aprobación baja.")],
      cuanto: [f("a", "a razón de 2", true), f("b", "a razón de −2", false, "«Disminuye» ya dice el signo. Con −2, la frase diría que sube.")],
      unidad: [f("a", "puntos por mes", true), f("b", "%", false, "% es la aprobación. Su ritmo va en puntos por mes."), f("c", "meses por punto", false, "Al revés: arriba van los puntos y abajo los meses.")],
    } },
  { id: "f3", ilustrado: "tranvia", tex: "T'(3) = -8", m: -8, velo: [-20, 20], uni: "minutos por ruta",
    nota: "T: minutos de viaje promedio · r: rutas del subsidio",
    fichas: {
      donde: [f("a", "Con 3 rutas,", true), f("b", "Con 8 rutas,", false, "8 sale de la derivada. Las rutas son r = 3.")],
      que: [f("a", "el tiempo de viaje", true), f("b", "el número de rutas", false, "Las rutas son la entrada. Lo que cambia es T, el tiempo.")],
      sentido: [f("a", "disminuye", true), f("b", "aumenta", false, "−8 es negativo: el tiempo baja.")],
      cuanto: [f("a", "a razón de 8", true), f("b", "a razón de −8", false, "«Disminuye» ya lleva el signo: la razón se dice sin él.")],
      unidad: [f("a", "minutos por cada ruta más", true), f("b", "minutos", false, "Falta el «por»: minutos por cada ruta más."), f("c", "rutas por minuto", false, "Al revés: arriba los minutos, abajo las rutas.")],
    } },
  { id: "f4", ilustrado: "factura", tex: "G'(4) = 44", m: 44, velo: [-60, 60], uni: "millones por semana",
    nota: "G: gasto acumulado en millones · t: semanas",
    fichas: {
      donde: [f("a", "En la semana 4,", true), f("b", "En la semana 44,", false, "44 es la derivada. La semana es t = 4.")],
      que: [f("a", "el gasto acumulado", true), f("b", "el número de semanas", false, "Las semanas son la entrada. Lo que cambia es G, el gasto.")],
      sentido: [f("a", "aumenta", true), f("b", "disminuye", false, "44 es positivo: el gasto sube.")],
      cuanto: [f("a", "a razón de 44", true), f("b", "a razón de 4", false, "4 es la semana. La razón es G′(4) = 44.")],
      unidad: [f("a", "millones por semana", true), f("b", "millones", false, "44 millones solos sería un monto. Es un ritmo: por semana."), f("c", "semanas por millón", false, "Al revés: arriba los millones, abajo las semanas.")],
    } },
];

const barajarFichas = (fichas) => Object.fromEntries(Object.entries(fichas).map(([k, v]) => [k, barajar(v)]));

export default function H04Frase({ pieza, terminar, onFallo }) {
  const id = pieza?.id ?? "c1-raz-h04-frase";
  const [empezado, setEmpezado] = useState(false);
  const ronda = useRonda(ITEMS.length, terminar);
  const it = ITEMS[ronda.paso];
  const [fichas, setFichas] = useState(() => barajarFichas(ITEMS[0].fichas));
  const listo = ronda.resuelto;
  const css = CSS_OF + CSS_EA + CSS_PR + CSS_DG + CSS_FL + CSS_EO + CSS_DER + CSS_RZ + CSS_H04;

  if (!empezado) {
    return (
      <Portada id={id} css={css} onEmpezar={() => setEmpezado(true)}
        escena={<Escena izq={{ id: "microfono-mesa", alto: 90 }} mascota={<Teo tamano={165} style={{ flex: "none", margin: "0 -4px" }} />} der={{ id: "radio-escritorio", alto: 80 }} alto={216} />}
        papel={PAPEL_T10}
        contexto="La alcaldesa hablará del subsidio en la radio. Tiene derivadas del tablero, pero necesita frases que cualquiera entienda. Cifras de ejemplo."
        reto="Arma la frase completa de cada derivada." />
    );
  }

  function seguir() { const sig = ITEMS[ronda.paso + 1]; if (sig) setFichas(barajarFichas(sig.fichas)); ronda.seguir(); }
  return (
    <div className="of" data-pieza={id}>
      <style>{css}</style>
      <Progreso total={ITEMS.length} resultados={ronda.resultados} />
      <div className="h04-estudio of-cae" key={it.id}>
        <Ilustrado id="microfono-mesa" alto={70} style={{ flex: "none" }} />
        <div style={{ minWidth: 0 }}>
          <p className="of-rotulo">Dato {ronda.paso + 1} de {ITEMS.length}</p>
          <div className="rz-dato h04-dato"><Formula tex={it.tex} /></div>
          <p className="h04-nota"><Ilustrado id={it.ilustrado} alto={22} /> {it.nota}</p>
        </div>
      </div>
      {!listo && <h2 className="of-consigna">Llena las cinco casillas de la frase, en orden.</h2>}
      <FraseTasa key={it.id + "f"} fichas={fichas}
        onResuelta={({ ok }) => ronda.anotar(it.id, ok, "frase")} onFallo={(casilla) => onFallo?.({ item: it.id, casilla })} />
      {listo && (
        <div className="h04-aire of-cae" data-gato>
          <Teo tamano={86} animo="feliz" style={{ flex: "none" }} />
          <Velocimetro valor={it.m} min={it.velo[0]} max={it.velo[1]} unidad={it.uni} rotulo={it.tex} tamano={120} />
        </div>
      )}
      <BotonSeguir ronda={{ ...ronda, seguir }} />
    </div>
  );
}

const CSS_H04 = `
.h04-estudio { display: grid; grid-template-columns: auto 1fr; gap: 10px; align-items: center; padding: 10px 12px; border-radius: 14px;
  background: radial-gradient(120% 120% at 0% 0%, #3a2a1f, #1a1712 70%); border: 1.5px solid #6b4f2f; }
.h04-estudio p { margin: 0; }
.h04-dato { font-size: 24px; }
.h04-nota { margin-top: 6px !important; display: flex; gap: 6px; align-items: center; font: 600 13px/1.3 Geist, sans-serif; color: #E8DCC8; }
.h04-aire { display: flex; gap: 10px; align-items: flex-end; justify-content: center; padding: 8px; border-radius: 16px; background: #1a1712; border: 1.5px solid #6b4f2f; }
`;
