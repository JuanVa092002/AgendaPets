# ElevenLabs — render final

**No hay deploy ni publicación.** Canónicos en `audio/voiceover/` intactos (SHA-256 idéntico al pre-render).

## Voz

| | |
|---|---|
| Nombre | El Faraon - Deep, Powerful and Peaceful |
| Voice ID | `W1hAcdh0RNsPYUA7fkJh` |
| Modelo | `eleven_multilingual_v2` |
| Fuente activa | `video/public/audio/elevenlabs-review/` |
| Integración | `video/src/MainVideo.tsx` (Launch 16:9 y 9:16). `timings.ts` no se modificó. |

No se generó audio nuevo. No se llamó a ElevenLabs. Los MP3 de review no se editaron.

## Archivos de audio usados

- `video/public/audio/elevenlabs-review/scene01-elevenlabs.mp3`
- `video/public/audio/elevenlabs-review/scene02-elevenlabs.mp3`
- `video/public/audio/elevenlabs-review/scene03-elevenlabs.mp3`
- `video/public/audio/elevenlabs-review/scene04-elevenlabs.mp3`
- `video/public/audio/elevenlabs-review/scene05-elevenlabs.mp3`
- `video/public/audio/elevenlabs-review/scene06-elevenlabs.mp3`
- `video/public/audio/elevenlabs-review/scene07-elevenlabs.mp3`
- `video/public/audio/elevenlabs-review/scene08-elevenlabs.mp3`
- `video/public/audio/elevenlabs-review/scene09-elevenlabs.mp3`
- `video/public/audio/elevenlabs-review/scene10-elevenlabs.mp3`
- `video/public/audio/elevenlabs-review/scene11-elevenlabs.mp3`

## MP4 generados

| | 16:9 | 9:16 |
|---|---|---|
| Ruta | `video/production/final-renders/agendapets-16x9-elevenlabs.mp4` | `video/production/final-renders/agendapets-9x16-elevenlabs.mp4` |
| Resolución | 1920×1080 | 1080×1920 |
| FPS | 30 | 30 |
| Frames de video | **2550** (nb_frames = nb_read_packets) | **2550** |
| Duración video | **85.00 s** | **85.00 s** |
| Duración contenedor | 85.03 s (pad AAC) | 85.03 s |
| Codec video | H.264 | H.264 |
| Codec audio | AAC | AAC |
| Sample rate | **48000 Hz** | **48000 Hz** |
| Canales | estéreo | estéreo |
| Resultado | Encoded 2550/2550, exit 0 | Encoded 2550/2550, exit 0 |

## Verificaciones

| Check | Resultado |
|---|---|
| Render termina | sí, ambos |
| 2550 frames | sí |
| Audio incluido | AAC 48 kHz estéreo; RMS mezcla ≈ −23.5 dBFS; pico no cero |
| No usa MP3 canónico | En 13.5–14.7 s (cola de E2) la mezcla está en silencio digital. El canónico de E2 aún hablaría hasta ~14.82 s. Coincide con scene02-elevenlabs (8.41 s). |
| Primer frame | Logo AgendaPets · RESERVAS. No vacío. |
| Último frame | Logo + chip `Firulais · Mié 10 10:00 · $110.000` |
| Frames negros | No. f0, f1275, f1990, f2090, f2549 son crema/UI |
| delayRender | Cero errores / WARN / timeout en ambos logs |
| Captions quemados | No. Film no pinta overlay de captions |
| Resolución / FPS | 1920×1080 y 1080×1920 @ 30 |
| Audio audible | sí |
| E9 tránsito | f1990: 10:00 **Libre**, chip `Firulais · Baño + Corte` en viaje. f2090: 10:00 **Firulais · Baño + Corte**. 16:9 y 9:16. |
| Canónicos | SHA-256 sin cambio. mtime 2026-09-20 21:56–21:57 |

## Qué no se tocó

`timings.ts` (frames, claims, `audioFile` canónico), `voiceover-es.ts`, `film/`, Language, SRT/VTT, legacy, los 11 MP3 de `audio/voiceover/`, el render de prueba anterior.
