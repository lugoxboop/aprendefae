/*
 * Gestión de Proyectos · GP-68 «Cerrar el proyecto o fase», formato «Felicidades» (gp68f).
 * Una idea: un proyecto se cierra paso a paso (aceptación, transferencia, lecciones, informe final, archivo y equipo
 *   liberado), incluso si se cancela a la mitad.
 * Fuente: PMBOK 6.ª ed., Parte 1, 4.7 Cerrar el Proyecto o Fase (pp. 121-128): finalizar todas las actividades del
 *   proyecto, fase o contrato; confirmar la aceptación de los entregables y que no queden incidentes abiertos;
 *   transferir el resultado a operaciones; lecciones aprendidas; informe final (alcance, calidad, costo, cronograma,
 *   riesgos e incidentes); archivar y liberar recursos; si el proyecto se da por concluido antes de su terminación, se
 *   documenta por qué y se transfieren los entregables terminados y sin terminar (p. 127).
 */
import { TINTA } from "../../comun/base.jsx";
import { crearTiempo } from "../../comun/tiempo.js";
import { hazSfx, mover } from "../../comun/Video.jsx";
import { EscenaV3, Rotulo, sfxReto, RETO_S } from "../../comun/v3.jsx";
import { Actor } from "../lg/piezas.jsx";
import { marcoLG, golpe } from "../lg/marco.jsx";
import { Hoja, Chip, Tablon, Polvo, Chispas, Logro, Flecha, arco, rampa, sale, pulso, lerp, rebote, VERDE3, ROJO3, MANGO } from "../gpf/piezas.jsx";
import DATOS from "./tiempos.json";

const T = crearTiempo(DATOS, { extra: [0.3, 0.25, 0.25, 0.3, 0.3, 0.3, 0.3, 0.2, RETO_S + 0.4, 0.25, 0.3, 0.25] });
const { S, E, W } = T;
const M = {
  exito: W(1, "éxito", 0.4), dormir: W(1, "dormir", 0.95),
  termina: W(2, "termina", 0.4), trabajo: W(2, "trabajo", 0.95),
  aceptados: W(3, "aceptados", 0.45), incidente: W(3, "incidente", 0.85),
  transfiere: W(4, "transfiere", 0.2), toldos: W(4, "toldos", 0.4), horno: W(4, "horno", 0.55), panaderia: W(4, "panadería", 0.95),
  lecciones: W(5, "lecciones", 0.25), bien: W(5, "bien", 0.6), distinto: W(5, "distinto", 0.95),
  informe: W(6, "informe", 0.25), alcance: W(6, "alcance", 0.45), calidad: W(6, "calidad", 0.55), costos: W(6, "costos", 0.65), cronograma: W(6, "cronograma", 0.8), riesgos: W(6, "riesgos", 0.95),
  archiva: W(7, "Archiva", 0.1), libera: W(7, "libera", 0.5), celebra: W(7, "celebra", 0.9),
  trampa: W(8, "trampa", 0.2), cancela: W(8, "cancela", 0.55),
  si: W(9, "Sí", 0.05), por: W(9, "por", 0.2), terminado: W(9, "terminado", 0.6), sin: W(9, "sin", 0.85),
  feli: W(10, "Felicidades", 0.05),
  sirve: W(11, "sirve", 0.1), organizacion: W(11, "organización", 0.55), proximo: W(11, "próximo", 0.85),
  ahora: W(12, "Ahora", 0.05), informe12: W(12, "informe", 0.35), cinco: W(12, "cinco", 0.6), celebra12: W(12, "celebra", 0.95),
};
const RETO = { t0: E(8) + 0.2, a: "No, se abandona", b: "Sí, también", gana: "b", y: 1170, pregunta: "¿Cancelado, también se cierra?" };
const GOLPES = [{ t: M.exito, f: 0.4 }, { t: M.termina, f: 0.5 }, { t: M.aceptados, f: 0.4 }, { t: M.panaderia, f: 0.4 }, { t: M.informe, f: 0.4 }, { t: M.celebra, f: 0.6 }, { t: RETO.t0 + RETO_S, f: 0.6 }, { t: M.feli, f: 0.75 }, { t: M.ahora + 0.35, f: 0.6 }];
const im = golpe(GOLPES);

const PLANOS = [
  { tipo: "inicio", desde: 0 },
  { tipo: "lista", desde: S(3) - 0.35, entra: "barrido" },
  { tipo: "cancela", desde: S(8) - 0.3, entra: "barrido-izq" },
  { tipo: "logro", desde: S(10) - 0.25, entra: "destello" },
  { tipo: "cierre", desde: S(12) - 0.3, entra: "zoom" },
];
const PIA = { esp: "hamster-gorra", semilla: 7 };
const RAMON = { esp: "perro-corbatin", semilla: 9 };

function Confeti({ t, t0, n = 26 }) {
  const p = t - t0;
  if (p < 0 || p > 3) return null;
  return <>{Array.from({ length: n }, (_, k) => {
    const x = 540 + ((k * 211) % 900) - 450, vy = 300 + ((k * 97) % 300);
    return <div key={k} style={{ position: "absolute", left: x + 60 * Math.sin(p * 3 + k), top: 200 + vy * p * 1.6 - 200 * p, width: 22, height: 34, borderRadius: 6,
      background: [MANGO, ROJO3, VERDE3, "#3B6FE0", "#C77DDB"][k % 5], transform: `rotate(${p * 400 + k * 40}deg)`, opacity: 1 - p / 3 }} />;
  })}</>;
}

function Inicio({ t }) {
  const g = im(t);
  const cam = mover(t, { s: 1.08, x: 540, y: 980 }, [{ a: S(2) - 0.3, b: S(2) + 0.5, s: 1.0, x: 540, y: 900 }]);
  const sueno = rampa(t, M.dormir - 0.6, 0.5);
  return (
    <EscenaV3 cam={cam} mundo="taller" t={t} dx={g.dx} dy={g.dy}>
      <Confeti t={t} t0={-0.4} />
      <Tablon x={540} y={220} w={620} h={220} txt="🎪 ¡éxito!" sub="la feria terminó" tam={72} p={rampa(t, -0.3, 0.4)} alto={600} color="#FFF0C8" giro={-2} brillo={0.4 * (1 - rampa(t, S(2) - 0.3, 0.5))} />
      {sueno > 0 && <div style={{ position: "absolute", left: 700, top: 980 - 30 * Math.sin(t * 2), fontSize: 110, opacity: sueno * (1 - rampa(t, M.termina - 0.3, 0.3)) }}>💤</div>}
      <Rotulo x={540} y={700} txt="⛔ todavía no termina" p={rampa(t, M.termina - 0.3, 0.3)} tam={56} fondo="#FFE1D8" giro={2} />
      <Chip x={540} y={860} ic="🔨" txt="trabajo: ✔   proyecto: …" p={rampa(t, M.trabajo - 0.4, 0.3)} tam={44} fondo="#FFFDF6" giro={-2} />
      <Actor esp={RAMON.esp} x={190} y={1560} t={t} alto={420} semilla={RAMON.semilla} cara="feliz" salto={40 * pulso(t, 0, 0.5)} />
      <Actor esp={PIA.esp} x={880} y={1560} t={t} alto={440} semilla={PIA.semilla} cara={t < M.dormir - 0.6 ? "feliz" : t < M.termina ? "tranquila" : "triste"}
        ladeo={10 * sueno * (1 - rampa(t, M.termina - 0.3, 0.3))} salto={50 * pulso(t, 0, 0.5)} />
    </EscenaV3>
  );
}

/* la lista del cierre: cada paso se marca con ✅ */
const PASOS = [
  { ic: "📦", txt: "entregables aceptados", t0: M.aceptados },
  { ic: "🧯", txt: "incidentes abiertos: 0", t0: M.incidente },
  { ic: "🤝", txt: "resultado transferido", t0: M.panaderia },
  { ic: "📚", txt: "lecciones aprendidas", t0: M.distinto },
  { ic: "📄", txt: "informe final", t0: M.riesgos },
  { ic: "🗄️", txt: "archivo · equipo libre", t0: M.libera },
];
function Lista({ t, ancho = 940, y = 120, todo = false }) {
  return (
    <Tablon x={540} y={y} w={ancho} h={700} txt="" p={todo ? 1 : rampa(t, S(3) - 0.35, 0.5)} alto={700} color="#FFFDF6" giro={-0.6}>
      <div style={{ position: "absolute", left: 30, top: 18, fontFamily: "Sora", fontWeight: 800, fontSize: 50 }}>✅ cierre del proyecto</div>
      {PASOS.map((p, k) => {
        const hecho = todo ? 1 : rampa(t, p.t0 - 0.2, 0.3);
        return (
          <div key={p.txt} style={{ position: "absolute", left: 30, top: 110 + k * 95, display: "flex", alignItems: "center", gap: 18, fontFamily: "Inter", fontWeight: 800, fontSize: 42, color: TINTA, opacity: todo || t > p.t0 - 1.4 ? 1 : 0.35 }}>
            <div style={{ width: 62, height: 62, border: `6px solid ${TINTA}`, borderRadius: 14, background: hecho > 0 ? "#DDF5E6" : "#FFFDF6", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 46, color: VERDE3 }}>
              {hecho > 0 && <span style={{ transform: `scale(${rebote(hecho)})` }}>✔</span>}
            </div>
            <span>{p.ic} {p.txt}</span>
          </div>
        );
      })}
    </Tablon>
  );
}

function ListaPlano({ t }) {
  const g = im(t);
  const cam = mover(t, { s: 1.0, x: 540, y: 900 }, [{ a: S(5) - 0.2, b: S(5) + 0.5, s: 1.03, x: 540, y: 880 }, { a: S(7) - 0.2, b: S(7) + 0.5, s: 1.0, x: 540, y: 900 }]);
  const vuela = rampa(t, M.toldos - 0.3, 1.0);
  const a1 = arco(vuela, 840, 1180, 230, 1150, 240, -20);
  const a2 = arco(rampa(t, M.horno - 0.3, 1.0), 840, 1180, 260, 1150, 280, -20);
  const enTransf = t > S(4) - 0.3 && t < S(5) - 0.3;
  return (
    <EscenaV3 cam={cam} mundo="taller" t={t} dx={g.dx} dy={g.dy}>
      <Lista t={t} />
      <Polvo x={540} y={820} w={940} t={t} t0={S(3) - 0.05} />
      {/* 3: incidentes */}
      <Chip x={540} y={940} ic="🧯" txt="0 incidentes" p={rampa(t, M.incidente - 0.4, 0.3) * (1 - rampa(t, S(4) - 0.3, 0.3))} tam={50} fondo="#DDF5E6" giro={-2} />
      {/* 4: transferir a la panadería */}
      {enTransf && vuela > 0 && vuela < 1 && <div style={{ position: "absolute", left: a1.x - 60, top: a1.y - 60, fontSize: 110, transform: `rotate(${a1.giro}deg)` }}>⛱️</div>}
      {enTransf && t > M.horno - 0.3 && t < M.horno + 0.7 && <div style={{ position: "absolute", left: a2.x - 60, top: a2.y - 60, fontSize: 110, transform: `rotate(${a2.giro}deg)` }}>🔥</div>}
      <Chip x={300} y={940} ic="🥖" txt="equipo de la panadería" p={rampa(t, M.transfiere - 0.3, 0.3) * (1 - rampa(t, S(5) - 0.3, 0.3))} tam={46} fondo="#FFF0C8" giro={2} />
      {/* 5: lecciones */}
      <Chip x={330} y={940} ic="👍" txt="salió bien" p={rampa(t, M.bien - 0.4, 0.3) * (1 - rampa(t, S(6) - 0.3, 0.3))} tam={54} fondo="#DDF5E6" giro={-3} />
      <Chip x={750} y={940} ic="🔁" txt="haría distinto" p={rampa(t, M.distinto - 0.5, 0.3) * (1 - rampa(t, S(6) - 0.3, 0.3))} tam={54} fondo="#FFE1D8" giro={3} />
      {/* 6: informe final */}
      {["🎯 alcance", "⭐ calidad", "💰 costos", "🗓️ cronograma", "⚠️ riesgos"].map((n, k) => {
        const m = [M.alcance, M.calidad, M.costos, M.cronograma, M.riesgos][k];
        return <Chip key={n} x={[230, 540, 850, 360, 720][k]} y={k < 3 ? 930 : 1040} ic="" txt={n} p={rampa(t, m - 0.3, 0.3) * (1 - rampa(t, S(7) - 0.3, 0.3))} tam={46} fondo="#FFFDF6" giro={[-3, 2, -2, 3, -1][k]} />;
      })}
      {/* 7: archivo y celebración */}
      <Chip x={330} y={940} ic="🗄️" txt="archivado" p={rampa(t, M.archiva - 0.3, 0.3) * (1 - rampa(t, E(7) + 0.4, 0.3))} tam={54} fondo="#EEE6FF" giro={-2} />
      <Chip x={760} y={940} ic="👋" txt="equipo libre" p={rampa(t, M.libera - 0.3, 0.3) * (1 - rampa(t, E(7) + 0.4, 0.3))} tam={54} fondo="#DDF5E6" giro={2} />
      <Confeti t={t} t0={M.celebra - 0.3} />
      <Actor esp={RAMON.esp} x={170} y={1600} t={t} alto={400} semilla={RAMON.semilla} cara="feliz" salto={40 * pulso(t, M.panaderia - 0.3, 0.5) + 60 * pulso(t, M.celebra - 0.3, 0.5)} bi={-90 * pulso(t, M.toldos + 0.3, 1.2)} />
      <Actor esp={PIA.esp} x={910} y={1600} t={t} alto={420} semilla={PIA.semilla} cara={t > M.celebra - 0.3 ? "estrellas" : "feliz"}
        bd={-80 * pulso(t, M.aceptados - 0.3, 1) - 80 * pulso(t, M.informe - 0.3, 1)} salto={80 * pulso(t, M.celebra - 0.2, 0.6)} />
    </EscenaV3>
  );
}

/* el carrito a medio hacer: el proyecto cancelado también se cierra */
function Cancela({ t }) {
  const g = im(t);
  const cam = mover(t, { s: 1.0, x: 540, y: 900 }, [{ a: S(9) - 0.2, b: S(9) + 0.5, s: 1.04, x: 560, y: 880 }]);
  const enReto = t > RETO.t0 - 0.2 && t < S(9) + 0.3;
  const corte = rampa(t, M.cancela - 0.3, 0.4);
  return (
    <EscenaV3 cam={cam} mundo="taller" t={t} dx={g.dx} dy={g.dy}>
      <Tablon x={540} y={200} w={760} h={180} txt="🚫 proyecto cancelado" tam={54} p={rampa(t, S(8) - 0.3, 0.5)} alto={600} color="#FFE1D8" giro={-1} />
      {/* barra de avance cortada a la mitad */}
      <div style={{ position: "absolute", left: 140, top: 480, width: 800, height: 90, border: `8px solid ${TINTA}`, borderRadius: 20, background: "#FFFDF6", overflow: "hidden", opacity: rampa(t, S(8) - 0.1, 0.3) }}>
        <div style={{ width: `${50 * sale(rampa(t, S(8), 1.0))}%`, height: "100%", background: VERDE3 }} />
      </div>
      {corte > 0 && <div style={{ position: "absolute", left: 520, top: 440, width: 40, height: 170, fontSize: 90, transform: `rotate(${-20 + 20 * corte}deg) scale(${rebote(corte)})` }}>✂️</div>}
      <Chip x={540} y={760} ic="📝" txt="por qué se canceló" p={rampa(t, M.por - 0.3, 0.3)} tam={48} fondo="#FFF0C8" giro={-2} op={enReto ? 0 : 1} />
      <Chip x={330} y={920} ic="✅" txt="lo terminado" p={rampa(t, M.terminado - 0.3, 0.3)} tam={44} fondo="#DDF5E6" giro={-3} op={enReto ? 0 : 1} />
      <Chip x={760} y={920} ic="🚧" txt="lo sin terminar" p={rampa(t, M.sin - 0.3, 0.3)} tam={44} fondo="#FFE1D8" giro={3} op={enReto ? 0 : 1} />
      <Actor esp={RAMON.esp} x={170} y={1600} t={t} alto={380} semilla={RAMON.semilla} cara="triste" op={enReto ? 0.6 : 1} />
      <Actor esp={PIA.esp} x={enReto ? 990 : 910} y={1600} t={t} alto={400} semilla={PIA.semilla} cara={t > M.si && t < E(9) ? "guino" : "tranquila"} bd={-80 * pulso(t, M.por - 0.3, 1.1)} />
    </EscenaV3>
  );
}

function LogroPlano({ t }) {
  const g = im(t);
  const cam = mover(t, { s: 1.06, x: 540, y: 820 }, [{ a: M.feli - 0.1, b: M.feli + 0.9, s: 0.98, x: 540, y: 900 }]);
  const luz = rampa(t, M.feli - 0.15, 0.5);
  const fin = S(11) - 0.2;
  const prox = rampa(t, M.proximo - 0.4, 0.5);
  return (
    <EscenaV3 cam={cam} mundo="taller" t={t} dx={g.dx} dy={g.dy}>
      <Lista t={t} todo y={100} ancho={880} />
      <Confeti t={t} t0={M.feli} n={34} />
      <Logro t={t} t0={M.feli + 0.1} hasta={fin} termino="CERRADO" nombre="el proyecto" x={540} y={1000} tam={160} />
      <Chip x={270} y={980} ic="📚" txt="lo aprendido" p={rampa(t, M.organizacion - 0.5, 0.3)} tam={50} fondo="#FFF0C8" giro={-2} />
      <Flecha x1={480} y1={980} x2={650} y2={980} p={prox} curva={-50} />
      <Chip x={830} y={980} ic="🚀" txt="próximo" p={prox} tam={50} fondo="#DDF5E6" giro={2} />
      <Actor esp={RAMON.esp} x={170} y={1580} t={t} alto={380} semilla={RAMON.semilla} cara="feliz" op={rampa(t, fin, 0.4)} />
      <Actor esp={PIA.esp} x={910} y={1560} t={t} alto={430} semilla={PIA.semilla} cara={t < fin ? "estrellas" : "feliz"}
        salto={120 * pulso(t, M.feli, 0.6) + 50 * pulso(t, M.feli + 0.6, 0.45)} aplasta={0.14 * pulso(t, M.feli - 0.25, 0.25) + 0.12 * pulso(t, M.feli + 0.55, 0.15)}
        bi={-90 * luz * (t < fin ? 1 : 0)} bd={-90 * luz * (t < fin ? 1 : 0)} />
    </EscenaV3>
  );
}

function Cierre({ t }) {
  const g = im(t);
  const cam = mover(t, { s: 1.0, x: 540, y: 900 }, [{ a: M.ahora + 0.4, b: T.DURACION_S, s: 1.08, x: 540, y: 820 }]);
  return (
    <EscenaV3 cam={cam} mundo="taller" t={t} dx={g.dx} dy={g.dy}>
      <Hoja x={540} y={150} w={780} h={760} titulo="📄 Tu informe final" t={t} p={rampa(t, S(12) - 0.3, 0.5)}
        filas={[0, 1, 2, 3, 4].map((k) => ({ txt: `${k + 1}. ______________`, t0: M.cinco - 0.3 + k * 0.15, y: 150 + k * 110, tam: 56, d: 0.4 }))} giro={-1} />
      <Confeti t={t} t0={M.celebra12 - 0.3} />
      <Actor esp={PIA.esp} x={900} y={1540} t={t} alto={440} semilla={PIA.semilla} cara="guino" bd={-80 * pulso(t, M.ahora + 0.4, 1.4)} salto={60 * pulso(t, M.celebra12 - 0.2, 0.5)} />
    </EscenaV3>
  );
}

const pinta = (p, t) => {
  if (p.tipo === "inicio") return <Inicio t={t} />;
  if (p.tipo === "lista") return <ListaPlano t={t} />;
  if (p.tipo === "cancela") return <Cancela t={t} />;
  if (p.tipo === "logro") return <LogroPlano t={t} />;
  return <Cierre t={t} />;
};

const [SFX, fx] = hazSfx();
fx(0.0, "el-logro", 0.25); fx(M.dormir - 0.6, "pop-suave", 0.2); fx(M.termina - 0.3, "el-hueco", 0.3); fx(M.trabajo - 0.4, "pop-suave", 0.25);
fx(S(3) - 0.35, "el-whoosh", 0.3); fx(S(3) - 0.05, "el-bloque-cae", 0.3);
PASOS.forEach((p) => fx(p.t0 - 0.2, "el-correcto", 0.24));
fx(M.incidente - 0.4, "pop-suave", 0.25);
fx(M.toldos - 0.3, "el-whoosh", 0.25); fx(M.horno - 0.3, "el-whoosh", 0.25); fx(M.transfiere - 0.3, "pop-suave", 0.25);
fx(M.bien - 0.4, "pop-suave", 0.25); fx(M.distinto - 0.5, "pop-suave", 0.25);
[M.alcance, M.calidad, M.costos, M.cronograma, M.riesgos].forEach((m) => fx(m - 0.3, "el-marcador", 0.2));
fx(M.archiva - 0.3, "el-caja-pesada", 0.28); fx(M.libera - 0.3, "pop-suave", 0.25); fx(M.celebra - 0.3, "el-campana-mesa", 0.3); fx(M.celebra - 0.2, "el-logro", 0.3);
fx(S(8) - 0.3, "el-whoosh", 0.3); fx(M.cancela - 0.3, "tijera", 0.3);
sfxReto(fx, RETO.t0);
fx(M.por - 0.3, "el-marcador", 0.28); fx(M.terminado - 0.3, "pop-suave", 0.25); fx(M.sin - 0.3, "pop-suave", 0.25);
fx(M.feli - 0.2, "el-luces", 0.4); fx(M.feli, "el-logro", 0.45); fx(M.organizacion - 0.5, "pop-suave", 0.28); fx(M.proximo - 0.4, "el-sube", 0.28);
fx(S(12) - 0.3, "el-whoosh", 0.3); fx(S(12) - 0.3 + 0.28, "el-papel", 0.3); [0, 1, 2, 3, 4].forEach((k) => fx(M.cinco - 0.3 + k * 0.15, "el-marcador", 0.16)); fx(M.celebra12 - 0.3, "el-campana-mesa", 0.28);

const CLAVE = /^(aceptados,?|transfiere|lecciones|informe|final:?|Archiva|libera|celebra\.?|Sí\.?|cancela|cerrado|Felicidades:?)[.,:;?…!¡»]*$/i;
export const DURACION = T.DURACION_S;
export const RETO_SILENCIO = [RETO.t0 - 0.2, RETO.t0 + RETO_S];
export const GP68F = marcoLG({ T, planos: PLANOS, pinta, sfx: SFX, clave: CLAVE, audio: "audio/gp68f-cierre.mp3", golpes: GOLPES, reto: RETO });
