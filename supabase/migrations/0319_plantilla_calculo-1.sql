-- ---------------------------------------------------------------------------
-- 0319 — PLANTILLA DE MATERIAS: calculo-1 (2026-12-12)
--
-- GENERADA por scripts/temas/migracion.mjs al integrar facultades y paquetes
-- de temas/. Rango de la plantilla: 0300-0499 (nocturno.md).
--
--   c1-opt-h01-encuentra-maximo          Encuentra el máximo                  medio   · 25
--   c1-opt-h02-encuentra-error           Encuentra el error                   medio   · 25
--   c1-opt-h03-empareja                  Empareja f, f′ y f″                  dificil · 50
--   c1-opt-h04-lhospital                 ¿Se puede usar l'Hospital?           medio   · 25
--   c1-opt-h05-tasa-recaudo              La tasa que más recauda              dificil · 50
--   c1-opt-h06-averso                    ¿Averso, neutral o amante?           medio   · 25
--   c1-opt-h07-repaso-final              Repaso final                         dificil · 50
--
-- ADITIVA Y REPETIBLE: inserts con `on conflict do nothing`. No hace ALTER,
-- UPDATE ni DELETE ni toca tablas de estudiantes. Mientras la materia esté
-- «en preparación» solo el equipo la ve; las filas no muestran nada a nadie.
-- ---------------------------------------------------------------------------

insert into public.actividad_catalogo (activity_id, subject_id, topic_id, modalidad, dificultad, fp_base, etapas)
values
  ('c1-opt-h01-encuentra-maximo', 'calculo-1', 'calculo-1--optimizacion', 'evaluativa', 'medio', 25, 1),
  ('c1-opt-h02-encuentra-error', 'calculo-1', 'calculo-1--optimizacion', 'evaluativa', 'medio', 25, 1),
  ('c1-opt-h03-empareja', 'calculo-1', 'calculo-1--optimizacion', 'evaluativa', 'dificil', 50, 1),
  ('c1-opt-h04-lhospital', 'calculo-1', 'calculo-1--optimizacion', 'evaluativa', 'medio', 25, 1),
  ('c1-opt-h05-tasa-recaudo', 'calculo-1', 'calculo-1--optimizacion', 'evaluativa', 'dificil', 50, 1),
  ('c1-opt-h06-averso', 'calculo-1', 'calculo-1--optimizacion', 'evaluativa', 'medio', 25, 1),
  ('c1-opt-h07-repaso-final', 'calculo-1', 'calculo-1--optimizacion', 'evaluativa', 'dificil', 50, 1)
on conflict (activity_id) do nothing;
