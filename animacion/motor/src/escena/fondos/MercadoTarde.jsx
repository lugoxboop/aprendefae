/*
 * Fondo reutilizable «Mercado al atardecer» en 5 capas (cielo, lejos, mercado, calle,
 * primer plano). Cada capa va en <Capa p={...}>; las dos pieles lo saben dibujar.
 * Necesita en el <svg> los defs #cielo (degradado) y #desenfoque: <DefsMercado/>.
 */
import React from "react";
import { GRAFITO } from "../../pieles/piel.jsx";
import { TINTA } from "../../rig/especies.js";
import { ANCHO, ALTO } from "../componentes.jsx";

export const DefsMercado = () => (
  <defs>
    <linearGradient id="cielo" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stopColor="#FF9F7A" /><stop offset="0.55" stopColor="#FFC98F" /><stop offset="1" stopColor="#FFE7B8" />
    </linearGradient>
    <filter id="desenfoque"><feGaussianBlur stdDeviation="7" /></filter>
  </defs>
);

/* ───────── fondo ───────── */
export function Cielo({ t }) {
  return (
    <g>
      <rect x={-600} y={-600} width={ANCHO + 1200} height={ALTO + 1200} fill="url(#cielo)" />
      <circle cx={760} cy={620} r={150} fill="#FFF1C9" opacity={0.9} />
      <circle cx={760} cy={620} r={230} fill="#FFF1C9" opacity={0.25} />
      {[[120, 360, 1], [520, 240, 0.8], [960, 420, 1.1]].map(([x, y, s], i) => (
        <g key={i} transform={`translate(${x + Math.sin(t * 0.2 + i) * 14} ${y}) scale(${s})`} opacity={0.85}>
          <ellipse cx={0} cy={0} rx={110} ry={42} fill="#FFF5E6" /><ellipse cx={-50} cy={-24} rx={60} ry={44} fill="#FFF5E6" /><ellipse cx={40} cy={-30} rx={70} ry={52} fill="#FFF5E6" />
        </g>
      ))}
    </g>
  );
}

export function Lejos({ cuaderno }) {
  const c1 = cuaderno ? "#C9D3E6" : "#E7A79A", c2 = cuaderno ? "#B7C4DD" : "#D98E8A";
  const st = cuaderno ? { stroke: GRAFITO, strokeWidth: 5, fillOpacity: 0.5, filter: "url(#lapiz-tiembla)" } : {};
  return (
    <g>
      <path d="M -500 1000 Q -200 760 120 930 Q 380 700 660 900 Q 900 760 1200 880 Q 1400 820 1600 900 L 1600 1700 L -500 1700 Z" fill={c1} {...st} />
      {/* ciudad: edificios bajos con ventanas */}
      {[[-120, 160, 300], [70, 120, 380], [210, 150, 260], [390, 110, 420], [520, 170, 300], [720, 130, 360], [880, 160, 280], [1060, 120, 400], [1200, 150, 300]].map(([x, w, h], i) => (
        <g key={i}>
          <rect x={x} y={1150 - h} width={w} height={h + 400} fill={c2} {...st} />
          {!cuaderno && Array.from({ length: Math.floor(h / 70) }, (_, j) => <rect key={j} x={x + w * 0.3} y={1150 - h + 30 + j * 70} width={w * 0.4} height={26} rx={4} fill="#FFE2A8" opacity={0.55} />)}
        </g>
      ))}
    </g>
  );
}

export function Mercado({ t, cuaderno }) {
  const lapiz = cuaderno ? { filter: "url(#lapiz-tiembla)" } : {};
  const tinta = cuaderno ? GRAFITO : TINTA;
  const puestos = [[-260, "#3E7CC9"], [140, "#2EAD6B"], [540, "#E5533D"], [940, "#9B5DE5"], [1340, "#F2A541"]];
  return (
    <g {...lapiz}>
      {puestos.map(([x, color], i) => (
        <g key={i} transform={`translate(${x} 0)`}>
          <rect x={-150} y={1060} width={300} height={330} fill={cuaderno ? "#F3EBDD" : "#C9925E"} stroke={tinta} strokeWidth={9} />
          <rect x={-130} y={1180} width={260} height={30} fill={cuaderno ? "#E6DAC6" : "#A8743F"} stroke={tinta} strokeWidth={6} />
          {/* toldo a rayas, con su ondita */}
          <path d="M -190 1060 L 190 1060 L 170 960 L -170 960 Z" fill="#FFF6E5" stroke={tinta} strokeWidth={9} strokeLinejoin="round" />
          {[-150, -75, 0, 75].map((dx) => <path key={dx} d={`M ${dx - 20} 960 L ${dx + 18} 960 L ${dx + 37 * 1.05} 1060 L ${dx - 2} 1060 Z`} fill={color} opacity={0.9} />)}
          <path d={Array.from({ length: 8 }, (_, k) => `${k ? "" : "M -190 1060 "}Q ${-190 + k * 47.5 + 23.75} ${1100} ${-190 + (k + 1) * 47.5} 1060`).join(" ")} fill={color} stroke={tinta} strokeWidth={8} />
          {/* frutas y frascos */}
          {[-90, -30, 30, 90].map((dx, k) => <circle key={k} cx={dx} cy={1168} r={22} fill={["#F2A541", "#E5533D", "#9BD15A", "#FFD23F"][(k + i) % 4]} stroke={tinta} strokeWidth={6} />)}
        </g>
      ))}
      {/* banderines (papel picado) que se mecen con el viento */}
      <path d="M -400 830 Q 540 930 1500 830" fill="none" stroke={tinta} strokeWidth={6} />
      {Array.from({ length: 22 }, (_, i) => {
        const x = -360 + i * 85, y = 830 + 100 * (1 - Math.pow((x - 540) / 950, 2)) - 2;
        const mece = Math.sin(t * 2.4 + i * 0.7) * 7;
        return <path key={i} transform={`rotate(${mece} ${x} ${y})`} d={`M ${x - 30} ${y} L ${x + 30} ${y} L ${x + 30} ${y + 62} L ${x} ${y + 48} L ${x - 30} ${y + 62} Z`} fill={["#E5533D", "#FFD23F", "#2EAD6B", "#3E7CC9", "#F28AB2"][i % 5]} stroke={tinta} strokeWidth={5} />;
      })}
    </g>
  );
}

export function Calle({ cuaderno }) {
  const tinta = cuaderno ? GRAFITO : TINTA;
  return (
    <g>
      <rect x={-800} y={1380} width={ANCHO + 1600} height={1200} fill={cuaderno ? "#F6F0E2" : "#E9C79B"} />
      <rect x={-800} y={1380} width={ANCHO + 1600} height={26} fill={cuaderno ? "#E0D6C2" : "#CFA472"} />
      {Array.from({ length: 16 }, (_, i) => <line key={i} x1={-700 + i * 190} y1={1406} x2={-1100 + i * 260} y2={2600} stroke={tinta} strokeOpacity={0.12} strokeWidth={6} />)}
      {[1500, 1660, 1860].map((y) => <line key={y} x1={-800} x2={ANCHO + 800} y1={y} y2={y} stroke={tinta} strokeOpacity={0.1} strokeWidth={6} />)}
    </g>
  );
}

export function PrimerPlano({ cuaderno }) {
  return (
    <g filter={cuaderno ? undefined : "url(#desenfoque)"} opacity={0.95}>
      {/* matera con planta a la izquierda y farol a la derecha */}
      <path d="M -120 2050 L 150 2050 L 120 1830 L -90 1830 Z" fill="#B65F3C" stroke={TINTA} strokeWidth={10} />
      {[[-40, 1600, -20], [30, 1560, 10], [90, 1640, 30], [-90, 1680, -40]].map(([x, y, a], i) => <ellipse key={i} cx={x} cy={y} rx={50} ry={150} transform={`rotate(${a} ${x} ${y + 140})`} fill="#3E8E4F" stroke={TINTA} strokeWidth={9} />)}
      <rect x={1130} y={900} width={36} height={1300} fill="#3A3330" />
      <rect x={1090} y={840} width={116} height={110} rx={20} fill="#FFE59E" stroke="#3A3330" strokeWidth={14} />
    </g>
  );
}

