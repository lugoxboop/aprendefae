-- ---------------------------------------------------------------------------
-- 0327 — PLANTILLA DE MATERIAS: prospectiva (2026-12-13)
--
-- GENERADA por scripts/temas/migracion.mjs al integrar facultades y paquetes
-- de temas/. Rango de la plantilla: 0300-0499 (nocturno.md).
--
--   pro-de-h01-delphi-o-no               ¿Delphi o no?                        facil   · 10
--   pro-de-h02-ordena-rondas             Ordena las rondas                    medio   · 25
--   pro-de-h03-pasa-el-umbral            ¿Pasa el umbral?                     medio   · 25
--   pro-de-h04-encuentra-error           Encuentra el error                   medio   · 25
--   pro-de-h05-delphi-o-abaco            ¿Delphi o ábaco?                     medio   · 25
--   pro-de-h06-arregla-la-pregunta       Arregla la pregunta                  dificil · 50
--   pro-de-h07-repaso                    Repaso mezclado T5–T8                medio   · 25
--
-- ADITIVA Y REPETIBLE: inserts con `on conflict do nothing`. No hace ALTER,
-- UPDATE ni DELETE ni toca tablas de estudiantes. Mientras la materia esté
-- «en preparación» solo el equipo la ve; las filas no muestran nada a nadie.
-- ---------------------------------------------------------------------------

insert into public.actividad_catalogo (activity_id, subject_id, topic_id, modalidad, dificultad, fp_base, etapas)
values
  ('pro-de-h01-delphi-o-no', 'prospectiva', 'prospectiva--delphi', 'evaluativa', 'facil', 10, 1),
  ('pro-de-h02-ordena-rondas', 'prospectiva', 'prospectiva--delphi', 'evaluativa', 'medio', 25, 1),
  ('pro-de-h03-pasa-el-umbral', 'prospectiva', 'prospectiva--delphi', 'evaluativa', 'medio', 25, 1),
  ('pro-de-h04-encuentra-error', 'prospectiva', 'prospectiva--delphi', 'evaluativa', 'medio', 25, 1),
  ('pro-de-h05-delphi-o-abaco', 'prospectiva', 'prospectiva--delphi', 'evaluativa', 'medio', 25, 1),
  ('pro-de-h06-arregla-la-pregunta', 'prospectiva', 'prospectiva--delphi', 'evaluativa', 'dificil', 50, 1),
  ('pro-de-h07-repaso', 'prospectiva', 'prospectiva--delphi', 'evaluativa', 'medio', 25, 1)
on conflict (activity_id) do nothing;
