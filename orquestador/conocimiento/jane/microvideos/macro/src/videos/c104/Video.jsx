/*
 * Cálculo 1 (FIGRI) · T4 «Predecir una transformación antes de graficar» (técnica: ejemplo resuelto).
 * Fuente: programa del curso, sesiones 8, 10 y 11 (5-12 ago): «Nuevas funciones a partir de funciones viejas:
 *   desplazamientos, reflexiones, contracciones y alargamientos», Stewart, Cálculo. Trascendentes tempranas, 7.ª ed., §1.3.
 * Función de ejemplo (ilustrativa, «el gasto de un programa»): f(x) = 3x·e^(1−x), x en años; máximo f(1) = 3.
 *   Aplazar 3 años: g(x) = f(x − 3) (lo del año 1 pasa en el 4: g(4) = f(1)) → derecha.
 *   Costo fijo de 2: f(x − 3) + 2 → arriba.  −f(x) refleja en el eje x.  2f(x) alarga verticalmente al doble.
 * Error típico: correr f(x − 3) a la izquierda; se comprueba con un punto (1 → 4).
 */
import { MANGO, TINTA } from "../../comun/base.jsx";
import { crearTiempo } from "../../comun/tiempo.js";
import { hazSfx, mover } from "../../comun/Video.jsx";
import { EscenaV3, Rotulo, sfxReto, RETO_S } from "../../comun/v3.jsx";
import { Actor } from "../lg/piezas.jsx";
import { marcoLG, golpe } from "../lg/marco.jsx";
import { Chispas } from "../gpf/piezas.jsx";
import { Sello } from "../pc/mate.jsx";
import { Grafica, Tex, Panel, Papel, ROL, col, COL, rampa, sale, pulso, lerp, suave } from "../c1/kit.jsx";
import DATOS from "./tiempos.json";

const T = crearTiempo(DATOS, { extra: [0.2, 0.3, 0.3, 0.3, 0.3, 0.35, RETO_S + 0.5, 0.35, 0.35, 0.35, 0.3], cola: 1.7 });
const { S, E, W } = T;
const M = {
  menos1: W(1, "menos"), derecha1: W(1, "derecha."), con1: W(1, "con"),
  sofia: W(2, "Sofía"), programa: W(2, "programa:"), anos2: W(2, "años."),
  congreso: W(3, "Congreso"), aplaza: W(3, "aplaza"), despues: W(3, "después."),
  uno4: W(4, "uno"), cuatro4: W(4, "cuatro."), restas: W(4, "restas:"), tres4: W(4, "tres."),
  porEso: W(5, "Por"), corre: W(5, "corre"), derecha5: W(5, "derecha."),
  fijo: W(6, "fijo"), arriba6: W(6, "arriba?"),
  arriba7: W(7, "Hacia"), fuera7: W(7, "fuera"), salida7: W(7, "salida."),
  dentro: W(8, "Dentro"), signo8: W(8, "signo."), fuera8: W(8, "Fuera:"), signo8b: W(8, "signo.", 0.5, 1),
  refleja: W(9, "refleja."), estira: W(9, "estira"), doble: W(9, "doble."),
  error: W(10, "error"), izquierda: W(10, "izquierda."), compruebalo: W(10, "Compruébalo:"), cuatro10: W(10, "cuatro."),
  ahora: W(11, "Ahora"),
};
const RETO = { t0: E(6) + 0.15, a: "A la derecha", b: "Hacia arriba", gana: "b", y: 1000, pregunta: "el +2 en f(x − 3) + 2" };
const FIN = T.DURACION_S;

const f = (x) => (x < -0.02 ? NaN : 3 * x * Math.exp(1 - x));
/* desplazamiento horizontal y vertical actuales de la curva «nueva» */
function estado(t) {
  const h = lerp(0, 3, suave(rampa(t, M.porEso - 0.1, 1.0))) * (1 - rampa(t, M.refleja - 0.6, 0.4));
  const v = lerp(0, 2, suave(rampa(t, M.arriba7, 0.8))) * (1 - rampa(t, M.refleja - 0.6, 0.4));
  return { h, v };
}
const GOLPES = [{ t: M.aplaza, f: 0.5 }, { t: M.cuatro4, f: 0.4 }, { t: RETO.t0 + RETO_S, f: 0.6 }, { t: M.salida7, f: 0.4 }, { t: M.izquierda, f: 0.5 }];
const im = golpe(GOLPES);
const PLANOS = [{ tipo: "uno", desde: 0 }];

function Uno({ t }) {
  const g = im(t);
  const cam = mover(t, { s: 1.0, x: 540, y: 900 }, [
    { a: M.uno4 - 0.3, b: M.uno4 + 0.5, s: 1.05, x: 520, y: 820 },
    { a: M.dentro - 0.3, b: M.dentro + 0.4, s: 1.0, x: 540, y: 900 },
  ]);
  const enReto = t > RETO.t0 - 0.9 && t < RETO.t0 + RETO_S + 2.6;
  const finSale = 1 - rampa(t, FIN - 1.5, 0.9);
  const { h, v } = estado(t);
  /* gancho: una curva fantasma que se corre a la derecha mientras se dice la frase */
  const gh = lerp(0, 3, suave(rampa(t, M.menos1 - 0.2, 1.2))) * (1 - rampa(t, M.sofia - 0.3, 0.4));
  const enGancho = t < M.sofia;
  const pNueva = enGancho ? rampa(t, 0.2, 0.6) : rampa(t, M.porEso - 0.2, 0.4) * (1 - rampa(t, M.refleja - 0.7, 0.3));
  const fn = (x) => (enGancho ? f(x - gh) : f(x - h) + v);
  const pRef = rampa(t, M.refleja - 0.4, 0.6) * (1 - rampa(t, M.estira - 0.3, 0.3));
  const pEst = rampa(t, M.estira - 0.2, 0.6) * (1 - rampa(t, M.error - 0.4, 0.3));
  const enError = t > M.error - 0.3 && t < M.ahora - 0.2;
  const pErr = rampa(t, M.izquierda - 0.5, 0.6) * (1 - rampa(t, M.ahora - 0.3, 0.3));
  const pBien = rampa(t, M.compruebalo, 0.6) * (1 - rampa(t, M.ahora - 0.3, 0.3));
  /* el punto del año 1 que viaja al año 4 */
  const pPunto = rampa(t, M.uno4 - 0.3, 0.3) * (1 - rampa(t, M.fijo - 0.3, 0.3));
  const xp = 1 + 3 * suave(rampa(t, M.cuatro4 - 0.3, 0.9));
  const etiquetaNueva = enGancho ? "f(x-3)" : v > 0.05 ? "f(x-3)+2" : "f(x-3)";
  const graf = (
    <Grafica x={40} y={110} w={1000} h={780} dom={[-3.4, 8.4]} ran={[-3.6, 6.6]} p={1} margen={{ l: 70, r: 40, t: 40, b: 70 }}
      ticks={{ x: [[1, "1"], [4, "4"], [-2, "-2"]], y: [[3, "3"], [5, "5"]] }} ejes={{ x: "\\text{año}", y: "\\text{gasto}" }}
      curvas={[
        { f, de: 0, a: 8.4, p: rampa(t, 0.05, 1.0) * finSale, color: ROL.f, grosor: 11 },
        { f: fn, de: -3.4, a: 8.4, p: pNueva * finSale, color: MANGO, grosor: 11, brillo: pulso(t, M.salida7 - 0.3, 1) },
        { f: (x) => -f(x), de: 0, a: 8.4, p: pRef, color: COL.cuad, grosor: 11 },
        { f: (x) => 2 * f(x), de: 0, a: 8.4, p: pEst, color: COL.cuad, grosor: 11 },
        { f: (x) => f(x + 3), de: -3.4, a: 8.4, p: pErr * (enError ? 1 : 0), color: COL.error, grosor: 10 },
        { f: (x) => f(x - 3), de: 0, a: 8.4, p: pBien * (enError ? 1 : 0), color: COL.bien, grosor: 10 },
      ]}
      puntos={[{ x: xp, y: f(1), p: pPunto, color: MANGO, r: 20 }, { x: 1, y: 3, p: pPunto * rampa(t, M.cuatro4 - 0.3, 0.2), color: ROL.f, r: 14 },
        { x: -2, y: 3, p: pErr * rampa(t, M.compruebalo - 0.2, 0.3), color: COL.error, r: 18 }, { x: 4, y: 3, p: pBien * rampa(t, M.cuatro10 - 0.3, 0.3), color: COL.bien, r: 20 }]}
      marcas={[
        { x: 1.2, y: 3.8, tex: col("f", "f(x)"), p: rampa(t, 0.6, 0.3) * finSale * (1 - pRef - pEst), tam: 50 },
        { x: enGancho ? 1 + gh + 0.6 : 4 + 0.8, y: (enGancho ? 3 : 3 + v) + 0.8, tex: `\\textcolor{${MANGO}}{${etiquetaNueva}}`, p: pNueva * (1 - rampa(t, M.refleja - 0.7, 0.3)), tam: 50 },
        { x: 2.8, y: -2.6, tex: col("x", "-f(x)"), p: pRef, tam: 52 },
        { x: 2.6, y: 5.9, tex: col("x", "2f(x)"), p: pEst, tam: 52 },
        { x: 2.5, y: -1.2, tex: "\\text{año }1 \\to \\text{año }4", p: rampa(t, M.cuatro4 - 0.2, 0.3) * (1 - rampa(t, M.porEso, 0.3)), tam: 48, color: MANGO },
      ]}
    />
  );
  const cuenta = (
    <Panel x={60} y={920} w={760} h={180} p={rampa(t, M.restas - 0.2, 0.3) * (1 - rampa(t, M.fijo - 0.3, 0.3))}>
      <Tex x={380} y={90} tex={`${col("y", "g(4)")} = ${col("f", "f")}(${col("x", "4-3")}) = ${col("f", "f")}(1)`} tam={56} />
    </Panel>
  );
  const reglas = (
    <Panel x={40} y={920} w={800} h={260} p={rampa(t, M.dentro - 0.3, 0.3) * (1 - rampa(t, M.refleja - 0.5, 0.3))}>
      <Tex x={400} y={70} tex={`${col("f", "f")}(x\\,\\textcolor{${MANGO}}{-3}) \\;\\to\\; \\text{horizontal, al revés}`} tam={42} p={rampa(t, M.dentro - 0.1, 0.3)} />
      <Tex x={400} y={180} tex={`${col("f", "f")}(x)\\,\\textcolor{${MANGO}}{+2} \\;\\to\\; \\text{vertical, con el signo}`} tam={42} p={rampa(t, M.fuera8 - 0.2, 0.3)} />
    </Panel>
  );
  const cara = t < M.sofia ? "tranquila" : enReto ? "tranquila" : t > M.izquierda - 0.2 && t < M.compruebalo ? "triste" : t > M.salida7 ? "feliz" : "tranquila";
  return (
    <EscenaV3 cam={cam} mundo="despacho" t={t} dx={g.dx} dy={g.dy}>
      {graf}
      {cuenta}{reglas}
      <Rotulo x={540} y={960} txt="¿A la derecha, con un menos?" p={rampa(t, M.con1 - 0.3, 0.3) * (1 - rampa(t, M.sofia - 0.2, 0.3))} tam={48} fondo="#FFF0C8" giro={-2} />
      {/* el decreto que aplaza el programa */}
      <Papel x={90} y={930} w={520} h={250} p={rampa(t, M.congreso - 0.3, 0.4) * (1 - rampa(t, M.uno4 - 0.4, 0.3))} giro={-3}>
        <div style={{ position: "absolute", left: 30, top: 22, fontFamily: "Sora", fontWeight: 800, fontSize: 38, color: TINTA }}>CONGRESO · LEY</div>
        <div style={{ position: "absolute", left: 30, top: 86, fontFamily: "Sora", fontWeight: 700, fontSize: 32, color: TINTA }}>El programa arranca</div>
        <div style={{ position: "absolute", left: 30, top: 130, fontFamily: "Sora", fontWeight: 700, fontSize: 32, color: TINTA }}>tres años después.</div>
      </Papel>
      <Sello x={470} y={1140} bien={false} txt="APLAZADO 3 AÑOS" p={rampa(t, M.aplaza, 0.25) * (1 - rampa(t, M.uno4 - 0.4, 0.3))} tam={40} giro={-8} />
      <Sello x={430} y={1000} bien={false} txt="a la izquierda: no" p={rampa(t, M.izquierda - 0.2, 0.3) * (1 - rampa(t, M.ahora - 0.3, 0.3))} tam={42} />
      <Sello x={430} y={1100} bien txt="el año 1 llega al 4" p={rampa(t, M.cuatro10 - 0.3, 0.3) * (1 - rampa(t, M.ahora - 0.3, 0.3))} tam={42} giro={2} />
      <Chispas x={600} y={500} t={t} t0={M.salida7} color={MANGO} r={260} />
      <Actor esp="zorro-corbata" x={920} y={1580} t={t} alto={430} semilla={2} cara={cara}
        bd={-80 * pulso(t, M.sofia - 0.2, 1.2) - 70 * (pulso(t, M.uno4 - 0.3, 1.2) + pulso(t, M.fijo - 0.3, 0.9) + pulso(t, M.compruebalo - 0.2, 1))}
        bi={-50 * pulso(t, M.salida7 - 0.2, 1.2)} ladeo={-7 * pulso(t, M.con1 - 0.3, 1.2) + 7 * pulso(t, M.arriba6 - 0.4, 1.4)}
        salto={60 * pulso(t, M.salida7, 0.5) + 30 * pulso(t, M.cuatro10, 0.4)} aplasta={0.1 * pulso(t, M.salida7 - 0.15, 0.2)} espejo />
    </EscenaV3>
  );
}

const pinta = (p, t) => <Uno t={t} />;

const [SFX, fx] = hazSfx();
fx(0.05, "tiza-larga", 0.22); fx(M.menos1 - 0.2, "desliza", 0.24);
fx(M.congreso - 0.3, "el-papel", 0.24); fx(M.aplaza, "el-sello", 0.3);
fx(M.uno4 - 0.3, "pop-suave", 0.24); fx(M.cuatro4 - 0.3, "desliza", 0.24); fx(M.restas - 0.2, "tiza", 0.22);
fx(M.porEso - 0.1, "el-whoosh", 0.22);
sfxReto(fx, RETO.t0);
fx(M.arriba7, "el-sube", 0.26); fx(M.salida7 - 0.2, "el-correcto", 0.24);
fx(M.dentro - 0.1, "pop", 0.22); fx(M.fuera8 - 0.2, "pop", 0.22);
fx(M.refleja - 0.4, "rebobina", 0.2); fx(M.estira - 0.2, "el-sube", 0.22);
fx(M.izquierda - 0.4, "bocina-grave", 0.2); fx(M.compruebalo, "el-correcto", 0.24);
fx(M.ahora - 0.1, "ding", 0.22); fx(FIN - 1.5, "el-whoosh", 0.24);

const CLAVE = /^(derecha|izquierda|arriba|horizontal|vertical|refleja|estira|signo)[.,:;?…!¡»]*$/i;
export const DURACION = FIN;
export const RETO_SILENCIO = [RETO.t0 - 0.2, RETO.t0 + RETO_S];
export const C104 = marcoLG({ T, planos: PLANOS, pinta, sfx: SFX, clave: CLAVE, audio: "audio/c104-transformaciones.mp3", golpes: GOLPES, reto: RETO, musica: "musica" });
