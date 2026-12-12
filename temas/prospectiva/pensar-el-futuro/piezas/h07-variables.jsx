/*
 * pro-pfu-h07 · ENDÓGENA, EXÓGENA O DE ESTADO (Gen) — PF9 pensamiento sistémico: la cooperativa
 * como sistema y sus variables. Medio, 25 FP. Error del plan: E-PF8 (una variable del clima
 * clasificada como endógena de la cooperativa).
 *
 * Ingenio: el gato con gafas dibuja a Altomira como un sistema: lo de AFUERA (el mundo, arriba, a
 * lo ancho), y dentro de la cerca lo que la cooperativa decide (endógenas) y lo que se ACUMULA (el
 * silo: variables de estado). El analista lleva cada variable a su zona y la zona se llena (gancho
 * visual: el mapa del sistema con su frontera, afuera arriba y adentro abajo).
 * Progresión: lluvia (afuera, obvia) → precio a los socios (adentro: lo decide la cooperativa) →
 * café en bodega (se acumula) → precio de bolsa (afuera, aunque «se siente adentro») → horas de
 * capacitación (decisión) → hectáreas jóvenes (estado: la más difícil, parece decisión).
 * Respaldo: ejemplos y contraejemplos de cada categoría (Tennyson y Cocchiarella, 1986);
 * representación espacial del sistema (Mayer: contigüidad espacial).
 * Fidelidad (Liévano y Londoño, 2012, en el plan §2 PF9): endógenas = las determina el sistema;
 * exógenas = afectan al sistema desde afuera y él no las controla; de estado = describen la
 * condición acumulada del sistema en un momento. Variables de ejemplo propias de una cooperativa.
 * Palabras: contexto 26, reto 8; retros ≤ 15.
 */
import { useState } from "react";
import { BotonSeguir, CSS_PF, CSS_PH, Clasificador, Escena, Gato, Img, PAPEL_PF, Portada, Progreso, TONO, useRonda } from "../../comun/hacer.jsx";

export const CAJONES = [
  { id: "exogena", nombre: "Exógena", sub: "afuera: la cooperativa no la controla", img: "m:globo", alto: 48 },
  { id: "endogena", nombre: "Endógena", sub: "adentro: la determina la cooperativa", img: "lote-cerca", alto: 40 },
  { id: "estado", nombre: "De estado", sub: "lo acumulado en un momento", img: "silo", alto: 56 },
];

export const ITEMS = [
  { id: "v1", va: "exogena", corto: "lluvia", texto: "La lluvia del año en la región.",
    retro: { endogena: "La cooperativa no decide cuánto llueve: viene de afuera.", estado: "No es algo que la cooperativa acumule: llega de afuera." },
    bien: "Exógena: afecta a la cooperativa y ella no la controla." },
  { id: "v2", va: "endogena", corto: "precio a socios", texto: "El precio que la cooperativa paga a sus socios por cada carga.",
    retro: { exogena: "Lo fija la propia cooperativa, aunque mire la bolsa.", estado: "No se acumula: es una decisión que se toma cada vez." },
    bien: "Endógena: la determina la cooperativa desde adentro." },
  { id: "v3", va: "estado", corto: "café en bodega", texto: "Los kilos de café guardados hoy en la bodega.",
    retro: { exogena: "Está dentro de la cooperativa, no afuera.", endogena: "No es una decisión: es lo acumulado que hay hoy." },
    bien: "De estado: describe lo acumulado en este momento." },
  { id: "v4", va: "exogena", corto: "precio de bolsa", texto: "El precio internacional del café en la bolsa de Nueva York.",
    retro: { endogena: "Afecta mucho, pero Altomira no puede moverlo: viene de afuera.", estado: "No es un acumulado de la cooperativa: lo fija el mercado." },
    bien: "Exógena: pesa en el sistema, pero la cooperativa no lo controla." },
  { id: "v5", va: "endogena", corto: "horas de capacitación", texto: "Las horas de capacitación que la cooperativa decide dar este año.",
    retro: { exogena: "Las decide la propia cooperativa: es adentro.", estado: "Es un flujo que se decide, no un acumulado." },
    bien: "Endógena: la cooperativa la determina." },
  { id: "v6", va: "estado", corto: "hectáreas jóvenes", texto: "Las hectáreas sembradas hoy con cafetales jóvenes.",
    retro: { exogena: "Están en la finca de los socios: es adentro.", endogena: "Sembrar es una decisión; las hectáreas que hay hoy son el acumulado." },
    bien: "De estado: el acumulado de lo sembrado año tras año." },
];

export default function H07Variables({ pieza, terminar, onFallo }) {
  const id = pieza?.id ?? "pro-pfu-h07-variables";
  const [empezado, setEmpezado] = useState(false);
  const ronda = useRonda(ITEMS.length, terminar);
  if (!empezado) {
    return (
      <Portada id={id} css={CSS_PH + CSS_H07} onEmpezar={() => setEmpezado(true)}
        escena={<Escena izq={{ id: "lote-cerca", alto: 70 }} mascota={<Gato tamano={150} style={{ flex: "none", margin: "0 -2px" }} />} der={{ id: "silo", alto: 110 }} alto={214} />}
        papel={PAPEL_PF}
        contexto="El gato dibuja a Altomira como un sistema: lo de afuera, lo que la cooperativa decide adentro y lo que se acumula. Faltan las variables."
        reto="Lleva cada variable a su zona del sistema." />
    );
  }
  return (
    <div className="of h07" data-pieza={id}>
      <style>{CSS_PF + CSS_H07}</style>
      <Progreso total={ITEMS.length} resultados={ronda.resultados} />
      <Clasificador items={ITEMS} cajones={CAJONES} ronda={ronda} columnas={2} rotulo="Variable"
        cabeza={() => (
          <div className="ph-escena ph-cafetal h07-escena">
            <Gato tamano={96} animo={ronda.resuelto ? "feliz" : "tranquila"} />
            <Img id="casa-campesina" alto={72} style={{ marginBottom: 10 }} />
            <Img id="rama-cafeto" alto={78} style={{ marginBottom: 10 }} />
          </div>
        )}
        pregunta="¿Qué tipo de variable es?"
        onFallo={(x) => onFallo?.(x)} />
      <BotonSeguir ronda={ronda} />
    </div>
  );
}

const CSS_H07 = `
.h07 .ph-cajones { position: relative; padding: 0; }
.h07 .ph-cajon:first-child { grid-column: 1 / -1; min-height: 0; grid-template-columns: 56px 1fr; grid-template-rows: auto auto; justify-items: start; text-align: left; column-gap: 10px;
  background: linear-gradient(#1d2a3d, #1B1E24); }
.h07 .ph-cajon:first-child > img { grid-row: 1 / span 2; align-self: center; justify-self: center; }
.h07 .ph-cajon:first-child .ph-chips { grid-column: 2; justify-content: flex-start; margin: 0; }
.h07 .ph-cajon:not(:first-child) { min-height: 170px; background: linear-gradient(#2a241c, #1B1E24); border-color: #8a6a3c; }
.h07 .ph-cajon:nth-child(2) { border-radius: 14px 4px 4px 14px; }
.h07 .ph-cajon:nth-child(3) { border-radius: 4px 14px 14px 4px; }
.h07-escena { display: flex; align-items: flex-end; justify-content: center; gap: 8px; padding: 14px 8px 6px; min-height: 126px; }
.h07 .ph-cajon[data-cajon="estado"] .ph-cajon-nombre { color: ${TONO.per}; }
`;
