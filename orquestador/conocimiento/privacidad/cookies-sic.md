# Cookies y datos personales ante la SIC — diagnóstico (Magno, 2026-12-03)

Documento completo para Mateo: https://claude.ai/artifact/NX28imcEnRLtvMJ8E6bqQt

## Inventario medido en el código (main 170745e)
- Cookies propias: **ninguna**. Sin analítica ni publicidad (ni GA, ni píxel, ni Hotjar).
- localStorage/sessionStorage, todo de primera parte y funcional: `aprendefae-auth` (sesión Supabase, necesaria);
  `aprendefae-recarga-tras-despliegue(-veces)` (necesaria); `fae-sonido`; novedades tienda; contenido nuevo; aviso avatar;
  «visto» de CarteleraAprender; ArmaTuActa; H5DosFiebres; SecuenciaAprender (session); Hero; MascotaFestejo (session);
  panel docente (`fae.docente.actividad.*`, `fae:docente`, docente recordado); demo embajadores.
- Terceros: Google Identity Services (accounts.google.com, necesaria para entrar); YouTube nocookie (cookies solo al dar play);
  hosting Cloudflare/Hostinger (posible cookie antibots: confirmar en vivo, el proxy de la nube no deja ver aprendefae.com).
- Datos que salen del país: Supabase, Google, YouTube, Anthropic (funciones asistente, fabrica, simulador).

## Brechas (de más a menos riesgo)
1. Autorización pasiva («Al entrar aceptas», AuthDialog.jsx) sin registro de quién/cuándo/versión.
2. Menores: no se pregunta la edad (Ley 1581 art. 7; Decreto 1377 art. 12).
3. PrivacidadView.jsx sin responsable (razón social, NIT, dirección), derechos completos, procedimiento y plazos, vigencia.
4. Sin encargados ni transferencia internacional.
5. Sin sección de cookies. 6. Sin manual interno.

## Plan (banner NO se implementa hasta el visto bueno de Mateo)
Aviso informativo no bloqueante («Entendido»), sección de cookies, casilla de autorización con registro (tabla nueva, solo agrega),
pregunta de edad, política completa revisada por abogado, manual interno. Si se agrega analítica: aceptar/rechazar previo.
RNBD: solo obligatorio con activos > 100.000 UVT (Decreto 090 de 2018).
