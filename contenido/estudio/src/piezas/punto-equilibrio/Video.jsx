/*
 * punto-equilibrio · «¿Cuántas empanadas para no perder?» — piel «Cuaderno vivo». Voz: Alma.
 * Formato «Felicidades, has creado X»: problema (vender empanadas en la U) → pasos (carrito de
 * 100.000 fijo; cada empanada deja 3.500 − 1.500 = 2.000; 100.000 ÷ 2.000 = 50) → «¡Felicidades!
 * Has creado el punto de equilibrio» → partes (fijos y variables; antes de 50 pierdes, desde 51
 * ganas, en la gráfica de ingresos contra costos). Cierre: solo el logo planck (R01).
 */
import { useCurrentFrame } from "remotion";
import { camara } from "../../comun/base.jsx";
import { ReelCuaderno, volumenPiano, Plano, Escritorio, Hoja, SelloTinta, circuloMano, flechaMano, AMARILLO, ROJO, BOLI } from "../../comun/cuaderno.jsx";
import { FiltrosVivos, FormaViva, Trazo, Letra, PIEL_AMIGO, crearTiempo, rampa, clamp01, lerp, sale, pulso, arco, entraSale, aDos, rebote } from "../../pieles/cuaderno-vivo/index.js";
import { HX, HY, CELDA_AZUL, Svg, rect, ovalo, Globo, TobyVivo, Frente, Logo } from "../../pieles/cuaderno-vivo/escena.jsx";
import DATOS from "./tiempos.js";

export const T = crearTiempo(DATOS, { extra: [0, 0.1, 0.1, 0.2, 0.35, 0.15, 0.15, 0.2], cola: 2.1, recorta: true, ritmo: 1.12 });
export const DURACION = T.DURACION_S;
const { S, E, W } = T;
const VERDE = "#2E9D5B";

const PLANOS = [
  { id: "carrito", desde: 0, entra: "corte" },
  { id: "felicidades", desde: S(5) - 0.42, entra: "hoja" },
  { id: "cierre", desde: S(8) - 0.4, entra: "hoja" },
  { id: "logo", desde: E(8) + 0.15, entra: "hoja" },
];
const escala = (x, y, e) => `translate(${x} ${y}) scale(${e}) translate(${-x} ${-y})`;

function Empanada({ t, x, y, p, esc = 1, id = "emp", humo = true }) {
  if (p <= 0) return null;
  return (
    <g transform={escala(x, y, esc)}>
      <FormaViva t={t} id={id} d={`M${x - 100} ${y + 30} Q${x - 96} ${y - 90} ${x} ${y - 92} Q${x + 96} ${y - 90} ${x + 100} ${y + 30} Q${x} ${y + 52} ${x - 100} ${y + 30} Z`} caja={[x - 100, y - 92, 200, 144]} color="#F0B44C" dibuja={p} />
      <Trazo t={t} d={Array.from({ length: 7 }, (_, k) => { const a = Math.PI * (0.1 + k * 0.13); return `M${x - Math.cos(a) * 82} ${y + 20 - Math.sin(a) * 92} l${-Math.cos(a) * 14} ${-Math.sin(a) * 14}`; }).join(" ")} p={clamp01(p * 2 - 1)} ancho={5} />
      {humo && [-30, 10, 50].map((dx, k) => <Trazo key={k} t={t} d={`M${x + dx} ${y - 110} q-12 -18 0 -34 q12 -18 0 -34`} p={clamp01(p * 2 - 1)} op={0.45 + 0.35 * Math.sin(aDos(t) * 6 + k)} ancho={5} />)}
    </g>
  );
}
function Carrito({ t, x, y, p, esc = 1 }) {
  if (p <= 0) return null;
  return (
    <g transform={escala(x, y, esc)}>
      <FormaViva t={t} id="toldo" d={`M${x - 150} ${y - 150} L${x + 150} ${y - 150} L${x + 170} ${y - 100} L${x - 170} ${y - 100} Z`} caja={[x - 170, y - 150, 340, 50]} color="#E8706A" dibuja={p} />
      <Trazo t={t} d={`M${x - 140} ${y - 100} L${x - 140} ${y - 10} M${x + 140} ${y - 100} L${x + 140} ${y - 10}`} p={p} ancho={7} />
      <FormaViva t={t} id="caja" d={rect(x - 160, y - 10, 320, 150, 12)} caja={[x - 160, y - 10, 320, 150]} color="#F7E2BD" dibuja={p} />
      <Letra t={t} x={x} y={y + 85} tam={48} p={clamp01(p * 2 - 0.8)} ancla="middle" giro={-2}>EMPANADAS</Letra>
      {[-100, 100].map((dx) => <FormaViva key={dx} t={t} id={`rueda${dx}`} d={ovalo(x + dx, y + 160, 30, 30)} caja={[x + dx - 30, y + 130, 60, 60]} color="#5B5D66" dibuja={p} rayado={false} />)}
    </g>
  );
}
function Etiqueta({ t, x, y, p, texto, color = "#FFE14D", tam = 54, giro = -4, w = 300 }) {
  if (p <= 0) return null;
  return (
    <g transform={`rotate(${giro} ${x + w / 2} ${y + 40})`}>
      <FormaViva t={t} id={`et-${x}-${y}`} d={`M${x} ${y} L${x + w} ${y} L${x + w + 34} ${y + 40} L${x + w} ${y + 80} L${x} ${y + 80} Z`} caja={[x, y, w + 34, 80]} color={color} dibuja={p} rayado={false} />
      <Letra t={t} x={x + w / 2} y={y + 58} tam={tam} p={clamp01(p * 2 - 0.6)} ancla="middle" giro={0}>{texto}</Letra>
    </g>
  );
}

/* ───────── poses ───────── */
const CLAVES_A = [
  [0, "muestra"],
  [W(1, "perder", 0), "piensa", { d: 0.3 }],
  [S(2) + 0.1, "senala", { d: 0.26 }],
  [S(3) + 0.1, "muestra", { d: 0.3 }],
  [S(4) + 0.1, "escribe", { d: 0.3 }],
  [W(4, "cincuenta", 0), "celebra", { d: 0.24, anticipa: 0.15 }],
];
const CARAS_A = [[0, "feliz"], [W(1, "perder", 0), "preocupado"], [S(2), "molesto"], [S(3), "picaro"], [S(4), "piensa"], [W(4, "cincuenta", 0), "feliz"]];
const tF = W(5, "Felicidades", 0.35);
const CLAVES_B = [
  [S(5) - 0.4, "agacha", { d: 0.01 }],
  [tF - 0.1, "salta", { d: 0.2, anticipa: 0.2 }],
  [tF + 0.2, "celebra", { d: 0.24, anticipa: 0.05, pasa: 0.14 }],
  [S(6) + 0.1, "senala", { d: 0.3 }],
  [W(7, "pierdes", 0), "hombros", { d: 0.3 }],
  [W(7, "ganas", 0), "celebra", { d: 0.24, anticipa: 0.15 }],
];
const CARAS_B = [[0, "feliz"], [S(6), "picaro"], [W(7, "pierdes", 0), "preocupado"], [W(7, "ganas", 0), "feliz"]];

/* ═════════ plano 1 · el carrito y la cuenta ═════════ */
function Carro({ t }) {
  const cam = camara(t, [[0, 1.08, 540, 800], [S(2), 1.03, 560, 820], [S(3), 1.05, 600, 780], [S(4), 1.02, 560, 860], [W(4, "cincuenta", 0), 1.12, 600, 840, "corte"], [E(4), 1.0, 560, 880]]);
  const emp = 0.8 + 0.2 * rampa(t, 0, 0.3);
  const rebota = Math.abs(Math.sin(aDos(t) * 5)) * 22 * (1 - rampa(t, S(2), 0.3));
  const carro = rampa(t, S(2) - 0.1, 0.5);
  const fijo = rampa(t, W(2, "cien", 0) - 0.1, 0.4);
  const costo = rampa(t, W(3, "quinientos", 0, 0) - 0.3, 0.4), precio = rampa(t, W(3, "quinientos", 0.8, 1) - 0.3, 0.4);
  const deja = rampa(t, W(4, "deja", 0) - 0.1, 0.4);
  const div = rampa(t, W(4, "entre", 0) - 0.4, 0.5);
  const cin = rampa(t, W(4, "cincuenta", 0) - 0.05, 0.4);
  /* las empanadas se van apilando en el carrito cuando sale el 50 */
  return (
    <Plano t={t} cam={cam} mesa={<Escritorio t={t} />}
      hoja={
        <Hoja x={HX} y={HY} w={1100} h={1880} giro={-0.6} celdaAzul={CELDA_AZUL} brillo={0.3 + 0.2 * Math.sin(t * 3)}>
          <Svg>
            <g transform={`translate(0 ${-rebota})`}>
              <Empanada t={t} x={lerp(560, 790, sale(carro))} y={lerp(560, 330, sale(carro))} p={emp} esc={lerp(1.7, 1, sale(carro))} />
            </g>
            <Letra t={t} x={560} y={760} tam={110} p={rampa(t, 0.1, 0.3) * (1 - carro)} ancla="middle" giro={-5} color={ROJO}>¿cuántas?</Letra>
            <Carrito t={t} x={290} y={420} p={carro} esc={1.1} />
            <Etiqueta t={t} x={100} y={650} p={fijo} texto="100.000 / mes" w={360} tam={62} />
            <Letra t={t} x={290} y={800} tam={64} p={rampa(t, W(2, "no", 0), 0.3)} ancla="middle" giro={-3} color="#5B5D66">vendas o no</Letra>
            <Etiqueta t={t} x={600} y={470} p={costo} texto="cuesta 1.500" color="#F8DAD6" w={330} tam={58} giro={3} />
            <Etiqueta t={t} x={600} y={580} p={precio} texto="vale 3.500" color="#DDF2E3" w={330} tam={58} giro={-2} />
            <Trazo t={t} d={flechaMano(960, 540, 960, 680, -50)} p={deja} color={VERDE} ancho={8} />
            <Letra t={t} x={790} y={770} tam={110} p={deja} ancla="middle" giro={-4} color={VERDE}>+2.000</Letra>
            {/* la cuenta grande */}
            <Letra t={t} x={630} y={960} tam={96} p={div} ancla="middle" giro={-2} color={BOLI}>100.000 ÷ 2.000</Letra>
            <Letra t={t} x={790} y={1150} tam={200} p={cin} ancla="middle" giro={-6} color={ROJO}>= 50</Letra>
            <Trazo t={t} d={circuloMano(830, 1090, 170, 110)} p={rampa(t, W(4, "empanadas", 0), 0.3)} color={ROJO} ancho={8} />
            <TobyVivo t={t} id="ta" claves={CLAVES_A} caras={CARAS_A} x={190} y={1270} esc={0.8} dibuja={0.9 + rampa(t, 0, 0.3) * 0.1} />
          </Svg>
        </Hoja>
      }
      frente={<Frente />} luz={{ foco: [420, 440] }} />
  );
}

/* ═════════ plano 2 · ¡Felicidades! la gráfica ═════════ */
const GX0 = 170, GY0 = 1000, GW = 780, GH = 600; // ejes: x = empanadas (0..100), y = plata (0..300.000)
const gx = (n) => GX0 + (n / 100) * GW, gy = (v) => GY0 - (v / 300000) * GH;
function Felicidades({ t }) {
  const cam = camara(t, [[S(5) - 0.4, 1.0, 540, 880], [tF - 0.05, 1.0, 540, 880], [tF + 0.12, 1.12, 560, 800, "corte"], [S(6), 1.02, 540, 820], [S(7), 1.04, 560, 800], [E(7), 0.98, 540, 840]]);
  const golpe = pulso(t, tF, 0.25);
  const salto = rampa(t, tF - 0.3, 0.42), va = rampa(t, S(6) - 0.15, 0.55);
  const [x1, y1] = arco(salto, [190, 1270], [440, 1220], 140);
  const [tbX, tbY] = va > 0 ? arco(va, [440, 1220], [190, 1330], 100) : [x1, y1];
  const tbE = lerp(0.9, 0.72, entraSale(va));
  const palabra = rampa(t, tF + 0.05, 0.5) * (1 - rampa(t, S(6) - 0.2, 0.25));
  const ejes = rampa(t, S(6) - 0.15, 0.4);
  const fijos = rampa(t, W(6, "cien", 0) - 0.1, 0.5);
  const varia = rampa(t, W(6, "quinientos", 0) - 0.1, 0.9);
  const ingr = rampa(t, S(7) - 0.2, 0.7);
  const punto = rampa(t, W(7, "cincuenta", 0) - 0.1, 0.35);
  const rojo = rampa(t, W(7, "pierdes", 0) - 0.1, 0.4), verde = rampa(t, W(7, "ganas", 0) - 0.1, 0.4);
  /* costo total = 100.000 + 1.500·n ; ingreso = 3.500·n ; se cruzan en n = 50 (175.000) */
  const n1 = lerp(0, 100, varia), n2 = lerp(0, 85, ingr);
  return (
    <Plano t={t} cam={{ ...cam, x: cam.x + golpe * 10 * Math.sin(t * 90), y: cam.y + golpe * 8 }} mesa={<Escritorio t={t} />}
      hoja={
        <Hoja x={HX} y={HY} w={1100} h={1880} giro={0.5} celdaAzul={CELDA_AZUL} brillo={0.3 + golpe}>
          <Svg>
            <g opacity={palabra > 0 ? 1 : 0}>
              <Letra t={t} x={540} y={480} tam={120} p={clamp01(palabra * 1.6)} ancla="middle" color={BOLI} giro={-3}>punto de</Letra>
              <Letra t={t} x={540} y={615} tam={130} p={clamp01(palabra * 1.6 - 0.4)} ancla="middle" color={BOLI} giro={-2}>equilibrio</Letra>
              <path d={`M220 552 Q540 536 860 552 L862 642 Q540 656 222 644 Z`} fill={AMARILLO} opacity={0.7 * clamp01(palabra * 2 - 0.8)} style={{ mixBlendMode: "multiply" }} />
            </g>
            <g opacity={ejes > 0 ? 1 : 0}>
              {/* zonas */}
              <path d={`M${gx(0)} ${gy(100000)} L${gx(50)} ${gy(175000)} L${gx(0)} ${gy(0)} Z`} fill="#F8DAD6" opacity={0.85 * rojo} />
              <path d={`M${gx(50)} ${gy(175000)} L${gx(85)} ${gy(297500)} L${gx(85)} ${gy(227500)} Z`} fill="#CDEBD6" opacity={0.9 * verde} />
              <Letra t={t} x={gx(18)} y={gy(60000)} tam={62} p={rojo} giro={-3} color={ROJO}>pierdes</Letra>
              <Letra t={t} x={gx(64)} y={gy(282000)} tam={62} p={verde} giro={-3} color={VERDE}>ganas</Letra>
              <Trazo t={t} d={`M${GX0} ${GY0 - GH - 30} L${GX0} ${GY0} L${GX0 + GW + 20} ${GY0}`} p={ejes} ancho={8} />
              <Letra t={t} x={GX0 + GW} y={GY0 + 60} tam={46} p={ejes} ancla="end" giro={0}>empanadas</Letra>
              {/* fijos: línea plana */}
              <Trazo t={t} d={`M${gx(0)} ${gy(100000)} L${gx(100)} ${gy(100000) - 3}`} p={fijos} color="#55618A" ancho={10} />
              <Letra t={t} x={gx(100)} y={gy(100000) + 54} tam={50} p={fijos} ancla="end" giro={0} color="#55618A">fijos: 100.000</Letra>
              {/* costo total */}
              {varia > 0 && <Trazo t={t} d={`M${gx(0)} ${gy(100000)} L${gx(n1)} ${gy(100000 + 1500 * n1)}`} p={1} color={ROJO} ancho={10} />}
              <Letra t={t} x={gx(100)} y={gy(250000) - 26} tam={48} p={rampa(t, W(6, "variables", 0), 0.4)} ancla="end" giro={-4} color={ROJO}>+ 1.500 c/u</Letra>
              {/* ingresos */}
              {ingr > 0 && <Trazo t={t} d={`M${gx(0)} ${gy(0)} L${gx(n2)} ${gy(3500 * n2)}`} p={1} color={VERDE} ancho={10} />}
              {/* el cruce */}
              {punto > 0 && <g transform={escala(gx(50), gy(175000), 0.6 + 0.4 * rebote(punto))}>
                <circle cx={gx(50)} cy={gy(175000)} r={26} fill={AMARILLO} stroke="#2E3038" strokeWidth={6} />
              </g>}
              <Trazo t={t} d={`M${gx(50)} ${gy(175000)} L${gx(50)} ${GY0}`} p={punto} ancho={6} op={0.7} />
              <Letra t={t} x={gx(50)} y={GY0 + 64} tam={70} p={punto} ancla="middle" giro={-2} color={BOLI}>50</Letra>
            </g>
            <TobyVivo t={t} id="tb" claves={CLAVES_B} caras={CARAS_B} x={tbX} y={tbY} esc={tbE} extra={{ impacto: tF + 0.12 }} />
          </Svg>
          {palabra > 0.01 && <SelloTinta p={rampa(t, tF, 0.4)} x={480} y={318} texto="¡FELICIDADES!" color={ROJO} giro={-7} tam={60} />}
        </Hoja>
      }
      frente={<Frente />} luz={{ foco: [460, 460], fuerza: 1 + golpe * 0.8 }} />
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
            <Globo t={t} x={440} y={300} w={560} h={170} p={rampa(t, S(8) - 0.2, 0.45)} texto="¡voy a emprender!" tam={70} cola={[800, 760]} />
            <Letra t={t} x={330} y={720} tam={90} p={rampa(t, W(8, "emprender", 0), 0.4)} ancla="middle" color={ROJO} giro={-6}>¿y tu 50?</Letra>
            <Carrito t={t} x={560} y={620} p={rampa(t, S(8) - 0.1, 0.4)} esc={0.55} />
            <TobyVivo t={t} id="amc" piel={PIEL_AMIGO} espejo semilla={2.1} claves={[[0, "celebra"], [W(8, "emprender", 0.2), "piensa", { d: 0.3 }]]} caras={[[0, "feliz"], [W(8, "emprender", 0.2), "piensa"]]} x={800} y={1220} esc={0.9} />
            <TobyVivo t={t} id="tc" claves={[[S(8) - 0.4, "muestra", { d: 0.01 }], [S(8) + 0.4, "saluda", { d: 0.3 }]]} caras={[[0, "picaro"]]} x={260} y={1220} esc={0.92} extra={{ saluda: S(8) + 0.4 }} />
          </Svg>
        </Hoja>
      }
      frente={<Frente />} luz={{ foco: [520, 600] }} />
  );
}

const pinta = (pl, t) => (pl.id === "carrito" ? <Carro t={t} /> : pl.id === "felicidades" ? <Felicidades t={t} /> : pl.id === "cierre" ? <Cierre t={t} /> : <Logo t={t} t0={E(8) + 0.2} />);

const SFX = [
  { t: 0.02, f: "p-pop", vol: 0.35 },
  { t: S(2) - 0.1, f: "p-whoosh-corto", vol: 0.3 },
  { t: W(2, "cien", 0) - 0.1, f: "p-tarjeta", vol: 0.3 },
  { t: W(3, "quinientos", 0, 0) - 0.3, f: "c-lapiz", vol: 0.35 },
  { t: W(3, "quinientos", 0.8, 1) - 0.3, f: "c-lapiz", vol: 0.35 },
  { t: W(4, "deja", 0) - 0.1, f: "p-moneda", vol: 0.3 },
  { t: W(4, "entre", 0) - 0.4, f: "c-lapiz", vol: 0.4 },
  { t: W(4, "cincuenta", 0) - 0.05, f: "c-resalta", vol: 0.45 },
  { t: S(5) - 0.42, f: "c-hoja", vol: 0.22 },
  { t: tF, f: "c-sello", vol: 0.25 },
  { t: tF, f: "p-brillo", vol: 0.15 },
  { t: W(6, "fijos", 0) - 0.4, f: "c-lapiz", vol: 0.35 },
  { t: W(6, "variables", 0) - 0.4, f: "c-lapiz", vol: 0.35 },
  { t: S(7) - 0.2, f: "c-lapiz", vol: 0.35 },
  { t: W(7, "cincuenta", 0) - 0.1, f: "p-pop", vol: 0.35 },
  { t: W(7, "ganas", 0) - 0.1, f: "p-brillo", vol: 0.2 },
  { t: S(8) - 0.4, f: "c-hoja", vol: 0.22 },
  { t: E(8) + 0.15, f: "c-hoja", vol: 0.22 },
  { t: E(8) + 0.95, f: "c-firma", vol: 0.17 },
];

export function PuntoEquilibrio({ sinSonido = false, zonas = false }) {
  useCurrentFrame();
  return (
    <ReelCuaderno T={T} planos={PLANOS} pinta={pinta} sfx={SFX} sinSonido={sinSonido} zonas={zonas} subY={1430}
      volMusica={volumenPiano(T, { base: 0.34, baja: 0.22, silencios: [[tF - 0.5, tF + 0.05]] })}
      encima={() => <FiltrosVivos />} />
  );
}
