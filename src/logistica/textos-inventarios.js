/*
 * ═══════════════════════════════════════════════════════════════════════════
 * LOGÍSTICA · TEMA 3 · INVENTARIOS — los textos de las Hacer
 *
 * Fuente: Render, cap. 12 (ejemplos 1 a 15 y problemas resueltos 12.1 a
 * 12.5). Fichas: orquestador/conocimiento/logistica/fichas.md.
 *
 * Hilo de historia: el estudiante es jefe(a) de inventarios de una
 * distribuidora que atiende a las empresas de los ejemplos del libro (Silicon
 * Chips, Sharp, Wohl's, el hospital, Chris y sus periódicos). Cada pieza
 * reproduce los números de un ejemplo, como en el taller.
 * ═══════════════════════════════════════════════════════════════════════════
 */
import { SILICON, CLASE_SILICON } from "./aprender/calculos.js";

const it = (id, texto, clave, retro, extra = {}) => ({ id, texto, clave, retro, ...extra });
const ent = (id, nombre, clave, extra = {}) => ({ id, nombre, clave, tolerancia: 0, miles: true, ...extra });
const dec = (id, nombre, clave, tolerancia = 0.01, extra = {}) => ({ id, nombre, clave, tolerancia, miles: false, ...extra });

/* ─── I01 · Cuatro tipos de inventario ─── */
export const LOG_INV_H01 = {
  id: "log26-inv-h01-tipos",
  contexto: "Recorres la fábrica de cafeteras de un cliente. Hay inventario por todas partes, pero no todo es igual.",
  rol: "Eres jefe(a) de inventarios de la distribuidora.",
  consigna: "¿Qué tipo de inventario es cada cosa?",
  cierre: "Materia prima, trabajo en proceso, MRO y producto terminado: los cuatro tipos.",
  protagonista: "log-inv",
  subtemas: ["log-inv-funciones"],
  elenco: ["log-inv", "log-bodega"],
  etapas: [{
    tipo: "clasificar",
    consigna: "¿Qué tipo de inventario es cada cosa?",
    destinos: [
      { id: "mp", nombre: "Materia prima" },
      { id: "wip", nombre: "Trabajo en proceso" },
      { id: "mro", nombre: "MRO", pista: "mantenimiento y operación" },
      { id: "pt", nombre: "Producto terminado" },
    ],
    partida: { porClave: 2 },
    banco: [
      it("inv-h01-01", "Láminas de acero esperando entrar a la prensa.", "mp", "Aún no entra al proceso: materia prima."),
      it("inv-h01-02", "Tornillos que acaban de llegar del proveedor.", "mp", "Comprados y sin transformar: materia prima."),
      it("inv-h01-03", "Cafeteras a medio ensamblar en la línea.", "wip", "Ya empezó su transformación: trabajo en proceso."),
      it("inv-h01-04", "Carcasas pintadas esperando el motor.", "wip", "A medio camino: trabajo en proceso."),
      it("inv-h01-05", "Repuestos y aceite para las máquinas.", "mro", "Mantiene la planta andando: MRO."),
      it("inv-h01-06", "Guantes, escobas y lubricantes de la planta.", "mro", "Insumos de operación: MRO."),
      it("inv-h01-07", "Cafeteras empacadas listas para enviar.", "pt", "Terminadas y esperando envío: producto terminado."),
      it("inv-h01-08", "Cajas de cafeteras en la bodega del distribuidor.", "pt", "Listas para venderse: producto terminado."),
    ],
  }],
};

/* ─── I02 · El ABC de Silicon Chips (Render, ejemplo 1) ─── */
const VOL = SILICON.map((s) => Math.round(s.unidades * s.costo * 100) / 100);
export const LOG_INV_H02 = {
  id: "log26-inv-h02-abc",
  contexto: "Silicon Chips maneja 10 artículos. No todos merecen el mismo control: hay que clasificarlos.",
  rol: "Eres jefe(a) de inventarios y haces el análisis ABC.",
  consigna: "Calcula el volumen anual en dinero y clasifica.",
  cierre: "Dos artículos (A) mueven el 72 % del dinero: ahí va el mayor control.",
  protagonista: "log-inv",
  subtemas: ["log-inv-abc"],
  elenco: ["log-inv", "log-compras"],
  etapas: [
    {
      tipo: "micros",
      consigna: "Calcula el volumen anual en dinero.",
      pasos: [{
        tipo: "hoja", id: "inv-h02-vol", subtemas: ["log-inv-abc"], ejemplo: true, cabezaFila: "Artículo",
        consigna: "Calcula el volumen anual en dinero.",
        columnas: [{ id: "u", nombre: "Unidades al año" }, { id: "c", nombre: "Costo ($)" }, { id: "vol", nombre: "Volumen ($)", formula: "= Unidades × Costo" }],
        filas: SILICON.map((s, k) => ({ id: `a${k}`, nombre: s.id, v: { u: s.unidades, c: s.costo, vol: VOL[k] } })),
        llenar: "vol", tolerancia: 1, formulaVisible: true,
        total: { nombre: "Volumen total ($)", clave: 232057, tolerancia: 2 },
        retro: "Volumen anual = demanda anual × costo unitario.",
      }],
    },
    {
      tipo: "clasificar",
      consigna: "Clasifica cada artículo: A, B o C.",
      destinos: [
        { id: "A", nombre: "A", pista: "pocos y mucho dinero" },
        { id: "B", nombre: "B" },
        { id: "C", nombre: "C", pista: "muchos y poco dinero" },
      ],
      partida: { porClave: { A: 2, B: 2, C: 2 } },
      banco: SILICON.map((s, k) => it(`inv-h02-c${k}`, `${s.id} · ${(VOL[k] / 2320.57).toFixed(1).replace(".", ",")} % del dinero`, CLASE_SILICON[k],
        CLASE_SILICON[k] === "A" ? "Los dos primeros suman 72 %: clase A." : CLASE_SILICON[k] === "B" ? "Los tres siguientes suman 23 %: clase B." : "La mitad de los artículos, solo 5 % del dinero: clase C.")),
    },
  ],
};

/* ─── I03 · Conteo cíclico (Cole's Trucks, ejemplo 2) ─── */
export const LOG_INV_H03 = {
  id: "log26-inv-h03-conteo",
  contexto: "Cole's Trucks tiene 5000 artículos y quiere contar sin cerrar la bodega: un poco cada día.",
  rol: "Eres jefe(a) de inventarios y programas el conteo cíclico.",
  consigna: "Calcula cuántos artículos contar por día.",
  cierre: "77 artículos al día: los A cada mes, los B cada trimestre, los C cada seis meses.",
  protagonista: "log-inv",
  subtemas: ["log-inv-abc"],
  elenco: ["log-inv", "log-bodega"],
  etapas: [{
    tipo: "micros",
    consigna: "Calcula cuántos artículos contar por día.",
    pasos: [
      {
        id: "inv-h03-01", consigna: "¿Cada cuánto se cuentan los artículos A?",
        destinos: [{ id: "mes", nombre: "Cada mes (20 días hábiles)" }, { id: "trim", nombre: "Cada trimestre" }, { id: "sem", nombre: "Cada seis meses" }],
        barajar: true, clave: "mes",
        retros: { trim: "Trimestral es para los B.", sem: "Cada seis meses es para los C." },
      },
      {
        tipo: "casillas", id: "inv-h03-02", subtemas: ["log-inv-abc"],
        consigna: "Calcula los conteos por día.",
        texto: "A: 500 cada 20 días · B: 1750 cada 60 · C: 2750 cada 120",
        casillas: [
          dec("a", "A por día (500 ÷ 20)", 25, 0.5),
          dec("b", "B por día (1750 ÷ 60)", 29, 0.5),
          dec("c", "C por día (2750 ÷ 120)", 23, 0.5),
          dec("t", "Total por día", 77, 0.5),
        ],
        retro: "25 + 29 + 23 = 77 artículos al día.",
      },
    ],
  }],
};

/* ─── I04 · La EOQ de Sharp (Render, ejemplos 3 a 5) ─── */
export const LOG_INV_H04 = {
  id: "log26-inv-h04-eoq",
  contexto: "Sharp vende 1000 cajas de agujas al año. Cada pedido cuesta $10 y guardar una caja, $0,50 al año.",
  rol: "Eres jefe(a) de inventarios de la distribuidora de Sharp.",
  consigna: "Calcula cuánto pedir, cuántas veces y el costo.",
  cierre: "Q* = 200: ordenar y mantener cuestan lo mismo, $50 cada uno.",
  protagonista: "log-inv",
  subtemas: ["log-inv-eoq"],
  elenco: ["log-inv", "log-compras"],
  etapas: [{
    tipo: "micros",
    consigna: "Calcula cuánto pedir, cuántas veces y el costo.",
    pasos: [
      {
        tipo: "casillas", id: "inv-h04-01", subtemas: ["log-inv-eoq"],
        consigna: "Calcula la cantidad económica a ordenar.",
        texto: "Q* = √(2 × D × S ÷ H) · D 1000 · S $10 · H $0,50",
        casillas: [ent("q", "Q* (unidades)", 200, { trampas: [{ valor: 40000, retro: "Falta la raíz cuadrada: √40 000 = 200." }] })],
        retro: "√(2 × 1000 × 10 ÷ 0,5) = √40 000 = 200.",
      },
      {
        tipo: "casillas", id: "inv-h04-02", subtemas: ["log-inv-eoq"],
        consigna: "¿Cuántos pedidos al año y cada cuánto?",
        texto: "D 1000 · Q* 200 · 250 días hábiles",
        casillas: [dec("n", "Pedidos al año (D ÷ Q*)", 5), dec("t", "Días entre pedidos (250 ÷ N)", 50)],
        retro: "N = 1000 ÷ 200 = 5. T = 250 ÷ 5 = 50 días.",
      },
      {
        tipo: "casillas", id: "inv-h04-03", subtemas: ["log-inv-eoq"],
        consigna: "Calcula el costo anual total.",
        texto: "Ordenar = (D ÷ Q) × S · Mantener = (Q ÷ 2) × H",
        casillas: [dec("o", "Ordenar ($)", 50), dec("m", "Mantener ($)", 50), dec("ct", "Costo total ($)", 100)],
        retro: "(1000 ÷ 200) × 10 = 50; (200 ÷ 2) × 0,5 = 50; total $100.",
      },
    ],
  }],
};

/* ─── I05 · Un modelo robusto y el problema 12.2 ─── */
export const LOG_INV_H05 = {
  id: "log26-inv-h05-robusto",
  contexto: "La demanda de Sharp resultó de 1500 y no de 1000. ¿Qué tanto daño hace haber pedido de a 200?",
  rol: "Eres jefe(a) de inventarios y mides el error de la EOQ.",
  consigna: "Calcula el costo con la demanda real.",
  cierre: "La EOQ es robusta: equivocarse en la demanda encarece poco el costo total.",
  protagonista: "log-inv",
  subtemas: ["log-inv-eoq"],
  elenco: ["log-inv", "log-finanzas"],
  etapas: [{
    tipo: "micros",
    consigna: "Calcula el costo con la demanda real.",
    pasos: [
      {
        tipo: "casillas", id: "inv-h05-01", subtemas: ["log-inv-eoq"],
        consigna: "Costo anual pidiendo de a 200 con D = 1500.",
        texto: "S $10 · H $0,50 · Q 200 · D 1500",
        casillas: [dec("o", "Ordenar ($)", 75), dec("m", "Mantener ($)", 50), dec("ct", "Costo total ($)", 125)],
        retro: "(1500 ÷ 200) × 10 = 75; (200 ÷ 2) × 0,5 = 50; total $125.",
      },
      {
        id: "inv-h05-02", contexto: "Con la Q* correcta (244,9) el costo sería $122,47.",
        consigna: "¿Qué tan grave fue el error?",
        destinos: [{ id: "poco", nombre: "Poco: solo 2 % más caro" }, { id: "mucho", nombre: "Mucho: 50 % más caro" }],
        clave: "poco",
        retros: { mucho: "La demanda subió 50 %, pero el costo solo 2 %: 125 contra 122,47." },
      },
      {
        tipo: "casillas", id: "inv-h05-03", subtemas: ["log-inv-eoq"],
        consigna: "Problema 12.2: transistores.",
        texto: "D 8000 al año · S $30 · H $3 · 200 días hábiles",
        casillas: [dec("q", "Q*", 400, 0.5), dec("n", "Pedidos al año", 20), dec("t", "Días entre pedidos", 10)],
        retro: "√(2 × 8000 × 30 ÷ 3) = 400; 8000 ÷ 400 = 20; 200 ÷ 20 = 10.",
      },
    ],
  }],
};

/* ─── I06 · El punto de reorden (iPods, ejemplo 7) ─── */
export const LOG_INV_H06 = {
  id: "log26-inv-h06-reorden",
  contexto: "Una tienda vende 8000 iPods al año en 250 días hábiles. El proveedor tarda 3 días en entregar.",
  rol: "Eres jefe(a) de inventarios de la tienda.",
  consigna: "¿Con cuántas unidades en estante hay que pedir?",
  cierre: "ROP = demanda diaria × tiempo de entrega: pides con 96 en estante.",
  protagonista: "log-inv",
  subtemas: ["log-inv-rop"],
  elenco: ["log-inv", "log-compras"],
  etapas: [{
    tipo: "micros",
    consigna: "¿Con cuántas unidades en estante hay que pedir?",
    pasos: [
      {
        tipo: "casillas", id: "inv-h06-01", subtemas: ["log-inv-rop"],
        consigna: "Calcula la demanda diaria y el punto de reorden.",
        texto: "D 8000 · 250 días · entrega L = 3 días",
        casillas: [dec("d", "Demanda diaria (8000 ÷ 250)", 32), dec("rop", "ROP (d × L)", 96, 0.01, { trampas: [{ valor: 32, retro: "Esa es la demanda de un día. Multiplica por los 3 días." }] })],
        retro: "d = 32; ROP = 32 × 3 = 96.",
      },
      {
        tipo: "casillas", id: "inv-h06-02", subtemas: ["log-inv-rop"],
        consigna: "Agrega un día de inventario de seguridad.",
        texto: "ROP 96 · inventario de seguridad = un día de demanda",
        casillas: [dec("rop", "Nuevo ROP", 128)],
        retro: "96 + 32 = 128.",
      },
      {
        tipo: "casillas", id: "inv-h06-03", subtemas: ["log-inv-rop"],
        consigna: "Problema 12.3: otra tienda.",
        texto: "D 10 000 · 300 días · entrega 5 días",
        casillas: [dec("rop", "ROP (redondeado)", 167, 0.5)],
        retro: "d = 10 000 ÷ 300 = 33,3; ROP = 33,3 × 5 = 166,7 ≈ 167.",
      },
    ],
  }],
};

/* ─── I07 · Cantidad económica a producir (Nathan, ejemplo 8) ─── */
export const LOG_INV_H07 = {
  id: "log26-inv-h07-producir",
  contexto: "Nathan fabrica tapones: los produce a 8 por día mientras vende 4 por día. No llegan de golpe.",
  rol: "Eres jefe(a) de inventarios de Nathan.",
  consigna: "Calcula el lote económico de producción.",
  cierre: "Como el inventario se llena despacio, el lote crece: 283 contra 200.",
  protagonista: "log-inv",
  subtemas: ["log-inv-produccion"],
  elenco: ["log-inv", "log-planta"],
  etapas: [{
    tipo: "micros",
    consigna: "Calcula el lote económico de producción.",
    pasos: [
      {
        tipo: "casillas", id: "inv-h07-01", subtemas: ["log-inv-produccion"],
        consigna: "Calcula Q*p.",
        texto: "Q*p = √(2DS ÷ (H × (1 − d/p))) · D 1000 · S $10 · H $0,50 · d 4 · p 8",
        casillas: [dec("f", "1 − d/p", 0.5), dec("q", "Q*p (unidades)", 282.8, 0.2)],
        retro: "1 − 4/8 = 0,5; √(20 000 ÷ 0,25) = √80 000 = 282,8.",
      },
      {
        tipo: "casillas", id: "inv-h07-02", subtemas: ["log-inv-produccion"],
        consigna: "¿Cuál es el inventario máximo?",
        texto: "Inventario máximo = Q × (1 − d/p)",
        casillas: [dec("max", "Inventario máximo", 141.4, 0.2)],
        retro: "282,8 × 0,5 = 141,4: mientras produces, también vendes.",
      },
    ],
  }],
};

/* ─── I08 · Descuentos por cantidad (Wohl's, ejemplo 9) ─── */
const PRECIOS = [5, 4.8, 4.75];
const QSTAR = [700, 714, 718];
const QAJ = [700, 1000, 2000];
const PROD = [25000, 24000, 23750];
const ORD = [350, 245, 122.5];
const MANT = [350, 480, 950];
const TOT = [25700, 24725, 24822.5];
const filasW = (f) => PRECIOS.map((p, k) => ({ id: `p${k}`, nombre: `$${String(p.toFixed(2)).replace(".", ",")}`, v: f(k) }));
export const LOG_INV_H08 = {
  id: "log26-inv-h08-descuentos",
  contexto: "Wohl's compra 5000 carritos al año. El proveedor baja el precio si pides 1000 o 2000. Pedir cuesta $49; guardar, 20 % del precio.",
  rol: "Eres jefe(a) de inventarios de Wohl's.",
  consigna: "Decide cuánto pedir con los descuentos.",
  cierre: "Gana pedir 1000 a $4,80: $24 725 al año.",
  protagonista: "log-inv",
  subtemas: ["log-inv-produccion"],
  elenco: ["log-inv", "log-compras", "log-finanzas"],
  etapas: [
    {
      tipo: "micros",
      consigna: "Ajusta cada Q* a su rango de precio.",
      pasos: [{
        tipo: "hoja", id: "inv-h08-qaj", subtemas: ["log-inv-produccion"], ejemplo: true, cabezaFila: "Precio",
        consigna: "Ajusta cada Q* al mínimo de su rango.",
        contexto: "Rangos: $5,00 de 0 a 999 · $4,80 de 1000 a 1999 · $4,75 desde 2000.",
        columnas: [{ id: "qs", nombre: "Q*" }, { id: "qa", nombre: "Q ajustada", formula: "= MAX(Q*; mínimo del rango)" }],
        filas: filasW((k) => ({ qs: QSTAR[k], qa: QAJ[k] })),
        llenar: "qa",
        trampas: [{ valor: 714, fila: "p1", retro: "714 no alcanza el descuento: sube al mínimo del rango, 1000." }],
        retro: "Si Q* queda por debajo del rango, sube al mínimo para ganar el descuento.",
      }],
    },
    {
      tipo: "micros",
      consigna: "Costea cada opción y elige.",
      pasos: [
        {
          tipo: "hoja", id: "inv-h08-total", subtemas: ["log-inv-produccion"], cabezaFila: "Precio",
          consigna: "Calcula el costo total de cada opción.",
          columnas: [{ id: "qa", nombre: "Q" }, { id: "pr", nombre: "Producto (PD)" }, { id: "or", nombre: "Ordenar (D/Q)S" }, { id: "ma", nombre: "Mantener (Q/2)IP" }, { id: "ct", nombre: "Total", formula: "= Producto + Ordenar + Mantener" }],
          filas: filasW((k) => ({ qa: QAJ[k], pr: PROD[k], or: ORD[k], ma: MANT[k], ct: TOT[k] })),
          llenar: "ct", tolerancia: 0.5,
          retro: "Total = costo del producto + ordenar + mantener.",
        },
        {
          id: "inv-h08-03", consigna: "¿Cuánto debe pedir Wohl's?",
          destinos: [{ id: "q700", nombre: "700 a $5,00" }, { id: "q1000", nombre: "1000 a $4,80" }, { id: "q2000", nombre: "2000 a $4,75" }],
          barajar: true, clave: "q1000",
          retros: { q700: "$25 700: el más caro de los tres.", q2000: "El precio es menor, pero mantener 2000 sube el total a $24 822,50." },
        },
      ],
    },
  ],
};

/* ─── I09 · El inventario de seguridad con costos (David Rivera Optical, ejemplo 10) ─── */
export const LOG_INV_H09 = {
  id: "log26-inv-h09-seguridad",
  contexto: "David Rivera Optical pide con ROP 50 y hace 6 pedidos al año. Guardar cuesta $5 por marco; quedarse sin uno, $40.",
  rol: "Eres jefe(a) de inventarios de la óptica.",
  consigna: "Compara el costo de tres colchones de seguridad.",
  cierre: "El colchón de 20 sale más barato: ROP = 50 + 20 = 70.",
  protagonista: "log-inv",
  subtemas: ["log-inv-probabilisticos"],
  elenco: ["log-inv", "log-finanzas"],
  etapas: [{
    tipo: "micros",
    consigna: "Compara el costo de tres colchones de seguridad.",
    pasos: [
      {
        tipo: "casillas", id: "inv-h09-01", subtemas: ["log-inv-probabilisticos"],
        consigna: "Con colchón de 20 nunca faltan. ¿Cuánto cuesta?",
        texto: "Demanda en la entrega: 30 · 40 · 50 · 60 · 70 (prob. 0,2 · 0,2 · 0,3 · 0,2 · 0,1)",
        casillas: [dec("c", "Costo con colchón 20 (20 × $5)", 100)],
        retro: "Solo se paga guardarlo: 20 × 5 = $100.",
      },
      {
        tipo: "casillas", id: "inv-h09-02", subtemas: ["log-inv-probabilisticos"],
        consigna: "Con colchón de 10 faltan 10 si la demanda es 70.",
        texto: "Faltante esperado = 10 × 0,1 por pedido · 6 pedidos · $40",
        casillas: [dec("f", "Costo de faltantes", 240), dec("c", "Costo total (con $50 de guardar)", 290)],
        retro: "10 × 0,1 × 40 × 6 = 240; más 10 × 5 = 50: $290.",
      },
      {
        tipo: "casillas", id: "inv-h09-03", subtemas: ["log-inv-probabilisticos"],
        consigna: "Sin colchón, faltan 10 (si 60) o 20 (si 70).",
        texto: "(10 × 0,2 + 20 × 0,1) por pedido · 6 pedidos · $40",
        casillas: [dec("c", "Costo total sin colchón", 960)],
        retro: "(2 + 2) × 40 × 6 = $960.",
      },
      {
        id: "inv-h09-04", consigna: "¿Cuál es el nuevo punto de reorden?",
        destinos: [{ id: "70", nombre: "70" }, { id: "60", nombre: "60" }, { id: "50", nombre: "50" }],
        barajar: true, clave: "70",
        retros: { "60": "Ese usa el colchón de 10, que cuesta $290.", "50": "Sin colchón cuesta $960." },
      },
    ],
  }],
};

/* ─── I10 · Nivel de servicio con Z (Render, ejemplos 11 a 13) ─── */
export const LOG_INV_H10 = {
  id: "log26-inv-h10-z",
  contexto: "Tres clientes quieren no quedarse sin producto, con distinto nivel de servicio. La demanda varía como una campana.",
  rol: "Eres jefe(a) de inventarios y calculas los colchones.",
  consigna: "Calcula el inventario de seguridad y el ROP con Z.",
  cierre: "Más nivel de servicio, más Z, más colchón.",
  protagonista: "log-inv",
  subtemas: ["log-inv-probabilisticos"],
  elenco: ["log-inv", "log-compras"],
  etapas: [{
    tipo: "micros",
    consigna: "Calcula el inventario de seguridad y el ROP con Z.",
    pasos: [
      {
        tipo: "casillas", id: "inv-h10-01", subtemas: ["log-inv-probabilisticos"],
        consigna: "Hospital: servicio del 95 % (Z = 1,65).",
        texto: "Demanda en la entrega: media 350 · desviación 10",
        casillas: [dec("ss", "Inventario de seguridad (Z × σ)", 16.5), dec("rop", "ROP (redondeado)", 367, 0.5)],
        retro: "1,65 × 10 = 16,5; 350 + 16,5 = 366,5 ≈ 367.",
      },
      {
        tipo: "casillas", id: "inv-h10-02", subtemas: ["log-inv-probabilisticos"],
        consigna: "Lenovo: la demanda diaria varía (90 %, Z = 1,28).",
        texto: "15 al día · σ diaria 5 · entrega 2 días · √2 ≈ 1,41",
        casillas: [dec("rop", "ROP = d·L + Z·σd·√L", 39, 0.2)],
        retro: "15 × 2 + 1,28 × 5 × 1,41 = 30 + 9,02 = 39.",
      },
      {
        tipo: "casillas", id: "inv-h10-03", subtemas: ["log-inv-probabilisticos"],
        consigna: "Cámaras: la entrega varía (98 %, Z = 2,055).",
        texto: "10 al día · entrega media 6 días · σ de la entrega 1 día",
        casillas: [dec("rop", "ROP = d·L + Z·d·σLT", 80.55, 0.02)],
        retro: "10 × 6 + 2,055 × 10 × 1 = 80,55.",
      },
    ],
  }],
};

/* ─── I11 · Un solo periodo (los periódicos de Chris, ejemplo 15) ─── */
export const LOG_INV_H11 = {
  id: "log26-inv-h11-un-periodo",
  contexto: "Chris vende periódicos a $1,25; le cuestan $0,70 y los que sobran se recuperan a $0,30. Vende 120 en promedio (σ 15).",
  rol: "Eres jefe(a) de inventarios del puesto de Chris.",
  consigna: "¿Cuántos periódicos pedir cada día?",
  cierre: "Nivel de servicio 0,579 → Z 0,20 → pedir 123 periódicos.",
  protagonista: "log-inv",
  subtemas: ["log-inv-sistemas"],
  elenco: ["log-inv", "log-ventas"],
  etapas: [{
    tipo: "micros",
    consigna: "¿Cuántos periódicos pedir cada día?",
    pasos: [
      {
        tipo: "casillas", id: "inv-h11-01", subtemas: ["log-inv-sistemas"],
        consigna: "Calcula lo que cuesta faltar y lo que cuesta sobrar.",
        texto: "Venta $1,25 · costo $0,70 · recuperación $0,30",
        casillas: [dec("cs", "Cs: faltante (1,25 − 0,70)", 0.55), dec("co", "Co: sobrante (0,70 − 0,30)", 0.4)],
        retro: "Faltar deja de ganar 0,55; sobrar pierde 0,40.",
      },
      {
        tipo: "casillas", id: "inv-h11-02", subtemas: ["log-inv-sistemas"],
        consigna: "Calcula el nivel de servicio y la cantidad.",
        texto: "Nivel = Cs ÷ (Cs + Co) · Z del libro para ese nivel = 0,20",
        casillas: [dec("ns", "Nivel de servicio", 0.579, 0.002), dec("q", "Pedido (120 + Z × 15)", 123, 0.1)],
        retro: "0,55 ÷ 0,95 = 0,579; 120 + 0,20 × 15 = 123.",
      },
    ],
  }],
};

/* ─── I12 · ¿Sistema Q o sistema P? ─── */
export const LOG_INV_H12 = {
  id: "log26-inv-h12-q-p",
  contexto: "Dos bodegas de la distribuidora reponen distinto: una pide cuando baja el saldo; la otra, cada dos semanas.",
  rol: "Eres jefe(a) de inventarios y comparas los sistemas.",
  consigna: "¿Es del sistema Q o del sistema P?",
  cierre: "Q: cantidad fija, se pide al llegar al ROP. P: periodo fijo, se pide hasta la meta.",
  protagonista: "log-inv",
  subtemas: ["log-inv-sistemas"],
  elenco: ["log-inv", "log-bodega"],
  etapas: [{
    tipo: "clasificar",
    consigna: "¿Es del sistema Q o del sistema P?",
    destinos: [
      { id: "Q", nombre: "Sistema Q", pista: "cantidad fija" },
      { id: "P", nombre: "Sistema P", pista: "periodo fijo" },
    ],
    partida: { todas: true },
    banco: [
      it("inv-h12-01", "Siempre se piden 200 unidades.", "Q", "Cantidad fija en cada pedido: sistema Q."),
      it("inv-h12-02", "Se pide en cuanto el saldo llega al punto de reorden.", "Q", "Disparado por el ROP: sistema Q."),
      it("inv-h12-03", "Cada salida actualiza el saldo al instante (inventario perpetuo).", "Q", "Q necesita vigilar el saldo todo el tiempo."),
      it("inv-h12-04", "Cada dos semanas se revisa y se pide hasta la meta.", "P", "Revisión en periodo fijo: sistema P."),
      it("inv-h12-05", "La cantidad pedida cambia en cada pedido.", "P", "En P se pide lo que falte para la meta."),
      it("inv-h12-06", "Necesita más inventario de seguridad, porque entre revisiones nadie mira.", "P", "Protege la revisión más la entrega: más colchón."),
    ],
  }],
};

/* ─── I13 · El memorando del practicante ─── */
export const LOG_INV_H13 = {
  id: "log26-inv-h13-memorando",
  contexto: "El practicante escribió las políticas de inventario para la gerencia. Antes de enviarlas, revísalas.",
  rol: "Eres jefe(a) de inventarios y revisas el memorando.",
  consigna: "Toca las frases con error y corrígelas.",
  cierre: "Memorando corregido: listo para la gerencia.",
  protagonista: "log-inv",
  subtemas: ["log-inv-abc", "log-inv-eoq", "log-inv-rop", "log-inv-funciones"],
  elenco: ["log-inv", "log-practicante"],
  etapas: [{
    tipo: "memorando",
    consigna: "Toca las frases con error y corrígelas.",
    membrete: "DISTRIBUIDORA · POLÍTICAS DE INVENTARIO",
    partida: { conError: 3, correctas: 2 },
    frases: [
      { id: "inv-h13-01", texto: "Los artículos C deben contarse cada mes.", error: true, subtema: "log-inv-abc",
        buena: "Los A se cuentan cada mes; los C, cada seis meses.",
        malas: [{ texto: "Los C no se cuentan nunca.", retro: "Se cuentan, pero con menos frecuencia." }, { texto: "Todos se cuentan igual.", retro: "El ABC existe para no hacerlo." }] },
      { id: "inv-h13-02", texto: "En la EOQ, el costo de ordenar es mayor que el de mantener.", error: true, subtema: "log-inv-eoq",
        buena: "En la EOQ los dos costos son iguales.",
        malas: [{ texto: "En la EOQ mantener es cero.", retro: "Mantener cuesta (Q/2)·H." }, { texto: "En la EOQ ordenar es cero.", retro: "Ordenar cuesta (D/Q)·S." }] },
      { id: "inv-h13-03", texto: "El punto de reorden es la cantidad que se pide.", error: true, subtema: "log-inv-rop",
        buena: "El ROP es el saldo al que se dispara el pedido: d × L.",
        malas: [{ texto: "El ROP es la demanda anual.", retro: "Es la demanda durante la entrega." }, { texto: "El ROP es la EOQ.", retro: "La EOQ dice cuánto; el ROP, cuándo." }] },
      { id: "inv-h13-04", texto: "Guardar inventario no cuesta mientras no se dañe.", error: true, subtema: "log-inv-funciones",
        buena: "Mantener cuesta: espacio, manejo, capital, seguros y obsolescencia.",
        malas: [{ texto: "Solo cuesta el arriendo.", retro: "También capital, manejo y obsolescencia." }, { texto: "Cuesta solo si se roban algo.", retro: "El robo es solo una parte." }] },
      { id: "inv-h13-05", texto: "Los artículos A son pocos, pero concentran casi todo el dinero.", error: false, subtema: "log-inv-abc", retro: "Correcta: 20 % de los artículos, 72 % del dinero." },
      { id: "inv-h13-06", texto: "Un mayor nivel de servicio pide más inventario de seguridad.", error: false, subtema: "log-inv-rop", retro: "Correcta: más servicio, más Z, más colchón." },
      { id: "inv-h13-07", texto: "Pedir más para ganar un descuento puede bajar el costo total.", error: false, subtema: "log-inv-produccion", retro: "Correcta: Wohl's ahorra pidiendo 1000." },
    ],
  }],
};

export const PIEZAS_TEXTO_INVENTARIOS = [
  LOG_INV_H01, LOG_INV_H02, LOG_INV_H03, LOG_INV_H04, LOG_INV_H05, LOG_INV_H06, LOG_INV_H07,
  LOG_INV_H08, LOG_INV_H09, LOG_INV_H10, LOG_INV_H11, LOG_INV_H12, LOG_INV_H13,
];
