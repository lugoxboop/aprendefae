-- ---------------------------------------------------------------------------
-- 0312 — PLANTILLA DE MATERIAS: calculo-1 (2026-12-11)
--
-- GENERADA por scripts/temas/migracion.mjs al integrar facultades y paquetes
-- de temas/. Rango de la plantilla: 0300-0499 (nocturno.md).
--
--   c1-tra-h01-mueve-curva               Mueve la curva                       facil   · 10
--   c1-tra-h02-boceto                    El boceto del pasante                medio   · 25
--   c1-tra-h03-escribe-formula           Escribe la fórmula                   medio   · 25
--   c1-tra-h04-orden                     El orden de los pasos                medio   · 25
--   c1-tra-h05-cadena                    Máquinas en cadena                   medio   · 25
--   c1-tra-h06-que-paso                  ¿Qué le pasó a la curva?             dificil · 50
--
-- ADITIVA Y REPETIBLE: inserts con `on conflict do nothing`. No hace ALTER,
-- UPDATE ni DELETE ni toca tablas de estudiantes. Mientras la materia esté
-- «en preparación» solo el equipo la ve; las filas no muestran nada a nadie.
-- ---------------------------------------------------------------------------

insert into public.actividad_catalogo (activity_id, subject_id, topic_id, modalidad, dificultad, fp_base, etapas)
values
  ('c1-tra-h01-mueve-curva', 'calculo-1', 'calculo-1--transformaciones', 'evaluativa', 'facil', 10, 1),
  ('c1-tra-h02-boceto', 'calculo-1', 'calculo-1--transformaciones', 'evaluativa', 'medio', 25, 1),
  ('c1-tra-h03-escribe-formula', 'calculo-1', 'calculo-1--transformaciones', 'evaluativa', 'medio', 25, 1),
  ('c1-tra-h04-orden', 'calculo-1', 'calculo-1--transformaciones', 'evaluativa', 'medio', 25, 1),
  ('c1-tra-h05-cadena', 'calculo-1', 'calculo-1--transformaciones', 'evaluativa', 'medio', 25, 1),
  ('c1-tra-h06-que-paso', 'calculo-1', 'calculo-1--transformaciones', 'evaluativa', 'dificil', 50, 1)
on conflict (activity_id) do nothing;
