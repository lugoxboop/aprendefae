/*
 * quiz-activo · «¿Activo o pasivo?» — formato CONCURSO en la piel «Cuaderno vivo». Voz: David.
 * Tres cosas, cuenta regresiva de verdad (pausa de ~2 s con 3-2-1) y cada una cae en su caja:
 * celular pagado → ACTIVO; deuda de la tarjeta → PASIVO; los 10.000 prestados al amigo → finta
 * hacia PASIVO y vuelve a ACTIVO (cuenta por cobrar). Cierre con la regla y «¿cuántas acertaste?».
 * Cierre: solo el logo planck (R01).
 */
import { useCurrentFrame } from "remotion";
import { camara } from "../../comun/base.jsx";
import { ReelCuaderno, volumenPiano, Plano, Escritorio, Hoja, SelloTinta, circuloMano, AMARILLO, ROJO, BOLI } from "../../comun/cuaderno.jsx";
import { FiltrosVivos, FormaViva, Trazo, Letra, PIEL_AMIGO, crearTiempo, rampa, clamp01, lerp, sale, pulso, arco, entraSale, aDos, rebote } from "../../pieles/cuaderno-vivo/index.js";
import { HX, HY, CELDA_AZUL, Svg, rect, TobyVivo, Chulo, Equis, Frente, Logo } from "../../pieles/cuaderno-vivo/escena.jsx";
import DATOS from "./tiempos.js";

const PAUSA = 2.6;
export const T = crearTiempo(DATOS, { extra: [0, 0.1, PAUSA, 0.15, PAUSA, 0.15, PAUSA, 0.3, 0.25], cola: 2.1, recorta: true, ritmo: 1.1 });
export const DURACION = T.DURACION_S;
const { S, E, W } = T;
const VERDE = "#2E9D5B";

const PLANOS = [
  { id: "concurso", desde: 0, entra: "corte" },
  { id: "regla", desde: S(8) - 0.4, entra: "hoja" },
  { id: "logo", desde: E(9) + 0.15, entra: "hoja" },
];
const escala = (x, y, e) => `translate(${x} ${y}) scale(${e}) translate(${-x} ${-y})`;

/* las dos cajas del concurso */
const CAJA_A = [100, 230, 420, 230], CAJA_P = [560, 230, 420, 230];
function Caja({ t, c, p, texto, color, fondo, id, brilla = 0 }) {
  const [x, y, w, h] = c;
  return (
    <g>
      <FormaViva t={t} id={id} d={rect(x, y, w, h, 20)} caja={c} color={fondo} dibuja={p} rayado={false} />
      {brilla > 0 && <path d={rect(x - 10, y - 10, w + 20, h + 20, 26)} fill="none" stroke={color} strokeWidth={10} opacity={brilla} />}
      <Letra t={t} x={x + w / 2} y={y + 92} tam={94} p={clamp01(p * 2 - 0.6)} ancla="middle" color={color} giro={-2}>{texto}</Letra>
    </g>
  );
}

/* los tres objetos */
function Celular({ t, x, y, esc = 1 }) {
  return (
    <g transform={escala(x, y, esc)}>
      <FormaViva t={t} id="cel" d={rect(x - 95, y - 170, 190, 340, 30)} caja={[x - 95, y - 170, 190, 340]} color="#3B3F4C" dibuja={1} />
      <path d={rect(x - 75, y - 140, 150, 260, 14)} fill="#BFD4EA" />
      <Letra t={t} x={x} y={y + 6} tam={38} p={1} ancla="middle" giro={0} color={VERDE}>PAGADO</Letra>
    </g>
  );
}
function Tarjeta({ t, x, y, esc = 1 }) {
  return (
    <g transform={escala(x, y, esc)}>
      <FormaViva t={t} id="tar" d={rect(x - 190, y - 120, 380, 240, 24)} caja={[x - 190, y - 120, 380, 240]} color="#6F86FF" dibuja={1} />
      <path d={rect(x - 150, y - 70, 70, 54, 8)} fill="#F5C84C" stroke="#2E3038" strokeWidth={5} />
      <Letra t={t} x={x - 150} y={y + 70} tam={44} p={1} giro={0} color="#FFFFFF">•••• 4021</Letra>
      <Letra t={t} x={x + 10} y={y - 26} tam={44} p={1} giro={0} color="#FFFFFF">CRÉDITO</Letra>
    </g>
  );
}
function Prestamo({ t, x, y, esc = 1 }) {
  return (
    <g transform={escala(x, y, esc)}>
      <FormaViva t={t} id="pre" d={rect(x - 170, y - 85, 340, 170, 14)} caja={[x - 170, y - 85, 340, 170]} color="#E58A74" dibuja={1} />
      <Letra t={t} x={x} y={y + 26} tam={80} p={1} ancla="middle" giro={-3}>10.000</Letra>
      <Letra t={t} x={x} y={y + 150} tam={52} p={1} ancla="middle" giro={-2}>→ tu amigo</Letra>
    </g>
  );
}

/* cuenta regresiva 3-2-1 en la pausa */
function Cuenta({ t, t0, x, y }) {
  const k = (t - t0) / PAUSA;
  if (k < 0 || k > 1.05) return null;
  const n = Math.max(1, 3 - Math.floor(k * 3));
  const golpe = 1 - clamp01(((k * 3) % 1) / 0.25);
  return (
    <g transform={escala(x, y, 1 + 0.18 * golpe)}>
      <circle cx={x} cy={y} r={92} fill="#FFFFFF" stroke="#2E3038" strokeWidth={7} />
      <circle cx={x} cy={y} r={92} fill="none" stroke={ROJO} strokeWidth={14} strokeDasharray={`${578 * (1 - k)} 600`} transform={`rotate(-90 ${x} ${y})`} />
      <Letra t={t} x={x} y={y + 40} tam={120} p={1} ancla="middle" giro={0}>{n}</Letra>
    </g>
  );
}

/* dónde cae cada objeto: [x, y] dentro de su caja */
const DESTINO_A1 = [220, 390], DESTINO_P = [770, 390], DESTINO_A2 = [400, 390];
const CENTRO = [610, 850];

function vuelo(t, tIni, dur, de, a, alto = 160) { const k = sale(rampa(t, tIni, dur)); return [arco(k, de, a, alto), k]; }

/* ───────── poses del presentador ───────── */
const CLAVES = [
  [0, "saluda"],
  [W(1, "tres", 0), "muestra", { d: 0.3 }],
  [S(2), "senala", { d: 0.26 }],
  [E(2) + 0.05, "piensa", { d: 0.3 }],
  [W(3, "activo", 0.1), "celebra", { d: 0.24, anticipa: 0.15 }],
  [S(4), "senala", { d: 0.26 }],
  [E(4) + 0.05, "piensa", { d: 0.3 }],
  [W(5, "pasivo", 0.1), "hombros", { d: 0.26 }],
  [S(6), "senala", { d: 0.26 }],
  [E(6) + 0.05, "piensa", { d: 0.3 }],
  [W(7, "no", 0.1), "cruzado", { d: 0.26, anticipa: 0.15 }],
  [W(7, "activo", 0.1), "celebra", { d: 0.24, anticipa: 0.15 }],
];
const CARAS = [[0, "feliz"], [S(2), "picaro"], [E(2), "piensa"], [W(3, "activo", 0), "feliz"], [S(4), "picaro"], [E(4), "piensa"], [W(5, "pasivo", 0), "preocupado"], [S(6), "picaro"], [E(6), "piensa"], [W(7, "pasivo", 0), "picaro"], [W(7, "no", 0), "molesto"], [W(7, "activo", 0), "feliz"]];

/* ═════════ plano 1 · el concurso ═════════ */
function Concurso({ t }) {
  const cam = camara(t, [[0, 1.08, 540, 800], [S(2), 1.04, 540, 840], [E(2), 1.12, 560, 820, "corte"], [S(3), 1.03, 540, 840], [E(4), 1.12, 560, 820, "corte"], [S(5), 1.03, 540, 840], [E(6), 1.12, 560, 820, "corte"], [W(7, "no", 0), 1.08, 600, 760, "corte"], [E(7), 0.98, 540, 860]]);
  const cajas = 0.8 + 0.2 * rampa(t, 0, 0.35);
  /* objeto 1 */
  const e1 = rampa(t, W(2, "celular", 0) - 0.2, 0.35);
  const [[c1x, c1y], k1] = vuelo(t, W(3, "activo", 0), 0.55, CENTRO, DESTINO_A1);
  /* objeto 2 */
  const e2 = rampa(t, W(4, "debes", 0) - 0.2, 0.35);
  const [[c2x, c2y], k2] = vuelo(t, W(5, "pasivo", 0), 0.55, CENTRO, DESTINO_P);
  /* objeto 3: finta hacia PASIVO y vuelta a ACTIVO */
  const e3 = rampa(t, W(6, "diez", 0) - 0.2, 0.35);
  const finta = sale(rampa(t, W(7, "pasivo", 0), 0.4)) * (1 - sale(rampa(t, W(7, "no", 0), 0.25)));
  const [[c3x, c3y], k3] = vuelo(t, W(7, "activo", 0), 0.6, CENTRO, DESTINO_A2, 200);
  const x3 = k3 > 0 ? c3x : lerp(CENTRO[0], 740, finta), y3 = k3 > 0 ? c3y : lerp(CENTRO[1], 620, finta);
  const brillaA = Math.max(pulso(t, W(3, "activo", 0) + 0.5, 0.6), pulso(t, W(7, "activo", 0) + 0.5, 0.6));
  const brillaP = pulso(t, W(5, "pasivo", 0) + 0.5, 0.6);
  const temblor = pulso(t, W(7, "no", 0), 0.3);
  return (
    <Plano t={t} cam={{ ...cam, x: cam.x + temblor * 10 * Math.sin(t * 90) }} mesa={<Escritorio t={t} />}
      hoja={
        <Hoja x={HX} y={HY} w={1100} h={1880} giro={-0.6} celdaAzul={CELDA_AZUL} brillo={0.3 + 0.2 * Math.sin(t * 3)}>
          <Svg>
            <Caja t={t} c={CAJA_A} p={cajas} texto="ACTIVO" color={VERDE} fondo="#DDF2E3" id="ca" brilla={brillaA} />
            <Caja t={t} c={CAJA_P} p={cajas} texto="PASIVO" color={ROJO} fondo="#F8DAD6" id="cp" brilla={brillaP} />
            <Letra t={t} x={560} y={760} tam={130} p={rampa(t, W(1, "tres", 0) - 0.1, 0.35) * (1 - e1)} ancla="middle" giro={-4} color={BOLI}>3 cosas · 3 s</Letra>
            {/* marcador de rondas */}
            {[0, 1, 2].map((r) => {
              const hecha = [k1, k2, k3][r];
              return <circle key={r} cx={470 + r * 70} cy={530} r={22} fill={hecha > 0.9 ? AMARILLO : "#FFFFFF"} stroke="#2E3038" strokeWidth={5} opacity={cajas} />;
            })}
            {e1 > 0 && <g opacity={clamp01(e1 * 2)}><Celular t={t} x={k1 > 0 ? c1x : CENTRO[0]} y={k1 > 0 ? c1y : CENTRO[1]} esc={lerp(lerp(1.6, 1.3, rebote(e1)), 0.3, k1)} /></g>}
            {e2 > 0 && <g opacity={clamp01(e2 * 2)}><Tarjeta t={t} x={k2 > 0 ? c2x : CENTRO[0]} y={k2 > 0 ? c2y : CENTRO[1]} esc={lerp(lerp(1.5, 1.2, rebote(e2)), 0.33, k2)} /></g>}
            {e3 > 0 && <g opacity={clamp01(e3 * 2)}><Prestamo t={t} x={x3} y={y3} esc={lerp(lerp(1.5, 1.2, rebote(e3)) * (1 - 0.15 * finta), 0.33, k3)} /></g>}
            <Cuenta t={t} t0={E(2) + 0.05} x={900} y={1100} />
            <Cuenta t={t} t0={E(4) + 0.05} x={900} y={1100} />
            <Cuenta t={t} t0={E(6) + 0.05} x={900} y={1100} />
            <Chulo t={t} x={470} y={330} p={rampa(t, W(3, "activo", 0) + 0.5, 0.25)} tam={0.7} />
            <Chulo t={t} x={930} y={330} p={rampa(t, W(5, "pasivo", 0) + 0.5, 0.25)} tam={0.7} />
            <Equis t={t} x={740} y={620} p={rampa(t, W(7, "no", 0), 0.2) * (1 - rampa(t, W(7, "activo", 0), 0.3))} tam={1.6} />
            <Letra t={t} x={620} y={1150} tam={96} p={rampa(t, W(7, "deben", 0) - 0.3, 0.4)} ancla="middle" giro={-3} color={VERDE}>te deben a ti</Letra>
            <TobyVivo t={t} id="tp" claves={CLAVES} caras={CARAS} x={200} y={1260} esc={0.82} dibuja={0.9 + rampa(t, 0, 0.3) * 0.1} />
          </Svg>
        </Hoja>
      }
      frente={<Frente />} luz={{ foco: [500, 480] }} />
  );
}

/* ═════════ plano 2 · la regla y ¿cuántas acertaste? ═════════ */
function Regla({ t }) {
  const cam = camara(t, [[S(8) - 0.4, 1.04, 540, 860], [S(9), 1.08, 540, 860], [E(9), 1.0, 540, 880]]);
  const a = rampa(t, W(8, "tienes", 0) - 0.2, 0.45), d = rampa(t, W(8, "deben", 0) - 0.2, 0.45), p = rampa(t, W(8, "pasivo", 0) - 0.1, 0.45);
  const q = rampa(t, S(9) - 0.1, 0.4);
  return (
    <Plano t={t} cam={cam} mesa={<Escritorio t={t} />}
      hoja={
        <Hoja x={HX} y={HY} w={1100} h={1880} giro={0.4} celdaAzul={CELDA_AZUL} brillo={0.4}>
          <Svg>
            <Caja t={t} c={CAJA_A} p={1} texto="ACTIVO" color={VERDE} fondo="#DDF2E3" id="ca2" />
            <Caja t={t} c={CAJA_P} p={1} texto="PASIVO" color={ROJO} fondo="#F8DAD6" id="cp2" />
            <Letra t={t} x={310} y={570} tam={80} p={a} ancla="middle" giro={-2}>lo que tienes</Letra>
            <Letra t={t} x={310} y={670} tam={80} p={d} ancla="middle" giro={-2}>o te deben</Letra>
            <Letra t={t} x={770} y={570} tam={80} p={p} ancla="middle" giro={-2}>lo que tú</Letra>
            <Letra t={t} x={770} y={670} tam={80} p={clamp01(p * 1.3 - 0.2)} ancla="middle" giro={-2}>debes</Letra>
            <Letra t={t} x={600} y={900} tam={170} p={q} ancla="middle" giro={-5} color={BOLI}>¿? / 3</Letra>
            <Trazo t={t} d={circuloMano(600, 850, 280, 120)} p={rampa(t, S(9) + 0.2, 0.4)} color={ROJO} ancho={8} />
            <TobyVivo t={t} id="tr" claves={[[S(8) - 0.4, "muestra", { d: 0.01 }], [S(9), "senala", { d: 0.26 }], [E(9), "saluda", { d: 0.3 }]]} caras={[[0, "picaro"], [S(9), "feliz"]]} x={200} y={1260} esc={0.82} extra={{ saluda: E(9) }} />
          </Svg>
        </Hoja>
      }
      frente={<Frente />} luz={{ foco: [520, 560] }} />
  );
}

const pinta = (pl, t) => (pl.id === "concurso" ? <Concurso t={t} /> : pl.id === "regla" ? <Regla t={t} /> : <Logo t={t} t0={E(9) + 0.2} />);

const tics = (t0) => [0, 1, 2].map((k) => ({ t: t0 + k * (PAUSA / 3), f: "p-tic", vol: 0.32 }));
const SFX = [
  { t: 0.02, f: "p-golpe-texto", vol: 0.3 },
  { t: W(1, "tres", 0) - 0.1, f: "c-lapiz", vol: 0.35 },
  { t: W(2, "celular", 0) - 0.2, f: "p-pop", vol: 0.35 },
  ...tics(E(2) + 0.05),
  { t: W(3, "activo", 0), f: "p-whoosh-corto", vol: 0.3 },
  { t: W(3, "activo", 0) + 0.5, f: "ding", vol: 0.22 },
  { t: W(4, "debes", 0) - 0.2, f: "p-pop", vol: 0.35 },
  ...tics(E(4) + 0.05),
  { t: W(5, "pasivo", 0), f: "p-whoosh-corto", vol: 0.3 },
  { t: W(5, "pasivo", 0) + 0.5, f: "ding", vol: 0.22 },
  { t: W(6, "diez", 0) - 0.2, f: "p-pop", vol: 0.35 },
  ...tics(E(6) + 0.05),
  { t: W(7, "no", 0), f: "p-error", vol: 0.3 },
  { t: W(7, "activo", 0), f: "p-whoosh-corto", vol: 0.3 },
  { t: W(7, "activo", 0) + 0.5, f: "ding", vol: 0.22 },
  { t: S(8) - 0.4, f: "c-hoja", vol: 0.22 },
  { t: S(9) - 0.1, f: "c-lapiz", vol: 0.4 },
  { t: E(9) + 0.15, f: "c-hoja", vol: 0.22 },
  { t: E(9) + 0.95, f: "c-firma", vol: 0.17 },
];

export function QuizActivo({ sinSonido = false, zonas = false }) {
  useCurrentFrame();
  return (
    <ReelCuaderno T={T} planos={PLANOS} pinta={pinta} sfx={SFX} sinSonido={sinSonido} zonas={zonas} subY={1430}
      volMusica={volumenPiano(T, { base: 0.34, baja: 0.22, silencios: [] })}
      encima={() => <FiltrosVivos />} />
  );
}
