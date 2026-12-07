# AgendaPets — Fase 2.1 · Refinamiento visual del prototipo de lenguaje

**Estado:** Esperando aprobación. No abrir E1–E11.
**Composiciones:** `AgendaPetsLanguage16x9` · `AgendaPetsLanguage9x16`
**Duración:** 1155 frames / 38.50 s (sin cambio)
**Stills:** `video/production/language-stills/` — frames 50, 220, 505, 800, 960, 1100

La lógica funcional del prototipo (Fase 2) se mantiene. Esta fase solo cambia cómo se ve y cómo se mueve.

---

## Tabla breve de cambios

| Área | Antes (Fase 2) | Ahora (Fase 2.1) |
|---|---|---|
| Cámara | Escala 1.00–1.05, paneos de 10–16 px | Intención por beat, escala **≤ 1.08**. Push al escribir Firulais y a Confirmar. Pan 16:9 de servicios → total y de 10:00 → celda. Pan 9:16 en Y hacia la decisión. Pull-back a 1.00 en el frame 1100. |
| Mensaje → intención | El mensaje se desvanecía y la ficha aparecía aparte | El mensaje **se transforma**: crece, pierde rotación, el texto anónimo se absorbe; la ficha nace en el mismo lugar y escribe Firulais. |
| Intención → servicios | Las cards aparecían al lado, sin vínculo | La línea Servicio se ilumina y un trazo oliva **alimenta** las cards. El total pulsa cuando entra cada precio. |
| Slot → celda | 10:00 selected y tablero coexistían | Un puente **10:00** une el slot con la celda. La celda destino queda en trazo discontinuo y sigue diciendo **Libre**. |
| Confirmar | Chip pequeño `Firulais · 10:00`, ~60 f, fácil de perder | Al pasar a Confirmando, la entidad **Firulais · Baño + Corte** viaja (foreground) hasta la celda. Ready / Confirmando / Confirmada se distinguen por color y etiqueta. |
| Profundidad | 4 capas, poco oficio | Background = campo. Ambient = plano de suelo. Interface = objetos de trabajo con sombra de contacto/lift. Foreground = solo el tránsito. Sin glass, neón ni adorno. |
| UI | Pantallas con componentes, poco pulso | Selected (oliva + check), ready (Continuar/Confirmar oliva), confirming (oliva profundo + «Confirmando»), confirmed (tinta + «Confirmada»). El precio se lee como consecuencia. |
| Captions | No había | Sigue **sin** captions inferiores. |
| 9:16 | Columna pegada arriba | Mensaje e intención se centran en el campo. El resto sigue en stack editorial, no crop. |

**No se tocó:** `timings.ts`, MP3, duración Language, claims, precios, Firulais, Miércoles 10:00, umbrales de estado, composiciones Launch, legacy.

---

## Informe QC

### Congelado

| Ítem | Comprobado |
|---|---|
| Language 16:9 / 9:16 | 1155 f / 38.50 s / 30 fps |
| Launch 16:9 / 9:16 | 2550 f / 85.00 s |
| typecheck | `tsc --noEmit` exit 0 |
| bundle | 4 composiciones |
| MP4 / deploy / ElevenLabs | No |
| Caption en LanguageFilm | No existe |
| Firulais en frame 50 | No |
| Firulais en frame 220 | Sí, escribiéndose en Mascota |
| Total en frame 505 | $110.000 · Continuar ready |
| Celda 10:00 en 800 y 960 | **Libre** |
| Celda 10:00 en 1100 | **Firulais · Baño + Corte** |
| Confirmar 960 / Confirmada 1100 | Oliva vs tinta |

### Cámara

| Frame | Intención | Escala tope |
|---|---|---|
| 50 | Push hacia el mensaje | < 1.08 |
| 220 | Push hacia la escritura de Firulais | **1.08** |
| 505 | Pan hacia el total (16:9 X / 9:16 Y) | 1.06 |
| 800 | Pan slot 10:00 → celda Libre | 1.06–1.07 |
| 960 | Push hacia Confirmar | **1.08** |
| 1100 | Pull-back: slot + celda ocupada en el mismo plano | 1.00 |

Clamp en código: `Math.min(1.08, scale)`.

### Transformación (legible sin audio)

1. Frame 50: «¿Tienen un cupo esta tarde?» — anónimo, etiqueta Mensaje.
2. Frame 220: la ficha ha reemplazado al mensaje; Mascota escribe Firulais.
3. Frame 505: Servicio de la ficha alimenta Baño + Corte; Resumen suma $65.000 + $45.000 = **$110.000**.
4. Frame 800: 10:00 selected; puente 10:00; celda **Libre** (destino marcado).
5. Frame 960: Confirmar ready; celda **sigue Libre**.
6. Frames 965–1060 (playback, no still pedido): la entidad viaja.
7. Frame 1100: Confirmada; celda escrita.

### Capas

| Capa | Oficio |
|---|---|
| background | Marfil. Más profundo en el mensaje. |
| ambient | Elipse de suelo. Separa el campo de los objetos. |
| interface | Mensaje, ficha, cards, tira, tablero, Confirmar. |
| foreground | Solo `TransitChip` mientras viaja. |

### Estados de control

| Fase | Color | Texto |
|---|---|---|
| selected (slot/servicio) | Oliva suave + borde | Check / 10:00 destacado |
| ready | Oliva | Continuar / Confirmar |
| confirming | Oliva profundo, escala 0.96 | Confirmando |
| confirmed | Tinta | Confirmada |

### Riesgos que quedan (no bloquean 2.1)

- El tránsito **no cae** en los stills pedidos (960 = ready, 1100 = ya escrito). Hay que verlo en Studio entre ~965 y 1060.
- 9:16 conserva aire inferior de campo; no es caption, pero en teléfono sigue viéndose vacío.
- La locución de scene01 / scene07 no nombra estos objetos. El prototipo no duplica VO en overlay.

---

## Cómo revisar

Remotion Studio → `AgendaPetsLanguage16x9` y `AgendaPetsLanguage9x16`, audio on.

Pregunta de esta fase: **¿la cámara y las transformaciones hacen legible la cadena sin captions, sin que parezca una UI plana ni un adorno?**

Si sí: autorizar E1–E11 sobre este lenguaje. Si no: otra pasada 2.x, todavía sin abrir el corte largo.
