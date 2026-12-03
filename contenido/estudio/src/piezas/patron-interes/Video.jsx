/*
 * patron-interes · «¿Y si inventas el interés?» — VIDEO PATRÓN de la piel «Cuaderno vivo»
 * (encargo «Miku 1.0», 3-dic-2026). Voz: Juan. ~28 s. No se publica: es el piso que aprueba Mateo.
 *
 * Formato «Felicidades, has creado X» (R09): problema (tu amigo pide 10.000 hasta el viernes)
 * → pasos (no la puedes usar, puede olvidarse, pides 11.000) → «¡Felicidades! Has creado el
 * interés» → partes (la espera, el riesgo; 10 % = tasa de interés).
 *
 * Todo se DIBUJA: Toby entra trazándose y se colorea a lápiz, el billete se dibuja y luego se
 * borra con goma, las cifras las escribe un lápiz. Línea que hierve a 12 fps. Movimiento: pose a
 * pose del motor (puente-motor.js) con anticipación, slow in/out y follow-through; squash al
 * celebrar; la cola y las orejas siguen (follow-through). Cierre: solo el logo planck (R01).
 */
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { camara } from "../../comun/base.jsx";
import {
  ReelCuaderno, volumenPiano, Plano, Escritorio, Hoja, Lapiz, SelloTinta, FirmaPlanck, circuloMano, flechaMano,
  AMARILLO, ROJO, BOLI, CELDA,
} from "../../comun/cuaderno.jsx";
import {
  FiltrosVivos, FormaViva, TuboViva, Trazo, Letra, Toby, POSES, PIEL_AMIGO, bocaDe, aclara, GRAFITO,
  crearTiempo, poseEn, vida, vigente, aDos, rampa, clamp01, lerp, sale, suave, pulso, estira, sigue, arco, entraSale, FPS,
} from "../../pieles/cuaderno-vivo/index.js";
import DATOS from "./tiempos.js";

export const T = crearTiempo(DATOS, { extra: [0, 0.15, 0.15, 0.2, 0.4, 0.2, 0.15, 0.25], cola: 2.3, recorta: true, ritmo: 1.1 });
export const DURACION = T.DURACION_S;
const { S, E, W } = T;

/* las palabras en segundos de video (para la boca de Toby cuando él habla) */
const PALABRAS = T.ESC.flatMap((e, i) => e.palabras.map((p) => ({ w: p.w, ini: T.TRAMOS[i].v + (p.ini - T.TRAMOS[i].a0) / T.RITMO, fin: T.TRAMOS[i].v + (p.fin - T.TRAMOS[i].a0) / T.RITMO })));
const HABLA_TOBY = PALABRAS.filter((p) => p.ini >= W(4, "Listo", 0.4) - 0.05 && p.fin <= E(4) + 0.05);
/* el amigo dice sus dos frases: «Te los pago el viernes» y, al final, «el viernes te pago» */
const HABLA_AMIGO = PALABRAS.filter((p) => (p.ini >= W(1, "Te", 0.1) - 0.05 && p.fin <= E(1) + 0.05) || (p.ini >= W(8, "el", 0.1, 0) - 0.05 && p.ini > S(8) + 0.8));

const CELDA_AZUL = [16, 4];
const BILLETE = "#E58A74";
/* la hoja empieza en (40, 40): el SVG de la hoja se corre para dibujar en coordenadas de pantalla */
const HX = 40, HY = 40;

const PLANOS = [
  { id: "deuda", desde: 0, entra: "corte" },
  { id: "interes", desde: S(5) - 0.42, entra: "hoja" },
  { id: "cierre", desde: S(8) - 0.4, entra: "hoja" },
  { id: "logo", desde: E(8) + 0.25, entra: "hoja" },
];

/* ───────── utilidades de la escena ───────── */
const Svg = ({ children }) => (
  <svg width="1100" height="1880" style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}>
    <g transform={`translate(${-HX} ${-HY})`}>{children}</g>
  </svg>
);
const rect = (x, y, w, h, r = 18) => `M${x + r} ${y} L${x + w - r} ${y} Q${x + w} ${y} ${x + w} ${y + r} L${x + w} ${y + h - r} Q${x + w} ${y + h} ${x + w - r} ${y + h} L${x + r} ${y + h} Q${x} ${y + h} ${x} ${y + h - r} L${x} ${y + r} Q${x} ${y} ${x + r} ${y} Z`;
const ovalo = (cx, cy, rx, ry) => `M${cx - rx} ${cy} Q${cx - rx} ${cy - ry} ${cx} ${cy - ry} Q${cx + rx} ${cy - ry} ${cx + rx} ${cy} Q${cx + rx} ${cy + ry} ${cx} ${cy + ry} Q${cx - rx} ${cy + ry} ${cx - rx} ${cy} Z`;

/* el billete de 10.000, dibujado a lápiz; `borra` lo quita con goma */
function Billete({ t, x, y, dibuja, borra = 0, id = "bil", esc = 1 }) {
  const w = 330, h = 168;
  const pnum = clamp01((dibuja - 0.55) / 0.45);
  return (
    <g>
      <defs>
        <mask id={`goma-${id}`} maskUnits="userSpaceOnUse">
          <rect x={x - 60} y={y - 60} width={w + 120} height={h + 120} fill="#fff" />
          <path d={`M${x - 30} ${y + 20} L${x + 90} ${y - 10} L${x + 20} ${y + 90} L${x + 190} ${y + 30} L${x + 80} ${y + 170} L${x + 300} ${y + 40} L${x + 200} ${y + 190} L${x + 360} ${y + 110}`}
            pathLength="1" fill="none" stroke="#000" strokeWidth="120" strokeLinecap="round" strokeLinejoin="round" strokeDasharray="1 1" strokeDashoffset={1 - borra} />
        </mask>
      </defs>
      <g mask={borra > 0 ? `url(#goma-${id})` : undefined} transform={`translate(${x} ${y}) scale(${esc}) translate(${-x} ${-y})`}>
        <FormaViva t={t} id={`${id}-p`} d={rect(x, y, w, h, 14)} caja={[x, y, w, h]} color={BILLETE} dibuja={dibuja} />
        <FormaViva t={t} id={`${id}-o`} d={ovalo(x + 78, y + 84, 46, 56)} caja={[x + 30, y + 26, 96, 116]} color="#F6D2C2" dibuja={clamp01(dibuja * 1.2 - 0.2)} rayado={false} />
        <Letra t={t} x={x + 140} y={y + 112} tam={84} p={pnum} giro={-3}>10.000</Letra>
      </g>
    </g>
  );
}

/* el brazo del amigo, que entra desde el borde derecho de la hoja */
function BrazoAmigo({ t, sale: s = 0, entra, y = 930, alcanza = 840 }) {
  if (entra <= 0) return null;
  const e = sale(clamp01(entra)) - 0.9 * suave(clamp01(s));
  const x1 = lerp(1180, alcanza, e) + 6 * Math.sin(aDos(t) * 5);
  const y1 = y - 30 + 8 * Math.sin(aDos(t) * 3);
  const d = `M1190 ${y + 40} Q${(1190 + x1) / 2} ${y + 34} ${x1} ${y1}`;
  return (
    <g>
      <TuboViva t={t} id="amigo" d={d} caja={[x1 - 40, y - 80, 1230 - x1, 160]} color="#8E9BC1" r={30} dibuja={1} />
      <FormaViva t={t} id="amigo-m" d={ovalo(x1 - 6, y1 - 4, 40, 34)} caja={[x1 - 40, y1 - 40, 80, 80]} color="#DCE2F2" dibuja={1} rayado={false} />
      {/* dedos abiertos: pide */}
      <Trazo t={t} d={`M${x1 - 30} ${y1 - 22} l-14 -14 M${x1 - 36} ${y1 - 2} l-20 -2 M${x1 - 30} ${y1 + 16} l-14 12`} ancho={6} />
    </g>
  );
}

function Globo({ t, x, y, w, h, p, texto, tam = 54, cola = [0, 0] }) {
  if (p <= 0) return null;
  const d = `${rect(x, y, w, h, 40)} M${x + w * 0.72} ${y + h - 2} L${cola[0]} ${cola[1]} L${x + w * 0.86} ${y + h - 2}`;
  return (
    <g>
      <FormaViva t={t} id={`gl-${x}`} d={d} caja={[x, y, w, h + 60]} color="#FFFFFF" dibuja={clamp01(p * 1.6)} rayado={false} />
      <Letra t={t} x={x + w / 2} y={y + h / 2 + tam * 0.32} tam={tam} p={clamp01(p * 1.6 - 0.6)} ancla="middle" giro={-1}>{texto}</Letra>
    </g>
  );
}

/* goma de borrar: rectángulo rosado que frota, con migas */
function Goma({ t, x, y, p }) {
  if (p <= 0 || p >= 1) return null;
  const fr = Math.sin(t * 46) * 34;
  return (
    <g transform={`translate(${x + fr} ${y + Math.cos(t * 39) * 18}) rotate(-24)`}>
      <path d={rect(-70, -34, 140, 68, 12)} fill="#F2A7B6" stroke={GRAFITO} strokeWidth="6" />
      <path d={rect(-70, -34, 50, 68, 10)} fill="#3F65C9" stroke={GRAFITO} strokeWidth="6" />
    </g>
  );
}
function Migas({ t, x, y, p }) {
  if (p <= 0) return null;
  return (
    <g>
      {Array.from({ length: 14 }, (_, k) => {
        const a = (k * 2.4) % 6.28, r = 40 + ((k * 37) % 120) * p;
        const cx = x + Math.cos(a) * r, cy = y + Math.sin(a) * r * 0.5 + 60 * p * p;
        return <path key={k} d={`M${cx} ${cy} l${8 + (k % 3) * 4} ${3 + (k % 2) * 3}`} stroke="#E89AA9" strokeWidth={7} strokeLinecap="round" opacity={0.9 * (1 - Math.max(0, p - 0.7) / 0.3)} />;
      })}
    </g>
  );
}

/* candado a lápiz sobre el billete (no la puedes usar) */
function Candado({ t, x, y, p }) {
  if (p <= 0) return null;
  const s = 1 + 0.25 * (1 - sale(clamp01(p * 2.5)));
  return (
    <g transform={`translate(${x} ${y}) scale(${s}) rotate(${8 * (1 - clamp01(p * 3))})`}>
      <Trazo t={t} d="M-34 -20 L-34 -52 Q-34 -86 0 -86 Q34 -86 34 -52 L34 -20" p={clamp01(p * 2)} ancho={12} />
      <FormaViva t={t} id="cand" d={rect(-56, -24, 112, 92, 14)} caja={[-56, -24, 112, 92]} color="#F5C84C" dibuja={clamp01(p * 1.5)} />
      <Trazo t={t} d="M0 12 L0 36" p={clamp01(p * 2 - 1)} ancho={10} />
    </g>
  );
}

/* relojito y señal de riesgo (para «la espera» y «el riesgo») */
const Reloj = ({ t, x, y, p }) => (
  <g>
    <FormaViva t={t} id="reloj" d={ovalo(x, y, 62, 62)} caja={[x - 62, y - 62, 124, 124]} color="#CFE3F7" dibuja={p} rayado={false} />
    <Trazo t={t} d={`M${x} ${y} L${x} ${y - 40} M${x} ${y} L${x + 30} ${y + 12}`} p={clamp01(p * 2 - 1)} ancho={8} />
  </g>
);
const Riesgo = ({ t, x, y, p }) => (
  <g>
    <FormaViva t={t} id="riesgo" d={`M${x} ${y - 66} L${x + 70} ${y + 56} L${x - 70} ${y + 56} Z`} caja={[x - 70, y - 66, 140, 122]} color="#F7D66B" dibuja={p} />
    <Trazo t={t} d={`M${x} ${y - 22} L${x} ${y + 18} M${x} ${y + 36} L${x} ${y + 38}`} p={clamp01(p * 2 - 1)} ancho={10} />
  </g>
);

/* ───────── las poses de Toby a lo largo del video (pose a pose del motor) ───────── */
const CLAVES_A = [
  [0, "muestra"],
  [W(1, "viernes", 0.5), "piensa", { d: 0.34 }],
  [S(2) + 0.25, "hombros", { d: 0.3 }],
  [W(3, "adiós", 0.3), "sorpresa", { d: 0.22, anticipa: 0.2, pasa: 0.12 }],
  [S(4) + 0.1, "cruzado", { d: 0.3 }],
  [W(4, "Pero", 0.3), "senala", { d: 0.26, anticipa: 0.18 }],
];
const CARAS_A = [[0, "picaro"], [W(1, "viernes", 0.4), "piensa"], [S(2) + 0.2, "preocupado"], [W(3, "adiós", 0.2), "sorpresa"], [S(4), "molesto"], [W(4, "Pero", 0.2), "picaro"]];
const CLAVES_B = [
  [S(5) - 0.4, "agacha", { d: 0.01 }],
  [W(5, "Felicidades", 0.35) - 0.1, "salta", { d: 0.2, anticipa: 0.2 }],
  [W(5, "Felicidades", 0.35) + 0.2, "celebra", { d: 0.24, anticipa: 0.05, pasa: 0.14 }],
  [S(6) + 0.15, "muestra", { d: 0.34 }],
  [S(7) + 0.1, "escribe", { d: 0.3 }],
  [W(7, "tasa", 0.2), "senala", { d: 0.26 }],
];
const CARAS_B = [[0, "feliz"], [S(6), "picaro"], [S(7), "piensa"], [W(7, "tasa", 0.1), "picaro"]];
const CLAVES_C = [
  [S(8) - 0.4, "senala", { d: 0.01 }],
  [S(8) + 0.4, "saluda", { d: 0.3 }],
];

const CLAVES_AM = [
  [0, "muestra"],
  [W(1, "Te", 0.2), "saluda", { d: 0.26 }],
  [S(2) + 0.3, "parado", { d: 0.3 }],
  [W(3, "olvida", 0.3), "hombros", { d: 0.26 }],
  [W(4, "once", 0.4), "sorpresa", { d: 0.22, anticipa: 0.2 }],
];
const CARAS_AM = [[0, "picaro"], [W(1, "Te", 0.1), "feliz"], [S(2) + 0.2, "neutral"], [W(3, "olvida", 0.2), "picaro"], [W(4, "once", 0.3), "sorpresa"]];
const CLAVES_AM_C = [[0, "parado"], [W(8, "amigo", 0.2), "hombros", { d: 0.3 }], [W(8, "viernes", 0.2), "saluda", { d: 0.26 }]];

/* Toby con la vida del motor: 12 dibujos por segundo, respira, parpadea, la cola sigue */
function TobyVivo({ t, claves, caras, x, y, esc, dibuja = 1, habla = [], id, extra = {}, piel, espejo = false, semilla = 0.7 }) {
  const tq = aDos(t);
  const pose = poseEn(tq, claves, POSES);
  const { respira, parpadea } = vida(tq, semilla);
  /* acción secundaria: la cola menea siempre; al saludar, la mano oscila */
  pose.cola += 9 * Math.sin(tq * 7);
  if (extra.saluda) pose.cD += 22 * Math.sin(tq * 11) * clamp01((tq - extra.saluda) / 0.3);
  const cara = vigente(tq, caras, "picaro");
  const boca = habla.length ? bocaDe(tq, habla, undefined) : undefined;
  const [sx, sy] = extra.impacto ? estira(tq, extra.impacto, 0.2) : [1, 1];
  return (
    <g transform={`translate(${x} ${y}) scale(${sx} ${sy}) translate(${-x} ${-y})`}>
      <Toby t={tq} id={id} x={x} y={y} esc={esc} piel={piel} espejo={espejo} pose={pose} cara={cara} boca={boca && boca !== "cerrada" ? boca : undefined} parpadea={parpadea} respira={respira} dibuja={dibuja} />
    </g>
  );
}

/* ═════════════ plano 1 · la deuda ═════════════ */
function Deuda({ t }) {
  const cam = camara(t, [[0, 1.08, 560, 860], [S(2), 1.02, 540, 900], [W(3, "adiós", 0.3), 1.12, 600, 800, "corte"], [S(4), 1.05, 540, 880], [E(4), 1.0, 540, 930]]);
  const bil = 0.72 + 0.28 * rampa(t, 0, 0.45); // ya se está dibujando en el cuadro 0 (gancho, R16)
  const borra = rampa(t, W(3, "olvida", 0.2), (W(3, "billete", 0.9) - W(3, "olvida", 0.2)));
  const once = rampa(t, W(4, "devuelves", 0.1), 0.75);
  const lapizX = once > 0 && once < 1 ? 300 + 440 * once : null;
  const lapizY = 660;
  return (
    <Plano t={t} cam={cam} mesa={<Escritorio t={t} />}
      hoja={
        <Hoja x={HX} y={HY} w={1100} h={1880} giro={-0.6} celdaAzul={CELDA_AZUL} brillo={0.3 + 0.2 * Math.sin(t * 3)}>
          <Svg>
            {/* calendario: de hoy al viernes */}
            {t > S(2) - 0.1 && ["L", "M", "M", "J", "V"].map((d, k) => {
              const p = rampa(t, S(2) - 0.1 + k * 0.09, 0.35);
              const x = 130 + k * 166;
              const tacha = rampa(t, W(2, "viernes", 0.2) + k * 0.12, 0.2);
              return (
                <g key={k}>
                  <FormaViva t={t} id={`dia${k}`} d={rect(x, 360, 140, 120, 14)} caja={[x, 360, 140, 120]} color={k === 4 ? "#CFE3F7" : "#FFFFFF"} dibuja={p} rayado={k === 4} />
                  <Letra t={t} x={x + 70} y={445} tam={70} p={clamp01(p * 2 - 0.8)} ancla="middle" giro={0}>{d}</Letra>
                  {k < 4 && <Trazo t={t} d={`M${x + 22} ${382} L${x + 118} ${460} M${x + 118} ${382} L${x + 22} ${460}`} p={tacha} color={ROJO} ancho={8} />}
                </g>
              );
            })}
            <Billete t={t} x={350} y={540} esc={1.12} dibuja={bil} borra={borra} />
            <Goma t={t} x={560} y={640} p={borra} />
            <Migas t={t} x={560} y={690} p={rampa(t, W(3, "olvida", 0.4), 1.4)} />
            <Candado t={t} x={740} y={590} p={rampa(t, W(2, "plata", 0.2), 0.5) * (1 - rampa(t, W(3, "olvida", 0), 0.2))} />
            {/* «adiós» escrito chiquito donde estaba el billete */}
            <Letra t={t} x={560} y={660} tam={72} p={rampa(t, W(3, "adiós", 0.2), 0.45) * (1 - rampa(t, S(4) - 0.1, 0.15))} ancla="middle" color={ROJO} giro={-8}>¿adiós?</Letra>
            {/* 11.000 */}
            <Letra t={t} x={250} y={680} tam={180} p={once} color={BOLI} giro={-3}>$11.000</Letra>
            <Trazo t={t} d={circuloMano(510, 625, 290, 105)} p={rampa(t, W(4, "mil", 0.6), 0.4)} color={ROJO} ancho={8} />
            {/* el gancho: en el cuadro 0 el amigo ya está pidiendo (R16) */}
            <Globo t={t} x={470} y={300} w={440} h={128} p={(0.9 + 0.1 * rampa(t, 0, 0.15)) * (1 - rampa(t, W(1, "Te", 0.1) - 0.12, 0.1))} texto="¿me prestas 10.000?" tam={54} cola={[800, 700]} />
            <Globo t={t} x={470} y={300} w={440} h={128} p={rampa(t, W(1, "Te", 0.1) - 0.05, 0.4) * (1 - rampa(t, S(2) - 0.2, 0.1))} texto="te los pago el viernes" tam={50} cola={[800, 700]} />
            <TobyVivo t={t} id="am" piel={PIEL_AMIGO} espejo semilla={2.1} claves={CLAVES_AM} caras={CARAS_AM} x={790} y={1210} esc={0.92} dibuja={0.9 + rampa(t, 0, 0.3) * 0.1} habla={HABLA_AMIGO.filter((p) => p.ini < S(2))} />
            <TobyVivo t={t} id="ta" claves={CLAVES_A} caras={CARAS_A} x={270} y={1210} esc={0.98} dibuja={0.9 + rampa(t, 0, 0.3) * 0.1} habla={HABLA_TOBY} />
          </Svg>
        </Hoja>
      }
      frente={<>{lapizX ? <Lapiz x={lapizX} y={lapizY + 10 * Math.sin(t * 30)} /> : null}<Frente t={t} /></>}
      luz={{ foco: [360, 420] }} />
  );
}

/* ═════════════ plano 2 · ¡Felicidades! el interés ═════════════ */
function Interes({ t }) {
  const tF = W(5, "Felicidades", 0.35);
  const cam = camara(t, [[S(5) - 0.4, 1.0, 540, 880], [tF - 0.05, 1.0, 540, 880], [tF + 0.12, 1.12, 560, 800, "corte"], [S(6), 1.05, 540, 860], [S(7), 1.03, 520, 880], [E(7), 1.05, 500, 900]]);
  const golpe = pulso(t, tF, 0.25);
  const mas = rampa(t, S(5) - 0.15, 0.55);
  /* Toby grande al centro en el «¡Felicidades!» y luego se aparta en arco a la derecha (arcos, R08) */
  const salto = rampa(t, tF - 0.3, 0.42), va = rampa(t, S(6) - 0.15, 0.55);
  const [x1, y1] = arco(salto, [270, 1210], [540, 1190], 260);
  const [tbX, tbY] = va > 0 ? arco(va, [540, 1190], [200, 1240], 120) : [x1, y1];
  const tbE = lerp(0.98, 0.7, entraSale(va));
  const pop = sale(rampa(t, tF - 0.08, 0.28));
  return (
    <Plano t={t} cam={{ ...cam, x: cam.x + golpe * 10 * Math.sin(t * 90), y: cam.y + golpe * 8 }} mesa={<Escritorio t={t} />}
      hoja={
        <Hoja x={HX} y={HY} w={1100} h={1880} giro={0.5} celdaAzul={CELDA_AZUL} brillo={0.3 + golpe}>
          <Svg>
            <g transform={`translate(560 470) scale(${lerp(1.7, 1, pop)}) translate(-560 -470)`} opacity={clamp01(pop * 3)}><Letra t={t} x={560} y={520} tam={210} p={1} ancla="middle" color={GRAFITO} giro={-4}>+1.000</Letra></g>
            <path d={`M310 470 Q560 440 830 468 L834 545 Q560 560 312 548 Z`} fill={AMARILLO} opacity={0.7 * rampa(t, tF, 0.3)} style={{ mixBlendMode: "multiply" }} />
            {/* las dos partes */}
            <Trazo t={t} d={flechaMano(460, 580, 290, 610, 50)} p={rampa(t, W(6, "espera", 0.1) - 0.15, 0.35)} ancho={8} />
            <Trazo t={t} d={flechaMano(660, 580, 790, 610, -50)} p={rampa(t, W(6, "riesgo", 0.1) - 0.15, 0.35)} ancho={8} />
            <Reloj t={t} x={250} y={680} p={rampa(t, W(6, "espera", 0.2), 0.45)} />
            <Letra t={t} x={250} y={800} tam={64} p={rampa(t, W(6, "espera", 0.3), 0.4)} ancla="middle">la espera</Letra>
            <Riesgo t={t} x={780} y={670} p={rampa(t, W(6, "riesgo", 0.2), 0.45)} />
            <Letra t={t} x={780} y={800} tam={64} p={rampa(t, W(6, "riesgo", 0.3), 0.4)} ancla="middle">el riesgo</Letra>
            {/* la tasa */}
            <Letra t={t} x={390} y={990} tam={54} p={rampa(t, W(7, "diez", 0.1) - 0.1, 0.7)} color={BOLI} giro={-2}>1.000 ÷ 10.000 = 10 %</Letra>
            <path d={`M380 1032 Q600 1020 880 1034 L882 1090 Q600 1102 382 1092 Z`} fill={AMARILLO} opacity={0.75 * rampa(t, W(7, "tasa", 0.1), 0.3)} style={{ mixBlendMode: "multiply" }} />
            <Letra t={t} x={390} y={1078} tam={58} p={rampa(t, W(7, "tasa", 0.1), 0.6)} giro={-2}>tasa de interés semanal</Letra>
            <TobyVivo t={t} id="tb" claves={CLAVES_B} caras={CARAS_B} x={tbX} y={tbY} esc={tbE} dibuja={1} extra={{ impacto: tF + 0.12 }} />
          </Svg>
          {/* el sello estampa la palabra (exageración en el momento clave, R08) */}
          <SelloTinta p={rampa(t, tF, 0.4)} x={760} y={300} texto="INTERÉS" color={ROJO} giro={-9} tam={70} />
        </Hoja>
      }
      luz={{ foco: [400, 460], fuerza: 1 + golpe * 0.8 }} />
  );
}

/* ═════════════ plano 3 · mándaselo: los dos otra vez, como al principio ═════════════ */
function Cierre({ t }) {
  const cam = camara(t, [[S(8) - 0.4, 1.05, 540, 900], [E(8), 1.0, 540, 920]]);
  return (
    <Plano t={t} cam={cam} mesa={<Escritorio t={t} />}
      hoja={
        <Hoja x={HX} y={HY} w={1100} h={1880} giro={-0.4} celdaAzul={CELDA_AZUL} brillo={0.4}>
          <Svg>
            <Letra t={t} x={540} y={470} tam={86} p={rampa(t, W(8, "dice", 0.2), 0.6)} ancla="middle" giro={-3}>«el viernes te pago»</Letra>
            <Trazo t={t} d={flechaMano(700, 520, 800, 690, -40)} p={rampa(t, W(8, "amigo", 0.2), 0.35)} ancho={8} color={ROJO} />
            <TobyVivo t={t} id="amc" piel={PIEL_AMIGO} espejo semilla={2.1} claves={CLAVES_AM_C} caras={[[0, "neutral"], [W(8, "amigo", 0.2), "preocupado"], [W(8, "viernes", 0.1), "feliz"]]} x={790} y={1210} esc={0.92} habla={HABLA_AMIGO.filter((p) => p.ini > S(8))} />
            <TobyVivo t={t} id="tc" claves={CLAVES_C} caras={[[0, "picaro"]]} x={270} y={1210} esc={0.98} extra={{ saluda: S(8) + 0.4 }} />
          </Svg>
        </Hoja>
      }
      luz={{ foco: [520, 600] }} />
  );
}

/* ═════════════ plano 4 · el logo, y nada más (R01) ═════════════ */
function Logo({ t }) {
  const tC = E(8) + 0.22;
  const celda = [HX + CELDA_AZUL[0] * CELDA + CELDA / 2, HY + CELDA_AZUL[1] * CELDA + CELDA / 2];
  return (
    <Plano t={t} cam={{ s: 1.0 + 0.02 * rampa(t, tC, 2), x: 540, y: 900 }} mesa={<Escritorio t={t} />}
      hoja={
        <Hoja x={HX} y={HY} w={1100} h={1880} giro={0.3} celdaAzul={t < tC ? CELDA_AZUL : null} brillo={0.5}>
          <div style={{ position: "absolute", left: -HX, top: -HY, width: 1080, height: 1920 }}>
            <FirmaPlanck p={rampa(t, tC, 1.5)} desde={celda} x={540} y={820} ancho={640} />
          </div>
        </Hoja>
      }
      luz={{ foco: [540, 820] }} />
  );
}

const Frente = ({ t }) => (
  <div style={{ position: "absolute", inset: 0, filter: "blur(7px)", opacity: 0.95 }}>
    <Lapiz x={1040} y={1780} giro={-150} esc={1.5} />
  </div>
);
const pinta = (pl, t) => (pl.id === "deuda" ? <Deuda t={t} /> : pl.id === "interes" ? <Interes t={t} /> : pl.id === "cierre" ? <Cierre t={t} /> : <Logo t={t} />);

/* sonido: cada acción suena, por debajo de la voz (R10) */
const SFX = [
  { t: 0.02, f: "c-lapiz", vol: 0.5 },
  { t: W(1, "pide", 0.1) - 0.15, f: "p-whoosh-corto", vol: 0.35 },
  { t: W(1, "Te", 0.2), f: "p-pop", vol: 0.35 },
  { t: S(2) - 0.1, f: "c-lapiz", vol: 0.4 },
  { t: W(2, "viernes", 0.2), f: "c-tacha", vol: 0.4 },
  { t: W(2, "plata", 0.2), f: "p-caja", vol: 0.35 },
  { t: W(3, "olvida", 0.2), f: "c-tacha", vol: 0.5 },
  { t: W(3, "adiós", 0.3), f: "p-error", vol: 0.3 },
  { t: W(4, "devuelves", 0.1), f: "c-lapiz", vol: 0.5 },
  { t: W(4, "mil", 0.6), f: "c-resalta", vol: 0.4 },
  { t: S(5) - 0.42, f: "c-hoja", vol: 0.22 },
  { t: W(5, "Felicidades", 0.35), f: "c-sello", vol: 0.25 },
  { t: W(5, "Felicidades", 0.35), f: "p-brillo", vol: 0.15 },
  { t: W(6, "espera", 0.1) - 0.15, f: "c-lapiz", vol: 0.35 },
  { t: W(6, "riesgo", 0.1) - 0.15, f: "c-lapiz", vol: 0.35 },
  { t: W(7, "diez", 0.1) - 0.1, f: "c-lapiz", vol: 0.45 },
  { t: W(7, "tasa", 0.1), f: "c-resalta", vol: 0.45 },
  { t: S(8) - 0.4, f: "c-hoja", vol: 0.22 },
  { t: E(8) + 0.25, f: "c-hoja", vol: 0.22 },
  { t: E(8) + 0.9, f: "c-firma", vol: 0.17 },
];

export function PatronInteres({ sinSonido = false, zonas = false }) {
  const t = useCurrentFrame() / FPS;
  return (
    <ReelCuaderno T={T} planos={PLANOS} pinta={pinta} sfx={SFX} sinSonido={sinSonido} zonas={zonas} subY={1430}
      volMusica={volumenPiano(T, { base: 0.34, baja: 0.22, silencios: [[W(5, "Felicidades", 0.35) - 0.5, W(5, "Felicidades", 0.35) + 0.05]] })}
      encima={() => <FiltrosVivos />} />
  );
}
