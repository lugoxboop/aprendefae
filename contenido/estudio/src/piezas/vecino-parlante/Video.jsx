/*
 * vecino-parlante · «¿Quién paga esa fiesta?» — piel «Cuaderno vivo». Voz: Gaby.
 * Formato «Felicidades, has creado X»: problema (música a la 1 a. m.) → pasos (él paga parlante y
 * luz; tú pagas con sueño y con el parcial; el costo cae en ti y él ni lo anota) → «¡Felicidades!
 * Has creado la externalidad negativa» → partes (costo que se pasa sin pagar; también hay
 * positivas: el jardín). El edificio partido en dos es el visual central. Cierre: solo planck (R01).
 */
import { useCurrentFrame } from "remotion";
import { camara } from "../../comun/base.jsx";
import { ReelCuaderno, volumenPiano, Plano, Escritorio, Hoja, SelloTinta, circuloMano, flechaMano, AMARILLO, ROJO, BOLI } from "../../comun/cuaderno.jsx";
import { FiltrosVivos, FormaViva, Trazo, Letra, PIEL_AMIGO, crearTiempo, rampa, clamp01, lerp, sale, pulso, arco, entraSale, aDos } from "../../pieles/cuaderno-vivo/index.js";
import { HX, HY, CELDA_AZUL, Svg, rect, ovalo, Globo, TobyVivo, Chulo, Equis, Frente, Logo } from "../../pieles/cuaderno-vivo/escena.jsx";
import DATOS from "./tiempos.js";

export const T = crearTiempo(DATOS, { extra: [0, 0.1, 0.1, 0.2, 0.35, 0.15, 0.15, 0.2], cola: 2.1, recorta: true, ritmo: 1.12 });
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

/* parlante que vibra; `fuerza` = cuánto suena */
function Parlante({ t, x, y, p, fuerza = 1, esc = 1 }) {
  if (p <= 0) return null;
  const b = 1 + 0.06 * fuerza * Math.abs(Math.sin(aDos(t) * 9));
  return (
    <g transform={escala(x, y, esc * b)}>
      <FormaViva t={t} id="parl" d={rect(x - 80, y - 130, 160, 260, 16)} caja={[x - 80, y - 130, 160, 260]} color="#3B3F4C" dibuja={p} />
      <FormaViva t={t} id="parl-a" d={ovalo(x, y + 40, 56, 56)} caja={[x - 56, y - 16, 112, 112]} color="#8E9BC1" dibuja={p} rayado={false} />
      <FormaViva t={t} id="parl-b" d={ovalo(x, y - 70, 28, 28)} caja={[x - 28, y - 98, 56, 56]} color="#8E9BC1" dibuja={p} rayado={false} />
    </g>
  );
}
/* ondas y notas que atraviesan la pared */
function Ondas({ t, x, y, fuerza, hasta = 1000 }) {
  if (fuerza <= 0) return null;
  return (
    <g opacity={fuerza}>
      {[0, 1, 2, 3].map((k) => {
        const f = ((t * 1.4 + k / 4) % 1);
        const r = 80 + f * (hasta - x);
        return <path key={k} d={`M${x + r * 0.5} ${y - r * 0.55} Q${x + r} ${y} ${x + r * 0.5} ${y + r * 0.55}`} fill="none" stroke={ROJO} strokeWidth={8} strokeLinecap="round" opacity={1 - f} />;
      })}
      {[0, 1, 2].map((k) => {
        const f = ((t * 0.9 + k / 3) % 1);
        return <text key={`n${k}`} x={x + 60 + f * (hasta - x - 60)} y={y - 120 + 40 * Math.sin(f * 9 + k)} fontFamily="Caveat" fontSize={90} fill="#2E3038" opacity={1 - f}>♪</text>;
      })}
    </g>
  );
}
function Cama({ t, x, y, p }) {
  if (p <= 0) return null;
  return (
    <g>
      <FormaViva t={t} id="cama" d={rect(x, y, 340, 120, 14)} caja={[x, y, 340, 120]} color="#CFE3F7" dibuja={p} />
      <FormaViva t={t} id="almo" d={rect(x + 20, y - 46, 120, 60, 24)} caja={[x + 20, y - 46, 120, 60]} color="#FFFFFF" dibuja={p} rayado={false} />
      <Trazo t={t} d={`M${x + 10} ${y + 120} L${x + 10} ${y + 170} M${x + 330} ${y + 120} L${x + 332} ${y + 170}`} p={p} ancho={7} />
    </g>
  );
}
function Reloj({ t, x, y, p }) {
  if (p <= 0) return null;
  return (
    <g>
      <FormaViva t={t} id="rel" d={rect(x - 110, y - 50, 220, 100, 18)} caja={[x - 110, y - 50, 220, 100]} color="#2E3038" dibuja={p} rayado={false} />
      <text x={x} y={y + 26} textAnchor="middle" fontFamily="Sora" fontWeight={800} fontSize={66} fill={ROJO} opacity={clamp01(p * 2 - 1) * (Math.floor(t * 2) % 2 ? 1 : 0.7)}>1:00</text>
    </g>
  );
}

/* ───────── poses ───────── */
const CLAVES_A = [
  [0, "cruzado"],
  [W(1, "fiesta", 0), "piensa", { d: 0.3 }],
  [S(3), "hombros", { d: 0.3 }],
  [W(3, "parcial", 0), "sorpresa", { d: 0.22, anticipa: 0.2 }],
  [S(4), "senala", { d: 0.26 }],
];
const CARAS_A = [[0, "molesto"], [W(1, "fiesta", 0), "piensa"], [S(3), "triste"], [W(3, "parcial", 0), "sorpresa"], [S(4), "molesto"]];
const CLAVES_V = [[0, "celebra"], [S(2), "muestra", { d: 0.3 }], [W(4, "cuenta", 0), "hombros", { d: 0.3 }]];
const CARAS_V = [[0, "feliz"], [S(2), "picaro"], [W(4, "cuenta", 0), "neutral"]];
const tF = W(5, "Felicidades", 0.35);
const CLAVES_B = [
  [S(5) - 0.4, "agacha", { d: 0.01 }],
  [tF - 0.1, "salta", { d: 0.2, anticipa: 0.2 }],
  [tF + 0.2, "celebra", { d: 0.24, anticipa: 0.05, pasa: 0.14 }],
  [S(6) + 0.1, "senala", { d: 0.3 }],
  [S(7) + 0.1, "muestra", { d: 0.3 }],
  [W(7, "gratis", 0), "celebra", { d: 0.24, anticipa: 0.15 }],
];
const CARAS_B = [[0, "feliz"], [S(6), "molesto"], [S(7), "feliz"]];

/* ═════════ plano 1 · el edificio ═════════ */
function Edificio({ t }) {
  const cam = camara(t, [[0, 1.04, 540, 800], [S(2), 1.04, 530, 790], [S(3), 1.04, 550, 790], [W(3, "parcial", 0), 1.08, 560, 820, "corte"], [S(4), 1.0, 540, 860], [E(4), 0.98, 540, 880]]);
  const p0 = 0.82 + 0.18 * rampa(t, 0, 0.35);
  const fuerza = 1 - 0.6 * rampa(t, S(4), 0.4);
  const reciboV = rampa(t, W(2, "parlante", 0) - 0.2, 0.4), luz = rampa(t, W(2, "luz", 0) - 0.1, 0.3);
  const sueno = rampa(t, W(3, "sueno", 0) - 0.2, 0.4), parcial = rampa(t, W(3, "parcial", 0) - 0.2, 0.4);
  const costo = rampa(t, W(4, "costo", 0) - 0.1, 0.5);
  const nada = rampa(t, W(4, "cuenta", 0) - 0.1, 0.35);
  const temb = pulso(t, 0.1, 0.5) + 0.25 * Math.abs(Math.sin(aDos(t) * 9)) * fuerza;
  return (
    <Plano t={t} cam={{ ...cam, x: cam.x + temb * 5 * Math.sin(t * 70) }} mesa={<Escritorio t={t} />}
      hoja={
        <Hoja x={HX} y={HY} w={1100} h={1880} giro={-0.6} celdaAzul={CELDA_AZUL} brillo={0.3 + 0.2 * Math.sin(t * 3)}>
          <Svg>
            {/* los dos apartamentos y la pared */}
            <FormaViva t={t} id="apA" d={rect(90, 260, 440, 860, 8)} caja={[90, 260, 440, 860]} color="#F3E0C0" dibuja={p0} rayado={false} />
            <FormaViva t={t} id="apB" d={rect(550, 260, 440, 860, 8)} caja={[550, 260, 440, 860]} color="#DCE2F2" dibuja={p0} rayado={false} />
            <Letra t={t} x={310} y={320} tam={52} p={p0} ancla="middle" giro={-2} color="#5B5D66">vecino</Letra>
            <Letra t={t} x={770} y={320} tam={52} p={p0} ancla="middle" giro={-2} color="#5B5D66">tú</Letra>
            <Reloj t={t} x={810} y={420} p={p0} />
            <Parlante t={t} x={200} y={820} p={p0} fuerza={fuerza} esc={0.9} />
            <Ondas t={t} x={240} y={760} fuerza={fuerza} hasta={980} />
            <Cama t={t} x={600} y={900} p={p0} />
            {/* lo que paga el vecino */}
            <g opacity={reciboV}>
              <path d={rect(110, 390, 400, 260, 10)} fill="#FFFFFF" stroke="#2E3038" strokeWidth={6} />
              <Letra t={t} x={130} y={470} tam={66} p={reciboV} giro={0}>parlante</Letra>
              <Chulo t={t} x={450} y={455} p={reciboV} tam={0.55} />
              <Letra t={t} x={130} y={560} tam={66} p={luz} giro={0}>luz</Letra>
              <Chulo t={t} x={450} y={545} p={luz} tam={0.55} />
              <Letra t={t} x={130} y={628} tam={50} p={nada} giro={0} color={ROJO}>tu sueño: $0</Letra>
            </g>
            {/* lo que pagas tú */}
            <g opacity={sueno}>
              <path d={rect(590, 500, 370, 300, 10)} fill="#FFFFFF" stroke="#2E3038" strokeWidth={6} />
              <Letra t={t} x={620} y={580} tam={60} p={sueno} giro={-2}>sueño</Letra>
              <Letra t={t} x={880} y={580} tam={70} p={sueno} ancla="middle" giro={-6} color="#8E9BC1">Zzz</Letra>
              <Equis t={t} x={880} y={560} p={rampa(t, W(3, "sueno", 0.4) + 0.1, 0.25)} tam={0.6} />
              <Letra t={t} x={620} y={700} tam={60} p={parcial} giro={-2}>parcial</Letra>
              <Letra t={t} x={880} y={710} tam={90} p={parcial} ancla="middle" giro={-6} color={ROJO}>2,1</Letra>
            </g>
            <Trazo t={t} d={flechaMano(470, 690, 600, 760, -40)} p={costo} color={ROJO} ancho={12} />
            <Letra t={t} x={540} y={1210} tam={90} p={costo} ancla="middle" giro={-4} color={ROJO}>el costo cae en ti</Letra>
            <TobyVivo t={t} id="vec" piel={PIEL_AMIGO} semilla={2.1} claves={CLAVES_V} caras={CARAS_V} x={330} y={1100} esc={0.62} />
            <TobyVivo t={t} id="ta" claves={CLAVES_A} caras={CARAS_A} x={840} y={1100} esc={0.62} espejo />
          </Svg>
        </Hoja>
      }
      frente={<Frente />} luz={{ foco: [460, 420] }} />
  );
}

/* ═════════ plano 2 · ¡Felicidades! y el jardín ═════════ */
function Flor({ t, x, y, p, color, k }) {
  if (p <= 0) return null;
  const s = sale(p), meneo = 4 * Math.sin(aDos(t) * 4 + k);
  return (
    <g transform={`rotate(${meneo} ${x} ${y})`}>
      <Trazo t={t} d={`M${x} ${y} Q${x - 10} ${y - 60 * s} ${x} ${y - 120 * s}`} p={1} color={VERDE} ancho={8} />
      {s > 0.6 && [0, 1, 2, 3, 4].map((j) => { const a = (j / 5) * Math.PI * 2; return <circle key={j} cx={x + Math.cos(a) * 26} cy={y - 120 + Math.sin(a) * 26} r={20} fill={color} stroke="#2E3038" strokeWidth={4} />; })}
      {s > 0.6 && <circle cx={x} cy={y - 120} r={16} fill="#F5C84C" stroke="#2E3038" strokeWidth={4} />}
    </g>
  );
}
function Felicidades({ t }) {
  const cam = camara(t, [[S(5) - 0.4, 1.0, 540, 880], [tF - 0.05, 1.0, 540, 880], [tF + 0.12, 1.12, 560, 800, "corte"], [S(6), 1.02, 540, 840], [S(7), 1.02, 540, 840], [E(7), 0.98, 540, 860]]);
  const golpe = pulso(t, tF, 0.25);
  const salto = rampa(t, tF - 0.3, 0.42), va = rampa(t, S(6) - 0.15, 0.55);
  const [x1, y1] = arco(salto, [540, 1240], [440, 1220], 140);
  const [tbX, tbY] = va > 0 ? arco(va, [440, 1220], [190, 1320], 100) : [x1, y1];
  const tbE = lerp(0.9, 0.74, entraSale(va));
  const palabra = rampa(t, tF + 0.05, 0.5) * (1 - rampa(t, S(6) - 0.2, 0.25));
  const def = rampa(t, S(6) - 0.15, 0.45) * (1 - rampa(t, S(7) - 0.3, 0.3));
  const pas = rampa(t, W(6, "otro", 0) - 0.4, 0.6);
  const pos = rampa(t, S(7) - 0.1, 0.5);
  const jardin = rampa(t, W(7, "jardin", 0) - 0.2, 1.2);
  const gratis = rampa(t, W(7, "gratis", 0) - 0.1, 0.4);
  return (
    <Plano t={t} cam={{ ...cam, x: cam.x + golpe * 10 * Math.sin(t * 90), y: cam.y + golpe * 8 }} mesa={<Escritorio t={t} />}
      hoja={
        <Hoja x={HX} y={HY} w={1100} h={1880} giro={0.5} celdaAzul={CELDA_AZUL} brillo={0.3 + golpe}>
          <Svg>
            <g opacity={palabra > 0 ? 1 : 0}>
              <Letra t={t} x={540} y={480} tam={120} p={clamp01(palabra * 1.6)} ancla="middle" color={BOLI} giro={-3}>externalidad</Letra>
              <Letra t={t} x={540} y={615} tam={125} p={clamp01(palabra * 1.6 - 0.4)} ancla="middle" color={ROJO} giro={-2}>negativa</Letra>
              <path d={`M140 412 Q540 396 940 412 L942 500 Q540 514 142 502 Z`} fill={AMARILLO} opacity={0.7 * clamp01(palabra * 2 - 0.8)} style={{ mixBlendMode: "multiply" }} />
            </g>
            {/* la definición: A hace, B paga */}
            <g opacity={def > 0 ? 1 - rampa(t, S(7) - 0.3, 0.3) : 0}>
              <FormaViva t={t} id="dA" d={ovalo(270, 560, 120, 120)} caja={[150, 440, 240, 240]} color="#DCE2F2" dibuja={def} />
              <Letra t={t} x={270} y={585} tam={70} p={def} ancla="middle" giro={-2}>uno</Letra>
              <FormaViva t={t} id="dB" d={ovalo(810, 560, 120, 120)} caja={[690, 440, 240, 240]} color="#F3E0C0" dibuja={pas} />
              <Letra t={t} x={810} y={585} tam={70} p={pas} ancla="middle" giro={-2}>otro</Letra>
              <Trazo t={t} d={flechaMano(400, 540, 680, 540, -70)} p={pas} color={ROJO} ancho={12} />
              <Letra t={t} x={540} y={420} tam={74} p={pas} ancla="middle" giro={-3} color={ROJO}>$ costo</Letra>
              <Letra t={t} x={540} y={800} tam={84} p={rampa(t, W(6, "pagarlo", 0) - 0.2, 0.4)} ancla="middle" giro={-3}>sin pagarlo</Letra>
              <Trazo t={t} d="M330 820 Q540 806 750 822" p={rampa(t, W(6, "pagarlo", 0.4), 0.3)} color={ROJO} ancho={8} />
            </g>
            {/* también hay positivas */}
            <g opacity={pos > 0 ? 1 : 0}>
              <Letra t={t} x={540} y={400} tam={110} p={pos} ancla="middle" giro={-3} color={VERDE}>positivas</Letra>
              <path d={`M200 860 Q540 836 880 860 L880 900 L200 900 Z`} fill="#B98A5E" stroke="#2E3038" strokeWidth={6} opacity={clamp01(jardin * 3)} />
              {[["#F3B8D2", 260], ["#E8706A", 380], ["#CFE3F7", 500], ["#F3B8D2", 620], ["#E8706A", 740], ["#9BB4D9", 840]].map(([c, x], k) => (
                <Flor key={k} t={t} x={x} y={860} p={clamp01(jardin * 1.6 - k * 0.12)} color={c} k={k} />
              ))}
              <Letra t={t} x={620} y={1020} tam={92} p={gratis} ancla="middle" giro={-4} color={VERDE}>gratis para todos</Letra>
            </g>
            <TobyVivo t={t} id="tb" claves={CLAVES_B} caras={CARAS_B} x={tbX} y={tbY} esc={tbE} extra={{ impacto: tF + 0.12 }} />
          </Svg>
          {palabra > 0.01 && <SelloTinta p={rampa(t, tF, 0.4)} x={480} y={290} texto="¡FELICIDADES!" color={ROJO} giro={-7} tam={60} />}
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
            <Parlante t={t} x={700} y={620} p={rampa(t, S(8) - 0.3, 0.4)} fuerza={1} esc={0.85} />
            <Ondas t={t} x={740} y={560} fuerza={0.7} hasta={1000} />
            <Globo t={t} x={170} y={300} w={460} h={160} p={rampa(t, W(8, "parlante", 0) - 0.2, 0.4)} texto="¿bajas eso?" tam={74} cola={[330, 760]} />
            <TobyVivo t={t} id="amc" piel={PIEL_AMIGO} espejo semilla={2.1} claves={[[0, "celebra"], [W(8, "parlante", 0.3), "hombros", { d: 0.3 }]]} caras={[[0, "feliz"], [W(8, "parlante", 0.3), "preocupado"]]} x={820} y={1220} esc={0.88} />
            <TobyVivo t={t} id="tc" claves={[[S(8) - 0.4, "cruzado", { d: 0.01 }], [S(8) + 0.4, "senala", { d: 0.3 }]]} caras={[[0, "molesto"], [W(8, "parlante", 0.5), "picaro"]]} x={260} y={1220} esc={0.92} />
          </Svg>
        </Hoja>
      }
      frente={<Frente />} luz={{ foco: [520, 600] }} />
  );
}

const pinta = (pl, t) => (pl.id === "edificio" ? <Edificio t={t} /> : pl.id === "felicidades" ? <Felicidades t={t} /> : pl.id === "cierre" ? <Cierre t={t} /> : <Logo t={t} t0={E(8) + 0.2} />);

const SFX = [
  { t: 0.02, f: "p-golpe-texto", vol: 0.3 },
  { t: 0.05, f: "lofi", vol: 0.12 },
  { t: W(2, "parlante", 0) - 0.2, f: "c-lapiz", vol: 0.35 },
  { t: W(2, "luz", 0) - 0.1, f: "c-tacha", vol: 0.3 },
  { t: W(3, "sueno", 0) - 0.2, f: "suspiro", vol: 0.25 },
  { t: W(3, "parcial", 0) - 0.2, f: "p-error", vol: 0.25 },
  { t: W(4, "costo", 0) - 0.1, f: "p-whoosh-corto", vol: 0.3 },
  { t: S(5) - 0.42, f: "c-hoja", vol: 0.22 },
  { t: tF, f: "c-sello", vol: 0.25 },
  { t: tF, f: "p-brillo", vol: 0.15 },
  { t: W(6, "otro", 0) - 0.4, f: "c-lapiz", vol: 0.35 },
  { t: W(7, "jardin", 0) - 0.2, f: "p-sube", vol: 0.25 },
  { t: W(7, "gratis", 0) - 0.1, f: "p-brillo", vol: 0.2 },
  { t: S(8) - 0.4, f: "c-hoja", vol: 0.22 },
  { t: E(8) + 0.15, f: "c-hoja", vol: 0.22 },
  { t: E(8) + 0.95, f: "c-firma", vol: 0.17 },
];

export function VecinoParlante({ sinSonido = false, zonas = false }) {
  useCurrentFrame();
  return (
    <ReelCuaderno T={T} planos={PLANOS} pinta={pinta} sfx={SFX} sinSonido={sinSonido} zonas={zonas} subY={1430}
      volMusica={volumenPiano(T, { base: 0.34, baja: 0.22, silencios: [[tF - 0.5, tF + 0.05]] })}
      encima={() => <FiltrosVivos />} />
  );
}
