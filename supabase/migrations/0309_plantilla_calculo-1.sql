-- ---------------------------------------------------------------------------
-- 0309 — PLANTILLA DE MATERIAS: calculo-1 (2026-12-11)
--
-- GENERADA por scripts/temas/migracion.mjs al integrar facultades y paquetes
-- de temas/. Rango de la plantilla: 0300-0499 (nocturno.md).
--
--   c1-des-h01-umbral                    El umbral en la recta                facil   · 10
--   c1-des-h02-despeja                   Despeja el tope                      facil   · 10
--   c1-des-h03-libreta                   La libreta del escrutinio            medio   · 25
--   c1-des-h04-dos-topes                 Entre dos topes                      medio   · 25
--   c1-des-h05-tabla-viva                La tabla de signos viva              medio   · 25
--   c1-des-h06-incluyo                   ¿Lo incluyo o no?                    medio   · 25
--   c1-des-h07-margen                    El margen de error                   medio   · 25
--   c1-des-h08-mezclado                  Mezclado: ¿qué tipo es?              dificil · 50
--
-- ADITIVA Y REPETIBLE: inserts con `on conflict do nothing`. No hace ALTER,
-- UPDATE ni DELETE ni toca tablas de estudiantes. Mientras la materia esté
-- «en preparación» solo el equipo la ve; las filas no muestran nada a nadie.
-- ---------------------------------------------------------------------------

insert into public.actividad_catalogo (activity_id, subject_id, topic_id, modalidad, dificultad, fp_base, etapas)
values
  ('c1-des-h01-umbral', 'calculo-1', 'calculo-1--desigualdades', 'evaluativa', 'facil', 10, 1),
  ('c1-des-h02-despeja', 'calculo-1', 'calculo-1--desigualdades', 'evaluativa', 'facil', 10, 1),
  ('c1-des-h03-libreta', 'calculo-1', 'calculo-1--desigualdades', 'evaluativa', 'medio', 25, 1),
  ('c1-des-h04-dos-topes', 'calculo-1', 'calculo-1--desigualdades', 'evaluativa', 'medio', 25, 1),
  ('c1-des-h05-tabla-viva', 'calculo-1', 'calculo-1--desigualdades', 'evaluativa', 'medio', 25, 1),
  ('c1-des-h06-incluyo', 'calculo-1', 'calculo-1--desigualdades', 'evaluativa', 'medio', 25, 1),
  ('c1-des-h07-margen', 'calculo-1', 'calculo-1--desigualdades', 'evaluativa', 'medio', 25, 1),
  ('c1-des-h08-mezclado', 'calculo-1', 'calculo-1--desigualdades', 'evaluativa', 'dificil', 50, 1)
on conflict (activity_id) do nothing;
