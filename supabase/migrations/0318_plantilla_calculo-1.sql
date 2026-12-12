-- ---------------------------------------------------------------------------
-- 0318 — PLANTILLA DE MATERIAS: calculo-1 (2026-12-12)
--
-- GENERADA por scripts/temas/migracion.mjs al integrar facultades y paquetes
-- de temas/. Rango de la plantilla: 0300-0499 (nocturno.md).
--
--   c1-raz-h01-ritmo                     ¿A qué ritmo crece?                  medio   · 25
--   c1-raz-h02-uno-mas                   Mil beneficiarios más                medio   · 25
--   c1-raz-h03-encuentra-error           Encuentra el error                   medio   · 25
--   c1-raz-h04-frase                     Escribe la frase                     medio   · 25
--   c1-raz-h05-cual-costo                ¿Marginal, promedio o total?         facil   · 10
--
-- ADITIVA Y REPETIBLE: inserts con `on conflict do nothing`. No hace ALTER,
-- UPDATE ni DELETE ni toca tablas de estudiantes. Mientras la materia esté
-- «en preparación» solo el equipo la ve; las filas no muestran nada a nadie.
-- ---------------------------------------------------------------------------

insert into public.actividad_catalogo (activity_id, subject_id, topic_id, modalidad, dificultad, fp_base, etapas)
values
  ('c1-raz-h01-ritmo', 'calculo-1', 'calculo-1--razones-de-cambio', 'evaluativa', 'medio', 25, 1),
  ('c1-raz-h02-uno-mas', 'calculo-1', 'calculo-1--razones-de-cambio', 'evaluativa', 'medio', 25, 1),
  ('c1-raz-h03-encuentra-error', 'calculo-1', 'calculo-1--razones-de-cambio', 'evaluativa', 'medio', 25, 1),
  ('c1-raz-h04-frase', 'calculo-1', 'calculo-1--razones-de-cambio', 'evaluativa', 'medio', 25, 1),
  ('c1-raz-h05-cual-costo', 'calculo-1', 'calculo-1--razones-de-cambio', 'evaluativa', 'facil', 10, 1)
on conflict (activity_id) do nothing;
