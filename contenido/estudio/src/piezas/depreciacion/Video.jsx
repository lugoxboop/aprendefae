/*
 * depreciacion · «¿Gastaste 3 millones este año?» — piel «Cuaderno vivo». Voz: Isabel.
 * Formato «Felicidades, has creado X»: problema (portátil de 3 millones que dura 3 años) → pasos
 * (cargarlo todo al año 1 deja gratis el 2 y el 3; mejor un millón por año) → «¡Felicidades!
 * Has creado la depreciación» → partes (desgaste en la vida útil; parejito = línea recta).
 * Las barras de los tres años son el visual central. Cierre: solo el logo planck (R01).
 */
import { useCurrentFrame } from "remotion";
import { camara } from "../../comun/base.jsx";
import { ReelCuaderno, volumenPiano, Plano, Escritorio, Hoja, SelloTinta, circuloMano, flechaMano, AMARILLO, ROJO, BOLI } from "../../comun/cuaderno.jsx";
import { FiltrosVivos, FormaViva, Trazo, Letra, PIEL_AMIGO, crearTiempo, rampa, clamp01, lerp, sale, pulso, arco, entraSale, aDos, rebote } from "../../pieles/cuaderno-vivo/index.js";
import { HX, HY, CELDA_AZUL, Svg, rect, Globo, TobyVivo, Equis, Frente, Logo } from "../../pieles/cuaderno-vivo/escena.jsx";
import DATOS from "./tiempos.js";

export const T = crearTiempo(DATOS, { extra: [0, 0.1, 0.1, 0.15, 0.35, 0.15, 0.1, 0.2], cola: 2.1, recorta: true, ritmo: 1.13 });
export const DURACION = T.DURACION_S;
const { S, E, W } = T;

const PLANOS = [
  { id: "compra", desde: 0, entra: "corte" },
  { id: "felicidades", desde: S(5) - 0.42, entra: "hoja" },
  { id: "cierre", desde: S(8) - 0.4, entra: "hoja" },
  { id: "logo", desde: E(8) + 0.15, entra: "hoja" },
];
const escala = (x, y, e) => `translate(${x} ${y}) scale(${e}) translate(${-x} ${-y})`;

/* el portátil a lápiz; `gasto` = cuánto se le ve el desgaste (rayones, batería baja) */
function Portatil({ t, x, y, p, esc = 1, id = "pc", gasto = 0, brillo = 0 }) {
  if (p <= 0) return null;
  const w = 420;
  return (
    <g transform={escala(x + w / 2, y + 150, esc)}>
      <FormaViva t={t} id={`${id}-p`} d={rect(x + 30, y, w - 60, 240, 16)} caja={[x + 30, y, w - 60, 240]} color="#9BB4D9" dibuja={p} />
      <path d={rect(x + 52, y + 22, w - 104, 196, 8)} fill={`rgba(255,255,255,${0.55 + 0.3 * brillo})`} opacity={clamp01(p * 2 - 0.6)} />
      <FormaViva t={t} id={`${id}-b`} d={`M${x + 10} ${y + 250} L${x + w - 10} ${y + 250} L${x + w + 20} ${y + 300} L${x - 20} ${y + 300} Z`} caja={[x - 20, y + 250, w + 40, 50]} color="#7E93B8" dibuja={clamp01(p * 1.3 - 0.2)} />
      {/* batería: llena → vacía con el desgaste */}
      <path d={rect(x + w - 150, y + 40, 80, 40, 6)} fill="none" stroke="#2E3038" strokeWidth={5} opacity={clamp01(p * 2 - 1)} />
      <rect x={x + w - 145} y={y + 45} width={70 * (1 - gasto)} height={30} fill={gasto > 0.6 ? ROJO : "#2E9D5B"} opacity={clamp01(p * 2 - 1)} />
      {gasto > 0 && <Trazo t={t} d={`M${x + 90} ${y + 60} l70 40 M${x + 120} ${y + 150} l90 -30 M${x + 250} ${y + 170} l40 30`} p={gasto} color="#5B5D66" ancho={5} />}
    </g>
  );
}

/* barra de un año (base en yBase) con su etiqueta encima */
function Barra({ t, x, yBase, alto, p, rotulo, cifra, color = "#F5C84C", id }) {
  const h = alto * p;
  return (
    <g>
      {h > 2 && <FormaViva t={t} id={id} d={rect(x, yBase - h, 150, h, 10)} caja={[x, yBase - h, 150, h]} color={color} dibuja={1} />}
      <Letra t={t} x={x + 75} y={yBase + 60} tam={52} p={1} ancla="middle" giro={0}>{rotulo}</Letra>
      {cifra && <Letra t={t} x={x + 75} y={yBase - h - 24} tam={54} p={clamp01(p * 3)} ancla="middle" giro={-2} color={BOLI}>{cifra}</Letra>}
    </g>
  );
}

/* ───────── poses ───────── */
const CLAVES_A = [
  [0, "celebra"],
  [W(1, "gastaste", 0.2), "piensa", { d: 0.3 }],
  [S(2) + 0.1, "muestra", { d: 0.3 }],
  [W(3, "todo", 0.2), "senala", { d: 0.26 }],
  [W(3, "gratis", 0.2), "sorpresa", { d: 0.22, anticipa: 0.2, pasa: 0.12 }],
  [W(4, "repartes", 0.1), "escribe", { d: 0.3 }],
  [W(4, "cada", 0.2), "senala", { d: 0.26 }],
];
const CARAS_A = [[0, "feliz"], [W(1, "gastaste", 0.1), "piensa"], [S(2), "picaro"], [W(3, "raro", 0.1), "molesto"], [W(3, "gratis", 0.1), "sorpresa"], [W(4, "repartes", 0), "piensa"], [W(4, "cada", 0.1), "picaro"]];
const tF = W(5, "Felicidades", 0.35);
const CLAVES_B = [
  [S(5) - 0.4, "agacha", { d: 0.01 }],
  [tF - 0.1, "salta", { d: 0.2, anticipa: 0.2 }],
  [tF + 0.2, "celebra", { d: 0.24, anticipa: 0.05, pasa: 0.14 }],
  [S(6) + 0.1, "muestra", { d: 0.34 }],
  [S(7) + 0.1, "escribe", { d: 0.3 }],
  [W(7, "recta", 0.1), "senala", { d: 0.26 }],
];
const CARAS_B = [[0, "feliz"], [S(6), "picaro"], [S(7), "piensa"], [W(7, "parejito", 0.1), "feliz"], [W(7, "recta", 0.1), "picaro"]];

/* ═════════ plano 1 · la compra y los tres años ═════════ */
function Compra({ t }) {
  const cam = camara(t, [[0, 1.1, 540, 800], [S(2), 1.03, 560, 860], [W(3, "gratis", 0.2), 1.1, 640, 880, "corte"], [S(4), 1.02, 560, 880], [E(4), 0.98, 560, 900]]);
  const pc = 0.78 + 0.22 * rampa(t, 0, 0.4);
  const cae = 1 - rebote(rampa(t, 0, 0.6));
  const etiqueta = rampa(t, W(1, "millones", 0) - 0.15, 0.4);
  const anios = rampa(t, S(2), 0.6);
  const todo = rampa(t, W(3, "todo", 0), 0.5) * (1 - rampa(t, W(4, "repartes", 0), 0.4));
  const parejo = sale(rampa(t, W(4, "repartes", 0.2), 0.7));
  const gratis = rampa(t, W(3, "gratis", 0) - 0.1, 0.35) * (1 - parejo);
  const pcEsc = lerp(1.25, 0.85, entraSale(anios));
  const pcY = lerp(220, 170, entraSale(anios));
  const alto1 = lerp(390, 130, parejo);
  return (
    <Plano t={t} cam={cam} mesa={<Escritorio t={t} />}
      hoja={
        <Hoja x={HX} y={HY} w={1100} h={1880} giro={-0.6} celdaAzul={CELDA_AZUL} brillo={0.3 + 0.2 * Math.sin(t * 3)}>
          <Svg>
            <g transform={`translate(0 ${-260 * cae})`}>
              <Portatil t={t} x={330} y={pcY} p={pc} esc={pcEsc} brillo={0.4 + 0.3 * Math.sin(aDos(t) * 5)} />
            </g>
            {/* la etiqueta del precio */}
            <g transform={`rotate(${-6 + 2 * Math.sin(aDos(t) * 4)} 790 560)`} opacity={(anios < 1 ? 1 : 0.0) * clamp01(etiqueta * 2)}>
              <FormaViva t={t} id="tag" d={`M640 520 L900 520 L940 560 L900 600 L640 600 Z`} caja={[640, 520, 300, 80]} color="#FFE14D" dibuja={etiqueta} />
              <Letra t={t} x={770} y={578} tam={56} p={etiqueta} ancla="middle" giro={0}>$3.000.000</Letra>
            </g>
            <Letra t={t} x={560} y={680} tam={96} p={rampa(t, W(1, "ano", 0) - 0.2, 0.4) * (1 - anios)} ancla="middle" color={ROJO} giro={-5}>¿este año?</Letra>
            {/* los tres años en barras */}
            <g opacity={clamp01(anios * 2)}>
              <Trazo t={t} d="M420 1150 L960 1150" p={anios} ancho={8} />
              <Barra t={t} x={440} yBase={1150} alto={alto1} p={Math.max(todo, parejo)} rotulo="año 1" cifra={parejo > 0.5 ? "1 millón" : "3 millones"} id="b1" />
              <Barra t={t} x={610} yBase={1150} alto={130} p={parejo} rotulo="año 2" cifra={parejo > 0.5 ? "1 millón" : null} id="b2" />
              <Barra t={t} x={780} yBase={1150} alto={130} p={parejo} rotulo="año 3" cifra={parejo > 0.5 ? "1 millón" : null} id="b3" />
              <Letra t={t} x={685} y={1110} tam={72} p={gratis} ancla="middle" giro={-4} color={ROJO}>$0</Letra>
              <Letra t={t} x={855} y={1110} tam={72} p={gratis} ancla="middle" giro={4} color={ROJO}>$0</Letra>
              <Letra t={t} x={770} y={930} tam={100} p={gratis} ancla="middle" giro={-6} color={ROJO}>¿gratis?</Letra>
              <Trazo t={t} d={circuloMano(770, 1080, 200, 120)} p={rampa(t, W(3, "gratis", 0.3), 0.3) * (1 - parejo)} color={ROJO} ancho={8} />
            </g>
            <TobyVivo t={t} id="ta" claves={CLAVES_A} caras={CARAS_A} x={220} y={1220} esc={0.95} dibuja={0.9 + rampa(t, 0, 0.3) * 0.1} />
          </Svg>
        </Hoja>
      }
      frente={<Frente />} luz={{ foco: [420, 400] }} />
  );
}

/* ═════════ plano 2 · ¡Felicidades! vida útil y línea recta ═════════ */
function Felicidades({ t }) {
  const cam = camara(t, [[S(5) - 0.4, 1.0, 540, 880], [tF - 0.05, 1.0, 540, 880], [tF + 0.12, 1.12, 560, 800, "corte"], [S(6), 1.04, 540, 860], [S(7), 1.02, 540, 860], [E(7), 0.97, 540, 880]]);
  const golpe = pulso(t, tF, 0.25);
  const salto = rampa(t, tF - 0.3, 0.42), va = rampa(t, S(6) - 0.15, 0.55);
  const [x1, y1] = arco(salto, [220, 1220], [440, 1200], 140);
  const [tbX, tbY] = va > 0 ? arco(va, [440, 1200], [200, 1300], 100) : [x1, y1];
  const tbE = lerp(0.95, 0.78, entraSale(va));
  const palabra = rampa(t, tF + 0.05, 0.5) * (1 - rampa(t, S(6) - 0.2, 0.25));
  const ejes = rampa(t, S(6) - 0.1, 0.5);
  const util = rampa(t, W(6, "util", 0) - 0.4, 0.5);
  const puntos = [[200, 330, "3M"], [440, 510, "2M"], [680, 690, "1M"], [920, 870, "0"]];
  const recta = rampa(t, W(7, "parejito", 0) - 0.2, 0.6);
  const desg = rampa(t, W(6, "desgaste", 0) - 0.1, 1.6);
  return (
    <Plano t={t} cam={{ ...cam, x: cam.x + golpe * 10 * Math.sin(t * 90), y: cam.y + golpe * 8 }} mesa={<Escritorio t={t} />}
      hoja={
        <Hoja x={HX} y={HY} w={1100} h={1880} giro={0.5} celdaAzul={CELDA_AZUL} brillo={0.3 + golpe}>
          <Svg>
            <g opacity={palabra > 0 ? 1 : 0}>
              <Letra t={t} x={540} y={560} tam={130} p={clamp01(palabra * 1.4)} ancla="middle" color={BOLI} giro={-3}>depreciación</Letra>
              <path d={`M120 500 Q540 482 960 500 L962 590 Q540 604 122 592 Z`} fill={AMARILLO} opacity={0.7 * clamp01(palabra * 2 - 0.8)} style={{ mixBlendMode: "multiply" }} />
            </g>
            {/* el valor del portátil, año a año */}
            <g opacity={ejes > 0 ? 1 : 0}>
              <Trazo t={t} d="M170 300 L170 880 L960 880" p={ejes} ancho={8} />
              <Letra t={t} x={140} y={290} tam={44} p={ejes} ancla="end" giro={0}>$</Letra>
              {puntos.map(([x, y, r], k) => {
                const pk = rampa(t, S(6) + 0.2 + k * 0.45, 0.3);
                return (
                  <g key={k}>
                    <circle cx={x} cy={y} r={20 * sale(pk)} fill={k === 0 ? "#2E9D5B" : k === 3 ? ROJO : "#F5C84C"} stroke="#2E3038" strokeWidth={5} />
                    <Letra t={t} x={x + 34} y={y - 26} tam={70} p={pk} giro={-2}>{r}</Letra>
                  </g>
                );
              })}
              <Trazo t={t} d="M200 330 L920 870" p={recta} color={BOLI} ancho={12} />
              <Letra t={t} x={700} y={450} tam={74} p={rampa(t, W(7, "recta", 0) - 0.2, 0.4)} ancla="middle" color={BOLI} giro={-6}>línea recta</Letra>
              <path d={`M530 400 Q700 388 870 402 L872 468 Q700 478 532 470 Z`} fill={AMARILLO} opacity={0.7 * rampa(t, W(7, "recta", 0.2), 0.3)} style={{ mixBlendMode: "multiply" }} />
              <Letra t={t} x={700} y={335} tam={66} p={rampa(t, W(7, "entre", 0) - 0.1, 0.5)} ancla="middle" giro={-3}>3.000.000 ÷ 3 años</Letra>
              {/* vida útil: la llave bajo el eje */}
              <Trazo t={t} d="M200 920 Q200 950 360 950 Q540 950 560 985 Q580 950 760 950 Q920 950 920 920" p={util} ancho={7} />
              <Letra t={t} x={700} y={1060} tam={80} p={clamp01(util * 1.5 - 0.3)} ancla="middle" giro={-2}>vida útil: 3 años</Letra>
              <Portatil t={t} x={lerp(160, 760, sale(desg))} y={lerp(200, 640, sale(desg))} p={clamp01(desg * 4)} esc={0.42} id="pc2" gasto={desg} />
            </g>
            <TobyVivo t={t} id="tb" claves={CLAVES_B} caras={CARAS_B} x={tbX} y={tbY} esc={tbE} extra={{ impacto: tF + 0.12 }} />
          </Svg>
          {palabra > 0.01 && <SelloTinta p={rampa(t, tF, 0.4)} x={480} y={340} texto="¡FELICIDADES!" color={ROJO} giro={-7} tam={60} />}
        </Hoja>
      }
      frente={<Frente />} luz={{ foco: [420, 460], fuerza: 1 + golpe * 0.8 }} />
  );
}

/* ═════════ plano 3 · mándaselo ═════════ */
function Cierre({ t }) {
  const cam = camara(t, [[S(8) - 0.4, 1.07, 540, 880], [E(8), 0.96, 540, 920]]);
  return (
    <Plano t={t} cam={cam} mesa={<Escritorio t={t} />}
      hoja={
        <Hoja x={HX} y={HY} w={1100} h={1880} giro={-0.4} celdaAzul={CELDA_AZUL} brillo={0.4}>
          <Svg>
            <Globo t={t} x={420} y={300} w={560} h={170} p={rampa(t, W(8, "cree", 0) - 0.1, 0.45)} texto="vale lo mismo" tam={76} cola={[800, 720]} />
            <Portatil t={t} x={560} y={800} p={1} esc={0.62} id="pc3" gasto={0.8} />
            <Equis t={t} x={690} y={385} p={rampa(t, W(8, "mismo", 0.2), 0.3)} tam={1.4} />
            <TobyVivo t={t} id="amc" piel={PIEL_AMIGO} espejo semilla={2.1} claves={[[0, "muestra"], [W(8, "mismo", 0.3), "hombros", { d: 0.3 }]]} caras={[[0, "feliz"], [W(8, "mismo", 0.3), "preocupado"]]} x={800} y={1220} esc={0.9} />
            <TobyVivo t={t} id="tc" claves={[[S(8) - 0.4, "cruzado", { d: 0.01 }], [S(8) + 0.3, "saluda", { d: 0.3 }]]} caras={[[0, "picaro"]]} x={260} y={1220} esc={0.95} extra={{ saluda: S(8) + 0.3 }} />
          </Svg>
        </Hoja>
      }
      frente={<Frente />} luz={{ foco: [520, 600] }} />
  );
}

const pinta = (pl, t) => (pl.id === "compra" ? <Compra t={t} /> : pl.id === "felicidades" ? <Felicidades t={t} /> : pl.id === "cierre" ? <Cierre t={t} /> : <Logo t={t} t0={E(8) + 0.2} />);

const SFX = [
  { t: 0.02, f: "p-whoosh-corto", vol: 0.35 },
  { t: 0.45, f: "p-caja", vol: 0.3 },
  { t: W(1, "millones", 0) - 0.15, f: "p-tarjeta", vol: 0.3 },
  { t: S(2), f: "c-lapiz", vol: 0.4 },
  { t: W(3, "todo", 0), f: "p-sube", vol: 0.3 },
  { t: W(3, "gratis", 0) - 0.1, f: "p-error", vol: 0.25 },
  { t: W(4, "repartes", 0.2), f: "p-pop", vol: 0.3 },
  { t: S(5) - 0.42, f: "c-hoja", vol: 0.22 },
  { t: tF, f: "c-sello", vol: 0.25 },
  { t: tF, f: "p-brillo", vol: 0.15 },
  { t: S(6) - 0.1, f: "c-lapiz", vol: 0.4 },
  { t: W(6, "util", 0) - 0.4, f: "c-lapiz", vol: 0.35 },
  { t: W(7, "parejito", 0) - 0.2, f: "c-lapiz", vol: 0.45 },
  { t: W(7, "recta", 0.2), f: "c-resalta", vol: 0.4 },
  { t: S(8) - 0.4, f: "c-hoja", vol: 0.22 },
  { t: W(8, "mismo", 0.2), f: "c-tacha", vol: 0.35 },
  { t: E(8) + 0.15, f: "c-hoja", vol: 0.22 },
  { t: E(8) + 0.95, f: "c-firma", vol: 0.17 },
];

export function Depreciacion({ sinSonido = false, zonas = false }) {
  useCurrentFrame();
  return (
    <ReelCuaderno T={T} planos={PLANOS} pinta={pinta} sfx={SFX} sinSonido={sinSonido} zonas={zonas} subY={1430}
      volMusica={volumenPiano(T, { base: 0.34, baja: 0.22, silencios: [[tF - 0.5, tF + 0.05]] })}
      encima={() => <FiltrosVivos />} />
  );
}
