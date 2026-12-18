/*
 * ═══════════════════════════════════════════════════════════════════════════
 * LAS PREGUNTAS DE LA COMPETENCIA Y DEL CASO DEL DÍA, ESCRITAS PARA LEERSE
 * SOLAS (Gen, orden de Mateo del 9-dic-2026: «no entendí ni la situación ni
 * las preguntas»). Reglas: orquestador/conocimiento/preguntas-claras.md.
 *
 * POR QUÉ HACE FALTA ESTA CAPA. La sala y el caso del día toman las tarjetas
 * de las Hacer (banco-salas.js), pero la consigna de una Hacer está escrita
 * para su visual: «Pon cada baldosa en el nivel…», «Cuelga cada riesgo en el
 * brazo…», «La gráfica está en pantalla». En la sala no hay baldosas, ni
 * brazos, ni gráfica: solo texto. Aquí cada actividad dice, sin su visual,
 * quién eres, qué pasó, los datos y UNA pregunta con un verbo claro.
 *
 * SOLO TEXTO. Las claves (actividad:paso), los ids de las opciones, la
 * correcta y los puntajes no cambian. Lo que no se puede preguntar sin el
 * visual, o que deja de ser del tema sin la historia, sale del banco de la
 * sala (`fuera`), nunca de la Hacer ni de los datos de nadie.
 *
 * Forma de cada actividad (todo opcional):
 *   papel      quién eres                         (reemplaza el de la Hacer)
 *   caso       qué pasó y los datos (≤30 palabras, completo)
 *   pregunta   texto, o { _: por defecto, «consigna original»: nueva }
 *   opciones   { id: texto } para toda la actividad
 *   tarjetas   { paso: texto | { enunciado, caso, pregunta, opciones, subtema } }
 *   subtemas   { idCorrecta: nombre } cuando la Hacer etiquetó mal el subtema
 *   fuera      [pasos] que no se pueden preguntar solos
 * ═══════════════════════════════════════════════════════════════════════════
 */

export const CLARAS = {
  /* ═════════════════════════ MACROECONOMÍA ═════════════════════════ */

  "da26-h1-llena-carrito": {
    papel: "Trabajas en el DANE y sumas el gasto del país.",
    caso: "Llegan los recibos del mes. Cada compra entra en un componente de la demanda agregada: C, I, G o XN.",
    pregunta: "¿En qué componente de la demanda agregada va esta compra?",
    opciones: { XN: "Exportaciones netas (exportaciones menos importaciones)" },
  },
  "da26-h3-gira-o-sube": {
    papel: "Eres analista de demanda agregada del Banco de la República.",
    caso: "La recta de la demanda agregada muestra cuánto se gasta en la economía para cada nivel de ingreso. Llega una noticia.",
    pregunta: "¿Qué le pasa a la recta de la demanda agregada?",
  },
  "pe26-h1-seis-cajones": {
    papel: "Trabajas en el DNP y ordenas el plan contra la inflación.",
    caso: "Toda política tiene seis ámbitos: problema, objetivo, estrategia, instrumento, medida y meta. Te llegan frases sueltas del plan.",
    pregunta: "¿A qué ámbito de la política pertenece esta frase?",
    opciones: { estrategia: "Estrategia" },
    tarjetas: { e26: "Colombia tiene déficit comercial: importa más de lo que exporta." },
  },
  "pe26-h3-cables": {
    papel: "Eres asesor del Departamento Nacional de Planeación.",
    caso: "El Estado tiene cuatro ramas de política económica: fiscal, monetaria, cambiaria y comercial. Cada instrumento lo maneja una sola.",
    pregunta: "¿Qué rama de la política maneja este instrumento?",
  },
  "pf26-h1-moneda": {
    papel: "Eres analista del Ministerio de Hacienda.",
    caso: "Revisas lo que pagan los ciudadanos al Estado. Cada pago es un tributo: un impuesto, una tasa o una contribución.",
    pregunta: "¿Qué clase de tributo es este pago?",
  },
  "pf26-h2-cajero": {
    papel: "Eres analista de impuestos de la DIAN.",
    caso: "Clasificas los impuestos que se cobran en Colombia. Cada uno es un impuesto directo o un impuesto indirecto.",
    pregunta: "¿Este impuesto es directo o indirecto?",
    opciones: { directo: "Directo", indirecto: "Indirecto" },
  },
  "pf26-h4-expande": {
    papel: "Eres asesor del ministro de Hacienda.",
    caso: "El Gobierno estudia una medida de política fiscal. Antes de aprobarla quiere saber cómo mueve la demanda agregada.",
    pregunta: "¿Esta medida fiscal es expansiva o contraccionista?",
    opciones: { expansiva: "Expansiva: sube la demanda agregada", contraccionista: "Contraccionista: baja la demanda agregada" },
  },
  "pm26-h1-entra-sale": {
    papel: "Eres analista del Banco de la República.",
    caso: "La base monetaria son los billetes y monedas en circulación más las reservas de los bancos en el BanRep. Llega una operación.",
    pregunta: "¿Qué le pasa a la base monetaria?",
  },
  "pm26-h3-cajas": {
    papel: "Eres analista de agregados monetarios del BanRep.",
    caso: "Los agregados monetarios se van ampliando: M1 está dentro de M2, y M2 dentro de M3. La base monetaria se mide aparte.",
    pregunta: "¿Cuál es el agregado más pequeño que incluye esto?",
    opciones: { no: "No entra en ningún agregado" },
  },
  "pm26-h4-mueve-tasa": {
    papel: "Eres analista del mercado de dinero del BanRep.",
    caso: "En el mercado de dinero, la oferta de dinero y la demanda de dinero fijan la tasa de interés. Llega una noticia.",
    pregunta: "¿Qué pasa con la tasa de interés?",
  },
  "pc26-h2-empuja-curva": {
    papel: "Eres analista del mercado cambiario del BanRep.",
    caso: "En el mercado cambiario, la oferta y la demanda de dólares fijan el tipo de cambio. Llega una noticia que mueve una curva.",
    pregunta: "¿Qué pasa en el mercado de dólares?",
  },
  "pc26-h4-a-quien-sirve": {
    papel: "Asesoras a dos empresas colombianas.",
    caso: "Una empresa exporta flores y cobra en dólares. La otra importa celulares y paga en dólares. Llega una noticia sobre el dólar o los precios.",
    pregunta: "¿A cuál de las dos empresas le conviene la noticia?",
  },
  "pc26-h6-correa": {
    papel: "Eres analista de regímenes cambiarios.",
    caso: "Cada país maneja su tipo de cambio con un régimen cambiario: fijo, banda, gota a gota o flexible. Lees cómo lo hace uno.",
    pregunta: "¿Qué régimen cambiario describe la frase?",
  },

  /* ═════════════════════════ LOGÍSTICA ═════════════════════════ */

  "log26-pla-h01-relojes": {
    papel: "Eres planeador(a) de operaciones de una fábrica de techos.",
    caso: "Hoy es enero. Te llegan decisiones de todos los tamaños, y cada una pertenece a un horizonte de planeación: largo, mediano o corto plazo.",
    pregunta: "¿A qué horizonte de planeación pertenece esta decisión?",
  },
  "log26-pla-h02-palancas": {
    papel: "Eres planeador(a) de operaciones de una fábrica de techos.",
    caso: "En mayo se venden 1.500 rollos y en febrero solo 700. Para equilibrar hay alternativas de capacidad y alternativas de demanda.",
    pregunta: "¿Esta idea es una alternativa de capacidad o de demanda?",
    opciones: { capacidad: "Alternativa de capacidad", demanda: "Alternativa de demanda" },
  },
  "log26-pla-h03-estrategias": {
    papel: "Eres planeador(a) de operaciones de una fábrica de techos.",
    caso: "La gerente de planta te pasa planes de producción para el semestre. Cada uno sigue una estrategia de planeación agregada.",
    pregunta: "¿Qué estrategia de planeación agregada sigue este plan?",
    opciones: { persecucion: "Persecución", nivelacion: "Nivelación", mixta: "Mixta" },
    tarjetas: {
      "pla-h03-02": "Contratar en abril y mayo y despedir en junio, para producir cada mes lo que se vende.",
      "pla-h03-07": "Combinar dos alternativas a la vez: tiempo extra y subcontratación.",
    },
  },
  "log26-pro-h01-horizonte": {
    papel: "Eres analista de demanda de una marca de cafeteras.",
    caso: "Las áreas de la empresa te piden pronósticos. Unas miran la próxima semana y un solo artículo; otras, varios años y todo junto.",
    pregunta: "¿Este pronóstico es táctico o estratégico?",
    tarjetas: { "pro-h01-06": "Dónde abrir un nuevo centro de distribución en los próximos años." },
  },
  "log26-pro-h02-componentes": {
    papel: "Eres analista de demanda de una marca de cafeteras.",
    caso: "Revisas dos años de ventas semanales. El equipo de ventas te deja notas sobre lo que ve en los datos.",
    pregunta: "¿Qué componente de la demanda describe la nota?",
  },
  "log26-pro-h09-que-metodo": {
    papel: "Eres analista de demanda de una marca de cafeteras.",
    caso: "Probaste cuatro métodos de pronóstico en cinco centros de distribución. Para cada uno calculaste la desviación media absoluta (DMA).",
    tarjetas: {
      "pro-h09-01": { enunciado: "DMA en Atlanta: PMS de 5 = 11,17 · PMS de 3 = 11,44 · SE α 0,2 = 10,76 · SE α 0,4 = 11,87.", pregunta: "¿Qué método recomiendas para Atlanta?" },
      "pro-h09-02": { enunciado: "DMA en Dallas: con SE α 0,2 da 10,24; con SE α 0,4 da 9,52.", pregunta: "Según el DMA, ¿qué le conviene al pronóstico de Dallas?", opciones: { rapido: "Reaccionar más rápido (α más alto)", lento: "Suavizar más (α más bajo)" } },
      "pro-h09-03": { enunciado: "En Los Ángeles, el PMS de 5 tiene una señal de rastreo de +2,12 (error = real menos pronóstico).", pregunta: "¿Qué indica esa señal de rastreo positiva?", opciones: { corto: "La demanda real suele superar el pronóstico", largo: "El pronóstico suele superar la demanda real", nada: "El pronóstico no tiene error" } },
      "pro-h09-04": { enunciado: "Chicago tiene el DMA más alto de los cinco centros con los cuatro métodos.", pregunta: "¿Qué explica el DMA tan alto de Chicago?", opciones: { irregular: "Su demanda varía más de semana a semana", mal: "Se aplicaron mal las fórmulas en Chicago" } },
    },
  },
  "log26-pro-h11-cualitativas": {
    papel: "Eres analista de demanda de una marca de cafeteras.",
    caso: "La marca lanza una cafetera nueva y no hay historia de ventas. Pronostica con técnicas cualitativas o con colaboración entre empresas.",
    pregunta: "¿Qué técnica de pronóstico están usando?",
  },
  "log26-inv-h01-tipos": {
    papel: "Eres jefe(a) de inventarios de una fábrica de cafeteras.",
    caso: "Recorres la cadena de una marca de cafeteras, de su planta a la bodega del distribuidor. Cada cosa guardada es uno de los cuatro tipos de inventario.",
    pregunta: "¿Qué tipo de inventario es esto?",
    opciones: { mro: "MRO (mantenimiento, reparación y operación)" },
  },
  "log26-inv-h02-abc": {
    papel: "Eres jefe(a) de inventarios de Silicon Chips.",
    caso: "Ordenaste los 10 artículos de Silicon Chips por dinero. Los puestos 1 y 2 suman 72 %; del 3 al 5, cerca de 23 %; del 6 al 10, cerca de 5 %.",
    pregunta: "¿Qué clase del análisis ABC le corresponde?",
    opciones: { A: "Clase A", B: "Clase B", C: "Clase C" },
    tarjetas: {
      "inv-h02-c0": "Puesto 1 · artículo #10286 · 38,8 % del dinero.",
      "inv-h02-c1": "Puesto 2 · artículo #11526 · 33,2 % del dinero.",
      "inv-h02-c2": "Puesto 3 · artículo #12760 · 11,4 % del dinero.",
      "inv-h02-c3": "Puesto 4 · artículo #10867 · 6,5 % del dinero.",
      "inv-h02-c4": "Puesto 5 · artículo #10500 · 5,4 % del dinero.",
      "inv-h02-c5": "Puesto 6 · artículo #12572 · 3,7 % del dinero.",
      "inv-h02-c6": "Puesto 7 · artículo #14075 · 0,5 % del dinero.",
      "inv-h02-c7": "Puesto 8 · artículo #01036 · 0,4 % del dinero.",
      "inv-h02-c8": "Puesto 9 · artículo #01307 · 0,2 % del dinero.",
      "inv-h02-c9": "Puesto 10 · artículo #10572 · 0,1 % del dinero.",
    },
  },
  "log26-inv-h05-robusto": {
    papel: "Eres jefe(a) de inventarios de Sharp.",
    caso: "Calculaste la EOQ con una demanda de 1.000 y pediste de a 200. La demanda real fue 1.500, y con ella la Q* correcta era 244,9.",
    tarjetas: {
      "inv-h05-02": { enunciado: "Pedir de a 200 cuesta $125 al año; con la Q* correcta costaría $122,47.", pregunta: "¿Qué tanto encareció el error pedir de a 200?", opciones: { poco: "Poco: cerca de 2 % más", mucho: "Mucho: cerca de 50 % más" } },
    },
  },
  "log26-inv-h12-q-p": {
    papel: "Eres jefe(a) de inventarios de una distribuidora.",
    caso: "Una bodega pide cuando el saldo baja al punto de reorden. La otra revisa cada dos semanas y pide hasta una meta.",
    pregunta: "¿Esto es del sistema Q o del sistema P?",
  },
  "log26-rep-h01-caso-completo": {
    papel: "Eres analista de logística de una marca de cafeteras.",
    caso: "Revisas el pronóstico y el inventario del trimestre.",
    tarjetas: {
      "rep-h01-02": { enunciado: "Seis meses seguidos la venta superó al pronóstico. La señal de rastreo es +5,2.", pregunta: "¿Qué haces con el método de pronóstico?", opciones: { revisar: "Revisarlo: se queda corto una y otra vez", seguir: "Dejarlo igual: ese error es normal", bajar: "Bajarlo: está pronosticando de más" } },
      "rep-h01-abc": { enunciado: "En la bodega, las cafeteras son el 10 % de los artículos y el 70 % del dinero.", pregunta: "¿Qué clase del análisis ABC son las cafeteras?" },
    },
  },
  "log26-rep-h02-herramientas": {
    papel: "Eres analista de logística de una marca de cafeteras.",
    caso: "Las áreas de la empresa te mandan pedidos. Cada pedido se resuelve con una herramienta del curso.",
    pregunta: "¿Qué herramienta del curso resuelve este pedido?",
    subtemas: {
      pms: "Promedio móvil simple y ponderado",
      se: "Suavizamiento exponencial (y con tendencia)",
      reg: "Regresión lineal y estacionalidad",
      plan: "Persecución, nivelación y estrategia mixta",
      eoq: "Cantidad económica a ordenar (EOQ)",
      seg: "Inventario de seguridad y nivel de servicio",
    },
  },
  /* ═════════════════ FORMULACIÓN Y DESARROLLO DE PROYECTOS (1) ═════════════════
     Altamira es una empresa de café de Manizales: es el hilo de todas las Hacer. */

  "gp26-fun-h01-bandeja": {
    papel: "Eres director(a) de proyectos en Altamira, una empresa de café.",
    caso: "Es lunes y llegan encargos a la gerencia. Unos son proyectos (tienen inicio y fin) y otros son operaciones (se repiten).",
    pregunta: "¿Este encargo es un proyecto o una operación?",
  },
  "gp26-fun-h02-reloj": {
    papel: "Diriges el proyecto de la app de pedidos de Altamira.",
    caso: "Llevas meses en el proyecto de la app. Cada semana pasa algo nuevo.",
    pregunta: "Con esto, ¿el proyecto termina o sigue?",
    tarjetas: {
      "h02-09": { enunciado: "El proyecto de la app cerró y la app quedó funcionando.", pregunta: "¿Qué pasa con la app que entregó el proyecto?", opciones: { desaparece: "Desaparece con el proyecto", "sigue-en-uso": "Sigue en uso" } },
    },
  },
  "gp26-fun-h03-sellos": {
    papel: "Asesoras a la patrocinadora de Altamira, una empresa de café.",
    caso: "La patrocinadora revisa propuestas de proyecto. Quiere saber qué motivó cada una.",
    pregunta: "¿Qué motivó esta propuesta de proyecto?",
  },
  "gp26-fun-h04-puente": {
    papel: "Diriges el proyecto de la tienda de Altamira en Medellín.",
    caso: "Hoy Altamira vende solo en Manizales. El proyecto de la tienda en Medellín la lleva a un estado futuro: vender también allá.",
    pregunta: { _: "¿Esta acción es parte del proyecto de la tienda?", "¿Beneficio tangible o intangible?": "¿Este beneficio de la tienda es tangible o intangible?" },
    opciones: { puente: "Sí: es del proyecto", fuera: "No: es de la operación diaria" },
  },
  "gp26-fun-h05-portafolio": {
    papel: "Eres director(a) de proyectos en Altamira y preparas un informe para la junta.",
    caso: "Altamira tiene un programa, «Expansión a la costa», varios proyectos sueltos y sus operaciones de cada día.",
    pregunta: {
      _: "¿Dónde va esta iniciativa de Altamira?",
      "¿Tiene razón?": "¿Tiene razón el miembro de la junta?",
      "Arrastra cada frase al nivel que la cumple.": "¿Qué nivel de la dirección cumple esta frase?",
      "¿Cómo se llama eso?": "¿Cómo se llama ese tipo de proyecto?",
      "¿A quién entrega el proyecto la tienda?": "Al terminar, ¿a quién entrega el proyecto la tienda?",
    },
    casos: { "¿A quién entrega el proyecto la tienda?": "El proyecto de la tienda de Cartagena terminó y la tienda abrió. Ahora debe funcionar todos los días." },
  },
  "gp26-fun-h07-puerta": {
    papel: "Diriges el proyecto de la tienda de Medellín.",
    caso: "El proyecto va por fases: viabilidad, diseño, construcción y puesta en marcha. Al final de cada una hay un punto de revisión de fase.",
    pregunta: "¿Qué decides en este punto de revisión de fase?",
  },
  "gp26-fun-h08-calendario": {
    papel: "Diriges el proyecto de la tienda de Medellín.",
    caso: "Revisas las acciones del proyecto. Cada una pertenece a uno de los cinco grupos de procesos de la dirección de proyectos.",
    pregunta: { _: "¿A qué grupo de procesos pertenece esta acción?", "Lleva cada proceso a su frecuencia.": "¿Con qué frecuencia se hace este proceso?" },
    casos: { "Lleva cada proceso a su frecuencia.": "Los procesos no se repiten igual: unos se hacen una vez, otros cuando se necesitan y otros todo el tiempo del proyecto." },
  },
  "gp26-fun-h10-cafetera": {
    papel: "Diriges la obra de la tienda de Medellín.",
    caso: "La obra produce números todo el día. Preparas el reporte del viernes para la patrocinadora, que solo quiere lo que le sirve para decidir.",
    pregunta: "¿Esto es dato, información o informe de desempeño?",
  },
  "gp26-fun-h11-caso-puente": {
    papel: "Ayudas a la patrocinadora de Altamira a armar un caso de negocio.",
    caso: "Al puente de la finca le salieron grietas, y por ahí pasan los camiones del café. Un criterio requerido «debe» cumplirse; uno deseable «sería bueno»; uno opcional no es fundamental.",
    pregunta: { _: "¿Este criterio es requerido, deseable u opcional?", "Etiqueta cada opción del caso de negocio.": "¿Qué tipo de opción del caso de negocio es esta?" },
    casos: { "Etiqueta cada opción del caso de negocio.": "Al puente de la finca le salieron grietas. Lo requerido: soportar camiones de 10 toneladas y estar listo antes de la cosecha. El caso de negocio compara opciones." },
    tarjetas: { "h11-06": "Pintarlo con los colores de la marca, si sobra plata." },
  },
  "gp26-fun-h12-balanzas": {
    papel: "Presentas el cierre del proyecto de la app ante la junta de Altamira.",
    caso: "La app se entregó a tiempo, sin pasarse del presupuesto y con todo lo pedido. Pero casi nadie la usa.",
    pregunta: { _: "¿Este dato mide el éxito del proyecto o del negocio?", "Separa las medidas financieras de las otras.": "¿Es una medida financiera o no financiera?" },
  },
  "gp26-fun-h15-control": {
    papel: "Diriges el proyecto de la bodega de Altamira en Santa Marta.",
    caso: "Antes de planificar la bodega revisas qué te ayuda y qué te limita: factores ambientales de la empresa (EEF) y activos de los procesos (OPA).",
    pregunta: { _: "¿Es un factor ambiental (EEF) o un activo (OPA)?", "¿Tu equipo puede actualizarlo durante el proyecto?": "¿Tu equipo puede actualizar este activo durante el proyecto?" },
    opciones: { eef: "Factor ambiental de la empresa (EEF)", opa: "Activo de los procesos de la organización (OPA)" },
  },
  "gp26-fun-h16-nudos": {
    papel: "Diriges el proyecto de la bodega de Altamira en Santa Marta.",
    caso: "En la bodega las órdenes se cruzan y el equipo anda confundido. Buscas qué principio de gestión se está rompiendo.",
    pregunta: { _: "¿Qué principio de gestión se rompe aquí?", "¿Mejora toda Altamira?": "¿Optimizar así su área mejora a toda Altamira?" },
    casos: { "¿Mejora toda Altamira?": "En la bodega, cada área busca su mejor resultado. Tú miras si eso le sirve a la empresa completa." },
    tarjetas: {
      "h16-01": "Un auxiliar recibe órdenes tuyas y del gerente funcional, y se contradicen.",
      "h16-07": { opciones: { si: "Sí: si cada área mejora, mejora la empresa", no: "No necesariamente: puede perjudicar a la empresa" } },
    },
  },
  "gp26-fun-h18-pmo": {
    papel: "Eres director(a) de proyectos en Altamira y asesoras a empresas aliadas.",
    caso: "Tres empresas aliadas quieren crear su oficina de dirección de proyectos (PMO). Cada una necesita un nivel de control distinto.",
    pregunta: "¿Qué tipo de PMO necesita esta empresa?",
  },
  "gp26-fun-c03-h01-orquesta": {
    papel: "Diriges el proyecto de la tienda de Altamira en Medellín.",
    caso: "La guía del PMBOK compara al director del proyecto con el director de una orquesta. Tú comparas tu trabajo con el de la orquesta de la inauguración.",
    pregunta: { _: "¿Qué parte del proyecto equivale a esto de la orquesta?", "Lleva cada tarea a quien le corresponde.": "¿A quién le corresponde esta tarea?" },
    casos: { "Lleva cada tarea a quien le corresponde.": "En Altamira hay tres cargos: el director del proyecto (la tienda nueva), el gerente funcional (un área fija, como compras) y el gerente de operaciones (el negocio de cada día)." },
  },
  "gp26-fun-c03-h02-tranvia": {
    papel: "Diriges el proyecto de la tienda de Altamira en Medellín.",
    caso: "Tu esfera de influencia tiene cinco ámbitos: proyecto, organización, industria, disciplina profesional y disciplinas relacionadas.",
    pregunta: {
      _: "¿En qué ámbito de tu esfera de influencia está esta tarea?",
      "¿Qué red te ayuda más a sortear la burocracia?": "¿Qué red te ayuda más a destrabar el trámite?",
      "¿Hubo consenso?": "¿Hubo consenso en el equipo?",
    },
    casos: {
      "¿Qué red te ayuda más a sortear la burocracia?": "La alcaldía frena el permiso de la tienda por un trámite. Tienes dos tipos de redes: las formales (los canales oficiales) y las informales (tus contactos).",
      "¿Hubo consenso?": "Tomaste una decisión sobre el horario de la obra y le pediste su opinión al equipo.",
    },
    tarjetas: {
      "c3h02-10": "En un congreso de mercadeo, explicarles a esos profesionales por qué conviene trabajar por proyectos.",
      "c3h02-11": "En un foro de contadores, mostrarles cómo dirigir por proyectos mejora la calidad.",
      "c3h02-12": "Hacer un curso de gestión de la configuración, una técnica de la dirección de proyectos.",
    },
  },
  "gp26-fun-c03-h03-taburete": {
    papel: "Ayudas a la junta de Altamira a elegir director(a) para una tienda.",
    caso: "La junta mide a cada candidato con el triángulo de talentos del PMI: dirección técnica, liderazgo y gestión estratégica y de negocios.",
    pregunta: "¿Qué lado del triángulo de talentos fortalece esta conducta?",
  },
  "gp26-fun-c03-h05-moneda": {
    papel: "Diriges el proyecto de la tienda de Medellín.",
    caso: "La patrocinadora dice que en la tienda faltan líderes y sobran gestores. Liderazgo y gestión no son lo mismo.",
    pregunta: { _: "¿Esta frase describe gestión o liderazgo?", "Lleva cada definición a su cara de la moneda.": "¿Esta definición es de gestión o de liderazgo?", "¿Qué cara domina al resolver la máquina hoy?": "Para resolver esto hoy, ¿domina la gestión o el liderazgo?" },
  },
  "gp26-fun-c03-h06-comandas": {
    papel: "Diriges al equipo de la obra de la tienda de Medellín.",
    caso: "Cada mañana le dices al equipo cómo vas a dirigir el día. Cada mensaje muestra un estilo de liderazgo.",
    pregunta: { _: "¿Qué estilo de liderazgo muestra este mensaje?", "¿Qué factor te hizo cambiar de estilo hoy?": "¿Qué factor te hizo cambiar de estilo hoy?" },
    casos: { "¿Qué factor te hizo cambiar de estilo hoy?": "Hoy dirigiste distinto que ayer. El estilo de liderazgo cambia por factores del líder, del equipo, de la organización o del entorno." },
  },
  "gp26-fun-c03-h07-mosaico": {
    papel: "Diriges el proyecto de la tienda de Medellín y respondes por integrarlo todo.",
    caso: "Integras obra, baristas, permisos y proveedores. La guía describe la integración en tres niveles: proceso, cognitivo y contextual.",
    pregunta: {
      _: "¿En qué nivel de integración ocurre esto?",
      "Lleva cada tarea al lado de tu doble rol.": "¿Esta tarea la haces con la patrocinadora o con el equipo?",
      "¿Cómo lo corriges con la guía?": "¿Cómo corriges esa frase según la guía del PMBOK?",
      "¿Qué dimensión de la complejidad aparece aquí?": "¿Qué dimensión de la complejidad aparece aquí?",
    },
    casos: {
      "¿Qué dimensión de la complejidad aparece aquí?": "La tienda tiene complejidad. La guía la divide en tres dimensiones: comportamiento del sistema, comportamiento humano y ambigüedad.",
      "¿Cómo lo corriges con la guía?": "Un practicante revisa el proyecto. La guía del PMBOK habla de la complejidad de una forma precisa, y él no la usó.",
      "Lleva cada tarea al lado de tu doble rol.": "Como director tienes un doble rol: hacia arriba trabajas con la patrocinadora; hacia abajo, con el equipo.",
    },
    tarjetas: { "c3h07-04": "Con tu experiencia, eliges el enfoque de dirección que le sirve a esta tienda." },
  },
  "gp26-ini-c04-h01-acta": {
    opciones: { ambos: "La patrocinadora y el director", patrocinadora: "Solo la patrocinadora" },
    papel: "Te asignan como director(a) del proyecto de la tienda de Barranquilla.",
    caso: "La junta aprobó el caso de negocio de la tienda. Falta el acta de constitución, el documento que autoriza el proyecto.",
    pregunta: { _: "¿Quién hace esto con el acta de constitución?", "¿Tiene razón?": "¿Tiene razón el gerente de compras?" },
  },
  "gp26-ini-c04-h02-expositor": {
    casos: { "¿Qué le respondes?": "El caso de negocio es de la patrocinadora. Tú, como director, puedes revisarlo y recomendar cambios." },
    papel: "Diriges el proyecto de la tienda de Barranquilla.",
    caso: "Preparas el acta de constitución de la tienda y necesitas reunir información y acuerdos con distintas personas.",
    pregunta: { _: "¿Qué técnica estás usando?", "¿Qué le respondes?": "¿Qué le respondes a la patrocinadora?" },
  },
  "gp26-pla-c04-h03-portaplanos": {
    casos: { "¿Cuándo es la reunión de lanzamiento?": "Barranquilla es un proyecto grande: el equipo de obra llega después de terminar la planificación." },
    papel: "Diriges el proyecto de la tienda de Barranquilla.",
    caso: "El acta está aprobada. Ahora armas el plan para la dirección del proyecto y separas lo que no es plan: los documentos del proyecto.",
    pregunta: { _: "¿Va en el plan para la dirección o en los documentos?", "¿Cómo se cambia el plan ahora?": "¿Cómo se cambia ahora el plan para la dirección?", "¿Cuándo es la reunión de lanzamiento?": "En este proyecto, ¿cuándo es la reunión de lanzamiento?" },
    opciones: { plan: "Plan para la dirección del proyecto", documentos: "Documentos del proyecto" },
  },
  "gp26-eje-c04-h04-carretillas": {
    papel: "Diriges la obra de la tienda de Barranquilla.",
    caso: "La obra arrancó y cada día llegan solicitudes de cambio. Cada una es de uno de cuatro tipos.",
    pregunta: { _: "¿Qué tipo de solicitud de cambio es esta?", "¿Puede pedir un cambio?": "¿Puede el vecino pedir un cambio?" },
  },
  "gp26-eje-c04-h05-bitacora": {
    papel: "Diriges la obra de la tienda de Barranquilla.",
    caso: "El practicante anotó todo lo que pasa en la obra en una sola página. Tú pasas cada nota a donde corresponde.",
    pregunta: "¿Dónde se registra esta nota?",
  },
  "gp26-eje-c04-h06-recetario": {
    papel: "Diriges la tienda de Barranquilla y gestionas el conocimiento del proyecto.",
    caso: "La barista principal de Manizales viene dos semanas a Barranquilla. Sabe muchas cosas, y no todas están escritas.",
    pregunta: {
      _: "¿Este conocimiento es explícito o tácito?",
      "¿Con qué herramienta se comparte mejor esto?": "¿Qué tipo de herramienta sirve mejor para compartir esto?",
      "¿Verdadero o falso para la guía?": "Según la guía del PMBOK, ¿es verdadero o falso?",
    },
    opciones: { explicito: "Explícito (se puede escribir)", tacito: "Tácito (está en la experiencia)", conocimiento: "Gestión del conocimiento", informacion: "Gestión de la información" },
  },
  "gp26-moc-c04-h07-camara": {
    tarjetas: {
      "c4h07-10": "Mapa de calor de las zonas con más atraso.",
      "c4h07-11": "Histograma de los defectos de pintura, para decidir qué corregir.",
      "c4h07-12": "Estado de la obra con el pronóstico de la apertura.",
    },
    papel: "Diriges la obra de la tienda de Barranquilla.",
    caso: "Es viernes. La patrocinadora te hace preguntas sobre la obra, y cada una se responde con una técnica de análisis de datos.",
    pregunta: { _: "¿Qué técnica de análisis responde esta pregunta?", "¿Esto sirve como informe de desempeño para decidir?": "¿Esto es un informe de desempeño del trabajo?" },
    opciones: { informe: "Sí, es un informe de desempeño", dato: "No: es un dato de desempeño", otro: "No: es otro documento" },
  },
  "gp26-moc-c04-h08-turnero": {
    tarjetas: {
      "c4h08-t1": { opciones: { registrar: "Pido que lo registre por escrito", ya: "Lo cambio ya, sin papeles", ignoro: "No hago nada con el pedido" } },
      "c4h08-t2": { opciones: { impacto: "Su impacto en costo, fechas y riesgos", firma: "Solo la firma de la patrocinadora", nada: "Nada más que el pedido de palabra" } },
      "c4h08-t3": { opciones: { ccb: "El CCB, con la patrocinadora", tu: "Tú solo, como director", contratista: "El contratista de la obra" } },
      "c4h08-t5": { enunciado: "El CCB aprobó la ampliación del local. Ahora hay que construirla." },
      "c4h08-t6": { opciones: { igual: "Quedan igual: el pasado no cambia", recalculan: "Se recalculan con la nueva línea base" } },
      "c4h08-t7": { opciones: { comunicar: "Se avisa al gerente y se anota en el registro", archivar: "Se archiva sin avisarle a nadie" } },
    },
    papel: "Diriges el proyecto de la tienda y respondes por el control de cambios.",
    caso: "Las solicitudes de cambio pasan por el control integrado de cambios. El comité de control de cambios (CCB) se reúne los martes.",
    pregunta: {
      "¿Qué haces con un pedido verbal?": "¿Qué haces con este pedido verbal?",
      "¿Qué debe traer la solicitud?": "¿Qué debe traer la solicitud de cambio?",
      "¿Quién la aprueba?": "¿Quién aprueba este cambio?",
      "Decide por mayoría y luego por pluralidad.": "¿Qué sale de la votación por mayoría y por pluralidad?",
      "¿En qué proceso se hace la ampliación?": "¿En qué proceso se ejecuta la ampliación aprobada?",
      "¿Y ahora?": "¿Qué se hace con un cambio rechazado?",
    },
  },
  "gp26-cie-c04-h09-breakers": {
    papel: "Diriges el cierre del proyecto de la tienda de Barranquilla.",
    caso: "La tienda abrió y el área de operaciones de la costa la recibió. Antes de irte debes cerrar el proyecto.",
    pregunta: { _: "¿Esta tarea es parte del cierre del proyecto?", "Arma el informe final con lo que debe llevar.": "¿Esto va en el informe final del proyecto?", "¿Qué exige el cierre de ese proyecto?": "¿Qué exige cerrar un proyecto cancelado?" },
    opciones: { cierre: "Sí, es de cierre", "no-cierre": "No es de cierre" },
  },
  "gp26-pla-c05-h01-teatro": {
    papel: "Diriges el proyecto de la versión 2 de la app de Altamira.",
    caso: "La versión 2 de la app traerá pedidos por WhatsApp, pago con tarjeta, puntos y seguimiento del domicilio. Separas el alcance del producto del alcance del proyecto.",
    pregunta: "¿Es alcance del producto o alcance del proyecto?",
    opciones: { producto: "Alcance del producto", proyecto: "Alcance del proyecto" },
  },
  "gp26-pla-c05-h02-noria": {
    papel: "Diriges el proyecto de la versión 2 de la app de Altamira.",
    caso: "El módulo de puntos se hará con un enfoque adaptativo, en iteraciones de dos semanas. El resto, con un enfoque predictivo (en cascada).",
    pregunta: {
      "Carretera (cascada): ¿cuándo se hace cada proceso?": "En la parte predictiva, ¿cuándo se hace este proceso?",
      "Noria (módulo de puntos, adaptativo): ¿y ahora?": "En el módulo de puntos (adaptativo), ¿cuándo se hace?",
    },
    opciones: { iteracion: "Se repite en cada iteración" },
  },
  "gp26-pla-c05-h03-libretas": {
    papel: "Diriges el proyecto de la versión 2 de la app de Altamira.",
    caso: "El practicante mezcló el plan de gestión del alcance y el plan de gestión de los requisitos. Hay que separarlos.",
    pregunta: { _: "¿Esto va en el plan del alcance o de los requisitos?", "¿Tiene que ser formal y detallado?": "¿El plan tiene que ser formal y detallado?" },
  },
  "gp26-pla-c05-h05-urna": {
    papel: "Moderas, como director(a) del proyecto, la votación de la versión 2 de la app.",
    caso: "Nueve personas votan qué función entra primero: pago, puntos o seguimiento del domicilio. Hay varias rondas.",
    pregunta: "¿Cuál es la regla más exigente que se cumple aquí?",
    tarjetas: {
      "c5h05-r4": { pregunta: "¿Qué método de toma de decisiones se usó?" },
      "c5h05-puntos": { pregunta: "¿Qué función queda primera en la prioridad?" },
    },
  },
  "gp26-pla-c05-h07-telar": {
    papel: "Diriges el proyecto de la versión 2 de la app de Altamira.",
    caso: "Preparas la matriz de trazabilidad de requisitos para la auditoría de la PMO. Cada requisito debe unirse a un objetivo y a un entregable.",
    pregunta: { _: "¿Cuál es el estado actual de este requisito?" },
    tarjetas: {
      "c5h07-h1": { enunciado: "El requisito R5 «Modo oscuro» no se une a ningún objetivo del negocio.", pregunta: "¿Qué haces con un requisito sin objetivo?" },
      "c5h07-h2": { enunciado: "El entregable «1.5 Juego de trivia cafetera» no responde a ningún requisito.", pregunta: "¿Qué haces con ese entregable?" },
    },
  },
  "gp26-pla-c05-h08-mapa": {
    papel: "Diriges el proyecto de la versión 2 de la app de Altamira.",
    caso: "La patrocinadora cree que el acta de constitución y el enunciado del alcance son el mismo documento. Le muestras qué lleva cada uno.",
    pregunta: { _: "¿Esto va en el acta o en el enunciado del alcance?", "Arma el enunciado: cada frase en su sección.": "¿En qué sección del enunciado del alcance va esto?" },
    opciones: { acta: "Acta de constitución", enunciado: "Enunciado del alcance" },
    tarjetas: { "c5h08-19": { enunciado: "El enunciado excluye la versión para relojes inteligentes. Un cliente la pide.", pregunta: "¿La versión para relojes está dentro del alcance?" } },
  },
  "gp26-pla-c05-h09-movil": {
    papel: "Diriges el proyecto de la versión 2 de la app de Altamira.",
    caso: "La EDT tiene cuatro ramas: 1.1 Conector de WhatsApp, 1.2 Programa de puntos, 1.3 Pasarela de pago y 1.4 Dirección del proyecto.",
    pregunta: { _: "¿En qué rama de la EDT va esto?", "¿Conviene descomponer tanto?": "¿Conviene descomponer tanto ese entregable?", "¿Qué haces hoy con esa rama?": "¿Qué haces hoy con esa rama de la EDT?" },
    opciones: { caneca: "No va en la EDT: no es entregable" },
    tarjetas: { "c5h09-h4": { enunciado: "El practicante sumó las horas del proyecto, pero dejó por fuera el trabajo de dirigirlo.", pregunta: "¿Qué rama de la EDT se le olvidó?" } },
  },
  "gp26-pla-c05-h10-caja-fuerte": {
    papel: "Diriges el proyecto de la versión 2 de la app de Altamira.",
    caso: "La EDT está lista y la patrocinadora va a aprobar la línea base del alcance.",
    pregunta: { _: "¿Esto forma parte de la línea base del alcance?", "¿Puede abrir la caja él mismo?": "¿Puede el equipo cambiar la EDT por su cuenta?", "¿Qué se integra en una cuenta de control?": "¿Qué se integra en una cuenta de control?", "¿Cómo se llama esa pieza?": "¿Cómo se llama esa pieza de la EDT?" },
    opciones: { entra: "Sí, forma parte", fuera: "No forma parte" },
    tarjetas: {
      "c5h10-07": "Un mes después, el equipo quiere añadir un paquete de trabajo a la EDT aprobada.",
      "c5h10-16": "En la EDT, encima del paquete 1.3.2 está la cuenta de control «Pago».",
    },
  },
  "gp26-moc-c05-h11-embarque": {
    papel: "Diriges el proyecto de la versión 2 de la app de Altamira.",
    caso: "Los primeros entregables están terminados. Antes de cerrar pasan por dos procesos: Controlar la Calidad y Validar el Alcance.",
    pregunta: { _: "¿Esto es de Controlar la Calidad o de Validar el Alcance?", "Lleva cada entregable a su siguiente paso.": "¿Cuál es el siguiente paso de este entregable?" },
    opciones: { calidad: "Controlar la Calidad", aceptacion: "Validar el Alcance" },
    tarjetas: {
      "c5h11-09": { opciones: { calidad: "Volver a Controlar la Calidad" } },
      "c5h11-10": { opciones: { calidad: "Volver a Controlar la Calidad" } },
      "c5h11-11": { opciones: { calidad: "Volver a Controlar la Calidad" } },
      "c5h11-12": { opciones: { calidad: "Volver a Controlar la Calidad" } },
    },
  },
  "gp26-moc-c05-h12-globo": {
    papel: "Diriges el proyecto de la versión 2 de la app y cuidas la línea base del alcance.",
    caso: "La línea base del alcance ya está aprobada. En la tercera semana llegan pedidos pequeños, de palabra y sin papeles.",
    pregunta: { _: "¿Qué haces con este pedido?", "¿El control del alcance mejora o empeora?": "¿El control del alcance mejora o empeora?" },
    opciones: { sinpapeles: "Lo agrego sin papeles", cambio: "Pido una solicitud de cambio", yaesta: "Ya está en el alcance" },
    tarjetas: {
      "c5h12-p2": "El cliente pide pagar con débito; el enunciado ya dice «débito y crédito».",
      "c5h12-p4": { enunciado: "El análisis de variación muestra 6 paquetes de trabajo agregados sin aprobar; el umbral era 2.", pregunta: "¿Qué haces con esos paquetes agregados sin aprobar?" },
    },
  },
  "gp26-pla-c06-h01-semaforo": {
    papel: "Diriges el proyecto de la tienda de Altamira en Cartagena.",
    caso: "Antes de programar la tienda, armas con la PMO el plan de gestión del cronograma.",
    pregunta: "¿Qué tipo de programación conviene aquí?",
  },
  "gp26-pla-c06-h02-linterna": {
    casos: { "Ilumina lo que ya puedes planificar en detalle.": "Con la planificación gradual detallas hoy el trabajo cercano y dejas para después el que está a meses." },
    papel: "Diriges el proyecto de la tienda de Altamira en Cartagena.",
    caso: "La EDT de la tienda está aprobada. Ahora conviertes sus paquetes de trabajo en actividades.",
    pregunta: {
      _: "¿Es una actividad, un hito o un entregable de la EDT?",
      "¿Ese hito es obligatorio u opcional?": "¿Ese hito es obligatorio u opcional?",
      "Ilumina lo que ya puedes planificar en detalle.": "Con planificación gradual, ¿lo detallas hoy o después?",
      "¿Qué haces con eso?": "¿Qué haces con esa actividad nueva?",
    },
    opciones: { hoy: "Detallarlo hoy", penumbra: "Detallarlo después" },
  },
  "gp26-pla-c06-h03-rompecabezas": {
    tarjetas: {
      "c6h03-03": "Revisar las fotos del menú no puede empezar hasta que empiece la sesión de fotos.",
      "c6h03-04": "Editar el manual del barista no puede terminar hasta que termine su redacción.",
    },
    papel: "Diriges el proyecto de la tienda de Altamira en Cartagena.",
    caso: "Ya tienes la lista de actividades. Ahora secuencias: dices cómo se conecta cada actividad con otra.",
    pregunta: {
      _: "¿Qué relación lógica une estas dos actividades?",
      "¿Es buena idea?": "¿Es buena idea usar SS y FF a la vez aquí?",
      "Ubica cada dependencia en su casilla.": "¿Qué tipo de dependencia es esta?",
    },
  },
  "gp26-pla-c06-h04-cinta": {
    papel: "Diriges el proyecto de la tienda de Altamira en Cartagena.",
    caso: "Ajustas las fechas del cronograma. Algunas actividades no van pegadas: unas pueden adelantarse (adelanto) y otras deben esperar (retraso).",
    tarjetas: {
      "c6h04-06": { enunciado: "El practicante estima «pintar: 8 días», contando 3 días de secado de la pintura.", pregunta: "¿Está bien contar el secado dentro de la duración?", opciones: { no: "No: el secado se pone como retraso", si: "Sí: el secado se cuenta en la duración" } },
      "c6h04-07": { enunciado: "El practicante no sabe qué actividad va primero y propone resolverlo con un adelanto.", pregunta: "¿Un adelanto sirve para decidir qué actividad va primero?" },
    },
  },
  "gp26-pla-c06-h05-sumadora": {
    papel: "Diriges el proyecto de la tienda de Altamira en Cartagena.",
    caso: "Cada actividad de la tienda necesita su duración, y para cada una tienes datos distintos.",
    pregunta: "¿Qué técnica de estimación usarías aquí?",
    opciones: { analoga: "Estimación análoga", parametrica: "Estimación paramétrica", tres: "Estimación por tres valores", ascendente: "Estimación ascendente" },
  },
  "gp26-pla-c06-h06-alcancias": {
    papel: "Diriges el proyecto de la tienda de Altamira en Cartagena.",
    caso: "La junta quiere abrir antes. Revisas cómo usa el tiempo el equipo y qué reservas cubren cada riesgo del cronograma.",
    pregunta: { _: "¿Cómo se llama esta conducta?", "Lleva cada riesgo a la alcancía que lo cubre.": "¿Qué reserva cubre este riesgo?" },
    opciones: { contingencia: "Reserva para contingencias (dentro de la línea base)", gestion: "Reserva de gestión (fuera de la línea base)" },
  },
  "gp26-pla-c06-h08-domino": {
    papel: "Diriges el proyecto de la tienda de Cartagena y avisas a la junta si se mueve la inauguración.",
    caso: "La ruta crítica dura 23 días. Cada retraso llega solo, y conoces la holgura total de cada actividad.",
    pregunta: "¿Cuántos días se mueve la inauguración?",
    tarjetas: {
      "c6h08-1": "G (contratar baristas) tiene 9 días de holgura total y se demora 5 días.",
      "c6h08-2": "C (permiso de obra) está en la ruta crítica y se demora 2 días.",
      "c6h08-3": "E (máquinas de espresso) tiene 7 días de holgura total y se demora 8 días.",
      "c6h08-4": "B (diseñar la adecuación) tiene 3 días de holgura total y se demora 2 días.",
      "c6h08-5": "B (diseñar la adecuación) tiene 3 días de holgura total y se demora 4 días.",
      "c6h08-6": "H (capacitar baristas) tiene 9 días de holgura total y se demora 9 días.",
    },
  },
  "gp26-pla-c06-h09-relevos": {
    papel: "Diriges el proyecto de la tienda de Altamira en Cartagena.",
    caso: "La ruta crítica A–C–D–F termina el día 23; contratar baristas (G) va por otra ruta, de 14 días. La patrocinadora quiere abrir antes sin recortar el alcance.",
    pregunta: "¿Sirve solapar estas actividades?",
    opciones: { nopuede: "No: rompe una dependencia obligatoria", si21: "Sí: la tienda abre el día 21", nosirve: "No: no adelanta la apertura" },
    tarjetas: {
      "c6h09-s1": "Empezar la obra (D) antes de recibir el permiso de obra (C).",
      "c6h09-s2": "Instalar las máquinas (F) en la barra ya lista, 2 días antes de terminar la obra (D).",
      "c6h09-s3": "Empezar a contratar baristas (G) antes de firmar el arriendo.",
    },
  },
  "gp26-moc-c06-h11-rotafolio": {
    papel: "Diriges el proyecto de la tienda de Altamira en Cartagena.",
    caso: "Semana 3 de obra. El informe del lunes trae retrasos frente a la línea base del cronograma.",
    tarjetas: { "c6h11-08": { enunciado: "La junta quiere mover la fecha de inauguración en la línea base del cronograma.", pregunta: "¿Cómo se cambia la línea base del cronograma?" } },
  },
  "gp26-pla-c06-h12-plotter": {
    tarjetas: { "c6h12-03": { opciones: { buena: "Intensificar una actividad de la ruta crítica" } } },
    papel: "Diriges el proyecto de la tienda de Cartagena y revisas el cronograma antes de la junta.",
    caso: "El practicante imprimió el cronograma, con algunos errores. Ruta crítica A–C–D–F (permiso C, obra D, máquinas F): 23 días. Ruta A–G–H (contratar G, capacitar H): 14 días.",
    pregunta: "¿Cuál es la versión correcta de esta línea?",
    fuera: ["c6h12-02"],
  },
  "gp26-pla-c07-h02-metodos": {
    papel: "Diriges el proyecto de la bodega de Altamira en Santa Marta.",
    caso: "Hay que estimar cuánto costará la bodega. El equipo trae cálculos hechos con técnicas distintas.",
    pregunta: "¿Qué técnica de estimación usaron en este cálculo?",
    opciones: { analoga: "Estimación análoga", parametrica: "Estimación paramétrica", ascendente: "Estimación ascendente", tres: "Estimación por tres valores" },
  },
  "gp26-pla-c07-h03-tres-valores": {
    papel: "Diriges el proyecto de la bodega de Altamira en Santa Marta.",
    caso: "Para las estanterías, el equipo dio tres cifras: optimista 200, más probable 240 y pesimista 340 millones. Calculas el costo esperado triangular y el beta.",
    tarjetas: { "c7h03-06": { enunciado: "El proveedor avisa: el caso pesimista sube de 340 a 400 millones.", pregunta: "¿Qué costo esperado sube más: el triangular o el beta?", opciones: { triangular: "El triangular", beta: "El beta", igual: "Los dos suben igual" } } },
  },
  "gp26-pla-c07-h04-embudo": {
    papel: "Diriges el proyecto de la bodega de Altamira en Santa Marta.",
    caso: "Al inicio estimaste la bodega en $1.000 millones. Con planos y cotizaciones la reestimas en $1.200 millones, y armas la base de las estimaciones.",
    pregunta: "¿Esto va en la base de las estimaciones?",
    opciones: { va: "Sí, va en la base", no: "No va en la base" },
  },
  "gp26-pla-c07-h05-reservas": {
    tarjetas: { "c7h05-10": { opciones: { liberar: "Se retira y se libera para otros proyectos", mejoras: "Se gasta en mejoras que nadie aprobó", silencio: "Se pasa en silencio a otra reserva" } } },
    papel: "Diriges el proyecto de la bodega de Altamira en Santa Marta.",
    caso: "La bodega tiene riesgos conocidos y sorpresas imposibles de prever. Armas el presupuesto con estimaciones y reservas.",
    pregunta: { _: "¿Es estimación, reserva para contingencias o reserva de gestión?", "¿Qué puede pasar con ese dinero?": "¿Qué puede pasar con la contingencia que sobró?" },
    opciones: { estimacion: "Estimación de costos", contingencias: "Reserva para contingencias", gestion: "Reserva de gestión" },
  },
  "gp26-pla-c07-h07-curva-s": {
    papel: "Diriges el proyecto de la bodega de Altamira en Santa Marta.",
    caso: "El banco que financia la bodega desembolsa por trimestres. Según la línea base de costos, al cierre del mes 6 llevas 700 millones gastados.",
    tarjetas: { "c7h07-c1": { enunciado: "El banco avisa: hasta el segundo trimestre solo puede desembolsar 620 millones acumulados.", pregunta: "¿Qué haces con el trabajo planeado para el mes 6?" } },
  },
  "gp26-moc-c07-h09-termometros": {
    tarjetas: { "c7h09-05": "La PMO quiere saber qué obra del programa rinde más por cada peso gastado, en el mismo corte." },
    papel: "Diriges el proyecto de la bodega y presentas los índices a la PMO.",
    caso: "La PMO revisa el corte del mes 4 de varias obras: valor planificado (PV), valor ganado (EV) y costo real (AC). Calculas el CPI y el SPI.",
    pregunta: { _: "Según su CPI y su SPI, ¿cómo va esta obra?", "¿Qué índice mira primero la PMO?": "¿Qué índice mira primero la PMO?" },
  },
  "gp26-moc-c07-h10-telescopio": {
    tarjetas: { "c7h10-12": { pregunta: "¿Qué necesitas para aceptar el supuesto de la patrocinadora?", opciones: { riesgos: "Un análisis de riesgos que lo respalde", nada: "Nada: basta con su palabra", firma: "Solo una firma de la PMO" } } },
    papel: "Diriges el proyecto de la bodega de Altamira en Santa Marta.",
    caso: "Con CPI 0,80 y SPI 0,75, la patrocinadora pregunta cuánto costará la bodega al final (EAC). La fórmula depende de la causa del desvío.",
    pregunta: { _: "¿Qué fórmula del EAC corresponde a esta causa?", "¿Qué necesitas para aceptar ese supuesto?": "¿Qué necesitas para aceptar ese supuesto?" },
  },
  "gp26-pla-c08-h01-gondola": {
    papel: "Diriges el proyecto de la nueva línea de cápsulas de Altamira.",
    caso: "Un supermercado pide dos líneas: básica (grado bajo, un sabor) y premium (grado alto, cinco sabores). Revisas lotes de prueba.",
    pregunta: { _: "Según su grado y su calidad, ¿cómo clasificas este lote?", "¿Tiene razón?": "¿Tiene razón el gerente de la planta?" },
  },
  "gp26-pla-c08-h02-cubetas": {
    papel: "Diriges el proyecto de la línea de cápsulas de Altamira.",
    caso: "La patrocinadora quiere saber cuánto cuesta la calidad de la línea de cápsulas. Llegan facturas de todo tipo.",
    pregunta: { _: "¿En qué categoría del costo de la calidad va?", "¿Siempre compensa seguir invirtiendo?": "¿Siempre compensa invertir más en calidad?" },
  },
  "gp26-pla-c08-h03-ascensor": {
    papel: "Diriges el proyecto de la línea de cápsulas de Altamira.",
    caso: "La planta discute cómo manejar los defectos: prevenirlos en el proceso o inspeccionar el producto antes de que llegue al cliente.",
    pregunta: "¿Esta acción es de prevención o de inspección?",
    opciones: { prevencion: "Prevención", inspeccion: "Inspección" },
  },
  "gp26-pla-c08-h04-plano": {
    papel: "Diriges el proyecto de la línea de cápsulas de Altamira.",
    caso: "Antes de producir, escribes en el plan de gestión de la calidad cómo se verificará cada métrica de calidad.",
    pregunta: "¿Cómo se verifica esta métrica de calidad?",
  },
  "gp26-eje-c08-h05-casilleros": {
    papel: "Diriges el proyecto de la línea de cápsulas de Altamira.",
    caso: "Arranca la producción de prueba. El gerente de la planta pregunta a qué proceso de la gestión de la calidad pertenece cada tarea.",
    pregunta: "¿A qué proceso de la gestión de la calidad pertenece?",
    opciones: { planificar: "Planificar la Gestión de la Calidad", gestionar: "Gestionar la Calidad", controlar: "Controlar la Calidad" },
  },
  "gp26-eje-c08-h06-espina": {
    papel: "Diriges el proyecto de la línea de cápsulas de Altamira.",
    caso: "Esta semana salieron muchas cápsulas mal selladas. El equipo arma un diagrama de causa y efecto (espina de pescado) y aplica los cinco porqués.",
    pregunta: { _: "¿En qué categoría del diagrama va esta causa?", "Pregunta «¿por qué?» hasta llegar a la causa raíz.": "¿Qué respuesta te acerca a la causa raíz?" },
    tarjetas: {
      "c8h06-12": { opciones: { buena: "La temperatura de sellado baja de noche", mala1: "Se producen demasiadas cápsulas", mala2: "El cliente es demasiado exigente" } },
      "c8h06-13": { opciones: { buena: "El termostato de la selladora se descalibra", mala1: "Los operarios no ven bien de noche", mala2: "La lámina de noche es otra" } },
      "c8h06-14": { opciones: { buena: "No hay plan de mantenimiento preventivo", mala1: "El termostato de la selladora es nuevo", mala2: "Es pura mala suerte del turno" } },
    },
  },
  "gp26-moc-c08-h07-hoja": {
    papel: "Diriges el proyecto de la línea de cápsulas de Altamira.",
    caso: "Inspeccionas la línea de cápsulas. En una hoja anotas cuántos defectos de cada tipo salen cada día.",
    pregunta: { _: "¿Qué tipo de defecto anotas para esta cápsula?", "¿Tiene razón?": "¿Tiene razón el practicante?" },
    tarjetas: {
      "c8h07-07": "Cápsula 7 · al abrirla, no tiene el papel filtro.",
      "c8h07-03": "Cápsula 3 · la báscula marca 4,8 g, por debajo del peso mínimo.",
      "c8h07-04": "Cápsula 4 · también pesa 4,8 g, por debajo del mínimo.",
      "c8h07-10": "El practicante llama «lista de verificación» a la hoja donde anotas los defectos.",
    },
  },
  "gp26-moc-c08-h08-monitor": {
    papel: "Diriges el proyecto de la línea de cápsulas de Altamira.",
    caso: "El cliente exige entre 5,0 y 6,0 g de café por cápsula. Normalmente, el proceso varía entre 5,2 y 5,8 g. La gráfica de control muestra cada muestra.",
    pregunta: {
      _: "¿Qué límite marca esta línea de la gráfica de control?",
      "Lleva cada definición a su término.": "¿Qué término corresponde a esta definición?",
      "¿Muestreo por atributos o por variable?": "¿Es muestreo por atributos o por variables?",
      "Lee la pantalla de cada turno y decide.": "Según la gráfica de este turno, ¿qué haces?",
    },
    tarjetas: {
      "c8h08-01": "Una línea horizontal en 6,0 g.",
      "c8h08-02": "Una línea horizontal en 5,8 g.",
      "c8h08-03": "Una línea horizontal en 5,2 g.",
      "c8h08-04": "Una línea horizontal en 5,0 g.",
    },
  },
  "gp26-eje-c08-h10-auditoria": {
    papel: "Diriges el proyecto de la línea de cápsulas de Altamira.",
    caso: "A mitad de la producción de prueba llega una auditoría de calidad a la planta de cápsulas.",
    pregunta: { "¿Qué haces con la reparación?": "¿Qué haces con esa reparación?", "¿Dónde debe quedar ese hallazgo?": "¿Dónde debe quedar ese hallazgo de la auditoría?" },
    opciones: { informe: "Solo en el informe de la auditoría", libreta: "Solo en tu libreta personal" },
  },
  "gp26-eje-c08-h11-cadena": {
    papel: "Diriges el proyecto de la línea de cápsulas de Altamira.",
    caso: "El sellado sigue fallando de noche. Lo resuelves con el ciclo planificar-hacer-verificar-actuar y con el diseño orientado a X (DfX).",
    pregunta: { _: "¿En qué paso del ciclo PHVA va esta acción?", "Elige la X del diseño para cada meta.": "¿Qué X del diseño orientado a X busca esta meta?" },
  },
  "gp26-moc-c08-h12-despacho": {
    papel: "Diriges el proyecto de la línea de cápsulas de Altamira.",
    caso: "El lote 27 de cápsulas premium terminó el proceso Controlar la Calidad. Cada salida de ese proceso va a un destino distinto.",
    pregunta: {
      _: "¿A dónde va esta salida de Controlar la Calidad?",
      "Clasifica lo dicho en la retrospectiva del lote.": "¿Cómo clasificas esto dicho en la retrospectiva del lote?",
      "¿Cuándo se controla la calidad en ágil?": "En un enfoque ágil, ¿quién controla la calidad y cuándo?",
    },
  },
  "gp26-pla-c09-h01-puertas": {
    papel: "Diriges el proyecto del Festival del Café Altamira.",
    caso: "Faltan tres semanas para el festival, que espera 9.000 asistentes. Llega una lista larga de recursos que hacen falta.",
    pregunta: { _: "¿Es un recurso del equipo o un recurso físico?", "Une cada error con lo que causará.": "¿Qué causará este error en los recursos?" },
    opciones: { equipo: "Recurso del equipo", fisico: "Recurso físico" },
  },
  "gp26-pla-c09-h02-gafete": {
    papel: "Diriges el proyecto del Festival del Café Altamira.",
    caso: "En el plan de gestión de los recursos describes a la ingeniera de sonido del festival: su rol, autoridad, responsabilidad y competencia.",
    pregunta: "¿En qué parte de la descripción va esta frase?",
  },
  "gp26-pla-c09-h03-raci": {
    papel: "Diriges el proyecto del Festival del Café Altamira.",
    caso: "Revisas la matriz RACI de cuatro tareas del festival. En una RACI, cada tarea tiene al menos un R y exactamente un A.",
    pregunta: "¿Qué corrección necesita esta fila de la matriz RACI?",
  },
  "gp26-pla-c09-h04-pendon": {
    papel: "Diriges el proyecto del Festival del Café Altamira.",
    caso: "Es el primer día con los 30 voluntarios. Escriben juntos el acta de constitución del equipo: cómo trabajarán y cómo resolverán los choques.",
    pregunta: { _: "¿Esto va en el acta de constitución del equipo?", "¿Qué haces con el pendón?": "¿Qué haces con el acta del equipo ante los nuevos?" },
    opciones: { si: "Sí, va en el acta del equipo", no: "No va en el acta del equipo" },
  },
  "gp26-pla-c09-h05-sumadora": {
    papel: "Diriges el proyecto del Festival del Café Altamira.",
    caso: "Al festival vendrán unas 9.000 personas en tres días. Estimas cuánta gente y cuántas cosas pedir.",
    pregunta: "¿Qué técnica usas para estimar los recursos?",
    opciones: { ascendente: "Estimación ascendente", analoga: "Estimación análoga", parametrica: "Estimación paramétrica", alternativas: "Análisis de alternativas" },
  },
  "gp26-pla-c09-h06-rama": {
    tarjetas: { "c9h06-12": "Se daña la planta eléctrica del festival y hay que reemplazarla por una igual." },
    papel: "Diriges el proyecto del Festival del Café Altamira.",
    caso: "Compras quiere ver el festival ordenado en estructuras: la EDT (entregables), la OBS (áreas de la organización) y la RBS (recursos).",
    pregunta: { _: "¿Qué estructura es esta?", "¿Qué estructura consulta?": "¿Qué estructura consulta Compras?", "¿Qué estructura te sirve de referencia?": "¿Qué estructura te sirve de referencia?" },
  },
  "gp26-eje-c09-h07-catacion": {
    papel: "Diriges el proyecto del Festival del Café Altamira.",
    caso: "Necesitas conseguir personas y recursos para el festival. Cada caso se resuelve de una forma distinta.",
    pregunta: { "Une cada caso con la forma de conseguir el recurso.": "¿Cómo consigues este recurso?", "¿Qué presentas?": "¿Qué presentas por ese cambio de costo?" },
    fuera: ["c9h07-03"],
  },
  "gp26-eje-c09-h08-torre": {
    papel: "Diriges el proyecto del Festival del Café Altamira.",
    caso: "Sigues al equipo de montaje del festival desde el primer día hasta el desmontaje, con el modelo de Tuckman.",
    tarjetas: { "c9h08-08": "El equipo de taquilla ya trabajó junto, con las mismas personas, en el festival pasado." },
    pregunta: { _: "¿En qué etapa del modelo de Tuckman está el equipo?", "¿Debe pasar por todas las etapas?": "¿Debe ese equipo pasar por todas las etapas de Tuckman?" },
  },
  "gp26-eje-c09-h09-consola": {
    papel: "Diriges el proyecto del Festival del Café Altamira.",
    caso: "A dos semanas del festival, el equipo rinde menos de lo esperado. Cada área tiene un problema distinto.",
    pregunta: { _: "¿Qué herramienta para desarrollar el equipo resuelve esto?", "¿Qué la motivaría más?": "¿Qué motivaría más a esa voluntaria?" },
  },
  "gp26-eje-c09-h10-microfonos": {
    papel: "Diriges el proyecto del Festival del Café Altamira.",
    caso: "Sonido y baristas pelean por la tarima del sábado a las 4 p. m.: ambos la tienen programada. Manejas el conflicto.",
    pregunta: { _: "¿Qué técnica de resolución de conflictos es esta?", "Elige la técnica que mejor encaja aquí.": "¿Qué técnica de resolución de conflictos encaja mejor aquí?" },
    opciones: { consensuar: "Consensuar / conciliar (a veces pierden los dos)", forzar: "Forzar / dirigir (uno gana, otro pierde)", colaborar: "Colaborar / resolver (pueden ganar los dos)", retirarse: "Retirarse / eludir", suavizar: "Suavizar / adaptarse" },
  },
  "gp26-moc-c09-h11-estibas": {
    papel: "Diriges el proyecto del Festival del Café Altamira.",
    caso: "Terminó el primer día del festival. En la bodega comparas los recursos físicos planeados con los que de verdad se usaron.",
    pregunta: "¿Hay brecha entre lo planeado y lo usado?",
  },
  "gp26-eje-c10-h01-casillero": {
    papel: "Diriges el proyecto de lanzamiento de la marca Altamira en la costa.",
    caso: "Altamira lanza su marca en Barranquilla, Cartagena y Santa Marta. Esta semana pasan muchos mensajes por tu escritorio.",
    tarjetas: { "c10h01-02": "Nota a la patrocinadora de Altamira sobre el avance." },
    pregunta: { _: "¿Esta comunicación es interna o externa?", "¿Formal o informal?": "¿Esta comunicación es formal o informal?", "¿Va hacia arriba, hacia abajo o de lado?": "¿Esta comunicación es ascendente, descendente u horizontal?" },
  },
  "gp26-eje-c10-h02-maquina": {
    papel: "Diriges el proyecto de lanzamiento de la marca Altamira en la costa.",
    caso: "El practicante redactó el anuncio del lanzamiento para las tiendas aliadas. Lo revisas con las 5C de la comunicación escrita.",
    pregunta: "¿Qué C de la comunicación escrita falla en este texto?",
  },
  "gp26-eje-c10-h03-radios": {
    papel: "Diriges el proyecto de lanzamiento de la marca Altamira en la costa.",
    caso: "Desde Manizales enviaste a la tienda de Cartagena el precio de lanzamiento. Allá montaron la vitrina con otro precio.",
    pregunta: { _: "En el modelo de comunicación, ¿esto le toca a quién?", "¿Entendió el precio?": "¿Eso prueba que la tienda entendió el precio?" },
  },
  "gp26-pla-c10-h04-playa": {
    tarjetas: { "c10h04-06": "Curso virtual grabado que cada vendedor ve cuando quiera." },
    papel: "Diriges el proyecto de lanzamiento de la marca Altamira en la costa.",
    caso: "Para el lanzamiento debes avisar, explicar y conversar con mucha gente. Cada comunicación usa un método: push, pull o interactiva.",
    pregunta: "¿Qué método de comunicación usa esto?",
    opciones: { push: "Push (se envía a quien debe recibirlo)", pull: "Pull (el receptor lo consulta cuando quiere)", interactiva: "Interactiva (en tiempo real, en varias direcciones)" },
  },
  "gp26-pla-c10-h05-malecon": {
    papel: "Diriges el proyecto de lanzamiento de la marca Altamira en la costa.",
    caso: "En la semana del lanzamiento te comunicarás en escenarios muy distintos, desde un café a solas hasta la radio regional.",
    pregunta: "¿Qué tipo de comunicación es este encuentro?",
  },
  "gp26-pla-c10-h06-banderas": {
    papel: "Diriges el proyecto de lanzamiento de la marca Altamira en la costa.",
    caso: "Cada mensaje del lanzamiento necesita su tecnología de comunicación. Antes de elegirla, miras qué factor pesa más.",
    pregunta: "¿Qué factor pesa más al elegir la tecnología aquí?",
  },
  "gp26-pla-c10-h07-amarres": {
    papel: "Diriges el proyecto de lanzamiento de la marca Altamira en la costa.",
    caso: "El equipo empezó con cuatro personas y cada semana se suma gente. Analizas los requisitos de comunicación.",
    pregunta: { _: "¿Qué tipo de canal de comunicación usa este mensaje?", "¿Qué pasa con los canales de comunicación potenciales?": "¿Qué pasa con los canales de comunicación potenciales?" },
    opciones: { "uno-uno": "Uno a uno", "uno-muchos": "Uno a muchos", "muchos-muchos": "Muchos a muchos" },
  },
  "gp26-pla-c10-h08-tablero": {
    papel: "Diriges el proyecto de lanzamiento de la marca Altamira en la costa.",
    caso: "La patrocinadora quiere ver el plan de gestión de las comunicaciones antes del lunes. Tienes notas de muchos temas.",
    pregunta: { _: "¿Esto va en el plan de gestión de las comunicaciones?", "¿Qué haces con el plan?": "¿Qué haces con el plan de comunicaciones?" },
    opciones: { si: "Sí, va en el plan", no: "No: va en otro documento" },
  },
  "gp26-eje-c10-h09-reunion": {
    papel: "Diriges el proyecto de lanzamiento de la marca Altamira en la costa.",
    caso: "Citas a los distribuidores para fijar la fecha de entrega. La reunión anterior duró tres horas y no decidió nada.",
    pregunta: "¿Qué haces en este momento de la reunión?",
    tarjetas: {
      "c10h09-01": { opciones: { mejor: "Enviar la agenda con el objetivo: fijar la fecha", otra1: "Citar a todos sin agenda ni objetivo", otra2: "Enviar todos los documentos del lanzamiento" } },
      "c10h09-02": { enunciado: "2 · Decides a quién invitas.", opciones: { mejor: "A distribuidores y logística, que fijan la fecha", otra1: "A todo Altamira, para que nadie quede por fuera", otra2: "Solo a la patrocinadora, que aprueba todo" } },
      "c10h09-03": { opciones: { mejor: "Empezar a la hora que se publicó", otra1: "Esperar media hora a los que faltan", otra2: "Cancelar y citar para otro día" } },
      "c10h09-04": { enunciado: "4 · Un distribuidor saca el tema del color de las cajas.", opciones: { mejor: "Anotarlo aparte y volver a la fecha", otra1: "Discutir ya el color de las cajas", otra2: "Ignorarlo y no dejarlo anotado" } },
      "c10h09-05": { opciones: { mejor: "Escuchar a ambos y confirmar cada postura", otra1: "Terminar la reunión sin decidir nada", otra2: "Dejar que discutan hasta que acaben" } },
      "c10h09-06": { opciones: { mejor: "Registrar acción, responsable y fecha", otra1: "Confiar en que todos lo recuerden", otra2: "Mandar el audio completo de la reunión" } },
    },
  },
  "gp26-moc-c10-h10-ecosonda": {
    papel: "Diriges el proyecto de lanzamiento de la marca Altamira en la costa.",
    caso: "Pasó un mes desde el lanzamiento. Monitoreas las comunicaciones: la patrocinadora quiere saber si de verdad sirvieron.",
    pregunta: "¿Qué haces después de este hallazgo?",
    tarjetas: {
      "c10h10-05": { opciones: { mejor: "Pedir un cambio para revisar formato y método", otra1: "Archivar la encuesta y seguir igual", otra2: "Repetir el mismo correo a las tiendas" } },
      "c10h10-06": { opciones: { mejor: "Crear un procedimiento con menos firmas", otra1: "Enviar los boletines sin ninguna firma", otra2: "Esperar a que el atraso se resuelva solo" } },
      "c10h10-07": { opciones: { mejor: "Mantener la estrategia y registrar la lección", otra1: "Cambiar todo el plan de comunicaciones", otra2: "Dejar de comunicarse con el cliente" } },
    },
  },
  "gp26-pla-c11-h01-fichero": {
    tarjetas: { "c11h01-m4": { opciones: { iteracion: "Al inicio de cada iteración y durante ella", una: "Una sola vez, al inicio de todo el proyecto" } } },
    papel: "Diriges el proyecto de ampliación de la planta tostadora de Altamira.",
    caso: "Altamira amplía su planta en Manizales con una tostadora importada. Antes de identificar riesgos, decides cómo se gestionarán.",
    pregunta: { "¿Cuándo debe empezar este proceso?": "¿Cuándo debe empezar Planificar la Gestión de los Riesgos?", "¿Cuándo se abordan sus riesgos?": "¿Cuándo se abordan los riesgos de ese software?" },
  },
  "gp26-pla-c11-h02-movil": {
    papel: "Diriges el proyecto de ampliación de la planta tostadora de Altamira.",
    caso: "En el taller salieron muchos riesgos sueltos. La PMO quiere ordenarlos en la estructura de desglose de los riesgos (RBS), por su fuente.",
    pregunta: { _: "¿Cuál es la fuente de nivel 1 de este riesgo?", "Pon cada ficha en su brazo de nivel 2.": "¿En qué categoría de nivel 2 de la RBS va?" },
    tarjetas: {
      "c11h02-21": { caso: "En la RBS, la fuente de nivel 1 «Externo» se divide en categorías de nivel 2." },
      "c11h02-22": { caso: "En la RBS, la fuente de nivel 1 «Comercial» se divide en categorías de nivel 2." },
      "c11h02-23": { caso: "En la RBS, la fuente de nivel 1 «De gestión» se divide en categorías de nivel 2." },
      "c11h02-24": { caso: "En la RBS, la fuente de nivel 1 «Técnico» se divide en categorías de nivel 2." },
    },
  },
  "gp26-pla-c11-h03-cable": {
    papel: "Diriges el proyecto de ampliación de la planta tostadora de Altamira.",
    caso: "Escribes el registro de riesgos con la forma causa–riesgo–efecto; un riesgo puede ser amenaza u oportunidad. El practicante mezcló partes con frases que no van.",
    pregunta: "¿Qué parte del enunciado del riesgo es esta frase?",
    opciones: { nova: "No va en el enunciado" },
  },
  "gp26-pla-c11-h04-muro": {
    casos: { "¿Basta con la lista de verificación?": "Para identificar riesgos puedes revisar listas de verificación de proyectos pasados, como la de la ampliación de 2019." },
    papel: "Facilitas el taller de riesgos de la ampliación de la planta tostadora.",
    caso: "El equipo llenó el muro de notas, pero no todas son riesgos. Un riesgo es incierto; si ya es cierto, no es riesgo.",
    pregunta: { _: "¿Es una amenaza, una oportunidad o no es riesgo?", "¿Basta con la lista de verificación?": "¿Basta con la lista de verificación de 2019?" },
    opciones: { amenaza: "Amenaza", oportunidad: "Oportunidad", nova: "No es riesgo" },
  },
  "gp26-pla-c11-h07-montana": {
    casos: { "Suma el VME de estos tres riesgos.": "El registro de riesgos de la repotenciación trae dos amenazas y una oportunidad." },
    papel: "Diriges la ampliación y presentas un árbol de decisiones a la junta de Altamira.",
    caso: "La junta duda entre comprar una tostadora nueva o repotenciar la actual. La demanda será fuerte (60 %) o débil (40 %).",
    pregunta: { _: "¿Cuál es el valor neto de este camino?", "Calcula el VME de cada camino.": "¿Cuál es el valor monetario esperado (VME) de este camino?", "Suma el VME de estos tres riesgos.": "¿Cuánto suma el VME de estos tres riesgos?" },
    tarjetas: {
      "c11h07-01": "Comprar nueva, con demanda fuerte: inviertes $1.000 e ingresan $2.000.",
      "c11h07-02": "Comprar nueva, con demanda débil: inviertes $1.000 e ingresan $800.",
      "c11h07-03": "Repotenciar, con demanda fuerte: inviertes $400 e ingresan $1.100.",
      "c11h07-04": "Repotenciar, con demanda débil: inviertes $400 e ingresan $700.",
      "c11h07-05": "Comprar nueva: 0,60 × 1.000 + 0,40 × (−200)",
      "c11h07-06": "Repotenciar: 0,60 × 700 + 0,40 × 300",
    },
  },
  "gp26-pla-c11-h08-galton": {
    casos: { "Si nada lo devuelve a los umbrales, ¿qué queda?": "La simulación muestra que el riesgo general de la ampliación está fuera de los umbrales, y ninguna respuesta lo corrige." },
    papel: "Diriges la ampliación de la planta tostadora y explicas un resultado a la patrocinadora.",
    caso: "La PMO corrió una simulación de Monte Carlo del costo de la ampliación con 5.000 iteraciones.",
    pregunta: { _: "¿Esta incertidumbre es variabilidad o ambigüedad?", "Si nada lo devuelve a los umbrales, ¿qué queda?": "Si nada lo devuelve a los umbrales, ¿qué opción queda?" },
  },
  "gp26-pla-c11-h09-ladera": {
    papel: "Diriges el proyecto de ampliación de la planta tostadora de Altamira.",
    caso: "Las amenazas de la ampliación ya tienen prioridad. Cada dueño de riesgo propone una respuesta.",
    pregunta: { _: "¿Qué estrategia para amenazas describe esta respuesta?", "¿Tu equipo la sigue monitoreando?": "¿Tu equipo sigue monitoreando esa amenaza?" },
  },
  "gp26-pla-c11-h10-espejo": {
    papel: "Diriges el proyecto de ampliación de la planta tostadora de Altamira.",
    caso: "El proveedor ofrece un técnico extra y el banco una tasa menor. Las oportunidades también necesitan una respuesta planificada.",
    pregunta: "¿Qué estrategia para oportunidades describe esta respuesta?",
  },
  "gp26-moc-c11-h12-silo": {
    papel: "Diriges el proyecto de ampliación de la planta tostadora de Altamira.",
    caso: "La obra avanza. Cada lunes hay revisión de riesgos y miras cuánta reserva para contingencias queda.",
    pregunta: { _: "¿Qué haces en esta revisión de riesgos?", "¿Alcanza la reserva que queda?": "¿Alcanza la reserva para contingencias que queda?" },
    tarjetas: {
      "c11h12-1": { enunciado: "Semana 1 · El gerente funcional de compras lleva tres semanas sin contratar al agente de aduanas que pide la respuesta al riesgo.", opciones: { mejor: "Hablar con él y usar tu influencia", otra1: "Nada: ya está en el registro", otra2: "Contratar tú al agente sin avisarle" } },
      "c11h12-2": { opciones: { mejor: "Cerrarlo en el registro de riesgos", otra1: "Dejarlo activo por si acaso", otra2: "Subir la reserva de ese riesgo" } },
      "c11h12-3b": { enunciado: "Semana 3 · La reserva que queda ya no cubre el VME de las amenazas abiertas.", opciones: { mejor: "Pedir un cambio para revisar la reserva", otra1: "Tomar dinero de la obra sin pedirlo", otra2: "Seguir igual hasta el cierre del proyecto" } },
      "c11h12-4": { opciones: { mejor: "Registrarlo como amenaza y analizarlo", otra1: "Ignorarlo porque falta poco tiempo", otra2: "Cerrar el riesgo de rendimiento" } },
      "c11h12-5": { opciones: { mejor: "Tú, como director(a) del proyecto", otra1: "La PMO, que revisa a todos", otra2: "El dueño de cada riesgo" } },
    },
  },
  "gp26-pla-c12-h01-hacer-comprar": {
    papel: "Diriges el proyecto de la tostadora nueva de Altamira.",
    caso: "Llega la tostadora nueva y hay que montarla. Para cada tarea haces el análisis de hacer o comprar: ¿la hace Altamira o la compra fuera?",
    pregunta: { _: "¿Esta tarea la hace Altamira o la compra fuera?", "¿Sigue conviniendo hacer la base?": "¿Sigue conviniendo que Altamira haga la base?" },
    opciones: { hacer: "Hacerla en Altamira", comprar: "Comprarla fuera" },
    tarjetas: { "c12h01-13": { enunciado: "El equipo de mantenimiento, que iba a fundir la base de concreto, se va un mes a reparar la secadora.", opciones: { mejor: "No: ya no hay quién la haga", otra1: "Sí: el ahorro sigue mandando", otra2: "Da igual hacerla o comprarla" } } },
  },
  "gp26-pla-c12-h02-contratos": {
    papel: "Diriges el proyecto de la tostadora; Compras firma los contratos.",
    caso: "Compras te pide recomendar el tipo de contrato para cada parte de la tostadora.",
    pregunta: "¿Qué familia de contrato recomiendas para esta compra?",
  },
  "gp26-pla-c12-h03-sobrecosto": {
    papel: "Revisas las facturas del proyecto de la tostadora antes de aprobar el pago.",
    caso: "El extractor de humos costó más de lo estimado. Según el tipo de contrato, alguien paga la diferencia.",
    pregunta: "Con este contrato, ¿quién paga el sobrecosto?",
    opciones: { ambos: "Ambos, según el reparto" },
  },
  "gp26-pla-c12-h04-rfi-rfq-rfp": {
    tarjetas: { "c12h04-05": "«¿A qué precio nos venden la tostadora y con qué plazo de entrega?»" },
    papel: "Preparas con Compras los documentos de la licitación de la tostadora.",
    caso: "Antes de comprar, preguntas al mercado con uno de tres documentos: solicitud de información (RFI), de cotización (RFQ) o de propuesta (RFP).",
    pregunta: "¿Qué documento usas para esta pregunta?",
    opciones: { rfi: "RFI · solicitud de información", rfq: "RFQ · solicitud de cotización", rfp: "RFP · solicitud de propuesta" },
  },
  "gp26-pla-c12-h05-sow": {
    papel: "Revisas el enunciado del trabajo (SOW) de la tostadora antes de enviarlo.",
    caso: "El practicante redactó el SOW y Compras lo enviará mañana a tres proveedores. Lo que no está escrito no se puede exigir.",
    pregunta: "¿Con qué frase reemplazas esta, para poder exigirla?",
    tarjetas: {
      "c12h05-11": { enunciado: "Frase vaga: «Una tostadora buena y rápida.»", opciones: { mejor: "«120 kg por carga, cuatro cargas por hora.»", otra1: "«La mejor tostadora del mercado actual.»", otra2: "«Rápida, según lo diga el proveedor.»" } },
      "c12h05-12": { enunciado: "Frase vaga: «Capacitación si hay tiempo.»", opciones: { mejor: "«16 horas a 4 operarios antes del arranque.»", otra1: "«Capacitación cuando el proveedor pueda.»", otra2: "«Capacitación opcional, si se necesita.»" } },
      "c12h05-13": { enunciado: "Frase vaga: «Entrega pronto.»", opciones: { mejor: "«Entrega en planta a más tardar el 30 de junio.»", otra1: "«Entrega lo antes que sea posible.»", otra2: "«Entrega durante la temporada.»" } },
      "c12h05-14": { enunciado: "Frase vaga: «Incluye todo lo necesario.»", opciones: { mejor: "«Incluye quemador, extractor de humos y panel.»", otra1: "«Incluye lo usual en estas máquinas.»", otra2: "«Incluye los accesorios del caso.»" } },
    },
  },
  "gp26-pla-c12-h06-metodo-seleccion": {
    tarjetas: { "c12h06-03": "«Asesoría de dos días por $3 M: una compra de bajo valor.»" },
    papel: "Propones a Compras el método de selección de proveedores de la tostadora.",
    caso: "Cada compra del proyecto de la tostadora necesita su propio método de selección del proveedor.",
    pregunta: { _: "¿Qué método de selección propones para esta compra?", "¿Qué debe pesar más al elegir?": "¿Qué debe pesar más al elegir el proveedor?" },
  },
  "gp26-eje-c12-h07-puntajes": {
    papel: "Integras el comité evaluador de las propuestas para la tostadora.",
    caso: "Llegaron tres propuestas para la tostadora. Compras calificó cada criterio de 1 a 10.",
    tarjetas: {
      "c12h07-alarma": { enunciado: "La estimación independiente de costos dice $900 M. Ofertas: A $610 M, B $930 M, C $880 M.", pregunta: "¿Qué oferta se aleja demasiado de la estimación independiente?" },
    },
    fuera: ["c12h07-pesos"],
  },
  "gp26-eje-c12-h08-conferencia": {
    papel: "Diriges el proyecto de la tostadora; Compras dirige la licitación.",
    caso: "Compras hace una conferencia de oferentes con los proveedores antes de que entreguen sus propuestas. Tú acompañas.",
    pregunta: "¿Qué haces en este momento de la licitación?",
    tarjetas: {
      "c12h08-1": { opciones: { mejor: "Respondes en la conferencia, igual para todos", otra1: "Le mandas los planos solo a C", otra2: "No le respondes a ningún proveedor" } },
      "c12h08-2": { opciones: { mejor: "Publicar el aviso en una revista del sector", otra1: "Invitar a un conocido del gerente", otra2: "Seguir la licitación con esos dos" } },
      "c12h08-3": { opciones: { mejor: "Pedir el precio en un documento aparte", otra1: "Aceptar la propuesta así como llegó", otra2: "Descalificar a B de inmediato" } },
      "c12h08-4": { opciones: { mejor: "Firma quien Compras autorizó; tú acompañas", otra1: "Firmas tú, porque eres el director", otra2: "Firma la PMO, que vigila el proyecto" } },
    },
  },
  "gp26-moc-c12-h09-reclamacion": {
    papel: "Diriges el proyecto de la tostadora y debes destrabar un desacuerdo con el instalador.",
    caso: "El instalador movió la tubería de gas y cobra $18 M extra. Compras dice que eso ya estaba en el SOW.",
    pregunta: { "¿Qué es esa orden verbal?": "¿Qué es esa orden verbal?", "¿Siguiente puerta?": "¿Cuál es el siguiente paso para resolverlo?", "¿Cómo queda el acuerdo?": "¿Cómo debe quedar el acuerdo?" },
    tarjetas: {
      "c12h09-3": { enunciado: "Se descubre que un supervisor de Altamira le pidió de palabra mover la tubería.", opciones: { mejor: "Un cambio constructivo", otra1: "Un cambio aprobado", otra2: "Nada: no cuenta" } },
      "c12h09-4": { opciones: { mejor: "La resolución alternativa (ADR) del contrato", otra1: "Una apelación directa ante un juez", otra2: "Retener todos los pagos al instalador" } },
      "c12h09-5": { opciones: { mejor: "Por escrito, como modificación del contrato", otra1: "De palabra, entre las dos partes", otra2: "Solo en un correo al supervisor" } },
    },
  },
  "gp26-moc-c12-h10-controlar": {
    papel: "Controlas con Compras el contrato de instalación de la tostadora.",
    caso: "La instalación avanza. Cada semana vigilas al proveedor sin frenar la obra.",
    pregunta: { _: "¿Qué herramienta de Controlar las Adquisiciones usas aquí?", "¿Cuál controla mejor?": "¿Qué forma de pago controla mejor al proveedor?" },
    tarjetas: { "c12h10-13": { enunciado: "Compras propone tres formas de pagarle al proveedor lo que falta de la instalación.", pregunta: "¿Qué forma de pago controla mejor al proveedor?", opciones: { mejor: "Pagar por cada entregable aceptado", otra1: "Pagar por cada hora trabajada", otra2: "Pagar todo por adelantado" } } },
  },
  "gp26-moc-c12-h11-cierre": {
    papel: "Verificas si el contrato de la tostadora se puede cerrar.",
    caso: "La tostadora ya tuesta y el proveedor quiere cerrar el contrato esta semana. Al cerrar se actualizan los activos de los procesos de Altamira.",
    pregunta: "¿Esto actualiza los activos de los procesos de Altamira?",
    opciones: { si: "Sí, se actualiza", no: "No se actualiza" },
  },
  "gp26-pla-c12-h12-taller": {
    papel: "Diriges el proyecto de la tostadora de Altamira; Compras lleva la parte contractual.",
    caso: "La tostadora se fabrica en Europa, viaja en barco a Cartagena y sube a Manizales. Antes hay que comprarla bien.",
    pregunta: { _: "¿Quién hace este paso de la compra en Altamira?", "Decide cuándo pedir la tostadora.": "¿Cuándo pides la tostadora?" },
    tarjetas: { "c12h12-21": { opciones: { mes1: "En el mes 1, con requisitos de alto nivel", mes5: "En el mes 5, cuando esté el diseño final", obra: "En el mes 9, cuando termine la obra" } } },
  },
  "gp26-ini-c13-h01-identificar": {
    papel: "Diriges el proyecto de la planta de agua potable de Altamira.",
    caso: "Altamira construirá una planta de agua potable para la vereda vecina. El acta nombra solo tres interesados y buscas a los que faltan.",
    pregunta: { _: "¿Es un interesado del proyecto?", "¿Qué documento te habría avisado de cada uno?": "¿Qué documento te habría avisado de este interesado?" },
    opciones: { si: "Sí, es interesado", no: "No es interesado" },
    tarjetas: {
      "c13h01-01": "Las 120 familias que tomarán el agua.",
      "c13h01-02": "La dueña del lote donde irá el tanque.",
      "c13h01-03": "La autoridad ambiental.",
      "c13h01-04": "El grupo que defiende la quebrada.",
      "c13h01-05": "El colegio de la vereda.",
      "c13h01-06": "La emisora comunitaria.",
      "c13h01-07": "El contratista que construirá la planta.",
      "c13h01-08": "El equipo de la obra.",
      "c13h01-09": "El cliente principal de Altamira, que pidió conocer el proyecto.",
    },
  },
  "gp26-ini-c13-h02-intereses": {
    papel: "Diriges el proyecto de la planta de agua potable de Altamira.",
    caso: "Ya tienes la lista de interesados. Ahora analizas qué tipo de interés tiene cada uno en la planta.",
    pregunta: "¿Qué tipo de interés tiene en el proyecto?",
  },
  "gp26-ini-c13-h03-registro": {
    papel: "Diriges el proyecto de la planta de agua y llenas el registro de interesados.",
    caso: "La PMO te pide el registro de interesados de la planta. Empiezas por la Junta de Acción Comunal (JAC) de la vereda.",
    pregunta: { _: "¿En qué sección del registro de interesados va este dato?", "¿Dónde registras que es una suposición?": "¿Dónde registras que es una suposición?" },
  },
  "gp26-ini-c13-h04-poder-interes": {
    papel: "Diriges el proyecto de la planta de agua y priorizas a los interesados.",
    caso: "Son muchos interesados y hay poco tiempo. Los ubicas en la matriz de poder e interés.",
    pregunta: { _: "¿En qué cuadrante de la matriz poder/interés va?", "¿Qué le recomiendas?": "¿Qué le recomiendas a la patrocinadora?" },
    tarjetas: { "c13h04-13": { opciones: { mejor: "Usar el modelo de prominencia", otra1: "Seguir solo con la matriz", otra2: "No clasificar a nadie más" } } },
  },
  "gp26-ini-c13-h05-direccion": {
    tarjetas: {
      "c13h05-04": "«La ingeniera sanitaria que entra a tu equipo por tres semanas.»",
      "c13h05-08": "«El gerente de la finca de Altamira, tu par, que te presta dos trabajadores.»",
    },
    papel: "Diriges el proyecto de la planta de agua potable de Altamira.",
    caso: "Para cada interesado quieres saber la dirección de su influencia: ascendente, descendente, hacia afuera o lateral.",
    pregunta: "¿Cuál es la dirección de la influencia de este interesado?",
    opciones: { ascendente: "Ascendente", descendente: "Descendente", afuera: "Hacia afuera", lateral: "Lateral" },
  },
  "gp26-ini-c13-h06-prominencia": {
    papel: "Diriges el proyecto de la planta de agua potable de Altamira.",
    caso: "Hay varios modelos para clasificar a los interesados. Cada situación pide uno distinto.",
    pregunta: "¿Qué modelo de clasificación pide esta situación?",
  },
  "gp26-pla-c13-h07-matriz-evaluacion": {
    papel: "Diriges el proyecto de la planta de agua y armas la matriz de evaluación del involucramiento.",
    caso: "Antes de la primera asamblea quieres ver el nivel actual de involucramiento (C) de cada interesado.",
    pregunta: "¿Cuál es el nivel actual de involucramiento de este interesado?",
  },
  "gp26-pla-c13-h08-plan": {
    papel: "Diriges el proyecto de la planta de agua y mantienes vigente el plan de involucramiento.",
    caso: "El plan de involucramiento de los interesados ya está aprobado. Pasan los meses y en la vereda ocurren cosas.",
    pregunta: { _: "¿Esto obliga a actualizar el plan de involucramiento?", "¿Qué técnica usas para planear con ella?": "¿Qué técnica usas para planear con ella?" },
    opciones: { si: "Sí, hay que actualizarlo", no: "No, el plan sigue igual" },
    tarjetas: {
      "c13h08-06": "Un auxiliar de la obra cambió su turno de lunes a martes.",
      "c13h08-11": { opciones: { mejor: "Análisis de causa raíz", otra1: "Votación del comité", otra2: "Estudio comparativo" } },
    },
  },
  "gp26-eje-c13-h09-gestionar": {
    papel: "Diriges el proyecto de la planta de agua y gestionas el involucramiento.",
    caso: "Es la primera asamblea en el salón comunal. Vienen las familias, la JAC y la alcaldía.",
    pregunta: { _: "¿Qué haces en este momento de la asamblea?", "¿Qué sale de esto?": "¿Qué sale de ese pedido de la asamblea?" },
    tarjetas: {
      "c13h09-01": { opciones: { mejor: "Recuerdas las reglas acordadas para las reuniones", otra1: "Suspendes la asamblea y no la vuelves a citar", otra2: "Gritas más fuerte para que te oigan" } },
      "c13h09-02": { opciones: { mejor: "Abres hoy un espacio para acordar el orden", otra1: "Lo dejas para cuando termine la obra", otra2: "Decides tú solo el orden y sigues" } },
      "c13h09-03": { opciones: { mejor: "Escuchas la propuesta y la tienes en cuenta", otra1: "La rechazas porque ya hay contratista", otra2: "Dices que sí, pero no haces nada" } },
      "c13h09-04": { opciones: { mejor: "Aclaras quién decide qué y negocias la fecha", otra1: "Prometes la fecha que pide la alcaldía", otra2: "Ignoras lo que pide la alcaldía" } },
      "c13h09-11": { pregunta: "¿Qué debe salir de esa petición de la asamblea?", opciones: { mejor: "Una solicitud de cambio", otra1: "Un cambio al contrato hoy mismo", otra2: "Nada: es solo una idea" } },
    },
  },
  "gp26-moc-c13-h10-monitorear": {
    tarjetas: { "c13h10-05": "«Seguir mes a mes cómo cambia el nivel de involucramiento actual de cada uno.»" },
    papel: "Diriges el proyecto de la planta de agua y monitoreas el involucramiento.",
    caso: "Tres meses después, la dueña del lote sigue reticente y la tubería no puede pasar por su terreno.",
    pregunta: { _: "¿Qué técnica necesitas para esto?", "Clasifica lo que entra y sale del monitoreo.": "En Monitorear el Involucramiento, ¿esto entra o sale?" },
  },
  "gp26-moc-c13-h11-taller": {
    tarjetas: { "c13h11-03": "«Comparar el involucramiento actual (C) con el deseado (D) para definir estrategias.»" },
    papel: "Escribes, para la PMO, una guía con lo que aprendiste de los interesados.",
    caso: "La planta de agua abre el mes próximo. La PMO quiere una guía para el próximo proyecto social de Altamira.",
    pregunta: { _: "¿Qué proceso de los interesados hace esta acción?", "Escoge las tres lecciones para el próximo proyecto.": "¿Esta lección va en la guía para el próximo proyecto?" },
  },
  "gp26-cie-c04-h10-beneficiadero": {
    papel: "Diriges el proyecto de la tienda de Barranquilla y repasas sus siete procesos de integración.",
    caso: "Los siete procesos de la gestión de la integración del proyecto se conectan: lo que sale de uno entra a otro.",
    pregunta: {
      "Conecta cada salida con el proceso que la recibe.": "¿Qué proceso recibe esta salida como entrada?",
      "¿Le delegas la integración?": "¿Le delegas la integración del proyecto?",
      "¿Qué cambia en tu papel?": "¿Qué cambia en tu papel de integración?",
      "Elige las tres decisiones típicas de la integración.": "¿Es una decisión típica de la integración?",
    },
    tarjetas: Object.fromEntries([
      ["4-1", "Desarrollar el Acta de Constitución del Proyecto"], ["4-2", "Desarrollar el Plan para la Dirección del Proyecto"],
      ["4-3", "Dirigir y Gestionar el Trabajo del Proyecto"], ["4-4", "Gestionar el Conocimiento del Proyecto"],
      ["4-5", "Monitorear y Controlar el Trabajo del Proyecto"], ["4-6", "Realizar el Control Integrado de Cambios"], ["4-7", "Cerrar el Proyecto o Fase"],
    ].flatMap(([n, nombre]) => [
      [`c4h10-${n}-g`, { enunciado: `Proceso: ${nombre}.`, pregunta: "¿A qué grupo de procesos pertenece este proceso?" }],
      [`c4h10-${n}-r`, { enunciado: `Proceso: ${nombre}.`, pregunta: "¿Con qué frecuencia se hace este proceso?" }],
    ]).concat([["c4h10-c3", "Información de desempeño del trabajo"]])),
  },
  "gp26-pla-c07-h01-plan-costos": {
    papel: "Diriges el proyecto de la bodega de Altamira en Santa Marta.",
    caso: "Antes de estimar un solo peso, la PMO pide el plan de gestión de los costos de la bodega.",
    pregunta: { "¿Qué técnica usas para comparar esas opciones?": "¿Qué técnica usas para comparar esas opciones?", "¿Qué costo puede subir después?": "¿Qué costo puede subir después por ese ahorro?", "¿Alguna de las tres está equivocada?": "¿Alguna de las tres áreas está equivocada?" },
  },

};

/* ─── Aplicar: el ítem de la sala con su texto claro (o null si sale) ─── */

const limpio = (t) => String(t ?? "").replace(/\s+/g, " ").trim();

export function aclarar(item) {
  const [actividad, paso] = String(item.clave).split(":");
  const a = CLARAS[actividad];
  if (!a) return item;
  if (a.fuera?.includes(paso)) return null;
  const t0 = a.tarjetas?.[paso];
  const t = typeof t0 === "string" ? { enunciado: t0 } : (t0 ?? {});
  const preguntaDe = () => {
    if (t.pregunta) return t.pregunta;
    if (typeof a.pregunta === "string") return a.pregunta;
    if (a.pregunta && typeof a.pregunta === "object") return a.pregunta[item.pregunta] ?? a.pregunta._ ?? item.pregunta;
    return item.pregunta;
  };
  const nombres = { ...(a.opciones ?? {}), ...(t.opciones ?? {}) };
  const caso = t.caso ?? a.casos?.[item.pregunta] ?? (a.caso ? [a.caso, item.casoPaso].filter(Boolean).join("\n") : item.caso);
  return {
    ...item,
    papel: limpio(a.papel ?? item.papel),
    caso: String(caso).split("\n").map(limpio).filter(Boolean).join("\n"),
    pregunta: limpio(preguntaDe()),
    enunciado: limpio(t.enunciado ?? item.enunciado),
    opciones: item.opciones.map((o) => (nombres[o.id] ? { ...o, texto: nombres[o.id] } : o)),
    subtema: t.subtema ?? a.subtemas?.[item.correcta] ?? item.subtema,
    aclarada: true,
  };
}
