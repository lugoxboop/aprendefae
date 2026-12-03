/*
 * Dibuja un personaje a partir de su estado(t). Lo usan las dos pieles: la diferencia la
 * pone <Pieza> según la piel activa. Cada pieza va dentro de un <g> que gira desde SU
 * pivote (articulación), nunca desde el centro ni el lienzo.
 *
 * Orden (de atrás hacia adelante): sombra, cola, piernas, cuerpo, ropa, brazos, cabeza
 * (orejas detrás de la cabeza, cara, accesorio). La sombra en el piso es automática:
 * se achica y se aclara cuando el personaje sube (regla v3: sombra para cada personaje).
 */
import React from "react";
import { TINTA } from "../rig/especies.js";
import { Pieza, usePiel, GRAFITO, useUid } from "./piel.jsx";

const rot = (a, [x, y]) => `rotate(${a.toFixed(2)} ${x} ${y})`;
const lerp = (a, b, k) => a + (b - a) * k;

export function Personaje({ estado: e, dibuja = 1, sombra = true }) {
  const piel = usePiel();
  if (!e || !e.visible) return null;
  const { def } = e;
  const col = def.paleta;
  const L = 13;
  const tinta = piel.nombre === "cuaderno" ? GRAFITO : TINTA;
  const c = e.cuerpo, h = e.cabeza;
  const subeCuerpo = Math.min(0, c.y);
  const sienta = Math.max(0, c.y);
  const sx = e.lado * e.escala;
  const vuelta = h.vuelta || 0;

  // la cara se corre hacia donde gira la cabeza (giro de 3/4 sin dibujar otra cabeza)
  const corre = vuelta * 62;

  // un brazo muy alzado (celebrar) o que cruza hacia la boca (comer) va delante de la cabeza
  const brazos = (adelante) => ["I", "D"].filter((lado) => (Math.abs(e["brazo" + lado]) > 100) === adelante).map((lado) => {
            const br = def["brazo" + lado];
            const alza = e["brazo" + lado];
            const giro = lado === "I" ? alza : -alza;
            const mano = e["mano" + lado] * (lado === "I" ? 1 : -1);
            // brazo de goma: al alzarlo por encima del hombro se estira (si no, no pasa de la cara)
            const largo = 1 + 0.75 * Math.max(0, Math.min(1, (Math.abs(alza) - 95) / 60)) * (alza > 0 ? 1 : 0.2);
            const [px, py] = br.pivote;
            // trampa de dibujo animado: el hombro se abre hacia afuera para que el brazo pase junto a la cabeza
            const abreHombro = 150 * Math.max(0, Math.min(1, (alza - 90) / 50)) * (lado === "I" ? -1 : 1);
            return (
              <g key={lado} transform={`translate(${abreHombro.toFixed(1)} ${(Math.abs(abreHombro) * 0.25).toFixed(1)}) ${rot(giro, br.pivote)}`}>
                <g transform={`translate(${px} ${py}) scale(1 ${largo.toFixed(3)}) translate(${-px} ${-py})`}>
                  <Pieza base={br.base} colores={col} colorBase={br.colorBase} L={L} dibuja={dibuja} />
                </g>
                <g transform={`translate(0 ${((largo - 1) * 105).toFixed(1)}) ${rot(mano, br.mano.pivote)}`}>
                  <Pieza {...br.mano} colores={col} colorBase={br.mano.colorBase} L={L} dibuja={dibuja} />
                  {lado === "D" && e.objeto && <Objeto tipo={e.objeto} en={[br.mano.pivote[0], br.mano.pivote[1] + 40]} tinta={tinta} dibuja={dibuja} />}
                </g>
              </g>
            );
          });

  return (
    <g transform={`translate(${e.x.toFixed(2)} ${e.y.toFixed(2)}) scale(${sx.toFixed(4)} ${e.escala.toFixed(4)})`}>
      {sombra && (
        <ellipse cx={c.x} cy={6} rx={260 * (1 + subeCuerpo / 900) * c.escX} ry={44 * (1 + subeCuerpo / 900)} fill="#1A1008" opacity={0.22 * (1 + subeCuerpo / 700) * dibuja} />
      )}
      {/* todo el cuerpo: se desplaza, se aplasta/estira desde los pies y se inclina desde la cadera */}
      <g transform={`translate(${c.x.toFixed(2)} ${subeCuerpo.toFixed(2)}) scale(${c.escX.toFixed(4)} ${c.escY.toFixed(4)}) ${rot(c.giro, def.P.cadera)}`}>
        {def.cola && (
          <g transform={rot(e.cola, def.cola.pivote)}>
            <Pieza {...def.cola} colores={col} colorBase={def.cola.colorBase || "pelo"} L={L} dibuja={dibuja} gruesa={def.cola.gruesa} />
          </g>
        )}
        {["I", "D"].map((lado) => {
          const pi = def["pierna" + lado];
          const giro = e["pierna" + lado] * (lado === "I" ? 1 : -1);
          const levanta = e["pie" + lado];
          const abre = sienta * (lado === "I" ? -0.5 : 0.5);
          return (
            <g key={lado} transform={`translate(${abre.toFixed(1)} ${(sienta * 0.2 - levanta * 0.55).toFixed(1)}) ${rot(giro, pi.pivote)}`}>
              <Pieza {...pi} colores={col} colorBase={pi.colorBase} L={L} dibuja={dibuja} />
              <g transform={`translate(0 ${(-levanta * 0.45).toFixed(1)})`}>
                <Pieza {...pi.pie} colores={col} colorBase={pi.pie.colorBase} L={L} dibuja={dibuja} />
              </g>
            </g>
          );
        })}
        <g transform={`translate(0 ${(sienta * 0.6).toFixed(1)})`}>
          <Pieza {...def.cuerpo} colores={col} colorBase="pelo" L={L} dibuja={dibuja} />
          <RopaCuerpo e={e} tinta={tinta} dibuja={dibuja} />
          {brazos(false)}
          {/* cabeza: gira desde el cuello */}
          <g transform={`translate(${h.x.toFixed(2)} ${h.y.toFixed(2)}) ${rot(h.giro, def.cabeza.pivote)}`}>
            {def.orejas && ["I", "D"].map((lado) => {
              const o = def.orejas[lado];
              const giro = lado === "I" ? e.orejaI : e.orejaD;
              const corrida = corre * 0.45 * (lado === "I" ? 1 : -1);
              return (
                <g key={lado} transform={`${o.espejo ? "scale(-1 1)" : ""} translate(${corrida.toFixed(1)} 0) ${rot(o.cuelga ? -giro : giro, o.pivote)}`}>
                  <Pieza base={o.base} marcas={o.marcas} colores={col} colorBase={o.colorBase || "pelo"} L={L} dibuja={dibuja} />
                </g>
              );
            })}
            <Pieza base={def.cabeza.base} marcas={def.cabeza.marcas || []} lineas={def.cabeza.lineas || []} colores={col} colorBase="pelo" L={L} dibuja={dibuja} />
            <Cara e={e} corre={corre} tinta={tinta} dibuja={dibuja} />
            <Accesorio e={e} tinta={tinta} dibuja={dibuja} corre={corre} />
          </g>
          {brazos(true)}
        </g>
      </g>
    </g>
  );
}

/* ── la cara: ojos con párpado, cejas, nariz, boca, rubor y extras ── */
function Cara({ e, corre, tinta, dibuja }) {
  const uid = useUid("cara");
  const { def, cara } = e;
  const k = def.cara;
  const col = def.paleta;
  const [ex, ey] = k.ojos;
  const r = k.rOjo * cara.ojo.escala;
  const cerrar = Math.max(cara.ojo.parpado, cara.parpadeo);
  const op = Math.max(0, (dibuja - 0.5) / 0.5);
  const vuelta = corre / 62;
  const ojos = [
    { lado: -1, cx: ex + corre, esc: 1 - Math.max(0, vuelta) * 0.18 },
    { lado: 1, cx: -ex + corre, esc: 1 + Math.min(0, vuelta) * 0.18 },
  ];
  const piel = col.pelo;
  return (
    <g opacity={op}>
      {/* rubor */}
      {cara.rubor > 0.02 && (k.mejillas || [[-175, -612], [175, -612]]).map(([mx, my], i) => (
        <ellipse key={i} cx={mx + corre * 0.8} cy={my} rx={44} ry={24} fill="#F2737A" opacity={0.45 * cara.rubor} />
      ))}
      {ojos.map(({ lado, cx, esc }) => {
        const rx = r * 0.82 * esc, ry = r;
        const cy = ey;
        const forma = cara.ojo.forma;
        if (forma === "feliz") {
          return <path key={lado} d={`M ${cx - rx} ${cy + ry * 0.25} Q ${cx} ${cy - ry * 1.05} ${cx + rx} ${cy + ry * 0.25}`} fill="none" stroke={tinta} strokeWidth={15} strokeLinecap="round" />;
        }
        if (forma === "cerrado" || cerrar > 0.94) {
          return <path key={lado} d={`M ${cx - rx} ${cy} Q ${cx} ${cy + ry * 0.55} ${cx + rx} ${cy}`} fill="none" stroke={tinta} strokeWidth={13} strokeLinecap="round" />;
        }
        const gx = cara.mirada[0] * rx * 0.28, gy = cara.mirada[1] * ry * 0.22;
        const grande = forma === "grande";
        // el párpado: un rectángulo del color del pelo que baja inclinado, recortado al ojo
        const inclina = cara.ojo.inclina * (lado === -1 ? 1 : -1);
        const borde = cy - ry + cerrar * 2 * ry;
        return (
          <g key={lado}>
            <defs><clipPath id={`${uid}o${lado + 1}`}><ellipse cx={cx} cy={cy} rx={rx} ry={ry} /></clipPath></defs>
            {grande ? (
              <>
                <ellipse cx={cx} cy={cy} rx={rx} ry={ry} fill="#FFFFFF" stroke={tinta} strokeWidth={9} />
                <ellipse cx={cx + gx} cy={cy + gy} rx={rx * 0.42} ry={ry * 0.46} fill={col.ojo} clipPath={`url(#${uid}o${lado + 1})`} />
                <circle cx={cx + gx - rx * 0.12} cy={cy + gy - ry * 0.16} r={r * 0.13} fill="#fff" />
              </>
            ) : (
              <>
                <ellipse cx={cx + gx * 0.6} cy={cy + gy * 0.6} rx={rx} ry={ry} fill={col.ojo} />
                <circle cx={cx + gx * 0.6 - rx * 0.3 + gx * 0.4} cy={cy + gy * 0.6 - ry * 0.35 + gy * 0.4} r={r * 0.3} fill="#fff" />
                <circle cx={cx + gx * 0.6 + rx * 0.3} cy={cy + gy * 0.6 + ry * 0.3} r={r * 0.13} fill="#fff" />
              </>
            )}
            {cerrar > 0.02 && (
              <g clipPath={`url(#${uid}o${lado + 1})`}>
                <g transform={`rotate(${inclina} ${cx} ${cy})`}>
                  <rect x={cx - rx * 1.6} y={cy - ry * 2.2} width={rx * 3.2} height={borde - (cy - ry * 2.2)} fill={piel} />
                  <line x1={cx - rx * 1.6} y1={borde} x2={cx + rx * 1.6} y2={borde} stroke={tinta} strokeWidth={10} />
                </g>
              </g>
            )}
          </g>
        );
      })}
      {/* cejas */}
      {ojos.map(({ lado, cx }) => {
        const asim = (cara.cejas.asimetria || 0) * (lado === -1 ? 1 : 0);
        const y = ey - r * 1.32 - cara.cejas.alto - asim;
        const ang = cara.cejas.inclina * (lado === -1 ? 1 : -1);
        return <path key={"c" + lado} d={`M ${cx - 30} ${y} Q ${cx} ${y - 8} ${cx + 30} ${y}`} transform={`rotate(${-ang} ${cx} ${y})`} fill="none" stroke={tinta} strokeWidth={11} strokeLinecap="round" opacity={0.85} />;
      })}
      {/* nariz */}
      <ellipse cx={k.nariz[0] + corre * 1.15} cy={k.nariz[1]} rx={k.narizGrande ? 30 : 17} ry={k.narizGrande ? 21 : 12} fill={col.nariz} stroke={tinta} strokeWidth={5} />
      <Boca b={cara.boca} en={[k.boca[0] + corre * 1.1, k.boca[1]]} dientes={k.dientes} tinta={tinta} />
      {k.bigotes && [-1, 1].map((s) => [0, 1, 2].map((i) => (
        <line key={s + "" + i} x1={s * 120 + corre} y1={-615 + i * 18} x2={s * 215 + corre} y2={-628 + i * 30} stroke={tinta} strokeWidth={5} strokeLinecap="round" opacity={0.7} />
      )))}
      <Extras e={e} tinta={tinta} corre={corre} />
    </g>
  );
}

function Boca({ b, en: [x, y], dientes, tinta }) {
  const w = 34 * b.ancho;
  const abre = b.abre;
  const c = b.curva;
  if (b.redonda) {
    return <ellipse cx={x} cy={y + 14} rx={w * 0.8} ry={12 + abre * 30} fill="#7A2C2A" stroke={tinta} strokeWidth={8} />;
  }
  if (b.chueca) {
    return <path d={`M ${x - w} ${y + 6} Q ${x - w * 0.2} ${y + 14} ${x + w} ${y - 6}`} fill="none" stroke={tinta} strokeWidth={9} strokeLinecap="round" />;
  }
  if (b.dientes && abre < 0.3) {
    // apretada: dientes juntos
    return (
      <g>
        <rect x={x - w} y={y - 2} width={w * 2} height={26} rx={12} fill="#fff" stroke={tinta} strokeWidth={8} />
        <line x1={x - w + 6} y1={y + 11} x2={x + w - 6} y2={y + 11} stroke={tinta} strokeWidth={4} />
      </g>
    );
  }
  if (abre < 0.08) {
    if (c < 0) return <path d={`M ${x - w} ${y + 14} Q ${x} ${y - 14} ${x + w} ${y + 14}`} fill="none" stroke={tinta} strokeWidth={9} strokeLinecap="round" />;
    // sonrisa en «ω» y, en hámster y conejo, los dientes de adelante
    return (
      <g>
        {dientes && <rect x={x - 13} y={y + 2} width={26} height={22} rx={4} fill="#fff" stroke={tinta} strokeWidth={6} />}
        {dientes && <line x1={x} y1={y + 4} x2={x} y2={y + 22} stroke={tinta} strokeWidth={4} />}
        <path d={`M ${x - w} ${y - 4 * c} Q ${x - w / 2} ${y + 16 * c} ${x} ${y} Q ${x + w / 2} ${y + 16 * c} ${x + w} ${y - 4 * c}`} fill="none" stroke={tinta} strokeWidth={9} strokeLinecap="round" strokeLinejoin="round" />
      </g>
    );
  }
  const hondo = 18 + abre * 62;
  const d = c < 0
    ? `M ${x - w} ${y + hondo * 0.6} Q ${x} ${y - hondo * 0.5} ${x + w} ${y + hondo * 0.6} Z`
    : `M ${x - w} ${y - 2} Q ${x} ${y + 6} ${x + w} ${y - 2} Q ${x + w * 0.9} ${y + hondo} ${x} ${y + hondo} Q ${x - w * 0.9} ${y + hondo} ${x - w} ${y - 2} Z`;
  return (
    <g>
      <path d={d} fill="#7A2C2A" stroke={tinta} strokeWidth={8} strokeLinejoin="round" />
      {c >= 0 && <ellipse cx={x} cy={y + hondo * 0.72} rx={w * 0.55} ry={hondo * 0.22} fill="#F07F86" />}
      {dientes && c >= 0 && <rect x={x - 13} y={y} width={26} height={Math.min(22, hondo * 0.4)} rx={3} fill="#fff" />}
    </g>
  );
}

function Extras({ e, tinta, corre }) {
  const ex = e.cara.extras;
  const t = e.cara.parpadeo; // no se usa para animar; los extras se mueven con su propio ciclo
  const out = [];
  if (ex.includes("lagrima")) {
    const [x, y] = e.def.cara.ojos;
    out.push(<path key="lag" d={`M ${x + corre} ${y + 50} q -16 30 0 46 q 16 -16 0 -46 Z`} fill="#7CC4F2" stroke={tinta} strokeWidth={5} />);
  }
  if (ex.includes("gota")) {
    out.push(<path key="gota" d="M 230 -860 q -26 44 0 66 q 26 -22 0 -66 Z" fill="#9AD6F7" stroke={tinta} strokeWidth={6} />);
  }
  if (ex.includes("vena")) {
    out.push(
      <g key="vena" transform="translate(190 -850)" stroke="#E0453E" strokeWidth={10} strokeLinecap="round" fill="none">
        <path d="M -30 -8 Q -8 -8 -8 -30" /><path d="M 30 -8 Q 8 -8 8 -30" /><path d="M -30 8 Q -8 8 -8 30" /><path d="M 30 8 Q 8 8 8 30" />
      </g>
    );
  }
  if (ex.includes("brillos")) {
    out.push(...[[-300, -900, 1], [300, -820, 0.8], [-260, -560, 0.6]].map(([x, y, s], i) => (
      <path key={"b" + i} transform={`translate(${x} ${y}) scale(${s})`} d="M 0 -34 L 8 -8 L 34 0 L 8 8 L 0 34 L -8 8 L -34 0 L -8 -8 Z" fill="#FFD84A" stroke={tinta} strokeWidth={5} />
    )));
  }
  void t;
  return <g>{out}</g>;
}

/* ── ropa y accesorios de las variantes ── */
function RopaCuerpo({ e, tinta, dibuja }) {
  const a = e.accesorio;
  const op = Math.max(0, (dibuja - 0.5) / 0.5);
  if (a === "corbata") return <path d="M -22 -470 L 22 -470 L 14 -440 L 34 -300 L 0 -262 L -34 -300 L -14 -440 Z" fill="#2F5DA8" stroke={tinta} strokeWidth={9} strokeLinejoin="round" opacity={op} />;
  if (a === "corbatin") return <path d="M 0 -458 L -62 -490 L -62 -424 Z M 0 -458 L 62 -490 L 62 -424 Z" fill="#D8423A" stroke={tinta} strokeWidth={9} strokeLinejoin="round" opacity={op} />;
  if (a === "mochila") return <path d="M -150 -440 Q -175 -300 -150 -200 M 150 -440 Q 175 -300 150 -200" fill="none" stroke="#3C7D4F" strokeWidth={26} strokeLinecap="round" opacity={op} />;
  return null;
}

function Accesorio({ e, tinta, dibuja, corre }) {
  const a = e.accesorio;
  const op = Math.max(0, (dibuja - 0.5) / 0.5);
  if (a === "gorra") {
    // gorra de visera: la visera se corre con el giro de 3/4
    return (
      <g opacity={op}>
        <path d={`M ${-235} ${-840} Q ${-230} ${-1000} 0 ${-1008} Q 230 -1000 235 -840 Z`} fill="#E5533D" stroke={tinta} strokeWidth={13} strokeLinejoin="round" />
        <path d={`M ${-120 + corre * 1.3} -860 Q ${40 + corre * 1.3} -905 ${250 + corre * 1.6} -852 Q ${150 + corre * 1.3} -820 ${-120 + corre * 1.3} -840 Z`} fill="#C23F2D" stroke={tinta} strokeWidth={12} strokeLinejoin="round" />
        <circle cx={0} cy={-1005} r={18} fill="#C23F2D" stroke={tinta} strokeWidth={8} />
        <path d={`M ${-60 + corre} -930 L ${60 + corre} -930`} stroke="#FFE7B0" strokeWidth={18} strokeLinecap="round" />
      </g>
    );
  }
  if (a === "gafas") {
    const [x, y] = e.def.cara.ojos;
    return (
      <g opacity={op} fill="none" stroke={tinta} strokeWidth={10}>
        <circle cx={x + corre} cy={y} r={72} /><circle cx={-x + corre} cy={y} r={72} />
        <path d={`M ${x + 72 + corre} ${y} Q ${corre} ${y - 18} ${-x - 72 + corre} ${y}`} />
      </g>
    );
  }
  if (a === "casco") {
    return (
      <g opacity={op}>
        <path d="M -250 -800 Q -250 -1010 0 -1015 Q 250 -1010 250 -800 Z" fill="#F4C430" stroke={tinta} strokeWidth={13} />
        <rect x={-285} y={-815} width={570} height={36} rx={16} fill="#E2B020" stroke={tinta} strokeWidth={11} />
      </g>
    );
  }
  return null;
}

/* objetos que se sostienen con la mano derecha */
function Objeto({ tipo, en: [x, y], tinta, dibuja }) {
  const op = Math.max(0, (dibuja - 0.5) / 0.5);
  if (tipo === "libro") {
    return (
      <g opacity={op} transform={`translate(${x - 150} ${y - 60})`}>
        <path d="M 0 0 L 140 -20 L 280 0 L 280 150 L 140 130 L 0 150 Z" fill="#3E7CC9" stroke={tinta} strokeWidth={11} strokeLinejoin="round" />
        <path d="M 20 10 L 140 -6 L 260 10 L 260 130 L 140 114 L 20 130 Z" fill="#FFF8E8" stroke={tinta} strokeWidth={6} />
        <line x1={140} y1={-6} x2={140} y2={114} stroke={tinta} strokeWidth={6} />
        {[30, 55, 80].map((v) => <line key={v} x1={40} y1={v} x2={120} y2={v - 6} stroke="#9AA" strokeWidth={6} />)}
      </g>
    );
  }
  if (tipo === "paquete") {
    return (
      <g opacity={op} transform={`translate(${x - 120} ${y - 150})`}>
        <rect x={0} y={0} width={240} height={190} rx={12} fill="#C98B4E" stroke={tinta} strokeWidth={11} />
        <rect x={100} y={0} width={40} height={190} fill="#E9D3A6" stroke={tinta} strokeWidth={6} />
        <rect x={30} y={95} width={180} height={64} rx={8} fill="#FFF8E8" stroke={tinta} strokeWidth={6} />
        <text x={120} y={138} textAnchor="middle" fontFamily="Sora" fontWeight={800} fontSize={30} fill="#231A14">PT-1</text>
      </g>
    );
  }
  if (tipo === "galleta") {
    return (
      <g opacity={op}>
        <circle cx={x} cy={y} r={52} fill="#D89A4E" stroke={tinta} strokeWidth={10} />
        {[[-18, -14], [16, 8], [-6, 22], [20, -20]].map(([a, b], i) => <circle key={i} cx={x + a} cy={y + b} r={8} fill="#5A3416" />)}
      </g>
    );
  }
  return null;
}
export { lerp };
