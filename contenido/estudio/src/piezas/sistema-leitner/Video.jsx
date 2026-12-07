/*
 * sistema-leitner · «Has creado el sistema Leitner» — piel «Cuaderno vivo». Voz: Isabel.
 * Formato «Felicidades, has creado X»: problema (50 conceptos para el viernes) → pasos (tarjetas
 * pregunta/respuesta; tres cajas; si aciertas avanza, si fallas vuelve a la 1, que se repasa a
 * diario) → «¡Felicidades! Has creado el sistema Leitner» → para qué sirve (repasas más lo que no
 * sabes; Leitner, 1972). Cierre: solo planck. Las tarjetas vuelan entre cajas con arco y giro.
 */
import { useCurrentFrame } from "remotion";
import { camara } from "../../comun/base.jsx";
import { ReelCuaderno, volumenPiano, Plano, Escritorio, Hoja, SelloTinta, circuloMano, flechaMano, AMARILLO, ROJO, BOLI } from "../../comun/cuaderno.jsx";
import { FiltrosVivos, FormaViva, Trazo, Letra, PIEL_AMIGO, crearTiempo, rampa, clamp01, lerp, sale, pulso, arco, entraSale, aDos, rebote } from "../../pieles/cuaderno-vivo/index.js";
import { HX, HY, CELDA_AZUL, Svg, rect, Globo, TobyVivo, Chulo, Equis, Frente, Logo } from "../../pieles/cuaderno-vivo/escena.jsx";
import DATOS from "./tiempos.js";

export const T = crearTiempo(DATOS, { extra: [0, 0.05, 0.05, 0.1, 0.3, 0.1, 0.1, 0.15], cola: 1.8, recorta: true, ritmo: 1.18 });
export const DURACION = T.DURACION_S;
const { S, E, W } = T;
const VERDE = "#2E9D5B";

const PLANOS = [
  { id: "cajas", desde: 0, entra: "corte" },
  { id: "felicidades", desde: S(5) - 0.42, entra: "hoja" },
  { id: "cierre", desde: S(8) - 0.4, entra: "hoja" },
  { id: "logo", desde: E(8) + 0.15, entra: "hoja" },
];

function Tarjeta({ t, x, y, p, giro = 0, texto, color = "#FFFDF4", id, w = 220, tam = 44, voltea = 0, n = 0 }) {
  if (p <= 0) return null;
  const sx = Math.abs(Math.cos(voltea * Math.PI)) || 0.02; /* volteo: se aplana y vuelve */
  const atras = voltea > 0.5;
  return (
    <g transform={`translate(${x} ${y}) rotate(${giro}) scale(${sx} 1)`}>
      <FormaViva t={t} id={id} d={rect(-w / 2, -w * 0.3, w, w * 0.6, 10)} caja={[-w / 2, -w * 0.3, w, w * 0.6]} color={atras ? "#E8F1FB" : color} dibuja={p} rayado={false} />
      <Letra t={t} x={n} y={Math.round(tam * 0.35)} tam={tam} p={clamp01(p * 2 - 0.6)} ancla="middle" giro={0}>{atras ? "respuesta" : texto}</Letra>
    </g>
  );
}
const CAJAS = [[230, 1060, "1", "#F8DAD6", "a diario"], [540, 1060, "2", "#FFE9A8", "cada 3 días"], [850, 1060, "3", "#CDEBD6", "cada semana"]];
function Caja({ t, x, y, n, color, p, sub, id, brilla = 0 }) {
  if (p <= 0) return null;
  return (
    <g>
      {brilla > 0 && <ellipse cx={x} cy={y - 40} rx={150} ry={100} fill={AMARILLO} opacity={0.35 * brilla} />}
      <FormaViva t={t} id={id} d={`M${x - 120} ${y - 80} L${x + 120} ${y - 80} L${x + 104} ${y + 70} L${x - 104} ${y + 70} Z`} caja={[x - 120, y - 80, 240, 150]} color={color} dibuja={p} />
      <Letra t={t} x={x} y={y + 30} tam={90} p={clamp01(p * 2 - 0.6)} ancla="middle" giro={-3}>{n}</Letra>
      <Letra t={t} x={x} y={y + 130} tam={40} p={clamp01(p * 2 - 0.8)} ancla="middle" giro={-2} color="#5B5D66">{sub}</Letra>
    </g>
  );
}

/* ───────── poses ───────── */
const CLAVES_A = [
  [0, "sorpresa"],
  [W(1, "parcial", 0), "hombros", { d: 0.3 }],
  [S(2) + 0.05, "escribe", { d: 0.3 }],
  [S(3) + 0.05, "muestra", { d: 0.28 }],
  [W(3, "aciertas", 0), "celebra", { d: 0.24, anticipa: 0.12 }],
  [S(4) + 0.05, "hombros", { d: 0.3 }],
];
const CARAS_A = [[0, "sorpresa"], [W(1, "parcial", 0), "preocupado"], [S(2), "piensa"], [W(3, "aciertas", 0), "feliz"], [S(4), "molesto"]];
const tF = W(5, "Felicidades", 0.35);
const CLAVES_B = [
  [S(5) - 0.4, "agacha", { d: 0.01 }],
  [tF - 0.1, "salta", { d: 0.2, anticipa: 0.2 }],
  [tF + 0.2, "celebra", { d: 0.24, anticipa: 0.05, pasa: 0.14 }],
  [S(6) + 0.1, "senala", { d: 0.3 }],
  [S(7) + 0.05, "muestra", { d: 0.3 }],
];
const CARAS_B = [[0, "feliz"], [S(6), "picaro"], [S(7), "neutral"]];

/* ═════════ plano 1 · las tarjetas y las cajas ═════════ */
function Cajas({ t }) {
  const cam = camara(t, [[0, 1.08, 540, 760], [S(2), 1.04, 540, 760], [S(3), 1.0, 540, 860], [W(3, "aciertas", 0), 1.02, 560, 880], [S(4), 1.04, 520, 880, "corte"], [E(4), 1.0, 540, 880]]);
  const pila = 0.85 + 0.15 * rampa(t, 0, 0.3);
  const cincuenta = 0.8 + 0.2 * rampa(t, 0, 0.3);
  const tarj = rampa(t, S(2) - 0.1, 0.4), voltea = rampa(t, W(2, "respuesta", 0) - 0.25, 0.35);
  const cajas = (k) => rampa(t, W(3, "cajas", 0) - 0.2 + k * 0.12, 0.35);
  const salta = rampa(t, W(3, "siguiente", 0) - 0.5, 0.55);
  const vuelve = rampa(t, W(4, "primera", 0) - 0.55, 0.6);
  const diario = rampa(t, W(4, "días", 0) - 0.3, 0.4);
  /* tarjeta A: de la caja 1 a la 2 (acierto); tarjeta B: de la caja 3 a la 1 (fallo) */
  const [ax, ay] = salta > 0 ? arco(sale(salta), [230, 960], [540, 960], 260) : [540, 640];
  const [bx, by] = arco(sale(vuelve), [850, 960], [230, 960], 340);
  const sube = sale(rampa(t, W(3, "cajas", 0) - 0.4, 0.4));
  return (
    <Plano t={t} cam={cam} mesa={<Escritorio t={t} />}
      hoja={
        <Hoja x={HX} y={HY} w={1100} h={1880} giro={-0.6} celdaAzul={CELDA_AZUL} brillo={0.3 + 0.2 * Math.sin(t * 3)}>
          <Svg>
            <g opacity={1 - 0.8 * sube}>
              {Array.from({ length: 6 }, (_, k) => <Tarjeta key={k} n={k + 1} t={t} id={`p${k}`} x={540 + (k - 2.5) * 14} y={560 - k * 12} giro={-10 + k * 4} p={pila} texto={k === 5 ? "¿activo?" : ""} />)}
              <Letra t={t} x={540} y={380} tam={150} p={cincuenta} ancla="middle" giro={-5} color={ROJO}>50</Letra>
              <Letra t={t} x={830} y={420} tam={56} p={cincuenta} ancla="middle" giro={4} color="#5B5D66">para el viernes</Letra>
            </g>
            <Tarjeta n={10} t={t} id="tq" x={salta > 0 ? ax : 540} y={salta > 0 ? ay : lerp(560, 760, sale(tarj)) - 0} giro={salta > 0 ? lerp(-6, 354, sale(salta)) : -6} p={tarj} w={lerp(220, 300, sale(tarj) * (1 - salta))} tam={50} texto="¿qué es un pasivo?" voltea={voltea * (1 - salta)} />
            {CAJAS.map(([x, y, n, c, sub], k) => <Caja key={k} t={t} id={`c${k}`} x={x} y={y} n={n} color={c} sub={sub} p={cajas(k)} brilla={k === 0 ? diario : k === 1 ? pulso(t, W(3, "siguiente", 0), 0.4) : 0} />)}
            <Chulo t={t} x={400} y={800} p={rampa(t, W(3, "aciertas", 0) - 0.1, 0.3) * (1 - vuelve)} />
            {vuelve > 0 && <Tarjeta n={11} t={t} id="tb2" x={bx} y={by} giro={lerp(8, -360, sale(vuelve))} p={1} texto="¿patrimonio?" color="#FCE6C2" />}
            <Equis t={t} x={600} y={780} p={rampa(t, W(4, "fallas", 0) - 0.1, 0.3)} />
            <Letra t={t} x={230} y={1250} tam={60} p={diario} ancla="middle" giro={-4} color={ROJO}>todos los días</Letra>
            <TobyVivo t={t} id="ta" claves={CLAVES_A} caras={CARAS_A} x={140} y={1330} esc={0.5} espejo={false} dibuja={0.9 + rampa(t, 0, 0.3) * 0.1} />
          </Svg>
        </Hoja>
      }
      frente={<Frente />} luz={{ foco: [540, 620] }} />
  );
}

/* ═════════ plano 2 · ¡Felicidades! ═════════ */
function Felicidades({ t }) {
  const cam = camara(t, [[S(5) - 0.4, 1.0, 540, 880], [tF - 0.05, 1.0, 540, 880], [tF + 0.12, 1.12, 560, 800, "corte"], [S(6), 1.02, 540, 820], [S(7), 1.05, 560, 860], [E(7), 0.98, 540, 840]]);
  const golpe = pulso(t, tF, 0.25);
  const salto = rampa(t, tF - 0.3, 0.42), va = rampa(t, S(6) - 0.15, 0.55);
  const [x1, y1] = arco(salto, [190, 1270], [440, 1220], 140);
  const [tbX, tbY] = va > 0 ? arco(va, [440, 1220], [150, 1340], 100) : [x1, y1];
  const tbE = lerp(0.9, 0.6, entraSale(va));
  const palabra = rampa(t, tF + 0.05, 0.5);
  const sube = sale(rampa(t, S(6) - 0.2, 0.4));
  const barras = rampa(t, S(6) - 0.05, 0.7);
  const quien = rampa(t, S(7) - 0.1, 0.45), anio = rampa(t, W(7, "setenta", 0) - 0.3, 0.4);
  /* repasos por semana de cada caja: 7, 2, 1 */
  const REP = [[230, 7, "#F8DAD6", "no sabes"], [540, 2, "#FFE9A8", "más o menos"], [850, 1, "#CDEBD6", "dominas"]];
  return (
    <Plano t={t} cam={{ ...cam, x: cam.x + golpe * 10 * Math.sin(t * 90), y: cam.y + golpe * 8 }} mesa={<Escritorio t={t} />}
      hoja={
        <Hoja x={HX} y={HY} w={1100} h={1880} giro={0.5} celdaAzul={CELDA_AZUL} brillo={0.3 + golpe}>
          <Svg>
            <g transform={`translate(0 ${-sube * 240}) ${`translate(540 560) scale(${lerp(1, 0.7, sube)}) translate(-540 -560)`}`}>
              <Letra t={t} x={540} y={500} tam={120} p={clamp01(palabra * 1.6)} ancla="middle" color={BOLI} giro={-3}>sistema</Letra>
              <Letra t={t} x={540} y={640} tam={140} p={clamp01(palabra * 1.6 - 0.4)} ancla="middle" color={BOLI} giro={-2}>Leitner</Letra>
              <path d={`M250 572 Q540 556 830 572 L832 668 Q540 684 252 670 Z`} fill={AMARILLO} opacity={0.7 * clamp01(palabra * 2 - 0.8)} style={{ mixBlendMode: "multiply" }} />
            </g>
            {/* repasos por semana */}
            <g opacity={barras > 0 ? 1 - quien : 0}>
              <Trazo t={t} d={`M110 1000 L970 996`} p={barras} ancho={7} />
              {REP.map(([x, n, c, lab], k) => {
                const h = n * 50 * sale(clamp01(barras * 1.4 - k * 0.15));
                return (
                  <g key={k}>
                    {h > 2 && <path d={rect(x - 70, 1000 - h, 140, h, 10)} fill={c} stroke="#2E3038" strokeWidth={6} />}
                    <Letra t={t} x={x} y={990 - h - 20} tam={64} p={clamp01(barras * 1.4 - k * 0.15)} ancla="middle" giro={-3}>{`${n}×`}</Letra>
                    <Letra t={t} x={x} y={1070} tam={44} p={clamp01(barras * 1.4 - k * 0.15)} ancla="middle" giro={-2} color="#5B5D66">{lab}</Letra>
                  </g>
                );
              })}
              <Letra t={t} x={540} y={1140} tam={42} p={barras} ancla="middle" giro={0} color="#5B5D66">repasos por semana (ejemplo)</Letra>
            </g>
            <g opacity={quien > 0 ? 1 : 0}>
              <FormaViva t={t} id="libro" d={rect(620, 760, 240, 220, 12)} caja={[620, 760, 240, 220]} color="#F7E2BD" dibuja={quien} />
              <Letra t={t} x={740} y={860} tam={36} p={quien} ancla="middle" giro={-1}>So lernt</Letra>
              <Letra t={t} x={740} y={904} tam={36} p={quien} ancla="middle" giro={-1}>man lernen</Letra>
              <Letra t={t} x={380} y={830} tam={64} p={quien} ancla="middle" giro={-3} color={BOLI}>S. Leitner</Letra>
              <Letra t={t} x={380} y={970} tam={110} p={anio} ancla="middle" giro={-5} color={ROJO}>1972</Letra>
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
            <Globo t={t} x={420} y={300} w={580} h={170} p={rampa(t, S(8) - 0.2, 0.45)} texto="lo releo una vez más…" tam={58} cola={[800, 760]} />
            <Tarjeta n={12} t={t} id="tc1" x={330} y={700} giro={-8} p={rampa(t, W(8, "relee", 0) - 0.1, 0.4)} texto="¿y si te preguntas?" w={360} tam={42} />
            <TobyVivo t={t} id="amc" piel={PIEL_AMIGO} espejo semilla={2.1} claves={[[0, "escribe"], [W(8, "cuaderno", 0), "sorpresa", { d: 0.25 }]]} caras={[[0, "piensa"], [W(8, "cuaderno", 0), "sorpresa"]]} x={800} y={1220} esc={0.9} />
            <TobyVivo t={t} id="tc" claves={[[S(8) - 0.4, "muestra", { d: 0.01 }], [S(8) + 0.4, "saluda", { d: 0.3 }]]} caras={[[0, "picaro"]]} x={260} y={1220} esc={0.92} extra={{ saluda: S(8) + 0.4 }} />
          </Svg>
        </Hoja>
      }
      frente={<Frente />} luz={{ foco: [520, 600] }} />
  );
}

const pinta = (pl, t) => (pl.id === "cajas" ? <Cajas t={t} /> : pl.id === "felicidades" ? <Felicidades t={t} /> : pl.id === "cierre" ? <Cierre t={t} /> : <Logo t={t} t0={E(8) + 0.2} />);

const SFX = [
  { t: 0.02, f: "p-pagina", vol: 0.2 },
  { t: S(2) - 0.1, f: "c-lapiz", vol: 0.22 },
  { t: W(2, "respuesta", 0) - 0.25, f: "p-whoosh-corto", vol: 0.15 },
  { t: W(3, "cajas", 0) - 0.2, f: "p-caja", vol: 0.18 },
  { t: W(3, "siguiente", 0) - 0.5, f: "p-whoosh-corto", vol: 0.15 },
  { t: W(3, "siguiente", 0) + 0.05, f: "p-pop", vol: 0.2 },
  { t: W(4, "primera", 0) - 0.55, f: "p-whoosh-corto", vol: 0.15 },
  { t: W(4, "fallas", 0) - 0.1, f: "p-error", vol: 0.14 },
  { t: S(5) - 0.42, f: "c-hoja", vol: 0.16 },
  { t: tF, f: "c-sello", vol: 0.2 },
  { t: S(6) - 0.05, f: "c-lapiz", vol: 0.22 },
  { t: S(7) - 0.1, f: "p-pagina", vol: 0.18 },
  { t: S(8) - 0.4, f: "c-hoja", vol: 0.16 },
  { t: E(8) + 0.15, f: "c-hoja", vol: 0.12 },
  { t: E(8) + 0.95, f: "c-firma", vol: 0.1 },
];

export function SistemaLeitner({ sinSonido = false, zonas = false }) {
  useCurrentFrame();
  return (
    <ReelCuaderno T={T} planos={PLANOS} pinta={pinta} sfx={SFX} sinSonido={sinSonido} zonas={zonas} subY={1430}
      volMusica={volumenPiano(T, { base: 0.18, baja: 0.06, silencios: [[tF - 0.5, tF + 0.05]] })}
      encima={() => <FiltrosVivos />} />
  );
}
