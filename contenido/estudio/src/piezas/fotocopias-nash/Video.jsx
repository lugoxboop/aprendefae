/*
 * fotocopias-nash · «¿Por qué las dos cobran lo mismo?» — piel «Cuaderno vivo». Voz: Javier.
 * Formato «Felicidades, has creado X»: problema (dos fotocopiadoras a 200) → pasos (si una baja a
 * 150 se lleva la fila; la otra baja para no quedarse sola; las dos ganan menos) → «¡Felicidades!
 * Has creado el dilema del prisionero» → partes (la tabla de pagos: a cada una le conviene bajar,
 * juntas quedan peor; Nash, Nobel 1994). Cierre: solo el logo planck (R01).
 */
import { useCurrentFrame } from "remotion";
import { camara } from "../../comun/base.jsx";
import { ReelCuaderno, volumenPiano, Plano, Escritorio, Hoja, SelloTinta, circuloMano, flechaMano, AMARILLO, ROJO, BOLI } from "../../comun/cuaderno.jsx";
import { FiltrosVivos, FormaViva, Trazo, Letra, PIEL_AMIGO, crearTiempo, rampa, clamp01, lerp, sale, pulso, arco, entraSale, aDos, rebote } from "../../pieles/cuaderno-vivo/index.js";
import { HX, HY, CELDA_AZUL, Svg, rect, ovalo, TobyVivo, Frente, Logo } from "../../pieles/cuaderno-vivo/escena.jsx";
import DATOS from "./tiempos.js";

export const T = crearTiempo(DATOS, { extra: [0, 0.1, 0.1, 0.2, 0.35, 0.15, 0.15, 0.6], cola: 2.1, recorta: true, ritmo: 1.12 });
export const DURACION = T.DURACION_S;
const { S, E, W } = T;
const VERDE = "#2E9D5B";

const PLANOS = [
  { id: "calle", desde: 0, entra: "corte" },
  { id: "felicidades", desde: S(5) - 0.42, entra: "hoja" },
  { id: "cierre", desde: S(8) - 0.4, entra: "hoja" },
  { id: "logo", desde: E(8) + 0.15, entra: "hoja" },
];
const escala = (x, y, e) => `translate(${x} ${y}) scale(${e}) translate(${-x} ${-y})`;

/* local de fotocopias: fachada, letrero y tablero de precio que se voltea */
function Local({ t, x, y, p, nombre, color, precio, voltea = 0, id, temblor = 0 }) {
  if (p <= 0) return null;
  const w = 340, h = 400;
  const giro = Math.sin(Math.PI * voltea) * 90;
  const tx = temblor * 8 * Math.sin(t * 70);
  return (
    <g transform={`translate(${tx} 0)`}>
      <FormaViva t={t} id={`${id}-f`} d={rect(x, y, w, h, 10)} caja={[x, y, w, h]} color={color} dibuja={p} />
      <FormaViva t={t} id={`${id}-l`} d={rect(x + 30, y - 70, w - 60, 90, 12)} caja={[x + 30, y - 70, w - 60, 90]} color="#FFFFFF" dibuja={p} rayado={false} />
      <Letra t={t} x={x + w / 2} y={y - 8} tam={56} p={clamp01(p * 2 - 0.6)} ancla="middle" giro={-1}>{nombre}</Letra>
      <path d={rect(x + 40, y + 80, 140, 220, 8)} fill="rgba(255,255,255,.6)" stroke="#2E3038" strokeWidth={5} opacity={clamp01(p * 2 - 1)} />
      <Trazo t={t} d={`M${x + 210} ${y + 300} L${x + 210} ${y + 420} M${x + 340} ${y + 300} L${x + 340} ${y + 420}`} p={clamp01(p * 2 - 1)} ancho={6} />
      {/* tablero del precio (gira sobre su eje vertical al cambiar) */}
      <g transform={`translate(${x + 275} ${y + 190}) scale(${Math.cos((giro * Math.PI) / 180)} 1) translate(${-(x + 275)} ${-(y + 190)})`}>
        <path d={rect(x + 200, y + 120, 150, 140, 12)} fill="#FFFFFF" stroke="#2E3038" strokeWidth={6} opacity={clamp01(p * 2 - 1)} />
        <Letra t={t} x={x + 275} y={y + 214} tam={70} p={clamp01(p * 2 - 1)} ancla="middle" giro={0} color={voltea > 0.5 ? ROJO : "#2E3038"}>{precio}</Letra>
      </g>
    </g>
  );
}

/* la fila de estudiantes: cabecitas que caminan hacia un local */
function Fila({ t, n, x0, y, haciaX, mezcla, p }) {
  if (p <= 0) return null;
  return (
    <g opacity={p}>
      {Array.from({ length: n }, (_, k) => {
        const base = x0 + (k % 6) * 60 - 150, fila = Math.floor(k / 6);
        const dest = haciaX[k] ?? base;
        const x = lerp(base, dest, sale(clamp01(mezcla * 1.6 - (k % 6) * 0.08)));
        const yy = y + fila * 70 + 6 * Math.sin(aDos(t) * 8 + k);
        const c = ["#F3B8D2", "#9BD3A8", "#CFE3F7", "#F5C84C"][k % 4];
        return (
          <g key={k}>
            <path d={rect(x - 22, yy, 44, 54, 14)} fill={c} stroke="#2E3038" strokeWidth={5} />
            <circle cx={x} cy={yy - 18} r={20} fill="#F7E2BD" stroke="#2E3038" strokeWidth={5} />
          </g>
        );
      })}
    </g>
  );
}

/* ───────── poses ───────── */
const CLAVES_A = [
  [0, "piensa"],
  [S(2), "senala", { d: 0.26 }],
  [W(2, "clientes", 0), "sorpresa", { d: 0.22, anticipa: 0.2 }],
  [S(3), "muestra", { d: 0.3 }],
  [W(4, "menos", 0), "hombros", { d: 0.3 }],
];
const CARAS_A = [[0, "piensa"], [S(2), "picaro"], [W(2, "clientes", 0), "sorpresa"], [S(3), "piensa"], [W(4, "menos", 0), "preocupado"]];
const tF = W(5, "Felicidades", 0.35);
const CLAVES_B = [
  [S(5) - 0.4, "agacha", { d: 0.01 }],
  [tF - 0.1, "salta", { d: 0.2, anticipa: 0.2 }],
  [tF + 0.2, "celebra", { d: 0.24, anticipa: 0.05, pasa: 0.14 }],
  [S(6) + 0.1, "senala", { d: 0.3 }],
  [W(6, "peor", 0), "hombros", { d: 0.3 }],
  [S(7) + 0.1, "muestra", { d: 0.3 }],
];
const CARAS_B = [[0, "feliz"], [S(6), "picaro"], [W(6, "peor", 0), "preocupado"], [S(7), "picaro"]];

/* ═════════ plano 1 · la calle de la U ═════════ */
function Calle({ t }) {
  const cam = camara(t, [[0, 1.04, 540, 820], [S(2), 1.02, 500, 830], [W(2, "clientes", 0), 1.06, 480, 840, "corte"], [S(3), 1.02, 580, 830], [S(4), 1.0, 540, 860], [E(4), 0.98, 540, 880]]);
  const loc = 0.8 + 0.2 * rampa(t, 0, 0.35);
  const bajaA = rampa(t, W(2, "baja", 0), 0.35);
  const bajaB = rampa(t, W(3, "baja", 0), 0.35);
  const vanA = rampa(t, W(2, "clientes", 0) - 0.3, 0.6) * (1 - rampa(t, W(3, "baja", 0) + 0.1, 0.5));
  const vuelven = rampa(t, W(3, "baja", 0) + 0.1, 0.6);
  /* 12 estudiantes: al principio mitad y mitad; luego todos a A; luego otra vez mitad y mitad */
  const mitad = Array.from({ length: 12 }, (_, k) => (k % 6 < 3 ? 160 + (k % 3) * 70 : 700 + (k % 3) * 70));
  const todosA = Array.from({ length: 12 }, (_, k) => 140 + (k % 6) * 50);
  const destino = mitad.map((m, k) => lerp(lerp(m, todosA[k], vanA), m, vuelven * 0));
  const pila = rampa(t, W(4, "menos", 0) - 0.1, 0.5);
  const sola = rampa(t, W(3, "sola", 0) - 0.2, 0.35) * (1 - rampa(t, S(4), 0.2));
  return (
    <Plano t={t} cam={cam} mesa={<Escritorio t={t} />}
      hoja={
        <Hoja x={HX} y={HY} w={1100} h={1880} giro={-0.6} celdaAzul={CELDA_AZUL} brillo={0.3 + 0.2 * Math.sin(t * 3)}>
          <Svg>
            <Letra t={t} x={540} y={250} tam={86} p={rampa(t, 0.1, 0.3) * (1 - rampa(t, S(2), 0.2))} ancla="middle" giro={-4} color={ROJO}>¿por qué 150?</Letra>
            <Local t={t} x={100} y={340} p={loc} nombre="COPIAS A" color="#CFE3F7" precio={bajaA > 0.5 ? "150" : "200"} voltea={bajaA} id="la" temblor={pulso(t, W(2, "baja", 0), 0.3)} />
            <Local t={t} x={620} y={340} p={loc} nombre="COPIAS B" color="#F8DAD6" precio={bajaB > 0.5 ? "150" : "200"} voltea={bajaB} id="lb" temblor={pulso(t, W(3, "baja", 0), 0.3)} />
            <Fila t={t} n={12} x0={540} y={830} haciaX={destino.map((d, k) => lerp(d, mitad[k], vuelven))} mezcla={1} p={rampa(t, 0.3, 0.4)} />
            <Letra t={t} x={760} y={1090} tam={70} p={sola} ancla="middle" giro={6} color={ROJO}>¡no me quedo solo!</Letra>
            {/* la ganancia de cada una, que se encoge */}
            {[[280, "A"], [800, "B"]].map(([cx, k]) => (
              <g key={k} opacity={pila}>
                <Letra t={t} x={cx} y={1060} tam={60} p={pila} ancla="middle" giro={-2}>ganancia</Letra>
                <Letra t={t} x={cx} y={1150} tam={110} p={pila} ancla="middle" giro={-4} color={ROJO}>↓</Letra>
              </g>
            ))}
            <TobyVivo t={t} id="ta" claves={CLAVES_A} caras={CARAS_A} x={540} y={1260} esc={0.78} dibuja={0.9 + rampa(t, 0, 0.3) * 0.1} />
          </Svg>
        </Hoja>
      }
      frente={<Frente />} luz={{ foco: [460, 440] }} />
  );
}

/* ═════════ plano 2 · ¡Felicidades! la tabla y Nash ═════════ */
const CELDAS = [
  ["200", "200", "100", "100"],
  ["200", "150", "20", "150"],
  ["150", "200", "150", "20"],
  ["150", "150", "60", "60"],
];
function Felicidades({ t }) {
  const cam = camara(t, [[S(5) - 0.4, 1.0, 540, 880], [tF - 0.05, 1.0, 540, 880], [tF + 0.12, 1.12, 560, 800, "corte"], [S(6), 1.02, 540, 820], [S(7), 1.02, 540, 840], [E(7), 0.98, 540, 860]]);
  const golpe = pulso(t, tF, 0.25);
  const salto = rampa(t, tF - 0.3, 0.42), va = rampa(t, S(6) - 0.15, 0.55);
  const [x1, y1] = arco(salto, [540, 1260], [440, 1220], 140);
  const [tbX, tbY] = va > 0 ? arco(va, [440, 1220], [190, 1320], 100) : [x1, y1];
  const tbE = lerp(0.88, 0.72, entraSale(va));
  const palabra = rampa(t, tF + 0.05, 0.5) * (1 - rampa(t, S(6) - 0.2, 0.25));
  const tabla = rampa(t, S(6) - 0.15, 0.5) * (1 - rampa(t, S(7) - 0.3, 0.3));
  const conviene = rampa(t, W(6, "conviene", 0), 0.4);
  const juntas = rampa(t, W(6, "juntas", 0) - 0.1, 0.4);
  const nash = rampa(t, S(7) - 0.1, 0.6);
  const medalla = rampa(t, S(7) + 0.1, 0.6);
  /* tabla 2×2: filas = A (200 / 150), columnas = B (200 / 150); en cada celda, ganancia A · B */
  const X0 = 270, Y0 = 380, CW = 330, CH = 220;
  return (
    <Plano t={t} cam={{ ...cam, x: cam.x + golpe * 10 * Math.sin(t * 90), y: cam.y + golpe * 8 }} mesa={<Escritorio t={t} />}
      hoja={
        <Hoja x={HX} y={HY} w={1100} h={1880} giro={0.5} celdaAzul={CELDA_AZUL} brillo={0.3 + golpe}>
          <Svg>
            <g opacity={palabra > 0 ? 1 : 0}>
              <Letra t={t} x={540} y={480} tam={115} p={clamp01(palabra * 1.6)} ancla="middle" color={BOLI} giro={-3}>dilema del</Letra>
              <Letra t={t} x={540} y={615} tam={125} p={clamp01(palabra * 1.6 - 0.4)} ancla="middle" color={BOLI} giro={-2}>prisionero</Letra>
              <path d={`M210 552 Q540 536 870 552 L872 642 Q540 656 212 644 Z`} fill={AMARILLO} opacity={0.7 * clamp01(palabra * 2 - 0.8)} style={{ mixBlendMode: "multiply" }} />
            </g>
            <g opacity={tabla > 0 ? 1 - rampa(t, S(7) - 0.3, 0.3) : 0}>
              <Letra t={t} x={X0 + CW} y={Y0 - 60} tam={58} p={tabla} ancla="middle" giro={-1} color="#5B5D66">ganancia de A · de B</Letra>
              <Trazo t={t} d={`M${X0} ${Y0} L${X0 + 2 * CW} ${Y0} L${X0 + 2 * CW} ${Y0 + 2 * CH} L${X0} ${Y0 + 2 * CH} Z M${X0 + CW} ${Y0} L${X0 + CW} ${Y0 + 2 * CH} M${X0} ${Y0 + CH} L${X0 + 2 * CW} ${Y0 + CH}`} p={tabla} ancho={7} />
              <Letra t={t} x={X0 + CW / 2} y={Y0 - 4} tam={52} p={tabla} ancla="middle" giro={0}>B: 200</Letra>
              <Letra t={t} x={X0 + CW * 1.5} y={Y0 - 4} tam={52} p={tabla} ancla="middle" giro={0}>B: 150</Letra>
              <Letra t={t} x={X0 - 20} y={Y0 + CH / 2 + 16} tam={52} p={tabla} ancla="end" giro={0}>A: 200</Letra>
              <Letra t={t} x={X0 - 20} y={Y0 + CH * 1.5 + 16} tam={52} p={tabla} ancla="end" giro={0}>A: 150</Letra>
              {CELDAS.map(([, , ga, gb], k) => {
                const cx = X0 + (k % 2) * CW + CW / 2, cy = Y0 + Math.floor(k / 2) * CH + CH / 2;
                const pk = rampa(t, S(6) + 0.1 + k * 0.18, 0.3);
                const resalta = k === 3 ? juntas : k === 0 ? juntas : 0;
                return (
                  <g key={k}>
                    {k === 3 && <path d={rect(cx - CW / 2 + 10, cy - CH / 2 + 10, CW - 20, CH - 20, 14)} fill="#F8DAD6" opacity={juntas} />}
                    {k === 0 && <path d={rect(cx - CW / 2 + 10, cy - CH / 2 + 10, CW - 20, CH - 20, 14)} fill="#DDF2E3" opacity={juntas} />}
                    <Letra t={t} x={cx} y={cy + 26} tam={78} p={pk} ancla="middle" giro={-2} color={k === 3 ? ROJO : k === 0 ? VERDE : "#2E3038"}>{ga} · {gb}</Letra>
                    {resalta > 0 && k === 3 && <Trazo t={t} d={circuloMano(cx, cy, 150, 90)} p={juntas} color={ROJO} ancho={8} />}
                  </g>
                );
              })}
              {/* a cada una le conviene bajar: flechas hacia la fila y la columna de 150 */}
              <Trazo t={t} d={flechaMano(X0 + CW / 2, Y0 + CH - 40, X0 + CW / 2, Y0 + CH + 50, 30)} p={conviene} color={BOLI} ancho={8} />
              <Trazo t={t} d={flechaMano(X0 + CW - 40, Y0 + CH / 2, X0 + CW + 50, Y0 + CH / 2, -30)} p={conviene} color={BOLI} ancho={8} />
              <Letra t={t} x={X0 + CW} y={Y0 + 2 * CH + 110} tam={70} p={juntas} ancla="middle" giro={-3} color={ROJO}>juntas, peor</Letra>
            </g>
            <g opacity={nash > 0 ? 1 : 0}>
              <FormaViva t={t} id="medalla" d={ovalo(540, 560, 160, 160)} caja={[380, 400, 320, 320]} color="#F5C84C" dibuja={medalla} />
              <Trazo t={t} d="M460 300 L520 410 M620 300 L560 410" p={medalla} ancho={12} color={BOLI} />
              <Letra t={t} x={540} y={580} tam={70} p={clamp01(medalla * 2 - 0.6)} ancla="middle" giro={-2}>NOBEL</Letra>
              <Letra t={t} x={540} y={650} tam={56} p={clamp01(medalla * 2 - 0.8)} ancla="middle" giro={-2}>1994</Letra>
              <Letra t={t} x={540} y={850} tam={84} p={rampa(t, W(7, "nash", 0) - 0.1, 0.4)} ancla="middle" giro={-3} color={BOLI}>John Nash</Letra>
              <Letra t={t} x={540} y={940} tam={54} p={rampa(t, W(7, "equilibrio", 0) - 0.1, 0.4)} ancla="middle" giro={-2}>equilibrio de Nash</Letra>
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
  const p = rampa(t, S(8) - 0.3, 0.4);
  return (
    <Plano t={t} cam={cam} mesa={<Escritorio t={t} />}
      hoja={
        <Hoja x={HX} y={HY} w={1100} h={1880} giro={-0.4} celdaAzul={CELDA_AZUL} brillo={0.4}>
          <Svg>
            {/* una pila de fotocopias */}
            {[0, 1, 2, 3, 4].map((k) => (
              <path key={k} d={rect(440 + k * 6, 560 - k * 26, 300, 380, 6)} fill="#FFFFFF" stroke="#2E3038" strokeWidth={5} opacity={clamp01(p * 3 - k * 0.3)} transform={`rotate(${(k - 2) * 2} 590 750)`} />
            ))}
            <Letra t={t} x={620} y={470} tam={60} p={clamp01(p * 2 - 1)} ancla="middle" giro={-3}>a 150</Letra>
            <Letra t={t} x={620} y={760} tam={50} p={rampa(t, W(8, "copias", 0), 0.4)} ancla="middle" giro={-2} color={ROJO}>gracias, Nash</Letra>
            <TobyVivo t={t} id="amc" piel={PIEL_AMIGO} espejo semilla={2.1} claves={[[0, "muestra"], [W(8, "copias", 0), "celebra", { d: 0.24 }]]} caras={[[0, "feliz"]]} x={850} y={1220} esc={0.85} />
            <TobyVivo t={t} id="tc" claves={[[S(8) - 0.4, "senala", { d: 0.01 }], [S(8) + 0.4, "saluda", { d: 0.3 }]]} caras={[[0, "picaro"]]} x={240} y={1220} esc={0.9} extra={{ saluda: S(8) + 0.4 }} />
          </Svg>
        </Hoja>
      }
      frente={<Frente />} luz={{ foco: [520, 600] }} />
  );
}

const pinta = (pl, t) => (pl.id === "calle" ? <Calle t={t} /> : pl.id === "felicidades" ? <Felicidades t={t} /> : pl.id === "cierre" ? <Cierre t={t} /> : <Logo t={t} t0={E(8) + 0.2} />);

const SFX = [
  { t: 0.02, f: "p-impresora", vol: 0.25 },
  { t: W(2, "baja", 0), f: "p-tarjeta", vol: 0.3 },
  { t: W(2, "clientes", 0) - 0.3, f: "p-whoosh", vol: 0.25 },
  { t: W(3, "baja", 0), f: "p-tarjeta", vol: 0.3 },
  { t: W(4, "menos", 0) - 0.1, f: "p-error", vol: 0.25 },
  { t: S(5) - 0.42, f: "c-hoja", vol: 0.22 },
  { t: tF, f: "c-sello", vol: 0.25 },
  { t: tF, f: "p-brillo", vol: 0.15 },
  { t: S(6) - 0.15, f: "c-lapiz", vol: 0.4 },
  { t: W(6, "juntas", 0) - 0.1, f: "c-resalta", vol: 0.4 },
  { t: S(7) + 0.1, f: "campana", vol: 0.18 },
  { t: S(8) - 0.4, f: "c-hoja", vol: 0.22 },
  { t: E(8) + 0.15, f: "c-hoja", vol: 0.22 },
  { t: E(8) + 0.95, f: "c-firma", vol: 0.17 },
];

export function FotocopiasNash({ sinSonido = false, zonas = false }) {
  useCurrentFrame();
  return (
    <ReelCuaderno T={T} planos={PLANOS} pinta={pinta} sfx={SFX} sinSonido={sinSonido} zonas={zonas} subY={1430}
      volMusica={volumenPiano(T, { base: 0.34, baja: 0.22, silencios: [[tF - 0.5, tF + 0.05]] })}
      encima={() => <FiltrosVivos />} />
  );
}
