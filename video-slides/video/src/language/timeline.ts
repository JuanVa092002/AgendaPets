import { SCENES, FPS } from '../timings';

const scene = (id: string) => {
  const found = SCENES.find((item) => item.id === id);
  if (!found) {
    throw new Error(`Scene ${id} missing from timings.ts`);
  }
  return found;
};

/**
 * Prototipo de lenguaje: concatena ventanas de timings.ts (duración + MP3).
 * No altera timings.ts. No es el corte E1–E11.
 */
const SOURCES = [
  { beat: 'message' as const, sceneId: '01-logo-category' },
  { beat: 'intent' as const, sceneId: '04-product' },
  { beat: 'service' as const, sceneId: '05-services' },
  { beat: 'slot' as const, sceneId: '06-availability' },
  { beat: 'reserve' as const, sceneId: '07-booking' },
];

let cursor = 0;

export const LANG_TIMELINE = SOURCES.map((source) => {
  const s = scene(source.sceneId);
  const from = cursor;
  cursor += s.durationInFrames;
  return {
    beat: source.beat,
    sceneId: s.id,
    from,
    durationInFrames: s.durationInFrames,
    audioFile: s.audioFile,
    audioDurationSec: s.audioDurationSec,
    voiceText: s.voiceText,
  };
});

export const LANG_DURATION = cursor;

export const langBeat = (beat: (typeof SOURCES)[number]['beat']) => {
  const row = LANG_TIMELINE.find((item) => item.beat === beat);
  if (!row) {
    throw new Error(beat);
  }
  return row;
};

export { FPS };
