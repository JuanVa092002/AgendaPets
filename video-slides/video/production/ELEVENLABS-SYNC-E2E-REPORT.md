# ElevenLabs — sync E2E (silencios)

**Tipo:** corrección de fluidez sobre la voz activa.  
**No hay deploy ni publicación.**  
**No se llamó a ElevenLabs. No se gastaron créditos. No se generó audio nuevo.**

Los MP4 de `video/production/final-renders/agendapets-*-elevenlabs.mp4` **no se sobrescribieron** (mtime 2026-09-21 01:50 / 01:51).

---

## 1. Archivos de audio utilizados

Voz activa: **El Faraon - Deep, Powerful and Peaceful** (`W1hAcdh0RNsPYUA7fkJh`), modelo original `eleven_multilingual_v2`.

| Escena | Archivo en Remotion | playbackRate |
|---|---|---|
| E1 | `audio/elevenlabs-review/scene01-elevenlabs.mp3` | 1.00 |
| E2 | `audio/elevenlabs-tuned/scene02-elevenlabs-tuned.mp3` | 1.00 |
| E3 | `audio/elevenlabs-review/scene03-elevenlabs.mp3` | 1.00 |
| E4 | `audio/elevenlabs-review/scene04-elevenlabs.mp3` | 1.00 |
| E5 | `audio/elevenlabs-review/scene05-elevenlabs.mp3` | 1.00 |
| E6 | `audio/elevenlabs-review/scene06-elevenlabs.mp3` | 1.00 |
| E7 | `audio/elevenlabs-review/scene07-elevenlabs.mp3` | 1.00 |
| E8 | `audio/elevenlabs-review/scene08-elevenlabs.mp3` | 1.00 |
| E9 | `audio/elevenlabs-review/scene09-elevenlabs.mp3` | 1.00 |
| E10 | `audio/elevenlabs-review/scene10-elevenlabs.mp3` | 1.00 |
| E11 | `audio/elevenlabs-review/scene11-elevenlabs.mp3` | 1.00 |

Los 11 MP3 de `audio/elevenlabs-review/` permanecen intactos (mtime 2026-09-21 01:35). SHA-256 de `scene02-elevenlabs.mp3`:

`58164b5f70f40c5be63c3d4e6d7603809da965d5c26da209abfb4ff180bab9a7`

Canónicos en `audio/voiceover/` intactos (mtime 2026-09-20 21:56–21:57). `timings.ts` sigue apuntando a esos canónicos **sin usarse** en Launch.

---

## 2. Confirmación: no se llamó a ElevenLabs

No MCP ElevenLabs. No CLI. No API. No generación. Las 11 tomas de review se reutilizaron tal cual, salvo el derivado local de E2.

## 3. Confirmación: no se gastaron créditos

Cero llamadas de síntesis. Cero créditos.

---

## 4. Escenas ajustadas

| Escena | Qué cambió | Qué no cambió |
|---|---|---|
| **E2** | Tempo local `atempo=0.90` (pitch conservado) | Texto, voz, MP3 original, `timings.ts` |
| **E3** | Freeze visual `progress(e3, 164, 180)` (antes 110–150) | Audio, `ringFail` 70–110, Superpuesto |
| **E9** | Tránsito `linear(e9, 40, 173)`; ocupación `linear(e9, 162, 198)`; cámara 2093 | Audio, frames globales, Libre hasta llegar |
| **E11** | Nada | Voz a velocidad original |

`playbackRate` de Remotion se dejó en **1.00** en las 11 escenas: acelerar/ralentizar en el `<Audio>` habría cambiado el tono.

---

## 5. `playbackRate` por escena

Todas **1.00**. Ver tabla del §1.

---

## 6. Archivos tuned creados

Solo uno:

```text
video/public/audio/elevenlabs-tuned/scene02-elevenlabs-tuned.mp3
```

- Origen: `scene02-elevenlabs.mp3`
- Filtro: FFmpeg `atempo=0.90` + `libmp3lame` 128 kb/s, 44.1 kHz, mono
- Duración contenedor: **9.378 s** (origen 8.438 s)
- SHA-256 derivado: `cd0308bbb6e9e1c443841ffabc6ddf29e8c335bc68f823ff5ec0d13a4d24b4a4`
- No existe `scene03/09/11-elevenlabs-tuned.mp3` (no hacía falta)

---

## 7–8. Duración y silencio (antes → después)

Hold = fin de ventana − último sample de voz sobre −40 dBFS.

| scene | window | audio_start | audio_end | visual_event_end | silence_after | status |
|---|---|---|---|---|---|---|
| E1 | 0–150 (5.00 s) | f1 (0.03 s) | f125 (4.17 s) | logo → f150 | 0.83 s / 25 f | intentional |
| E2 | 150–465 (10.50 s) | f152 (0.07 s) | **f420 (9.01 s)** antes f394 / 8.13 s | seek 350–430; fallo+retracción 410–465 | **1.50 s** antes **2.37 s** | **acceptable** (era `too_long`) |
| E3 | 465–645 (6.00 s) | f467 (0.06 s) | f619 (5.15 s) | conflicto 535; freeze **629–645** (antes 575) | 0.87 s / 26 f | **intentional** (era `overlapping_visual`) |
| E4 | 645–870 (7.50 s) | f647 | f815 (5.65 s) | Firulais escrito ~f700–725 | 1.85 s | acceptable |
| E5 | 870–1140 (9.00 s) | f872 | f1027 (5.23 s) | $65.000 f910 → $110.000 f970 | 3.77 s | intentional |
| E6 | 1140–1410 (9.00 s) | f1141 | f1334 (6.46 s) | Miércoles 10:00 f1260 | 2.54 s | intentional |
| E7 | 1410–1650 (8.00 s) | f1411 | f1578 (5.60 s) | Confirmar 1434 → Confirmando 1460 → Confirmada 1500 | 2.40 s | acceptable |
| E8 | 1650–1920 (9.00 s) | f1651 | f1811 (5.38 s) | herencia f1650 → catálogo f1760 | 3.62 s | intentional |
| E9 | 1920–2130 (7.00 s) | f1923 | f2082 (5.41 s) | chip en viaje f2000 (10:00 Libre); llegada f2088; ocupación f2095–2129 | 1.59 s | **acceptable** |
| E10 | 2130–2370 (8.00 s) | f2131 | f2327 (6.57 s) | agenda operable f2200 | 1.43 s | acceptable |
| E11 | 2370–2550 (6.00 s) | f2371 | f2530 (5.32 s) | logo+chip f2460–2549 | **0.68 s** | **intentional** (no se aceleró) |

E2 también en contenedor: archivo 9.38 s → cola de mux 1.12 s (antes 2.09 s de picture muda tras el MP3 original).

---

## 9. Eventos visuales sincronizados

| Escena | Evidencia (stills `e2e-audio-sync/`) |
|---|---|
| E2 | f350 mensajes + 09:00; f410 líneas hacia 09:00; f432–464 retracción / fallo visible; corte a E3 en f465 |
| E3 | f535 Superpuesto + conexiones fallidas; freeze **después** de la frase (mix −107 dBFS en 20.97–21.50 s) |
| E4 | f700 campo Mascota escribiendo **Firulais** |
| E5 | f910 total **$65.000**; f970 total **$110.000** + Continuar |
| E6 | f1260 **MIÉRCOLES 10:00** seleccionado; 09:00/11:30/15:00 ocupados |
| E7 | f1434 Confirmar → f1460 Confirmando → f1500 Confirmada |
| E8 | f1650 chip herencia; f1760 catálogo Baño / Corte |
| E9 | f2000 10:00 **Libre** + chip viajando; f2088 chip sobre la celda aún Libre; f2095–2129 **Firulais · Baño + Corte** |
| E10 | f2200 agenda operable (no Próximamente) |
| E11 | f2460–2549 logo + `Firulais · Mié 10 10:00 · $110.000`; cola de voz 0.68 s |

9:16: mismo handoff E9 (Libre durante el tránsito) y mismo cierre.

---

## 10. Typecheck

```text
npx tsc --noEmit
TYPECHECK_EXIT: 0
```

(Repetido antes del re-render E9: `TYPECHECK_OK`.)

## 11. Bundle

`npx remotion compositions src/index.ts` — exit 0.

```text
AgendaPetsLaunch16x9      30      1920x1080      2550 (85.00 sec)
AgendaPetsLaunch9x16      30      1080x1920      2550 (85.00 sec)
AgendaPetsLanguage16x9    30      1920x1080      1155 (38.50 sec)
AgendaPetsLanguage9x16    30      1080x1920      1155 (38.50 sec)
```

Los renders posteriores volvieron a empaquetar el mismo `src/index.ts` sin error.

---

## 12. Renders de validación

**No son el render final anterior.** Destino:

| | 16:9 | 9:16 |
|---|---|---|
| Ruta | `video/production/test-renders/agendapets-16x9-elevenlabs-tuned-test.mp4` | `video/production/test-renders/agendapets-9x16-elevenlabs-tuned-test.mp4` |
| Resultado | Encoded 2550/2550, exit 0 | Encoded 2550/2550, exit 0 |
| delayRender / WARN | ninguno en el log | ninguno |

## 13. Resolución, FPS, codec

| | 16:9 | 9:16 |
|---|---|---|
| Video | H.264 (avc1), yuvj420p | H.264 (avc1), yuvj420p |
| Resolución | **1920×1080** | **1080×1920** |
| FPS | **30** | **30** |
| Frames | **2550** (`nb_frames` = `nb_read_frames`) | **2550** |
| Imagen | **85.00 s** | **85.00 s** |
| Contenedor | 85.03 s (pad AAC) | 85.03 s |
| Audio | AAC, **48000 Hz**, estéreo | AAC, **48000 Hz**, estéreo |

---

## 14. Resultado de cada test E2E

### Estructura

| Check | Resultado |
|---|---|
| 2550 frames | sí, ambos |
| 85 s de imagen | sí |
| 30 fps | sí |
| 16:9 1920×1080 / 9:16 1080×1920 | sí |
| Audio presente | AAC 48 kHz estéreo; RMS mezcla ≈ −23.5 dBFS |
| Audio ElevenLabs | sí (E2 = derivado atempo del review) |
| Cero MP3 canónicos | Mix **13.50–14.20 s** = voz (−26 dBFS). El review original de E2 ya estaría en silencio digital tras ~13.44 s. Mix **14.45–14.70 s** = silencio (−120 dBFS). El canónico de E2 aún hablaría hasta ~14.75 s. |
| `timings.ts` | no modificado |
| Texto hablado | no modificado |
| Captions quemados | no (Film no pinta overlay; stills sin SRT) |
| SFX | no |
| Audio nuevo ElevenLabs | no |

### Duración

Tabla del §7. Ninguna pista desborda su ventana. Ningún `too_long` restante en E2. E3 ya no es `overlapping_visual`.

### Sincronización (muestreo denso)

Stills en `video/production/e2e-audio-sync/` (no se tocaron stills previos de otras carpetas):

- 16:9: **925** frames (transiciones, cambios de estado, cada 5 f en E2/E3/E9/E11, cada 10 f en holds, primeros y últimos 30 f de cada escena)
- 9:16: **141** frames (mismos hitos + cada 15 f en E2/E3/E9/E11 + extremos)

No se usaron solo stills de inicio/final.

| Test | Resultado |
|---|---|
| E2 intento y fallo | PASS |
| E3 freeze post-frase | PASS (audio en freeze ≈ silencio) |
| E4 escritura Firulais | PASS |
| E5 $65.000 → $110.000 | PASS |
| E6 Miércoles 10:00 | PASS |
| E7 Confirmar → Confirmando → Confirmada | PASS |
| E8 herencia → catálogo | PASS |
| E9 tránsito → ocupación | PASS (Libre hasta llegar) |
| E10 agenda operable | PASS |
| E11 cierre con respiración | PASS (no acelerado; 0.68 s de aire) |

---

## 15. Problemas restantes

1. **E2** aún deja ~1.5 s de picture tras el último fonema (1.12 s tras el archivo). Es **intencional-aceptable**: un `atempo` más agresivo (< 0.90) arriesgaba voz artificial. No es el hueco de 2.09 s anterior.
2. **E5 / E8** siguen con holds visuales largos (3.6–3.8 s). Eran el patrón del corte; no se tocó el audio.
3. **E7 f1410** es casi vacío (aparece el paso Confirmar); el bloque de resumen entra en los frames siguientes. Preexistente.
4. **D1** (eco de resumen en 9:16) no formaba parte de este trabajo.
5. El `atempo=0.90` de E2 no se escuchó en monitores de estudio: el criterio fue PCM + reglas de tempo. Si en sala se percibe un pelín más lento, el original sigue disponible e intacto.
6. Este entregable **no sustituye** `final-renders/agendapets-*-elevenlabs.mp4`. Falta autorización para promover los tuned-test a render final.

---

## Qué no se tocó

`timings.ts`, `voiceover-es.ts`, `audio/voiceover/`, `audio/elevenlabs-review/*.mp3`, Language, legacy, claims, precios, Firulais, Miércoles 10:00, resolución, FPS, composiciones, SRT/VTT, los MP4 ElevenLabs finales anteriores.

**Alto.** Sin deploy. Sin publicación.
