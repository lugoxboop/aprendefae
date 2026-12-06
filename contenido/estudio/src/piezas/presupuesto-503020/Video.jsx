/*
 * presupuesto-503020 · «Has creado un presupuesto 50/30/20» — piel «Cuaderno vivo». Voz: Alma.
 * Formato «Felicidades, has creado X»: problema (la mesada se acaba a mitad de mes) → pasos
 * (dividir en tres antes de gastar: 50 necesitas, 30 quieres, 20 ahorras) → «¡Felicidades!» →
 * partes (Warren 2005; si el 50 no alcanza, el problema es el gasto fijo). Cierre: solo planck.
 * Se ve como una barra de billetes que se corta en tres y se va llenando.
 */
import { useCurrentFrame } from "remotion";
import { camara } from "../../comun/base.jsx";
import { ReelCuaderno, volumenPiano, Plano, Escritorio, Hoja, SelloTinta, circuloMano, flechaMano, AMARILLO, ROJO, BOLI } from "../../comun/cuaderno.jsx";
import { FiltrosVivos, FormaViva, Trazo, Letra, PIEL_AMIGO, crearTiempo, rampa, clamp01, lerp, sale, pulso, arco, entraSale, aDos, rebote } from "../../pieles/cuaderno-vivo/index.js";
import { HX, HY, CELDA_AZUL, Svg, rect, Globo, TobyVivo, Frente, Logo } from "../../pieles/cuaderno-vivo/escena.jsx";
import DATOS from "./tiempos.js";

export const T = crearTiempo(DATOS, { extra: [0, 0.05, 0.05, 0.1, 0.3, 0.1, 0.1, 0.15], cola: 1.8, recorta: true, ritmo: 1.12 });
export const DURACION = T.DURACION_S;
const { S, E, W } = T;
const VERDE = "#2E9D5B", AZUL = "#55618A";
const C50 = "#F8DAD6", C30 = "#FFE9A8", C20 = "#CDEBD6";

const PLANOS = [
  { id: "mesada", desde: 0, entra: "corte" },
  { id: "felicidades", desde: S(5) - 0.42, entra: "hoja" },
  { id: "cierre", desde: S(8) - 0.4, entra: "hoja" },
  { id: "logo", desde: E(8) + 0.15, entra: "hoja" },
];

function Billete({ t, x, y, p, giro = 0, id = "bil", w = 260 }) {
  if (p <= 0) return null;
  const h = w * 0.48;
  return (
    <g transform={`rotate(${giro} ${x} ${y})`}>
      <FormaViva t={t} id={id} d={rect(x - w / 2, y - h / 2, w, h, 12)} caja={[x - w / 2, y - h / 2, w, h]} color="#BFE3C6" dibuja={p} rayado={false} />
      <Trazo t={t} d={`M${x - 26} ${y - 30} a30 30 0 1 0 2 0`} p={clamp01(p * 2 - 1)} ancho={5} color={VERDE} />
      <Letra t={t} x={x} y={y + 16} tam={44} p={clamp01(p * 2 - 1)} ancla="middle" giro={0} color={VERDE}>$</Letra>
    </g>
  );
}
/* barra de 100 %: x0..x0+BW, partes 50/30/20 */
const BX = 120, BW = 840, BY = 720, BH = 220;
const bx = (pct) => BX + (pct / 100) * BW;
function Barra({ t, corte, llena = [0, 0, 0], desborda = 0 }) {
  return (
    <g>
      {[[0, 50, C50, llena[0]], [50, 80, C30, llena[1]], [80, 100, C20, llena[2]]].map(([a, b, c, p], k) => p > 0 && (
        <path key={k} d={rect(bx(a) + 6, BY + 6 - (k === 0 ? 0 : 0), (bx(b) - bx(a) - 12) * (k === 0 ? 1 + desborda * 0.3 : 1), BH - 12, 12)} fill={k === 0 && desborda > 0 ? `rgba(217,69,59,${0.25 + 0.5 * desborda})` : c} opacity={p} />
      ))}
      <Trazo t={t} d={`${rect(BX, BY, BW, BH, 16)}`} p={1} ancho={8} />
      <Trazo t={t} d={`M${bx(50) + 2} ${BY - 30} L${bx(50) - 2} ${BY + BH + 30} M${bx(80) + 2} ${BY - 30} L${bx(80) - 2} ${BY + BH + 30}`} p={corte} color={ROJO} ancho={8} />
    </g>
  );
}

/* ───────── poses ───────── */
const CLAVES_A = [
  [0, "celebra"],
  [W(1, "mitad", 0), "sorpresa", { d: 0.22, anticipa: 0.12 }],
  [S(2) + 0.05, "escribe", { d: 0.3 }],
  [S(3) + 0.1, "senala", { d: 0.3 }],
  [W(4, "quieres", 0), "muestra", { d: 0.28 }],
  [W(4, "ahorrar", 0), "celebra", { d: 0.24, anticipa: 0.15 }],
];
const CARAS_A = [[0, "feliz"], [W(1, "mitad", 0), "preocupado"], [S(2), "piensa"], [S(3), "neutral"], [W(4, "ahorrar", 0), "feliz"]];
const tF = W(5, "Felicidades", 0.35);
const CLAVES_B = [
  [S(5) - 0.4, "agacha", { d: 0.01 }],
  [tF - 0.1, "salta", { d: 0.2, anticipa: 0.2 }],
  [tF + 0.2, "celebra", { d: 0.24, anticipa: 0.05, pasa: 0.14 }],
  [S(6) + 0.1, "muestra", { d: 0.3 }],
  [S(7) + 0.05, "piensa", { d: 0.3 }],
  [W(7, "fijo", 0), "senala", { d: 0.26 }],
];
const CARAS_B = [[0, "feliz"], [S(6), "neutral"], [S(7), "preocupado"], [W(7, "fijo", 0), "picaro"]];

/* ═════════ plano 1 · la mesada ═════════ */
function Mesada({ t }) {
  const cam = camara(t, [[0, 1.1, 540, 760], [W(1, "mitad", 0), 1.16, 560, 700, "corte"], [S(2), 1.02, 540, 820], [S(3), 1.05, 520, 820], [S(4), 1.04, 600, 820], [E(4), 1.0, 560, 840]]);
  const llega = 0.7 + 0.3 * rampa(t, 0, 0.35); /* cuadro 0 con los billetes */
  const vuela = rampa(t, W(1, "mitad", 0) - 0.1, 0.7); /* los billetes se van volando */
  const cero = rampa(t, W(1, "nada", 0) - 0.15, 0.3) * (1 - rampa(t, S(2) - 0.1, 0.25));
  const barra = rampa(t, S(2) - 0.1, 0.4);
  const corte = rampa(t, W(2, "tres", 0) - 0.1, 0.35);
  const l50 = rampa(t, W(3, "mitad", 0) - 0.1, 0.45), l30 = rampa(t, W(4, "treinta", 0) - 0.1, 0.4), l20 = rampa(t, W(4, "veinte", 0) - 0.1, 0.4);
  const i1 = rampa(t, W(3, "arriendo", 0) - 0.1, 0.3), i2 = rampa(t, W(3, "transporte", 0) - 0.1, 0.3), i3 = rampa(t, W(3, "comida", 0) - 0.1, 0.3);
  return (
    <Plano t={t} cam={cam} mesa={<Escritorio t={t} />}
      hoja={
        <Hoja x={HX} y={HY} w={1100} h={1880} giro={-0.6} celdaAzul={CELDA_AZUL} brillo={0.3 + 0.2 * Math.sin(t * 3)}>
          <Svg>
            {/* billetes que llegan y se van */}
            <g opacity={1 - barra}>
              {[0, 1, 2, 3].map((k) => {
                const v = clamp01(vuela * 1.4 - k * 0.12);
                return <Billete key={k} t={t} id={`b${k}`} w={340} x={lerp(380 + k * 90, 1150 + k * 80, sale(v))} y={lerp(640 + k * 70, 220 - k * 60, sale(v))} giro={-8 + k * 6 + v * 40} p={llega} />;
              })}
              <Letra t={t} x={240} y={420} tam={110} p={llega} giro={-4} color={VERDE}>¡mesada!</Letra>
              <Letra t={t} x={560} y={860} tam={220} p={cero} ancla="middle" giro={-6} color={ROJO}>$0</Letra>
              <Letra t={t} x={560} y={980} tam={60} p={cero} ancla="middle" giro={-2} color="#5B5D66">día 15</Letra>
            </g>
            <g opacity={barra > 0 ? barra : 0}>
              <Letra t={t} x={540} y={640} tam={76} p={barra} ancla="middle" giro={-2} color={BOLI}>antes de gastar:</Letra>
              <Barra t={t} corte={corte} llena={[l50, l30, l20]} />
              <Letra t={t} x={(bx(0) + bx(50)) / 2} y={BY + 160} tam={140} p={l50} ancla="middle" giro={-3} color={ROJO}>50</Letra>
              <Letra t={t} x={(bx(50) + bx(80)) / 2} y={BY + 155} tam={120} p={l30} ancla="middle" giro={-3} color="#B07A00">30</Letra>
              <Letra t={t} x={(bx(80) + bx(100)) / 2} y={BY + 150} tam={100} p={l20} ancla="middle" giro={-3} color={VERDE}>20</Letra>
              <Letra t={t} x={(bx(0) + bx(50)) / 2} y={BY + BH + 80} tam={58} p={l50} ancla="middle" giro={-2}>necesitas</Letra>
              <Letra t={t} x={(bx(50) + bx(80)) / 2} y={BY + BH + 80} tam={52} p={l30} ancla="middle" giro={-2}>quieres</Letra>
              <Letra t={t} x={(bx(80) + bx(100)) / 2} y={BY + BH + 80} tam={52} p={l20} ancla="middle" giro={-2}>ahorras</Letra>
              <Letra t={t} x={150} y={BY + BH + 170} tam={48} p={i1} giro={-3} color="#5B5D66">arriendo</Letra>
              <Letra t={t} x={150} y={BY + BH + 230} tam={48} p={i2} giro={-2} color="#5B5D66">transporte</Letra>
              <Letra t={t} x={150} y={BY + BH + 290} tam={48} p={i3} giro={-3} color="#5B5D66">comida</Letra>
              <Trazo t={t} d={flechaMano(870, 1000, 860, 860, 30)} p={l20} color={VERDE} ancho={7} />
            </g>
            <TobyVivo t={t} id="ta" claves={CLAVES_A} caras={CARAS_A} x={lerp(220, 820, sale(barra))} y={1280} esc={0.76} espejo={barra > 0.5} dibuja={0.9 + rampa(t, 0, 0.3) * 0.1} />
          </Svg>
        </Hoja>
      }
      frente={<Frente />} luz={{ foco: [520, 600] }} />
  );
}

/* ═════════ plano 2 · ¡Felicidades! ═════════ */
function Felicidades({ t }) {
  const cam = camara(t, [[S(5) - 0.4, 1.0, 540, 880], [tF - 0.05, 1.0, 540, 880], [tF + 0.12, 1.12, 560, 800, "corte"], [S(6), 1.02, 540, 820], [S(7), 1.06, 520, 820], [E(7), 0.98, 540, 840]]);
  const golpe = pulso(t, tF, 0.25);
  const salto = rampa(t, tF - 0.3, 0.42), va = rampa(t, S(6) - 0.15, 0.55);
  const [x1, y1] = arco(salto, [190, 1270], [440, 1220], 140);
  const [tbX, tbY] = va > 0 ? arco(va, [440, 1220], [920, 1350], 100) : [x1, y1];
  const tbE = lerp(0.9, 0.6, entraSale(va));
  const palabra = rampa(t, tF + 0.05, 0.5);
  const libro = rampa(t, W(6, "Warren", 0) - 0.15, 0.45), anio = rampa(t, W(6, "cinco", 0) - 0.2, 0.35);
  const desb = rampa(t, W(7, "alcanza", 0) - 0.1, 0.6), fijo = rampa(t, W(7, "fijo", 0) - 0.1, 0.35);
  const sube = sale(rampa(t, S(6) - 0.2, 0.4));
  return (
    <Plano t={t} cam={{ ...cam, x: cam.x + golpe * 10 * Math.sin(t * 90), y: cam.y + golpe * 8 }} mesa={<Escritorio t={t} />}
      hoja={
        <Hoja x={HX} y={HY} w={1100} h={1880} giro={0.5} celdaAzul={CELDA_AZUL} brillo={0.3 + golpe}>
          <Svg>
            <g transform={`translate(0 ${-sube * 250})`}>
              <Letra t={t} x={540} y={600} tam={190} p={clamp01(palabra * 1.6)} ancla="middle" color={BOLI} giro={-3}>50/30/20</Letra>
              <path d={`M170 530 Q540 512 910 530 L912 632 Q540 648 172 634 Z`} fill={AMARILLO} opacity={0.7 * clamp01(palabra * 2 - 0.8)} style={{ mixBlendMode: "multiply" }} />
            </g>
            {/* el libro */}
            <g opacity={1 - desb * 0.85}>
              <FormaViva t={t} id="libro" d={rect(150, 560, 260, 340, 14)} caja={[150, 560, 260, 340]} color="#9DB3E0" dibuja={libro} />
              <Trazo t={t} d={`M180 560 L182 900`} p={libro} ancho={8} />
              <Letra t={t} x={290} y={700} tam={40} p={clamp01(libro * 2 - 0.8)} ancla="middle" giro={-1}>All Your</Letra>
              <Letra t={t} x={290} y={750} tam={40} p={clamp01(libro * 2 - 0.8)} ancla="middle" giro={-1}>Worth</Letra>
              <Letra t={t} x={480} y={700} tam={62} p={libro} giro={-3} color={BOLI}>Elizabeth Warren</Letra>
              <Letra t={t} x={480} y={820} tam={120} p={anio} giro={-5} color={ROJO}>2005</Letra>
            </g>
            {/* el 50 que se desborda */}
            <g opacity={desb > 0 ? 1 : 0} transform={`translate(0 ${170})`}>
              <Barra t={t} corte={1} llena={[1, 1, 1]} desborda={desb} />
              <Letra t={t} x={(bx(0) + bx(50)) / 2 + desb * 60} y={BY + 130} tam={110} p={desb} ancla="middle" giro={-3} color={ROJO}>{desb > 0.6 ? "70" : "50"}</Letra>
              <Trazo t={t} d={circuloMano((bx(0) + bx(50)) / 2 + 40, BY + 95, 290, 150)} p={fijo} color={ROJO} ancho={8} />
              <Letra t={t} x={300} y={BY + BH + 110} tam={76} p={fijo} giro={-4} color={ROJO}>gasto fijo</Letra>
            </g>
            <TobyVivo t={t} id="tb" claves={CLAVES_B} caras={CARAS_B} x={tbX} y={tbY} esc={tbE} espejo={va > 0.5} extra={{ impacto: tF + 0.12 }} />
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
            <Globo t={t} x={440} y={300} w={540} h={170} p={rampa(t, S(8) - 0.2, 0.45)} texto="¿quiebra? ¿yo?" tam={70} cola={[800, 760]} />
            <Letra t={t} x={330} y={720} tam={110} p={rampa(t, W(8, "quiebra", 0), 0.4)} ancla="middle" color={ROJO} giro={-6}>$0</Letra>
            <TobyVivo t={t} id="amc" piel={PIEL_AMIGO} espejo semilla={2.1} claves={[[0, "hombros"], [W(8, "técnica", 0.2), "sorpresa", { d: 0.25 }]]} caras={[[0, "preocupado"], [W(8, "técnica", 0.2), "sorpresa"]]} x={800} y={1220} esc={0.9} />
            <TobyVivo t={t} id="tc" claves={[[S(8) - 0.4, "muestra", { d: 0.01 }], [S(8) + 0.4, "saluda", { d: 0.3 }]]} caras={[[0, "picaro"]]} x={260} y={1220} esc={0.92} extra={{ saluda: S(8) + 0.4 }} />
          </Svg>
        </Hoja>
      }
      frente={<Frente />} luz={{ foco: [520, 600] }} />
  );
}

const pinta = (pl, t) => (pl.id === "mesada" ? <Mesada t={t} /> : pl.id === "felicidades" ? <Felicidades t={t} /> : pl.id === "cierre" ? <Cierre t={t} /> : <Logo t={t} t0={E(8) + 0.2} />);

const SFX = [
  { t: 0.02, f: "p-moneda", vol: 0.25 },
  { t: W(1, "mitad", 0) - 0.4, f: "p-whoosh-corto", vol: 0.22 },
  { t: W(1, "nada", 0) - 0.15, f: "p-error", vol: 0.16 },
  { t: W(2, "tres", 0) - 0.1, f: "c-tacha", vol: 0.25 },
  { t: W(3, "mitad", 0) - 0.1, f: "c-resalta", vol: 0.25 },
  { t: W(4, "treinta", 0) - 0.1, f: "c-resalta", vol: 0.22 },
  { t: W(4, "veinte", 0) - 0.1, f: "p-moneda", vol: 0.22 },
  { t: S(5) - 0.42, f: "c-hoja", vol: 0.16 },
  { t: tF, f: "c-sello", vol: 0.2 },
  { t: W(6, "Warren", 0) - 0.15, f: "p-pagina", vol: 0.2 },
  { t: W(7, "alcanza", 0) - 0.1, f: "p-sube", vol: 0.16 },
  { t: W(7, "fijo", 0) - 0.1, f: "c-lapiz", vol: 0.25 },
  { t: S(8) - 0.4, f: "c-hoja", vol: 0.16 },
  { t: E(8) + 0.15, f: "c-hoja", vol: 0.12 },
  { t: E(8) + 0.95, f: "c-firma", vol: 0.1 },
];

export function Presupuesto503020({ sinSonido = false, zonas = false }) {
  useCurrentFrame();
  return (
    <ReelCuaderno T={T} planos={PLANOS} pinta={pinta} sfx={SFX} sinSonido={sinSonido} zonas={zonas} subY={1430}
      volMusica={volumenPiano(T, { base: 0.18, baja: 0.06, silencios: [[tF - 0.5, tF + 0.05]] })}
      encima={() => <FiltrosVivos />} />
  );
}
