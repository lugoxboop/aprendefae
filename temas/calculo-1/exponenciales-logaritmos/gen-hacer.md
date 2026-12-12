# Cálculo 1 · T5 Exponenciales y logaritmos · los Hacer de Gen — casillas

> Etapa `exponenciales-logaritmos.actividades` de la orden `0004-calculo-1-gri`.
> Plan: `temas/calculo-1/exponenciales-logaritmos/plan.md` (Noether, en main), §4 «Actividades de Gen».
> **Se marca cada casilla al subir su pieza**; el turno siguiente retoma en la primera sin marcar.
> Nada visible a estudiantes: el paquete va en `estado: "preparacion"`.
> La spec completa de cada pieza (ingenio, contexto, rol, reto, ítems con su retro, visual,
> respaldo) está en la cabecera y en los datos de su archivo `piezas/hNN-*.jsx`.

## Decisiones de Gen (reversibles, anotadas también en la orden)

1. **Hilo de historia, el del plan §1:** población y difusión. La noticia falsa que se duplica cada
   hora y el padrón electoral que crece un porcentaje fijo. El estudiante sigue siendo **analista de
   datos de la campaña** (mismo papel que en T3 y T4). Teo (zorro) trae los encargos; el conejo es
   el pasante que hace cuentas y se equivoca; el gato comprueba con un número.
2. **Lo común no se copia:** personajes, escena, ronda, cajones, máquina, plano y pizarra vienen de
   T3 (`funciones/piezas/comun-hacer.jsx`, en main). El evaluador (^, ln, log, e) es el de Cálculo 1
   (`comun/revisar.js`). Lo nuevo, sin cuento, va en `piezas/comun-hacer.jsx` (revisor de fórmulas
   por función, número con redondeo pedido, traductor exponencial ↔ logaritmo, libreta de renglones);
   T6 interés compuesto lo puede importar. El revisor por función de T4 (PR #944) aún no está en
   main; el de aquí es el mismo criterio (rejilla de 97 x) y se une cuando Erwin integre los dos.
3. **Un Hacer por fila del plan §4 (7). A-B-C-D: solo h06** (1 de 7), con el gato que mete cada
   candidato en los argumentos; h06 va al caso del día y a la sala.
4. **Imágenes:** este turno no tiene acceso al generador de Gemini; se usan ilustrados del catálogo
   ya revisados (`public/gestion-proyectos/ilustrados/`): celular, pancarta, pendón, urna, tarima,
   sumadora, libreta, calculadora. A mano solo lo exacto: curvas, tablas y fórmulas.
5. **Teclado (#849):** las fórmulas se escriben con teclas propias y se corrigen por función; los
   números con decimales aceptan el redondeo pedido (tolerancia), como los Aprender de Noether.

## Casillas (una por Hacer del plan §4)

| | Id | Idea | Nombre | Mecánica | Dific. |
|---|---|---|---|---|---|
| [x] | c1-exp-h01-crece-decrece | L1 (E-L6) | ¿Crece o se apaga? | Llevar cada tarjeta a su cajón; la curva muestra el salto × a | fácil |
| [x] | c1-exp-h02-deshaz-maquina | L3 (E-L1) | Deshaz la máquina | Escribir f⁻¹(número) y f⁻¹(x); la máquina corre al revés | medio |
| [x] | c1-exp-h03-traduce | L4 | Traduce | Llenar las casillas de la otra forma tocando fichas | fácil |
| [ ] | c1-exp-h04-encuentra-error | L5 (E-L2, E-L3) | Encuentra el error | Tocar el renglón malo de la libreta y elegir el arreglo | medio |
| [ ] | c1-exp-h05-cuando-duplica | L7 (E-L4) | ¿Cuándo se duplica? | Escribir el tiempo; el punto corre por la curva hasta la meta | medio |
| [ ] | c1-exp-h06-sirve-solucion | L8 (E-L5) | ¿Sirve esta solución? | A-B-C-D (la única) con el gato probando los argumentos | medio |
| [ ] | c1-exp-h07-mezclado | Repaso | El tablero del día | 6 retos mezclados (M3) | difícil |
