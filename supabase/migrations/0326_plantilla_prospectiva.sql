-- ---------------------------------------------------------------------------
-- 0326 — PLANTILLA DE MATERIAS: prospectiva (2026-12-13)
--
-- GENERADA por scripts/temas/migracion.mjs al integrar facultades y paquetes
-- de temas/. Rango de la plantilla: 0300-0499 (nocturno.md).
--
--   pro-ja-h01-actor-o-no                ¿Actor o no?                         facil   · 10
--   pro-ja-h02-llena-la-matriz           Llena la matriz de posiciones        medio   · 25
--   pro-ja-h03-quienes-se-alian          ¿Quiénes se alían?                   medio   · 25
--   pro-ja-h04-dominante-o-dominado      ¿Dominante o dominado?               medio   · 25
--   pro-ja-h05-encuentra-error           Encuentra el error                   medio   · 25
--   pro-ja-h06-que-alianza-crece         ¿Qué alianza crece?                  dificil · 50
--   pro-ja-h07-repaso                    Repaso mezclado T5–T7                medio   · 25
--
-- ADITIVA Y REPETIBLE: inserts con `on conflict do nothing`. No hace ALTER,
-- UPDATE ni DELETE ni toca tablas de estudiantes. Mientras la materia esté
-- «en preparación» solo el equipo la ve; las filas no muestran nada a nadie.
-- ---------------------------------------------------------------------------

insert into public.actividad_catalogo (activity_id, subject_id, topic_id, modalidad, dificultad, fp_base, etapas)
values
  ('pro-ja-h01-actor-o-no', 'prospectiva', 'prospectiva--juego-de-actores', 'evaluativa', 'facil', 10, 1),
  ('pro-ja-h02-llena-la-matriz', 'prospectiva', 'prospectiva--juego-de-actores', 'evaluativa', 'medio', 25, 1),
  ('pro-ja-h03-quienes-se-alian', 'prospectiva', 'prospectiva--juego-de-actores', 'evaluativa', 'medio', 25, 1),
  ('pro-ja-h04-dominante-o-dominado', 'prospectiva', 'prospectiva--juego-de-actores', 'evaluativa', 'medio', 25, 1),
  ('pro-ja-h05-encuentra-error', 'prospectiva', 'prospectiva--juego-de-actores', 'evaluativa', 'medio', 25, 1),
  ('pro-ja-h06-que-alianza-crece', 'prospectiva', 'prospectiva--juego-de-actores', 'evaluativa', 'dificil', 50, 1),
  ('pro-ja-h07-repaso', 'prospectiva', 'prospectiva--juego-de-actores', 'evaluativa', 'medio', 25, 1)
on conflict (activity_id) do nothing;
