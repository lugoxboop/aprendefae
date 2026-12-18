/*
 * Precálculo · factorización · F1 «Qué es factorizar».
 * Formato: «FELICIDADES, HAS CREADO X» (concepto). Problema (área → ¿lados?) → al derecho (lados → área:
 *   multiplicar) → la película al revés → tropiezo (las tres tiras juntas no cierran) → el rectángulo que sí
 *   cierra → «Felicidades: has creado una factorización» → no cambió nada (multiplica de vuelta) → actividad.
 * Mismo ejemplo que el Aprender de Noether (src/precalculo/factorizacion/F1QueEs.jsx):
 *   x² + 3x + 2 = (x + 1)(x + 2). Modelo de área exacto: todos los términos son positivos (plan §1).
 * Colores por papel (temas/sistema-visual.md §4): x² violeta, x cian, constantes ámbar; coral solo error.
 * Fuente: sílabo FIGO201I (Precálculo, prof. Daniel Arbeláez), factorización; Stewart, Redlin y Watson §1.3.
 */
import { TINTA, MANGO } from "../../comun/base.jsx";
import { crearTiempo } from "../../comun/tiempo.js";
import { hazSfx, mover } from "../../comun/Video.jsx";
import { EscenaV3, Rotulo, sfxReto, RETO_S } from "../../comun/v3.jsx";
import { Actor } from "../lg/piezas.jsx";
import { marcoLG, golpe } from "../lg/marco.jsx";
import { Chispas, Logro, rampa, pulso } from "../gpf/piezas.jsx";
import { Linea, Tex, Pizarra, Baldosa, trayecto, Medida, Sello, COL, c, BX, BU } from "../pc/mate.jsx";
import DATOS from "./tiempos.json";

/* reto después de la escena 6 → su pausa va en extra[6] (hueco antes de la escena 7) */
const T = crearTiempo(DATOS, { extra: [0.2, 0.3, 0.25, 0.25, 0.35, 0.25, RETO_S + 0.5, 0.3, 0.3, 0.3, 0.3, 0.3], cola: 1.7 });
const { E, W } = T;
const M = {
  area1: W(1, "área"), lados1: W(1, "lados."), atras: W(1, "atrás?"),
  derecho: W(2, "Primero,"), arma: W(2, "arma"), uno2: W(2, "uno,"), dos2: W(2, "dos."),
  llena: W(3, "llena:"), cuadrado3: W(3, "cuadrado"), tiras3: W(3, "tiras"), cuadritos3: W(3, "cuadritos."),
  equis4: W(4, "Equis"), tres4: W(4, "tres"), dos4: W(4, "dos."), lados4: W(4, "lados"), area4: W(4, "área:"), multiplicar: W(4, "multiplicar."),
  ahora5: W(5, "Ahora,"), reves: W(5, "revés:"), sueltas: W(5, "sueltas."),
  juntas6: W(6, "juntas,"), uno6: W(6, "una"), dos6: W(6, "dos"),
  juntas7: W(7, "Juntas"), cierra: W(7, "cierra:"), colgando: W(7, "colgando."),
  abajo: W(8, "abajo"), lado8: W(8, "lado:"), esquina: W(8, "esquina."), sobra: W(8, "sobra"),
  mides: W(9, "Mides"), uno9: W(9, "uno,"), dos9: W(9, "dos."),
  felic: W(10, "Felicidades:"), factorizacion: W(10, "factorización."), misma: W(10, "misma"), producto: W(10, "producto."),
  cambio: W(11, "cambió"), multiplica: W(11, "multiplica"), mismo: W(11, "mismo."),
  del12: W(12, "Del"), ahora12: W(12, "Ahora"), rectangulo: W(12, "rectángulo."),
};
const RETO = { t0: E(6) + 0.15, a: "Las 3 juntas", b: "1 y 2", gana: "b", y: 620, pregunta: "¿Cómo van las tres tiras?" };
const FIN = T.DURACION_S;
const VUELTA = FIN - 1.6;   // desde aquí todo regresa al primer cuadro (bucle)

/* ── Geometría: las baldosas viven en un grupo escalado ×SC (coordenadas del grupo) ── */
const SC = 1.45;
const R0 = { x: 150, y: 600 };              // esquina del rectángulo (x + 2) de ancho × (x + 1) de alto
const ANCHO = BX + 2 * BU, ALTO = BX + BU;  // 312 × 256
const IDS = ["Q1", "L1", "L2", "L3", "U1", "U2"];
const TIPO = (k) => k[0];
/* tira acostada: su caja girada mide 200 × 56; se coloca por su esquina (X, Y) */
const acostada = (X, Y) => ({ x: X + (BX - BU) / 2, y: Y + (BU - BX) / 2, g: 90 });
const BIEN = {
  Q1: { x: R0.x, y: R0.y, g: 0 },
  L1: { x: R0.x + BX, y: R0.y, g: 0 }, L2: { x: R0.x + BX + BU, y: R0.y, g: 0 },
  L3: acostada(R0.x, R0.y + BX),
  U1: { x: R0.x + BX, y: R0.y + BX, g: 0 }, U2: { x: R0.x + BX + BU, y: R0.y + BX, g: 0 },
};
const ARRIBA = Object.fromEntries(IDS.map((k) => [k, { ...BIEN[k], y: -700 }]));
const MONTON = {
  Q1: { x: 40, y: 500, g: -8 }, L1: { x: 330, y: 470, g: 14 }, L2: { x: 430, y: 720, g: -10 },
  L3: { x: 120, y: 760, g: 24 }, U1: { x: 290, y: 830, g: 12 }, U2: { x: 470, y: 560, g: -18 },
};
/* el tropiezo: las tres tiras juntas a la derecha del cuadrado; los cuadritos cuelgan debajo */
const JUNTAS = {
  Q1: { x: R0.x - 40, y: R0.y, g: 0 },
  L1: { x: R0.x - 40 + BX, y: R0.y, g: 0 }, L2: { x: R0.x - 40 + BX + BU, y: R0.y, g: 0 }, L3: { x: R0.x - 40 + BX + 2 * BU, y: R0.y, g: 0 },
  U1: { x: R0.x - 40, y: R0.y + BX + 8, g: -6 }, U2: { x: R0.x - 40 + BU + 6, y: R0.y + BX + 14, g: 9 },
};

/* momentos de cada mudanza */
const CAE = { Q1: M.cuadrado3 - 0.35, L1: M.tiras3 - 0.4, L2: M.tiras3 - 0.25, L3: M.tiras3 - 0.1, U1: M.cuadritos3 - 0.4, U2: M.cuadritos3 - 0.22 };
const VA8 = { L3: M.abajo - 0.15, L1: M.lado8 - 0.25, L2: M.lado8 - 0.1, Q1: M.abajo - 0.3, U1: M.esquina - 0.45, U2: M.esquina - 0.3 };
function claves(k) {
  const n = IDS.indexOf(k), esc = n * 0.06, L = [];
  const va = (t0, d, dest, extra = {}) => L.push({ a: t0, b: t0 + d, ...dest, ...extra });
  va(M.derecho - 0.1 + esc, 0.6, ARRIBA[k], { arco: 0 });   // se van: el piso queda vacío, solo los lados
  va(CAE[k], 0.42, BIEN[k], { arco: 0 });                   // llueven en su sitio, una clase a la vez
  va(M.reves - 0.2 + esc, 0.8, MONTON[k]);                  // la película al revés: quedan sueltas
  va(M.juntas7 - 0.15 + esc, 0.7, JUNTAS[k]);               // el intento que no cierra
  va(VA8[k], 0.6, BIEN[k], { arco: 90 });                   // el que sí cierra
  return L;
}
const CLAVES = Object.fromEntries(IDS.map((k) => [k, claves(k)]));
const ATERRIZA = IDS.map((k) => CAE[k] + 0.42);

const GOLPES = [{ t: M.area1, f: 0.35 }, ...ATERRIZA.map((t, n) => ({ t, f: n === 0 ? 0.6 : 0.3 })), { t: M.multiplicar, f: 0.4 }, { t: M.reves + 0.2, f: 0.4 },
  { t: RETO.t0 + RETO_S, f: 0.6 }, { t: M.cierra, f: 0.5 }, { t: M.esquina + 0.2, f: 0.55 }, { t: M.sobra, f: 0.5 }, { t: M.felic, f: 0.8 }, { t: M.mismo, f: 0.4 }];
const im = golpe(GOLPES);
const TEO = { esp: "zorro-gorra", semilla: 5 };

/* ── La pizarra ── */
const PIZ = { x: 50, y: 96, w: 980, h: 570 };
const LCX = 490, LCY = 250;
const PASOS = [
  { t0: M.uno2 - 0.6, est: "f1lados", dur: 1.1 },
  { t0: M.equis4 - 0.1, est: "f1area", dur: 1.3 },
  { t0: M.mides - 0.1, est: "f1vuelta", dur: 1.3 },
];
const brilloLinea = (k, t) => {
  if (k === "A") return pulso(t, M.equis4 + 0.3, 1.0);
  if (k === "B") return pulso(t, M.tres4 - 0.1, 1.0);
  if (k === "C") return pulso(t, M.dos4 - 0.1, 1.0);
  if (["y1", "q1", "v1"].includes(k)) return pulso(t, M.uno9 - 0.3, 1.0);
  if (["y2", "q2", "v2"].includes(k)) return pulso(t, M.dos9 - 0.3, 1.0);
  return 0;
};
const AREA_TEX = `${c("cuad", "x^2")}+${c("lin", "3x")}+${c("cte", "2")}`;
const LADOS_TEX = `(${c("lin", "x")}+${c("cte", "1")})(${c("lin", "x")}+${c("cte", "2")})`;

function Piso() {
  return (
    <div style={{ position: "absolute", left: 30, top: 700, width: 760, height: 760, borderRadius: 26, background: "#D8D2C6", border: `7px solid ${TINTA}`,
      boxShadow: "inset 0 0 0 10px #CFC8BA, 14px 18px 0 rgba(30,18,10,.25)", backgroundImage: "linear-gradient(rgba(42,30,23,.07) 2px, transparent 2px), linear-gradient(90deg, rgba(42,30,23,.07) 2px, transparent 2px)", backgroundSize: "56px 56px" }} />
  );
}

function Baldosas({ t }) {
  return IDS.map((k) => {
    const en = trayecto(t, BIEN[k], CLAVES[k]);
    const tipo = TIPO(k);
    let brillo = 0;
    if (t < M.derecho) brillo = 0.7 * pulso(t, M.area1 - 0.2, 1.0);
    if (t > M.llena - 0.2 && t < M.equis4 - 0.3) brillo = tipo === "Q" ? pulso(t, M.cuadrado3, 0.9) : tipo === "L" ? pulso(t, M.tiras3, 0.9) : pulso(t, M.cuadritos3, 0.9);
    if (t > M.equis4 - 0.3 && t < M.ahora5) brillo = tipo === "Q" ? pulso(t, M.equis4, 1) : tipo === "L" ? pulso(t, M.tres4 - 0.1, 1) : pulso(t, M.dos4 - 0.1, 1);
    if (t > M.sobra - 0.4 && t < M.mides) brillo = 0.6 * pulso(t, M.sobra - 0.3, 1.3);
    if (t > M.multiplica - 0.3 && t < M.del12) brillo = 0.5 * pulso(t, M.mismo - 0.3, 1.2);
    const borde = tipo === "U" && t > M.cierra - 0.2 && t < VA8[k] ? COL.error : undefined;
    return <Baldosa key={k} tipo={tipo} x={en.x} y={en.y} giro={en.g} alza={en.alza} op={en.op} brillo={brillo} borde={borde} />;
  });
}

function Uno({ t }) {
  const g = im(t);
  const cam = mover(t, { s: 1.0, x: 540, y: 960 }, [
    { a: M.llena - 0.3, b: M.llena + 0.6, s: 1.04, x: 520, y: 1000 },
    { a: M.equis4 - 0.3, b: M.equis4 + 0.5, s: 1.0, x: 540, y: 940 },
    { a: M.juntas7 - 0.2, b: M.juntas7 + 0.6, s: 1.05, x: 500, y: 1020 },
    { a: M.felic - 0.3, b: M.felic + 0.4, s: 1.0, x: 540, y: 960 },
    { a: VUELTA - 0.2, b: VUELTA + 0.6, s: 1.0, x: 540, y: 960 },
  ]);
  const enReto = t > RETO.t0 - 0.9 && t < RETO.t0 + RETO_S + 2.6;
  const final = rampa(t, VUELTA, 0.5);                       // el bucle: vuelve el primer cuadro
  const inicio = (1 - rampa(t, M.derecho - 0.2, 0.35)) + final;
  const lineaOp = 1 - final;
  const enLogro = t > M.felic - 0.1 && t < M.misma - 0.2;

  const piz = (
    <Pizarra x={PIZ.x} y={PIZ.y} w={PIZ.w} h={PIZ.h} p={1} marco={t > M.cierra - 0.2 && t < M.abajo - 0.2 ? COL.error : undefined}>
      {/* el gancho (y el último cuadro): el área, y la pregunta */}
      <Tex x={LCX} y={LCY - 30} tex={AREA_TEX} tam={104} p={Math.min(1, inicio)} />
      <Tex x={LCX} y={LCY + 120} tex={"\\text{¿lados?}"} tam={78} color={COL.tinta2} p={Math.min(1, inicio)} />
      <Linea t={t} pasos={PASOS} cx={LCX} cy={LCY} ancho={860} tamMax={104} brillo={brilloLinea} op={lineaOp * (enLogro ? 0.25 : 1)} />
      {/* lados → área: multiplicar */}
      <Sello x={LCX} y={445} bien txt="lados → área: multiplicar" p={rampa(t, M.lados4 - 0.2, 0.3) * (1 - rampa(t, M.ahora5 - 0.2, 0.3))} tam={46} giro={-2} />
      {/* la película al revés */}
      <Rotulo x={LCX} y={445} txt="⏪  al revés: área → lados" p={rampa(t, M.reves - 0.2, 0.3) * (1 - rampa(t, M.juntas6 - 0.4, 0.3))} tam={48} fondo="#FFF0C8" giro={2} />
      {/* la forma final: suma = producto */}
      <Tex x={LCX} y={66} tex={`${AREA_TEX}\\;=`} tam={62} color={COL.tinta2} p={rampa(t, M.mides - 0.2, 0.4) * (1 - final)} />
      <Rotulo x={LCX - 250} y={150} txt="una suma" p={rampa(t, M.misma - 0.2, 0.3) * (1 - rampa(t, M.cambio - 0.3, 0.3))} tam={40} fondo="#FFF0C8" giro={-3} />
      <Rotulo x={LCX + 250} y={360} txt="un producto" p={rampa(t, M.producto - 0.25, 0.3) * (1 - rampa(t, M.cambio - 0.3, 0.3))} tam={40} fondo="#FFF0C8" giro={2} />
      {/* multiplica de vuelta: da lo mismo */}
      <Tex x={LCX} y={420} tex={`\\to\\; ${AREA_TEX}`} tam={66} p={rampa(t, M.multiplica - 0.2, 0.35) * (1 - rampa(t, M.del12 - 0.2, 0.3))} />
      <Sello x={LCX} y={510} bien txt="vuelve a dar lo mismo" p={rampa(t, M.mismo - 0.3, 0.3) * (1 - rampa(t, M.del12 - 0.2, 0.3))} tam={40} giro={-2} />
      <Sello x={LCX} y={460} bien txt="área → lados: factorizar" p={rampa(t, M.del12 - 0.1, 0.3) * (1 - final)} tam={46} giro={2} />
    </Pizarra>
  );

  /* medidas y marcas sobre el piso (en el grupo escalado) */
  const ladosOp = Math.max(rampa(t, M.uno2 - 0.3, 0.4) * (1 - rampa(t, M.reves - 0.3, 0.3)), rampa(t, M.uno9 - 0.3, 0.4) * (1 - final));
  const hueco = rampa(t, M.derecho + 0.2, 0.3) * (1 - rampa(t, M.tiras3, 0.3));
  const enJuntas = t > M.juntas7 - 0.1 && t < M.abajo - 0.2;
  const grupo = (
    <div style={{ position: "absolute", left: 0, top: 0, width: 1080 / SC, height: 1935 / SC, transform: `scale(${SC})`, transformOrigin: "0 0" }}>
      {hueco > 0 && <div style={{ position: "absolute", left: R0.x, top: R0.y, width: ANCHO, height: ALTO, border: `5px dashed ${TINTA}`, borderRadius: 10, opacity: hueco, background: "rgba(255,255,255,.25)" }} />}
      <Baldosas t={t} />
      {/* los lados: «?» en el gancho, sus medidas cuando se conocen */}
      <Medida x={R0.x} y={R0.y - 30} largo={ANCHO} tex={"?"} tam={50} p={Math.min(1, inicio)} />
      <Medida x={R0.x - 30} y={R0.y} largo={ALTO} vertical tex={"?"} tam={50} p={Math.min(1, inicio)} />
      <Medida x={R0.x} y={R0.y - 30} largo={ANCHO} tex={`${c("lin", "x")}+${c("cte", "2")}`} tam={46} p={ladosOp * rampa(t, (t < M.reves ? M.dos2 : M.dos9) - 0.3, 0.3)} />
      <Medida x={R0.x - 30} y={R0.y} largo={ALTO} vertical tex={`${c("lin", "x")}+${c("cte", "1")}`} tam={46} p={ladosOp} />
      {/* el tropiezo: los huecos que nadie llena */}
      {enJuntas && t > M.cierra - 0.3 && [[R0.x - 40 + 2 * BU + 12, 3 * BU - 12 + 0], [R0.x - 40 + BX, 3 * BU]].map(([x, w], n) => (
        <div key={n} style={{ position: "absolute", left: x, top: R0.y + BX, width: w, height: BU, border: `4px dashed ${COL.error}`, borderRadius: 8,
          background: "rgba(242,139,106,.18)", opacity: rampa(t, M.cierra - 0.3, 0.3) * (1 - rampa(t, M.abajo - 0.4, 0.2)) }} />
      ))}
    </div>
  );

  const cara = t < M.derecho ? "tranquila" : enReto ? "tranquila" : t > M.cierra - 0.2 && t < M.abajo ? "triste" : t > M.sobra - 0.3 && t < M.mides ? "estrellas" : enLogro ? "estrellas" : "feliz";
  const empuja = pulso(t, M.arma - 0.2, 0.9) + pulso(t, M.llena - 0.2, 0.8) + pulso(t, M.reves - 0.2, 0.9) + pulso(t, M.juntas7 - 0.2, 0.9) + pulso(t, M.abajo - 0.2, 0.9);
  return (
    <EscenaV3 cam={cam} mundo="taller" t={t} dx={g.dx} dy={g.dy}>
      {piz}
      <Piso />
      {grupo}
      <Sello x={420} y={1395} bien={false} txt="no cierra" p={rampa(t, M.cierra - 0.2, 0.3) * (1 - rampa(t, M.abajo - 0.3, 0.3))} tam={46} giro={-3} />
      <Sello x={420} y={1395} bien txt="no sobra nada" p={rampa(t, M.sobra - 0.2, 0.3) * (1 - rampa(t, M.mides - 0.2, 0.3))} tam={46} giro={2} />
      <Chispas x={R0.x * SC + (ANCHO * SC) / 2} y={R0.y * SC + (ALTO * SC) / 2} t={t} t0={M.sobra} color={COL.bien} r={300} />
      <Chispas x={R0.x * SC + (ANCHO * SC) / 2} y={R0.y * SC + (ALTO * SC) / 2} t={t} t0={ATERRIZA[5]} color={COL.cte} r={220} />
      <Logro t={t} t0={M.felic - 0.05} hasta={M.misma} termino="factorización" y={430} tam={140} />
      <Actor esp={TEO.esp} x={920} y={1560} t={t} alto={450} semilla={TEO.semilla} cara={cara}
        bd={-85 * empuja - 70 * pulso(t, M.area1 - 0.3, 1) - 60 * pulso(t, M.ahora12 - 0.2, 1.2)} bi={-60 * pulso(t, M.felic - 0.1, 1.4) - 50 * pulso(t, M.sobra - 0.3, 1.2)}
        ladeo={-6 * pulso(t, M.atras - 0.4, 1.4) + 6 * pulso(t, M.cierra - 0.3, 1.3)}
        salto={90 * pulso(t, M.sobra - 0.1, 0.55) + 70 * pulso(t, M.felic, 0.5)} aplasta={0.12 * pulso(t, M.sobra - 0.3, 0.2)} espejo />
      {/* la película al revés: barrido de cinta */}
      {t > M.reves - 0.4 && t < M.reves + 1.0 && <div style={{ position: "absolute", left: -100, top: -100, width: 1280, height: 2200, pointerEvents: "none",
        opacity: 0.35 * pulso(t, M.reves - 0.35, 1.2),
        background: "repeating-linear-gradient(0deg, rgba(255,255,255,.22) 0 6px, transparent 6px 26px)", mixBlendMode: "screen" }} />}
    </EscenaV3>
  );
}

const pinta = (p, t) => <Uno t={t} />;

const [SFX, fx] = hazSfx();
fx(M.area1 - 0.2, "pop-suave", 0.24); fx(M.atras - 0.3, "el-hueco", 0.2);
IDS.forEach((k, n) => fx(M.derecho - 0.1 + n * 0.06, n === 0 ? "el-whoosh" : "toc", n === 0 ? 0.26 : 0.08));
fx(M.uno2 - 0.3, "tiza", 0.24); fx(M.dos2 - 0.3, "tiza", 0.24);
ATERRIZA.forEach((tt, n) => fx(tt, n === 0 ? "el-bloque-cae" : n < 4 ? "el-madera-cae" : "toc", n === 0 ? 0.32 : 0.2));
[M.equis4, M.tres4, M.dos4].forEach((m) => fx(m - 0.1, "pop-suave", 0.24));
fx(M.multiplicar - 0.2, "el-correcto", 0.26);
fx(M.reves - 0.4, "rebobina", 0.3); fx(M.reves + 0.5, "el-madera-cae", 0.18);
sfxReto(fx, RETO.t0);
fx(M.juntas7 - 0.1, "el-whoosh", 0.24); fx(M.juntas7 + 0.6, "el-encaje", 0.22); fx(M.cierra - 0.2, "bocina-grave", 0.22); fx(M.colgando - 0.2, "el-hueco", 0.2);
Object.values(VA8).forEach((tt, n) => fx(tt + 0.6, n === 4 || n === 5 ? "el-encaje" : "toc", 0.22));
fx(M.sobra - 0.2, "el-correcto", 0.28); fx(M.sobra, "el-logro", 0.3);
fx(M.uno9 - 0.3, "tiza", 0.22); fx(M.dos9 - 0.3, "tiza", 0.22);
fx(M.felic - 0.1, "el-logro", 0.36);
fx(M.misma - 0.1, "pop-suave", 0.22); fx(M.producto - 0.2, "pop-suave", 0.22);
fx(M.multiplica - 0.2, "el-marcador", 0.22); fx(M.mismo - 0.2, "ding", 0.28);
fx(M.ahora12 - 0.1, "ding-doble", 0.26);
fx(VUELTA, "el-whoosh", 0.24);

const CLAVE = /^(área|lados|multiplicar|revés|factorización|producto|suma|mismo)[.,:;?…!¡»]*$/i;
export const DURACION = FIN;
export const RETO_SILENCIO = [RETO.t0 - 0.2, RETO.t0 + RETO_S];
export const PC01F = marcoLG({ T, planos: [{ tipo: "uno", desde: 0 }], pinta, sfx: SFX, clave: CLAVE, audio: "audio/pc01f-que-es.mp3", golpes: GOLPES, reto: RETO, musica: "musica" });
