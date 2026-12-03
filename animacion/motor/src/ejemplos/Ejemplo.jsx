/*
 * Un ejemplo de 3 s por cada pieza del motor (lo pide el encargo: cada pieza documentada
 * con su ejemplo). `npm run ejemplos` los renderiza a /mnt/project-files/animacion/ejemplos/.
 *
 *   lineal-vs-arco   lo que el motor prohíbe (izq.) frente a lo que hace solo (der.)
 *   aplastar         saltos con aplastar y estirar que conservan el volumen
 *   secundario       respiración, parpadeo y orejas con muelle, sin pedir nada
 *   superposicion    cambio de pose: cuerpo, cabeza y brazos llegan a destiempo
 *   mirada           actuación con la mirada y parpadeo en el cambio
 *   expresiones      las 8 expresiones
 *   bocas            las 6 bocas y la boca que habla
 *   capas            cámara sobre 5 capas a distinta velocidad (parallax)
 *   comic            golpe, signos, polvo, líneas de velocidad, emanata, Zz, confeti
 *   cuaderno         el MISMO movimiento de «superposicion» en la piel «Cuaderno vivo»
 */
import React, { useMemo } from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import "@fontsource/sora/700.css";
import "@fontsource/sora/800.css";
import "@fontsource/caveat/700.css";
import { crearPersonaje } from "../rig/personaje.js";
import { NOMBRES_EXPRESIONES, NOMBRES_BOCAS } from "../rig/expresiones.js";
import { Personaje } from "../pieles/Personaje.jsx";
import { Piel, DefsPiel, tiempoDePiel } from "../pieles/piel.jsx";
import { crearCamara } from "../escena/camara.js";
import { Capa, HojaCuaderno, Golpe, Signo, Polvo, Velocidad, Zz, Emanata, Confeti, Destello } from "../escena/componentes.jsx";
import { DefsMercado, Cielo, Lejos, Mercado, Calle, PrimerPlano } from "../escena/fondos/MercadoTarde.jsx";
import { TINTA } from "../rig/especies.js";

import { EJEMPLOS } from "./lista.js";
export { EJEMPLOS };
const LADO = 1080;
const TITULOS = {
  "lineal-vs-arco": ["Prohibido: lineal", "El motor: arco + anticipación + rebote"],
  aplastar: ["Aplastar y estirar", "sx · sy = 1 siempre"],
  secundario: ["Movimiento secundario", "respira, parpadea, orejas con muelle"],
  superposicion: ["Superposición", "cuerpo → cabeza → brazos, a destiempo"],
  mirada: ["Actuación con la mirada", "la pupila llega primero, la cabeza después"],
  expresiones: ["8 expresiones", ""],
  bocas: ["6 bocas", "y la boca que habla con la voz"],
  capas: ["5 capas de profundidad", "cada una a su velocidad (parallax)"],
  comic: ["Efectos de cómic", "golpe, signos, polvo, velocidad, Zz, confeti"],
  cuaderno: ["Piel «Cuaderno vivo»", "el mismo movimiento, a 12 cps y en lápiz"],
};

function arma(pieza) {
  const base = { id: "ej-" + pieza, variante: "hamster-gorra", semilla: 5, escala: 0.62, camino: [{ t: 0, x: 540, y: 940 }] };
  switch (pieza) {
    case "lineal-vs-arco":
      return crearPersonaje({ ...base, escala: 0.4, camino: [{ t: 0, x: 640, y: 900 }, { t: 0.4, x: 640, y: 900 }, { t: 1.4, x: 900, y: 900 }, { t: 2.1, x: 900, y: 900 }, { t: 2.9, x: 640, y: 900 }],
        poses: [{ t: 0, pose: "parado" }, { t: 0.3, pose: "correr", trans: 0.12 }, { t: 1.4, pose: "parado" }, { t: 2.0, pose: "correr" }, { t: 2.9, pose: "parado" }], mira: [{ t: 0, lado: 1 }, { t: 2.0, lado: -1 }] });
    case "aplastar":
      return crearPersonaje({ ...base, poses: [{ t: 0, pose: "parado" }, { t: 0.3, pose: "saltar", trans: 0.05 }, { t: 1.6, pose: "saltar", trans: 0.05 }] });
    case "secundario":
      return crearPersonaje({ ...base, escala: 1.25, camino: [{ t: 0, x: 540, y: 1600 }], poses: [{ t: 0, pose: "parado" }], miradas: [{ t: 0, x: 0, y: 0 }, { t: 1.1, x: 0.8, y: -0.2 }, { t: 2.2, x: -0.6, y: 0.1 }] });
    case "superposicion":
    case "cuaderno":
      return crearPersonaje({ ...base, poses: [{ t: 0, pose: "parado" }, { t: 0.5, pose: "celebrar", trans: 0.35 }, { t: 1.6, pose: "senalar", trans: 0.35 }, { t: 2.5, pose: "pensar", trans: 0.35 }] });
    case "mirada":
      return crearPersonaje({ ...base, escala: 1.1, camino: [{ t: 0, x: 540, y: 1480 }], poses: [{ t: 0, pose: "parado" }],
        miradas: [{ t: 0, x: 0, y: 0 }, { t: 0.5, x: -0.9, y: -0.3 }, { t: 1.2, x: 0.9, y: -0.3 }, { t: 1.9, x: 0, y: 0.6 }, { t: 2.5, x: 0, y: 0 }],
        caras: [{ t: 0, exp: "tranquila" }, { t: 0.5, exp: "pensativa" }, { t: 1.2, exp: "sorpresa" }, { t: 1.9, exp: "triste" }, { t: 2.5, exp: "feliz" }] });
    case "expresiones":
      return crearPersonaje({ ...base, escala: 1.25, camino: [{ t: 0, x: 540, y: 1600 }], caras: NOMBRES_EXPRESIONES.map((exp, i) => ({ t: i * 0.37, exp })) });
    case "bocas":
      return crearPersonaje({ ...base, escala: 1.25, camino: [{ t: 0, x: 540, y: 1600 }], caras: NOMBRES_BOCAS.map((boca, i) => ({ t: i * 0.36, exp: "tranquila", boca })),
        habla: [{ ini: 2.2, fin: 2.45 }, { ini: 2.5, fin: 2.8 }, { ini: 2.85, fin: 3 }] });
    case "capas":
      return crearPersonaje({ ...base, escala: 0.5, camino: [{ t: 0, x: 300, y: 1560 }, { t: 3, x: 800, y: 1560 }], poses: [{ t: 0, pose: "caminar" }] });
    case "comic":
      return crearPersonaje({ ...base, escala: 0.55, poses: [{ t: 0, pose: "parado" }, { t: 0.3, pose: "sorprenderse", trans: 0.05 }, { t: 1.4, pose: "caer", trans: 0.06 }, { t: 2.3, pose: "celebrar" }],
        caras: [{ t: 0, exp: "tranquila" }, { t: 0.3, exp: "sorpresa" }, { t: 1.4, exp: "susto" }, { t: 2.3, exp: "risa" }] });
    default:
      throw new Error("ejemplo desconocido " + pieza);
  }
}

export function Ejemplo({ pieza = "superposicion" }) {
  const frame = useCurrentFrame();
  const piel = pieza === "cuaderno" ? "cuaderno" : "chibi";
  const t = tiempoDePiel(piel, frame / 30);
  const pj = useMemo(() => arma(pieza), [pieza]);
  const e = pj(t);
  const cam = useMemo(() => crearCamara(pieza === "capas" ? [{ t: 0, x: 260, y: 1150, zoom: 1.05 }, { t: 3, x: 820, y: 1150, zoom: 1.05 }] : [{ t: 0, x: 540, y: 540, zoom: 1 }], { deriva: 0 }), [pieza]);
  const c = cam(t);
  const [titulo, sub] = TITULOS[pieza];
  const nombreActual = pieza === "expresiones" ? NOMBRES_EXPRESIONES[Math.min(7, Math.floor(t / 0.37))] : pieza === "bocas" ? (t > 2.15 ? "habla" : NOMBRES_BOCAS[Math.min(5, Math.floor(t / 0.36))]) : null;
  // el fantasma lineal (solo para mostrar lo que el motor NO deja hacer con un personaje)
  const fantasmaX = 140 + 260 * Math.min(1, Math.max(0, (t - 0.4) / 1.0)) - 260 * Math.min(1, Math.max(0, (t - 2.1) / 0.8));
  return (
    <Piel.Provider value={{ nombre: piel, cuadro: frame }}>
      <AbsoluteFill style={{ background: piel === "cuaderno" ? "#FBF8EF" : "#FFF3DE" }}>
        <svg width={LADO} height={LADO} style={{ position: "absolute", inset: 0 }}>
          <DefsPiel cuadro={frame} />
          <DefsMercado />
          {pieza === "capas" ? (
            <g transform="translate(0 -420)">
              <Capa cam={c} p={0.08}><Cielo t={t} /></Capa>
              <Capa cam={c} p={0.3}><Lejos /></Capa>
              <Capa cam={c} p={0.6}><Mercado t={t} /></Capa>
              <Capa cam={c} p={1}><Calle /><Personaje estado={e} /></Capa>
              <Capa cam={c} p={1.35}><PrimerPlano /></Capa>
            </g>
          ) : piel === "cuaderno" ? (
            <HojaCuaderno />
          ) : (
            <rect y={900} width={LADO} height={200} fill="#F1DDBA" />
          )}
          {pieza === "lineal-vs-arco" && (
            <g>
              <line x1={540} y1={180} x2={540} y2={1000} stroke={TINTA} strokeWidth={4} strokeDasharray="14 12" opacity={0.4} />
              <g opacity={0.55}><Personaje estado={{ ...e, x: fantasmaX, y: 900, cuerpo: { x: 0, y: 0, giro: 0, escX: 1, escY: 1 }, cabeza: { giro: 0, x: 0, y: 0, vuelta: 0 }, brazoI: 10, brazoD: 10, pieI: 0, pieD: 0, piernaI: 0, piernaD: 0, orejaI: 0, orejaD: 0, cola: 0, cara: { ...e.cara, parpadeo: 0, extras: [] } }} /></g>
              {Array.from({ length: 24 }, (_, i) => { const tt = (i / 24) * 3; const p = pj.trayecto(tt); return <circle key={i} cx={p.x} cy={p.y - 300} r={7} fill="#2EAD6B" opacity={tt < t ? 0.9 : 0.15} />; })}
              {Array.from({ length: 12 }, (_, i) => <circle key={"l" + i} cx={140 + i * 22} cy={600} r={7} fill="#E5533D" opacity={0.5} />)}
            </g>
          )}
          {pieza !== "capas" && <Personaje estado={e} dibuja={pieza === "cuaderno" ? Math.min(1, t / 0.9) : 1} />}
          {pieza === "comic" && (
            <g>
              <Signo t={t} ini={0.3} x={720} y={300} signo="!" />
              <Emanata t={t} ini={0.32} x={540} y={560} r={260} />
              <Golpe t={t} ini={1.6} x={760} y={420} texto="¡PUM!" tam={0.8} />
              <Polvo t={t} ini={1.62} x={540} y={930} ancho={1.4} />
              <Velocidad t={t} ini={1.3} fin={1.6} x={420} y={700} dir={-1} />
              <Zz t={t} x={700} y={330} />
              <Confeti t={t} ini={2.3} x={540} y={500} />
              <Destello t={t} ini={1.6} dur={0.2} fuerza={0.5} />
            </g>
          )}
        </svg>
        <div style={{ position: "absolute", top: 34, left: 40, right: 40, fontFamily: piel === "cuaderno" ? "Caveat" : "Sora", color: "#231A14" }}>
          <div style={{ fontSize: piel === "cuaderno" ? 74 : 56, fontWeight: 800 }}>{titulo}</div>
          <div style={{ fontSize: piel === "cuaderno" ? 46 : 34, fontWeight: 700, opacity: 0.75 }}>{sub}</div>
          {pieza === "lineal-vs-arco" && <div style={{ display: "flex", justifyContent: "space-between", marginTop: 20, fontSize: 32, fontWeight: 800 }}><span style={{ color: "#C0392B" }}>✗ lineal (rechazado)</span><span style={{ color: "#1E8A52" }}>✓ el motor</span></div>}
        </div>
        {nombreActual && <div style={{ position: "absolute", bottom: 40, left: 0, right: 0, textAlign: "center", fontFamily: "Sora", fontWeight: 800, fontSize: 64, color: "#231A14" }}>{nombreActual}</div>}
      </AbsoluteFill>
    </Piel.Provider>
  );
}
