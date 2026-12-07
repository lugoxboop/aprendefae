/*
 * inventa-impuesto · «Has creado un impuesto» — piel «Cuaderno vivo». Voz: Juan.
 * Formato «Felicidades, has creado X»: problema (el ascensor se dañó: 10 millones y nadie paga
 * solo) → pasos (cada apartamento pone según su tamaño; el administrador contrata el arreglo) →
 * «¡Felicidades! Has creado un impuesto» → partes (base = tamaño, tarifa = porcentaje, lo que se
 * arregla para todos = gasto público). Cierre: solo planck. Un edificio a lápiz, corte transversal.
 */
import { useCurrentFrame } from "remotion";
import { camara } from "../../comun/base.jsx";
import { ReelCuaderno, volumenPiano, Plano, Escritorio, Hoja, SelloTinta, circuloMano, flechaMano, AMARILLO, ROJO, BOLI } from "../../comun/cuaderno.jsx";
import { FiltrosVivos, FormaViva, Trazo, Letra, PIEL_AMIGO, crearTiempo, rampa, clamp01, lerp, sale, pulso, arco, entraSale, aDos, rebote } from "../../pieles/cuaderno-vivo/index.js";
import { HX, HY, CELDA_AZUL, Svg, rect, Globo, TobyVivo, Chulo, Equis, Frente, Logo } from "../../pieles/cuaderno-vivo/escena.jsx";
import DATOS from "./tiempos.js";

export const T = crearTiempo(DATOS, { extra: [0, 0.05, 0.05, 0.1, 0.3, 0.1, 0.1, 0.15], cola: 1.8, recorta: true, ritmo: 1.14 });
export const DURACION = T.DURACION_S;
const { S, E, W } = T;
const VERDE = "#2E9D5B";

const PLANOS = [
  { id: "edificio", desde: 0, entra: "corte" },
  { id: "felicidades", desde: S(5) - 0.42, entra: "hoja" },
  { id: "cierre", desde: S(8) - 0.4, entra: "hoja" },
  { id: "logo", desde: E(8) + 0.15, entra: "hoja" },
];
const escala = (x, y, e) => `translate(${x} ${y}) scale(${e}) translate(${-x} ${-y})`;

/* edificio: 4 pisos; a la izquierda el ascensor, a la derecha los apartamentos (anchos distintos) */
const EX = 170, EY = 360, EW = 760, PISO = 170;
const APTOS = [[0, 0.62], [0, 0.38], [1, 0.52], [1, 0.48], [2, 0.7], [2, 0.3], [3, 1.0]]; /* [piso, fracción del ancho] */
const AX = EX + 150; /* inicio de apartamentos */
function Monedas({ t, x, y, n, p, id }) {
  return Array.from({ length: n }, (_, k) => {
    const q = clamp01(p * 1.6 - k * 0.12);
    return q > 0 && <circle key={`${id}${k}`} cx={x + (k % 3) * 22 - 22} cy={lerp(y - 120, y - k * 10, sale(q))} r={18} fill="#F2C94C" stroke="#2E3038" strokeWidth={5} opacity={q} />;
  });
}

/* ───────── poses ───────── */
const CLAVES_A = [
  [0, "sorpresa"],
  [W(1, "diez", 0), "hombros", { d: 0.3 }],
  [S(2) + 0.05, "cruzado", { d: 0.3 }],
  [S(3) + 0.05, "senala", { d: 0.28 }],
  [S(4) + 0.05, "muestra", { d: 0.3 }],
  [W(4, "arreglo", 0), "celebra", { d: 0.24, anticipa: 0.15 }],
];
const CARAS_A = [[0, "sorpresa"], [W(1, "diez", 0), "preocupado"], [S(2), "molesto"], [S(3), "piensa"], [W(4, "arreglo", 0), "feliz"]];
const tF = W(5, "Felicidades", 0.35);
const CLAVES_B = [
  [S(5) - 0.4, "agacha", { d: 0.01 }],
  [tF - 0.1, "salta", { d: 0.2, anticipa: 0.2 }],
  [tF + 0.2, "celebra", { d: 0.24, anticipa: 0.05, pasa: 0.14 }],
  [S(6) + 0.1, "senala", { d: 0.3 }],
  [S(7) + 0.05, "muestra", { d: 0.3 }],
];
const CARAS_B = [[0, "feliz"], [S(6), "neutral"], [S(7), "picaro"]];

function Edificio({ t, p, roto = 0, arreglo = 0, cab = 0, resalta = 0 }) {
  const sube = sale(arreglo);
  return (
    <g>
      <FormaViva t={t} id="techo" d={`M${EX - 30} ${EY + 4} L${EX + EW / 2} ${EY - 110} L${EX + EW + 30} ${EY + 4} Z`} caja={[EX - 30, EY - 110, EW + 60, 114]} color="#E8706A" dibuja={p} rayado={false} />
      <FormaViva t={t} id="edif" d={rect(EX, EY, EW, PISO * 4, 10)} caja={[EX, EY, EW, PISO * 4]} color="#EEE8DA" dibuja={p} />
      {[1, 2, 3].map((k) => <Trazo key={k} t={t} d={`M${EX} ${EY + PISO * k + 2} L${EX + EW} ${EY + PISO * k - 2}`} p={p} ancho={6} />)}
      <Trazo t={t} d={`M${AX - 2} ${EY} L${AX + 2} ${EY + PISO * 4}`} p={p} ancho={6} />
      {/* apartamentos */}
      {APTOS.map(([piso, fr], k) => {
        const antes = APTOS.slice(0, k).filter((a) => a[0] === piso).reduce((s, a) => s + a[1], 0);
        const w = (EX + EW - AX) * fr, x = AX + (EX + EW - AX) * antes, y = EY + PISO * (3 - piso);
        return (
          <g key={k}>
            {antes > 0 && <Trazo t={t} d={`M${x - 2} ${y + 4} L${x + 2} ${y + PISO - 4}`} p={p} ancho={5} />}
            {resalta > 0 && <path d={rect(x + 8, y + 8, w - 16, PISO - 16, 8)} fill={AMARILLO} opacity={0.45 * resalta} style={{ mixBlendMode: "multiply" }} />}
            {Array.from({ length: Math.max(1, Math.round(fr * 3)) }, (_, j) => <path key={`v${j}`} d={rect(x + (w / (Math.max(1, Math.round(fr * 3)) + 1)) * (j + 1) - 26, y + 34, 52, 64, 6)} fill="#BFD8F2" stroke="#2E3038" strokeWidth={5} opacity={clamp01(p * 2 - 1) * (1 - 0.6 * cab)} />)}
            {cab > 0 && <Letra t={t} x={x + w / 2} y={y + PISO / 2 + 18} tam={44} p={cab} ancla="middle" giro={-2} color={VERDE}>{`${Math.round(fr * 25)}%`}</Letra>}
          </g>
        );
      })}
      {/* ascensor: cabina que cae (roto) y luego sube (arreglo) */}
      {(() => {
        const y = EY + PISO * 3 - lerp(0, PISO * 2.2, sube) + roto * 20 * Math.sin(t * 40) * (1 - sube);
        return (
          <g>
            <Trazo t={t} d={`M${EX + 74} ${EY + 4} L${EX + 76} ${y + 10}`} p={p} ancho={4} color="#5B5D66" />
            <FormaViva t={t} id="cab" d={rect(EX + 22, y + 10, 104, PISO - 22, 10)} caja={[EX + 22, y + 10, 104, PISO - 22]} color={roto > 0.5 && sube < 0.5 ? "#F8DAD6" : "#CDEBD6"} dibuja={p} rayado={false} />
          </g>
        );
      })()}
    </g>
  );
}

/* ═════════ plano 1 · el ascensor ═════════ */
function Plano1({ t }) {
  const cam = camara(t, [[0, 1.1, 480, 780], [W(1, "diez", 0), 1.14, 520, 760, "corte"], [S(2), 1.0, 540, 820], [S(3), 1.03, 580, 820], [S(4), 1.0, 540, 840], [W(4, "arreglo", 0), 1.08, 500, 760], [E(4), 1.0, 540, 820]]);
  const edif = 0.85 + 0.15 * rampa(t, 0, 0.3);
  const roto = rampa(t, W(1, "dañó", 0) - 0.2, 0.2);
  const costo = rampa(t, W(1, "diez", 0) - 0.1, 0.35) * (1 - rampa(t, S(3) - 0.2, 0.3));
  const nadie = rampa(t, S(2) - 0.05, 0.35) * (1 - rampa(t, S(3) - 0.2, 0.3));
  const parte = rampa(t, S(3) - 0.1, 0.5), tam = rampa(t, W(3, "tamaño", 0) - 0.2, 0.4);
  const caja = rampa(t, S(4) - 0.1, 0.8), arreglo = rampa(t, W(4, "arreglo", 0) - 0.1, 0.6);
  return (
    <Plano t={t} cam={cam} mesa={<Escritorio t={t} />}
      hoja={
        <Hoja x={HX} y={HY} w={1100} h={1880} giro={-0.6} celdaAzul={CELDA_AZUL} brillo={0.3 + 0.2 * Math.sin(t * 3)}>
          <Svg>
            <Edificio t={t} p={edif} roto={roto} arreglo={arreglo} cab={tam} resalta={parte} />
            <Equis t={t} x={EX + 74} y={EY + PISO * 3 + 80} p={roto * (1 - arreglo)} tam={1.1} />
            <Letra t={t} x={EX + 74} y={EY + PISO * 3 - 20} tam={46} p={roto} ancla="middle" giro={-4} color={ROJO}>¡dañado!</Letra>
            <Letra t={t} x={EX + 74} y={EY + PISO * 4 + 50} tam={42} p={edif} ancla="middle" giro={-2} color="#5B5D66">ascensor</Letra>
            <Letra t={t} x={620} y={EY + PISO * 4 + 120} tam={110} p={costo} ancla="middle" giro={-5} color={ROJO}>$10.000.000</Letra>
            <Globo t={t} x={500} y={EY + PISO * 4 + 30} w={420} h={130} p={nadie} texto="¿yo solo? no." tam={58} cola={[400, 1300]} />
            {/* la plata baja a la caja común */}
            <FormaViva t={t} id="caja" d={rect(560, EY + PISO * 4 + 60, 260, 150, 14)} caja={[560, EY + PISO * 4 + 60, 260, 150]} color="#B98A52" dibuja={caja} />
            <Letra t={t} x={690} y={EY + PISO * 4 + 160} tam={44} p={caja} ancla="middle" giro={-2} color="#FFFFFF">CAJA COMÚN</Letra>
            <Monedas t={t} x={690} y={EY + PISO * 4 + 60} n={7} p={caja} id="m" />
            <Chulo t={t} x={EX + 74} y={EY + 70} p={arreglo} />
            <TobyVivo t={t} id="ta" claves={CLAVES_A} caras={CARAS_A} x={400} y={1330} esc={0.56} dibuja={0.9 + rampa(t, 0, 0.3) * 0.1} />
          </Svg>
        </Hoja>
      }
      frente={<Frente />} luz={{ foco: [520, 600] }} />
  );
}

/* ═════════ plano 2 · ¡Felicidades! ═════════ */
function Felicidades({ t }) {
  const cam = camara(t, [[S(5) - 0.4, 1.0, 540, 880], [tF - 0.05, 1.0, 540, 880], [tF + 0.12, 1.12, 560, 800, "corte"], [S(6), 1.02, 540, 820], [S(7), 1.05, 560, 860], [E(7), 0.98, 540, 840]]);
  const golpe = pulso(t, tF, 0.25);
  const salto = rampa(t, tF - 0.3, 0.42), va = rampa(t, S(6) - 0.15, 0.55);
  const [x1, y1] = arco(salto, [190, 1270], [440, 1220], 140);
  const [tbX, tbY] = va > 0 ? arco(va, [440, 1220], [160, 1330], 100) : [x1, y1];
  const tbE = lerp(0.9, 0.64, entraSale(va));
  const palabra = rampa(t, tF + 0.05, 0.5);
  const sube = sale(rampa(t, S(6) - 0.2, 0.4));
  const base = rampa(t, W(6, "base", 0) - 0.3, 0.4), tarifa = rampa(t, W(6, "tarifa", 0) - 0.3, 0.4);
  const gasto = rampa(t, S(7) - 0.05, 0.5);
  return (
    <Plano t={t} cam={{ ...cam, x: cam.x + golpe * 10 * Math.sin(t * 90), y: cam.y + golpe * 8 }} mesa={<Escritorio t={t} />}
      hoja={
        <Hoja x={HX} y={HY} w={1100} h={1880} giro={0.5} celdaAzul={CELDA_AZUL} brillo={0.3 + golpe}>
          <Svg>
            <g transform={`translate(0 ${-sube * 240}) ${escala(540, 560, lerp(1, 0.7, sube))}`}>
              <Letra t={t} x={540} y={600} tam={150} p={clamp01(palabra * 1.6)} ancla="middle" color={BOLI} giro={-3}>un impuesto</Letra>
              <path d={`M150 530 Q540 512 930 530 L932 632 Q540 648 152 634 Z`} fill={AMARILLO} opacity={0.7 * clamp01(palabra * 2 - 0.8)} style={{ mixBlendMode: "multiply" }} />
            </g>
            {/* base × tarifa = impuesto */}
            <g opacity={1 - gasto * 0.8}>
              <FormaViva t={t} id="apto" d={rect(150, 640, 300, 200, 10)} caja={[150, 640, 300, 200]} color="#EEE8DA" dibuja={base} />
              <Letra t={t} x={300} y={760} tam={58} p={base} ancla="middle" giro={0}>80 m²</Letra>
              <Letra t={t} x={300} y={900} tam={64} p={base} ancla="middle" giro={-3} color="#55618A">base</Letra>
              <Letra t={t} x={540} y={770} tam={100} p={tarifa} ancla="middle" giro={0}>×</Letra>
              <Letra t={t} x={760} y={780} tam={120} p={tarifa} ancla="middle" giro={-4} color={VERDE}>%</Letra>
              <Letra t={t} x={760} y={900} tam={64} p={tarifa} ancla="middle" giro={-2} color={VERDE}>tarifa</Letra>
            </g>
            {/* gasto público: lo que se arregla para todos */}
            <g opacity={gasto > 0 ? 1 : 0}>
              {[["ascensor", 260, 880], ["luces", 540, 840], ["portería", 820, 880]].map(([txt, x, y], k) => (
                <g key={k}>
                  <FormaViva t={t} id={`g${k}`} d={rect(x - 120, y - 60, 240, 120, 14)} caja={[x - 120, y - 60, 240, 120]} color="#DDF2E3" dibuja={clamp01(gasto * 1.5 - k * 0.15)} rayado={false} />
                  <Letra t={t} x={x} y={y + 18} tam={50} p={clamp01(gasto * 1.5 - k * 0.15)} ancla="middle" giro={-2}>{txt}</Letra>
                </g>
              ))}
              <Letra t={t} x={600} y={1060} tam={84} p={rampa(t, W(7, "público", 0) - 0.2, 0.4)} ancla="middle" giro={-4} color={ROJO}>gasto público</Letra>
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
            <Globo t={t} x={420} y={300} w={580} h={170} p={rampa(t, S(8) - 0.2, 0.45)} texto="no sirven para nada" tam={60} cola={[800, 760]} />
            <Letra t={t} x={320} y={720} tam={74} p={rampa(t, W(8, "nada", 0) - 0.2, 0.4)} ancla="middle" color={ROJO} giro={-6}>¿subes a pie?</Letra>
            <TobyVivo t={t} id="amc" piel={PIEL_AMIGO} espejo semilla={2.1} claves={[[0, "cruzado"], [W(8, "nada", 0), "sorpresa", { d: 0.25 }]]} caras={[[0, "molesto"], [W(8, "nada", 0), "sorpresa"]]} x={800} y={1220} esc={0.9} />
            <TobyVivo t={t} id="tc" claves={[[S(8) - 0.4, "muestra", { d: 0.01 }], [S(8) + 0.4, "saluda", { d: 0.3 }]]} caras={[[0, "picaro"]]} x={260} y={1220} esc={0.92} extra={{ saluda: S(8) + 0.4 }} />
          </Svg>
        </Hoja>
      }
      frente={<Frente />} luz={{ foco: [520, 600] }} />
  );
}

const pinta = (pl, t) => (pl.id === "edificio" ? <Plano1 t={t} /> : pl.id === "felicidades" ? <Felicidades t={t} /> : pl.id === "cierre" ? <Cierre t={t} /> : <Logo t={t} t0={E(8) + 0.2} />);

const SFX = [
  { t: 0.02, f: "p-pop", vol: 0.22 },
  { t: W(1, "dañó", 0) - 0.2, f: "p-golpe-texto", vol: 0.14 },
  { t: W(1, "diez", 0) - 0.1, f: "c-resalta", vol: 0.22 },
  { t: S(3) - 0.1, f: "c-lapiz", vol: 0.22 },
  { t: S(4) - 0.1, f: "p-moneda", vol: 0.2 },
  { t: W(4, "arreglo", 0) - 0.1, f: "p-sube", vol: 0.14 },
  { t: S(5) - 0.42, f: "c-hoja", vol: 0.16 },
  { t: tF, f: "c-sello", vol: 0.2 },
  { t: W(6, "base", 0) - 0.3, f: "c-lapiz", vol: 0.22 },
  { t: W(6, "tarifa", 0) - 0.3, f: "c-lapiz", vol: 0.22 },
  { t: S(7) - 0.05, f: "p-pop", vol: 0.2 },
  { t: S(8) - 0.4, f: "c-hoja", vol: 0.16 },
  { t: E(8) + 0.15, f: "c-hoja", vol: 0.12 },
  { t: E(8) + 0.95, f: "c-firma", vol: 0.1 },
];

export function InventaImpuesto({ sinSonido = false, zonas = false }) {
  useCurrentFrame();
  return (
    <ReelCuaderno T={T} planos={PLANOS} pinta={pinta} sfx={SFX} sinSonido={sinSonido} zonas={zonas} subY={1430}
      volMusica={volumenPiano(T, { base: 0.18, baja: 0.06, silencios: [[tF - 0.5, tF + 0.05]] })}
      encima={() => <FiltrosVivos />} />
  );
}
