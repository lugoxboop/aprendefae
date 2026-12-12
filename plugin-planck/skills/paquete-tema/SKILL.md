---
name: paquete-tema
description: Valida un paquete de tema de AprendeFAE (la carpeta del tema dentro de temas, por materia) contra el formato antes de integrarlo. Úsala antes de meter un tema a la página.
---

Corre el revisor del paquete (`node scripts/temas/indexar.mjs --revisar`). Comprueba que `piezas.json` tenga por cada pieza: id, tipo (Aprender/video/Hacer), concepto y subtema, dificultad y FP, orden en el camino, bases que necesita, y si sirve para el caso del día o la sala. **Si falta un campo, devuelve el paquete con la causa.** Los videos van al almacenamiento del proyecto, nunca al repo. Detalle: `paquete-de-tema.md`.
