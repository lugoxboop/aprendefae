/*
 * Gestión de Proyectos · GP-33 «Estimar los costos», formato «Felicidades» (gp33f).
 * Una idea: el costo se estima recurso por recurso, se suma una reserva para contingencias y se da con un rango
 *   que se cierra a medida que hay más información.
 * Fuente: PMBOK 6.ª ed., Parte 1, 7.2 Estimar los Costos (pp. 240-247): ROM de −25 % a +75 % al inicio y de −5 % a
 *   +10 % más adelante (p. 241); se estiman todos los recursos (p. 241); reservas para contingencias para riesgos
 *   identificados, «conocidos-desconocidos» (7.2.2.6, p. 245); salidas: estimaciones de costos y base de las
 *   estimaciones: cómo se calculó, supuestos, restricciones, rango y nivel de confianza (7.2.3.1-7.2.3.2, p. 246).
 */
import { TINTA } from "../../comun/base.jsx";
import { crearTiempo } from "../../comun/tiempo.js";
import { hazSfx, mover } from "../../comun/Video.jsx";
import { EscenaV3, Rotulo, Cifra, sfxReto, RETO_S } from "../../comun/v3.jsx";
import { Actor } from "../lg/piezas.jsx";
import { marcoLG, golpe } from "../lg/marco.jsx";
import { Hoja, Chip, Tablon, Polvo, Logro, Globo, rampa, sale, pulso, lerp, VERDE3, ROJO3, AZUL3, MANGO } from "../gpf/piezas.jsx";
import DATOS from "./tiempos.json";

const T = crearTiempo(DATOS, { extra: [0.3, 0.25, 0.3, 0.25, 0.3, 0.25, 0.3, RETO_S + 0.4, 0.25, 0.25, 0.3, 0.25] });
const { S, E, W } = T;
const M = {
  cuesta: W(1, "cuesta", 0.2), poco: W(1, "poco", 0.8), mucho: W(1, "mucho", 0.95),
  normal: W(2, "normal", 0.1), veinticinco: W(2, "veinticinco", 0.6), setenta: W(2, "setenta", 0.85),
  recurso: W(3, "recurso", 0.3), madera: W(3, "madera", 0.45), tela: W(3, "tela", 0.6), vitrina: W(3, "vitrina", 0.75), mano: W(3, "mano", 0.9),
  suma: W(4, "suma", 0.3), millones: W(4, "millones", 0.9),
  reserva: W(5, "reserva", 0.35), contingencias: W(5, "contingencias", 0.6), sube: W(5, "sube", 0.85),
  informacion: W(6, "información", 0.2), cierra: W(6, "cierra", 0.4), cinco: W(6, "cinco", 0.65), diez: W(6, "diez", 0.85),
  trampa: W(7, "trampa", 0.2),
  no: W(8, "No", 0.05), rango8: W(8, "rango", 0.4), refina: W(8, "refina", 0.65),
  base: W(9, "base", 0.2), calculo: W(9, "calculó", 0.35), supuestos: W(9, "supuestos", 0.5), restricciones: W(9, "restricciones", 0.65), rango9: W(9, "rango", 0.8), confianza: W(9, "confianza", 0.95),
  feli: W(10, "Felicidades", 0.05),
  sirve: W(11, "sirve", 0.1), pedir: W(11, "pedir", 0.45), equivocar: W(11, "equivocar", 0.95),
  ahora: W(12, "Ahora", 0.05), estima: W(12, "estima", 0.25), rango12: W(12, "rango", 0.95),
};
const RETO = { t0: E(7) + 0.2, a: "Sí, exacto", b: "No, es un rango", gana: "b", y: 1000, pregunta: "¿2 millones es exacto?" };
const GOLPES = [{ t: M.mucho, f: 0.5 }, { t: M.setenta, f: 0.4 }, { t: M.millones, f: 0.6 }, { t: M.contingencias, f: 0.4 }, { t: M.diez, f: 0.5 }, { t: RETO.t0 + RETO_S, f: 0.6 }, { t: M.refina, f: 0.4 }, { t: M.feli, f: 0.75 }, { t: M.ahora + 0.35, f: 0.6 }];
const im = golpe(GOLPES);

const PLANOS = [
  { tipo: "inicio", desde: 0 },
  { tipo: "pila", desde: S(3) - 0.35, entra: "barrido" },
  { tipo: "rango", desde: S(6) - 0.3, entra: "barrido-izq" },
  { tipo: "base", desde: S(9) - 0.3, entra: "barrido" },
  { tipo: "logro", desde: S(10) - 0.25, entra: "destello" },
  { tipo: "cierre", desde: S(12) - 0.3, entra: "zoom" },
];
const PIA = { esp: "hamster-gorra", semilla: 7 };
const CARMEN = { esp: "gato-gafas", semilla: 6 };

/* eje de precios 0..4 millones y una banda (rango) que se abre o se cierra */
const AX = 110, AW = 860, AMAX = 4;
const xm = (m) => AX + (AW * m) / AMAX;
function Eje({ y, p, banda, centro = 0, etiquetas }) {
  if (p <= 0) return null;
  const e = sale(p);
  const [a, b] = banda;
  return (
    <div style={{ position: "absolute", left: 0, top: y, width: 1080, height: 300, opacity: Math.min(1, p * 2) }}>
      <div style={{ position: "absolute", left: AX - 20, top: 150, width: (AW + 40) * e, height: 14, background: TINTA, borderRadius: 8 }} />
      {[0, 1, 2, 3, 4].map((m) => (
        <div key={m} style={{ position: "absolute", left: xm(m) - 60, top: 172, width: 120, textAlign: "center", fontFamily: "Sora", fontWeight: 800, fontSize: 36, color: TINTA, opacity: e }}>
          <div style={{ margin: "0 auto 4px", width: 6, height: 22, background: TINTA }} />{m} M
        </div>
      ))}
      <div style={{ position: "absolute", left: xm(a), top: 40, width: Math.max(0, xm(b) - xm(a)), height: 120, background: "rgba(245,184,46,.45)", border: `7px solid ${MANGO}`, borderRadius: 20 }} />
      {etiquetas && <>
        <div style={{ position: "absolute", left: xm(a) - 230, top: 75, width: 220, textAlign: "right", fontFamily: "Sora", fontWeight: 800, fontSize: 48, color: ROJO3 }}>{etiquetas[0]}</div>
        <div style={{ position: "absolute", left: xm(b) + 14, top: 75, width: 220, textAlign: "left", fontFamily: "Sora", fontWeight: 800, fontSize: 48, color: ROJO3 }}>{etiquetas[1]}</div>
      </>}
      {centro > 0 && <div style={{ position: "absolute", left: xm(2) - 8, top: 40, width: 16, height: 140 * sale(centro), background: AZUL3, border: `4px solid ${TINTA}`, borderRadius: 8 }} />}
    </div>
  );
}

function Inicio({ t }) {
  const g = im(t);
  const cam = mover(t, { s: 1.06, x: 540, y: 960 }, [{ a: S(2) - 0.3, b: S(2) + 0.5, s: 1.0, x: 540, y: 900 }]);
  const abre = sale(rampa(t, M.poco - 0.3, 0.8));
  return (
    <EscenaV3 cam={cam} mundo="taller" t={t} dx={g.dx} dy={g.dy}>
      <Globo x={330} y={260} w={540} txt="«💰 ¿Cuánto cuesta el carrito?»" p={rampa(t, -0.3, 0.3) * (1 - rampa(t, S(2) - 0.3, 0.3))} cx={200} tam={46} />
      <Rotulo x={540} y={250} txt="🙈 entre poco y mucho" p={rampa(t, S(2) - 0.3, 0.3)} tam={52} fondo="#FFF0C8" giro={-2} />
      <Eje y={600} p={rampa(t, M.poco - 0.5, 0.5)} banda={[lerp(2, 1.5, abre), lerp(2, 3.5, abre)]} centro={rampa(t, M.normal, 0.4)}
        etiquetas={t > M.veinticinco - 0.3 ? ["−25 %", t > M.setenta - 0.3 ? "+75 %" : ""] : null} />
      <Rotulo x={540} y={1050} txt="✅ al inicio, es normal" p={rampa(t, M.normal - 0.2, 0.3)} tam={46} fondo="#DDF5E6" giro={2} />
      <Actor esp={CARMEN.esp} x={190} y={1560} t={t} alto={420} semilla={CARMEN.semilla} cara="tranquila" bd={-70 * pulso(t, 0, 1.2)} />
      <Actor esp={PIA.esp} x={880} y={1560} t={t} alto={440} semilla={PIA.semilla} cara={t < M.normal ? "triste" : "feliz"}
        bi={-80 * pulso(t, M.poco - 0.3, 1.2)} bd={-80 * pulso(t, M.poco - 0.3, 1.2)} ladeo={-8 * pulso(t, M.poco - 0.3, 1.2)} />
    </EscenaV3>
  );
}

/* la pila de recursos: cada bloque cae y el total sube */
const RECURSOS = [
  { ic: "🪵", txt: "madera", v: 600, t0: M.madera, c: "#D9A86C" },
  { ic: "🧵", txt: "tela", v: 400, t0: M.tela, c: "#F4B8B8" },
  { ic: "🪟", txt: "vitrina", v: 500, t0: M.vitrina, c: "#C9E4F5" },
  { ic: "👷", txt: "mano de obra", v: 500, t0: M.mano, c: "#DDF5E6" },
];
function Pila({ t }) {
  const g = im(t);
  const cam = mover(t, { s: 1.0, x: 540, y: 900 }, [{ a: S(4) - 0.2, b: S(4) + 0.5, s: 1.04, x: 540, y: 860 }]);
  const PISO = 1250, BH = 150;
  let suma = 0;
  RECURSOS.forEach((r) => { if (t > r.t0) suma += r.v; });
  const total = rampa(t, M.suma - 0.3, 0.3);
  const res = rampa(t, M.reserva - 0.4, 0.5);
  return (
    <EscenaV3 cam={cam} mundo="taller" t={t} dx={g.dx} dy={g.dy}>
      {RECURSOS.map((r, k) => <Tablon key={r.txt} x={330} y={PISO - (k + 1) * BH} w={480} h={BH - 8} txt={`${r.ic} ${r.txt}`} sub={`$ ${r.v} mil`} tam={44} p={rampa(t, r.t0 - 0.35, 0.45)} alto={900} color={r.c} giro={[-1, 1, -0.5, 0.8][k]} />)}
      <Tablon x={330} y={PISO - 5 * BH - 20} w={480} h={BH - 8} txt="🛡️ reserva + $ 200 mil" sub="para contingencias" tam={44} p={res} alto={900} color="#DDE3FF" giro={-1} />
      {res > 0 && <div style={{ position: "absolute", left: 82, top: PISO - 5 * BH - 30, width: 496, height: BH + 4, border: `7px dashed ${AZUL3}`, borderRadius: 20, opacity: res }} />}
      <Polvo x={330} y={PISO} w={480} t={t} t0={M.madera} />
      <Cifra x={770} y={500} txt={`$ ${String(suma).replace(/\B(?=(\d{3})+(?!\d))/g, ".")} mil`} p={rampa(t, M.madera - 0.2, 0.3) * (1 - total)} tam={66} color="#FFFDF6" />
      <Cifra x={770} y={480} txt="$ 2 M" p={total} tam={150} color={MANGO} />
      <Rotulo x={770} y={630} txt="+ reserva $ 0,2 M" p={rampa(t, M.reserva - 0.2, 0.3)} tam={44} fondo="#DDE3FF" giro={-2} />
      <Rotulo x={770} y={330} txt="🧮 suma" p={total} tam={48} fondo="#FFF0C8" giro={2} />
      <Chip x={700} y={760} ic="📈" txt="¿y si sube la tela?" p={rampa(t, M.sube - 0.4, 0.3)} tam={40} fondo="#FFE1D8" giro={-2} />
      <Actor esp={PIA.esp} x={880} y={1600} t={t} alto={420} semilla={PIA.semilla} cara="feliz" bd={-80 * pulso(t, M.recurso - 0.2, 1)} salto={40 * pulso(t, M.millones - 0.2, 0.4)} />
    </EscenaV3>
  );
}

function Rango({ t }) {
  const g = im(t);
  const cam = mover(t, { s: 1.0, x: 540, y: 900 }, [{ a: S(8) - 0.2, b: S(8) + 0.5, s: 1.04, x: 560, y: 880 }]);
  const cierra = sale(rampa(t, M.cierra - 0.3, 1.2));
  const enReto = t > RETO.t0 - 0.2 && t < S(8) + 0.3;
  return (
    <EscenaV3 cam={cam} mundo="taller" t={t} dx={g.dx} dy={g.dy}>
      <Rotulo x={540} y={240} txt="📚 más información" p={rampa(t, S(6) - 0.3, 0.3)} tam={54} fondo="#DDF5E6" giro={-2} />
      <Eje y={480} p={rampa(t, S(6) - 0.3, 0.4)} banda={[lerp(1.5, 1.9, cierra), lerp(3.5, 2.2, cierra)]} centro={1}
        etiquetas={[t > M.cinco - 0.3 ? "−5 %" : "−25 %", t > M.diez - 0.3 ? "+10 %" : "+75 %"]} />
      <Cifra x={540} y={900} txt="≈ $ 2 M" p={rampa(t, S(7) - 0.4, 0.4) * (enReto ? 0 : 1)} tam={120} color={MANGO} />
      <Rotulo x={540} y={1070} txt="🔍 se refina al saber más" p={rampa(t, M.refina - 0.3, 0.3)} tam={48} fondo="#FFF0C8" giro={2} />
      <Actor esp={CARMEN.esp} x={170} y={1600} t={t} alto={380} semilla={CARMEN.semilla} cara="feliz" op={enReto ? 0.6 : 1} />
      <Actor esp={PIA.esp} x={enReto ? 990 : 910} y={1600} t={t} alto={400} semilla={PIA.semilla} cara={t > M.no && t < E(8) ? "guino" : "feliz"}
        bi={-80 * pulso(t, M.cierra - 0.3, 1.2)} bd={-80 * pulso(t, M.cierra - 0.3, 1.2)} />
    </EscenaV3>
  );
}

function BasePlano({ t }) {
  const g = im(t);
  const cam = mover(t, { s: 1.0, x: 540, y: 900 }, [{ a: M.rango9 - 0.4, b: M.rango9 + 0.4, s: 1.03, x: 540, y: 860 }]);
  const filas = [
    { ic: "🧮", txt: "cómo: recurso por recurso", t0: M.calculo - 0.2 },
    { ic: "📌", txt: "supuestos: precios de hoy", t0: M.supuestos - 0.2 },
    { ic: "🚧", txt: "restricción: hasta $ 2,2 M", t0: M.restricciones - 0.2 },
    { ic: "↔️", txt: "rango: −5 % / +10 %", t0: M.rango9 - 0.2 },
    { ic: "🎯", txt: "confianza: alta", t0: M.confianza - 0.2, color: "#8A2B2B" },
  ].map((f, k) => ({ ...f, y: 150 + k * 105, tam: 52 }));
  return (
    <EscenaV3 cam={cam} mundo="taller" t={t} dx={g.dx} dy={g.dy}>
      <Hoja x={540} y={160} w={920} h={720} titulo="📒 Base de la estimación" t={t} p={rampa(t, M.base - 0.5, 0.5)} filas={filas} giro={-1} />
      <Polvo x={540} y={880} w={920} t={t} t0={M.base - 0.2} />
      <Actor esp={PIA.esp} x={900} y={1600} t={t} alto={420} semilla={PIA.semilla} cara="feliz" bd={-80 * pulso(t, M.base - 0.2, 1.2)} />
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
      <Eje y={300} p={1} banda={[1.9, 2.2]} centro={1} etiquetas={["−5 %", "+10 %"]} />
      <Logro t={t} t0={M.feli + 0.1} hasta={fin} termino="$ 2 M" nombre="los costos del proyecto, estimados" x={540} y={900} tam={170} />
      <Chip x={540} y={800} ic="💰" txt="cuánta plata pedir" p={rampa(t, M.pedir - 0.4, 0.3)} tam={50} fondo="#DDF5E6" giro={-2} />
      <Chip x={540} y={960} ic="↔️" txt="cuánto te puedes equivocar" p={rampa(t, M.equivocar - 0.6, 0.3)} tam={46} fondo="#FFF0C8" giro={2} />
      <Actor esp={CARMEN.esp} x={170} y={1580} t={t} alto={380} semilla={CARMEN.semilla} cara="feliz" op={rampa(t, fin, 0.4)} />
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
      <Tablon x={540} y={240} w={760} h={200} txt="💰 tu proyecto cuesta…" tam={54} p={rampa(t, S(12) - 0.3, 0.5)} alto={700} color="#FFF0C8" giro={-1} />
      <Chip x={540} y={620} ic="🧮" txt="$ ______" p={rampa(t, M.estima - 0.2, 0.3)} tam={56} fondo="#FFFDF6" giro={-2 + 2 * Math.sin(t * 4)} />
      <Chip x={540} y={790} ic="↔️" txt="− __ % / + __ %" p={rampa(t, M.rango12 - 0.5, 0.3)} tam={52} fondo="#FFFDF6" giro={2 + 2 * Math.sin(t * 4 + 1)} />
      <Actor esp={PIA.esp} x={900} y={1540} t={t} alto={440} semilla={PIA.semilla} cara="guino" bd={-80 * pulso(t, M.ahora + 0.4, 1.4)} />
    </EscenaV3>
  );
}

const pinta = (p, t) => {
  if (p.tipo === "inicio") return <Inicio t={t} />;
  if (p.tipo === "pila") return <Pila t={t} />;
  if (p.tipo === "rango") return <Rango t={t} />;
  if (p.tipo === "base") return <BasePlano t={t} />;
  if (p.tipo === "logro") return <LogroPlano t={t} />;
  return <Cierre t={t} />;
};

const [SFX, fx] = hazSfx();
fx(0.05, "pop-suave", 0.3); fx(M.poco - 0.3, "el-sube", 0.25); fx(M.mucho - 0.1, "el-hueco", 0.25);
fx(M.normal - 0.2, "el-correcto", 0.25); fx(M.veinticinco - 0.3, "el-marcador", 0.25); fx(M.setenta - 0.3, "el-marcador", 0.25);
fx(S(3) - 0.35, "el-whoosh", 0.3);
RECURSOS.forEach((r) => fx(r.t0 - 0.35 + 0.3, "el-bloque-cae", 0.28));
fx(M.suma - 0.3, "el-caja-registradora", 0.3); fx(M.millones - 0.2, "el-monedas", 0.28);
fx(M.reserva - 0.1, "el-caja-pesada", 0.28); fx(M.sube - 0.4, "el-sube", 0.25);
fx(S(6) - 0.3, "el-whoosh", 0.3); fx(M.cierra - 0.3, "el-encaje", 0.28); fx(M.cinco - 0.3, "pop-suave", 0.25); fx(M.diez - 0.3, "pop-suave", 0.25);
fx(M.trampa - 0.2, "el-hueco", 0.3);
sfxReto(fx, RETO.t0);
fx(M.refina - 0.3, "el-encaje", 0.25);
fx(S(9) - 0.3, "el-whoosh", 0.3); fx(M.base - 0.2, "el-papel", 0.35); [M.calculo, M.supuestos, M.restricciones, M.rango9, M.confianza].forEach((m) => fx(m - 0.2, "el-marcador", 0.24));
fx(M.feli - 0.2, "el-luces", 0.4); fx(M.feli, "el-logro", 0.45);
fx(M.pedir - 0.4, "el-monedas", 0.25); fx(M.equivocar - 0.6, "pop-suave", 0.28);
fx(S(12) - 0.3, "el-whoosh", 0.3); fx(S(12) - 0.3 + 0.28, "el-bloque-cae", 0.3); fx(M.estima - 0.2, "pop-suave", 0.22); fx(M.rango12 - 0.5, "pop-suave", 0.22);

const CLAVE = /^(rango,?|reserva|contingencias,?|millones\.?|No\.?|refina|base:?|costos|Felicidades:?|confianza\.?)[.,:;?…!¡»]*$/i;
export const DURACION = T.DURACION_S;
export const RETO_SILENCIO = [RETO.t0 - 0.2, RETO.t0 + RETO_S];
export const GP33F = marcoLG({ T, planos: PLANOS, pinta, sfx: SFX, clave: CLAVE, audio: "audio/gp33f-costos.mp3", golpes: GOLPES, reto: RETO });
