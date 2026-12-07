import { Easing, interpolate } from 'remotion';

export const filmOut = Easing.bezier(0.22, 1, 0.36, 1);
export const snap = Easing.bezier(0.2, 0.8, 0.2, 1);

export const progress = (
  frame: number,
  from: number,
  to: number,
  easing: typeof filmOut = filmOut,
): number =>
  interpolate(frame, [from, to], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing,
  });

export const mix = (t: number, a: number, b: number): number => a + (b - a) * t;

export const writeChars = (text: string, t: number): string => {
  const n = Math.round(Math.max(0, Math.min(1, t)) * text.length);
  return text.slice(0, n);
};
