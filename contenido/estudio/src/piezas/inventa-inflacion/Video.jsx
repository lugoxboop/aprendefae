/*
 * inventa-inflacion · «Has creado la inflación» — piel «Cuaderno vivo». Voz: Gaby.
 * Formato «Felicidades, has creado X»: problema (isla con 10 cocos y 10 conchas; 1 coco = 1 concha)
 * → pasos (el jefe fabrica 10 conchas más; siguen 10 cocos; cada coco cuesta 2) → «¡Felicidades!
 * Has creado la inflación» → para qué sirve (más dinero para las mismas cosas sube precios; por eso
 * el Banco de la República vigila cuánta plata circula). Cierre: solo planck.
 * Sigue el hilo de «inventa-dinero» (las conchas). 27–30 s, música y efectos bajos (R10).
 */
import { useCurrentFrame } from "remotion";
import { camara } from "../../comun/base.jsx";
import { ReelCuaderno, volumenPiano, Plano, Escritorio, Hoja, SelloTinta, circuloMano, flechaMano, AMARILLO, ROJO, BOLI } from "../../comun/cuaderno.jsx";
import { FiltrosVivos, FormaViva, Trazo, Letra, PIEL_AMIGO, crearTiempo, rampa, clamp01, lerp, sale, pulso, arco, entraSale, aDos, rebote } from "../../pieles/cuaderno-vivo/index.js";
import { HX, HY, CELDA_AZUL, Svg, rect, ovalo, Globo, TobyVivo, Frente, Logo } from "../../pieles/cuaderno-vivo/escena.jsx";
import DATOS from "./tiempos.js";

export const T = crearTiempo(DATOS, { extra: [0, 0.05, 0.05, 0.1, 0.3, 0.1, 0.1, 0.15], cola: 1.8, recorta: true, ritmo: 1.14 });
export const DURACION = T.DURACION_S;
const { S, E, W } = T;
const VERDE = "#2E9D5B", MAR = "#9DC3E6";

const PLANOS = [
  { id: "isla", desde: 0, entra: "corte" },
  { id: "felicidades", desde: S(5) - 0.42, entra: "hoja" },
  { id: "cierre", desde: S(8) - 0.4, entra: "hoja" },
  { id: "logo", desde: E(8) + 0.15, entra: "hoja" },
];
const escala = (x, y, e) => `translate(${x} ${y}) scale(${e}) translate(${-x} ${-y})`;

function Coco({ t, x, y, p, id, esc = 1 }) {
  if (p <= 0) return null;
  return (
    <g transform={escala(x, y, esc * (0.7 + 0.3 * rebote(clamp01(p))))}>
      <FormaViva t={t} id={id} d={ovalo(x, y, 34, 32)} caja={[x - 34, y - 32, 68, 64]} color="#8A5A34" dibuja={p} rayado={false} />
      <Trazo t={t} d={`M${x - 10} ${y - 12} l3 3 M${x + 8} ${y - 14} l3 3 M${x - 1} ${y + 2} l3 3`} p={clamp01(p * 2 - 1)} ancho={5} color="#3A2A1C" />
    </g>
  );
}
function Concha({ t, x, y, p, esc = 1, id, color = "#F4C9B8" }) {
  if (p <= 0) return null;
  return (
    <g transform={escala(x, y, esc * (0.7 + 0.3 * rebote(clamp01(p))))}>
      <FormaViva t={t} id={id} d={`M${x} ${y + 30} L${x - 42} ${y - 4} Q${x - 40} ${y - 40} ${x} ${y - 42} Q${x + 40} ${y - 40} ${x + 42} ${y - 4} Z`} caja={[x - 42, y - 42, 84, 72]} color={color} dibuja={p} rayado={false} />
      <Trazo t={t} d={`M${x} ${y + 26} L${x - 22} ${y - 30} M${x} ${y + 26} L${x + 2} ${y - 38} M${x} ${y + 26} L${x + 24} ${y - 30}`} p={clamp01(p * 2 - 1)} ancho={4} />
    </g>
  );
}
function Precio({ t, x, y, p, texto, color = "#FFE14D", giro = -4, tam = 60, w = 380, id }) {
  if (p <= 0) return null;
  return (
    <g transform={`rotate(${giro} ${x} ${y})`}>
      <FormaViva t={t} id={id} d={`M${x - w / 2} ${y - 46} L${x + w / 2} ${y - 46} L${x + w / 2 + 34} ${y} L${x + w / 2} ${y + 46} L${x - w / 2} ${y + 46} Z`} caja={[x - w / 2, y - 46, w + 34, 92]} color={color} dibuja={p} rayado={false} />
      <Letra t={t} x={x + 10} y={y + 20} tam={tam} p={clamp01(p * 2 - 0.6)} ancla="middle" giro={0}>{texto}</Letra>
    </g>
  );
}
const COCOS = Array.from({ length: 10 }, (_, k) => [200 + (k % 5) * 90, 760 + Math.floor(k / 5) * 84]);
const CONCHAS = Array.from({ length: 20 }, (_, k) => [640 + (k % 5) * 66, 730 + Math.floor(k / 5) * 66]);

/* ───────── poses ───────── */
const CLAVES_A = [
  [0, "muestra"],
  [W(1, "concha", 0.9), "senala", { d: 0.28 }],
  [S(2) + 0.05, "sorpresa", { d: 0.22, anticipa: 0.12 }],
  [S(3) + 0.05, "piensa", { d: 0.3 }],
  [W(4, "dos", 0), "hombros", { d: 0.3 }],
];
const CARAS_A = [[0, "feliz"], [S(2), "sorpresa"], [S(3), "piensa"], [W(4, "dos", 0), "molesto"]];
const tF = W(5, "Felicidades", 0.35);
const CLAVES_B = [
  [S(5) - 0.4, "agacha", { d: 0.01 }],
  [tF - 0.1, "salta", { d: 0.2, anticipa: 0.2 }],
  [tF + 0.2, "celebra", { d: 0.24, anticipa: 0.05, pasa: 0.14 }],
  [S(6) + 0.1, "senala", { d: 0.3 }],
  [S(7) + 0.05, "muestra", { d: 0.3 }],
];
const CARAS_B = [[0, "feliz"], [S(6), "neutral"], [S(7), "picaro"]];

/* ═════════ plano 1 · la isla ═════════ */
function Isla({ t }) {
  const cam = camara(t, [[0, 1.08, 540, 800], [S(2), 1.02, 560, 820], [W(2, "conchas", 0), 1.1, 620, 820, "corte"], [S(3), 1.03, 560, 820], [W(4, "dos", 0), 1.12, 560, 760, "corte"], [E(4), 1.0, 560, 800]]);
  const isla = 0.85 + 0.15 * rampa(t, 0, 0.3);
  const cocos = (k) => clamp01(0.7 + rampa(t, 0, 0.6) * 0.3 - k * 0.02);
  const c10 = (k) => rampa(t, W(1, "conchas", 0) - 0.3 + k * 0.03, 0.3);
  const igual = rampa(t, W(1, "vale", 0) - 0.1, 0.35) * (1 - rampa(t, S(4) - 0.1, 0.2));
  const jefe = rampa(t, S(2) - 0.1, 0.4);
  const masC = (k) => rampa(t, W(2, "conchas", 0) - 0.15 + k * 0.05, 0.3);
  const doble = rampa(t, W(3, "doble", 0) - 0.1, 0.35), diez = rampa(t, W(3, "diez", 0) - 0.1, 0.35);
  const dos = rampa(t, W(4, "dos", 0) - 0.15, 0.35);
  const ola = Math.sin(aDos(t) * 3) * 6;
  return (
    <Plano t={t} cam={cam} mesa={<Escritorio t={t} />}
      hoja={
        <Hoja x={HX} y={HY} w={1100} h={1880} giro={-0.6} celdaAzul={CELDA_AZUL} brillo={0.3 + 0.2 * Math.sin(t * 3)}>
          <Svg>
            {/* la isla: arena, palmera y mar */}
            <Trazo t={t} d={`M80 ${560 + ola} q60 -18 120 0 t120 0 t120 0 t120 0 t120 0 t120 0 t120 0 t120 3`} p={isla} color={MAR} ancho={8} />
            <FormaViva t={t} id="arena" d={`M120 640 Q540 470 980 640 L980 1060 Q540 1110 120 1060 Z`} caja={[120, 470, 860, 640]} color="#F3E2B8" dibuja={isla} />
            <Trazo t={t} d={`M520 600 q-20 -120 10 -230`} p={isla} ancho={12} color="#7A5A3A" />
            {[[-120, 30], [-60, -40], [40, -50], [110, 20]].map(([dx, dy], k) => <Trazo key={k} t={t} d={`M530 372 q${dx / 2} ${dy - 40} ${dx} ${dy}`} p={isla} ancho={10} color={VERDE} />)}
            {COCOS.map(([x, y], k) => <Coco key={k} t={t} x={x} y={y} p={cocos(k)} id={`co${k}`} />)}
            {CONCHAS.slice(0, 10).map(([x, y], k) => <Concha key={k} t={t} x={x} y={y} p={c10(k)} id={`cn${k}`} esc={0.78} />)}
            {CONCHAS.slice(10).map(([x, y], k) => <Concha key={k} t={t} x={x} y={y} p={masC(k)} id={`cm${k}`} color="#F7DCCF" esc={0.78} />)}
            <Precio t={t} x={430} y={1170} p={igual} texto="1 coco = 1 concha" id="pr1" />
            {/* el jefe fabrica conchas */}
            <TobyVivo t={t} id="jefe" piel={PIEL_AMIGO} espejo semilla={2.1} claves={[[0, "muestra"], [W(2, "fabrica", 0), "escribe", { d: 0.3 }]]} caras={[[0, "picaro"]]} x={900} y={560} esc={0.55} dibuja={jefe} />
            {jefe > 0 && <Letra t={t} x={900} y={330} tam={44} p={jefe} ancla="middle" giro={-3} color="#55618A">el jefe</Letra>}
            <Letra t={t} x={940} y={1040} tam={80} p={doble} ancla="middle" giro={-5} color={ROJO}>×2</Letra>
            <Letra t={t} x={380} y={1000} tam={64} p={diez} ancla="middle" giro={-3} color="#7A5A3A">siguen 10</Letra>
            <Precio t={t} x={450} y={1190} p={dos} texto="1 coco = 2 conchas" color="#F8DAD6" id="pr2" giro={3} tam={62} w={420} />
            <TobyVivo t={t} id="ta" claves={CLAVES_A} caras={CARAS_A} x={880} y={1330} esc={0.55} espejo dibuja={0.9 + rampa(t, 0, 0.3) * 0.1} />
          </Svg>
        </Hoja>
      }
      frente={<Frente />} luz={{ foco: [540, 600] }} />
  );
}

/* ═════════ plano 2 · ¡Felicidades! ═════════ */
function Felicidades({ t }) {
  const cam = camara(t, [[S(5) - 0.4, 1.0, 540, 880], [tF - 0.05, 1.0, 540, 880], [tF + 0.12, 1.12, 560, 800, "corte"], [S(6), 1.02, 540, 820], [S(7), 1.05, 560, 860], [E(7), 0.98, 540, 840]]);
  const golpe = pulso(t, tF, 0.25);
  const salto = rampa(t, tF - 0.3, 0.42), va = rampa(t, S(6) - 0.15, 0.55);
  const [x1, y1] = arco(salto, [190, 1270], [440, 1220], 140);
  const [tbX, tbY] = va > 0 ? arco(va, [440, 1220], [160, 1330], 100) : [x1, y1];
  const tbE = lerp(0.9, 0.66, entraSale(va));
  const palabra = rampa(t, tF + 0.05, 0.5);
  const sube = sale(rampa(t, S(6) - 0.2, 0.4));
  const dinero = rampa(t, W(6, "dinero", 0) - 0.1, 0.4), cosas = rampa(t, W(6, "cosas", 0) - 0.1, 0.4), precios = rampa(t, W(6, "precios", 0) - 0.1, 0.4);
  const banco = rampa(t, W(7, "Banco", 0) - 0.15, 0.5), lupa = rampa(t, W(7, "circula", 0) - 0.3, 0.4);
  const lupaX = lerp(560, 760, Math.sin(aDos(t) * 2) * 0.5 + 0.5);
  return (
    <Plano t={t} cam={{ ...cam, x: cam.x + golpe * 10 * Math.sin(t * 90), y: cam.y + golpe * 8 }} mesa={<Escritorio t={t} />}
      hoja={
        <Hoja x={HX} y={HY} w={1100} h={1880} giro={0.5} celdaAzul={CELDA_AZUL} brillo={0.3 + golpe}>
          <Svg>
            <g transform={`translate(0 ${-sube * 240}) ${escala(540, 560, lerp(1, 0.7, sube))}`}>
              <Letra t={t} x={540} y={600} tam={160} p={clamp01(palabra * 1.6)} ancla="middle" color={BOLI} giro={-3}>la inflación</Letra>
              <path d={`M140 530 Q540 512 940 530 L942 632 Q540 648 142 634 Z`} fill={AMARILLO} opacity={0.7 * clamp01(palabra * 2 - 0.8)} style={{ mixBlendMode: "multiply" }} />
            </g>
            <g opacity={1 - banco * 0.85}>
              {[0, 1, 2, 3, 4, 5].map((k) => <Concha key={k} t={t} x={200 + (k % 3) * 90} y={700 + Math.floor(k / 3) * 80} p={clamp01(dinero * 1.5 - k * 0.08)} id={`fd${k}`} esc={0.9} />)}
              <Letra t={t} x={290} y={920} tam={60} p={dinero} ancla="middle" giro={-3} color={ROJO}>más dinero</Letra>
              {[0, 1, 2].map((k) => <Coco key={k} t={t} x={700 + k * 90} y={740} p={cosas} id={`fc${k}`} />)}
              <Letra t={t} x={790} y={920} tam={60} p={cosas} ancla="middle" giro={-2} color="#7A5A3A">mismas cosas</Letra>
              <Letra t={t} x={540} y={1110} tam={110} p={precios} ancla="middle" giro={-5} color={ROJO}>precios ↑</Letra>
            </g>
            {/* el banco central con su lupa */}
            <g opacity={banco > 0 ? 1 : 0}>
              <FormaViva t={t} id="techo" d={`M400 760 L660 640 L920 760 Z`} caja={[400, 640, 520, 120]} color="#E6E1F5" dibuja={banco} />
              {[0, 1, 2, 3].map((k) => <Trazo key={k} t={t} d={`M${470 + k * 120} 780 L${473 + k * 120} 980`} p={banco} ancho={14} color="#8E8AA8" />)}
              <Trazo t={t} d={`M400 1000 L920 996`} p={banco} ancho={10} />
              <Letra t={t} x={660} y={1080} tam={52} p={banco} ancla="middle" giro={-2} color="#55618A">Banco de la República</Letra>
              <g opacity={lupa}>
                <circle cx={lupaX} cy={1200} r={60} fill="#FFFFFF" fillOpacity={0.4} stroke="#2E3038" strokeWidth={8} />
                <path d={`M${lupaX + 42} ${1242} l60 60`} stroke="#2E3038" strokeWidth={14} strokeLinecap="round" />
                <Concha t={t} x={lupaX} y={1200} p={1} id="lc" esc={0.8} />
              </g>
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
            <Globo t={t} x={420} y={300} w={580} h={170} p={rampa(t, S(8) - 0.2, 0.45)} texto="¡imprimamos más!" tam={64} cola={[800, 760]} />
            <Letra t={t} x={320} y={720} tam={86} p={rampa(t, W(8, "todo", 0) - 0.2, 0.4)} ancla="middle" color={ROJO} giro={-6}>¿y los cocos?</Letra>
            <TobyVivo t={t} id="amc" piel={PIEL_AMIGO} espejo semilla={2.1} claves={[[0, "celebra"], [W(8, "todo", 0), "sorpresa", { d: 0.25 }]]} caras={[[0, "feliz"], [W(8, "todo", 0), "sorpresa"]]} x={800} y={1220} esc={0.9} />
            <TobyVivo t={t} id="tc" claves={[[S(8) - 0.4, "muestra", { d: 0.01 }], [S(8) + 0.4, "saluda", { d: 0.3 }]]} caras={[[0, "picaro"]]} x={260} y={1220} esc={0.92} extra={{ saluda: S(8) + 0.4 }} />
          </Svg>
        </Hoja>
      }
      frente={<Frente />} luz={{ foco: [520, 600] }} />
  );
}

const pinta = (pl, t) => (pl.id === "isla" ? <Isla t={t} /> : pl.id === "felicidades" ? <Felicidades t={t} /> : pl.id === "cierre" ? <Cierre t={t} /> : <Logo t={t} t0={E(8) + 0.2} />);

const SFX = [
  { t: 0.02, f: "p-pop", vol: 0.22 },
  { t: W(1, "conchas", 0) - 0.3, f: "p-moneda", vol: 0.2 },
  { t: W(1, "vale", 0) - 0.1, f: "c-lapiz", vol: 0.22 },
  { t: W(2, "conchas", 0) - 0.15, f: "p-impresora", vol: 0.12 },
  { t: W(3, "doble", 0) - 0.1, f: "c-resalta", vol: 0.22 },
  { t: W(4, "dos", 0) - 0.15, f: "c-tacha", vol: 0.22 },
  { t: S(5) - 0.42, f: "c-hoja", vol: 0.16 },
  { t: tF, f: "c-sello", vol: 0.2 },
  { t: W(6, "precios", 0) - 0.1, f: "p-sube", vol: 0.15 },
  { t: W(7, "Banco", 0) - 0.15, f: "c-lapiz", vol: 0.22 },
  { t: S(8) - 0.4, f: "c-hoja", vol: 0.16 },
  { t: E(8) + 0.15, f: "c-hoja", vol: 0.12 },
  { t: E(8) + 0.95, f: "c-firma", vol: 0.1 },
];

export function InventaInflacion({ sinSonido = false, zonas = false }) {
  useCurrentFrame();
  return (
    <ReelCuaderno T={T} planos={PLANOS} pinta={pinta} sfx={SFX} sinSonido={sinSonido} zonas={zonas} subY={1430}
      volMusica={volumenPiano(T, { base: 0.18, baja: 0.06, silencios: [[tF - 0.5, tF + 0.05]] })}
      encima={() => <FiltrosVivos />} />
  );
}
