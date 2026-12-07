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

/**
 * Cámara por decisión, no por ambientación.
 * Push = hacia la acción. Pan = entre entidades relacionadas. Pull-back = consecuencia.
 * Escala máxima 1.08. En 9:16 el paneo es sobre Y porque el marco mide 1920 de alto.
 */
export const poseAt = (frame: number, aspectRatio: AspectRatioMode): CameraPose => {
  const v = aspectRatio === '9:16';

  const keys: Key[] = v
    ? [
        { at: 0, x: 0, y: 0, scale: 1 },
        { at: 70, x: 0, y: 36, scale: 1.06 },
        { at: 150, x: 0, y: 16, scale: 1.05 },
        { at: 220, x: 0, y: 28, scale: 1.08 },
        { at: 375, x: 0, y: 12, scale: 1.04 },
        { at: 430, x: 0, y: 88, scale: 1.07 },
        { at: 505, x: 0, y: 132, scale: 1.06 },
        { at: 645, x: 0, y: 24, scale: 1.03 },
        { at: 765, x: 0, y: 72, scale: 1.07 },
        { at: 850, x: 0, y: 168, scale: 1.06 },
        { at: 960, x: 0, y: 96, scale: 1.08 },
        { at: 1100, x: 0, y: 0, scale: 1.0 },
        { at: 1155, x: 0, y: 0, scale: 1.0 },
      ]
    : [
        { at: 0, x: 0, y: 0, scale: 1 },
        { at: 70, x: 0, y: 18, scale: 1.065 },
        { at: 150, x: 0, y: 6, scale: 1.05 },
        { at: 220, x: 0, y: 4, scale: 1.08 },
        { at: 375, x: -12, y: 8, scale: 1.04 },
        { at: 430, x: -56, y: 16, scale: 1.07 },
        { at: 505, x: 64, y: 10, scale: 1.065 },
        { at: 645, x: 0, y: 0, scale: 1.03 },
        { at: 765, x: -48, y: 6, scale: 1.07 },
        { at: 850, x: 72, y: 8, scale: 1.06 },
        { at: 960, x: 12, y: 14, scale: 1.08 },
        { at: 1100, x: 0, y: 0, scale: 1.0 },
        { at: 1155, x: 0, y: 0, scale: 1.0 },
      ];

  return lerpKeys(frame, keys);
};
