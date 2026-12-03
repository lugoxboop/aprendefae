/*
 * Gestión de Proyectos · GP-29 «Secuenciar las actividades», formato «Felicidades» (gp29f).
 * Una idea: unir las actividades por sus relaciones lógicas da el diagrama de red del cronograma.
 * Fuente: PMBOK 6.ª ed., Parte 1, 6.3 Secuenciar las Actividades (pp. 187-194): identificar y documentar las relaciones
 *   entre actividades (p. 187); predecesora y sucesora; FS es la más usada y SF esporádica (p. 190);
 *   el diagrama de red del cronograma representa gráficamente las relaciones lógicas (p. 193).
 */
import { TINTA, CREMA, MANGO } from "../../comun/base.jsx";
import { crearTiempo } from "../../comun/tiempo.js";
import { hazSfx, mover } from "../../comun/Video.jsx";
import { EscenaV3, Rotulo, sfxReto, RETO_S } from "../../comun/v3.jsx";
import { Actor } from "../lg/piezas.jsx";
import { marcoLG, golpe } from "../lg/marco.jsx";
import { Tablon, Flecha, Chip, Chispas, Logro, rampa, sale, pulso, lerp, clamp01, VERDE3, ROJO3, AZUL3 } from "../gpf/piezas.jsx";
import DATOS from "./tiempos.json";

const T = crearTiempo(DATOS, { extra: [0.3, 0.2, 0.2, 0.2, 0.2, 0.2, RETO_S + 0.4, 0.2, 0.2, 0.4, 0.25] });
const { S, E, W } = T;
const M = {
  coser: W(1, "coser", 0.3), problema: W(1, "problema:", 0.6), tela: W(1, "tela.", 0.95),
  tarjeta: W(2, "tarjeta:", 0.3), comprar: W(2, "comprar", 0.5), coser2: W(2, "coser", 0.75), pintar: W(2, "pintar", 0.9),
  flecha: W(3, "flecha", 0.3), sin: W(3, "sin", 0.7), costura: W(3, "costura.", 0.95),
  final: W(4, "final", 0.2), termina: W(4, "termina", 0.7), empezar: W(4, "empezar.", 0.95),
  pred: W(5, "predecesora;", 0.4), suc: W(5, "sucesora.", 0.9),
  no: W(7, "No.", 0.05), camino: W(7, "camino:", 0.5), tiempo: W(7, "tiempo.", 0.95),
  ii: W(8, "inicio", 0.35), ff: W(8, "final", 0.55, 0), if_: W(8, "pocas", 0.8),
  feli: W(9, "Felicidades:", 0.05),
  sirve: W(10, "sirve?", 0.1), espera: W(10, "espera", 0.5), fechas: W(10, "fechas.", 0.95),
  ahora: W(11, "Ahora", 0.05), flechas: W(11, "flechas.", 0.95),
};
const RETO = { t0: E(6) + 0.2, a: "Sí, espera", b: "No", gana: "b", y: 1040, pregunta: "¿Pintar espera la tela?" };
const GOLPES = [{ t: M.tela, f: 0.5 }, { t: M.costura - 0.2, f: 0.6 }, { t: RETO.t0 + RETO_S, f: 0.6 }, { t: M.feli, f: 0.75 }, { t: M.ahora + 0.35, f: 0.6 }];
const im = golpe(GOLPES);

const PLANOS = [
  { tipo: "red", desde: 0 },
  { tipo: "logro", desde: S(9) - 0.25, entra: "destello" },
  { tipo: "cierre", desde: S(11) - 0.3, entra: "zoom" },
];

/* nodos de la red, en la pared */
const N = { tela: { x: 300, y: 330 }, coser: { x: 770, y: 330 }, pintar: { x: 535, y: 690 } };
const NW = 340, NH = 200;
const INI = { x: 80, y: 520 }, FIN = { x: 1000, y: 520 };

/* barra de avance dentro de una tarjeta: muestra cuándo una actividad corre */
const Barra = ({ p, color = VERDE3 }) => (
  <div style={{ position: "absolute", left: 24, right: 24, bottom: 18, height: 20, borderRadius: 11, background: "rgba(42,30,23,.18)", overflow: "hidden" }}>
    <div style={{ width: `${100 * clamp01(p)}%`, height: "100%", background: color, borderRadius: 11 }} />
  </div>
);

function Nodo({ k, txt, ic, t, t0, barra = 0, color, marca, brillo = 0, fijo = false }) {
  const n = N[k];
  return (
    <Tablon x={n.x} y={n.y} w={NW} h={NH} txt={<span>{ic} {txt}</span>} tam={44} p={fijo ? 1 : rampa(t, t0, 0.55)} alto={600} color={color} marca={marca} brillo={brillo}>
      {barra > 0 && <Barra p={barra} />}
    </Tablon>
  );
}

function Circulo({ x, y, txt, p }) {
  if (p <= 0) return null;
  return <div style={{ position: "absolute", left: x - 62, top: y - 62, width: 124, height: 124, borderRadius: 62, background: TINTA, color: "#fff", display: "flex", alignItems: "center", justifyContent: "center",
    fontFamily: "Sora", fontWeight: 800, fontSize: 30, transform: `scale(${sale(Math.min(1, p)) * (1 + 0.15 * Math.sin(Math.PI * Math.min(1, p)))})`, boxShadow: "10px 14px 0 rgba(60,35,15,.22)" }}>{txt}</div>;
}

function Red({ t }) {
  const g = im(t);
  const cam = mover(t, { s: 1.12, x: 270, y: 1050 }, [
    { a: S(2) - 0.3, b: S(2) + 0.5, s: 1.0, x: 540, y: 900 },
    { a: M.flecha - 0.3, b: M.flecha + 0.4, s: 1.06, x: 540, y: 860 },
    { a: S(6) - 0.3, b: S(6) + 0.4, s: 1.0, x: 540, y: 900 },
    { a: S(8) - 0.2, b: S(8) + 0.4, s: 1.02, x: 540, y: 950 },
  ]);
  /* barras: en la escena 4 la tela se llena y solo entonces arranca coser; en la 7, pintar corre en paralelo con la tela */
  const bTela = Math.max(rampa(t, M.final - 0.2, 1.6) * (t < S(7) ? 1 : 0), rampa(t, M.camino - 0.4, 1.4));
  const bCoser = rampa(t, M.final + 1.5, 1.4) * (t < S(7) ? 1 : 0);
  const bPintar = rampa(t, M.camino - 0.4, 1.4);
  const choque = pulso(t, M.costura - 0.45, 0.5);
  const ramonX = lerp(lerp(160, 560, sale(rampa(t, M.sin - 0.6, 0.5))), 380, sale(rampa(t, M.costura - 0.2, 0.4)));
  const enReto = t > RETO.t0 - 1 && t < S(7) + 0.4;
  return (
    <EscenaV3 cam={cam} mundo="taller" t={t} dx={g.dx} dy={g.dy}>
      {/* escena 1: la tela que no hay */}
      {t < S(2) + 0.6 && (
        <Tablon x={300} y={700} w={360} h={220} txt={<span>🧵 TELA</span>} tam={60} p={rampa(t, M.coser - 0.2, 0.5)} alto={500} color="#E9E2D6" op={1 - rampa(t, S(2), 0.5)}>
          {t > M.tela - 0.2 && <div style={{ position: "absolute", inset: -30, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 260, color: ROJO3, transform: `scale(${sale(rampa(t, M.tela - 0.2, 0.3))})` }}>✕</div>}
        </Tablon>
      )}
      <Flecha x1={N.tela.x + NW / 2} y1={N.tela.y + NH / 2} x2={N.coser.x - NW / 2 - 14} y2={N.coser.y + NH / 2} p={rampa(t, M.flecha - 0.2, 0.7)} curva={-70} color={TINTA} />
      <Nodo k="tela" txt="Comprar la tela" ic="🧵" t={t} t0={M.comprar - 0.3} barra={bTela} marca={t > M.pred - 0.3 && t < E(5) + 0.5 ? "rgba(59,111,224,.9)" : null} />
      <Nodo k="coser" txt="Coser el toldo" ic="🪡" t={t} t0={M.coser2 - 0.3} barra={bCoser} marca={t > M.suc - 0.3 && t < E(5) + 0.5 ? "rgba(229,72,77,.9)" : null} />
      <Nodo k="pintar" txt="Pintar el carrito" ic="🖌️" t={t} t0={M.pintar - 0.3} barra={bPintar} color="#E8C07F" marca={enReto || (t > M.no && t < E(7) + 0.3) ? "rgba(245,184,46,.95)" : null} />
      <Chispas x={N.coser.x} y={N.coser.y + NH / 2} t={t} t0={M.costura - 0.45} color={ROJO3} />
      <Rotulo x={535} y={250} txt="final → inicio" p={rampa(t, M.final - 0.3, 0.3) * (1 - rampa(t, S(6) - 0.3, 0.3))} tam={46} fondo="#FFF0C8" giro={-2} />
      <Chip x={N.tela.x} y={N.tela.y + NH + 60} ic="⬅️" txt="predecesora" p={rampa(t, M.pred - 0.3, 0.3) * (1 - rampa(t, S(6) - 0.3, 0.3))} tam={38} fondo="#DDE3FF" />
      <Chip x={N.coser.x} y={N.coser.y + NH + 60} ic="➡️" txt="sucesora" p={rampa(t, M.suc - 0.3, 0.3) * (1 - rampa(t, S(6) - 0.3, 0.3))} tam={38} fondo="#FFE1D8" />
      <Rotulo x={535} y={940} txt="al mismo tiempo" p={rampa(t, M.tiempo - 0.5, 0.3) * (1 - rampa(t, S(8), 0.3))} tam={44} fondo="#DDF5E6" giro={2} />
      {[["inicio → inicio", M.ii, "#FFF0C8"], ["final → final", M.ff + 0.6, "#DDE3FF"], ["inicio → final (casi nunca)", M.if_, "#EEE6DA"]].map(([txt, t0, f], k) => (
        <Chip key={txt} x={[300, 760, 520][k]} y={[950, 950, 1050][k]} txt={txt} p={rampa(t, t0 - 0.3, 0.3)} tam={36} fondo={f} giro={[-2, 2, -1][k]} />
      ))}
      <Actor esp="perro-corbatin" x={ramonX} y={1540} t={t} alto={430} semilla={9} cara={t > M.tela - 0.2 && t < S(3) ? "triste" : t > M.costura - 0.5 && t < M.final ? "triste" : "feliz"}
        ladeo={-14 * choque} aplasta={0.1 * choque} bi={-80 * pulso(t, M.coser - 0.2, 1.2)} salto={12 * Math.abs(Math.sin(t * 9)) * pulso(t, M.sin - 0.6, 0.6)} />
      <Actor esp="hamster-gorra" x={enReto ? 950 : 900} y={1540} t={t} alto={440} semilla={7} cara={t > M.no ? "guino" : "feliz"}
        bi={-70 * pulso(t, M.tarjeta, 1.6)} bd={-80 * pulso(t, M.flecha - 0.2, 1)} />
    </EscenaV3>
  );
}

function LogroPlano({ t }) {
  const g = im(t);
  const cam = mover(t, { s: 1.03, x: 540, y: 800 }, [{ a: M.feli - 0.1, b: M.feli + 0.9, s: 0.98, x: 540, y: 900 }]);
  const luz = rampa(t, M.feli - 0.15, 0.5);
  const pA = (k) => rampa(t, M.feli - 0.2 + k * 0.18, 0.5);
  const fin = S(10) - 0.2;
  return (
    <EscenaV3 cam={cam} mundo="taller" t={t} dx={g.dx} dy={g.dy}>
      <Circulo x={INI.x} y={INI.y} txt="inicio" p={rampa(t, M.feli - 0.4, 0.4)} />
      <Circulo x={FIN.x} y={FIN.y} txt="fin" p={rampa(t, M.feli - 0.3, 0.4)} />
      <Flecha x1={INI.x + 50} y1={INI.y - 30} x2={N.tela.x - NW / 2 - 12} y2={N.tela.y + NH / 2} p={pA(0)} curva={-40} grosor={10} />
      <Flecha x1={INI.x + 50} y1={INI.y + 40} x2={N.pintar.x - NW / 2 - 12} y2={N.pintar.y + NH / 2} p={pA(1)} curva={50} grosor={10} />
      <Flecha x1={N.tela.x + NW / 2} y1={N.tela.y + NH / 2} x2={N.coser.x - NW / 2 - 14} y2={N.coser.y + NH / 2} p={1} curva={-70} />
      <Flecha x1={N.coser.x + NW / 2 - 40} y1={N.coser.y + NH} x2={FIN.x - 20} y2={FIN.y - 66} p={pA(2)} curva={10} grosor={10} />
      <Flecha x1={N.pintar.x + NW / 2} y1={N.pintar.y + NH / 2} x2={FIN.x - 56} y2={FIN.y + 36} p={pA(3)} curva={40} grosor={10} />
      <Nodo k="tela" txt="Comprar la tela" ic="🧵" t={t} fijo brillo={luz} />
      <Nodo k="coser" txt="Coser el toldo" ic="🪡" t={t} fijo brillo={luz} />
      <Nodo k="pintar" txt="Pintar el carrito" ic="🖌️" t={t} fijo color="#E8C07F" brillo={luz} />
      <Logro t={t} t0={M.feli + 0.1} hasta={fin} termino="RED" nombre="diagrama de red del cronograma" x={420} y={1130} tam={220} ancho={38} />
      <Chip x={380} y={1080} ic="👀" txt="qué espera a qué" p={rampa(t, M.espera - 0.3, 0.3)} tam={42} fondo="#DDF5E6" giro={-2} />
      <Chip x={380} y={1200} ic="📅" txt="las fechas, después" p={rampa(t, M.fechas - 0.4, 0.3)} tam={38} fondo="#FFF0C8" giro={2} />
      <Actor esp="perro-corbatin" x={130} y={1560} t={t} alto={360} semilla={9} cara="feliz" op={rampa(t, fin, 0.4)} />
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
      {[["tela", "?"], ["coser", "?"], ["pintar", "?"]].map(([k], i) => (
        <Tablon key={k} x={N[k].x} y={N[k].y} w={NW} h={NH} txt="tu actividad" tam={36} p={rampa(t, M.ahora + 0.05 + i * 0.15, 0.5)} alto={600} color="#EDE3D2" />
      ))}
      <Flecha x1={N.tela.x + NW / 2} y1={N.tela.y + NH / 2} x2={N.coser.x - NW / 2 - 14} y2={N.coser.y + NH / 2} p={rampa(t, M.flechas - 0.6, 0.6)} curva={-70} discontinua />
      <Actor esp="hamster-gorra" x={900} y={1540} t={t} alto={460} semilla={7} cara="guino" bd={-80 * pulso(t, M.ahora + 0.4, 1.4)} />
    </EscenaV3>
  );
}

const pinta = (p, t) => {
  if (p.tipo === "red") return <Red t={t} />;
  if (p.tipo === "logro") return <LogroPlano t={t} />;
  return <Cierre t={t} />;
};

const [SFX, fx] = hazSfx();
fx(M.coser - 0.2, "el-tela", 0.35); fx(M.tela - 0.2, "el-hueco", 0.4);
[M.comprar, M.coser2, M.pintar].forEach((x) => fx(x - 0.3 + 0.3, "el-bloque-cae", 0.38));
fx(M.flecha - 0.2, "el-marcador", 0.4); fx(M.costura - 0.45, "el-hueco", 0.4);
fx(M.final - 0.2, "el-monedas", 0.3); fx(M.final + 1.5, "el-maquina-coser", 0.3);
fx(M.pred - 0.3, "pop-suave", 0.3); fx(M.suc - 0.3, "pop-suave", 0.3);
sfxReto(fx, RETO.t0);
fx(M.camino - 0.4, "el-brocha", 0.35); fx(M.tiempo - 0.5, "el-correcto", 0.3);
fx(M.ii - 0.3, "pop-suave", 0.28); fx(M.ff + 0.3, "pop-suave", 0.28); fx(M.if_ - 0.3, "pop-suave", 0.28);
fx(M.feli - 0.2, "el-luces", 0.4); fx(M.feli, "el-logro", 0.45); [0, 1, 2, 3].forEach((k) => fx(M.feli - 0.2 + k * 0.18, "el-marcador", 0.18));
fx(M.espera - 0.3, "pop-suave", 0.3); fx(M.fechas - 0.4, "pop-suave", 0.3);
fx(S(11) - 0.3, "el-whoosh", 0.3); [0, 1, 2].forEach((i) => fx(M.ahora + 0.05 + i * 0.15 + 0.28, "el-bloque-cae", 0.3)); fx(M.flechas - 0.6, "el-marcador", 0.3);

const CLAVE = /^(predecesora;?|sucesora\.?|final|red|Felicidades:?|cronograma\.?)[.,:;?…!¡»]*$/i;
export const DURACION = T.DURACION_S;
export const RETO_SILENCIO = [RETO.t0 - 0.2, RETO.t0 + RETO_S];
export const GP29F = marcoLG({ T, planos: PLANOS, pinta, sfx: SFX, clave: CLAVE, audio: "audio/gp29f-red.mp3", golpes: GOLPES, reto: RETO });
