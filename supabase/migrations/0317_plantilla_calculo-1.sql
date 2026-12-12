-- ---------------------------------------------------------------------------
-- 0317 — PLANTILLA DE MATERIAS: calculo-1 (2026-12-12)
--
-- GENERADA por scripts/temas/migracion.mjs al integrar facultades y paquetes
-- de temas/. Rango de la plantilla: 0300-0499 (nocturno.md).
--
--   c1-reg-h01-deriva-rapido             Deriva rápido                        facil   · 10
--   c1-reg-h02-error-producto            Encuentra el error del producto      medio   · 25
--   c1-reg-h03-producto-cociente         Producto y cociente                  medio   · 25
--   c1-reg-h04-afuera-adentro            Afuera y adentro                     medio   · 25
--   c1-reg-h05-error-cadena              Encuentra el error de la cadena      medio   · 25
--   c1-reg-h06-y-escondida               La y escondida                       dificil · 50
--   c1-reg-h07-que-regla                 ¿Qué regla uso?                      medio   · 25
--   c1-reg-h08-mezclado                  Mezclado de reglas                   dificil · 50
--
-- ADITIVA Y REPETIBLE: inserts con `on conflict do nothing`. No hace ALTER,
-- UPDATE ni DELETE ni toca tablas de estudiantes. Mientras la materia esté
-- «en preparación» solo el equipo la ve; las filas no muestran nada a nadie.
-- ---------------------------------------------------------------------------

insert into public.actividad_catalogo (activity_id, subject_id, topic_id, modalidad, dificultad, fp_base, etapas)
values
  ('c1-reg-h01-deriva-rapido', 'calculo-1', 'calculo-1--reglas-derivacion', 'evaluativa', 'facil', 10, 1),
  ('c1-reg-h02-error-producto', 'calculo-1', 'calculo-1--reglas-derivacion', 'evaluativa', 'medio', 25, 1),
  ('c1-reg-h03-producto-cociente', 'calculo-1', 'calculo-1--reglas-derivacion', 'evaluativa', 'medio', 25, 1),
  ('c1-reg-h04-afuera-adentro', 'calculo-1', 'calculo-1--reglas-derivacion', 'evaluativa', 'medio', 25, 1),
  ('c1-reg-h05-error-cadena', 'calculo-1', 'calculo-1--reglas-derivacion', 'evaluativa', 'medio', 25, 1),
  ('c1-reg-h06-y-escondida', 'calculo-1', 'calculo-1--reglas-derivacion', 'evaluativa', 'dificil', 50, 1),
  ('c1-reg-h07-que-regla', 'calculo-1', 'calculo-1--reglas-derivacion', 'evaluativa', 'medio', 25, 1),
  ('c1-reg-h08-mezclado', 'calculo-1', 'calculo-1--reglas-derivacion', 'evaluativa', 'dificil', 50, 1)
on conflict (activity_id) do nothing;
