/*
 * inventa-dinero · «Has creado el dinero» — piel «Cuaderno vivo». Voz: Isabel.
 * Formato «Felicidades, has creado X»: problema (papas por zapatos, el zapatero no quiere papas;
 * el panadero tampoco) → pasos (algo que todos acepten: conchas; papas → conchas → zapatos) →
 * «¡Felicidades! Has creado el dinero» → partes (cambiar, poner precio, guardar valor; sin él,
 * la cadena del trueque se rompe). Cierre: solo el logo planck (R01).
 * 6-dic: guion de 76 palabras (meta 20–30 s) y música más baja fuera de la voz (R10).
 */
import { useCurrentFrame } from "remotion";
import { camara } from "../../comun/base.jsx";
import { ReelCuaderno, volumenPiano, Plano, Escritorio, Hoja, SelloTinta, circuloMano, flechaMano, AMARILLO, ROJO, BOLI } from "../../comun/cuaderno.jsx";
import { FiltrosVivos, FormaViva, Trazo, Letra, PIEL_AMIGO, crearTiempo, rampa, clamp01, lerp, sale, pulso, arco, entraSale, aDos, rebote } from "../../pieles/cuaderno-vivo/index.js";
import { HX, HY, CELDA_AZUL, Svg, rect, ovalo, Globo, TobyVivo, Chulo, Equis, Frente, Logo } from "../../pieles/cuaderno-vivo/escena.jsx";
import DATOS from "./tiempos.js";

export const T = crearTiempo(DATOS, { extra: [0, 0.05, 0.05, 0.1, 0.3, 0.1, 0.1, 0.15], cola: 1.8, recorta: true, ritmo: 1.2 });
export const DURACION = T.DURACION_S;
const { S, E, W } = T;
const VERDE = "#2E9D5B";

const PLANOS = [
  { id: "trueque", desde: 0, entra: "corte" },
  { id: "felicidades", desde: S(5) - 0.42, entra: "hoja" },
  { id: "cierre", desde: S(8) - 0.4, entra: "hoja" },
  { id: "logo", desde: E(8) + 0.15, entra: "hoja" },
];
const escala = (x, y, e) => `translate(${x} ${y}) scale(${e}) translate(${-x} ${-y})`;

/* ───────── objetos ───────── */
function Papas({ t, x, y, p, esc = 1, id = "papas" }) {
  if (p <= 0) return null;
  return (
    <g transform={escala(x, y, esc)}>
      <FormaViva t={t} id={`${id}-saco`} d={`M${x - 90} ${y + 80} Q${x - 110} ${y - 40} ${x - 50} ${y - 70} L${x + 50} ${y - 70} Q${x + 110} ${y - 40} ${x + 90} ${y + 80} Z`} caja={[x - 110, y - 70, 220, 150]} color="#D9B98A" dibuja={p} />
      {[[-40, -80], [10, -95], [50, -78]].map(([dx, dy], k) => (
        <FormaViva key={k} t={t} id={`${id}-p${k}`} d={ovalo(x + dx, y + dy, 34, 26)} caja={[x + dx - 34, y + dy - 26, 68, 52]} color="#B98A52" dibuja={clamp01(p * 1.5 - 0.3 - k * 0.1)} rayado={false} />
      ))}
      <Letra t={t} x={x} y={y + 40} tam={44} p={clamp01(p * 2 - 0.8)} ancla="middle" giro={-3}>PAPAS</Letra>
    </g>
  );
}
function Zapato({ t, x, y, p, esc = 1, id = "zap" }) {
  if (p <= 0) return null;
  return (
    <g transform={escala(x, y, esc)}>
      <FormaViva t={t} id={id} d={`M${x - 110} ${y + 40} L${x - 110} ${y - 50} Q${x - 70} ${y - 62} ${x - 40} ${y - 48} Q${x - 10} ${y - 10} ${x + 60} ${y - 4} Q${x + 120} ${y + 4} ${x + 118} ${y + 40} Z`} caja={[x - 110, y - 62, 230, 102]} color="#C0504A" dibuja={p} />
      <Trazo t={t} d={`M${x - 112} ${y + 46} L${x + 120} ${y + 43}`} p={p} ancho={9} />
      <Trazo t={t} d={`M${x - 50} ${y - 30} l30 6 M${x - 40} ${y - 14} l30 5`} p={clamp01(p * 2 - 1)} ancho={5} color="#FFFFFF" />
    </g>
  );
}
function Pan({ t, x, y, p, esc = 1, id = "pan" }) {
  if (p <= 0) return null;
  return (
    <g transform={escala(x, y, esc)}>
      <FormaViva t={t} id={id} d={ovalo(x, y, 110, 52)} caja={[x - 110, y - 52, 220, 104]} color="#E8B25E" dibuja={p} />
      <Trazo t={t} d={`M${x - 50} ${y - 30} q12 22 0 50 M${x} ${y - 36} q12 26 0 60 M${x + 50} ${y - 30} q12 22 0 50`} p={clamp01(p * 2 - 1)} ancho={5} />
    </g>
  );
}
function Concha({ t, x, y, p, esc = 1, id = "con", color = "#F4C9B8" }) {
  if (p <= 0) return null;
  return (
    <g transform={escala(x, y, esc * (0.7 + 0.3 * rebote(clamp01(p))))}>
      <FormaViva t={t} id={id} d={`M${x} ${y + 44} L${x - 62} ${y - 6} Q${x - 60} ${y - 58} ${x} ${y - 62} Q${x + 60} ${y - 58} ${x + 62} ${y - 6} Z`} caja={[x - 62, y - 62, 124, 106]} color={color} dibuja={p} rayado={false} />
      <Trazo t={t} d={`M${x} ${y + 40} L${x - 34} ${y - 44} M${x} ${y + 40} L${x + 2} ${y - 58} M${x} ${y + 40} L${x + 36} ${y - 44}`} p={clamp01(p * 2 - 1)} ancho={5} />
    </g>
  );
}

/* ───────── poses ───────── */
const CLAVES_A = [
  [0, "muestra"],
  [W(1, "zapatos", 0), "senala", { d: 0.28 }],
  [W(1, "pero", 0), "hombros", { d: 0.3 }],
  [S(2) + 0.1, "piensa", { d: 0.3 }],
  [S(3) + 0.05, "sorpresa", { d: 0.22, anticipa: 0.12 }],
  [W(3, "conchas", 0), "muestra", { d: 0.28 }],
  [S(4) + 0.1, "senala", { d: 0.3 }],
  [W(4, "zapatos", 0), "celebra", { d: 0.24, anticipa: 0.15 }],
];
const CARAS_A = [[0, "neutral"], [W(1, "pero", 0), "molesto"], [S(2), "preocupado"], [S(3), "sorpresa"], [W(3, "conchas", 0), "picaro"], [W(4, "zapatos", 0), "feliz"]];
const tF = W(5, "Felicidades", 0.35);
const CLAVES_B = [
  [S(5) - 0.4, "agacha", { d: 0.01 }],
  [tF - 0.1, "salta", { d: 0.2, anticipa: 0.2 }],
  [tF + 0.2, "celebra", { d: 0.24, anticipa: 0.05, pasa: 0.14 }],
  [S(6) + 0.1, "senala", { d: 0.3 }],
  [S(7) + 0.05, "hombros", { d: 0.3 }],
];
const CARAS_B = [[0, "feliz"], [S(6), "picaro"], [S(7), "preocupado"]];

/* ═════════ plano 1 · el trueque que no cuadra ═════════ */
function Trueque({ t }) {
  const cam = camara(t, [[0, 1.1, 520, 760], [S(2), 1.02, 560, 780], [S(3), 1.08, 560, 860, "corte"], [S(4), 1.0, 540, 820], [W(4, "zapatos", 0), 1.06, 560, 800], [E(4), 1.0, 540, 820]]);
  const papas = 0.85 + 0.15 * rampa(t, 0, 0.3); /* el cuadro 0 ya tiene las papas */
  const zap = rampa(t, W(1, "zapatos", 0) - 0.15, 0.4);
  const noZap = rampa(t, W(1, "pero", 0), 0.35) * (1 - rampa(t, S(2) - 0.1, 0.2));
  const pan = rampa(t, W(2, "pan", 0) - 0.15, 0.4);
  const noPan = rampa(t, W(2, "tampoco", 0) - 0.1, 0.35);
  const sube = sale(rampa(t, S(3) - 0.15, 0.5)); /* la escena del trueque sube y deja sitio a las conchas */
  const c1 = rampa(t, W(3, "conchas", 0) - 0.1, 0.35), sal = rampa(t, W(3, "sal", 0) - 0.05, 0.3), met = rampa(t, W(3, "metal", 0) - 0.05, 0.3);
  const f1 = rampa(t, W(4, "conchas", 0) - 0.15, 0.4), f2 = rampa(t, W(4, "compras", 0) - 0.15, 0.4);
  const tiembla = pulso(t, W(1, "pero", 0), 0.25) * 6 * Math.sin(t * 70);
  return (
    <Plano t={t} cam={{ ...cam, x: cam.x + tiembla }} mesa={<Escritorio t={t} />}
      hoja={
        <Hoja x={HX} y={HY} w={1100} h={1880} giro={-0.6} celdaAzul={CELDA_AZUL} brillo={0.3 + 0.2 * Math.sin(t * 3)}>
          <Svg>
            <g transform={`translate(0 ${120 - sube * 200})`} opacity={1 - 0.85 * sube}>
              <Papas t={t} x={200} y={420} p={papas} esc={lerp(1.4, 1, sale(zap))} />
              <Trazo t={t} d={flechaMano(330, 380, 610, 380, -40)} p={zap} ancho={7} />
              <Zapato t={t} x={770} y={390} p={zap} />
              <Globo t={t} x={560} y={500} w={420} h={130} p={noZap} texto="¿papas? no." tam={60} cola={[860, 760]} />
              <Equis t={t} x={470} y={360} p={noZap} />
              <Trazo t={t} d={flechaMano(780, 480, 780, 640, 40)} p={pan} ancho={7} />
              <Pan t={t} x={780} y={720} p={pan} />
              <Globo t={t} x={250} y={820} w={560} h={130} p={noPan} texto="¿papas? tampoco." tam={52} cola={[700, 770]} />
            </g>
            {/* algo que todos acepten */}
            <g opacity={c1 > 0 ? 1 : 0}>
              <Concha t={t} x={300} y={620} p={c1} esc={1.4} id="c1" />
              <Concha t={t} x={440} y={650} p={c1} esc={1.05} id="c2" color="#F7DCCF" />
              <Letra t={t} x={600} y={650} tam={84} p={sal} giro={-4} color="#5B5D66">sal</Letra>
              <Letra t={t} x={770} y={670} tam={84} p={met} giro={3} color="#55618A">metal</Letra>
              <Trazo t={t} d={circuloMano(360, 630, 170, 110)} p={rampa(t, W(3, "metal", 0.6), 0.3)} color={ROJO} ancho={8} />
            </g>
            {/* la cadena que ahora sí funciona: papas → concha → zapatos */}
            <Papas t={t} x={230} y={1010} p={f1} esc={0.7} id="pp1" />
            <Trazo t={t} d={flechaMano(330, 990, 470, 986, -20)} p={f1} color={VERDE} ancho={8} />
            <Concha t={t} x={560} y={990} p={f1} esc={0.9} id="c3" />
            <Trazo t={t} d={flechaMano(650, 986, 780, 990, -20)} p={f2} color={VERDE} ancho={8} />
            <Zapato t={t} x={880} y={1000} p={f2} esc={0.7} id="zap2" />
            <Chulo t={t} x={880} y={880} p={rampa(t, W(4, "zapatos", 0), 0.3)} />
            <TobyVivo t={t} id="ta" claves={CLAVES_A} caras={CARAS_A} x={170} y={1290} esc={0.74} dibuja={0.9 + rampa(t, 0, 0.3) * 0.1} />
          </Svg>
        </Hoja>
      }
      frente={<Frente />} luz={{ foco: [460, 480] }} />
  );
}

/* ═════════ plano 2 · ¡Felicidades! las tres funciones ═════════ */
function Felicidades({ t }) {
  const cam = camara(t, [[S(5) - 0.4, 1.0, 540, 880], [tF - 0.05, 1.0, 540, 880], [tF + 0.12, 1.12, 560, 800, "corte"], [S(6), 1.02, 540, 820], [S(7), 1.05, 560, 860], [E(7), 0.98, 540, 840]]);
  const golpe = pulso(t, tF, 0.25);
  const salto = rampa(t, tF - 0.3, 0.42), va = rampa(t, S(6) - 0.15, 0.55);
  const [x1, y1] = arco(salto, [190, 1270], [440, 1220], 140);
  const [tbX, tbY] = va > 0 ? arco(va, [440, 1220], [170, 1330], 100) : [x1, y1];
  const tbE = lerp(0.9, 0.7, entraSale(va));
  const palabra = rampa(t, tF + 0.05, 0.5);
  const sube = sale(rampa(t, S(6) - 0.2, 0.4));
  const f1 = rampa(t, W(6, "cambiar", 0) - 0.1, 0.4), f2 = rampa(t, W(6, "precio", 0) - 0.1, 0.4), f3 = rampa(t, W(6, "guardar", 0) - 0.1, 0.4);
  const sin = rampa(t, S(7) - 0.1, 0.4);
  const rompe = rampa(t, W(7, "justo", 0) - 0.1, 0.35);
  return (
    <Plano t={t} cam={{ ...cam, x: cam.x + golpe * 10 * Math.sin(t * 90), y: cam.y + golpe * 8 }} mesa={<Escritorio t={t} />}
      hoja={
        <Hoja x={HX} y={HY} w={1100} h={1880} giro={0.5} celdaAzul={CELDA_AZUL} brillo={0.3 + golpe}>
          <Svg>
            <g transform={`translate(0 ${-sube * 210}) ${escala(540, 560, lerp(1, 0.7, sube))}`}>
              <Letra t={t} x={540} y={600} tam={170} p={clamp01(palabra * 1.6)} ancla="middle" color={BOLI} giro={-3}>el dinero</Letra>
              <path d={`M200 528 Q540 510 880 528 L882 630 Q540 646 202 632 Z`} fill={AMARILLO} opacity={0.7 * clamp01(palabra * 2 - 0.8)} style={{ mixBlendMode: "multiply" }} />
              <Concha t={t} x={540} y={810} p={palabra} esc={1.5} id="cf" />
            </g>
            {/* las tres funciones */}
            <g opacity={1 - 0.6 * sin}>
              <Concha t={t} x={200} y={700} p={f1} esc={0.8} id="f1c" />
              <Trazo t={t} d={`M140 790 q60 -40 120 0 M262 790 l-18 -16 M262 790 l-22 6`} p={f1} ancho={7} color={VERDE} />
              <Letra t={t} x={200} y={880} tam={60} p={f1} ancla="middle" giro={-3} color={VERDE}>cambiar</Letra>
              <FormaViva t={t} id="etq" d={`M470 650 L640 650 L680 700 L640 750 L470 750 Z`} caja={[470, 650, 210, 100]} color="#FFE14D" dibuja={f2} rayado={false} />
              <Letra t={t} x={560} y={718} tam={50} p={clamp01(f2 * 2 - 0.6)} ancla="middle" giro={0}>3 conchas</Letra>
              <Letra t={t} x={570} y={880} tam={60} p={f2} ancla="middle" giro={-2} color={BOLI}>poner precio</Letra>
              <FormaViva t={t} id="cofre" d={rect(800, 640, 170, 130, 16)} caja={[800, 640, 170, 130]} color="#B98A52" dibuja={f3} />
              <Trazo t={t} d={`M800 690 L972 688`} p={f3} ancho={6} />
              <Letra t={t} x={885} y={880} tam={60} p={f3} ancla="middle" giro={-3} color="#55618A">guardar</Letra>
            </g>
            {/* sin dinero: la cadena del trueque */}
            <g opacity={sin > 0 ? 1 : 0}>
              <Letra t={t} x={560} y={1010} tam={70} p={sin} ancla="middle" giro={-3} color={ROJO}>sin dinero:</Letra>
              <Papas t={t} x={400} y={1150} p={sin} esc={0.6} id="pp2" />
              <Trazo t={t} d={`M470 1130 L560 1128`} p={sin} ancho={7} />
              <Letra t={t} x={640} y={1150} tam={90} p={sin} ancla="middle" giro={0} color={ROJO}>?</Letra>
              <Trazo t={t} d={`M710 1130 L820 1132`} p={sin} ancho={7} />
              <Zapato t={t} x={900} y={1140} p={sin} esc={0.6} id="zap3" />
              <Equis t={t} x={640} y={1120} p={rompe} tam={1.3} />
            </g>
            <TobyVivo t={t} id="tb" claves={CLAVES_B} caras={CARAS_B} x={tbX} y={tbY} esc={tbE} extra={{ impacto: tF + 0.12 }} />
          </Svg>
          {palabra > 0.01 && sube < 0.3 && <SelloTinta p={rampa(t, tF, 0.4)} x={480} y={318} texto="¡FELICIDADES!" color={ROJO} giro={-7} tam={60} />}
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
            <Globo t={t} x={420} y={300} w={580} h={170} p={rampa(t, S(8) - 0.2, 0.45)} texto="la plata no sirve…" tam={64} cola={[800, 760]} />
            <Concha t={t} x={560} y={680} p={rampa(t, W(8, "nada", 0) - 0.1, 0.4)} esc={1.2} id="cc" />
            <Letra t={t} x={300} y={720} tam={86} p={rampa(t, W(8, "nada", 0), 0.4)} ancla="middle" color={ROJO} giro={-6}>¿seguro?</Letra>
            <TobyVivo t={t} id="amc" piel={PIEL_AMIGO} espejo semilla={2.1} claves={[[0, "cruzado"], [W(8, "nada", 0.2), "sorpresa", { d: 0.25 }]]} caras={[[0, "molesto"], [W(8, "nada", 0.2), "sorpresa"]]} x={800} y={1220} esc={0.9} />
            <TobyVivo t={t} id="tc" claves={[[S(8) - 0.4, "muestra", { d: 0.01 }], [S(8) + 0.4, "saluda", { d: 0.3 }]]} caras={[[0, "picaro"]]} x={260} y={1220} esc={0.92} extra={{ saluda: S(8) + 0.4 }} />
          </Svg>
        </Hoja>
      }
      frente={<Frente />} luz={{ foco: [520, 600] }} />
  );
}

const pinta = (pl, t) => (pl.id === "trueque" ? <Trueque t={t} /> : pl.id === "felicidades" ? <Felicidades t={t} /> : pl.id === "cierre" ? <Cierre t={t} /> : <Logo t={t} t0={E(8) + 0.2} />);

/* efectos más bajos que el 5-dic: nada fuera de la voz pasa de la voz (R10) */
const SFX = [
  { t: 0.02, f: "p-pop", vol: 0.28 },
  { t: W(1, "zapatos", 0) - 0.15, f: "c-lapiz", vol: 0.28 },
  { t: W(1, "pero", 0), f: "p-error", vol: 0.18 },
  { t: W(2, "pan", 0) - 0.15, f: "c-lapiz", vol: 0.28 },
  { t: W(2, "tampoco", 0) - 0.1, f: "p-error", vol: 0.16 },
  { t: W(3, "conchas", 0) - 0.1, f: "p-moneda", vol: 0.25 },
  { t: W(4, "conchas", 0) - 0.15, f: "c-lapiz", vol: 0.28 },
  { t: W(4, "zapatos", 0) - 0.1, f: "c-resalta", vol: 0.3 },
  { t: S(5) - 0.42, f: "c-hoja", vol: 0.16 },
  { t: tF, f: "c-sello", vol: 0.2 },
  { t: W(6, "cambiar", 0) - 0.1, f: "p-pop", vol: 0.22 },
  { t: W(6, "precio", 0) - 0.1, f: "p-pop", vol: 0.22 },
  { t: W(6, "guardar", 0) - 0.1, f: "p-pop", vol: 0.22 },
  { t: W(7, "justo", 0) - 0.1, f: "p-error", vol: 0.16 },
  { t: S(8) - 0.4, f: "c-hoja", vol: 0.16 },
  { t: E(8) + 0.15, f: "c-hoja", vol: 0.12 },
  { t: E(8) + 0.95, f: "c-firma", vol: 0.1 },
];

export function InventaDinero({ sinSonido = false, zonas = false }) {
  useCurrentFrame();
  return (
    <ReelCuaderno T={T} planos={PLANOS} pinta={pinta} sfx={SFX} sinSonido={sinSonido} zonas={zonas} subY={1430}
      volMusica={volumenPiano(T, { base: 0.18, baja: 0.06, silencios: [[tF - 0.5, tF + 0.05]] })}
      encima={() => <FiltrosVivos />} />
  );
}
