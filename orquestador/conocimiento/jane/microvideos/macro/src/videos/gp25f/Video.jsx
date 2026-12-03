/*
 * Gestión de Proyectos · GP-25 «Definir el alcance», formato «Felicidades» (gp25f).
 * Una idea: el enunciado del alcance detalla el producto, los entregables, los criterios de aceptación y las
 *   exclusiones; con él se sabe si algo nuevo está dentro o fuera del proyecto.
 * Fuente: PMBOK 6.ª ed., Parte 1, 5.3.3.1 Enunciado del Alcance del Proyecto (p. 154): descripción del alcance del
 *   producto, entregables, criterios de aceptación («condiciones que debe cumplirse antes de que se acepten los
 *   entregables») y exclusiones; difiere del acta en el nivel de detalle; guía al equipo durante la ejecución y es la
 *   línea base para evaluar si un cambio está dentro o fuera de los límites del proyecto.
 */
import { TINTA } from "../../comun/base.jsx";
import { crearTiempo } from "../../comun/tiempo.js";
import { hazSfx, mover } from "../../comun/Video.jsx";
import { EscenaV3, Rotulo, sfxReto, RETO_S } from "../../comun/v3.jsx";
import { Actor } from "../lg/piezas.jsx";
import { marcoLG, golpe } from "../lg/marco.jsx";
import { Hoja, Chip, Tablon, Polvo, Chispas, Logro, Globo, arco, caida, rampa, sale, pulso, lerp, rebote, VERDE3, ROJO3 } from "../gpf/piezas.jsx";
import DATOS from "./tiempos.json";

const T = crearTiempo(DATOS, { extra: [0.3, 0.25, 0.25, 0.25, 0.25, 0.25, 0.2, RETO_S + 0.4, 0.25, 0.3, 0.25, 0.25] });
const { S, E, W } = T;
const M = {
  cafe1: W(1, "café", 0.4), carmen: W(1, "Carmen", 0.5), nunca: W(1, "nunca", 0.8),
  acta: W(2, "acta", 0.15), pan: W(2, "pan", 0.5), poco: W(2, "poco", 0.8),
  producto: W(3, "producto", 0.35), vitrina: W(3, "vitrina", 0.65), toldo: W(3, "toldo", 0.8), caja: W(3, "caja", 0.95),
  entregables: W(4, "entregables", 0.2), listo: W(4, "listo", 0.4), permiso: W(4, "permiso", 0.6), menu: W(4, "menú", 0.85),
  criterios: W(5, "criterios", 0.15), recibir: W(5, "recibir", 0.45), cierra: W(5, "cierra", 0.7), lluvia: W(5, "lluvia", 0.95),
  exclusiones: W(6, "exclusiones", 0.2), fuera6: W(6, "fuera", 0.5), cafe6: W(6, "Café", 0.75), incluido: W(6, "incluido", 0.95),
  trampa: W(7, "trampa", 0.2), pedir7: W(7, "pedir", 0.5),
  fuera8: W(8, "Fuera", 0.05), exclusiones8: W(8, "exclusiones", 0.35), cambio: W(8, "cambio", 0.95),
  feli: W(9, "Felicidades", 0.05),
  detallado: W(10, "detallado", 0.25), acta10: W(10, "acta", 0.5), equipo: W(10, "equipo", 0.8),
  sirve: W(11, "sirve", 0.1), mismo: W(11, "mismo", 0.4), dentro11: W(11, "dentro", 0.85),
  ahora: W(12, "Ahora", 0.05), tres: W(12, "tres", 0.4), exclusiones12: W(12, "exclusiones", 0.6),
};
const RETO = { t0: E(7) + 0.2, a: "Dentro", b: "Fuera", gana: "b", y: 1150, pregunta: "¿El café está dentro o fuera?" };
const GOLPES = [{ t: M.nunca, f: 0.5 }, { t: M.producto, f: 0.4 }, { t: M.entregables, f: 0.4 }, { t: M.criterios, f: 0.4 }, { t: M.incluido, f: 0.6 }, { t: RETO.t0 + RETO_S, f: 0.6 }, { t: M.cambio, f: 0.45 }, { t: M.feli, f: 0.75 }, { t: M.ahora + 0.35, f: 0.6 }];
const im = golpe(GOLPES);

const PLANOS = [
  { tipo: "inicio", desde: 0 },
  { tipo: "hoja", desde: S(3) - 0.35, entra: "barrido" },
  { tipo: "logro", desde: S(9) - 0.25, entra: "destello" },
  { tipo: "sirve", desde: S(11) - 0.3, entra: "barrido-izq" },
  { tipo: "cierre", desde: S(12) - 0.3, entra: "zoom" },
];
const PIA = { esp: "hamster-gorra", semilla: 7 };
const CARMEN = { esp: "gato-gafas", semilla: 6 };

/* el carrito se arma pieza a pieza: base con ruedas, vitrina, toldo y caja */
function Carrito({ x, y, esc = 1, t, base = 1, vitrina = 1, toldo = 1, caja = 1 }) {
  if (base <= 0) return null;
  const w = 460 * esc;
  const pieza = (p, alto) => { const { dy, sq } = caida(p, alto); return { top: dy, transform: `scale(${1 + sq * 0.5}, ${1 - sq})`, opacity: p > 0 ? 1 : 0 }; };
  const b = caida(base, 500);
  return (
    <div style={{ position: "absolute", left: x - w / 2, top: y - 420 * esc, width: w, height: 420 * esc }}>
      <div style={{ position: "absolute", left: w * 0.1, right: w * 0.1, bottom: -14 * esc, height: 26 * esc, borderRadius: "50%", background: "rgba(40,25,10,.22)" }} />
      <div style={{ position: "absolute", left: 0, right: 0, top: 210 * esc + b.dy, height: 150 * esc, background: "#D9A86C", border: `${8 * esc}px solid ${TINTA}`, borderRadius: 18 * esc, boxShadow: "inset 0 -14px 0 rgba(0,0,0,.14)", transform: `scale(${1 + b.sq * 0.5}, ${1 - b.sq})`, transformOrigin: "50% 100%" }} />
      {[0.2, 0.8].map((f) => <div key={f} style={{ position: "absolute", left: w * f - 40 * esc, top: 330 * esc + b.dy, width: 80 * esc, height: 80 * esc, borderRadius: "50%", background: "#5A4636", border: `${8 * esc}px solid ${TINTA}`, transform: `rotate(${t * 40}deg)` }} />)}
      {vitrina > 0 && <div style={{ position: "absolute", left: w * 0.08, width: w * 0.55, height: 130 * esc, marginTop: 84 * esc, ...pieza(vitrina, 600), transformOrigin: "50% 100%",
        background: "linear-gradient(135deg, rgba(190,230,255,.9), rgba(150,200,240,.7))", border: `${7 * esc}px solid ${TINTA}`, borderRadius: 12 * esc }}>
        <div style={{ position: "absolute", left: 12, bottom: 8, fontSize: 60 * esc }}>🥖🥐</div>
      </div>}
      {toldo > 0 && <div style={{ position: "absolute", left: -w * 0.04, width: w * 1.08, height: 70 * esc, ...pieza(toldo, 700), transformOrigin: "50% 100%",
        background: `repeating-linear-gradient(90deg, ${ROJO3} 0 ${46 * esc}px, #fff ${46 * esc}px ${92 * esc}px)`, border: `${7 * esc}px solid ${TINTA}`, borderRadius: `${22 * esc}px ${22 * esc}px 6px 6px` }} />}
      {toldo > 0 && [0.06, 0.92].map((f) => <div key={f} style={{ position: "absolute", left: w * f, top: 60 * esc, width: 10 * esc, height: 150 * esc, background: TINTA, opacity: Math.min(1, toldo * 2) }} />)}
      {caja > 0 && <div style={{ position: "absolute", left: w * 0.68, width: w * 0.26, height: 100 * esc, marginTop: 114 * esc, ...pieza(caja, 600), transformOrigin: "50% 100%",
        background: "#6FB08A", border: `${7 * esc}px solid ${TINTA}`, borderRadius: 12 * esc, display: "flex", alignItems: "center", justifyContent: "center", fontFamily: "Sora", fontWeight: 800, fontSize: 54 * esc, color: TINTA }}>$</div>}
    </div>
  );
}

function Inicio({ t }) {
  const g = im(t);
  const cam = mover(t, { s: 1.08, x: 540, y: 1000 }, [{ a: S(2) - 0.3, b: S(2) + 0.5, s: 1.0, x: 540, y: 900 }]);
  const papel = rampa(t, M.acta - 0.4, 0.5);
  return (
    <EscenaV3 cam={cam} mundo="taller" t={t} dx={g.dx} dy={g.dy}>
      <Globo x={330} y={760} w={520} txt="«¿Y el café? ☕»" p={rampa(t, -0.3, 0.3) * (1 - rampa(t, S(2) - 0.3, 0.3))} cx={220} tam={56} />
      <Rotulo x={540} y={480} txt="📝 nunca se escribió" p={rampa(t, M.nunca - 0.3, 0.3) * (1 - rampa(t, S(2) - 0.3, 0.3))} tam={52} fondo="#FFE1D8" giro={-3} />
      <Hoja x={540} y={300} w={760} h={420} titulo="📜 Acta" t={t} p={papel}
        filas={[{ ic: "🛒", txt: "«un carrito para vender pan»", t0: M.acta + 0.1, y: 170, tam: 52, d: 1.0 }]} giro={-1} piso={null} />
      <Polvo x={540} y={720} w={760} t={t} t0={M.acta - 0.4 + 0.3} />
      <Rotulo x={540} y={890} txt="🤏 muy poco para trabajar" p={rampa(t, M.poco - 0.3, 0.3)} tam={48} fondo="#FFF0C8" giro={2} />
      <Actor esp={CARMEN.esp} x={210} y={1560} t={t} alto={430} semilla={CARMEN.semilla} cara={t < M.nunca ? "tranquila" : "triste"} bd={-70 * pulso(t, 0.1, 1.2)} />
      <Actor esp={PIA.esp} x={880} y={1560} t={t} alto={440} semilla={PIA.semilla} cara={t > M.nunca - 0.2 ? "triste" : "tranquila"} ladeo={-8 * pulso(t, M.nunca - 0.3, 1.2)} salto={30 * pulso(t, M.cafe1, 0.4)} />
    </EscenaV3>
  );
}

/* la hoja del enunciado: cuatro bloques que se escriben uno tras otro */
const FILAS = [
  { ic: "🛒", txt: "producto: vitrina, toldo, caja", t0: M.producto - 0.1, y: 150, tam: 60, d: 1.0 },
  { ic: "📦", txt: "entregables: carrito, permiso, menú", t0: M.entregables - 0.1, y: 260, tam: 60, d: 1.0 },
  { ic: "✅", txt: "aceptación: cierra, no gotea", t0: M.criterios, y: 370, tam: 60, d: 1.0 },
  { ic: "🚫", txt: "exclusiones: café ☕", t0: M.exclusiones - 0.1, y: 480, tam: 60, d: 0.8, color: "#8A2B2B" },
];

function HojaPlano({ t }) {
  const g = im(t);
  const cam = mover(t, { s: 1.0, x: 540, y: 900 }, [
    { a: S(5) - 0.2, b: S(5) + 0.4, s: 1.03, x: 540, y: 880 },
    { a: S(8) - 0.2, b: S(8) + 0.4, s: 1.05, x: 560, y: 860 },
  ]);
  const enReto = t > RETO.t0 - 0.2 && t < S(8) + 0.3;
  const quieto = (k) => (enReto ? 0.35 : 1) * (k === 3 && t > S(7) ? 1 : 1);
  /* el café: Carmen lo trae en la escena 7 y en la 8 sale volando fuera del carrito */
  const trae = rampa(t, M.pedir7 - 0.3, 0.5);
  const vuela = rampa(t, M.fuera8 - 0.1, 0.8);
  const cafeA = arco(vuela, 330, 1180, 960, 760, 260, 30);
  return (
    <EscenaV3 cam={cam} mundo="taller" t={t} dx={g.dx} dy={g.dy}>
      <Hoja x={540} y={110} w={980} h={590} titulo="📋 Enunciado del alcance" t={t} p={rampa(t, S(3) - 0.35, 0.5)} filas={FILAS} giro={-0.6} />
      {enReto && <div style={{ position: "absolute", left: 50, top: 110, width: 980, height: 590, background: "rgba(255,248,235,.55)" }} />}
      <Carrito x={540} y={1340} esc={1.15} t={t}
        base={rampa(t, M.producto - 0.2, 0.5)} vitrina={rampa(t, M.vitrina - 0.3, 0.45)} toldo={rampa(t, M.toldo - 0.3, 0.45)} caja={rampa(t, M.caja - 0.3, 0.45)} />
      <Polvo x={540} y={1340} w={540} t={t} t0={M.producto + 0.15} />
      {/* entregables: tres fichas que caen sobre la mesa */}
      <Chip x={190} y={800} ic="🛒" txt="carrito listo" p={rampa(t, M.listo - 0.3, 0.35) * (1 - rampa(t, S(5) - 0.3, 0.3))} tam={38} fondo="#FFFDF6" giro={-4} />
      <Chip x={540} y={780} ic="📄" txt="permiso" p={rampa(t, M.permiso - 0.3, 0.35) * (1 - rampa(t, S(5) - 0.3, 0.3))} tam={38} fondo="#DDE3FF" giro={2} />
      <Chip x={870} y={800} ic="🍽️" txt="menú impreso" p={rampa(t, M.menu - 0.3, 0.35) * (1 - rampa(t, S(5) - 0.3, 0.3))} tam={38} fondo="#FFF0C8" giro={4} />
      {/* criterios: la prueba de la lluvia sobre el toldo */}
      {t > M.lluvia - 0.8 && t < E(5) + 0.4 && Array.from({ length: 14 }, (_, k) => { const u = (t * 1.6 + k / 14) % 1; return <div key={k} style={{ position: "absolute", left: 300 + ((k * 137) % 480), top: 700 + u * 200, fontSize: 40, opacity: 0.8 }}>💧</div>; })}
      <Chip x={540} y={800} ic="✅" txt="pasa la prueba" p={rampa(t, M.lluvia - 0.1, 0.3) * (1 - rampa(t, S(6) - 0.3, 0.3))} tam={42} fondo="#DDF5E6" giro={-2} />
      {/* exclusiones: el café tachado */}
      <Chip x={540} y={800} ic="☕" txt="café: fuera" p={rampa(t, M.cafe6 - 0.3, 0.3) * (1 - rampa(t, S(7) - 0.3, 0.3))} tam={46} fondo="#FFE1D8" giro={3} marca="rgba(229,72,77,.9)" />
      {/* reto: Carmen trae el café */}
      {trae > 0 && vuela < 1 && <div style={{ position: "absolute", left: (vuela > 0 ? cafeA.x : lerp(-100, 330, sale(trae))) - 50, top: (vuela > 0 ? cafeA.y : 1180) - 50, fontSize: 100, transform: `rotate(${vuela > 0 ? cafeA.giro : 0}deg)` }}>☕</div>}
      <Rotulo x={540} y={800} txt="🚫 está en las exclusiones" p={rampa(t, M.exclusiones8 - 0.3, 0.3) * (1 - rampa(t, M.cambio - 0.5, 0.2))} tam={44} fondo="#FFE1D8" giro={-2} />
      <Chip x={540} y={800} ic="📝" txt="solicitud de cambio" p={rampa(t, M.cambio - 0.4, 0.3) * (1 - rampa(t, E(8) + 0.4, 0.3))} tam={46} fondo="#EEE6FF" giro={2} />
      <Actor esp={CARMEN.esp} x={lerp(-200, 160, sale(rampa(t, S(7) - 0.4, 0.7)))} y={1580} t={t} alto={400} semilla={CARMEN.semilla}
        cara={t > M.fuera8 && t < E(8) ? "triste" : "feliz"} bd={-90 * pulso(t, M.pedir7 - 0.3, 1.2)} />
      <Actor esp={PIA.esp} x={enReto ? 990 : 930} y={1580} t={t} alto={400} semilla={PIA.semilla}
        cara={t > M.fuera8 - 0.1 && t < E(8) ? "guino" : "feliz"}
        bi={-80 * pulso(t, M.producto - 0.2, 1.0)} bd={-80 * pulso(t, M.entregables - 0.2, 1.0) - 90 * pulso(t, M.fuera8 - 0.2, 0.9)} />
    </EscenaV3>
  );
}

function LogroPlano({ t }) {
  const g = im(t);
  const cam = mover(t, { s: 1.06, x: 540, y: 820 }, [{ a: M.feli - 0.1, b: M.feli + 0.9, s: 0.98, x: 540, y: 900 }]);
  const luz = rampa(t, M.feli - 0.15, 0.5);
  const fin = S(10) - 0.2;
  const comp = rampa(t, S(10) - 0.3, 0.5);
  return (
    <EscenaV3 cam={cam} mundo="taller" t={t} dx={g.dx} dy={g.dy}>
      <Hoja x={540} y={140} w={760} h={560} titulo="📋 Enunciado del alcance" t={t} p={1 - comp} brillo={luz}
        filas={FILAS.map((f) => ({ ...f, t0: -9, tam: 46, y: f.y * 0.95 }))} giro={-1} />
      <Logro t={t} t0={M.feli + 0.1} hasta={fin} termino="ENUNCIADO" nombre="del alcance del proyecto" x={540} y={960} tam={130} />
      {/* acta vs enunciado: misma idea, otro nivel de detalle */}
      <Tablon x={290} y={620} w={400} h={250} txt="📜 acta" sub="alto nivel" tam={60} p={comp} alto={600} color="#FFFDF6" giro={-2} />
      <Tablon x={770} y={330} w={460} h={540} txt="📋 enunciado" sub="con detalle" tam={60} p={rampa(t, M.detallado - 0.3, 0.5)} alto={700} color="#FFF0C8" giro={2} />
      <Chip x={700} y={1000} ic="👥" txt="guía al equipo" p={rampa(t, M.equipo - 0.3, 0.3)} tam={44} fondo="#DDF5E6" giro={-2} />
      <Actor esp={PIA.esp} x={900} y={1560} t={t} alto={430} semilla={PIA.semilla} cara={t < fin ? "estrellas" : "feliz"}
        salto={120 * pulso(t, M.feli, 0.6) + 50 * pulso(t, M.feli + 0.6, 0.45)} aplasta={0.14 * pulso(t, M.feli - 0.25, 0.25) + 0.12 * pulso(t, M.feli + 0.55, 0.15)}
        bi={-90 * luz * (t < fin ? 1 : 0)} bd={-90 * luz * (t < fin ? 1 : 0)} />
      <Actor esp={CARMEN.esp} x={170} y={1580} t={t} alto={380} semilla={CARMEN.semilla} cara="feliz" op={rampa(t, fin, 0.4)} />
    </EscenaV3>
  );
}

/* ¿para qué sirve?: una raya divide dentro y fuera, y cada pedido cae de su lado */
const PEDIDOS = [
  { ic: "🥖", txt: "pan", lado: 0, k: 0 }, { ic: "☕", txt: "café", lado: 1, k: 1 }, { ic: "🪟", txt: "vitrina", lado: 0, k: 2 }, { ic: "🎶", txt: "música", lado: 1, k: 3 },
];
function Sirve({ t }) {
  const g = im(t);
  const cam = mover(t, { s: 1.0, x: 540, y: 900 }, []);
  return (
    <EscenaV3 cam={cam} mundo="taller" t={t} dx={g.dx} dy={g.dy}>
      <Tablon x={290} y={250} w={420} h={150} txt="✅ dentro" tam={58} p={rampa(t, S(11) - 0.2, 0.4)} alto={600} color="#DDF5E6" giro={-1} />
      <Tablon x={790} y={250} w={420} h={150} txt="🚫 fuera" tam={58} p={rampa(t, S(11) - 0.05, 0.4)} alto={600} color="#FFE1D8" giro={1} />
      <div style={{ position: "absolute", left: 536, top: 230, width: 10, height: 900 * sale(rampa(t, S(11), 0.6)), background: TINTA, borderRadius: 6 }} />
      {PEDIDOS.map((p) => {
        const t0 = M.mismo - 0.4 + p.k * 0.35;
        const e = rampa(t, t0, 0.6);
        const a = arco(e, 540, 1250, p.lado ? 790 : 290, 520 + p.k * 130, 300, p.lado ? 20 : -20);
        return e > 0 && <Chip key={p.txt} x={a.x} y={a.y} ic={p.ic} txt={p.txt} p={1} tam={44} fondo={p.lado ? "#FFE1D8" : "#DDF5E6"} giro={a.giro * 0.2} />;
      })}
      <Actor esp={CARMEN.esp} x={190} y={1580} t={t} alto={400} semilla={CARMEN.semilla} cara="feliz" />
      <Actor esp={PIA.esp} x={900} y={1580} t={t} alto={420} semilla={PIA.semilla} cara="feliz" bd={-80 * pulso(t, M.dentro11 - 0.3, 1)} />
    </EscenaV3>
  );
}

function Cierre({ t }) {
  const g = im(t);
  const cam = mover(t, { s: 1.0, x: 540, y: 900 }, [{ a: M.ahora + 0.4, b: T.DURACION_S, s: 1.08, x: 540, y: 820 }]);
  return (
    <EscenaV3 cam={cam} mundo="taller" t={t} dx={g.dx} dy={g.dy}>
      <Tablon x={540} y={260} w={760} h={200} txt="🚫 tus 3 exclusiones" tam={56} p={rampa(t, S(12) - 0.3, 0.5)} alto={700} color="#FFE1D8" giro={-1} />
      {[0, 1, 2].map((k) => <Chip key={k} x={540} y={620 + k * 150} ic="✖" txt={`${k + 1}. ________`} p={rampa(t, M.tres - 0.2 + k * 0.18, 0.3)} tam={48} fondo="#FFFDF6" giro={[-2, 2, -1][k] + 2 * Math.sin(t * 4 + k)} />)}
      <Actor esp={PIA.esp} x={900} y={1540} t={t} alto={440} semilla={PIA.semilla} cara="guino" bd={-80 * pulso(t, M.ahora + 0.4, 1.4)} />
    </EscenaV3>
  );
}

const pinta = (p, t) => {
  if (p.tipo === "inicio") return <Inicio t={t} />;
  if (p.tipo === "hoja") return <HojaPlano t={t} />;
  if (p.tipo === "logro") return <LogroPlano t={t} />;
  if (p.tipo === "sirve") return <Sirve t={t} />;
  return <Cierre t={t} />;
};

const [SFX, fx] = hazSfx();
fx(0.1, "pop-suave", 0.3); fx(M.nunca - 0.3, "el-hueco", 0.3);
fx(M.acta - 0.4 + 0.3, "el-papel", 0.35); fx(M.acta + 0.1, "el-marcador", 0.3); fx(M.poco - 0.3, "pop-suave", 0.25);
fx(S(3) - 0.35, "el-whoosh", 0.3); fx(S(3) - 0.35 + 0.3, "el-papel", 0.3);
FILAS.forEach((f) => fx(f.t0, "el-marcador", 0.28));
fx(M.producto + 0.15, "el-madera-cae", 0.3); fx(M.vitrina - 0.1, "el-encaje", 0.28); fx(M.toldo - 0.1, "el-tela", 0.3); fx(M.caja - 0.1, "el-caja-registradora", 0.25);
[M.listo, M.permiso, M.menu].forEach((m) => fx(m - 0.3, "pop-suave", 0.25));
fx(M.lluvia - 0.8, "el-whoosh", 0.18); fx(M.lluvia - 0.1, "el-correcto", 0.28);
fx(M.cafe6 - 0.3, "el-hueco", 0.3);
fx(M.pedir7 - 0.3, "pop-suave", 0.3);
sfxReto(fx, RETO.t0);
fx(M.fuera8 - 0.1, "el-whoosh", 0.3); fx(M.exclusiones8 - 0.3, "el-hueco", 0.25); fx(M.cambio - 0.4, "sello", 0.4);
fx(M.feli - 0.2, "el-luces", 0.4); fx(M.feli, "el-logro", 0.45);
fx(S(10) - 0.3, "el-bloque-cae", 0.28); fx(M.detallado - 0.3, "el-bloque-cae", 0.3); fx(M.equipo - 0.3, "pop-suave", 0.28);
fx(S(11) - 0.3, "el-whoosh", 0.3); fx(S(11) - 0.2, "el-bloque-cae", 0.25); PEDIDOS.forEach((p) => fx(M.mismo - 0.4 + p.k * 0.35 + 0.5, "pop-suave", 0.22));
fx(S(12) - 0.3, "el-whoosh", 0.3); fx(S(12) - 0.3 + 0.28, "el-bloque-cae", 0.3); [0, 1, 2].forEach((k) => fx(M.tres - 0.2 + k * 0.18, "pop-suave", 0.22));

const CLAVE = /^(producto:?|entregables:?|criterios|aceptación:?|exclusiones:?|Fuera\.?|enunciado|alcance|Felicidades:?|dentro|fuera\.?)[.,:;?…!¡»]*$/i;
export const DURACION = T.DURACION_S;
export const RETO_SILENCIO = [RETO.t0 - 0.2, RETO.t0 + RETO_S];
export const GP25F = marcoLG({ T, planos: PLANOS, pinta, sfx: SFX, clave: CLAVE, audio: "audio/gp25f-enunciado.mp3", golpes: GOLPES, reto: RETO });
