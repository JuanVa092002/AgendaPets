# ElevenLabs voice review — El Faraon

**Estado:** variante de revisión. **No sustituye** los 11 MP3 canónicos. **No se integró** en Remotion. **No se tocó** `timings.ts`, `voiceover-es.ts` ni el render de prueba.

**Recomendación:** **escucha humana, no integración.** Las 11 pistas caben en su ventana de `timings.ts` y el texto transcrito coincide con el guion. No reemplazar canónicos ni generar un nuevo render hasta aprobación explícita.

## Voz

| | |
|---|---|
| Nombre exacto | **El Faraon - Deep, Powerful and Peaceful** |
| Voice ID | `W1hAcdh0RNsPYUA7fkJh` |
| Confirmación | MCP `creative_list_voices` (coincidencia exacta; no se usó “El Faraon 6”, Military, ni aliases) |
| Modelo | `eleven_multilingual_v2` |
| Fecha | 2026-09-21 01:35 COT (06:34 UTC) |
| Canal | MCP ElevenLabs autenticado. CLI oficial instalado pero **sin credenciales** (`ELEVENLABS_API_KEY` vacío; OAuth ausente). |
| Canvas | https://elevenlabs.io/app/flows/I8vSTLvaCeSOxFVWpLi1 |

`VOICEOVER_SETTINGS` de `voiceover-es.ts` (stability 0.65, similarity 0.80, style 0.10, speed 0.98, speakerBoost) **no se aplicaron**: el TTS del MCP no expone esos parámetros. La toma usa los ajustes por defecto del modelo + voz.

No se usó Voice Design ni se creó una voz nueva.

## Texto enviado (literal de `voiceover-es.ts`)

| Escena | Texto |
|---|---|
| scene01 | AgendaPets es la plataforma de reservas para peluquerías de mascotas. |
| scene02 | En muchos negocios pequeños, cada cita todavía depende de una llamada, un mensaje o de que alguien tenga las manos libres para responder. |
| scene03 | El cliente espera claridad. El peluquero necesita concentrarse en cuidar animales. |
| scene04 | AgendaPets convierte esa coordinación manual en una experiencia de reserva clara y organizada. |
| scene05 | El cliente descubre los servicios, conoce el precio y elige lo que necesita su mascota. |
| scene06 | Registra sus datos, consulta los horarios disponibles y elige un turno sin depender de una conversación. |
| scene07 | La cita queda registrada y, si los planes cambian, puede reprogramar o cancelar desde Mis citas. |
| scene08 | Desde el panel administrativo, la peluquería mantiene sus servicios y precios actualizados. |
| scene09 | Para el cliente, menos espera. Para la peluquería, menos coordinación manual. |
| scene10 | AgendaPets empieza con un problema específico: hacer más simple la operación de los pequeños negocios de grooming. |
| scene11 | AgendaPets. Menos tiempo coordinando citas. Más tiempo cuidando mascotas. |

Sin frases añadidas, sin recortes, sin cambio de orden.

## Archivos creados

Carpeta: `video/public/audio/elevenlabs-review/` (hermana de `audio/voiceover/`, no la reemplaza).

| Archivo | Existe | Formato | Sample rate | Canales | Duración |
|---|---|---|---|---|---|
| scene01-elevenlabs.mp3 | sí | MP3 MPEG-1 Layer III | 44100 Hz | mono | 4.46 s |
| scene02-elevenlabs.mp3 | sí | MP3 MPEG-1 Layer III | 44100 Hz | mono | 8.41 s |
| scene03-elevenlabs.mp3 | sí | MP3 MPEG-1 Layer III | 44100 Hz | mono | 5.43 s |
| scene04-elevenlabs.mp3 | sí | MP3 MPEG-1 Layer III | 44100 Hz | mono | 5.94 s |
| scene05-elevenlabs.mp3 | sí | MP3 MPEG-1 Layer III | 44100 Hz | mono | 5.53 s |
| scene06-elevenlabs.mp3 | sí | MP3 MPEG-1 Layer III | 44100 Hz | mono | 6.78 s |
| scene07-elevenlabs.mp3 | sí | MP3 MPEG-1 Layer III | 44100 Hz | mono | 5.90 s |
| scene08-elevenlabs.mp3 | sí | MP3 MPEG-1 Layer III | 44100 Hz | mono | 5.67 s |
| scene09-elevenlabs.mp3 | sí | MP3 MPEG-1 Layer III | 44100 Hz | mono | 5.71 s |
| scene10-elevenlabs.mp3 | sí | MP3 MPEG-1 Layer III | 44100 Hz | mono | 6.83 s |
| scene11-elevenlabs.mp3 | sí | MP3 MPEG-1 Layer III | 44100 Hz | mono | 5.62 s |

Canónicos en `video/public/audio/voiceover/scene0N-*.mp3`: **intactos** (mtime 2026-09-20 21:56–21:57).

## Duración vs `timings.ts` y vs audio actual

Ventana = `durationInFrames / 30`. Actual = `audioDurationSec` en `timings.ts`.

| Escena | Ventana film | ElevenLabs | Actual | Δ vs ventana | Δ vs actual | Cabe |
|---|---|---|---|---|---|---|
| 01 | 5.00 s | 4.46 s | 4.23 s | −0.54 s | +0.23 s | sí |
| 02 | 10.50 s | 8.41 s | 9.82 s | −2.09 s | −1.41 s | sí |
| 03 | 6.00 s | 5.43 s | 4.65 s | −0.57 s | +0.78 s | sí |
| 04 | 7.50 s | 5.94 s | 6.61 s | −1.56 s | −0.67 s | sí |
| 05 | 9.00 s | 5.53 s | 5.41 s | −3.47 s | +0.12 s | sí |
| 06 | 9.00 s | 6.78 s | 6.24 s | −2.22 s | +0.54 s | sí |
| 07 | 8.00 s | 5.90 s | 6.30 s | −2.10 s | −0.40 s | sí |
| 08 | 9.00 s | 5.67 s | 5.46 s | −3.33 s | +0.21 s | sí |
| 09 | 7.00 s | 5.71 s | 6.43 s | −1.29 s | −0.72 s | sí |
| 10 | 8.00 s | 6.83 s | 7.63 s | −1.17 s | −0.80 s | sí |
| 11 | 6.00 s | 5.62 s | 5.69 s | −0.38 s | −0.07 s | sí |

Ninguna pista se estiró ni se cortó. Ninguna desborda su ventana. La más justa es **scene11** (0.38 s de cola).

## Pronunciación

Scribe (`eleven_scribe_v1`) sobre 01, 03, 10 y 11: transcripción **idéntica** al guion, incluido `AgendaPets` y `grooming`.

- Firulais, precios COP y «Miércoles 10:00» **no están en el guion hablado**; no hay error de locución posible ahí.
- Scribe no certifica la calidad de la «e» de AgendaPets ni el acento colombiano. Eso requiere oído humano.

## Sync / interpretación

- Cabida técnica: **pasa**.
- scene02 más corta que el actual (−1.41 s): más picture después de la VO.
- scene03 más larga que el actual (+0.78 s) y a 0.57 s del corte de escena: margen menor que hoy.
- scene05 y scene08 dejan ~3 s de imagen sin VO (igual patrón que el actual, algo más de aire).
- Tono profundo/sereno: **no verificado en playback**; el MCP no aplicó speed 0.98 ni stability 0.65.

## Qué no se hizo

- No se reemplazaron los 11 MP3 canónicos.
- No se cambió `timings.ts` ni `voiceover-es.ts`.
- No se cableó Remotion a estos archivos.
- No hay MP4 nuevo ni deploy.

## Siguiente paso (solo con aprobación humana)

1. Escuchar las 11 pistas.
2. Si se aprueban: sustituir la pista, recalcular montaje si hace falta, nuevo render de prueba, re-verificar sync.
3. Si se rechazan: no integrar. Opcional: regenerar con CLI + `VOICEOVER_SETTINGS` cuando haya API key.
