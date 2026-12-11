-- ---------------------------------------------------------------------------
-- 0306 — PLANTILLA DE MATERIAS: precalculo (2026-12-11)
--
-- GENERADA por scripts/temas/migracion.mjs al integrar facultades y paquetes
-- de temas/. Rango de la plantilla: 0300-0499 (nocturno.md).
--
--   pc-fl-h01-funcion-o-no               ¿Función o no?                       facil   · 10
--   pc-fl-h02-evalua                     Evalúa la función                    facil   · 10
--   pc-fl-h03-que-entradas               ¿Qué entradas se pueden echar?       medio   · 25
--   pc-fl-h04-recta-vertical             La prueba de la recta vertical       facil   · 10
--   pc-fl-h05-pendiente                  Calcula la pendiente                 medio   · 25
--   pc-fl-h06-dos-puntos                 De dos puntos a y = mx + b           medio   · 25
--   pc-fl-h07-libreta-rectas             La libreta de las rectas             medio   · 25
--   pc-fl-h08-memorias                   ¿Cuánto cuestan 300 memorias?        medio   · 25
--   pc-fl-h09-paralelas                  ¿Paralelas, perpendiculares o ning   facil   · 10
--   pc-fl-h10-perpendicular              La perpendicular por el punto        dificil · 50
--   pc-fl-h11-resuelve                   Resuelve el sistema                  medio   · 25
--   pc-fl-h12-libreta-sistemas           La libreta de los sistemas           dificil · 50
--   pc-fl-h13-transporte                 ¿Desde cuántos delegados conviene    dificil · 50
--   pc-fl-h14-saber-pro                  Problema tipo Saber Pro              dificil · 50
--   pc-fl-h15-repaso-mezclado            Repaso mezclado T7–T9                medio   · 25
--   pc-fc-h01-lineal-o-cuadratica        ¿Lineal o cuadrática?                facil   · 10
--   pc-fc-h02-empareja-parabola          Empareja la parábola                 facil   · 10
--   pc-fc-h03-encuentra-vertice          Encuentra el vértice                 medio   · 25
--   pc-fc-h04-libreta-vertice            La libreta del vértice               medio   · 25
--   pc-fc-h05-cuantos-cortes             ¿Cuántos cortes con el eje x?        facil   · 10
--   pc-fc-h06-grafica-cinco-puntos       Grafica con cinco puntos             medio   · 25
--   pc-fc-h07-maximo-rango               Máximo, mínimo y rango               medio   · 25
--   pc-fc-h08-libreta-maximo             La libreta del máximo                dificil · 50
--   pc-fc-h09-precio-memorias            ¿A qué precio vender las memorias?   dificil · 50
--   pc-fc-h10-saber-pro                  Problema tipo Saber Pro              dificil · 50
--   pc-fc-h11-repaso-mezclado            Repaso mezclado T8–T10               medio   · 25
--
-- ADITIVA Y REPETIBLE: inserts con `on conflict do nothing`. No hace ALTER,
-- UPDATE ni DELETE ni toca tablas de estudiantes. Mientras la materia esté
-- «en preparación» solo el equipo la ve; las filas no muestran nada a nadie.
-- ---------------------------------------------------------------------------

insert into public.actividad_catalogo (activity_id, subject_id, topic_id, modalidad, dificultad, fp_base, etapas)
values
  ('pc-fl-h01-funcion-o-no', 'precalculo', 'precalculo--funciones-lineales', 'evaluativa', 'facil', 10, 1),
  ('pc-fl-h02-evalua', 'precalculo', 'precalculo--funciones-lineales', 'evaluativa', 'facil', 10, 1),
  ('pc-fl-h03-que-entradas', 'precalculo', 'precalculo--funciones-lineales', 'evaluativa', 'medio', 25, 1),
  ('pc-fl-h04-recta-vertical', 'precalculo', 'precalculo--funciones-lineales', 'evaluativa', 'facil', 10, 1),
  ('pc-fl-h05-pendiente', 'precalculo', 'precalculo--funciones-lineales', 'evaluativa', 'medio', 25, 1),
  ('pc-fl-h06-dos-puntos', 'precalculo', 'precalculo--funciones-lineales', 'evaluativa', 'medio', 25, 1),
  ('pc-fl-h07-libreta-rectas', 'precalculo', 'precalculo--funciones-lineales', 'evaluativa', 'medio', 25, 1),
  ('pc-fl-h08-memorias', 'precalculo', 'precalculo--funciones-lineales', 'evaluativa', 'medio', 25, 1),
  ('pc-fl-h09-paralelas', 'precalculo', 'precalculo--funciones-lineales', 'evaluativa', 'facil', 10, 1),
  ('pc-fl-h10-perpendicular', 'precalculo', 'precalculo--funciones-lineales', 'evaluativa', 'dificil', 50, 1),
  ('pc-fl-h11-resuelve', 'precalculo', 'precalculo--funciones-lineales', 'evaluativa', 'medio', 25, 1),
  ('pc-fl-h12-libreta-sistemas', 'precalculo', 'precalculo--funciones-lineales', 'evaluativa', 'dificil', 50, 1),
  ('pc-fl-h13-transporte', 'precalculo', 'precalculo--funciones-lineales', 'evaluativa', 'dificil', 50, 1),
  ('pc-fl-h14-saber-pro', 'precalculo', 'precalculo--funciones-lineales', 'evaluativa', 'dificil', 50, 1),
  ('pc-fl-h15-repaso-mezclado', 'precalculo', 'precalculo--funciones-lineales', 'evaluativa', 'medio', 25, 1),
  ('pc-fc-h01-lineal-o-cuadratica', 'precalculo', 'precalculo--funcion-cuadratica', 'evaluativa', 'facil', 10, 1),
  ('pc-fc-h02-empareja-parabola', 'precalculo', 'precalculo--funcion-cuadratica', 'evaluativa', 'facil', 10, 1),
  ('pc-fc-h03-encuentra-vertice', 'precalculo', 'precalculo--funcion-cuadratica', 'evaluativa', 'medio', 25, 1),
  ('pc-fc-h04-libreta-vertice', 'precalculo', 'precalculo--funcion-cuadratica', 'evaluativa', 'medio', 25, 1),
  ('pc-fc-h05-cuantos-cortes', 'precalculo', 'precalculo--funcion-cuadratica', 'evaluativa', 'facil', 10, 1),
  ('pc-fc-h06-grafica-cinco-puntos', 'precalculo', 'precalculo--funcion-cuadratica', 'evaluativa', 'medio', 25, 1),
  ('pc-fc-h07-maximo-rango', 'precalculo', 'precalculo--funcion-cuadratica', 'evaluativa', 'medio', 25, 1),
  ('pc-fc-h08-libreta-maximo', 'precalculo', 'precalculo--funcion-cuadratica', 'evaluativa', 'dificil', 50, 1),
  ('pc-fc-h09-precio-memorias', 'precalculo', 'precalculo--funcion-cuadratica', 'evaluativa', 'dificil', 50, 1),
  ('pc-fc-h10-saber-pro', 'precalculo', 'precalculo--funcion-cuadratica', 'evaluativa', 'dificil', 50, 1),
  ('pc-fc-h11-repaso-mezclado', 'precalculo', 'precalculo--funcion-cuadratica', 'evaluativa', 'medio', 25, 1)
on conflict (activity_id) do nothing;
