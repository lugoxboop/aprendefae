/*
 * pro-pfu-h03 · ARMA EL PLAN EN TRES COLUMNAS (Gen) — PF4 reactividad, preactividad y
 * proactividad en el plan de acción. Medio, 25 FP. Error del plan: E-PF4 («ser reactivo siempre
 * es un error» / «lo ideal es 100 % proactivo»).
 *
 * Ingenio: la gerente arma el plan del año en el tablero con las tres columnas de Godet. El
 * analista pega cada acción en su columna y las columnas se van llenando a la vista. Luego
 * cambian las condiciones: primero una crisis, luego años de crecimiento; el analista toca la
 * columna que debe pesar más y la marca queda pegada en ella. Al final el tablero muestra un plan
 * con las tres columnas ocupadas (gancho visual: el tablero de tres columnas que se llena).
 * Progresión: acciones claras (reparar, ahorrar, lanzar) → acciones que se confunden (queja,
 * capacitar, proponer) → leer el contexto (crisis, crecimiento).
 * Respaldo: clasificación + transferencia a un contexto nuevo (práctica de recuperación y
 * variación, Roediger y Karpicke, 2006; Bjork, 1994); retro por opción.
 * Fidelidad (Godet, 2000, «conclusión práctica para los decisores»): el plan de acción reparte
 * reactividad, preactividad y proactividad, ninguna demasiado llena ni demasiado vacía; en crisis
 * prevalece la reactividad; en crecimiento hay que anticipar e innovar.
 * Palabras: contexto 24, reto 7; retros ≤ 15.
 */
import { useState } from "react";
import { BotonSeguir, CSS_PF, CSS_PH, Clasificador, Escena, Gerente, Img, PAPEL_PF, Portada, Progreso, useRonda } from "../../comun/hacer.jsx";

export const CAJONES = [
  { id: "reactividad", nombre: "Reactividad", sub: "responder a lo que pasó", img: "m:manguera", alto: 44 },
  { id: "preactividad", nombre: "Preactividad", sub: "prepararse para lo previsible", img: "caja-fuerte", alto: 44 },
  { id: "proactividad", nombre: "Proactividad", sub: "provocar el cambio deseado", img: "plano-enrollado", alto: 44 },
];

export const ITEMS = [
  { id: "a1", va: "reactividad", corto: "reparar", texto: "Reparar el tanque de lavado que dañó el aguacero de anoche.",
    retro: { preactividad: "El daño ya ocurrió: no es prepararse, es responder.", proactividad: "Reparar no crea un cambio nuevo: responde a un daño." },
    bien: "Reactividad: responde a lo que ya pasó." },
  { id: "a2", va: "preactividad", corto: "fondo", texto: "Ahorrar un fondo por si el precio cae el próximo año.",
    retro: { reactividad: "El precio aún no cae: se prepara antes.", proactividad: "No provoca nada: se cubre ante un cambio posible." },
    bien: "Preactividad: se prepara para un cambio previsible." },
  { id: "a3", va: "proactividad", corto: "tienda en línea", texto: "Lanzar una tienda en línea de café de origen para ganar clientes nuevos.",
    retro: { reactividad: "No responde a ningún daño: abre algo nuevo.", preactividad: "No se protege de un cambio: lo crea." },
    bien: "Proactividad: provoca el cambio que la cooperativa desea." },
  { id: "a4", va: "reactividad", corto: "queja", texto: "Atender la queja de un comprador por un lote que llegó húmedo.",
    retro: { preactividad: "La queja ya llegó: se responde, no se previene.", proactividad: "Atender la queja no cambia el futuro: apaga un fuego." },
    bien: "Reactividad. Y hace falta: la queja no se puede ignorar." },
  { id: "a5", va: "preactividad", corto: "capacitar", texto: "Capacitar a los socios en manejo de la roya antes de la temporada de lluvias.",
    retro: { reactividad: "Es antes de las lluvias: la roya aún no llega.", proactividad: "La roya no se desea: se prepara para ella." },
    bien: "Preactividad: prepararse antes sale más barato que reparar." },
  { id: "a6", va: "proactividad", corto: "turismo", texto: "Proponer a la alcaldía una ruta de turismo cafetero con la cooperativa.",
    retro: { reactividad: "Nada la obliga: es una iniciativa propia.", preactividad: "No se prepara para algo previsible: lo provoca." },
    bien: "Proactividad: la cooperativa empuja el futuro que quiere." },
  { id: "c1", va: "reactividad", corto: "↑ en crisis", contexto: true, texto: "Crisis: el precio cae a la mitad este año y faltan pagos. ¿Qué columna pesa más?",
    retro: { preactividad: "Prepararse sirve, pero en crisis lo urgente es responder.", proactividad: "Innovar en plena crisis no paga las cuentas de este año." },
    bien: "En crisis prevalece la reactividad (Godet). Las otras dos no se vacían." },
  { id: "c2", va: "proactividad", corto: "↑ en crecimiento", contexto: true, texto: "Crecimiento: tres años de buen precio y caja disponible. ¿Qué columna crece?",
    retro: { reactividad: "Con calma y caja, solo apagar fuegos desperdicia el momento.", preactividad: "Anticipar ayuda; el crecimiento pide además innovar: proactividad." },
    bien: "En crecimiento se anticipa e innova. Ninguna columna vacía ni repleta." },
];

export default function H03TresColumnas({ pieza, terminar, onFallo }) {
  const id = pieza?.id ?? "pro-pfu-h03-tres-columnas";
  const [empezado, setEmpezado] = useState(false);
  const ronda = useRonda(ITEMS.length, terminar);
  if (!empezado) {
    return (
      <Portada id={id} css={CSS_PH + CSS_H03} onEmpezar={() => setEmpezado(true)}
        escena={<Escena izq={{ id: "tablero-corcho", alto: 100 }} mascota={<Gerente tamano={165} style={{ flex: "none", margin: "0 -4px" }} />} der={{ id: "nota-adhesiva", alto: 60 }} alto={214} />}
        papel={PAPEL_PF}
        contexto="Godet pide que todo plan de acción tenga tres columnas. La gerente te pasa las acciones de Altomira para este año."
        reto="Pon cada acción en su columna del plan." />
    );
  }
  return (
    <div className="of h03" data-pieza={id}>
      <style>{CSS_PF + CSS_H03}</style>
      <Progreso total={ITEMS.length} resultados={ronda.resultados} />
      <Clasificador items={ITEMS} cajones={CAJONES} ronda={ronda} columnas={3} rotulo={ITEMS[ronda.paso].contexto ? "Cambio de condiciones" : "Acción"}
        cabeza={(it) => it.contexto ? (
          <div className="ph-escena h03-aviso of-cae">
            <Img id={it.id === "c1" ? "m:nube-tormenta" : "m:cohete"} alto={78} />
            <Gerente tamano={104} animo={it.id === "c1" ? "triste" : "feliz"} />
            <p className="h03-regla">Regla de Godet: ninguna columna vacía ni repleta.</p>
          </div>
        ) : (
          <div className="ph-escena h03-aviso">
            <Img id="tablero-corcho" alto={84} style={{ marginBottom: 12 }} />
            <Gerente tamano={110} animo={ronda.resuelto ? "feliz" : "tranquila"} />
            <Img id="nota-adhesiva" alto={46} style={{ marginBottom: 12 }} />
          </div>
        )}
        onFallo={(x) => onFallo?.(x)} />
      <BotonSeguir ronda={ronda} />
    </div>
  );
}

const CSS_H03 = `
.h03 .ph-cajon { min-height: 210px; border-style: solid; border-color: #4a5262; border-top: 5px solid #B9A4FF; border-radius: 10px 10px 14px 14px;
  background: linear-gradient(#232733, #1B1E24); padding: 8px 4px; }
.h03 .ph-cajon-nombre { font-size: 13.5px; }
.h03 .ph-cajon-sub { font-size: 11.5px; }
.h03 .ph-chip { font-size: 11.5px; width: 100%; padding: 4px 4px; }
.h03-aviso { display: flex; align-items: flex-end; justify-content: center; gap: 8px; padding: 14px 8px 0; flex-wrap: wrap; }
.h03-regla { flex-basis: 100%; margin: 0 0 10px; text-align: center; font: 600 14px/1.35 Geist, Inter, sans-serif; color: #F2C14E; }
`;
