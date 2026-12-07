# Informe de correcciones F1–F6

Pasada autorizada sobre el corte de 85 s. Sin cambios a timings.ts, MP3, claims, precios, Firulais, Miércoles 10:00, 2550 f, 30 fps, composiciones Launch, Language 1155 f, legacy, SRT/VTT ni captions inferiores.

**Typecheck:** `tsc --noEmit` 0.  
**Bundle:** `npx remotion compositions src/index.ts` — Launch 2550 / Language 1155.

Stills nuevos: `video/production/film-stills/*-fix-*`

---

## F1 — E9 tránsito ≠ ocupación

`world.ts`: `transit = linear(e9, 40, 110)`, `occupyCell = linear(e9, 100, 160)`.  
`FilmDayBoard`: la celda permanece **Libre** hasta `occupy >= 0.2` (llegada, ~e9 112 / frame 2032).  
`FilmTransitChip` mide Mis citas → fila 10:00 dentro del grupo E9 (no % de pantalla).  
E9 1960 Libre / 1980–2020 chip sobre celda Libre / 2035 Firulais.

**Sync:** nulo. **16:9 y 9:16.**

## F2 — E2 polilíneas

Tres trazos caution hacia 09:00, corte ~10 px, cabeza visible, retracción al fallar. Sin opacity 0.35.  
360 intento; 430 retracción + borde; E3 550/590 el conflicto sigue leyéndose.

**Sync:** nulo. **16:9 y 9:16.**

## F3 — Cámara

Cuatro movimientos: E1 occupy, E4 escritura, E9 pan cita→celda, E11 reduce. Resto hold. Clamp 1.08.

**Sync:** nulo. **16:9 y 9:16.**

## F4 — E4 origen

msg3 permanece hasta `progress(e4, 78, 125)`. petT sigue 30–80.  
680 origen + `Fir|`; 720 Firulais completo + origen; 760 origen consumido.

**Sync:** nulo. **16:9 y 9:16.**

## F5 — 9:16 E2 E3 E7

`contentGroup` centrado, padding simétrico 88 px, óvalo compacto detrás del grupo. E10/E11 sin cambio de padding.

**Sync:** nulo. **Solo 9:16.**

## F6 — E8 herencia

Chip `Firulais · 10:00 · $110.000` ~1 s (`heritage` frames locales 0–58). Catálogo entra como consecuencia; Baño Básico $65.000 seleccionado desde e8 40.

**Sync:** nulo. **16:9 y 9:16.**

---

## Comparación 16:9 / 9:16 (stills)

| Beat | 16:9 | 9:16 |
|---|---|---|
| E2 líneas | `16x9-fix-e2-360` · `430` | `9x16-fix-e2-400` |
| E3 conflicto | `16x9-fix-e3-550` | `9x16-fix-e3-590` |
| E4 origen | `16x9-fix-e4-680` · `720` · `760` | `9x16-fix-e4-680` · `720` |
| E7 Confirmando | `16x9-fix-e7-1475` | `9x16-fix-e7-1475` |
| E8 herencia → catálogo | `16x9-fix-e8-1665` · `1700` · `1780` | `9x16-fix-e8-1665` · `1700` |
| E9 tránsito | `16x9-fix-e9-1960` · `1980` · `1995` · `2010` · `2020` · `2035` | `9x16-fix-e9-1960` · `1995` · `2010` · `2035` |

## Archivos tocados

- `video/src/film/world.ts`
- `video/src/film/camera.ts`
- `video/src/film/cast.tsx`
- `video/src/film/Film.tsx`

No tocados: timings, audio, captions, language 1155, legacy, Root compositions.
