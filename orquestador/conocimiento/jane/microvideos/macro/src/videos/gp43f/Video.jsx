/*
 * Gestión de Proyectos · GP-43 «Planificar la respuesta a los riesgos», formato «Felicidades» (gp43f).
 * Una idea: para una amenaza se elige una estrategia (evitar, transferir, mitigar, aceptar o escalar), se le pone
 *   un dueño y se anota en el registro de riesgos.
 * Fuente: PMBOK 6.ª ed., Parte 1, 11.5 Planificar la Respuesta a los Riesgos (pp. 437-448): estrategias para
 *   amenazas: escalar, evitar, transferir, mitigar, aceptar (pp. 442-443); transferir pasa la titularidad y el
 *   impacto a un tercero, p. ej. un seguro, sin eliminar la amenaza (p. 443); mitigar reduce probabilidad o impacto
 *   (p. 443); aceptar pasivo no toma medidas por adelantado (p. 443); se asigna un dueño y se actualiza el
 *   registro de riesgos (p. 448).
 */
import { TINTA } from "../../comun/base.jsx";
import { crearTiempo } from "../../comun/tiempo.js";
import { hazSfx, mover } from "../../comun/Video.jsx";
import { EscenaV3, Rotulo, sfxReto, RETO_S } from "../../comun/v3.jsx";
import { Actor } from "../lg/piezas.jsx";
import { marcoLG, golpe } from "../lg/marco.jsx";
import { Hoja, Chip, Tablon, Polvo, Chispas, Logro, Flecha, arco, caida, rampa, sale, pulso, lerp, clamp01, rebote, VERDE3, ROJO3, AZUL3 } from "../gpf/piezas.jsx";
import DATOS from "./tiempos.json";

const T = crearTiempo(DATOS, { extra: [0.3, 0.25, 0.25, 0.25, 0.25, 0.25, 0.2, RETO_S + 0.4, 0.25, 0.3, 0.25, 0.25] });
const { S, E, W } = T;
const M = {
  rojo: W(1, "rojo.", 0.3), falla: W(1, "falla", 0.5), pan: W(1, "pan.", 0.95),
  mirando: W(2, "mirando", 0.3), plan: W(2, "plan.", 0.95),
  evitar: W(3, "evitarlo:", 0.1), cambias: W(3, "cambias", 0.4), desaparece: W(3, "desaparece.", 0.95),
  transferir: W(4, "transferirlo:", 0.1), seguro: W(4, "seguro", 0.5), golpe: W(4, "golpe.", 0.95),
  mitigar: W(5, "mitigarlo:", 0.1), mantenimiento: W(5, "mantenimiento,", 0.35), baja: W(5, "baja", 0.55),
  aceptar: W(6, "aceptarlo:", 0.08), adelantado: W(6, "adelantado.", 0.45), escalas: W(6, "escalas.", 0.95), toca6: W(6, "toca", 0.8),
  trampa: W(7, "trampa.", 0.2),
  no: W(8, "No.", 0.05), igual: W(8, "igual:", 0.45), paga: W(8, "paga", 0.8),
  elige: W(9, "elige", 0.1), dueno: W(9, "dueño", 0.4), registro: W(9, "registro", 0.85),
  feli: W(10, "Felicidades:", 0.05),
  sirve: W(11, "sirve?", 0.1), accion: W(11, "acción", 0.6), dueno11: W(11, "dueño", 0.8),
  ahora: W(12, "Ahora", 0.05), elige12: W(12, "elige", 0.3), amenaza12: W(12, "amenaza", 0.75),
};
const RETO = { t0: E(7) + 0.2, a: "Sí, ya no falla", b: "No", gana: "b", y: 1170, pregunta: "¿Con seguro, el horno ya no falla?" };
const GOLPES = [{ t: M.falla, f: 0.6 }, { t: M.desaparece - 0.3, f: 0.5 }, { t: M.golpe - 0.2, f: 0.6 }, { t: RETO.t0 + RETO_S, f: 0.6 }, { t: M.igual, f: 0.6 }, { t: M.registro, f: 0.4 }, { t: M.feli, f: 0.75 }, { t: M.ahora + 0.35, f: 0.6 }];
const im = golpe(GOLPES);

const PLANOS = [
  { tipo: "inicio", desde: 0 },
  { tipo: "menu", desde: S(3) - 0.35, entra: "barrido" },
  { tipo: "registro", desde: S(9) - 0.3, entra: "barrido-izq" },
  { tipo: "logro", desde: S(10) - 0.25, entra: "destello" },
  { tipo: "cierre", desde: S(12) - 0.3, entra: "zoom" },
];
const PIA = { esp: "hamster-gorra", semilla: 7 };
const RAMON = { esp: "perro-corbatin", semilla: 9 };

/* el horno: viejo (gris con humo) o nuevo (brillante) */
function Horno({ x, y, esc = 1, viejo = true, t, humo = 0, alarma = 0, op = 1 }) {
  const w = 300 * esc, h = 260 * esc;
  return (
    <div style={{ position: "absolute", left: x - w / 2, top: y - h, width: w, height: h, opacity: op }}>
      <div style={{ position: "absolute", inset: 0, background: viejo ? "#8E8A84" : "#C8D3DC", border: `${9 * esc}px solid ${TINTA}`, borderRadius: 24 * esc, boxShadow: `14px 18px 0 rgba(30,18,10,.22)${alarma ? `, 0 0 ${70 * alarma}px ${24 * alarma}px rgba(229,72,77,${0.8 * alarma})` : ""}`, transform: `rotate(${viejo ? 2 * Math.sin(t * 17) * humo : 0}deg)` }}>
        <div style={{ position: "absolute", left: 28 * esc, right: 28 * esc, top: 66 * esc, bottom: 28 * esc, background: "#2E2A28", border: `${7 * esc}px solid ${TINTA}`, borderRadius: 14 * esc, overflow: "hidden" }}>
          <div style={{ position: "absolute", left: "15%", right: "15%", bottom: 8, height: 40 * esc, background: viejo ? `linear-gradient(#FFB347,#E5484D)` : "linear-gradient(#FFE08A,#FFB347)", borderRadius: 30, opacity: viejo ? 0.4 + 0.5 * Math.abs(Math.sin(t * 11)) : 0.95 }} />
        </div>
        {[0, 1, 2].map((k) => <div key={k} style={{ position: "absolute", top: 16 * esc, left: (40 + k * 76) * esc, width: 34 * esc, height: 30 * esc, borderRadius: 30, background: viejo ? "#B8A38A" : "#F2D16B", border: `${5 * esc}px solid ${TINTA}` }} />)}
      </div>
      {humo > 0 && [0, 1, 2].map((k) => { const u = (t * 0.8 + k / 3) % 1; return <div key={k} style={{ position: "absolute", left: w * (0.3 + 0.2 * k) - 40, top: -40 - u * 220, fontSize: 90 * esc, opacity: humo * (1 - u), transform: `scale(${0.6 + u})` }}>💨</div>; })}
      {!viejo && <div style={{ position: "absolute", right: -30, top: -40, fontSize: 70 * esc }}>✨</div>}
    </div>
  );
}

function Inicio({ t }) {
  const g = im(t);
  const cam = mover(t, { s: 1.1, x: 540, y: 1000 }, [{ a: S(2) - 0.3, b: S(2) + 0.5, s: 1.0, x: 540, y: 920 }]);
  const alarma = 0.5 + 0.5 * Math.abs(Math.sin(t * 6));
  return (
    <EscenaV3 cam={cam} mundo="taller" t={t} dx={g.dx} dy={g.dy}>
      <Horno x={540} y={1100} esc={1.4} t={t} humo={rampa(t, M.falla - 0.2, 0.4)} alarma={alarma} />
      <Chip x={540} y={300} ic="🔴" txt="riesgo rojo" p={rampa(t, 0.05, 0.35)} tam={54} fondo="#FFE1D8" giro={-3 + 4 * Math.sin(t * 8) * 0.3} />
      <Chip x={540} y={470} ic="🎪" txt="día de la feria: 🥖 ✖" p={rampa(t, M.pan - 0.5, 0.35)} tam={46} fondo="#FFFDF6" giro={2} />
      <Rotulo x={540} y={1220} txt="👀 mirar ≠ plan" p={rampa(t, M.mirando - 0.2, 0.3)} tam={52} fondo="#FFF0C8" giro={-2} />
      <Actor esp={PIA.esp} x={880} y={1560} t={t} alto={440} semilla={PIA.semilla} cara={t > M.falla ? "triste" : "tranquila"} ladeo={-6 * pulso(t, M.mirando, 1.4)} />
    </EscenaV3>
  );
}

/* el menú de estrategias se arma escena a escena */
const MENU = [
  { ic: "🚫", txt: "evitar", t0: M.evitar, x: 270, y: 200, fondo: "#FFE1D8" },
  { ic: "↪️", txt: "transferir", t0: M.transferir, x: 810, y: 200, fondo: "#DDE3FF" },
  { ic: "🔧", txt: "mitigar", t0: M.mitigar, x: 270, y: 330, fondo: "#DDF5E6" },
  { ic: "🤷", txt: "aceptar", t0: M.aceptar, x: 810, y: 330, fondo: "#FFF0C8" },
  { ic: "⬆️", txt: "escalar", t0: M.escalas - 0.4, x: 540, y: 460, fondo: "#EEE6FF" },
];

function Menu({ t }) {
  const g = im(t);
  const cam = mover(t, { s: 1.0, x: 540, y: 900 }, [
    { a: S(4) - 0.2, b: S(4) + 0.4, s: 1.03, x: 540, y: 880 },
    { a: S(8) - 0.2, b: S(8) + 0.4, s: 1.05, x: 600, y: 860 },
  ]);
  const enReto = t > RETO.t0 - 0.2 && t < S(8) + 0.3;
  /* evitar: el viejo sale, entra uno nuevo; luego volvemos al viejo para las otras estrategias */
  const fueraV = sale(rampa(t, M.cambias - 0.2, 0.6)) * (1 - sale(rampa(t, S(4) - 0.3, 0.5)));
  const nuevo = rampa(t, M.cambias + 0.2, 0.5) * (1 - rampa(t, S(4) - 0.4, 0.3));
  const seguro = rampa(t, M.seguro - 0.3, 0.4);
  const dano = rampa(t, M.golpe - 0.6, 0.6);
  const dano8 = rampa(t, M.paga - 0.5, 0.6);
  const llave = rampa(t, M.mantenimiento - 0.3, 0.3) * (1 - rampa(t, S(6) - 0.2, 0.3));
  const vProb = lerp(0.9, 0.35, sale(rampa(t, M.baja - 0.2, 0.9)));
  const humo = t > M.igual - 0.2 && t < E(8) + 0.5 ? 1 : 0.6 * (1 - llave);
  return (
    <EscenaV3 cam={cam} mundo="taller" t={t} dx={g.dx} dy={g.dy}>
      {MENU.map((m, k) => {
        const p = rampa(t, m.t0 - 0.3, 0.35);
        const activo = t > m.t0 - 0.3 && t < (MENU[k + 1]?.t0 ?? S(7)) - 0.3;
        return <Chip key={m.txt} x={m.x} y={m.y} ic={m.ic} txt={m.txt} p={p} tam={activo ? 58 : 44} fondo={m.fondo} giro={[-3, 2, -2, 3, 0][k]} op={enReto && k !== 1 ? 0.3 : 1} marca={activo ? "rgba(245,184,46,.95)" : undefined} />;
      })}
      <Horno x={lerp(500, -300, fueraV)} y={1100} esc={1.35} t={t} humo={humo} alarma={t > S(5) && t < S(6) ? 0.3 * (1 - (0.9 - vProb)) : 0} />
      {nuevo > 0 && <Horno x={lerp(1350, 500, sale(nuevo))} y={1100} esc={1.35} t={t} viejo={false} />}
      <Chispas x={540} y={900} t={t} t0={M.desaparece - 0.3} color={VERDE3} r={200} />
      {/* transferir: el escudo del seguro y el daño que viaja a la aseguradora */}
      <Chip x={850} y={600} ic="🛡️" txt="seguro" p={seguro * (1 - rampa(t, S(5) - 0.3, 0.3)) + (t > S(7) - 0.5 && t < S(9) ? rampa(t, S(7) - 0.5, 0.3) : 0)} tam={46} fondo="#DDE3FF" giro={3} />
      <Chip x={850} y={1010} ic="🏦" txt="aseguradora" p={rampa(t, M.golpe - 0.7, 0.3) * (1 - rampa(t, S(5) - 0.3, 0.3)) + (t > S(7) - 0.5 && t < S(9) ? 1 : 0)} tam={40} fondo="#FFFDF6" giro={-2} />
      {[dano * (1 - rampa(t, S(5) - 0.3, 0.2)), dano8].map((p, k) => { if (p <= 0 || p >= 1) return null; const a = arco(p, 520, 820, 850, 940, 220); return <div key={k} style={{ position: "absolute", left: a.x - 45, top: a.y - 45, fontSize: 90, transform: `rotate(${a.giro}deg)` }}>💸</div>; })}
      {/* mitigar: la llave trabaja y la probabilidad baja */}
      {llave > 0 && <div style={{ position: "absolute", left: 640, top: 700, fontSize: 150, transform: `rotate(${40 * Math.sin(t * 9)}deg) scale(${rebote(llave)})`, transformOrigin: "20% 80%" }}>🔧</div>}
      {llave > 0 && <div style={{ position: "absolute", left: 120, top: 640, width: 110, height: 380, borderRadius: 18, border: `8px solid ${TINTA}`, background: "#FFFDF6", overflow: "hidden", opacity: Math.min(1, llave * 3) }}>
        <div style={{ position: "absolute", left: 0, right: 0, bottom: 0, height: `${100 * vProb}%`, background: "linear-gradient(0deg,#F5B82E,#E5484D)" }} />
        <div style={{ position: "absolute", left: 0, right: 0, top: -2, textAlign: "center", fontFamily: "Sora", fontWeight: 800, fontSize: 26 }}>prob.</div>
      </div>}
      {/* escalar: la amenaza sube a quien sí le toca */}
      <Chip x={540} y={600} ic="🏢" txt="fuera del proyecto" p={rampa(t, M.toca6 - 0.3, 0.3) * (1 - rampa(t, S(7) - 0.3, 0.3))} tam={38} fondo="#EEE6FF" />
      <Rotulo x={540} y={600} txt="✋ sin medidas por adelantado" p={rampa(t, M.adelantado - 0.6, 0.3) * (1 - rampa(t, M.toca6 - 0.4, 0.3))} tam={42} fondo="#FFF0C8" giro={-2 + 3 * Math.sin(t * 3)} />
      <Rotulo x={540} y={1210} txt="solo cambia quién paga" p={rampa(t, M.paga - 0.3, 0.3) * (1 - rampa(t, E(8) + 0.3, 0.3))} tam={44} fondo="#FFE1D8" giro={-2} />
      <Actor esp={PIA.esp} x={enReto ? 990 : t > S(6) && t < S(7) ? 760 : 930} y={1580} t={t} alto={400} semilla={PIA.semilla}
        cara={t > M.aceptar - 0.2 && t < S(7) ? "tranquila" : t > M.no && t < E(8) ? "triste" : "feliz"}
        bi={-90 * pulso(t, M.adelantado - 0.6, 1.2)} bd={-90 * pulso(t, M.adelantado - 0.6, 1.2) - 70 * pulso(t, M.evitar - 0.2, 1)} ladeo={8 * pulso(t, M.adelantado - 0.4, 1.2)} />
    </EscenaV3>
  );
}

function RegistroPlano({ t }) {
  const g = im(t);
  const cam = mover(t, { s: 1.0, x: 540, y: 900 }, [{ a: M.registro - 0.4, b: M.registro + 0.4, s: 1.05, x: 540, y: 780 }]);
  return (
    <EscenaV3 cam={cam} mundo="taller" t={t} dx={g.dx} dy={g.dy}>
      <Chip x={540} y={240} ic="🔧" txt="mitigar" p={rampa(t, S(9) - 0.2, 0.4)} tam={72} fondo="#DDF5E6" giro={-2} marca="rgba(245,184,46,.95)" />
      <Hoja x={540} y={420} w={900} h={430} titulo="📕 Registro de riesgos" t={t} p={rampa(t, M.dueno - 0.6, 0.5)}
        filas={[{ ic: "🔥", txt: "horno viejo · mitigar", t0: M.dueno - 0.1, y: 150, tam: 56 }, { ic: "👤", txt: "dueño: Ramón", t0: M.registro - 0.3, y: 260, tam: 56, color: "#8A2B2B" }]} giro={-1} />
      <Polvo x={540} y={850} w={900} t={t} t0={M.dueno - 0.6 + 0.3} />
      <Actor esp={RAMON.esp} x={lerp(-200, 180, sale(rampa(t, M.dueno - 0.4, 0.8)))} y={1560} t={t} alto={420} semilla={RAMON.semilla} cara="feliz" salto={30 * pulso(t, M.dueno + 0.3, 0.4)} />
      <Actor esp={PIA.esp} x={900} y={1560} t={t} alto={440} semilla={PIA.semilla} cara="feliz" bi={-80 * pulso(t, M.elige - 0.2, 1)} bd={-70 * pulso(t, M.dueno, 1)} />
    </EscenaV3>
  );
}

function LogroPlano({ t }) {
  const g = im(t);
  const cam = mover(t, { s: 1.06, x: 540, y: 820 }, [{ a: M.feli - 0.1, b: M.feli + 0.9, s: 0.98, x: 540, y: 900 }]);
  const luz = rampa(t, M.feli - 0.15, 0.5);
  const fin = S(11) - 0.2;
  return (
    <EscenaV3 cam={cam} mundo="taller" t={t} dx={g.dx} dy={g.dy}>
      {MENU.map((m, k) => <Chip key={m.txt} x={m.x} y={m.y + 60} ic={m.ic} txt={m.txt} p={1} tam={44} fondo={m.fondo} giro={[-3, 2, -2, 3, 0][k]} marca={k === 2 ? `rgba(245,184,46,${0.5 + 0.5 * luz})` : undefined} />)}
      <Horno x={540} y={940} esc={1.0} t={t} humo={0} alarma={0} />
      <Logro t={t} t0={M.feli + 0.1} hasta={fin} termino="RESPUESTA" nombre="a los riesgos, planificada" x={540} y={1060} tam={140} />
      <Chip x={330} y={1060} ic="🎯" txt="acción" p={rampa(t, M.accion - 0.3, 0.3)} tam={46} fondo="#DDF5E6" giro={-3} />
      <Chip x={720} y={1060} ic="👤" txt="dueño" p={rampa(t, M.dueno11 - 0.3, 0.3)} tam={46} fondo="#FFF0C8" giro={3} />
      <Actor esp={RAMON.esp} x={160} y={1580} t={t} alto={370} semilla={RAMON.semilla} cara="feliz" op={rampa(t, fin, 0.4)} />
      <Actor esp={PIA.esp} x={930} y={1560} t={t} alto={430} semilla={PIA.semilla} cara={t < fin ? "estrellas" : "feliz"}
        salto={120 * pulso(t, M.feli, 0.6) + 50 * pulso(t, M.feli + 0.6, 0.45)} aplasta={0.14 * pulso(t, M.feli - 0.25, 0.25) + 0.12 * pulso(t, M.feli + 0.55, 0.15)} bi={-90 * luz * (t < fin ? 1 : 0)} bd={-90 * luz * (t < fin ? 1 : 0)} />
    </EscenaV3>
  );
}

function Cierre({ t }) {
  const g = im(t);
  const cam = mover(t, { s: 1.0, x: 540, y: 900 }, [{ a: M.ahora + 0.4, b: T.DURACION_S, s: 1.08, x: 540, y: 820 }]);
  return (
    <EscenaV3 cam={cam} mundo="taller" t={t} dx={g.dx} dy={g.dy}>
      <Tablon x={540} y={300} w={720} h={200} txt="⚠️ tu mayor amenaza" tam={52} p={rampa(t, S(12) - 0.3, 0.5)} alto={700} color="#FFE1D8" giro={-1} />
      {MENU.map((m, k) => <Chip key={m.txt} x={m.x} y={m.y + 480} ic={m.ic} txt={m.txt + "?"} p={rampa(t, M.elige12 - 0.2 + k * 0.15, 0.3)} tam={44} fondo={m.fondo} giro={[-3, 2, -2, 3, 0][k] + 3 * Math.sin(t * 4 + k)} />)}
      <Actor esp={PIA.esp} x={900} y={1540} t={t} alto={440} semilla={PIA.semilla} cara="guino" bd={-80 * pulso(t, M.ahora + 0.4, 1.4)} />
    </EscenaV3>
  );
}

const pinta = (p, t) => {
  if (p.tipo === "inicio") return <Inicio t={t} />;
  if (p.tipo === "menu") return <Menu t={t} />;
  if (p.tipo === "registro") return <RegistroPlano t={t} />;
  if (p.tipo === "logro") return <LogroPlano t={t} />;
  return <Cierre t={t} />;
};

const [SFX, fx] = hazSfx();
fx(0.05, "el-reloj-alarma", 0.25); fx(M.falla - 0.2, "el-horno", 0.35); fx(M.pan - 0.5, "el-hueco", 0.3); fx(M.mirando - 0.2, "el-tictac", 0.22);
fx(S(3) - 0.35, "el-whoosh", 0.3);
MENU.forEach((m) => fx(m.t0 - 0.3, "pop-suave", 0.3));
fx(M.cambias - 0.2, "el-ruedas", 0.3); fx(M.cambias + 0.2, "el-whoosh", 0.25); fx(M.desaparece - 0.3, "el-correcto", 0.3);
fx(M.seguro - 0.3, "el-sello", 0.35); fx(M.golpe - 0.6, "el-whoosh", 0.22); fx(M.golpe - 0.1, "el-monedas", 0.3);
fx(M.mantenimiento - 0.3, "el-serrucho", 0.22); fx(M.baja - 0.2, "el-sube", 0.25);
fx(M.adelantado - 0.6, "pop-suave", 0.25); fx(M.toca6 - 0.3, "el-sube", 0.28);
fx(M.trampa - 0.2, "el-hueco", 0.3);
sfxReto(fx, RETO.t0);
fx(M.igual - 0.2, "el-horno", 0.3); fx(M.paga - 0.5, "el-whoosh", 0.22); fx(M.paga + 0.1, "el-monedas", 0.3);
fx(S(9) - 0.3, "el-whoosh", 0.3); fx(M.dueno - 0.6 + 0.3, "el-papel", 0.35); fx(M.dueno - 0.1, "el-marcador", 0.3); fx(M.registro - 0.3, "el-marcador", 0.3);
fx(M.feli - 0.2, "el-luces", 0.4); fx(M.feli, "el-logro", 0.45); fx(M.accion - 0.3, "pop-suave", 0.28); fx(M.dueno11 - 0.3, "pop-suave", 0.28);
fx(S(12) - 0.3, "el-whoosh", 0.3); fx(S(12) - 0.3 + 0.28, "el-bloque-cae", 0.3); MENU.forEach((_, k) => fx(M.elige12 - 0.2 + k * 0.15, "pop-suave", 0.2));

const CLAVE = /^(evitarlo:?|transferirlo:?|transferir|mitigarlo:?|mitigar|aceptarlo:?|escalas\.?|respuesta|Felicidades:?|dueño)[.,:;?…!¡»]*$/i;
export const DURACION = T.DURACION_S;
export const RETO_SILENCIO = [RETO.t0 - 0.2, RETO.t0 + RETO_S];
export const GP43F = marcoLG({ T, planos: PLANOS, pinta, sfx: SFX, clave: CLAVE, audio: "audio/gp43f-respuestas.mp3", golpes: GOLPES, reto: RETO });
