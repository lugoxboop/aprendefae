-- ---------------------------------------------------------------------------
-- 0284 — CONTABILIDAD: RETIRO BLANDO DE TODA LA MATERIA (orden de Mateo)
--
-- Marca como retiradas las 64 actividades de Contabilidad que tienen fila en
-- el catálogo: las 63 de Hacer de sus diez temas (introducción, cuentas,
-- ingresos y gastos, efectivo, activos financieros, cuentas por cobrar, los
-- tres de inventarios y el repaso del capítulo 5) y su Repaso Diario.
--
-- POR QUÉ: el 28-nov-2026 Mateo manda quitar Contabilidad de la plataforma
-- («no la necesitamos ahorita mismo, elimínala; te doy todo el permiso»). La
-- materia sale de la portada, de las rutas, del Repaso, del panel docente y
-- de la clase en vivo. La tabla completa —id, nombre visible y tema— está en
-- orquestador/conocimiento/contabilidad-retiro/respaldo-retiro.md, con el
-- commit que guarda el código entero.
--
-- EL NÚMERO: 0284, el siguiente libre de todo el repositorio, en el rango de
-- la Célula E (0250-0299). Contabilidad ya no tiene célula, y el guardián
-- acepta un retiro blando desde cualquier rango. Va después de todas las
-- migraciones que crean estas filas (0042, 0043, 0044, 0045, 0046, 0047, 0048, 0049, 0050, 0051, 0053, 0070, 0071, 0072, 0074, 0075, 0078, 0079, 0090, 0092, 0093, 0094, 0095, 0096, 0097, 0099, 0100, 0102, 0103, 0104, 0106, 0107, 0109, 0110, 0111, 0112, 0113, 0114, 0152, 0200, 0202, 0206, 0207, 0209, 0250, 0251, 0252, 0253, 0254, 0256, 0257), así que en una base
-- limpia (CI) el update las encuentra todas.
--
-- RETIRO BLANDO, COMO LA 0015, LA 0115 Y LA 0258: no borra filas ni archivos.
-- Solo pone `retirada = true`. Se escribe con `in (...)` porque es la forma
-- que leen catalogo.test.mjs y el guardián para saber qué está retirado.
--
-- HAY ESTUDIANTES REALES EN CONTABILIDAD Y ESTO NO TOCA SUS DATOS. Es UN
-- update sobre actividad_catalogo y nada más: no hace ALTER, INSERT ni
-- DELETE, y no toca fp_history, fp_detalle, repaso_historial, rachas, ligas,
-- docentes ni perfiles. El FP ya ganado se conserva entero y sigue contando
-- en el total de cada estudiante y en su resumen de semestre.
--
-- LO QUE ESTO NO HACE: registrar_fp no cambia. Una actividad retirada sigue
-- respondiendo si un cliente con caché vieja la llama, igual que con la 0015.
-- La protección es de interfaz: el cliente ya no las ofrece. La marca
-- `renovable_diario` del Repaso de Contabilidad tampoco se toca.
--
-- REPETIBLE: correrla dos veces deja el mismo resultado.
--
-- CÓMO COMPROBAR QUE PASÓ: la consulta del final devuelve una fila,
-- contabilidad, con filas = retiradas (las 64 de aquí y las 9 que ya estaban
-- retiradas desde la 0076, 0077, 0115 y 0208): ninguna actividad viva.
--
-- CÓMO DESHACERLA (no se corre):
--   update public.actividad_catalogo set retirada = false
--    where activity_id in (<la misma lista>);
--   y devolver el código desde el commit del respaldo.
-- ---------------------------------------------------------------------------

-- GUARDIAN: retiro blando de catalogo
update public.actividad_catalogo
   set retirada = true
 where activity_id in (
  't1-desde-donde-preguntan', 't1-que-entro-y-que-salio',
  't1-quien-pregunta-esto', 't1-donde-se-rompio',
  't1-que-le-pasa-a-cada-uno', 't1-un-dia-o-un-ano',
  't1-la-ecuacion-en-movimiento', 't1-en-cual-estado-aparece',
  't1-la-articulacion', 'cu-izquierda-o-derecha', 'cu-de-que-familia',
  'cu-cuadro-dinamicas', 'cu-debita-o-acredita', 'cu-saldo-de-la-cuenta',
  'cu-arma-el-asiento', 'cu-asiento-compuesto', 'ciclo-completo',
  't3-ingreso-o-cobro', 't3-gasto-o-pago', 't3-cuando-se-causa',
  't3-ajuste-acumulado', 't3-ajuste-diferido', 't3-mismo-hecho',
  't3-que-le-toca', 't3-del-resultado-a-la-caja', 't3-cierre-completo',
  't4-entra-o-sale-de-caja', 't4-se-mueve-la-caja-menor',
  't4-el-arqueo-de-rosa', 't4-concilia-la-cuenta', 't4-se-asienta-o-no',
  'b5-t5-a1', 't5-temporal-o-largo-plazo', 't5-revision-que-falta',
  't5-el-interes-del-periodo', 't5-gano-o-perdio', 't5-a-que-cuenta-va',
  'b5-t5-a2', 'b5-t6-a1', 'b5-t6-a4', 'b5-t6-a2', 'b5-t6-a6', 'b5-t6-a3',
  't7-1-que-cuenta-se-mueve', 't7-1-arma-la-factura',
  't7-1-cuanto-vale-lo-que-sobro', 't7-1-cierra-el-mes',
  't7-1-costo-o-gasto', 't7-1-devolucion-dos-libros',
  't7-1-que-control-falta', 't7-2-dos-asientos', 't7-2-llena-el-kardex',
  't7-2-flete-y-devolucion', 't7-3-descuento-en-factura',
  't7-3-cadena-de-descuentos', 't7-3-pago-a-tiempo',
  't7-3-ajuste-por-conteo', 't7-3-costo-o-vnr', 'r5-1', 'r5-2', 'r5-3',
  'r5-4', 'r5-5', 'repaso-diario-contabilidad'
 );

-- ---------------------------------------------------------------------------
-- Comprobación: todas las filas de contabilidad, con retirada = true.
-- ---------------------------------------------------------------------------
select subject_id, count(*) as filas, count(*) filter (where retirada) as retiradas
  from public.actividad_catalogo
 where subject_id = 'contabilidad'
 group by subject_id;
