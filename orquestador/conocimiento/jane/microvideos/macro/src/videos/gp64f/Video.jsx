/*
 * Gestión de Proyectos · GP-64 «Monitorear las comunicaciones», formato «Felicidades» (gp64f).
 * Una idea: enviar no es comunicar; se revisa si llegó el mensaje adecuado a la persona adecuada, por el canal adecuado
 *   y a tiempo, se pregunta (encuesta) y se compara con el plan de gestión de las comunicaciones. Si falla, solicitud
 *   de cambio.
 * Fuente: PMBOK 6.ª ed., Parte 1, 10.3 Monitorear las Comunicaciones (introducción: «el mensaje adecuado…»;
 *   10.3.2.x recopilación de datos/encuestas; 10.3.3.2 solicitudes de cambio).
 */
import { TINTA } from "../../comun/base.jsx";
import { crearTiempo } from "../../comun/tiempo.js";
import { hazSfx, mover } from "../../comun/Video.jsx";
import { EscenaV3, Rotulo, Cifra, sfxReto, RETO_S } from "../../comun/v3.jsx";
import { Actor } from "../lg/piezas.jsx";
import { marcoLG, golpe } from "../lg/marco.jsx";
import { Chip, Tablon, Hoja, Chispas, Logro, Flecha, huecos, rampa, sale, pulso, lerp, rebote, VERDE3, ROJO3, AZUL3, MANGO } from "../gpf/piezas.jsx";
import DATOS from "./tiempos.json";

const T = crearTiempo(DATOS, { extra: huecos(12, 7, RETO_S) });
const { S, E, W } = T;
const M = {
  correo1: W(1, "correo", 0.4), mitad: W(1, "mitad", 0.75), tarde: W(1, "tarde", 0.95),
  enviar: W(2, "Enviar", 0.1), comunicar: W(2, "comunicar", 0.95),
  revisa: W(3, "revisa", 0.12), mensaje3: W(3, "mensaje", 0.3), persona: W(3, "persona", 0.5), canal: W(3, "canal", 0.75), tiempo3: W(3, "tiempo", 0.95),
  encuesta: W(4, "encuesta", 0.4), nadie: W(4, "nadie", 0.6), leyo: W(4, "correo", 0.95),
  todos: W(5, "todos", 0.2), grupo5: W(5, "grupo", 0.7),
  compara: W(6, "compara", 0.1), plan6: W(6, "plan", 0.6), comunicaciones6: W(6, "comunicaciones", 0.95),
  trampa: W(7, "trampa", 0.15),
  no: W(8, "No", 0.03), recibio: W(8, "recibió", 0.35), entendio: W(8, "entendió", 0.6), actuo: W(8, "actuó", 0.85),
  feli: W(9, "Felicidades", 0.1),
  fallo: W(10, "falló", 0.15), solicitud: W(10, "solicitud", 0.45), grupo10: W(10, "grupo", 0.95),
  sirve: W(11, "sirve", 0.1), corriges: W(11, "Corriges", 0.3), caro: W(11, "caro", 0.95),
  ahora: W(12, "Ahora", 0.05), mensaje12: W(12, "mensaje", 0.35), canal12: W(12, "canal", 0.85),
};
const RETO = { t0: E(7) + 0.2, a: "Sí, ya se envió", b: "No, si no se entendió", gana: "b", y: 1000, pregunta: "Si el correo salió, ¿la comunicación funcionó?" };
const GOLPES = [{ t: M.tarde, f: 0.45 }, { t: M.comunicar, f: 0.4 }, { t: M.nadie, f: 0.4 }, { t: M.grupo5, f: 0.35 }, { t: RETO.t0 + RETO_S, f: 0.6 }, { t: M.feli, f: 0.75 }, { t: M.ahora + 0.35, f: 0.6 }];
const im = golpe(GOLPES);

const PLANOS = [
  { tipo: "inicio", desde: 0 },
  { tipo: "revisa", desde: S(3) - 0.35, entra: "barrido" },
  { tipo: "logro", desde: S(9) - 0.25, entra: "destello" },
  { tipo: "sirve", desde: S(11) - 0.3, entra: "barrido-izq" },
  { tipo: "cierre", desde: S(12) - 0.3, entra: "zoom" },
];
const PIA = { esp: "hamster-gorra", semilla: 7 };
const RAMON = { esp: "perro-corbatin", semilla: 9 };
const CARMEN = { esp: "gato-gafas", semilla: 6 };
const TITO = { esp: "panda", semilla: 4 };

function Inicio({ t }) {
  const g = im(t);
  const cam = mover(t, { s: 1.1, x: 540, y: 960 }, [{ a: S(2) - 0.3, b: S(2) + 0.6, s: 1.0, x: 540, y: 920 }]);
  const vuela = sale(rampa(t, M.correo1 - 0.3, 0.8));
  const tarde = rampa(t, M.mitad - 0.3, 0.4);
  return (
    <EscenaV3 cam={cam} mundo="taller" t={t} dx={g.dx} dy={g.dy}>
      <div style={{ position: "absolute", left: lerp(200, 820, vuela), top: lerp(900, 200, vuela) - 120 * Math.sin(Math.PI * vuela), fontSize: 130, transform: `rotate(${-20 + 30 * vuela}deg)`, opacity: rampa(t, M.correo1 - 0.3, 0.2) }}>📧</div>
      <Chip x={540} y={170} ic="🕗" txt="horario de la feria" p={rampa(t, 0.05, 0.3)} tam={46} fondo="#FFF0C8" giro={-1} />
      {tarde > 0 && <div style={{ position: "absolute", left: 380, top: 380, width: 320, height: 320, borderRadius: "50%", background: "#FFFDF6", border: `10px solid ${TINTA}`, transform: `scale(${rebote(Math.min(1, tarde))})` }}>
        <div style={{ position: "absolute", left: 150, top: 50, width: 12, height: 110, background: TINTA, transformOrigin: "50% 100%", transform: `rotate(${t * 200}deg)` }} />
        <div style={{ position: "absolute", left: 0, right: 0, top: 220, textAlign: "center", fontFamily: "Sora", fontWeight: 800, fontSize: 40, color: ROJO3 }}>⏰ tarde</div>
      </div>}
      <Cifra x={540} y={860} txt="50 % tarde" p={rampa(t, M.tarde - 0.3, 0.3)} tam={100} color={ROJO3} />
      <Rotulo x={540} y={1080} txt="📤 enviar ≠ comunicar" p={rampa(t, M.comunicar - 0.6, 0.35)} tam={56} fondo="#FFE1D8" giro={-1} />
      <Actor esp={PIA.esp} x={200} y={1700} t={t} alto={320} semilla={PIA.semilla} cara={t > M.tarde ? "triste" : "feliz"} bd={-90 * pulso(t, M.correo1 - 0.3, 1)} />
      <Actor esp={RAMON.esp} x={lerp(1250, 560, sale(rampa(t, M.mitad - 0.4, 0.9)))} y={1660} t={t} alto={340} semilla={RAMON.semilla} cara="triste" />
      <Actor esp={CARMEN.esp} x={lerp(1400, 850, sale(rampa(t, M.mitad - 0.2, 0.9)))} y={1660} t={t} alto={340} semilla={CARMEN.semilla} cara="triste" />
    </EscenaV3>
  );
}

const CHECK = [["💬", "el mensaje adecuado", "mensaje3"], ["👤", "a la persona adecuada", "persona"], ["📡", "por el canal adecuado", "canal"], ["⏰", "a tiempo", "tiempo3"]];
function Revisa({ t }) {
  const g = im(t);
  const cam = mover(t, { s: 1.02, x: 540, y: 900 }, [{ a: S(6) - 0.2, b: S(6) + 0.6, s: 1.04, x: 540, y: 880 }]);
  const enReto = t > RETO.t0 - 0.2 && t < S(9);
  const chk = rampa(t, S(3) - 0.3, 0.4) * (1 - rampa(t, M.encuesta - 0.5, 0.3));
  const enc = rampa(t, M.encuesta - 0.3, 0.4) * (1 - rampa(t, M.compara - 0.5, 0.3));
  const plan = rampa(t, M.compara - 0.3, 0.4) * (1 - rampa(t, M.no - 0.3, 0.3));
  const cad = rampa(t, M.recibio - 0.3, 0.4) * (t > RETO.t0 + RETO_S ? 1 : 0);
  return (
    <EscenaV3 cam={cam} mundo="taller" t={t} dx={g.dx} dy={g.dy}>
      {CHECK.map(([ic, txt, w], k) => <Chip key={k} x={540} y={400 + k * 160} ic={ic} txt={`☐ ${txt}`} p={rampa(t, M[w] - 0.4, 0.3)} op={chk} tam={46} fondo="#FFFDF6" giro={[-1, 1, -2, 1][k]} />)}
      {enc > 0 && <div style={{ position: "absolute", left: 120, top: 360, width: 840, opacity: Math.min(1, enc * 3) }}>
        <div style={{ fontFamily: "Sora", fontWeight: 800, fontSize: 54, color: TINTA, textAlign: "center", marginBottom: 30 }}>📊 encuesta: ¿lo leíste?</div>
        {[["📧 correo", 2, ROJO3, M.leyo], ["💬 grupo", 9, VERDE3, M.grupo5]].map(([txt, n, c, w], k) => {
          const pb = sale(rampa(t, w - 0.5, 0.6));
          return <div key={k} style={{ display: "flex", alignItems: "center", gap: 20, height: 150 }}>
            <div style={{ width: 260, fontFamily: "Sora", fontWeight: 800, fontSize: 46, color: TINTA }}>{txt}</div>
            <div style={{ width: 52 * n * pb, height: 90, background: c, border: `7px solid ${TINTA}`, borderRadius: 14 }} />
            <div style={{ fontFamily: "Sora", fontWeight: 800, fontSize: 56, color: c, opacity: pb }}>{n}/10</div>
          </div>;
        })}
      </div>}
      {plan > 0 && <>
        <Hoja x={290} y={340} w={440} h={420} titulo="📗 plan" t={t} p={plan} giro={-2} filas={[{ ic: "📣", txt: "avisos: grupo", t0: M.plan6 - 0.2, tam: 42, y: 140 }]} />
        <Hoja x={790} y={340} w={440} h={420} titulo="📍 hizo" t={t} p={rampa(t, M.compara, 0.4)} giro={2} filas={[{ ic: "📧", txt: "avisos: correo", t0: M.compara + 0.3, tam: 42, y: 140 }]} />
        <Chip x={540} y={860} ic="⚠️" txt="no coincide" p={rampa(t, M.comunicaciones6 - 0.3, 0.3)} op={plan} tam={48} fondo="#FFE1D8" marca={ROJO3} giro={-1} />
      </>}
      {cad > 0 && [["📥", "lo recibió", "recibio"], ["💡", "lo entendió", "entendio"], ["🏃", "actuó a tiempo", "actuo"]].map(([ic, txt, w], k) => <Chip key={k} x={540} y={420 + k * 170} ic={ic} txt={txt} p={rampa(t, M[w] - 0.3, 0.3)} tam={52} fondo="#DDF5E6" marca={VERDE3} giro={[-1, 1, -1][k]} />)}
      <Actor esp={PIA.esp} x={enReto ? 150 : 270} y={1700} t={t} alto={340} semilla={PIA.semilla} op={enReto ? 0.5 : 1}
        cara={t > M.no && t < E(8) ? "guino" : t > M.nadie && t < M.todos ? "triste" : "feliz"} bi={-90 * pulso(t, M.revisa - 0.2, 1)} bd={-90 * pulso(t, M.encuesta - 0.2, 1)} />
      <Actor esp={TITO.esp} x={enReto ? 950 : 830} y={1660} t={t} alto={380} semilla={TITO.semilla} op={enReto ? 0.5 : 1} cara={t > M.grupo5 ? "feliz" : "tranquila"} />
    </EscenaV3>
  );
}

function LogroPlano({ t }) {
  const g = im(t);
  const cam = mover(t, { s: 1.06, x: 540, y: 820 }, [{ a: M.feli - 0.1, b: M.feli + 0.9, s: 0.98, x: 540, y: 900 }]);
  const luz = rampa(t, M.feli - 0.15, 0.5);
  return (
    <EscenaV3 cam={cam} mundo="taller" t={t} dx={g.dx} dy={g.dy}>
      <div style={{ position: "absolute", left: 400, top: 160, fontSize: 220, transform: `rotate(${6 * Math.sin(t * 2)}deg) scale(${1 + 0.06 * luz})` }}>📡</div>
      <Logro t={t} t0={M.feli + 0.1} hasta={T.DURACION_S} termino="MONITOREAR" nombre="las comunicaciones" x={540} y={560} tam={130} ancho={48} />
      <Tablon x={540} y={820} w={760} h={180} txt="📝 solicitud de cambio" sub="avisos → por el grupo" tam={48} p={rampa(t, M.solicitud - 0.3, 0.4)} alto={500} color="#DDE3FF" giro={-1} />
      <Chispas x={540} y={400} t={t} t0={M.feli} color={MANGO} r={380} />
      <Actor esp={PIA.esp} x={540} y={1700} t={t} alto={340} semilla={PIA.semilla} cara="estrellas"
        salto={110 * pulso(t, M.feli, 0.6)} aplasta={0.14 * pulso(t, M.feli - 0.25, 0.25)} bi={-90 * luz} bd={-90 * luz} />
    </EscenaV3>
  );
}

function Sirve({ t }) {
  const g = im(t);
  const cam = mover(t, { s: 1.0, x: 540, y: 900 }, [{ a: S(11), b: E(11), s: 1.04, x: 540, y: 860 }]);
  const ok = rampa(t, M.corriges - 0.2, 0.5);
  return (
    <EscenaV3 cam={cam} mundo="taller" t={t} dx={g.dx} dy={g.dy}>
      <div style={{ position: "absolute", left: 200, top: 260, fontSize: 150, opacity: 1 - 0.7 * ok }}>📧</div>
      <Flecha x1={380} y1={350} x2={660} y2={350} p={ok} curva={-50} grosor={12} />
      <div style={{ position: "absolute", left: 700, top: 260, fontSize: 150, transform: `scale(${rebote(Math.min(1, ok))})`, opacity: ok }}>💬</div>
      <Rotulo x={540} y={700} txt="🔧 corriges antes de que cueste caro" p={rampa(t, M.caro - 0.6, 0.35)} tam={44} fondo="#DDF5E6" giro={-1} />
      <Actor esp={RAMON.esp} x={240} y={1660} t={t} alto={380} semilla={RAMON.semilla} cara={ok > 0.5 ? "feliz" : "tranquila"} />
      <Actor esp={PIA.esp} x={540} y={1700} t={t} alto={360} semilla={PIA.semilla} cara="feliz" />
      <Actor esp={CARMEN.esp} x={840} y={1660} t={t} alto={380} semilla={CARMEN.semilla} cara={ok > 0.5 ? "feliz" : "tranquila"} />
    </EscenaV3>
  );
}

function Cierre({ t }) {
  const g = im(t);
  const cam = mover(t, { s: 1.0, x: 540, y: 900 }, [{ a: M.ahora + 0.4, b: T.DURACION_S, s: 1.08, x: 540, y: 820 }]);
  return (
    <EscenaV3 cam={cam} mundo="taller" t={t} dx={g.dx} dy={g.dy}>
      <Tablon x={540} y={190} w={820} h={180} txt="📭 un mensaje que no llegó" tam={50} p={rampa(t, S(12) - 0.3, 0.5)} alto={700} color="#F2D9A6" giro={-1} />
      <Hoja x={540} y={440} w={680} h={440} titulo="mi caso" t={t} p={rampa(t, M.mensaje12 - 0.4, 0.4)} giro={1} filas={[
        { ic: "💬", txt: "mensaje: ______", t0: M.mensaje12, tam: 46, y: 140 },
        { ic: "📡", txt: "mejor canal: ______", t0: M.canal12 - 0.3, tam: 46, y: 240 },
      ]} />
      <Actor esp={PIA.esp} x={880} y={1600} t={t} alto={400} semilla={PIA.semilla} cara="guino" bd={-80 * pulso(t, M.ahora + 0.4, 1.4)} />
    </EscenaV3>
  );
}

const pinta = (p, t) => {
  if (p.tipo === "inicio") return <Inicio t={t} />;
  if (p.tipo === "revisa") return <Revisa t={t} />;
  if (p.tipo === "logro") return <LogroPlano t={t} />;
  if (p.tipo === "sirve") return <Sirve t={t} />;
  return <Cierre t={t} />;
};

const [SFX, fx] = hazSfx();
fx(0.05, "pop-suave", 0.2); fx(M.correo1 - 0.3, "el-whoosh", 0.26); fx(M.mitad - 0.3, "el-tictac", 0.2); fx(M.mitad - 0.4, "pasos", 0.22); fx(M.tarde - 0.3, "el-reloj-alarma", 0.16);
fx(M.comunicar - 0.6, "el-hueco", 0.26);
fx(S(3) - 0.35, "el-whoosh", 0.3); CHECK.forEach(([, , w]) => fx(M[w] - 0.4, "pop-suave", 0.18));
fx(M.encuesta - 0.3, "el-papel", 0.22); fx(M.leyo - 0.5, "sube", 0.16); fx(M.grupo5 - 0.5, "sube", 0.2); fx(M.grupo5, "el-correcto", 0.22);
fx(M.compara - 0.3, "el-papel", 0.22); fx(M.comunicaciones6 - 0.3, "el-hueco", 0.24);
fx(M.trampa - 0.15, "el-hueco", 0.3);
sfxReto(fx, RETO.t0);
fx(M.recibio - 0.3, "pop-suave", 0.2); fx(M.entendio - 0.3, "pop-suave", 0.2); fx(M.actuo - 0.3, "el-correcto", 0.24);
fx(M.feli - 0.2, "el-luces", 0.4); fx(M.feli, "el-logro", 0.45); fx(M.solicitud - 0.3, "el-madera-cae", 0.24);
fx(S(11) - 0.3, "el-whoosh", 0.3); fx(M.corriges - 0.2, "desliza", 0.22); fx(M.caro - 0.6, "el-correcto", 0.22);
fx(S(12) - 0.3, "el-whoosh", 0.3); fx(S(12) - 0.3 + 0.28, "el-bloque-cae", 0.3); fx(M.mensaje12 - 0.4, "el-papel", 0.22);

const CLAVE = /^(correo|tarde\.?|comunicar\.?|adecuado,?|encuesta:?|nadie|grupo|plan|No\.?|recibió,?|entendió|actuó|Felicidades:?|monitoreado|cambio:?|caro\.?)[.,:;?…!¡»]*$/i;
export const DURACION = T.DURACION_S;
export const RETO_SILENCIO = [RETO.t0 - 0.2, RETO.t0 + RETO_S];
export const GP64F = marcoLG({ T, planos: PLANOS, pinta, sfx: SFX, clave: CLAVE, audio: "audio/gp64f-monitorear.mp3", golpes: GOLPES, reto: RETO });
