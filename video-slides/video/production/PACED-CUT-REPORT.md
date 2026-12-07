# PACED-CUT-REPORT

Corte visual de ritmo (E4–E11). Audio, duración y composición congelados.

Fecha: 2026-09-21

## Congelado (sin cambio)

| Dato | Valor |
| --- | --- |
| Duración | 85.00 s de composición |
| Frames | 2550 |
| FPS | 30 |
| Composiciones | `AgendaPetsLaunch16x9` 1920×1080 · `AgendaPetsLaunch9x16` 1080×1920 |
| Voz | ElevenLabs El Faraon, playbackRate **1.00** en E1–E11 |
| E2 | `public/audio/elevenlabs-tuned/scene02-elevenlabs-tuned.mp3` intacto |
| No tocado | `timings.ts`, `voiceover-es.ts`, MP3, claims, precios, Firulais, Miércoles 10:00, legacy |

## Audio

- No se generó audio nuevo.
- No se llamó a ElevenLabs.
- No se aplicó atempo.
- No se recortaron frases.
- No se cambiaron los MP3 activos.
- `playbackRate` de todas las `Audio` Sequences: **1.00**.
- Mtimes de los MP3: review `2026-09-21 01:35`; E2 tuned `2026-09-21 02:08` (sin reescritura en este corte).

## Residual `translate: '59.7px 0px'`

1. **Dónde:** `MainVideo.tsx`, `style` de cada `Sequence` de audio.
2. **Qué hacía:** desplazamiento CSS del contenedor de la Sequence. El hijo es únicamente `<Audio />`, sin layout visual.
3. **Sincronía:** no alteraba `from`, `durationInFrames` ni `playbackRate`.
4. **Decisión:** se eliminó. Residuo de layout; no era una transformación de timeline.

## Transiciones de escena (iguales que `timings.ts`)

| Escena | from | duration | hasta | relógio |
| --- | ---: | ---: | ---: | --- |
| E1 | 0 | 150 | 150 | 00:00.0 – 00:05.0 |
| E2 | 150 | 315 | 465 | 00:05.0 – 00:15.5 |
| E3 | 465 | 180 | 645 | 00:15.5 – 00:21.5 |
| E4 | 645 | 225 | 870 | 00:21.5 – 00:29.0 |
| E5 | 870 | 270 | 1140 | 00:29.0 – 00:38.0 |
| E6 | 1140 | 270 | 1410 | 00:38.0 – 00:47.0 |
| E7 | 1410 | 240 | 1650 | 00:47.0 – 00:55.0 |
| E8 | 1650 | 270 | 1920 | 00:55.0 – 01:04.0 |
| E9 | 1920 | 210 | 2130 | 01:04.0 – 01:11.0 |
| E10 | 2130 | 240 | 2370 | 01:11.0 – 01:19.0 |
| E11 | 2370 | 180 | 2550 | 01:19.0 – 01:25.0 |

## Holds de audio (PCM, sin cambio)

Cola de voz medida previamente (último sample ≥ −40 dBFS). El audio no se tocó; las cifras de cola **antes = después**.

| Escena | Cola de voz | Frame aprox. de silencio |
| --- | ---: | ---: |
| E1 | 0.83 s | — |
| E2 | 1.49 s | — (tuned conservado) |
| E3 | 0.86 s | — |
| E4 | 1.85 s | ~815 |
| E5 | 3.77 s | ~1027 |
| E6 | 2.54 s | ~1334 |
| E7 | 2.40 s | ~1578 |
| E8 | 3.62 s | ~1811 |
| E9 | 1.59 s | — |
| E10 | 1.43 s | — |
| E11 | 0.68 s | — |

## Holds visuales (lo que sí cambió)

“Hold visual” = UI resuelta y quieta hasta el corte de escena.

| Escena | Antes | Después |
| --- | --- | --- |
| E1–E3 | Composición intacta | Intacta. Cámaras 0 / 70 / 150 sin cambio. |
| E4 | Ficha completa y estática tras la VO (~55 f) | Tras Firulais: ficha se estabiliza, Servicio se ilumina, campos siguen organizándose, compactación f845–869, pan mínimo a Servicio (16:9 x→32 en f780). Sin idle largo. |
| E5 | Baño + Corte + $110.000 resueltos ~f970, luego ~5.7 s idle | Construcción progresiva hasta Continuar en f1070; pausa breve ~70 f (2.3 s) como preparación a E6. |
| E6 | 10:00 seleccionado ~f1260, tira congelada ~5 s | Horas entran y se barren; selección en **f1330** (ventana 1320–1345); estado listo ~80 f con 10:00 ya elegido, no congelado desde el inicio. |
| E7 | Tarjeta Confirmada inmóvil todo el hold | Secuencia completa; fila estable ~35 f (f1615–1650) con Reprogramar / Cancelar visibles. |
| E8 | Catálogo inmóvil todo el hold | Herencia → edición → Guardar → Guardado → fila fresca; catálogo estable ~40 f (f1880–1920). |
| E9 | Tránsito y occupy más cortos | Tránsito **sin acelerar** (e9 40–173). Libre hasta occupy ≥ 0.2 (~f2091). Lectura del día ocupado hasta E10. |
| E10 | Agenda estática / riesgo de lectura “visión” | Settle leve f2280–2350. Sin Próximamente, sin funciones futuras, sin texto nuevo. |
| E11 | Cierre de marca | Estructura intacta. URL secundaria. |

## Cambios por escena

### E1–E3

Sin cambios de mundo ni de cámara.

### E4 · Producto (645–870)

- Intent: Mascota 30–80; Servicio 95–155 (highlight al completar); Duración 115–175; Preferencia 155–210; compact 200–224.
- Cámara 16:9: f780 x=32 (pan mínimo a Servicio); f850 vuelve a x=8. 9:16: y 16→28→8, sin pan horizontal.
- E1–E3 no se alteran.

### E5 · Servicios (870–1140)

Orden visual:

| Beat | Frame | Qué se ve |
| --- | ---: | --- |
| 1 | 940 | Baño Básico |
| 2 | 940 | $65.000 |
| 3 | 940 | duración 45 min |
| 4 | ~1003 | Corte de Pelo (`cutT > 0.04`) |
| 5 | ~1003 | $45.000 en la línea |
| 6 | 1000–1065 | total 65.000 → 110.000 |
| 7 | 1065 | 1 h 45 min |
| 8 | 1070 | Continuar activo |
| 9–10 | 1070–1140 | pausa breve + prep a E6 |

No se muestra Baño + Corte + $110.000 resueltos al entrar a E5.

### E6 · Disponibilidad (1140–1410)

- Ficha Firulais al entrar (0–70 f de escena).
- Horas: entrada escalonada f1180–1270; barrido f1240–1320; ocupados 09:00 / 11:30 / 15:00 tachados.
- Énfasis y selección **Miércoles 10:00 en f1330**.
- Cámara: ficha (f1220) → horario (f1330).

### E7 · Reserva (1410–1650)

| Paso | Frames |
| --- | --- |
| Confirmar | 1410–1451 |
| Confirmando | 1452–1487 |
| Confirmada (control) | 1488+ |
| Mis citas (fila) | 1495+ |
| Reprogramar / Cancelar | 1570–1615 |
| Fila estable | 1615–1650 |
| Corte a E8 | 1650 |

### E8 · Admin (1650–1920)

| Paso | Frames |
| --- | --- |
| Herencia de contexto | 1650–1685, fade 1686–1714 |
| Baño Básico + $65.000 seleccionado | 1686+ |
| Editor | 1730–1805 |
| Guardando | 1805–1834 |
| Guardado | 1835+ |
| Fila actualizada (`fresh`) | 1835–1880 |
| Catálogo estable | 1880–1920 |

### E9 · Tránsito (1920–2130)

- `transit` lineal e9 40–173 (**igual** que el corte anterior; no se aceleró).
- Chip se desmonta en t ≥ 0.99 (~f2092).
- Celda 10:00 permanece **Libre** hasta occupy ≥ 0.2 (~f2091).
- occupy 162–205 (antes 162–198): llegada más lenta, lectura hasta el final de la ventana.

### E10 · Agenda (2130–2370)

- Settle de tablero f2280–2350 (scale 1.00 → 1.02).
- 10:00 ocupado por Firulais; 12:00 libre; 16:30 libre.
- Sin badge Próximamente, sin copy de funciones futuras, sin texto nuevo.
- `timings.ts` sigue conteniendo el caption legacy “Próximamente…”; **no se usa** en Film (Launch ignora captions).

### E11 · Cierre (2370–2550)

- Logo protagonista (beats de `close` sin cambio).
- URL oficial: `agenda-pets-pi.vercel.app` (`DEMO.url`).
- Tipografía 12px / `charcoal3`, bajo las líneas de locución.
- No se escribió “Visítanos en…”.
- No hay QR, correo, red social ni otra URL.

## Typecheck

```text
npx tsc --noEmit
TYPECHECK:0
```

## Bundle

```text
npx remotion compositions src/index.ts
Bundled code  7997ms

AgendaPetsLaunch16x9      30      1920x1080      2550 (85.00 sec)
AgendaPetsLaunch9x16      30      1080x1920      2550 (85.00 sec)
AgendaPetsLanguage16x9    30      1920x1080      1155 (38.50 sec)
AgendaPetsLanguage9x16    30      1080x1920      1155 (38.50 sec)
```

## Renders de prueba

No se sobrescribieron `*-final.mp4` ni `*-elevenlabs.mp4`. No hay MP4 de publicación nuevo. No hay deploy.

### 16:9

`video/production/test-renders/agendapets-16x9-paced-test.mp4`

- Remotion: Encoded 2550/2550, 7.1 MB (disco 6.9M)
- h264 1920×1080 30 fps · **nb_frames=2550**
- AAC 48000 Hz stereo
- Duración contenedor 00:01:25.03 (padding AAC conocido; video 2550 f)

### 9:16

`video/production/test-renders/agendapets-9x16-paced-test.mp4`

- Remotion: Encoded 2550/2550, 7.1 MB (disco 6.8M)
- h264 1080×1920 30 fps · **nb_frames=2550**
- AAC 48000 Hz stereo
- Duración contenedor 00:01:25.03

Captions quemados: no. Film no monta captions; `showCaptions` en Root sigue ignorado por `MainVideo`.
SFX: no.

## Posibles problemas de sincronización

1. **E5 vs VO.** La locución habla de descubrir servicios en ~5.4 s (fin de voz ~f1032). El total llega a $110.000 en f1065 y Continuar en f1070, *después* de la voz. Es intencional (llenar el hold), no un destiempo de audio.
2. **E6 selección.** VO termina ~f1327; el slot se confirma en f1330. Queda alineado con la ventana 1320–1345. Si la lectura humana de “elige un turno” ocurre antes, el barrido cubre esa frase.
3. **E7 overlap.** ConfirmControl “Confirmada” y la fila Mis citas conviven ~f1495–1538 mientras el resumen de reserva se retira (`appt.appear ≥ 0.55`). Es la transición pedida, no un freeze.
4. **E8 “Guardando”.** El botón pasa por Guardando 1 s (f1805–1834) antes de Guardado. La VO no dice esa palabra; es micro-consecuencia visual en el hold.
5. **E9 Libre.** Firulais llega ~f2091, cerca del fin del tránsito (~f2093). Coherente con “Libre mientras viaja”. Si se espera ocupación más temprana contra la VO (cola ~1.59 s), el occupy sigue deliberadamente tarde.
6. **E10 caption vs imagen.** El caption de `timings.ts` aún menciona Próximamente; la imagen de Launch no lo muestra. Sin captions quemados no hay conflicto on-screen.
7. **Pitch.** `playbackRate` 1.00 en todas las escenas; no hay shift de tono.

## Archivos modificados

- `video/src/film/world.ts`
- `video/src/film/camera.ts`
- `video/src/film/cast.tsx`
- `video/src/film/Film.tsx`
- `video/src/language/objects.tsx` (`SummaryPanel` + highlight de Duración)
- `video/src/MainVideo.tsx` (solo retiro del translate residual)

## No generado

- MP4 final de publicación
- Deploy
- Audio / ElevenLabs / atempo / recorte de MP3
