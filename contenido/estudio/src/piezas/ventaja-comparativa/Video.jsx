/*
 * ventaja-comparativa · «¿Haces todo tú?» — piel «Cuaderno vivo». Voz: Brian.
 * Formato «Felicidades, has creado X»: problema (cocinas y lavas mejor que tu roomie) → pasos
 * (tabla de horas: cocinar te cuesta 1 carga, a tu roomie 2) → reparto → «¡Felicidades! Has
 * creado la ventaja comparativa» → partes (gana el que sacrifica menos; Ricardo, 1817).
 * Cierre: solo el logo planck (R01).
 */
import { useCurrentFrame } from "remotion";
import { camara } from "../../comun/base.jsx";
import { ReelCuaderno, volumenPiano, Plano, Escritorio, Hoja, SelloTinta, circuloMano, flechaMano, AMARILLO, ROJO, BOLI } from "../../comun/cuaderno.jsx";
import { FiltrosVivos, FormaViva, Trazo, Letra, PIEL_AMIGO, crearTiempo, rampa, clamp01, lerp, sale, pulso, arco, entraSale, aDos } from "../../pieles/cuaderno-vivo/index.js";
import { HX, HY, CELDA_AZUL, Svg, rect, ovalo, TobyVivo, Chulo, Equis, Frente, Logo } from "../../pieles/cuaderno-vivo/escena.jsx";
import DATOS from "./tiempos.js";

export const T = crearTiempo(DATOS, { extra: [0, 0.1, 0.1, 0.15, 0.35, 0.15, 0.1, 0.2], cola: 2.1, recorta: true, ritmo: 1.14 });
export const DURACION = T.DURACION_S;
const { S, E, W } = T;
const VERDE = "#2E9D5B";

const PLANOS = [
  { id: "tabla", desde: 0, entra: "corte" },
  { id: "felicidades", desde: S(5) - 0.42, entra: "hoja" },
  { id: "cierre", desde: S(8) - 0.4, entra: "hoja" },
  { id: "logo", desde: E(8) + 0.15, entra: "hoja" },
];
const escala = (x, y, e) => `translate(${x} ${y}) scale(${e}) translate(${-x} ${-y})`;

/* olla humeante (cocinar) y canasta de ropa (lavar), a lápiz */
function Olla({ t, x, y, p, esc = 1, id = "olla" }) {
  if (p <= 0) return null;
  return (
    <g transform={escala(x, y, esc)}>
      <FormaViva t={t} id={id} d={`M${x - 70} ${y - 20} L${x + 70} ${y - 20} L${x + 60} ${y + 50} Q${x} ${y + 66} ${x - 60} ${y + 50} Z`} caja={[x - 70, y - 20, 140, 86]} color="#B9C3D6" dibuja={p} />
      <Trazo t={t} d={`M${x - 84} ${y - 20} L${x + 84} ${y - 20} M${x - 84} ${y - 4} l-18 0 M${x + 84} ${y - 4} l18 0`} p={p} ancho={7} />
      {[-30, 0, 30].map((dx, k) => <Trazo key={k} t={t} d={`M${x + dx} ${y - 34} q-12 -18 0 -34 q12 -18 0 -34`} p={clamp01(p * 2 - 1)} op={0.55 + 0.35 * Math.sin(aDos(t) * 6 + k)} ancho={5} />)}
    </g>
  );
}
function Canasta({ t, x, y, p, esc = 1, id = "can" }) {
  if (p <= 0) return null;
  return (
    <g transform={escala(x, y, esc)}>
      <FormaViva t={t} id={`${id}-r`} d={ovalo(x - 20, y - 26, 40, 26)} caja={[x - 60, y - 52, 80, 52]} color="#F3B8D2" dibuja={clamp01(p * 1.3 - 0.2)} rayado={false} />
      <FormaViva t={t} id={`${id}-r2`} d={ovalo(x + 26, y - 22, 36, 24)} caja={[x - 10, y - 46, 72, 48]} color="#9BD3A8" dibuja={clamp01(p * 1.3 - 0.3)} rayado={false} />
      <FormaViva t={t} id={id} d={`M${x - 76} ${y - 14} L${x + 76} ${y - 14} L${x + 62} ${y + 60} L${x - 62} ${y + 60} Z`} caja={[x - 76, y - 14, 152, 74]} color="#E2B676" dibuja={p} />
      <Trazo t={t} d={`M${x - 66} ${y + 10} L${x + 66} ${y + 10} M${x - 62} ${y + 34} L${x + 62} ${y + 34}`} p={clamp01(p * 2 - 1)} ancho={5} />
    </g>
  );
}

/* ───────── poses ───────── */
const CLAVES_A = [
  [0, "celebra"],
  [W(1, "todo", 0), "hombros", { d: 0.3 }],
  [S(2) + 0.1, "piensa", { d: 0.3 }],
  [W(2, "carga", 0), "senala", { d: 0.26 }],
  [S(3) + 0.2, "cruzado", { d: 0.3 }],
  [W(4, "cocinas", 0.2), "muestra", { d: 0.3 }],
  [W(4, "hecho", 0.1), "celebra", { d: 0.24, anticipa: 0.15 }],
];
const CARAS_A = [[0, "picaro"], [W(1, "todo", 0), "piensa"], [S(2), "piensa"], [W(2, "carga", 0), "picaro"], [S(3), "neutral"], [W(4, "cocinas", 0.1), "feliz"]];
const CLAVES_AM = [
  [0, "hombros"],
  [S(3) + 0.1, "piensa", { d: 0.3 }],
  [W(3, "dos", 0.2), "sorpresa", { d: 0.22, anticipa: 0.2 }],
  [W(4, "lava", 0.2), "muestra", { d: 0.3 }],
  [W(4, "hecho", 0.1), "celebra", { d: 0.24, anticipa: 0.15 }],
];
const CARAS_AM = [[0, "preocupado"], [S(3), "piensa"], [W(3, "dos", 0.1), "sorpresa"], [W(4, "lava", 0.1), "feliz"]];
const tF = W(5, "Felicidades", 0.35);
const CLAVES_B = [
  [S(5) - 0.4, "agacha", { d: 0.01 }],
  [tF - 0.1, "salta", { d: 0.2, anticipa: 0.2 }],
  [tF + 0.2, "celebra", { d: 0.24, anticipa: 0.05, pasa: 0.14 }],
  [S(6) + 0.1, "senala", { d: 0.3 }],
  [S(7) + 0.1, "piensa", { d: 0.3 }],
  [W(7, "comercian", 0), "muestra", { d: 0.3 }],
];
const CARAS_B = [[0, "feliz"], [S(6), "picaro"], [S(7), "piensa"], [W(7, "comercian", 0), "feliz"]];

/* ═════════ plano 1 · la tabla de horas ═════════ */
function Tabla({ t }) {
  const cam = camara(t, [[0, 1.08, 540, 800], [S(2), 1.03, 540, 840], [W(3, "dos", 0.3), 1.1, 600, 820, "corte"], [S(4), 1.02, 540, 860], [E(4), 0.98, 540, 880]]);
  const rej = 0.7 + 0.3 * rampa(t, 0, 0.4);
  const fTu = rampa(t, W(1, "cocinas", 0) - 0.1, 0.4), fTu2 = rampa(t, W(1, "lavas", 0) - 0.1, 0.4);
  const fRo = rampa(t, W(3, "lento", 0) - 0.1, 0.4), fRo2 = rampa(t, W(3, "comida", 0), 0.4);
  const c1 = rampa(t, W(2, "carga", 0) - 0.2, 0.4), c2 = rampa(t, W(3, "dos", 0) - 0.05, 0.4);
  const reparte = rampa(t, W(4, "cocinas", 0) - 0.1, 0.5), reparte2 = rampa(t, W(4, "lava", 0) - 0.1, 0.5);
  const mas = rampa(t, W(4, "hecho", 0) - 0.3, 0.4);
  const limpia = 1 - rampa(t, S(4) - 0.25, 0.3);
  /* en el reparto, la olla vuela a Toby y la canasta al roomie (arcos) */
  const [ox, oy] = arco(sale(reparte), [540, 300], [270, 840], 120);
  const [cx, cy] = arco(sale(reparte2), [820, 300], [820, 850], 120);
  return (
    <Plano t={t} cam={cam} mesa={<Escritorio t={t} />}
      hoja={
        <Hoja x={HX} y={HY} w={1100} h={1880} giro={-0.6} celdaAzul={CELDA_AZUL} brillo={0.3 + 0.2 * Math.sin(t * 3)}>
          <Svg>
            <g opacity={limpia}>
              {/* la rejilla */}
              <Trazo t={t} d="M120 380 L980 380 M120 520 L980 520 M400 240 L400 660 M680 240 L680 660" p={rej} ancho={7} />
              <Letra t={t} x={260} y={475} tam={72} p={rampa(t, 0.1, 0.4)} ancla="middle" giro={-2}>tú</Letra>
              <Letra t={t} x={260} y={615} tam={62} p={rampa(t, W(1, "roomie", 0) - 0.1, 0.4)} ancla="middle" giro={-2} color="#55618A">roomie</Letra>
              <Letra t={t} x={540} y={475} tam={92} p={fTu} ancla="middle" giro={-2} color={BOLI}>1 h</Letra>
              <Letra t={t} x={820} y={475} tam={92} p={fTu2} ancla="middle" giro={-2} color={BOLI}>1 h</Letra>
              <Letra t={t} x={540} y={620} tam={92} p={fRo} ancla="middle" giro={-2} color={BOLI}>3 h</Letra>
              <Letra t={t} x={820} y={620} tam={92} p={fRo2} ancla="middle" giro={-2} color={BOLI}>1,5 h</Letra>
              {/* lo que cuesta cocinar, en cargas de ropa */}
              <Letra t={t} x={300} y={760} tam={84} p={c1} ancla="middle" giro={-4} color={ROJO}>= 1 carga</Letra>
              <Trazo t={t} d={flechaMano(520, 500, 380, 690, 40)} p={c1} color={ROJO} ancho={7} />
              <Letra t={t} x={790} y={760} tam={84} p={c2} ancla="middle" giro={4} color={ROJO}>= 2 cargas</Letra>
              <Trazo t={t} d={flechaMano(580, 640, 720, 690, -40)} p={c2} color={ROJO} ancho={7} />
            </g>
            <Olla t={t} x={reparte > 0 ? ox : 540} y={reparte > 0 ? oy : 300} p={rampa(t, 0, 0.4)} esc={lerp(0.9, 1.1, reparte)} />
            <Canasta t={t} x={reparte2 > 0 ? cx : 820} y={reparte2 > 0 ? cy : 300} p={rampa(t, 0.15, 0.4)} esc={lerp(0.9, 1.1, reparte2)} />
            <Letra t={t} x={540} y={420} tam={110} p={mas} ancla="middle" giro={-4} color={VERDE}>¡más hecho!</Letra>
            {mas > 0 && [0, 1, 2, 3, 4].map((k) => {
              const a = -2.6 + k * 0.55, r = 210 + 60 * sale(mas);
              return <Trazo key={k} t={t} d={`M${540 + Math.cos(a) * r} ${400 + Math.sin(a) * r * 0.6} l${Math.cos(a) * 40} ${Math.sin(a) * 26}`} p={1} op={mas} color="#E0A100" ancho={8} />;
            })}
            <TobyVivo t={t} id="am" piel={PIEL_AMIGO} espejo semilla={2.1} claves={CLAVES_AM} caras={CARAS_AM} x={820} y={1270} esc={0.8} dibuja={0.9 + rampa(t, 0, 0.3) * 0.1} />
            <TobyVivo t={t} id="ta" claves={CLAVES_A} caras={CARAS_A} x={260} y={1270} esc={0.84} dibuja={0.9 + rampa(t, 0, 0.3) * 0.1} />
            <Letra t={t} x={540} y={250} tam={64} p={rampa(t, W(1, "todo", 0) - 0.2, 0.3) * (1 - rampa(t, S(2), 0.2))} ancla="middle" giro={-4} color={ROJO}>¿todo tú?</Letra>
          </Svg>
        </Hoja>
      }
      frente={<Frente />} luz={{ foco: [460, 420] }} />
  );
}

/* ═════════ plano 2 · ¡Felicidades! y Ricardo ═════════ */
function Felicidades({ t }) {
  const cam = camara(t, [[S(5) - 0.4, 1.0, 540, 880], [tF - 0.05, 1.0, 540, 880], [tF + 0.12, 1.12, 560, 800, "corte"], [S(6), 1.04, 540, 860], [S(7), 1.0, 540, 860], [E(7), 0.97, 540, 880]]);
  const golpe = pulso(t, tF, 0.25);
  const salto = rampa(t, tF - 0.3, 0.42), va = rampa(t, S(6) - 0.15, 0.55);
  const [x1, y1] = arco(salto, [260, 1220], [440, 1200], 140);
  const [tbX, tbY] = va > 0 ? arco(va, [440, 1200], [220, 1300], 100) : [x1, y1];
  const tbE = lerp(0.95, 0.78, entraSale(va));
  const palabra = rampa(t, tF + 0.05, 0.5) * (1 - rampa(t, S(6) - 0.2, 0.25));
  const reglas = rampa(t, S(6) - 0.1, 0.4) * (1 - rampa(t, S(7) - 0.3, 0.3));
  const ric = rampa(t, S(7) - 0.1, 0.6);
  const barco = sale(rampa(t, W(7, "paises", 0) - 0.2, 1.4));
  return (
    <Plano t={t} cam={{ ...cam, x: cam.x + golpe * 10 * Math.sin(t * 90), y: cam.y + golpe * 8 }} mesa={<Escritorio t={t} />}
      hoja={
        <Hoja x={HX} y={HY} w={1100} h={1880} giro={0.5} celdaAzul={CELDA_AZUL} brillo={0.3 + golpe}>
          <Svg>
            <g opacity={palabra > 0 ? 1 : 0}>
              <Letra t={t} x={540} y={480} tam={120} p={clamp01(palabra * 1.6)} ancla="middle" color={BOLI} giro={-3}>ventaja</Letra>
              <Letra t={t} x={540} y={615} tam={125} p={clamp01(palabra * 1.6 - 0.4)} ancla="middle" color={BOLI} giro={-2}>comparativa</Letra>
              <path d={`M170 552 Q540 536 910 552 L912 642 Q540 656 172 644 Z`} fill={AMARILLO} opacity={0.7 * clamp01(palabra * 2 - 0.8)} style={{ mixBlendMode: "multiply" }} />
            </g>
            <g opacity={reglas > 0 ? 1 - rampa(t, S(7) - 0.3, 0.3) : 0}>
              <Letra t={t} x={540} y={420} tam={86} p={rampa(t, S(6) - 0.05, 0.5)} ancla="middle" giro={-2} color="#5B5D66">hace todo mejor</Letra>
              <Equis t={t} x={900} y={390} p={rampa(t, W(6, "mejor", 0.3), 0.3)} tam={0.9} />
              <Trazo t={t} d="M200 400 L880 395" p={rampa(t, W(6, "mejor", 0.5), 0.3)} color={ROJO} ancho={9} />
              <Letra t={t} x={540} y={640} tam={100} p={rampa(t, W(6, "sacrifica", 0) - 0.2, 0.4)} ancla="middle" giro={-3} color={VERDE}>sacrifica menos</Letra>
              <Chulo t={t} x={930} y={600} p={rampa(t, W(6, "menos", 0.3), 0.3)} />
              <path d={`M150 580 Q540 566 920 582 L922 668 Q540 680 152 670 Z`} fill={AMARILLO} opacity={0.7 * rampa(t, W(6, "menos", 0.3), 0.3)} style={{ mixBlendMode: "multiply" }} />
            </g>
            {/* Ricardo, 1817: paño de un lado, vino del otro, y el barco en medio */}
            <g opacity={ric > 0 ? 1 : 0}>
              <Letra t={t} x={540} y={330} tam={70} p={rampa(t, W(7, "ricardo", 0) - 0.2, 0.4)} ancla="middle" giro={-2}>David Ricardo · 1817</Letra>
              <FormaViva t={t} id="isla1" d={ovalo(250, 640, 160, 90)} caja={[90, 550, 320, 180]} color="#9BD3A8" dibuja={ric} />
              <FormaViva t={t} id="isla2" d={ovalo(830, 640, 160, 90)} caja={[670, 550, 320, 180]} color="#E2B676" dibuja={ric} />
              <Letra t={t} x={250} y={660} tam={58} p={clamp01(ric * 2 - 0.8)} ancla="middle" giro={-2}>paño</Letra>
              <Letra t={t} x={830} y={660} tam={58} p={clamp01(ric * 2 - 0.8)} ancla="middle" giro={-2}>vino</Letra>
              <Trazo t={t} d="M360 520 Q540 440 720 520" p={barco} ancho={7} color={BOLI} />
              <Trazo t={t} d="M720 780 Q540 860 360 780" p={barco} ancho={7} color={BOLI} />
              {barco > 0 && barco < 1 && (() => {
                const bx = lerp(380, 700, barco), by = 500 - 60 * Math.sin(Math.PI * barco) + 6 * Math.sin(aDos(t) * 8);
                return <g><path d={`M${bx - 50} ${by} L${bx + 50} ${by} L${bx + 34} ${by + 30} L${bx - 34} ${by + 30} Z`} fill="#C99B5E" stroke="#2E3038" strokeWidth={5} /><path d={`M${bx} ${by} L${bx} ${by - 70} L${bx + 40} ${by - 20} Z`} fill="#FFFFFF" stroke="#2E3038" strokeWidth={5} /></g>;
              })()}
            </g>
            <TobyVivo t={t} id="tb" claves={CLAVES_B} caras={CARAS_B} x={tbX} y={tbY} esc={tbE} extra={{ impacto: tF + 0.12 }} />
          </Svg>
          {palabra > 0.01 && <SelloTinta p={rampa(t, tF, 0.4)} x={480} y={318} texto="¡FELICIDADES!" color={ROJO} giro={-7} tam={60} />}
        </Hoja>
      }
      frente={<Frente />} luz={{ foco: [420, 460], fuerza: 1 + golpe * 0.8 }} />
  );
}

/* ═════════ plano 3 · los oficios repartidos ═════════ */
function Cierre({ t }) {
  const cam = camara(t, [[S(8) - 0.4, 1.06, 540, 880], [E(8), 0.96, 540, 910]]);
  const p = rampa(t, S(8) - 0.3, 0.5);
  return (
    <Plano t={t} cam={cam} mesa={<Escritorio t={t} />}
      hoja={
        <Hoja x={HX} y={HY} w={1100} h={1880} giro={-0.4} celdaAzul={CELDA_AZUL} brillo={0.4}>
          <Svg>
            <FormaViva t={t} id="lista" d={rect(250, 280, 580, 400, 14)} caja={[250, 280, 580, 400]} color="#FFE873" dibuja={p} rayado={false} />
            <Letra t={t} x={540} y={370} tam={70} p={clamp01(p * 2 - 0.5)} ancla="middle" giro={-2}>OFICIOS</Letra>
            <Olla t={t} x={350} y={490} p={clamp01(p * 2 - 0.7)} esc={0.6} id="o3" />
            <Letra t={t} x={440} y={510} tam={60} p={clamp01(p * 2 - 0.8)} giro={-2}>→ tú</Letra>
            <Canasta t={t} x={350} y={610} p={clamp01(p * 2 - 0.9)} esc={0.6} id="c3" />
            <Letra t={t} x={440} y={630} tam={60} p={clamp01(p * 2 - 1)} giro={-2}>→ roomie</Letra>
            <TobyVivo t={t} id="amc" piel={PIEL_AMIGO} espejo semilla={2.1} claves={[[0, "piensa"], [W(8, "oficios", 0), "celebra", { d: 0.24 }]]} caras={[[0, "piensa"], [W(8, "oficios", 0), "feliz"]]} x={820} y={1220} esc={0.88} />
            <TobyVivo t={t} id="tc" claves={[[S(8) - 0.4, "senala", { d: 0.01 }], [S(8) + 0.5, "saluda", { d: 0.3 }]]} caras={[[0, "picaro"]]} x={260} y={1220} esc={0.95} extra={{ saluda: S(8) + 0.5 }} />
          </Svg>
        </Hoja>
      }
      frente={<Frente />} luz={{ foco: [520, 560] }} />
  );
}

const pinta = (pl, t) => (pl.id === "tabla" ? <Tabla t={t} /> : pl.id === "felicidades" ? <Felicidades t={t} /> : pl.id === "cierre" ? <Cierre t={t} /> : <Logo t={t} t0={E(8) + 0.2} />);

const SFX = [
  { t: 0.02, f: "c-lapiz", vol: 0.5 },
  { t: W(1, "cocinas", 0) - 0.1, f: "c-lapiz", vol: 0.35 },
  { t: W(1, "lavas", 0) - 0.1, f: "c-lapiz", vol: 0.35 },
  { t: W(2, "carga", 0) - 0.2, f: "p-tic", vol: 0.35 },
  { t: W(3, "lento", 0) - 0.1, f: "c-lapiz", vol: 0.35 },
  { t: W(3, "dos", 0) - 0.05, f: "p-tic", vol: 0.4 },
  { t: W(4, "cocinas", 0) - 0.1, f: "p-whoosh-corto", vol: 0.3 },
  { t: W(4, "lava", 0) - 0.1, f: "p-whoosh-corto", vol: 0.3 },
  { t: W(4, "hecho", 0) - 0.3, f: "p-brillo", vol: 0.2 },
  { t: S(5) - 0.42, f: "c-hoja", vol: 0.22 },
  { t: tF, f: "c-sello", vol: 0.25 },
  { t: tF, f: "p-brillo", vol: 0.15 },
  { t: W(6, "mejor", 0.5), f: "c-tacha", vol: 0.4 },
  { t: W(6, "menos", 0.3), f: "c-resalta", vol: 0.4 },
  { t: S(7) - 0.1, f: "c-lapiz", vol: 0.35 },
  { t: W(7, "paises", 0) - 0.2, f: "p-whoosh", vol: 0.25 },
  { t: S(8) - 0.4, f: "c-hoja", vol: 0.22 },
  { t: E(8) + 0.15, f: "c-hoja", vol: 0.22 },
  { t: E(8) + 0.95, f: "c-firma", vol: 0.17 },
];

export function VentajaComparativa({ sinSonido = false, zonas = false }) {
  useCurrentFrame();
  return (
    <ReelCuaderno T={T} planos={PLANOS} pinta={pinta} sfx={SFX} sinSonido={sinSonido} zonas={zonas} subY={1430}
      volMusica={volumenPiano(T, { base: 0.34, baja: 0.22, silencios: [[tF - 0.5, tF + 0.05]] })}
      encima={() => <FiltrosVivos />} />
  );
}
