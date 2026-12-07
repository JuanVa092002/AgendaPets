# AgendaPets — Informe de rediseño visual

Rediseño de presentación Remotion. Estándar evaluado por composición, detalle, claridad y coherencia — no por el hecho de que el typecheck pase.

## 1. Diagnóstico visual original

El video anterior era una **demo de motion + screenshots**:

- Escena 1: logo flotante, badge con emojis, headline largo que competía con el subtítulo.
- Escena 2: tres tarjetas de presentación con emojis y métricas de tono caricaturesco.
- Escena 3 y 9: split cards de marketing (B2C/B2B) con citas inventadas y “30 minutos perdidos”.
- Escena 4: flujo de tres chips, no una interfaz.
- Escenas 5–7: capturas reales dentro de un browser mockup, zoom/pan y overlays que tapaban el producto.
- Escena 8: screenshot administrativo estático + globos; un solo beat visual en 9 s.
- Escena 10: tarjeta + tres ítems de roadmap con emojis, aspecto de diapositiva.
- Escena 11: CTA en botón píldora, poco eco de la apertura.
- Fondo con esferas pulsantes (plantilla).
- 16:9 y 9:16 compartían la misma lógica con `scale` informal, no un layout de producto.

Los screenshots de `public/screenshots/` se **conservan** como referencia. No se editaron ni se borraron.

## 2. Cambios por escena

| Escena | Antes | Ahora |
|---|---|---|
| E1 | Logo + copy institucional | Marca centrada, luego **superficie real de reserva** que entra desde abajo |
| E2 | 3 cards genéricas | Canales (llamada / mensaje / solicitud) que alimentan una **agenda saturada** |
| E3 | Dual cards + emojis | Dos estados (claridad vs concentración) y, en 16:9, eje central “coordinación manual” |
| E4 | Chips Preguntar→Elegir→Reservar | **Reveal** del mismo shell de reserva (pasos, catálogo, resumen) |
| E5 | Screenshot + cursor | Filas de servicio, selección, resumen COP, continuar |
| E6 | Dos screenshots recortados | **Un flujo**: ficha Firulais → calendario, horas ocupadas vs 10:00 |
| E7 | Modal screenshot → Mis citas screenshot | Resumen registrado + check → Mis citas con Reprogramar / Cancelar |
| E8 | Screenshot zoom | **Dos beats**: tabla de catálogo → fila seleccionada + “Guardado” (mismo precio $65.000) |
| E9 | Cards de marketing | Dos paneles unidos por el **mismo dato de cita** |
| E10 | Roadmap con emojis | Semana operativa + bloque **Próximamente** (recordatorios, pagos, historial) claramente no live |
| E11 | Botón CTA | Logo + silueta de producto (cierre del sistema de E1) |

Textos de locución y `captionText` de `timings.ts` no se modificaron. Los tags cortos del overlay visual son etiquetas de escena, no claims nuevos.

## 3. Componentes nuevos

```text
video/src/design-system.ts
video/src/layout.ts
video/src/demo-data.ts
video/src/motion.ts
video/src/components/icons.tsx
video/src/components/premium/ProductChrome.tsx
video/src/components/premium/BookingApp.tsx
video/src/components/premium/AdminApp.tsx
video/src/components/premium/NarrativeFrames.tsx
video/src/components/premium/CloseFrames.tsx
```

Los componentes previos (`LogoIntro`, `ProblemFrame`, `AdminMockup`, etc.) permanecen en el árbol como **legacy** y ya no se usan en las 11 escenas oficiales.

## 4. Design system

Derivado del logo (oliva sage, crema, check) y de las capturas:

- Fondo `#F4EFE4` · superficie `#FFFcf7` · tinta `#2A2A28`
- Acento / éxito `#7C9A4A` / `#5B7534`
- Tipografía: Comfortaa (marca) + Montserrat (UI)
- Radios 6–28, sombras mínimas, bordes 1px
- Focus: anillo sage, no glow de presentación
- Iconos SVG de trazo único (sin emojis como icono principal)

`video/src/styles/theme.ts` reexporta `THEME` para no romper legacy.

Datos únicos en `demo-data.ts`: Baño $65.000 / Corte $45.000 / total $110.000 / Firulais / miércoles 10:00.

## 5. Adaptaciones 16:9 y 9:16

`useLayout`: `isVertical`, `isLandscape`, `responsiveX/Y/Font`.

- **16:9:** producto a ancho de escenario, resumen lateral, admin con rail, split dual horizontal.
- **9:16:** texto/marca arriba, producto abajo, resumen apilado, admin sin rail, splits en columna. Padding inferior reservado para captions.

No es un scale-down único.

## 6. Decisiones de motion

Spring `damping: 20`, `stiffness: 90` (sin rebote). Stagger corto. Opacity + translateY. Selección de servicio y de hora como **cambio de estado**, no zoom. E6/E7 cambian de vista en el **mismo chrome**. E8 beat 2 en frame 120.

Se eliminó el “breathing glow” del frame global.

## 7. Problemas no resueltos

- No hay inspección GUI cuadro a cuadro de las 22 variantes (11×2) en este entorno: Studio compila, pero no sustituye una revisión humana de overflow/legibilidad.
- Comfortaa/Montserrat dependen de Google Fonts en runtime; si el render offline falla la carga, hay fallback de sistema.
- E1 muestra `captionText` largo (locución) a la vez que el producto; es fiel a `timings.ts`, pero satura un poco el tercio inferior.
- El HTML `preview/` no replica el rediseño Remotion (sigue siendo storyboard).
- Screenshots originales no se reencuadran: el producto en video es **mockup Remotion**, no PNG.

## 8. Typecheck

```text
npm run typecheck  →  tsc --noEmit  →  exit 0
```

## 9. Build

No se ejecutó `build:16x9` ni `build:9x16`: son render MP4, prohibidos en esta fase. Remotion Studio recargó el bundle sin error de módulo tras corregir imports de `ProductChrome`.

## 10. Riesgos visuales pendientes

- Densidad del catálogo + caption en 9:16.
- Transición E6 (frame 130) y E7 (frame 110): corte seco de vista; intencional, puede sentirse abrupto.
- E8 “Guardado” no cambia el monto (para no contradecir el demo); el beat explica *capacidad de editar*, no un nuevo precio.
- Revisar safe area de captions sobre el chrome en vertical.

## 11. Audio

No se tocó ningún MP3. Inventario: 23 archivos (11 canónicos + 11 aliases + `test.mp3`). Hash de `scene01-logo-category.mp3` inalterado: `e98c8fd76397da5ada694bdc2b105d8352b7f120c3c9c09409fc6341a015be6f`. Rutas en `timings.ts` iguales.

## 12. Guion

No se modificó `voiceover-es.ts` ni `voiceText` / `captionText` / orden / 2550 frames.

## 13. Render final

No se generó MP4.

## 14. Deploy

No hubo deploy ni publicación.

---

Remotion Studio: `cd video && npm start` → `AgendaPetsLaunch16x9` y `AgendaPetsLaunch9x16`, `enableAudio: true`, `showCaptions: true`. Recorrer E1–E11 en ambos formatos para la revisión humana.
