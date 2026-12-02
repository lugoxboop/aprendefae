/*
 * LOGÍSTICA · TEMA 3 · LAS LECCIONES DE APRENDER (inventarios)
 *
 * Una idea por pantalla, ≤ 20 palabras de texto, y una figura grande que
 * enseña (aprender/figuras.jsx). Mismo hilo que las Hacer: la distribuidora
 * y los ejemplos de Render 12 (Silicon Chips, Sharp, Wohl's, el hospital).
 */
import { SILICON, CLASE_SILICON } from "./aprender/calculos.js";

const fila = (nombre, v) => ({ nombre, v });
const ESCENA_BODEGA = (contexto, quien = ["log-inv", "log-bodega"], objeto = "estante-metalico") => ({
  quien, objeto, rol: "Eres jefe(a) de inventarios de la distribuidora.", contexto,
});

export const LECCIONES_INVENTARIOS = [
  {
    id: "log26-inv-a01-para-que",
    escena: ESCENA_BODEGA("La bodega está llena, pero aun así faltan productos. Te contratan para ordenar el inventario."),
    pantallas: [
      { texto: "El inventario cuesta: guardar, asegurar y que se dañe. Pero quedarse sin producto también cuesta.",
        fig: { tipo: "escena", quien: [], objetos: [{ id: "bodega-repleta", rotulo: "Demasiado: dinero quieto" }, { id: "estiba-vacia", rotulo: "Muy poco: ventas perdidas" }], globo: "¿Cuánto tener?" } },
      { texto: "Cuatro funciones: separar etapas, protegerse, aprovechar descuentos y cubrirse de la inflación.",
        fig: { tipo: "tarjetas", items: [
          { titulo: "Desacoplar", objeto: "cinta-transportadora", texto: "Separa etapas del proceso para que una no frene a la otra." },
          { titulo: "Protegerse", objeto: "saco-arena", texto: "Un colchón contra demanda o entregas inciertas." },
          { titulo: "Descuentos", objeto: "gondola", texto: "Comprar más para pagar menos por unidad." },
          { titulo: "Inflación", objeto: "termometro-vidrio", texto: "Comprar antes de que suban los precios." },
        ] } },
      { texto: "Cuatro tipos de inventario, según la etapa en que está el material.",
        fig: { tipo: "tarjetas", items: [
          { titulo: "Materia prima", objeto: "pila-ladrillos", texto: "Comprada, aún sin procesar." },
          { titulo: "Trabajo en proceso", objeto: "cinta-transportadora", texto: "Ya se transforma, pero no está terminado." },
          { titulo: "MRO", objeto: "caja-herramientas", texto: "Mantenimiento, reparación y operación: repuestos y suministros." },
          { titulo: "Producto terminado", objeto: "caja-paquete", texto: "Listo, esperando al cliente." },
        ] } },
    ],
  },
  {
    id: "log26-inv-a02-abc",
    escena: ESCENA_BODEGA("Silicon Chips maneja 10 artículos. No puedes vigilarlos todos igual de cerca.", ["log-inv", "log-compras"], "caja-fuerte"),
    pantallas: [
      { texto: "Análisis ABC: ordena los artículos por volumen anual en dinero. Unidades por costo.",
        fig: { tipo: "tabla", cabezaFila: "Artículo", resaltar: "vol", formula: "= Unidades × Costo",
          columnas: [{ id: "u", nombre: "Unidades" }, { id: "c", nombre: "Costo" }, { id: "vol", nombre: "Volumen $" }],
          filas: SILICON.slice(0, 5).map((s) => fila(s.id, { u: s.unidades, c: s.costo, vol: Math.round(s.unidades * s.costo) })) } },
      { texto: "Pocos artículos concentran casi todo el dinero. Esa es la clase A.",
        fig: { tipo: "pareto" } },
      { texto: "Cada clase recibe un control distinto. La A, el más estricto.",
        fig: { tipo: "tarjetas", items: [
          { titulo: "Clase A", objeto: "caja-fuerte", texto: `${CLASE_SILICON.filter((c) => c === "A").length} artículos, 72 % del dinero. Control estricto y conteo frecuente.` },
          { titulo: "Clase B", objeto: "archivador-metalico", texto: "Control intermedio." },
          { titulo: "Clase C", objeto: "canasta", texto: "Muchos artículos baratos. Control sencillo." },
        ] } },
      { texto: "Conteo cíclico: contar un poco cada día, más seguido los A. Sin cerrar la bodega.",
        fig: { tipo: "tabla", cabezaFila: "Clase", objeto: "portapapeles", columnas: [{ id: "n", nombre: "Artículos" }, { id: "f", nombre: "Se cuentan" }, { id: "d", nombre: "Por día" }],
          filas: [fila("A", { n: 500, f: "Cada mes", d: 25 }), fila("B", { n: 1750, f: "Cada trimestre", d: 29 }), fila("C", { n: 2750, f: "Cada 6 meses", d: 23 })],
          total: { nombre: "Total", v: { n: 5000, f: "", d: 77 } } } },
    ],
  },
  {
    id: "log26-inv-a03-eoq",
    escena: ESCENA_BODEGA("Sharp vende 1000 cajas de agujas al año. ¿Pedir poco y seguido, o mucho de una vez?", ["log-inv", "log-compras"], "estiba-cajas"),
    pantallas: [
      { texto: "Pedir seguido sube el costo de ordenar. Pedir mucho sube el de mantener.",
        fig: { tipo: "tarjetas", items: [
          { titulo: "Ordenar: (D ÷ Q) × S", objeto: "sobre-carta", texto: "Pedidos al año por lo que cuesta cada pedido." },
          { titulo: "Mantener: (Q ÷ 2) × H", objeto: "estiba-cajas", texto: "Inventario promedio por lo que cuesta guardar una unidad al año." },
        ] } },
      { texto: "El lote económico Q* es donde los dos costos se igualan.",
        fig: { tipo: "tarjetas", items: [
          { titulo: "Q* = √(2DS ÷ H)", objeto: "calculadora", texto: "D demanda anual, S costo por pedido, H costo de mantener por unidad al año." },
        ] } },
      { texto: "Sharp: √(2 × 1000 × 10 ÷ 0,5) = 200 cajas por pedido.",
        fig: { tipo: "tabla", cabezaFila: "Dato", objeto: "estiba-cajas", columnas: [{ id: "v", nombre: "Sharp" }],
          filas: [fila("D (al año)", { v: 1000 }), fila("S (por pedido)", { v: "$10" }), fila("H (por caja al año)", { v: "$0,50" }), fila("Q*", { v: 200 }), fila("Pedidos al año", { v: 5 }), fila("Días entre pedidos", { v: 50 }), fila("Costo total", { v: "$100" })] } },
      { texto: "Mueve Q y busca el fondo de la curva del costo total.",
        fig: { tipo: "simEOQ" } },
      { texto: "El EOQ es robusto: si la demanda real es 1500, pedir 200 cuesta solo 2 % más.",
        fig: { tipo: "escena", quien: ["log-finanzas"], objetos: [{ id: "balanza-columna", rotulo: "$125 contra $122,47" }], globo: "Errar un poco no es grave" } },
    ],
  },
  {
    id: "log26-inv-a04-cuando-pedir",
    escena: ESCENA_BODEGA("Ya sabes cuánto pedir. Falta saber cuándo: el proveedor no entrega al instante.", ["log-inv", "log-compras"], "camion-seguro"),
    pantallas: [
      { texto: "Punto de reorden: pide cuando quede justo lo que se venderá mientras llega el pedido.",
        fig: { tipo: "tarjetas", items: [
          { titulo: "ROP = d × L", objeto: "camion-seguro", texto: "Demanda diaria por días de entrega." },
          { titulo: "Ejemplo", objeto: "calendario-pared", texto: "8000 al año ÷ 250 días = 32 por día. Por 3 días: ROP 96." },
        ] } },
      { texto: "Si produces en vez de comprar, el lote llega poco a poco. El máximo es menor que Q.",
        fig: { tipo: "tarjetas", items: [
          { titulo: "Q*p = √(2DS ÷ H(1 − d/p))", objeto: "cinta-transportadora", texto: "d ventas por día, p producción por día." },
          { titulo: "Nathan", objeto: "calculadora", texto: "d 4, p 8: 1 − d/p = 0,5. Q*p = 282,8 y máximo 141,4." },
        ] } },
      { texto: "Descuentos por cantidad: el precio más bajo no siempre gana. Se compara el costo total.",
        fig: { tipo: "tabla", cabezaFila: "Precio", objeto: "gondola", resaltar: "ct",
          columnas: [{ id: "q", nombre: "Q ajustada" }, { id: "ct", nombre: "Costo total" }],
          filas: [fila("$5,00", { q: 700, ct: 25700 }), fila("$4,80", { q: 1000, ct: 24725 }), fila("$4,75", { q: 2000, ct: 24822.5 })],
          pie: "Wohl's pide 1000 carritos a $4,80." } },
    ],
  },
  {
    id: "log26-inv-a05-seguridad",
    escena: ESCENA_BODEGA("La demanda durante la entrega no es fija: a veces llega más gente. Hace falta un colchón.", ["log-inv", "log-finanzas"], "saco-arena"),
    pantallas: [
      { texto: "Inventario de seguridad: unidades extra para cuando la demanda supera lo esperado.",
        fig: { tipo: "escena", quien: [], objetos: [{ id: "estiba-cajas", rotulo: "Lo esperado" }, { id: "saco-arena", rotulo: "El colchón" }], globo: "ROP = d·L + seguridad" } },
      { texto: "Con costos conocidos, se prueba cada colchón y se elige el de menor costo total.",
        fig: { tipo: "tabla", cabezaFila: "Colchón", objeto: "balanza-columna", resaltar: "t",
          columnas: [{ id: "g", nombre: "Guardar" }, { id: "f", nombre: "Faltantes" }, { id: "t", nombre: "Total" }],
          filas: [fila("20 (ROP 70)", { g: 100, f: 0, t: 100 }), fila("10 (ROP 60)", { g: 50, f: 240, t: 290 }), fila("0 (ROP 50)", { g: 0, f: 960, t: 960 })] } },
      { texto: "Sin costos de faltante, se elige un nivel de servicio. Seguridad = Z × σ.",
        fig: { tipo: "tabla", cabezaFila: "Servicio", objeto: "tablero-galton", columnas: [{ id: "z", nombre: "Z" }],
          filas: [fila("90 %", { z: 1.28 }), fila("95 %", { z: 1.65 }), fila("98 %", { z: 2.055 }), fila("99 %", { z: 2.33 })] } },
      { texto: "El hospital: 95 % de servicio, Z 1,65 y σ 10. Seguridad 16,5; ROP 367.",
        fig: { tipo: "campana" } },
    ],
  },
  {
    id: "log26-inv-a06-sistemas",
    escena: ESCENA_BODEGA("Dos bodegas de la distribuidora reponen distinto. Toca entender cuándo conviene cada una.", ["log-inv", "log-bodega"], "bodega-repleta"),
    pantallas: [
      { texto: "Sistema Q: cantidad fija. Se pide en cuanto el saldo toca el punto de reorden.",
        fig: { tipo: "tarjetas", items: [
          { titulo: "Sistema Q", objeto: "estiba-cajas", texto: "Siempre la misma cantidad; el momento cambia. Vigila el saldo todo el tiempo." },
          { titulo: "Sistema P", objeto: "calendario-pared", texto: "Siempre cada tanto; la cantidad cambia: lo que falte para la meta." },
        ] } },
      { texto: "El sistema P necesita más colchón: entre revisiones nadie mira el saldo.",
        fig: { tipo: "escena", quien: ["log-bodega"], objetos: [{ id: "calendario-pared", rotulo: "Revisión cada 2 semanas" }, { id: "saco-arena", rotulo: "Más seguridad" }] } },
      { texto: "Un solo periodo: lo que sobra pierde valor, como el periódico de hoy.",
        fig: { tipo: "tarjetas", items: [
          { titulo: "Cs = 1,25 − 0,70 = 0,55", objeto: "nevera-barra", texto: "Lo que pierdes por cada periódico que faltó." },
          { titulo: "Co = 0,70 − 0,30 = 0,40", objeto: "caneca", texto: "Lo que pierdes por cada periódico que sobró." },
          { titulo: "Nivel = Cs ÷ (Cs + Co)", objeto: "calculadora", texto: "0,55 ÷ 0,95 = 0,579. Pide 120 + Z × 15 ≈ 123." },
        ] } },
    ],
  },
];
