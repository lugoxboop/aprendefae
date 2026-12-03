/* Hoja de modelo del elenco de Toby en «Cuaderno vivo»: 12 poses, 8 caras, 6 bocas. */
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { ESTILO, usePrecarga } from "../../comun/base.jsx";
import { PAPEL, CUADRICULA } from "../../comun/cuaderno.jsx";
import { FiltrosVivos, Letra, Toby, POSES, CARAS, BOCAS, FPS, vida, clamp01 } from "./index.js";

export const DURACION = 4;
export function Elenco() {
  usePrecarga();
  const t = useCurrentFrame() / FPS;
  const dib = clamp01(t / 2.2);
  const { respira, parpadea } = vida(t);
  const poses = Object.keys(POSES), caras = Object.keys(CARAS);
  return (
    <AbsoluteFill style={{ background: PAPEL }}>
      <style>{ESTILO}</style>
      <svg width="1080" height="1920" style={{ position: "absolute", inset: 0 }}>
        <defs><pattern id="cq" width="54" height="54" patternUnits="userSpaceOnUse"><path d="M54 0 L0 0 0 54" fill="none" stroke={CUADRICULA} strokeWidth="2" /></pattern></defs>
        <rect width="1080" height="1920" fill="url(#cq)" />
      </svg>
      <FiltrosVivos />
      <svg width="1080" height="1920" style={{ position: "absolute", inset: 0, overflow: "visible" }}>
        <Letra t={t} x={540} y={92} tam={70} ancla="middle">Toby · Cuaderno vivo · 12 poses</Letra>
        {poses.map((n, k) => {
          const cx = 140 + (k % 4) * 267, cy = 410 + Math.floor(k / 4) * 330;
          return (
            <g key={n}>
              <Toby t={t} id={"p" + k} x={cx} y={cy} esc={0.42} pose={POSES[n]} cara={n === "celebra" ? "feliz" : n === "sorpresa" ? "sorpresa" : n === "piensa" ? "piensa" : n === "hombros" ? "preocupado" : n === "cruzado" ? "molesto" : "picaro"} dibuja={dib} respira={respira} parpadea={parpadea && k === 0} />
              <Letra t={t} x={cx} y={cy + 52} tam={40} ancla="middle" giro={0}>{n}</Letra>
            </g>
          );
        })}
        <Letra t={t} x={540} y={1395} tam={56} ancla="middle">8 caras</Letra>
        {caras.map((n, k) => {
          const cx = 135 + (k % 4) * 270, cy = 1490 + Math.floor(k / 4) * 230;
          return (
            <g key={n}>
              <defs><clipPath id={"cc" + k}><rect x={cx - 130} y={cy - 112} width={260} height={212} rx={20} /></clipPath></defs>
              <g clipPath={`url(#cc${k})`}><Toby t={t} id={"c" + k} x={cx} y={cy + 296} esc={0.78} cara={n} dibuja={dib} /></g>
              <Letra t={t} x={cx} y={cy + 125} tam={36} ancla="middle" giro={0}>{n}</Letra>
            </g>
          );
        })}
      </svg>
    </AbsoluteFill>
  );
}

/* Las 6 bocas y la sincronía, de cerca */
export function Bocas() {
  const t = useCurrentFrame() / FPS;
  return (
    <AbsoluteFill style={{ background: PAPEL }}>
      <style>{ESTILO}</style>
      <FiltrosVivos />
      <svg width="1080" height="1920" style={{ position: "absolute", inset: 0, overflow: "visible" }}>
        <Letra t={t} x={540} y={120} tam={70} ancla="middle">6 bocas</Letra>
        {BOCAS.map((b, k) => {
          const cx = 280 + (k % 2) * 520, cy = 760 + Math.floor(k / 2) * 520;
          return (
            <g key={b}>
              <Toby t={t} id={"b" + k} x={cx} y={cy} esc={1} cara="neutral" boca={b} />
              <Letra t={t} x={cx} y={cy - 560} tam={48} ancla="middle" giro={0}>{b}</Letra>
            </g>
          );
        })}
      </svg>
    </AbsoluteFill>
  );
}
