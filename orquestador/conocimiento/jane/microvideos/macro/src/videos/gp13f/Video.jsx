/*
 * Gestión de Proyectos · GP-13 «El acta de constitución», formato «Felicidades» (gp13f).
 * Una idea: el acta autoriza formalmente el proyecto y da autoridad al director; la emite el patrocinador.
 * Fuente: PMBOK 6.ª ed., Parte 1, 4.1 Desarrollar el Acta de Constitución del Proyecto (pp. 75-81):
 *   autoriza formalmente la existencia del proyecto y confiere al director la autoridad para asignar los recursos (p. 75);
 *   la desarrolla el patrocinador o el director, pero la emite el patrocinador/iniciador (pp. 77, 81);
 *   contenido de alto nivel: propósito, objetivos medibles, hitos, riesgo general, recursos financieros preaprobados,
 *   interesados clave, director asignado, entre otros (p. 81). No es el plan.
 */
import { MANGO, TINTA, CREMA } from "../../comun/base.jsx";
import { crearTiempo } from "../../comun/tiempo.js";
import { hazSfx, mover } from "../../comun/Video.jsx";
import { EscenaV3, Rotulo, sfxReto, RETO_S } from "../../comun/v3.jsx";
import { Actor } from "../lg/piezas.jsx";
import { marcoLG, golpe } from "../lg/marco.jsx";
import { Hoja, Chip, Polvo, Chispas, Logro, Globo, arco, rampa, sale, pulso, lerp, VERDE3 } from "../gpf/piezas.jsx";
import DATOS from "./tiempos.json";

const T = crearTiempo(DATOS, { extra: [0.3, 0.2, 0.2, 0.15, 0.15, 0.15, 0.2, RETO_S + 0.4, 0.2, 0.4, 0.25, 0.25] });
const { S, E, W } = T;
const M = {
  ruedas: W(1, "ruedas", 0.3), carmen: W(1, "Carmen,", 0.5), quien: W(1, "¿Y", 0.85),
  papel: W(2, "papel", 0.3), existe: W(2, "existe", 0.7),
  hoja: W(3, "hoja", 0.3), vender: W(3, "vender", 0.7),
  objetivo: W(4, "objetivo", 0.25), cien: W(4, "cien", 0.6),
  hitos: W(5, "hitos,", 0.15), riesgo: W(5, "riesgo", 0.35), plata: W(5, "plata", 0.55), interesados: W(5, "interesados", 0.75), otros: W(5, "otros", 0.95),
  directora: W(6, "directora:", 0.5), pia6: W(6, "Pía.", 0.9),
  emite8: W(8, "emite", 0.7), patrocinador: W(8, "patrocinador.", 0.9),
  firma: W(9, "firma,", 0.1), existe9: W(9, "existe,", 0.25), autoridad: W(9, "autoridad", 0.45), plata9: W(9, "plata,", 0.7), horno: W(9, "horno,", 0.8), gente: W(9, "gente.", 0.95),
  feli: W(10, "Felicidades:", 0.05),
  sirve: W(11, "sirve?", 0.1), que: W(11, "entrega,", 0.35), paraque: W(11, "para", 0.45, 1), manda: W(11, "manda.", 0.6), plan: W(11, "plan:", 0.8), alto: W(11, "alto", 0.95),
  ahora: W(12, "Ahora", 0.05), propio: W(12, "propio", 0.9),
};
const RETO = { t0: E(7) + 0.2, a: "Pía", b: "Carmen", gana: "b", y: 330, pregunta: "¿Quién emite el acta?" };
const GOLPES = [{ t: 0.15, f: 0.5 }, { t: M.hoja + 0.3, f: 0.8 }, { t: RETO.t0 + RETO_S, f: 0.6 }, { t: M.firma + 0.1, f: 0.7 }, { t: M.feli, f: 0.75 }, { t: M.ahora + 0.35, f: 0.8 }];
const im = golpe(GOLPES);

const PLANOS = [
  { tipo: "inicio", desde: 0 },
  { tipo: "hoja", desde: S(3) - 0.35, entra: "barrido" },
  { tipo: "logro", desde: S(10) - 0.25, entra: "destello" },
  { tipo: "cierre", desde: S(12) - 0.3, entra: "zoom" },
];

/* las filas que se escriben en el acta (coordenadas dentro de la hoja) */
const FILAS = [
  { ic: "🎯", txt: "Propósito: pan en el barrio norte", t0: M.vender - 0.4, y: 130, tam: 64 },
  { ic: "📏", txt: "Objetivo: 100 panes/día antes de dic.", t0: M.cien - 0.5, y: 290, tam: 64 },
  { ic: "👩‍🍳", txt: "Directora: Pía", t0: M.directora - 0.2, y: 700, tam: 70, color: "#8A2B2B" },
];
const CHIPS = [
  { ic: "🚩", txt: "hitos", t0: M.hitos, x: 230, y: 660 },
  { ic: "⚠️", txt: "riesgo general", t0: M.riesgo, x: 590, y: 660 },
  { ic: "💰", txt: "plata preaprobada", t0: M.plata, x: 265, y: 760 },
  { ic: "👥", txt: "interesados", t0: M.interesados, x: 715, y: 760 },
  { ic: "…", txt: "y otros", t0: M.otros, x: 470, y: 855 },
];
const HX = 470, HY = 190, HW = 760, HH = 960;

function Inicio({ t }) {
  const g = im(t);
  const cam = mover(t, { s: 1.12, x: 640, y: 1100 }, [{ a: M.carmen - 0.3, b: M.carmen + 0.4, s: 1.0, x: 540, y: 980 }, { a: S(2) - 0.2, b: S(2) + 0.6, s: 1.06, x: 540, y: 900 }]);
  const entra = sale(rampa(t, 0, 1.1));
  const px = lerp(1180, 820, entra);
  const fantasma = rampa(t, M.papel - 0.3, 0.4);
  return (
    <EscenaV3 cam={cam} mundo="taller" t={t} dx={g.dx} dy={g.dy}>
      {/* el proyecto que todavía no existe: un contorno que titila */}
      {fantasma > 0 && (
        <div style={{ position: "absolute", left: 280, top: 300, width: 520, height: 520, border: `12px dashed rgba(42,30,23,${0.35 + 0.25 * Math.abs(Math.sin(t * 5))})`, borderRadius: 28, transform: `scale(${0.8 + 0.2 * sale(fantasma)})`, opacity: fantasma,
          display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", fontFamily: "Sora", fontWeight: 800, color: "rgba(42,30,23,.55)" }}>
          <div style={{ fontSize: 64 }}>PROYECTO</div><div style={{ fontSize: 180, lineHeight: 1, color: "rgba(229,72,77,.8)" }}>?</div>
        </div>
      )}
      <Actor esp="gato-gafas" x={210} y={1540} t={t} alto={430} cara={t > M.quien ? "tranquila" : "feliz"} semilla={6} bd={-80 * pulso(t, M.quien - 0.2, 1.4)} />
      <Globo x={330} y={760} w={480} txt="«¿Y quién te autorizó?»" p={rampa(t, M.quien - 0.25, 0.3) * (1 - rampa(t, S(2) + 1.2, 0.3))} cx={230} tam={42} />
      {/* las ruedas que ya compró, rodando con ella */}
      {[0, 1].map((k) => <div key={k} style={{ position: "absolute", left: px - 260 + k * 110, top: 1400, fontSize: 110, transform: `rotate(${-(1 - entra) * 720}deg)`, filter: "drop-shadow(8px 12px 0 rgba(30,18,10,.25))" }}>🛞</div>)}
      <Actor esp="hamster-gorra" x={px} y={1540} t={t} alto={470} cara={t > M.quien ? "triste" : "feliz"} semilla={7} salto={14 * Math.abs(Math.sin(t * 9)) * (1 - entra)} bi={-60 * (1 - entra)} />
    </EscenaV3>
  );
}

function HojaPlano({ t }) {
  const g = im(t);
  const cam = mover(t, { s: 1.0, x: 540, y: 960 }, [
    { a: M.vender - 0.5, b: M.vender + 0.3, s: 1.08, x: 500, y: 720 },
    { a: S(5) - 0.3, b: S(5) + 0.4, s: 1.04, x: 520, y: 860 },
    { a: S(7) - 0.4, b: S(7) + 0.2, s: 1.0, x: 540, y: 960 },
  ]);
  const enReto = t > RETO.t0 - 1 && t < S(8) + 0.4;
  const carmen = sale(rampa(t, S(7) - 0.6, 0.9));
  const pFirma = rampa(t, M.emite8 - 0.3, 0.9);
  const sello = rampa(t, M.firma, 0.3);
  const recursos = [["💰", M.plata9], ["🔥", M.horno], ["👥", M.gente]];
  return (
    <EscenaV3 cam={cam} mundo="taller" t={t} dx={g.dx} dy={g.dy}>
      <Hoja x={HX} y={HY} w={HW} h={HH} titulo="Acta de constitución" t={t} p={rampa(t, S(3) - 0.2, 0.5)} filas={FILAS} sello={sello} selloTxt="FIRMADA" giro={-1} />
      <Polvo x={HX} y={HY + HH} w={HW} t={t} t0={S(3) - 0.2 + 0.28} />
      {CHIPS.map((c, k) => {
        const p = rampa(t, c.t0 - 0.35, 0.55);
        const a = arco(p, 900, 1250, c.x, c.y, 280);
        return <Chip key={k} x={a.x} y={a.y} ic={c.ic} txt={c.txt} p={p > 0 ? 1 : 0} giro={a.giro} tam={40} />;
      })}
      {CHIPS.map((c, k) => <Chispas key={"c" + k} x={c.x} y={c.y} t={t} t0={c.t0 + 0.2} r={90} />)}
      <Chispas x={HX} y={HY + 720 + 30} t={t} t0={M.pia6 - 0.1} color="#8A2B2B" />
      {/* la firma de Carmen, a mano */}
      {pFirma > 0 && <div style={{ position: "absolute", left: HX - 330, top: HY + HH - 140, fontFamily: "Caveat", fontWeight: 700, fontSize: 92, color: TINTA, transform: "rotate(-6deg)", clipPath: `inset(-30px ${100 - 100 * pFirma}% -30px -30px)` }}>Carmen ✍</div>}
      <Rotulo x={220} y={1150} txt="patrocinadora" p={rampa(t, M.patrocinador - 0.3, 0.3) * (1 - rampa(t, E(9), 0.3))} tam={40} fondo="#FFF0C8" giro={-3} />
      {/* autoridad: los recursos vuelan a Pía */}
      {recursos.map(([ic, t0], k) => {
        const p = rampa(t, t0 - 0.3, 0.6);
        if (p <= 0) return null;
        const a = arco(p, HX + (k - 1) * 150, HY + 500, 820 + (k - 1) * 70, 1020, 240);
        return <div key={k} style={{ position: "absolute", left: a.x - 50, top: a.y - 50, fontSize: 96, transform: `rotate(${a.giro}deg) scale(${1 - 0.3 * sale(p)})`, filter: "drop-shadow(8px 12px 0 rgba(30,18,10,.25))" }}>{ic}</div>;
      })}
      <Rotulo x={870} y={900} txt="autoridad" p={rampa(t, M.autoridad - 0.25, 0.3) * (1 - rampa(t, E(9) + 0.2, 0.3))} tam={42} fondo="#DDF5E6" giro={3} />
      {carmen > 0 && <Actor esp="gato-gafas" x={lerp(-200, 170, carmen)} y={1540} t={t} alto={420} cara={t > M.firma ? "feliz" : "tranquila"} semilla={6}
        bd={-90 * pulso(t, M.emite8 - 0.3, 1.2)} salto={10 * Math.abs(Math.sin(t * 9)) * (1 - carmen)} />}
      <Actor esp="hamster-gorra" x={enReto ? 940 : 900} y={1540} t={t} alto={450} semilla={7}
        cara={t > M.gente - 0.4 ? "estrellas" : t > M.directora && t < E(6) + 0.5 ? "feliz" : "tranquila"}
        bi={-70 * pulso(t, S(3), 1.2) - 70 * pulso(t, S(5), 2.5)} bd={-60 * pulso(t, M.directora, 1)} salto={60 * pulso(t, M.pia6, 0.5) + 40 * pulso(t, M.gente, 0.5)} aplasta={0.1 * pulso(t, M.pia6 - 0.2, 0.2)} />
    </EscenaV3>
  );
}

function LogroPlano({ t }) {
  const g = im(t);
  const cam = mover(t, { s: 1.12, x: 520, y: 860 }, [{ a: M.feli - 0.1, b: M.feli + 0.9, s: 0.98, x: 540, y: 960 }]);
  const luz = rampa(t, M.feli - 0.15, 0.5);
  const usos = [["❓", "qué", M.que], ["🎯", "para qué", M.paraque], ["👑", "quién manda", M.manda]];
  const fin = S(11) - 0.2;
  return (
    <EscenaV3 cam={cam} mundo="taller" t={t} dx={g.dx} dy={g.dy}>
      <Hoja x={HX} y={HY} w={HW} h={HH} titulo="Acta de constitución" t={t} p={1} filas={FILAS.map((f) => ({ ...f, t0: -9 }))} sello={1} selloTxt="FIRMADA" brillo={luz * (0.6 + 0.4 * Math.sin(t * 3) ** 2)} giro={-1} />
      {CHIPS.map((c, k) => <Chip key={k} x={c.x} y={c.y} ic={c.ic} txt={c.txt} p={1} tam={40} />)}
      <Logro t={t} t0={M.feli + 0.1} hasta={fin} termino="ACTA" nombre="de constitución del proyecto" x={410} y={1260} tam={210} />
      {usos.map(([ic, txt, t0], k) => <Chip key={txt} x={300} y={1230 + k * 95} ic={ic} txt={txt + " ✓"} p={rampa(t, t0 - 0.25, 0.3)} tam={38} fondo={["#FFF0C8", "#DDE3FF", "#DDF5E6"][k]} giro={[-3, 2, -2][k]} />)}
      <Rotulo x={HX} y={1470} txt="alto nivel · no es el plan" p={rampa(t, M.plan - 0.3, 0.3)} tam={42} fondo="#FFE1D8" giro={-2} />
      <Actor esp="hamster-gorra" x={920} y={1540} t={t} alto={470} semilla={7} cara={t < fin ? "estrellas" : "feliz"}
        salto={120 * pulso(t, M.feli, 0.6) + 50 * pulso(t, M.feli + 0.6, 0.45)} aplasta={0.14 * pulso(t, M.feli - 0.25, 0.25) + 0.12 * pulso(t, M.feli + 0.55, 0.15)} bi={-90 * luz * (t < fin ? 1 : 0)} bd={-90 * luz * (t < fin ? 1 : 0)} />
    </EscenaV3>
  );
}

function Cierre({ t }) {
  const g = im(t);
  const cam = mover(t, { s: 1.0, x: 540, y: 960 }, [{ a: M.ahora + 0.4, b: T.DURACION_S, s: 1.08, x: 560, y: 900 }]);
  const p = rampa(t, M.ahora + 0.05, 0.4);
  return (
    <EscenaV3 cam={cam} mundo="taller" t={t} dx={g.dx} dy={g.dy}>
      <Hoja x={HX} y={HY} w={HW} h={HH} titulo="Acta de TU proyecto" t={t} p={p} filas={[{ ic: "🎯", txt: "Propósito: …", t0: M.propio - 0.4, y: 140 }]} giro={1} />
      <Polvo x={HX} y={HY + HH} w={HW} t={t} t0={M.ahora + 0.05 + 0.22} />
      <Actor esp="hamster-gorra" x={900} y={1540} t={t} alto={470} semilla={7} cara="guino" bd={-80 * pulso(t, M.ahora + 0.4, 1.4)} />
    </EscenaV3>
  );
}

const pinta = (p, t) => {
  if (p.tipo === "inicio") return <Inicio t={t} />;
  if (p.tipo === "hoja") return <HojaPlano t={t} />;
  if (p.tipo === "logro") return <LogroPlano t={t} />;
  return <Cierre t={t} />;
};

const [SFX, fx] = hazSfx();
fx(0.05, "el-ruedas", 0.45); fx(M.quien - 0.25, "pop-suave", 0.3); fx(M.papel - 0.3, "el-hueco", 0.35);
fx(S(3) - 0.35, "el-whoosh", 0.3); fx(S(3) + 0.1, "el-papel", 0.45);
fx(M.vender - 0.4, "el-marcador", 0.35); fx(M.cien - 0.5, "el-marcador", 0.35);
CHIPS.forEach((c) => { fx(c.t0 - 0.35, "el-whoosh", 0.22); fx(c.t0 + 0.2, "el-encaje", 0.3); });
fx(M.directora - 0.2, "el-marcador", 0.35);
sfxReto(fx, RETO.t0);
fx(M.emite8 - 0.3, "el-firma", 0.5); fx(M.firma, "el-sello", 0.5);
fx(M.plata9 - 0.3, "el-monedas", 0.35); fx(M.horno - 0.3, "el-horno", 0.3); fx(M.gente - 0.3, "pop-suave", 0.3);
fx(M.feli - 0.2, "el-luces", 0.4); fx(M.feli, "el-logro", 0.45);
fx(M.que - 0.25, "pop-suave", 0.3); fx(M.paraque - 0.25, "pop-suave", 0.3); fx(M.manda - 0.25, "pop-suave", 0.3); fx(M.plan - 0.3, "el-papel", 0.3);
fx(S(12) - 0.3, "el-whoosh", 0.3); fx(M.ahora + 0.25, "el-papel", 0.45);

const CLAVE = /^(acta|constitución|patrocinador\.?|autoridad|Felicidades:?|emite)[.,:;?…!¡»]*$/i;
export const DURACION = T.DURACION_S;
export const RETO_SILENCIO = [RETO.t0 - 0.2, RETO.t0 + RETO_S];
export const GP13F = marcoLG({ T, planos: PLANOS, pinta, sfx: SFX, clave: CLAVE, audio: "audio/gp13f-acta.mp3", golpes: GOLPES, reto: RETO });
