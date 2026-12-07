/*
 * economia-escala · «Has creado una economía de escala» — piel «Cuaderno vivo». Voz: Javier.
 * Formato «Felicidades, has creado X»: problema (10 camisetas estampadas: 20.000 cada una) → pasos
 * (máquina y local fijos: 100.000 hagas 10 o 100; con 100 se reparten; 11.000 cada una) →
 * «¡Felicidades! Has creado una economía de escala» → para qué sirve (la curva de costo medio baja;
 * por eso las grandes marcas venden más barato que el taller del barrio). Cierre: solo planck.
 */
import { useCurrentFrame } from "remotion";
import { camara } from "../../comun/base.jsx";
import { ReelCuaderno, volumenPiano, Plano, Escritorio, Hoja, SelloTinta, circuloMano, flechaMano, AMARILLO, ROJO, BOLI } from "../../comun/cuaderno.jsx";
import { FiltrosVivos, FormaViva, Trazo, Letra, PIEL_AMIGO, crearTiempo, rampa, clamp01, lerp, sale, pulso, arco, entraSale, aDos, rebote } from "../../pieles/cuaderno-vivo/index.js";
import { HX, HY, CELDA_AZUL, Svg, rect, Globo, TobyVivo, Frente, Logo } from "../../pieles/cuaderno-vivo/escena.jsx";
import DATOS from "./tiempos.js";

export const T = crearTiempo(DATOS, { extra: [0, 0.1, 0.1, 0.15, 0.35, 0.15, 0.15, 0.2], cola: 1.8, recorta: true, ritmo: 1.12 });
export const DURACION = T.DURACION_S;
const { S, E, W } = T;
const VERDE = "#2E9D5B", AZUL = "#55618A";

const PLANOS = [
  { id: "taller", desde: 0, entra: "corte" },
  { id: "felicidades", desde: S(5) - 0.42, entra: "hoja" },
  { id: "cierre", desde: S(8) - 0.4, entra: "hoja" },
  { id: "logo", desde: E(8) + 0.15, entra: "hoja" },
];
const escala = (x, y, e) => `translate(${x} ${y}) scale(${e}) translate(${-x} ${-y})`;

function Camiseta({ t, x, y, p, esc = 1, id, color = "#9DB3E0", logo = true }) {
  if (p <= 0) return null;
  return (
    <g transform={escala(x, y, esc * (0.75 + 0.25 * rebote(clamp01(p))))}>
      <FormaViva t={t} id={id} d={`M${x - 40} ${y - 70} L${x - 95} ${y - 40} L${x - 75} ${y} L${x - 52} ${y - 12} L${x - 52} ${y + 70} L${x + 52} ${y + 70} L${x + 52} ${y - 12} L${x + 75} ${y} L${x + 95} ${y - 40} L${x + 40} ${y - 70} Q${x} ${y - 46} ${x - 40} ${y - 70} Z`} caja={[x - 95, y - 70, 190, 140]} color={color} dibuja={p} rayado={false} />
      {logo && <circle cx={x} cy={y + 6} r={18} fill="#FFE14D" stroke="#2E3038" strokeWidth={4} opacity={clamp01(p * 2 - 1)} />}
    </g>
  );
}
function Precio({ t, x, y, p, texto, color = "#FFE14D", giro = -4, tam = 62, w = 300, id }) {
  if (p <= 0) return null;
  return (
    <g transform={`rotate(${giro} ${x} ${y})`}>
      <FormaViva t={t} id={id} d={`M${x - w / 2} ${y - 46} L${x + w / 2} ${y - 46} L${x + w / 2 + 34} ${y} L${x + w / 2} ${y + 46} L${x - w / 2} ${y + 46} Z`} caja={[x - w / 2, y - 46, w + 34, 92]} color={color} dibuja={p} rayado={false} />
      <Letra t={t} x={x + 10} y={y + 20} tam={tam} p={clamp01(p * 2 - 0.6)} ancla="middle" giro={0}>{texto}</Letra>
    </g>
  );
}
function Maquina({ t, x, y, p, golpe = 0 }) {
  if (p <= 0) return null;
  const baja = golpe * 40;
  return (
    <g>
      <FormaViva t={t} id="maq" d={rect(x - 150, y - 160, 300, 70, 12)} caja={[x - 150, y - 160, 300, 70]} color="#8E8AA8" dibuja={p} />
      <Trazo t={t} d={`M${x - 2} ${y - 90} L${x + 2} ${y - 40 + baja}`} p={p} ancho={14} color="#5B5D66" />
      <FormaViva t={t} id="plancha" d={rect(x - 80, y - 40 + baja, 160, 36, 8)} caja={[x - 80, y - 40, 160, 36]} color="#C9CCD8" dibuja={p} rayado={false} />
      <FormaViva t={t} id="mesa" d={rect(x - 170, y + 20, 340, 30, 6)} caja={[x - 170, y + 20, 340, 30]} color="#B98A52" dibuja={p} rayado={false} />
    </g>
  );
}

/* ───────── poses ───────── */
const CLAVES_A = [
  [0, "muestra"],
  [W(1, "veinte", 0), "hombros", { d: 0.3 }],
  [S(2) + 0.05, "senala", { d: 0.28 }],
  [S(3) + 0.05, "escribe", { d: 0.3 }],
  [W(4, "once", 0), "celebra", { d: 0.24, anticipa: 0.15 }],
];
const CARAS_A = [[0, "neutral"], [W(1, "veinte", 0), "preocupado"], [S(2), "piensa"], [S(3), "picaro"], [W(4, "once", 0), "feliz"]];
const tF = W(5, "Felicidades", 0.35);
const CLAVES_B = [
  [S(5) - 0.4, "agacha", { d: 0.01 }],
  [tF - 0.1, "salta", { d: 0.2, anticipa: 0.2 }],
  [tF + 0.2, "celebra", { d: 0.24, anticipa: 0.05, pasa: 0.14 }],
  [S(6) + 0.1, "senala", { d: 0.3 }],
  [S(7) + 0.05, "hombros", { d: 0.3 }],
];
const CARAS_B = [[0, "feliz"], [S(6), "neutral"], [S(7), "picaro"]];

/* ═════════ plano 1 · el taller ═════════ */
function Taller({ t }) {
  const cam = camara(t, [[0, 1.08, 540, 760], [W(1, "veinte", 0), 1.14, 600, 760, "corte"], [S(2), 1.0, 540, 800], [S(3), 1.0, 540, 840], [W(4, "once", 0), 1.12, 600, 760, "corte"], [E(4), 1.0, 560, 800]]);
  const maq = 0.85 + 0.15 * rampa(t, 0, 0.3);
  const golpe = Math.max(0, Math.sin(aDos(t) * 9)) * (1 - rampa(t, S(2) - 0.2, 0.2));
  const diez = (k) => clamp01(0.6 + rampa(t, 0, 0.9) * 0.4 - k * 0.06);
  const p20 = rampa(t, W(1, "veinte", 0) - 0.15, 0.35);
  const fijo = rampa(t, S(2) - 0.05, 0.4), igual = rampa(t, W(2, "cien", 0) - 0.2, 0.35);
  const cien = rampa(t, S(3) - 0.1, 0.9);
  const reparte = rampa(t, W(3, "reparte", 0) - 0.1, 0.6);
  const p11 = rampa(t, S(4) + 0.3, 0.35);
  const fuera10 = rampa(t, S(3) - 0.3, 0.3);
  return (
    <Plano t={t} cam={cam} mesa={<Escritorio t={t} />}
      hoja={
        <Hoja x={HX} y={HY} w={1100} h={1880} giro={-0.6} celdaAzul={CELDA_AZUL} brillo={0.3 + 0.2 * Math.sin(t * 3)}>
          <Svg>
            <Maquina t={t} x={300} y={560} p={maq} golpe={golpe} />
            <Letra t={t} x={300} y={350} tam={50} p={fijo} ancla="middle" giro={-3} color={AZUL}>máquina + local</Letra>
            <Precio t={t} x={300} y={690} p={fijo} texto="100.000" color="#DCE4F7" id="pf" />
            <Letra t={t} x={300} y={800} tam={50} p={igual} ancla="middle" giro={-2} color="#5B5D66">hagas 10 o 100</Letra>
            {/* 10 camisetas */}
            <g opacity={1 - fuera10}>
              {Array.from({ length: 10 }, (_, k) => <Camiseta key={k} t={t} id={`c${k}`} x={620 + (k % 3) * 120} y={420 + Math.floor(k / 3) * 120} p={diez(k)} esc={0.55} />)}
              <Letra t={t} x={740} y={380} tam={60} p={diez(0)} ancla="middle" giro={-3}>10</Letra>
              <Precio t={t} x={740} y={980} p={p20} texto="20.000 c/u" color="#F8DAD6" id="p20" w={320} />
            </g>
            {/* 100 camisetas: una pila que crece */}
            <g opacity={cien > 0 ? 1 : 0}>
              {Array.from({ length: 30 }, (_, k) => <Camiseta key={k} t={t} id={`m${k}`} x={590 + (k % 5) * 70} y={460 + Math.floor(k / 5) * 70} p={clamp01(cien * 2 - k * 0.04)} esc={0.34} logo={false} color={["#9DB3E0", "#F8DAD6", "#CDEBD6"][k % 3]} />)}
              <Letra t={t} x={740} y={420} tam={72} p={cien} ancla="middle" giro={-3} color={ROJO}>100</Letra>
              {/* el 100.000 se reparte: flechas a la pila */}
              {[0, 1, 2].map((k) => <Trazo key={k} t={t} d={flechaMano(420, 680 + k * 10, 580, 520 + k * 110, -20)} p={clamp01(reparte * 1.5 - k * 0.2)} color={AZUL} ancho={6} />)}
              <Letra t={t} x={480} y={940} tam={64} p={reparte} ancla="middle" giro={-3} color={AZUL}>100.000 ÷ 100</Letra>
              <Precio t={t} x={740} y={1080} p={p11} texto="11.000 c/u" color="#CDEBD6" id="p11" w={320} tam={66} />
            </g>
            <TobyVivo t={t} id="ta" claves={CLAVES_A} caras={CARAS_A} x={170} y={1310} esc={0.64} dibuja={0.9 + rampa(t, 0, 0.3) * 0.1} />
          </Svg>
        </Hoja>
      }
      frente={<Frente />} luz={{ foco: [480, 560] }} />
  );
}

/* ═════════ plano 2 · ¡Felicidades! la curva ═════════ */
const GX0 = 200, GY0 = 1120, GW = 720, GH = 460;
const costo = (q) => 100000 / q + 10000; /* q de 5 a 100 */
const gx = (q) => GX0 + ((q - 5) / 95) * GW, gy = (c) => GY0 - ((c - 10000) / 20000) * GH;
function Felicidades({ t }) {
  const cam = camara(t, [[S(5) - 0.4, 1.0, 540, 880], [tF - 0.05, 1.0, 540, 880], [tF + 0.12, 1.12, 560, 800, "corte"], [S(6), 1.02, 540, 840], [S(7), 1.05, 560, 860], [E(7), 0.98, 540, 860]]);
  const golpe = pulso(t, tF, 0.25);
  const salto = rampa(t, tF - 0.3, 0.42), va = rampa(t, S(6) - 0.15, 0.55);
  const [x1, y1] = arco(salto, [190, 1270], [440, 1220], 140);
  const [tbX, tbY] = va > 0 ? arco(va, [440, 1220], [150, 1340], 100) : [x1, y1];
  const tbE = lerp(0.9, 0.6, entraSale(va));
  const palabra = rampa(t, tF + 0.05, 0.5);
  const sube = sale(rampa(t, S(6) - 0.2, 0.4));
  const ejes = rampa(t, S(6) - 0.15, 0.35), curva = rampa(t, S(6) + 0.1, 1.1);
  const marcas = rampa(t, S(6) + 0.9, 0.4);
  const tiendas = rampa(t, S(7) - 0.1, 0.5), precios = rampa(t, S(7) + 0.5, 0.4);
  const qMax = lerp(10, 100, sale(curva));
  const pts = Array.from({ length: 30 }, (_, k) => { const q = 10 + (k / 29) * (qMax - 10); return `${k ? "L" : "M"}${gx(q).toFixed(1)} ${gy(Math.min(costo(q), 30000)).toFixed(1)}`; }).join(" ");
  return (
    <Plano t={t} cam={{ ...cam, x: cam.x + golpe * 10 * Math.sin(t * 90), y: cam.y + golpe * 8 }} mesa={<Escritorio t={t} />}
      hoja={
        <Hoja x={HX} y={HY} w={1100} h={1880} giro={0.5} celdaAzul={CELDA_AZUL} brillo={0.3 + golpe}>
          <Svg>
            <g transform={`translate(0 ${-sube * 240}) ${escala(540, 560, lerp(1, 0.7, sube))}`}>
              <Letra t={t} x={540} y={500} tam={110} p={clamp01(palabra * 1.6)} ancla="middle" color={BOLI} giro={-3}>economía</Letra>
              <Letra t={t} x={540} y={640} tam={120} p={clamp01(palabra * 1.6 - 0.4)} ancla="middle" color={BOLI} giro={-2}>de escala</Letra>
              <path d={`M230 572 Q540 556 850 572 L852 668 Q540 684 232 670 Z`} fill={AMARILLO} opacity={0.7 * clamp01(palabra * 2 - 0.8)} style={{ mixBlendMode: "multiply" }} />
            </g>
            <g opacity={ejes > 0 ? 1 - tiendas * 0.8 : 0}>
              <Trazo t={t} d={`M${GX0} ${GY0 - GH - 30} L${GX0 + 3} ${GY0} L${GX0 + GW + 20} ${GY0 - 3}`} p={ejes} ancho={8} />
              <Letra t={t} x={GX0 - 10} y={GY0 - GH - 50} tam={44} p={ejes} giro={0}>costo por camiseta</Letra>
              <Letra t={t} x={GX0 + GW} y={GY0 + 60} tam={44} p={ejes} ancla="end" giro={0}>camisetas</Letra>
              {curva > 0 && <path d={pts} fill="none" stroke={ROJO} strokeWidth={10} strokeLinecap="round" strokeLinejoin="round" />}
              <circle cx={gx(10)} cy={gy(20000)} r={18} fill={AMARILLO} stroke="#2E3038" strokeWidth={5} opacity={marcas} />
              <Letra t={t} x={gx(10) + 40} y={gy(20000) + 14} tam={50} p={marcas} giro={-2} color={ROJO}>20.000</Letra>
              <circle cx={gx(100)} cy={gy(11000)} r={18} fill={AMARILLO} stroke="#2E3038" strokeWidth={5} opacity={marcas} />
              <Letra t={t} x={gx(100)} y={gy(11000) - 34} tam={50} p={marcas} ancla="end" giro={-2} color={VERDE}>11.000</Letra>
            </g>
            {/* marca grande contra taller del barrio */}
            <g opacity={tiendas > 0 ? 1 : 0}>
              <FormaViva t={t} id="fabrica" d={`M560 1080 L560 860 L660 800 L660 860 L760 800 L760 860 L860 800 L860 860 L940 860 L940 1080 Z`} caja={[560, 800, 380, 280]} color="#DCE4F7" dibuja={tiendas} />
              <Trazo t={t} d={`M900 860 L903 740`} p={tiendas} ancho={16} color="#5B5D66" />
              <FormaViva t={t} id="taller" d={rect(200, 940, 240, 140, 10)} caja={[200, 940, 240, 140]} color="#F7E2BD" dibuja={tiendas} />
              <FormaViva t={t} id="toldo" d={`M190 940 L450 940 L430 900 L210 900 Z`} caja={[190, 900, 260, 40]} color="#E8706A" dibuja={tiendas} rayado={false} />
              <Precio t={t} x={320} y={820} p={precios} texto="25.000" color="#F8DAD6" id="pt" w={230} tam={56} giro={3} />
              <Precio t={t} x={700} y={720} p={precios} texto="15.000" color="#CDEBD6" id="pg" w={230} tam={56} giro={-3} />
            </g>
            <TobyVivo t={t} id="tb" claves={CLAVES_B} caras={CARAS_B} x={tbX} y={tbY} esc={tbE} extra={{ impacto: tF + 0.12 }} />
          </Svg>
          {palabra > 0.01 && sube < 0.3 && <SelloTinta p={rampa(t, tF, 0.4)} x={480} y={318} texto="¡FELICIDADES!" color={ROJO} giro={-7} tam={60} />}
        </Hoja>
      }
      frente={<Frente />} luz={{ foco: [480, 520], fuerza: 1 + golpe * 0.8 }} />
  );
}

/* ═════════ plano 3 · mándaselo ═════════ */
function Cierre({ t }) {
  const cam = camara(t, [[S(8) - 0.4, 1.06, 540, 880], [E(8), 0.96, 540, 910]]);
  return (
    <Plano t={t} cam={cam} mesa={<Escritorio t={t} />}
      hoja={
        <Hoja x={HX} y={HY} w={1100} h={1880} giro={-0.4} celdaAzul={CELDA_AZUL} brillo={0.4}>
          <Svg>
            <Globo t={t} x={420} y={300} w={580} h={170} p={rampa(t, S(8) - 0.2, 0.45)} texto="voy a sacar mi marca" tam={60} cola={[800, 760]} />
            <Camiseta t={t} id="cc" x={330} y={700} p={rampa(t, W(8, "marca", 0) - 0.2, 0.4)} esc={1.3} />
            <Letra t={t} x={330} y={900} tam={64} p={rampa(t, W(8, "ropa", 0) - 0.2, 0.4)} ancla="middle" color={ROJO} giro={-5}>¿10 o 100?</Letra>
            <TobyVivo t={t} id="amc" piel={PIEL_AMIGO} espejo semilla={2.1} claves={[[0, "celebra"], [W(8, "ropa", 0), "piensa", { d: 0.25 }]]} caras={[[0, "feliz"], [W(8, "ropa", 0), "piensa"]]} x={800} y={1220} esc={0.9} />
            <TobyVivo t={t} id="tc" claves={[[S(8) - 0.4, "muestra", { d: 0.01 }], [S(8) + 0.4, "saluda", { d: 0.3 }]]} caras={[[0, "picaro"]]} x={260} y={1220} esc={0.92} extra={{ saluda: S(8) + 0.4 }} />
          </Svg>
        </Hoja>
      }
      frente={<Frente />} luz={{ foco: [520, 600] }} />
  );
}

const pinta = (pl, t) => (pl.id === "taller" ? <Taller t={t} /> : pl.id === "felicidades" ? <Felicidades t={t} /> : pl.id === "cierre" ? <Cierre t={t} /> : <Logo t={t} t0={E(8) + 0.2} />);

const SFX = [
  { t: 0.02, f: "p-tac", vol: 0.2 },
  { t: 0.5, f: "p-tac", vol: 0.14 },
  { t: W(1, "veinte", 0) - 0.15, f: "c-lapiz", vol: 0.22 },
  { t: S(2) - 0.05, f: "p-tarjeta", vol: 0.18 },
  { t: S(3) - 0.1, f: "p-whoosh-corto", vol: 0.15 },
  { t: W(3, "reparte", 0) - 0.1, f: "c-lapiz", vol: 0.22 },
  { t: W(4, "once", 0) - 0.15, f: "c-resalta", vol: 0.22 },
  { t: S(5) - 0.42, f: "c-hoja", vol: 0.16 },
  { t: tF, f: "c-sello", vol: 0.2 },
  { t: S(6) + 0.1, f: "c-lapiz", vol: 0.22 },
  { t: S(7) - 0.1, f: "p-pop", vol: 0.18 },
  { t: W(7, "barrio", 0) - 0.3, f: "p-tac", vol: 0.18 },
  { t: S(8) - 0.4, f: "c-hoja", vol: 0.16 },
  { t: E(8) + 0.15, f: "c-hoja", vol: 0.12 },
  { t: E(8) + 0.95, f: "c-firma", vol: 0.1 },
];

export function EconomiaEscala({ sinSonido = false, zonas = false }) {
  useCurrentFrame();
  return (
    <ReelCuaderno T={T} planos={PLANOS} pinta={pinta} sfx={SFX} sinSonido={sinSonido} zonas={zonas} subY={1430}
      volMusica={volumenPiano(T, { base: 0.18, baja: 0.06, silencios: [[tF - 0.5, tF + 0.05]] })}
      encima={() => <FiltrosVivos />} />
  );
}
