# Tablero de la línea de producción de materias

> Se regenera solo en cada marca (`node scripts/cola/marcar.mjs`). No se edita a mano. Última: 2026-12-10T01:39:29.231Z.
> Cómo funciona: `orquestador/conocimiento/linea-de-produccion.md` (en `main`).

Leyenda: ✅ hecha · 🔧 en curso (piezas hechas/total) · ▶ lista para su dueño — esperando la etapa anterior · ⛔ bloqueada

| # | Materia | Facultad | Estado | Llegada |
|---|---|---|---|---|
| 1 | Precálculo | fae | en curso ← en la línea | 2026-12-10 |

## 1. Precálculo — fae

[carpeta del buzón](https://drive.google.com/drive/folders/1i2WP6B-bpZb9Mh3SKLc7c43Y4CFEirpM) (privada) · orden #880

Alta: 🔧 2/3 · Cierre: — · Aviso a Mateo: —

| Tema | Plan | Aprender | Videos | Actividades | Alinear | Integrar |
|---|---|---|---|---|---|---|
| 1. Factorización | — | — | — | — | — | — |
| 2. Exponentes y radicales | — | — | — | — | — | — |
| 3. Expresiones racionales | — | — | — | — | — | — |
| 4. Ecuaciones | — | — | — | — | — | — |
| 5. Desigualdades y valor absoluto | — | — | — | — | — | — |
| 6. Funciones y sus gráficas | — | — | — | — | — | — |
| 7. Funciones polinómicas y racionales | — | — | — | — | — | — |
| 8. Exponenciales y logaritmos | — | — | — | — | — | — |

<details><summary>Decisiones tomadas por los agentes (3)</summary>

- **erwin** · orden: Precálculo no tiene sílabo del profesor: la lista de temas sale del canon de la casa (Stewart, Precálculo 7.ª ed., referencia que ya usa el piloto). Si Mateo sube el sílabo a la carpeta, Erwin ajusta la lista (solo agrega o reordena temas sin trabajo).
- **erwin** · orden: Tema 1 (factorización) ya tiene plan y 19 Aprender de Noether en el PR #853 (src/precalculo/ y temas/precalculo/factorizacion/plan.md). Noether, en su primer turno, registra factorizacion.plan y factorizacion.aprender como hechas con --ref '#853' en vez de rehacerlas; Erwin migra esas piezas al formato de paquete en la integración.
- **erwin** · orden: Sin trigonometría: Precálculo para FAE (economía/administración) se queda en álgebra, funciones, exponenciales y logaritmos, como Cálculo 1 de Gobierno.

</details>
