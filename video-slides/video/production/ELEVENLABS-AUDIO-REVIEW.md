# Revisión de audio — ElevenLabs vs canónico

**Alcance:** las 11 pistas de `audio/elevenlabs-review/`.  
**No se integró** en Remotion. **No se tocó** MP3 canónicos, `timings.ts`, `voiceover-es.ts`, render de prueba, `film/`, Language ni legacy.

**Método:** transcripción Scribe de las 11 tomas + análisis PCM 44.1 kHz (RMS, pico, graves, crest factor, pausas internas ≥120 ms, WPM sobre tramo hablado) contra `audio/voiceover/`. Mapeo al hold visual de `FILM-VO-SYNC.md`. No es una escucha en monitores de estudio.

**Veredicto:** la toma ElevenLabs es **más presente y más grave**, y el texto es **idéntico** al guion. **No integrar todavía.** Riesgo perceptual en **E2** (sobra picture) y **E3** (falta cola). Si se aprueba, el primer paso es un **render de prueba alternativo** con ruta de audio separada.

## 1. Calidad de voz (toma ElevenLabs)

Voz: El Faraon - Deep, Powerful and Peaceful (`W1hAcdh0RNsPYUA7fkJh`), `eleven_multilingual_v2`. Ajustes de `VOICEOVER_SETTINGS` no aplicados.

| Dimensión | Juicio | Evidencia |
|---|---|---|
| Profundidad | **Mejor que el actual** | Ratio de graves +0.09 a +0.16; ZCR más bajo en las 11 (menos brillo / más cuerpo). |
| Claridad | **Pasa** | Scribe 11/11 idéntico al guion. +4 a +5 dB RMS: más inteligible al mismo volumen de reproducción. |
| Naturalidad | **Aceptable, más continua** | Menos pausas editoriales que el actual. No hay arrastres ni cortes de palabra. E2 queda más “de un tirón”. |
| Pronunciación | **Texto correcto** | AgendaPets, peluquerías, grooming, Mis citas: transcritos tal cual. Firulais / COP / Miércoles 10:00 **no se dicen**. La “e” de AgendaPets sigue siendo juicio de oído. |
| Acento | **Misma familia** | Voz etiquetada colombiana. El canónico usa el mismo encoder `Lavf60.16.101` y un perfil parecido: parece otra toma TTS, no otro locutor. |
| Pausas | **E3 y E9 bien; E2 y E11-2 cortas** | E3: 0.44 s entre frases (actual 0.38). E9: 0.62 s (actual 0.56). E2: 2 pausas vs 5. E11 segunda pausa 0.22 s vs 0.52 s. |
| Respiración | **Limpia** | Cabeza 0.02–0.08 s. Cola 0.24–0.34 s. Sin silencios internos anómalos tipo respiración ruidosa. |
| Energía | **Más poderosa y pareja** | RMS ≈ −19 dB vs ≈ −24 dB. Crest más bajo: menos picos, más cuerpo. No parece gritada. |
| Coherencia | **Alta** | RMS de las 11 en una banda estrecha (−18.8 a −20.0). E9 es la más oscura (ZCR 1652). |

## 2. Comparación contra la voz actual

| Criterio | Gana | Por qué |
|---|---|---|
| Más profesional | **ElevenLabs** | Más nivel, más grave, más uniforme. El actual suena más recedido y más picudo (crest 6.8–12.3 vs 4.6–6.4). |
| Mejor ritmo | **Actual, con matices** | El canónico deja aire en E2 (pausa 0.60 s) y cierra E11 con dos beats (~0.46 + 0.52). ElevenLabs habla más despacio en varias escenas (WPM) pero aplasta el ritmo del problema. |
| Encaje con la animación | **Actual** | El corte F1–F6 se montó sobre estos MP3. ElevenLabs **cabe** en todas las ventanas, pero mueve el hold de E2 y E3. |
| Startup tecnológica premium | **ElevenLabs, condicional** | Presencia y calma de tempo. Condición: E2 no debe quedar como plano mudo 2 s, y E3 no debe hablar contra el freeze. |

Los canónicos **no se identificaron** por voice ID (ID3 sin marca). Acústica + encoder sugieren una toma TTS previa, no un locutor humano distinto.

## 3. Duración, silencios visuales, riesgo de sync

Hold = ventana `timings.ts` − duración PCM. Audio arranca en el frame `from` de cada escena (`MainVideo` Sequence).

| E | Ventana | Actual | ElevenLabs | Δ vs actual | Hold actual | Hold EL | Silencio visual EL | Riesgo |
|---|---|---|---|---|---|---|---|---|
| 1 | 5.00 | 4.18 | 4.46 | +0.28 | 0.82 | 0.54 | Menos logo-only al final | Bajo |
| 2 | 10.50 | 9.75 | 8.41 | **−1.35** | 0.75 | **2.09** | Fallo 09:00 sigue ~1.3 s extra sin VO | **Alto** |
| 3 | 6.00 | 4.60 | 5.43 | **+0.84** | 1.40 | **0.57** | Freeze 575–645 se come la cola de VO | **Alto** |
| 4 | 7.50 | 6.55 | 5.94 | −0.60 | 0.95 | 1.56 | Más lock post-extracción | Bajo |
| 5 | 9.00 | 5.34 | 5.53 | +0.19 | 3.66 | 3.47 | ~3.5 s de precios sin VO (igual patrón) | Bajo |
| 6 | 9.00 | 6.18 | 6.78 | +0.60 | 2.82 | 2.22 | Firulais / 10:00 aún tienen cola | Bajo |
| 7 | 8.00 | 6.22 | 5.90 | −0.32 | 1.78 | 2.10 | Mis citas se lee un poco más | Bajo |
| 8 | 9.00 | 5.39 | 5.67 | +0.28 | 3.61 | 3.33 | Heritage + catálogo ~3 s | Bajo |
| 9 | 7.00 | 6.36 | 5.71 | −0.65 | 0.64 | 1.29 | Chip/celda pueden terminar en silencio | Medio |
| 10 | 8.00 | 7.57 | 6.83 | −0.74 | 0.43 | 1.17 | Día operable más quieto (alineado a “silencio visual”) | Bajo |
| 11 | 6.00 | 5.62 | 5.62 | 0.00 | 0.38 | 0.38 | Cola mínima; segunda pausa más corta | Medio |

Ninguna pista desborda su ventana. Ningún time-stretch.

**Riesgo de perder sincronización perceptual**

1. **E2 (alto):** la VO se acaba 2.09 s antes del corte. El actual solo deja 0.75 s. El espectador ve el fallo operativo **sin voz** más de un segundo extra.
2. **E3 (alto):** la VO llega a 0.57 s del corte (actual 1.40 s). El contraste “claridad / animales” puede seguir sonando sobre el freeze.
3. **E11 (medio):** misma duración que el actual (5.62 / 6.00) pero el segundo silencio entre frases se acorta. El cierre es más corrido contra el chip.
4. **E9 (medio):** +0.65 s de picture tras “coordinación manual” mientras el tránsito a 10:00 aún puede estar en curso.

## 4. Integración de prueba (plan; no ejecutado)

Si se aprueban las pistas, **sin sustituir canónicos y sin editar `timings.ts`**:

1. Composiciones nuevas, p. ej. `AgendaPetsLaunch16x9VoiceReview` y `AgendaPetsLaunch9x16VoiceReview`.
2. Mismo `Film`, mismos 2550 frames / 30 fps / 85 s.
3. `Sequence` + `Audio` leyendo `audio/elevenlabs-review/sceneNN-elevenlabs.mp3`.
4. Render a `video/production/test-renders/agendapets-16x9-elevenlabs-test.mp4` (y 9:16), no a `out/agendapets-*.mp4`.
5. Launch actual sigue cableado a `audio/voiceover/`.

Eso no se hizo en este paso.

## 5. Recomendación

| Decisión | |
|---|---|
| Sustituir canónicos | **No** |
| Cambiar `timings.ts` / `film/` | **No** |
| Render de publicación | **No** |
| Calidad de la toma El Faraon | **Aprobada como variante** (más profunda y presente) |
| Integrar ahora | **Rechazado** hasta oír E2, E3 y E11 **en el corte** |

Siguiente autorización posible: render de prueba alternativo (punto 4). Nada más.

Pistas: `video/public/audio/elevenlabs-review/scene01-elevenlabs.mp3` … `scene11-elevenlabs.mp3`.  
Canvas ElevenLabs: https://elevenlabs.io/app/flows/I8vSTLvaCeSOxFVWpLi1
