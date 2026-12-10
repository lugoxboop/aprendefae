/*
 * Precálculo · polinomios · P6 «Cubo de un binomio» (regla con su porqué).
 * Formato: variante de CONCEPTO para una fórmula (skill: «pruebas esto → falla → pruebas esto otro →
 *   funciona. Eso es [concepto]», sin «felicidades»). Gancho: (a + b)³ = a³ + b³ ? (E-P6, lo que cree casi
 *   todo el mundo) → con 1 y 1 no cuadra (8 contra 2: faltan 6) → el cubo de lado a + b se parte en a y b
 *   en las tres direcciones → reto «¿dos u ocho bloques?» → ocho: a³, b³, tres losas a²b y tres barras ab²
 *   → se suman: (a + b)³ = a³ + 3a²b + 3ab² + b³ → con 1 y 1: 1 + 3 + 3 + 1 = 8 → con a − b los signos se
 *   alternan → la señal: cuatro términos, nunca dos → te toca (Hacer de Gen «Desarrolla»).
 * Plan: temas/precalculo/polinomios/plan.md §2 P6 (VID: «el cubo se arma con 8 bloques, movimiento en 3D,
 *   causa → efecto»), §1 (exacto con lados positivos) y §6 (SIN mascota en productos notables).
 * Colores (sistema visual, máximo 4): a³ violeta (mayor grado), 3a²b cian, 3ab² rosa, b³ ámbar (constante
 *   cuando b es un número). El mismo color en el bloque, en su rótulo y en la fórmula.
 * Fuente: sílabo FIGO201I (prof. Daniel Arbeláez), sesión 12 (productos notables); Stewart, Redlin y Watson,
 *   Precálculo 6.ª, §1.3 (fórmulas de productos especiales: cubo de una suma y de una diferencia).
 */
import { crearTiempo, clamp01 } from "../../comun/tiempo.js";
import { hazSfx, mover } from "../../comun/Video.jsx";
import { EscenaV3, sfxReto, RETO_S } from "../../comun/v3.jsx";
import { marcoLG, golpe } from "../lg/marco.jsx";
import { Chispas, rampa, pulso, lerp, rebote, sale } from "../gpf/piezas.jsx";
import { Tex, Pizarra, Sello, COL, c } from "../pc/mate.jsx";
import { TINTA } from "../../comun/base.jsx";
import DATOS from "./tiempos.json";

/* reto después de la escena 4 → su pausa va en extra[4] */
const T = crearTiempo(DATOS, { extra: [0.2, 0.3, 0.3, 0.3, RETO_S + 0.5, 0.3, 0.3, 0.35, 0.35, 0.3, 0.3, 0.3], cola: 1.9 });
const { E, W } = T;
const M = {
  creen1: W(1, "creen."),
  prueba2: W(2, "Pruébalo"), ocho2: W(2, "ocho."), pero2: W(2, "Pero"), da2: W(2, "da"), faltan2: W(2, "Faltan"),
  arma3: W(3, "Arma"), lado3: W(3, "lado"), partes3: W(3, "partes"), tres3: W(3, "tres"),
  desarmas4: W(4, "desarmas,"),
  ocho5: W(5, "Ocho."), grande5: W(5, "grande,"), pequeno5: W(5, "pequeño,"),
  tres6: W(6, "Tres"), losas6: W(6, "losas,"), tres6b: W(6, "tres", 0.7, 1),
  barras7: W(7, "barras,"), tres7: W(7, "tres", 0.7, 0),
  suma8: W(8, "Súmalos"), eso8: W(8, "Eso"), cubo8: W(8, "cubo"), mas8: W(8, "más", 0.6, 0),
  con9: W(9, "Con"), ocho9: W(9, "Ocho."), si9: W(9, "sí."),
  menos10: W(10, "menos", 0.2, 0), alternan10: W(10, "alternan:"),
  senal11: W(11, "señal:"), cuatro11: W(11, "cuatro"), nunca11: W(11, "nunca"),
  ahora12: W(12, "Ahora"), desarrolla12: W(12, "desarrolla"),
};
const RETO = { t0: E(4) + 0.15, a: "Dos bloques", b: "Ocho bloques", gana: "b", y: 170, pregunta: "¿Cuántos bloques salen?" };
const FIN = T.DURACION_S;
const VUELTA = FIN - 1.6;

const GOLPES = [{ t: 0.35, f: 0.5 }, { t: M.faltan2, f: 0.5 }, { t: M.partes3 + 0.2, f: 0.35 }, { t: M.tres3 + 0.2, f: 0.35 }, { t: M.tres3 + 0.6, f: 0.35 },
  { t: RETO.t0 + RETO_S, f: 0.6 }, { t: M.ocho5, f: 0.6 }, { t: M.eso8, f: 0.7 }, { t: M.si9, f: 0.45 }, { t: M.nunca11, f: 0.5 }, { t: VUELTA + 0.9, f: 0.4 }];
const im = golpe(GOLPES);

/* ── Colores por bloque: n = cuántos lados miden b (0 → a³ … 3 → b³) ── */
const COLB = [COL.cuad, COL.lin, COL.fac, COL.cte];
const NEUTRO = "#8C93A3";
const TEXB = ["a^3", "a^2b", "ab^2", "b^3"];
const ROLB = ["cuad", "lin", "fac", "cte"];
const tx = (n, s = TEXB[n]) => c(ROLB[n], s);

/* ── Isométrico: x a la derecha-abajo, y a la izquierda-abajo, z arriba ── */
const CO = 0.866, SE = 0.5;
const A = 1, B = 0.5, L = A + B;
const iso = (x, y, z, U) => [(x - y) * CO * U, (x + y) * SE * U - z * U];
/* mezcla un color hex con negro (f<0) o blanco (f>0) */
const tono = (hex, f) => {
  const n = parseInt(hex.slice(1), 16), r = n >> 16, g = (n >> 8) & 255, b = n & 255;
  const m = (v) => Math.round(f < 0 ? v * (1 + f) : v + (255 - v) * f);
  return `rgb(${m(r)},${m(g)},${m(b)})`;
};
function Caja({ o, s, U, color, op = 1, brillo = 0 }) {
  const [x, y, z] = o, [w, d, h] = s;
  const P = (a, b, cc) => iso(a, b, cc, U).map((v) => v.toFixed(1)).join(",");
  const arriba = [P(x, y, z + h), P(x + w, y, z + h), P(x + w, y + d, z + h), P(x, y + d, z + h)].join(" ");
  const der = [P(x + w, y, z), P(x + w, y + d, z), P(x + w, y + d, z + h), P(x + w, y, z + h)].join(" ");
  const izq = [P(x, y + d, z), P(x + w, y + d, z), P(x + w, y + d, z + h), P(x, y + d, z + h)].join(" ");
  const borde = { stroke: TINTA, strokeWidth: 5, strokeLinejoin: "round" };
  return (
    <g opacity={op} style={brillo > 0 ? { filter: `drop-shadow(0 0 ${22 * brillo}px ${color})` } : undefined}>
      <polygon points={izq} fill={tono(color, -0.32)} {...borde} />
      <polygon points={der} fill={tono(color, -0.14)} {...borde} />
      <polygon points={arriba} fill={tono(color, 0.22)} {...borde} />
    </g>
  );
}

/* el cubo: cortes por eje (0..1), separación (0..1), color de cada bloque, brillo y rótulos */
const CELDAS = [];
for (const i of [0, 1]) for (const j of [0, 1]) for (const k of [0, 1]) CELDAS.push({ i, j, k, n: i + j + k });
CELDAS.sort((p, q) => p.n - q.n || p.k - q.k);   // pintor: de atrás hacia delante
function Cubo({ cx, cy, U, cortes, abre, color, brillo, rotulo, op = 1, alza = 0, t, solido }) {
  if (op <= 0) return null;
  const seg = (cut, idx) => (cut < 0.5 ? (idx ? null : [0, L]) : idx ? [A, B] : [0, A]);
  const cajas = [];
  CELDAS.forEach((cel) => {
    const sx = seg(cortes[0], cel.i), sy = seg(cortes[1], cel.j), sz = seg(cortes[2], cel.k);
    if (!sx || !sy || !sz) return;
    const sep = 0.62 * abre;
    /* b³ sale más hacia delante y a³ más hacia atrás, para que ninguno tape al otro */
    const extra = cel.n === 3 ? 0.85 * abre : cel.n === 0 ? -0.4 * abre : 0;
    const dx = ((cel.i ? 1 : -1) * sep + extra) * (cortes[0] >= 0.5), dy = ((cel.j ? 1 : -1) * sep + extra) * (cortes[1] >= 0.5), dz = (cel.k ? 1 : -1) * sep * (cortes[2] >= 0.5);
    /* separación que respira en el instante del corte (el bloque «se suelta») */
    const zas = 0.05 * (pulso(t, cortes.t?.[0] ?? -9, 0.4) + pulso(t, cortes.t?.[1] ?? -9, 0.4) + pulso(t, cortes.t?.[2] ?? -9, 0.4));
    const o = [sx[0] + dx + (cel.i ? zas : -zas), sy[0] + dy + (cel.j ? zas : -zas), sz[0] + dz + (cel.k ? zas : -zas)];
    const todo = cortes[0] < 0.5 && cortes[1] < 0.5 && cortes[2] < 0.5;
    /* seg = [inicio, largo]; todo sube «sep» para que los bloques de abajo no atraviesen el piso */
    cajas.push({ cel, o: [o[0] - L / 2, o[1] - L / 2, o[2] + sep], s: [sx[1], sy[1], sz[1]], col: todo ? solido || NEUTRO : color(cel), br: brillo(cel) });
  });
  const W_ = 3.4 * U, H_ = 3.6 * U;
  /* sombra en el piso: la huella del cubo, que se agranda al abrirse y se achica al subir */
  const huella = (L / 2 + 0.62 * abre);
  const P0 = (x, y) => iso(x, y, -L / 2 - 0.05, U).map((v) => v.toFixed(1)).join(",");
  return (
    <div style={{ position: "absolute", left: cx - W_ / 2, top: cy - H_ / 2 - alza, width: W_, height: H_, opacity: op }}>
      <svg width={W_} height={H_} viewBox={`${-W_ / 2} ${-H_ / 2} ${W_} ${H_}`} style={{ overflow: "visible" }}>
        <polygon points={[P0(-huella, -huella), P0(huella, -huella), P0(huella, huella), P0(-huella, huella)].join(" ")}
          transform={`translate(0, ${alza * 0.9})`} fill={`rgba(0,0,0,${0.42 * (1 - Math.min(0.6, alza / 300))})`} style={{ filter: `blur(${10 + alza / 15}px)` }} />
        {cajas.map((b, n) => <Caja key={n} o={[b.o[0], b.o[1], b.o[2] - L / 2]} s={b.s} U={U} color={b.col} brillo={b.br} />)}
      </svg>
      {rotulo && cajas.map((b, n) => {
        const r = rotulo(b.cel);
        if (!r || r.p <= 0) return null;
        const [px, py] = iso(b.o[0] + b.s[0] / 2, b.o[1] + b.s[1] / 2, b.o[2] - L / 2 + b.s[2], U);
        return <Tex key={"r" + n} x={W_ / 2 + px} y={H_ / 2 + py - 4} tex={`\\textcolor{#121418}{${TEXB[b.cel.n]}}`} tam={r.tam || 46} p={r.p} />;
      })}
    </div>
  );
}

/* medidas a y b sobre las tres aristas del frente (escena «cada lado mide a + b») */
function Aristas({ cx, cy, U, p, partido }) {
  if (p <= 0) return null;
  const pos = (x, y, z) => { const [a, b] = iso(x - L / 2, y - L / 2, z - L / 2, U); return [cx + a, cy + b]; };
  const marcas = [];
  /* arista inferior izquierda (y = L, z = 0, x de 0 a L), inferior derecha (x = L, z = 0) y vertical (x = y = L) */
  const tramos = partido ? [[0, A, "a"], [A, L, "b"]] : [[0, L, "a+b"]];
  tramos.forEach(([u0, u1, s], n) => {
    const m = (u0 + u1) / 2;
    const [x1, y1] = pos(m, L + 0.7, 0), [x2, y2] = pos(L + 0.7, m, 0), [x3, y3] = pos(L + 0.15, -0.15, m);
    const col = s === "a" ? COL.cuad : s === "b" ? COL.cte : COL.tinta;
    marcas.push(<Tex key={"i" + n} x={x1} y={y1 + 30} tex={`\\textcolor{${col}}{${s}}`} tam={58} p={p} />);
    marcas.push(<Tex key={"d" + n} x={x2} y={y2 + 30} tex={`\\textcolor{${col}}{${s}}`} tam={58} p={p} />);
    marcas.push(<Tex key={"v" + n} x={x3 + 50} y={y3} tex={`\\textcolor{${col}}{${s}}`} tam={58} p={p} />);
  });
  return <>{marcas}</>;
}

const PIZ = { x: 50, y: 96, w: 980, h: 1330 };
const CX = 490, CUBO_Y = 820, U = 180;

function Uno({ t }) {
  const g = im(t);
  const cam = mover(t, { s: 1.04, x: 540, y: 640 }, [
    { a: M.prueba2 - 0.4, b: M.prueba2 + 0.5, s: 1.0, x: 540, y: 760 },
    { a: M.arma3 - 0.4, b: M.arma3 + 0.6, s: 1.02, x: 540, y: 900 },
    { a: M.ocho5 - 0.3, b: M.ocho5 + 0.6, s: 0.98, x: 540, y: 880 },
    { a: M.suma8 - 0.3, b: M.suma8 + 0.6, s: 1.04, x: 540, y: 760 },
    { a: M.menos10 - 0.4, b: M.menos10 + 0.5, s: 1.06, x: 540, y: 640 },
    { a: VUELTA - 0.2, b: VUELTA + 0.6, s: 1.04, x: 540, y: 640 },
  ]);
  const final = rampa(t, VUELTA, 0.5);
  const vuelve = rampa(t, VUELTA + 0.3, 0.4);

  /* arriba: la fórmula. Gancho «(a+b)³ = a³ + b³ ?» → (escena 8) la de verdad → bucle */
  const falsaOp = Math.min(1, (1 - rampa(t, M.arma3 - 0.4, 0.3)) + vuelve);
  const verdadOp = rampa(t, M.eso8 - 0.1, 0.4) * (1 - rampa(t, M.menos10 - 0.5, 0.3));
  const tachar = rampa(t, M.faltan2 - 0.1, 0.3) * (1 - rampa(t, VUELTA + 0.2, 0.1));

  /* gancho: dos bloques solos (a³ y b³) que caen; vuelven en el bucle */
  const dosOp = Math.min(1, (1 - rampa(t, M.prueba2 - 0.3, 0.3)) + vuelve);
  const caeA = rampa(t, 0.0, 0.45), caeB = rampa(t, 0.25, 0.45);

  /* el cubo: aparece en «Arma», se parte en tres direcciones, se abre en «Ocho», se cierra al sumar */
  const cuboOp = rampa(t, M.arma3 - 0.3, 0.4) * (1 - rampa(t, M.menos10 - 0.6, 0.4));
  const cortes = [rampa(t, M.partes3 - 0.1, 0.05), rampa(t, M.tres3 - 0.05, 0.05), rampa(t, M.tres3 + 0.35, 0.05)];
  cortes.t = [M.partes3 - 0.1, M.tres3 - 0.05, M.tres3 + 0.35];
  const abre = sale(rampa(t, M.ocho5 - 0.35, 0.6)) * (1 - sale(rampa(t, M.suma8, 0.7)));
  const nombrado = (n) => [M.grande5 - 0.2, M.losas6 - 0.4, M.barras7 - 0.4, M.pequeno5 - 0.2][n];
  const color = (cel) => (t >= nombrado(cel.n) ? COLB[cel.n] : NEUTRO);
  const brillo = (cel) => pulso(t, nombrado(cel.n), 1.0) + (cel.n === 1 ? pulso(t, M.tres6b - 0.2, 0.8) : 0) + (cel.n === 2 ? pulso(t, M.tres7 - 0.2, 0.8) : 0);
  /* conteo 1..8 durante «Ocho.» */
  const cuenta = (cel) => pulso(t, M.ocho5 - 0.3 + CELDAS.indexOf(cel) * 0.07, 0.35);
  const rotulo = (cel) => ({ p: rampa(t, nombrado(cel.n) + 0.1, 0.3) * (1 - rampa(t, M.suma8, 0.3)), tam: cel.n === 0 ? 64 : cel.n === 3 ? 40 : 50 });
  const alzaCubo = 30 * abre + 18 * Math.sin(t * 1.6) * abre;

  const piz = (
    <Pizarra x={PIZ.x} y={PIZ.y} w={PIZ.w} h={PIZ.h} marco={t < M.arma3 - 0.4 || t > VUELTA + 0.3 ? COL.error : undefined}>
      {/* la fórmula falsa del gancho */}
      <Tex x={CX} y={190} tex={`(a+b)^3=${tx(0)}+${tx(3)}\\,\\textcolor{${COL.error}}{?}`} tam={80} p={falsaOp} />
      {tachar > 0 && falsaOp > 0 && <div style={{ position: "absolute", left: 470, top: 186, width: 400 * tachar, height: 12, borderRadius: 6, background: COL.error, transform: "rotate(-8deg)", opacity: falsaOp }} />}

      {/* los dos bloques solos del gancho: a³ grande y b³ pequeño, con caída y aplaste */}
      {dosOp > 0 && (<>
        <Cubo cx={330} cy={CUBO_Y - 260 * (1 - sale(caeA)) + 40} U={U * 0.62} cortes={[0, 0, 0]} abre={0} t={t} op={dosOp * caeA} solido={COLB[0]}
          color={() => COLB[0]} brillo={() => pulso(t, 0.45, 0.4)} />
        <Cubo cx={700} cy={CUBO_Y - 260 * (1 - sale(caeB)) + 40} U={U * 0.31} cortes={[0, 0, 0]} abre={0} t={t} op={dosOp * caeB} solido={COLB[3]}
          color={() => COLB[3]} brillo={() => pulso(t, 0.7, 0.4)} />
        <Tex x={330} y={CUBO_Y + 270} tex={tx(0)} tam={80} p={dosOp * caeA} />
        <Tex x={700} y={CUBO_Y + 270} tex={tx(3)} tam={80} p={dosOp * caeB} />
      </>)}

      {/* con 1 y 1 */}
      <Tex x={CX} y={420} tex={"a=1,\\; b=1"} tam={66} color={COL.tinta2} p={rampa(t, M.prueba2 - 0.2, 0.3) * (1 - rampa(t, M.arma3 - 0.4, 0.3))} />
      <Tex x={CX} y={580} tex={`(1+1)^3=2^3=\\textcolor{${COL.bien}}{8}`} tam={86} p={rampa(t, M.ocho2 - 0.9, 0.35) * (1 - rampa(t, M.arma3 - 0.4, 0.3))} />
      <Tex x={CX} y={760} tex={`1^3+1^3=\\textcolor{${COL.error}}{2}`} tam={86} p={rampa(t, M.pero2 - 0.1, 0.35) * (1 - rampa(t, M.arma3 - 0.4, 0.3))} />
      <Sello x={CX} y={920} bien={false} txt="faltan 6" p={rampa(t, M.faltan2 - 0.15, 0.3) * (1 - rampa(t, M.arma3 - 0.4, 0.3))} tam={48} giro={3} />

      {/* el cubo de lado a + b */}
      <Cubo cx={CX} cy={CUBO_Y + 40} U={U} cortes={cortes} abre={abre} t={t} op={cuboOp * (1 - rampa(t, M.menos10 - 0.6, 0.4))} alza={alzaCubo}
        color={color} brillo={(cel) => brillo(cel) + cuenta(cel)} rotulo={rotulo} />
      <Aristas cx={CX} cy={CUBO_Y + 40} U={U} partido={t >= M.partes3 - 0.1}
        p={rampa(t, M.lado3 - 0.2, 0.3) * (1 - rampa(t, M.desarmas4 - 0.3, 0.3))} />
      {/* conteo grande: 8 */}
      <Tex x={860} y={420} tex={`\\textcolor{${COL.tinta}}{8}`} tam={130} p={rampa(t, M.ocho5 + 0.15, 0.3) * (1 - rampa(t, M.losas6 - 0.3, 0.3))} halo="#FFF4C8" />
      {/* × 3 de losas y barras */}
      <Tex x={230} y={290} tex={`3\\times ${tx(1)}`} tam={70} p={rampa(t, M.tres6b - 0.2, 0.3) * (1 - rampa(t, M.suma8, 0.3))} />
      <Tex x={750} y={290} tex={`3\\times ${tx(2)}`} tam={70} p={rampa(t, M.tres7 - 0.2, 0.3) * (1 - rampa(t, M.suma8, 0.3))} />

      {/* la fórmula de verdad */}
      <Sello x={CX} y={110} bien txt="cubo de un binomio" p={rampa(t, M.cubo8 - 0.2, 0.3) * (1 - rampa(t, M.menos10 - 0.5, 0.3))} tam={44} giro={-2} />
      <Tex x={CX} y={230} tex={"(a+b)^3="} tam={84} p={verdadOp} />
      <Tex x={CX} y={350} tex={`${tx(0)}+${tx(1, "3a^2b")}+${tx(2, "3ab^2")}+${tx(3)}`} tam={72} p={verdadOp} halo={pulso(t, M.eso8 + 0.3, 1.0) > 0.1 ? "#FFF4C8" : undefined} />
      <Chispas x={CX} y={350} t={t} t0={M.eso8 + 0.2} color="#FFF4C8" r={360} />
      <Tex x={400} y={1190} tex={`1+3+3+1=\\textcolor{${COL.bien}}{8}`} tam={66} p={rampa(t, M.con9 + 0.3, 0.35) * (1 - rampa(t, M.menos10 - 0.5, 0.3))} />
      <Sello x={830} y={1190} bien txt="cuadra" p={rampa(t, M.si9 - 0.2, 0.3) * (1 - rampa(t, M.menos10 - 0.5, 0.3))} tam={40} giro={-5} />

      {/* a − b: los signos se alternan */}
      <Tex x={CX} y={360} tex={"(a-b)^3="} tam={92} p={rampa(t, M.menos10 - 0.4, 0.35) * (1 - rampa(t, M.senal11 - 0.4, 0.3))} />
      <Tex x={CX} y={500} tex={`${tx(0)}-${tx(1, "3a^2b")}+${tx(2, "3ab^2")}-${tx(3)}`} tam={70}
        p={rampa(t, M.menos10 + 0.1, 0.35) * (1 - rampa(t, M.senal11 - 0.4, 0.3))} />
      {["+", "−", "+", "−"].map((s, i) => (
        <Tex key={"s" + i} x={250 + i * 160} y={680} tex={s === "+" ? "+" : "-"} color={COL.tinta} tam={110}
          p={rampa(t, M.alternan10 + 0.15 + i * 0.28, 0.25) * (1 - rampa(t, M.senal11 - 0.4, 0.3))} />
      ))}

      {/* la señal: cuatro términos, nunca dos */}
      <Tex x={CX} y={430} tex={`(a\\pm b)^3\\;\\to\\;${tx(0, "\\square")}\\;${tx(1, "\\square")}\\;${tx(2, "\\square")}\\;${tx(3, "\\square")}`} tam={76}
        p={rampa(t, M.senal11 - 0.2, 0.35) * (1 - rampa(t, M.ahora12 - 0.3, 0.3))} />
      <Sello x={CX} y={640} bien txt="4 términos" p={rampa(t, M.cuatro11 - 0.1, 0.3) * (1 - rampa(t, M.ahora12 - 0.3, 0.3))} tam={52} giro={-3} />
      <Sello x={CX} y={800} bien={false} txt="nunca 2" p={rampa(t, M.nunca11 - 0.1, 0.3) * (1 - rampa(t, M.ahora12 - 0.3, 0.3))} tam={52} giro={3} />

      {/* te toca */}
      <Tex x={CX} y={450} tex={`(${c("lin", "x")}+${c("cte", "2")})^3=\\;?`} tam={110} p={rampa(t, M.ahora12 - 0.1, 0.35) * (1 - final)} />
      <Sello x={CX} y={680} bien txt="te toca: desarrolla" p={rampa(t, M.desarrolla12 - 0.3, 0.3) * (1 - final)} tam={50} giro={-2} />
    </Pizarra>
  );
  return <EscenaV3 cam={cam} mundo="despacho" t={t} dx={g.dx} dy={g.dy}>{piz}</EscenaV3>;
}

const pinta = (p, t) => <Uno t={t} />;

const [SFX, fx] = hazSfx();
fx(0.0, "whoosh", 0.14); fx(0.4, "el-madera-cae", 0.26); fx(0.25, "whoosh", 0.12); fx(0.65, "el-madera-cae", 0.22); fx(0.9, "bocina-grave", 0.12);
fx(M.prueba2 - 0.2, "el-papel", 0.22); fx(M.ocho2 - 0.9, "tiza", 0.2); fx(M.pero2 - 0.1, "tiza", 0.2); fx(M.faltan2 - 0.15, "bocina-grave", 0.22);
fx(M.arma3 - 0.3, "el-encaje", 0.24); fx(M.lado3 - 0.2, "tiza-larga", 0.18);
for (const x of [M.partes3 - 0.1, M.tres3 - 0.05, M.tres3 + 0.35]) fx(x, "tijera", 0.24);
sfxReto(fx, RETO.t0);
fx(M.ocho5 - 0.35, "el-whoosh", 0.24);
CELDAS.forEach((_, i) => fx(M.ocho5 - 0.3 + i * 0.07, "pop", 0.12));
fx(M.grande5 - 0.2, "el-encaje", 0.24); fx(M.pequeno5 - 0.2, "el-encaje", 0.22);
fx(M.losas6 - 0.4, "el-madera-cae", 0.24); fx(M.tres6b - 0.2, "pop-suave", 0.2);
fx(M.barras7 - 0.4, "el-madera-cae", 0.24); fx(M.tres7 - 0.2, "pop-suave", 0.2);
fx(M.suma8, "el-whoosh", 0.24); fx(M.suma8 + 0.65, "el-madera-cae", 0.3); fx(M.eso8, "el-correcto", 0.32); fx(M.cubo8 - 0.2, "sello", 0.24);
fx(M.con9 + 0.3, "tiza", 0.2); fx(M.si9 - 0.2, "ding", 0.26);
fx(M.menos10 - 0.4, "whoosh", 0.18); [0, 1, 2, 3].forEach((i) => fx(M.alternan10 + 0.15 + i * 0.28, "pop", 0.16));
fx(M.senal11 - 0.2, "tiza-larga", 0.2); fx(M.cuatro11 - 0.1, "sello", 0.22); fx(M.nunca11 - 0.1, "bocina-grave", 0.18);
fx(M.ahora12 - 0.1, "ding-doble", 0.26); fx(M.desarrolla12 - 0.3, "tiza", 0.22);
fx(VUELTA, "el-whoosh", 0.24); fx(VUELTA + 0.4, "pop-suave", 0.22);

const CLAVE = /^(cubo|binomio|bloques|losas|barras|ocho|alternan|cuatro)[.,:;?…!¡»]*$/i;
export const DURACION = FIN;
export const RETO_SILENCIO = [RETO.t0 - 0.2, RETO.t0 + RETO_S];
export const PO06 = marcoLG({ T, planos: [{ tipo: "uno", desde: 0 }], pinta, sfx: SFX, clave: CLAVE, audio: "audio/po06-cubo.mp3", golpes: GOLPES, reto: RETO, musica: "musica" });
