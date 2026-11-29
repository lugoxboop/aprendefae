2026-11-28 20:32 (America/Bogota)

# Respaldo del retiro de Contabilidad

Orden de Mateo (28-nov-2026): quitar la materia Contabilidad de AprendeFAE
por completo («no necesitamos de contaduría ahorita mismo… elimínala, te doy
todo el permiso»). A diferencia de Macroeconomía (22-nov), aquí sale **la
materia entera**: tarjeta de la portada, índice, sus diez temas, su Repaso
Diario, su rejilla en el panel docente y su banco en la clase en vivo y las
salas de entrenamiento.

## El código viejo entero está en un commit

**Commit padre del retiro: `72fe3f6df65cdac339af64fcec10d65c00673ac1`**
(«Fuente bajo cada microvideo: 68 de Gestión de Proyectos y 9 de Macro
(#805)», la punta de `origin/main` de la que sale la rama del retiro).

Ese commit es el respaldo completo: vistas, mecánicas, datos, pool del Repaso,
íconos, sondas de `scripts/` y pruebas de Contabilidad tal como estaban
publicados. Para recuperar algo:

```sh
git show 72fe3f6d:src/data/contabilidad.js                       # leer un archivo
git checkout 72fe3f6d -- src/components/ContabilidadT4View.jsx    # traerlo de vuelta
git diff 72fe3f6d HEAD --stat -- src/contabilidad                 # qué salió
```

## Lo que pasa en el servidor

Ninguna fila se borra. Las 64 actividades de Contabilidad con fila en
`actividad_catalogo` que seguían vivas quedan como lápida (`retirada = true`)
en la migración **0284_retiro_contabilidad.sql**; las otras 9 ya lo eran
(0076, 0077, 0115, 0208). `fp_history`, `fp_detalle`, `repaso_historial`,
rachas, ligas, docentes y perfiles no se tocan: el FP ganado se conserva.

Las 46 de Aprender no tienen fila (Aprender no da FP), así que solo salen
del cliente.

## Lo que ve quien ya jugó Contabilidad

- **El FP y las rachas**, intactos: salen de `fp_history`, que no se toca.
- **El resumen del semestre** sigue nombrando «Contabilidad» con el FP que
  ganó ahí (`src/resumen/resumen.js`, `NOMBRE_DE_MATERIA_RETIRADA`) y su fondo
  del libro mayor (`src/contabilidad/libroMayor.js`, lo único que queda en esa
  carpeta).
- **La medalla «Contabilidad al día»** se conserva para quien completó sus 63
  juegos (`MATERIAS_RETIRADAS` en `src/medallas/medallas.js`), y solo a esa
  persona se le enseña: a los demás ya no se les ofrece.
- **Un enlace guardado** a `#/contabilidad` o a uno de sus temas cae en la
  portada, como cualquier dirección desconocida.

## Lo que cambia para el docente

- El panel docente ya no ofrece Contabilidad aunque el servidor la siga
  autorizando (`src/docente/datos.js · accesoDocente`). Sus reglas de
  etiqueta salieron con la materia.
- **La clase en vivo y las salas de entrenamiento** solo tenían el banco de
  Contabilidad (el de Macro viejo salió el 22-nov y el nuevo sortea cifras en
  plantillas). Pasan a preguntar de **Gestión de Proyectos**, cuyo pool del
  Repaso tiene la misma forma: 1.245 ítems en sus seis temas
  (`src/vivo/banco.js`).

## Lo que queda a propósito

- Los componentes compartidos que hoy solo usaba Contabilidad
  (`components/aprender/`, `components/secuencia/`, `mecanicas/maquinas/CuatroCapas.jsx`,
  `hacer/asiSeJuega.js`) se quedan: son de Erwin y sirven a la próxima materia.
- `scripts/t4/panel-docente/`, porque lo usan pruebas y sondas del panel.
- Algunas sondas viejas de `scripts/` traen como ejemplo rutas de
  Contabilidad en su ayuda o en su lista por defecto; con esas rutas caen en
  la portada. Se corrigen cuando alguien las vuelva a usar.

## Las 110 actividades retiradas

| id | Nombre visible | Tema | Tipo | Modalidad · dificultad · FP | Migración donde nació su fila |
|---|---|---|---|---|---|
| `cu0-a1-recorrido-de-un-hecho` | El recorrido de un hecho | introduccion-contabilidad | Aprender | — (no da FP) | sin fila |
| `cu0-a2-la-ecuacion-contable` | La ecuación contable | introduccion-contabilidad | Aprender | — (no da FP) | sin fila |
| `cu0-a3-la-foto-y-la-pelicula` | La foto y la película | introduccion-contabilidad | Aprender | — (no da FP) | sin fila |
| `cu0-a4-como-se-articulan` | Cómo se articulan | introduccion-contabilidad | Aprender | — (no da FP) | sin fila |
| `t1-desde-donde-preguntan` | ¿Desde dónde preguntan? | introduccion-contabilidad | Hacer | evaluativa · facil · 10 FP | 0044_tema1_primeras_dos |
| `t1-que-entro-y-que-salio` | ¿Qué entró y qué salió? | introduccion-contabilidad | Hacer | evaluativa · facil · 10 FP | 0044_tema1_primeras_dos |
| `t1-quien-pregunta-esto` | ¿Quién pregunta esto? | introduccion-contabilidad | Hacer | evaluativa · medio · 25 FP | 0079_tema1_h1_h2 |
| `t1-donde-se-rompio` | ¿Dónde se rompió? | introduccion-contabilidad | Hacer | evaluativa · medio · 25 FP | 0046_tema1_donde_se_rompio |
| `t1-que-le-pasa-a-cada-uno` | ¿Qué le pasa a cada uno? | introduccion-contabilidad | Hacer | evaluativa · medio · 25 FP | 0045_tema1_las_otras_cuatro |
| `t1-un-dia-o-un-ano` | ¿Un día, un año o dos fotos? | introduccion-contabilidad | Hacer | evaluativa · medio · 25 FP | 0079_tema1_h1_h2 |
| `t1-la-ecuacion-en-movimiento` | La ecuación en movimiento | introduccion-contabilidad | Hacer | evaluativa · dificil · 50 FP | 0045_tema1_las_otras_cuatro |
| `t1-en-cual-estado-aparece` | ¿En qué estado aparece? | introduccion-contabilidad | Hacer | evaluativa · dificil · 50 FP | 0045_tema1_las_otras_cuatro |
| `t1-la-articulacion` | La articulación | introduccion-contabilidad | Hacer | evaluativa · experto · 90 FP | 0045_tema1_las_otras_cuatro |
| `cu-a1-anatomia-de-una-cuenta` | De qué está hecha una cuenta | cuentas-debe-haber | Aprender | — (no da FP) | sin fila |
| `cu-a2-dos-familias` | Las dos familias de cuentas | cuentas-debe-haber | Aprender | — (no da FP) | sin fila |
| `cu-a5-debe-y-haber` | El debe y el haber | cuentas-debe-haber | Aprender | — (no da FP) | sin fila |
| `cu-a3-partida-doble` | La partida doble y las dos reglas | cuentas-debe-haber | Aprender | — (no da FP) | sin fila |
| `cu-a4-diario-y-mayor` | Del diario al mayor | cuentas-debe-haber | Aprender | — (no da FP) | sin fila |
| `cu-izquierda-o-derecha` | ¿Izquierda o Derecha? | cuentas-debe-haber | Hacer | evaluativa · facil · 10 FP | 0042_cuentas_debe_y_haber |
| `cu-de-que-familia` | ¿De qué familia es? | cuentas-debe-haber | Hacer | evaluativa · facil · 10 FP | 0042_cuentas_debe_y_haber |
| `cu-cuadro-dinamicas` | El Cuadro de Dinámicas | cuentas-debe-haber | Hacer | evaluativa · medio · 25 FP | 0042_cuentas_debe_y_haber |
| `cu-debita-o-acredita` | ¿Debe o Haber? | cuentas-debe-haber | Hacer | evaluativa · medio · 25 FP | 0042_cuentas_debe_y_haber |
| `cu-saldo-de-la-cuenta` | El Saldo de la Cuenta | cuentas-debe-haber | Hacer | evaluativa · dificil · 50 FP | 0043_siete_actividades_de_cuentas |
| `cu-arma-el-asiento` | Arma el Asiento | cuentas-debe-haber | Hacer | evaluativa · dificil · 50 FP | 0042_cuentas_debe_y_haber |
| `cu-asiento-compuesto` | El Asiento Compuesto | cuentas-debe-haber | Hacer | evaluativa · experto · 90 FP | 0042_cuentas_debe_y_haber |
| `ciclo-completo` | El Ciclo Completo | cuentas-debe-haber | Hacer | evaluativa · experto · 90 FP × 4 etapas | 0042_cuentas_debe_y_haber |
| `t3-a1-vender-no-es-cobrar` | Vender no es cobrar | ingresos-gastos-y-caja | Aprender | — (no da FP) | sin fila |
| `t3-ingreso-o-cobro` | ¿Ingreso o cobro? | ingresos-gastos-y-caja | Hacer | evaluativa · facil · 10 FP | 0047_tema3_ingreso_o_cobro |
| `t3-gasto-o-pago` | ¿Gasto o pago? | ingresos-gastos-y-caja | Hacer | evaluativa · medio · 25 FP | 0256_t3_gasto_o_pago |
| `t3-a3-lo-que-ya-paso` | Lo que ya pasó y no se ha pagado | ingresos-gastos-y-caja | Aprender | — (no da FP) | sin fila |
| `t3-a4-lo-que-ya-se-pago` | Lo que ya se pagó y no ha pasado | ingresos-gastos-y-caja | Aprender | — (no da FP) | sin fila |
| `t3-cuando-se-causa` | ¿Cuándo se causa? | ingresos-gastos-y-caja | Hacer | evaluativa · facil · 10 FP | 0048_tema3_cuando_se_causa |
| `t3-ajuste-acumulado` | Arma el ajuste acumulado | ingresos-gastos-y-caja | Hacer | evaluativa · medio · 25 FP | 0050_tema3_arma_el_ajuste |
| `t3-ajuste-diferido` | Arma el ajuste diferido | ingresos-gastos-y-caja | Hacer | evaluativa · dificil · 50 FP | 0050_tema3_arma_el_ajuste |
| `t3-mismo-hecho` | El mismo hecho, dos empresas | ingresos-gastos-y-caja | Hacer | evaluativa · dificil · 50 FP | 0053_tema3_mismo_hecho |
| `t3-que-le-toca` | ¿Qué le toca a este periodo? | ingresos-gastos-y-caja | Hacer | evaluativa · dificil · 50 FP | 0049_tema3_que_le_toca |
| `t3-a5-cerrar-el-periodo` | Cerrar el periodo | ingresos-gastos-y-caja | Aprender | — (no da FP) | sin fila |
| `t3-del-resultado-a-la-caja` | Del resultado a la caja | ingresos-gastos-y-caja | Hacer | evaluativa · dificil · 50 FP | 0257_t3_del_resultado_a_la_caja |
| `t3-cierre-completo` | El cierre completo | ingresos-gastos-y-caja | Hacer | evaluativa · experto · 90 FP | 0051_tema3_cierre_completo |
| `t4-a0-el-activo-corriente` | El activo corriente | efectivo-caja-menor-bancos | Aprender | — (no da FP) | sin fila |
| `t4-a1-la-caja` | La caja | efectivo-caja-menor-bancos | Aprender | — (no da FP) | sin fila |
| `t4-entra-o-sale-de-caja` | ¿Entra o sale de Caja? | efectivo-caja-menor-bancos | Hacer | exploratoria · facil · 10 FP | 0200_t4_entra_o_sale_de_caja |
| `t4-a2-el-fondo-fijo` | El fondo fijo | efectivo-caja-menor-bancos | Aprender | — (no da FP) | sin fila |
| `t4-se-mueve-la-caja-menor` | ¿Se mueve la caja menor? | efectivo-caja-menor-bancos | Hacer | evaluativa · medio · 25 FP | 0202_t4_se_mueve_la_caja_menor |
| `t4-a3-el-arqueo` | El arqueo | efectivo-caja-menor-bancos | Aprender | — (no da FP) | sin fila |
| `t4-el-arqueo-de-rosa` | El arqueo de caja menor | efectivo-caja-menor-bancos | Hacer | evaluativa · dificil · 50 FP | 0209_t4_h4_dificil |
| `t4-a4-bancos-y-notas` | Bancos y notas del banco | efectivo-caja-menor-bancos | Aprender | — (no da FP) | sin fila |
| `t4-a5-san-calixto` | San Calixto | efectivo-caja-menor-bancos | Aprender | — (no da FP) | sin fila |
| `t4-concilia-la-cuenta` | Concilia la cuenta | efectivo-caja-menor-bancos | Hacer | evaluativa · dificil · 50 FP | 0206_t4_concilia_la_cuenta |
| `t4-se-asienta-o-no` | ¿Se asienta o no? | efectivo-caja-menor-bancos | Hacer | evaluativa · experto · 90 FP | 0207_t4_se_asienta_o_no |
| `b5-t5-a1-del-efectivo-de-sobra` | Del efectivo de sobra al activo financiero | activos-financieros | Aprender | — (no da FP) | sin fila |
| `b5-t5-a1` | ¿Qué renta da este título? | activos-financieros | Hacer | evaluativa · facil · 10 FP | 0070_tema5_que_renta_da |
| `t5-temporal-o-largo-plazo` | ¿Temporal o a largo plazo? | activos-financieros | Hacer | evaluativa · facil · 10 FP | 0110_t5_temporal_o_largo_plazo |
| `t5-revision-que-falta` | ¿Qué revisión falta? | activos-financieros | Hacer | evaluativa · facil · 10 FP | 0111_t5_revision_que_falta |
| `b5-t5-a2-los-tres-momentos-de-una-inversion` | Los tres momentos de una inversión | activos-financieros | Aprender | — (no da FP) | sin fila |
| `t5-el-interes-del-periodo` | El interés del periodo | activos-financieros | Hacer | evaluativa · medio · 25 FP | 0112_t5_el_interes_del_periodo |
| `t5-gano-o-perdio` | ¿Ganó o perdió? | activos-financieros | Hacer | evaluativa · medio · 25 FP | 0113_t5_gano_o_perdio |
| `t5-a2-lo-que-el-ejemplo-no-trae` | Lo que el ejemplo no trae | activos-financieros | Aprender | — (no da FP) | sin fila |
| `t5-a-que-cuenta-va` | ¿A qué cuenta va? | activos-financieros | Hacer | evaluativa · medio · 25 FP | 0114_t5_a_que_cuenta_va |
| `b5-t5-a2` | El cierre completo de Santa Pacha | activos-financieros | Hacer | evaluativa · dificil · 50 FP | 0072_tema5_cierre_santa_pacha |
| `b5-t6-a1-lo-que-otros-le-deben` | Lo que otros le deben a la empresa | cuentas-por-cobrar | Aprender | — (no da FP) | sin fila |
| `b5-t6-a1` | ¿Clientes o otra cuenta por cobrar? | cuentas-por-cobrar | Hacer | evaluativa · facil · 10 FP | 0071_tema6_clientes_o_otra |
| `b5-t6-a4` | ¿Qué se debita? | cuentas-por-cobrar | Hacer | evaluativa · medio · 25 FP | 0075_tema6_cuatro_hacer |
| `b5-t6-a2` | La provisión de El Torito | cuentas-por-cobrar | Hacer | evaluativa · dificil · 50 FP | 0078_tema6_provision_de_el_torito_dificil |
| `b5-t6-a6` | Provisión por edades | cuentas-por-cobrar | Hacer | evaluativa · dificil · 50 FP | 0075_tema6_cuatro_hacer |
| `b5-t6-a3` | Cuando la deuda castigada vuelve | cuentas-por-cobrar | Hacer | evaluativa · dificil · 50 FP | 0074_tema6_mesa_de_asientos |
| `b5-t6-a2-cuando-un-cliente-no-va-a-pagar` | Cuando un cliente no va a pagar | cuentas-por-cobrar | Aprender | — (no da FP) | sin fila |
| `b5-t6-a3-la-provision-de-un-ano-al-siguiente` | La provisión, de un año al siguiente | cuentas-por-cobrar | Aprender | — (no da FP) | sin fila |
| `b5-t6-a4-cuando-el-cliente-castigado-si-paga` | Cuando el cliente castigado sí paga | cuentas-por-cobrar | Aprender | — (no da FP) | sin fila |
| `b5-t6-a5-como-se-calcula-la-provision` | Cómo se calcula la provisión | cuentas-por-cobrar | Aprender | — (no da FP) | sin fila |
| `t7-1-a1-la-cuenta-que-no-se-mueve` | La cuenta que no se mueve | inventarios-periodico | Aprender | — (no da FP) | sin fila |
| `t7-1-a2-la-factura-completa` | La factura completa | inventarios-periodico | Aprender | — (no da FP) | sin fila |
| `t7-1-que-cuenta-se-mueve` | ¿Qué cuenta se mueve? | inventarios-periodico | Hacer | exploratoria · facil · 10 FP | 0090_t7_1_que_cuenta_se_mueve |
| `t7-1-arma-la-factura` | Arma la factura | inventarios-periodico | Hacer | evaluativa · medio · 25 FP | 0092_t7_1_arma_la_factura |
| `t7-1-a3-tres-formas` | Tres formas de ponerle precio a lo que quedó | inventarios-periodico | Aprender | — (no da FP) | sin fila |
| `t7-1-cuanto-vale-lo-que-sobro` | ¿Cuánto vale lo que sobró? | inventarios-periodico | Hacer | evaluativa · medio · 25 FP | 0093_t7_1_cuanto_vale_lo_que_sobro |
| `t7-1-a4-el-cierre-en-periodico` | El cierre en periódico | inventarios-periodico | Aprender | — (no da FP) | sin fila |
| `t7-1-cierra-el-mes` | Cierra el mes | inventarios-periodico | Hacer | evaluativa · dificil · 50 FP | 0094_t7_1_cierra_el_mes |
| `t7-1-a5-importados-y-fletes` | Importados y fletes | inventarios-periodico | Aprender | — (no da FP) | sin fila |
| `t7-1-costo-o-gasto` | ¿Costo o gasto? | inventarios-periodico | Hacer | evaluativa · medio · 25 FP | 0095_t7_1_costo_o_gasto |
| `t7-1-a6-devoluciones-en-periodico` | Devoluciones en periódico | inventarios-periodico | Aprender | — (no da FP) | sin fila |
| `t7-1-devolucion-dos-libros` | La devolución en dos libros | inventarios-periodico | Hacer | evaluativa · dificil · 50 FP | 0096_t7_1_devolucion_dos_libros |
| `t7-1-a7-control-interno` | El viaje de una caja | inventarios-periodico | Aprender | — (no da FP) | sin fila |
| `t7-1-que-control-falta` | ¿Qué control falta? | inventarios-periodico | Hacer | exploratoria · facil · 10 FP | 0097_t7_1_que_control_falta |
| `t7-2-a1-la-cuenta-que-si-se-mueve` | La cuenta que sí se mueve | inventarios-permanente | Aprender | — (no da FP) | sin fila |
| `t7-2-a2-la-venta-en-dos-asientos` | La venta en dos asientos | inventarios-permanente | Aprender | — (no da FP) | sin fila |
| `t7-2-dos-asientos` | Arma los dos asientos | inventarios-permanente | Hacer | evaluativa · medio · 25 FP | 0099_t7_2_dos_asientos |
| `t7-2-a3-el-kardex` | El kárdex | inventarios-permanente | Aprender | — (no da FP) | sin fila |
| `t7-2-llena-el-kardex` | Llena el kárdex | inventarios-permanente | Hacer | evaluativa · dificil · 50 FP | 0100_t7_2_llena_el_kardex |
| `t7-2-a4-san-calixto` | Las capas que la venta corta | inventarios-permanente | Aprender | — (no da FP) | sin fila |
| `t7-2-a5-fletes` | Fletes y devoluciones en permanente | inventarios-permanente | Aprender | — (no da FP) | sin fila |
| `t7-2-flete-y-devolucion` | Flete y devolución | inventarios-permanente | Hacer | evaluativa · medio · 25 FP | 0102_t7_2_flete_y_devolucion |
| `t7-3-descuento-comercial` | El descuento comercial | inventarios-descuentos-nic2 | Aprender | — (no da FP) | sin fila |
| `t7-3-descuento-en-factura` | Descuento en la factura | inventarios-descuentos-nic2 | Hacer | evaluativa · medio · 25 FP | 0103_t7_3_descuento_en_factura |
| `t7-3-descuentos-en-cadena` | Descuentos en cadena | inventarios-descuentos-nic2 | Aprender | — (no da FP) | sin fila |
| `t7-3-cadena-de-descuentos` | La cadena de descuentos | inventarios-descuentos-nic2 | Hacer | evaluativa · medio · 25 FP | 0104_t7_3_cadena_de_descuentos |
| `t7-3-descuento-condicionado` | El descuento condicionado | inventarios-descuentos-nic2 | Aprender | — (no da FP) | sin fila |
| `t7-3-descuento-en-dos-libros` | El descuento en los dos libros | inventarios-descuentos-nic2 | Aprender | — (no da FP) | sin fila |
| `t7-3-pago-a-tiempo` | Pagó a tiempo | inventarios-descuentos-nic2 | Hacer | evaluativa · dificil · 50 FP | 0106_t7_3_pago_a_tiempo |
| `t7-3-sobrantes-y-faltantes` | Sobrantes y faltantes | inventarios-descuentos-nic2 | Aprender | — (no da FP) | sin fila |
| `t7-3-provision-inventarios` | La provisión para inventarios | inventarios-descuentos-nic2 | Aprender | — (no da FP) | sin fila |
| `t7-3-ajuste-por-conteo` | Ajuste por conteo | inventarios-descuentos-nic2 | Hacer | evaluativa · medio · 25 FP | 0107_t7_3_ajuste_por_conteo |
| `t7-3-nic2-costo` | La NIC 2 del libro | inventarios-descuentos-nic2 | Aprender | — (no da FP) | sin fila |
| `t7-3-costo-o-vnr` | ¿Costo o valor neto realizable? | inventarios-descuentos-nic2 | Hacer | evaluativa · medio · 25 FP | 0109_t7_3_costo_o_vnr |
| `r5-1` | Repaso cruzado | repaso-capitulo-5 | Hacer | evaluativa · medio · 25 FP | 0250_r5_1_repaso_cruzado |
| `r5-2` | El Toro Negro | repaso-capitulo-5 | Hacer | evaluativa · dificil · 50 FP | 0251_r5_2_el_toro_negro |
| `r5-3` | Marzo en Comercializadora Mate | repaso-capitulo-5 | Hacer | evaluativa · experto · 90 FP | 0252_r5_3_marzo_en_mate |
| `r5-4` | Septiembre en Barranquilla | repaso-capitulo-5 | Hacer | evaluativa · experto · 90 FP | 0253_r5_4_septiembre_en_barranquilla |
| `r5-5` | Septiembre en permanente | repaso-capitulo-5 | Hacer | evaluativa · dificil · 50 FP | 0254_r5_5_septiembre_en_permanente |
| `repaso-diario-contabilidad` | El Repaso Diario | (transversal) | Hacer | evaluativa · medio · 60 FP | 0152_repaso_diario_contabilidad |
