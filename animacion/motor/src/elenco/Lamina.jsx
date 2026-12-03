/*
 * Láminas del elenco: las 12 poses, las 8 expresiones y las 6 bocas de cada especie,
 * dibujadas por el motor (no son imágenes sueltas: si el rig cambia, la lámina cambia).
 * Se renderizan con `npm run elenco` a animacion/elenco/<especie>-<tipo>.png
 */
import React, { useMemo } from "react";
import { AbsoluteFill, useCurrentFrame, useVideoConfig } from "remotion";
import { crearPersonaje } from "../rig/personaje.js";
import { NOMBRES_POSES, ETIQUETA_POSE } from "../rig/poses.js";
import { NOMBRES_EXPRESIONES, NOMBRES_BOCAS } from "../rig/expresiones.js";
import { Personaje } from "../pieles/Personaje.jsx";
import { Piel, DefsPiel, tiempoDePiel } from "../pieles/piel.jsx";
import "@fontsource/sora/700.css";

export function Lamina({ variante = "hamster-gorra", tipo = "poses", piel = "chibi", instante = 0.6 }) {
  const frame = useCurrentFrame();
  const { fps, width, height } = useVideoConfig();
  const lista = tipo === "poses" ? NOMBRES_POSES : tipo === "caras" ? NOMBRES_EXPRESIONES : NOMBRES_BOCAS;
  const cols = 4, filas = Math.ceil(lista.length / cols);
  const cw = width / cols, ch = (height - 120) / filas;
  const esc = tipo === "poses" ? ch / 1500 : (ch * 0.64) / 600;
  const pjs = useMemo(() => lista.map((n, i) => crearPersonaje({
    id: `${variante}-${n}`, variante, semilla: i + 1, escala: esc,
    camino: [{ t: 0, x: (i % cols) * cw + cw / 2, y: 120 + Math.floor(i / cols) * ch + (tipo === "poses" ? ch * 0.84 : 1090 * esc) }],
    poses: [{ t: 0, pose: tipo === "poses" ? n : "parado" }],
    caras: tipo === "caras" ? [{ t: 0, exp: n }] : tipo === "bocas" ? [{ t: 0, exp: "tranquila", boca: n }] : [{ t: 0, exp: "tranquila" }],
  })), [variante, tipo]);
  const t = tiempoDePiel(piel, instante + frame / fps);
  return (
    <Piel.Provider value={{ nombre: piel, cuadro: frame }}>
      <AbsoluteFill style={{ background: piel === "cuaderno" ? "#FBF8EF" : "#FFF7E8", fontFamily: "Sora" }}>
        <div style={{ position: "absolute", top: 30, left: 40, fontSize: 46, fontWeight: 700, color: "#231A14" }}>{variante} · {tipo}</div>
        <svg width={width} height={height} style={{ position: "absolute", inset: 0 }}>
          <DefsPiel cuadro={frame} />
          {lista.map((n, i) => (
            <g key={n}>
              <rect x={(i % cols) * cw + 10} y={120 + Math.floor(i / cols) * ch + 10} width={cw - 20} height={ch - 20} rx={24} fill="#fff" opacity={0.6} />
              <text x={(i % cols) * cw + cw / 2} y={120 + Math.floor(i / cols) * ch + ch - 24} textAnchor="middle" fontSize={34} fontWeight={700} fill="#5A4A3C">{ETIQUETA_POSE[n] || n}</text>
            </g>
          ))}
          {pjs.map((p, i) => {
            if (tipo === "poses") return <Personaje key={i} estado={p(t)} />;
            // en «caras» y «bocas» la cabeza llena la celda (el cuerpo se recorta)
            const x0 = (i % cols) * cw + 10, y0 = 120 + Math.floor(i / cols) * ch + 10;
            return (
              <g key={i}>
                <defs><clipPath id={`celda${i}`}><rect x={x0} y={y0} width={cw - 20} height={ch - 70} rx={24} /></clipPath></defs>
                <g clipPath={`url(#celda${i})`}><Personaje estado={p(t)} sombra={false} /></g>
              </g>
            );
          })}
        </svg>
      </AbsoluteFill>
    </Piel.Provider>
  );
}
