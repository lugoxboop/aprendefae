/*
 * c1-des-h04 · ENTRE DOS TOPES (Gen) — D4 desigualdad doble. Medio, 25 FP.
 *
 * Ingenio: cada cuenta del debate de candidatos tiene un piso y un techo (cifras de
 * ejemplo): a < bx + c ≤ d. La desigualdad se muestra en TRES CAJAS sobre un atril, con
 * los dos signos en medio como fichas grandes. El analista elige la siguiente operación
 * (de tres); la buena se aplica a las tres cajas a la vez y, si es entre un negativo, las
 * dos fichas de signo GIRAN. Cuando x queda sola en el centro, escribe el intervalo.
 * Idea del plan (D4): se opera en las tres partes; con un negativo se invierten LOS DOS
 * signos. Distractores = errores del plan: operar solo en el centro, invertir solo un lado.
 * Progresión: solo restar → restar y dividir → sumar y dividir → con negativo → fracción
 * con negativo (y reordenar de menor a mayor al escribir).
 * Respaldo: ejemplo resuelto con pasos que el estudiante completa (Renkl y Atkinson, 2003,
 * «completion problems»); el giro de la ficha hace visible la regla (Mayer, señalización).
 */
import { useState } from "react";
import Formula from "../../../../src/mate/Formula.jsx";
import { BotonSeguir, CSS_C1H, CSS_DG, CSS_EA, CSS_OF, CSS_PR, Elige, Escena, Ilustrado, PAPEL, Portada, PreguntaConjunto, Progreso, RectaConjunto, RetroOF, Teo, barajar, pedidaDe, useRonda } from "./comun-hacer.jsx";

const CENTRO = { id: "centro", retro: "Solo en el centro no: las tres partes cambian juntas." };
export const CUENTAS = [
  { id: "d1", titulo: "Minutos de réplica", nota: "Cada réplica dura x + 3 minutos: más de 2 y a lo sumo 9.",
    inicio: ["2", "<", "x+3", "\\le", "9"], pedida: "(-1,6]", min: -3, max: 8, rot: [-3, -1, 0, 2, 4, 6, 8],
    pasos: [{ opciones: [{ id: "ok", texto: "Restar 3 en las tres partes", retro: "Bien: el 3 sale de las tres a la vez." }, { ...CENTRO, texto: "Restar 3 solo en el centro" }, { id: "sumar", texto: "Sumar 3 en las tres partes", retro: "Sumar 3 deja x + 6: hay que quitar el 3." }], fin: ["-1", "<", "x", "\\le", "6"] }],
    tipicos: [{ resp: "[-1,6]", retro: "−1 viene de «más de 2»: no se incluye, paréntesis." }, { resp: "(2,9]", retro: "Esos son los topes de x + 3; falta restar 3." }] },
  { id: "d2", titulo: "Presupuesto del set", nota: "El costo 2x + 3 (millones) debe ser mayor que −1 y a lo sumo 5.",
    inicio: ["-1", "<", "2x+3", "\\le", "5"], pedida: "(-2,1]", min: -4, max: 3, rot: [-4, -3, -2, -1, 0, 1, 2, 3],
    pasos: [
      { opciones: [{ id: "ok", texto: "Restar 3 en las tres partes", retro: "Bien: queda −4 < 2x ≤ 2." }, { ...CENTRO, texto: "Restar 3 solo en el centro" }, { id: "div", texto: "Dividir entre 2 primero, solo el 2x", retro: "Dividir solo el 2x deja el 3 sin dividir: falla." }], fin: ["-4", "<", "2x", "\\le", "2"] },
      { opciones: [{ id: "ok", texto: "Dividir entre 2 las tres partes", retro: "Bien: 2 es positivo, los signos se quedan." }, { ...CENTRO, texto: "Dividir entre 2 solo el centro" }, { id: "voltea", texto: "Dividir entre 2 y voltear los signos", retro: "2 es positivo: no se voltea nada." }], fin: ["-2", "<", "x", "\\le", "1"] },
    ],
    tipicos: [{ resp: "(-4,2]", retro: "Falta dividir las tres partes entre 2." }, { resp: "(-1/2,5/2]", retro: "El 3 se resta en las tres partes, no solo en el centro." }] },
  { id: "d3", titulo: "Asistentes por bloque", nota: "Un bloque recibe 3x − 2 personas (cientos): al menos 4 y menos de 13.",
    inicio: ["4", "\\le", "3x-2", "<", "13"], pedida: "[2,5)", min: 0, max: 7, rot: [0, 1, 2, 3, 4, 5, 6, 7],
    pasos: [
      { opciones: [{ id: "ok", texto: "Sumar 2 en las tres partes", retro: "Bien: queda 6 ≤ 3x < 15." }, { ...CENTRO, texto: "Sumar 2 solo en el centro" }, { id: "restar", texto: "Restar 2 en las tres partes", retro: "Restar 2 deja 3x − 4: el −2 se quita sumando." }], fin: ["6", "\\le", "3x", "<", "15"] },
      { opciones: [{ id: "ok", texto: "Dividir entre 3 las tres partes", retro: "Bien: queda 2 ≤ x < 5." }, { ...CENTRO, texto: "Dividir entre 3 solo el centro" }, { id: "voltea", texto: "Dividir entre 3 y voltear los signos", retro: "3 es positivo: los signos se quedan." }], fin: ["2", "\\le", "x", "<", "5"] },
    ],
    tipicos: [{ resp: "(2,5]", retro: "Los signos se conservan: ≤ junto al 2, < junto al 5." }] },
  { id: "d4", titulo: "Tiempo al aire", nota: "Una cuenta da 1 − 2x: mayor que −5 y a lo sumo 7.",
    inicio: ["-5", "<", "1-2x", "\\le", "7"], pedida: "[-3,3)", min: -5, max: 5, rot: [-5, -3, -1, 0, 1, 3, 5],
    pasos: [
      { opciones: [{ id: "ok", texto: "Restar 1 en las tres partes", retro: "Bien: queda −6 < −2x ≤ 6." }, { ...CENTRO, texto: "Restar 1 solo en el centro" }, { id: "div", texto: "Dividir entre −2 solo el −2x", retro: "Primero se quita el 1 de las tres partes." }], fin: ["-6", "<", "-2x", "\\le", "6"] },
      { opciones: [{ id: "ok", texto: "Dividir entre −2 y voltear los dos signos", retro: "Bien: entre un negativo giran los dos signos." }, { id: "sin", texto: "Dividir entre −2 sin voltear", retro: "Entre un negativo el orden se invierte: giran los signos." }, { id: "uno", texto: "Dividir entre −2 y voltear solo uno", retro: "Se voltean los dos signos, no uno solo." }], fin: ["3", ">", "x", "\\ge", "-3"], gira: true },
    ],
    tipicos: [{ resp: "(-3,3]", retro: "Al girar, ≥ quedó junto al −3: [−3, 3)." }, { resp: "(3,-3]", retro: "El menor va primero: de −3 a 3." }] },
  { id: "d5", titulo: "Reparto de cuñas", nota: "Un reparto da (4 − x)/2: al menos 0 y menos de 3.",
    inicio: ["0", "\\le", "\\tfrac{4-x}{2}", "<", "3"], pedida: "(-2,4]", min: -4, max: 6, rot: [-4, -2, 0, 2, 4, 6],
    pasos: [
      { opciones: [{ id: "ok", texto: "Multiplicar por 2 las tres partes", retro: "Bien: queda 0 ≤ 4 − x < 6." }, { ...CENTRO, texto: "Multiplicar por 2 solo el centro" }, { id: "restar", texto: "Restar 4 primero en las tres", retro: "El 4 está dentro de la fracción: primero quita el /2." }], fin: ["0", "\\le", "4-x", "<", "6"] },
      { opciones: [{ id: "ok", texto: "Restar 4 en las tres partes", retro: "Bien: queda −4 ≤ −x < 2." }, { ...CENTRO, texto: "Restar 4 solo en el centro" }, { id: "voltea", texto: "Restar 4 y voltear los signos", retro: "Restar nunca voltea: solo multiplicar o dividir por negativo." }], fin: ["-4", "\\le", "-x", "<", "2"] },
      { opciones: [{ id: "ok", texto: "Multiplicar por −1 y voltear los dos signos", retro: "Bien: queda 4 ≥ x > −2." }, { id: "sin", texto: "Multiplicar por −1 sin voltear", retro: "Por −1 el orden se invierte: giran los dos." }, { id: "uno", texto: "Multiplicar por −1 y voltear solo uno", retro: "Giran los dos signos, no uno." }], fin: ["4", "\\ge", "x", ">", "-2"], gira: true },
    ],
    tipicos: [{ resp: "[-2,4)", retro: "Al girar, ≥ quedó junto al 4: (−2, 4]." }, { resp: "(4,-2]", retro: "El menor va primero: de −2 a 4." }] },
];

const CSS = `
.h04-atril { position: relative; padding: 14px 6px 8px; border-radius: 16px; background: linear-gradient(180deg, #2a2216, #1b1711); border: 1.5px solid #6b5a33; }
.h04-fila { display: grid; grid-template-columns: minmax(0,1fr) auto minmax(0,1.5fr) auto minmax(0,1fr); gap: 4px; align-items: center; }
.h04-caja { min-height: 62px; border-radius: 12px; background: #F5EEDC; color: #1d1a14; display: grid; place-items: center; font-size: 21px; padding: 4px 2px; box-shadow: 0 3px 0 #b8a77d; }
.h04-caja[data-centro] { background: #E8F6FA; box-shadow: 0 3px 0 #8fc6d4; }
.h04-signo { width: 40px; height: 44px; border-radius: 10px; display: grid; place-items: center; background: #F2C14E; color: #1d1a14; font-size: 22px; font-weight: 800; box-shadow: 0 3px 0 #a7832e; }
.h04-signo[data-gira="1"] { animation: h04-gira .7s cubic-bezier(.3,.9,.4,1) both; }
@keyframes h04-gira { 0% { transform: rotateY(0); } 50% { transform: rotateY(90deg); background: #F592CF; } 100% { transform: rotateY(0); } }
.h04-rot { display: grid; grid-template-columns: minmax(0,1fr) auto minmax(0,1.5fr) auto minmax(0,1fr); gap: 4px; margin-top: 6px; font: 600 11px/1 "Geist Mono", monospace; color: #B6BBC5; text-align: center; letter-spacing: .05em; text-transform: uppercase; }
.h04-rot span:nth-child(2n) { width: 40px; }
.h04-paso { display: flex; align-items: center; gap: 8px; margin: 2px 0 0; }
@media (prefers-reduced-motion: reduce) { .h04-signo[data-gira="1"] { animation: none; } }
`;

function Atril({ estado, gira }) {
  const [a, s1, m, s2, b] = estado;
  return (
    <div className="h04-atril" data-escena>
      <div className="h04-fila" aria-label={`Desigualdad: ${a} ${s1} ${m} ${s2} ${b}`} role="img">
        <div className="h04-caja of-cae" key={"a" + a}><Formula tex={a} /></div>
        <div className="h04-signo" data-gira={gira ? "1" : undefined} key={"s1" + s1}><Formula tex={s1} /></div>
        <div className="h04-caja of-cae" data-centro key={"m" + m}><Formula tex={m} /></div>
        <div className="h04-signo" data-gira={gira ? "1" : undefined} key={"s2" + s2}><Formula tex={s2} /></div>
        <div className="h04-caja of-cae" key={"b" + b}><Formula tex={b} /></div>
      </div>
      <div className="h04-rot" aria-hidden="true"><span>izquierda</span><span /><span>centro</span><span /><span>derecha</span></div>
    </div>
  );
}

export default function H04DosTopes({ pieza, terminar, onFallo }) {
  const id = pieza?.id ?? "c1-des-h04-dos-topes";
  const [empezado, setEmpezado] = useState(false);
  const ronda = useRonda(CUENTAS.length, terminar);
  const c = CUENTAS[ronda.paso];
  const [paso, setPaso] = useState(0);
  const [limpio, setLimpio] = useState(true);
  const [opciones] = useState(() => CUENTAS.map((q) => q.pasos.map((p) => barajar(p.opciones))));

  if (!empezado) {
    return (
      <Portada id={id} css={CSS_EA + CSS_PR + CSS_DG + CSS_C1H + CSS} onEmpezar={() => setEmpezado(true)}
        escena={<Escena izq={{ id: "tarima-microfonos", alto: 80 }} mascota={<Teo tamano={160} style={{ flex: "none", margin: "0 -4px" }} />} der={{ id: "reloj-pared", alto: 84 }} alto={214} />}
        papel={PAPEL}
        contexto="El debate de candidatos tiene cuentas con piso y techo a la vez (cifras de ejemplo). Son tres partes que se mueven juntas."
        reto="Elige cada operación hasta dejar x sola y escribe el intervalo." />
    );
  }

  const estado = paso === 0 ? c.inicio : c.pasos[paso - 1].fin;
  const gira = paso > 0 && c.pasos[paso - 1].gira;
  const listo = paso === c.pasos.length;
  function seguir() { setPaso(0); setLimpio(true); ronda.seguir(); }

  return (
    <div className="of" data-pieza={id}>
      <style>{CSS_OF}{CSS_EA}{CSS_PR}{CSS_DG}{CSS_C1H}{CSS}</style>
      <Progreso total={CUENTAS.length} resultados={ronda.resultados} />
      <Escena mascota={<Teo tamano={100} animo={ronda.resuelto ? "feliz" : "tranquila"} style={{ flex: "none" }} />} der={{ id: "reloj-pared", alto: 50, abajo: 26 }} alto={124} style={{ justifyContent: "flex-start" }}>
        <div style={{ paddingBottom: 30, minWidth: 0, flex: 1 }}>
          <p className="of-rotulo">Cuenta {ronda.paso + 1} · {c.titulo}</p>
          <p className="of-texto" style={{ fontSize: 14, marginTop: 4, lineHeight: 1.35 }}>{c.nota}</p>
        </div>
      </Escena>
      <Atril estado={estado} gira={gira} />
      {!listo && (
        <>
          <div className="h04-paso"><Ilustrado id="megafono" alto={34} /><h2 className="of-consigna" style={{ margin: 0 }}>Paso {paso + 1}: ¿qué operación sigue?</h2></div>
          <Elige key={c.id + paso} opciones={opciones[ronda.paso][paso]} correcta="ok" etiqueta={`Operación del paso ${paso + 1}`}
            onFallo={() => { setLimpio(false); onFallo?.({ item: c.id }); }}
            onResuelta={() => setTimeout(() => setPaso((p) => p + 1), 900)} />
        </>
      )}
      {listo && !ronda.resuelto && (
        <>
          <RetroOF estado="bien">{gira ? "x quedó sola; los signos giraron. Escribe de menor a mayor." : "x quedó sola en el centro."}</RetroOF>
          <h2 className="of-consigna">Escribe el conjunto en notación de intervalo.</h2>
          <PreguntaConjunto key={"q" + c.id} pedida={c.pedida} tipicos={c.tipicos} soloIntervalo etiqueta="El intervalo"
            retroBien="Las tres partes se movieron juntas."
            onFallo={() => { setLimpio(false); onFallo?.({ item: c.id }); }}
            onResuelta={({ ok, respuesta }) => ronda.anotar(c.id, ok && limpio, respuesta)} />
        </>
      )}
      {ronda.resuelto && (
        <div className="dg-pizarra of-cae"><RectaConjunto min={c.min} max={c.max} rotulos={c.rot} partes={pedidaDe(c.pedida)} /></div>
      )}
      <BotonSeguir ronda={{ ...ronda, seguir }} />
    </div>
  );
}
