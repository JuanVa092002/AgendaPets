# AgendaPets — Revisión del prototipo visual E1 / E4 / E8 / E11

**Fase:** prototipo visual condicionado  
**Estado:** listo para aprobación visual humana. No avanzar a E2, E3, E5, E6, E7, E9 ni E10.  
**Composiciones revisadas:** `AgendaPetsLaunch16x9` y `AgendaPetsLaunch9x16`  
**Props de revisión:** `enableAudio: true`, `showCaptions: true`  
**MP4:** no generado  
**Deploy / publicación:** no realizados

Stills de control (no son el master): `video/production/prototype-stills/`.

---

## Contradicciones detectadas (resueltas a favor de la aprobación de esta fase)

1. **E8 beats.** El storyboard describe dos beats. La aprobación de esta fase exige tres: catálogo → edición → guardado. Se implementaron **tres beats**. El precio de Baño Básico permanece en **$65.000**; lo que cambia es el estado (foco, editor, Guardado).
2. **E1.** El storyboard es más brand-first. La aprobación pide fricción humana + entrada de marca. La escena combina ambos: una solicitud entra, la marca acompaña, la interfaz se convierte en sujeto.
3. **Caption de E1.** `timings.ts` (congelado) usa el texto completo de la locución. El prototipo no altera el texto; usa `density="compact"` para reducir competencia con el sujeto. El riesgo de duplicar la voz permanece y se declara abajo.
4. **Chrome.** ART-DIRECTION pide chrome mínimo, sin botones de ventana coloridos. El prototipo usa `ProductBar` (logo + contexto). El chrome con puntos de ventana de `ProductChrome` **sigue** en E5–E7 porque esas escenas no se tocaron.

---

## 1. Qué cambió en E1

Deja de ser una diapositiva de logo con un mockup que aparece debajo.

Secuencia:

- una **solicitud** entra (“¿Tienen un cupo esta tarde?”);
- la marca acompaña con logo + categoría corta (“Reservas para peluquerías”);
- la **misma superficie de reserva** se revela como sujeto (servicios sin seleccionar);
- la solicitud se absorbe;
- el hold deja el objeto de producto listo para E4.

La marca no se recorta. El caption compacto queda en la zona inferior, fuera del cascarón.

## 2. Qué cambió en E4

Ya no es un screenshot ni una tarjeta genérica de SaaS.

La misma `BookingShell` de E1 se vuelve operable:

- foco en el paso **Servicios**;
- **Baño Básico** seleccionado;
- **Corte de Pelo** seleccionado;
- resumen vivo hasta **$110.000**;
- **Continuar** pasa a estado listo.

La progresión es espacialmente continua: el objeto ya estaba en cuadro.

## 3. Qué cambió en E8

Deja de ser un panel estático. Tres beats legibles en la ventana de 270 frames:

| Beat | Frames locales | Qué se ve |
|---|---|---|
| 1 Catálogo | 0–88 | Mis servicios: Baño Básico $65.000 / Corte de Pelo $45.000 |
| 2 Edición | 88–168 | Fila de Baño Básico en foco; editor con nombre, duración 45 min y precio $65.000 |
| 3 Guardado | 168–270 | Check **Guardado** en la fila y en el botón; el precio no cambia |

No hay métricas inventadas ni capacidades fuera de catálogo/precios.

## 4. Qué cambió en E11

Cierra como firma, no como “próximamente”.

- la misma superficie de reserva aparece en estado **Confirmada** (Firulais · Miércoles · 10:00, total $110.000);
- se reduce debajo del logo;
- el centro óptico vuelve al mark de E1;
- el caption final queda en espacio negativo, sin tarjeta de CTA genérica.

## 5. Cómo se conectan las cuatro escenas

Gramática compartida: crema, sage, `ProductBar`, filas de servicio, Comfortaa/Montserrat, sombra de contacto.

```text
E1  necesidad → objeto de reserva (sin seleccionar)
E4  el mismo objeto se opera (selección + total)
E8  el mismo catálogo, visto desde administración
E11 el objeto se reduce; el mark de E1 firma el plano
```

Arco: fricción → claridad → control → confianza.

## 6. Componentes creados

Bajo `video/src/components/prototype/`:

| Archivo | Función |
|---|---|
| `film.ts` | Ease cinematográfico sin overshoot |
| `ProductSurface.tsx` | `ProductBar`, `StepRail`, `BookingShell`, `AdminShell`, `ServiceChoice` |
| `OpeningSequence.tsx` | E1 |
| `RevealSequence.tsx` | E4 |
| `AdminSequence.tsx` | E8 |
| `ClosingSequence.tsx` | E11 |

Ajustes permitidos: `BrandFrame.tsx` (safe zone + línea sage de 2px), `Caption.tsx` (`density="compact"`, ease sin rebote), `layout.ts` (padding de safe zone).

`BookingApp` / `AdminApp` / `OpeningMark` / `ClosingMark` **no** son el prototipo. E5–E7 siguen usando `BookingApp`.

## 7. Decisiones de motion

Solo funciones narrativas:

| Tipo | Dónde |
|---|---|
| Reveal | E1 superficie; E8 catálogo |
| Focus | E8 fila + campos de precio/duración |
| Selection | E4 Baño / Corte |
| Confirmation | E4 Continuar; E8 Guardado; E11 Confirmada |
| Organization | E8 editor que entra |
| Reduction | E11 cascarón |
| Transition | E1 solicitud se absorbe; E1→E4 mismo objeto |

No hay rebotes, zooms decorativos, parallax, glitches ni entradas simultáneas de muchos elementos.

## 8. Diferencias 16:9 vs 9:16

No es un recorte del plano horizontal.

### E1

| | 16:9 | 9:16 |
|---|---|---|
| Composición | Cluster centrado: marca → solicitud → cascarón | Columna desde arriba: marca, solicitud, cascarón |
| Foco primario | Solicitud, luego la superficie | Igual, apilado |
| Caption | Abajo, compacto, sobre crema | Abajo, compacto, no tapa el cascarón |
| Interfaz | Ancho editorial ~86%, altura al contenido | Ancho completo del safe zone, altura al contenido |
| Transición | La solicitud se pliega; sube el flujo | Igual, en eje vertical |
| Pendiente | Caption = locución completa | Caption largo en una columna estrecha |

### E4

| | 16:9 | 9:16 |
|---|---|---|
| Composición | Cascarón centrado; resumen a la derecha | Cascarón centrado; resumen debajo de servicios |
| Foco primario | Selección de filas + total | Igual |
| Caption | Debajo del objeto | Debajo del objeto |
| Interfaz | Stepper con cuatro etiquetas | Solo la etiqueta del paso activo |
| Transición | Continúa el objeto de E1 | Igual |
| Pendiente | — | Stepper numérico menos explícito para “Mascota/Horario” |

### E8

| | 16:9 | 9:16 |
|---|---|---|
| Composición | Catálogo + editor en horizontal | Catálogo + editor apilados |
| Foco primario | Fila y panel de edición | Igual, en eje vertical |
| Caption | Debajo del objeto | Debajo del objeto; ya no cubre Guardar |
| Interfaz | Editor 280px a la derecha | Editor a ancho completo |
| Transición | El editor entra en X | El editor entra en Y |
| Pendiente | Columna de catálogo más baja que el editor | Campos de edición a ancho completo, menos “panel” |

### E11

| | 16:9 | 9:16 |
|---|---|---|
| Composición | Logo sobre cascarón reducido | Igual, más aire vertical |
| Foco primario | Mark + residuo de producto | Igual |
| Caption | Espacio negativo inferior | Igual |
| Interfaz | Ghost del flujo confirmado | Ghost más alto, sigue legible |
| Transición | Reduction hacia el mark de E1 | Igual |
| Pendiente | El residuo a 22% de opacidad pide juicio humano | Igual |

## 9. Resultado de typecheck

```text
npm run typecheck
tsc --noEmit
exit 0
```

## 10. Resultado de build

No existe `npm run build` de aplicación. Los scripts `build:16x9` / `build:9x16` renderizan MP4 y **no se ejecutaron**.

Build técnico usado, sin MP4:

```text
npx remotion compositions src/index.ts
```

Bundle OK. Composiciones:

```text
AgendaPetsLaunch16x9    30   1920x1080   2550 (85.00 sec)
AgendaPetsLaunch9x16    30   1080x1920   2550 (85.00 sec)
```

Remotion Studio sigue en `http://localhost:3000` con `enableAudio` y `showCaptions` en `defaultProps`. La revisión visual de este prototipo se hizo con stills PNG de ambas composiciones (no hay herramienta de browser en esta sesión para recorrer el Studio frame a frame de forma interactiva).

## 11. Riesgos visuales restantes

- Caption de E1 sigue siendo la locución completa; compactar no elimina la duplicación.
- E8 16:9: el editor es más alto que el catálogo; queda un poco de crema en la columna izquierda.
- El residuo de E11 a baja opacidad puede leerse o no como “firma” según el espectador.
- `BrandFrame` ahora reserva más safe zone y añade una línea sage de 2px: E2–E7, E9 y E10 heredan ese marco aunque su contenido no se rediseñó.
- `Caption` ya no usa spring (sin rebote). El cambio de easing aplica a todas las escenas.
- No se recorrió el Studio de forma interactiva con audio en esta pasada; los stills no prueban sincronía percibida voz/imagen.

## 12. Escenas que todavía no se tocaron

```text
E2  Scene02Problem
E3  Scene03Insight
E5  Scene05Services
E6  Scene06Availability
E7  Scene07Booking
E9  Scene09DualValue
E10 Scene10Vision
```

Siguen el rediseño anterior (mockups premium / `BookingApp` / `FrictionBoard` / etc.).

## 13. Audio, voz, guion y timings

No se modificaron:

```text
video/src/timings.ts
video/src/content/voiceover-es.ts
video/src/content/captions-es.ts
video/src/MainVideo.tsx
video/src/Root.tsx
video/public/audio/
video/public/captions/
video/preview/
```

SHA-256 de los MP3 del prototipo (sin cambio respecto al inventario canónico):

```text
scene01  e98c8fd76397da5ada694bdc2b105d8352b7f120c3c9c09409fc6341a015be6f
scene04  608a59e0dfcefc144c3f55994f3878ce650319560ae998e6e44b7cf0e92a178e
scene08  c612e686d64f2eea91dd8ff91f0c786ecdd4c67734d527686edf3189c04c641a
scene11  a4de52da949fe425198f8617f183227e6f927740b67981604d18b3714c7ef246
```

Voz, guion y captions accesibles (SRT/VTT) intactos. El prototipo lee `captionText` de `timings.ts` sin reescribirlo.

Claims en cuadro: precios y duraciones de demo (`$65.000`, `$45.000`, `$110.000`, 45 min, 60 min). Sin pagos, recordatorios, app nativa, IA, métricas ni historial clínico.

## 14. MP4 y deploy

```text
No se generó MP4.
No se hizo deploy.
No se publicó.
```

Los PNG en `video/production/prototype-stills/` son evidencia de revisión, no un master.

---

## Cómo revisar ahora

1. Abrir Remotion Studio → `AgendaPetsLaunch16x9`.
2. Saltar a frames `0`, `645`, `1650`, `2370`.
3. Repetir en `AgendaPetsLaunch9x16`.
4. Evaluar las cuatro escenas **como secuencia**, no como pantallas aisladas.
5. Aprobar o anotar correcciones visuales antes de producir el resto.
