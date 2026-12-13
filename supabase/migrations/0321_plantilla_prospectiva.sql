-- ---------------------------------------------------------------------------
-- 0321 — PLANTILLA DE MATERIAS: prospectiva (2026-12-13)
--
-- GENERADA por scripts/temas/migracion.mjs al integrar facultades y paquetes
-- de temas/. Rango de la plantilla: 0300-0499 (nocturno.md).
--
--   pro-est-h01-plan-o-pauta             ¿Plan o pauta?                       facil   · 10
--   pro-est-h02-deliberada-o-emergente   ¿Deliberada o emergente?             medio   · 25
--   pro-est-h03-ocho-tipos               Los ocho tipos                       dificil · 50
--   pro-est-h04-posicion-o-perspectiva   ¿Posición o perspectiva?             medio   · 25
--   pro-est-h05-que-p-es                 ¿Qué P es?                           medio   · 25
--   pro-est-h06-encuentra-error          Encuentra el error                   medio   · 25
--   pro-est-h07-ordena-q0-q4             Ordena Q0–Q4                         facil   · 10
--   pro-est-h08-que-estrategia           ¿Arriesgada, robusta o flexible?     medio   · 25
--   pro-est-h09-repaso                   Repaso: la junta directiva           medio   · 25
--
-- ADITIVA Y REPETIBLE: inserts con `on conflict do nothing`. No hace ALTER,
-- UPDATE ni DELETE ni toca tablas de estudiantes. Mientras la materia esté
-- «en preparación» solo el equipo la ve; las filas no muestran nada a nadie.
-- ---------------------------------------------------------------------------

insert into public.actividad_catalogo (activity_id, subject_id, topic_id, modalidad, dificultad, fp_base, etapas)
values
  ('pro-est-h01-plan-o-pauta', 'prospectiva', 'prospectiva--estrategia', 'evaluativa', 'facil', 10, 1),
  ('pro-est-h02-deliberada-o-emergente', 'prospectiva', 'prospectiva--estrategia', 'evaluativa', 'medio', 25, 1),
  ('pro-est-h03-ocho-tipos', 'prospectiva', 'prospectiva--estrategia', 'evaluativa', 'dificil', 50, 1),
  ('pro-est-h04-posicion-o-perspectiva', 'prospectiva', 'prospectiva--estrategia', 'evaluativa', 'medio', 25, 1),
  ('pro-est-h05-que-p-es', 'prospectiva', 'prospectiva--estrategia', 'evaluativa', 'medio', 25, 1),
  ('pro-est-h06-encuentra-error', 'prospectiva', 'prospectiva--estrategia', 'evaluativa', 'medio', 25, 1),
  ('pro-est-h07-ordena-q0-q4', 'prospectiva', 'prospectiva--estrategia', 'evaluativa', 'facil', 10, 1),
  ('pro-est-h08-que-estrategia', 'prospectiva', 'prospectiva--estrategia', 'evaluativa', 'medio', 25, 1),
  ('pro-est-h09-repaso', 'prospectiva', 'prospectiva--estrategia', 'evaluativa', 'medio', 25, 1)
on conflict (activity_id) do nothing;
