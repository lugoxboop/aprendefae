-- ---------------------------------------------------------------------------
-- 0322 — PLANTILLA DE MATERIAS: prospectiva (2026-12-13)
--
-- GENERADA por scripts/temas/migracion.mjs al integrar facultades y paquetes
-- de temas/. Rango de la plantilla: 0300-0499 (nocturno.md).
--
--   pro-mv-h01-ordena-modelo             Ordena el modelo                     facil   · 10
--   pro-mv-h02-que-sale                  ¿Qué sale de cada paso?              medio   · 25
--   pro-mv-h03-que-herramienta           ¿Qué herramienta va aquí?            medio   · 25
--   pro-mv-h04-encuentra-error           Encuentra el error                   medio   · 25
--   pro-mv-h05-apuesta-o-probable        ¿Apuesta o probable?                 medio   · 25
--   pro-mv-h06-repaso                    Repaso mezclado T1–T3                medio   · 25
--
-- ADITIVA Y REPETIBLE: inserts con `on conflict do nothing`. No hace ALTER,
-- UPDATE ni DELETE ni toca tablas de estudiantes. Mientras la materia esté
-- «en preparación» solo el equipo la ve; las filas no muestran nada a nadie.
-- ---------------------------------------------------------------------------

insert into public.actividad_catalogo (activity_id, subject_id, topic_id, modalidad, dificultad, fp_base, etapas)
values
  ('pro-mv-h01-ordena-modelo', 'prospectiva', 'prospectiva--modelo-voluntarista', 'evaluativa', 'facil', 10, 1),
  ('pro-mv-h02-que-sale', 'prospectiva', 'prospectiva--modelo-voluntarista', 'evaluativa', 'medio', 25, 1),
  ('pro-mv-h03-que-herramienta', 'prospectiva', 'prospectiva--modelo-voluntarista', 'evaluativa', 'medio', 25, 1),
  ('pro-mv-h04-encuentra-error', 'prospectiva', 'prospectiva--modelo-voluntarista', 'evaluativa', 'medio', 25, 1),
  ('pro-mv-h05-apuesta-o-probable', 'prospectiva', 'prospectiva--modelo-voluntarista', 'evaluativa', 'medio', 25, 1),
  ('pro-mv-h06-repaso', 'prospectiva', 'prospectiva--modelo-voluntarista', 'evaluativa', 'medio', 25, 1)
on conflict (activity_id) do nothing;
