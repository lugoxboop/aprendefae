# Logística — fichas del material (en palabras propias)

Material que pasó el profesor (Andrés Botero H.) el 1-dic-2026. Los PDF NO se
suben al repositorio (derechos): aquí solo lo extraído, con las cifras de los
ejemplos, que son los datos que el estudiante debe reproducir en Excel.

| Archivo | Págs. | Uso |
|---|---|---|
| Render cap. 13, Planeación agregada y PVyO | 24 (pp. 518-541) | Tema 1. **Base del taller** (ejemplos 1-4 y Problema Resuelto 13.1) |
| Jacobs cap. 19, Planificación de ventas y operaciones | 14 | Tema 1, lectura opcional (caso CA&J) |
| Jacobs cap. 18, Pronóstico | 24 (pp. 444-489) | Tema 2. Taller = ejercicio de análisis (cafeteras en 5 centros) |
| Sesión 06 (diapositivas) | 9 | Fórmulas que el profe destaca: PMS, PMP, SE, DMA, EPMA. Taller Tejas Jalisco |
| Sesión 07 (diapositivas) | 4 | Tablas de estrategias puras (Jacobs) y alternativas (Render) |
| Render cap. 12, Inventarios | 24 | **No nombrado por el profe: fuera por ahora** (se preguntó a Mateo) |

Lo que dice el profe (reunión del 1-dic): no explica el tema en clase, los
estudiantes estudian solos y hacen un taller; quiere que entiendan los
conceptos y **sepan hacer los números**, reproduciendo en Excel el ejemplo
largo de cada libro. Sesión 06: «Render cap. 13 (…) los ejemplos y el Problema
Resuelto #13.1 son la base para desarrollar el taller»; Jacobs 19 «sirve para
entender las estrategias».

---

## Tema 1 · Planeación agregada (Render 13 + Jacobs 19)

### Conceptos
- **Horizontes**: largo plazo (> 1 año, alta dirección: capacidad, ubicación,
  productos nuevos); **mediano plazo (3 a 18 meses)** = planeación agregada,
  administradores de operaciones; corto plazo (< 3 meses): asignación de
  trabajo, programación, tiempo extra.
- **PVyO / S&OP** (planeación de ventas y operaciones): equilibra recursos y
  demanda pronosticada, coordina áreas; su resultado es el **plan agregado**.
- **Plan agregado**: cantidad y momento de producción para un futuro
  intermedio, por **familias** de productos (no producto por producto).
  Necesita: una unidad lógica general (libras de Doritos, unidades de aire),
  un pronóstico agregado, un método para costos y un modelo que combine.
  Objetivo: satisfacer la demanda pronosticada **minimizando el costo** del
  periodo de planeación.
- **Desagregación** → **programa de producción maestro** (qué y cuándo; NO es
  un pronóstico de ventas) → MRP.
- Ejemplo Snapper: plan para la familia de podadoras (145 modelos).

### Las 8 alternativas (Render, tabla 13.1)
Capacidad (no cambian la demanda, absorben sus fluctuaciones):
1. Cambiar niveles de inventario — producir en baja para vender en alta. +: cambios graduales; −: costo de mantener, faltantes.
2. Variar la fuerza de trabajo (contratar/despedir) — −: costos de contratación, despido, capacitación; baja la moral.
3. Variar tasas con tiempo extra o tiempo de ocio — fuerza constante; −: primas, cansancio.
4. Subcontratar — −: costo, calidad, abrir la puerta al cliente a un competidor.
5. Trabajadores de tiempo parcial — mano de obra no calificada (servicios).
Demanda:
6. Influir en la demanda (publicidad, promociones, descuentos).
7. Órdenes pendientes en periodos de demanda alta (pedidos aceptados que se entregan después).
8. Mezclar productos con estacionalidad opuesta (calentadores y aire acondicionado; podadoras y barredoras de nieve).

### Estrategias (Render y Jacobs, diapositiva sesión 07)
- **Persecución** (Jacobs: «de ajuste»): producción de cada periodo = pronóstico (contratando/despidiendo, tiempo extra, ocio, parcial, subcontratación).
- **Nivelación** (programación nivelada; Jacobs: «de nivel»): producción diaria uniforme; el inventario sube o baja para amortiguar.
- Jacobs añade: **mano de obra estable, horas variables** (horario flexible / tiempo extra).
- **Mixta**: combina dos o más variables controlables.
- Otras (Jacobs): subcontratación; administración del rendimiento.

### Método gráfico (5 pasos)
1 demanda por periodo · 2 capacidad (normal, extra, subcontratación) · 3 costos de mano de obra, contratación, despido e inventario · 4 política de la compañía · 5 planes alternativos y su costo total.

### EL CASO LARGO (Render, ejemplos 1-4 + Problema Resuelto 13.1)
Fabricante de materiales para techos, Ciudad Juárez, enero a junio.

| Mes | Demanda | Días | Demanda/día |
|---|---|---|---|
| Ene | 900 | 22 | 41 |
| Feb | 700 | 18 | 39 |
| Mar | 800 | 21 | 38 |
| Abr | 1200 | 21 | 57 |
| May | 1500 | 22 | 68 |
| Jun | 1100 | 20 | 55 |
| Total | 6200 | 124 | promedio 6200/124 = **50/día** |

Costos (tabla 13.3): inventario $5/unidad/mes · subcontratación $20/unidad ·
salario $10/h ($80/día) · tiempo extra $17/h (más de 8 h/día) · 1,6 h por
unidad (→ 5 unidades por trabajador por día) · aumentar la tasa diaria
(contratar y capacitar) $300/unidad · disminuirla (despidos) $600/unidad.

**Plan 1 — fuerza constante (nivelación), 50/día, 10 trabajadores.**
Producción: 1100, 900, 1050, 1050, 1100, 1000. Cambio de inventario +200,
+200, +250, −150, −400, −100. Inventario final 200, 400, 650, 500, 100, 0 →
**1850** unidades mantenidas. Inventario 1850×5 = $9250; mano de obra
10×80×124 = $99 200. **Total $108 450.** (Ej. de aprendizaje: junio 1000 →
inventario 1950, $9750, total $108 950.)

**Plan 2 — fuerza constante baja + subcontratación.** Cubre el mes más bajo
(marzo): 800/21 = 38/día → 38/5 = **7,6 trabajadores**. Producción interna
38×124 = 4712; subcontratadas 6200 − 4712 = **1488**. Mano de obra
7,6×80×124 = $75 392; subcontratación 1488×20 = $29 760. **Total $105 152**
(el más barato de los tres). Sin inventario. (Junio 1200 → 1588 sub, $31 760,
total $107 152.)

**Plan 3 — persecución: contratar y despedir.** Tasa diaria = demanda/día (41,
39, 38, 57, 68, 55; sin cambio desde diciembre). Costo básico = demanda×1,6×10:
14 400, 11 200, 12 800, 19 200, 24 000, 17 600 = $99 200. Aumentos: abril
+19 (×300 = 5700), mayo +11 (3300) = **$9000**. Disminuciones: febrero −2
(1200), marzo −1 (600), junio −13 (7800) = **$9600**. **Total $117 800.**
(Junio 1200 → 60/día, baja 8, despidos 4800, total $114 800.)

**Plan 4 — Problema Resuelto 13.1 (el del taller): 8 trabajadores constantes
+ tiempo extra** cuando haga falta; inventarios inicial y final = 0.
8 trabajadores × 5 = 40/día. Producción 880, 720, 840, 840, 880, 800.
| Mes | Inv. inicial | Demanda | Tiempo extra | Inv. final |
|---|---|---|---|---|
| Ene | — | 900 | 20 | 0 |
| Feb | 0 | 700 | 0 | 20 |
| Mar | 20 | 800 | 0 | 60 |
| Abr | 60 | 1200 | 300 | 0 |
| May | 0 | 1500 | 620 | 0 |
| Jun | 0 | 1100 | 300 | 0 |
| Total | | | **1240** | **80** |
Inventario 80×5 = $400; regular 8×80×124 = $79 360; tiempo extra
1240×1,6 = 1984 h × $17 = $33 728. **Total $113 488.** Se sigue prefiriendo
el plan 2.

Comparación (tabla 13.5): plan 1 $108 450 · plan 2 $105 152 · plan 3 $117 800
· plan 4 $113 488. El método gráfico evalúa estrategias, no las genera.

Fuera de alcance por ahora (el profe no lo pidió para el taller): método de
transporte de la programación lineal (ej. 5, Farnsworth), administración del
rendimiento (OA6).

### EL CASO DE JACOBS (cap. 19, CA&J): cuatro planes
Pronóstico enero-junio: 1800, 1500, 1100, 900, 1100, 1600 (total 8000); días
22, 19, 21, 21, 22, 20. Inventario inicial 400; inventario de seguridad = 25 %
de la demanda del mes (450, 375, 275, 225, 275, 400).
**Requerimiento de producción** = demanda + inventario de seguridad del mes −
inventario inicial (el inicial de cada mes es el de seguridad del anterior):
1850, 1425, 1000, 850, 1150, 1725 (total 8000).
Costos: material $100/u · mantener $1,50/u/mes · escasez $5/u/mes ·
subcontratación marginal $20/u · contratar $200/trabajador · despedir
$250/trabajador · 5 h/unidad · normal $4/h (8 h/día) · extra $6/h.
- Plan 1, producción exacta, mano de obra variable: horas = req×5; trabajadores
  = horas/(días×8) → 53, 47, 30, 26, 33, 54; contrata 7 (may) y 21 (jun) =
  $5600; despide 6, 17, 4 = $6750; tiempo normal $160 000. **$172 350.**
- Plan 2, fuerza constante (40 = 8000×5 / (125×8)), inventario y faltantes
  variables: producción 1408, 1216, 1344, 1344, 1408, 1280; inventario final
  8, −276, −32, 412, 720, 400; escasez (276+32)×5 = $1540; exceso sobre
  seguridad 187 y 445 → $948; normal $160 000. **$162 488.**
- Plan 3, fuerza baja constante (25, la que cubre abril) + subcontratación:
  producción 880, 760, 840, 840, 880, 800; subcontrata 970, 665, 160, 10, 270,
  925 = 3000 → $60 000; normal $100 000. **$160 000** (el más barato).
- Plan 4, fuerza constante (38) + tiempo extra: producción 1338, 1155, 1277,
  1277, 1338, 1216; tiempo extra 62 y 345 unidades → $12 210; exceso 329, 517,
  8 → $1281; normal $152 000. **$165 491.**

Confusiones probables: confundir requerimiento con demanda (olvidar el
inventario de seguridad); multiplicar por días en vez de por unidades en el
plan 3 de Render (el costo de contratar es por **unidad de tasa diaria**);
calcular el tiempo extra en unidades y no en horas (×1,6 h × $17); creer que
la nivelación no tiene costo de inventario.

---

## Tema 2 · Pronósticos (Jacobs 18)

### Conceptos
- Estratégicos (mediano y largo plazo, demanda agregada, capacidad, ubicación)
  vs. tácticos (corto plazo, semanas, inventario de un artículo, empleados).
- Cuatro tipos: cualitativo, series de tiempo, relaciones causales, simulación.
- Corto < 3 meses; mediano 3 meses a 2 años; largo > 2 años.
- Seis componentes de la demanda: promedio, tendencia, estacional, cíclico,
  aleatorio, autocorrelación. Tendencias: lineal, curva S, asintótica, exponencial.
- Elegir método según horizonte, datos, precisión, presupuesto y personal.

### Fórmulas (las que el profe pone en sus diapositivas)
- PMS: Ft = (At−1 + … + At−n)/n. Más corto = más oscila y sigue la tendencia;
  más largo = más uniforme pero se retrasa.
- PMP: Ft = w1·At−1 + … + wn·At−n, Σw = 1. Ej.: pesos 0,4/0,3/0,2/0,1 con
  ventas 100, 90, 105, 95 (meses 1-4) → F5 = 97,5; con mes 5 = 110 → F6 = 102,5.
  (El libro imprime «1.10(100)»: es 0,10.)
- SE: Ft = Ft−1 + α(At−1 − Ft−1). Ej.: F = 1050, A = 1000, α = 0,05 → 1047,5.
  α alto reacciona rápido; se retrasa ante tendencias.
- SE con tendencia (α y δ): Ft = PITt−1 + α(At−1 − PITt−1); Tt = Tt−1 +
  δ(Ft − PITt−1); PITt = Ft + Tt. Ej. 18.1: PIT 110, T 10, α 0,2, δ 0,3,
  A 115 → F 111, T 10,3, PIT 121,3; si A = 120 → 121,04, 10,22, 131,26.
- Regresión lineal Y = a + bt; b = (Σty − n·t̄·ȳ)/(Σt² − n·t̄²); a = ȳ − b·t̄.
  Ej. 18.2 (12 trimestres: 600, 1550, 1500, 1500, 2400, 3100, 2600, 2900,
  3800, 4500, 4000, 4900): Σt 78, Σy 33 350, Σty 268 200, Σt² 650, t̄ 6,5,
  ȳ 2779,17 → b 359,6, a 441,67; Y13 5116,5 · Y14 5476,1 · Y15 5835,7 ·
  Y16 6195,3; Syx 363,9. Excel: INTERSECCION y PENDIENTE.
- Estacional aditiva (tendencia + estacional) vs multiplicativa (tendencia ×
  factor). Ej. 18.3 proporción simple: 200, 350, 300, 150 (total 1000,
  promedio 250) → factores 0,8; 1,4; 1,2; 0,6; con 1100 al año (275 por
  estación): 220, 385, 330, 165.
- Descomposición (ilustr. 18.11, mismos 12 trimestres): factor = promedio de
  los mismos trimestres / 2779 → 0,82; 1,10; 0,97; 1,12. Desestacionalizar
  (y/factor), regresión → Y = 554,9 + 342,2t; pronósticos × factor:
  4102,87; 5880,27; 5517,26; 6753,71.
- Errores: DMA = Σ|A−F|/n; EPMA = (100/n) Σ|A−F|/A; SR = SCEP/DMA (SCEP =
  suma corriente de errores con signo). 1 desv. estándar ≈ 1,25 DMA.
  Problema resuelto 4 (oct-mar): reales 700, 760, 780, 790, 850, 950;
  pronóstico 660, 840, 750, 835, 910, 890 → desviaciones 40, −80, 30, −45,
  −60, 60; SCEP 40, −40, −10, −55, −115, −55; total |·| 315 → DMA 52,5;
  SR −55/52,5 = −1,05; EPMA 6,53 %. Conclusión: no hay evidencia para rechazar.
  Ilustr. 18.15: pronóstico fijo 1000, DMA 66,7, SR 3,3 → sesgado (la
  realidad supera al pronóstico 4 de 6 meses).
- Causal (ej. 18.5, Carpet City): licencias → ventas de alfombra,
  Y = 6698,492 + 344,2211x; con 25 licencias → 15 304,02 yardas².
- Cualitativas: investigación de mercado, grupos de consenso, analogía
  histórica (tostadoras → cafeteras), método Delphi (anónimo, rondas).
- CPFR: 5 pasos (acuerdo del lado del cliente, planificación conjunta,
  pronósticos de demanda, difundir pronósticos, resurtido).

### EL TALLER (ejercicio de análisis: cafeteras en 5 centros de distribución)
Demanda semanal de la cafetera de marca en Atlanta, Boston, Chicago, Dallas y
LA, semanas 1-13, más las semanas −5 a −1. Pregunta 1: PMS de 5 y 3 semanas,
evaluar con DMA, EPMA y SR. Pregunta 2: SE con α 0,2 (pronóstico inicial =
promedio de las semanas −3 a −1) y α 0,4 (promedio de las 5 semanas
anteriores). Pregunta 3: ¿un solo centro? (pronóstico agregado).

Atlanta: −5…−1: 45 38 30 58 37 · semanas 1-13: 33 45 37 38 55 30 18 58 47 37 23 55 40
Boston: 62 18 48 40 35 · 26 35 41 40 46 48 55 18 62 44 30 45 50
Chicago: 62 22 72 44 48 · 44 34 22 55 48 72 62 28 27 95 35 45 47
Dallas: 42 35 40 64 43 · 27 42 35 40 40 64 70 65 55 43 38 47 42
LA: 43 40 54 46 35 · 32 43 54 40 40 74 40 35 45 38 48 56 50
Ojo: el total de la semana 5 impreso es 213; la suma de los cinco centros es
229 (errata del libro, anotada en preguntas-profesor.md).

Resultados medidos (scripts del hilo, redondeo a 2 decimales) — DMA:
| Centro | PMS5 | PMS3 | SE 0,2 | SE 0,4 |
|---|---|---|---|---|
| Atlanta | 11,17 | 11,44 | 10,76 | 11,87 |
| Boston | 10,63 | 10,08 | 9,85 | 10,55 |
| Chicago | 18,45 | 19,85 | 17,77 | 18,32 |
| Dallas | 11,69 | 10,64 | 10,24 | 9,52 |
| LA | 8,97 | 10,13 | 8,66 | 9,71 |
Señal de rastreo LA PMS5 = 2,12 (la demanda real tiende a superar el pronóstico).

---

## Tema 3 · Inventarios (Render cap. 12, pp. 473-505)
Mateo, 2-dic: «incluye todos los PDF» → entra como tercer tema.

### Conceptos
- Objetivo: equilibrio entre inversión en inventario y servicio al cliente.
  El inventario puede ser hasta 50 % del capital invertido.
- Cuatro funciones: separar la empresa de las fluctuaciones de la demanda;
  separar partes del proceso; aprovechar descuentos por cantidad; protegerse
  de la inflación.
- Cuatro tipos: materias primas, trabajo en proceso (WIP), MRO
  (mantenimiento, reparación y operaciones), bienes terminados. Fig. 12.1:
  ~95 % del ciclo el material espera; ~5 % es ejecución.
- **ABC** (Pareto): A ≈ 15-20 % de los artículos y 70-80 % del volumen anual
  en dinero; B ≈ 30 % y 15-25 %; C ≈ 50-55 % y ~5 %. Volumen anual = demanda
  anual × costo unitario. Políticas: más compras/control físico/pronóstico
  para A.
- Exactitud de registros: sistemas periódicos (dos contenedores) vs inventario
  perpetuo. **Conteo cíclico**: A cada mes, B cada trimestre, C cada 6 meses.
- Servicios: merma (nadie responde entre recepción y venta), robo; >1-3 %
  crítico. Controles: personal, envíos entrantes (códigos de barras, RFID),
  salidas.
- Demanda independiente (refrigeradores) vs dependiente (componentes, cap. 14).
- Costos: mantener (tabla 12.1: edificio 6 %, manejo 3 %, mano de obra 3 %,
  inversión 11 %, robo/daño/obsolescencia 3 % → ~26 % del valor/año),
  ordenar, preparar (y tiempo de preparación).

### Ejemplos con cifras
- Ej. 1 ABC Silicon Chips (10 artículos, total $232 057):
  #10286 1000×$90 = 90 000 (38,8 %) A · #11526 500×154 = 77 000 (33,2 %) A
  → A 72 % · #12760 1550×17 = 26 350 (11,3 %) B · #10867 350×42,86 = 15 001
  (6,4 %) B · #10500 1000×12,50 = 12 500 (5,4 %) B → B 23 % · #12572 600×14,17
  = 8502 (3,7 %) · #14075 2000×0,60 = 1200 · #01036 100×8,50 = 850 · #01307
  1200×0,42 = 504 · #10572 250×0,60 = 150 → C 5 %. Artículos: A 20 %, B 30 %,
  C 50 %. (Ej. aprendizaje: #10286 a $120 → +$30 000, total $262 057, A = 75 %.)
- Ej. 2 conteo cíclico Cole's Trucks: A 500 cada 20 días → 25/día; B 1750 cada
  60 → 29/día; C 2750 cada 120 → 23/día; **77 por día**.
- Problema resuelto 12.1: XX1 5,84×1200 = 7008 · B66 5,40×1110 = 5994 · 3CPO
  1,12×896 = 1003,52 · 33CP 74,54×1104 = 82 292,16 · R2D2 2,00×1110 = 2220 ·
  RMS 2,08×961 = 1998,88; total 100 516,56 → A = 33CP; B = XX1, B66; C = resto.

### EOQ (cantidad económica a ordenar) — EL CASO LARGO: Sharp, Inc. (agujas)
Supuestos: demanda conocida y constante; tiempo de entrega conocido;
recepción instantánea y completa; sin descuentos; solo costos de preparar y
mantener; sin faltantes. Diente de sierra; inventario promedio Q/2.
- Costo anual de ordenar = (D/Q)·S; de mantener = (Q/2)·H; en Q* son iguales.
- Q* = √(2DS/H). N = D/Q*. T = días hábiles / N. CT = (D/Q)S + (Q/2)H (+PD).
- Ej. 3: D 1000, S $10, H $0,50 → Q* = √40 000 = **200**. (D 1200 → 219.)
- Ej. 4: 250 días → N = 5 órdenes, T = 50 días. (D 1200 → N 5,48, T 45,62.)
- Ej. 5: CT = 50 + 50 = **$100**. (D 1200 → $109,54.)
- Ej. 6 robusto: demanda real 1500 pero Q = 200 → 75 + 50 = $125; con
  Q* = 244,9 → 61,25 + 61,22 = $122,47; solo 2 % más caro. (S $15, Q 200 →
  75 + 50 = $125.)
- **ROP** = d × L; d = D / días hábiles. Ej. 7 iPods: D 8000, 250 días → d 32,
  L 3 → ROP 96; con inventario de seguridad de un día → 128. (200 días → 120
  y 160.) Problema 12.3: D 10 000, 300 días → d 33,3; L 5 → ROP 166,7 ≈ 167.
- Problema 12.2: 8000 transistores, S $30, H $3, 200 días → Q* 400, N 20,
  T 10 días.
- **Cantidad económica a producir** Q*p = √(2DS / (H(1 − d/p))); inventario
  máximo = Q(1 − d/p). Ej. 8 Nathan: D 1000, S 10, H 0,50, p 8, d 4 →
  √80 000 = **282,8 ≈ 283** (p = 10 → 258). Problema 12.4: D 1000, p 2000/año,
  S 10, H 1 → 200.
- **Descuentos por cantidad**: CT = (D/Q)S + (Q/2)IP + PD; 4 pasos (Q* por
  precio con H = IP; ajustar hacia arriba al mínimo del rango; CT de cada uno;
  el menor). Ej. 9 Wohl's (carritos): D 5000, S $49, I 20 %; precios $5,00
  (0-999), $4,80 (1000-1999), $4,75 (2000+). Q* 700, 714 → 1000, 718 → 2000.
  CT: 700 → 25 000 + 350 + 350 = **$25 700**; 1000 → 24 000 + 245 + 480 =
  **$24 725** (el menor); 2000 → 23 750 + 122,50 + 950 = **$24 822,50**.
  (Ej. aprendizaje 2500+ a $4,60 → Q 2500, $24 248.) Problema 12.5 Whole
  Nature: D 5000, S 25, I 25 %, $6,40 vs $6,00 desde 3000 → CT 32 632 vs 32 292.

### Modelos probabilísticos
- Nivel de servicio = 1 − probabilidad de faltante.
- ROP = d·L + ss. Ej. 10 David Rivera Optical: ROP 50, H $5, faltante $40, 6
  órdenes/año; demanda en el tiempo de entrega 30/40/50/60/70 con prob.
  0,2/0,2/0,3/0,2/0,1. ss 20 → $100; ss 10 → 50 + 240 = $290; ss 0 → $960 →
  **ss = 20, ROP 70**. (H $20, faltante $30 → ss 10, $380, ROP 60.)
- ROP = μ + Zσ_dLT. Ej. 11 hospital: μ 350, σ 10, servicio 95 % → Z 1,65 →
  ss 16,5 → ROP 366,5 ≈ 367. (90 % → Z 1,28, ss 12,8, ROP 363.)
- Demanda variable, entrega constante: ROP = d̄·L + Z·σd·√L. Ej. 12 Lenovo:
  15/día, σd 5, L 2, 90 % → 30 + 1,28·5·1,41 = 39,02 ≈ 39 (95 % → 41,63).
- Entrega variable, demanda constante: ROP = d·L̄ + Z·d·σLT. Ej. 13 cámaras:
  10/día, L̄ 6, σLT 1, 98 % → Z 2,055 → 80,55 ≈ 81 (90 % → 72,8).
- Ambas variables: σdLT = √(L̄σd² + d̄²σLT²). Ej. 14 baterías: 150/día, σd 16,
  L̄ 5, σLT 1, 95 % → σ = √23 780 ≈ 154 → ROP 750 + 254 = 1004 (80 % → 879).
- Un solo periodo (periódicos): nivel de servicio = Cs/(Cs + Co). Ej. 15 Chris:
  venta 1,25, costo 0,70, salvamento 0,30 → Cs 0,55, Co 0,40 → 0,579 → Z 0,20
  → 120 + 0,20·15 = 123. (Sin crédito → 0,44, Z −0,15, 118.)
- Sistemas Q (cantidad fija, perpetuo, se pide al llegar al ROP) vs P
  (periodo fijo: se revisa cada P y se pide hasta la meta T; más inventario de
  seguridad).
