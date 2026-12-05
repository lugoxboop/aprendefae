/*
 * ranking-liquidez · «Necesitas un millón para mañana» — piel «Cuaderno vivo», formato PODIO.
 * Voz: Juan. «Felicidades, has creado X»: problema (un millón para mañana) → pasos (la cuenta de
 * ahorros sale ya; el CDT tiene candado hasta el plazo; la moto hay que rebajarla) → podio →
 * «¡Felicidades! Has creado un ranking de liquidez» → partes (rapidez + sin perder valor; en el
 * balance el efectivo va de primero). Cierre: solo el logo planck (R01).
 */
import { useCurrentFrame } from "remotion";
import { camara } from "../../comun/base.jsx";
import { ReelCuaderno, volumenPiano, Plano, Escritorio, Hoja, SelloTinta, circuloMano, flechaMano, AMARILLO, ROJO, BOLI } from "../../comun/cuaderno.jsx";
import { FiltrosVivos, FormaViva, Trazo, Letra, PIEL_AMIGO, crearTiempo, rampa, clamp01, lerp, sale, pulso, arco, entraSale, aDos, rebote } from "../../pieles/cuaderno-vivo/index.js";
import { HX, HY, CELDA_AZUL, Svg, rect, ovalo, Globo, TobyVivo, Chulo, Frente, Logo } from "../../pieles/cuaderno-vivo/escena.jsx";
import DATOS from "./tiempos.js";

export const T = crearTiempo(DATOS, { extra: [0, 0.1, 0.1, 0.2, 0.35, 0.15, 0.15, 0.2], cola: 2.1, recorta: true, ritmo: 1.12 });
export const DURACION = T.DURACION_S;
const { S, E, W } = T;
const VERDE = "#2E9D5B";

const PLANOS = [
  { id: "podio", desde: 0, entra: "corte" },
  { id: "felicidades", desde: S(5) - 0.42, entra: "hoja" },
  { id: "cierre", desde: S(8) - 0.4, entra: "hoja" },
  { id: "logo", desde: E(8) + 0.15, entra: "hoja" },
];
const escala = (x, y, e) => `translate(${x} ${y}) scale(${e}) translate(${-x} ${-y})`;

function Tarjeta({ t, x, y, esc = 1 }) {
  return (
    <g transform={escala(x, y, esc)}>
      <FormaViva t={t} id="aho" d={rect(x - 130, y - 82, 260, 164, 18)} caja={[x - 130, y - 82, 260, 164]} color="#9BD3A8" dibuja={1} />
      <path d={rect(x - 100, y - 44, 50, 38, 6)} fill="#F5C84C" stroke="#2E3038" strokeWidth={4} />
      <Letra t={t} x={x - 100} y={y + 50} tam={40} p={1} giro={0}>AHORROS</Letra>
    </g>
  );
}
function Cdt({ t, x, y, esc = 1, candado = 0 }) {
  return (
    <g transform={escala(x, y, esc)}>
      <FormaViva t={t} id="cdt" d={rect(x - 120, y - 100, 240, 200, 10)} caja={[x - 120, y - 100, 240, 200]} color="#F7E2BD" dibuja={1} />
      <Letra t={t} x={x} y={y - 30} tam={58} p={1} ancla="middle" giro={0}>CDT</Letra>
      <Trazo t={t} d={`M${x - 80} ${y + 14} L${x + 80} ${y + 18} M${x - 80} ${y + 50} L${x + 50} ${y + 53}`} p={1} ancho={5} op={0.6} />
      {candado > 0 && (
        <g transform={escala(x + 90, y + 70, 0.6 + 0.4 * rebote(candado))} opacity={clamp01(candado * 3)}>
          <Trazo t={t} d={`M${x + 64} ${y + 60} L${x + 64} ${y + 34} Q${x + 64} ${y + 6} ${x + 90} ${y + 6} Q${x + 116} ${y + 6} ${x + 116} ${y + 34} L${x + 116} ${y + 60}`} p={1} ancho={10} />
          <path d={rect(x + 46, y + 56, 88, 72, 12)} fill="#F5C84C" stroke="#2E3038" strokeWidth={6} />
        </g>
      )}
    </g>
  );
}
function Moto({ t, x, y, esc = 1, rebaja = 0 }) {
  return (
    <g transform={escala(x, y, esc)}>
      <FormaViva t={t} id="m-r1" d={ovalo(x - 90, y + 50, 46, 46)} caja={[x - 136, y + 4, 92, 92]} color="#5B5D66" dibuja={1} rayado={false} />
      <FormaViva t={t} id="m-r2" d={ovalo(x + 90, y + 50, 46, 46)} caja={[x + 44, y + 4, 92, 92]} color="#5B5D66" dibuja={1} rayado={false} />
      <FormaViva t={t} id="m-c" d={`M${x - 90} ${y + 40} L${x - 40} ${y - 30} L${x + 50} ${y - 30} L${x + 90} ${y + 40} Z`} caja={[x - 90, y - 30, 180, 70]} color="#E8706A" dibuja={1} />
      <Trazo t={t} d={`M${x + 50} ${y - 30} L${x + 70} ${y - 80} l30 -4`} p={1} ancho={8} />
      <FormaViva t={t} id="m-s" d={rect(x - 60, y - 52, 90, 26, 10)} caja={[x - 60, y - 52, 90, 26]} color="#3B3F4C" dibuja={1} rayado={false} />
      {rebaja > 0 && (
        <g transform={`rotate(${-12 + 4 * Math.sin(aDos(t) * 6)} ${x} ${y - 150})`} opacity={clamp01(rebaja * 3)}>
          <path d={`M${x - 100} ${y - 190} L${x + 80} ${y - 190} L${x + 110} ${y - 150} L${x + 80} ${y - 110} L${x - 100} ${y - 110} Z`} fill="#FFE14D" stroke="#2E3038" strokeWidth={6} />
          <Letra t={t} x={x} y={y - 132} tam={54} p={1} ancla="middle" giro={0} color={ROJO}>¡rebaja!</Letra>
        </g>
      )}
    </g>
  );
}
function Escalon({ t, x, y, w, h, n, p, color }) {
  if (p <= 0) return null;
  const hh = h * sale(p);
  return (
    <g>
      <FormaViva t={t} id={`esc${n}`} d={rect(x, y - hh, w, hh, 8)} caja={[x, y - hh, w, Math.max(hh, 2)]} color={color} dibuja={1} />
      {p > 0.5 && <Letra t={t} x={x + w / 2} y={y - hh + 86} tam={90} p={1} ancla="middle" giro={0}>{n}</Letra>}
    </g>
  );
}

/* ───────── poses ───────── */
const CLAVES_A = [
  [0, "hombros"],
  [W(1, "primero", 0), "piensa", { d: 0.3 }],
  [S(2), "muestra", { d: 0.3 }],
  [S(3), "senala", { d: 0.26 }],
  [W(4, "cdt", 0), "cruzado", { d: 0.3 }],
  [W(4, "moto", 0), "hombros", { d: 0.3 }],
];
const CARAS_A = [[0, "preocupado"], [W(1, "primero", 0), "piensa"], [S(2), "picaro"], [S(3), "feliz"], [W(4, "cdt", 0), "molesto"], [W(4, "moto", 0), "preocupado"]];
const tF = W(5, "Felicidades", 0.35);
const CLAVES_B = [
  [S(5) - 0.4, "agacha", { d: 0.01 }],
  [tF - 0.1, "salta", { d: 0.2, anticipa: 0.2 }],
  [tF + 0.2, "celebra", { d: 0.24, anticipa: 0.05, pasa: 0.14 }],
  [S(6) + 0.1, "senala", { d: 0.3 }],
  [S(7) + 0.1, "escribe", { d: 0.3 }],
  [W(7, "primero", 0), "senala", { d: 0.26 }],
];
const CARAS_B = [[0, "feliz"], [S(6), "picaro"], [S(7), "piensa"], [W(7, "primero", 0), "picaro"]];

/* ═════════ plano 1 · el podio ═════════ */
const SUELO = 1090;
function Podio({ t }) {
  const cam = camara(t, [[0, 1.06, 540, 800], [S(2), 1.03, 540, 820], [S(3), 1.08, 520, 780, "corte"], [S(4), 1.02, 560, 840], [E(4), 0.98, 540, 860]]);
  const reloj = rampa(t, 0, 0.35) * (1 - rampa(t, S(2), 0.3));
  const items = rampa(t, S(2) - 0.1, 0.5);
  const pod = rampa(t, W(2, "moto", 0) + 0.2, 0.6);
  /* subidas al podio */
  const sube1 = rampa(t, W(3, "ya", 0) - 0.2, 0.5);
  const cand = rampa(t, W(4, "plazo", 0) - 0.3, 0.3);
  const sube3 = rampa(t, W(4, "plazo", 0) + 0.2, 0.5);
  const reb = rampa(t, W(4, "rebajarla", 0) - 0.3, 0.3);
  const sube2 = rampa(t, W(4, "rebajarla", 0) + 0.1, 0.5);
  const [ax, ay] = arco(sale(sube1), [250, 330], [540, SUELO - 380 - 100], 160);
  const [mx, my] = arco(sale(sube2), [810, 330], [270, SUELO - 260 - 110], 160);
  const [cx, cy] = arco(sale(sube3), [540, 330], [810, SUELO - 180 - 120], 160);
  const tic = Math.floor(t * 4) % 4;
  return (
    <Plano t={t} cam={cam} mesa={<Escritorio t={t} />}
      hoja={
        <Hoja x={HX} y={HY} w={1100} h={1880} giro={-0.6} celdaAzul={CELDA_AZUL} brillo={0.3 + 0.2 * Math.sin(t * 3)}>
          <Svg>
            {/* gancho: un reloj de arena y «$1.000.000 · mañana» */}
            <g opacity={reloj}>
              <Letra t={t} x={540} y={430} tam={150} p={reloj} ancla="middle" giro={-4} color={BOLI}>$1.000.000</Letra>
              <Letra t={t} x={540} y={560} tam={100} p={rampa(t, W(1, "manana", 0) - 0.1, 0.3)} ancla="middle" giro={-3} color={ROJO}>para mañana</Letra>
              <g transform={`rotate(${tic * 6 - 9} 540 760)`}>
                <FormaViva t={t} id="arena" d="M470 660 L610 660 L550 760 L610 860 L470 860 L530 760 Z" caja={[470, 660, 140, 200]} color="#F7E2BD" dibuja={reloj} />
              </g>
            </g>
            <Escalon t={t} x={420} y={SUELO} w={240} h={380} n={1} p={pod} color="#F5C84C" />
            <Escalon t={t} x={160} y={SUELO} w={230} h={260} n={2} p={pod} color="#CFD6E0" />
            <Escalon t={t} x={690} y={SUELO} w={230} h={180} n={3} p={pod} color="#E2B676" />
            {items > 0 && <g opacity={clamp01(items * 2)}>
              <Tarjeta t={t} x={ax} y={ay} esc={lerp(1.05, 0.9, sube1)} />
              <Cdt t={t} x={cx} y={cy} esc={lerp(1, 0.85, sube3)} candado={cand} />
              <Moto t={t} x={mx} y={my} esc={lerp(1, 0.9, sube2)} rebaja={reb} />
            </g>}
            <Letra t={t} x={540} y={520} tam={80} p={rampa(t, W(2, "cuenta", 0) - 0.1, 0.3) * (1 - sube1)} ancla="middle" giro={-2}>¿cuál primero?</Letra>
            <Letra t={t} x={540} y={SUELO - 380 - 230} tam={84} p={rampa(t, W(3, "ya", 0), 0.3)} ancla="middle" giro={-4} color={VERDE}>¡ya!</Letra>
            <Letra t={t} x={820} y={SUELO - 180 - 270} tam={58} p={rampa(t, W(4, "plazo", 0), 0.3)} ancla="middle" giro={4} color={ROJO}>hasta el plazo</Letra>
            <TobyVivo t={t} id="ta" claves={CLAVES_A} caras={CARAS_A} x={900} y={1330} esc={0.6} dibuja={0.9 + rampa(t, 0, 0.3) * 0.1} />
          </Svg>
        </Hoja>
      }
      frente={<Frente />} luz={{ foco: [520, 460] }} />
  );
}

/* ═════════ plano 2 · ¡Felicidades! y el balance ═════════ */
function Felicidades({ t }) {
  const cam = camara(t, [[S(5) - 0.4, 1.0, 540, 880], [tF - 0.05, 1.0, 540, 880], [tF + 0.12, 1.12, 560, 800, "corte"], [S(6), 1.02, 540, 840], [S(7), 1.02, 540, 840], [E(7), 0.98, 540, 860]]);
  const golpe = pulso(t, tF, 0.25);
  const salto = rampa(t, tF - 0.3, 0.42), va = rampa(t, S(6) - 0.15, 0.55);
  const [x1, y1] = arco(salto, [900, 1330], [440, 1220], 140);
  const [tbX, tbY] = va > 0 ? arco(va, [440, 1220], [190, 1320], 100) : [x1, y1];
  const tbE = lerp(0.88, 0.74, entraSale(va));
  const palabra = rampa(t, tF + 0.05, 0.5) * (1 - rampa(t, S(6) - 0.2, 0.25));
  const def = rampa(t, S(6) - 0.15, 0.4) * (1 - rampa(t, S(7) - 0.3, 0.3));
  const rapido = rampa(t, W(6, "rapido", 0) - 0.2, 0.4), valor = rampa(t, W(6, "perder", 0) - 0.3, 0.4);
  const bal = rampa(t, S(7) - 0.1, 0.5);
  const ef = rampa(t, W(7, "efectivo", 0) - 0.1, 0.35);
  const aguja = lerp(-70, 60, sale(rapido));
  return (
    <Plano t={t} cam={{ ...cam, x: cam.x + golpe * 10 * Math.sin(t * 90), y: cam.y + golpe * 8 }} mesa={<Escritorio t={t} />}
      hoja={
        <Hoja x={HX} y={HY} w={1100} h={1880} giro={0.5} celdaAzul={CELDA_AZUL} brillo={0.3 + golpe}>
          <Svg>
            <g opacity={palabra > 0 ? 1 : 0}>
              <Letra t={t} x={540} y={480} tam={115} p={clamp01(palabra * 1.6)} ancla="middle" color={BOLI} giro={-3}>ranking de</Letra>
              <Letra t={t} x={540} y={615} tam={130} p={clamp01(palabra * 1.6 - 0.4)} ancla="middle" color={BOLI} giro={-2}>liquidez</Letra>
              <path d={`M290 552 Q540 536 790 552 L792 642 Q540 656 292 644 Z`} fill={AMARILLO} opacity={0.7 * clamp01(palabra * 2 - 0.8)} style={{ mixBlendMode: "multiply" }} />
            </g>
            <g opacity={def > 0 ? 1 - rampa(t, S(7) - 0.3, 0.3) : 0}>
              {/* velocímetro: qué tan rápido */}
              <FormaViva t={t} id="velo" d={`M100 700 A200 200 0 0 1 500 700 Z`} caja={[100, 500, 400, 200]} color="#CFE3F7" dibuja={def} />
              <g transform={`rotate(${aguja} 300 700)`}><Trazo t={t} d="M300 700 L304 540" p={clamp01(def * 2)} color={ROJO} ancho={12} /></g>
              <Letra t={t} x={300} y={790} tam={66} p={rapido} ancla="middle" giro={-2}>rápido</Letra>
              <Letra t={t} x={560} y={660} tam={110} p={valor} ancla="middle" giro={0}>+</Letra>
              {/* billete entero: sin perder valor */}
              <FormaViva t={t} id="bil" d={rect(640, 560, 320, 150, 14)} caja={[640, 560, 320, 150]} color="#9BD3A8" dibuja={valor} />
              <Letra t={t} x={800} y={655} tam={66} p={valor} ancla="middle" giro={-2}>100 %</Letra>
              <Letra t={t} x={800} y={790} tam={60} p={valor} ancla="middle" giro={-2}>sin perder valor</Letra>
            </g>
            <g opacity={bal > 0 ? 1 : 0}>
              <FormaViva t={t} id="bal" d={rect(260, 320, 560, 620, 12)} caja={[260, 320, 560, 620]} color="#FFFFFF" dibuja={bal} rayado={false} />
              <Letra t={t} x={540} y={410} tam={66} p={bal} ancla="middle" giro={-1}>BALANCE</Letra>
              <Letra t={t} x={300} y={500} tam={50} p={bal} giro={0} color="#5B5D66">Activos</Letra>
              {["Efectivo", "Inversiones", "Inventario", "Edificios"].map((r, k) => (
                <Letra key={r} t={t} x={320} y={600 + k * 90} tam={k === 0 ? 66 : 56} p={rampa(t, S(7) + 0.2 + k * 0.2, 0.3)} giro={0} color={k === 0 ? VERDE : "#2E3038"}>{k + 1}. {r}</Letra>
              ))}
              <path d={`M300 560 Q540 548 790 562 L792 628 Q540 638 302 628 Z`} fill={AMARILLO} opacity={0.7 * ef} style={{ mixBlendMode: "multiply" }} />
              <Trazo t={t} d={flechaMano(900, 900, 820, 600, 60)} p={rampa(t, W(7, "primero", 0) - 0.1, 0.4)} color={ROJO} ancho={9} />
              <Letra t={t} x={880} y={980} tam={54} p={rampa(t, W(7, "primero", 0) - 0.1, 0.4)} ancla="middle" giro={-3} color={ROJO}>más líquido</Letra>
            </g>
            <TobyVivo t={t} id="tb" claves={CLAVES_B} caras={CARAS_B} x={tbX} y={tbY} esc={tbE} extra={{ impacto: tF + 0.12 }} />
          </Svg>
          {palabra > 0.01 && <SelloTinta p={rampa(t, tF, 0.4)} x={480} y={318} texto="¡FELICIDADES!" color={ROJO} giro={-7} tam={60} />}
        </Hoja>
      }
      frente={<Frente />} luz={{ foco: [460, 480], fuerza: 1 + golpe * 0.8 }} />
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
            <Moto t={t} x={640} y={640} esc={1.1} rebaja={rampa(t, W(8, "moto", 0) - 0.2, 0.3)} />
            <Globo t={t} x={150} y={300} w={480} h={150} p={rampa(t, S(8) - 0.1, 0.4)} texto="mi ahorro" tam={74} cola={[330, 760]} />
            <TobyVivo t={t} id="amc" piel={PIEL_AMIGO} espejo semilla={2.1} claves={[[0, "muestra"], [W(8, "moto", 0.2), "hombros", { d: 0.3 }]]} caras={[[0, "feliz"], [W(8, "moto", 0.2), "preocupado"]]} x={850} y={1220} esc={0.85} />
            <TobyVivo t={t} id="tc" claves={[[S(8) - 0.4, "senala", { d: 0.01 }], [S(8) + 0.4, "saluda", { d: 0.3 }]]} caras={[[0, "picaro"]]} x={240} y={1220} esc={0.9} extra={{ saluda: S(8) + 0.4 }} />
          </Svg>
        </Hoja>
      }
      frente={<Frente />} luz={{ foco: [520, 600] }} />
  );
}

const pinta = (pl, t) => (pl.id === "podio" ? <Podio t={t} /> : pl.id === "felicidades" ? <Felicidades t={t} /> : pl.id === "cierre" ? <Cierre t={t} /> : <Logo t={t} t0={E(8) + 0.2} />);

const SFX = [
  { t: 0.02, f: "p-golpe-texto", vol: 0.3 },
  { t: 0.3, f: "p-tic", vol: 0.25 },
  { t: S(2) - 0.1, f: "p-pop", vol: 0.3 },
  { t: W(2, "moto", 0) + 0.2, f: "redoble", vol: 0.15 },
  { t: W(3, "ya", 0) - 0.2, f: "p-whoosh-corto", vol: 0.3 },
  { t: W(3, "ya", 0) + 0.3, f: "ding", vol: 0.2 },
  { t: W(4, "plazo", 0) - 0.3, f: "p-caja", vol: 0.3 },
  { t: W(4, "rebajarla", 0) - 0.3, f: "p-error", vol: 0.22 },
  { t: S(5) - 0.42, f: "c-hoja", vol: 0.22 },
  { t: tF, f: "c-sello", vol: 0.25 },
  { t: tF, f: "p-brillo", vol: 0.15 },
  { t: W(6, "rapido", 0) - 0.2, f: "p-whoosh-corto", vol: 0.3 },
  { t: S(7) - 0.1, f: "c-lapiz", vol: 0.35 },
  { t: W(7, "efectivo", 0) - 0.1, f: "c-resalta", vol: 0.4 },
  { t: S(8) - 0.4, f: "c-hoja", vol: 0.22 },
  { t: E(8) + 0.15, f: "c-hoja", vol: 0.22 },
  { t: E(8) + 0.95, f: "c-firma", vol: 0.17 },
];

export function RankingLiquidez({ sinSonido = false, zonas = false }) {
  useCurrentFrame();
  return (
    <ReelCuaderno T={T} planos={PLANOS} pinta={pinta} sfx={SFX} sinSonido={sinSonido} zonas={zonas} subY={1430}
      volMusica={volumenPiano(T, { base: 0.34, baja: 0.22, silencios: [[tF - 0.5, tF + 0.05]] })}
      encima={() => <FiltrosVivos />} />
  );
}
