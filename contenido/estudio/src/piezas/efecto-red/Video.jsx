/*
 * efecto-red · «¿Por qué Facebook pagó 19.000 millones por WhatsApp?» — piel «Cuaderno vivo». Voz: Brian.
 * Formato «Felicidades, has creado X»: problema (WhatsApp es gratis y valió unos USD 19.000 millones
 * en 2014) → pasos (un teléfono solo no sirve; 2 → 1 conversación; 5 → 10; cada persona nueva le
 * suma a todos) → «¡Felicidades! Has creado el efecto de red» → para qué sirve (nadie se va solo;
 * pagaron por la gente). Cierre: solo planck. La red se dibuja a lápiz, nodo por nodo.
 */
import { useCurrentFrame } from "remotion";
import { camara } from "../../comun/base.jsx";
import { ReelCuaderno, volumenPiano, Plano, Escritorio, Hoja, SelloTinta, circuloMano, flechaMano, AMARILLO, ROJO, BOLI } from "../../comun/cuaderno.jsx";
import { FiltrosVivos, FormaViva, Trazo, Letra, PIEL_AMIGO, crearTiempo, rampa, clamp01, lerp, sale, pulso, arco, entraSale, aDos, rebote } from "../../pieles/cuaderno-vivo/index.js";
import { HX, HY, CELDA_AZUL, Svg, rect, Globo, TobyVivo, Frente, Logo } from "../../pieles/cuaderno-vivo/escena.jsx";
import DATOS from "./tiempos.js";

export const T = crearTiempo(DATOS, { extra: [0, 0.05, 0.05, 0.1, 0.3, 0.1, 0.1, 0.15], cola: 1.8, recorta: true, ritmo: 1.16 });
export const DURACION = T.DURACION_S;
const { S, E, W } = T;
const VERDE = "#2E9D5B", WA = "#3FBF6A";

const PLANOS = [
  { id: "red", desde: 0, entra: "corte" },
  { id: "felicidades", desde: S(5) - 0.42, entra: "hoja" },
  { id: "cierre", desde: S(8) - 0.4, entra: "hoja" },
  { id: "logo", desde: E(8) + 0.15, entra: "hoja" },
];
const escala = (x, y, e) => `translate(${x} ${y}) scale(${e}) translate(${-x} ${-y})`;

function Cel({ t, x, y, p, esc = 1, id, brilla = 0 }) {
  if (p <= 0) return null;
  return (
    <g transform={escala(x, y, esc * (0.75 + 0.25 * rebote(clamp01(p))))}>
      {brilla > 0 && <circle cx={x} cy={y} r={70} fill={WA} opacity={0.25 * brilla} />}
      <FormaViva t={t} id={id} d={rect(x - 34, y - 58, 68, 116, 14)} caja={[x - 34, y - 58, 68, 116]} color="#E8EAF2" dibuja={p} rayado={false} />
      <path d={rect(x - 24, y - 44, 48, 76, 6)} fill={brilla > 0 ? WA : "#C9CCD8"} opacity={clamp01(p * 2 - 1)} />
    </g>
  );
}
/* posiciones de la red: 5 nodos en pentágono, luego 9 */
const C = [560, 800];
const pent = Array.from({ length: 5 }, (_, k) => { const a = -Math.PI / 2 + (k * 2 * Math.PI) / 5; return [C[0] + Math.cos(a) * 270, C[1] + Math.sin(a) * 270]; });
const extra4 = [[200, 520], [900, 520], [180, 1100], [940, 1080]];
const lados = (ns) => { const l = []; for (let i = 0; i < ns.length; i++) for (let j = i + 1; j < ns.length; j++) l.push([ns[i], ns[j]]); return l; };
const linea = ([a, b], k) => `M${a[0]} ${a[1]} L${b[0] + ((k % 3) - 1) * 3} ${b[1] + 3}`; /* nunca perfectamente horizontal ni vertical */

/* ───────── poses ───────── */
const CLAVES_A = [
  [0, "muestra"],
  [W(1, "Facebook", 0), "sorpresa", { d: 0.22, anticipa: 0.12 }],
  [S(2) + 0.05, "hombros", { d: 0.3 }],
  [S(3) + 0.05, "senala", { d: 0.28 }],
  [W(3, "diez", 0), "celebra", { d: 0.24, anticipa: 0.12 }],
  [S(4) + 0.1, "muestra", { d: 0.3 }],
];
const CARAS_A = [[0, "picaro"], [W(1, "Facebook", 0), "sorpresa"], [S(2), "triste"], [S(3), "neutral"], [W(3, "diez", 0), "feliz"], [S(4), "picaro"]];
const tF = W(5, "Felicidades", 0.35);
const CLAVES_B = [
  [S(5) - 0.4, "agacha", { d: 0.01 }],
  [tF - 0.1, "salta", { d: 0.2, anticipa: 0.2 }],
  [tF + 0.2, "celebra", { d: 0.24, anticipa: 0.05, pasa: 0.14 }],
  [S(6) + 0.1, "saluda", { d: 0.3 }],
  [W(6, "amigos", 0), "hombros", { d: 0.3 }],
  [S(7) + 0.05, "senala", { d: 0.3 }],
];
const CARAS_B = [[0, "feliz"], [S(6), "picaro"], [W(6, "amigos", 0), "triste"], [S(7), "picaro"]];

/* ═════════ plano 1 · gratis, pero 19.000 millones ═════════ */
function Red({ t }) {
  const cam = camara(t, [[0, 1.12, 540, 700], [W(1, "diecinueve", 0), 1.16, 560, 780, "corte"], [S(2), 1.15, 560, 820], [S(3), 1.05, 560, 820], [S(4), 0.98, 560, 820], [E(4), 0.94, 560, 840]]);
  const gratis = 0.7 + 0.3 * rampa(t, 0, 0.3); /* cuadro 0 con imagen */
  const cifra = rampa(t, W(1, "diecinueve", 0) - 0.15, 0.4);
  const fuera1 = rampa(t, S(2) - 0.2, 0.3);
  const n1 = rampa(t, S(2) - 0.05, 0.4);
  const n2 = rampa(t, W(3, "dos", 0) - 0.1, 0.35), l1 = rampa(t, W(3, "conversación", 0) - 0.2, 0.4);
  const cinco = rampa(t, W(3, "cinco", 0) - 0.1, 0.4);
  const diez = rampa(t, W(3, "diez", 0) - 0.4, 0.55);
  const mas = rampa(t, S(4) - 0.05, 0.9);
  const L5 = lados(pent), L9 = lados([...pent, ...extra4]).filter((l) => !L5.some((m) => m[0] === l[0] && m[1] === l[1]));
  const tiembla = pulso(t, W(1, "diecinueve", 0), 0.3) * 8 * Math.sin(t * 80);
  return (
    <Plano t={t} cam={{ ...cam, x: cam.x + tiembla }} mesa={<Escritorio t={t} />}
      hoja={
        <Hoja x={HX} y={HY} w={1100} h={1880} giro={-0.6} celdaAzul={CELDA_AZUL} brillo={0.3 + 0.2 * Math.sin(t * 3)}>
          <Svg>
            <g opacity={1 - fuera1}>
              <Cel t={t} x={560} y={420} p={gratis} esc={1.8} id="wa" brilla={1} />
              <Letra t={t} x={560} y={700} tam={140} p={gratis} ancla="middle" giro={-4} color={VERDE}>GRATIS</Letra>
              <Trazo t={t} d={`M290 650 L830 590`} p={rampa(t, W(1, "por", 0) - 0.1, 0.3)} color={ROJO} ancho={10} />
              <Letra t={t} x={560} y={880} tam={120} p={cifra} ancla="middle" giro={-3} color={ROJO}>USD 19.000</Letra>
              <Letra t={t} x={560} y={980} tam={84} p={cifra} ancla="middle" giro={-2} color={ROJO}>millones</Letra>
              <Letra t={t} x={560} y={1060} tam={52} p={cifra} ancla="middle" giro={-1} color="#5B5D66">Facebook, 2014</Letra>
            </g>
            {/* la red */}
            {n1 > 0 && <g>
              {L9.map((l, k) => <Trazo key={`m${k}`} t={t} d={linea(l, k)} p={clamp01(mas * 1.6 - (k / L9.length) * 0.6)} ancho={4} op={0.55} color={WA} />)}
              {L5.map((l, k) => <Trazo key={k} t={t} d={linea(l, k)} p={k === 0 ? l1 : clamp01(diez * 1.5 - (k / L5.length) * 0.5)} ancho={6} color={k === 0 ? VERDE : WA} />)}
              <Cel t={t} x={pent[0][0]} y={pent[0][1]} p={n1} esc={lerp(1.5, 1, cinco)} id="n0" brilla={l1} />
              <Cel t={t} x={pent[1][0]} y={pent[1][1]} p={n2} id="n1" brilla={l1} />
              {[2, 3, 4].map((k) => <Cel key={k} t={t} x={pent[k][0]} y={pent[k][1]} p={clamp01(cinco * 1.4 - (k - 2) * 0.2)} id={`n${k}`} brilla={diez} />)}
              {extra4.map(([x, y], k) => <Cel key={`e${k}`} t={t} x={x} y={y} p={clamp01(mas * 1.6 - k * 0.15)} esc={0.85} id={`e${k}`} brilla={mas} />)}
              <Letra t={t} x={560} y={420} tam={72} p={n1 * (1 - n2)} ancla="middle" giro={-3} color="#5B5D66">solo: 0 conversaciones</Letra>
              <Letra t={t} x={400} y={430} tam={100} p={diez} ancla="middle" giro={-5} color={ROJO}>{mas > 0.5 ? "36" : "10"}</Letra>
              <Letra t={t} x={680} y={420} tam={50} p={diez} ancla="middle" giro={-2} color={ROJO}>conversaciones</Letra>
            </g>}
            <TobyVivo t={t} id="ta" claves={CLAVES_A} caras={CARAS_A} x={190} y={1300} esc={0.72} dibuja={0.9 + rampa(t, 0, 0.3) * 0.1} />
          </Svg>
        </Hoja>
      }
      frente={<Frente />} luz={{ foco: [540, 640] }} />
  );
}

/* ═════════ plano 2 · ¡Felicidades! ═════════ */
function Felicidades({ t }) {
  const cam = camara(t, [[S(5) - 0.4, 1.0, 540, 880], [tF - 0.05, 1.0, 540, 880], [tF + 0.12, 1.12, 560, 800, "corte"], [S(6), 1.02, 540, 820], [S(7), 1.05, 560, 860], [E(7), 0.98, 540, 840]]);
  const golpe = pulso(t, tF, 0.25);
  const salto = rampa(t, tF - 0.3, 0.42);
  const [x1, y1] = arco(salto, [190, 1270], [440, 1220], 140);
  const sube = sale(rampa(t, S(6) - 0.2, 0.4));
  const palabra = rampa(t, tF + 0.05, 0.5);
  /* Toby intenta irse: los hilos lo jalan de vuelta */
  const irse = rampa(t, S(6) + 0.1, 0.7), vuelve = rampa(t, W(6, "amigos", 0) - 0.1, 0.4);
  const tx = lerp(lerp(440, 900, sale(irse)), 520, sale(vuelve)), ty = 1230;
  const gente = rampa(t, S(7) - 0.05, 0.4), codigo = rampa(t, W(7, "código", 0) - 0.1, 0.35);
  const amigos = [[200, 860], [380, 780], [560, 760], [740, 790], [900, 880]];
  return (
    <Plano t={t} cam={{ ...cam, x: cam.x + golpe * 10 * Math.sin(t * 90), y: cam.y + golpe * 8 }} mesa={<Escritorio t={t} />}
      hoja={
        <Hoja x={HX} y={HY} w={1100} h={1880} giro={0.5} celdaAzul={CELDA_AZUL} brillo={0.3 + golpe}>
          <Svg>
            <g transform={`translate(0 ${-sube * 240}) ${escala(540, 560, lerp(1, 0.72, sube))}`}>
              <Letra t={t} x={540} y={500} tam={130} p={clamp01(palabra * 1.6)} ancla="middle" color={BOLI} giro={-3}>efecto</Letra>
              <Letra t={t} x={540} y={640} tam={150} p={clamp01(palabra * 1.6 - 0.4)} ancla="middle" color={BOLI} giro={-2}>de red</Letra>
              <path d={`M260 572 Q540 556 820 572 L822 668 Q540 684 262 670 Z`} fill={AMARILLO} opacity={0.7 * clamp01(palabra * 2 - 0.8)} style={{ mixBlendMode: "multiply" }} />
            </g>
            {/* los amigos y los hilos a Toby */}
            {irse > 0 && amigos.map(([x, y], k) => (
              <g key={k} opacity={1 - gente * 0.7}>
                <Trazo t={t} d={`M${x} ${y + 60} L${tx + (k - 2) * 8} ${ty - 140}`} p={clamp01(irse * 2)} ancho={4} color={WA} op={0.8} />
                <Cel t={t} x={x} y={y} p={clamp01(irse * 2 - k * 0.1)} esc={0.8} id={`am${k}`} brilla={1} />
              </g>
            ))}
            <Globo t={t} x={560} y={330 + 260} w={430} h={130} p={rampa(t, W(6, "amigos", 0), 0.3) * (1 - gente)} texto="¿y mis amigos?" tam={56} cola={[700, 1060]} />
            {/* gente > código */}
            <g opacity={gente > 0 ? 1 : 0}>
              <Letra t={t} x={300} y={800} tam={120} p={gente} ancla="middle" giro={-5} color={VERDE}>gente</Letra>
              <Letra t={t} x={560} y={800} tam={120} p={gente} ancla="middle" giro={0} color={BOLI}>{">"}</Letra>
              <Letra t={t} x={800} y={800} tam={96} p={codigo} ancla="middle" giro={3} color="#5B5D66">{"</>"}</Letra>
              <Trazo t={t} d={circuloMano(300, 760, 200, 100)} p={rampa(t, W(7, "gente", 0), 0.3)} color={ROJO} ancho={8} />
            </g>
            <TobyVivo t={t} id="tb" claves={CLAVES_B} caras={CARAS_B} x={irse > 0 ? tx : x1} y={irse > 0 ? ty : y1} esc={irse > 0 ? 0.78 : 0.9} espejo={irse > 0 && vuelve < 0.5} extra={{ impacto: tF + 0.12 }} />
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
            <Globo t={t} x={420} y={300} w={580} h={170} p={rampa(t, S(8) - 0.2, 0.45)} texto="yo uso SMS, ¿y?" tam={66} cola={[800, 760]} />
            <Cel t={t} x={360} y={700} p={rampa(t, W(8, "único", 0) - 0.1, 0.4)} esc={1.2} id="cc" brilla={1} />
            <Letra t={t} x={360} y={880} tam={64} p={rampa(t, W(8, "único", 0), 0.4)} ancla="middle" color={ROJO} giro={-6}>el único</Letra>
            <TobyVivo t={t} id="amc" piel={PIEL_AMIGO} espejo semilla={2.1} claves={[[0, "cruzado"], [W(8, "WhatsApp", 0.2), "hombros", { d: 0.25 }]]} caras={[[0, "molesto"], [W(8, "WhatsApp", 0.2), "preocupado"]]} x={800} y={1220} esc={0.9} />
            <TobyVivo t={t} id="tc" claves={[[S(8) - 0.4, "muestra", { d: 0.01 }], [S(8) + 0.4, "saluda", { d: 0.3 }]]} caras={[[0, "picaro"]]} x={260} y={1220} esc={0.92} extra={{ saluda: S(8) + 0.4 }} />
          </Svg>
        </Hoja>
      }
      frente={<Frente />} luz={{ foco: [520, 600] }} />
  );
}

const pinta = (pl, t) => (pl.id === "red" ? <Red t={t} /> : pl.id === "felicidades" ? <Felicidades t={t} /> : pl.id === "cierre" ? <Cierre t={t} /> : <Logo t={t} t0={E(8) + 0.2} />);

const SFX = [
  { t: 0.02, f: "p-beep", vol: 0.2 },
  { t: W(1, "diecinueve", 0) - 0.15, f: "p-impacto", vol: 0.18 },
  { t: S(2) - 0.05, f: "p-pop", vol: 0.2 },
  { t: W(3, "dos", 0) - 0.1, f: "p-pop", vol: 0.2 },
  { t: W(3, "conversación", 0) - 0.2, f: "p-beep", vol: 0.16 },
  { t: W(3, "cinco", 0) - 0.1, f: "p-pop", vol: 0.2 },
  { t: W(3, "diez", 0) - 0.4, f: "c-lapiz", vol: 0.25 },
  { t: S(4) - 0.05, f: "p-riser", vol: 0.12 },
  { t: S(5) - 0.42, f: "c-hoja", vol: 0.16 },
  { t: tF, f: "c-sello", vol: 0.2 },
  { t: S(6) + 0.1, f: "p-whoosh-corto", vol: 0.18 },
  { t: W(6, "amigos", 0) - 0.1, f: "p-tac", vol: 0.2 },
  { t: S(7) - 0.05, f: "c-resalta", vol: 0.22 },
  { t: S(8) - 0.4, f: "c-hoja", vol: 0.16 },
  { t: E(8) + 0.15, f: "c-hoja", vol: 0.12 },
  { t: E(8) + 0.95, f: "c-firma", vol: 0.1 },
];

export function EfectoRed({ sinSonido = false, zonas = false }) {
  useCurrentFrame();
  return (
    <ReelCuaderno T={T} planos={PLANOS} pinta={pinta} sfx={SFX} sinSonido={sinSonido} zonas={zonas} subY={1430}
      volMusica={volumenPiano(T, { base: 0.18, baja: 0.06, silencios: [[tF - 0.5, tF + 0.05]] })}
      encima={() => <FiltrosVivos />} />
  );
}
