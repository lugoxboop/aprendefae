/*
 * Gestión de Proyectos · GP-31 «La ruta crítica», formato «Felicidades» (gp31f).
 * Una idea: el camino más largo de la red fija la menor duración posible; sus actividades no tienen holgura.
 * Fuente: PMBOK 6.ª ed., Parte 1, 6.5.2.2 Método de la Ruta Crítica (p. 210): la ruta crítica es la secuencia de
 *   actividades que representa el camino más largo, lo cual determina la menor duración posible; normalmente su holgura
 *   total es cero; holgura total = cuánto puede demorarse una actividad sin retrasar la fecha de finalización.
 * Números del caso (propuesta Jane): tela 2 d + coser 5 d = 7 d; pintar 4 d → holgura 3 d.
 */
import { TINTA, CREMA, MANGO } from "../../comun/base.jsx";
import { crearTiempo } from "../../comun/tiempo.js";
import { hazSfx, mover } from "../../comun/Video.jsx";
import { EscenaV3, Rotulo, Cifra, sfxReto, RETO_S } from "../../comun/v3.jsx";
import { Actor } from "../lg/piezas.jsx";
import { marcoLG, golpe } from "../lg/marco.jsx";
import { Tablon, Chip, Chispas, Polvo, Logro, arco, rampa, sale, pulso, lerp, clamp01, VERDE3, ROJO3 } from "../gpf/piezas.jsx";
import DATOS from "./tiempos.json";

const T = crearTiempo(DATOS, { extra: [0.3, 0.2, 0.2, 0.2, 0.2, RETO_S + 0.4, 0.2, 0.2, 0.4, 0.25, 0.25] });
const { S, E, W } = T;
const M = {
  sabado: W(1, "sábado.", 0.3), dia: W(1, "día?", 0.95),
  red: W(2, "red", 0.3), duracion: W(2, "duración.", 0.9),
  tela: W(3, "tela,", 0.2), dos: W(3, "dos", 0.3), coser: W(3, "coser", 0.5), cinco: W(3, "cinco.", 0.65), siete: W(3, "siete.", 0.95),
  pintar: W(4, "pintar", 0.4), cuatro: W(4, "cuatro", 0.8),
  de7: W(6, "siete.", 0.05), largo: W(6, "largo", 0.4), menor: W(6, "menor", 0.75),
  atrasa: W(7, "atrasa", 0.3), todo: W(7, "todo", 0.6), atrasa2: W(7, "atrasa", 0.85, 1),
  pintura: W(8, "pintura,", 0.1), holgura: W(8, "holgura:", 0.4), mover: W(8, "mover", 0.85),
  feli: W(9, "Felicidades:", 0.05),
  sirve: W(10, "sirve?", 0.1), cero: W(10, "cero,", 0.55), ojo: W(10, "ojo", 0.85),
  ahora: W(11, "Ahora", 0.05),
};
const RETO = { t0: E(5) + 0.2, a: "el de 7 días", b: "el de 4 días", gana: "a", y: 1000, pregunta: "¿Cuál manda la fecha final?" };
const GOLPES = [{ t: M.sabado, f: 0.6 }, { t: M.siete, f: 0.5 }, { t: RETO.t0 + RETO_S, f: 0.6 }, { t: M.todo, f: 0.9 }, { t: M.feli, f: 0.75 }, { t: M.ahora + 0.35, f: 0.6 }];
const im = golpe(GOLPES);

const PLANOS = [
  { tipo: "linea", desde: 0 },
  { tipo: "logro", desde: S(9) - 0.25, entra: "destello" },
  { tipo: "cierre", desde: S(11) - 0.3, entra: "zoom" },
];

/* la regla de días: 7 días de 120 px desde x0 */
const X0 = 110, U = 122, Y1 = 470, Y2 = 760, BH = 150;
const dx = (d) => X0 + d * U;

function Regla({ t, p = 1, alarma = 0 }) {
  if (p <= 0) return null;
  return (<>
    <div style={{ position: "absolute", left: X0, top: 330, width: 7 * U, height: 70, background: CREMA, border: `6px solid ${TINTA}`, borderRadius: 14, opacity: p, boxShadow: "10px 14px 0 rgba(60,35,15,.2)" }} />
    {Array.from({ length: 7 }, (_, k) => (
      <div key={k} style={{ position: "absolute", left: dx(k), top: 336, width: U, height: 58, borderLeft: k ? `4px solid ${TINTA}` : "none", opacity: p,
        display: "flex", alignItems: "center", justifyContent: "center", fontFamily: "Sora", fontWeight: 800, fontSize: 26, color: TINTA }}>{`día ${k + 1}`}</div>
    ))}
    {/* la línea de entrega: el sábado */}
    <div style={{ position: "absolute", left: dx(7) - 5, top: 300, width: 10, height: 700, background: ROJO3, opacity: p, transform: `translateX(${8 * Math.sin(t * 60) * alarma}px)` }} />
    <div style={{ position: "absolute", left: dx(7) - 10, top: 230, padding: "6px 16px 10px", background: ROJO3, color: "#fff", fontFamily: "Sora", fontWeight: 800, fontSize: 34, borderRadius: 12, border: `5px solid ${TINTA}`, opacity: p,
      transform: `translateX(-70%) rotate(${-4 + 8 * Math.sin(t * 40) * alarma}deg)` }}>🚩 sábado</div>
  </>);
}

/* bloque de una actividad en la regla: desde el día d0, dura n días */
function Bloque({ d0, n, y, txt, t, p, color = "#D9A86C", marca, brillo = 0, corre = 0 }) {
  const w = n * U - 8;
  return <Tablon x={dx(d0 + corre) + 4 + w / 2} y={y} w={w} h={BH} txt={txt} tam={38} p={p} alto={650} color={color} marca={marca} brillo={brillo} sub={`${n} día${n > 1 ? "s" : ""}`} />;
}

function Linea({ t }) {
  const g = im(t);
  const cam = mover(t, { s: 1.15, x: 540, y: 820 }, [
    { a: S(2) - 0.3, b: S(2) + 0.5, s: 1.0, x: 540, y: 900 },
    { a: M.atrasa - 0.3, b: M.atrasa + 0.3, s: 1.05, x: 600, y: 760 },
    { a: S(8) - 0.2, b: S(8) + 0.4, s: 1.06, x: 540, y: 820 },
  ]);
  const pReg = rampa(t, M.red - 0.3, 0.5);
  const retraso = sale(rampa(t, M.atrasa - 0.2, 0.5)) * (1 - sale(rampa(t, E(7) + 0.1, 0.4)));
  const holg = sale(rampa(t, M.holgura - 0.2, 0.8)) * (1 - sale(rampa(t, E(8) + 0.1, 0.5)));
  const critico = rampa(t, M.largo - 0.3, 0.3);
  const marcaR = critico > 0 ? `rgba(229,72,77,${critico})` : null;
  const alarma = pulso(t, M.todo - 0.2, 1.2);
  const enReto = t > RETO.t0 - 1 && t < S(6) + 0.3;
  return (
    <EscenaV3 cam={cam} mundo="taller" t={t} dx={g.dx} dy={g.dy}>
      {/* escena 1: la hoja del calendario que cae */}
      {t < S(2) + 0.5 && (
        <Tablon x={540} y={420} w={420} h={420} txt={<span style={{ fontSize: 150 }}>S</span>} sub="SÁBADO · entrega" tam={60} p={rampa(t, 0, 0.45)} alto={900} color="#FFFDF6" op={1 - rampa(t, S(2), 0.4)}>
          <div style={{ position: "absolute", left: 0, right: 0, top: 0, height: 80, background: ROJO3, borderBottom: `6px solid ${TINTA}`, borderRadius: "8px 8px 0 0" }} />
        </Tablon>
      )}
      <Regla t={t} p={pReg} alarma={alarma} />
      {/* holgura de la pintura: los días libres, en verde */}
      {t > M.holgura - 0.4 && t < E(8) + 0.8 && <div style={{ position: "absolute", left: dx(4) + 2, top: Y2 - 6, width: 3 * U - 4, height: BH + 12, border: `8px dashed ${VERDE3}`, borderRadius: 18, background: "rgba(47,163,107,.15)", opacity: rampa(t, M.holgura - 0.4, 0.3) * (1 - rampa(t, E(8) + 0.4, 0.3)) }} />}
      <Bloque d0={0} n={2} y={Y1} txt="🧵 Tela" t={t} p={rampa(t, M.tela - 0.3, 0.55)} marca={marcaR} />
      <Bloque d0={2} n={5} y={Y1} txt="🪡 Coser el toldo" t={t} p={rampa(t, M.coser - 0.3, 0.55)} marca={marcaR} corre={retraso} color={retraso > 0.5 ? "#F3B3A6" : "#D9A86C"} />
      <Bloque d0={0} n={4} y={Y2} txt="🖌️ Pintar" t={t} p={rampa(t, M.pintar - 0.3, 0.55)} color="#E8C07F" corre={3 * holg} marca={enReto ? "rgba(59,111,224,.9)" : null} />
      <Cifra x={dx(7) - 70} y={Y1 + BH + 55} txt="= 7" p={rampa(t, M.siete - 0.3, 0.35) * (1 - rampa(t, S(6), 0.3))} tam={90} color={MANGO} />
      <Cifra x={dx(4) + 70} y={Y2 + BH / 2} txt="= 4" p={rampa(t, M.cuatro - 0.2, 0.35) * (1 - rampa(t, S(6), 0.3))} tam={90} color={MANGO} />
      <Rotulo x={540} y={1050} txt="menor duración posible: 7 días" p={rampa(t, M.menor - 0.3, 0.3) * (1 - rampa(t, S(7) - 0.2, 0.3))} tam={42} fondo="#FFF0C8" />
      <Rotulo x={700} y={985} txt="+1 día al final ⚠️" p={rampa(t, M.todo - 0.3, 0.3) * (1 - rampa(t, S(8) - 0.2, 0.3))} tam={42} fondo="#FFE1D8" giro={2} />
      <Rotulo x={dx(5.5)} y={Y2 + BH + 70} txt="holgura: 3 días" p={rampa(t, M.holgura - 0.2, 0.3) * (1 - rampa(t, E(8) + 0.4, 0.3))} tam={42} fondo="#DDF5E6" giro={-2} />
      {/* escena 2: la red y su duración, antes de que lleguen las barras */}
      <Chip x={330} y={1010} ic="🕸️" txt="tu red" p={rampa(t, M.red - 0.2, 0.3) * (1 - rampa(t, M.tela - 0.3, 0.3))} tam={46} fondo="#DDE3FF" giro={-3} />
      <Chip x={660} y={1010} ic="⏱️" txt="+ duración" p={rampa(t, M.red + 0.9, 0.3) * (1 - rampa(t, M.tela - 0.3, 0.3))} tam={46} fondo="#FFF0C8" giro={3 + 3 * Math.sin(t * 5)} />
      <Actor esp="hamster-gorra" x={enReto ? 950 : t < S(3) ? 840 : 900} y={1540} t={t} alto={450} semilla={7}
        cara={t < S(2) || (t > M.todo - 0.3 && t < S(8)) ? "triste" : t > M.holgura ? "feliz" : "tranquila"}
        ladeo={-10 * alarma} bi={-70 * pulso(t, M.duracion - 0.4, 1.2)} bd={-70 * pulso(t, M.siete - 0.3, 1)} salto={14 * Math.abs(Math.sin(t * 12)) * alarma} />
    </EscenaV3>
  );
}

function LogroPlano({ t }) {
  const g = im(t);
  const cam = mover(t, { s: 1.1, x: 540, y: 760 }, [{ a: M.feli - 0.1, b: M.feli + 0.9, s: 0.98, x: 540, y: 900 }]);
  const luz = rampa(t, M.feli - 0.15, 0.5);
  const fin = S(10) - 0.2;
  const R = `rgba(229,72,77,${0.6 + 0.4 * luz})`;
  return (
    <EscenaV3 cam={cam} mundo="taller" t={t} dx={g.dx} dy={g.dy}>
      <Regla t={t} />
      <Bloque d0={0} n={2} y={Y1} txt="🧵 Tela" t={t} p={1} marca={R} brillo={luz} />
      <Bloque d0={2} n={5} y={Y1} txt="🪡 Coser el toldo" t={t} p={1} marca={R} brillo={luz} />
      <Bloque d0={0} n={4} y={Y2} txt="🖌️ Pintar" t={t} p={1} color="#E8C07F" />
      {/* el hilo rojo que recorre la ruta */}
      <div style={{ position: "absolute", left: X0, top: Y1 - 34, width: 7 * U * sale(luz), height: 14, borderRadius: 7, background: ROJO3, boxShadow: "0 0 24px 6px rgba(229,72,77,.6)" }} />
      <Logro t={t} t0={M.feli + 0.1} hasta={fin} termino="RUTA CRÍTICA" x={540} y={1010} tam={112} />
      <Chip x={420} y={1080} ic="🎯" txt="holgura total: 0" p={rampa(t, M.cero - 0.4, 0.3)} tam={44} fondo="#FFE1D8" giro={-2} />
      <Chip x={420} y={1200} ic="👀" txt="ahí pones el ojo" p={rampa(t, M.ojo - 0.3, 0.3)} tam={40} fondo="#FFF0C8" giro={2} />
      <Actor esp="hamster-gorra" x={920} y={1540} t={t} alto={460} semilla={7} cara={t < fin ? "estrellas" : "feliz"}
        salto={120 * pulso(t, M.feli, 0.6) + 50 * pulso(t, M.feli + 0.6, 0.45)} aplasta={0.14 * pulso(t, M.feli - 0.25, 0.25) + 0.12 * pulso(t, M.feli + 0.55, 0.15)} bi={-90 * luz * (t < fin ? 1 : 0)} bd={-90 * luz * (t < fin ? 1 : 0)} />
    </EscenaV3>
  );
}

function Cierre({ t }) {
  const g = im(t);
  const cam = mover(t, { s: 1.0, x: 540, y: 900 }, [{ a: M.ahora + 0.4, b: T.DURACION_S, s: 1.08, x: 540, y: 820 }]);
  return (
    <EscenaV3 cam={cam} mundo="taller" t={t} dx={g.dx} dy={g.dy}>
      <Regla t={t} />
      <Bloque d0={0} n={3} y={Y1} txt="tu actividad" t={t} p={rampa(t, M.ahora + 0.05, 0.5)} color="#EDE3D2" />
      <Bloque d0={3} n={2} y={Y1} txt="tu actividad" t={t} p={rampa(t, M.ahora + 0.2, 0.5)} color="#EDE3D2" />
      <Bloque d0={0} n={4} y={Y2} txt="tu actividad" t={t} p={rampa(t, M.ahora + 0.35, 0.5)} color="#EDE3D2" />
      <Actor esp="hamster-gorra" x={900} y={1540} t={t} alto={460} semilla={7} cara="guino" bd={-80 * pulso(t, M.ahora + 0.4, 1.4)} />
    </EscenaV3>
  );
}

const pinta = (p, t) => {
  if (p.tipo === "linea") return <Linea t={t} />;
  if (p.tipo === "logro") return <LogroPlano t={t} />;
  return <Cierre t={t} />;
};

const [SFX, fx] = hazSfx();
fx(0.05, "el-bloque-cae", 0.4); fx(M.sabado - 0.2, "el-reloj-alarma", 0.35);
fx(S(2) - 0.3, "el-whoosh", 0.3); fx(M.red - 0.3, "el-marcador", 0.3);
fx(M.tela - 0.3 + 0.3, "el-bloque-cae", 0.38); fx(M.coser - 0.3 + 0.3, "el-bloque-cae", 0.38); fx(M.siete - 0.3, "el-caja-registradora", 0.25);
fx(M.pintar - 0.3 + 0.3, "el-bloque-cae", 0.38);
sfxReto(fx, RETO.t0);
fx(M.largo - 0.3, "el-sube", 0.3);
fx(M.atrasa - 0.2, "el-whoosh", 0.3); fx(M.todo - 0.2, "el-reloj-alarma", 0.4);
fx(M.holgura - 0.2, "el-whoosh", 0.3); fx(M.mover - 0.2, "el-correcto", 0.3);
fx(M.feli - 0.2, "el-luces", 0.4); fx(M.feli, "el-logro", 0.45);
fx(M.cero - 0.4, "pop-suave", 0.3); fx(M.ojo - 0.3, "pop-suave", 0.3);
fx(S(11) - 0.3, "el-whoosh", 0.3); [0, 0.15, 0.3].forEach((d) => fx(M.ahora + 0.05 + d + 0.28, "el-bloque-cae", 0.3));

const CLAVE = /^(ruta|crítica\.?|holgura:?|largo|Felicidades:?|siete\.?)[.,:;?…!¡»]*$/i;
export const DURACION = T.DURACION_S;
export const RETO_SILENCIO = [RETO.t0 - 0.2, RETO.t0 + RETO_S];
export const GP31F = marcoLG({ T, planos: PLANOS, pinta, sfx: SFX, clave: CLAVE, audio: "audio/gp31f-ruta-critica.mp3", golpes: GOLPES, reto: RETO });
