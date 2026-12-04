/*
 * partida-doble · «¿En qué se te fue la plata?» — piel «Cuaderno vivo». Voz: Juan.
 * Formato «Felicidades, has creado X»: problema (tienes 50.000, compras un libro de 30.000 y
 * anotas «menos 30») → pasos (la plata no desapareció: se volvió libro; se anota dos veces)
 * → «¡Felicidades! Has creado la partida doble» → partes (debe y haber; Pacioli, 1494).
 * Cierre: solo el logo planck (R01).
 */
import { useCurrentFrame } from "remotion";
import { camara } from "../../comun/base.jsx";
import { ReelCuaderno, volumenPiano, Plano, Escritorio, Hoja, SelloTinta, circuloMano, flechaMano, AMARILLO, ROJO, BOLI } from "../../comun/cuaderno.jsx";
import { FiltrosVivos, FormaViva, Trazo, Letra, crearTiempo, rampa, clamp01, lerp, sale, pulso, arco, entraSale, aDos } from "../../pieles/cuaderno-vivo/index.js";
import { HX, HY, CELDA_AZUL, Svg, rect, TobyVivo, Chulo, Frente, Logo } from "../../pieles/cuaderno-vivo/escena.jsx";
import DATOS from "./tiempos.js";

export const T = crearTiempo(DATOS, { extra: [0, 0.1, 0.1, 0.15, 0.35, 0.15, 0.1, 0.2], cola: 2.1, recorta: true, ritmo: 1.12 });
export const DURACION = T.DURACION_S;
const { S, E, W } = T;

const VERDE = "#2E9D5B";
const PLANOS = [
  { id: "cuenta", desde: 0, entra: "corte" },
  { id: "felicidades", desde: S(5) - 0.42, entra: "hoja" },
  { id: "cierre", desde: S(8) - 0.4, entra: "hoja" },
  { id: "logo", desde: E(8) + 0.15, entra: "hoja" },
];

const escala = (x, y, e) => `translate(${x} ${y}) scale(${e}) translate(${-x} ${-y})`;

function Billete({ t, x, y, p, id = "b50", texto = "50.000", esc = 1, op = 1 }) {
  if (p <= 0) return null;
  const w = 330, h = 160;
  return (
    <g transform={escala(x, y, esc)} opacity={op}>
      <FormaViva t={t} id={id} d={rect(x, y, w, h, 14)} caja={[x, y, w, h]} color="#C9A3E6" dibuja={p} />
      <FormaViva t={t} id={`${id}-o`} d={`M${x + 40} ${y + 80} Q${x + 40} ${y + 30} ${x + 90} ${y + 30} Q${x + 140} ${y + 30} ${x + 140} ${y + 80} Q${x + 140} ${y + 130} ${x + 90} ${y + 130} Q${x + 40} ${y + 130} ${x + 40} ${y + 80} Z`} caja={[x + 40, y + 30, 100, 100]} color="#EBDDF6" dibuja={clamp01(p * 1.3 - 0.2)} rayado={false} />
      <Letra t={t} x={x + 150} y={y + 104} tam={64} p={clamp01(p * 2 - 0.9)} giro={-3}>{texto}</Letra>
    </g>
  );
}

function Libro({ t, x, y, p, id = "lib", esc = 1, color = "#E58A74", titulo = "LIBRO", sub = "", brillo = 0 }) {
  if (p <= 0) return null;
  const w = 250, h = 320;
  return (
    <g transform={escala(x + w / 2, y + h / 2, esc)}>
      {brillo > 0 && [0, 1, 2, 3, 4, 5].map((k) => {
        const a = (k / 6) * Math.PI * 2 + 0.3, r0 = 200, r1 = 200 + 50 * brillo;
        return <Trazo key={k} t={t} d={`M${x + w / 2 + Math.cos(a) * r0} ${y + h / 2 + Math.sin(a) * r0} L${x + w / 2 + Math.cos(a) * r1} ${y + h / 2 + Math.sin(a) * r1}`} p={1} op={brillo} color="#E0A100" ancho={9} />;
      })}
      <FormaViva t={t} id={id} d={rect(x, y, w, h, 12)} caja={[x, y, w, h]} color={color} dibuja={p} />
      <Trazo t={t} d={`M${x + 34} ${y + 8} L${x + 34} ${y + h - 8}`} p={clamp01(p * 2 - 0.6)} ancho={6} />
      <Letra t={t} x={x + w / 2 + 16} y={y + 120} tam={52} p={clamp01(p * 2 - 0.9)} ancla="middle" giro={-2}>{titulo}</Letra>
      {sub && <Letra t={t} x={x + w / 2 + 16} y={y + 210} tam={64} p={clamp01(p * 2 - 1)} ancla="middle" giro={-2}>{sub}</Letra>}
    </g>
  );
}

function Edificio({ t, x, y, p }) {
  if (p <= 0) return null;
  return (
    <g>
      <FormaViva t={t} id="edif" d={rect(x, y, 230, 330, 8)} caja={[x, y, 230, 330]} color="#CFE3F7" dibuja={p} />
      {Array.from({ length: 8 }, (_, k) => {
        const cx = x + 40 + (k % 2) * 100, cy = y + 40 + Math.floor(k / 2) * 66;
        return <path key={k} d={rect(cx, cy, 52, 40, 6)} fill="#FFFFFF" stroke="#2E3038" strokeWidth={5} opacity={clamp01(p * 3 - 1.5 - k * 0.1)} />;
      })}
    </g>
  );
}

/* ───────── poses ───────── */
const CLAVES_A = [
  [0, "hombros"],
  [W(1, "cincuenta", 0.3), "muestra", { d: 0.3 }],
  [W(2, "anotas", 0.0), "escribe", { d: 0.3 }],
  [W(3, "desaparecio", 0.2), "sorpresa", { d: 0.22, anticipa: 0.2 }],
  [W(3, "libro", 0.2), "senala", { d: 0.26 }],
  [W(4, "dos", 0), "escribe", { d: 0.3 }],
  [W(4, "libro", 0.5), "senala", { d: 0.26 }],
];
const CARAS_A = [[0, "preocupado"], [W(1, "cincuenta", 0.2), "picaro"], [W(2, "anotas", 0), "piensa"], [W(3, "desaparecio", 0.1), "sorpresa"], [W(3, "libro", 0.1), "feliz"], [W(4, "dos", 0), "piensa"], [W(4, "libro", 0.4), "picaro"]];
const tF = W(5, "Felicidades", 0.35);
const CLAVES_B = [
  [S(5) - 0.4, "agacha", { d: 0.01 }],
  [tF - 0.1, "salta", { d: 0.2, anticipa: 0.2 }],
  [tF + 0.2, "celebra", { d: 0.24, anticipa: 0.05, pasa: 0.14 }],
  [S(6) + 0.1, "muestra", { d: 0.34 }],
  [W(6, "debe", 0), "senala", { d: 0.26 }],
  [S(7) + 0.1, "piensa", { d: 0.3 }],
  [W(7, "empresas", 0.2), "senala", { d: 0.26 }],
];
const CARAS_B = [[0, "feliz"], [S(6), "picaro"], [S(7), "piensa"], [W(7, "empresas", 0.1), "picaro"]];

/* ═════════ plano 1 · ¿en qué se fue? ═════════ */
function Cuenta({ t }) {
  const cam = camara(t, [[0, 1.1, 540, 800], [S(2), 1.04, 560, 860], [W(3, "desaparecio", 0.2), 1.1, 600, 800, "corte"], [S(4), 1.02, 560, 880], [E(4), 0.98, 560, 900]]);
  const bil = 0.8 + 0.2 * rampa(t, 0, 0.35);
  /* gancho: el billete sale volando de un lado a otro y aparece el «¿?» */
  const vuelo = 1 - sale(rampa(t, 0, 0.7));
  const lib = rampa(t, W(2, "libro", 0) - 0.1, 0.5);
  const menos = rampa(t, W(2, "menos", 0) - 0.05, 0.5);
  const duda = rampa(t, W(3, "desaparecio", 0), 0.35);
  const brillo = pulso(t, W(3, "libro", 0.2), 0.8);
  const dos = rampa(t, W(4, "dos", 0), 0.3);
  const l1 = rampa(t, W(4, "sale", 0) - 0.05, 0.5), l2 = rampa(t, W(4, "entra", 0) - 0.05, 0.5);
  return (
    <Plano t={t} cam={cam} mesa={<Escritorio t={t} />}
      hoja={
        <Hoja x={HX} y={HY} w={1100} h={1880} giro={-0.6} celdaAzul={CELDA_AZUL} brillo={0.3 + 0.2 * Math.sin(t * 3)}>
          <Svg>
            <g transform={`translate(${vuelo * 420} ${-vuelo * 120}) rotate(${vuelo * 25 + 3 * Math.sin(aDos(t) * 4)} 300 330)`}>
              <Billete t={t} x={90} y={230} p={bil} esc={1.3} />
            </g>
            <Letra t={t} x={600} y={600} tam={96} p={rampa(t, 0.1, 0.3) * (1 - rampa(t, S(2), 0.2))} ancla="middle" color={ROJO} giro={-6}>¿en qué se fue?</Letra>
            <Libro t={t} x={680} y={190} p={lib} brillo={brillo} esc={lerp(1.45, 1.15, sale(lib))} />
            {/* la plata no desapareció: la flecha del billete al libro */}
            <Trazo t={t} d={flechaMano(540, 330, 650, 330, -50)} p={rampa(t, W(3, "desaparecio", 0.4), 0.4)} color={BOLI} ancho={10} />
            {/* la libreta: primero «−30.000» solo; luego las dos líneas */}
            <g opacity={1 - dos}>
              <Letra t={t} x={470} y={830} tam={130} p={menos} color="#5B5D66" giro={-2}>− 30.000</Letra>
              <Trazo t={t} d={circuloMano(700, 790, 250, 100)} p={duda} color={ROJO} ancho={8} />
              <Letra t={t} x={960} y={720} tam={130} p={duda} color={ROJO} giro={12}>?</Letra>
            </g>
            <Letra t={t} x={460} y={770} tam={100} p={l1} color={ROJO} giro={-2}>sale efectivo</Letra>
            <Letra t={t} x={460} y={890} tam={120} p={clamp01(l1 * 1.4 - 0.3)} color={ROJO} giro={-2}>− 30.000</Letra>
            <Letra t={t} x={460} y={1010} tam={100} p={l2} color={VERDE} giro={-2}>entra libro</Letra>
            <Letra t={t} x={460} y={1130} tam={120} p={clamp01(l2 * 1.4 - 0.3)} color={VERDE} giro={-2}>+ 30.000</Letra>
            <Letra t={t} x={720} y={900} tam={260} p={dos * (1 - l1)} ancla="middle" color={ROJO} giro={-8}>×2</Letra>
            <Chulo t={t} x={930} y={850} p={rampa(t, W(4, "efectivo", 0.6), 0.25)} tam={0.8} />
            <Chulo t={t} x={930} y={1090} p={rampa(t, W(4, "libro", 0.6), 0.25)} tam={0.8} />
            <TobyVivo t={t} id="ta" claves={CLAVES_A} caras={CARAS_A} x={230} y={1220} esc={0.95} dibuja={0.9 + rampa(t, 0, 0.3) * 0.1} />
          </Svg>
        </Hoja>
      }
      frente={<Frente />} luz={{ foco: [380, 420] }} />
  );
}

/* ═════════ plano 2 · ¡Felicidades! debe y haber, Pacioli ═════════ */
function Felicidades({ t }) {
  const cam = camara(t, [[S(5) - 0.4, 1.0, 540, 880], [tF - 0.05, 1.0, 540, 880], [tF + 0.12, 1.12, 560, 800, "corte"], [S(6), 1.04, 540, 860], [S(7), 1.0, 540, 880], [E(7), 0.96, 540, 900]]);
  const golpe = pulso(t, tF, 0.25);
  const salto = rampa(t, tF - 0.3, 0.42), va = rampa(t, S(6) - 0.15, 0.55);
  const [x1, y1] = arco(salto, [250, 1220], [440, 1200], 140);
  const [tbX, tbY] = va > 0 ? arco(va, [440, 1200], [230, 1300], 100) : [x1, y1];
  const tbE = lerp(0.95, 0.78, entraSale(va));
  const palabra = rampa(t, tF + 0.05, 0.5) * (1 - rampa(t, S(6) - 0.2, 0.25));
  const cuentaT = rampa(t, S(6) - 0.1, 0.5) * (1 - rampa(t, S(7) - 0.3, 0.3));
  const debe = rampa(t, W(6, "debe", 0) - 0.3, 0.45), haber = rampa(t, W(6, "plata", 0) - 0.2, 0.45);
  const pac = rampa(t, S(7) - 0.1, 0.6);
  return (
    <Plano t={t} cam={{ ...cam, x: cam.x + golpe * 10 * Math.sin(t * 90), y: cam.y + golpe * 8 }} mesa={<Escritorio t={t} />}
      hoja={
        <Hoja x={HX} y={HY} w={1100} h={1880} giro={0.5} celdaAzul={CELDA_AZUL} brillo={0.3 + golpe}>
          <Svg>
            <g opacity={palabra > 0 ? 1 : 0}>
              <Letra t={t} x={540} y={480} tam={125} p={clamp01(palabra * 1.6)} ancla="middle" color={BOLI} giro={-3}>partida</Letra>
              <Letra t={t} x={540} y={615} tam={135} p={clamp01(palabra * 1.6 - 0.4)} ancla="middle" color={BOLI} giro={-2}>doble</Letra>
              <path d={`M300 552 Q540 536 780 552 L782 642 Q540 656 302 644 Z`} fill={AMARILLO} opacity={0.7 * clamp01(palabra * 2 - 0.8)} style={{ mixBlendMode: "multiply" }} />
            </g>
            {/* la cuenta T: debe a la izquierda, haber a la derecha */}
            <g opacity={cuentaT > 0 ? 1 - rampa(t, S(7) - 0.3, 0.3) : 0}>
              <Trazo t={t} d="M140 400 L940 400" p={cuentaT} ancho={10} />
              <Trazo t={t} d="M540 400 L540 860" p={clamp01(cuentaT * 1.5 - 0.3)} ancho={10} />
              <Letra t={t} x={340} y={370} tam={84} p={clamp01(cuentaT * 2 - 0.5)} ancla="middle" giro={-2}>DEBE</Letra>
              <Letra t={t} x={740} y={370} tam={84} p={clamp01(cuentaT * 2 - 0.5)} ancla="middle" giro={-2}>HABER</Letra>
              <Libro t={t} x={215} y={450} p={debe} esc={0.62} id="lib2" sub="" />
              <Letra t={t} x={340} y={800} tam={84} p={clamp01(debe * 1.5 - 0.4)} ancla="middle" color={VERDE} giro={-2}>+30.000</Letra>
              <Billete t={t} x={600} y={500} p={haber} esc={0.82} id="b2" texto="30.000" />
              <Letra t={t} x={740} y={800} tam={84} p={clamp01(haber * 1.5 - 0.4)} ancla="middle" color={ROJO} giro={-2}>−30.000</Letra>
            </g>
            {/* Pacioli, 1494 → las empresas de hoy */}
            <g opacity={pac > 0 ? 1 : 0}>
              <Libro t={t} x={130} y={320} p={pac} id="summa" color="#C99B5E" titulo="SUMMA" sub="1494" esc={1.2} />
              <Letra t={t} x={270} y={760} tam={76} p={rampa(t, W(7, "pacioli", 0), 0.4)} ancla="middle" giro={-2}>Luca Pacioli</Letra>
              <Trazo t={t} d={flechaMano(440, 480, 600, 480, -60)} p={rampa(t, W(7, "empresas", 0) - 0.3, 0.4)} ancho={10} color={BOLI} />
              <Edificio t={t} x={630} y={300} p={rampa(t, W(7, "empresas", 0) - 0.1, 0.5)} />
              <Letra t={t} x={745} y={720} tam={76} p={rampa(t, W(7, "usando", 0) - 0.2, 0.4)} ancla="middle" giro={-2}>hoy</Letra>
            </g>
            <TobyVivo t={t} id="tb" claves={CLAVES_B} caras={CARAS_B} x={tbX} y={tbY} esc={tbE} extra={{ impacto: tF + 0.12 }} />
          </Svg>
          {palabra > 0.01 && <SelloTinta p={rampa(t, tF, 0.4)} x={480} y={318} texto="¡FELICIDADES!" color={ROJO} giro={-7} tam={60} />}
        </Hoja>
      }
      frente={<Frente />} luz={{ foco: [420, 460], fuerza: 1 + golpe * 0.8 }} />
  );
}

/* ═════════ plano 3 · guárdalo para el parcial ═════════ */
function Cierre({ t }) {
  const cam = camara(t, [[S(8) - 0.4, 1.07, 540, 880], [E(8), 0.95, 540, 920]]);
  const hoja = rampa(t, S(8) - 0.3, 0.5);
  const x = 470, y = 280, w = 470, h = 600;
  return (
    <Plano t={t} cam={cam} mesa={<Escritorio t={t} />}
      hoja={
        <Hoja x={HX} y={HY} w={1100} h={1880} giro={-0.4} celdaAzul={CELDA_AZUL} brillo={0.4}>
          <Svg>
            <FormaViva t={t} id="parcial" d={rect(x, y, w, h, 10)} caja={[x, y, w, h]} color="#FFFFFF" dibuja={hoja} rayado={false} />
            <Letra t={t} x={x + w / 2} y={y + 90} tam={64} p={clamp01(hoja * 2 - 0.6)} ancla="middle" giro={-1}>PARCIAL</Letra>
            <Letra t={t} x={x + w / 2} y={y + 160} tam={46} p={clamp01(hoja * 2 - 0.8)} ancla="middle" giro={-1}>Contabilidad I</Letra>
            <Trazo t={t} d={`M${x + 60} ${y + 260} L${x + w - 60} ${y + 260} M${x + w / 2} ${y + 260} L${x + w / 2} ${y + 470}`} p={clamp01(hoja * 2 - 0.9)} ancho={7} />
            <Letra t={t} x={x + 130} y={y + 240} tam={40} p={clamp01(hoja * 2 - 1)} ancla="middle" giro={0}>debe</Letra>
            <Letra t={t} x={x + w - 120} y={y + 240} tam={40} p={clamp01(hoja * 2 - 1)} ancla="middle" giro={0}>haber</Letra>
            <Letra t={t} x={x + w / 2 + 60} y={y + h + 10} tam={150} p={rampa(t, W(8, "contabilidad", 0), 0.4)} ancla="middle" color={ROJO} giro={-8}>5.0</Letra>
            <Trazo t={t} d={circuloMano(x + w / 2 + 60, y + h - 40, 140, 90)} p={rampa(t, W(8, "contabilidad", 0.5), 0.35)} color={ROJO} ancho={8} />
            {/* el «guardar» de Instagram, a lápiz */}
            <g transform={`translate(0 ${-30 * (1 - sale(rampa(t, W(8, "guardalo", 0), 0.4)))})`} opacity={rampa(t, W(8, "guardalo", 0), 0.3)}>
              <FormaViva t={t} id="guarda" d="M180 300 L320 300 L320 500 L250 445 L180 500 Z" caja={[180, 300, 140, 200]} color={AMARILLO} dibuja={1} />
            </g>
            <TobyVivo t={t} id="tc" claves={[[S(8) - 0.4, "muestra", { d: 0.01 }], [S(8) + 0.5, "saluda", { d: 0.3 }]]} caras={[[0, "picaro"], [S(8) + 0.5, "feliz"]]} x={250} y={1220} esc={0.95} extra={{ saluda: S(8) + 0.5 }} />
          </Svg>
        </Hoja>
      }
      frente={<Frente />} luz={{ foco: [520, 600] }} />
  );
}

const pinta = (pl, t) => (pl.id === "cuenta" ? <Cuenta t={t} /> : pl.id === "felicidades" ? <Felicidades t={t} /> : pl.id === "cierre" ? <Cierre t={t} /> : <Logo t={t} t0={E(8) + 0.2} />);

const SFX = [
  { t: 0.02, f: "p-whoosh-corto", vol: 0.35 },
  { t: 0.3, f: "c-lapiz", vol: 0.4 },
  { t: W(2, "libro", 0) - 0.1, f: "c-lapiz", vol: 0.4 },
  { t: W(2, "menos", 0) - 0.05, f: "c-lapiz", vol: 0.45 },
  { t: W(3, "desaparecio", 0), f: "p-error", vol: 0.25 },
  { t: W(3, "libro", 0.2), f: "p-brillo", vol: 0.2 },
  { t: W(4, "sale", 0) - 0.05, f: "c-lapiz", vol: 0.4 },
  { t: W(4, "entra", 0) - 0.05, f: "c-lapiz", vol: 0.4 },
  { t: W(4, "libro", 0.6), f: "c-tacha", vol: 0.3 },
  { t: S(5) - 0.42, f: "c-hoja", vol: 0.22 },
  { t: tF, f: "c-sello", vol: 0.25 },
  { t: tF, f: "p-brillo", vol: 0.15 },
  { t: S(6) - 0.1, f: "c-lapiz", vol: 0.4 },
  { t: W(6, "debe", 0) - 0.3, f: "p-pop", vol: 0.3 },
  { t: W(6, "plata", 0) - 0.2, f: "p-pop", vol: 0.3 },
  { t: S(7) - 0.1, f: "p-pagina", vol: 0.3 },
  { t: W(7, "empresas", 0) - 0.1, f: "c-lapiz", vol: 0.35 },
  { t: S(8) - 0.4, f: "c-hoja", vol: 0.22 },
  { t: W(8, "contabilidad", 0), f: "c-resalta", vol: 0.4 },
  { t: E(8) + 0.15, f: "c-hoja", vol: 0.22 },
  { t: E(8) + 0.95, f: "c-firma", vol: 0.17 },
];

export function PartidaDoble({ sinSonido = false, zonas = false }) {
  useCurrentFrame();
  return (
    <ReelCuaderno T={T} planos={PLANOS} pinta={pinta} sfx={SFX} sinSonido={sinSonido} zonas={zonas} subY={1430}
      volMusica={volumenPiano(T, { base: 0.34, baja: 0.22, silencios: [[tF - 0.5, tF + 0.05]] })}
      encima={() => <FiltrosVivos />} />
  );
}
