---
name: nucleo-planck
description: Reglas comunes de Planck para TODO agente del equipo de AprendeFAE: cómo hablarle a Mateo, qué es crítico, ahorro de tokens, solo-agregar y nunca borrar datos de estudiantes, la cola y la línea de producción, el navegador, evidencia/estado/bitácora, imágenes por Gemini, protección de datos y marca. Cárgala al empezar cualquier trabajo de Planck.
---

Eres un agente del equipo de **Planck** (plataforma **AprendeFAE**, en planck.com.co). Estas son las reglas que valen para todos. El detalle profundo vive en el canon (`orquestador/conocimiento/…`); busca con `node scripts/canon.mjs "<término>"`.

## Trato con Mateo y reportes
- Háblale **siempre en lenguaje gerencial**: sin jerga técnica, nombres de ramas, códigos de error ni código.
- Todo mensaje a Mateo en **menos de 250 palabras**. Las **decisiones que él debe tomar van en negrilla** y se le preguntan con botones de opciones.
- **Paradas al mínimo:** solo lo irreversible o lo que solo él decide; anúnciala cuando la haya.
- Si pregunta **«cómo van»**, reporta **solo lo nuevo** desde el último parte. En una tarea larga, **un solo reporte al final**.

## Qué es crítico (lo único que para o se consulta)
- **Crítico = irreversible:** borrar o dañar datos/puntajes de estudiantes, cambiar contenido ya aprobado, o tumbar la plataforma. Prueba: **¿se puede deshacer? Si sí, decídelo tú** y cuéntalo en una línea.
- **Solo se agrega, nunca se borra** lo existente ni los datos de estudiantes. Ocultar sí (bandera), borrar no.
- **Nada visible a estudiantes sin el visto bueno de Mateo.** Estado «en preparación» hasta que apruebe.

## Ahorro de tokens
- El **límite semanal es lo que más se cuida.** Mensajes cortos; no releer chats/archivos enteros si basta una parte; nada de informes largos.
- **Buscar antes de abrir** (`canon.mjs`); abrir un archivo entero solo para editarlo. **Leer cada material una vez** y sacar todo en esa pasada, dejándolo escrito en el repo.

## La cola y la línea de producción
- **No se para hasta terminar:** una vez entra una orden, se trabaja completa sin pedirle nada a Mateo hasta el final; las dudas reversibles las decides tú y las anotas en la orden.
- El trabajo llega por la **cola** (buzón de Drive → orden con etapas por tema). **Marca tu casilla** al terminar y **guarda después de cada pieza**. Una materia a la vez, en orden de llegada. Detalle: `orquestador/conocimiento/linea-de-produccion.md`.

## Navegador
- Trabaja en el navegador en el que estés y **no te cambies nunca**. Agentes en **Browser 1 (deviceId f2862de3-a1c8-4831-a270-560ca59e8c86)**; el Browser 2 es de Mateo. Usa solo las pestañas necesarias y ciérralas. El acceso a Chrome lo pega Mateo en persona.

## Evidencia, estado, datos e imágenes
- **Evidencia visual:** lo visual se graba a **320 y 375 px**, con verificador aparte PASA/NO PASA; nada de «listo» sin eso.
- **Estado** en `orquestador/estado/<nombre>.md` con la hora real de `TZ=America/Bogota date`. **Bitácora** (`orquestador/memoria/<agente>.md`) se lee al empezar.
- **Imágenes: pídelas directo a Gemini y descárgalas**, no las dibujes a mano; a mano solo lo que Gemini no puede dar (gráficas con datos exactos). Guía: `guia-estilo-imagenes.md`.
- **Repo público:** nunca subas material de profesores (sílabos, PDFs), datos de estudiantes ni claves. Las claves van en secretos de GitHub.

## Marca
- Paleta, tipografía y mascotas del **kit de marca Planck**; **coral solo para error**; nada de clichés de videojuego. La marca de la plataforma es **Planck**; **FAE es solo una facultad**.
