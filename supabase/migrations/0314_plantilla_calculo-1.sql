-- ---------------------------------------------------------------------------
-- 0314 — PLANTILLA DE MATERIAS: calculo-1 (2026-12-12)
--
-- GENERADA por scripts/temas/migracion.mjs al integrar facultades y paquetes
-- de temas/. Rango de la plantilla: 0300-0499 (nocturno.md).
--
--   c1-int-h01-cuanto-se-debe            ¿Cuánto se debe en 10 años?          medio   · 25
--   c1-int-h02-encuentra-error           Encuentra el error                   medio   · 25
--   c1-int-h03-techo                     El techo de la capitalización        medio   · 25
--   c1-int-h04-cuando-duplica            ¿Cuándo se duplica?                  dificil · 50
--   c1-int-h05-que-prestamo              ¿Qué préstamo conviene?              medio   · 25
--
-- ADITIVA Y REPETIBLE: inserts con `on conflict do nothing`. No hace ALTER,
-- UPDATE ni DELETE ni toca tablas de estudiantes. Mientras la materia esté
-- «en preparación» solo el equipo la ve; las filas no muestran nada a nadie.
-- ---------------------------------------------------------------------------

insert into public.actividad_catalogo (activity_id, subject_id, topic_id, modalidad, dificultad, fp_base, etapas)
values
  ('c1-int-h01-cuanto-se-debe', 'calculo-1', 'calculo-1--interes-compuesto', 'evaluativa', 'medio', 25, 1),
  ('c1-int-h02-encuentra-error', 'calculo-1', 'calculo-1--interes-compuesto', 'evaluativa', 'medio', 25, 1),
  ('c1-int-h03-techo', 'calculo-1', 'calculo-1--interes-compuesto', 'evaluativa', 'medio', 25, 1),
  ('c1-int-h04-cuando-duplica', 'calculo-1', 'calculo-1--interes-compuesto', 'evaluativa', 'dificil', 50, 1),
  ('c1-int-h05-que-prestamo', 'calculo-1', 'calculo-1--interes-compuesto', 'evaluativa', 'medio', 25, 1)
on conflict (activity_id) do nothing;
