# AgendaPets Video — Cursor Start Here

## Proyecto
Video Remotion del lanzamiento de producto de AgendaPets (plataforma web de reservas para peluquerías de mascotas).

## Entrypoint
`video/src/index.ts` (registra `video/src/Root.tsx`)

## Comandos
```bash
# Iniciar Remotion Studio para inspección interactiva:
npm start

# Renderizar versión horizontal 16:9 (1920x1080 @ 30 fps, 85s):
npm run build:16x9

# Renderizar versión vertical 9:16 (1080x1920 @ 30 fps, 85s):
npm run build:9x16
```

## Composiciones
- `AgendaPetsLaunch16x9` (1920×1080, 30 fps, 2.550 frames / 85.0s)
- `AgendaPetsLaunch9x16` (1080×1920, 30 fps, 2.550 frames / 85.0s)

## Preview
```bash
# Servir video/ por HTTP (no abrir como file://):
python -m http.server 8765
# http://127.0.0.1:8765/preview/preview.html
# http://127.0.0.1:8765/preview/preview-con-voz.html

# Remotion Studio:
npm start
```

## Render
```bash
# Comando real 16:9 (no ejecutar sin aprobación humana):
npx remotion render src/index.ts AgendaPetsLaunch16x9 out/agendapets-16x9.mp4

# Comando real 9:16 (no ejecutar sin aprobación humana):
npx remotion render src/index.ts AgendaPetsLaunch9x16 out/agendapets-9x16.mp4
```

## Fuente de timing
`video/src/timings.ts`

## Guion
`video/src/content/voiceover-es.ts`

## Audio
`video/public/audio/voiceover/`

## Subtítulos
`video/public/captions/` (`agendapets-es.srt` y `agendapets-es.vtt`)

## Regla
No generar audio ni render final sin aprobación humana.

## Estado
- Audio existe: 11 MP3 canónicos (+ aliases idénticos) generados de forma manual; `test.mp3` no es producción.
- Voz documentada para producción: El Faraon (`W1hAcdh0RNsPYUA7fkJh`). Identidad en los archivos: **no verificable por metadata**; requiere escucha humana.
- Preview HTML alineado a `video/src/timings.ts`.
- Remotion Studio: `npm start`, composición `AgendaPetsLaunch16x9`, `enableAudio: true`, `showCaptions: true`.
- MP4 todavía no generado; render final pendiente.
- Handoff: `video/VIDEO-HANDOFF-CURSOR.md` y `video/ASSET-INVENTORY.json`.
