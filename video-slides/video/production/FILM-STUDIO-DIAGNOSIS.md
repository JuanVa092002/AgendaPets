# Diagnóstico de reproducción — corte post F1–F6

**Base:** `film/` actual. Continuidad E1–E11. Correcciones F1–F6 vigentes.  
**No es:** reconstrucción, nueva Fase 1, ni descarte del corte.  
**Evidencia:** stills `video/production/film-stills/*-fix-*` del pase post F1–F6 (16:9 y 9:16). No hay un segundo registro de oído 85 s × 2 aportado en este mensaje.  
**Congelado:** timings, MP3, 2550 f, Firulais, precios, Miércoles 10:00, SRT/VTT, Language, legacy.

### Veredicto

Ningún hallazgo **crítico** ni **alto**.  
Las observaciones restantes no justifican descartar el corte ni abrir otra película.

**Corte post F1–F6 aprobado para render de prueba.**

---

## Hallazgos observados

### D1 — Eco del resumen en 9:16 E7

| | |
|---|---|
| **Escena / rango** | E7 · 0:48.7–0:50 · frames 1460–1500 · still `9x16-fix-e7-1475` |
| **Problema** | En el still 9:16, además del bloque centrado (Resumen + Confirmando), aparece un eco débil del mismo resumen y del stepper en el tercio superior. En 16:9 (`16x9-fix-e7-1475`) no se ve. |
| **Severidad** | Medio |
| **Evidencia visual** | `9x16-fix-e7-1475.png`: Confirmando legible al centro; copia tenue arriba. Persistió al re-renderizar el still. |
| **Corrección mínima** | Si en Studio **en movimiento** el eco no existe: no tocar. Si existe: una sola instancia del bloque E7 en 9:16 (evitar doble paint del grupo). No rediseñar E7. |
| **Impacto** | Audio: no. Sync: no. 16:9: no. 9:16: sí, solo E7. |
| **Código o aprobación** | Primero aprobación al ver el render de prueba. Código solo si el eco se confirma en reproducción, no en un still. |

### D2 — Óvalo inferior en 9:16 E9

| | |
|---|---|
| **Escena / rango** | E9 · 1:04–1:11 · frames 1920–2130 · still `9x16-fix-e9-2010` |
| **Problema** | El grupo cita + tablero está arriba; el óvalo de suelo ocupa el tercio inferior. El chip **no** viaja por ese vacío: va de Mis citas a 10:00 Libre. |
| **Severidad** | Bajo |
| **Evidencia visual** | `9x16-fix-e9-2010.png`: chip entre cita y fila 10:00; celda Libre. |
| **Corrección mínima** | Ninguna para el render de prueba. F5 no incluía E9. Recentrar E9 sería cambio de layout, no de continuidad. |
| **Impacto** | Audio: no. Sync: no. 16:9: no. 9:16: cosmético. |
| **Código o aprobación** | Solo aprobación. No requiere código ahora. |

### D3 — Chip de E9 llega pronto al destino en 16:9

| | |
|---|---|
| **Escena / rango** | E9 · 1:05.3–1:07.3 · frames 1960–2020 · stills `16x9-fix-e9-1960` / `1980` / `2010` / `2020` / `2035` |
| **Problema** | El tránsito se ve (1960 sin chip; 1980–2020 chip sobre 10:00 **Libre**; 2035 celda escrita). El recorrido horizontal es corto: el chip ya está sobre la fila a los ~0,3 s. |
| **Severidad** | Bajo |
| **Evidencia visual** | 1960 Libre; 2020 chip + texto Libre aún visible; 2035 Firulais. |
| **Corrección mínima** | Ninguna para el render de prueba. F1 (Libre durante el viaje + escritura al llegar) se cumple. |
| **Impacto** | Audio: no. Sync: no. 16:9: recorrido más corto. 9:16: trayectoria más legible. |
| **Código o aprobación** | Solo aprobación. |

---

## Lo que el pase sí confirma (sin problema)

| Rango | Observado |
|---|---|
| E2 0:12–0:15 · 360 / 430 | Polilíneas a 09:00, cabeza, retracción, caution. |
| E4 0:22.5–0:25 · 680 / 720 / 760 | Mensaje origen visible mientras se escribe Firulais; luego se consume. |
| E8 0:55.5–0:59 · 1665 / 1700 / 1780 | Herencia `Firulais · 10:00 · $110.000` → Baño Básico $65.000. 1665 es chip solo ~1 s: es el beat F6, no un fallo. |
| Identidad / precio / slot | Firulais, $65.000 / $110.000, Miércoles 10:00, sin captions inferiores ni Próximamente. |

No se observó rotura de F1–F6, ni error de sync, ni feature futura en plano.

---

## Fuera de alcance de este diagnóstico

Reconstrucción total, nuevo Bible, nueva Fase 1, mover `film/`, descartar Language, otro timeline, MP4 de publicación, deploy.
