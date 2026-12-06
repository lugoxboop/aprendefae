/*
 * paraguas-precio · «Llueve y el paraguas cuesta el doble» — piel «Cuaderno vivo». Voz: Javier.
 * Formato «Felicidades, has creado X»: problema (paraguas de 10.000 a 20.000 cuando llueve) →
 * pasos (todos quieren uno; solo hay 20; el precio sube hasta que alguien dice «no, gracias») →
 * «¡Felicidades! Has creado el precio de equilibrio» → partes (demanda y oferta en la gráfica;
 * cuando escampa, la demanda se corre y el precio baja). Cierre: solo planck. Llueve a lápiz.
 */
import { useCurrentFrame } from "remotion";
import { camara } from "../../comun/base.jsx";
import { ReelCuaderno, volumenPiano, Plano, Escritorio, Hoja, SelloTinta, circuloMano, flechaMano, AMARILLO, ROJO, BOLI } from "../../comun/cuaderno.jsx";
import { FiltrosVivos, FormaViva, Trazo, Letra, PIEL_AMIGO, crearTiempo, rampa, clamp01, lerp, sale, pulso, arco, entraSale, aDos, rebote } from "../../pieles/cuaderno-vivo/index.js";
import { HX, HY, CELDA_AZUL, Svg, rect, ovalo, Globo, TobyVivo, Frente, Logo } from "../../pieles/cuaderno-vivo/escena.jsx";
import DATOS from "./tiempos.js";

export const T = crearTiempo(DATOS, { extra: [0, 0.05, 0.05, 0.1, 0.3, 0.1, 0.1, 0.15], cola: 1.8, recorta: true, ritmo: 1.12 });
export const DURACION = T.DURACION_S;
const { S, E, W } = T;
const VERDE = "#2E9D5B", LLUVIA = "#6E8FD0";

const PLANOS = [
  { id: "lluvia", desde: 0, entra: "corte" },
  { id: "felicidades", desde: S(5) - 0.42, entra: "hoja" },
  { id: "cierre", desde: S(8) - 0.4, entra: "hoja" },
  { id: "logo", desde: E(8) + 0.15, entra: "hoja" },
];
const escala = (x, y, e) => `translate(${x} ${y}) scale(${e}) translate(${-x} ${-y})`;

/* lluvia a lápiz: gotas inclinadas que caen en bucle (a 12 fps de la piel) */
function Lluvia({ t, p = 1, n = 26, y0 = 160, y1 = 1300 }) {
  if (p <= 0) return null;
  const tq = aDos(t);
  return (
    <g opacity={0.75 * p}>
      {Array.from({ length: n }, (_, k) => {
        const x = 80 + ((k * 137) % 900), fase = (k * 0.37) % 1;
        const y = y0 + (((tq * 1.6 + fase) % 1) * (y1 - y0));
        return <path key={k} d={`M${x} ${y} l-14 46`} stroke={LLUVIA} strokeWidth={6} strokeLinecap="round" />;
      })}
    </g>
  );
}
function Paraguas({ t, x, y, p, esc = 1, id = "par", color = "#D9453B" }) {
  if (p <= 0) return null;
  return (
    <g transform={escala(x, y, esc)}>
      <FormaViva t={t} id={id} d={`M${x - 150} ${y} Q${x - 140} ${y - 140} ${x} ${y - 150} Q${x + 140} ${y - 140} ${x + 150} ${y} Q${x + 100} ${y - 30} ${x + 50} ${y} Q${x} ${y - 30} ${x - 50} ${y} Q${x - 100} ${y - 30} ${x - 150} ${y} Z`} caja={[x - 150, y - 150, 300, 150]} color={color} dibuja={p} />
      <Trazo t={t} d={`M${x + 2} ${y - 4} L${x - 2} ${y + 150} q0 34 -30 30`} p={p} ancho={8} />
    </g>
  );
}
function Precio({ t, x, y, p, texto, color = "#FFE14D", giro = -6, tam = 66, w = 270 }) {
  if (p <= 0) return null;
  return (
    <g transform={`rotate(${giro} ${x} ${y})`}>
      <FormaViva t={t} id={`pr-${texto}`} d={`M${x - w / 2} ${y - 46} L${x + w / 2} ${y - 46} L${x + w / 2 + 34} ${y} L${x + w / 2} ${y + 46} L${x - w / 2} ${y + 46} Z`} caja={[x - w / 2, y - 46, w + 34, 92]} color={color} dibuja={p} rayado={false} />
      <Letra t={t} x={x + 10} y={y + 22} tam={tam} p={clamp01(p * 2 - 0.6)} ancla="middle" giro={0}>{texto}</Letra>
    </g>
  );
}
const Cabeza = ({ t, x, y, p, k }) => p > 0 && (
  <g transform={`translate(0 ${-Math.abs(Math.sin(aDos(t) * 7 + k)) * 10})`}>
    <FormaViva t={t} id={`cab${k}`} d={ovalo(x, y, 38, 40)} caja={[x - 38, y - 40, 76, 80]} color={["#F2C4A0", "#D9A27A", "#C98B64"][k % 3]} dibuja={p} rayado={false} />
    <Trazo t={t} d={`M${x - 4} ${y + 42} L${x + 4} ${y + 120}`} p={p} ancho={8} />
    <Trazo t={t} d={`M${x + 2} ${y + 64} L${x + 40} ${y + 6}`} p={p} ancho={7} />
  </g>
);

/* ───────── poses ───────── */
const CLAVES_A = [
  [0, "sorpresa"],
  [W(1, "veinte", 0), "hombros", { d: 0.3 }],
  [S(2) + 0.05, "senala", { d: 0.28 }],
  [S(3) + 0.05, "muestra", { d: 0.3 }],
  [S(4) + 0.05, "piensa", { d: 0.3 }],
  [W(4, "gracias", 0), "cruzado", { d: 0.28 }],
];
const CARAS_A = [[0, "sorpresa"], [W(1, "veinte", 0), "molesto"], [S(2), "neutral"], [S(3), "picaro"], [S(4), "piensa"], [W(4, "gracias", 0), "picaro"]];
const tF = W(5, "Felicidades", 0.35);
const CLAVES_B = [
  [S(5) - 0.4, "agacha", { d: 0.01 }],
  [tF - 0.1, "salta", { d: 0.2, anticipa: 0.2 }],
  [tF + 0.2, "celebra", { d: 0.24, anticipa: 0.05, pasa: 0.14 }],
  [S(6) + 0.1, "senala", { d: 0.3 }],
  [S(7) + 0.05, "saluda", { d: 0.3 }],
];
const CARAS_B = [[0, "feliz"], [S(6), "neutral"], [S(7), "feliz"]];

/* ═════════ plano 1 · llueve ═════════ */
function Calle({ t }) {
  const cam = camara(t, [[0, 1.1, 540, 760], [W(1, "veinte", 0), 1.16, 560, 700, "corte"], [S(2), 1.0, 540, 820], [S(3), 1.04, 600, 820], [S(4), 1.08, 560, 760], [E(4), 1.0, 540, 800]]);
  const par = 0.8 + 0.2 * rampa(t, 0, 0.3); /* cuadro 0 con el paraguas */
  const p10 = rampa(t, W(1, "diez", 0) - 0.15, 0.3), tacha = rampa(t, W(1, "veinte", 0) - 0.2, 0.25), p20 = rampa(t, W(1, "veinte", 0) - 0.05, 0.3);
  const gente = rampa(t, S(2) - 0.1, 0.8);
  const pila = rampa(t, S(3) - 0.05, 0.6);
  const sube = rampa(t, W(4, "precio", 0) - 0.1, 0.9);
  const no = rampa(t, W(4, "gracias", 0) - 0.4, 0.35);
  const precio = Math.round(lerp(10, 20, sale(sube)));
  const enEscena = rampa(t, S(2) - 0.3, 0.4); /* el paraguas grande se hace a un lado */
  return (
    <Plano t={t} cam={cam} mesa={<Escritorio t={t} />}
      hoja={
        <Hoja x={HX} y={HY} w={1100} h={1880} giro={-0.6} celdaAzul={CELDA_AZUL} brillo={0.25 + 0.15 * Math.sin(t * 3)}>
          <Svg>
            <Lluvia t={t} p={1} />
            <Paraguas t={t} x={lerp(540, 780, sale(enEscena))} y={lerp(640, 420, sale(enEscena))} p={par} esc={lerp(1.6, 0.85, sale(enEscena))} />
            <g opacity={1 - enEscena}>
              <Precio t={t} x={330} y={820} p={p10} texto="$10.000" color="#DDF2E3" />
              <Trazo t={t} d={`M190 840 L470 790`} p={tacha} color={ROJO} ancho={12} />
              <Precio t={t} x={680} y={960} p={p20} texto="$20.000" color="#F8DAD6" giro={4} tam={74} w={300} />
              <Letra t={t} x={560} y={1160} tam={110} p={rampa(t, W(1, "abuso", 0) - 0.1, 0.3)} ancla="middle" giro={-6} color={ROJO}>¿abuso?</Letra>
            </g>
            {/* todo el mundo quiere uno */}
            {[[170, 700], [300, 760], [430, 700], [560, 770], [690, 710], [240, 900], [380, 940], [520, 900]].map(([x, y], k) => (
              <Cabeza key={k} t={t} x={x} y={y} p={clamp01(gente * 1.8 - k * 0.1)} k={k} />
            ))}
            <Letra t={t} x={150} y={600} tam={70} p={rampa(t, W(2, "quiere", 0) - 0.1, 0.3)} giro={-5} color={BOLI}>¡quiero uno!</Letra>
            {/* solo 20 paraguas */}
            {Array.from({ length: 5 }, (_, k) => <Trazo key={k} t={t} d={`M${770 + k * 34} ${600} q-60 30 -6 120 M${770 + k * 34} ${600} L${773 + k * 34} ${760}`} p={clamp01(pila * 1.6 - k * 0.12)} color="#D9453B" ancho={6} />)}
            <Letra t={t} x={830} y={830} tam={70} p={pila} ancla="middle" giro={-3} color={ROJO}>solo 20</Letra>
            {/* el precio sube */}
            <g opacity={sube > 0 ? 1 : 0}>
              <Precio t={t} x={640} y={1100} p={sube} texto={`$${precio}.000`} color={precio > 15 ? "#F8DAD6" : "#FFE14D"} tam={74} w={300} giro={-3} />
              <Trazo t={t} d={flechaMano(880, 1180, 900, 1020, -30)} p={sube} color={ROJO} ancho={8} />
            </g>
            <Globo t={t} x={80} y={1000} w={380} h={120} p={no} texto="no, gracias" tam={58} cola={[200, 1220]} />
            <TobyVivo t={t} id="ta" claves={CLAVES_A} caras={CARAS_A} x={190} y={1300} esc={0.72} dibuja={0.9 + rampa(t, 0, 0.3) * 0.1} />
          </Svg>
        </Hoja>
      }
      frente={<Frente />} luz={{ foco: [520, 520] }} />
  );
}

/* ═════════ plano 2 · ¡Felicidades! la gráfica ═════════ */
const GX0 = 200, GY0 = 1150, GW = 720, GH = 560;
const gx = (q) => GX0 + q * GW, gy = (pr) => GY0 - pr * GH;
function Felicidades({ t }) {
  const cam = camara(t, [[S(5) - 0.4, 1.0, 540, 880], [tF - 0.05, 1.0, 540, 880], [tF + 0.12, 1.12, 560, 800, "corte"], [S(6), 1.02, 540, 840], [S(7), 1.04, 560, 840], [E(7), 0.98, 540, 860]]);
  const golpe = pulso(t, tF, 0.25);
  const salto = rampa(t, tF - 0.3, 0.42), va = rampa(t, S(6) - 0.15, 0.55);
  const [x1, y1] = arco(salto, [190, 1270], [440, 1220], 140);
  const [tbX, tbY] = va > 0 ? arco(va, [440, 1220], [150, 1340], 100) : [x1, y1];
  const tbE = lerp(0.9, 0.66, entraSale(va));
  const palabra = rampa(t, tF + 0.05, 0.5);
  const sube = sale(rampa(t, S(6) - 0.2, 0.4));
  const ejes = rampa(t, S(6) - 0.15, 0.35);
  const dem = rampa(t, W(6, "demanda", 0) - 0.5, 0.5), ofe = rampa(t, W(6, "oferta", 0) - 0.5, 0.5);
  const cruce = rampa(t, W(6, "oferta", 0) + 0.05, 0.35);
  const escampa = rampa(t, W(7, "llover", 0) - 0.2, 0.6);
  const dx = -0.22 * sale(escampa); /* la demanda se corre a la izquierda */
  /* demanda: p = 0.9 − q·0.8 (+dx) ; oferta: q fija ≈ 0.5 (solo hay 20) → vertical inclinada */
  const pc = 0.86 - (0.45 - dx) * 0.8;
  return (
    <Plano t={t} cam={{ ...cam, x: cam.x + golpe * 10 * Math.sin(t * 90), y: cam.y + golpe * 8 }} mesa={<Escritorio t={t} />}
      hoja={
        <Hoja x={HX} y={HY} w={1100} h={1880} giro={0.5} celdaAzul={CELDA_AZUL} brillo={0.3 + golpe}>
          <Svg>
            <Lluvia t={t} p={1 - escampa} n={14} y0={160} y1={480} />
            <g transform={`translate(0 ${-sube * 230}) ${escala(540, 560, lerp(1, 0.68, sube))}`}>
              <Letra t={t} x={540} y={500} tam={120} p={clamp01(palabra * 1.6)} ancla="middle" color={BOLI} giro={-3}>precio de</Letra>
              <Letra t={t} x={540} y={640} tam={130} p={clamp01(palabra * 1.6 - 0.4)} ancla="middle" color={BOLI} giro={-2}>equilibrio</Letra>
              <path d={`M220 574 Q540 558 860 574 L862 668 Q540 684 222 670 Z`} fill={AMARILLO} opacity={0.7 * clamp01(palabra * 2 - 0.8)} style={{ mixBlendMode: "multiply" }} />
            </g>
            <g opacity={ejes > 0 ? 1 : 0}>
              <Trazo t={t} d={`M${GX0} ${GY0 - GH - 30} L${GX0 + 3} ${GY0} L${GX0 + GW + 20} ${GY0 - 3}`} p={ejes} ancho={8} />
              <Letra t={t} x={GX0 - 20} y={GY0 - GH - 50} tam={46} p={ejes} giro={0}>precio</Letra>
              <Letra t={t} x={GX0 + GW} y={GY0 + 60} tam={46} p={ejes} ancla="end" giro={0}>paraguas</Letra>
              <Trazo t={t} d={`M${gx(0.05 + dx)} ${gy(0.86)} L${gx(0.95 + dx)} ${gy(0.14)}`} p={dem} color={ROJO} ancho={10} />
              <Letra t={t} x={gx(0.95 + dx)} y={gy(0.14) - 30} tam={52} p={dem} ancla="end" giro={-3} color={ROJO}>demanda</Letra>
              <Trazo t={t} d={`M${gx(0.48)} ${gy(0.98)} L${gx(0.52)} ${gy(0.02)}`} p={ofe} color={VERDE} ancho={10} />
              <Letra t={t} x={gx(0.55)} y={gy(0.95)} tam={52} p={ofe} giro={-3} color={VERDE}>oferta: 20</Letra>
              {cruce > 0 && <g transform={escala(gx(0.5), gy(pc), 0.6 + 0.4 * rebote(cruce))}>
                <circle cx={gx(0.5)} cy={gy(pc)} r={26} fill={AMARILLO} stroke="#2E3038" strokeWidth={6} />
              </g>}
              <Trazo t={t} d={`M${GX0} ${gy(pc)} L${gx(0.5)} ${gy(pc) - 3}`} p={cruce} ancho={5} op={0.7} />
              <Letra t={t} x={GX0 - 14} y={gy(pc) + 16} tam={56} p={cruce} ancla="end" giro={0} color={BOLI}>{escampa > 0.5 ? "$13" : "$20"}</Letra>
              <Trazo t={t} d={flechaMano(gx(0.7), gy(0.5), gx(0.52), gy(0.36), 30)} p={escampa} color={ROJO} ancho={6} />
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
            <Lluvia t={t} p={1} n={16} y0={520} y1={1300} />
            <Globo t={t} x={440} y={300} w={540} h={170} p={rampa(t, S(8) - 0.2, 0.45)} texto="¿20 mil? ni loco" tam={66} cola={[800, 760]} />
            <TobyVivo t={t} id="amc" piel={PIEL_AMIGO} espejo semilla={2.1} claves={[[0, "cruzado"], [W(8, "mojó", 0.2), "hombros", { d: 0.25 }]]} caras={[[0, "molesto"], [W(8, "mojó", 0.2), "triste"]]} x={800} y={1220} esc={0.9} />
            <Paraguas t={t} x={260} y={820} p={rampa(t, S(8) - 0.3, 0.4)} esc={0.9} id="parc" />
            <TobyVivo t={t} id="tc" claves={[[S(8) - 0.4, "muestra", { d: 0.01 }], [S(8) + 0.4, "saluda", { d: 0.3 }]]} caras={[[0, "picaro"]]} x={260} y={1220} esc={0.92} extra={{ saluda: S(8) + 0.4 }} />
          </Svg>
        </Hoja>
      }
      frente={<Frente />} luz={{ foco: [520, 600] }} />
  );
}

const pinta = (pl, t) => (pl.id === "lluvia" ? <Calle t={t} /> : pl.id === "felicidades" ? <Felicidades t={t} /> : pl.id === "cierre" ? <Cierre t={t} /> : <Logo t={t} t0={E(8) + 0.2} />);

const SFX = [
  { t: 0.02, f: "p-pop", vol: 0.22 },
  { t: W(1, "veinte", 0) - 0.2, f: "c-tacha", vol: 0.25 },
  { t: S(2) - 0.1, f: "p-whoosh-corto", vol: 0.18 },
  { t: S(3) - 0.05, f: "c-lapiz", vol: 0.25 },
  { t: W(4, "precio", 0) - 0.1, f: "p-sube", vol: 0.15 },
  { t: W(4, "gracias", 0) - 0.4, f: "p-tac", vol: 0.2 },
  { t: S(5) - 0.42, f: "c-hoja", vol: 0.16 },
  { t: tF, f: "c-sello", vol: 0.2 },
  { t: W(6, "demanda", 0) - 0.5, f: "c-lapiz", vol: 0.25 },
  { t: W(6, "oferta", 0) - 0.5, f: "c-lapiz", vol: 0.25 },
  { t: W(6, "oferta", 0) + 0.05, f: "p-pop", vol: 0.22 },
  { t: W(7, "llover", 0) - 0.2, f: "p-whoosh-corto", vol: 0.16 },
  { t: S(8) - 0.4, f: "c-hoja", vol: 0.16 },
  { t: E(8) + 0.15, f: "c-hoja", vol: 0.12 },
  { t: E(8) + 0.95, f: "c-firma", vol: 0.1 },
];

export function ParaguasPrecio({ sinSonido = false, zonas = false }) {
  useCurrentFrame();
  return (
    <ReelCuaderno T={T} planos={PLANOS} pinta={pinta} sfx={SFX} sinSonido={sinSonido} zonas={zonas} subY={1430}
      volMusica={volumenPiano(T, { base: 0.18, baja: 0.06, silencios: [[tF - 0.5, tF + 0.05]] })}
      encima={() => <FiltrosVivos />} />
  );
}
