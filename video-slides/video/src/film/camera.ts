import { mix, progress } from '../design/easing';
import { AspectRatioMode } from '../types';

export interface CameraPose {
  x: number;
  y: number;
  scale: number;
}

type Key = { at: number; x: number; y: number; scale: number };

const clampScale = (n: number) => Math.min(1.08, Math.max(1, n));

const lerpKeys = (frame: number, keys: Key[]): CameraPose => {
  if (frame <= keys[0].at) {
    return { x: keys[0].x, y: keys[0].y, scale: keys[0].scale };
  }
  for (let i = 0; i < keys.length - 1; i++) {
    const a = keys[i];
    const b = keys[i + 1];
    if (frame <= b.at) {
      const t = progress(frame, a.at, b.at);
      return {
        x: mix(t, a.x, b.x),
        y: mix(t, a.y, b.y),
        scale: clampScale(mix(t, a.scale, b.scale)),
      };
    }
  }
  const last = keys[keys.length - 1];
  return { x: last.x, y: last.y, scale: clampScale(last.scale) };
};

export const filmPoseAt = (frame: number, aspectRatio: AspectRatioMode): CameraPose => {
  const v = aspectRatio === '9:16';

  const keys: Key[] = v
    ? [
        { at: 0, x: 0, y: 0, scale: 1 },
        { at: 70, x: 0, y: 20, scale: 1.06 },
        { at: 150, x: 0, y: 8, scale: 1.03 },
        { at: 645, x: 0, y: 8, scale: 1.03 },
        { at: 720, x: 0, y: 16, scale: 1.08 },
        { at: 780, x: 0, y: 28, scale: 1.05 },
        { at: 850, x: 0, y: 8, scale: 1.02 },
        { at: 1140, x: 0, y: 6, scale: 1.02 },
        { at: 1220, x: 0, y: 10, scale: 1.03 },
        { at: 1330, x: 0, y: 40, scale: 1.04 },
        { at: 1410, x: 0, y: 8, scale: 1.02 },
        { at: 1920, x: 0, y: 6, scale: 1.02 },
        { at: 1960, x: 0, y: 28, scale: 1.03 },
        { at: 2093, x: 0, y: 64, scale: 1.05 },
        { at: 2110, x: 0, y: 18, scale: 1.02 },
        { at: 2220, x: 0, y: 12, scale: 1.03 },
        { at: 2320, x: 0, y: 8, scale: 1.02 },
        { at: 2370, x: 0, y: 8, scale: 1.02 },
        { at: 2460, x: 0, y: 0, scale: 1.0 },
        { at: 2550, x: 0, y: 0, scale: 1.0 },
      ]
    : [
        { at: 0, x: 0, y: 0, scale: 1 },
        { at: 70, x: 0, y: 10, scale: 1.06 },
        { at: 150, x: 0, y: 4, scale: 1.03 },
        { at: 645, x: 0, y: 4, scale: 1.03 },
        { at: 720, x: 0, y: 8, scale: 1.08 },
        { at: 780, x: 32, y: 4, scale: 1.04 },
        { at: 850, x: 8, y: 2, scale: 1.02 },
        { at: 1140, x: 0, y: 2, scale: 1.02 },
        { at: 1220, x: -28, y: 4, scale: 1.03 },
        { at: 1330, x: 36, y: 4, scale: 1.04 },
        { at: 1410, x: 0, y: 2, scale: 1.02 },
        { at: 1920, x: 0, y: 2, scale: 1.02 },
        { at: 1960, x: -44, y: 4, scale: 1.03 },
        { at: 2093, x: 48, y: 6, scale: 1.05 },
        { at: 2110, x: 16, y: 2, scale: 1.02 },
        { at: 2220, x: 8, y: 4, scale: 1.03 },
        { at: 2320, x: 12, y: 2, scale: 1.02 },
        { at: 2370, x: 16, y: 2, scale: 1.02 },
        { at: 2460, x: 0, y: 0, scale: 1.0 },
        { at: 2550, x: 0, y: 0, scale: 1.0 },
      ];

  return lerpKeys(frame, keys);
};
