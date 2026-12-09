/*
 * Gestión de Proyectos · GP-51 «Dirigir al equipo», formato «Felicidades» (gp51f).
 * Una idea: ante un conflicto, primero lo intentan los implicados; si crece, el director interviene pronto y en
 *   privado. Técnicas: retirarse/eludir, suavizar/adaptarse, consensuar/conciliar, forzar/dirigir y
 *   colaborar/resolver el problema (puede llevar a ganar-ganar).
 * Fuente: PMBOK 6.ª ed., Parte 1, 9.5 Dirigir al Equipo: 9.5.2.1 gestión de conflictos (las cinco técnicas).
 */
import { TINTA } from "../../comun/base.jsx";
import { crearTiempo } from "../../comun/tiempo.js";
import { hazSfx, mover } from "../../comun/Video.jsx";
import { EscenaV3, Rotulo, sfxReto, RETO_S } from "../../comun/v3.jsx";
import { Actor } from "../lg/piezas.jsx";
import { marcoLG, golpe } from "../lg/marco.jsx";
import { Chip, Tablon, Chispas, Logro, Globo, rampa, sale, pulso, lerp, rebote, VERDE3, ROJO3, AZUL3, MANGO } from "../gpf/piezas.jsx";
import DATOS from "./tiempos.json";

const T = crearTiempo(DATOS, { extra: [0.3, 0.25, 0.3, 0.3, 0.3, 0.3, 0.3, RETO_S + 0.4, 0.25, 0.3, 0.3, 0.25] });
const { S, E, W } = T;
const M = {
  discuten: W(1, "discuten", 0.2), horno1: W(1, "horno", 0.6), seis: W(1, "seis", 0.85),
  crece: W(2, "crece", 0.9),
  resuelvan: W(3, "resuelvan", 0.3), reune: W(3, "reúne", 0.65), privado: W(3, "privado", 0.95),
  forzar: W(4, "forzar", 0.15), gana4: W(4, "gana", 0.75), pierde4: W(4, "pierde", 0.95),
  consensuar: W(5, "consensuar", 0.12), media: W(5, "media", 0.3), ceden: W(5, "ceden", 0.6), pierden: W(5, "pierden", 0.95),
  escucha: W(6, "escucha", 0.2), pan6: W(6, "pan", 0.5), tortas: W(6, "tortas", 0.75), calor: W(6, "calor", 0.95),
  trampa: W(7, "trampa", 0.2), diferencia: W(7, "diferencia", 0.95),
  no: W(8, "No", 0.03), suman: W(8, "suman", 0.15), dos8: W(8, "dos", 0.35), primero8: W(8, "primero", 0.6), enfria: W(8, "enfría", 0.95),
  feli: W(9, "Felicidades", 0.05), problema9: W(9, "problema", 0.95),
  retirarse: W(10, "retirarse", 0.2), suavizar: W(10, "suavizar", 0.65),
  sirve: W(11, "sirve", 0.1), unido: W(11, "unido", 0.95),
  ahora: W(12, "Ahora", 0.05), conflicto12: W(12, "conflicto", 0.35), tecnica: W(12, "técnica", 0.85),
};
const RETO = { t0: E(7) + 0.2, a: "Sí, mitad y mitad", b: "No, a veces ganan los dos", gana: "b", y: 1000, pregunta: "¿Siempre es mejor partir la diferencia?" };
const GOLPES = [{ t: M.seis, f: 0.45 }, { t: M.crece, f: 0.4 }, { t: M.pierde4, f: 0.45 }, { t: M.pierden, f: 0.35 }, { t: RETO.t0 + RETO_S, f: 0.6 }, { t: M.dos8, f: 0.5 }, { t: M.feli, f: 0.75 }, { t: M.ahora + 0.35, f: 0.6 }];
const im = golpe(GOLPES);

const PLANOS = [
  { tipo: "inicio", desde: 0 },
  { tipo: "opciones", desde: S(3) - 0.35, entra: "barrido" },
  { tipo: "logro", desde: S(9) - 0.25, entra: "destello" },
  { tipo: "sirve", desde: S(11) - 0.3, entra: "barrido-izq" },
  { tipo: "cierre", desde: S(12) - 0.3, entra: "zoom" },
];
const PIA = { esp: "hamster-gorra", semilla: 7 };
const RAMON = { esp: "perro-corbatin", semilla: 9 };
const CARMEN = { esp: "gato-gafas", semilla: 6 };

function Horno({ x, y, t, calor = 1, esc = 1 }) {
  return (
    <div style={{ position: "absolute", left: x - 180 * esc, top: y - 180 * esc, width: 360 * esc, height: 380 * esc }}>
      <div style={{ position: "absolute", inset: 0, background: "#C9A27A", border: `9px solid ${TINTA}`, borderRadius: 28 }} />
      <div style={{ position: "absolute", left: "14%", top: "18%", width: "72%", height: "54%", background: `rgba(255,${120 + 100 * (1 - calor)},60,${0.4 + 0.4 * calor})`, border: `8px solid ${TINTA}`, borderRadius: 16 }} />
      <div style={{ position: "absolute", left: 0, right: 0, top: "80%", textAlign: "center", fontFamily: "Sora", fontWeight: 800, fontSize: 40 * esc, color: TINTA }}>🌡️ {Math.round(140 + 80 * calor)}°</div>
    </div>
  );
}

function Inicio({ t }) {
  const g = im(t);
  const cam = mover(t, { s: 1.1, x: 540, y: 980 }, [{ a: S(2) - 0.3, b: S(2) + 0.6, s: 1.0, x: 540, y: 920 }]);
  const tira = 30 * Math.sin(t * 7) * rampa(t, M.discuten - 0.3, 0.3);
  const crece = rampa(t, M.crece - 0.6, 0.6);
  return (
    <EscenaV3 cam={cam} mundo="taller" t={t} dx={g.dx} dy={g.dy}>
      <Horno x={540 + tira * 0.2} y={720} t={t} />
      <Globo x={250} y={300} w={380} txt="«¡a las 6, yo!»" p={rampa(t, 0.05, 0.3)} cx={190} tam={48} />
      <Globo x={830} y={300} w={380} txt="«¡no, yo!»" p={rampa(t, M.discuten, 0.3)} cx={880} tam={48} />
      {crece > 0 && <div style={{ position: "absolute", left: 390, top: 280, fontSize: 120 + 120 * sale(crece), transform: `rotate(${8 * Math.sin(t * 9)}deg)` }}>💥</div>}
      <Actor esp={RAMON.esp} x={200 - tira} y={1640} t={t} alto={420} semilla={RAMON.semilla} cara="triste" bd={-90 * pulso(t, 0.1, 1.2)} />
      <Actor esp={CARMEN.esp} x={880 + tira} y={1640} t={t} alto={420} semilla={CARMEN.semilla} cara="triste" bi={-90 * pulso(t, M.discuten, 1.2)} />
      <Actor esp={PIA.esp} x={540} y={1700} t={t} alto={280} semilla={PIA.semilla} cara="tranquila" op={rampa(t, M.crece - 0.3, 0.3)} />
    </EscenaV3>
  );
}

function Opciones({ t }) {
  const g = im(t);
  const cam = mover(t, { s: 1.02, x: 540, y: 880 }, [{ a: S(6) - 0.2, b: S(6) + 0.6, s: 1.04, x: 540, y: 900 }]);
  const enReto = t > RETO.t0 - 0.2 && t < S(9);
  const f3 = rampa(t, M.reune - 0.3, 0.4) * (1 - rampa(t, M.forzar - 0.5, 0.3));
  const f4 = rampa(t, M.forzar - 0.3, 0.4) * (1 - rampa(t, M.consensuar - 0.5, 0.3));
  const f5 = rampa(t, M.consensuar - 0.3, 0.4) * (1 - rampa(t, M.escucha - 0.5, 0.3));
  const f6 = rampa(t, M.escucha - 0.3, 0.4) * (1 - rampa(t, M.trampa - 0.4, 0.3));
  const fr = rampa(t, M.suman - 0.3, 0.5);
  const enf = rampa(t, M.primero8, 1.6);
  const reunidos = rampa(t, M.reune - 0.3, 0.6);
  return (
    <EscenaV3 cam={cam} mundo="taller" t={t} dx={g.dx} dy={g.dy}>
      <Chip x={540} y={250} ic="1️⃣" txt="que lo intenten ellos" p={rampa(t, M.resuelvan - 0.3, 0.3) * (1 - rampa(t, M.forzar - 0.5, 0.3))} tam={46} fondo="#FFFDF6" giro={-1} />
      <Chip x={540} y={400} ic="🚪" txt="pronto y en privado" p={f3} tam={50} fondo="#DDE3FF" marca={AZUL3} giro={2} />
      <Tablon x={540} y={380} w={620} h={160} txt="💪 forzar" tam={60} p={f4} alto={520} color="#FFD3C8" giro={-1} />
      <Chip x={330} y={700} ic="🏆" txt="gana uno" p={rampa(t, M.gana4 - 0.3, 0.3) * f4} tam={48} fondo="#FFFDF6" giro={-3} />
      <Chip x={760} y={700} ic="😞" txt="pierde otro" p={rampa(t, M.pierde4 - 0.3, 0.3) * f4} tam={48} fondo="#FFE1D8" marca={ROJO3} giro={3} />
      <Tablon x={540} y={380} w={620} h={160} txt="🤝 consensuar" tam={60} p={f5} alto={520} color="#FFF0C8" giro={1} />
      <Chip x={540} y={700} ic="⏱️" txt="30 min cada uno" p={rampa(t, M.media - 0.3, 0.3) * f5} tam={48} fondo="#FFFDF6" giro={-1} />
      <Chip x={540} y={830} ic="😐" txt="los dos ceden algo" p={rampa(t, M.ceden - 0.3, 0.3) * f5} tam={46} fondo="#FFFDF6" giro={1} />
      <Chip x={540} y={560} ic="🍞" txt="pan: mucho calor" p={rampa(t, M.pan6 - 0.3, 0.3) * f6} tam={44} fondo="#FFE1D8" giro={-2} />
      <Chip x={540} y={700} ic="🎂" txt="tortas: menos calor" p={rampa(t, M.tortas - 0.3, 0.3) * f6} tam={44} fondo="#DDE3FF" giro={2} />
      {fr > 0 && <>
        <Horno x={540} y={460} t={t} calor={1 - 0.75 * sale(enf)} esc={0.8} />
        <Chip x={260} y={820} ic="🍞" txt="6:00 Ramón" p={rampa(t, M.primero8 - 0.3, 0.3)} tam={44} fondo="#FFE1D8" giro={-2} />
        <Chip x={820} y={820} ic="🎂" txt="después, Carmen" p={rampa(t, M.enfria - 0.4, 0.3)} tam={44} fondo="#DDF5E6" marca={VERDE3} giro={2} />
      </>}
      <Actor esp={RAMON.esp} x={enReto ? 110 : lerp(160, 260, sale(reunidos))} y={1640} t={t} alto={350} semilla={RAMON.semilla} cara={t > M.dos8 ? "estrellas" : t > M.gana4 && t < M.consensuar ? "feliz" : "tranquila"} op={enReto ? 0.5 : 1} />
      <Actor esp={PIA.esp} x={540} y={1690} t={t} alto={300} semilla={PIA.semilla} cara={t > M.no && t < E(8) ? "guino" : "feliz"} op={enReto ? 0.5 : 1} bd={-90 * pulso(t, M.escucha - 0.2, 1)} />
      <Actor esp={CARMEN.esp} x={enReto ? 970 : lerp(920, 820, sale(reunidos))} y={1640} t={t} alto={350} semilla={CARMEN.semilla} cara={t > M.dos8 ? "estrellas" : t > M.pierde4 - 0.2 && t < M.consensuar ? "triste" : "tranquila"} op={enReto ? 0.5 : 1} />
    </EscenaV3>
  );
}

function LogroPlano({ t }) {
  const g = im(t);
  const cam = mover(t, { s: 1.06, x: 540, y: 820 }, [{ a: M.feli - 0.1, b: M.feli + 0.9, s: 0.98, x: 540, y: 900 }]);
  const luz = rampa(t, M.feli - 0.15, 0.5);
  return (
    <EscenaV3 cam={cam} mundo="taller" t={t} dx={g.dx} dy={g.dy}>
      <div style={{ position: "absolute", left: 360, top: 240, fontSize: 280, transform: `scale(${1 + 0.08 * luz}) rotate(${4 * Math.sin(t * 2)}deg)` }}>🤝</div>
      <Chip x={300} y={640} ic="🙈" txt="retirarse" p={rampa(t, M.retirarse - 0.3, 0.3)} tam={42} fondo="#FFFDF6" giro={-3} />
      <Chip x={780} y={640} ic="🕊️" txt="suavizar" p={rampa(t, M.suavizar - 0.3, 0.3)} tam={42} fondo="#FFFDF6" giro={3} />
      <Logro t={t} t0={M.feli + 0.1} hasta={T.DURACION_S} termino="COLABORAR" nombre="o resolver el problema" x={540} y={1000} tam={140} ancho={48} />
      <Chispas x={540} y={400} t={t} t0={M.feli} color={MANGO} r={380} />
      <Actor esp={RAMON.esp} x={160} y={1600} t={t} alto={380} semilla={RAMON.semilla} cara="estrellas" salto={60 * pulso(t, M.feli + 0.2, 0.5)} />
      <Actor esp={CARMEN.esp} x={910} y={1600} t={t} alto={380} semilla={CARMEN.semilla} cara="estrellas" salto={60 * pulso(t, M.feli + 0.4, 0.5)} />
      <Actor esp={PIA.esp} x={540} y={1660} t={t} alto={340} semilla={PIA.semilla} cara="estrellas"
        salto={110 * pulso(t, M.feli, 0.6)} aplasta={0.14 * pulso(t, M.feli - 0.25, 0.25)} bi={-90 * luz} bd={-90 * luz} />
    </EscenaV3>
  );
}

function Sirve({ t }) {
  const g = im(t);
  const cam = mover(t, { s: 1.0, x: 540, y: 900 }, [{ a: S(11), b: E(11), s: 1.04, x: 540, y: 860 }]);
  const junta = rampa(t, M.sirve + 0.2, 0.8);
  return (
    <EscenaV3 cam={cam} mundo="taller" t={t} dx={g.dx} dy={g.dy}>
      <Rotulo x={540} y={300} txt="💪 equipo más unido" p={rampa(t, M.unido - 0.6, 0.35)} tam={58} fondo="#DDF5E6" giro={-1} />
      {junta > 0.6 && <div style={{ position: "absolute", left: 470, top: 1050, fontSize: 130, transform: `scale(${rebote(rampa(t, M.sirve + 0.7, 0.3))})` }}>❤️</div>}
      <Actor esp={RAMON.esp} x={lerp(200, 380, sale(junta))} y={1620} t={t} alto={420} semilla={RAMON.semilla} cara="feliz" />
      <Actor esp={CARMEN.esp} x={lerp(880, 700, sale(junta))} y={1620} t={t} alto={420} semilla={CARMEN.semilla} cara="feliz" />
    </EscenaV3>
  );
}

const TEC = ["🙈 retirarse", "🕊️ suavizar", "🤝 consensuar", "💪 forzar", "✨ colaborar"];
function Cierre({ t }) {
  const g = im(t);
  const cam = mover(t, { s: 1.0, x: 540, y: 900 }, [{ a: M.ahora + 0.4, b: T.DURACION_S, s: 1.08, x: 540, y: 820 }]);
  return (
    <EscenaV3 cam={cam} mundo="taller" t={t} dx={g.dx} dy={g.dy}>
      <Tablon x={540} y={200} w={820} h={200} txt="⚡ tu conflicto: ______" tam={52} p={rampa(t, S(12) - 0.3, 0.5)} alto={700} color="#F2D9A6" giro={-1} />
      {TEC.map((x, k) => <Chip key={k} x={540} y={560 + k * 120} ic="⬜" txt={x} p={rampa(t, M.tecnica - 0.6 + k * 0.12, 0.3)} tam={42} fondo="#FFFDF6" giro={[2, -1, 1, -2, 1][k] + 2 * Math.sin(t * 4 + k)} />)}
      <Actor esp={PIA.esp} x={900} y={1560} t={t} alto={420} semilla={PIA.semilla} cara="guino" bd={-80 * pulso(t, M.ahora + 0.4, 1.4)} />
    </EscenaV3>
  );
}

const pinta = (p, t) => {
  if (p.tipo === "inicio") return <Inicio t={t} />;
  if (p.tipo === "opciones") return <Opciones t={t} />;
  if (p.tipo === "logro") return <LogroPlano t={t} />;
  if (p.tipo === "sirve") return <Sirve t={t} />;
  return <Cierre t={t} />;
};

const [SFX, fx] = hazSfx();
fx(0.05, "pop-suave", 0.24); fx(M.discuten, "pop-suave", 0.24); fx(M.seis, "bocina", 0.14); fx(M.crece - 0.6, "golpe", 0.24);
fx(S(3) - 0.35, "el-whoosh", 0.3); fx(M.resuelvan - 0.3, "pop-suave", 0.2); fx(M.reune - 0.3, "pasos", 0.22);
fx(M.forzar - 0.3, "el-mazo", 0.26); fx(M.gana4 - 0.3, "pop-suave", 0.2); fx(M.pierde4 - 0.3, "el-hueco", 0.24);
fx(M.consensuar - 0.3, "el-madera-cae", 0.24); fx(M.media - 0.3, "el-tictac", 0.2); fx(M.ceden - 0.3, "suspiro", 0.2);
fx(M.pan6 - 0.3, "pop-suave", 0.2); fx(M.tortas - 0.3, "pop-suave", 0.2);
fx(M.trampa - 0.2, "el-hueco", 0.3);
sfxReto(fx, RETO.t0);
fx(M.suman - 0.3, "el-horno", 0.22); fx(M.primero8 - 0.3, "pop-suave", 0.2); fx(M.enfria - 0.4, "el-correcto", 0.26);
fx(M.feli - 0.2, "el-luces", 0.4); fx(M.feli, "el-logro", 0.45); fx(M.retirarse - 0.3, "pop-suave", 0.2); fx(M.suavizar - 0.3, "pop-suave", 0.2);
fx(S(11) - 0.3, "el-whoosh", 0.3); fx(M.sirve + 0.7, "ding", 0.22); fx(M.unido - 0.6, "el-correcto", 0.24);
fx(S(12) - 0.3, "el-whoosh", 0.3); fx(S(12) - 0.3 + 0.28, "el-bloque-cae", 0.3); TEC.forEach((_, k) => fx(M.tecnica - 0.6 + k * 0.12, "pop-suave", 0.16));

const CLAVE = /^(discuten|crece\.?|privado\.?|forzar:?|consensuar:?|escucha|No\.?|dos:?|Felicidades:?|colaborar,?|problema\.?|unido\.?)[.,:;?…!¡»]*$/i;
export const DURACION = T.DURACION_S;
export const RETO_SILENCIO = [RETO.t0 - 0.2, RETO.t0 + RETO_S];
export const GP51F = marcoLG({ T, planos: PLANOS, pinta, sfx: SFX, clave: CLAVE, audio: "audio/gp51f-conflictos.mp3", golpes: GOLPES, reto: RETO });
