/*
 * Gestión de Proyectos · GP-54 «Efectuar las adquisiciones», formato «Felicidades» (gp54f).
 * Una idea: para elegir vendedor no basta el primero que aparece: conferencia de oferentes (todos oyen lo mismo antes de
 *   proponer), evaluación con criterios y negociación. Salida: el acuerdo (contrato), una relación legal que obliga a
 *   las dos partes.
 * Fuente: PMBOK 6.ª ed., Parte 1, 12.2 Efectuar las Adquisiciones (12.2.2.3 conferencias de oferentes,
 *   12.2.2.5 negociación, 12.2.3.2 acuerdos).
 */
import { TINTA } from "../../comun/base.jsx";
import { crearTiempo } from "../../comun/tiempo.js";
import { hazSfx, mover } from "../../comun/Video.jsx";
import { EscenaV3, Rotulo, sfxReto, RETO_S } from "../../comun/v3.jsx";
import { Actor } from "../lg/piezas.jsx";
import { marcoLG, golpe } from "../lg/marco.jsx";
import { Chip, Tablon, Hoja, Chispas, Logro, Flecha, rampa, sale, pulso, lerp, rebote, VERDE3, ROJO3, AZUL3, MANGO } from "../gpf/piezas.jsx";
import DATOS from "./tiempos.json";

const T = crearTiempo(DATOS, { extra: [0.3, 0.25, 0.3, 0.3, 0.3, 0.3, RETO_S + 0.4, 0.25, 0.3, 0.3, 0.25] });
const { S, E, W } = T;
const M = {
  toldo: W(1, "toldo", 0.25), tres: W(1, "tres", 0.4), quien: W(1, "quién", 0.85),
  primero2: W(2, "primero", 0.3), caro: W(2, "caro", 0.9),
  reune: W(3, "reúne", 0.5), conferencia: W(3, "conferencia", 0.65), mismo: W(3, "mismo", 0.95),
  evalua: W(4, "evalúa", 0.15), precio: W(4, "precio", 0.7), plazo: W(4, "plazo", 0.82), garantia4: W(4, "garantía", 0.95),
  gana: W(5, "Gana", 0.05), negocia: W(5, "negocia", 0.4), viernes: W(5, "viernes", 0.65), ano: W(5, "año", 0.95),
  trampa: W(6, "trampa", 0.2),
  no: W(7, "No", 0.03), legal: W(7, "legal", 0.25), entregar: W(7, "entregar", 0.6), pagar: W(7, "pagar", 0.95),
  feli: W(8, "Felicidades", 0.05), contrato: W(8, "contrato", 0.75),
  trabajo: W(9, "trabajo", 0.15), crono: W(9, "cronograma", 0.3), precio9: W(9, "precio", 0.45), garantia9: W(9, "garantía", 0.6), cambios: W(9, "cambios", 0.95),
  sirve: W(10, "sirve", 0.1), falla: W(10, "falla", 0.45), escrito: W(10, "escrito", 0.8),
  ahora: W(11, "Ahora", 0.05), cinco: W(11, "cinco", 0.4), contrato11: W(11, "contrato", 0.7),
};
const RETO = { t0: E(6) + 0.2, a: "Sí, con la palabra basta", b: "No, un acuerdo que obliga", gana: "b", y: 1000, pregunta: "¿Basta con un apretón de manos?" };
const GOLPES = [{ t: M.tres, f: 0.35 }, { t: M.caro, f: 0.45 }, { t: M.gana, f: 0.5 }, { t: RETO.t0 + RETO_S, f: 0.6 }, { t: M.legal, f: 0.4 }, { t: M.feli, f: 0.75 }, { t: M.ahora + 0.35, f: 0.6 }];
const im = golpe(GOLPES);

const PLANOS = [
  { tipo: "inicio", desde: 0 },
  { tipo: "elegir", desde: S(3) - 0.35, entra: "barrido" },
  { tipo: "logro", desde: S(8) - 0.25, entra: "destello" },
  { tipo: "sirve", desde: S(10) - 0.3, entra: "barrido-izq" },
  { tipo: "cierre", desde: S(11) - 0.3, entra: "zoom" },
];
const PIA = { esp: "hamster-gorra", semilla: 7 };
const VEND = [
  { nom: "Toldos Ya", esp: "zorro-corbata", semilla: 3, color: "#FFE1D8" },
  { nom: "Lonas del Sur", esp: "conejo", semilla: 5, color: "#DDF5E6" },
  { nom: "Carpas Max", esp: "huron", semilla: 8, color: "#DDE3FF" },
];
const XS = [190, 540, 890];
/* puntajes por criterio (precio, plazo, garantía): gana Lonas del Sur */
const NOTAS = [[3, 1, 1], [2, 3, 3], [1, 2, 2]];

function Puesto({ x, y, v, p, brillo = 0, op = 1 }) {
  if (p <= 0) return null;
  return (
    <div style={{ position: "absolute", left: x - 150, top: y, width: 300, height: 200, opacity: op, transform: `scale(${rebote(Math.min(1, p))})`, transformOrigin: "50% 100%" }}>
      <div style={{ position: "absolute", left: 0, right: 0, top: 0, height: 70, background: `repeating-linear-gradient(90deg, ${v.color} 0 40px, #FFFDF6 40px 80px)`, border: `7px solid ${TINTA}`, borderRadius: "20px 20px 8px 8px",
        boxShadow: brillo ? `0 0 ${60 * brillo}px ${20 * brillo}px rgba(255,214,120,${0.8 * brillo})` : "none" }} />
      <div style={{ position: "absolute", left: 14, right: 14, top: 70, height: 120, background: "#FFFDF6", border: `7px solid ${TINTA}`, borderTop: "none", display: "flex", alignItems: "center", justifyContent: "center",
        fontFamily: "Sora", fontWeight: 800, fontSize: 34, color: TINTA, textAlign: "center", lineHeight: 1.05 }}>⛺ {v.nom}</div>
    </div>
  );
}

function Inicio({ t }) {
  const g = im(t);
  const cam = mover(t, { s: 1.1, x: 540, y: 960 }, [{ a: S(2) - 0.3, b: S(2) + 0.6, s: 1.0, x: 540, y: 920 }]);
  const caro = rampa(t, M.primero2 - 0.2, 0.4);
  return (
    <EscenaV3 cam={cam} mundo="taller" t={t} dx={g.dx} dy={g.dy}>
      <Chip x={540} y={170} ic="⛱️" txt="comprar el toldo" p={rampa(t, M.toldo - 0.3, 0.3)} tam={52} fondo="#FFF0C8" giro={-1} />
      {VEND.map((v, k) => <Puesto key={k} x={XS[k]} y={360} v={v} p={rampa(t, M.tres - 0.3 + k * 0.15, 0.35)} />)}
      <div style={{ position: "absolute", left: 470, top: 640, fontSize: 140, opacity: rampa(t, M.quien - 0.3, 0.3) * (1 - caro), transform: `rotate(${10 * Math.sin(t * 5)}deg)` }}>🤔</div>
      {caro > 0 && <>
        <Flecha x1={540} y1={1000} x2={190} y2={600} p={caro} color={ROJO3} curva={-80} />
        <div style={{ position: "absolute", left: 120, top: 700, fontSize: 130, transform: `scale(${rebote(rampa(t, M.caro - 0.4, 0.3))})` }}>💸</div>
      </>}
      <Rotulo x={540} y={1120} txt="⚠️ el primero puede salir caro" p={rampa(t, M.caro - 0.5, 0.35)} tam={50} fondo="#FFE1D8" giro={-1} />
      <Actor esp={PIA.esp} x={540} y={1700} t={t} alto={340} semilla={PIA.semilla} cara={t > M.caro - 0.3 ? "triste" : "tranquila"} bd={-90 * pulso(t, M.toldo - 0.2, 1.2)} />
    </EscenaV3>
  );
}

const CRIT = [["💰", "precio", "precio"], ["⏱️", "plazo", "plazo"], ["🛡️", "garantía", "garantia4"]];
function Elegir({ t }) {
  const g = im(t);
  const cam = mover(t, { s: 1.02, x: 540, y: 900 }, [{ a: S(7) - 0.2, b: S(7) + 0.6, s: 1.04, x: 540, y: 880 }]);
  const enReto = t > RETO.t0 - 0.2 && t < S(8);
  const conf = rampa(t, M.reune - 0.3, 0.4) * (1 - rampa(t, M.evalua - 0.5, 0.3));
  const tabla = rampa(t, M.evalua - 0.3, 0.4) * (1 - rampa(t, M.no - 0.4, 0.3));
  const gana = rampa(t, M.gana - 0.2, 0.4);
  const ley = rampa(t, M.legal - 0.3, 0.4);
  return (
    <EscenaV3 cam={cam} mundo="taller" t={t} dx={g.dx} dy={g.dy}>
      {conf > 0 && <>
        <Tablon x={540} y={180} w={760} h={170} txt="🎤 conferencia de oferentes" tam={48} p={conf} alto={500} color="#FFF0C8" giro={-1} />
        <Chip x={540} y={440} ic="👂" txt="todos oyen lo mismo" p={rampa(t, M.mismo - 0.4, 0.3) * conf} tam={46} fondo="#FFFDF6" giro={1} />
        {VEND.map((v, k) => <Actor key={k} esp={v.esp} x={XS[k]} y={1060} t={t} alto={330} semilla={v.semilla} cara="tranquila" op={conf} />)}
        <Chip x={540} y={1100} ic="⏳" txt="antes de las propuestas" p={rampa(t, M.conferencia, 0.3) * conf} tam={40} fondo="#DDE3FF" giro={-1} />
      </>}
      {tabla > 0 && <div style={{ position: "absolute", left: 30, top: 150, width: 1000, opacity: Math.min(1, tabla * 3) }}>
        <div style={{ display: "flex", marginLeft: 190 }}>{VEND.map((v, k) => <div key={k} style={{ width: 250, margin: "0 4px 10px", textAlign: "center", fontFamily: "Sora", fontWeight: 800, fontSize: 36, color: TINTA, background: v.color, border: `6px solid ${TINTA}`, borderRadius: 14, padding: "8px 4px",
          boxShadow: k === 1 && gana > 0 ? `0 0 0 10px ${VERDE3}, 0 0 ${50 * gana}px ${16 * gana}px rgba(255,214,120,.8)` : "none" }}>{v.nom}</div>)}</div>
        {CRIT.map(([ic, txt, w], f) => {
          const pf = rampa(t, M[w] - 0.3, 0.3);
          return pf > 0 && <div key={f} style={{ display: "flex", alignItems: "center", height: 140 }}>
            <div style={{ width: 190, fontFamily: "Sora", fontWeight: 800, fontSize: 38, color: TINTA, lineHeight: 1 }}>{ic}<br />{txt}</div>
            {NOTAS.map((n, k) => <div key={k} style={{ width: 258, textAlign: "center", fontSize: 66, transform: `scale(${rebote(Math.min(1, pf))})` }}>{"⭐".repeat(n[f])}</div>)}
          </div>;
        })}
      </div>}
      <Chip x={540} y={800} ic="🏆" txt="gana Lonas del Sur" p={gana * tabla} tam={50} fondo="#DDF5E6" marca={VERDE3} giro={-1} />
      <Chip x={300} y={940} ic="🚚" txt="entrega el viernes" p={rampa(t, M.viernes - 0.3, 0.3) * tabla} tam={42} fondo="#FFFDF6" giro={-2} />
      <Chip x={790} y={940} ic="🛡️" txt="garantía 1 año" p={rampa(t, M.ano - 0.3, 0.3) * tabla} tam={42} fondo="#FFFDF6" giro={2} />
      {ley > 0 && <>
        <div style={{ position: "absolute", left: 440, top: 180, fontSize: 200, transform: `scale(${rebote(Math.min(1, ley))})` }}>⚖️</div>
        <Chip x={540} y={520} ic="📦" txt="vendedor: entregar" p={rampa(t, M.entregar - 0.3, 0.3)} tam={42} fondo="#DDF5E6" giro={-2} />
        <Chip x={540} y={640} ic="💰" txt="Pía: pagar" p={rampa(t, M.pagar - 0.3, 0.3)} tam={42} fondo="#FFF0C8" giro={2} />
        <Rotulo x={540} y={800} txt="relación legal: obliga a los dos" p={rampa(t, M.legal - 0.1, 0.35)} tam={44} fondo="#FFFDF6" giro={-1} />
      </>}
      <Actor esp={VEND[1].esp} x={enReto ? 950 : 830} y={1660} t={t} alto={360} semilla={VEND[1].semilla} op={(enReto ? 0.5 : 1) * rampa(t, M.gana - 0.3, 0.4)} cara={t > M.gana ? "feliz" : "tranquila"}
        bi={-80 * pulso(t, M.negocia, 1)} />
      <Actor esp={PIA.esp} x={enReto ? 130 : 260} y={1700} t={t} alto={320} semilla={PIA.semilla} cara={t > M.no && t < E(7) ? "guino" : "feliz"} op={enReto ? 0.5 : 1}
        bd={-80 * pulso(t, M.negocia, 1)} />
      {!enReto && <div style={{ position: "absolute", left: 480, top: 1360, fontSize: 120, opacity: rampa(t, M.negocia - 0.2, 0.3) * (1 - rampa(t, M.trampa - 0.4, 0.3)) }}>🤝</div>}
    </EscenaV3>
  );
}

const CLAUS = [["🧱", "trabajo", "trabajo"], ["📅", "cronograma", "crono"], ["💰", "precio", "precio9"], ["🛡️", "garantía", "garantia9"], ["🔄", "cambios", "cambios"]];
function LogroPlano({ t }) {
  const g = im(t);
  const cam = mover(t, { s: 1.06, x: 540, y: 820 }, [{ a: M.feli - 0.1, b: M.feli + 0.9, s: 0.98, x: 540, y: 900 }]);
  const luz = rampa(t, M.feli - 0.15, 0.5);
  return (
    <EscenaV3 cam={cam} mundo="taller" t={t} dx={g.dx} dy={g.dy}>
      <Logro t={t} t0={M.feli + 0.1} hasta={T.DURACION_S} termino="ACUERDO" nombre="el contrato con Lonas del Sur" x={540} y={260} tam={150} ancho={44} />
      <Hoja x={540} y={500} w={640} h={700} titulo="📜 contrato" t={t} p={rampa(t, M.contrato - 0.3, 0.4)} sello={rampa(t, M.cambios + 0.2, 0.4)} selloTxt="FIRMADO" brillo={0.4 * luz}
        filas={CLAUS.map(([ic, txt, w], k) => ({ ic, txt, t0: M[w] - 0.2, tam: 48, y: 130 + k * 95 }))} />
      <Chispas x={540} y={260} t={t} t0={M.feli} color={MANGO} r={380} />
      <Actor esp={PIA.esp} x={200} y={1700} t={t} alto={320} semilla={PIA.semilla} cara="estrellas"
        salto={110 * pulso(t, M.feli, 0.6)} aplasta={0.14 * pulso(t, M.feli - 0.25, 0.25)} bi={-90 * luz} bd={-90 * luz} />
      <Actor esp={VEND[1].esp} x={880} y={1680} t={t} alto={360} semilla={VEND[1].semilla} cara="feliz" salto={50 * pulso(t, M.feli + 0.3, 0.5)} />
    </EscenaV3>
  );
}

function Sirve({ t }) {
  const g = im(t);
  const cam = mover(t, { s: 1.0, x: 540, y: 900 }, [{ a: S(10), b: E(10), s: 1.04, x: 540, y: 860 }]);
  const roto = rampa(t, M.falla - 0.3, 0.3);
  const ok = rampa(t, M.escrito - 0.4, 0.4);
  return (
    <EscenaV3 cam={cam} mundo="taller" t={t} dx={g.dx} dy={g.dy}>
      <div style={{ position: "absolute", left: 160, top: 260, fontSize: 220, transform: `rotate(${roto * 14 * Math.sin(t * 20) * (1 - ok)}deg)` }}>⛱️</div>
      {roto > 0 && <div style={{ position: "absolute", left: 360, top: 280, fontSize: 130, opacity: 1 - ok * 0.6 }}>💥</div>}
      <Hoja x={760} y={240} w={420} h={360} titulo="📜 garantía" t={t} p={ok} giro={2} filas={[{ ic: "🔄", txt: "se cambia gratis", t0: M.escrito - 0.1, tam: 40, y: 140 }]} />
      <Rotulo x={540} y={760} txt="📜 ya está escrito qué hacer" p={rampa(t, M.escrito - 0.3, 0.35)} tam={52} fondo="#DDF5E6" giro={-1} />
      <Actor esp={PIA.esp} x={540} y={1680} t={t} alto={380} semilla={PIA.semilla} cara={ok > 0.5 ? "feliz" : roto > 0 ? "triste" : "tranquila"} salto={40 * pulso(t, M.escrito, 0.5)} />
    </EscenaV3>
  );
}

function Cierre({ t }) {
  const g = im(t);
  const cam = mover(t, { s: 1.0, x: 540, y: 900 }, [{ a: M.ahora + 0.4, b: T.DURACION_S, s: 1.08, x: 540, y: 820 }]);
  return (
    <EscenaV3 cam={cam} mundo="taller" t={t} dx={g.dx} dy={g.dy}>
      <Tablon x={540} y={190} w={820} h={180} txt="📜 tu contrato: 5 cosas" tam={52} p={rampa(t, S(11) - 0.3, 0.5)} alto={700} color="#F2D9A6" giro={-1} />
      <Hoja x={540} y={430} w={640} h={640} titulo="🛒 voy a comprar: ___" t={t} p={rampa(t, M.cinco - 0.4, 0.4)} giro={1}
        filas={[1, 2, 3, 4, 5].map((n, k) => ({ txt: `${n}. ________`, t0: M.cinco + k * 0.15, tam: 46, y: 130 + k * 92 }))} />
      <Actor esp={PIA.esp} x={880} y={1600} t={t} alto={400} semilla={PIA.semilla} cara="guino" bd={-80 * pulso(t, M.ahora + 0.4, 1.4)} />
    </EscenaV3>
  );
}

const pinta = (p, t) => {
  if (p.tipo === "inicio") return <Inicio t={t} />;
  if (p.tipo === "elegir") return <Elegir t={t} />;
  if (p.tipo === "logro") return <LogroPlano t={t} />;
  if (p.tipo === "sirve") return <Sirve t={t} />;
  return <Cierre t={t} />;
};

const [SFX, fx] = hazSfx();
fx(M.toldo - 0.3, "pop-suave", 0.22); VEND.forEach((_, k) => fx(M.tres - 0.3 + k * 0.15, "el-tela", 0.2)); fx(M.quien - 0.3, "pop-suave", 0.18);
fx(M.primero2 - 0.2, "desliza", 0.2); fx(M.caro - 0.4, "el-caja-registradora", 0.24);
fx(S(3) - 0.35, "el-whoosh", 0.3); fx(M.reune - 0.3, "el-madera-cae", 0.24); fx(M.mismo - 0.4, "campana", 0.14);
fx(M.evalua - 0.3, "el-papel", 0.22); CRIT.forEach(([, , w]) => fx(M[w] - 0.3, "pop-suave", 0.2));
fx(M.gana - 0.2, "el-correcto", 0.28); fx(M.negocia, "pop-suave", 0.18); fx(M.viernes - 0.3, "pop-suave", 0.18); fx(M.ano - 0.3, "pop-suave", 0.18);
fx(M.trampa - 0.2, "el-hueco", 0.3);
sfxReto(fx, RETO.t0);
fx(M.legal - 0.3, "el-mazo", 0.26); fx(M.entregar - 0.3, "pop-suave", 0.2); fx(M.pagar - 0.3, "monedas", 0.2);
fx(M.feli - 0.2, "el-luces", 0.4); fx(M.feli, "el-logro", 0.45); fx(M.contrato - 0.3, "el-papel", 0.24);
CLAUS.forEach(([, , w]) => fx(M[w] - 0.2, "el-marcador", 0.16)); fx(M.cambios + 0.2, "sello", 0.3);
fx(S(10) - 0.3, "el-whoosh", 0.3); fx(M.falla - 0.3, "golpe", 0.22); fx(M.escrito - 0.4, "el-correcto", 0.24);
fx(S(11) - 0.3, "el-whoosh", 0.3); fx(S(11) - 0.3 + 0.28, "el-bloque-cae", 0.3); fx(M.cinco - 0.4, "el-papel", 0.22);

const CLAVE = /^(tres|caro\.?|conferencia|mismo\.?|criterios:?|Gana|negocia|No\.?|legal:?|Felicidades:?|acuerdo,?|contrato|escrito)[.,:;?…!¡»]*$/i;
export const DURACION = T.DURACION_S;
export const RETO_SILENCIO = [RETO.t0 - 0.2, RETO.t0 + RETO_S];
export const GP54F = marcoLG({ T, planos: PLANOS, pinta, sfx: SFX, clave: CLAVE, audio: "audio/gp54f-acuerdo.mp3", golpes: GOLPES, reto: RETO });
