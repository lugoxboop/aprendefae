-- ---------------------------------------------------------------------------
-- 0305 — PLANTILLA DE MATERIAS: precalculo (2026-12-11)
--
-- GENERADA por scripts/temas/migracion.mjs al integrar facultades y paquetes
-- de temas/. Rango de la plantilla: 0300-0499 (nocturno.md).
--
--   pc-pr-h01-arma-delegacion            Arma la delegación                   facil   · 10
--   pc-pr-h02-tabla-razones              Completa la tabla de razones         facil   · 10
--   pc-pr-h03-directa-inversa            ¿Directa, inversa o ninguna?         medio   · 25
--   pc-pr-h04-cuantos-dias               ¿Cuántos días alcanza?               medio   · 25
--   pc-pr-h05-libreta-proporciones       La libreta de las proporciones       medio   · 25
--   pc-pr-h06-comision-crece             La comisión que crece                dificil · 50
--   pc-pr-h07-tres-preguntas             Las tres preguntas del porcentaje    facil   · 10
--   pc-pr-h08-libreta-porcentajes        La libreta de los porcentajes        medio   · 25
--   pc-pr-h09-puntos-o-porciento         ¿Puntos o por ciento?                medio   · 25
--   pc-pr-h10-cambia-unidad              Cambia la unidad                     medio   · 25
--   pc-pr-h11-saber-pro                  Problema tipo Saber Pro              dificil · 50
--   pc-pr-h12-repaso-mezclado            Repaso mezclado                      medio   · 25
--   pc-de-h01-tres-formas                Tres formas, un conjunto             facil   · 10
--   pc-de-h02-union-interseccion         ¿Unión o intersección?               medio   · 25
--   pc-de-h03-se-voltea                  ¿Se voltea o no?                     facil   · 10
--   pc-de-h04-despeja                    Despeja la desigualdad               medio   · 25
--   pc-de-h05-libreta-lineales           La libreta de las desigualdades      medio   · 25
--   pc-de-h06-cuantos-delegados          ¿Cuántos delegados caben?            medio   · 25
--   pc-de-h07-al-menos-a-lo-sumo         ¿Al menos o a lo sumo?               facil   · 10
--   pc-de-h08-tabla-signos               La tabla de signos                   medio   · 25
--   pc-de-h09-libreta-cuadraticas        La libreta de las cuadráticas        dificil · 50
--   pc-de-h10-memorias                   ¿Cuántas memorias sin perder?        dificil · 50
--   pc-de-h11-saber-pro                  Problema tipo Saber Pro              dificil · 50
--   pc-de-h12-repaso-mezclado            Repaso mezclado                      medio   · 25
--
-- ADITIVA Y REPETIBLE: inserts con `on conflict do nothing`. No hace ALTER,
-- UPDATE ni DELETE ni toca tablas de estudiantes. Mientras la materia esté
-- «en preparación» solo el equipo la ve; las filas no muestran nada a nadie.
-- ---------------------------------------------------------------------------

insert into public.actividad_catalogo (activity_id, subject_id, topic_id, modalidad, dificultad, fp_base, etapas)
values
  ('pc-pr-h01-arma-delegacion', 'precalculo', 'precalculo--proporciones', 'evaluativa', 'facil', 10, 1),
  ('pc-pr-h02-tabla-razones', 'precalculo', 'precalculo--proporciones', 'evaluativa', 'facil', 10, 1),
  ('pc-pr-h03-directa-inversa', 'precalculo', 'precalculo--proporciones', 'evaluativa', 'medio', 25, 1),
  ('pc-pr-h04-cuantos-dias', 'precalculo', 'precalculo--proporciones', 'evaluativa', 'medio', 25, 1),
  ('pc-pr-h05-libreta-proporciones', 'precalculo', 'precalculo--proporciones', 'evaluativa', 'medio', 25, 1),
  ('pc-pr-h06-comision-crece', 'precalculo', 'precalculo--proporciones', 'evaluativa', 'dificil', 50, 1),
  ('pc-pr-h07-tres-preguntas', 'precalculo', 'precalculo--proporciones', 'evaluativa', 'facil', 10, 1),
  ('pc-pr-h08-libreta-porcentajes', 'precalculo', 'precalculo--proporciones', 'evaluativa', 'medio', 25, 1),
  ('pc-pr-h09-puntos-o-porciento', 'precalculo', 'precalculo--proporciones', 'evaluativa', 'medio', 25, 1),
  ('pc-pr-h10-cambia-unidad', 'precalculo', 'precalculo--proporciones', 'evaluativa', 'medio', 25, 1),
  ('pc-pr-h11-saber-pro', 'precalculo', 'precalculo--proporciones', 'evaluativa', 'dificil', 50, 1),
  ('pc-pr-h12-repaso-mezclado', 'precalculo', 'precalculo--proporciones', 'evaluativa', 'medio', 25, 1),
  ('pc-de-h01-tres-formas', 'precalculo', 'precalculo--desigualdades', 'evaluativa', 'facil', 10, 1),
  ('pc-de-h02-union-interseccion', 'precalculo', 'precalculo--desigualdades', 'evaluativa', 'medio', 25, 1),
  ('pc-de-h03-se-voltea', 'precalculo', 'precalculo--desigualdades', 'evaluativa', 'facil', 10, 1),
  ('pc-de-h04-despeja', 'precalculo', 'precalculo--desigualdades', 'evaluativa', 'medio', 25, 1),
  ('pc-de-h05-libreta-lineales', 'precalculo', 'precalculo--desigualdades', 'evaluativa', 'medio', 25, 1),
  ('pc-de-h06-cuantos-delegados', 'precalculo', 'precalculo--desigualdades', 'evaluativa', 'medio', 25, 1),
  ('pc-de-h07-al-menos-a-lo-sumo', 'precalculo', 'precalculo--desigualdades', 'evaluativa', 'facil', 10, 1),
  ('pc-de-h08-tabla-signos', 'precalculo', 'precalculo--desigualdades', 'evaluativa', 'medio', 25, 1),
  ('pc-de-h09-libreta-cuadraticas', 'precalculo', 'precalculo--desigualdades', 'evaluativa', 'dificil', 50, 1),
  ('pc-de-h10-memorias', 'precalculo', 'precalculo--desigualdades', 'evaluativa', 'dificil', 50, 1),
  ('pc-de-h11-saber-pro', 'precalculo', 'precalculo--desigualdades', 'evaluativa', 'dificil', 50, 1),
  ('pc-de-h12-repaso-mezclado', 'precalculo', 'precalculo--desigualdades', 'evaluativa', 'medio', 25, 1)
on conflict (activity_id) do nothing;
