/*
 * Cálculo 1 (FIGRI) · T16 «Felicidades, has creado tu primer modelo de optimización» (concepto).
 * Fuente: programa del curso, sesión 47 (11-nov): «Problemas de optimización: aplicaciones en negocios
 *   y economía», Stewart, Cálculo. Trascendentes tempranas, 7.ª ed., §4.7 (y §4.1 para máximos).
 * Modelo simple y declarado como tal: base B(t) = 100(1 − t), recaudo R(t) = t·B(t) = 100t − 100t², t ∈ [0, 1].
 *   R'(t) = 100 − 200t = 0 → t = 0,5;  R''(t) = −200 < 0 → máximo;  R(0,5) = 25.  R(1) = 0.
 * Lo visual es exacto: el recaudo es el ÁREA de un rectángulo de ancho t (tarifa) y alto B(t) (base).
 * Fidelidad: Laffer se nombra como «la idea», y se dice que la ubicación del techo en la vida real se discute.
 */
import { MANGO, TINTA } from "../../comun/base.jsx";
import { crearTiempo } from "../../comun/tiempo.js";
import { hazSfx, mover } from "../../comun/Video.jsx";
import { EscenaV3, Cifra, Rotulo, sfxReto, RETO_S } from "../../comun/v3.jsx";
import { Actor } from "../lg/piezas.jsx";
import { marcoLG, golpe } from "../lg/marco.jsx";
import { Chispas, Logro } from "../gpf/piezas.jsx";
import { Grafica, Tex, Panel, Pasos, ROL, col, COL, rampa, sale, pulso, lerp, suave, rebote } from "../c1/kit.jsx";
import DATOS from "./tiempos.json";

const T = crearTiempo(DATOS, { extra: [0.2, 0.3, 0.3, 0.35, RETO_S + 0.5, 0.35, 0.35, 0.35, 0.35, 0.3, 0.3], cola: 1.7 });
const { S, E, W } = T;
const M = {
  subir: W(1, "Subir"), bajar: W(1, "bajar"), asi: W(1, "así?"),
  cero2: W(2, "cero,"), recauda2: W(2, "recauda"),
  sube3: W(3, "Sube"), crece: W(3, "crece."), encoge: W(3, "encoge"), base3: W(3, "base:"), menos3: W(3, "menos."),
  modelo: W(4, "modelo"), base4: W(4, "base"), cien4: W(4, "cien,"), recaudo4: W(4, "Recaudo:"), cuadrado4: W(4, "cuadrado."),
  tarifa5: W(5, "tarifa"), todo: W(5, "todo,"),
  nada6: W(6, "Nada:"), llega: W(6, "llega"), camino: W(6, "camino,"), techo6: W(6, "techo."),
  derivas: W(7, "Derivas:"), doscientos7: W(7, "doscientos"), igual7: W(7, "Igual"), cinco7: W(7, "cinco."),
  segunda: W(8, "Segunda"), maximo: W(8, "máximo."), veinticinco: W(8, "veinticinco."),
  felic: W(9, "Felicidades:"), modelas: W(9, "Modelas,"), derivas9: W(9, "derivas,"), igualas: W(9, "igualas"), compruebas: W(9, "compruebas."),
  laffer: W(10, "Laffer."), discute: W(10, "discute."),
  ahora: W(11, "Ahora"),
};
const RETO = { t0: E(5) + 0.15, a: "Todo", b: "Nada", gana: "b", y: 940, pregunta: "Tarifa del 100 %" };
const FIN = T.DURACION_S;

const B = (x) => 100 * (1 - x);
const R = (x) => x * B(x);
/* la tarifa que mueve Ramiro (0..1), sincronizada con la voz */
function tarifa(t) {
  const L = [[0, 0], [0.3, 0], [M.bajar - 0.3, 0.55], [M.asi + 0.2, 0.92], [M.cero2 - 0.4, 0], [M.sube3 - 0.1, 0], [M.crece + 0.2, 0.25], [M.menos3 + 0.3, 0.4],
    [RETO.t0 + RETO_S - 0.1, 0.4], [M.nada6 + 0.1, 0.62], [M.llega + 0.4, 1], [M.camino + 0.2, 1], [M.techo6 + 0.3, 0.5], [FIN - 1.6, 0.5], [FIN - 0.6, 0]];
  for (let k = 1; k < L.length; k++) if (t < L[k][0]) return lerp(L[k - 1][1], L[k][1], suave((t - L[k - 1][0]) / Math.max(0.01, L[k][0] - L[k - 1][0])));
  return 0;
}
const GOLPES = [{ t: M.bajar, f: 0.5 }, { t: RETO.t0 + RETO_S, f: 0.6 }, { t: M.llega + 0.4, f: 0.55 }, { t: M.cinco7, f: 0.5 }, { t: M.felic + 0.2, f: 0.9 }];
const im = golpe(GOLPES);
const PLANOS = [{ tipo: "uno", desde: 0 }];

/* el rectángulo del recaudo: esquina inferior izquierda (X0, Y0); ancho 760·t, alto 5,8·B */
function Rectangulo({ t, x0, y0, esc = 1, op = 1 }) {
  if (op <= 0) return null;
  const ta = tarifa(t);
  const w = 840 * ta * esc, h = 6.6 * B(ta) * esc;
  const r = R(ta);
  const brillo = pulso(t, M.techo6, 1.2) + pulso(t, M.veinticinco - 0.2, 1);
  return (
    <div style={{ position: "absolute", left: 0, top: 0, opacity: op }}>
      {/* sombra en el piso del panel */}
      <div style={{ position: "absolute", left: x0 + 12, top: y0 - h + 16, width: w, height: h, background: "rgba(30,18,10,.28)", filter: "blur(6px)", borderRadius: 10 }} />
      {/* la base: columna completa de alto B(t) (cian) y el área tomada por el impuesto (ámbar) */}
      <div style={{ position: "absolute", left: x0, top: y0 - h, width: Math.max(w, 6), height: h, background: `linear-gradient(160deg, ${COL.cte}, #D99A1E)`, border: `6px solid ${TINTA}`, borderRadius: 10,
        boxShadow: `inset 8px 8px 0 rgba(255,255,255,.3)${brillo ? `, 0 0 ${40 * brillo}px ${MANGO}` : ""}` }} />
      {/* altura de la base completa (lo que hay para gravar) */}
      <div style={{ position: "absolute", left: x0 - 46 * esc, top: y0 - h, width: 22 * esc, height: h, background: COL.lin, border: `5px solid ${TINTA}`, borderRadius: 8 }} />
      <div style={{ position: "absolute", left: x0, top: y0 + 6, width: Math.max(w, 6), height: 18 * esc, background: COL.cuad, border: `5px solid ${TINTA}`, borderRadius: 8 }} />
      <Tex x={x0 - 34 * esc} y={y0 - h - 40 * esc} tex={col("f", "\\text{base}")} tam={44 * esc} p={1} />
      <Tex x={x0 + Math.max(w, 6) / 2 + 70 * esc} y={y0 + 66 * esc} tex={col("x", `\\text{tarifa } ${Math.round(ta * 100)}\\%`)} tam={46 * esc} p={1} />
      <Tex x={x0 + Math.max(w, 120 * esc) / 2 + (w < 140 ? 90 * esc : 0)} y={y0 - h / 2} tex={`\\textcolor{#121418}{${Math.round(r)}}`} tam={84 * esc} p={w > 30 ? 1 : 0} />
    </div>
  );
}

function Uno({ t }) {
  const g = im(t);
  const cam = mover(t, { s: 1.0, x: 540, y: 900 }, [
    { a: M.modelo - 0.3, b: M.modelo + 0.5, s: 1.04, x: 540, y: 960 },
    { a: M.nada6 - 0.4, b: M.nada6 + 0.4, s: 1.0, x: 540, y: 880 },
    { a: M.derivas - 0.3, b: M.derivas + 0.5, s: 1.05, x: 520, y: 860 },
    { a: M.felic - 0.4, b: M.felic + 0.3, s: 1.0, x: 540, y: 900 },
  ]);
  const enReto = t > RETO.t0 - 0.9 && t < RETO.t0 + RETO_S + 2.6;
  const finSale = 1 - rampa(t, FIN - 1.5, 0.9);
  /* fase A (gancho → reto): el rectángulo grande arriba. Fase B: se achica abajo a la izquierda y llega la gráfica */
  const aB = sale(rampa(t, M.nada6 + 0.2, 0.7)) * (1 - sale(rampa(t, FIN - 1.6, 0.8)));
  const x0 = lerp(170, 600, aB), y0 = lerp(820, 700, aB), esc = lerp(1, 0.3, aB);
  const ta = tarifa(t);
  const gP = aB;
  const graf = (
    <Grafica x={40} y={130} w={1000} h={720} dom={[-0.08, 1.05]} ran={[-3, 30]} p={gP}
      margen={{ l: 110, r: 40, t: 60, b: 90 }}
      ticks={{ x: [[0.5, "0{,}5"], [1, "1"]], y: [[25, "25"]] }} ejes={{ x: "t", y: "R" }}
      curvas={[{ f: R, de: 0, a: Math.max(0.001, ta), p: 1, color: ROL.f, grosor: 12 }, { f: R, de: 0, a: 1, p: rampa(t, M.techo6 - 0.4, 0.8) * 0.999, color: "rgba(79,201,224,.35)", grosor: 8 }]}
      rectas={[{ x1: 0.3, y1: 25, x2: 0.7, y2: 25, p: rampa(t, M.cinco7 - 0.2, 0.4) * finSale, color: ROL.d, grosor: 9 }]}
      puntos={[{ x: ta, y: R(ta), p: gP, color: MANGO, r: 20 }, { x: 0.5, y: 25, p: rampa(t, M.cinco7 - 0.1, 0.3) * finSale, color: ROL.d, r: 22, pulso: pulso(t, M.maximo - 0.2, 0.8) }]}
      marcas={[
        { x: 0.5, y: 25, tex: col("d", "\\text{pendiente } 0"), dy: -62, p: rampa(t, M.cinco7 - 0.1, 0.3) * (1 - rampa(t, M.felic - 0.4, 0.3)), tam: 46 },
        { x: 0.5, y: 25, tex: "\\text{techo}", dy: -62, p: rampa(t, M.techo6 - 0.2, 0.3) * (1 - rampa(t, M.cinco7 - 0.3, 0.3)), tam: 52, color: MANGO },
        { x: 0.78, y: 6, tex: "\\text{curva de Laffer}", p: rampa(t, M.laffer - 0.4, 0.4) * finSale, tam: 50, color: COL.tinta },
      ]}
    />
  );
  const sale4 = M.derivas - 0.4;
  const pasos1 = [
    { t0: M.base4 - 0.1, tex: `${col("f", "B")} = 100\\,(1-${col("x", "t")})` },
    { t0: M.recaudo4 - 0.1, tex: `${col("y", "R")} = ${col("x", "t")}\\cdot ${col("f", "B")} = 100${col("x", "t")}-100${col("x", "t")}^2` },
  ];
  const pasos2 = [
    { t0: M.derivas, tex: `${col("d", "R'")} = 100-200${col("x", "t")}` },
    { t0: M.igual7 - 0.1, tex: `100-200${col("x", "t")}=0 \\;\\Rightarrow\\; ${col("x", "t")}=0{,}5` },
    { t0: M.segunda - 0.1, tex: `${col("d", "R''")}=-200<0 \\;\\Rightarrow\\; \\text{máximo}` },
    { t0: M.veinticinco - 0.3, tex: `${col("y", "R(0{,}5)")} = 25` },
  ];
  const cara = t < M.cero2 ? "triste" : enReto ? "tranquila" : t > M.llega && t < M.camino + 0.6 ? "triste" : t > M.felic - 0.2 && t < M.felic + 2.4 ? "estrellas" : t > M.maximo ? "feliz" : "tranquila";
  return (
    <EscenaV3 cam={cam} mundo="despacho" t={t} dx={g.dx} dy={g.dy}>
      {graf}
      {/* panel del rectángulo (fase A) */}
      <Panel x={70} y={130} w={940} h={860} p={(1 - aB) * rampa(t, 0, 0.3)}>{null}</Panel>
      <Rectangulo t={t} x0={x0} y0={y0} esc={esc} op={1 - rampa(aB, 0.35, 0.4)} />
      <Rotulo x={760} y={210} txt="recaudo = área" p={rampa(t, M.recauda2 - 0.2, 0.3) * (1 - aB)} tam={46} fondo="#FFF0C8" giro={-2} />
      <Rotulo x={700} y={560} txt="la base se encoge" p={rampa(t, M.encoge - 0.2, 0.3) * (1 - rampa(t, M.modelo - 0.3, 0.3))} tam={46} fondo="#D9F2F7" giro={2} />
      <Panel x={70} y={880} w={940} h={300} p={rampa(t, M.base4 - 0.35, 0.3) * (1 - rampa(t, RETO.t0 - 1.1, 0.3))}>
        <Pasos t={t} pasos={pasos1} x={0} y={20} w={940} alto={130} tam={58} maxVis={2} />
      </Panel>
      <Panel x={50} y={900} w={720} h={460} p={rampa(t, M.derivas - 0.3, 0.3) * (1 - rampa(t, M.felic - 0.35, 0.3))}>
        <Pasos t={t} pasos={pasos2} x={0} y={14} w={720} alto={108} tam={50} maxVis={4} />
      </Panel>
      <Logro t={t} t0={M.felic - 0.05} hasta={M.laffer - 0.6} termino="optimización" nombre="modela · deriva · iguala a 0 · comprueba" y={1020} tam={130} ancho={38} />
      <Chispas x={540} y={1020} t={t} t0={M.felic} color={MANGO} r={360} />
      <Rotulo x={700} y={1060} txt="un modelo: el techo real se discute" p={rampa(t, M.discute - 0.5, 0.3) * finSale} tam={40} fondo="#FFF0C8" giro={-1} />
      <Actor esp="panda-traje" x={890} y={1580} t={t} alto={440} semilla={3} cara={cara}
        bd={-90 * Math.min(1, pulso(t, M.bajar - 0.8, 1.5) + pulso(t, M.sube3 - 0.3, 1.4) + pulso(t, M.nada6 - 0.1, 1.2))}
        bi={-60 * pulso(t, M.felic - 0.1, 1.4)} ladeo={-7 * pulso(t, M.asi - 0.4, 1.2) + 6 * pulso(t, M.todo - 0.3, 1.4)}
        salto={110 * pulso(t, M.felic, 0.55) + 40 * pulso(t, M.maximo, 0.45)} aplasta={0.12 * pulso(t, M.felic - 0.2, 0.2)} espejo />
    </EscenaV3>
  );
}

const pinta = (p, t) => <Uno t={t} />;

const [SFX, fx] = hazSfx();
fx(0.3, "el-sube", 0.24); fx(M.bajar - 0.3, "baja", 0.24);
fx(M.cero2 - 0.4, "el-whoosh", 0.22);
fx(M.sube3 - 0.1, "el-sube", 0.22); fx(M.encoge - 0.2, "baja", 0.2);
fx(M.base4 - 0.1, "tiza", 0.22); fx(M.recaudo4 - 0.1, "tiza", 0.22);
sfxReto(fx, RETO.t0);
fx(M.nada6 + 0.1, "el-whoosh", 0.24); fx(M.llega + 0.4, "golpe", 0.24); fx(M.techo6 - 0.3, "pop-suave", 0.26);
fx(M.derivas, "tiza-larga", 0.22); fx(M.igual7 - 0.1, "tiza", 0.22); fx(M.cinco7 - 0.1, "el-encaje", 0.28);
fx(M.segunda - 0.1, "tiza", 0.22); fx(M.veinticinco - 0.3, "el-monedas", 0.26);
fx(M.felic - 0.1, "el-logro", 0.36); fx(M.felic + 0.1, "ding-doble", 0.22);
[M.modelas, M.derivas9, M.igualas, M.compruebas].forEach((m) => fx(m - 0.05, "pop-suave", 0.2));
fx(M.ahora - 0.1, "ding", 0.22); fx(FIN - 1.5, "el-whoosh", 0.26);

const CLAVE = /^(base|recaudo|máximo|optimización|derivas|Laffer|techo)[.,:;?…!¡»]*$/i;
export const DURACION = FIN;
export const RETO_SILENCIO = [RETO.t0 - 0.2, RETO.t0 + RETO_S];
export const C117 = marcoLG({ T, planos: PLANOS, pinta, sfx: SFX, clave: CLAVE, audio: "audio/c117-optimizacion.mp3", golpes: GOLPES, reto: RETO, musica: "musica" });
