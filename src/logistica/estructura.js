/*
 * ═══════════════════════════════════════════════════════════════════════════
 * LOGÍSTICA — EL ESQUELETO DE LA MATERIA
 *
 * Encargo de Mateo, 1-dic-2026 (Erwin): «crea la materia de logística para que
 * los agentes empiecen a trabajar: el espacio, la temática, la estética».
 *
 * Este archivo es el CONTRATO COMÚN de quien construya la materia: módulos
 * (= temas del índice) y subtemas (= etiquetas con las que cada pieza dice qué
 * enseña). NO es el currículo cerrado: el recorte fino sale del syllabus o del
 * material del profesor que pase Mateo. Hasta entonces `CONFIRMADO = false` y
 * el corte es el de un curso estándar de logística y cadena de suministro.
 *
 * Si el syllabus pide otro corte (unir, partir u ordenar distinto), se cambia
 * AQUÍ una vez y todos lo heredan. Gen y Jane no crean su propia lista.
 *
 * LOS IDS NO SE CAMBIAN UNA VEZ PUBLICADOS: una pieza etiquetada con un
 * subtema y respondida por estudiantes queda atada a ese id. Mientras nada
 * esté publicado se pueden renombrar libremente.
 *
 * La identidad visual (tono y dibujo de cada módulo) vive en
 * src/components/shared/TarjetaTema.jsx (IDENTIDAD, «logistica/…»); la de la
 * materia, en SubjectCard.jsx; el fondo, en comun/FondoLogistica.jsx.
 * El brief completo: orquestador/conocimiento/logistica/plan.md.
 * ═══════════════════════════════════════════════════════════════════════════
 */

export const MATERIA = "logistica";
export const NOMBRE_MATERIA = "Logística";
/* false hasta que llegue el syllabus o el material del profesor. */
export const CONFIRMADO = false;
export const LEMA = "Del proveedor a la puerta del cliente: el viaje de cada producto.";

/* Un módulo = un tema del índice. Un subtema = una etiqueta de pieza. */
const modulo = (id, titulo, resumen, subtemas) => ({
  id,
  titulo,
  resumen,
  subtemas: subtemas.map(([sid, nombre]) => ({ id: sid, nombre, moduloId: id })),
});

export const MODULOS = Object.freeze([
  modulo("lg-fundamentos", "La cadena de suministro", "Qué es la logística, quién está en la cadena y cómo viaja un producto de punta a punta.", [
    ["lg-fun-que-es", "Qué es la logística y para qué sirve"],
    ["lg-fun-cadena", "Eslabones y flujos de la cadena (producto, información, dinero)"],
    ["lg-fun-actividades", "Actividades clave y de soporte"],
    ["lg-fun-integracion", "Integración y colaboración entre eslabones"],
  ]),
  modulo("lg-abastecimiento", "Compras y abastecimiento", "Elegir proveedores, negociar y comprar lo justo, a tiempo y al costo correcto.", [
    ["lg-aba-proceso", "El proceso de compras"],
    ["lg-aba-proveedores", "Selección y evaluación de proveedores"],
    ["lg-aba-costo-total", "Costo total de adquisición"],
    ["lg-aba-incoterms", "Compras internacionales e Incoterms"],
  ]),
  modulo("lg-inventarios", "Inventarios", "Cuánto pedir, cuándo pedir y cuánto guardar sin quedarte sin producto ni ahogarte en bodega.", [
    ["lg-inv-tipos", "Tipos y funciones del inventario"],
    ["lg-inv-abc", "Clasificación ABC"],
    ["lg-inv-eoq", "Cantidad económica de pedido (EOQ)"],
    ["lg-inv-reorden", "Punto de reorden e inventario de seguridad"],
    ["lg-inv-demanda", "Pronóstico de la demanda"],
  ]),
  modulo("lg-almacenamiento", "Almacenamiento", "Cómo se recibe, se ubica, se alista y se despacha la mercancía en un centro de distribución.", [
    ["lg-alm-funciones", "Funciones de la bodega y del centro de distribución"],
    ["lg-alm-layout", "Distribución física y ubicación (layout)"],
    ["lg-alm-picking", "Alistamiento (picking) y despacho"],
    ["lg-alm-cross-docking", "Cross-docking"],
  ]),
  modulo("lg-transporte", "Transporte y distribución", "Modos de transporte, rutas y la última milla hasta la puerta del cliente.", [
    ["lg-tra-modos", "Modos de transporte y cuándo usar cada uno"],
    ["lg-tra-rutas", "Ruteo y consolidación de carga"],
    ["lg-tra-redes", "Redes de distribución"],
    ["lg-tra-ultima-milla", "Última milla y comercio electrónico"],
  ]),
  modulo("lg-servicio-indicadores", "Servicio, costos e indicadores", "Medir lo que importa: nivel de servicio, costo logístico y los KPI de la operación.", [
    ["lg-ind-servicio", "Servicio al cliente y pedido perfecto"],
    ["lg-ind-costos", "Costos logísticos y sus compensaciones"],
    ["lg-ind-kpi", "Indicadores (KPI) de la operación"],
  ]),
  modulo("lg-inversa", "Logística inversa y sostenible", "Devoluciones, reciclaje y una cadena que contamina menos.", [
    ["lg-rev-devoluciones", "Devoluciones y logística inversa"],
    ["lg-rev-sostenible", "Logística verde y economía circular"],
  ]),
]);

export const SUBTEMAS = Object.freeze(MODULOS.flatMap((m) => m.subtemas));
