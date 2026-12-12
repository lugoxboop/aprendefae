-- ---------------------------------------------------------------------------
-- 0320 — PLANTILLA DE MATERIAS: prospectiva (2026-12-12)
--
-- GENERADA por scripts/temas/migracion.mjs al integrar facultades y paquetes
-- de temas/. Rango de la plantilla: 0300-0499 (nocturno.md).
--
--   pro-pfu-h01-prospectiva-o-pronostico ¿Prospectiva o pronóstico?           facil   · 10
--   pro-pfu-h02-que-actitud              ¿Qué actitud es?                     medio   · 25
--   pro-pfu-h03-tres-columnas            Arma el plan en tres columnas        medio   · 25
--   pro-pfu-h04-encuentra-error          Encuentra el error                   medio   · 25
--   pro-pfu-h05-que-barrera              ¿Qué barrera es?                     facil   · 10
--   pro-pfu-h06-corto-o-largo            ¿Corto o largo plazo?                medio   · 25
--   pro-pfu-h07-variables                Endógena, exógena o de estado        medio   · 25
--   pro-pfu-h08-r-o-b                    ¿R o B?                              dificil · 50
--   pro-pfu-h09-sintoma-o-fundamental    Síntoma o fundamental                dificil · 50
--   pro-pfu-h10-repaso                   Repaso: la asamblea                  medio   · 25
--
-- ADITIVA Y REPETIBLE: inserts con `on conflict do nothing`. No hace ALTER,
-- UPDATE ni DELETE ni toca tablas de estudiantes. Mientras la materia esté
-- «en preparación» solo el equipo la ve; las filas no muestran nada a nadie.
-- ---------------------------------------------------------------------------

insert into public.actividad_catalogo (activity_id, subject_id, topic_id, modalidad, dificultad, fp_base, etapas)
values
  ('pro-pfu-h01-prospectiva-o-pronostico', 'prospectiva', 'prospectiva--pensar-el-futuro', 'evaluativa', 'facil', 10, 1),
  ('pro-pfu-h02-que-actitud', 'prospectiva', 'prospectiva--pensar-el-futuro', 'evaluativa', 'medio', 25, 1),
  ('pro-pfu-h03-tres-columnas', 'prospectiva', 'prospectiva--pensar-el-futuro', 'evaluativa', 'medio', 25, 1),
  ('pro-pfu-h04-encuentra-error', 'prospectiva', 'prospectiva--pensar-el-futuro', 'evaluativa', 'medio', 25, 1),
  ('pro-pfu-h05-que-barrera', 'prospectiva', 'prospectiva--pensar-el-futuro', 'evaluativa', 'facil', 10, 1),
  ('pro-pfu-h06-corto-o-largo', 'prospectiva', 'prospectiva--pensar-el-futuro', 'evaluativa', 'medio', 25, 1),
  ('pro-pfu-h07-variables', 'prospectiva', 'prospectiva--pensar-el-futuro', 'evaluativa', 'medio', 25, 1),
  ('pro-pfu-h08-r-o-b', 'prospectiva', 'prospectiva--pensar-el-futuro', 'evaluativa', 'dificil', 50, 1),
  ('pro-pfu-h09-sintoma-o-fundamental', 'prospectiva', 'prospectiva--pensar-el-futuro', 'evaluativa', 'dificil', 50, 1),
  ('pro-pfu-h10-repaso', 'prospectiva', 'prospectiva--pensar-el-futuro', 'evaluativa', 'medio', 25, 1)
on conflict (activity_id) do nothing;
