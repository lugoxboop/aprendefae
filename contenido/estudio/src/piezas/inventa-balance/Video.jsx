/*
 * inventa-balance · «Has creado el balance general» — piel «Cuaderno vivo». Voz: Alma.
 * Formato «Felicidades, has creado X»: problema (negocio de empanadas: ¿cuánto es tuyo de verdad?)
 * → pasos (izquierda lo que tienes: horno 1.000.000 + caja 500.000; derecha lo que debes: préstamo
 * de la tía 600.000; la diferencia, 900.000, es tuya) → «¡Felicidades! Has creado el balance
 * general» → partes (activo, pasivo, patrimonio; una balanza que siempre cuadra). Cierre: planck.
 */
import { useCurrentFrame } from "remotion";
import { camara } from "../../comun/base.jsx";
import { ReelCuaderno, volumenPiano, Plano, Escritorio, Hoja, SelloTinta, circuloMano, flechaMano, AMARILLO, ROJO, BOLI } from "../../comun/cuaderno.jsx";
import { FiltrosVivos, FormaViva, Trazo, Letra, PIEL_AMIGO, crearTiempo, rampa, clamp01, lerp, sale, pulso, arco, entraSale, aDos, rebote } from "../../pieles/cuaderno-vivo/index.js";
import { HX, HY, CELDA_AZUL, Svg, rect, Globo, TobyVivo, Frente, Logo } from "../../pieles/cuaderno-vivo/escena.jsx";
import DATOS from "./tiempos.js";

export const T = crearTiempo(DATOS, { extra: [0, 0.05, 0.05, 0.1, 0.3, 0.1, 0.1, 0.15], cola: 1.8, recorta: true, ritmo: 1.18 });
export const DURACION = T.DURACION_S;
const { S, E, W } = T;
const VERDE = "#2E9D5B", AZUL = "#55618A";

const PLANOS = [
  { id: "cuenta", desde: 0, entra: "corte" },
  { id: "felicidades", desde: S(5) - 0.42, entra: "hoja" },
  { id: "cierre", desde: S(8) - 0.4, entra: "hoja" },
  { id: "logo", desde: E(8) + 0.15, entra: "hoja" },
];
const escala = (x, y, e) => `translate(${x} ${y}) scale(${e}) translate(${-x} ${-y})`;

/* la T contable: columna izquierda (tienes) y derecha (debes) */
const TX = 540, TY = 560;
function Bloque({ t, x, y, w, h, p, color, texto, cifra, id }) {
  if (p <= 0) return null;
  return (
    <g>
      <FormaViva t={t} id={id} d={rect(x, y, w, h * sale(clamp01(p * 1.3)), 12)} caja={[x, y, w, Math.max(4, h)]} color={color} dibuja={p} rayado={false} />
      <Letra t={t} x={x + w / 2} y={y + Math.min(h, 120) / 2 + 6} tam={46} p={clamp01(p * 2 - 0.6)} ancla="middle" giro={-1}>{texto}</Letra>
      <Letra t={t} x={x + w / 2} y={y + Math.min(h, 120) / 2 + 58} tam={44} p={clamp01(p * 2 - 0.8)} ancla="middle" giro={-1} color={BOLI}>{cifra}</Letra>
    </g>
  );
}
const H1 = 1000000, H2 = 500000, D1 = 600000, ESC = 0.00036; /* px por peso */

/* ───────── poses ───────── */
const CLAVES_A = [
  [0, "muestra"],
  [W(1, "tuyo", 0), "piensa", { d: 0.3 }],
  [S(2) + 0.05, "senala", { d: 0.28 }],
  [S(3) + 0.05, "hombros", { d: 0.3 }],
  [S(4) + 0.05, "escribe", { d: 0.3 }],
  [W(4, "tuyo", 0), "celebra", { d: 0.24, anticipa: 0.15 }],
];
const CARAS_A = [[0, "feliz"], [W(1, "tuyo", 0), "piensa"], [S(2), "neutral"], [S(3), "preocupado"], [S(4), "piensa"], [W(4, "tuyo", 0), "feliz"]];
const tF = W(5, "Felicidades", 0.35);
const CLAVES_B = [
  [S(5) - 0.4, "agacha", { d: 0.01 }],
  [tF - 0.1, "salta", { d: 0.2, anticipa: 0.2 }],
  [tF + 0.2, "celebra", { d: 0.24, anticipa: 0.05, pasa: 0.14 }],
  [S(6) + 0.1, "senala", { d: 0.3 }],
  [S(7) + 0.05, "celebra", { d: 0.26 }],
];
const CARAS_B = [[0, "feliz"], [S(6), "neutral"], [S(7), "feliz"]];

/* ═════════ plano 1 · la cuenta en T ═════════ */
function Cuenta({ t }) {
  const cam = camara(t, [[0, 1.1, 540, 760], [S(2), 1.04, 500, 820], [S(3), 1.04, 580, 820], [S(4), 1.02, 540, 840], [W(4, "tuyo", 0), 1.1, 600, 800, "corte"], [E(4), 1.0, 560, 840]]);
  const titulo = 0.8 + 0.2 * rampa(t, 0, 0.3);
  const tee = rampa(t, S(2) - 0.15, 0.4);
  const horno = rampa(t, W(2, "horno", 0) - 0.15, 0.45), caja = rampa(t, W(2, "caja", 0) - 0.15, 0.45);
  const tia = rampa(t, W(3, "préstamo", 0) - 0.15, 0.45);
  const tuyo = rampa(t, W(4, "menos", 0) - 0.1, 0.6), cifra = rampa(t, W(4, "debes", 0), 0.35);
  const hH = H1 * ESC, hC = H2 * ESC, hD = D1 * ESC, hP = (H1 + H2 - D1) * ESC;
  return (
    <Plano t={t} cam={cam} mesa={<Escritorio t={t} />}
      hoja={
        <Hoja x={HX} y={HY} w={1100} h={1880} giro={-0.6} celdaAzul={CELDA_AZUL} brillo={0.3 + 0.2 * Math.sin(t * 3)}>
          <Svg>
            <Letra t={t} x={540} y={360} tam={84} p={titulo} ancla="middle" giro={-3} color={BOLI}>empanadas S.A.S.</Letra>
            <Letra t={t} x={540} y={460} tam={70} p={titulo * (1 - tee)} ancla="middle" giro={-2} color={ROJO}>¿cuánto es tuyo?</Letra>
            {/* gancho del cuadro 0: la empanada y la pregunta */}
            <g opacity={1 - tee}>
              <FormaViva t={t} id="emp0" d={`M380 840 Q384 660 540 656 Q696 660 700 840 Q540 880 380 840 Z`} caja={[380, 656, 320, 224]} color="#F0B44C" dibuja={titulo} />
              {Array.from({ length: 7 }, (_, k) => { const a = Math.PI * (0.1 + k * 0.13); return <Trazo key={k} t={t} d={`M${540 - Math.cos(a) * 140} ${830 - Math.sin(a) * 160} l${-Math.cos(a) * 20} ${-Math.sin(a) * 20}`} p={titulo} ancho={6} />; })}
              <Letra t={t} x={540} y={1000} tam={110} p={titulo} ancla="middle" giro={-4} color={BOLI}>$ ?</Letra>
            </g>
            {/* la T */}
            <Trazo t={t} d={`M140 ${TY - 2} L940 ${TY + 2}`} p={tee} ancho={9} />
            <Trazo t={t} d={`M${TX - 2} ${TY} L${TX + 2} ${TY + 640}`} p={tee} ancho={9} />
            <Letra t={t} x={330} y={TY - 24} tam={58} p={tee} ancla="middle" giro={-2} color={VERDE}>tienes</Letra>
            <Letra t={t} x={750} y={TY - 24} tam={58} p={tee} ancla="middle" giro={-2} color={ROJO}>debes</Letra>
            <Bloque t={t} x={170} y={TY + 20} w={330} h={hH} p={horno} color="#F7E2BD" texto="horno" cifra="1.000.000" id="bh" />
            <Bloque t={t} x={170} y={TY + 30 + hH} w={330} h={hC} p={caja} color="#CDEBD6" texto="caja" cifra="500.000" id="bc" />
            <Bloque t={t} x={580} y={TY + 20} w={330} h={hD} p={tia} color="#F8DAD6" texto="préstamo tía" cifra="600.000" id="bd" />
            {/* lo tuyo rellena el hueco de la derecha */}
            <Bloque t={t} x={580} y={TY + 30 + hD} w={330} h={hP} p={tuyo} color="#DCE4F7" texto="tuyo" cifra="" id="bp" />
            <Letra t={t} x={745} y={TY + 30 + hD + 190} tam={84} p={cifra} ancla="middle" giro={-5} color={AZUL}>900.000</Letra>
            <Trazo t={t} d={circuloMano(745, TY + 30 + hD + 160, 190, 80)} p={rampa(t, W(4, "tuyo", 0), 0.3)} color={ROJO} ancho={8} />
            <TobyVivo t={t} id="ta" claves={CLAVES_A} caras={CARAS_A} x={95} y={1330} esc={0.52} dibuja={0.9 + rampa(t, 0, 0.3) * 0.1} />
          </Svg>
        </Hoja>
      }
      frente={<Frente />} luz={{ foco: [540, 600] }} />
  );
}

/* ═════════ plano 2 · ¡Felicidades! la balanza ═════════ */
function Felicidades({ t }) {
  const cam = camara(t, [[S(5) - 0.4, 1.0, 540, 880], [tF - 0.05, 1.0, 540, 880], [tF + 0.12, 1.12, 560, 800, "corte"], [S(6), 1.02, 540, 840], [S(7), 1.05, 540, 860], [E(7), 0.98, 540, 860]]);
  const golpe = pulso(t, tF, 0.25);
  const salto = rampa(t, tF - 0.3, 0.42), va = rampa(t, S(6) - 0.15, 0.55);
  const [x1, y1] = arco(salto, [190, 1270], [440, 1220], 140);
  const [tbX, tbY] = va > 0 ? arco(va, [440, 1220], [150, 1340], 100) : [x1, y1];
  const tbE = lerp(0.9, 0.6, entraSale(va));
  const palabra = rampa(t, tF + 0.05, 0.5);
  const sube = sale(rampa(t, S(6) - 0.2, 0.4));
  const act = rampa(t, W(6, "activo", 0) - 0.15, 0.4), pas = rampa(t, W(6, "pasivo", 0) - 0.15, 0.4), pat = rampa(t, W(6, "patrimonio", 0) - 0.15, 0.4);
  /* la balanza: se inclina mientras falta el patrimonio y queda derecha cuando llega */
  const giro = lerp(lerp(0, -12, act), 0, pat) + lerp(0, 5, pas) * (1 - pat);
  const cuadra = rampa(t, W(7, "cuadra", 0) - 0.1, 0.35), ecu = rampa(t, W(7, "activo", 0) - 0.15, 0.6);
  const BX = 540, BY = 820;
  const brazo = (s) => [BX + s * 300 * Math.cos((giro * Math.PI) / 180), BY + s * 300 * Math.sin((giro * Math.PI) / 180)];
  const [lx, ly] = brazo(-1), [rx, ry] = brazo(1);
  return (
    <Plano t={t} cam={{ ...cam, x: cam.x + golpe * 10 * Math.sin(t * 90), y: cam.y + golpe * 8 }} mesa={<Escritorio t={t} />}
      hoja={
        <Hoja x={HX} y={HY} w={1100} h={1880} giro={0.5} celdaAzul={CELDA_AZUL} brillo={0.3 + golpe}>
          <Svg>
            <g transform={`translate(0 ${-sube * 240}) ${escala(540, 560, lerp(1, 0.7, sube))}`}>
              <Letra t={t} x={540} y={500} tam={120} p={clamp01(palabra * 1.6)} ancla="middle" color={BOLI} giro={-3}>balance</Letra>
              <Letra t={t} x={540} y={640} tam={130} p={clamp01(palabra * 1.6 - 0.4)} ancla="middle" color={BOLI} giro={-2}>general</Letra>
              <path d={`M250 572 Q540 556 830 572 L832 668 Q540 684 252 670 Z`} fill={AMARILLO} opacity={0.7 * clamp01(palabra * 2 - 0.8)} style={{ mixBlendMode: "multiply" }} />
            </g>
            {act > 0 && <g>
              <Trazo t={t} d={`M${BX - 3} ${BY} L${BX + 3} ${BY + 330} M${BX - 120} ${BY + 334} L${BX + 120} ${BY + 330}`} p={act} ancho={10} />
              <Trazo t={t} d={`M${lx} ${ly} L${rx} ${ry}`} p={act} ancho={10} />
              <circle cx={BX} cy={BY} r={14} fill="#2E3038" opacity={act} />
              {/* platos */}
              {[[lx, ly, "activo", "1.500.000", "#F7E2BD", act], [rx, ry, "pasivo", "600.000", "#F8DAD6", pas]].map(([x, y, txt, n, c, p], k) => p > 0 && (
                <g key={k}>
                  <Trazo t={t} d={`M${x} ${y} L${x - 90} ${y + 120} M${x} ${y} L${x + 92} ${y + 120}`} p={p} ancho={5} />
                  <FormaViva t={t} id={`plato${k}`} d={`M${x - 130} ${y + 120} Q${x} ${y + 200} ${x + 130} ${y + 120} Z`} caja={[x - 130, y + 120, 260, 70]} color={c} dibuja={p} rayado={false} />
                  <Letra t={t} x={x} y={y - 40} tam={54} p={p} ancla="middle" giro={-3} color={k ? ROJO : VERDE}>{txt}</Letra>
                  <Letra t={t} x={x} y={y + 112} tam={40} p={p} ancla="middle" giro={0}>{n}</Letra>
                </g>
              ))}
              {pat > 0 && <g>
                <FormaViva t={t} id="patri" d={rect(rx - 100, ry + 30 - 70 * (1 - sale(pat)), 200, 80, 12)} caja={[rx - 100, ry - 40, 200, 80]} color="#DCE4F7" dibuja={pat} rayado={false} />
                <Letra t={t} x={rx} y={ry + 84 - 70 * (1 - sale(pat))} tam={38} p={pat} ancla="middle" giro={0} color={AZUL}>+ 900.000</Letra>
                <Letra t={t} x={rx} y={ry + 260} tam={52} p={pat} ancla="middle" giro={-2} color={AZUL}>patrimonio</Letra>
              </g>}
            </g>}
            <Letra t={t} x={640} y={1235} tam={66} p={ecu} ancla="middle" giro={-3} color={BOLI}>A = P + Pt</Letra>
            {cuadra > 0 && <Trazo t={t} d={circuloMano(640, 1215, 230, 70)} p={cuadra} color={VERDE} ancho={8} />}
            <TobyVivo t={t} id="tb" claves={CLAVES_B} caras={CARAS_B} x={tbX} y={tbY} esc={tbE} extra={{ impacto: tF + 0.12 }} />
          </Svg>
          {palabra > 0.01 && sube < 0.3 && <SelloTinta p={rampa(t, tF, 0.4)} x={480} y={318} texto="¡FELICIDADES!" color={ROJO} giro={-7} tam={60} />}
        </Hoja>
      }
      frente={<Frente />} luz={{ foco: [480, 520], fuerza: 1 + golpe * 0.8 }} />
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
            <Globo t={t} x={420} y={300} w={580} h={170} p={rampa(t, S(8) - 0.2, 0.45)} texto="parcial el jueves…" tam={60} cola={[800, 760]} />
            <Letra t={t} x={330} y={720} tam={80} p={rampa(t, W(8, "contabilidad", 0) - 0.2, 0.4)} ancla="middle" color={VERDE} giro={-6}>A = P + Pt</Letra>
            <TobyVivo t={t} id="amc" piel={PIEL_AMIGO} espejo semilla={2.1} claves={[[0, "piensa"], [W(8, "semana", 0), "sorpresa", { d: 0.25 }]]} caras={[[0, "preocupado"], [W(8, "semana", 0), "sorpresa"]]} x={800} y={1220} esc={0.9} />
            <TobyVivo t={t} id="tc" claves={[[S(8) - 0.4, "muestra", { d: 0.01 }], [S(8) + 0.4, "saluda", { d: 0.3 }]]} caras={[[0, "picaro"]]} x={260} y={1220} esc={0.92} extra={{ saluda: S(8) + 0.4 }} />
          </Svg>
        </Hoja>
      }
      frente={<Frente />} luz={{ foco: [520, 600] }} />
  );
}

const pinta = (pl, t) => (pl.id === "cuenta" ? <Cuenta t={t} /> : pl.id === "felicidades" ? <Felicidades t={t} /> : pl.id === "cierre" ? <Cierre t={t} /> : <Logo t={t} t0={E(8) + 0.2} />);

const SFX = [
  { t: 0.02, f: "p-pop", vol: 0.22 },
  { t: S(2) - 0.15, f: "c-lapiz", vol: 0.22 },
  { t: W(2, "horno", 0) - 0.15, f: "p-tac", vol: 0.2 },
  { t: W(2, "caja", 0) - 0.15, f: "p-moneda", vol: 0.2 },
  { t: W(3, "préstamo", 0) - 0.15, f: "p-tac", vol: 0.2 },
  { t: W(4, "tuyo", 0) - 0.2, f: "c-resalta", vol: 0.22 },
  { t: S(5) - 0.42, f: "c-hoja", vol: 0.16 },
  { t: tF, f: "c-sello", vol: 0.2 },
  { t: W(6, "activo", 0) - 0.15, f: "p-tic", vol: 0.16 },
  { t: W(6, "patrimonio", 0) - 0.15, f: "p-pop", vol: 0.2 },
  { t: W(7, "cuadra", 0) - 0.1, f: "c-resalta", vol: 0.2 },
  { t: S(8) - 0.4, f: "c-hoja", vol: 0.16 },
  { t: E(8) + 0.15, f: "c-hoja", vol: 0.12 },
  { t: E(8) + 0.95, f: "c-firma", vol: 0.1 },
];

export function InventaBalance({ sinSonido = false, zonas = false }) {
  useCurrentFrame();
  return (
    <ReelCuaderno T={T} planos={PLANOS} pinta={pinta} sfx={SFX} sinSonido={sinSonido} zonas={zonas} subY={1430}
      volMusica={volumenPiano(T, { base: 0.18, baja: 0.06, silencios: [[tF - 0.5, tF + 0.05]] })}
      encima={() => <FiltrosVivos />} />
  );
}
