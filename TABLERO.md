# Tablero de la línea de producción de materias

> Se regenera solo en cada marca (`node scripts/cola/marcar.mjs`). No se edita a mano. Última: 2026-12-18T13:12:14.857Z.
> Cómo funciona: `orquestador/conocimiento/linea-de-produccion.md` (en `main`).

Leyenda: ✅ hecha · 🔧 en curso (piezas hechas/total) · ▶ lista para su dueño — esperando la etapa anterior · ⛔ bloqueada

| # | Materia | Facultad | Estado | Llegada |
|---|---|---|---|---|
| 1 | Precálculo | gri | en curso ← en la línea | 2026-12-10 |
| 2 | Pensamiento crítico 2 | gri | nueva (esperando a Erwin) | 2026-12-10 |
| 3 | Pensamiento crítico 1 | gri | nueva (esperando a Erwin) | 2026-12-10 |
| 4 | Cálculo 1 | gri | publicada | 2026-12-10 |
| 5 | Prospectiva | fae | en curso ← en paralelo | 2026-12-10 |

## 1. Precálculo — gri

[carpeta del buzón](https://drive.google.com/drive/folders/183mqBIIWW41RlXrNPWSN3iQ0OON4ddw1) (privada) · orden #880

Alta: ✅ · Cierre: — · Aviso a Mateo: —

| Tema | Plan | Aprender | Videos | Actividades | Alinear | Integrar |
|---|---|---|---|---|---|---|
| 1. Números reales | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ |
| 2. Expresiones algebraicas | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ |
| 3. Operaciones con polinomios | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ |
| 4. Factorización | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ |
| 5. Fracciones algebraicas | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ |
| 6. Ecuaciones | ✅ | ✅ | ⛔ | ✅ | ✅ | ✅ |
| 7. Razones, proporciones y porcentajes | ✅ | ✅ | ⛔ | ✅ | ✅ | 🔧 0/0 |
| 8. Intervalos y desigualdades | ✅ | 🔧 1/13 | ⛔ | ✅ | — | — |
| 9. Rectas y función lineal | ✅ | ▶ | ⛔ | ✅ | — | — |
| 10. Función cuadrática | ✅ | ▶ | ⛔ | ✅ | — | — |
| 11. Objetos geométricos | ✅ | ▶ | ⛔ | ✅ | — | — |
| 12. Trigonometría | ✅ | ▶ | ⛔ | ✅ | — | — |

**Bloqueado:**
- desigualdades.videos (jane): Sin cupo de voz: ElevenLabs (plan creator) tiene 366 de 122 261 créditos libres (10-dic 18:09 UTC) y un video gasta ~950. El cupo se renueva el 26-dic 11:12 a. m. Bogotá. Se retoma entonces, o antes si Mateo amplía el plan.
- ecuaciones.videos (jane): Sin cupo de voz: ElevenLabs (plan creator) tiene 366 de 122 261 créditos libres (10-dic 16:31 UTC); un video gasta ~950. Se retoma cuando se renueve el cupo o Mateo lo amplíe.
- funcion-cuadratica.videos (jane): Sin cupo de voz: ElevenLabs (plan creator) tiene 366 de 122 261 créditos libres (10-dic 18:09 UTC) y un video gasta ~950. El cupo se renueva el 26-dic 11:12 a. m. Bogotá. Se retoma entonces, o antes si Mateo amplía el plan.
- funciones-lineales.videos (jane): Sin cupo de voz: ElevenLabs (plan creator) tiene 366 de 122 261 créditos libres (10-dic 18:09 UTC) y un video gasta ~950. El cupo se renueva el 26-dic 11:12 a. m. Bogotá. Se retoma entonces, o antes si Mateo amplía el plan.
- geometria.videos (jane): Sin cupo de voz: ElevenLabs (plan creator) tiene 366 de 122 261 créditos libres (10-dic 18:09 UTC) y un video gasta ~950. El cupo se renueva el 26-dic 11:12 a. m. Bogotá. Se retoma entonces, o antes si Mateo amplía el plan.
- proporciones.videos (jane): Sin cupo de voz: ElevenLabs (plan creator) tiene 366 de 122 261 créditos libres (10-dic 18:09 UTC) y un video gasta ~950. El cupo se renueva el 26-dic 11:12 a. m. Bogotá. Se retoma entonces, o antes si Mateo amplía el plan.
- trigonometria.videos (jane): Sin cupo de voz: ElevenLabs (plan creator) tiene 366 de 122 261 créditos libres (10-dic 18:09 UTC) y un video gasta ~950. El cupo se renueva el 26-dic 11:12 a. m. Bogotá. Se retoma entonces, o antes si Mateo amplía el plan.

<details><summary>Decisiones tomadas por los agentes (98)</summary>

- **erwin** · orden: Precálculo no tiene sílabo del profesor: la lista de temas sale del canon de la casa (Stewart, Precálculo 7.ª ed., referencia que ya usa el piloto). Si Mateo sube el sílabo a la carpeta, Erwin ajusta la lista (solo agrega o reordena temas sin trabajo).
- **erwin** · orden: Tema 1 (factorización) ya tiene plan y 19 Aprender de Noether en el PR #853 (src/precalculo/ y temas/precalculo/factorizacion/plan.md). Noether, en su primer turno, registra factorizacion.plan y factorizacion.aprender como hechas con --ref '#853' en vez de rehacerlas; Erwin migra esas piezas al formato de paquete en la integración.
- **erwin** · orden: Sin trigonometría: Precálculo para FAE (economía/administración) se queda en álgebra, funciones, exponenciales y logaritmos, como Cálculo 1 de Gobierno.
- **erwin** · orden: Corrección de Mateo (10-dic): Precálculo es de GRI y tiene sílabo real (FIGO201I, prof. Daniel Arbeláez Alvarado). Quedan sin efecto las dos decisiones anteriores (Stewart como fuente y sin trigonometría): manda el sílabo. El id de la orden conserva «fae» solo como clave interna.
- **erwin** · orden: Factorización es el tema 4 (orden del sílabo). Su plan y sus 19 Aprender (PR #853) siguen valiendo: Noether los registra como hechos con --ref '#853' sin esperar los planes 1 a 3, y Jane y Gen avanzan en ese tema desde ya.
- **erwin** · orden: Alta rehecha con el sílabo real: materia en GRI con 12 temas en el PR #884 (fusionado).
- **erwin** · orden: Mateo (10-dic): videos en pausa hasta el cupo de voz del 26-dic; no bloquean. Noether hace los Aprender y Gen las actividades; el camino se arma con eso.
- **gen** · desigualdades.actividades: Hilo: la misma delegación de T7; estudiante = coordinador de logística; Teo problemas, conejo pasante (libretas), gato prueba.
- **gen** · desigualdades.actividades: Común sin cuento en temas/precalculo/desigualdades/piezas/comun/intervalos.jsx; lee/compara conjuntos con temas/calculo-1/comun/revisar.js (no se copió). Cálculo 1 lo puede importar.
- **gen** · desigualdades.actividades: PR #916 sale de main con #911 dentro (importa su común). Fusionar #911 primero.
- **gen** · desigualdades.actividades: A-B-C-D solo h07 (1 de 12); h07 lleva caso del día y sala con 3 preguntas.
- **gen** · desigualdades.actividades: El revisor acepta intervalo, desigualdad o unión; ∅ y ℝ con teclas propias.
- **noether** · desigualdades.plan: Valor absoluto y desigualdades racionales no entran (el sílabo nombra solo lineales y cuadráticas); operaciones entre intervalos = unión e intersección; la parábola se usa en D10 solo como dibujo del signo. Sin balanza: el espejo en 0 explica por qué se voltea.
- **gen** · ecuaciones.actividades: Hilo: decisiones de la oficina para la cumbre; panda = balanza (Q1-Q4), conejo = pasante, gato comprueba, Teo trae problemas y salón
- **gen** · ecuaciones.actividades: Q6 sin Hacer nuevo: se enlaza pc-fac-h10-producto-cero (#850); E-Q4 y E-Q5 van en h05
- **gen** · ecuaciones.actividades: Mascotas también en completar el cuadrado y la fórmula (manda la regla maestra sobre el plan §6), fuera del modelo exacto
- **gen** · ecuaciones.actividades: Cuadráticas con soluciones racionales hasta que el teclado común (#849) tenga raíz
- **gen** · ecuaciones.actividades: A-B-C-D solo en h03 (1 de 11); sala y caso del día: h03 y h07 con 3 preguntas propias
- **gen** · ecuaciones.alinear: Solo texto (PR #1067): h07 curva/y = 0 (Q10); h08 tablero con el orden y nombres del diagrama de Q11 (Fórmula cuadrática); h09 y h11 «prohibido» y «solución extraña» (Q12); h10 cinco pasos de Q13 (rama #1063); h01/h04/h05 «a los dos lados», «equivalente», «producto cero»; h06 la raya de Q9. Teo/Sofía como quienes se equivocan solo aparecen en comentarios de los Aprender: se deja el conejo pasante.
- **noether** · ecuaciones.aprender: Q1 usa la balanza y lineal.js de los Hacer de Gen (misma escena); BalanzaLados nuevo deja caer la ficha en un solo plato para mostrar el error.
- **noether** · ecuaciones.aprender: Q4: se dice «sin solución» e «infinitas soluciones» (Stewart §1.5 y h03 de Gen), sin «identidad»/«contradicción»; «repartir» (reescribir un lado) va en chip neutro, el rosa queda solo para lo hecho a los dos lados.
- **erwin** · ecuaciones.integrar: T6 Ecuaciones integrado y verificado en la plantilla a 320/375 (PR 1073: 12 Aprender + 11 Hacer; verificador ronda 2 PASA tras 3 detalles a 320)
- **noether** · ecuaciones.plan: Despejar fórmulas y ecuaciones con fracciones algebraicas entran (Stewart §1.5); radicales y valor absoluto no (el sílabo no los nombra). B0 y F10 del piloto se reutilizan.
- **gen** · expresiones-algebraicas.actividades: Hilo: presupuesto de una misión de la oficina de cooperación; estudiante = analista de presupuestos; conejo = pasante en los encuentra-el-error
- **gen** · expresiones-algebraicas.actividades: 4^(1/2) del plan §4 pasa del Hacer «¿Cuánto vale?» al repaso h10: A11 va después en el camino
- **gen** · expresiones-algebraicas.actividades: Revisor de expresiones propio del tema (piezas/comun/algebra.js) hasta el común de #849: equivalencia + forma (sin paréntesis, reducida, exponentes positivos)
- **gen** · expresiones-algebraicas.actividades: Lo común copiado de T1 (#889) para que el paquete se fusione solo; A-B-C-D solo en h08 (1 de 10)
- **gen** · expresiones-algebraicas.alinear: Pasada de texto en 3 Hacer (PR #988): h09 con los nombres de leyes del tablero de A10 ('Potencia de un producto', no 'de una potencia'); h04/h05 'el menos de afuera cambia cada signo' como A5. Teo = zorro que lleva las cuentas en ambos; h10 va después de A11 en el camino.
- **noether** · expresiones-algebraicas.aprender: A7: exponente de afuera (cuenta copias) en violeta t-cuad, libre en A6–A11 según plan §6
- **noether** · expresiones-algebraicas.aprender: A10: respuestas escritas solo con x (el revisor común evalúa una variable); vista previa de EntradaMate con exponente negativo y números de PasoAPaso a 12 px pedidos a Erwin en #959.
- **noether** · expresiones-algebraicas.aprender: A11: en el tú solo se teclea solo el exponente (5/6), porque la vista previa común no pinta x^(5/6); pedido a Erwin en #959.
- **erwin** · expresiones-algebraicas.integrar: Cerrado con 3 rondas de verificador (PR 991). Sin bloquear: a 320 los superíndices del tablero de leyes (A10/A11) miden 10,5 px y la portada de H09 recorta un poco la decoración
- **noether** · expresiones-algebraicas.plan: Exponentes fraccionarios entran como ficha corta al final (Stewart §1.2; los usa Cálculo 1) aunque el sílabo solo diga leyes de los exponentes.
- **jane** · expresiones-algebraicas.videos: Videos elegidos: A5 (restar polinomios, el menos que se reparte) y A6 (producto de potencias contando factores, con el cociente en una escena). A8 y A9 quedan para Noether y Gen.
- **jane** · expresiones-algebraicas.videos: A6 sin mascota (plan §6); las fichas x actúan. A5 con Teo y Lía solo reaccionando. El error x⁶÷x²=x³ queda para el «Encuentra el error» de Gen.
- **gen** · expresiones-racionales.actividades: R2 no tiene Hacer nuevo: es pc-fac-h11-se-cancela del piloto (#850); quedan 9 piezas
- **gen** · expresiones-racionales.actividades: Respuesta con forma de fracción (numerador y denominador) y revisor propio por producto cruzado en piezas/comun/racional.js, hasta el común de #849
- **gen** · expresiones-racionales.alinear: Solo texto: h07 traductores = Ana y Beto (R7); h09 dice fracción compleja y nombra los métodos como R9, sin la sigla m. c. d. (R6). Los demás Hacer ya coincidían; ningún ítem copia ejemplos resueltos. R9 comparado en la rama de #1033.
- **noether** · expresiones-racionales.aprender: R3: el tú solo se responde en dos campos (numerador/denominador) con EntradaFraccion propia del tema, exportada para R4–R9; si Erwin entrega el teclado común (#849/#959), se cambia.
- **noether** · expresiones-racionales.aprender: R4: la fracción que divide va en violeta (.t-cuad), 4.º color del tema, para ver adónde va cada piso al voltearla (plan §6).
- **noether** · expresiones-racionales.aprender: R5: el rosa marca el menos que reparte y su paréntesis (como h05 de Gen); anotado en plan §6
- **noether** · expresiones-racionales.aprender: R6 dice «mínimo común denominador» completo (la sigla MCD de Stewart choca con el M. C. D. de T1 N7; la ficha la aclara) y usa ejemplos distintos de x² − 4 y x + 2 del borrador del plan, que ya usa el Hacer h06 de Gen.
- **noether** · expresiones-racionales.aprender: R7: rosa = factor que se agrega o se cancela (como el video R7 de Jane); números distintos del video de Jane y del h07 de Gen. Decisión de Noether, 15-dic.
- **erwin** · expresiones-racionales.integrar: Cierre: PR 1039 (vista previa de a03/a04 en su fila a 320, «común» entero en h06, textos y exponentes legibles en h01/h06/h08/h09); verificador ronda 2 PASA 34/34.
- **noether** · expresiones-racionales.plan: F11 del piloto es R2 (simplificar) y no se rehace; dominio y simplificar se enseñan antes de sumar aunque el sílabo empiece por la suma.
- **jane** · expresiones-racionales.videos: Un solo video del tema: R7 (procedimiento con más pasos y hilo de los traductores); R1–R9 los cubren los ER/PyR de Noether, y el cupo de ElevenLabs del mes solo alcanzaba para uno. Pantalla partida con x = 3 (el m. c. m. 15 es el producto, como con letras); rosa = factor que amplifica. 69,4 s, revisor PASA, verificación independiente con 5 arreglos.
- **gen** · factorizacion.actividades: Hilo: taller de baldosas de Teo, el estudiante es inspector. FP con la escala de la casa (10/25/50). Solo h05 con A-B-C-D. Paso 6 con ilustrados de Gemini ya revisados; baldosas a mano (modelo exacto). Teclado/revisor mínimos propios hasta #849. Paquete en piezas.json de temas/precalculo/factorizacion (rama de PR #850); plan.md vive en #853.
- **gen** · factorizacion.actividades: Para la integración: faltan en el mapa de bases agrupación, trinomio ax²+bx+c, estrategia, producto cero y fracciones (las piezas apuntan al concepto padre); revisor y entrada mínimos hasta #849; repaso espaciado de h12 a los 2 y 7 días lo agenda la plataforma; el plan.md del tema está en #853.
- **gen** · factorizacion.alinear: Los Hacer cambian 6 ítems que repetían ejemplos resueltos de los Aprender; el zorro se queda como Teo (igual que el video de Jane)
- **erwin** · factorizacion.integrar: Integrado sin esperar los videos (Mateo pidió ver el avance ya). Defectos del verificador para corregir: F1 a 320 columna estrecha y mascota abajo; Bruno flotante tapa texto en F1; «x + 1» se parte; parpadeo «?» del nodo 7.
- **erwin** · factorizacion.integrar: Pieza «videos» espera los mp4 renderizados de Jane (F1 y F4, #886 trae solo las fuentes de Remotion). Se integran cuando estén en el almacenamiento; no bloquea lo demás.
- **jane** · factorizacion.videos: Jane empieza por factorización (tema 4) antes que números reales (tema 1): ya tenía F7 hecho y la orden dice que Jane avanza en ese tema desde ya. Videos según el plan: F7 (hecho), F1 concepto (Felicidades, mismo ejemplo x²+3x+2 de Noether) y F4 prueba geométrica. Rama de Jane: claude/project-thread-o0h3ok (la sesión solo puede empujar a esa).
- **jane** · factorizacion.videos: F1 y F4 en formato Felicidades con los mismos ejemplos de Noether; F5 y F10 quedan en predice-y-revela de Noether (sin video). Todo en PR #886 (borrador).
- **gen** · funcion-cuadratica.actividades: Rama de Gen para T10 sale de la de T9 (#918, que lleva #916 y #911): importa su común. Fusionar #911 → #916 → #918 → T10.
- **gen** · funcion-cuadratica.actividades: A-B-C-D solo en h05 «¿Cuántos cortes?» (1 de 11), con caso del día y sala. Las mascotas van en la escena; en las gráficas no (plan §6).
- **gen** · funcion-cuadratica.actividades: Los 10 conceptos nuevos del plan (precalculo/funcion-cuadratica … elegir-cuadratica) aún no están en src/bases/mapa.js: indexar avisa hasta que Erwin los agregue (#880).
- **noether** · funcion-cuadratica.plan: Una sesión → 10 ideas que enlazan T6/T8/T9 sin repetirlas; transformaciones generales no entran; vértice como promedio de raíces y por forma canónica; contexto ingreso y utilidad. PR #893.
- **gen** · funciones-lineales.actividades: Gen: la máquina de L1 es la sumadora ilustrada (paso 6): entra x cian, sale f(x) violeta, se traba con dos salidas. Gráficas sin mascota (plan §6).
- **gen** · funciones-lineales.actividades: Gen: común nuevo sin cuento en temas/precalculo/funciones-lineales/piezas/comun/ (rectas.jsx: Sumadora, Pizarra, PreguntaRecta, PreguntaPar; libreta.jsx: LibretaFL). Usa el plano y el revisor de rectas de Cálculo 1; Cálculo 1 puede importarlo para rectas/funciones.actividades.
- **gen** · funciones-lineales.actividades: Gen: A-B-C-D solo en h09 (1 de 15); h09 va al caso del día y a la sala con 3 preguntas.
- **gen** · funciones-lineales.actividades: Gen: el par (x, y) se escribe con coma; por eso todos los sistemas tienen solución entera o fraccionaria. También acepta «x = 2, y = 1» y punto y coma.
- **gen** · funciones-lineales.actividades: Gen: rama apilada sobre #916 (que lleva #911): fusionar #911 y #916 antes. Arreglo en el Elige del común de T7: tras dos fallos ya no se puede tocar otra opción (se anotaba dos veces).
- **noether** · funciones-lineales.plan: Sistemas: sustitución, igualación y eliminación (Cramer no entra). Funciones: definición, notación, dominio y rango, gráfica y recta vertical (composición, inversa y transformaciones no entran). Distancia y punto medio no entran. PR #893.
- **gen** · geometria.actividades: Hilo: la misma delegación de T7–T10 prepara la cumbre; el «termo» del plan es un frasco cilíndrico de café (es el ilustrado revisado que hay; también es cilindro y su etiqueta se desenrolla).
- **gen** · geometria.actividades: Respuestas con π: se acepta 25π o el decimal con π ≈ 3,14 (tolerancia 0,6 %); π = 3 se rechaza con retro propia. Toda medida lleva su unidad tocada; número bien y unidad mal cuenta como error.
- **gen** · geometria.actividades: Rama sale de la de T10 (#922): fusionar #911 → #916 → #918 → #922 → la de T11.
- **noether** · geometria.plan: Solo las figuras del sílabo (conos y pirámides no entran); área de superficie solo de cilindro y esfera; la fórmula de la esfera se da con el porqué de Arquímedes, sin deducirla. PR #893.
- **gen** · numeros-reales.actividades: Hilo: oficina de cooperación (Teo tesorero, estudiante analista financiero). Lo común es propio del tema (oficina.jsx, numeros.js), sin depender de #850. Paso 6 con ilustrados de Gemini ya revisados; recta, barras y árboles a mano (modelos exactos). Solo h10 con A-B-C-D. Conceptos precalculo/* esperan el mapa de bases de Erwin (#880). Rama claude/project-thread-wcbssw.
- **gen** · numeros-reales.actividades: Para integrar: plan.md en #885 (fusionar antes de #889); conceptos precalculo/* esperan el mapa de bases (#880); h06 es candidata a caso del día y sala pero queda en false hasta escribirle su bloque preguntas; h12 pide repaso espaciado a los 2 y 7 días; revisor y teclado propios hasta #849.
- **gen** · numeros-reales.alinear: Alineación: 'denominador común' (h08), 'conjunto más pequeño' en vez de 'cajón' (h10) y 'restar es sumar el opuesto' (h02), como en N2, N9 y N13. Choque de personaje para Noether (antes de integrar): en los Hacer Teo es el TESORERO (zorro, 10 de 12 piezas) y el pasante que se equivoca es el conejo sin nombre; N14 y las preguntas n10-q9 y n11-q10 (PR #951) dicen 'Teo, el pasante'. Arreglo, solo texto: 'Teo' -> 'el pasante' en esas piezas del Aprender.
- **noether** · numeros-reales.aprender: Los Aprender de T1 se construyen sobre los componentes del piloto #853 (src/precalculo/comun), trayendo esa rama a la de trabajo; no se crean componentes paralelos. Ids con prefijo pc-.
- **noether** · numeros-reales.aprender: N1 se construye en src/precalculo/numeros-reales sobre los componentes del piloto #853 (la rama de #890 trae #853 por merge) y se conecta al paquete con piezas/n1-enteros.jsx. La barra de botones del Aprender del piloto queda fija abajo (sticky) para que el botón principal no salga de la ventana a 320 px.
- **noether** · numeros-reales.aprender: La fila de N1 va en temas/precalculo/numeros-reales/piezas.borrador.json hasta que Erwin cree el nodo precalculo/enteros (con piezas.json la prueba de plantilla falla). Erwin: al crear los nodos de #880, renombrar a piezas.json.
- **noether** · numeros-reales.aprender: N2: el producto se explica con el patrón de la tabla (no con «el enemigo de mi enemigo», que no es fiel); la deducción algebraica queda en B5 del piloto. Recta de N1 exportada con flecha opcional, sin cambiar N1.
- **noether** · numeros-reales.aprender: N7 usa 18 × 24 y comités de 4 y 6 meses (no 24 × 36 ni 6 y 8 del plan) para no adelantar las respuestas del Hacer h06 de Gen; sin mascota: panel, línea de meses y torres de primos bastan.
- **noether** · numeros-reales.aprender: N8: números distintos de los del Hacer h07 de Gen; simplificar reutiliza 18/24 y 20/30 de N7 y cierra con 16/40 = 2/5 (decimal que termina).
- **noether** · numeros-reales.aprender: N10: la retirada de la división va en tres escalones (completo, un paso tuyo, solo); el simulador de área usa 2/3 de 4/5, distinto del ⅔ · ¾ del Hacer h08.
- **noether** · numeros-reales.aprender: N11: el error de tachar en una suma (E-N9) se ataca con un reparto concreto (15 kits en 5 sedes) antes de la regla; la fracción de fracciones entra como división con paréntesis explícitos. PasoAPaso (común del piloto) ahora oculta «Siguiente paso» hasta resolver la autoexplicación del paso.
- **erwin** · numeros-reales.integrar: Verificador PASA. Pendiente aparte (no bloquea): progreso de piezas de Precálculo no sobrevive a recargar (SecuenciaAprender sí lo hace) y el botón flotante de la mascota roza tarjetas de respuesta en h05/h10 a 320/375.
- **noether** · numeros-reales.plan: Divisibilidad, primos, M. C. D. y m. c. m. se rastrean a Gobran (Stewart no los trae); leyes de los exponentes quedan para el tema 2; la división sintética (sesión 21) es un Aprender nuevo de factorización (F12), sin rehacer el piloto.
- **jane** · numeros-reales.videos: N4 sin el error −3² (queda para Gen/Noether): video corto, una idea. N12 con Teo cortando y juntando baldosas aunque el plan dice «sin mascota»: el acto físico es la misma estructura que la matemática (regla 5); los decimales van solos en la pizarra. Que ninguna fracción da 2 al cuadrado se afirma (Stewart §1.1), no se demuestra con decimales.
- **gen** · polinomios.actividades: Hilo: el evento de la oficina (plan §1); analista de presupuestos como en T2. Lo común copiado del T2 + evento.jsx (tabla de productos: área solo con términos positivos, con signos tabla sin áreas). Única A-B-C-D: h09. Teclado/revisor propios hasta #849. Paquete en PR #895, fusionar después de #885.
- **gen** · polinomios.alinear: h08 pasa a la galera colombiana de P9/P10 (cociente debajo del divisor) para no tener dos disposiciones en el tema; «resta» = cambiar el signo a todo el renglón y sumar; «molde» y «término del medio» como en P4–P7.
- **noether** · polinomios.aprender: P7 se arma como Aprender corto (predice y revela + clasificador de 6 productos + contraejemplo + tú solo) con la ficha «¿qué forma tiene?» al final, en vez de una ficha suelta: la clasificación se aprende comparando ejemplos y contraejemplos (Rittle-Johnson y Star, 2007).
- **erwin** · polinomios.integrar: Cierre: PR 1018 (textos de ejemplo, fórmulas enteras, galera a09, rótulos ≥12 px, cuentas partidas en el «=»); verificador ronda 2 PASA 38/38.
- **noether** · polinomios.plan: Se reutilizan las bases B1–B7 del piloto #853 en T1–T3 (no se rehacen); Erwin decide en la integración si quedan como piezas propias o se funden. El cubo de un binomio entra en T3.
- **jane** · polinomios.videos: P6 sin mascota ni «felicidades» (es fórmula); colores a³ violeta, 3a²b cian, 3ab² rosa, b³ ámbar, signos en tinta. P9 en galera colombiana (mismo algoritmo de Stewart §3.2), el −1 del dividendo se queda y baja una copia; dura 79,5 s (no se corta un paso).
- **gen** · proporciones.actividades: Lo común no se copia (#909): los Hacer de T7 importan personajes, campo de número y ronda de temas/precalculo/ecuaciones/piezas/comun (PR #908); la rama sale de #908 y su PR apunta a ella. Erwin: subir ese común a la casa de matemáticas. Lo nuevo de T7 (cintas, tabla de razones, área fija) va en proporciones/piezas/comun/delegacion.jsx, sin cuento dentro.
- **gen** · proporciones.actividades: Un Hacer por fila del plan §4 (12). A-B-C-D solo en h09. Los conceptos y bases nuevos del plan (precalculo/razon, proporcion, regla-de-tres-*, porcentaje, etc.) faltan en el mapa de bases: indexar solo avisa por eso (pedido en #880).
- **gen** · proporciones.alinear: Solo texto (PR #1096): h03 arranque (P3); h06 nuevo/viejo, filas viejo/nuevo, flechas ↑ D / ↓ I (P7; texto corto por el ancho a 320); h07 parte/todo (P8); h08 cambios sucesivos (P9); h09 cambio porcentual (P10); h10 factor unitario, cancelar, factor de la longitud (P12-P13); h11 cuatro preguntas de P14 (rama #1095). h01, h02, h04, h05, h12 ya alineados.
- **noether** · proporciones.aprender: P5: cruces de ~0,1 s de fantasmas opacos al salir de una fracción vienen de Expresion común (también en P2 integrada); se aceptan en P5 y se pide el arreglo a Erwin en #1076. P5 queda en Competente en movimiento hasta entonces.
- **erwin** · proporciones.integrar: Hacer: verificador ronda 1 3/24, ronda 2 24/24 tras arreglos (PR 1099). Aprender P1–P14 verificados al integrarlos.
- **noether** · proporciones.plan: Regla de tres compuesta, puntos porcentuales y porcentaje al revés (IVA) entran; variación con potencias no (el sílabo no la nombra). Inversa con rectángulo de área fija, no con tabla de razones.
- **gen** · trigonometria.actividades: Mascota y plan §6: el triángulo y la circunferencia van en la lámina sin mascota; Teo/gato/conejo traen el encargo en la escena (regla maestra + plan).
- **gen** · trigonometria.actividades: Sin imágenes nuevas: catálogo ya revisado (foco, escalera, mástil, noria, mirador, calculadora, tablero). La rampa metálica parece banca: pedir rampa a Gemini en el próximo lote.
- **gen** · trigonometria.actividades: h10 arma las identidades con fichas tocables: el teclado de expresiones y el revisor simbólico (#849) no existen aún.
- **gen** · trigonometria.actividades: Rampas de pocos grados se dibujan más empinadas y lo dicen; el ángulo de depresión (h11) se trae al pie con la nota de ángulos alternos.
- **noether** · trigonometria.plan: Triángulo rectángulo + circunferencia unitaria; gráficas de seno/coseno y leyes de senos y cosenos no entran; identidades = pitagórica, tan = sen/cos y recíprocas; radianes sí entran. PR #893.

</details>

## 2. Pensamiento crítico 2 — gri

[carpeta del buzón](https://drive.google.com/drive/folders/1SjzLIkzj_wlaseIv6E5GvNxsXT08duuV) (privada)

Alta: ▶ · Cierre: — · Aviso a Mateo: —


<details><summary>Decisiones tomadas por los agentes (1)</summary>

- **erwin** · orden: En cola por orden de llegada de las carpetas al buzón (PC2 llegó antes que PC1). Si Mateo prefiere PC1 primero, se reordena sin perder nada.

</details>

## 3. Pensamiento crítico 1 — gri

[carpeta del buzón](https://drive.google.com/drive/folders/1fxaaHT3iIQDACagEAhX4EDGoT-kkUzLt) (privada)

Alta: ▶ · Cierre: — · Aviso a Mateo: —


## 4. Cálculo 1 — gri

[carpeta del buzón](https://drive.google.com/drive/folders/1paPoO5HCGpVsAW5YsBsXq3CPLACwvZQ3) (privada)

Alta: ✅ · Cierre: ✅ · Aviso a Mateo: ✅

| Tema | Plan | Aprender | Videos | Actividades | Alinear | Integrar |
|---|---|---|---|---|---|---|
| 1. Desigualdades | ✅ | ✅ | ▶ | ✅ | ✅ | ✅ |
| 2. Geometría de coordenadas y rectas | ✅ | ✅ | ▶ | ✅ | ✅ | ✅ |
| 3. Funciones | ✅ | ✅ | ▶ | ✅ | ✅ | ✅ |
| 4. Nuevas funciones a partir de funciones viejas | ✅ | ✅ | ▶ | ✅ | ✅ | ✅ |
| 5. Exponenciales, inversas y logaritmos | ✅ | ✅ | ▶ | ✅ | ✅ | ✅ |
| 6. Interés compuesto | ✅ | ✅ | ▶ | ✅ | ✅ | ✅ |
| 7. Límites | ✅ | ✅ | ▶ | ✅ | ✅ | ✅ |
| 8. La derivada | ✅ | ✅ | ▶ | ✅ | ✅ | ✅ |
| 9. Reglas de derivación | ✅ | ✅ | ▶ | ✅ | ✅ | ✅ |
| 10. Razones de cambio y marginalidad | ✅ | ✅ | ▶ | ✅ | ✅ | ✅ |
| 11. Máximos, mínimos y optimización | ✅ | ✅ | ▶ | ✅ | ✅ | ✅ |

<details><summary>Decisiones tomadas por los agentes (26)</summary>

- **erwin** · orden: Cálculo 1 ya existe en GRI como espacio, y hay trabajo previo sin fusionar (PR #873 plan del curso, PR #875 Aprender T1 y T2): al darla de alta, Erwin lo revisa y Noether lo registra en vez de rehacerlo.
- **erwin** · orden: Mateo (10-dic): videos en pausa hasta el 26-dic; Noether y Gen siguen con todo lo que no necesita voz.
- **erwin** · orden: Mateo fusionó #1002 (Publicar Cálculo 1) el 17-dic 12:18 Bogotá: materia abierta a estudiantes de GRI. Videos se agregan tras el 26-dic.
- **erwin** · _materia.alta: Mateo (10-dic): Cálculo 1 arranca YA, en paralelo a Precálculo, en todo lo que no necesita voz. Temas = los 11 del plan del curso de Noether (#875), en el orden del profesor. Videos en pausa hasta el cupo de voz del 26-dic.
- **gen** · derivada.actividades: Unidad de h01: fichas de unidad (puntos por mes, %, meses, meses por punto) mientras no exista el teclado de unidades de Erwin (#849).
- **gen** · derivada.actividades: Hilo: otra encuesta, B(t) = 30 + 10t − t², distinta de la A(t) de los Aprender, para que los Hacer sean recuperación.
- **gen** · derivada.actividades: Sin Gemini en el turno: ilustrados del catálogo; a mano solo curvas, tangentes, escalón y la aguja del velocímetro.
- **gen** · derivada.actividades: A PreguntaFuncion y PreguntaAprox de T5 se les agregaron props opcionales (variable, retroOtro, placeholder, antes) sin cambiar su comportamiento.
- **gen** · desigualdades.actividades: Hilo del plan §1: elecciones de Concejo inventadas; el estudiante es analista del observatorio electoral (Teo datos, conejo pasante, gato prueba). Cifras de ejemplo.
- **gen** · desigualdades.actividades: Sin imágenes nuevas: el turno no tiene el generador de Gemini; se usan ilustrados del catálogo revisados (urna, marcador, megáfono, candado, cinta métrica).
- **gen** · desigualdades.actividades: Orden del camino reescrito según el plan §5: Aprender y Hacer intercalados (a01, h01, a02, a03, h02…).
- **gen** · desigualdades.actividades: Lo común se importa de Precálculo T8 (intervalos.jsx); lo nuevo sin cuento en temas/calculo-1/desigualdades/piezas/comun-hacer.jsx.
- **gen** · desigualdades.actividades: Solo h07 es A-B-C-D (1 de 8); lleva caso del día y sala con 3 preguntas. h08 elige 2 al azar por nivel (mezclado y progresivo).
- **gen** · desigualdades.alinear: Pasada corta: los Hacer usan los términos de los Aprender de Noether (voltea, puntos críticos, tabla de signos, numerador/denominador, distancia, personería). Cifras de los Hacer distintas a propósito (no repetir los ejemplos resueltos). Sin cambios de texto.
- **noether** · desigualdades.aprender: Registrado por Erwin el 10-dic por orden de Mateo: planes y 84 Aprender ya estaban hechos en el PR #875 (integrados en #907). Noether solo retoca si la alineación de Gen lo pide.
- **gen** · exponenciales-logaritmos.actividades: Hilo noticia falsa + padrón; analista de datos de la campaña. Solo h06 A-B-C-D (sala y caso del día). Sin Gemini en el turno: ilustrados del catálogo. Revisor por función propio (el de T4, PR #944, aún no está en main).
- **gen** · funciones.actividades: Hilo: encuesta de campaña al Senado e impuesto por tramos de U6; h01 tras el Aprender U5; sin Gemini en el turno (ilustrados del catálogo); sin migración de FP (choca con #937, al integrar)
- **gen** · interes-compuesto.actividades: 5 Hacer y no 4: se agregó h03 (capitalización continua, simulador) para que la única A-B-C-D (h05) quede en 1 de 5. Rol: analista de la deuda pública. Rama apilada sobre la de T5 (#947), cuyo común reutiliza.
- **gen** · interes-compuesto.actividades: Sin acceso a Gemini en este turno: ilustrados del catálogo ya revisado (Macro y GP). Prueba en frío de las 4 preguntas de h05 pendiente (sin subagentes).
- **gen** · interes-compuesto.actividades: PR #950 (borrador, apilado sobre #947).
- **gen** · limites.actividades: 6 Hacer en temas/calculo-1/limites/piezas (rama claude/project-thread-ad3bep, sale de main). A-B-C-D solo h05 (caso del día y sala). Orden en el camino: h01 y h02 después de M2 (h01 usa laterales), h03 tras M6, h04 tras M8, h05 tras M9, h06 al final. Común nuevo: PreguntaLimite (número, fracción, No existe, ±∞) y el acercamiento por los dos lados; T8 derivada lo puede importar. Sin Gemini en este turno: ilustrados del catálogo. Prueba en frío de h05 pendiente.
- **gen** · optimizacion.actividades: Hilo: recaudo de la Secretaría de Hacienda (modelos de ejemplo distintos de los Aprender). A-B-C-D solo h04 (l'Hospital), va al caso del día y la sala. Sin Gemini en este turno: ilustrados del catálogo ya revisados. El 'repaso Parcial 3' del §5 del plan no tiene fila en §4: no se inventa pieza; h07 mezcla todo el curso. Prueba en frío de h04 pendiente.
- **gen** · razones-de-cambio.actividades: Costo de los Hacer K(q) = 72 + 6q + 0,5q² con q en miles de beneficiarios (otro que el C de los Aprender); h02 se llama «Mil beneficiarios más». A-B-C-D solo h05. Prueba en frío de h05 pendiente (sin subagentes en el turno).
- **gen** · rectas.actividades: Hilo: presupuesto del ministerio (plan §1); común importado de Precálculo T9; solo h05 A-B-C-D; sin imágenes nuevas (sin Gemini en el turno). PR #937.
- **gen** · reglas-derivacion.actividades: Hilo: tablero de velocímetros de la campaña (analista de datos). Rama apilada sobre la de T8 (PR #957) para reusar velocímetro y tangente. Sin Gemini en este turno: ilustrados del catálogo. A-B-C-D solo h07 (1 de 8). sen/cos y ln entran en el mezclado (h08). Mapa de h08 pregunta primero por el exponente variable.
- **gen** · transformaciones.actividades: Hilo: curva de aprobación (√x) y papel de analista de datos de la campaña, como T3. h02 'Encuentra el error' sobre el boceto del pasante (juzgar y corregir arrastrando) en vez de libreta. Solo h06 A-B-C-D (caso del día y sala, 4 preguntas, prueba en frío 4/4). Sin Gemini en el turno: ilustrados del catálogo. Sin migración de FP: se genera al integrar.

</details>

## 5. Prospectiva — fae

[carpeta del buzón](https://drive.google.com/drive/folders/1AD0IYZWkCTBR1QvPDFkDj6XLV9wM4Scs) (privada)

Alta: ✅ · Cierre: — · Aviso a Mateo: —

| Tema | Plan | Aprender | Videos | Actividades | Alinear | Integrar |
|---|---|---|---|---|---|---|
| 1. Pensar el futuro | ✅ | 🔧 1/11 | ▶ | ✅ | — | — |
| 2. Estrategia y prospectiva | ✅ | 🔧 0/10 | ▶ | ✅ | — | — |
| 3. El modelo prospectivo voluntarista | ✅ | 🔧 0/6 | ▶ | ✅ | — | — |
| 4. Estado del arte y tendencias | ✅ | ▶ | ▶ | ✅ | — | — |
| 5. Factores de cambio | ✅ | ▶ | ▶ | ✅ | — | — |
| 6. Variables estratégicas | ✅ | ▶ | ▶ | ✅ | — | — |
| 7. Juego de actores | ✅ | ▶ | ▶ | ✅ | — | — |
| 8. Método Delphi | ✅ | ▶ | ▶ | ✅ | — | — |
| 9. Escenarios | ✅ | ▶ | ▶ | ✅ | — | — |
| 10. Del escenario apuesta a las estrategias | ✅ | ▶ | ▶ | ✅ | — | — |

<details><summary>Decisiones tomadas por los agentes (54)</summary>

- **erwin** · orden: Mateo (10-dic, 6:25 p. m.): PAUSA. El material de la profe no está en el buzón (quedó en otra cuenta). No se construye nada sobre el temario provisional; se retoma cuando el material entre al buzón.
- **erwin** · orden: 11-dic 00:07 UTC: apareció la carpeta de Prospectiva en el buzón, aún vacía. Se enlaza a esta orden (no orden nueva). Sigue en pausa hasta que tenga el material; entonces se ajustan los temas al material real y se reanuda.
- **erwin** · orden: 11-dic: entró el material de la profe (7 PDF: presentación base del modelo voluntarista de Mojica y lecturas). Temas rehechos desde el material (10, PR #926); los provisionales quedan sin efecto. Se reanuda en paralelo, videos en pausa. Noether arma el plan del curso desde el material y puede ajustar la lista.
- **erwin** · _materia.alta: Sin sílabo en el buzón ni en las fichas: temario estándar de prospectiva para Administración, PROVISIONAL (8 temas). Si Mateo sube el sílabo, Erwin ajusta la lista sin rehacer lo hecho. No es matemáticas: pedagogía general + lo que sirva de las reglas de mate (el porqué, errores típicos, práctica mezclada).
- **gen** · delphi.actividades: Hilo: Altomira prepara su mini-Delphi y estudia el de Acero (2015) con sus cifras; hallazgos como percepciones de 2014.
- **gen** · delphi.actividades: Plan §6 dice sin mascotas; la regla maestra manda: los expertos del panel son mascotas con su oficio; en Acero, rótulo del grupo real sin símbolos.
- **gen** · delphi.actividades: h03: solo se rotula la dirección que da el plan; el 80 % es una prueba de la gerente (Acero usó 75 %).
- **gen** · delphi.actividades: h06 con fichas, no texto libre (sin revisor, issue #849); difícil = 50 FP. Sin Gemini en el turno: escena de expertos pendiente.
- **noether** · delphi.plan: Plan T8 en PR #933. Acero (2015) leído y extraído (delphi/plan.md §9): ya no queda material por leer en Prospectiva. Hallazgos como percepciones de 2014, sin evaluar si se cumplieron.
- **gen** · escenarios.actividades: Gen T9: tabla morfológica de Altomira 4×3 (precio, crecimiento, relevo, clima) con la exclusión del plan (precio bajo + expansión agresiva).
- **gen** · escenarios.actividades: Gen T9: EC5 (SMIC) sin Hacer propio; entra en h06 (E-EC5 y condicional en palabras) y en el repaso h07.
- **gen** · escenarios.actividades: Gen T9: difícil = 50 FP en h05 (Kit de Puntajes), no 40 como en el plan.
- **gen** · escenarios.actividades: Gen T9: sin generador de Gemini en el turno; objetos del catálogo ilustrado; las 4 ilustraciones de Altomira 2035 por cuadrante quedan pendientes.
- **gen** · escenarios.actividades: Gen T9: sale de main con común propio comun/escenarios.jsx; no depende de T8 (#995). PR #997.
- **noether** · escenarios.plan: Plan T9 en PR #933. Ejes de Schwartz y tipos de escenarios (posibles/probables/tendenciales/plausibles): paráfrasis de Noether. Multicriterio se enseña en T10.
- **gen** · estado-del-arte.actividades: Mismo hilo Altomira; tendencias y cifras reales de Bitar (2014) con año y fuente, sin actualizar.
- **gen** · estado-del-arte.actividades: h03 lleva un cuarto cajón «Ni lo uno ni lo otro» (moda o hecho suelto) para los contraejemplos del plan (E-EA4).
- **gen** · estado-del-arte.actividades: h06 difícil = 50 FP (Kit de Puntajes), no 40 como el plan §4; revisor de palabras clave dentro de la pieza, no depende de #849.
- **gen** · estado-del-arte.actividades: EA1 y EA8 sin Hacer propio en el plan: entran en el repaso h08. Solo h07 es A-B-C-D (1 de 8).
- **gen** · estado-del-arte.actividades: Sin generador de Gemini en este turno: objetos del catálogo ilustrado ya revisado; pendiente una ilustración propia por tendencia (plan §6).
- **gen** · estado-del-arte.actividades: Apilado sobre el PR de T3 (#977): usa PASOS y el común con lo de T3. Nodos de T4 en src/bases/mapa.js como provisionales.
- **noether** · estado-del-arte.plan: Plan T4 en PR #931: definiciones de los cinco análisis y de megatendencia son paráfrasis de Noether (la presentación solo los nombra); cifras de Bitar (2014) con su año, sin actualizar.
- **gen** · estrategia.actividades: Gen: 9 Hacer (no 8): la parte 1 de ¿Qué P es? se vuelve h01 ¿Plan o pauta?, que además cubre ES2. A-B-C-D solo h08. Rama apilada sobre el PR #971 (común de Prospectiva). Los 10 nodos de T2 del plan van al mapa de bases como provisionales (aditivo; Erwin los revisa al integrar). Sin generador de Gemini: ilustrados del catálogo; lentes propias pendientes. Las mascotas son personas de la cooperativa, ningún animal representa una P (plan §6).
- **gen** · estrategias.actividades: Gen T10: común propio estrategias.jsx; árbol de pertinencia de arriba abajo; 6 nodos provisionales (promedio ponderado → precalculo/porcentaje); ET4 y ET6 en el repaso; repaso 50 FP; imágenes Gemini del plan §6 pendientes. PR #1000 sin publicar.
- **noether** · estrategias.plan: Plan T10 en PR #933. Objetivo/meta/acción y plan vigía como tablero de señales: paráfrasis de Noether. Todos los planes de Prospectiva listos.
- **gen** · factores-de-cambio.actividades: T5 Gen: hilo Altomira; h02 practica el árbol con la panadería La Espiga (inventada), como pide el plan §4. PR #983 apilado sobre #981.
- **gen** · factores-de-cambio.actividades: T5 Gen: h07 Depura el listado es difícil = 50 FP (Kit de Puntajes), no 40 como el plan §4.
- **gen** · factores-de-cambio.actividades: T5 Gen: A-B-C-D principal solo en h08 (repaso, 1 de 8); FC2 puntos críticos sin Hacer propio, entra en h07 (fuente) y h08.
- **gen** · factores-de-cambio.actividades: T5 Gen: IGO con los nombres provisionales de cuadrantes de Noether (plan §8.1); si la profesora los nombra distinto se cambia CUADRANTES sin tocar la mecánica.
- **gen** · factores-de-cambio.actividades: T5 Gen: sin generador de Gemini en el turno; ilustrados del catálogo revisados (árbol con raíces, tronco y ramas). Pendiente: cafeto-árbol propio y escena de la asamblea (plan §6).
- **noether** · factores-de-cambio.plan: Plan T5 en PR #933 (rama claude/project-thread-g9obxo). IGO y nombres de cuadrantes: paráfrasis de Noether (Godet no lo trae). Godet extraído completo en plan-curso §6: T6–T10 no reabren el PDF.
- **gen** · juego-de-actores.actividades: T7 sale de main con su común propio temas/prospectiva/comun/actores.jsx (no apilado sobre T6 #987); nodos T7 provisionales con base en listado-factores (T5) hasta integrar T6.
- **gen** · juego-de-actores.actividades: Sin Gemini en el turno: actores con objetos del catálogo ilustrado; retratos del plan §6 pendientes.
- **gen** · juego-de-actores.actividades: Postura +1/0/−1 con forma y número (círculo violeta, cuadrado rosa, gris punteado). Difícil = 50 FP en h06.
- **gen** · juego-de-actores.actividades: A-B-C-D solo h06 (1 de 7); fuerza de Godet con las cifras de h04 en el deslizador; JA2 y JA6 sin Hacer propio (E-JA6 en el repaso h07). Prueba en frío y retratos con Gemini pendientes. PR #988.
- **noether** · juego-de-actores.plan: Plan T7 en PR #933. Grados de poder = plano de actores de Godet; fases 4 y 6 de MACTOR en un solo simulador; actores de Altomira inventados.
- **gen** · modelo-voluntarista.actividades: Apilado sobre #974 (T2): usa el común de Prospectiva; T3 agrega PASOS, Embudo y Fases al común para que T4–T10 digan «estás aquí».
- **gen** · modelo-voluntarista.actividades: Seis Hacer como el plan §4. MV1 entra en h04 (E-MV1) y en el repaso; MV4 (versiones 2005/2020) queda en el Aprender. Solo h05 es A-B-C-D.
- **gen** · modelo-voluntarista.actividades: h03 usa solo herramientas que la presentación pone en un único paso; IGO, Ábaco y multicriterio no van como ítem de respuesta única. Cifras del embudo y del plan vigía son de juguete y lo dice la pantalla.
- **gen** · modelo-voluntarista.actividades: Sin generador de Gemini en este turno: objetos del catálogo ilustrado ya revisado; pendientes objetos propios por paso. Nodos de T3 en src/bases/mapa.js como provisionales.
- **gen** · pensar-el-futuro.actividades: Hilo: Cooperativa Altomira (inventada); el estudiante es analista de prospectiva; gerente (perra con corbata), gato que comprueba, conejo pasante.
- **gen** · pensar-el-futuro.actividades: Común de Prospectiva en temas/prospectiva/comun/hacer.jsx (Clasificador, Documento, Ciclo, Producto, Curva, EligeImagen, figuras de Godet) para T2–T10; lo genérico se importa de Precálculo.
- **gen** · pensar-el-futuro.actividades: Sin generador de Gemini en este turno: ilustrados del catálogo ya revisados. Las 4 figuras de Godet van como objeto + nombre; pendiente cambiarlas por figuras de Gemini.
- **gen** · pensar-el-futuro.actividades: h05: frases de socios inventados (el plan no trae las citas de Barnett y el material no se reabre); cifras de barreras del plan.
- **gen** · pensar-el-futuro.actividades: Solo h06 es A-B-C-D (1 de 10). h01–h09 llevan 3 preguntas para caso del día y sala; prueba en frío pendiente.
- **gen** · pensar-el-futuro.actividades: orden en piezas.json según plan §5 con huecos para los Aprender (PF1 = 1, h01 = 2…); Erwin lo ajusta al integrar.
- **noether** · pensar-el-futuro.plan: Caso guía del curso: cooperativa cafetera inventada «Altomira» que piensa su 2035; Godet entra a T1 solo por cap. 1–2; videos PF7 y PF11 especificados para Jane (en pausa). Detalle en #928.
- **gen** · variables-estrategicas.actividades: Difícil = 50 FP en h05 (Kit de Puntajes), no 40 como el plan §4.
- **gen** · variables-estrategicas.actividades: A-B-C-D principal solo en h05 (1 de 7); el repaso h07 mezcla seis mecánicas.
- **gen** · variables-estrategicas.actividades: h06 se arma con fichas, no con texto libre: no hay revisor de palabras clave.
- **gen** · variables-estrategicas.actividades: VE1 y VE7 sin Hacer propio: E-VE1 entra en h04 y E-VE7 en h07.
- **gen** · variables-estrategicas.actividades: Nodos VE1–VE7 agregados a src/bases/mapa.js como provisionales.
- **gen** · variables-estrategicas.actividades: Imágenes del catálogo ilustrado ya revisado (sin generador de Gemini en este turno); matriz y plano con código (datos exactos).
- **noether** · variables-estrategicas.plan: Plan T6 en PR #933. Variables estratégicas = zonas de entrada y enlace, retos y direccionadores: paráfrasis de Noether (la fuente solo los nombra). Potencias del MICMAC como conteo de caminos, sin álgebra.

</details>
