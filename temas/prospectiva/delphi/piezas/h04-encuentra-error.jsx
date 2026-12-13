/*
 * pro-de-h04 · ENCUENTRA EL ERROR (Gen) — DE4 con E-DE4 (consenso leído como probabilidad o como
 * certeza); además E-DE2 (una sola ronda). Medio, 25 FP.
 *
 * Ingenio: el pasante resumió el Delphi de Acero para la asamblea de Altomira en tres informes.
 * Cada informe tiene un renglón que dice algo que el estudio NO dice; el analista lo toca. Al
 * hallarlo, el renglón se tacha y aparece lo que sí dice el estudio con su visual: el MEDIDOR (la
 * barra del porcentaje con «✓ de los expertos coincidió en que…» y «✗ probabilidad» tachado) o el
 * panel con las dos circulaciones de 2014.
 * Gancho visual: el medidor que separa «acuerdo entre expertos» de «probabilidad».
 * Progresión: el error clásico (87,3 % = probabilidad) → el sutil (consenso alto = seguro) → el de
 * método (una sola ronda), que obliga a recordar h02.
 * Respaldo: encontrar el error con retroalimentación (Große y Renkl, 2007; Metcalfe, 2017) y
 * contraste explícito entre la lectura correcta y la errada.
 * Fidelidad: plan T8 DE4, E-DE4, E-DE2 y §9 (cifras de Acero: 48 expertos, junio y septiembre de
 * 2014, 87,3 %, 81,2 %, 79,3 % corrupción disminuye, aceptación 75 %–100 %; media, moda y percentil).
 * Decisión 2 del plan: el Delphi mide ACUERDO entre expertos; no se corrige a la autora.
 * Palabras: contexto 25, reto 7; renglones ≤ 14; retros ≤ 15.
 */
import { useEffect, useState } from "react";
import { BotonSeguir, CSS_PF, Documento, Escena, Gato, PAPEL_PF, Pasante, Portada, Progreso, RetroOF, useRonda } from "../../comun/hacer.jsx";
import { CSS_DE, Medidor, Panel, ROTULOS_ACERO } from "../../comun/delphi.jsx";

export const INFORMES = [
  { id: "i1-probabilidad", titulo: "Resultados de criminalidad", autor: "Informe 1 del pasante · para la asamblea", error: "b",
    lineas: [
      { id: "a", texto: "Acero consultó a 48 expertos en dos circulaciones." },
      { id: "b", texto: "Hay 87,3 % de probabilidad de que la delincuencia común urbana aumente." },
      { id: "c", texto: "La delincuencia común urbana tuvo el mayor consenso: 87,3 %." },
      { id: "d", texto: "Acero aceptaba un hecho con 75 % de consenso o más." },
    ],
    retros: { a: "Bien: 48 expertos, en junio y septiembre de 2014.", c: "Bien: es el hecho con más acuerdo de la figura 3.", d: "Bien: entre 75 % y 100 % se aceptaba." },
    corrige: "El 87,3 % es el acuerdo entre los expertos, no una probabilidad.",
    visual: { tipo: "medidor", v: 87.3, hecho: "la delincuencia común urbana", dir: "aumenta" } },
  { id: "i2-certeza", titulo: "Nota para la gerente", autor: "Informe 2 del pasante · corrupción", error: "b",
    lineas: [
      { id: "a", texto: "El 79,3 % de los expertos coincidió en que la corrupción disminuye." },
      { id: "b", texto: "Como el consenso es alto, es seguro que la corrupción bajará." },
      { id: "c", texto: "Son percepciones de expertos en 2014." },
      { id: "d", texto: "La transferencia de conocimiento criminal tuvo 81,2 % de consenso." },
    ],
    retros: { a: "Bien: así se lee el porcentaje, como acuerdo.", c: "Bien: el resultado es la mirada de un panel en una fecha.", d: "Bien: 81,2 %, otra cifra de la figura 3." },
    corrige: "Consenso alto no es certeza: dice cuánto coinciden los expertos.",
    visual: { tipo: "medidor", v: 79.3, hecho: "la corrupción", dir: "disminuye" } },
  { id: "i3-una-ronda", titulo: "Cómo se hizo el estudio", autor: "Informe 3 del pasante · método", error: "b",
    lineas: [
      { id: "a", texto: "Los expertos respondieron a distancia, sin verse entre sí." },
      { id: "b", texto: "Hubo una sola ronda, en junio de 2014, y con ella se cerró." },
      { id: "c", texto: "El segundo cuestionario preguntó importancia y tiempo de ocurrencia." },
      { id: "d", texto: "Al final se calcularon media, moda y percentil." },
    ],
    retros: { a: "Bien: anónimo y a distancia, como pide el Delphi.", c: "Bien: también restricciones y necesidades de colaboración.", d: "Bien: así se midió el consenso." },
    corrige: "Hubo dos circulaciones: junio y septiembre de 2014.",
    visual: { tipo: "panel" } },
];

export default function H04EncuentraError({ pieza, terminar, onFallo }) {
  const id = pieza?.id ?? "pro-de-h04-encuentra-error";
  const [empezado, setEmpezado] = useState(false);
  const ronda = useRonda(INFORMES.length, terminar);
  const [hallado, setHallado] = useState(false);
  useEffect(() => { setHallado(false); }, [ronda.paso]);
  if (!empezado) {
    return (
      <Portada id={id} css={CSS_DE} onEmpezar={() => setEmpezado(true)}
        escena={<Escena izq={{ id: "carpeta-documento", alto: 64 }} mascota={<Pasante tamano={150} style={{ flex: "none", margin: "0 -4px" }} />} der={{ id: "marcador", alto: 56 }} alto={206} />}
        papel={PAPEL_PF}
        contexto="El pasante resumió el Delphi de Acero para la asamblea de Altomira. Cada informe tiene un renglón que dice algo que el estudio no dice."
        reto="Toca el renglón equivocado de cada informe." />
    );
  }
  const it = INFORMES[ronda.paso];
  return (
    <div className="of" data-pieza={id}>
      <style>{CSS_PF + CSS_DE + CSS_H04}</style>
      <Progreso total={INFORMES.length} resultados={ronda.resultados} />
      <div className="ph-escena h04-cab">
        <Pasante tamano={66} animo={hallado ? "triste" : "quieta"} style={{ flex: "none" }} />
        <p>Informe {ronda.paso + 1} de {INFORMES.length}. Un renglón no cuadra con el estudio.</p>
        <Gato tamano={56} animo={hallado ? "feliz" : "quieta"} style={{ flex: "none" }} />
      </div>
      <h2 className="of-consigna">Toca el renglón que el estudio no dice.</h2>
      <Documento key={it.id} titulo={it.titulo} autor={it.autor} lineas={it.lineas} error={it.error} retros={it.retros}
        onFallo={(x) => onFallo?.({ item: it.id, eleccion: x })}
        onHallado={(ok) => { setHallado(true); ronda.anotar(it.id, ok, it.error); }} />
      {hallado && <RetroOF estado="bien">{it.corrige}</RetroOF>}
      {hallado && (it.visual.tipo === "medidor"
        ? <Medidor v={it.visual.v} hecho={it.visual.hecho} dir={it.visual.dir} />
        : <Panel viaje="idavuelta" mesa="calendario-pared" rotulo="Dos circulaciones" fecha="junio y septiembre de 2014" rotulos={ROTULOS_ACERO} clave={ronda.paso} />)}
      <BotonSeguir ronda={ronda} />
    </div>
  );
}

const CSS_H04 = `
.h04-cab { display: flex; align-items: center; gap: 8px; padding: 6px 10px; }
.h04-cab p { margin: 0; flex: 1; font: 600 13.5px/1.35 Geist, Inter, sans-serif; }
`;
