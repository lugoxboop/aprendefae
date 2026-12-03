/*
 * Las PIELES dibujan las mismas formas con el mismo movimiento. El motor no sabe de pieles:
 * la escena dice cuál usa y cada componente pregunta aquí cómo trazar.
 *
 *   chibi     → la de Jane: contorno grueso por unión (sin líneas por dentro), colores planos,
 *               brillo en los ojos. Movimiento a 30 cps.
 *   cuaderno  → la de Nino, «Cuaderno vivo»: hoja de cuaderno, trazo de grafito que tiembla
 *               (se re-siembra 12 veces por segundo), relleno de lápiz de color con trama y
 *               trazos que se dibujan solos. El movimiento se muestrea a 12 cps (animación «en dos»).
 */
import React, { createContext, useContext, useId } from "react";
import { TINTA } from "../rig/especies.js";

export const PIELES = ["chibi", "cuaderno"];
export const Piel = createContext({ nombre: "chibi", cuadro: 0 });
export const usePiel = () => useContext(Piel);

/* cps de muestreo del movimiento de cada piel */
export const CPS_PIEL = { chibi: 30, cuaderno: 12 };
export const tiempoDePiel = (piel, t) => (piel === "cuaderno" ? Math.floor(t * 12) / 12 : t);

export const GRAFITO = "#3B3936";
export const useUid = (pref = "u") => pref + useId().replace(/[^a-zA-Z0-9]/g, "");

/*
 * Una pieza: bases (silueta con contorno), marcas (manchas interiores) y líneas.
 *   colores: paleta de la especie; colorBase: nombre del color de la silueta
 *   L: grosor del contorno en unidades del personaje
 *   dibuja: 0..1 para que el trazo aparezca dibujándose (las dos pieles lo saben hacer)
 */
export function Pieza({ base = [], marcas = [], lineas = [], colores, colorBase = "pelo", relleno, L = 13, dibuja = 1, gruesa }) {
  const { nombre } = usePiel();
  const uid = useUid("pz");
  const fill = relleno || colores[colorBase] || colorBase;
  const clip = marcas.length ? `url(#${uid})` : undefined;
  const dash = dibuja < 1 ? { pathLength: 1, strokeDasharray: 1, strokeDashoffset: 1 - dibuja } : {};
  const opRelleno = dibuja < 1 ? Math.max(0, (dibuja - 0.55) / 0.45) : 1;

  if (gruesa) {
    // pieza que es solo un trazo grueso (colas de gato y perro)
    return (
      <g>
        <path d={base[0]} fill="none" stroke={nombre === "cuaderno" ? GRAFITO : TINTA} strokeWidth={gruesa + L * 2} strokeLinecap="round" strokeLinejoin="round" {...dash} />
        <path d={base[0]} fill="none" stroke={fill} strokeWidth={gruesa} strokeLinecap="round" strokeLinejoin="round" opacity={opRelleno} />
      </g>
    );
  }

  if (nombre === "cuaderno") {
    return (
      <g>
        <defs>{marcas.length > 0 && <clipPath id={uid}>{base.map((d, i) => <path key={i} d={d} />)}</clipPath>}</defs>
        <g opacity={opRelleno}>
          {base.map((d, i) => <path key={i} d={d} fill={fill} fillOpacity={0.78} />)}
          <g clipPath={clip}>{marcas.map((m, i) => <path key={i} d={m.d} fill={colores[m.color] || m.color} fillOpacity={0.85} />)}</g>
          {base.map((d, i) => <path key={"t" + i} d={d} fill="url(#trama-lapiz)" />)}
        </g>
        {lineas.map((l, i) => <path key={"l" + i} d={l.d} fill="none" stroke={GRAFITO} strokeWidth={(l.ancho || 12) * 0.7} strokeLinecap="round" {...dash} />)}
        {base.map((d, i) => (
          <path key={"c" + i} d={d} fill="none" stroke={GRAFITO} strokeWidth={L * 0.75} strokeLinecap="round" strokeLinejoin="round" filter="url(#lapiz-tiembla)" {...dash} />
        ))}
      </g>
    );
  }

  // chibi: contorno por unión → primero todos los trazos gruesos, después los rellenos
  return (
    <g>
      <defs>{marcas.length > 0 && <clipPath id={uid}>{base.map((d, i) => <path key={i} d={d} />)}</clipPath>}</defs>
      {base.map((d, i) => <path key={"c" + i} d={d} fill="none" stroke={TINTA} strokeWidth={L * 2} strokeLinejoin="round" strokeLinecap="round" {...dash} />)}
      <g opacity={opRelleno}>
        {base.map((d, i) => <path key={i} d={d} fill={fill} />)}
        <g clipPath={clip}>{marcas.map((m, i) => <path key={i} d={m.d} fill={colores[m.color] || m.color} />)}</g>
      </g>
      {lineas.map((l, i) => <path key={"l" + i} d={l.d} fill="none" stroke={colores[l.color] || l.color || TINTA} strokeWidth={l.ancho || 12} strokeLinecap="round" opacity={opRelleno} />)}
    </g>
  );
}

/* Filtros y tramas que la piel cuaderno necesita una vez por cuadro (van en el <svg> raíz). */
export function DefsPiel({ cuadro = 0 }) {
  const { nombre } = usePiel();
  if (nombre !== "cuaderno") return null;
  const semilla = Math.floor(cuadro / 2.5) % 7; // 12 veces por segundo: el trazo «hierve»
  return (
    <defs>
      <filter id="lapiz-tiembla" x="-10%" y="-10%" width="120%" height="120%">
        <feTurbulence type="fractalNoise" baseFrequency="0.035" numOctaves="2" seed={semilla} result="r" />
        <feDisplacementMap in="SourceGraphic" in2="r" scale="9" xChannelSelector="R" yChannelSelector="G" />
      </filter>
      <pattern id="trama-lapiz" width="22" height="22" patternUnits="userSpaceOnUse" patternTransform={`rotate(${38 + semilla})`}>
        <line x1="0" y1="4" x2="22" y2="4" stroke="#2A2622" strokeOpacity="0.16" strokeWidth="5" />
        <line x1="0" y1="14" x2="22" y2="14" stroke="#2A2622" strokeOpacity="0.09" strokeWidth="3" />
      </pattern>
    </defs>
  );
}
