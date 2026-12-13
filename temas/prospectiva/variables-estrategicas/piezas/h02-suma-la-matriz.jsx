/*
 * pro-ve-h02 · SUMA LA MATRIZ (Gen) — VE3, con E-VE3. Medio, 25 FP.
 *
 * Ingenio: la matriz del taller (la que el analista llenó en h01, ya completa) se convierte en dos
 * números por variable. Ejemplo resuelto que SE RETIRA (plan VE3): 1) todas las sumas a la vista y
 * los números de la fila de la calidad viajan a su suma; el analista explica qué mide ese número;
 * 2) falta la suma de una fila; 3) faltan una fila y una columna; 4) otra matriz, sin ayudas.
 * Cada acierto hace viajar los números de la fila (cian) o de la columna (violeta) hasta su suma.
 * Gancho visual: los números que saltan de las casillas a la suma, en la mesa del taller.
 * Progresión: autoexplicación → una suma → fila y columna de la misma variable → matriz nueva sola.
 * Respaldo: ejemplos resueltos que se retiran (Renkl y Atkinson, 2003); autoexplicación (Chi, 1994);
 * contigüidad de Mayer (el número viaja de la casilla a la suma).
 * Fidelidad: plan T6 VE3 (Godet, ficha 6): la suma de la fila es la influencia (motricidad), la de
 * la columna la dependencia. Escala 0–3. Matrices de juguete dichas así.
 * Palabras: contexto 26, reto 10; preguntas ≤ 12; retros ≤ 15.
 */
import { useState } from "react";
import { BotonSeguir, CSS_PF, CSS_PH7, DEP, EligeImagen, Escena, Gato, Gerente, INF, Matriz, PAPEL_PF, Portada, PreguntaNumero, Progreso, VARIABLES, barajar, useRonda } from "../../comun/hacer.jsx";

const A = { ids: ["for", "cli", "cal", "ing"], m: [[null, 0, 3, 0], [0, null, 2, 0], [0, 0, null, 3], [2, 0, 1, null]] };
const B = { ids: ["pre", "sec", "pri", "rel"], m: [[null, 0, 2, 1], [0, null, 3, 0], [0, 1, null, 2], [0, 1, 0, null]] };

export const ITEMS = [
  { id: "explica", mat: A, tipo: "elige", fila: 2, ver: { conFila: true, conCol: true }, viajaAntes: { tipo: "f", i: 2 },
    rotulo: "Paso 1 · ejemplo completo", pregunta: "La fila de la calidad suma 3. ¿Qué mide ese 3?",
    correcta: "hace",
    opciones: [
      { id: "hace", texto: "Cuánto influye la calidad en las demás", img: "palanca-hierro", alto: 36, retro: "Sí: la fila es lo que la calidad hace. Es su influencia." },
      { id: "recibe", texto: "Cuánto influyen las demás en la calidad", img: "embudo", alto: 36, retro: "Eso es la columna de la calidad: su dependencia, que suma 6." },
      { id: "casillas", texto: "Cuántas casillas de la fila no son cero", img: "calculadora", alto: 36, retro: "Se suman las fuerzas, no se cuentan casillas: 0 + 0 + 3." },
    ] },
  { id: "for-inf", mat: A, tipo: "num", fila: 0, pedida: 3, ver: { conFila: true, conCol: true, sumasOcultas: { f: [0], c: [] } }, viaja: { tipo: "f", i: 0 },
    rotulo: "Paso 2 · falta una suma", pregunta: "¿Cuál es la influencia de la formación?",
    tipicos: [{ resp: "2", retro: "Ese 2 es su columna: lo que la formación recibe." }, { resp: "1", retro: "Se suman las fuerzas de la fila: 0 + 3 + 0." }],
    bien: "Influencia 3: formación solo mueve la calidad, pero con fuerza 3." },
  { id: "cal-inf", mat: A, tipo: "num", fila: 2, col: 2, pedida: 3, ver: { conFila: true, conCol: true, sumasOcultas: { f: [2], c: [2] } }, viaja: { tipo: "f", i: 2 },
    rotulo: "Paso 3 · faltan fila y columna", pregunta: "¿Cuál es la influencia de la calidad?",
    tipicos: [{ resp: "6", retro: "Sumaste la columna: eso es lo que la calidad recibe." }],
    bien: "Influencia 3: la fila de la calidad, 0 + 0 + 3." },
  { id: "cal-dep", mat: A, tipo: "num", fila: 2, col: 2, pedida: 6, ver: { conFila: true, conCol: true, sumasOcultas: { f: [], c: [2] } }, viaja: { tipo: "c", i: 2 },
    rotulo: "Paso 3 · faltan fila y columna", pregunta: "¿Y la dependencia de la calidad?",
    tipicos: [{ resp: "3", retro: "Esa es su fila. La dependencia baja por la columna." }, { resp: "5", retro: "Casi: suma toda la columna, 3 + 2 + 0 + 1." }],
    bien: "Dependencia 6: casi todo el sistema empuja la calidad." },
  { id: "pri-inf", mat: B, tipo: "num", pedida: 3, ver: { conFila: true, conCol: true, sumasOcultas: { f: [0, 1, 2, 3], c: [0, 1, 2, 3] } }, viaja: { tipo: "f", i: 2 },
    rotulo: "Paso 4 · otra matriz, sin ayuda", pregunta: "¿Cuál es la influencia de la prima por calidad?",
    tipicos: [{ resp: "5", retro: "Sumaste la columna de la prima. La influencia va por la fila." }],
    bien: "Influencia 3: la prima mueve el secado (1) y el relevo (2)." },
  { id: "pri-dep", mat: B, tipo: "num", pedida: 5, ver: { conFila: true, conCol: true, sumasOcultas: { f: [0, 1, 3], c: [0, 1, 2, 3] } }, viaja: { tipo: "c", i: 2 },
    rotulo: "Paso 4 · otra matriz, sin ayuda", pregunta: "¿Y la dependencia de la prima por calidad?",
    tipicos: [{ resp: "3", retro: "Esa es la fila de la prima. Baja por su columna." }],
    bien: "Dependencia 5: el precio (2) y el secado (3) la empujan." },
];

export default function H02SumaLaMatriz({ pieza, terminar, onFallo }) {
  const id = pieza?.id ?? "pro-ve-h02-suma-la-matriz";
  const [empezado, setEmpezado] = useState(false);
  const ronda = useRonda(ITEMS.length, terminar);
  const [opc, setOpc] = useState(ITEMS[0].opciones);
  if (!empezado) {
    return (
      <Portada id={id} css={CSS_PH7} onEmpezar={() => { setOpc(barajar(ITEMS[0].opciones)); setEmpezado(true); }}
        escena={<Escena izq={{ id: "calculadora", alto: 62 }} mascota={<Gerente tamano={160} style={{ flex: "none", margin: "0 -4px" }} />} der={{ id: "mesa-conferencias", alto: 70 }} alto={206} />}
        papel={PAPEL_PF}
        contexto="La matriz del taller ya está llena. La gerente quiere saber qué variable mueve a las demás y cuál recibe más: dos sumas por variable."
        reto="Suma filas y columnas: halla influencia y dependencia." />
    );
  }
  const it = ITEMS[ronda.paso];
  const nuevaMat = ronda.paso === 4;
  const ocultas = ronda.resuelto ? { f: it.ver.sumasOcultas?.f.filter((x) => !(it.viaja?.tipo === "f" && x === it.viaja.i)) ?? [], c: it.ver.sumasOcultas?.c.filter((x) => !(it.viaja?.tipo === "c" && x === it.viaja.i)) ?? [] } : it.ver.sumasOcultas ?? { f: [], c: [] };
  const viaja = ronda.resuelto ? it.viaja : it.viajaAntes ?? null;
  const ayuda = ronda.paso < 4;
  return (
    <div className="of" data-pieza={id}>
      <style>{CSS_PF + CSS_PH7 + CSS_H02}</style>
      <Progreso total={ITEMS.length} resultados={ronda.resultados} />
      <p className="h02-paso" data-paso={ronda.paso}>{it.rotulo}</p>
      {nuevaMat && !ronda.resuelto && <p className="of-caso of-cae">Otra matriz del taller: precio, secado, prima por calidad y relevo.</p>}
      <div className="ph-escena h02-mesa">
        <div className="h02-quien"><Gato tamano={56} animo={ronda.resuelto ? "feliz" : "quieta"} />
          <p><b style={{ color: INF }}>Fila → influencia</b> (lo que hace). <b style={{ color: DEP }}>Columna → dependencia</b> (lo que recibe).</p></div>
        <Matriz key={it.id + (ronda.resuelto ? "-r" : "")} ids={it.mat.ids} m={it.mat.m} conFila conCol sumasOcultas={ocultas} viaja={viaja}
          filaVer={ayuda && it.fila != null && (it.viaja?.tipo !== "c") ? it.fila : null} colVer={ayuda && it.col != null && it.viaja?.tipo === "c" ? it.col : null} />
      </div>
      <h2 className="of-consigna">{it.pregunta}</h2>
      {it.tipo === "elige" ? (
        <EligeImagen opciones={opc} correcta={it.correcta} columnas={1} etiqueta="Qué mide la suma de la fila"
          onFallo={(x) => onFallo?.({ item: it.id, eleccion: x })} onResuelta={({ ok, eleccion }) => ronda.anotar(it.id, ok, eleccion)} />
      ) : (
        <PreguntaNumero key={it.id} pedida={it.pedida} tipicos={it.tipicos} conFraccion={false} etiqueta={it.pregunta} retroBien={it.bien}
          retroDistinto={it.mat === A ? "Revisa: suma solo las fuerzas de esa fila o columna." : "Ubica la prima: su fila va a la derecha, su columna hacia abajo."}
          onFallo={() => onFallo?.({ item: it.id })} onResuelta={({ ok, respuesta }) => ronda.anotar(it.id, ok, respuesta)} />
      )}
      {ronda.resuelto && ronda.ultimo && <div className="h02-cierre of-cae"><p>Prima por calidad: influye 3 y depende 5. Recibe más de lo que mueve.</p></div>}
      <BotonSeguir ronda={ronda} />
    </div>
  );
}

const CSS_H02 = `
.h02-paso { margin: 0; font: 700 12px/1.2 "Geist Mono", monospace; letter-spacing: .06em; text-transform: uppercase; color: #F2C14E; }
.h02-mesa { padding: 10px 8px 8px; display: grid; gap: 6px; }
.h02-quien { display: flex; align-items: center; gap: 8px; }
.h02-quien p { margin: 0; font: 600 13px/1.35 Geist, Inter, sans-serif; }
.h02-cierre { padding: 8px 10px; border-radius: 12px; background: #1B1E24; border: 1px solid #3A3F49; }
.h02-cierre p { margin: 0; font: 600 14px/1.35 Geist, Inter, sans-serif; }
.of[data-pieza^="pro-ve-h02"] .ph-cajones .ph-cajon { grid-template-columns: auto 1fr; grid-template-rows: auto; justify-items: start; align-items: center; text-align: left; gap: 10px; padding: 8px 10px; min-height: 0; }
`;
