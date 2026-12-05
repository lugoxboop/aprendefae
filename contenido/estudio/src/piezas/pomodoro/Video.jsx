/*
 * pomodoro · «¿3 horas y 2 páginas?» — piel «Cuaderno vivo». Voz: Isabel.
 * Formato «Felicidades, has creado X»: problema (3 horas, 2 páginas, el celular) → pasos
 * (temporizador de 25 min solo estudiando; 5 de descanso; cada 4, descanso largo: la tira de
 * bloques) → «¡Felicidades! Has creado la técnica Pomodoro» → partes (cada bloque es un pomodoro;
 * Cirillo y su temporizador-tomate). Cierre: solo el logo planck (R01).
 */
import { useCurrentFrame } from "remotion";
import { camara } from "../../comun/base.jsx";
import { ReelCuaderno, volumenPiano, Plano, Escritorio, Hoja, SelloTinta, circuloMano, flechaMano, AMARILLO, ROJO, BOLI } from "../../comun/cuaderno.jsx";
import { FiltrosVivos, FormaViva, Trazo, Letra, crearTiempo, rampa, clamp01, lerp, sale, pulso, arco, entraSale, aDos, rebote } from "../../pieles/cuaderno-vivo/index.js";
import { HX, HY, CELDA_AZUL, Svg, rect, ovalo, TobyVivo, Equis, Frente, Logo } from "../../pieles/cuaderno-vivo/escena.jsx";
import DATOS from "./tiempos.js";

export const T = crearTiempo(DATOS, { extra: [0, 0.1, 0.1, 0.2, 0.35, 0.15, 0.15, 0.2], cola: 2.1, recorta: true, ritmo: 1.12 });
export const DURACION = T.DURACION_S;
const { S, E, W } = T;
const VERDE = "#2E9D5B";

const PLANOS = [
  { id: "estudio", desde: 0, entra: "corte" },
  { id: "felicidades", desde: S(5) - 0.42, entra: "hoja" },
  { id: "cierre", desde: S(8) - 0.4, entra: "hoja" },
  { id: "logo", desde: E(8) + 0.15, entra: "hoja" },
];
const escala = (x, y, e) => `translate(${x} ${y}) scale(${e}) translate(${-x} ${-y})`;

/* el temporizador-tomate: `resta` 0..1 es lo que falta (la cuña roja), `texto` en el centro */
function Tomate({ t, x, y, r = 190, p, resta = 1, texto, timbre = 0, id = "tom" }) {
  if (p <= 0) return null;
  const sac = timbre * 10 * Math.sin(t * 80);
  const a = resta * Math.PI * 2;
  const cuna = resta >= 0.999 ? ovalo(x, y + 10, r * 0.72, r * 0.72) : `M${x} ${y + 10} L${x} ${y + 10 - r * 0.72} A${r * 0.72} ${r * 0.72} 0 ${a > Math.PI ? 1 : 0} 1 ${x + Math.sin(a) * r * 0.72} ${y + 10 - Math.cos(a) * r * 0.72} Z`;
  return (
    <g transform={`rotate(${sac} ${x} ${y})`}>
      <FormaViva t={t} id={id} d={`M${x - r} ${y + 10} Q${x - r} ${y - r * 0.95} ${x} ${y - r * 0.95} Q${x + r} ${y - r * 0.95} ${x + r} ${y + 10} Q${x + r} ${y + r * 0.98} ${x} ${y + r * 0.98} Q${x - r} ${y + r * 0.98} ${x - r} ${y + 10} Z`} caja={[x - r, y - r, 2 * r, 2 * r]} color="#E8564B" dibuja={p} />
      <FormaViva t={t} id={`${id}-h`} d={`M${x} ${y - r * 0.9} L${x - 70} ${y - r * 1.12} L${x - 20} ${y - r * 1.02} L${x} ${y - r * 1.25} L${x + 20} ${y - r * 1.02} L${x + 70} ${y - r * 1.12} Z`} caja={[x - 70, y - r * 1.25, 140, r * 0.35]} color="#6DBF73" dibuja={p} />
      <circle cx={x} cy={y + 10} r={r * 0.74} fill="#FFF6E8" stroke="#2E3038" strokeWidth={6} opacity={clamp01(p * 2 - 0.8)} />
      {resta > 0.001 && <path d={cuna} fill="#F8B3AA" opacity={clamp01(p * 2 - 1)} />}
      {texto && <Letra t={t} x={x} y={y + 40} tam={r * 0.48} p={clamp01(p * 2 - 1)} ancla="middle" giro={0}>{texto}</Letra>}
    </g>
  );
}
function Celular({ t, x, y, p, vibra = 0 }) {
  if (p <= 0) return null;
  const v = vibra * 9 * Math.sin(t * 90);
  return (
    <g transform={`translate(${v} 0) rotate(${-12 + v * 0.4} ${x} ${y})`}>
      <FormaViva t={t} id="cel" d={rect(x - 60, y - 110, 120, 220, 22)} caja={[x - 60, y - 110, 120, 220]} color="#3B3F4C" dibuja={p} />
      <path d={rect(x - 46, y - 92, 92, 170, 10)} fill="#BFD4EA" opacity={clamp01(p * 2 - 1)} />
      {vibra > 0.1 && <circle cx={x + 36} cy={y - 84} r={20} fill={ROJO} stroke="#2E3038" strokeWidth={4} />}
      {vibra > 0.1 && <Trazo t={t} d={`M${x - 90} ${y - 40} l-24 -10 M${x - 90} ${y} l-28 0 M${x + 90} ${y - 40} l24 -10 M${x + 90} ${y} l28 0`} p={1} op={vibra} ancho={6} />}
    </g>
  );
}

/* la tira de bloques: 25 · 5 · 25 · 5 · 25 · 5 · 25 · largo */
const BLOQUES = [[25, "est"], [5, "des"], [25, "est"], [5, "des"], [25, "est"], [5, "des"], [25, "est"], [25, "largo"]];
function Tira({ t, x0, y, p, foco = -1 }) {
  let x = x0;
  return (
    <g>
      {BLOQUES.map(([min, tipo], k) => {
        const w = tipo === "des" ? 40 : 104;
        const pk = clamp01(p * BLOQUES.length - k);
        const el = (
          <g key={k} transform={escala(x + w / 2, y + 60, 0.7 + 0.3 * rebote(pk))} opacity={clamp01(pk * 3)}>
            <path d={rect(x, y, w, 120, 12)} fill={tipo === "est" ? "#F8B3AA" : tipo === "largo" ? "#9BD3A8" : "#CFE3F7"} stroke="#2E3038" strokeWidth={foco === k ? 9 : 5} />
            <text x={x + w / 2} y={y + 76} textAnchor="middle" fontFamily="Caveat" fontWeight={700} fontSize={tipo === "des" ? 36 : tipo === "largo" ? 40 : 52} fill="#2E3038">{tipo === "largo" ? "largo" : min}</text>
          </g>
        );
        x += w + 8;
        return el;
      })}
    </g>
  );
}

/* ───────── poses ───────── */
const CLAVES_A = [
  [0, "escribe"],
  [W(1, "paginas", 0), "hombros", { d: 0.3 }],
  [W(2, "celular", 0), "senala", { d: 0.26 }],
  [S(3), "muestra", { d: 0.3 }],
  [W(3, "estudias", 0), "escribe", { d: 0.3 }],
  [W(4, "suena", 0), "sorpresa", { d: 0.22, anticipa: 0.2 }],
  [W(4, "descansas", 0), "celebra", { d: 0.24 }],
  [W(4, "cuatro", 0), "muestra", { d: 0.3 }],
];
const CARAS_A = [[0, "piensa"], [W(1, "paginas", 0), "triste"], [W(2, "celular", 0), "molesto"], [S(3), "picaro"], [W(3, "estudias", 0), "piensa"], [W(4, "suena", 0), "sorpresa"], [W(4, "descansas", 0), "feliz"]];
const tF = W(5, "Felicidades", 0.35);
const CLAVES_B = [
  [S(5) - 0.4, "agacha", { d: 0.01 }],
  [tF - 0.1, "salta", { d: 0.2, anticipa: 0.2 }],
  [tF + 0.2, "celebra", { d: 0.24, anticipa: 0.05, pasa: 0.14 }],
  [S(6) + 0.1, "senala", { d: 0.3 }],
  [S(7) + 0.1, "piensa", { d: 0.3 }],
  [W(7, "tomate", 0), "celebra", { d: 0.24, anticipa: 0.15 }],
];
const CARAS_B = [[0, "feliz"], [S(6), "picaro"], [S(7), "piensa"], [W(7, "tomate", 0), "feliz"]];

/* ═════════ plano 1 · el estudio ═════════ */
function Estudio({ t }) {
  const cam = camara(t, [[0, 1.08, 540, 800], [S(2), 1.04, 540, 820], [S(3), 1.06, 540, 760], [W(4, "suena", 0), 1.1, 540, 740, "corte"], [W(4, "cuatro", 0), 1.0, 540, 840], [E(4), 0.98, 540, 860]]);
  const p0 = 0.8 + 0.2 * rampa(t, 0, 0.35);
  const horas = 1 - rampa(t, S(3) - 0.3, 0.3);
  const vibra = rampa(t, W(2, "celular", 0) - 0.3, 0.2) * (1 - rampa(t, S(3) - 0.2, 0.2)) * (0.6 + 0.4 * Math.abs(Math.sin(t * 8)));
  const tom = rampa(t, W(3, "temporizador", 0) - 0.2, 0.5);
  const t25 = W(3, "veinticinco", 0), tSuena = W(4, "suena", 0);
  const cuenta = clamp01((t - t25) / Math.max(0.5, tSuena - t25));
  const desc = rampa(t, W(4, "descansas", 0), 0.3);
  const mins = Math.ceil(25 * (1 - cuenta));
  const texto = t < t25 - 0.1 ? "" : desc > 0.5 ? "5:00" : `${String(mins).padStart(2, "0")}:00`;
  const tira = rampa(t, W(4, "repites", 0) - 0.3, 1.6);
  const cel = 1 - rampa(t, S(3), 0.3) + rampa(t, W(4, "descansas", 0), 0.3) * (1 - rampa(t, W(4, "cuatro", 0), 0.3));
  return (
    <Plano t={t} cam={cam} mesa={<Escritorio t={t} />}
      hoja={
        <Hoja x={HX} y={HY} w={1100} h={1880} giro={-0.6} celdaAzul={CELDA_AZUL} brillo={0.3 + 0.2 * Math.sin(t * 3)}>
          <Svg>
            {/* el problema: 3 horas, 2 páginas */}
            <g opacity={horas}>
              <Letra t={t} x={300} y={440} tam={190} p={p0} ancla="middle" giro={-4} color={ROJO}>3 h</Letra>
              <Letra t={t} x={760} y={420} tam={110} p={rampa(t, W(1, "dos", 0) - 0.1, 0.35)} ancla="middle" giro={3} color={BOLI}>= 2 págs.</Letra>
              <Trazo t={t} d={circuloMano(760, 385, 220, 90)} p={rampa(t, W(1, "paginas", 0.5), 0.35)} color={ROJO} ancho={8} />
              {[0, 1].map((k) => <path key={k} d={rect(560 + k * 200, 540, 170, 230, 6)} fill="#FFFFFF" stroke="#2E3038" strokeWidth={5} opacity={rampa(t, W(1, "dos", 0) + k * 0.1, 0.3)} transform={`rotate(${k ? 4 : -3} ${640 + k * 200} 650)`} />)}
            </g>
            <Celular t={t} x={820} y={980} p={clamp01(cel) * p0} vibra={vibra} />
            {/* el tomate */}
            <g opacity={tom}>
              <Tomate t={t} x={540} y={520} p={tom} resta={desc > 0.5 ? 0.2 : 1 - cuenta} texto={texto} timbre={pulso(t, tSuena, 0.6)} />
            </g>
            <Letra t={t} x={600} y={830} tam={76} p={rampa(t, W(3, "estudias", 0) - 0.1, 0.35) * (1 - desc)} ancla="middle" giro={-3}>solo estudias</Letra>
            <Letra t={t} x={600} y={830} tam={80} p={desc * (1 - tira)} ancla="middle" giro={-3} color={VERDE}>descanso</Letra>
            {/* la tira */}
            <g transform={`translate(0 ${lerp(60, 0, sale(tira))})`} opacity={clamp01(tira * 4)}>
              <Tira t={t} x0={230} y={740} p={tira} foco={rampa(t, W(4, "largo", 0) - 0.1, 0.2) > 0 ? 7 : -1} />
              <Letra t={t} x={600} y={940} tam={64} p={rampa(t, W(4, "cuatro", 0) - 0.2, 0.4)} ancla="middle" giro={-2}>× 4 rondas</Letra>
              <Trazo t={t} d={circuloMano(875, 800, 90, 90)} p={rampa(t, W(4, "largo", 0) - 0.1, 0.3)} color={VERDE} ancho={8} />
            </g>
            <TobyVivo t={t} id="ta" claves={CLAVES_A} caras={CARAS_A} x={220} y={1260} esc={0.82} dibuja={0.9 + rampa(t, 0, 0.3) * 0.1} />
          </Svg>
        </Hoja>
      }
      frente={<Frente />} luz={{ foco: [460, 440] }} />
  );
}

/* ═════════ plano 2 · ¡Felicidades! ═════════ */
function Felicidades({ t }) {
  const cam = camara(t, [[S(5) - 0.4, 1.0, 540, 880], [tF - 0.05, 1.0, 540, 880], [tF + 0.12, 1.12, 560, 800, "corte"], [S(6), 1.02, 540, 840], [S(7), 1.02, 540, 840], [E(7), 0.98, 540, 860]]);
  const golpe = pulso(t, tF, 0.25);
  const salto = rampa(t, tF - 0.3, 0.42), va = rampa(t, S(6) - 0.15, 0.55);
  const [x1, y1] = arco(salto, [220, 1260], [440, 1220], 140);
  const [tbX, tbY] = va > 0 ? arco(va, [440, 1220], [190, 1320], 100) : [x1, y1];
  const tbE = lerp(0.88, 0.74, entraSale(va));
  const palabra = rampa(t, tF + 0.05, 0.5) * (1 - rampa(t, S(6) - 0.2, 0.25));
  const blq = rampa(t, S(6) - 0.15, 0.5) * (1 - rampa(t, S(7) - 0.3, 0.3));
  const igual = rampa(t, W(6, "pomodoro", 0) - 0.2, 0.4);
  const cir = rampa(t, S(7) - 0.1, 0.6);
  const ital = rampa(t, W(7, "tomate", 0) - 0.2, 0.4);
  return (
    <Plano t={t} cam={{ ...cam, x: cam.x + golpe * 10 * Math.sin(t * 90), y: cam.y + golpe * 8 }} mesa={<Escritorio t={t} />}
      hoja={
        <Hoja x={HX} y={HY} w={1100} h={1880} giro={0.5} celdaAzul={CELDA_AZUL} brillo={0.3 + golpe}>
          <Svg>
            <g opacity={palabra > 0 ? 1 : 0}>
              <Letra t={t} x={540} y={480} tam={115} p={clamp01(palabra * 1.6)} ancla="middle" color={BOLI} giro={-3}>técnica</Letra>
              <Letra t={t} x={540} y={615} tam={130} p={clamp01(palabra * 1.6 - 0.4)} ancla="middle" color={ROJO} giro={-2}>Pomodoro</Letra>
              <path d={`M250 552 Q540 536 830 552 L832 642 Q540 656 252 644 Z`} fill={AMARILLO} opacity={0.7 * clamp01(palabra * 2 - 0.8)} style={{ mixBlendMode: "multiply" }} />
            </g>
            <g opacity={blq > 0 ? 1 - rampa(t, S(7) - 0.3, 0.3) : 0}>
              <g transform={escala(330, 560, 1.6)}><path d={rect(255, 500, 150, 120, 12)} fill="#F8B3AA" stroke="#2E3038" strokeWidth={5} opacity={blq} /><text x={330} y={578} textAnchor="middle" fontFamily="Caveat" fontWeight={700} fontSize={56} fill="#2E3038" opacity={blq}>25 min</text></g>
              <Letra t={t} x={600} y={590} tam={120} p={igual} ancla="middle" giro={-2}>=</Letra>
              <Tomate t={t} x={800} y={560} r={120} p={igual} resta={0} id="t2" />
              <Letra t={t} x={800} y={780} tam={70} p={igual} ancla="middle" giro={-3} color={ROJO}>1 pomodoro</Letra>
            </g>
            <g opacity={cir > 0 ? 1 : 0}>
              <Letra t={t} x={540} y={360} tam={80} p={rampa(t, W(7, "cirillo", 0) - 0.2, 0.4)} ancla="middle" giro={-2} color={BOLI}>Francesco Cirillo</Letra>
              {/* la cocina: el temporizador-tomate sobre un mesón */}
              <path d="M200 860 L880 852 L880 900 L200 906 Z" fill="#C99B5E" stroke="#2E3038" strokeWidth={6} opacity={cir} />
              <Tomate t={t} x={540} y={660} r={170} p={cir} resta={0.7 - 0.7 * rampa(t, S(7), 4)} id="t3" timbre={pulso(t, W(7, "tomate", 0), 0.4)} />
              <Letra t={t} x={540} y={1010} tam={70} p={ital} ancla="middle" giro={-3}>pomodoro = tomate</Letra>
              <Letra t={t} x={540} y={1080} tam={50} p={ital} ancla="middle" giro={-2} color="#5B5D66">(en italiano)</Letra>
            </g>
            <TobyVivo t={t} id="tb" claves={CLAVES_B} caras={CARAS_B} x={tbX} y={tbY} esc={tbE} extra={{ impacto: tF + 0.12 }} />
          </Svg>
          {palabra > 0.01 && <SelloTinta p={rampa(t, tF, 0.4)} x={480} y={318} texto="¡FELICIDADES!" color={ROJO} giro={-7} tam={60} />}
        </Hoja>
      }
      frente={<Frente />} luz={{ foco: [460, 480], fuerza: 1 + golpe * 0.8 }} />
  );
}

/* ═════════ plano 3 · guárdalo ═════════ */
function Cierre({ t }) {
  const cam = camara(t, [[S(8) - 0.4, 1.06, 540, 880], [E(8), 0.96, 540, 910]]);
  const g = rampa(t, W(8, "guardalo", 0) - 0.1, 0.4);
  return (
    <Plano t={t} cam={cam} mesa={<Escritorio t={t} />}
      hoja={
        <Hoja x={HX} y={HY} w={1100} h={1880} giro={-0.4} celdaAzul={CELDA_AZUL} brillo={0.4}>
          <Svg>
            <Tomate t={t} x={700} y={560} r={150} p={rampa(t, S(8) - 0.3, 0.4)} resta={1} texto="25:00" id="t4" />
            <g transform={`translate(0 ${-40 * (1 - sale(g))})`} opacity={g}>
              <FormaViva t={t} id="guarda" d="M260 380 L400 380 L400 580 L330 525 L260 580 Z" caja={[260, 380, 140, 200]} color={AMARILLO} dibuja={1} />
            </g>
            <Letra t={t} x={600} y={860} tam={80} p={rampa(t, W(8, "sesion", 0) - 0.2, 0.4)} ancla="middle" giro={-4} color={BOLI}>¿cuántos aguantas?</Letra>
            <TobyVivo t={t} id="tc" claves={[[S(8) - 0.4, "muestra", { d: 0.01 }], [S(8) + 0.5, "saluda", { d: 0.3 }]]} caras={[[0, "picaro"], [S(8) + 0.5, "feliz"]]} x={260} y={1220} esc={0.92} extra={{ saluda: S(8) + 0.5 }} />
          </Svg>
        </Hoja>
      }
      frente={<Frente />} luz={{ foco: [520, 600] }} />
  );
}

const pinta = (pl, t) => (pl.id === "estudio" ? <Estudio t={t} /> : pl.id === "felicidades" ? <Felicidades t={t} /> : pl.id === "cierre" ? <Cierre t={t} /> : <Logo t={t} t0={E(8) + 0.2} />);

const SFX = [
  { t: 0.02, f: "c-lapiz", vol: 0.4 },
  { t: W(1, "dos", 0) - 0.1, f: "p-pagina", vol: 0.3 },
  { t: W(2, "celular", 0) - 0.3, f: "p-beep", vol: 0.25 },
  { t: W(3, "temporizador", 0) - 0.2, f: "p-pop", vol: 0.35 },
  { t: W(3, "veinticinco", 0), f: "p-tic", vol: 0.3 },
  { t: W(4, "suena", 0), f: "campana", vol: 0.22 },
  { t: W(4, "repites", 0) - 0.3, f: "c-sticker", vol: 0.3 },
  { t: W(4, "largo", 0) - 0.1, f: "c-resalta", vol: 0.35 },
  { t: S(5) - 0.42, f: "c-hoja", vol: 0.22 },
  { t: tF, f: "c-sello", vol: 0.25 },
  { t: tF, f: "p-brillo", vol: 0.15 },
  { t: W(6, "pomodoro", 0) - 0.2, f: "p-pop", vol: 0.3 },
  { t: S(7) - 0.1, f: "c-lapiz", vol: 0.35 },
  { t: W(7, "tomate", 0), f: "ding", vol: 0.2 },
  { t: S(8) - 0.4, f: "c-hoja", vol: 0.22 },
  { t: W(8, "guardalo", 0) - 0.1, f: "p-pop", vol: 0.3 },
  { t: E(8) + 0.15, f: "c-hoja", vol: 0.22 },
  { t: E(8) + 0.95, f: "c-firma", vol: 0.17 },
];

export function Pomodoro({ sinSonido = false, zonas = false }) {
  useCurrentFrame();
  return (
    <ReelCuaderno T={T} planos={PLANOS} pinta={pinta} sfx={SFX} sinSonido={sinSonido} zonas={zonas} subY={1430}
      volMusica={volumenPiano(T, { base: 0.34, baja: 0.22, silencios: [[tF - 0.5, tF + 0.05]] })}
      encima={() => <FiltrosVivos />} />
  );
}
