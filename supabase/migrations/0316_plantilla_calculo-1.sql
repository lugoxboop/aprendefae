-- ---------------------------------------------------------------------------
-- 0316 — PLANTILLA DE MATERIAS: calculo-1 (2026-12-12)
--
-- GENERADA por scripts/temas/migracion.mjs al integrar facultades y paquetes
-- de temas/. Rango de la plantilla: 0300-0499 (nocturno.md).
--
--   c1-der-h01-tasa-promedio             Tasa promedio de la encuesta         facil   · 10
--   c1-der-h02-deriva-definicion         Deriva con la definición             dificil · 50
--   c1-der-h03-que-dice                  ¿Qué dice B′?                        medio   · 25
--   c1-der-h04-empareja                  Empareja f con f′                    medio   · 25
--   c1-der-h05-derivable                 ¿Derivable aquí?                     medio   · 25
--
-- ADITIVA Y REPETIBLE: inserts con `on conflict do nothing`. No hace ALTER,
-- UPDATE ni DELETE ni toca tablas de estudiantes. Mientras la materia esté
-- «en preparación» solo el equipo la ve; las filas no muestran nada a nadie.
-- ---------------------------------------------------------------------------

insert into public.actividad_catalogo (activity_id, subject_id, topic_id, modalidad, dificultad, fp_base, etapas)
values
  ('c1-der-h01-tasa-promedio', 'calculo-1', 'calculo-1--derivada', 'evaluativa', 'facil', 10, 1),
  ('c1-der-h02-deriva-definicion', 'calculo-1', 'calculo-1--derivada', 'evaluativa', 'dificil', 50, 1),
  ('c1-der-h03-que-dice', 'calculo-1', 'calculo-1--derivada', 'evaluativa', 'medio', 25, 1),
  ('c1-der-h04-empareja', 'calculo-1', 'calculo-1--derivada', 'evaluativa', 'medio', 25, 1),
  ('c1-der-h05-derivable', 'calculo-1', 'calculo-1--derivada', 'evaluativa', 'medio', 25, 1)
on conflict (activity_id) do nothing;
