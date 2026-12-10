-- ---------------------------------------------------------------------------
-- 0301 — PLANTILLA DE MATERIAS: precalculo (2026-12-10)
--
-- GENERADA por scripts/temas/migracion.mjs al integrar facultades y paquetes
-- de temas/. Rango de la plantilla: 0300-0499 (nocturno.md).
--
--   pc-fac-h01-producto-o-suma           ¿Producto o suma?                    facil   · 10
--   pc-fac-h02-factor-comun              Lo que se repite en todos            medio   · 25
--   pc-fac-h03-libreta-errores           La libreta del aprendiz              medio   · 25
--   pc-fac-h04-dos-grupos                Los dos grupos                       medio   · 25
--   pc-fac-h05-cual-patron               ¿Qué patrón es?                      medio   · 25
--   pc-fac-h06-piso-cuadrado             El piso cuadrado                     medio   · 25
--   pc-fac-h07-par-que-cuadra            El par que cuadra                    medio   · 25
--   pc-fac-h08-metodo-ac                 Método ac, de la mano a solo         dificil · 50
--   pc-fac-h09-hasta-el-fondo            Hasta el fondo                       dificil · 50
--   pc-fac-h10-producto-cero             La balanza en cero                   dificil · 50
--   pc-fac-h11-se-cancela                ¿Se puede cancelar?                  dificil · 50
--   pc-fac-h12-repaso-mezclado           Repaso mezclado                      dificil · 50
--
-- ADITIVA Y REPETIBLE: inserts con `on conflict do nothing`. No hace ALTER,
-- UPDATE ni DELETE ni toca tablas de estudiantes. Mientras la materia esté
-- «en preparación» solo el equipo la ve; las filas no muestran nada a nadie.
-- ---------------------------------------------------------------------------

insert into public.actividad_catalogo (activity_id, subject_id, topic_id, modalidad, dificultad, fp_base, etapas)
values
  ('pc-fac-h01-producto-o-suma', 'precalculo', 'precalculo--factorizacion', 'evaluativa', 'facil', 10, 1),
  ('pc-fac-h02-factor-comun', 'precalculo', 'precalculo--factorizacion', 'evaluativa', 'medio', 25, 1),
  ('pc-fac-h03-libreta-errores', 'precalculo', 'precalculo--factorizacion', 'evaluativa', 'medio', 25, 1),
  ('pc-fac-h04-dos-grupos', 'precalculo', 'precalculo--factorizacion', 'evaluativa', 'medio', 25, 1),
  ('pc-fac-h05-cual-patron', 'precalculo', 'precalculo--factorizacion', 'evaluativa', 'medio', 25, 1),
  ('pc-fac-h06-piso-cuadrado', 'precalculo', 'precalculo--factorizacion', 'evaluativa', 'medio', 25, 1),
  ('pc-fac-h07-par-que-cuadra', 'precalculo', 'precalculo--factorizacion', 'evaluativa', 'medio', 25, 1),
  ('pc-fac-h08-metodo-ac', 'precalculo', 'precalculo--factorizacion', 'evaluativa', 'dificil', 50, 1),
  ('pc-fac-h09-hasta-el-fondo', 'precalculo', 'precalculo--factorizacion', 'evaluativa', 'dificil', 50, 1),
  ('pc-fac-h10-producto-cero', 'precalculo', 'precalculo--factorizacion', 'evaluativa', 'dificil', 50, 1),
  ('pc-fac-h11-se-cancela', 'precalculo', 'precalculo--factorizacion', 'evaluativa', 'dificil', 50, 1),
  ('pc-fac-h12-repaso-mezclado', 'precalculo', 'precalculo--factorizacion', 'evaluativa', 'dificil', 50, 1)
on conflict (activity_id) do nothing;
