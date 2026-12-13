/*
 * pro-et-h05 · ¿SEÑAL ÚTIL? (Gen) — ET5 (E-ET5, E-ET6). Medio, 25 FP. La única A-B-C-D del tema.
 *
 * Ingenio: el analista arma el tablero del plan vigía de Altomira contra el escenario alterno «campo
 * vacío» (la prima cae y los jóvenes se van). Cada señal bien elegida se ENCIENDE como lámpara en el
 * tablero; al final avanzan los años de juguete (2030), las dos lámparas están en rosa y el medidor del
 * escenario alterno sube. El gato con binoculares es el vigía.
 * Gancho visual: el tablero de lámparas que se va armando y el medidor rayado que sube.
 * Progresión: elegir una señal conectada a una hipótesis → distinguir entorno de lo que ya se controla
 * → reconocer un cronograma disfrazado de plan vigía (E-ET5) → decidir qué hacer cuando se encienden
 * (ajustar a tiempo, no seguir igual ni tirar todo: E-ET6).
 * Componente animado sobre la A-B-C-D: el tablero cambia con cada acierto (Mayer: contigüidad).
 * Respaldo: práctica de recuperación (Roediger y Karpicke, 2006); distractores hechos de errores
 * típicos con retro propia por opción (Shute, 2008). Opciones barajadas en cada intento.
 * Fidelidad: plan T10 ET5 (señales del entorno que se observan para saber si los escenarios alternos
 * se vuelven más o menos probables, y ajustar a tiempo; no es un cronograma; no solo lo que se controla).
 * Palabras: contexto 27, reto 9; preguntas ≤ 12; retros ≤ 15.
 */
import { useMemo, useState } from "react";
import { BotonSeguir, CSS_PF, Elige, Escena, Gato, Gerente, PAPEL_PF, Portada, Progreso, barajar, useRonda } from "../../comun/hacer.jsx";
import { CSS_ET, Tablero } from "../../comun/estrategias.jsx";

const S = {
  jovenes: { id: "jovenes", nombre: "Jóvenes que se van a la ciudad", img: "estacion-tren" },
  prima: { id: "prima", nombre: "Prima del café especial", img: "granos-cafe" },
};

export const ITEMS = [
  { id: "util", tablero: [], suma: "jovenes",
    pregunta: "¿Qué señal vigila si «los jóvenes se van»?",
    opciones: [
      { id: "a", texto: "Jóvenes del municipio que se van a la ciudad cada año", retro: "Conectada a la hipótesis «los jóvenes se van»: sirve." },
      { id: "b", texto: "La fecha del curso de catación de marzo", retro: "Eso es del cronograma de acciones, no una señal del entorno." },
      { id: "c", texto: "El color de la etiqueta nueva", retro: "No se conecta con ninguna hipótesis del escenario alterno." },
      { id: "d", texto: "Las ventas de la tienda de la planta este mes", retro: "No dice nada sobre si los jóvenes se van." },
    ] },
  { id: "entorno", tablero: ["jovenes"], suma: "prima",
    pregunta: "¿Cuál vigila el entorno, no lo que Altomira controla?",
    opciones: [
      { id: "a", texto: "La prima internacional del café especial", retro: "Altomira no la controla y toca la hipótesis «la prima cae»." },
      { id: "b", texto: "Las horas de clase de la escuela de catación", retro: "Eso lo decide Altomira: no avisa del entorno." },
      { id: "c", texto: "Las reuniones de la junta al mes", retro: "Lo controla la cooperativa; no es una señal de afuera." },
      { id: "d", texto: "Los turnos de la tostadora", retro: "Es operación interna, no una señal del entorno." },
    ] },
  { id: "cronograma", tablero: ["jovenes", "prima"], lista: ["Marzo: curso de catación", "Junio: comprar la tostadora", "Septiembre: feria de cafés"],
    pregunta: "El pasante llama «plan vigía» a esta lista. ¿Qué es?",
    opciones: [
      { id: "a", texto: "Un cronograma de acciones", retro: "Sí: fechas de lo que se hace. No vigila el entorno." },
      { id: "b", texto: "Un plan vigía completo", retro: "No mira ninguna señal de afuera: solo fechas de acciones." },
      { id: "c", texto: "Un árbol de pertinencia", retro: "El árbol baja de la apuesta a acciones; aquí solo hay fechas." },
      { id: "d", texto: "Un ábaco de Régnier", retro: "El ábaco muestra votos de expertos; esto son fechas." },
    ] },
  { id: "actuar", tablero: ["jovenes", "prima"], enciende: true,
    pregunta: "En 2030 se encendieron las dos. ¿Qué haces?",
    opciones: [
      { id: "a", texto: "Avisar a la junta y ajustar las estrategias a tiempo", retro: "Para eso se vigila: corregir antes de que llegue el alterno." },
      { id: "b", texto: "Nada: el plan se ejecuta tal cual", retro: "El entorno cambió; seguir igual es ignorar el plan vigía." },
      { id: "c", texto: "Borrar la apuesta y empezar de cero", retro: "No hace falta tirar todo: se ajustan las estrategias." },
      { id: "d", texto: "Adelantar el curso de marzo", retro: "Mover fechas no responde a lo que avisan las señales." },
    ] },
];

export default function H05SenalUtil({ pieza, terminar, onFallo }) {
  const id = pieza?.id ?? "pro-et-h05-senal-util";
  const [empezado, setEmpezado] = useState(false);
  const ronda = useRonda(ITEMS.length, terminar);
  const ops = useMemo(() => ITEMS.map((it) => barajar(it.opciones)), []);
  if (!empezado) {
    return (
      <Portada id={id} css={CSS_PF + CSS_ET} onEmpezar={() => setEmpezado(true)}
        escena={<Escena izq={{ id: "binoculares", alto: 64 }} mascota={<Gerente tamano={160} style={{ flex: "none", margin: "0 -4px" }} />} der={{ id: "poste-senal", alto: 84 }} alto={206} />}
        papel={PAPEL_PF}
        contexto="El escenario alterno de Altomira es «campo vacío»: la prima del café cae y los jóvenes se van. Hay que verlo venir a tiempo."
        reto="Arma el tablero del plan vigía con señales útiles." />
    );
  }
  const it = ITEMS[ronda.paso];
  const ids = ronda.resuelto && it.suma ? [...it.tablero, it.suma] : it.tablero;
  const prende = !!it.enciende;
  const senales = ids.map((k) => ({ ...S[k], encendida: prende, riesgo: prende }));
  return (
    <div className="of" data-pieza={id}>
      <style>{CSS_PF + CSS_ET + CSS_H05}</style>
      <Progreso total={ITEMS.length} resultados={ronda.resultados} />
      <Tablero senales={senales.length ? senales : [{ id: "vacia", nombre: "Aún sin señales", img: "poste-senal" }]} medidor={prende ? 65 : 30}
        rotulo={prende ? "Campo vacío en 2030: subió de 30 % a 65 %" : "Campo vacío · hoy"}
        vigia={<Gato tamano={52} animo={prende ? "triste" : "quieta"} style={{ flex: "none" }} />} />
      {it.lista && (
        <div className="h05-lista of-cae"><small>«Plan vigía» del pasante</small>{it.lista.map((l) => <p key={l}>☐ {l}</p>)}</div>
      )}
      <h2 className="of-consigna" key={"c-" + it.id}>{it.pregunta}</h2>
      <Elige key={it.id} opciones={ops[ronda.paso]} correcta="a" etiqueta={it.pregunta}
        onFallo={(o) => onFallo?.({ item: it.id, eleccion: o })} onResuelta={({ ok, eleccion }) => ronda.anotar(it.id, ok, eleccion)} />
      {ronda.resuelto && ronda.ultimo && (
        <p className="h05-cierre of-cae">El plan vigía mira afuera y avisa a tiempo; no es un cronograma.</p>
      )}
      <BotonSeguir ronda={ronda} />
    </div>
  );
}

const CSS_H05 = `
.h05-lista { display: grid; gap: 2px; padding: 8px 12px; border-radius: 6px; background: #FBF7EC; color: #1c1a16; box-shadow: 0 6px 0 rgba(0,0,0,.25); }
.h05-lista small { font: 700 10.5px/1.3 "Geist Mono", monospace; color: #6b5f45; text-transform: uppercase; }
.h05-lista p { margin: 0; font: 600 14.5px/1.4 Geist, Inter, sans-serif; }
.h05-cierre { margin: 0; padding: 8px 10px; border-radius: 12px; background: #1B1E24; border: 1px solid #4FC9E0; font: 600 14px/1.35 Geist, Inter, sans-serif; color: #F4F5F7; }
`;
