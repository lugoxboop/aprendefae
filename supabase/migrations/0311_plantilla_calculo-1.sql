-- ---------------------------------------------------------------------------
-- 0311 — PLANTILLA DE MATERIAS: calculo-1 (2026-12-11)
--
-- GENERADA por scripts/temas/migracion.mjs al integrar facultades y paquetes
-- de temas/. Rango de la plantilla: 0300-0499 (nocturno.md).
--
--   c1-fun-h02-tabla-grafica             De la tabla a la gráfica             facil   · 10
--   c1-fun-h03-dominio-rango             Dominio y rango: la sombra           medio   · 25
--   c1-fun-h04-libreta                   La libreta de f(a + h)               medio   · 25
--   c1-fun-h01-es-funcion                ¿Es función?                         facil   · 10
--   c1-fun-h05-impuesto                  ¿Cuánto impuesto pagas?              medio   · 25
--   c1-fun-h06-lee-grafica               Lee la gráfica                       medio   · 25
--   c1-fun-h07-que-funcion               ¿Qué función es?                     facil   · 10
--
-- ADITIVA Y REPETIBLE: inserts con `on conflict do nothing`. No hace ALTER,
-- UPDATE ni DELETE ni toca tablas de estudiantes. Mientras la materia esté
-- «en preparación» solo el equipo la ve; las filas no muestran nada a nadie.
-- ---------------------------------------------------------------------------

insert into public.actividad_catalogo (activity_id, subject_id, topic_id, modalidad, dificultad, fp_base, etapas)
values
  ('c1-fun-h02-tabla-grafica', 'calculo-1', 'calculo-1--funciones', 'evaluativa', 'facil', 10, 1),
  ('c1-fun-h03-dominio-rango', 'calculo-1', 'calculo-1--funciones', 'evaluativa', 'medio', 25, 1),
  ('c1-fun-h04-libreta', 'calculo-1', 'calculo-1--funciones', 'evaluativa', 'medio', 25, 1),
  ('c1-fun-h01-es-funcion', 'calculo-1', 'calculo-1--funciones', 'evaluativa', 'facil', 10, 1),
  ('c1-fun-h05-impuesto', 'calculo-1', 'calculo-1--funciones', 'evaluativa', 'medio', 25, 1),
  ('c1-fun-h06-lee-grafica', 'calculo-1', 'calculo-1--funciones', 'evaluativa', 'medio', 25, 1),
  ('c1-fun-h07-que-funcion', 'calculo-1', 'calculo-1--funciones', 'evaluativa', 'facil', 10, 1)
on conflict (activity_id) do nothing;
