/*
 * fiesta-gratis · «¿Cuánto te costó esa fiesta?» — piel «Cuaderno vivo». Voz: Gaby.
 * Formato «Felicidades, has creado X»: problema (entraste gratis, pero había un turno de 80.000)
 * → pasos (eliges la fiesta, el turno se va a otro, nadie te cobra pero dejas de ganar)
 * → «¡Felicidades! Has creado el costo de oportunidad» → partes (lo mejor que sueltas; no sale
 * en la factura). Cierre: solo el logo planck (R01).
 */
import { useCurrentFrame } from "remotion";
import { camara } from "../../comun/base.jsx";
import { ReelCuaderno, volumenPiano, Plano, Escritorio, Hoja, SelloTinta, circuloMano, flechaMano, AMARILLO, ROJO, BOLI } from "../../comun/cuaderno.jsx";
import { FiltrosVivos, FormaViva, Trazo, Letra, PIEL_AMIGO, crearTiempo, rampa, clamp01, lerp, sale, pulso, arco, entraSale, aDos, FPS } from "../../pieles/cuaderno-vivo/index.js";
import { HX, HY, CELDA_AZUL, Svg, rect, ovalo, palabrasDe, Globo, TobyVivo, Equis, Chulo, Frente, Logo } from "../../pieles/cuaderno-vivo/escena.jsx";
import DATOS from "./tiempos.js";

export const T = crearTiempo(DATOS, { extra: [0, 0.1, 0.1, 0.15, 0.35, 0.15, 0.1, 0.2], cola: 2.1, recorta: true, ritmo: 1.12 });
export const DURACION = T.DURACION_S;
const { S, E, W } = T;
const PAL = palabrasDe(T);

const VERDE = "#7FC97F";
const PLANOS = [
  { id: "dilema", desde: 0, entra: "corte" },
  { id: "felicidades", desde: S(5) - 0.42, entra: "hoja" },
  { id: "cierre", desde: S(8) - 0.4, entra: "hoja" },
  { id: "logo", desde: E(8) + 0.15, entra: "hoja" },
];

/* boleta de la fiesta: rectángulo con muesca, «FIESTA» y el sello GRATIS */
function Boleta({ t, x, y, p, gratis, id = "bol", esc = 1 }) {
  if (p <= 0) return null;
  const w = 380, h = 190;
  return (
    <g transform={`translate(${x} ${y}) scale(${esc}) translate(${-x} ${-y})`}>
      <FormaViva t={t} id={id} d={`${rect(x, y, w, h, 16)}`} caja={[x, y, w, h]} color="#F3B8D2" dibuja={p} />
      <Trazo t={t} d={`M${x + 270} ${y + 14} L${x + 270} ${y + h - 14}`} p={clamp01(p * 2 - 0.6)} ancho={5} op={0.7} />
      <Letra t={t} x={x + 136} y={y + 92} tam={62} p={clamp01(p * 2 - 0.8)} ancla="middle" giro={-2}>FIESTA</Letra>
      <Letra t={t} x={x + 136} y={y + 150} tam={40} p={clamp01(p * 2 - 1)} ancla="middle" giro={-2}>sábado</Letra>
      {/* notas musicales que bailan: la fiesta suena */}
      {[0, 1].map((k) => <Letra key={k} t={t} x={x + 300 + k * 26} y={y + 110 - 18 * Math.sin(aDos(t) * 6 + k * 2)} tam={60} p={clamp01(p * 2 - 1)} giro={10}>♪</Letra>)}
      {gratis > 0 && <g transform={`rotate(-12 ${x + w / 2} ${y + h / 2})`} opacity={clamp01(gratis * 2)}>
        <path d={rect(x + 70, y + h - 30, 240, 84, 12)} fill="none" stroke={VERDE} strokeWidth={9} />
        <Letra t={t} x={x + 190} y={y + h + 34} tam={58} p={1} ancla="middle" color="#2E9D5B" giro={0}>GRATIS</Letra>
      </g>}
    </g>
  );
}

/* la oferta del turno: hoja de recibo con $80.000 */
function Turno({ t, x, y, p, fantasma = 0, id = "tur", esc = 1 }) {
  if (p <= 0) return null;
  const w = 360, h = 220;
  return (
    <g transform={`translate(${x} ${y}) scale(${esc}) translate(${-x} ${-y})`} opacity={1 - 0.65 * fantasma}>
      <FormaViva t={t} id={id} d={rect(x, y, w, h, 16)} caja={[x, y, w, h]} color={fantasma > 0.5 ? "#FFFFFF" : "#CFE3F7"} dibuja={p} rayado={fantasma < 0.5} />
      <Letra t={t} x={x + w / 2} y={y + 70} tam={50} p={clamp01(p * 2 - 0.6)} ancla="middle" giro={-1}>TURNO · sábado</Letra>
      <Letra t={t} x={x + w / 2} y={y + 168} tam={96} p={clamp01(p * 2 - 1)} ancla="middle" color={BOLI} giro={-3}>$80.000</Letra>
      {fantasma > 0 && <path d={rect(x - 8, y - 8, w + 16, h + 16, 20)} fill="none" stroke="#2E3038" strokeWidth={6} strokeDasharray="22 18" opacity={fantasma} />}
    </g>
  );
}

/* la factura de la noche: todo en $0 */
function Factura({ t, x, y, p, id = "fac", total = "$0", esc = 1 }) {
  if (p <= 0) return null;
  const w = 380, h = 420;
  const zig = Array.from({ length: 9 }, (_, k) => `L${x + w - (k + 1) * (w / 9)} ${y + h + (k % 2 ? 0 : 22)}`).join(" ");
  return (
    <g transform={`translate(${x} ${y}) scale(${esc}) translate(${-x} ${-y})`}>
      <FormaViva t={t} id={id} d={`M${x} ${y} L${x + w} ${y} L${x + w} ${y + h} ${zig} Z`} caja={[x, y, w, h + 22]} color="#FFFFFF" dibuja={p} rayado={false} />
      <Letra t={t} x={x + w / 2} y={y + 70} tam={50} p={clamp01(p * 2 - 0.5)} ancla="middle" giro={0}>FACTURA</Letra>
      {["entrada", "turno perdido"].map((s, k) => (
        <Letra key={s} t={t} x={x + 34} y={y + 160 + k * 76} tam={40} p={clamp01(p * 2.4 - 0.9 - k * 0.3)} giro={0}>{s}</Letra>
      ))}
      <Letra t={t} x={x + w - 34} y={y + 160} tam={40} p={clamp01(p * 2.4 - 0.9)} ancla="end" giro={0}>$0</Letra>
      <Letra t={t} x={x + w - 34} y={y + 236} tam={40} p={clamp01(p * 2.4 - 1.2)} ancla="end" giro={0} color="#9A9AA6">—</Letra>
      <Trazo t={t} d={`M${x + 30} ${y + 290} L${x + w - 30} ${y + 290}`} p={clamp01(p * 2 - 1)} ancho={5} />
      <Letra t={t} x={x + 34} y={y + 370} tam={56} p={clamp01(p * 2 - 1)} giro={0}>TOTAL</Letra>
      <Letra t={t} x={x + w - 34} y={y + 370} tam={64} p={clamp01(p * 2 - 1)} ancla="end" giro={0}>{total}</Letra>
    </g>
  );
}

/* ───────── poses ───────── */
const tElige = W(3, "elegiste", 0.4);
const CLAVES_A = [
  [0, "piensa"],
  [W(1, "gratis", 0.3), "celebra", { d: 0.24, anticipa: 0.15 }],
  [S(2) + 0.1, "parado", { d: 0.3 }],
  [W(2, "ochenta", 0.4), "sorpresa", { d: 0.22, anticipa: 0.2 }],
  [tElige, "senala", { d: 0.26, anticipa: 0.18 }],
  [W(3, "otro", 0.2), "hombros", { d: 0.3 }],
  [W(4, "dejaste", 0.2), "sorpresa", { d: 0.22, anticipa: 0.2, pasa: 0.12 }],
];
const CARAS_A = [[0, "piensa"], [W(1, "gratis", 0.2), "feliz"], [W(2, "ochenta", 0.3), "sorpresa"], [tElige, "picaro"], [W(3, "otro", 0.1), "neutral"], [W(4, "nada", 0.3), "feliz"], [W(4, "dejaste", 0.1), "preocupado"]];
const CLAVES_AM = [[0, "parado"], [W(3, "dieron", 0.0), "salta", { d: 0.2, anticipa: 0.15 }], [W(3, "otro", 0.4), "celebra", { d: 0.22 }], [S(4), "parado", { d: 0.3 }]];
const CARAS_AM = [[0, "neutral"], [W(3, "dieron", 0), "sorpresa"], [W(3, "otro", 0.2), "feliz"]];
const tF = W(5, "Felicidades", 0.35);
const CLAVES_B = [
  [S(5) - 0.4, "agacha", { d: 0.01 }],
  [tF - 0.1, "salta", { d: 0.2, anticipa: 0.2 }],
  [tF + 0.2, "celebra", { d: 0.24, anticipa: 0.05, pasa: 0.14 }],
  [S(6) + 0.1, "muestra", { d: 0.34 }],
  [S(7) + 0.1, "piensa", { d: 0.3 }],
  [W(7, "pagas", 0.2), "senala", { d: 0.26 }],
];
const CARAS_B = [[0, "feliz"], [S(6), "picaro"], [S(7), "piensa"], [W(7, "pagas", 0.1), "picaro"]];

/* ═════════ plano 1 · el dilema ═════════ */
function Dilema({ t }) {
  const cam = camara(t, [[0, 1.12, 540, 820], [W(2, "turno", 0.2), 1.04, 560, 860], [W(2, "ochenta", 0.4), 1.12, 640, 760, "corte"], [S(3), 1.0, 540, 880], [S(4), 1.04, 540, 860], [W(4, "dejaste", 0.2), 1.14, 560, 760, "corte"], [E(4), 1.0, 540, 880]]);
  const bol = 0.75 + 0.25 * rampa(t, 0, 0.4);
  const gratis = rampa(t, W(1, "gratis", 0.1), 0.3);
  const tur = rampa(t, W(2, "turno", 0) - 0.1, 0.5);
  /* el turno vuela en arco hacia el amigo cuando «se lo dieron a otro» */
  const vuela = rampa(t, W(3, "dieron", 0) - 0.1, 0.45);
  const [tx, ty] = arco(sale(vuela), [590, 470], [700, 860], 160);
  const turEsc = lerp(1.2, 0.6, entraSale(vuela));
  const fact = rampa(t, S(4) - 0.05, 0.55);
  const ghost = rampa(t, W(4, "dejaste", 0.1), 0.35);
  const menos = rampa(t, W(4, "ochenta", 0.1), 0.4);
  const temblor = pulso(t, W(2, "ochenta", 0.4), 0.35);
  return (
    <Plano t={t} cam={{ ...cam, x: cam.x + temblor * 8 * Math.sin(t * 80) }} mesa={<Escritorio t={t} />}
      hoja={
        <Hoja x={HX} y={HY} w={1100} h={1880} giro={-0.6} celdaAzul={CELDA_AZUL} brillo={0.3 + 0.2 * Math.sin(t * 3)}>
          <Svg>
            {/* gancho: la boleta ya está y la pregunta «¿$?» encima */}
            <g transform={`translate(0 ${-120 * (1 - sale(rampa(t, 0, 0.45)))}) rotate(${-4 + 3 * Math.sin(aDos(t) * 5) * (1 - fact)} 320 560)`} opacity={1 - rampa(t, S(4) - 0.2, 0.25)}>
              <Boleta t={t} x={70} y={450} p={bol} gratis={gratis} esc={1.25} />
            </g>
            <Letra t={t} x={330} y={400} tam={96} p={rampa(t, 0, 0.3) * (1 - gratis)} ancla="middle" color={ROJO} giro={-6}>¿cuánto?</Letra>
            {/* el turno: aparece a la derecha, luego vuela al amigo */}
            <g opacity={1 - rampa(t, S(4) - 0.2, 0.2)}><Turno t={t} x={vuela > 0 ? tx : 590} y={vuela > 0 ? ty : 470} esc={vuela > 0 ? turEsc : 1.2} p={tur} /></g>
            <Trazo t={t} d={circuloMano(806, 680, 250, 100)} p={rampa(t, W(2, "mil", 0.4), 0.35) * (1 - vuela)} color={ROJO} ancho={8} />
            <Letra t={t} x={830} y={820} tam={80} p={rampa(t, W(3, "otro", 0.0), 0.35) * (1 - rampa(t, S(4) - 0.2, 0.2))} ancla="middle" giro={6}>¡mío!</Letra>
            {/* elegiste la fiesta: chulo sobre la boleta */}
            <Chulo t={t} x={460} y={470} tam={1.3} p={rampa(t, tElige, 0.3) * (1 - rampa(t, S(4) - 0.2, 0.2))} />
            {/* la factura en $0 … y el fantasma de los 80.000 */}
            <g opacity={fact > 0 ? 1 : 0}>
              <Factura t={t} x={80} y={330} p={fact} esc={1.2} />
              <Trazo t={t} d={circuloMano(450, 770, 190, 80)} p={rampa(t, W(4, "nada", 0.2), 0.3)} color={VERDE} ancho={8} />
              <Turno t={t} x={580} y={360} p={ghost} fantasma={ghost} id="fant" esc={1.0} />
              <Letra t={t} x={760} y={720} tam={104} p={menos} ancla="middle" color={ROJO} giro={-4}>−$80.000</Letra>
              <Equis t={t} x={760} y={470} p={rampa(t, W(4, "ganar", 0.2), 0.3)} tam={1.6} />
            </g>
            <TobyVivo t={t} id="am" piel={PIEL_AMIGO} espejo semilla={2.1} claves={CLAVES_AM} caras={CARAS_AM} x={830} y={1230} esc={0.82} dibuja={rampa(t, W(3, "turno", 0) - 0.3, 0.4)} />
            <TobyVivo t={t} id="ta" claves={CLAVES_A} caras={CARAS_A} x={290} y={1210} esc={0.98} dibuja={0.9 + rampa(t, 0, 0.3) * 0.1} />
          </Svg>
        </Hoja>
      }
      frente={<Frente />} luz={{ foco: [360, 420] }} />
  );
}

/* ═════════ plano 2 · ¡Felicidades! ═════════ */
function Felicidades({ t }) {
  const cam = camara(t, [[S(5) - 0.4, 1.0, 540, 880], [tF - 0.05, 1.0, 540, 880], [tF + 0.12, 1.12, 560, 800, "corte"], [S(6), 1.04, 540, 860], [S(7), 1.02, 540, 880], [E(7), 0.96, 540, 920]]);
  const golpe = pulso(t, tF, 0.25);
  const salto = rampa(t, tF - 0.3, 0.42), va = rampa(t, S(6) - 0.15, 0.55);
  const [x1, y1] = arco(salto, [290, 1210], [440, 1200], 140);
  const [tbX, tbY] = va > 0 ? arco(va, [440, 1200], [250, 1290], 100) : [x1, y1];
  const tbE = lerp(0.98, 0.8, entraSale(va));
  const limpia = 1 - rampa(t, S(7) - 0.35, 0.3);
  const palabra = rampa(t, tF + 0.05, 0.5) * (1 - rampa(t, S(6) - 0.2, 0.25));
  /* el camino que se bifurca: lo que eliges / lo mejor que sueltas */
  const rama1 = rampa(t, W(6, "mejor", 0) - 0.2, 0.4), rama2 = rampa(t, W(6, "sueltas", 0) - 0.1, 0.4);
  const fac = rampa(t, S(7) - 0.1, 0.55);
  return (
    <Plano t={t} cam={{ ...cam, x: cam.x + golpe * 10 * Math.sin(t * 90), y: cam.y + golpe * 8 }} mesa={<Escritorio t={t} />}
      hoja={
        <Hoja x={HX} y={HY} w={1100} h={1880} giro={0.5} celdaAzul={CELDA_AZUL} brillo={0.3 + golpe}>
          <Svg>
            <g opacity={palabra > 0 ? 1 : 0}>
              <Letra t={t} x={540} y={480} tam={115} p={clamp01(palabra * 1.6)} ancla="middle" color={BOLI} giro={-3}>costo de</Letra>
              <Letra t={t} x={540} y={615} tam={130} p={clamp01(palabra * 1.6 - 0.4)} ancla="middle" color={BOLI} giro={-2}>oportunidad</Letra>
              <path d={`M150 552 Q540 536 930 552 L932 642 Q540 656 152 644 Z`} fill={AMARILLO} opacity={0.7 * clamp01(palabra * 2 - 0.8)} style={{ mixBlendMode: "multiply" }} />
            </g>
            <g opacity={limpia}>
              <Trazo t={t} d={`M540 1000 L540 880`} p={rama1} ancho={9} />
              <Trazo t={t} d={flechaMano(540, 880, 300, 690, 40)} p={rama1} ancho={9} />
              <Trazo t={t} d={flechaMano(540, 880, 790, 690, -40)} p={rama2} ancho={9} />
              <Boleta t={t} x={80} y={440} p={rama1} gratis={0} id="bol2" esc={1.1} />
              <Letra t={t} x={300} y={400} tam={66} p={rampa(t, W(6, "eliges", 0), 0.4)} ancla="middle" giro={-3}>lo que eliges</Letra>
              <Turno t={t} x={590} y={440} p={rama2} fantasma={0.7} id="tur2" esc={1.05} />
              <Letra t={t} x={790} y={400} tam={66} p={rampa(t, W(6, "sueltas", 0.2), 0.4)} ancla="middle" color={ROJO} giro={3}>lo que sueltas</Letra>
            </g>
            {/* no sale en la factura… pero lo pagas */}
            <g opacity={fac > 0 ? 1 : 0}>
              <Factura t={t} x={300} y={300} p={fac} id="fac2" esc={1.3} />
              <Letra t={t} x={540} y={940} tam={96} p={rampa(t, W(7, "pagas", 0), 0.35)} ancla="middle" color={ROJO} giro={-5}>pero lo pagas</Letra>
              <path d={`M290 880 Q540 866 790 882 L792 966 Q540 978 292 968 Z`} fill={AMARILLO} opacity={0.7 * rampa(t, W(7, "pagas", 0.2), 0.3)} style={{ mixBlendMode: "multiply" }} />
            </g>
            <TobyVivo t={t} id="tb" claves={CLAVES_B} caras={CARAS_B} x={tbX} y={tbY} esc={tbE} extra={{ impacto: tF + 0.12 }} />
          </Svg>
          {palabra > 0.01 && <SelloTinta p={rampa(t, tF, 0.4)} x={480} y={318} texto="¡FELICIDADES!" color={ROJO} giro={-7} tam={60} />}
        </Hoja>
      }
      frente={<Frente />} luz={{ foco: [420, 460], fuerza: 1 + golpe * 0.8 }} />
  );
}

/* ═════════ plano 3 · mándaselo ═════════ */
function Cierre({ t }) {
  const cam = camara(t, [[S(8) - 0.4, 1.07, 540, 900], [E(8), 0.95, 540, 930]]);
  return (
    <Plano t={t} cam={cam} mesa={<Escritorio t={t} />}
      hoja={
        <Hoja x={HX} y={HY} w={1100} h={1880} giro={-0.4} celdaAzul={CELDA_AZUL} brillo={0.4}>
          <Svg>
            <Globo t={t} x={460} y={420} w={520} h={160} p={rampa(t, W(8, "dice", 0), 0.45)} texto="me salió gratis" tam={70} cola={[800, 820]} />
            <Letra t={t} x={300} y={700} tam={110} p={rampa(t, W(8, "fiesta", 0), 0.4)} ancla="middle" color={ROJO} giro={-8}>¿seguro?</Letra>
            <TobyVivo t={t} id="amc" piel={PIEL_AMIGO} espejo semilla={2.1} claves={[[0, "celebra"], [W(8, "gratis", 0.2), "hombros", { d: 0.3 }]]} caras={[[0, "feliz"], [W(8, "gratis", 0.2), "preocupado"]]} x={800} y={1210} esc={0.92} />
            <TobyVivo t={t} id="tc" claves={[[S(8) - 0.4, "cruzado", { d: 0.01 }], [S(8) + 0.3, "saluda", { d: 0.3 }]]} caras={[[0, "picaro"]]} x={280} y={1210} esc={0.98} extra={{ saluda: S(8) + 0.3 }} />
          </Svg>
        </Hoja>
      }
      frente={<Frente />} luz={{ foco: [520, 600] }} />
  );
}

const pinta = (pl, t) => (pl.id === "dilema" ? <Dilema t={t} /> : pl.id === "felicidades" ? <Felicidades t={t} /> : pl.id === "cierre" ? <Cierre t={t} /> : <Logo t={t} t0={E(8) + 0.2} />);

const SFX = [
  { t: 0.02, f: "c-lapiz", vol: 0.5 },
  { t: W(1, "gratis", 0.1), f: "c-sello", vol: 0.22 },
  { t: W(2, "turno", 0) - 0.1, f: "c-lapiz", vol: 0.4 },
  { t: W(2, "ochenta", 0.4), f: "p-moneda", vol: 0.3 },
  { t: tElige, f: "c-tacha", vol: 0.4 },
  { t: W(3, "dieron", 0) - 0.1, f: "p-whoosh-corto", vol: 0.35 },
  { t: S(4) - 0.05, f: "p-impresora", vol: 0.25 },
  { t: W(4, "ochenta", 0.1), f: "p-error", vol: 0.28 },
  { t: S(5) - 0.42, f: "c-hoja", vol: 0.22 },
  { t: tF, f: "c-sello", vol: 0.25 },
  { t: tF, f: "p-brillo", vol: 0.15 },
  { t: W(6, "mejor", 0) - 0.2, f: "c-lapiz", vol: 0.35 },
  { t: W(6, "sueltas", 0) - 0.1, f: "c-lapiz", vol: 0.35 },
  { t: S(7) - 0.1, f: "p-impresora", vol: 0.22 },
  { t: W(7, "pagas", 0.2), f: "c-resalta", vol: 0.4 },
  { t: S(8) - 0.4, f: "c-hoja", vol: 0.22 },
  { t: E(8) + 0.15, f: "c-hoja", vol: 0.22 },
  { t: E(8) + 0.95, f: "c-firma", vol: 0.17 },
];

export function FiestaGratis({ sinSonido = false, zonas = false }) {
  useCurrentFrame();
  return (
    <ReelCuaderno T={T} planos={PLANOS} pinta={pinta} sfx={SFX} sinSonido={sinSonido} zonas={zonas} subY={1430}
      volMusica={volumenPiano(T, { base: 0.34, baja: 0.22, silencios: [[tF - 0.5, tF + 0.05]] })}
      encima={() => <FiltrosVivos />} />
  );
}
