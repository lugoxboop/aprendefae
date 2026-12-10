-- ---------------------------------------------------------------------------
-- 0303 — PLANTILLA DE MATERIAS: precalculo (2026-12-10)
--
-- GENERADA por scripts/temas/migracion.mjs al integrar facultades y paquetes
-- de temas/. Rango de la plantilla: 0300-0499 (nocturno.md).
--
--   pc-fr-h01-valores-prohibidos         Los valores prohibidos               facil   · 10
--   pc-fr-h03-costo-delegado             Costo por delegado                   medio   · 25
--   pc-fr-h04-libreta-division           La libreta del pasante               medio   · 25
--   pc-fr-h05-menos-reparte              El menos que reparte                 medio   · 25
--   pc-fr-h06-denominador-comun          El denominador común                 medio   · 25
--   pc-fr-h07-traductores                Los dos traductores                  dificil · 50
--   pc-fr-h08-igual-distinto             ¿Igual o distinto?                   facil   · 10
--   pc-fr-h09-fraccion-compleja          El edificio de fracciones            dificil · 50
--   pc-fr-h10-repaso                     Repaso de la cumbre                  medio   · 25
--
-- ADITIVA Y REPETIBLE: inserts con `on conflict do nothing`. No hace ALTER,
-- UPDATE ni DELETE ni toca tablas de estudiantes. Mientras la materia esté
-- «en preparación» solo el equipo la ve; las filas no muestran nada a nadie.
-- ---------------------------------------------------------------------------

insert into public.actividad_catalogo (activity_id, subject_id, topic_id, modalidad, dificultad, fp_base, etapas)
values
  ('pc-fr-h01-valores-prohibidos', 'precalculo', 'precalculo--expresiones-racionales', 'evaluativa', 'facil', 10, 1),
  ('pc-fr-h03-costo-delegado', 'precalculo', 'precalculo--expresiones-racionales', 'evaluativa', 'medio', 25, 1),
  ('pc-fr-h04-libreta-division', 'precalculo', 'precalculo--expresiones-racionales', 'evaluativa', 'medio', 25, 1),
  ('pc-fr-h05-menos-reparte', 'precalculo', 'precalculo--expresiones-racionales', 'evaluativa', 'medio', 25, 1),
  ('pc-fr-h06-denominador-comun', 'precalculo', 'precalculo--expresiones-racionales', 'evaluativa', 'medio', 25, 1),
  ('pc-fr-h07-traductores', 'precalculo', 'precalculo--expresiones-racionales', 'evaluativa', 'dificil', 50, 1),
  ('pc-fr-h08-igual-distinto', 'precalculo', 'precalculo--expresiones-racionales', 'evaluativa', 'facil', 10, 1),
  ('pc-fr-h09-fraccion-compleja', 'precalculo', 'precalculo--expresiones-racionales', 'evaluativa', 'dificil', 50, 1),
  ('pc-fr-h10-repaso', 'precalculo', 'precalculo--expresiones-racionales', 'evaluativa', 'medio', 25, 1)
on conflict (activity_id) do nothing;
