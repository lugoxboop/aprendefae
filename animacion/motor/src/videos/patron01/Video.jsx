/*
 * Patrón 01 dibujado. La puesta en escena (tiempos, trayectos, cámara, sonido) está en
 * escena.js; aquí solo se dibuja. Piel por omisión: chibi. Con piel="cuaderno" el MISMO
 * movimiento sale en «Cuaderno vivo».
 */
import React, { useMemo } from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import "@fontsource/sora/700.css";
import "@fontsource/sora/800.css";
import "@fontsource/caveat/700.css";
import palabras from "./voz.palabras.json";
import { crearEscena, FPS, DURACION, PISO_COSAS, FUENTE } from "./escena.js";
import { Personaje } from "../../pieles/Personaje.jsx";
import { Piel, DefsPiel, tiempoDePiel, usePiel, GRAFITO } from "../../pieles/piel.jsx";
import { TINTA } from "../../rig/especies.js";
import { Capa, Luz, HojaCuaderno, Cosa, Subtitulos, Reto, Golpe, Signo, Polvo, Destello, Emanata, Confeti, ANCHO, ALTO } from "../../escena/componentes.jsx";
import { CURVAS, clamp01 } from "../../nucleo/curvas.js";
import { azar } from "../../nucleo/azar.js";
import { Cielo, Lejos, Mercado, Calle, PrimerPlano } from "../../escena/fondos/MercadoTarde.jsx";

export { DURACION, FPS };
const E0 = crearEscena(palabras);

const rampa = (t, t0, d, c = "rebote") => CURVAS[c](clamp01((t - t0) / d));

export function Patron01({ piel = "chibi" }) {
  const frame = useCurrentFrame();
  const tReal = frame / FPS;
  const t = tiempoDePiel(piel, tReal);
  const E = useMemo(() => crearEscena(palabras), []);
  const { T, cam: camF, pia } = E;
  const cam = camF(t);
  const sp = pia(t);
  const cuaderno = piel === "cuaderno";

  return (
    <Piel.Provider value={{ nombre: piel, cuadro: frame }}>
      <AbsoluteFill style={{ background: cuaderno ? "#FBF8EF" : "#FFD9A8", overflow: "hidden" }}>
        <svg width={ANCHO} height={ALTO} viewBox={`0 0 ${ANCHO} ${ALTO}`} style={{ position: "absolute", inset: 0 }}>
          <DefsPiel cuadro={frame} />
          <defs>
            <linearGradient id="cielo" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor="#FF9F7A" /><stop offset="0.55" stopColor="#FFC98F" /><stop offset="1" stopColor="#FFE7B8" />
            </linearGradient>
            <filter id="desenfoque"><feGaussianBlur stdDeviation="7" /></filter>
          </defs>

          {/* 1 · cielo (casi no se mueve) */}
          <Capa cam={cam} p={0.08}>{cuaderno ? <HojaCuaderno /> : <Cielo t={t} />}</Capa>
          {/* 2 · lejos: cerros y ciudad */}
          <Capa cam={cam} p={0.3}><Lejos cuaderno={cuaderno} /></Capa>
          {/* 3 · mercado: puestos, banderines, faroles */}
          <Capa cam={cam} p={0.6}><Mercado t={t} cuaderno={cuaderno} /></Capa>
          {/* 4 · la calle, las cosas y Pía */}
          <Capa cam={cam} p={1}>
            <Calle cuaderno={cuaderno} />
            <Cosas t={t} E={E} />
            <Personaje estado={sp} />
            <EfectosPia t={t} E={E} sp={sp} />
          </Capa>
          {/* 5 · primer plano (pasa más rápido que todo: profundidad) */}
          <Capa cam={cam} p={1.35}><PrimerPlano cuaderno={cuaderno} /></Capa>
          <Destello t={t} ini={T.cae} dur={0.18} fuerza={0.45} />
          <Destello t={t} ini={T.felicidades} dur={0.3} fuerza={0.5} color="#FFF4C2" />
          <Luz t={t} foco={[760, 520]} />
        </svg>
        <Titulos t={t} E={E} cuaderno={cuaderno} />
        <Reto t={t} {...E.reto} />
        <Subtitulos t={t} frases={E.frases} y={E.posSubtitulo(t)} hasta={DURACION - 0.3} />
      </AbsoluteFill>
    </Piel.Provider>
  );
}

/* ───────── cosas del cuento ───────── */
function Cosas({ t, E }) {
  const { T, caja, caja2, piezas, subpiezas } = E;
  const piel = usePiel();
  const tinta = piel.nombre === "cuaderno" ? GRAFITO : TINTA;
  const explota = T.pedazos - 0.05;
  const vitrinaParte = T.partir;
  const barre = T.oHasta - 0.05;
  return (
    <g>
      {/* la caja gigante (y la del bucle final) */}
      {t < explota && (
        <Cosa t={t} tr={(x) => ({ ...caja(x), piso: PISO_COSAS })} impactos={[{ t: T.cae, f: 1.3 }]} anchoSombra={330} giro={t > T.agarra + 0.45 && t < explota ? Math.sin(t * 40) * 1.5 : 0}>
          <CajaGrande tinta={tinta} />
        </Cosa>
      )}
      {t > DURACION - 0.6 && (
        <Cosa t={t} tr={(x) => ({ ...caja2(x), piso: PISO_COSAS })} anchoSombra={330}><CajaGrande tinta={tinta} /></Cosa>
      )}
      {t >= explota && t < explota + 0.6 && <Polvo t={t} ini={explota} x={600} y={PISO_COSAS - 60} ancho={2} semilla={3} />}
      {/* las tres piezas */}
      {Object.entries(piezas).map(([nombre, pz]) => {
        if (t < explota || (nombre === "vitrina" && t > vitrinaParte + 0.05)) return null;
        const crece = nombre === "vitrina" ? 1 + 0.32 * rampa(t, T.vitrina2 + 0.1, 0.45) : 1;
        // final: cada pieza también se vuelve un paquete (puf) y se va: el piso queda limpio para el bucle
        const empaca = t >= T.ahora - 0.1;
        const vase = CURVAS.entra(clamp01((t - T.empezar + 0.35) / 0.5)) * 1100;
        const tiembla = nombre === "vitrina" && t > T.partir - 0.5 ? Math.sin(t * 60) * 2 : 0;
        const esc = nombre === "vidrio" ? 1 : 1;
        return (
          <g key={nombre}>
            <Cosa t={t} tr={(x) => { const q = pz.tr(x); return { ...q, x: q.x + vase, piso: PISO_COSAS }; }} impactos={[{ t: pz.cae, f: 1 }, { t: T.ahora - 0.1, f: 0.8 }]} escala={esc * crece * (empaca ? 0.8 : 1)} giro={tiembla} anchoSombra={nombre === "toldo" ? 170 : 200}>
              {empaca ? <PaqueteGrande t={t} ini={T.ahora - 0.1} tinta={tinta} rotulo={ROTULO[nombre]} /> : <>
                {nombre === "estructura" && <Estructura tinta={tinta} />}
                {nombre === "toldo" && <Toldo tinta={tinta} />}
                {nombre === "vitrina" && <Vitrina tinta={tinta} />}
              </>}
            </Cosa>
            {empaca && t < T.ahora + 0.5 && <Polvo t={t} ini={T.ahora - 0.1} x={pz.tr(t).x} y={PISO_COSAS - 80} ancho={0.7} semilla={nombre.length} />}
            {!empaca && <Etiqueta t={t} ini={pz.cae + 0.12} x={pz.tr(t).x} y={PISO_COSAS - (nombre === "estructura" ? 470 : nombre === "toldo" ? 250 : 420 * crece)} texto={pz.etiqueta} sello={t > T.cuesta2 && nombre !== "vitrina"} selloT={nombre === "estructura" ? T.cuesta2 : T.tarda2} tinta={tinta} />}
          </g>
        );
      })}
      {t >= vitrinaParte && t < vitrinaParte + 0.6 && <Polvo t={t} ini={vitrinaParte} x={860} y={PISO_COSAS - 80} ancho={1.2} semilla={9} />}
      {/* la vitrina partida otra vez */}
      {Object.entries(subpiezas).map(([nombre, pz]) => {
        if (t < vitrinaParte) return null;
        const envuelto = (nombre === "vidrio" && t >= T.felicidades) || t >= T.ahora - 0.1;
        const vase = nombre === "vidrio" ? 0 : CURVAS.entra(clamp01((t - T.empezar + 0.35) / 0.5)) * 1100;
        const p = { ...pz.tr(t), x: pz.tr(t).x + vase };
        return (
          <g key={nombre}>
            {!(nombre === "vidrio" && t >= T.recoge) && (
              <Cosa t={t} tr={(x) => ({ ...pz.tr(x), x: pz.tr(x).x + vase, piso: PISO_COSAS })} impactos={[{ t: pz.cae, f: 0.8 }, ...(envuelto ? [{ t: nombre === "vidrio" ? T.felicidades : T.ahora - 0.1, f: 1 }] : [])]} anchoSombra={110} escala={envuelto && nombre !== "vidrio" ? 0.7 : 1}>
                {envuelto ? <PaqueteGrande t={t} ini={nombre === "vidrio" ? T.felicidades : T.ahora - 0.1} tinta={tinta} rotulo={ROTULO[nombre]} /> : nombre === "vidrio" ? <Vidrio tinta={tinta} /> : nombre === "repisas" ? <Repisas tinta={tinta} /> : <Puerta tinta={tinta} />}
              </Cosa>
            )}
            {!envuelto && <Etiqueta t={t} ini={pz.cae + 0.1} x={p.x} y={PISO_COSAS - (nombre === "vidrio" ? 250 : nombre === "repisas" ? 200 : 240)} texto={pz.etiqueta} chica sello={t > T.cuesta2} selloT={nombre === "vidrio" ? T.cuesta2 + 0.3 : T.tarda2 + 0.2} tinta={tinta} />}
            {nombre === "vidrio" && <Insignias t={t} T={T} x={p.x + 60} y={PISO_COSAS - 400} tinta={tinta} />}
          </g>
        );
      })}
      {/* el tropiezo: partir hasta que no se pueda más → lluvia de tornillos */}
      <Tornillos t={t} ini={T.noSePueda - 0.2} barre={barre} tinta={tinta} />
      {/* el paquete en el piso al final (Pía lo suelta para mirar la próxima caja) */}
      {t >= T.empezar + 0.05 && t < T.empezar + 0.8 && (
        <Cosa t={t} tr={E.lanzado} anchoSombra={120} escala={0.62} giro={-(t - T.empezar) * 540} sombra={0}>
          <PaqueteGrande t={t} ini={-1} tinta={tinta} />
        </Cosa>
      )}
    </g>
  );
}

function CajaGrande({ tinta }) {
  return (
    <g>
      <path d="M -270 0 L 270 0 L 270 -560 L -270 -560 Z" fill="#D9A066" stroke={tinta} strokeWidth={14} strokeLinejoin="round" />
      <path d="M -270 -560 L -200 -640 L 340 -640 L 270 -560 Z" fill="#E8B47D" stroke={tinta} strokeWidth={14} strokeLinejoin="round" />
      <path d="M 270 0 L 340 -80 L 340 -640 L 270 -560 Z" fill="#B97F45" stroke={tinta} strokeWidth={14} strokeLinejoin="round" />
      <rect x={-40} y={-560} width={80} height={560} fill="#EFD7A8" opacity={0.9} />
      <rect x={-200} y={-430} width={400} height={230} rx={20} fill="#FFF8E8" stroke={tinta} strokeWidth={10} />
      {/* dibujo del carrito en la etiqueta */}
      <rect x={-120} y={-330} width={240} height={90} rx={8} fill="#E5533D" stroke={tinta} strokeWidth={8} />
      <path d="M -140 -330 L 140 -330 L 120 -390 L -120 -390 Z" fill="#FFD23F" stroke={tinta} strokeWidth={8} />
      <circle cx={-80} cy={-226} r={22} fill="#3A3330" /><circle cx={80} cy={-226} r={22} fill="#3A3330" />
      <text x={0} y={-140} textAnchor="middle" fontFamily="Sora" fontWeight={800} fontSize={44} fill="#5A3416">¡ARMAR!</text>
      <text x={-150} y={-470} fontFamily="Sora" fontWeight={800} fontSize={60} fill="#5A3416">↑↑</text>
    </g>
  );
}
function Estructura({ tinta }) {
  return (
    <g>
      <rect x={-190} y={-250} width={380} height={170} rx={14} fill="#E5533D" stroke={tinta} strokeWidth={12} />
      <rect x={-160} y={-220} width={320} height={40} rx={8} fill="#FFD23F" stroke={tinta} strokeWidth={7} />
      <line x1={-170} y1={-250} x2={-170} y2={-420} stroke={tinta} strokeWidth={22} strokeLinecap="round" />
      <line x1={170} y1={-250} x2={170} y2={-420} stroke={tinta} strokeWidth={22} strokeLinecap="round" />
      {[-110, 110].map((x) => <g key={x}><circle cx={x} cy={-46} r={46} fill="#3A3330" stroke={tinta} strokeWidth={8} /><circle cx={x} cy={-46} r={16} fill="#BDB6AE" /></g>)}
    </g>
  );
}
function Toldo({ tinta }) {
  return (
    <g>
      <path d="M -210 -40 L 210 -40 L 180 -200 L -180 -200 Z" fill="#FFF6E5" stroke={tinta} strokeWidth={12} strokeLinejoin="round" />
      {[-140, -50, 40, 130].map((x) => <path key={x} d={`M ${x - 22} -200 L ${x + 22} -200 L ${x + 34} -40 L ${x - 10} -40 Z`} fill="#E5533D" />)}
      <path d={Array.from({ length: 7 }, (_, k) => `${k ? "" : "M -210 -40 "}Q ${-210 + k * 60 + 30} 10 ${-210 + (k + 1) * 60} -40`).join(" ")} fill="#E5533D" stroke={tinta} strokeWidth={10} />
    </g>
  );
}
function Vitrina({ tinta }) {
  return (
    <g>
      <rect x={-150} y={-380} width={300} height={380} rx={18} fill="#BFE3F2" fillOpacity={0.75} stroke={tinta} strokeWidth={13} />
      <line x1={-150} y1={-190} x2={150} y2={-190} stroke={tinta} strokeWidth={10} />
      <path d="M -110 -350 L -40 -350 L -120 -220 Z" fill="#fff" opacity={0.7} />
      <rect x={-20} y={-90} width={40} height={60} rx={8} fill="#FFD23F" stroke={tinta} strokeWidth={7} />
    </g>
  );
}
function Vidrio({ tinta }) {
  return (
    <g>
      <rect x={-80} y={-200} width={160} height={200} rx={10} fill="#BFE3F2" fillOpacity={0.8} stroke={tinta} strokeWidth={11} />
      <path d="M -55 -180 L -10 -180 L -60 -100 Z" fill="#fff" opacity={0.75} />
    </g>
  );
}
function Repisas({ tinta }) {
  return <g>{[-150, -80].map((y) => <rect key={y} x={-90} y={y} width={180} height={34} rx={8} fill="#C98B4E" stroke={tinta} strokeWidth={10} />)}<rect x={-70} y={-40} width={140} height={34} rx={8} fill="#C98B4E" stroke={tinta} strokeWidth={10} /></g>;
}
function Puerta({ tinta }) {
  return (
    <g>
      <rect x={-65} y={-190} width={130} height={190} rx={10} fill="#9FD3E6" stroke={tinta} strokeWidth={11} />
      <circle cx={40} cy={-95} r={12} fill="#FFD23F" stroke={tinta} strokeWidth={6} />
    </g>
  );
}
const ROTULO = { vidrio: "PT-1", estructura: "PT-2", toldo: "PT-3", repisas: "PT-4", puerta: "PT-5" };
function PaqueteGrande({ t, ini, tinta, rotulo = "PT-1" }) {
  // las solapas se cierran sobre el vidrio con rebote
  const c = ini < 0 ? 1 : rampa(t, ini, 0.35);
  return (
    <g>
      <rect x={-120} y={-210} width={240} height={210} rx={12} fill="#C98B4E" stroke={tinta} strokeWidth={12} />
      <path d={`M -120 -210 L 0 ${-210 - 90 * (1 - c)} L 0 -210 Z`} fill="#B97F45" stroke={tinta} strokeWidth={9} />
      <path d={`M 120 -210 L 0 ${-210 - 90 * (1 - c)} L 0 -210 Z`} fill="#B97F45" stroke={tinta} strokeWidth={9} />
      <rect x={-20} y={-210} width={40} height={210} fill="#E9D3A6" stroke={tinta} strokeWidth={6} opacity={c} />
      <rect x={-95} y={-110} width={190} height={70} rx={8} fill="#FFF8E8" stroke={tinta} strokeWidth={6} opacity={c} />
      <text x={0} y={-62} textAnchor="middle" fontFamily="Sora" fontWeight={800} fontSize={34} fill="#231A14" opacity={c}>{rotulo}</text>
    </g>
  );
}

function Etiqueta({ t, ini, x, y, texto, chica, sello, selloT, tinta }) {
  if (t < ini) return null;
  const s = rampa(t, ini, 0.3, "elastico") * (chica ? 0.78 : 1);
  const ancho = texto.length * 30 + 60;
  const st = sello ? rampa(t, selloT, 0.25) : 0;
  return (
    <g transform={`translate(${x} ${y}) scale(${s}) rotate(${Math.sin(t * 3 + x) * 2})`}>
      <rect x={-ancho / 2} y={-34} width={ancho} height={68} rx={34} fill="#FFF8E8" stroke={tinta} strokeWidth={8} />
      <text y={14} textAnchor="middle" fontFamily="Sora" fontWeight={800} fontSize={40} fill="#231A14">{texto}</text>
      {st > 0 && (
        <g transform={`translate(${ancho / 2 - 10} -40) scale(${st}) rotate(-12)`}>
          <rect x={-70} y={-34} width={140} height={60} rx={10} fill="#2EAD6B" stroke={tinta} strokeWidth={6} />
          <text y={8} textAnchor="middle" fontFamily="Sora" fontWeight={800} fontSize={30} fill="#fff">$ · días</text>
        </g>
      )}
    </g>
  );
}

function Insignias({ t, T, x, y, tinta }) {
  if (t < T.cuesta || t > T.felicidades) return null;
  const a = rampa(t, T.cuesta, 0.35, "elastico"), b = t > T.tarda - 0.1 ? rampa(t, T.tarda - 0.1, 0.35, "elastico") : 0;
  return (
    <g>
      <g transform={`translate(${x - 40} ${y - 60}) scale(${a})`}>
        <circle r={70} fill="#FFD23F" stroke={tinta} strokeWidth={10} />
        <text y={26} textAnchor="middle" fontFamily="Sora" fontWeight={800} fontSize={78} fill="#8A5A00">$</text>
      </g>
      {b > 0 && (
        <g transform={`translate(${x + 120} ${y + 40}) scale(${b})`}>
          <circle r={70} fill="#FFF8E8" stroke={tinta} strokeWidth={10} />
          <line x1={0} y1={0} x2={0} y2={-44} stroke={tinta} strokeWidth={10} strokeLinecap="round" transform={`rotate(${t * 220})`} />
          <line x1={0} y1={0} x2={30} y2={0} stroke={tinta} strokeWidth={10} strokeLinecap="round" />
        </g>
      )}
    </g>
  );
}

function Tornillos({ t, ini, barre, tinta }) {
  if (t < ini || t > barre + 0.5) return null;
  const r = azar(21);
  const se = t > barre ? CURVAS.entra(clamp01((t - barre) / 0.45)) : 0;
  return (
    <g transform={`translate(${-1400 * se} 0)`}>
      {Array.from({ length: 130 }, (_, i) => {
        const x = 60 + r() * 960, piso = PISO_COSAS + 20 + r() * 220, t0 = ini + r() * 0.8, vy = 0;
        const d = t - t0;
        if (d < 0) return null;
        const y = Math.min(piso, -200 + vy + 2600 * d * d);
        const giro = (r() * 600 * Math.min(d, 0.6)) | 0;
        const tipo = i % 3;
        return (
          <g key={i} transform={`translate(${x} ${y}) rotate(${giro}) scale(1.6)`}>
            {tipo === 0 && <><rect x={-8} y={-26} width={16} height={46} rx={4} fill="#BDB6AE" stroke={tinta} strokeWidth={5} /><rect x={-18} y={-32} width={36} height={12} rx={4} fill="#9E968D" stroke={tinta} strokeWidth={5} /></>}
            {tipo === 1 && <polygon points="-20,-12 0,-24 20,-12 20,12 0,24 -20,12" fill="#9E968D" stroke={tinta} strokeWidth={5} />}
            {tipo === 2 && <rect x={-30} y={-9} width={60} height={18} rx={6} fill="#C98B4E" stroke={tinta} strokeWidth={5} />}
          </g>
        );
      })}
    </g>
  );
}

/* efectos que acompañan a Pía (cómic): «!», «?», gotas, emanata, burbuja de pensamiento */
function EfectosPia({ t, E, sp }) {
  const { T } = E;
  const cabeza = [sp.x, sp.y - 1000 * sp.escala];
  return (
    <g>
      <Signo t={t} ini={-0.35} x={cabeza[0] + 140} y={cabeza[1] - 10} signo="!" dur={0.85} />
      <Signo t={t} ini={DURACION - 0.35} x={cabeza[0] + 140} y={cabeza[1] - 10} signo="!" dur={0.85} />
      <Emanata t={t} ini={T.cae + 0.02} x={cabeza[0]} y={cabeza[1] + 240} r={300} />
      <Golpe t={t} ini={T.cae} x={600} y={PISO_COSAS - 640} texto="¡PUM!" tam={0.9} />
      <Burbuja t={t} ini={T.carrito} fin={T.agarra - 0.4} x={cabeza[0] + 230} y={cabeza[1] - 160} />
      <Signo t={t} ini={T.agarra - 0.15} x={cabeza[0] + 120} y={cabeza[1] - 20} signo="?" color="#3E7CC9" dur={1.2} />
      <Signo t={t} ini={T.grande} x={cabeza[0] + 120} y={cabeza[1] - 20} signo="!" dur={0.9} />
      <Signo t={t} ini={T.hastaCuando + 0.25} x={cabeza[0] + 150} y={cabeza[1] - 10} signo="?" color="#3E7CC9" dur={1.6} />
      <Golpe t={t} ini={T.mas + 0.25} x={sp.x} y={sp.y - 620} texto="¡CRAC!" tam={0.75} color="#F28AB2" />
      <Confeti t={t} ini={T.felicidades} x={620} y={1100} />
    </g>
  );
}

function Burbuja({ t, ini, fin, x, y }) {
  if (t < ini || t > fin + 0.3) return null;
  const s = rampa(t, ini, 0.35, "elastico") * (1 - clamp01((t - fin) / 0.3));
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <circle cx={-150} cy={150} r={18} fill="#fff" stroke={TINTA} strokeWidth={7} />
      <circle cx={-110} cy={100} r={28} fill="#fff" stroke={TINTA} strokeWidth={8} />
      <ellipse cx={0} cy={-40} rx={210} ry={150} fill="#fff" stroke={TINTA} strokeWidth={10} />
      {/* el sueño: el carrito armado */}
      <g transform="translate(0 40) scale(0.5)">
        <Estructura tinta={TINTA} />
        <g transform="translate(0 -400)"><Toldo tinta={TINTA} /></g>
        <g transform="translate(0 -250) scale(0.7)"><Vitrina tinta={TINTA} /></g>
      </g>
    </g>
  );
}

/* títulos grandes en HTML (texto nítido): el término exacto al nombrarlo */
function Titulos({ t, E, cuaderno }) {
  const { T } = E;
  if (t < T.paquete - 0.05 || t > T.ahora + 0.2) return null;
  const s = rampa(t, T.paquete - 0.05, 0.4, "elastico");
  const sale = clamp01((t - T.ahora + 0.1) / 0.3);
  const ficha = t > T.paquete + 0.6 ? rampa(t, T.paquete + 0.6, 0.35) : 0;
  return (
    <div style={{ position: "absolute", top: 400, left: 64, right: 140, display: "flex", flexDirection: "column", alignItems: "center", gap: 18, transform: `scale(${s * (1 - sale)})` }}>
      <div style={{ fontFamily: cuaderno ? "Caveat" : "Sora", fontWeight: 800, fontSize: cuaderno ? 110 : 84, lineHeight: 1, color: "#fff", textAlign: "center", padding: "22px 34px", background: "#2EAD6B", borderRadius: 30, border: `8px solid ${TINTA}`, boxShadow: "0 14px 0 rgba(0,0,0,0.25)", transform: "rotate(-3deg)" }}>
        PAQUETE DE TRABAJO
      </div>
      {ficha > 0 && (
        <div style={{ fontFamily: "Sora", fontWeight: 700, fontSize: 44, color: "#231A14", background: "#FFF8E8", border: `6px solid ${TINTA}`, borderRadius: 22, padding: "12px 26px", transform: `scale(${ficha}) rotate(2deg)` }}>
          Vidrio de la vitrina · $ 180.000 · 2 días
        </div>
      )}
    </div>
  );
}
export { FUENTE };
