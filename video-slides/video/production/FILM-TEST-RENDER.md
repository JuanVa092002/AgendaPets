# Render de prueba — corte post F1–F6

**Tipo:** prueba de revisión, no MP4 de publicación.  
**No se tocó:** D1, D2, D3, timings, MP3, claims, `film/`, Language, legacy, SRT/VTT.  
**No hay:** deploy, SFX, ElevenLabs, captions quemados.

## Ubicación

| Composición | Archivo |
|---|---|
| AgendaPetsLaunch16x9 | `video/production/test-renders/agendapets-16x9-test.mp4` |
| AgendaPetsLaunch9x16 | `video/production/test-renders/agendapets-9x16-test.mp4` |

Extracción de extremos (prueba de existencia, no stills de hito):

- `16x9-test-frame-0000.png` / `16x9-test-frame-2549.png`
- `9x16-test-frame-0000.png` / `9x16-test-frame-2549.png`

## Codec, resolución, FPS, duración

| | 16:9 | 9:16 |
|---|---|---|
| Codec video | H.264 (avc1), yuvj420p | H.264 (avc1), yuvj420p |
| Resolución | **1920×1080** | **1080×1920** |
| FPS | **30** | **30** |
| Frames de video | **2550** (nb_frames = nb_read_packets) | **2550** |
| Duración contenedor | 00:01:25.03 (85.03 s) | 00:01:25.03 (85.03 s) |
| Bitrate aprox. | 553 kb/s · 5.9 MB | 580 kb/s · 6.2 MB |
| Encoder | Remotion 4.0.526 / Lavf61.7.100 | igual |

Los **2550 frames** a 30 fps son 85.00 s de imagen. Los **+0.03 s** son padding típico de AAC, no un timeline distinto.

## Audio

**Incluido en ambos archivos.**

- Codec: AAC (mp4a), 48000 Hz, stereo, ~317 kb/s  
- Fuente: 11 MP3 de `timings.ts` vía `Sequence` + `Audio` (`enableAudio: true` en Root)  
- Sin SFX, sin ElevenLabs, sin pista nueva  

## Primer y último frame

| | Frame 0 | Frame 2549 |
|---|---|---|
| 16:9 | Logo AgendaPets · RESERVAS. Archivo no vacío (27.8 KB). | Logo + chip `Firulais · Mié 10 10:00 · $110.000`. Archivo no vacío (61.5 KB). |
| 9:16 | Mismo inicio de marca. (29.0 KB). | Mismo cierre con chip. (68.8 KB). |

Ninguno es negro ni corrupto.

## Errores de render

| Job | Resultado |
|---|---|
| 16:9 | Exit 0. Rendered 0–2549 / Encoded 2550/2550. Cero `error` / `WARN` / `delayRender` timeout en el log. |
| 9:16 | Exit 0. Encoded 2550/2550. Cero errores en el log. |

Webpack cache ENOENT (pack rename) no apareció en estos jobs. No se reintentó.

## Studio vs archivo renderizado

| | Studio | MP4 de prueba |
|---|---|---|
| Composición | Launch 16:9 / 9:16, 2550 f | Las mismas |
| Captions inferiores | No se pintan | No van quemados |
| Audio | MP3 en Sequences | Mix AAC 48 kHz de esos MP3 |
| Imagen intermedia | Preview del navegador | JPEG (`remotion.config.ts`) → H.264 |
| Color | RGB preview | yuvj420p (posible microdiferencia de croma) |
| Duración | 85.00 s de timeline | 85.03 s de contenedor (pad AAC) |
| D1 / D2 / D3 | Sin corregir | Idéntico al corte; no se tocó código |

El frame 2549 del MP4 muestra el chip de cierre a ancho de grupo (barra), no como píldora compacta de stills E11 anteriores. Eso es el estado del `film/` en f 2549, no un fallo de muxer. Comparar en Studio **en el frame 2549**, no en 2495.

## Fuera de este entregable

MP4 de publicación (`out/agendapets-*.mp4`), deploy, SFX, recorte, corrección D1–D3.
