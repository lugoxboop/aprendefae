/*
 * flujo-caja · «Vendiste 3 millones y no te alcanza para el arriendo» — piel «Cuaderno vivo». Voz: David.
 * Formato «Felicidades, has creado X»: problema (ventas de 3.000.000 y el arriendo sin pagar) →
 * pasos (los clientes pagan a 30 días; arriendo y mercancía se pagan hoy; anotar entradas y salidas
 * semana a semana) → «¡Felicidades! Has creado el flujo de caja» → para qué sirve (vender ≠ tener
 * plata; empresas que ganan y quiebran por caja). Cierre: solo planck. Barras de caja a lápiz.
 */
import { useCurrentFrame } from "remotion";
import { camara } from "../../comun/base.jsx";
import { ReelCuaderno, volumenPiano, Plano, Escritorio, Hoja, SelloTinta, circuloMano, flechaMano, AMARILLO, ROJO, BOLI } from "../../comun/cuaderno.jsx";
import { FiltrosVivos, FormaViva, Trazo, Letra, PIEL_AMIGO, crearTiempo, rampa, clamp01, lerp, sale, pulso, arco, entraSale, aDos, rebote } from "../../pieles/cuaderno-vivo/index.js";
import { HX, HY, CELDA_AZUL, Svg, rect, Globo, TobyVivo, Equis, Frente, Logo } from "../../pieles/cuaderno-vivo/escena.jsx";
import DATOS from "./tiempos.js";

export const T = crearTiempo(DATOS, { extra: [0, 0.05, 0.05, 0.1, 0.3, 0.1, 0.1, 0.15], cola: 1.8, recorta: true, ritmo: 1.12 });
export const DURACION = T.DURACION_S;
const { S, E, W } = T;
const VERDE = "#2E9D5B";

const PLANOS = [
  { id: "ventas", desde: 0, entra: "corte" },
  { id: "felicidades", desde: S(5) - 0.42, entra: "hoja" },
  { id: "cierre", desde: S(8) - 0.4, entra: "hoja" },
  { id: "logo", desde: E(8) + 0.15, entra: "hoja" },
];
const escala = (x, y, e) => `translate(${x} ${y}) scale(${e}) translate(${-x} ${-y})`;

function Recibo({ t, x, y, p, texto, color = "#F8DAD6", id, giro = 3 }) {
  if (p <= 0) return null;
  return (
    <g transform={`rotate(${giro} ${x} ${y})`}>
      <FormaViva t={t} id={id} d={`M${x - 140} ${y - 90} L${x + 140} ${y - 90} L${x + 140} ${y + 80} l-35 18 l-35 -18 l-35 18 l-35 -18 l-35 18 l-35 -18 l-35 18 l-35 -18 Z`} caja={[x - 140, y - 90, 280, 188]} color={color} dibuja={p} rayado={false} />
      <Letra t={t} x={x} y={y + 18} tam={54} p={clamp01(p * 2 - 0.7)} ancla="middle" giro={0}>{texto}</Letra>
    </g>
  );
}
/* semanas: entradas (verde, arriba) y salidas (rojo, abajo); caja acumulada */
const SEM = [[0, 1.6], [0.4, 0.6], [0.6, 0.4], [3.0, 0.5]]; /* millones: entra, sale */
const BASE = 900, ESC = 190, X0 = 230, DX = 190;

/* ───────── poses ───────── */
const CLAVES_A = [
  [0, "celebra"],
  [W(1, "arriendo", 0), "sorpresa", { d: 0.22, anticipa: 0.12 }],
  [S(2) + 0.05, "senala", { d: 0.28 }],
  [S(3) + 0.05, "hombros", { d: 0.3 }],
  [S(4) + 0.05, "escribe", { d: 0.3 }],
];
const CARAS_A = [[0, "feliz"], [W(1, "arriendo", 0), "preocupado"], [S(2), "neutral"], [S(3), "molesto"], [S(4), "piensa"]];
const tF = W(5, "Felicidades", 0.35);
const CLAVES_B = [
  [S(5) - 0.4, "agacha", { d: 0.01 }],
  [tF - 0.1, "salta", { d: 0.2, anticipa: 0.2 }],
  [tF + 0.2, "celebra", { d: 0.24, anticipa: 0.05, pasa: 0.14 }],
  [S(6) + 0.1, "senala", { d: 0.3 }],
  [S(7) + 0.05, "hombros", { d: 0.3 }],
];
const CARAS_B = [[0, "feliz"], [S(6), "picaro"], [S(7), "preocupado"]];

/* ═════════ plano 1 · ventas contra caja ═════════ */
function Ventas({ t }) {
  const cam = camara(t, [[0, 1.12, 540, 700], [W(1, "arriendo", 0), 1.18, 540, 820, "corte"], [S(2), 1.02, 540, 780], [S(3), 1.04, 560, 820], [S(4), 1.0, 560, 900], [E(4), 0.96, 560, 920]]);
  const tres = 0.8 + 0.2 * rampa(t, 0, 0.3); /* cuadro 0 con la cifra */
  const arr = rampa(t, W(1, "arriendo", 0) - 0.2, 0.35);
  const fuera = rampa(t, S(4) - 0.25, 0.35);
  const cal = rampa(t, S(2) - 0.1, 0.4), d30 = rampa(t, W(2, "treinta", 0) - 0.15, 0.4);
  const hoy = rampa(t, W(3, "hoy", 0) - 0.3, 0.35), sale1 = rampa(t, W(3, "arriendo", 0) - 0.1, 0.35), sale2 = rampa(t, W(3, "mercancía", 0) - 0.1, 0.35);
  const ejes = rampa(t, S(4) - 0.05, 0.35);
  const barras = (k) => rampa(t, W(4, "entra", 0) - 0.1 + k * 0.42, 0.35);
  let caja = 0;
  return (
    <Plano t={t} cam={cam} mesa={<Escritorio t={t} />}
      hoja={
        <Hoja x={HX} y={HY} w={1100} h={1880} giro={-0.6} celdaAzul={CELDA_AZUL} brillo={0.3 + 0.2 * Math.sin(t * 3)}>
          <Svg>
            <g opacity={1 - fuera}>
              <Letra t={t} x={540} y={420} tam={70} p={tres} ancla="middle" giro={-3} color="#5B5D66">vendiste</Letra>
              <Letra t={t} x={540} y={580} tam={150} p={tres} ancla="middle" giro={-5} color={VERDE}>$3.000.000</Letra>
              <Recibo t={t} x={760} y={780} p={arr} texto="ARRIENDO" id="rarr" />
              <Letra t={t} x={300} y={800} tam={90} p={arr} ancla="middle" giro={-6} color={ROJO}>¿y?</Letra>
              {/* calendario: entra en 30 días */}
              <FormaViva t={t} id="cal" d={rect(240, 860, 320, 280, 18)} caja={[240, 860, 320, 280]} color="#EEF1FA" dibuja={cal} />
              <Trazo t={t} d={`M240 920 L560 916`} p={cal} ancho={7} />
              <Letra t={t} x={400} y={1070} tam={120} p={d30} ancla="middle" giro={-4} color={VERDE}>30</Letra>
              <Letra t={t} x={400} y={1200} tam={50} p={d30} ancla="middle" giro={-2} color={VERDE}>te pagan</Letra>
              <Letra t={t} x={770} y={930} tam={100} p={hoy} ancla="middle" giro={-4} color={ROJO}>HOY</Letra>
              <Recibo t={t} x={740} y={1060} p={sale1} texto="−arriendo" id="r1" giro={-4} />
              <Recibo t={t} x={790} y={1200} p={sale2} texto="−mercancía" id="r2" giro={5} color="#FCE6C2" />
            </g>
            {/* el flujo semana a semana */}
            <g opacity={ejes > 0 ? 1 : 0}>
              <Letra t={t} x={540} y={400} tam={64} p={ejes} ancla="middle" giro={-2} color={BOLI}>entra / sale</Letra>
              <Trazo t={t} d={`M150 ${BASE + 2} L960 ${BASE - 2}`} p={ejes} ancho={7} />
              {SEM.map(([en, sa], k) => {
                const p = barras(k);
                caja += en - sa;
                const x = X0 + k * DX;
                return (
                  <g key={k} opacity={p > 0 ? 1 : 0}>
                    {en > 0 && <path d={rect(x - 84, BASE - en * ESC * sale(p), 78, Math.max(1, en * ESC * sale(p)), 6)} fill="#CDEBD6" stroke="#2E3038" strokeWidth={5} />}
                    <path d={rect(x + 6, BASE, 78, Math.max(1, sa * ESC * sale(p)), 6)} fill="#F8DAD6" stroke="#2E3038" strokeWidth={5} />
                    <Letra t={t} x={x} y={BASE + 360} tam={50} p={p} ancla="middle" giro={0}>{`s${k + 1}`}</Letra>
                    <Letra t={t} x={x} y={BASE + 430} tam={62} p={p} ancla="middle" giro={-3} color={caja < 0 ? ROJO : VERDE}>{(caja < 0 ? "−" : "+") + Math.abs(caja).toFixed(1)}</Letra>
                  </g>
                );
              })}
              <Trazo t={t} d={circuloMano(X0, BASE + 410, 130, 80)} p={rampa(t, W(4, "semana", 0.9), 0.3)} color={ROJO} ancho={7} />
            </g>
            <TobyVivo t={t} id="ta" claves={CLAVES_A} caras={CARAS_A} x={lerp(140, 950, sale(fuera))} y={lerp(1320, 1300, sale(fuera))} esc={lerp(0.62, 0.55, sale(fuera))} espejo={fuera > 0.5} dibuja={0.9 + rampa(t, 0, 0.3) * 0.1} />
          </Svg>
        </Hoja>
      }
      frente={<Frente />} luz={{ foco: [520, 560] }} />
  );
}

/* ═════════ plano 2 · ¡Felicidades! ═════════ */
function Felicidades({ t }) {
  const cam = camara(t, [[S(5) - 0.4, 1.0, 540, 880], [tF - 0.05, 1.0, 540, 880], [tF + 0.12, 1.12, 560, 800, "corte"], [S(6), 1.02, 540, 820], [S(7), 1.05, 560, 860], [E(7), 0.98, 540, 840]]);
  const golpe = pulso(t, tF, 0.25);
  const salto = rampa(t, tF - 0.3, 0.42), va = rampa(t, S(6) - 0.15, 0.55);
  const [x1, y1] = arco(salto, [190, 1270], [440, 1220], 140);
  const [tbX, tbY] = va > 0 ? arco(va, [440, 1220], [170, 1330], 100) : [x1, y1];
  const tbE = lerp(0.9, 0.7, entraSale(va));
  const palabra = rampa(t, tF + 0.05, 0.5);
  const sube = sale(rampa(t, S(6) - 0.2, 0.4));
  const v1 = rampa(t, W(6, "vender", 0) - 0.1, 0.35), v2 = rampa(t, W(6, "bolsillo", 0) - 0.15, 0.35), prom = rampa(t, W(6, "prometida", 0) - 0.15, 0.35);
  const emp = rampa(t, S(7) - 0.1, 0.4), quiebra = rampa(t, W(7, "quiebran", 0) - 0.1, 0.35);
  return (
    <Plano t={t} cam={{ ...cam, x: cam.x + golpe * 10 * Math.sin(t * 90), y: cam.y + golpe * 8 }} mesa={<Escritorio t={t} />}
      hoja={
        <Hoja x={HX} y={HY} w={1100} h={1880} giro={0.5} celdaAzul={CELDA_AZUL} brillo={0.3 + golpe}>
          <Svg>
            <g transform={`translate(0 ${-sube * 240}) ${escala(540, 560, lerp(1, 0.72, sube))}`}>
              <Letra t={t} x={540} y={500} tam={130} p={clamp01(palabra * 1.6)} ancla="middle" color={BOLI} giro={-3}>flujo</Letra>
              <Letra t={t} x={540} y={640} tam={150} p={clamp01(palabra * 1.6 - 0.4)} ancla="middle" color={BOLI} giro={-2}>de caja</Letra>
              <path d={`M250 572 Q540 556 830 572 L832 668 Q540 684 252 670 Z`} fill={AMARILLO} opacity={0.7 * clamp01(palabra * 2 - 0.8)} style={{ mixBlendMode: "multiply" }} />
            </g>
            <g opacity={1 - emp * 0.8}>
              <Letra t={t} x={300} y={720} tam={90} p={v1} ancla="middle" giro={-4} color={VERDE}>vender</Letra>
              <Letra t={t} x={540} y={720} tam={100} p={v2} ancla="middle" giro={0} color={ROJO}>≠</Letra>
              <Letra t={t} x={790} y={720} tam={90} p={v2} ancla="middle" giro={3} color={BOLI}>plata</Letra>
              <Recibo t={t} x={560} y={900} p={prom} texto="te debo :)" color="#FFF4C2" id="prom" giro={-3} />
            </g>
            {/* la empresa que gana y quiebra */}
            <g opacity={emp > 0 ? 1 : 0}>
              <FormaViva t={t} id="tienda" d={`M600 1040 L760 940 L920 1040 L920 1230 L600 1230 Z`} caja={[600, 940, 320, 290]} color="#E6E1F5" dibuja={emp} />
              <Letra t={t} x={760} y={1150} tam={56} p={emp} ancla="middle" giro={-2} color={VERDE}>gana</Letra>
              <Equis t={t} x={760} y={1090} p={quiebra} tam={1.5} />
              <Letra t={t} x={760} y={1320} tam={64} p={quiebra} ancla="middle" giro={-4} color={ROJO}>sin caja</Letra>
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
            <Globo t={t} x={420} y={300} w={580} h={170} p={rampa(t, S(8) - 0.2, 0.45)} texto="¡mi negocio va bien!" tam={60} cola={[800, 760]} />
            <Letra t={t} x={320} y={720} tam={86} p={rampa(t, W(8, "bien", 0), 0.4)} ancla="middle" color={ROJO} giro={-6}>¿y la caja?</Letra>
            <TobyVivo t={t} id="amc" piel={PIEL_AMIGO} espejo semilla={2.1} claves={[[0, "celebra"], [W(8, "bien", 0.2), "sorpresa", { d: 0.25 }]]} caras={[[0, "feliz"], [W(8, "bien", 0.2), "sorpresa"]]} x={800} y={1220} esc={0.9} />
            <TobyVivo t={t} id="tc" claves={[[S(8) - 0.4, "muestra", { d: 0.01 }], [S(8) + 0.4, "saluda", { d: 0.3 }]]} caras={[[0, "picaro"]]} x={260} y={1220} esc={0.92} extra={{ saluda: S(8) + 0.4 }} />
          </Svg>
        </Hoja>
      }
      frente={<Frente />} luz={{ foco: [520, 600] }} />
  );
}

const pinta = (pl, t) => (pl.id === "ventas" ? <Ventas t={t} /> : pl.id === "felicidades" ? <Felicidades t={t} /> : pl.id === "cierre" ? <Cierre t={t} /> : <Logo t={t} t0={E(8) + 0.2} />);

const SFX = [
  { t: 0.02, f: "p-moneda", vol: 0.25 },
  { t: W(1, "arriendo", 0) - 0.2, f: "p-error", vol: 0.16 },
  { t: S(2) - 0.1, f: "p-pagina", vol: 0.2 },
  { t: W(3, "hoy", 0) - 0.3, f: "p-tac", vol: 0.2 },
  { t: W(3, "arriendo", 0) - 0.1, f: "p-impresora", vol: 0.12 },
  { t: S(4) - 0.05, f: "c-lapiz", vol: 0.25 },
  { t: W(4, "semana", 0) - 0.2, f: "p-tic", vol: 0.16 },
  { t: S(5) - 0.42, f: "c-hoja", vol: 0.16 },
  { t: tF, f: "c-sello", vol: 0.2 },
  { t: W(6, "bolsillo", 0) - 0.15, f: "c-tacha", vol: 0.22 },
  { t: W(7, "quiebran", 0) - 0.1, f: "p-error", vol: 0.16 },
  { t: S(8) - 0.4, f: "c-hoja", vol: 0.16 },
  { t: E(8) + 0.15, f: "c-hoja", vol: 0.12 },
  { t: E(8) + 0.95, f: "c-firma", vol: 0.1 },
];

export function FlujoCaja({ sinSonido = false, zonas = false }) {
  useCurrentFrame();
  return (
    <ReelCuaderno T={T} planos={PLANOS} pinta={pinta} sfx={SFX} sinSonido={sinSonido} zonas={zonas} subY={1430}
      volMusica={volumenPiano(T, { base: 0.18, baja: 0.06, silencios: [[tF - 0.5, tF + 0.05]] })}
      encima={() => <FiltrosVivos />} />
  );
}
